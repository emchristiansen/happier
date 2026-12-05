export declare const LANDING_TEST_REPORT_DIR_ENV: 'HAPPIER_LANDING_TEST_REPORT_DIR';
export declare const LANDING_TEST_COMMAND_ENV: 'HAPPIER_LANDING_TEST_COMMAND';
export declare function landingShardReportPath(env: NodeJS.ProcessEnv): string | null;
export declare function landingVitestConfig(
  env?: NodeJS.ProcessEnv,
): { reporters?: ['default', ['json', { outputFile: string }]]; testTimeout?: number; hookTimeout?: number };
export declare function landingTestChildCommand(id: string, env?: NodeJS.ProcessEnv): string;
export declare function recordLandingTestCommand(record: { command: string; passed: boolean }, env?: NodeJS.ProcessEnv): void;
export declare function recordLandingTestShard(
  record: { label: string; shard: number; shardCount: number; ending: string },
  env?: NodeJS.ProcessEnv,
): void;
