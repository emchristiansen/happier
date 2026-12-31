import psList from 'ps-list';

import { listProcessParents } from '../../../../scripts/process_tree.cjs';

// Keep the platform fallback statically linked in compiled CLI builds.
export default function enumerateParents(): Promise<readonly Readonly<{ pid: number; ppid: number }>[]> {
  return process.platform === 'linux' ? listProcessParents() : psList();
}
