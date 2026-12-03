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

def main [] {
  glob "apps/*/node_modules/@happier-dev" | each {|dir| rm --recursive --force $dir } | ignore
  ^yarn install --frozen-lockfile --ignore-engines --non-interactive --network-timeout 600000
  ^node scripts/ci/refresh-workspace-postinstall.mjs --frozen-lockfile --ignore-engines
}
