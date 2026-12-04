# Runs a command with a throwaway git of its own (landing.toml, [test]): `nu scripts/landing/own-git.nu <command...>`.
# The queue gives slot commands the shared store's git (GIT_DIR, GIT_WORK_TREE, GIT_INDEX_FILE). The unit tests' git
# fixtures run `git init`, `git config` and `git symbolic-ref`, and with that GIT_DIR they rewrote the store's config
# and HEAD (2026-12-03 20:06 incident, Orchestrator n517).
#
# Here the work tree becomes an ordinary checkout of a throwaway git: a `.git` file in the work tree points at a fresh
# bare git whose objects come from the store by alternates, whose `core.worktree` is the work tree, whose HEAD is
# detached at LANDING_CANDIDATE and whose index is filled from HEAD. The command runs with GIT_DIR, GIT_WORK_TREE and
# GIT_INDEX_FILE unset, so git finds the throwaway by the ordinary `.git` discovery from the repository root
# (`git rev-parse HEAD` is the candidate), while a fixture that runs `git init` in its own temporary directory gets a
# repository of its own instead of being redirected (gitRepoHarness.initBareRemote failed under the exported variables).
#
# Exits: 75 (the queue runs it again) when this script's own setup fails, or when the work tree already has a `.git`
# that is not this script's (never overwritten); otherwise the command's exit code, after the `.git` file and the
# throwaway are removed, whether the command passed or failed.
#
# A run ended by a signal cannot clean up, and its `.git` file would make every later run in that slot exit 75. So a
# `.git` file naming a throwaway this script made (its directory name starts with THROWAWAY_PREFIX) is the leftover of
# an ended run, and is removed with that throwaway before setup; a slot runs one command at a time, so no live run owns it.

const SETUP_FAILED = 75
# The name every throwaway directory of this script starts with; it marks a leftover `.git` file as this script's own.
const THROWAWAY_PREFIX = "happier-landing-own-git."

# Runs git with none of the queue's git variables, so it acts only on what its arguments name.
def --wrapped plain-git [...arguments: string] {
  ^env -u GIT_DIR -u GIT_WORK_TREE -u GIT_INDEX_FILE git ...$arguments
}

def --wrapped main [...command: string] {
  let store = $env.GIT_DIR? | default ""
  let candidate = $env.LANDING_CANDIDATE? | default ""
  let given_work_tree = $env.GIT_WORK_TREE? | default ""
  if ($command | is-empty) or ($store | is-empty) or ($candidate | is-empty) or ($given_work_tree | is-empty) { exit $SETUP_FAILED }
  let work_tree = ($given_work_tree | path expand)
  let dot_git = ($work_tree | path join ".git")
  if ($dot_git | path exists) {
    let leftover = if ($dot_git | path type) == "file" {
      open --raw $dot_git | parse --regex '^gitdir: (?<gitdir>.+)\n?$' | get gitdir.0?
    } else { null }
    let ours = if $leftover == null { false } else {
      ($leftover | path basename) == "git" and ($leftover | path dirname | path basename | str starts-with $THROWAWAY_PREFIX)
    }
    if not $ours { exit $SETUP_FAILED }
    ^rm -f $dot_git
    ^rm -rf ($leftover | path dirname)
  }
  let dir = try { ^mktemp -d -t $"($THROWAWAY_PREFIX)XXXXXXXX" | str trim } catch { exit $SETUP_FAILED }
  let own = $"($dir)/git"
  let setup = try {
    plain-git init --bare -q $own
    let objects = ($store | path expand | path join objects)
    $objects | save --force $"($own)/objects/info/alternates"
    # The slot is a jj workspace: its `.jj/` is not the tests' to see as untracked.
    ".jj/\n" | save --append $"($own)/info/exclude"
    plain-git --git-dir $own config core.bare "false"
    plain-git --git-dir $own config core.worktree $work_tree
    plain-git --git-dir $own update-ref --no-deref HEAD $candidate
    # The index starts empty; fill it from HEAD so `git status` and `git diff` see only real differences.
    plain-git --git-dir $own --work-tree $work_tree read-tree HEAD
    $"gitdir: ($own)\n" | save $dot_git
    true
  } catch { false }
  if not $setup {
    if ($dot_git | path exists) and ((open --raw $dot_git) == $"gitdir: ($own)\n") { ^rm -f $dot_git }
    ^rm -rf $dir
    exit $SETUP_FAILED
  }
  let exit = (with-env {GIT_DIR: null GIT_WORK_TREE: null GIT_INDEX_FILE: null} {
    try { ^env -u GIT_DIR -u GIT_WORK_TREE -u GIT_INDEX_FILE ...$command; 0 } catch { $env.LAST_EXIT_CODE }
  })
  ^rm -f $dot_git
  ^rm -rf $dir
  exit $exit
}
