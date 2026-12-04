import { writeFakeBin } from './core/fake_bin_harness.mjs';

export function writeListenerMarkerLsof(root) {
  return writeFakeBin({
    root,
    name: 'lsof',
    content: `#!/bin/sh
port=''
for arg in "$@"; do case "$arg" in -iTCP:*) port="\${arg#-iTCP:}" ;; esac; done
owner_file="\${TEST_EXPO_LISTENER_DIR:-}/listener-$port"
[ -f "$owner_file" ] || exit 1
IFS= read -r pid < "$owner_file" || exit 2
printf '%s\\n' "$pid"
`,
  });
}
