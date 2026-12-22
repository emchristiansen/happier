import { syncBuiltinESMExports } from 'node:module';
import os from 'node:os';

// Model a loopback-only host for CLI subprocesses. Keep real TCP binds and
// collision detection independent of VPN and container interface inventories.
os.networkInterfaces = () => ({
  lo: [{ address: '127.0.0.1', family: 'IPv4', internal: true }],
});
syncBuiltinESMExports();
