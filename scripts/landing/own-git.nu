# Runs a command with a throwaway git of its own (landing.toml, [test]): `nu scripts/landing/own-git.nu <command...>`.
# The queue gives slot commands the shared store's git (GIT_DIR, GIT_WORK_TREE, GIT_INDEX_FILE). The unit tests' git
# fixtures run `git init`, `git config` and `git symbolic-ref`, and with that GIT_DIR they rewrote the store's config
# and HEAD (2026-12-03 20:06 incident, Orchestrator n517). Here the command gets a fresh bare git whose objects come from
# the store by alternates and whose HEAD is detached at LANDING_CANDIDATE, so `git rev-parse HEAD` at the repository
# root still works while anything a fixture writes lands in the throwaway. Exit 75 (the queue runs it again) when this
# script's own setup fails; otherwise the command's exit code.

const SETUP_FAILED = 75
const GIT_VARIABLES = [GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE]

def --wrapped main [...command: string] {
  let store = $env.GIT_DIR? | default ""
  let candidate = $env.LANDING_CANDIDATE? | default ""
  let work_tree = $env.GIT_WORK_TREE? | default ""
  if ($command | is-empty) or ($store | is-empty) or ($candidate | is-empty) or ($work_tree | is-empty) { exit $SETUP_FAILED }
  let dir = try { ^mktemp -d | str trim } catch { exit $SETUP_FAILED }
  let own = $"($dir)/git"
  let setup = try {
    with-env {GIT_DIR: null GIT_WORK_TREE: null GIT_INDEX_FILE: null} {
      ^env -u GIT_DIR -u GIT_WORK_TREE -u GIT_INDEX_FILE git init --bare -q $own
      let objects = ($store | path expand | path join objects)
      $objects | save --force $"($own)/objects/info/alternates"
      # The slot is a jj workspace: its `.jj/` is not the tests' to see as untracked.
      ".jj/\n" | save --append $"($own)/info/exclude"
      ^env -u GIT_DIR -u GIT_WORK_TREE -u GIT_INDEX_FILE git --git-dir $own update-ref --no-deref HEAD $candidate
      # The index starts empty; fill it from HEAD so `git status` and `git diff` see only real differences.
      ^env -u GIT_DIR -u GIT_WORK_TREE -u GIT_INDEX_FILE $"GIT_INDEX_FILE=($dir)/index" git --git-dir $own --work-tree $work_tree read-tree HEAD
    }
    true
  } catch { false }
  if not $setup { ^rm -rf $dir; exit $SETUP_FAILED }
  $env.GIT_DIR = $own
  $env.GIT_WORK_TREE = $work_tree
  $env.GIT_INDEX_FILE = $"($dir)/index"
  let exit = (try { ^$command.0 ...($command | skip 1); 0 } catch { $env.LAST_EXIT_CODE })
  ^rm -rf $dir
  exit $exit
}
