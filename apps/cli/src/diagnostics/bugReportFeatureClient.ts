import {
  DEFAULT_BUG_REPORTS_CAPABILITIES,
  type BugReportsCapabilities,
} from '@happier-dev/protocol';
import { resolveCliFeatureDecision } from '@/features/featureDecisionService';
import { fetchServerFeaturesSnapshot } from '@/features/serverFeaturesClient';

export type BugReportsFeature = BugReportsCapabilities & Readonly<{ enabled: boolean }>;

export const DEFAULT_BUG_REPORT_FEATURE: BugReportsFeature = {
  enabled: false,
  ...DEFAULT_BUG_REPORTS_CAPABILITIES,
};

export async function fetchBugReportsFeatureFromServer(serverUrl: string): Promise<BugReportsFeature> {
  // No wait budget of its own (was 6 s): the features request settles by its own 60 s attempt timeout (Eric, 2026-12-09).
  const snapshot = await fetchServerFeaturesSnapshot({ serverUrl });
  const decision = resolveCliFeatureDecision({
    featureId: 'bugReports',
    env: process.env,
    serverSnapshot: snapshot,
  });

  if (decision.state !== 'enabled' || snapshot.status !== 'ready') {
    return DEFAULT_BUG_REPORT_FEATURE;
  }

  const capabilities = snapshot.features.capabilities.bugReports;
  if (!capabilities.providerUrl) return DEFAULT_BUG_REPORT_FEATURE;

  return {
    enabled: true,
    ...capabilities,
  };
}
