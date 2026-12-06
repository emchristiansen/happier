# The landing queue's install stage for this fork (landing.toml, [[check]] "install"): the dependencies at yarn.lock,
# as the repository's CI installs them (.github/actions/install-yarn-dependencies/action.yml). A slot keeps
# node_modules from one candidate to the next, as CI restores it from its cache, so the same three steps as a cache hit:
#   1. drop apps/*/node_modules/@happier-dev, the workspace copies builds write there (never yarn install), which can
#      predate the candidate's sources;
#   2. yarn install, refused if yarn.lock would change (ONNXRUNTIME_NODE_INSTALL_CUDA and Prisma's engines come from
#      the pin, scripts/landing/environment.nu);
#   3. the workspaces' postinstall scripts (scripts/ci/refresh-workspace-postinstall.mjs), which a no-op yarn install
#      does not run.
# It changes no tracked file: node_modules and the postinstall outputs are ignored by git.
#
# Exit: 0 passed; 75 when a step failed and its output shows NativeLink or the network refused a connection
# (scripts/landing/infrastructure.nu), so the queue makes the entry again; otherwise the failing step'"'"'s own exit.

use infrastructure.nu [INTERRUPTED run-logged shows-infrastructure-refusal]

# Runs one step; ends the script with the step'"'"'s exit if it failed, as 75 when the failure was a refusal.
def step [command: closure] {
  let run = (run-logged $command)
  if $run.exit != 0 {
    exit (if (shows-infrastructure-refusal $run.output) { $INTERRUPTED } else { $run.exit })
  }
}

def main [] {
  glob "apps/*/node_modules/@happier-dev" | each {|dir| rm --recursive --force $dir } | ignore
  step { ^yarn install --frozen-lockfile --ignore-engines --non-interactive --network-timeout 600000 }
  step { ^node scripts/ci/refresh-workspace-postinstall.mjs --frozen-lockfile --ignore-engines }
}
