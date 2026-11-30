import type { TranslationStructure } from '../_types';

const mcpServersUxTranslationExtension = {
  mcpServersConfiguredEmptySubtitle: 'Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ ÑÐµÑÐ²ÐµÑ, Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÑÐ¹ÑÐµ JSON ÑÐ¾ÑÑÐ° Ð¸Ð»Ð¸ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÐ¼ÑÐ¹ Ð¿ÑÐµÑÐµÑ.',
  mcpServersHeroSubtitle: ({ configuredCount }: { configuredCount: number }) => `${configuredCount} Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ð¾ Ð² Happier`,
  mcpServersHeroSubtitleEmpty:
    'Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ ÑÐµÑÐ²ÐµÑÑ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð·, Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°Ð¹ÑÐµ, Ð³Ð´Ðµ Ð¾Ð½Ð¸ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ, Ð¸ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÑÐ¹ÑÐµ ÑÐ¾, ÑÑÐ¾ ÑÐ¶Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Ð´ÑÑÐ³Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ.',
  mcpServersSegmentConfigured: 'ÐÐ°ÑÑÑÐ¾ÐµÐ½Ð¾',
  mcpServersSegmentConfiguredSubtitle: 'ÐÐ°Ñ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Happier',
  mcpServersSegmentDetected: 'ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾',
  mcpServersSegmentDetectedSubtitle: 'ÐÐ°Ð¹Ð´ÐµÐ½Ð¾ Ð² ÑÐ°Ð¹Ð»Ð°Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°',
  mcpServersSegmentPreview: 'ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ',
  mcpServersSegmentPreviewSubtitle: 'Ð§ÑÐ¾ Ð¿Ð¾Ð»ÑÑÐ¸Ñ ÑÑÐ° ÑÐµÑÑÐ¸Ñ',
  mcpServersAdvancedTitle: 'ÐÐ¾Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»ÑÐ½Ð¾',
  mcpServersAdvancedSubtitle: 'Ð¡ÑÑÐ¾Ð³Ð¸Ð¹ ÑÐµÐ¶Ð¸Ð¼ Ð¸ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸',
  mcpServersDetectedDirectoryTitle: 'ÐÐ°ÑÐ°Ð»Ð¾Ð³ Ð¿ÑÐ¾ÐµÐºÑÐ°',
  mcpServersDetectedDirectorySubtitle: 'ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ Ð¿ÑÑÑ Ðº ÑÐ°Ð±Ð¾ÑÐµÐ¼Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ñ Ð´Ð»Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¹ ÑÑÐ¾Ð²Ð½Ñ Ð¿ÑÐ¾ÐµÐºÑÐ°',
  mcpServersDetectedDirectoryPlaceholder: '/Ð¿ÑÑÑ/Ðº/Ð¿ÑÐ¾ÐµÐºÑÑ',
  mcpServersPreviewAgentTitle: 'ÐÑÐºÐµÐ½Ð´',
  mcpServersPreviewMachineTitle: 'ÐÐ°ÑÐ¸Ð½Ð°',
  mcpServersPreviewDeliveryTitle: 'ÐÐ¾ÑÑÐ°Ð²ÐºÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²',
  mcpServersPreviewDirectoryTitle: 'ÐÐ°ÑÐ°Ð»Ð¾Ð³ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð°',
  mcpServersPreviewDirectorySubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿Ð°Ð¿ÐºÑ, Ð² ÐºÐ¾ÑÐ¾ÑÐ¾Ð¹ Ð¿Ð»Ð°Ð½Ð¸ÑÑÐµÑÐµ Ð½Ð°ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ñ',
  mcpServersPreviewDirectoryPlaceholder: '/Ð¿ÑÑÑ/Ðº/ÑÐ°Ð±Ð¾ÑÐµÐ¼Ñ-Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ñ',
  mcpServersPreviewRefreshTitle: 'ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ',
  mcpServersPreviewRefreshSubtitle: 'ÐÐ¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ MCP-ÑÐµÑÐ²ÐµÑÑ Happier Ð¸ Ð½Ð°ÑÐ¸Ð²Ð½ÑÐµ MCP-ÑÐµÑÐ²ÐµÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°',
  mcpServersPreviewEmptyTitle: 'ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°',
  mcpServersPreviewEmptySubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð±ÑÐºÐµÐ½Ð´, Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ ÐºÐ°ÑÐ°Ð»Ð¾Ð³, Ð·Ð°ÑÐµÐ¼ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð¸ÑÐ¾Ð³Ð¾Ð²ÑÐ¹ Ð½Ð°Ð±Ð¾Ñ MCP.',
  mcpServersPreviewDirectoryRequired: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Ð´Ð»Ñ Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ° ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.',
  mcpServersBuiltInDescription: 'ÐÑÐµÐ³Ð´Ð° Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð² ÑÐµÑÑÐ¸ÑÑ Happier.',
  mcpServersSourceHappier: 'Happier',
  mcpServersSourceBuiltIn: 'ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹',
  mcpServersSourceDetected: 'ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾',
  mcpServersQuickInstallTitle: 'ÐÑÑÑÑÐ°Ñ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ°',
  mcpServersQuickInstallSubtitle: 'Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐ°ÑÐ¿ÑÐ¾ÑÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ MCP-ÑÐµÑÐ²ÐµÑÑ Ð´Ð»Ñ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ¾Ð² Ð² Ð¾Ð´Ð¸Ð½ ÑÐ°Ð³.',
  mcpServersQuickInstallAction: 'Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ',
  mcpServersQuickInstallEmptyTitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐµÑÐµÑ',
  mcpServersQuickInstallEmptySubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¾Ð´Ð¸Ð½ Ð¸Ð· ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÐ¼ÑÑ MCP-ÑÐµÑÐ²ÐµÑÐ¾Ð², ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.',
  mcpServersEditAction: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ',
  mcpServersDeleteAction: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ',
  mcpServersAddServerFlowSubtitle: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ ÑÐµÑÐ²ÐµÑ Ð²ÑÑÑÐ½ÑÑ, Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÑÐ¹ÑÐµ JSON ÑÐ¾ÑÑÐ° Ð¸Ð»Ð¸ Ð½Ð°ÑÐ½Ð¸ÑÐµ Ñ Ð¿Ð¾Ð´Ð¾Ð±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾ Ð¿ÑÐµÑÐµÑÐ°.',
  mcpServersAddFlowConfigureTitle: 'ÐÐ°ÑÑÑÐ¾Ð¸ÑÑ',
  mcpServersAddFlowConfigureSubtitle: 'Ð ÑÑÐ½Ð°Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°',
  mcpServersAddFlowImportJsonTitle: 'ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ JSON',
  mcpServersAddFlowImportJsonSubtitle: 'ÐÑÑÐ°Ð²Ð¸ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ ÑÐ¾ÑÑÐ°',
  mcpServersAddFlowQuickInstallTitle: 'ÐÑÑÑÑÐ°Ñ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ°',
  mcpServersAddFlowQuickInstallSubtitle: 'ÐÐ¾Ð´Ð¾Ð±ÑÐ°Ð½Ð½ÑÐµ Ð¿ÑÐµÑÐµÑÑ',
  mcpServersFieldCommandLine: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ°',
  mcpServersFieldCommandLinePlaceholder: 'npx -y @modelcontextprotocol/server-playwright',
  mcpServersTransportLocalTitle: 'ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð°Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°',
  mcpServersTransportLocalSubtitle: 'ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ',
  mcpServersTransportHttpTitle: 'Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐ¹ HTTP',
  mcpServersTransportHttpSubtitle: 'ÐÐ¾ÑÑ Ð¸Ð· HTTP-ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ°',
  mcpServersTransportSseTitle: 'Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐ¹ SSE',
  mcpServersTransportSseSubtitle: 'ÐÐ¾ÑÑ Ð¸Ð· ÑÐ¾Ð±ÑÑÐ¸Ð¹, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÑ ÑÐµÑÐ²ÐµÑÐ¾Ð¼',
  mcpServersAdvancedCommandEditorTitle: 'Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½ÑÐ¹ ÑÐµÐ´Ð°ÐºÑÐ¾Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ',
  mcpServersAdvancedCommandEditorSubtitle: 'Ð Ð°Ð·Ð´ÐµÐ»Ð¸ÑÐµ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð¸ Ð°ÑÐ³ÑÐ¼ÐµÐ½ÑÑ Ð²ÑÑÑÐ½ÑÑ',
  mcpServersCancelSubtitle: 'ÐÑÐ¹ÑÐ¸ Ð±ÐµÐ· ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÑÐ½Ð¾Ð²Ð¸ÐºÐ°',
  mcpServersImportJsonTitle: 'ÐÑÑÐ°Ð²ÑÑÐµ JSON ÑÐ¾ÑÑÐ° MCP',
  mcpServersImportJsonSubtitle: 'ÐÑ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ ÑÐ°ÑÐ¿ÑÐ¾ÑÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ ÑÐ¾ÑÐ¼Ð°ÑÑ Ð¸Ð· README Ð¸ Ð½Ð°ÑÑÐ¾Ð»ÑÐ½ÑÑ ÑÐ¾ÑÑÐ¾Ð².',
  mcpServersImportJsonPlaceholder: '{"mcpServers":{"Ð¿ÑÐ¾Ð²ÐµÑÐºÐ°":{"command":"npx","args":["-y","@playwright/mcp@latest"]}}}',
  mcpServersImportJsonErrorTitle: 'ÐÑÐ¸Ð±ÐºÐ° Ð¸Ð¼Ð¿Ð¾ÑÑÐ°',
  mcpServersImportJsonWarningsTitle: 'ÐÑÐµÐ´ÑÐ¿ÑÐµÐ¶Ð´ÐµÐ½Ð¸Ñ Ð¸Ð¼Ð¿Ð¾ÑÑÐ°',
  mcpServersImportJsonEmptyTitle: 'Ð¡ÐµÑÐ²ÐµÑÑ ÐµÑÑ Ð½Ðµ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð½Ñ',
  mcpServersImportJsonEmptySubtitle: 'ÐÑÑÐ°Ð²ÑÑÐµ JSON MCP-ÑÐ¾ÑÑÐ°, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ ÑÐµÑÐ²ÐµÑÑ Ð¿ÐµÑÐµÐ´ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¾Ð¼.',
  mcpServersImportJsonAction: 'ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÐ²ÐµÑÑ',
  mcpServersImportMappingSavedSecret: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ',
  mcpServersImportMappingMachineEnv: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ñ',
  mcpServersImportSecretNamePlaceholder: 'ÐÐ¼Ñ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÐºÑÐµÑÐ°',
  mcpServersImportSecretValuePlaceholder: 'ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÐºÑÐµÑÐ°',
  mcpServersImportMachineEnvPlaceholder: 'ENV_VAR_NAME',
  mcpServersImportMappingMissingSecretName: ({ input }: { input: string }) => `ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÐºÑÐµÑÐ° Ð´Ð»Ñ ${input}.`,
  mcpServersImportMappingMissingSecretValue: ({ input }: { input: string }) =>
    `ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÐºÑÐµÑÐ° Ð´Ð»Ñ ${input} Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÐµÑÑ Ð½Ð° Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ñ.`,
  mcpServersImportMappingMissingMachineEnvName: ({ input }: { input: string }) => `ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ñ Ð´Ð»Ñ ${input}.`,
  mcpServersAuthSavedSecret: 'Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ',
  mcpServersAuthMachineEnv: 'ÐÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ñ',
  mcpServersAuthPlainText: 'ÐÐ±ÑÑÐ½ÑÐ¹ ÑÐµÐºÑÑ',
  mcpServersAuthUnknown: 'ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð°Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ',
  mcpServersAuthNone: 'ÐÐµÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸',
  mcpServersScopeAllMachines: 'ÐÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ',
  mcpServersScopeMachine: 'ÐÐ°ÑÐ¸Ð½Ð°',
  mcpServersScopeWorkspace: 'Ð Ð°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾',
  mcpServersScopeProviderProject: 'ÐÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¿ÑÐ¾ÐµÐºÑÐ° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°',
  mcpServersScopeProviderUser: 'ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ°Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°',
  mcpServersScopeBuiltIn: 'ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹',
  mcpServersStatusActive: 'ÐÐºÑÐ¸Ð²Ð½Ð¾',
  mcpServersStatusAvailable: 'ÐÐ¾ÑÑÑÐ¿Ð½Ð¾',
  mcpServersStatusUnavailable: 'ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾',
  mcpServersStatusDetected: ({ provider }: { provider: string }) => `ÐÐºÐ»ÑÑÐµÐ½Ð¾ Ð² ${provider}`,
  mcpServersStatusDisabledInProvider: ({ provider }: { provider: string }) => `ÐÑÐºÐ»ÑÑÐµÐ½Ð¾ Ð² ${provider}`,
  mcpServersEditorAppliesTo: 'ÐÑÐ¸Ð¼ÐµÐ½ÑÐµÑÑÑ Ðº',
  mcpServersEditorAppliesToSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÑÐ´Ð° Happier Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÑÑ ÑÑÐ¾Ñ ÑÐµÑÐ²ÐµÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.',
  mcpServersAddApplyRule: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ',
  mcpServersAddApplyRuleSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ ÑÑÐ¾Ñ ÑÐµÑÐ²ÐµÑ Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.',
  mcpServersAddApplyRuleHelp: 'Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÐµ ÑÑÐ¾ Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ ÐµÐ³Ð¾ Ð² ÑÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ ÑÐµÑÐ²ÐµÑÐ°.',
  mcpServersAddApplyRuleSave: 'Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ',
  mcpServersDeliveryNativeTitle: 'ÐÐ°ÑÐ¸Ð²Ð½ÑÐ¹ MCP',
  mcpServersDeliveryNativeSubtitle: 'Ð­ÑÐ¾Ñ Ð±ÑÐºÐµÐ½Ð´ Ð¿Ð¾Ð»ÑÑÐ°ÐµÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ Happier ÐºÐ°Ðº Ð½Ð°ÑÐ¸Ð²Ð½ÑÐµ MCP-ÑÐµÑÐ²ÐµÑÑ.',
  mcpServersDeliveryShellBridgeTitle: 'ÐÐ±Ð¾Ð»Ð¾ÑÐµÑÐ½ÑÐ¹ Ð¼Ð¾ÑÑ Happier',
  mcpServersDeliveryShellBridgeSubtitle: 'Ð­ÑÐ¾Ñ Ð±ÑÐºÐµÐ½Ð´ Ð²ÑÐ·ÑÐ²Ð°ÐµÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ Happier ÑÐµÑÐµÐ· Ð¼Ð¾ÑÑ `happier tools`.',
  mcpServersDeliveryUnsupportedTitle: 'ÐÐµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ',
  mcpServersDeliveryUnsupportedSubtitle: 'Ð­ÑÐ¾Ñ Ð±ÑÐºÐµÐ½Ð´ Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿Ð¾Ð»ÑÑÐ°ÐµÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ Happier.',
} as const;

const newSessionMcpTranslationExtension = {
  mcpChipLabel: 'MCP',
  mcpChipLabelWithCount: ({ count }: { count: number }) => `MCP ${count}`,
  mcpModalTitle: 'Ð¡ÐµÑÐ²ÐµÑÑ MCP',
  mcpModalSubtitle: ({ machineName, directory }: { machineName: string; directory: string }) =>
    `ÐÑÐ¾ÑÐ¼Ð¾ÑÑÐ¸ÑÐµ ÑÐµÑÐ²ÐµÑÑ MCP, Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐµ Ð½Ð° ${machineName} Ð´Ð»Ñ ${directory}.`,
  mcpManagedToggleTitle: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÐµ ÑÐµÑÐ²ÐµÑÑ MCP',
  mcpManagedToggleSubtitle: 'ÐÐºÐ»ÑÑÐ°ÑÑ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÐµ ÑÐµÑÐ²ÐµÑÑ MCP, ÐºÐ¾Ð³Ð´Ð° Ð¾Ð½Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.',
  mcpOpenSettingsTitle: 'ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ MCP',
  mcpOpenSettingsSubtitle: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¼Ð¸ ÑÐµÑÐ²ÐµÑÐ°Ð¼Ð¸, Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ°Ð¼Ð¸ Ð¸ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÐ°Ð¼Ð¸ Ð¸Ð¼Ð¿Ð¾ÑÑÐ°.',
  mcpUnavailableNoContextTitle: 'Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ',
  mcpUnavailableNoContextSubtitle: 'ÐÐ»Ñ Ð¿ÑÐµÐ´Ð²Ð°ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ° MCP Ð½ÑÐ¶Ð½Ñ Ð¸ ÑÐµÐ»ÐµÐ²Ð°Ñ Ð¼Ð°ÑÐ¸Ð½Ð°, Ð¸ ÑÐ°Ð±Ð¾ÑÐ°Ñ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ.',
  mcpSelectedSectionTitle: 'ÐÑÐ±ÑÐ°Ð½Ð¾',
  mcpAvailableSectionTitle: 'ÐÐ¾ÑÑÑÐ¿Ð½Ð¾',
  mcpUnavailableSectionTitle: 'ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾',
  mcpDetectedSectionTitle: 'ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾ Ð² ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð²',
  mcpDetectedSectionTitleForAgent: ({ agentName }: { agentName: string }) => `ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾ Ð² ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸ ${agentName}`,
  mcpDetectedEmptyTitle: 'ÐÐµÑ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð½ÑÑ MCP ÑÐµÑÐ²ÐµÑÐ¾Ð²',
  mcpDetectedEmptySubtitle: 'ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾ÑÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð² Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.',
  mcpDetectedUnsupportedTitle: 'ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð½ÑÐµ MCP ÑÐµÑÐ²ÐµÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ',
  mcpDetectedUnsupportedSubtitle: 'ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ ÑÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.',
  mcpHappierSectionTitle: 'Ð¡ÐµÑÐ²ÐµÑÑ MCP Happier',
  mcpHappierEmptyTitle: 'Ð Happier Ð½Ðµ Ð¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ñ ÑÐµÑÐ²ÐµÑÑ MCP',
  mcpHappierEmptySubtitle: 'ÐÐ¿ÑÐµÐ´ÐµÐ»Ð¸ÑÐµ ÑÐµÑÐ²ÐµÑÑ MCP Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¸Ñ Ð² ÑÐµÑÑÐ¸ÑÑ.',
  mcpReasonActiveByDefault: 'ÐÐºÐ»ÑÑÐµÐ½Ð¾ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
  mcpReasonForcedIncluded: 'Ð¢ÑÐµÐ±ÑÐµÑÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸ÐµÐ¹',
  mcpReasonForcedExcluded: 'ÐÑÐºÐ»ÑÑÐµÐ½Ð¾ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸ÐµÐ¹',
  mcpReasonManagedDisabled: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÐµ ÑÐµÑÐ²ÐµÑÑ MCP Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ',
  mcpReasonBindingDisabled: 'ÐÑÐºÐ»ÑÑÐµÐ½Ð¾ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¾Ð¹ ÑÐµÑÐ²ÐµÑÐ°',
  mcpReasonAvailablePortable: 'ÐÐ¾Ð´ÑÐ¾Ð´Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸',
  mcpReasonNotPortable: 'ÐÐµ Ð¿Ð¾Ð´ÑÐ¾Ð´Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸',
} as const;

const settingsAppearanceTranslationExtension = {
  themeProfiles: {
    title: 'Themes',
    editorTitle: 'Theme profile',
    activeGroup: 'Active theme',
    activeFooter: 'Choose the theme used by the interface. Manage custom themes from the themes screen.',
    builtInGroup: 'Built-in themes',
    builtInFooter: 'Built-in themes are read-only. Duplicate one to customize it locally.',
    customGroup: 'Custom themes',
    customFooter: 'Tap a theme to activate it, or use row actions to edit, duplicate, or delete it.',
    defaultTheme: 'Default theme',
    defaultThemeSubtitle: 'Use Happier theme colors without a custom profile',
    active: 'Active',
    customProfileSubtitle: 'Custom local theme profile',
    tapToActivate: 'Tap to activate',
    actionsGroup: 'Theme actions',
    createProfile: 'Create theme',
    createProfileSubtitle: 'Start from any built-in or custom theme',
    importProfile: 'Import theme',
    importProfileSubtitle: 'Paste JSON or choose a Happier theme profile file',
    exportProfile: 'Export theme',
    exportProfileSubtitle: 'Export this theme as JSON',
    presetsGroup: 'Built-in presets',
    presetsFooter: 'Built-in profiles are read-only. Clone one to customize it.',
    presets: {
      premiumDark: 'Crisp Dark',
      pitchDark: 'Pitch Dark',
      sunsetDark: 'Sunset Dark',
      nightDark: 'Night Dark',
      classicDark: 'Classic Dark',
      graphiteDark: 'Graphite Dark',
      tokyoNight: 'Tokyo Night',
      premiumLight: 'Crisp Light',
      paperLight: 'Paper Light',
      catppuccinMocha: 'Catppuccin Mocha',
      catppuccinMacchiato: 'Catppuccin Macchiato',
      catppuccinFrappe: 'Catppuccin FrappÃ©',
      oneDarkPro: 'One Dark Pro',
      monokaiPro: 'Monokai Pro',
      githubDark: 'GitHub Dark',
      darkModern: 'Dark Modern',
      catppuccinLatte: 'Catppuccin Latte',
      githubLight: 'GitHub Light',
    },
    readOnlyPreset: 'Read-only preset',
    clonePreset: 'Clone preset',
    cloneProfile: 'Clone profile',
    duplicateTheme: 'Duplicate theme',
    editProfile: 'Edit profile',
    newProfileName: ({ count }: { count: number }) => `Custom theme ${count}`,
    cloneName: ({ name }: { name: string }) => `${name} copy`,
    detailsGroup: 'Details',
    presetGroup: 'Preset',
    presetSource: 'Preset',
    presetSourceSubtitle: 'Choose a theme to use as the starting point',
    assetAppearance: 'Asset appearance',
    assetAppearanceSubtitle: 'Choose whether this theme uses light or dark app assets.',
    replacePresetTitle: 'Replace current colors?',
    replacePresetSubtitle: 'Changing preset will replace the current draft colors. Unsaved color edits will be discarded.',
    profileName: 'Profile name',
    editorModeGroup: 'Theme mode',
    editorModeFooter: 'This theme edits the color mode selected by its preset.',
    editorMode: 'Variant',
    lightMode: 'Light',
    darkMode: 'Dark',
    previewTitle: 'Theme preview',
    previewSubtitle: 'A local sandbox preview of surfaces, text, controls, state, and syntax colors.',
    previewButton: 'Primary action',
    previewStatus: 'Ready',
    previewCode: 'const theme = "happier";',
    colorInputPlaceholder: '#RRGGBB, rgba(...), transparent',
    tokenSubtitle: 'Public color token override',
    recentColors: 'Recent colors',
    colorPickerFallback: 'Enter a color value or reuse a recent color.',
    invalidColor: 'Use hex, rgb(...), rgba(...), or transparent.',
    invalidProfileName: 'Invalid profile name.',
    profileLimitReached: 'Theme limit reached.',
    contrastWarning: 'Low contrast for this token pair. You can still save or reset.',
    resetToken: 'Reset token',
    resetGroup: 'Reset and deactivate',
    resetMode: 'Reset theme colors',
    deactivateProfile: 'Use default theme',
    deactivateProfileSubtitle: 'Deactivate the custom profile and keep it saved',
    deleteProfile: 'Delete profile',
    deleteProfileSubtitle: 'Remove this local custom theme profile',
    saveAndActivate: 'Save & Activate',
    missingProfile: 'Theme profile not found',
    importFooter: ({ formats }: { formats: string }) => `Supported formats: ${formats}. Unknown tokens are reported as warnings.`,
    importJson: 'Theme JSON',
    importJsonPlaceholder: "Paste your theme's JSON here",
    importFile: 'Choose file',
    importWarnings: ({ count }: { count: number }) => `${count} warning(s) were found while importing.`,
    importErrors: {
      invalidJson: 'The pasted text is not valid JSON.',
      unsupportedSchema: 'This theme profile version is not supported.',
      invalidProfile: 'This theme profile could not be imported.',
      tooLarge: 'This theme profile JSON is too large.',
    },
    exportFooter: 'Exported JSON includes all public color token values for this theme.',
    exportJson: 'Export JSON',
    copyExportJson: 'Copy JSON',
    downloadExportJson: 'Download JSON',
    noProfiles: 'No custom themes yet',
    groups: {
      background: 'Background',
      surface: 'Surfaces',
      border: 'Borders',
      effect: 'Effects',
      chrome: 'Chrome',
      text: 'Text',
      state: 'State',
      control: 'Controls',
      composer: 'Composer',
      message: 'Messages',
      syntax: 'Syntax',
      versionControl: 'Version control',
      diff: 'Diffs',
      permission: 'Permissions',
      overlay: 'Overlays',
    },
  },
  sessionListDensity: {
    title: 'ÐÐ»Ð¾ÑÐ½Ð¾ÑÑÑ ÑÐ¿Ð¸ÑÐºÐ° ÑÐµÑÑÐ¸Ð¹',
    subtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑÑÑ Ð½Ð° Ð±Ð¾ÐºÐ¾Ð²Ð¾Ð¹ Ð¿Ð°Ð½ÐµÐ»Ð¸',
    detailed: 'ÐÐ¾Ð´ÑÐ¾Ð±Ð½Ð°Ñ',
    detailedDescription: 'ÐÐ¾Ð»Ð½Ð¾ÑÐ°Ð·Ð¼ÐµÑÐ½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ñ Ð°Ð²Ð°ÑÐ°ÑÐ°Ð¼Ð¸ Ð¸ ÑÑÐ°ÑÑÑÐ¾Ð¼',
    cozy: 'Ð¡ÑÐµÐ´Ð½ÑÑ',
    cozyDescription: 'ÐÐ¾Ð»ÐµÐµ ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ñ Ð°Ð²Ð°ÑÐ°ÑÐ°Ð¼Ð¸',
    narrow: 'Ð£Ð·ÐºÐ°Ñ',
    narrowDescription: 'Ð£Ð·ÐºÐ¸Ðµ ÑÑÑÐ¾ÐºÐ¸ Ñ Ð¼Ð¸ÐºÑÐ¾Ð°Ð²Ð°ÑÐ°ÑÐ°Ð¼Ð¸',
  },
} as const;

const acpCatalogTranslationExtension = {
  settings: {
    acpCatalog: 'ACP-Ð±ÑÐºÐµÐ½Ð´Ñ',
    acpCatalogSubtitle: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¼Ð¸ Ð¸ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¼Ð¸ ACP-Ð±ÑÐºÐµÐ½Ð´Ð°Ð¼Ð¸',
    acpCatalogBuiltIn: 'ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ ACP',
    acpCatalogBuiltInFooter:
      'ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ ÑÐ½Ð¸Ð²ÐµÑÑÐ°Ð»ÑÐ½ÑÐµ Ð°Ð³ÐµÐ½ÑÑ ACP Ð¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ñ Ð² Ð¾Ð±ÑÐµÐ¼ ÐºÐ°ÑÐ°Ð»Ð¾Ð³Ðµ Ð¸ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑÑÑ ÑÐµÑÐµÐ· Ð¾Ð±ÑÑÑ ÑÑÐµÐ´Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ ACP.',
    acpCatalogBackends: 'ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ðµ Ð±ÑÐºÐµÐ½Ð´Ñ',
    acpCatalogBackendsFooter:
      'ÐÐ°Ð¶Ð´ÑÐ¹ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ Ð±ÑÐºÐµÐ½Ð´ â ÑÑÐ¾ Ð²ÑÐ±Ð¸ÑÐ°ÐµÐ¼Ð°Ñ CLI-ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ, ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð°Ñ Ñ ACP, ÑÐ¾ ÑÐ²Ð¾Ð¸Ð¼ Ð·Ð°Ð¿ÑÑÐºÐ¾Ð¼, Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼Ð¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¸ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÐ°Ð¼Ð¸ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸.',
    acpCatalogBackendsEmptyTitle: 'ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ñ ACP-Ð±ÑÐºÐµÐ½Ð´Ð¾Ð² Ð½ÐµÑ',
    acpCatalogBackendsEmptySubtitle: 'ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð±ÑÐºÐµÐ½Ð´, ÑÑÐ¾Ð±Ñ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¹ Ð´Ð»Ñ Ð²ÑÐ±Ð¾ÑÐ° Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ ACP-Ð±ÑÐºÐµÐ½Ð´.',
    acpCatalogAddBackend: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ACP-Ð±ÑÐºÐµÐ½Ð´',
    acpCatalogAddBackendSubtitle: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ ACP-Ð±ÑÐºÐµÐ½Ð´',
    acpCatalogBackendEditorTitle: 'ACP-Ð±ÑÐºÐµÐ½Ð´',
    acpCatalogBasics: 'ÐÑÐ½Ð¾Ð²Ð½Ð¾Ðµ',
    acpCatalogLauncher: 'ÐÐ°Ð¿ÑÑÐº',
    acpCatalogEnv: 'ÐÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ',
    acpCatalogAddEnv: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ',
    acpCatalogAddEnvSubtitle: 'Ð¡Ð¾ÑÑÐ°Ð½ÑÐ¹ÑÐµ Ð»Ð¸ÑÐµÑÐ°Ð»ÑÐ½ÑÐµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð¸Ð»Ð¸ Ð¿ÑÐ¸Ð²ÑÐ·ÑÐ²Ð°Ð¹ÑÐµ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ ÑÐµÐºÑÐµÑÑ',
    acpCatalogEnvEmptyTitle: 'ÐÐµÑ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ',
    acpCatalogEnvEmptySubtitle: 'ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ° Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð±ÑÐºÐµÐ½Ð´Ð°.',
    acpCatalogAuth: 'ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ',
    acpCatalogAuthSupport: 'ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸',
    acpCatalogAuthParser: 'ÐÐ°ÑÑÐµÑ ÑÑÐ°ÑÑÑÐ°',
    acpCatalogCapabilities: 'ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸',
    acpCatalogTransportProfile: 'ÐÑÐ¾ÑÐ¸Ð»Ñ ÑÑÐ°Ð½ÑÐ¿Ð¾ÑÑÐ°',
    acpCatalogSupportsLoadSession: 'ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÐ°Ð½ÑÐ¾Ð²',
    acpCatalogSupportsModes: 'ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° ÑÐµÐ¶Ð¸Ð¼Ð¾Ð²',
    acpCatalogSupportsModels: 'ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹',
    acpCatalogSupportsConfigOptions: 'ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÐ¾Ð² ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸',
    acpCatalogPromptImageSupport: 'ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ð¹ Ð² Ð¿ÑÐ¾Ð¼Ð¿ÑÐµ',
    acpCatalogFieldId: 'ID',
    acpCatalogFieldName: 'ÐÐ¼Ñ',
    acpCatalogFieldTitle: 'ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ',
    acpCatalogFieldDescription: 'ÐÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ',
    acpCatalogFieldCommand: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð°',
    acpCatalogFieldArgs: 'ÐÑÐ³ÑÐ¼ÐµÐ½ÑÑ (Ð¿Ð¾ Ð¾Ð´Ð½Ð¾Ð¼Ñ Ð½Ð° ÑÑÑÐ¾ÐºÑ)',
    acpCatalogMachineLoginKey: 'ÐÐ»ÑÑ Ð²ÑÐ¾Ð´Ð° Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ',
    acpCatalogDocsUrl: 'URL Ð´Ð¾ÐºÑÐ¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸',
    acpCatalogLoginCommand: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð° Ð²ÑÐ¾Ð´Ð°',
    acpCatalogLoginArgs: 'ÐÑÐ³ÑÐ¼ÐµÐ½ÑÑ Ð²ÑÐ¾Ð´Ð° (Ð¿Ð¾ Ð¾Ð´Ð½Ð¾Ð¼Ñ Ð½Ð° ÑÑÑÐ¾ÐºÑ)',
    acpCatalogStatusCommand: 'Ð¢Ð¾ÐºÐµÐ½Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ ÑÑÐ°ÑÑÑÐ° (Ð¿Ð¾ Ð¾Ð´Ð½Ð¾Ð¼Ñ Ð½Ð° ÑÑÑÐ¾ÐºÑ)',
    acpCatalogDefaultMode: 'Ð ÐµÐ¶Ð¸Ð¼ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
    acpCatalogDefaultModel: 'ÐÐ¾Ð´ÐµÐ»Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
    acpCatalogDeleteBackendTitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ ACP-Ð±ÑÐºÐµÐ½Ð´?',
    acpCatalogDeleteBackendConfirm: ({ name }: { name: string }) => `Ð£Ð´Ð°Ð»Ð¸ÑÑ Â«${name}Â»?`,
    acpCatalogValidationFailed: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÐºÐ°ÑÐ°Ð»Ð¾Ð³Ð° ACP Ð½ÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½Ñ.',
  },
  newSession: {},
} as const;

const memoryEmbeddingsTranslationExtension = {
  status: {
    embeddingsTitle: 'Ð¡ÑÐµÐ´Ð° Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð²',
    embeddingsProviderTitle: 'ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð²',
    embeddingsModelTitle: 'ÐÐ¾Ð´ÐµÐ»Ñ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð²',
    embeddingsDisabled: 'Ð­Ð¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ',
    embeddingsReady: 'Ð­Ð¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¸ Ð³Ð¾ÑÐ¾Ð²Ñ',
    embeddingsDownloading: 'ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð²',
    embeddingsFallback: 'Ð­Ð¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ; Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÐµÐ¶Ð¸Ð¼ ÑÐ¾Ð»ÑÐºÐ¾ ÑÐµÐºÑÑÐ°',
    embeddingsUnavailable: 'Ð­Ð¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ',
    embeddingsError: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¸Ð½Ð¸ÑÐ¸Ð°Ð»Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¸',
    embeddingsProviderLocal: 'ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ',
    embeddingsProviderOpenAiCompatible: 'Ð­Ð½Ð´Ð¿Ð¾Ð¸Ð½Ñ, ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐ¹ Ñ OpenAI',
  },
  embeddings: {
    groupTitle: 'Ð­Ð¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¸',
    groupFooter:
      'ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾: ÑÐ»ÑÑÑÐ¸ÑÐµ ÑÐ°Ð½Ð¶Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð³Ð»ÑÐ±Ð¾ÐºÐ¾Ð³Ð¾ Ð¿Ð¾Ð¸ÑÐºÐ° Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð¹ Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð¸Ð»Ð¸ ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ°, ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ð³Ð¾ Ñ OpenAI.',
    mode: {
      title: 'Ð ÐµÐ¶Ð¸Ð¼ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð²',
      options: {
        disabledTitle: 'ÐÑÐºÐ».',
        disabledSubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÑÐµÐºÑÑÐ¾Ð²Ð¾Ðµ ÑÐ°Ð½Ð¶Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð´Ð»Ñ Ð³Ð»ÑÐ±Ð¾ÐºÐ¾Ð³Ð¾ Ð¿Ð¾Ð¸ÑÐºÐ°',
        balancedTitle: 'Ð¡Ð±Ð°Ð»Ð°Ð½ÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹',
        balancedSubtitle: 'ÐÑÑÑÑÑÐ¹ Ð¿ÑÐ¾Ð²ÐµÑÐµÐ½Ð½ÑÐ¹ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿ÑÐµÑÐµÑ',
        longContextTitle: 'ÐÐ»Ð¸Ð½Ð½ÑÐ¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ',
        longContextSubtitle: 'ÐÑÑÑÐµ Ð´Ð»Ñ Ð±Ð¾Ð»ÐµÐµ ÐºÑÑÐ¿Ð½ÑÑ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÐ¾Ð² Ð±ÐµÑÐµÐ´Ñ',
        qualityTitle: 'ÐÐ°ÑÐµÑÑÐ²Ð¾',
        qualitySubtitle: 'ÐÐ¾Ð»ÐµÐµ Ð´Ð¾ÑÐ¾Ð³Ð¾Ð¹ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿ÑÐµÑÐµÑ Ð´Ð»Ñ Ð¾ÑÐµÐ½ÐºÐ¸',
        customTitle: 'ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹',
        customSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐ²Ð¾ÐµÐ³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¸ Ð¼Ð¾Ð´ÐµÐ»Ñ',
      },
    },
    provider: {
      title: 'ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ',
      options: {
        localTitle: 'ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ',
        localSubtitle: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑÑÑ Happier Ð¸ Ð·Ð°Ð³ÑÑÐ¶Ð°ÐµÑÑÑ Ð¿ÑÐ¸ Ð¿ÐµÑÐ²Ð¾Ð¼ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸',
        openAiCompatibleTitle: 'Ð­Ð½Ð´Ð¿Ð¾Ð¸Ð½Ñ, ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐ¹ Ñ OpenAI',
        openAiCompatibleSubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐ²Ð¾Ð¹ ÑÐµÑÐ²ÐµÑ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð² Ð¸ APIâÐºÐ»ÑÑ',
      },
    },
    notSet: 'ÐÐµ Ð·Ð°Ð´Ð°Ð½Ð¾',
    secretSet: 'ÐÐ°Ð´Ð°Ð½Ð¾',
    secretNotSet: 'ÐÐµ Ð·Ð°Ð´Ð°Ð½Ð¾',
    queryPrefixTitle: 'ÐÑÐµÑÐ¸ÐºÑ Ð·Ð°Ð¿ÑÐ¾ÑÐ°',
    queryPrefixPromptBody:
      'ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ Ð¿ÑÐµÑÐ¸ÐºÑ, Ð´Ð¾Ð±Ð°Ð²Ð»ÑÐµÐ¼ÑÐ¹ Ðº Ð¿Ð¾Ð¸ÑÐºÐ¾Ð²ÑÐ¼ Ð·Ð°Ð¿ÑÐ¾ÑÐ°Ð¼ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð¿ÐµÑÐµÐ´ Ð¿Ð¾ÑÑÑÐ¾ÐµÐ½Ð¸ÐµÐ¼ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð².',
    documentPrefixTitle: 'ÐÑÐµÑÐ¸ÐºÑ Ð´Ð¾ÐºÑÐ¼ÐµÐ½ÑÐ°',
    documentPrefixPromptBody:
      'ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ Ð¿ÑÐµÑÐ¸ÐºÑ, Ð´Ð¾Ð±Ð°Ð²Ð»ÑÐµÐ¼ÑÐ¹ Ðº Ð¸Ð½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¼ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÐ°Ð¼ Ð¿Ð°Ð¼ÑÑÐ¸ Ð¿ÐµÑÐµÐ´ Ð¿Ð¾ÑÑÑÐ¾ÐµÐ½Ð¸ÐµÐ¼ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð².',
    openAi: {
      baseUrlTitle: 'ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL',
      baseUrlPromptBody: 'ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð±Ð°Ð·Ð¾Ð²ÑÐ¹ URL Ð´Ð»Ñ Ð²Ð°ÑÐµÐ³Ð¾ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ° ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð², ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ð³Ð¾ Ñ OpenAI.',
      modelTitle: 'Ð£Ð´Ð°Ð»ÑÐ½Ð½Ð°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ',
      modelPromptBody: 'ÐÐ²ÐµÐ´Ð¸ÑÐµ id Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð² Ð´Ð»Ñ Ð·Ð°Ð¿ÑÐ¾ÑÐ° Ðº ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð¼Ñ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÑ.',
      apiKeyTitle: 'API-ÐºÐ»ÑÑ',
      apiKeyPromptBody: 'ÐÐ²ÐµÐ´Ð¸ÑÐµ APIâÐºÐ»ÑÑ, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐ¹ Ð´Ð»Ñ ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ° ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð².',
      dimensionsTitle: 'Ð Ð°Ð·Ð¼ÐµÑÐ½Ð¾ÑÑÑ',
      dimensionsPromptBody: 'ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾Ðµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ ÑÐ°Ð·Ð¼ÐµÑÐ½Ð¾ÑÑÐ¸ Ð²ÑÐ²Ð¾Ð´Ð° Ð´Ð»Ñ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ¾Ð², ÐºÐ¾ÑÐ¾ÑÑÐµ ÑÑÐ¾ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÑÑ.',
    },
    advanced: {
      ftsWeightTitle: 'ÐÐµÑ ÑÐµÐºÑÑÐ¾Ð²Ð¾Ð³Ð¾ ÑÐ°Ð½Ð¶Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ',
      ftsWeightPromptBody: 'ÐÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½ÑÐ¹ Ð²ÐµÑ Ð¿Ð¾Ð»Ð½Ð¾ÑÐµÐºÑÑÐ¾Ð²Ð¾Ð³Ð¾ ÑÐ°Ð½Ð¶Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ SQLite Ð¿ÑÐ¸ Ð¾Ð±ÑÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ð¸ ÑÐµÐ·ÑÐ»ÑÑÐ°ÑÐ¾Ð².',
      embeddingWeightTitle: 'ÐÐµÑ ÑÐ°Ð½Ð¶Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð²',
      embeddingWeightPromptBody: 'ÐÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½ÑÐ¹ Ð²ÐµÑ ÑÑÐ¾Ð´ÑÑÐ²Ð° ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð² Ð¿ÑÐ¸ Ð¾Ð±ÑÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ð¸ ÑÐµÐ·ÑÐ»ÑÑÐ°ÑÐ¾Ð².',
    },
  },
} as const;

const promptLibraryUxRefinementTranslationExtension = {
  ru: {
    promptsSubtitle: 'ÐÐµÑÐµÐ¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐµ Ð´Ð¾ÐºÑÐ¼ÐµÐ½ÑÑ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ¾Ð²',
    skillsSubtitle: 'ÐÐµÑÐµÐ¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐµ Ð¿Ð°ÐºÐµÑÑ Ð½Ð°Ð²ÑÐºÐ¾Ð²',
    addPrompt: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ',
    addPromptSubtitle: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð´Ð¾ÐºÑÐ¼ÐµÐ½Ñ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ°',
    addSkill: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð½Ð°Ð²ÑÐº',
    addSkillSubtitle: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð¿Ð°ÐºÐµÑ Ð½Ð°Ð²ÑÐºÐ°',
    newTemplateSubtitle: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð¿ÐµÑÐµÐ¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐ¹ slash-ÑÐ°Ð±Ð»Ð¾Ð½',
    noPrompts: 'ÐÑÐ¾Ð¼Ð¿ÑÐ¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ',
    noPromptsSubtitle: 'Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¿ÑÐ¾Ð¼Ð¿Ñ, ÑÑÐ¾Ð±Ñ Ð½Ð°ÑÐ°ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ°Ð±Ð»Ð¾Ð½Ñ Ð¸ Ð´Ð¾Ð¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ðº ÑÐ¸ÑÑÐµÐ¼Ð½Ð¾Ð¼Ñ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ.',
    noSkills: 'ÐÐ°Ð²ÑÐºÐ¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ',
    noSkillsSubtitle: 'Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¿Ð°ÐºÐµÑ Ð½Ð°Ð²ÑÐºÐ°, ÑÑÐ¾Ð±Ñ Ð¿ÐµÑÐµÐ¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¸Ð½ÑÑÑÑÐºÑÐ¸Ð¸ Ð¸Ð· SKILL.md.',
    imported: 'ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾',
    builtIn: 'ÐÑÑÑÐ¾ÐµÐ½Ð½Ð¾Ðµ',
    general: 'ÐÐ±ÑÐµÐµ',
    promptNameLabel: 'ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ°',
    promptContent: 'Ð¡Ð¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ°',
    skillNameLabel: 'ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð½Ð°Ð²ÑÐºÐ°',
    skillContent: 'Ð¡Ð¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ SKILL.md',
    supportingFiles: 'ÐÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÐµ ÑÐ°Ð¹Ð»Ñ',
    supportingFilesEmptyTitle: 'ÐÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÑ ÑÐ°Ð¹Ð»Ð¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ',
    supportingFilesEmptySubtitle: 'ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿ÐµÑÐµÐ¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐµ ÑÐ°Ð¹Ð»Ñ, ÑÑÐ¾Ð±Ñ ÑÐºÑÐ¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¸Ñ Ð²Ð¼ÐµÑÑÐµ Ñ ÑÑÐ¸Ð¼ Ð½Ð°Ð²ÑÐºÐ¾Ð¼.',
    supportingFilesSaveFirstTitle: 'Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÐµ ÑÑÐ¾Ñ Ð½Ð°Ð²ÑÐº',
    supportingFilesSaveFirstSubtitle: 'Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐ¾Ð·Ð´Ð°Ð¹ÑÐµ Ð½Ð°Ð²ÑÐº, Ð° Ð·Ð°ÑÐµÐ¼ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÐ¹ÑÐµ Ð²ÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÐµ ÑÐ°Ð¹Ð»Ñ.',
    addSupportingFile: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð²ÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ°Ð¹Ð»',
    addSupportingFileSubtitle: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÐµÑÐµ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð¹Ð» Ð² ÑÑÐ¾Ð¼ Ð¿Ð°ÐºÐµÑÐµ Ð½Ð°Ð²ÑÐºÐ°',
    editSupportingFile: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð²ÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ°Ð¹Ð»',
    newSupportingFile: 'ÐÐ¾Ð²ÑÐ¹ Ð²ÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ°Ð¹Ð»',
    supportingFilePathLabel: 'ÐÑÑÑ Ðº ÑÐ°Ð¹Ð»Ñ',
    supportingFilePathPlaceholder: 'templates/review.md',
    supportingFileContent: 'Ð¡Ð¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ ÑÐ°Ð¹Ð»Ð°',
    supportingFileTextSubtitle: 'Ð¢ÐµÐºÑÑÐ¾Ð²ÑÐ¹ ÑÐ°Ð¹Ð»',
    supportingFileBinarySubtitle: 'ÐÐ¸Ð½Ð°ÑÐ½ÑÐ¹ ÑÐ°Ð¹Ð» Â· ÑÐ¾Ð»ÑÐºÐ¾ ÑÐºÑÐ¿Ð¾ÑÑ',
    deleteSupportingFileTitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð²ÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ°Ð¹Ð»?',
    deleteSupportingFileConfirm: 'Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ ÑÐ°Ð¹Ð» Ð¸Ð· Ð¿Ð°ÐºÐµÑÐ° Ð½Ð°Ð²ÑÐºÐ°.',
    linkedAssetsCount: ({ count }: { count: number }) => `${count} ÑÐºÑÐ¿Ð¾ÑÑ${count === 1 ? '' : 'Ð¾Ð²'}`,
    manageExternalAssets: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÑÑ Ð²Ð½ÐµÑÐ½Ð¸Ð¼Ð¸ ÑÐµÑÑÑÑÐ°Ð¼Ð¸',
    deleteLibraryItemTitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ»ÐµÐ¼ÐµÐ½Ñ Ð±Ð¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÐ¸?',
    deleteLibraryItemBody:
      'Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ ÑÐ»ÐµÐ¼ÐµÐ½Ñ Ð¸Ð· Ð±Ð¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÐ¸ Ð¸ Ð¾ÑÐ²ÑÐ¶ÐµÑ ÑÐ°Ð±Ð»Ð¾Ð½Ñ Ð¸Ð»Ð¸ Ð´Ð¾Ð¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ðº ÑÐ¸ÑÑÐµÐ¼Ð½Ð¾Ð¼Ñ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ, ÐºÐ¾ÑÐ¾ÑÑÐµ Ð½Ð° Ð½ÐµÐ³Ð¾ ÑÑÑÐ»Ð°ÑÑÑÑ.',
    folders: 'ÐÐ°Ð¿ÐºÐ¸',
    foldersSubtitle: 'ÐÑÐ³Ð°Ð½Ð¸Ð·ÑÐ¹ÑÐµ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ Ð¸ Ð½Ð°Ð²ÑÐºÐ¸ Ð¿Ð¾ Ð¸Ð¼ÐµÐ½Ð¾Ð²Ð°Ð½Ð½ÑÐ¼ Ð¿Ð°Ð¿ÐºÐ°Ð¼',
    addFolder: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    addFolderSubtitle: 'Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¿Ð°Ð¿ÐºÑ Ð´Ð»Ñ ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ¾Ð² Ð±Ð¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÐ¸',
    foldersEmptyTitle: 'ÐÐ°Ð¿Ð¾Ðº Ð¿Ð¾ÐºÐ° Ð½ÐµÑ',
    foldersEmptySubtitle: 'Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¿Ð°Ð¿ÐºÑ, ÑÑÐ¾Ð±Ñ ÑÐ¿Ð¾ÑÑÐ´Ð¾ÑÐ¸ÑÑ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ Ð¸ Ð½Ð°Ð²ÑÐºÐ¸.',
    renameFolder: 'ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    deleteFolderTitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ?',
    deleteFolderBody: 'Ð­ÑÐ¾ ÑÐ½Ð¸Ð¼ÐµÑ Ð½Ð°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿Ð°Ð¿ÐºÐ¸ Ñ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ¾Ð² Ð¸ Ð½Ð°Ð²ÑÐºÐ¾Ð², ÐºÐ¾ÑÐ¾ÑÑÐµ ÐµÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ.',
    folderUsageCount: ({ count }: { count: number }) => `${count} ÑÐ»ÐµÐ¼ÐµÐ½Ñ${count === 1 ? '' : 'Ð¾Ð²'}`,
    folderLabel: 'ÐÐ°Ð¿ÐºÐ°',
    folderPlaceholder: 'ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð¿Ð°Ð¿ÐºÐ¸',
    tagsLabel: 'Ð¢ÐµÐ³Ð¸',
    tagsPlaceholder: 'ÑÐµÐ³-Ð¾Ð´Ð¸Ð½, ÑÐµÐ³-Ð´Ð²Ð°',
    addToStackSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐ¾Ð¼Ð¿Ñ Ð¸Ð»Ð¸ Ð½Ð°Ð²ÑÐº, ÑÑÐ¾Ð±Ñ Ð´Ð¾Ð±Ð°Ð²Ð¸ÑÑ ÑÑÐ´Ð°',
    externalAssetsImportAction: 'ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ',
    externalAssetsLinkedTo: ({ title }: { title: string }) => `Ð¡Ð²ÑÐ·Ð°Ð½Ð¾ Ñ ${title}`,
    externalAssetsExportTarget: 'ÐÐ°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ',
    externalAssetsInstallMethod: 'Ð¡Ð¿Ð¾ÑÐ¾Ð± ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸',
    externalAssetsInstallMethodCopy: 'ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð¹Ð»Ñ',
    externalAssetsInstallMethodCopySubtitle: 'ÐÐ°Ð¿Ð¸ÑÑÐ²Ð°ÐµÑ Ð¾ÑÐ´ÐµÐ»ÑÐ½ÑÑ ÐºÐ¾Ð¿Ð¸Ñ Ð² Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ðµ Ð¼ÐµÑÑÐ¾ Ð½Ð°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ',
    externalAssetsInstallMethodSymlink: 'Ð¡Ð¸Ð¼Ð²Ð¾Ð»Ð¸ÑÐµÑÐºÐ°Ñ ÑÑÑÐ»ÐºÐ° (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)',
    externalAssetsInstallMethodSymlinkSubtitle:
      'Ð¡Ð²ÑÐ·ÑÐ²Ð°ÐµÑ Ð¼ÐµÑÑÐ¾ Ð½Ð°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ñ ÐºÐ¾Ð¿Ð¸ÐµÐ¹ Ð¿Ð¾Ð´ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸ÐµÐ¼ Happier Ð´Ð»Ñ Ð±Ð¾Ð»ÐµÐµ Ð¿ÑÐ¾ÑÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹',
    registriesAddGitSourceSubtitle: 'ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Git-ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹ Ð¸Ð»Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ ÐºÐ¾Ð¿Ð¸Ñ ÐºÐ°Ðº Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº ÑÐµÐµÑÑÑÐ°',
    registriesSourceTitleLabel: 'ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ°',
    registriesSourceUrlLabel: 'URL ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ Ð¸Ð»Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿ÑÑÑ',
    registriesSearchLabel: 'ÐÐ¾Ð¸ÑÐº Ð² ÑÐµÐµÑÑÑÐµ',
    registriesSearchPlaceholder: 'ÐÑÐ¸ÑÐµ Ð½Ð°Ð²ÑÐºÐ¸ (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ: design)',
    registriesItemSource: 'ÐÑÑÐ¾Ð´Ð½ÑÐ¹ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹',
    registriesItemPath: 'ÐÑÑÑ Ð² ÑÐµÐµÑÑÑÐµ',
    registriesItemFiles: 'ÐÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÐµ ÑÐ°Ð¹Ð»Ñ',
    registriesItemPreview: 'ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ SKILL.md',
    registriesItemPreviewUnavailable: 'ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ° ÑÐµÐµÑÑÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ SKILL.md.',
    registriesItemImportSubtitle: 'ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÑÐ¹ÑÐµ ÑÑÐ¾Ñ Ð¿Ð°ÐºÐµÑ Ð½Ð°Ð²ÑÐºÐ° Ð² Ð±Ð¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÑ Happier',
    registriesItemInstallAction: 'Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ñ',
    registriesItemInstallConfirmTitle: 'Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ»ÐµÐ¼ÐµÐ½Ñ ÑÐµÐµÑÑÑÐ°?',
    registriesItemInstallConfirmBody: 'Ð­ÑÐ¾ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÑÐµÑ Ð½Ð°Ð²ÑÐº Ð² Ð²Ð°ÑÑ Ð±Ð¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÑ Ð¸ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ ÐµÐ³Ð¾ Ð² Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ðµ Ð¼ÐµÑÑÐ¾ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ.',
    templateTargetPromptLabel: 'ÐÑÐ¾Ð¼Ð¿Ñ',
    templateTargetPromptPlaceholder: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐ¾Ð¼Ð¿Ñ',
    editSelectedPrompt: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ',
    editSelectedPromptDisabled: 'Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐ¾Ð¼Ð¿Ñ',
    templateNameLabel: 'ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ ÑÐ°Ð±Ð»Ð¾Ð½Ð°',
    templateTokenLabel: 'Slash-ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°',
    templatesEmptyTitle: 'Ð¨Ð°Ð±Ð»Ð¾Ð½Ð¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ',
    templatesEmptySubtitle: 'Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ slash-ÑÐ°Ð±Ð»Ð¾Ð½, ÑÑÐ¾Ð±Ñ Ð±ÑÑÑÑÐ¾ Ð²ÑÑÐ°Ð²Ð»ÑÑÑ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ.',
    librarySearchPlaceholder: 'ÐÐ¾Ð¸ÑÐº Ð² Ð±Ð¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÐµ',
  },
} as const;

const sessionHandoffTranslationExtensions = {
  ru: {
    transferSessionData: {
      title: "ÐÐµÑÐµÐ½ÐµÑÑÐ¸ Ð´Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
      subtitle: "ÐÐ¾Ð¿Ð¸ÑÑÐµÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐ° ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð¹ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ. ÐÑÐºÐ»ÑÑÐ¸ÑÐµ, ÐµÑÐ»Ð¸ Ð¾Ð½Ð° ÑÐ¶Ðµ ÑÐ°Ð¼.",
      checking: "ÐÑÐ¾Ð²ÐµÑÐºÐ° Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÐ¸ Ð½Ð° Ð¾Ð±Ð¾Ð¸Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°Ñâ¦",
      agentRequiresTransfer: "ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ ÐÐ³ÐµÐ½ÑÐ° ÑÑÐµÐ±ÑÐµÑÑÑ Ð¿ÐµÑÐµÐ½Ð¾Ñ Ð´Ð°Ð½Ð½ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¼ÐµÐ¶Ð´Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°Ð¼Ð¸.",
      updateRequired: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier Ð½Ð° Ð¾Ð±Ð¾Ð¸Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°Ñ, ÑÑÐ¾Ð±Ñ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ ÑÑÑ Ð¾Ð¿ÑÐ¸Ñ.",
      sessionMissing: "ÐÐ° ÑÐµÐ»ÐµÐ²Ð¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð½ÐµÑ Ð¸ÑÑÐ¾ÑÐ¸Ð¸ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸. ÐÐºÐ»ÑÑÐ¸ÑÐµ Â«ÐÐµÑÐµÐ½ÐµÑÑÐ¸ Ð´Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸Â» Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
      workspaceRequiresTransfer: "ÐÐºÐ»ÑÑÐ¸ÑÐµ Â«ÐÐµÑÐµÐ½ÐµÑÑÐ¸ Ð´Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸Â», ÑÑÐ¾Ð±Ñ ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¸Ð»Ð¸ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð¹Ð»Ñ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð°.",
    },
    activeWarning: {
      title: 'Ð­ÑÐ¾Ñ ÑÐµÐ°Ð½Ñ Ð²ÑÐµ ÐµÑÐµ Ð·Ð°Ð¿ÑÑÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ',
      message: 'ÐÐµÑÐµÐ´ Ð¿ÐµÑÐµÐ´Ð°ÑÐµÐ¹ Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ðµ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾ Happier Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ ÑÑÐ¾Ñ ÑÐµÐ°Ð½Ñ Ð½Ð° ÑÐµÐºÑÑÐµÐ¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
      confirm: 'ÐÐµÑÐµÐ´Ð°ÑÑ Ð¸ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð´ÐµÑÑ',
    },
    progress: {
      title: 'ÐÐµÑÐµÐ´Ð°ÑÐ° ÑÐµÑÑÐ¸Ð¸',
      message: 'ÐÐ¾Ð´Ð³Ð¾ÑÐ°Ð²Ð»Ð¸Ð²Ð°ÐµÐ¼ ÑÐµÐ»ÐµÐ²ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ Ð¿ÐµÑÐµÐ½Ð¾ÑÐ¸Ð¼ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸.',
      planned: 'ÐÐ°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾',
      transferred: 'ÐÐµÑÐµÐ´Ð°Ð½Ð¾',
      remaining: 'ÐÑÑÐ°Ð»Ð¾ÑÑ',
      timeline: {
        scanSource: 'Ð¡ÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ°',
        plan: 'ÐÐ»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹',
        transferBlobs: 'ÐÐµÑÐµÐ´Ð°ÑÐ° ÑÐ°Ð¹Ð»Ð¾Ð²',
        stageTarget: 'ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²ÐºÐ° ÑÐµÐ»Ð¸',
        apply: 'ÐÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹',
        importSession: 'ÐÐ¼Ð¿Ð¾ÑÑ ÑÐµÑÑÐ¸Ð¸',
        finalize: 'ÐÐ°Ð²ÐµÑÑÐµÐ½Ð¸Ðµ',
      },
    },
    failure: {
      title: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ´Ð°ÑÑ ÑÐµÑÑÐ¸Ñ',
      message: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ Ð¿ÐµÑÐµÐ´Ð°ÑÑ. ÐÑ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾Ð¿ÑÑÐºÑ.',
    },
    recovery: {
      title: 'Ð¡ÐµÐ°Ð½Ñ Ð±ÑÐ» Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½ Ð·Ð´ÐµÑÑ Ð´Ð¾ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ Ð¿ÐµÑÐµÐ´Ð°ÑÐ¸',
      messageAfterSourceStop:
        'Happier ÑÐ¶Ðµ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ð» ÑÑÐ¾Ñ ÑÐµÐ°Ð½Ñ Ð½Ð° ÑÐµÐºÑÑÐµÐ¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ, Ð½Ð¾ Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ Ð·Ð°Ð¿ÑÑÐº Ð½Ð° ÑÐµÐ»ÐµÐ²Ð¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ. ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ ÐµÐ³Ð¾ Ð·Ð´ÐµÑÑ Ð¸Ð»Ð¸ Ð¾ÑÑÐ°Ð²ÑÑÐµ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½ÑÐ¼, Ð¿Ð¾ÐºÐ° Ð²Ð¾ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑÐµ ÑÐµÐ»ÐµÐ²Ð¾Ðµ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾.',
      restartOnSource: 'ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð½Ð° Ð¸ÑÑÐ¾Ð´Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ',
      keepStopped: 'ÐÑÑÐ°Ð²Ð¸ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½Ð¾Ð¹',
    },
  },
} as const;

const settingsSessionHandoffTranslationExtensions = {
  ru: {
    title: 'ÐÐµÑÐµÐ´Ð°ÑÐ° ÑÐµÑÑÐ¸Ð¸',
    groupTitle: 'ÐÐµÑÐµÐ´Ð°ÑÐ° ÑÐµÑÑÐ¸Ð¸',
    groupFooter: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ Ð¿ÐµÑÐµÐ½Ð¾ÑÐ° ÑÐµÑÑÐ¸Ð¸ Ð¼ÐµÐ¶Ð´Ñ Ð¼Ð°ÑÐ¸Ð½Ð°Ð¼Ð¸.',
    entrySubtitle: 'ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÐµÑÐµÐ´Ð°ÑÐ¸',
    workspaceTransfer: {
      groupTitle: 'ÐÐµÑÐµÐ´Ð°ÑÐ° ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸',
      groupFooter: 'Ð ÐµÑÐ¸ÑÐµ, Ð½ÑÐ¶Ð½Ð¾ Ð»Ð¸ Ð¿ÑÐ¸ Ð¿ÐµÑÐµÐ´Ð°ÑÐµ ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÑÑ Ð¾Ð±Ð»Ð°ÑÑÑ Ð¸ ÐºÐ°Ðº Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¾Ð±ÑÐ°Ð±Ð°ÑÑÐ²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ»Ð¸ÐºÑÑ.',
      title: 'ÐÐµÑÐµÐ½Ð¾ÑÐ¸ÑÑ ÑÐ°Ð±Ð¾ÑÑÑ Ð¾Ð±Ð»Ð°ÑÑÑ',
      enabledSubtitle: 'ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÑÑ Ð¾Ð±Ð»Ð°ÑÑÑ Ð½Ð° ÑÐµÐ»ÐµÐ²ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ.',
      disabledSubtitle: 'ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð½Ðµ Ð¸Ð·Ð¼ÐµÐ½ÑÑÑ ÑÐ°Ð±Ð¾ÑÑÑ Ð¾Ð±Ð»Ð°ÑÑÑ Ð½Ð° ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.',
      strategy: {
        title: 'Ð¡ÑÑÐ°ÑÐµÐ³Ð¸Ñ Ð¿ÐµÑÐµÐ´Ð°ÑÐ¸ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸',
        subtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿Ð¾Ð»Ð½ÑÐ¹ ÑÐ½Ð¸Ð¼Ð¾Ðº ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸ Ð¸Ð»Ð¸ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð°ÑÐ¸Ñ ÑÐ¾Ð»ÑÐºÐ¾ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹.',
        transferSnapshotTitle: 'ÐÐµÑÐµÐ´Ð°ÑÑ ÑÐ½Ð¸Ð¼Ð¾Ðº',
        transferSnapshotSubtitle: 'Ð­ÐºÑÐ¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¸ Ð¿ÐµÑÐµÐ½ÐµÑÑÐ¸ Ð¿Ð¾Ð»Ð½ÑÐ¹ ÑÐ½Ð¸Ð¼Ð¾Ðº ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸.',
        syncChangesTitle: 'Ð¡Ð¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ',
        syncChangesSubtitle: 'Ð¡ÑÐ°Ð²Ð½Ð¸ÑÑ Ð¸ÑÑÐ¾Ð´Ð½ÑÑ Ð¸ ÑÐµÐ»ÐµÐ²ÑÑ ÑÐ°Ð±Ð¾ÑÐ¸Ðµ Ð¾Ð±Ð»Ð°ÑÑÐ¸ Ð¸ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð½ÑÐ¶Ð½ÑÐµ Ð¾Ð´Ð½Ð¾ÑÑÐ¾ÑÐ¾Ð½Ð½Ð¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ.',
      },
    },
    conflictPolicy: {
      title: 'ÐÐ¾Ð»Ð¸ÑÐ¸ÐºÐ° ÐºÐ¾Ð½ÑÐ»Ð¸ÐºÑÐ¾Ð² ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸',
      subtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Ð´ÐµÐ»Ð°ÑÑ, ÐµÑÐ»Ð¸ ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¿ÑÑÑ ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ.',
      createSiblingCopyTitle: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÐ¾ÑÐµÐ´Ð½ÑÑ ÐºÐ¾Ð¿Ð¸Ñ',
      createSiblingCopySubtitle: 'Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¿ÑÑÑ Ð¸ ÑÐ¾Ð·Ð´Ð°ÑÑ ÑÐ¾ÑÐµÐ´Ð½ÑÑ ÐºÐ¾Ð¿Ð¸Ñ Ð´Ð»Ñ Ð¿ÐµÑÐµÐ´Ð°ÑÐ¸.',
      replaceExistingTitle: 'ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ Ð¿ÑÑÑ',
      replaceExistingSubtitle: 'ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¿ÑÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ.',
    },
    includeIgnoredMode: {
      title: 'ÐÐ³Ð½Ð¾ÑÐ¸ÑÑÐµÐ¼ÑÐµ ÑÐ°Ð¹Ð»Ñ',
      subtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð¾Ð±ÑÐ°Ð±Ð°ÑÑÐ²Ð°ÑÑ git-ignored ÑÐ°Ð¹Ð»Ñ Ð¿ÑÐ¸ Ð¿ÐµÑÐµÐ´Ð°ÑÐµ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸.',
      excludeTitle: 'ÐÑÐºÐ»ÑÑÐ°ÑÑ Ð¸Ð³Ð½Ð¾ÑÐ¸ÑÑÐµÐ¼ÑÐµ ÑÐ°Ð¹Ð»Ñ',
      excludeSubtitle: 'ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¿ÑÐ¾Ð¿ÑÑÐºÐ°ÑÑ Ð¸Ð³Ð½Ð¾ÑÐ¸ÑÑÐµÐ¼ÑÐµ ÑÐ°Ð¹Ð»Ñ.',
      includeSelectedTitle: 'ÐÐºÐ»ÑÑÐ°ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ Ð¸Ð³Ð½Ð¾ÑÐ¸ÑÑÐµÐ¼ÑÐµ ÑÐ°Ð¹Ð»Ñ',
      includeSelectedSubtitle: 'ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¸Ð³Ð½Ð¾ÑÐ¸ÑÑÐµÐ¼ÑÐµ Ð¿ÑÑÐ¸, ÐºÐ¾ÑÐ¾ÑÑÐµ ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÑÑ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¼ glob-Ð¼Ð°ÑÐºÐ°Ð¼.',
      globsTitle: 'Glob-Ð¼Ð°ÑÐºÐ¸ Ð´Ð»Ñ Ð²ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð¸Ð³Ð½Ð¾ÑÐ¸ÑÑÐµÐ¼ÑÑ ÑÐ°Ð¹Ð»Ð¾Ð²',
      globsPlaceholder: 'dist/**, .env.local',
    },
    directTargetMode: {
      title: 'Ð ÐµÐ¶Ð¸Ð¼ ÑÐµÐ»Ð¸ Ð´Ð»Ñ direct-ÑÐµÑÑÐ¸Ð¸',
      subtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Ð´ÐµÐ»Ð°ÑÑ Ð¿ÑÐ¸ Ð¿ÐµÑÐµÐ´Ð°ÑÐµ direct-ÑÐµÑÑÐ¸Ð¸.',
      groupTitle: 'ÐÐµÑÐµÐ´Ð°ÑÐ° direct-ÑÐµÑÑÐ¸Ð¸',
      groupFooter: 'ÐÑÐ¸Ð¼ÐµÐ½ÑÐµÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÐºÐ¾Ð³Ð´Ð° Ð¸ÑÑÐ¾Ð´Ð½Ð°Ñ ÑÐµÑÑÐ¸Ñ ÑÐµÐ¹ÑÐ°Ñ Ð¿ÑÑÐ¼Ð°Ñ.',
      keepDirectTitle: 'ÐÑÑÐ°Ð²Ð¸ÑÑ Ð¿ÑÑÐ¼Ð¾Ð¹',
      keepDirectSubtitle: 'ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÐ»ÐµÐ²ÑÑ ÑÐµÑÑÐ¸Ñ ÐºÐ°Ðº Ð¿ÑÑÐ¼ÑÑ, ÐµÑÐ»Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ ÑÑÐ¾ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ.',
      convertToPersistedTitle: 'ÐÑÐµÐ¾Ð±ÑÐ°Ð·Ð¾Ð²Ð°ÑÑ Ð² Happier',
      convertToPersistedSubtitle: 'ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÑÐ¹ÑÐµ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÐµ ÐºÐ°Ðº ÑÐµÐ°Ð½Ñ Happier.',
    },
  },
} as const;

/**
 * Russian plural helper function
 * Russian has 3 plural forms: one, few, many
 * @param options - Object containing count and the three plural forms
 * @returns The appropriate form based on Russian plural rules
 */
function plural({
  count,
  one,
  few,
  many,
}: {
  count: number;
  one: string;
  few: string;
  many: string;
}): string {
  const n = Math.abs(count);
  const n10 = n % 10;
  const n100 = n % 100;

  // Rule: ends in 1 but not 11
  if (n10 === 1 && n100 !== 11) return one;

  // Rule: ends in 2-4 but not 12-14
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return few;

  // Rule: everything else (0, 5-9, 11-19, etc.)
  return many;
}

/**
 * Russian translations for the Happier app
 * Must match the exact structure of the English translations
 */
export const ru: TranslationStructure = {
    settingsKeyboard: {
        title: 'Keyboard shortcuts',
        entrySubtitle: 'Discover and control app shortcuts',
        generalGroupTitle: 'Keyboard controls',
        generalGroupFooter: 'Shortcut preferences are stored locally on this device.',
        enableShortcutsTitle: 'Enable unified shortcuts',
        enableShortcutsSubtitle: 'Use the new keyboard command registry for app shortcuts.',
        singleKeyTitle: 'Single-key shortcuts',
        singleKeySubtitle: 'Allow shortcuts such as ? when text input is not focused.',
        conflictsTitle: ({ count }: { count: number }) => `${count} shortcut conflict${count === 1 ? '' : 's'} detected`,
        conflictsSubtitle: ({ count }: { count: number }) => `${count} command${count === 1 ? '' : 's'} need review before all shortcuts can be active.`,
        conflictsGroupTitle: 'Diagnostics',
        commandsGroupTitle: 'Commands',
        commandsGroupFooter: 'Defaults are shown from the shortcut registry. Set a custom shortcut, disable a command, or reset it to recover the default binding.',
        noDefaultShortcut: 'No default shortcut',
        setCommandButton: 'Set',
        setCommandAccessibility: ({ command }: { command: string }) => `Set ${command} shortcut`,
        setShortcutPromptTitle: ({ command }: { command: string }) => `Set shortcut for ${command}`,
        setShortcutPromptMessage: 'Enter a shortcut such as Alt+K, Alt+ArrowDown, Mod+Enter, or ?.',
        setShortcutPromptPlaceholder: 'Alt+K',
        setShortcutInvalidTitle: 'Invalid shortcut',
        setShortcutInvalidMessage: 'Enter at least one non-modifier key, optionally with Mod, Ctrl, Shift, or Alt.',
        resetCommandAccessibility: ({ command }: { command: string }) => `Reset ${command} shortcut`,
        commands: {
            composerAbortConfirm: 'ÐÐ¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²ÐºÑ',
            composerFocus: 'ÐÐµÑÐµÐ¹ÑÐ¸ Ðº Ð²Ð²Ð¾Ð´Ñ',
            composerSendImmediate: 'ÐÐ»ÑÑÐµÑÐ½Ð°ÑÐ¸Ð²Ð½Ð°Ñ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ° (Ð¾ÑÐµÑÐµÐ´Ñ / Ð½Ð°Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ)',
            composerSendInterrupt: 'ÐÑÐµÑÐ²Ð°ÑÑ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ',
            composerSendAlternateAfterSend: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¸ Ð½Ð°ÑÐ°ÑÑ ÐµÑÑ Ð¾Ð´Ð½Ñ / Ð¾ÑÐºÑÑÑÑ",
            composerSendPending: 'ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð² Ð¾ÑÐµÑÐµÐ´Ñ Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ñ',
            commandPaletteOpen: 'ÐÑÐºÑÑÑÑ Ð¿Ð°Ð»Ð¸ÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´',
            modeCycle: 'ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÐ¶Ð¸Ð¼',
            shortcutsHelpOpen: 'ÐÑÐºÑÑÑÑ ÑÐ¿ÑÐ°Ð²ÐºÑ Ð¿Ð¾ ÑÐ¾ÑÐµÑÐ°Ð½Ð¸ÑÐ¼',
            sessionNew: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ ÑÐµÐ°Ð½Ñ',
            sessionMruNext: 'Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ð¹ ÑÐµÐ°Ð½Ñ',
            sessionMruPrevious: 'ÐÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ð¹ ÑÐµÐ°Ð½Ñ',
            sessionVisibleNext: 'Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹ Ð²Ð¸Ð´Ð¸Ð¼ÑÐ¹ ÑÐµÐ°Ð½Ñ',
            sessionVisiblePrevious: 'ÐÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹ Ð²Ð¸Ð´Ð¸Ð¼ÑÐ¹ ÑÐµÐ°Ð½Ñ',
            sessionsRowMoveUp: 'Move selected row up',
            sessionsRowMoveDown: 'Move selected row down',
            sessionsRowMoveToFolder: 'Move selected row to folder',
            sessionsRowMoveToWorkspaceRoot: 'Move selected row to workspace root',
            sessionsSelectionToggleFocused: 'ÐÑÐ±ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ñ Ð² ÑÐ¾ÐºÑÑÐµ',
            sessionsSelectionExtendUp: 'Ð Ð°ÑÑÐ¸ÑÐ¸ÑÑ Ð²ÑÐ±Ð¾Ñ ÑÐµÑÑÐ¸Ð¹ Ð²Ð²ÐµÑÑ',
            sessionsSelectionExtendDown: 'Ð Ð°ÑÑÐ¸ÑÐ¸ÑÑ Ð²ÑÐ±Ð¾Ñ ÑÐµÑÑÐ¸Ð¹ Ð²Ð½Ð¸Ð·',
            sessionsSelectionSelectAll: 'ÐÑÐ±ÑÐ°ÑÑ Ð²ÑÐµ Ð²Ð¸Ð´Ð¸Ð¼ÑÐµ ÑÐµÑÑÐ¸Ð¸',
            sessionsSelectionClear: 'ÐÑÐ¸ÑÑÐ¸ÑÑ Ð²ÑÐ±Ð¾Ñ ÑÐµÑÑÐ¸Ð¹',
            settingsOpen: 'ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸',
            transcriptScrollBottom: 'Ð ÐºÐ¾Ð½ÑÑ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ',
            transcriptScrollPageDown: 'ÐÑÐ¾ÐºÑÑÑÐ¸ÑÑ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ Ð½Ð° ÑÑÑÐ°Ð½Ð¸ÑÑ Ð²Ð½Ð¸Ð·',
            transcriptScrollPageUp: 'ÐÑÐ¾ÐºÑÑÑÐ¸ÑÑ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ Ð½Ð° ÑÑÑÐ°Ð½Ð¸ÑÑ Ð²Ð²ÐµÑÑ',
            transcriptScrollTop: 'Ð Ð½Ð°ÑÐ°Ð»Ñ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ',
        },
    },

  tabs: {
    // Tab navigation labels
    inbox: "ÐÑÐ¾Ð´ÑÑÐ¸Ðµ",
    friends: "ÐÑÑÐ·ÑÑ",
    sessions: "Ð¡ÐµÑÑÐ¸Ð¸",
    settings: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸",
  },

  transcript: {

    quote: {

      action: 'Ð¦Ð¸ÑÐ¸ÑÐ¾Ð²Ð°ÑÑ',

      actionA11y: 'ÐÑÐ¾ÑÐ¸ÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð²ÑÐ´ÐµÐ»ÐµÐ½Ð½ÑÐ¹ ÑÐµÐºÑÑ Ð² ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¸',

    },

    selection: {

      enterA11y: 'ÐÐ¾Ð¹ÑÐ¸ Ð² ÑÐµÐ¶Ð¸Ð¼ Ð²ÑÐ±Ð¾ÑÐ°',

      exitA11y: 'ÐÑÐ¹ÑÐ¸ Ð¸Ð· ÑÐµÐ¶Ð¸Ð¼Ð° Ð²ÑÐ±Ð¾ÑÐ°',

      rowA11y: ({ role, preview }: { role: string; preview: string }) => `${role}: ${preview}`,

      selectedCount: ({ count }: { count: number }) => count === 1 ? 'ÐÑÐ±ÑÐ°Ð½Ð¾ 1 ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ' : `ÐÑÐ±ÑÐ°Ð½Ð¾ ${count} ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹`,

      selectAll: 'ÐÑÐ±ÑÐ°ÑÑ Ð²ÑÐµ',

      deselectAll: 'Ð¡Ð½ÑÑÑ Ð²ÑÐ±Ð¾Ñ',

      cancel: 'ÐÑÐ¼ÐµÐ½Ð°',

      copy: 'ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ',

      copyA11y: ({ count }: { count: number }) => count === 1 ? 'Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ 1 ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ' : `Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ${count} ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹`,

      send: 'ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ',

      sendA11y: ({ count }: { count: number }) => count === 1 ? 'ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ 1 ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð² Ð´ÑÑÐ³ÑÑ ÑÐµÑÑÐ¸Ñ' : `ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ${count} ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð² Ð´ÑÑÐ³ÑÑ ÑÐµÑÑÐ¸Ñ`,

      copySuccess: 'Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾',

      copyFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ',

      sendTo: {

        modalTitle: 'ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð² ÑÐµÑÑÐ¸Ñ',

        modalSubtitle: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸',

        newSession: 'ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ',

        newSessionSubtitle: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸',

        searchPlaceholder: 'ÐÐ¾Ð¸ÑÐº ÑÐµÑÑÐ¸Ð¹...',

        noResults: 'ÐÐ¾Ð´ÑÐ¾Ð´ÑÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¹ Ð½ÐµÑ',

        currentExcluded: 'Ð¢ÐµÐºÑÑÐ°Ñ ÑÐµÑÑÐ¸Ñ Ð½Ðµ Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð°',

        preview: 'ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ',

        previewNote: 'Ð¢Ð°Ðº ÑÑÐ¾ Ð±ÑÐ´ÐµÑ Ð²ÑÐ³Ð»ÑÐ´ÐµÑÑ Ð² Ð¿Ð¾Ð»Ðµ Ð²Ð²Ð¾Ð´Ð° ÑÐµÐ»ÐµÐ²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸',

        addNote: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÑÐ¸Ð¼ÐµÑÐ°Ð½Ð¸Ðµ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)',

        addNotePlaceholder: 'ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð·Ð°Ð¼ÐµÑÐºÑ Ð´Ð»Ñ Ð´Ð¾Ð±Ð°Ð²Ð»ÐµÐ½Ð¸Ñ Ð² Ð½Ð°ÑÐ°Ð»Ð¾...',

        send: 'ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ',

        cancel: 'ÐÑÐ¼ÐµÐ½Ð°',

        sendFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ',

        sendSuccessNavigating: 'ÐÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾ â Ð¾ÑÐºÑÑÐ²Ð°ÐµÐ¼ ÑÐµÑÑÐ¸Ñ',

      },

    },

    progress: {

      catchingUp: 'ÐÐ¾Ð³ÑÑÐ¶Ð°ÐµÐ¼â¦',

    },

    unsupportedContent: {
      unparsedUserMessage: 'ÐÐµÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ',
      unparsedAgentMessage: 'ÐÐµÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ°',
      unsupportedAgentOutput: 'ÐÐµÐ¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐ¹ Ð²ÑÐ²Ð¾Ð´',
      unsupportedTranscriptRecord: 'ÐÐµÐ¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ',
    },

  },


  inbox: {
    // Inbox screen
    emptyTitle: "ÐÑ Ð² ÐºÑÑÑÐµ Ð²ÑÐµÐ³Ð¾",
    emptyDescription: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð½ÐµÑ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ñ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð² Ð¸Ð»Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹.",
    approvals: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ",
    permissions: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ",
    errors: "ÐÑÐ¸Ð±ÐºÐ¸",
    markAllRead: "ÐÑÐ¼ÐµÑÐ¸ÑÑ Ð²ÑÑ ÐºÐ°Ðº Ð¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½Ð¾Ðµ",
    openInbox: "ÐÑÐºÑÑÑÑ Ð²ÑÐ¾Ð´ÑÑÐ¸Ðµ",
    updates: "ÐÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
    actionOperations: {
      sections: { inProgress: "ÐÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ", needsAttention: "Ð¢ÑÐµÐ±ÑÑÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ", recent: "ÐÐµÐ´Ð°Ð²Ð½Ð¸Ðµ" },
      clearRecent: "ÐÑÐ¸ÑÑÐ¸ÑÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ",
      status: { accepted: "ÐÑÐ¸Ð½ÑÑÐ¾", running: "ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ", succeeded: "ÐÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¾", failed: "ÐÑÐ¸Ð±ÐºÐ°", cancelled: "ÐÑÐ¼ÐµÐ½ÐµÐ½Ð¾", reconnecting: "ÐÐ¾Ð²ÑÐ¾ÑÐ½Ð¾Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ", unavailable: "Ð¡ÑÐ°ÑÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½", setupNeedsAttention: "Ð¡ÐµÑÑÐ¸Ñ ÑÐ¾Ð·Ð´Ð°Ð½Ð°; Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ° ÑÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ" },
      empty: "ÐÐ´ÐµÑÑ Ð¿Ð¾ÑÐ²ÑÑÑÑ Ð´Ð»Ð¸ÑÐµÐ»ÑÐ½ÑÐµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ.",
      openHint: "ÐÑÐºÑÑÐ²Ð°ÐµÑ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¸",
      stop: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
      dismiss: "Ð¡ÐºÑÑÑÑ",
      stopFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÑ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ñ. ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾, Ð¾Ð½Ð° Ð²ÑÑ ÐµÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ.",
      detail: { status: "Ð¡ÑÐ°ÑÑÑ", progress: "Ð¥Ð¾Ð´ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ", error: "ÐÑÐ¸Ð±ÐºÐ°", warning: "ÐÑÐµÐ´ÑÐ¿ÑÐµÐ¶Ð´ÐµÐ½Ð¸Ðµ", result: "Ð ÐµÐ·ÑÐ»ÑÑÐ°Ñ", recoveryReference: "Ð¡ÑÑÐ»ÐºÐ° Ð´Ð»Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ" },
    },
  },

  approvals: {
    title: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ",
    untitled: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ Ð±ÐµÐ· Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ñ",
    details: "ÐÐµÑÐ°Ð»Ð¸",
    fieldStatus: "Ð¡ÑÐ°ÑÑÑ",
    fieldAction: "ÐÐµÐ¹ÑÑÐ²Ð¸Ðµ",
    fieldFailureReason: "ÐÑÐ¸ÑÐ¸Ð½Ð° Ð¾ÑÐ¸Ð±ÐºÐ¸",
    approve: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ",
    reject: "ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ",
    loadError: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ.",
    decisionError: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ.",
    confirmApproveTitle: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ?",
    confirmApproveBody: "Ð­ÑÐ¾ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸Ñ Ð·Ð°Ð¿ÑÐ¾ÑÐµÐ½Ð½Ð¾Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ.",
    confirmRejectTitle: "ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ?",
    confirmRejectBody: "Ð­ÑÐ¾ Ð¾ÑÐºÐ»Ð¾Ð½Ð¸Ñ Ð·Ð°Ð¿ÑÐ¾Ñ.",
    status: {
      open: "ÐÐ¶Ð¸Ð´Ð°ÐµÑ",
      approved: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¾",
      rejected: "ÐÑÐºÐ»Ð¾Ð½ÐµÐ½Ð¾",
      executed: "ÐÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¾",
      failed: "ÐÑÐ¸Ð±ÐºÐ°",
      canceled: "ÐÑÐ¼ÐµÐ½ÐµÐ½Ð¾",
    },
  },

  promptLibrary: {
    sections: "Ð Ð°Ð·Ð´ÐµÐ»Ñ",
    library: "ÐÐ¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÐ°",
    librarySubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ°Ð¼Ð¸ Ð¸ Ð½Ð°Ð²ÑÐºÐ°Ð¼Ð¸",
    create: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ",
    newPrompt: "ÐÐ¾Ð²ÑÐ¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ",
    newSkill: "ÐÐ¾Ð²ÑÐ¹ Ð½Ð°Ð²ÑÐº",
    prompts: "ÐÑÐ¾Ð¼Ð¿ÑÑ",
    skills: "ÐÐ°Ð²ÑÐºÐ¸",
    untitledPrompt: "ÐÑÐ¾Ð¼Ð¿Ñ Ð±ÐµÐ· Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ñ",
    untitledSkill: "ÐÐ°Ð²ÑÐº Ð±ÐµÐ· Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ñ",
    origin: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº",
    schema: "Ð¡ÑÐµÐ¼Ð°",
    editPrompt: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐ¾Ð¼Ð¿Ñ",
    editSkill: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð½Ð°Ð²ÑÐº",
    titlePlaceholder: "ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ",
	    saveError: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ.",
	    templates: "Ð¨Ð°Ð±Ð»Ð¾Ð½Ñ",
	    templatesSubtitle: "Ð¡Ð¾Ð·Ð´Ð°Ð²Ð°Ð¹ÑÐµ Ð¸ ÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ /slash ÑÐ°Ð±Ð»Ð¾Ð½Ð°Ð¼Ð¸",
	    newTemplate: "ÐÐ¾Ð²ÑÐ¹ ÑÐ°Ð±Ð»Ð¾Ð½",
	    stacks: "Ð¡ÑÐµÐºÐ¸",
	    stacksSubtitle: "ÐÐ¾Ð±Ð°Ð²Ð»ÑÐ¹ÑÐµ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ Ð¸ Ð½Ð°Ð²ÑÐºÐ¸ Ðº ÑÐµÑÑÐ¸ÑÐ¼ Ð¸ Ð¿ÑÐ¾ÑÐ¸Ð»ÑÐ¼",
        externalAssets: "ÐÐ½ÐµÑÐ½Ð¸Ðµ Ð°ÑÑÐµÑÑ",
        externalAssetsSubtitle: "ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÑÐ¹ÑÐµ Ð½Ð°Ð²ÑÐºÐ¸ Ð¸ Ð°ÑÑÐµÑÑ Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½",
        externalAssetsContext: "ÐÐ¾Ð½ÑÐµÐºÑÑ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ñ",
        externalAssetsMachine: "ÐÐ°ÑÐ¸Ð½Ð°",
        externalAssetsScope: "ÐÐ±Ð»Ð°ÑÑÑ",
        externalAssetsProjectScope: "ÐÑÐ¾ÐµÐºÑ",
        externalAssetsProjectScopeSubtitle: "ÐÑÐºÐ°ÑÑ Ð°ÑÑÐµÑÑ Ð² Ð¿ÑÐµÐ´ÐµÐ»Ð°Ñ Ð¿ÑÑÐ¸ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸",
        externalAssetsUserScope: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
        externalAssetsUserScopeSubtitle: "ÐÑÐºÐ°ÑÑ Ð°ÑÑÐµÑÑ Ð² Ð¿Ð°Ð¿ÐºÐ°Ñ ÑÑÐ¾Ð²Ð½Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
        externalAssetsProjectDirectory: "ÐÐ°ÑÐ°Ð»Ð¾Ð³ Ð¿ÑÐ¾ÐµÐºÑÐ°",
        externalAssetsProjectDirectoryRequired: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Ð¿ÑÐ¾ÐµÐºÑÐ° Ð¿ÐµÑÐµÐ´ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¾Ð¼ Ð¸Ð»Ð¸ ÑÐºÑÐ¿Ð¾ÑÑÐ¾Ð¼ ÑÐµÑÑÑÑÐ¾Ð² ÑÑÐ¾Ð²Ð½Ñ Ð¿ÑÐ¾ÐµÐºÑÐ°.",
        externalAssetsRefresh: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð²Ð½ÐµÑÐ½Ð¸Ðµ Ð°ÑÑÐµÑÑ",
        externalAssetsRefreshSubtitle: "ÐÐ°Ð¹ÑÐ¸ Ð°ÑÑÐµÑÑ Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº Ð´Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ Ð¾Ð±Ð»Ð°ÑÑÐ¸",
        externalAssetsTypes: "Ð¢Ð¸Ð¿Ñ Ð°ÑÑÐµÑÐ¾Ð²",
        externalAssetsNoMachine: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.",
        externalAssetsNoTypes: "ÐÐµÑ ÑÐ¸Ð¿Ð¾Ð² Ð²Ð½ÐµÑÐ½Ð¸Ñ Ð°ÑÑÐµÑÐ¾Ð²",
        externalAssetsNoTypesSubtitle: "Ð­ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÑÐµÑ Ð°Ð´Ð°Ð¿ÑÐµÑÑ Ð°ÑÑÐµÑÐ¾Ð² Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº.",
        externalAssetsNoItems: "ÐÐ½ÐµÑÐ½Ð¸Ðµ Ð°ÑÑÐµÑÑ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ",
        externalAssetsNoItemsSubtitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾ÑÐ»Ðµ Ð²ÑÐ±Ð¾ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ñ, Ð¾Ð±Ð»Ð°ÑÑÐ¸ Ð¸Ð»Ð¸ ÐºÐ°ÑÐ°Ð»Ð¾Ð³Ð°.",
        externalAssetsUnsupportedImport: "Ð¡ÑÐ´Ð° Ð¼Ð¾Ð¶Ð½Ð¾ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ bundle-Ð°ÑÑÐµÑÑ Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº.",
        externalAssetsExportTitle: "Ð­ÐºÑÐ¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð²Ð½ÐµÑÐ½Ð¸Ð¹ ÑÐµÑÑÑÑ",
        externalAssetsExportOptions: "ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ ÑÐºÑÐ¿Ð¾ÑÑÐ°",
        externalAssetsExportType: "Ð¢Ð¸Ð¿ ÑÐµÑÑÑÑÐ°",
        externalAssetsExportAction: "Ð­ÐºÑÐ¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
        externalAssetsExportConfirmTitle: "Ð­ÐºÑÐ¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð²Ð½ÐµÑÐ½Ð¸Ð¹ ÑÐµÑÑÑÑ?",
        externalAssetsExportConfirmBody: "Ð­ÑÐ¾ Ð·Ð°Ð¿Ð¸ÑÐµÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ ÑÐµÑÑÑÑ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ° Ð²Ð¾ Ð²Ð½ÐµÑÐ½ÐµÐµ ÑÐ°ÑÐ¿Ð¾Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ.",
        externalAssetsExportTargetPathPlaceholder: "Ð¦ÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¿ÑÑÑ (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, review/code.md)",
        externalAssetsExportTargetNamePlaceholder: "Ð¦ÐµÐ»ÐµÐ²Ð¾Ðµ Ð¸Ð¼Ñ (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, reviewer)",
        externalAssetsDeleteConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð²Ð½ÐµÑÐ½Ð¸Ð¹ ÑÐµÑÑÑÑ?",
        externalAssetsDeleteConfirmBody: "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐ¹ Ð²Ð½ÐµÑÐ½Ð¸Ð¹ ÑÐµÑÑÑÑ Ñ Ð´Ð¸ÑÐºÐ°.",
        externalAssetsLinkedTitle: "Ð¡Ð²ÑÐ·Ð°Ð½Ð½ÑÐ¹ Ð²Ð½ÐµÑÐ½Ð¸Ð¹ ÑÐµÑÑÑÑ",
        registries: "Ð ÐµÐµÑÑÑÑ",
        registriesSubtitle: "ÐÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°Ð¹ÑÐµ ÑÐµÐµÑÑÑÑ Ð½Ð°Ð²ÑÐºÐ¾Ð² Ð¸ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÑÐ¹ÑÐµ bundles Ð² Ð±Ð¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÑ",
        registriesContext: "ÐÐ¾Ð½ÑÐµÐºÑÑ ÑÐµÐµÑÑÑÐ°",
        registriesNoMachine: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.",
        registriesRefresh: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÐµÑÑÑÑ",
        registriesRefreshSubtitle: "ÐÐ°Ð³ÑÑÐ·Ð¸ÑÑ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ Ð¸ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ¸ ÑÐµÐµÑÑÑÐ¾Ð² Ð´Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ",
        registriesAddGitSource: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº Git",
        registriesAddGitSourceAction: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº Git",
        registriesAddGitSourceActionSubtitle: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ ÑÑÐ¾Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹ ÐºÐ°Ðº Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº ÑÐµÐµÑÑÑÐ°",
        registriesAddGitSourceError: "Ð£ÐºÐ°Ð¶Ð¸ÑÐµ Ð¸ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ðµ, Ð¸ URL ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ.",
        registriesSourceTitlePlaceholder: "ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ°",
        registriesSourceUrlPlaceholder: "URL ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ Ð¸Ð»Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿ÑÑÑ",
        registriesSources: "ÐÑÑÐ¾ÑÐ½Ð¸ÐºÐ¸",
        registriesNoSources: "ÐÑÑÐ¾ÑÐ½Ð¸ÐºÐ¸ ÑÐµÐµÑÑÑÐ¾Ð² Ð½Ðµ Ð·Ð°Ð³ÑÑÐ¶ÐµÐ½Ñ",
        registriesNoSourcesSubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº Git Ð¸Ð»Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ¸.",
        registriesItems: "Ð­Ð»ÐµÐ¼ÐµÐ½ÑÑ ÑÐµÐµÑÑÑÐ°",
        registriesNoItems: "ÐÐµÑ ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ¾Ð² ÑÐµÐµÑÑÑÐ°",
        registriesNoItemsSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾ÑÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐµ Ð½Ð°Ð²ÑÐºÐ¸.",
	    editTemplate: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð±Ð»Ð¾Ð½",
    tokenPlaceholder: "Ð¢Ð¾ÐºÐµÐ½ (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, /daily)",
    codingStack: "Ð¡ÑÐµÐº ÐºÐ¾Ð´Ð°",
    codingStackSubtitle: "ÐÑÐ¸Ð¼ÐµÐ½ÑÐµÑÑÑ Ðº ÑÐµÑÑÐ¸ÑÐ¼ ÐºÐ¾Ð´Ð¸Ð½Ð³Ð°",
    voiceStack: "Ð¡ÑÐµÐº Ð³Ð¾Ð»Ð¾ÑÐ°",
    voiceStackSubtitle: "ÐÑÐ¸Ð¼ÐµÐ½ÑÐµÑÑÑ Ðº Happier Voice",
    profileStacks: "Ð¡ÑÐµÐºÐ¸ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¹",
    profileStacksSubtitle: ({ count }: { count: number }) => {
      const mod10 = count % 10;
      const mod100 = count % 100;
      if (mod10 === 1 && mod100 !== 11) return `${count} Ð¿ÑÐ¾ÑÐ¸Ð»Ñ`;
      if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${count} Ð¿ÑÐ¾ÑÐ¸Ð»Ñ`;
      return `${count} Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¹`;
    },
    profileStackCount: ({ count }: { count: number }) => {
      const mod10 = count % 10;
      const mod100 = count % 100;
      if (mod10 === 1 && mod100 !== 11) return `${count} ÑÐ»ÐµÐ¼ÐµÐ½Ñ`;
      if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${count} ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ°`;
      return `${count} ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ¾Ð²`;
    },
    noProfilesTitle: "ÐÐµÑ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¹",
    noProfilesSubtitle: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐµÐºÐ¸ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ.",
    stackEntries: "Ð­Ð»ÐµÐ¼ÐµÐ½ÑÑ ÑÑÐµÐºÐ°",
    stackPlacementSkill: "ÐÐ½ÑÑÑÑÐºÑÐ¸Ð¸ Ð½Ð°Ð²ÑÐºÐ°",
    stackPlacementComposer: "ÐÑÑÐ°Ð²ÐºÐ° Ð² ÐºÐ¾Ð¼Ð¿Ð¾Ð·ÐµÑ",
    stackPlacementSystem: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² ÑÐ¸ÑÑÐµÐ¼Ñ",
    stackEmptyTitle: "Ð¡ÑÐµÐº Ð¿ÑÑÑ",
    stackEmptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ Ð¸Ð»Ð¸ Ð½Ð°Ð²ÑÐºÐ¸, ÑÑÐ¾Ð±Ñ Ð½Ð°ÑÐ°ÑÑ.",
    actions: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
    addToStack: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² ÑÑÐµÐº",
    stackAlreadyContainsPrompt: "Ð ÑÑÐ¾Ð¼ ÑÑÐµÐºÐµ ÑÐ¶Ðµ ÐµÑÑÑ ÑÑÐ¾Ñ ÑÐ»ÐµÐ¼ÐµÐ½Ñ.",
    stackPickerNoPrompts: "ÐÑÐ¾Ð¼Ð¿ÑÐ¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ.",
    stackPickerNoSkills: "ÐÐ°Ð²ÑÐºÐ¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ.",
    removeFromStack: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¸Ð· ÑÑÐµÐºÐ°?",
    removeFromStackConfirm: "Ð­Ð»ÐµÐ¼ÐµÐ½Ñ Ð±ÑÐ´ÐµÑ ÑÐ´Ð°Ð»ÑÐ½ Ð¸Ð· ÑÑÐµÐºÐ°.",
    deleteTemplate: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð±Ð»Ð¾Ð½?",
    deleteTemplateConfirm: "Ð¨Ð°Ð±Ð»Ð¾Ð½ Ð±ÑÐ´ÐµÑ ÑÐ´Ð°Ð»ÑÐ½.",
    templateTokenReserved: "Ð­ÑÐ¾Ñ ÑÐ¾ÐºÐµÐ½ Ð·Ð°ÑÐµÐ·ÐµÑÐ²Ð¸ÑÐ¾Ð²Ð°Ð½.",
    templateTokenConflictsWithAction: "Ð­ÑÐ¾Ñ ÑÐ¾ÐºÐµÐ½ ÐºÐ¾Ð½ÑÐ»Ð¸ÐºÑÑÐµÑ ÑÐ¾ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¼ Ð´ÐµÐ¹ÑÑÐ²Ð¸ÐµÐ¼.",
    templateTokenDuplicate: "Ð­ÑÐ¾Ñ ÑÐ¾ÐºÐµÐ½ ÑÐ¶Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ.",
    templateTarget: "Ð¦ÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ",
    templateBehavior: "ÐÐ¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ",
    templateBehaviorInsert: "ÐÑÑÐ°Ð²Ð¸ÑÑ",
    templateBehaviorInsertOnSend: "ÐÑÑÐ°Ð²Ð¸ÑÑ Ð¿ÑÐ¸ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐµ",
    templateBehaviorInsertAndSend: "ÐÑÑÐ°Ð²Ð¸ÑÑ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ",
    templateAllowArgs: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð°ÑÐ³ÑÐ¼ÐµÐ½ÑÑ",
    templateAllowArgsSubtitle: "ÐÑÐ»Ð¸ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, ÑÐµÐºÑÑ Ð¿Ð¾ÑÐ»Ðµ ÑÐ¾ÐºÐµÐ½Ð° Ð¿ÐµÑÐµÐ´Ð°ÑÑÑÑ ÐºÐ°Ðº $args.",
        ...promptLibraryUxRefinementTranslationExtension.ru,
  },

  runs: {
    title: "ÐÐ°Ð¿ÑÑÐºÐ¸",
    empty: "ÐÐ°Ð¿ÑÑÐºÐ¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ.",
    showFinished: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð·Ð°Ð²ÐµÑÑÑÐ½Ð½ÑÐµ",
    unknownMachine: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð°Ñ Ð¼Ð°ÑÐ¸Ð½Ð°",
    failedToLoad: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐºÐ¸",
    noMachinesAvailable: "ÐÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½.",
    groupLabel: ({ groupId }: { groupId: string }) => `ÐÑÑÐ¿Ð¿Ð° ${groupId}`,
    serverTitle: ({ serverId }: { serverId: string }) => `Ð¡ÐµÑÐ²ÐµÑ ${serverId}`,
    machinesSubtitle: "ÐÐ°ÑÐ¸Ð½Ñ",
    openMachine: "ÐÑÐºÑÑÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
    a11y: {
      toggleFinished: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð·Ð°Ð²ÐµÑÑÑÐ½Ð½ÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ¸",
      refresh: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐºÐ¸",
    },
    openSession: "ÐÑÐºÑÑÑÑ ÑÐµÑÑÐ¸Ñ",
    sessionTitle: ({ sessionId }: { sessionId: string }) => `Ð¡ÐµÑÑÐ¸Ñ ${sessionId}`,
    runLabel: ({ runId }: { runId: string }) => `Ð·Ð°Ð¿ÑÑÐº ${runId}`,
    detail: {
      pid: ({ pid }: { pid: number }) => `PID ${pid}`,
      cpu: ({ percent }: { percent: string }) => `${percent}% CPU`,
      memory: ({ megabytes }: { megabytes: number }) => `${megabytes} MB`,
    },
    runDetails: {
      failedToLoad: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐº",
      latestToolResultTitle: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐµÐ·ÑÐ»ÑÑÐ°Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
      a11y: {
        refreshRun: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐº",
      },
    },
    stop: {
      stopRunA11y: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐº",
      stopLabel: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐº",
      stoppingLabel: "ÐÑÑÐ°Ð½Ð¾Ð²ÐºÐ°â¦",
      stopRunFailedTitle: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐº",
      stopRunFailedBody:
        "ÐÑÑÐ°Ð½Ð¾Ð²ÐºÐ° ÑÑÐ¾Ð³Ð¾ Ð·Ð°Ð¿ÑÑÐºÐ° ÑÐµÑÐµÐ· RPC ÑÐµÑÑÐ¸Ð¸ Ð½Ðµ ÑÐ´Ð°Ð»Ð°ÑÑ. ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð²ÐµÑÑ Ð¿ÑÐ¾ÑÐµÑÑ ÑÐµÑÑÐ¸Ð¸ Ð²Ð¼ÐµÑÑÐ¾ ÑÑÐ¾Ð³Ð¾? Ð­ÑÐ¾ ÑÐ°Ð·ÑÑÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ Ð¸ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ Ð²ÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ¸ Ð² ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
      stopSession: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
      failedToStopRun: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐº",
      failedToStopSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    },
    send: {
      placeholder: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð² Ð·Ð°Ð¿ÑÑÐºâ¦",
      a11y: {
        sendToRun: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð² Ð·Ð°Ð¿ÑÑÐº",
      },
      sendLabel: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ",
      sendingLabel: "ÐÑÐ¿ÑÐ°Ð²ÐºÐ°â¦",
      failedToSend: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ",
    },
    delivery: {
      title: "ÐÐ¾ÑÑÐ°Ð²ÐºÐ°",
      cardDelivery: ({ label }: { label: string }) => `ÐÐ¾ÑÑÐ°Ð²ÐºÐ°: ${label}`,
      steerLabel: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÑÑ",
      steerHelp:
        "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑÐµÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ, Ð¿Ð¾ÐºÐ° Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ðµ Ð·Ð°Ð½ÑÑÐ¾ (ÐµÑÐ»Ð¸ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ).",
      interruptLabel: "ÐÑÐµÑÐ²Ð°ÑÑ",
      interruptHelp:
        "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ ÑÐµÐºÑÑÐ¸Ð¹ ÑÐ¾Ð´, Ð·Ð°ÑÐµÐ¼ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÐºÐ°Ðº Ð½Ð¾Ð²ÑÐ¹ ÑÐ¾Ð´.",
      promptLabel: "ÐÑÐ¾Ð¼Ð¿Ñ",
    },
  },

  sessionLog: {
    title: "ÐÐ¾Ð³ ÑÐµÑÑÐ¸Ð¸",
    devModeRequiredTitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ ÑÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ°",
    devModeRequiredBody:
      "ÐÐºÐ»ÑÑÐ¸ÑÐµ ÑÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ° Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°ÑÑ Ð»Ð¾Ð³Ð¸ ÑÐµÑÑÐ¸Ð¸.",
    logPathTitle: "ÐÑÑÑ Ðº Ð»Ð¾Ð³Ñ",
    unavailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
    logPathCopyLabel: "ÐÑÑÑ Ðº Ð»Ð¾Ð³Ñ ÑÐµÑÑÐ¸Ð¸",
    refreshTailTitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ²Ð¾ÑÑ Ð»Ð¾Ð³Ð°",
    refreshTailSubtitle: ({ maxBytes }: { maxBytes: string }) =>
      `ÐÑÐ¾ÑÐ¸ÑÐ°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ ${maxBytes} Ð±Ð°Ð¹Ñ`,
    copyVisibleTitle: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð²Ð¸Ð´Ð¸Ð¼ÑÐ¹ Ð»Ð¾Ð³",
    copyVisibleSubtitleLoaded:
      "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÐºÑÑÐ¸Ð¹ ÑÐ²Ð¾ÑÑ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    copyVisibleSubtitleEmpty: "ÐÐ¾Ð³ Ð½Ðµ Ð·Ð°Ð³ÑÑÐ¶ÐµÐ½",
    copyLogLabel: "ÐÐ¾Ð³ ÑÐµÑÑÐ¸Ð¸",
    statusTitle: "Ð¡ÑÐ°ÑÑÑ Ð»Ð¾Ð³Ð°",
    readErrorTitle: "ÐÑÐ¸Ð±ÐºÐ° ÑÑÐµÐ½Ð¸Ñ",
    tailTitle: "Ð¥Ð²Ð¾ÑÑ Ð»Ð¾Ð³Ð°",
    tailTitleTruncated: "Ð¥Ð²Ð¾ÑÑ Ð»Ð¾Ð³Ð° (ÑÑÐµÑÑÐ½)",
    noOutputYet: "(ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð²ÑÐ²Ð¾Ð´Ð° Ð»Ð¾Ð³Ð°)",
    readFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ Ð»Ð¾Ð³ ÑÐµÑÑÐ¸Ð¸",
  },

  automations: {
    openA11y: "ÐÑÐºÑÑÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
    gate: {
      disabledTitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ",
      disabledBody:
        "ÐÐºÐ»ÑÑÐ¸ÑÐµ Ð¸Ñ Ð² ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ, Ð·Ð°ÑÐµÐ¼ Ð²ÐºÐ»ÑÑÐ¸ÑÐµ Ð­ÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÑ Ð¸ ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
    },
    edit: {
      title: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      saveAutomationLabel: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      messageLabel: "Ð¡ÐÐÐÐ©ÐÐÐÐ",
      messagePlaceholder: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð´Ð»Ñ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸",
      messageHelpText:
        "Ð­ÑÐ¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð±ÑÐ´ÐµÑ Ð¿Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ð¾ Ð² Ð¾ÑÐµÑÐµÐ´Ñ Ð² ÑÐµÑÑÐ¸Ñ ÐºÐ°Ðº Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐµÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ.",
      updateFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ.",
      loadTemplateFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ ÑÐ°Ð±Ð»Ð¾Ð½ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
    },
    form: {
      groupAutomationTitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      groupScheduleTitle: "Ð Ð°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ",
      toggleEnableTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      toggleEnableSubtitle:
        "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ ÑÑÐ¾Ñ Ð½Ð¾Ð²ÑÐ¹ ÑÐ°Ð±Ð»Ð¾Ð½ ÑÐµÑÑÐ¸Ð¸ ÐºÐ°Ðº Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð²Ð¼ÐµÑÑÐ¾ Ð½ÐµÐ¼ÐµÐ´Ð»ÐµÐ½Ð½Ð¾Ð³Ð¾ Ð·Ð°Ð¿ÑÑÐºÐ°.",
      toggleEnabledTitle: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
      toggleEnabledSubtitle:
        "ÐÑÐ¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¸Ð¸ Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ Ð½Ðµ Ð±ÑÐ´ÑÑ.",
      labels: {
        name: "ÐÐÐ¯",
        descriptionOptional: "ÐÐÐÐ¡ÐÐÐÐ (ÐÐÐÐÐ¯ÐÐÐ¢ÐÐÐ¬ÐÐ)",
        everyMinutes: "ÐÐÐÐÐ«Ð (ÐÐÐÐ£Ð¢Ð«)",
        cronExpression: "CRON-ÐÐ«Ð ÐÐÐÐÐÐ",
        timezoneOptional: "Ð§ÐÐ¡ÐÐÐÐ ÐÐÐ¯Ð¡ (ÐÐÐÐÐ¯ÐÐÐ¢ÐÐÐ¬ÐÐ)",
      },
      placeholders: {
        name: "Ð¡Ð²Ð¾Ð´ÐºÐ° Ð½ÐµÐ´Ð°Ð²Ð½ÐµÐ¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸",
        description: "ÐÐ°Ð¼ÐµÑÐºÐ¸ Ð´Ð»Ñ ÑÐµÐ±Ñ",
        everyMinutes: "60",
        cronExpression: "*/5 * * * *",
        timezone: "UTC Ð¸Ð»Ð¸ America/New_York",
      },
      schedule: {
        intervalTitle: "ÐÐ½ÑÐµÑÐ²Ð°Ð»",
        intervalSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ ÐºÐ°Ð¶Ð´ÑÐµ N Ð¼Ð¸Ð½ÑÑ.",
        cronTitle: "Cron-Ð²ÑÑÐ°Ð¶ÐµÐ½Ð¸Ðµ",
        cronSubtitle: "ÐÑÐ¾Ð´Ð²Ð¸Ð½ÑÑÐ¾Ðµ Ð²ÑÑÐ°Ð¶ÐµÐ½Ð¸Ðµ ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ñ.",
        manualTitle: "ÐÑÑÑÐ½ÑÑ",
        manualSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ ÐºÐ¾Ð¼Ð°Ð½Ð´Ðµ Ð¸Ð· Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ, API Ð¸Ð»Ð¸ CLI.",
        cronHelpText:
          "Ð¡ÑÐ°Ð½Ð´Ð°ÑÑÐ½ÑÐ¹ cron Ð¸Ð· 5 Ð¿Ð¾Ð»ÐµÐ¹: Ð¼Ð¸Ð½ÑÑÐ° ÑÐ°Ñ Ð´ÐµÐ½Ñ-Ð¼ÐµÑÑÑÐ° Ð¼ÐµÑÑÑ Ð´ÐµÐ½Ñ-Ð½ÐµÐ´ÐµÐ»Ð¸.",
      },
      sentence: {
        run: "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ",
        every: "ÐºÐ°Ð¶Ð´ÑÐµ",
        onSchedule: "Ð¿Ð¾ ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ñ",
        runEvery: "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ ÐºÐ°Ð¶Ð´ÑÐµ",
        minutes: "Ð¼Ð¸Ð½ÑÑ",
        presets: "ÐÑÐµÑÐµÑÑ",
        intervalUnits: {
          minutes: "ÐÐ¸Ð½ÑÑÑ",
          hours: "Ð§Ð°ÑÑ",
          days: "ÐÐ½Ð¸",
        },
        cronFieldGuide: {
          minute: "ÐÐ¸Ð½ÑÑÐ°",
          hour: "Ð§Ð°Ñ",
          dayOfMonth: "ÐÐµÐ½Ñ",
          month: "ÐÐµÑÑÑ",
          weekday: "ÐÐµÐ½Ñ Ð½ÐµÐ´.",
        },
        useCron: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ cron-Ð²ÑÑÐ°Ð¶ÐµÐ½Ð¸Ðµ",
        useInterval: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° Ð¸Ð½ÑÐµÑÐ²Ð°Ð»",
        addNotes: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð·Ð°Ð¼ÐµÑÐºÐ¸",
        notes: "ÐÐÐÐÐ¢ÐÐ",
        localTimezone: "Ð¼ÐµÑÑÐ½Ð¾Ðµ Ð²ÑÐµÐ¼Ñ",
        scheduleControlA11y: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
        intervalValue: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `${minutes / (24 * 60)} Ð´Ð½.`;
          if (minutes === 60) return "1 ÑÐ°Ñ";
          if (minutes % 60 === 0) return `${minutes / 60} Ñ`;
          return `${minutes} Ð¼Ð¸Ð½`;
        },
        intervalCadence: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `ÐºÐ°Ð¶Ð´ÑÐµ ${minutes / (24 * 60)} Ð´Ð½.`;
          if (minutes === 60) return "ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ñ";
          if (minutes % 60 === 0) return `ÐºÐ°Ð¶Ð´ÑÐµ ${minutes / 60} Ñ`;
          return `ÐºÐ°Ð¶Ð´ÑÐµ ${minutes} Ð¼Ð¸Ð½`;
        },
        cronPresets: {
          weekdays9am: "ÐÑÐ´Ð½Ð¸ Ð² 9:00",
          hourly: "ÐÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ñ",
          monday9am: "ÐÐ¾Ð½ÐµÐ´ÐµÐ»ÑÐ½Ð¸Ðº Ð² 9:00",
          dailyMidnight: "ÐÐ°Ð¶Ð´ÑÐ¹ Ð´ÐµÐ½Ñ Ð² Ð¿Ð¾Ð»Ð½Ð¾ÑÑ",
        },
        cronCadences: {
          weekdays9am: "Ð¿Ð¾ Ð±ÑÐ´Ð½ÑÐ¼ Ð² 9:00",
          hourly: "ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ñ",
          monday9am: "Ð¿Ð¾ Ð¿Ð¾Ð½ÐµÐ´ÐµÐ»ÑÐ½Ð¸ÐºÐ°Ð¼ Ð² 9:00",
          dailyMidnight: "ÐºÐ°Ð¶Ð´ÑÐ¹ Ð´ÐµÐ½Ñ Ð² Ð¿Ð¾Ð»Ð½Ð¾ÑÑ",
        },
        cronCadenceExpression: ({ expression }: { expression: string }) => `Ð¿Ð¾ cron-ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ñ ${expression}`,
        timezone: ({ timezone }: { timezone: string }) => `Ð§Ð°ÑÐ¾Ð²Ð¾Ð¹ Ð¿Ð¾ÑÑ: ${timezone}`,
      },
    },
    session: {
      emptyTitle: "ÐÐµÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¹",
      emptyBody:
        "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ, ÑÑÐ¾Ð±Ñ ÑÑÐ°Ð²Ð¸ÑÑ Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð¾ÑÐµÑÐµÐ´Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
      addAutomation: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      failedToLoad: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
    },
    screen: {
      emptyTitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¹ Ð¿Ð¾ÐºÐ° Ð½ÐµÑ",
      emptyBody:
        "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ ÐµÑ ÑÐµÑÐµÐ· Ð¿Ð¾ÑÐ¾Ðº Â«ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸ÑÂ», ÑÑÐ¾Ð±Ñ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð½Ð° Ð²Ð°ÑÐ¸Ñ Ð¼Ð°ÑÐ¸Ð½Ð°Ñ.",
      createAutomationA11y: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
    },
    detail: {
      invalidId: "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
      notFound: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð°.",
      unknownDate: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
      notScheduled: "ÐÐµ Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾",
      overviewGroupTitle: "ÐÐ±Ð·Ð¾Ñ",
      overview: {
        nameTitle: "ÐÐ¼Ñ",
        scheduleTitle: "Ð Ð°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ",
        statusTitle: "Ð¡ÑÐ°ÑÑÑ",
        nextRunTitle: "Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹ Ð·Ð°Ð¿ÑÑÐº",
      },
      status: {
        active: "ÐÐºÑÐ¸Ð²Ð½Ð°",
        paused: "ÐÑÐ¸Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°",
      },
      actionsGroupTitle: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
      runNowTitle: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
      runNowQueuedBadge: "Ð Ð¾ÑÐµÑÐµÐ´Ð¸",
      runNowQueuedLine: "Ð Ð¾ÑÐµÑÐµÐ´Ð¸.",
      runNowQueuedSubtitle:
        "Ð Ð¾ÑÐµÑÐµÐ´Ð¸. ÐÐ°Ð·Ð½Ð°ÑÐµÐ½Ð½ÑÐ¹ Ð´ÐµÐ¼Ð¾Ð½ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸Ñ Ð·Ð°Ð¿ÑÑÐº, ÐºÐ¾Ð³Ð´Ð° Ð±ÑÐ´ÐµÑ Ð´Ð¾ÑÑÑÐ¿ÐµÐ½.",
      pauseAutomation: "ÐÑÐ¸Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      resumeAutomation: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      editAutomation: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      deleteAutomation: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      deleteConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      deleteConfirmMessage: "Ð­ÑÐ° Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð¸ ÐµÑ ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ Ð±ÑÐ´ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ñ.",
      deleteConfirmButton: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
      machineAssignmentsTitle: "ÐÐ°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½",
      machineAssignmentsFooter:
        "ÐÐºÐ»ÑÑÐ¸ÑÐµ ÑÐ¾ÑÑ Ð±Ñ Ð¾Ð´Ð½Ñ Ð¼Ð°ÑÐ¸Ð½Ñ, ÑÑÐ¾Ð±Ñ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð¼Ð¾Ð³Ð»Ð° Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ.",
      refreshFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ.",
      runFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ.",
      deleteFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ.",
      assignmentsUpdateFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð½Ð°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½.",
      recentRunsTitle: "ÐÐµÐ´Ð°Ð²Ð½Ð¸Ðµ Ð·Ð°Ð¿ÑÑÐºÐ¸",
      runMeta: {
        scheduled: ({ time }: { time: string }) => `ÐÐ°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾: ${time}`,
        updated: ({ time }: { time: string }) => `ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾: ${time}`,
        error: ({ message }: { message: string }) => `ÐÑÐ¸Ð±ÐºÐ°: ${message}`,
      },
    },
    create: {
      defaultName: "ÐÐ°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
      createFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ.",
      unavailableGroupTitle: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
      cannotCreateForSession: "ÐÐµÐ»ÑÐ·Ñ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
      sessionNotFound: "Ð¡ÐµÑÑÐ¸Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð°.",
      missingMachineId: "Ð£ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÑÑÑÑÑÐ²ÑÐµÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ Ð¼Ð°ÑÐ¸Ð½Ñ.",
      missingResumeKey:
        "ÐÐ»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸ ÐµÑÑ Ð½Ðµ Ð·Ð°Ð³ÑÑÐ¶ÐµÐ½ ÐºÐ»ÑÑ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ñ Ð´Ð»Ñ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
      createButtonTitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
    },
  },

  appCrash: {
      saveDiagnostics: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÑ",
      diagnosticsSaveFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÑ. Ð¡Ð²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾Ð± Ð¾ÑÐ¸Ð±ÐºÐµ Ð¿Ð¾-Ð¿ÑÐµÐ¶Ð½ÐµÐ¼Ñ Ð´Ð¾ÑÑÑÐ¿Ð½Ñ. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¸Ð»Ð¸ ÑÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ Ð¸Ñ.",
    copyFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ ÑÐ±Ð¾Ðµ. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
    discardFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐ±Ð¾Ð¹. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
    restartWithoutReport: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð±ÐµÐ· ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ",
    reportSaveFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ ÑÐ±Ð¾Ðµ. Ð¡ÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ Ð¸Ñ Ð¿ÐµÑÐµÐ´ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ¾Ð¼ Ð¸Ð»Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÑ Ð¾ÑÑÑÑÐ°.",
    savedReportNotice: "Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐ±Ð¾Ð¹ Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½ Ð½Ð¸Ð¶Ðµ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¸ Ð¾ÑÑÐµÐ´Ð°ÐºÑÐ¸ÑÑÐ¹ÑÐµ ÐµÐ³Ð¾ Ð¿ÐµÑÐµÐ´ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¾Ð¹. ÐÐ½ Ð¾ÑÑÐ°Ð½ÐµÑÑÑ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð´Ð¾ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ Ð¸Ð»Ð¸ ÑÐ´Ð°Ð»ÐµÐ½Ð¸Ñ.",
    discardSavedReport: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐ±Ð¾Ð¹",
    stackTruncated: "Ð¡ÑÐµÐº ÑÐ¾ÐºÑÐ°ÑÑÐ½ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿Ð¾Ð»Ñ. ÐÐ¾Ð»Ð½ÑÐµ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ ÑÐ±Ð¾Ðµ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
    title: "Ð§ÑÐ¾-ÑÐ¾ Ð¿Ð¾ÑÐ»Ð¾ Ð½Ðµ ÑÐ°Ðº",
    subtitle:
      "Ð Happier Ð¿ÑÐ¾Ð¸Ð·Ð¾ÑÐ»Ð° Ð½ÐµÐ¿ÑÐµÐ´Ð²Ð¸Ð´ÐµÐ½Ð½Ð°Ñ Ð¾ÑÐ¸Ð±ÐºÐ°. ÐÐ¾Ð¶Ð½Ð¾ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð¸Ð½ÑÐµÑÑÐµÐ¹Ñ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¸Ð»Ð¸ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð´ÐµÑÐ°Ð»Ð¸ Ð´Ð»Ñ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÐ¸.",
    detailsTitle: "ÐÐµÑÐ°Ð»Ð¸ Ð¾ÑÐ¸Ð±ÐºÐ¸",
    restart: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ",
    restartAndReportIssue: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¾ÑÑÑÑ Ð¾Ð± Ð¾ÑÐ¸Ð±ÐºÐµ",
    copyDetails: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð´ÐµÑÐ°Ð»Ð¸ Ð¾ÑÐ¸Ð±ÐºÐ¸",
  },

  webCryptoGate: {
    title: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð·Ð°ÑÐ¸ÑÑÐ½Ð½Ð¾Ðµ ÑÐ¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ðµ",
    subtitle:
      "Ð­ÑÐ° ÑÑÑÐ°Ð½Ð¸ÑÐ° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ WebCrypto Ð´Ð»Ñ Ð·Ð°ÑÐ¸ÑÑ Ð´Ð°Ð½Ð½ÑÑ. WebCrypto Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ°, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ Ð±ÑÐ°ÑÐ·ÐµÑÑ ÑÑÐµÐ±ÑÑÑ Ð·Ð°ÑÐ¸ÑÑÐ½Ð½ÑÐ¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ.",
    howToFix: "ÐÐ°Ðº Ð¸ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ",
    fixHttps: "ÐÑÐºÑÐ¾Ð¹ÑÐµ UI Ð¿Ð¾ HTTPS (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ).",
    fixTunnel:
      "ÐÑÐ»Ð¸ Ð½ÑÐ¶ÐµÐ½ Ð´Ð¾ÑÑÑÐ¿ Ð¿Ð¾ LAN, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ HTTPS-ÑÑÐ½Ð½ÐµÐ»Ñ Ð¸Ð»Ð¸ Ð¾Ð±ÑÐ°ÑÐ½ÑÐ¹ Ð¿ÑÐ¾ÐºÑÐ¸ Ñ TLS.",
    fixLocalhost:
      "ÐÑÐ»Ð¸ Ð²Ñ Ð½Ð° ÑÐ¾Ð¹ Ð¶Ðµ Ð¼Ð°ÑÐ¸Ð½Ðµ, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ http://localhost (loopback ÑÑÐ¸ÑÐ°ÐµÑÑÑ Ð·Ð°ÑÐ¸ÑÑÐ½Ð½ÑÐ¼).",
    currentOrigin: "Ð¢ÐµÐºÑÑÐ¸Ð¹ Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº",
    secureContext: "ÐÐ°ÑÐ¸ÑÑÐ½Ð½ÑÐ¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
    copyDetails: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð´ÐµÑÐ°Ð»Ð¸",
    reload: "ÐÐµÑÐµÐ·Ð°Ð³ÑÑÐ·Ð¸ÑÑ",
  },

  common: {
    // Simple string constants
    add: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ",
    edit: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
    duplicate: "ÐÑÐ±Ð»Ð¸ÑÐ¾Ð²Ð°ÑÑ",
    actions: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
    moreActions: "ÐÑÑÐ³Ð¸Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ",
    moreActionsHint: "ÐÑÐºÑÑÐ²Ð°ÐµÑ Ð¼ÐµÐ½Ñ Ñ Ð´ÑÑÐ³Ð¸Ð¼Ð¸ Ð´ÐµÐ¹ÑÑÐ²Ð¸ÑÐ¼Ð¸",
    cancel: "ÐÑÐ¼ÐµÐ½Ð°",
    close: "ÐÐ°ÐºÑÑÑÑ",
    minimizeWindow: "Ð¡Ð²ÐµÑÐ½ÑÑÑ Ð¾ÐºÐ½Ð¾",
    maximizeWindow: "Ð Ð°Ð·Ð²ÐµÑÐ½ÑÑÑ Ð¾ÐºÐ½Ð¾",
    restoreWindow: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¾ÐºÐ½Ð¾",
    closeWindow: "ÐÐ°ÐºÑÑÑÑ Ð¾ÐºÐ½Ð¾",
    dismissKeyboard: 'Ð¡ÐºÑÑÑÑ ÐºÐ»Ð°Ð²Ð¸Ð°ÑÑÑÑ',
    open: "ÐÑÐºÑÑÑÑ",
    done: "ÐÐ¾ÑÐ¾Ð²Ð¾",
    reorder: "Ð£Ð¿Ð¾ÑÑÐ´Ð¾ÑÐ¸ÑÑ",
    moveUp: "ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ Ð²Ð²ÐµÑÑ",
    moveDown: "ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ Ð²Ð½Ð¸Ð·",
    authenticate: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
    save: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ",
    saveAs: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ ÐºÐ°Ðº",
		    error: "ÐÑÐ¸Ð±ÐºÐ°",
		    success: "Ð£ÑÐ¿ÐµÑÐ½Ð¾",
		    info: "ÐÐ½ÑÐ¾",
		    comingSoon: "Ð¡ÐºÐ¾ÑÐ¾",
		    ok: "ÐÐ",
		    continue: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ",
		    back: "ÐÐ°Ð·Ð°Ð´",
        previous: "ÐÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹",
        next: "Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹",
	    start: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ",
	    create: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ",
    rename: "ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ",
    remove: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
    update: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ",
    commit: "ÐÐ¾Ð¼Ð¼Ð¸Ñ",
    history: "ÐÑÑÐ¾ÑÐ¸Ñ",
      applied: "ÐÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¾",
      signOut: "ÐÑÐ¹ÑÐ¸",
      keep: "ÐÑÑÐ°Ð²Ð¸ÑÑ",
      use: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ",
      reset: "Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ",
      logout: "ÐÑÐ¹ÑÐ¸",
      yes: "ÐÐ°",
      no: "ÐÐµÑ",
    on: "ÐÐºÐ».",
    off: "ÐÑÐºÐ».",
    discard: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ",
    discardChanges: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ",
    unsavedChangesWarning: "Ð£ Ð²Ð°Ñ ÐµÑÑÑ Ð½ÐµÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ.",
    keepEditing: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
    version: "ÐÐµÑÑÐ¸Ñ",
    details: "ÐÐµÑÐ°Ð»Ð¸",
    copied: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾",
    copy: "ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ",
    copyWithLabel: ({ label }: { label: string }) => `ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ${label}`,
    paste: "ÐÑÑÐ°Ð²Ð¸ÑÑ",
    pasteImage: "ÐÑÑÐ°Ð²Ð¸ÑÑ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ",
    expand: "Ð Ð°Ð·Ð²ÐµÑÐ½ÑÑÑ",
    collapse: "Ð¡Ð²ÐµÑÐ½ÑÑÑ",
    command: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð°",
    scanning: "Ð¡ÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ...",
    urlPlaceholder: "https://example.com",
    home: "ÐÐ»Ð°Ð²Ð½Ð°Ñ",
    message: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
    send: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ",
    attach: "ÐÑÐ¸ÐºÑÐµÐ¿Ð¸ÑÑ",
    addImage: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ",
    takePhoto: "Ð¡Ð´ÐµÐ»Ð°ÑÑ ÑÐ¾ÑÐ¾",
    addFile: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐ°Ð¹Ð»",
    linkFile: "Ð¡Ð²ÑÐ·Ð°ÑÑ ÑÐ°Ð¹Ð»",
    files: "Ð¤Ð°Ð¹Ð»Ñ",
    path: "ÐÑÑÑ",
    fileViewer: "ÐÑÐ¾ÑÐ¼Ð¾ÑÑ ÑÐ°Ð¹Ð»Ð°",
    loading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°...",
    none: "â",
    unavailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
    dialog: "ÐÐ¸Ð°Ð»Ð¾Ð³",
    retry: "ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ",
    or: "Ð¸Ð»Ð¸",
    delete: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
    deleted: "Ð£Ð´Ð°Ð»ÐµÐ½Ð¾",
    optional: "Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾",
    noMatches: "ÐÐµÑ ÑÐ¾Ð²Ð¿Ð°Ð´ÐµÐ½Ð¸Ð¹",
    all: "ÐÑÐµ",
    machine: "Ð¼Ð°ÑÐ¸Ð½Ð°",
    clearSearch: "ÐÑÐ¸ÑÑÐ¸ÑÑ Ð¿Ð¾Ð¸ÑÐº",
    refresh: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ",
    default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    enabled: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
    disabled: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾",
    requestFailed: "ÐÐ°Ð¿ÑÐ¾Ñ Ð½Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½.",
  },

  ui: {
    resizableDockedPane: {
      resizeA11y: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ°Ð·Ð¼ÐµÑ Ð¿Ð°Ð½ÐµÐ»Ð¸",
      resizeHint:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÑÑÐµÐ»ÐºÐ¸ Ð²Ð»ÐµÐ²Ð¾ Ð¸ Ð²Ð¿ÑÐ°Ð²Ð¾, ÑÑÐ¾Ð±Ñ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ°Ð·Ð¼ÐµÑ",
    },
  },

  dropdown: {
    category: {
      general: "ÐÐ±ÑÐµÐµ",
      results: "Ð ÐµÐ·ÑÐ»ÑÑÐ°ÑÑ",
    },
    createItem: {
      prefix: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ",
    },
  },

  connect: {
    restoreAccount: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ",
    enterSecretKey: "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð²Ð²ÐµÐ´Ð¸ÑÐµ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ",
    invalidSecretKey: "ÐÐµÐ²ÐµÑÐ½ÑÐ¹ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    enterUrlManually: "ÐÐ²ÐµÑÑÐ¸ URL Ð²ÑÑÑÐ½ÑÑ",
    scanComputerQrUnavailableTitle: "Ð¡ÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ QR Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
    scanComputerQrUnavailableBody:
      "Ð­ÑÐ¾Ñ ÑÐ¿Ð¾ÑÐ¾Ð± Ð²ÑÐ¾Ð´Ð° Ð¾ÑÐºÐ»ÑÑÑÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ Ð²Ð°ÑÐ¸Ð°Ð½Ñ Ð½Ð¸Ð¶Ðµ, ÑÑÐ¾Ð±Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ.",
    scanComputerQrInstructions: "ÐÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ QR-ÐºÐ¾Ð´, Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð½ÑÐ¹ Ð² Happier Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ (ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÐ»ÐµÑÐ¾Ð½).",
    scanComputerQrButton: "Ð¡ÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ QR Ð´Ð»Ñ Ð²ÑÐ¾Ð´Ð°",
    waitingForApproval: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñâ¦",
    showQrInstead: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ QRâÐºÐ¾Ð´ Ð²Ð¼ÐµÑÑÐ¾ ÑÑÐ¾Ð³Ð¾",
    addPhoneQrInstructions: "ÐÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ ÑÑÐ¾Ñ QRâÐºÐ¾Ð´ Ð² Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½Ð¾Ð¼ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸ Happier, ÑÑÐ¾Ð±Ñ Ð²Ð¾Ð¹ÑÐ¸ Ð½Ð° ÑÐµÐ»ÐµÑÐ¾Ð½Ðµ.",
    serverUrlNotEmbeddedTitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ ÑÐµÑÐ²ÐµÑ Ð½Ð° ÑÐµÐ»ÐµÑÐ¾Ð½Ðµ",
    serverUrlNotEmbeddedBody:
      "Ð­ÑÐ¾Ñ QRâÐºÐ¾Ð´ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð²ÐºÐ»ÑÑÐ°ÑÑ Ð°Ð´ÑÐµÑ ÑÐµÑÐ²ÐµÑÐ°, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ Ð¾Ð½ Ð½Ð°ÑÑÑÐ¾ÐµÐ½ Ð½Ð° localhost. ÐÐ° ÑÐµÐ»ÐµÑÐ¾Ð½Ðµ Ð¾ÑÐºÑÐ¾Ð¹ÑÐµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â Ð¡ÐµÑÐ²ÐµÑÑ Ð¸ Ð´Ð¾Ð±Ð°Ð²ÑÑÐµ URL, Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¹ Ñ ÑÐµÐ»ÐµÑÐ¾Ð½Ð° (LAN IP Ð¸Ð»Ð¸ Tailscale), Ð·Ð°ÑÐµÐ¼ Ð¾ÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    pairingRequestTitle: "ÐÐ°Ð¿ÑÐ¾Ñ Ð½Ð° Ð¿ÑÐ¸Ð²ÑÐ·ÐºÑ",
    pairingRequestBody: "Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ ÑÑÐ¾Ñ ÐºÐ¾Ð´ ÑÐ¾Ð²Ð¿Ð°Ð´Ð°ÐµÑ Ñ ÑÐµÐ¼, ÑÑÐ¾ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÑÑÑ Ð½Ð° ÑÐµÐ»ÐµÑÐ¾Ð½Ðµ, Ð·Ð°ÑÐµÐ¼ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÐµ.",
    pairingAlreadyRequestedTitle: "ÐÐ¾Ð´ ÑÐ¶Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½",
    pairingAlreadyRequestedBody:
      "Ð­ÑÐ¾Ñ QRâÐºÐ¾Ð´ ÑÐ¶Ðµ Ð±ÑÐ» Ð¾ÑÑÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð¼ ÑÐµÐ»ÐµÑÐ¾Ð½Ðµ. ÐÐ¾Ð¿ÑÐ¾ÑÐ¸ÑÐµ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ ÑÐ³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹.",
    deviceLabel: "Ð£ÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾",
    confirmCodeLabel: "ÐÐ¾Ð´ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ",
    approveButton: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ",
    generateNewQrCode: "Ð¡Ð³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ QRâÐºÐ¾Ð´",
    pairingQrExpired: "Ð­ÑÐ¾Ñ QRâÐºÐ¾Ð´ Ð¸ÑÑÑÐº. Ð¡Ð³ÐµÐ½ÐµÑÐ¸ÑÑÐ¹ÑÐµ Ð½Ð¾Ð²ÑÐ¹.",
    openMachine: "ÐÑÐºÑÑÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
    terminalUrlPlaceholder: "happier://terminal?...",
    accountUrlPlaceholder: "happier:///account?...",
    restoreQrInstructions:
      "ÐÐ° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ, Ð³Ð´Ðµ Ð²Ñ ÑÐ¶Ðµ Ð²Ð¾ÑÐ»Ð¸ Ð² Ð°ÐºÐºÐ°ÑÐ½Ñ, Ð¾ÑÐºÑÐ¾Ð¹ÑÐµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐºÐºÐ°ÑÐ½Ñ Ð¸ Ð¾ÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ ÑÑÐ¾Ñ QRâÐºÐ¾Ð´.",
    externalAuthVerifiedTitle: ({ provider }: { provider: string }) =>
      `${provider} Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÑÐ½`,
    externalAuthVerifiedBody: ({ provider }: { provider: string }) =>
      `ÐÑ Ð½Ð°ÑÐ»Ð¸ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Happier, ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐ¹ Ñ ${provider}. Ð§ÑÐ¾Ð±Ñ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ Ð²ÑÐ¾Ð´ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ, Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÐºÐ»ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ QRâÐºÐ¾Ð´Ð° Ð¸Ð»Ð¸ ÑÐµÐºÑÐµÑÐ½Ð¾Ð³Ð¾ ÐºÐ»ÑÑÐ°.`,
    restoreWithSecretKeyInstead: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¿Ð¾ ÑÐµÐºÑÐµÑÐ½Ð¾Ð¼Ñ ÐºÐ»ÑÑÑ",
    restoreWithSecretKeyDescription:
      "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ, ÑÑÐ¾Ð±Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð´Ð¾ÑÑÑÐ¿ Ðº Ð°ÐºÐºÐ°ÑÐ½ÑÑ.",
    lostAccessLink: "ÐÐ¾ÑÐµÑÑÐ»Ð¸ Ð´Ð¾ÑÑÑÐ¿?",
    lostAccessTitle: "ÐÐ¾ÑÐµÑÑÐ»Ð¸ Ð´Ð¾ÑÑÑÐ¿ Ðº Ð°ÐºÐºÐ°ÑÐ½ÑÑ?",
    lostAccessBody:
      "ÐÑÐ»Ð¸ Ñ Ð²Ð°Ñ Ð±Ð¾Ð»ÑÑÐµ Ð½ÐµÑ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°, Ð¿ÑÐ¸Ð²ÑÐ·Ð°Ð½Ð½Ð¾Ð³Ð¾ Ðº ÑÑÐ¾Ð¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ, Ð¸ Ð²Ñ Ð¿Ð¾ÑÐµÑÑÐ»Ð¸ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ, Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ ÑÐ±ÑÐ¾ÑÐ¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ ÑÐµÑÐµÐ· Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸. ÐÑÐ´ÐµÑ ÑÐ¾Ð·Ð´Ð°Ð½ Ð½Ð¾Ð²ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Happier. Ð¡ÑÐ°ÑÑÑ Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½ÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð½ÐµÐ»ÑÐ·Ñ.",
    lostAccessContinue: ({ provider }: { provider: string }) =>
      `ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ñ ${provider}`,
    lostAccessConfirmTitle: "Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ?",
    lostAccessConfirmBody:
      "ÐÑÐ´ÐµÑ ÑÐ¾Ð·Ð´Ð°Ð½ Ð½Ð¾Ð²ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð¿ÑÐ¸Ð²ÑÐ·Ð°Ð½ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ. Ð¡ÑÐ°ÑÑÑ Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½ÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð½ÐµÐ»ÑÐ·Ñ.",
    lostAccessConfirmButton: "Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ",
    secretKeyPlaceholder: "XXXXX-XXXXX-XXXXX...",
    linkNewDeviceTitle: "ÐÑÐ¸Ð²ÑÐ·Ð°ÑÑ Ð½Ð¾Ð²Ð¾Ðµ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾",
    linkNewDeviceSubtitle: "ÐÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ QR-ÐºÐ¾Ð´, Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÐ¼ÑÐ¹ Ð½Ð° Ð½Ð¾Ð²Ð¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¸Ð²ÑÐ·Ð°ÑÑ ÐµÐ³Ð¾ Ðº ÑÑÐ¾Ð¹ ÑÑÐµÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸",
    pairingConnectionWarningTitle: "ÐÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ðº ÑÐµÑÐ²ÐµÑÑ",
    pairingConnectionWarningBody: "ÐÐ»Ñ ÑÐ¾Ð¿ÑÑÐ¶ÐµÐ½Ð¸Ñ ÑÐµÑÐ²ÐµÑ Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð±ÑÑÑ Ð´Ð¾ÑÑÑÐ¿ÐµÐ½. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¸Ð»Ð¸ Ð¾ÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ ÐºÐ¾Ð´ Ð´ÑÑÐ³Ð¾Ð³Ð¾ ÑÐµÑÐ²ÐµÑÐ°.",
    linkNewDeviceQrInstructions: "ÐÑÐºÑÐ¾Ð¹ÑÐµ Happier Ð½Ð° Ð½Ð¾Ð²Ð¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð¸ Ð¾ÑÐ¾Ð±ÑÐ°Ð·Ð¸ÑÐµ QR-ÐºÐ¾Ð´",
    scanQrCodeOnDevice: "Ð¡ÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ QR-ÐºÐ¾Ð´",
    unsupported: {
      connectTitle: ({ name }: { name: string }) => `ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ${name}`,
      runCommandInTerminal: "ÐÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ ÑÐ»ÐµÐ´ÑÑÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ:",
      runCommandInTerminalWithCommand: ({ command }: { command: string }) =>
        `ÐÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ ÑÐ»ÐµÐ´ÑÑÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ:\n\n${command}`,
      command: ({ name }: { name: string }) => `happier connect ${name}`,
    },
  },

  bugReports: {
    reportSession: "Ð¡Ð¾Ð¾Ð±ÑÐ¸ÑÑ Ð¾ Ð¿ÑÐ¾Ð±Ð»ÐµÐ¼Ðµ Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸ÐµÐ¹",
    sessionPickerTitle: "Ð¡Ð²ÑÐ·Ð°Ð½Ð½Ð°Ñ ÑÐµÑÑÐ¸Ñ",
    sessionPickerSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ, Ðº ÐºÐ¾ÑÐ¾ÑÐ¾Ð¹ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÑÑ ÑÑÐ¾Ñ Ð¾ÑÑÑÑ.",
    sessionPickerSearchPlaceholder: "ÐÐ¾Ð¸ÑÐº ÑÐµÑÑÐ¸Ð¹",
    sessionPickerNoResults: "ÐÐ¾Ð´ÑÐ¾Ð´ÑÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¹ Ð½ÐµÑ",
    noRelatedSession: "ÐÐµÐ· ÑÐ²ÑÐ·Ð°Ð½Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
    composer: {
      scopeChanged: "ÐÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»ÑÑ. ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð·Ð°Ð½Ð¾Ð²Ð¾, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ Ð¿ÑÐ¸ÐºÑÐµÐ¿Ð»ÑÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÑÐµÑÐºÐ¸Ðµ Ð´Ð°Ð½Ð½ÑÐµ.",
      addMoreDetails: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
      technicalInformation: "Ð¢ÐµÑÐ½Ð¸ÑÐµÑÐºÐ°Ñ Ð¸Ð½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ",
      relatedSession: "Ð¡Ð²ÑÐ·Ð°Ð½Ð½Ð°Ñ ÑÐµÑÑÐ¸Ñ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
      chooseSession: "ÐÑÐ±ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ñ",
      changeSession: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
      removeSession: "Ð£Ð±ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ñ",
      selectedSession: "Ð¡ÐµÑÑÐ¸Ñ Ð²ÑÐ±ÑÐ°Ð½Ð°",
      logOptions: {
        daemonTitle: "ÐÐ¾Ð³Ð¸ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¸ Ð´ÐµÐ¼Ð¾Ð½Ð°",
        daemonDetail: "ÐÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¸ Ð»Ð¾Ð³Ð¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ° Ð¸ ÑÐµÑÐ²ÐµÑÐ°.",
        sessionTitle: "ÐÐ¾Ð³Ð¸ ÑÐµÑÑÐ¸Ð¸ Happier",
        sessionDetail: "ÐÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ ÑÐµÑÑÐ¸Ð¸, ÐºÐ¾ÑÐ¾ÑÐ°Ñ Ð¿Ð¾Ð¼Ð¾Ð³Ð°ÐµÑ Ð½Ð°Ð¼ ÑÐ°Ð·Ð¾Ð±ÑÐ°ÑÑÑÑ Ð² Ð¿ÑÐ¾Ð±Ð»ÐµÐ¼Ðµ.",
        providerTitle: "ÐÐµÑÐµÐ¿Ð¸ÑÐºÐ° Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð¼",
        providerDetail: "ÐÐµÑÐµÐ¿Ð¸ÑÐºÐ° Ð² ÑÐµÑÑÐ¸Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°, ÐµÑÐ»Ð¸ Ð¿Ð¾ÑÑÐµÐ±ÑÐµÑÑÑ.",
        technicalOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÐµÑÐ½Ð¸ÑÐµÑÐºÐ°Ñ Ð¸Ð½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ",
        technicalOnlyDetail: "ÐÐµ Ð²ÐºÐ»ÑÑÐ°ÑÑ Ð² ÑÑÐ¾Ñ Ð¾ÑÑÑÑ Ð½Ð¸ÐºÐ°ÐºÐ¸Ðµ Ð½ÐµÐ¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð½ÑÐµ Ð»Ð¾Ð³Ð¸.",
      },
      collection: {
        collected: "ÐÑÐ¸ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¾",
        unavailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
        disabled: "ÐÐµ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾",
        unsupported: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ CLI, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¸ÐºÑÐµÐ¿Ð¸ÑÑ ÑÑÐ¸ Ð»Ð¾Ð³Ð¸",
        skipped: "ÐÑÐ¾Ð¿ÑÑÐµÐ½Ð¾",
        error: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð±ÑÐ°ÑÑ",
      },
      alerts: {
        previewUnavailableTitle: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
        previewUnavailableBody: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð±ÑÐ°ÑÑ Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸.",
        submittedTitle: "ÐÑÑÑÑ Ð¾Ð± Ð¾ÑÐ¸Ð±ÐºÐµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½",
        submittedExistingIssueBody: ({
          issueNumber,
          reportId,
        }: {
          issueNumber: number;
          reportId: string;
        }) =>
          `ÐÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¹ Ð¾Ð¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°Ð½ Ð² issue #${issueNumber}.\n\nID Ð¾ÑÑÑÑÐ°: ${reportId}`,
        submittedNewIssueBody: ({
          issueNumber,
          reportId,
        }: {
          issueNumber: number;
          reportId: string;
        }) => `Issue #${issueNumber} ÑÐ¾Ð·Ð´Ð°Ð½.\n\nID Ð¾ÑÑÑÑÐ°: ${reportId}`,
        submitFailedTitle: "ÐÑÐ¿ÑÐ°Ð²ÐºÐ° Ð½Ðµ ÑÐ´Ð°Ð»Ð°ÑÑ",
        submitFailedFallbackMessage: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÑÐ¾Ñ Ð¾ÑÑÑÑ.",
        submitFailedBody: ({ message }: { message: string }) =>
          `${message}\n\nÐÑÐºÑÑÑÑ Ð²Ð¼ÐµÑÑÐ¾ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐµÐ´Ð²Ð°ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ Ð·Ð°Ð¿Ð¾Ð»Ð½ÐµÐ½Ð½Ð¾Ðµ GitHub issue?`,
        openFallbackIssueButton: "ÐÑÐºÑÑÑÑ fallback issue",
      },
      diagnostics: {
        title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ°",
        subtitle:
          "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Ð²ÐºÐ»ÑÑÐ¸ÑÑ, Ð¸ Ð¿ÑÐµÐ´Ð²Ð°ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ¸ÑÐµ Ð¿ÐµÑÐµÐ´ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¾Ð¹.",
        includeTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÑ",
        includeSubtitle:
          "ÐÑÐ¸Ð»Ð¾Ð¶Ð¸ÑÐµ Ð¾Ð±ÐµÐ·Ð»Ð¸ÑÐµÐ½Ð½ÑÐµ Ð°ÑÑÐµÑÐ°ÐºÑÑ Ð¾ÑÐ»Ð°Ð´ÐºÐ¸ Ð´Ð»Ñ Ð±Ð¾Ð»ÐµÐµ Ð±ÑÑÑÑÐ¾Ð³Ð¾ ÑÐ°Ð·Ð±Ð¾ÑÐ°.",
        disabledByServerSuffix: " (Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¾ ÑÐµÑÐ²ÐµÑÐ¾Ð¼)",
        pasteDoctorJson: {
          title: "CLI doctor JSON (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
          subtitle:
            "ÐÑÐ»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ð° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð° Ð¸Ð· UI, Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ `happier doctor --json` Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð¸ Ð²ÑÑÐ°Ð²ÑÑÐµ ÑÑÐ´Ð°.",
          placeholder: "{ \"capturedAt\": \"...\", ... }",
          invalid: ({ error }: { error: string }) => `ÐÐµÐºÐ¾ÑÑÐµÐºÑÐ½ÑÐ¹ doctor JSON: ${error}`,
          valid: "Doctor JSON Ð²ÑÐ³Ð»ÑÐ´Ð¸Ñ ÐºÐ¾ÑÑÐµÐºÑÐ½ÑÐ¼ Ð¸ Ð±ÑÐ´ÐµÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½ Ðº Ð¾ÑÑÑÑÑ.",
        },
        previewButton: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸",
        preview: {
          title: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸",
          helper:
            "Ð­ÑÐ¸ Ð°ÑÑÐµÑÐ°ÐºÑÑ Ð±ÑÐ´ÑÑ Ð·Ð°Ð³ÑÑÐ¶ÐµÐ½Ñ Ð²Ð¼ÐµÑÑÐµ Ñ Ð¾ÑÑÑÑÐ¾Ð¼ (ÑÐ°Ð½Ð¸ÑÐ¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ñ Ð¸ Ñ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¸ÐµÐ¼ ÑÐ°Ð·Ð¼ÐµÑÐ°). ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Ð½Ð° ÑÐ»ÐµÐ¼ÐµÐ½Ñ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾ÑÐ¼Ð¾ÑÑÐµÑÑ ÐµÐ³Ð¾ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ ÑÐµÐ»Ð¸ÐºÐ¾Ð¼.",
          empty: "ÐÑÑÐµÑÐ°ÐºÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸ Ð½Ðµ Ð±ÑÐ´ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ñ.",
          openArtifactA11y: ({ filename }: { filename: string }) =>
            `ÐÑÐºÑÑÑÑ ${filename}`,
        },
        kinds: {
          app: {
            title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ° Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
            detail:
              "ÐÐ¾Ð³Ð¸ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ, Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð¸ ÑÐ²Ð¾Ð´ÐºÐ° ÑÐµÑÑÐ¸Ð¸.",
          },
          daemon: {
            title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ° Ð´ÐµÐ¼Ð¾Ð½Ð°",
            detail:
              "Ð¡Ð²Ð¾Ð´ÐºÐ° Ð´ÐµÐ¼Ð¾Ð½Ð° Ð¸ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ Ð»Ð¾Ð³Ð¸ Ð´ÐµÐ¼Ð¾Ð½Ð° Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½.",
          },
          stackService: {
            title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ° Stack-ÑÐµÑÐ²Ð¸ÑÐ°",
            detail: "ÐÐ¾Ð½ÑÐµÐºÑÑ ÑÑÐµÐºÐ° Ð¸ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ Ð»Ð¾Ð³Ð¸ ÑÑÐµÐºÐ° (ÐµÑÐ»Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½Ñ).",
          },
          server: {
            title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ° ÑÐµÑÐ²ÐµÑÐ°",
            detail: "Ð¡Ð½Ð¸Ð¼Ð¾Ðº ÑÐµÐºÑÑÐµÐ³Ð¾ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²ÐµÑÐ°.",
          },
        },
      },
      issueDetails: {
        title: "ÐÐ¿Ð¸ÑÐ¸ÑÐµ Ð¿ÑÐ¾Ð±Ð»ÐµÐ¼Ñ",
        subtitle: "ÐÐ»Ñ Ð½Ð°ÑÐ°Ð»Ð° Ð´Ð¾ÑÑÐ°ÑÐ¾ÑÐ½Ð¾ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ° Ð¸ ÐºÑÐ°ÑÐºÐ¾Ð³Ð¾ Ð¾Ð¿Ð¸ÑÐ°Ð½Ð¸Ñ.",
        titleLabel: "ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº (Ð¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        titlePlaceholder: "ÐÐ¾ÑÐ¾ÑÐºÐ¸Ð¹ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº",
        githubUsernameLabel: "ÐÐ¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ GitHub (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        githubUsernamePlaceholder:
          "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÐºÐ°Ðº ÐºÐ¾Ð½ÑÐ°ÐºÑÐ½Ð°Ñ Ð¸Ð½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ Ð² ÑÐµÐºÑÑÐµ issue",
        summaryLabel: "Ð§ÑÐ¾ Ð¿ÑÐ¾Ð¸Ð·Ð¾ÑÐ»Ð¾? (Ð¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        summaryPlaceholder: "Ð Ð°ÑÑÐºÐ°Ð¶Ð¸ÑÐµ, ÑÑÐ¾ Ð¿Ð¾ÑÐ»Ð¾ Ð½Ðµ ÑÐ°Ðº.",
        currentBehaviorLabel: "Ð¢ÐµÐºÑÑÐµÐµ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        currentBehaviorPlaceholder: "Ð§ÑÐ¾ Ð¿ÑÐ¾Ð¸ÑÑÐ¾Ð´Ð¸Ñ Ð½Ð° ÑÐ°Ð¼Ð¾Ð¼ Ð´ÐµÐ»Ðµ?",
        expectedBehaviorLabel: "ÐÐ¶Ð¸Ð´Ð°ÐµÐ¼Ð¾Ðµ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        expectedBehaviorPlaceholder: "Ð§ÑÐ¾ Ð´Ð¾Ð»Ð¶Ð½Ð¾ Ð¿ÑÐ¾Ð¸ÑÑÐ¾Ð´Ð¸ÑÑ Ð²Ð¼ÐµÑÑÐ¾ ÑÑÐ¾Ð³Ð¾?",
        reproductionStepsLabel: "Ð¨Ð°Ð³Ð¸ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ñ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        reproductionStepsPlaceholder:
          "1. ÐÑÐºÑÐ¾Ð¹ÑÐµ Happier\n2. ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ\n3. ...",
        whatChangedLabel: "Ð§ÑÐ¾ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»Ð¾ÑÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¾ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        whatChangedPlaceholder:
          "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ, Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸, Ð½Ð¾Ð²ÑÐµ ÑÐ°Ð³Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸...",
      },
      similarIssues: {
        title: "ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½ÑÐµ Ð´ÑÐ±Ð»Ð¸ÐºÐ°ÑÑ",
        subtitle:
          "ÐÑÐ»Ð¸ Ð¾Ð´Ð¸Ð½ Ð¸Ð· ÑÑÐ¸Ñ Ð²Ð°ÑÐ¸Ð°Ð½ÑÐ¾Ð² Ð¿Ð¾Ð´ÑÐ¾Ð´Ð¸Ñ, Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¾ÑÑÐ°Ð²Ð¸ÑÑ Ð¾ÑÑÑÑ Ð² ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸ Ð²Ð¼ÐµÑÑÐ¾ Ð¾ÑÐºÑÑÑÐ¸Ñ Ð½Ð¾Ð²Ð¾Ð³Ð¾ issue.",
        searching: "ÐÐ¾Ð¸ÑÐº issuesâ¦",
        selectedTitle: ({ number }: { number: number }) =>
          `ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ issue #${number}`,
        selectedSubtitle: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð²ÐµÑÐ½ÑÑÑÑÑ Ðº ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ñ Ð½Ð¾Ð²Ð¾Ð³Ð¾ issue.",
        useIssueA11y: ({ number }: { number: number }) => `ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ issue #${number}`,
        issueState: {
          open: "ÐÑÐºÑÑÑÐ¾Ðµ issue",
          closed: "ÐÐ°ÐºÑÑÑÐ¾Ðµ issue",
        },
      },
      frequencySeverity: {
        title: "Ð§Ð°ÑÑÐ¾ÑÐ° Ð¸ ÑÐµÑÑÑÐ·Ð½Ð¾ÑÑÑ",
        frequencyLabel: "Ð§Ð°ÑÑÐ¾ÑÐ°",
        severityLabel: "Ð¡ÐµÑÑÑÐ·Ð½Ð¾ÑÑÑ",
        frequency: {
          always: "ÐÑÐµÐ³Ð´Ð°",
          often: "Ð§Ð°ÑÑÐ¾",
          sometimes: "ÐÐ½Ð¾Ð³Ð´Ð°",
          once: "ÐÐ´Ð¸Ð½ ÑÐ°Ð·",
        },
        severity: {
          blocker: "ÐÐ»Ð¾ÐºÐ¸ÑÑÐµÑ",
          high: "ÐÑÑÐ¾ÐºÐ°Ñ",
          medium: "Ð¡ÑÐµÐ´Ð½ÑÑ",
          low: "ÐÐ¸Ð·ÐºÐ°Ñ",
        },
      },
      environment: {
        title: "ÐÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ (Ð¼Ð¾Ð¶Ð½Ð¾ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ)",
        appVersionLabel: "ÐÐµÑÑÐ¸Ñ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
        platformLabel: "ÐÐ»Ð°ÑÑÐ¾ÑÐ¼Ð°",
        osVersionLabel: "ÐÐµÑÑÐ¸Ñ ÐÐ¡",
        deviceModelLabel: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
        serverUrlLabel: "URL ÑÐµÑÐ²ÐµÑÐ°",
        serverVersionLabel: "ÐÐµÑÑÐ¸Ñ ÑÐµÑÐ²ÐµÑÐ° (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        deploymentTypeLabel: "Ð¢Ð¸Ð¿ ÑÐ°Ð·Ð²ÐµÑÑÑÐ²Ð°Ð½Ð¸Ñ",
        deploymentType: {
          cloud: "ÐÐ±Ð»Ð°ÐºÐ¾",
          selfHosted: "Ð¡Ð°Ð¼Ð¾ÑÑÐ¾ÑÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ¾ÑÑÐ¸Ð½Ð³",
          enterprise: "ÐÐ¾ÑÐ¿Ð¾ÑÐ°ÑÐ¸Ð²Ð½ÑÐ¹",
        },
      },
      consent: {
        title: "ÐÐµÑÐµÐ´ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¾Ð¹",
        understandTitle: "ÐÐ¾Ð´ÐµÐ»Ð¸ÑÑÑÑ ÑÑÐ¸Ð¼ Ð¾ÑÑÑÑÐ¾Ð¼ Ð¸ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼Ð¸ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÑÐµÑÐºÐ¸Ð¼Ð¸ Ð´Ð°Ð½Ð½ÑÐ¼Ð¸",
        understandSubtitle: "Ð¢ÐµÐºÑÑ Ð¾ÑÑÑÑÐ° Ð¾Ð±ÑÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½. ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÑÐµÑÐºÐ¸Ðµ Ð²Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑÑÑ Ð¿ÑÐ¸Ð²Ð°ÑÐ½Ð¾ ÑÐ¾Ð¿ÑÐ¾Ð²Ð¾Ð¶Ð´Ð°ÑÑÐ¸Ð¼ Happier. ÐÐ¾Ð³Ð¸ ÑÐµÑÑÐ¸Ð¸ Ð¼Ð¾Ð³ÑÑ ÑÐ¾Ð´ÐµÑÐ¶Ð°ÑÑ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÑ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐ¾Ð².",
      },
      submit: {
        requiredFieldsHint:
          "ÐÐ°Ð¿Ð¾Ð»Ð½Ð¸ÑÐµ Ð¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐµ Ð¿Ð¾Ð»Ñ, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÑ.",
        submitting: "ÐÑÐ¿ÑÐ°Ð²ÐºÐ° Ð¾ÑÑÑÑÐ°â¦",
        addToIssue: ({ number }: { number: number }) =>
          `ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² issue #${number}`,
        submitNew: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¾ÑÑÑÑ Ð¾Ð± Ð¾ÑÐ¸Ð±ÐºÐµ",
      },
    },
  },

  memorySearchSettings: {
    disabled: {
      footer:
        "ÐÐºÐ»ÑÑÐ¸ÑÐµ Ð¿Ð¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ Ð² Â«Ð¤ÑÐ½ÐºÑÐ¸Ð¸Â», ÑÑÐ¾Ð±Ñ Ð½Ð°ÑÑÑÐ¾Ð¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Ð¸Ð½Ð´ÐµÐºÑÐ°ÑÐ¸Ñ.",
      title: "ÐÐ¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ Ð¾ÑÐºÐ»ÑÑÑÐ½",
      subtitle: "ÐÑÐºÑÐ¾Ð¹ÑÐµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â Ð¤ÑÐ½ÐºÑÐ¸Ð¸ Ð¸ Ð²ÐºÐ»ÑÑÐ¸ÑÐµ memory.search",
      openFeatureSettings: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐ½ÐºÑÐ¸Ð¹",
      alertTitle: "ÐÐ¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ Ð¾ÑÐºÐ»ÑÑÑÐ½",
      alertBody: "ÐÐºÐ»ÑÑÐ¸ÑÐµ memory.search Ð² ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â Ð¤ÑÐ½ÐºÑÐ¸Ð¸.",
    },
    enabled: {
      title: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
      subtitle: "Ð¡Ð¾Ð·Ð´Ð°Ð²Ð°ÑÑ Ð¸ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¸Ð½Ð´ÐµÐºÑ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
      footer:
        "ÐÐ¾Ð³Ð´Ð° Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, Happier ÑÑÑÐ¾Ð¸Ñ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¸Ð½Ð´ÐµÐºÑ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð½Ð° Ð¾ÑÐ½Ð¾Ð²Ðµ ÑÐ°ÑÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½ÑÑ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐ¾Ð² Ð´Ð»Ñ Ð±ÑÑÑÑÐ¾Ð³Ð¾ Ð¿Ð¾Ð¸ÑÐºÐ° Ð¸ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
    },
    budgets: {
      groupTitle: "ÐÐ¸Ð¼Ð¸Ñ Ð´Ð¸ÑÐºÐ°",
      groupFooter:
        "ÐÐ³ÑÐ°Ð½Ð¸ÑÐ¸Ð²Ð°ÐµÑ Ð¾Ð±ÑÑÐ¼ Ð´Ð¸ÑÐºÐ°, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð¼Ð¾Ð¶ÐµÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¸Ð½Ð´ÐµÐºÑ Ð¿Ð°Ð¼ÑÑÐ¸ (Ð²ÑÑÐµÑÐ½ÐµÐ½Ð¸Ðµ best-effort).",
      mbLabel: ({ mb }: { mb: number }) => `${mb} ÐÐ`,
      lightTitle: "ÐÐ¸Ð¼Ð¸Ñ Ð»ÑÐ³ÐºÐ¾Ð³Ð¾ Ð¸Ð½Ð´ÐµÐºÑÐ°",
      lightPromptTitle: "ÐÐ¸Ð¼Ð¸Ñ Ð»ÑÐ³ÐºÐ¾Ð³Ð¾ Ð¸Ð½Ð´ÐµÐºÑÐ°",
      lightPromptBody:
        "ÐÐ°ÐºÑ. ÐÐ Ð´Ð»Ñ Ð»ÑÐ³ÐºÐ¾Ð³Ð¾ (ÑÐ²Ð¾Ð´Ð½ÑÑ ÑÐ°ÑÐ´Ð¾Ð²) Ð¸Ð½Ð´ÐµÐºÑÐ° Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      deepTitle: "ÐÐ¸Ð¼Ð¸Ñ Ð³Ð»ÑÐ±Ð¾ÐºÐ¾Ð³Ð¾ Ð¸Ð½Ð´ÐµÐºÑÐ°",
      deepPromptTitle: "ÐÐ¸Ð¼Ð¸Ñ Ð³Ð»ÑÐ±Ð¾ÐºÐ¾Ð³Ð¾ Ð¸Ð½Ð´ÐµÐºÑÐ°",
      deepPromptBody:
        "ÐÐ°ÐºÑ. ÐÐ Ð´Ð»Ñ Ð³Ð»ÑÐ±Ð¾ÐºÐ¾Ð³Ð¾ (chunk) Ð¸Ð½Ð´ÐµÐºÑÐ° Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
    },
    privacy: {
      groupTitle: "ÐÐ¾Ð½ÑÐ¸Ð´ÐµÐ½ÑÐ¸Ð°Ð»ÑÐ½Ð¾ÑÑÑ",
      groupFooter:
        "Ð£Ð´Ð°Ð»ÑÐµÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¿ÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð½ÑÐµ Ð¸Ð½Ð´ÐµÐºÑÑ Ð¸ ÐºÑÑÐ¸ Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹ Ð¿ÑÐ¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¸Ð¸ Ð¿Ð¾Ð¸ÑÐºÐ° Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸.",
      deleteOnDisableTitle: "Ð£Ð´Ð°Ð»ÑÑÑ Ð¿ÑÐ¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¸Ð¸",
      deleteOnDisableSubtitle:
        "Ð£Ð´Ð°Ð»ÑÐµÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¸Ð½Ð´ÐµÐºÑÑ Ð¸ ÐºÑÑÐ¸, ÐºÐ¾Ð³Ð´Ð° Ð¿Ð¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ Ð¾ÑÐºÐ»ÑÑÑÐ½",
    },
    screen: {
      machineLabel: ({ machine }: { machine: string }) => `ÐÐ°ÑÐ¸Ð½Ð°: ${machine}`,
      searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸",
      enableLocalSearch: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿Ð¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸",
      emptyResults: "Ð ÐµÐ·ÑÐ»ÑÑÐ°ÑÑ Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ Ð¿Ð¾ÐºÐ° Ð¾ÑÑÑÑÑÑÐ²ÑÑÑ",
    },
    status: {
      title: "Ð¡ÑÐ°ÑÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð¸Ð½Ð´ÐµÐºÑÐ°",
      diskUsageTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð´Ð¸ÑÐºÐ°",
      disabled: "ÐÐ¾Ð¸ÑÐº Ð¿Ð¾ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð¹ Ð¿Ð°Ð¼ÑÑÐ¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ",
      empty: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿Ð¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ Ð²ÐºÐ»ÑÑÑÐ½, Ð½Ð¾ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¹ Ð´Ð»Ñ Ð¿Ð¾Ð¸ÑÐºÐ° ÐºÐ¾Ð½ÑÐµÐ½Ñ ÐµÑÑ Ð½Ðµ Ð¿ÑÐ¾Ð¸Ð½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½",
      indexing: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿Ð¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ Ð¸Ð½Ð´ÐµÐºÑÐ¸ÑÑÐµÑ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐ¾Ð²",
      waiting: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿Ð¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ Ð¾Ð¶Ð¸Ð´Ð°ÐµÑ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ Ð·Ð°Ð¿ÑÑÐºÐ° Ð¸Ð½Ð´ÐµÐºÑÐ°ÑÐ¸Ð¸",
      error: "ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð¾Ð¼Ñ Ð¿Ð¾Ð¸ÑÐºÑ Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸ ÑÑÐµÐ±ÑÐµÑÑÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ðµ",
      readyLight: "ÐÑÐ³ÐºÐ¸Ð¹ Ð¸Ð½Ð´ÐµÐºÑ Ð³Ð¾ÑÐ¾Ð² Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
      readyDeep: "ÐÐ»ÑÐ±Ð¾ÐºÐ¸Ð¹ Ð¸Ð½Ð´ÐµÐºÑ Ð³Ð¾ÑÐ¾Ð² Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
      unavailableLight: "ÐÑÐ³ÐºÐ¸Ð¹ Ð¸Ð½Ð´ÐµÐºÑ ÐµÑÑ Ð½Ðµ Ð³Ð¾ÑÐ¾Ð² Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
      unavailableDeep: "ÐÐ»ÑÐ±Ð¾ÐºÐ¸Ð¹ Ð¸Ð½Ð´ÐµÐºÑ ÐµÑÑ Ð½Ðµ Ð³Ð¾ÑÐ¾Ð² Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ",
      diskUsage: ({ lightMb, deepMb }: { lightMb: number; deepMb: number }) => `ÐÑÐ³ÐºÐ¸Ð¹ ${lightMb} ÐÐ Â· ÐÐ»ÑÐ±Ð¾ÐºÐ¸Ð¹ ${deepMb} ÐÐ`,
      diskUsageFormatted: ({ light, deep }: { light: string; deep: string }) => `Light ${light} Â· Deep ${deep}`,
      diskUsageUnavailable: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð´Ð¸ÑÐºÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
      ...memoryEmbeddingsTranslationExtension.status,
    },
    machine: {
      title: "ÐÐ°ÑÐ¸Ð½Ð°",
      changeTitle: "Ð¡Ð¼ÐµÐ½Ð¸ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
      noMachine: "ÐÐµÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
    },
    indexMode: {
      title: "Ð ÐµÐ¶Ð¸Ð¼ Ð¸Ð½Ð´ÐµÐºÑÐ°ÑÐ¸Ð¸",
      footer:
        "ÐÑÐ³ÐºÐ¸Ð¹ ÑÐµÐ¶Ð¸Ð¼ ÑÑÐ°Ð½Ð¸Ñ Ð½ÐµÐ±Ð¾Ð»ÑÑÐ¸Ðµ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÑ-ÑÐ²Ð¾Ð´ÐºÐ¸. ÐÐ»ÑÐ±Ð¾ÐºÐ¸Ð¹ Ð¼Ð¾Ð¶ÐµÑ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑ Ð±Ð¾Ð»ÑÑÐµ, Ð½Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð±Ð¾Ð»ÑÑÐµ Ð´Ð¸ÑÐºÐ°.",
      triggerTitle: "Ð ÐµÐ¶Ð¸Ð¼",
      options: {
        lightTitle: "ÐÑÐ³ÐºÐ¸Ð¹ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
        lightSubtitle: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÑ-ÑÐ²Ð¾Ð´ÐºÐ¸",
        deepTitle: "ÐÐ»ÑÐ±Ð¾ÐºÐ¸Ð¹",
        deepSubtitle: "ÐÐ½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾",
      },
    },
    backfill: {
      title: "ÐÐ¾Ð·Ð°Ð¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ðµ",
      footer:
        "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐµÑ, ÑÐºÐ¾Ð»ÑÐºÐ¾ Ð¸ÑÑÐ¾ÑÐ¸Ð¸ Ð¸Ð½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐ¸ Ð²ÐºÐ»ÑÑÐµÐ½Ð¸Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð¹ Ð¿Ð°Ð¼ÑÑÐ¸.",
      triggerTitle: "ÐÐ¾Ð»Ð¸ÑÐ¸ÐºÐ°",
      options: {
        newOnlyTitle: "Ð¢Ð¾Ð»ÑÐºÐ¾ Ð½Ð¾Ð²Ð¾Ðµ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
        newOnlySubtitle: "ÐÐ½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÑÐ¾Ð·Ð´Ð°Ð½Ð½Ð¾Ðµ Ð¿Ð¾ÑÐ»Ðµ Ð²ÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
        last30DaysTitle: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ 30 Ð´Ð½ÐµÐ¹",
        last30DaysSubtitle: "ÐÐ¾Ð·Ð°Ð¿Ð¾Ð»Ð½Ð¸ÑÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸",
        allHistoryTitle: "ÐÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ",
        allHistorySubtitle: "ÐÐ¾Ð·Ð°Ð¿Ð¾Ð»Ð½Ð¸ÑÑ Ð²ÑÑ (Ð¼Ð¾Ð¶ÐµÑ Ð·Ð°Ð½ÑÑÑ Ð²ÑÐµÐ¼Ñ)",
      },
    },
    indexContents: {
      groupTitle: "Ð¡Ð¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ Ð¸Ð½Ð´ÐµÐºÑÐ°",
      title: "ÐÐ¾Ð½ÑÐµÐ½Ñ Ð´Ð»Ñ Ð¿Ð¾Ð¸ÑÐºÐ°",
      subtitle: ({ sessions, lightShards, deepChunks }: { sessions: number; lightShards: number; deepChunks: number }) =>
        `${sessions} ÑÐµÑÑÐ¸Ð¹ Â· ${lightShards} Ð»ÐµÐ³ÐºÐ¸Ñ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÐ¾Ð² Â· ${deepChunks} Ð³Ð»ÑÐ±Ð¾ÐºÐ¸Ñ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÐ¾Ð²`,
    },
    queue: {
      groupTitle: "ÐÐ¾Ð·Ð°Ð¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ðµ Ð¸ Ð¾ÑÐµÑÐµÐ´Ñ",
      title: "ÐÑÐµÑÐµÐ´Ñ Ð¸Ð½Ð´ÐµÐºÑÐ°ÑÐ¸Ð¸",
      subtitle: ({ selected, queued, indexing, indexed, empty, failed, waiting }: { selected: number; queued: number; indexing: number; indexed: number; empty: number; failed: number; waiting: number }) =>
        `${selected} Ð²ÑÐ±ÑÐ°Ð½Ð¾ Â· ${queued} Ð² Ð¾ÑÐµÑÐµÐ´Ð¸ Â· ${indexing} Ð¸Ð½Ð´ÐµÐºÑÐ¸ÑÑÐµÑÑÑ Â· ${indexed} Ð¿ÑÐ¾Ð¸Ð½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾ Â· ${empty} Ð¿ÑÑÑÑÑ Â· ${failed} Ñ Ð¾ÑÐ¸Ð±ÐºÐ¾Ð¹ Â· ${waiting} Ð¾Ð¶Ð¸Ð´Ð°ÐµÑ`,
      workerPhase: ({ phase }: { phase: string }) => `Ð¢ÐµÐºÑÑÐ°Ñ ÑÐ°Ð·Ð°: ${phase}`,
    },
    lastRun: {
      groupTitle: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ Ð·Ð°Ð¿ÑÑÐº Ð¸Ð½Ð´ÐµÐºÑÐ°ÑÐ¸Ð¸",
      title: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ Ð·Ð°Ð¿ÑÑÐº",
      subtitle: ({ considered, processed, semanticRows, failures }: { considered: number; processed: number; semanticRows: number; failures: number }) =>
        `${considered} ÑÐ°ÑÑÐ¼Ð¾ÑÑÐµÐ½Ð¾ Â· ${processed} Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð¾ Â· ${semanticRows} ÑÐµÐ¼Ð°Ð½ÑÐ¸ÑÐµÑÐºÐ¸Ñ ÑÑÑÐ¾Ðº Â· ${failures} Ð¾ÑÐ¸Ð±Ð¾Ðº`,
    },
    coverage: {
      title: "ÐÑÐ²Ð°Ñ ÐºÐ¾Ð½ÑÐµÐ½ÑÐ°",
      footer: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐµÐ¼, ÐºÐ°ÐºÐ¾Ð¹ ÑÐµÐ¼Ð°Ð½ÑÐ¸ÑÐµÑÐºÐ¸Ð¹ ÐºÐ¾Ð½ÑÐµÐ½Ñ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐ¾Ð² Ð¸Ð½Ð´ÐµÐºÑÐ¸ÑÑÐµÑÑÑ Ð² Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ ÑÐµÑÑÐ¸ÑÑ.",
      triggerTitle: "ÐÑÐ²Ð°Ñ",
      options: {
        fullTitle: "ÐÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð°Ñ Ð¸ÑÑÐ¾ÑÐ¸Ñ",
        fullSubtitle: "ÐÐ½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ°Ð¶Ð´Ð¾Ðµ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð¸ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ°",
        latestMessagesTitle: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
        latestMessagesSubtitle: "ÐÐ½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð½Ð¾Ðµ ÑÐ¸ÑÐ»Ð¾ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ñ ÑÐµÐ¼Ð°Ð½ÑÐ¸ÑÐµÑÐºÐ¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð½Ð° ÑÐµÑÑÐ¸Ñ",
        latestDaysTitle: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ Ð´Ð½Ð¸",
        latestDaysSubtitle: "ÐÐ½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÐ¼Ð°Ð½ÑÐ¸ÑÐµÑÐºÐ¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð·Ð° Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ð¹ Ð¿ÐµÑÐ¸Ð¾Ð´ Ð² Ð´Ð½ÑÑ",
        sinceEnabledTitle: "Ð¡ Ð¼Ð¾Ð¼ÐµÐ½ÑÐ° Ð²ÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
        sinceEnabledSubtitle: "ÐÐ½Ð´ÐµÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÑÐµÐ½Ñ, ÑÐ¾Ð·Ð´Ð°Ð½Ð½ÑÐ¹ Ð¿Ð¾ÑÐ»Ðµ Ð²ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð¹ Ð¿Ð°Ð¼ÑÑÐ¸",
      },
    },
    contentPolicy: {
      title: "ÐÐ½Ð´ÐµÐºÑÐ¸ÑÑÐµÐ¼ÑÐ¹ ÐºÐ¾Ð½ÑÐµÐ½Ñ",
      footer: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð¸ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ° Ð¸Ð½Ð´ÐµÐºÑÐ¸ÑÑÑÑÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ. ÐÐ¾Ð½ÑÐ¸Ð´ÐµÐ½ÑÐ¸Ð°Ð»ÑÐ½ÑÐµ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ðµ Ð²ÐºÐ»ÑÑÐ°ÑÑÑÑ, ÐµÑÐ»Ð¸ ÑÐ²Ð½Ð¾ Ð½Ðµ ÑÐ°Ð·ÑÐµÑÐ¸ÑÑ.",
      userMessagesTitle: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
      userMessagesSubtitle: "ÐÐºÐ»ÑÑÐ°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÑ Ð¸ Ð¾ÑÐ²ÐµÑÑ, Ð½Ð°Ð¿Ð¸ÑÐ°Ð½Ð½ÑÐµ Ð²Ð°Ð¼Ð¸",
      assistantMessagesTitle: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ°",
      assistantMessagesSubtitle: "ÐÐºÐ»ÑÑÐ°ÑÑ ÑÐ¸Ð½Ð°Ð»ÑÐ½ÑÐµ Ð¾ÑÐ²ÐµÑÑ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ°",
      reasoningTitle: "Ð Ð°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ñ",
      reasoningSubtitle: "ÐÐºÐ»ÑÑÐ°ÑÑ ÑÐ²Ð¾Ð´ÐºÐ¸ ÑÐ°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ð¹ ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð´ÐµÐ¼Ð¾Ð½ Ð¸Ñ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ",
      toolSummariesTitle: "Ð¡Ð²Ð¾Ð´ÐºÐ¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
      toolSummariesSubtitle: "ÐÐºÐ»ÑÑÐ°ÑÑ Ð¾ÑÐ¸ÑÐµÐ½Ð½ÑÐµ ÑÐ²Ð¾Ð´ÐºÐ¸ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
      toolOutputsTitle: "Ð¡ÑÑÑÐµ Ð²ÑÐ²Ð¾Ð´Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
      toolOutputsSubtitle: "ÐÑÑÐ°Ð²ÑÑÐµ Ð²ÑÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¼, ÐµÑÐ»Ð¸ Ð²Ñ Ð½Ðµ ÑÐ¾ÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¸Ð½Ð´ÐµÐºÑÑ Ð²ÐºÐ»ÑÑÐ°Ð»Ð¸ ÑÑÑÐ¾Ð¹ ÑÐµÐºÑÑ Ð²ÑÐ²Ð¾Ð´Ð° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
    },
    hints: {
      title: "ÐÐµÐ½ÐµÑÐ°ÑÐ¸Ñ Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº Ð¿Ð°Ð¼ÑÑÐ¸",
      footer:
        "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐµÐ¼, ÐºÐ°Ðº ÑÐ¾Ð·Ð´Ð°ÑÑÑÑ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÑ-ÑÐ²Ð¾Ð´ÐºÐ¸ Ð´Ð»Ñ Ð»ÑÐ³ÐºÐ¾Ð³Ð¾ Ð¿Ð¾Ð¸ÑÐºÐ° Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸.",
      backend: {
        title: "ÐÑÐºÐµÐ½Ð´ ÑÑÐ¼Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
        promptTitle: "ÐÑÐºÐµÐ½Ð´ ÑÑÐ¼Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
        promptBody:
          "ÐÐ²ÐµÐ´Ð¸ÑÐµ id Ð±ÑÐºÐµÐ½Ð´Ð° Ð´Ð»Ñ execution-run (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, claude, codex).",
      },
      model: {
        title: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÑÐ¼Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
        promptTitle: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÑÐ¼Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
        promptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ id Ð¼Ð¾Ð´ÐµÐ»Ð¸, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð±ÑÐ´ÐµÑ Ð¿ÐµÑÐµÐ´Ð°Ð½ Ð² Ð±ÑÐºÐµÐ½Ð´.",
      },
      permissions: {
        triggerTitle: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ ÑÑÐ¼Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¾ÑÐ°",
        options: {
          noToolsTitle: "ÐÐµÐ· Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
          noToolsSubtitle: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐ¼Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ ÑÐµÐºÑÑÐ°",
          readOnlyTitle: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
          readOnlySubtitle:
            "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð½Ðµ Ð¸Ð·Ð¼ÐµÐ½ÑÑÑÐ¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ (ÐµÑÐ»Ð¸ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ)",
        },
      },
    },
    embeddings: {
      modelTitle: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð²",
      promptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ id Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð¹ Ð¼Ð¾Ð´ÐµÐ»Ð¸ transformers.",
      modelPlaceholder: "Xenova/all-MiniLM-L6-v2",
      ...memoryEmbeddingsTranslationExtension.embeddings,
    },
  },

    subAgentGuidance: {
      ruleEditor: {
      header: {
        newRule: "ÐÐ¾Ð²Ð¾Ðµ Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾",
        editRule: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾",
      },
      enabled: {
        title: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
      },
      enabledState: {
        enabled: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
        disabled: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾",
      },
      common: {
        noPreference: "ÐÐµÐ· Ð¿ÑÐµÐ´Ð¿Ð¾ÑÑÐµÐ½Ð¸Ð¹",
      },
      titleField: {
        label: "ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        placeholder: "Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, ÑÐ°Ð±Ð¾ÑÐ° Ñ UI",
      },
      descriptionField: {
        label: "ÐÐ¾Ð³Ð´Ð° Ð°Ð³ÐµÐ½ÑÑ ÑÐ»ÐµÐ´ÑÐµÑ Ð´ÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°ÑÑ?",
        placeholder: "ÐÐ¿Ð¸ÑÐ¸ÑÐµ, ÐºÐ¾Ð³Ð´Ð°/ÐºÐ°Ðº Ð´ÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°ÑÑâ¦",
      },
      backendPicker: {
        title: "ÐÑÐµÐ´Ð¿Ð¾ÑÑÐ¸ÑÐµÐ»ÑÐ½ÑÐ¹ Ð±ÑÐºÐµÐ½Ð´ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð±ÑÐºÐµÐ½Ð´Ð¾Ð²",
        noPreference: {
          subtitle: "ÐÑÑÑÑ Ð°Ð³ÐµÐ½Ñ Ð²ÑÐ±ÐµÑÐµÑ Ð±ÑÐºÐµÐ½Ð´.",
        },
      },
      modelPicker: {
        title: "ÐÑÐµÐ´Ð¿Ð¾ÑÑÐ¸ÑÐµÐ»ÑÐ½Ð°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹",
        noPreference: {
          subtitle: "ÐÑÑÑÑ Ð±ÑÐºÐµÐ½Ð´ Ð²ÑÐ±ÐµÑÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
        },
      },
      intent: {
        title: "ÐÑÐµÐ´Ð¿Ð¾ÑÑÐ¸ÑÐµÐ»ÑÐ½Ð¾Ðµ Ð½Ð°Ð¼ÐµÑÐµÐ½Ð¸Ðµ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        noPreference: {
          subtitle: "ÐÑÑÑÑ Ð°Ð³ÐµÐ½Ñ ÑÐµÑÐ¸Ñ Ð½Ð°Ð¼ÐµÑÐµÐ½Ð¸Ðµ.",
        },
        options: {
          review: {
            title: "Ð ÐµÐ²ÑÑ",
            subtitle: "ÐÐ¾Ð´-ÑÐµÐ²ÑÑ / Ð½Ð°ÑÐ¾Ð´ÐºÐ¸.",
          },
          plan: {
            title: "ÐÐ»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
            subtitle: "ÐÐ»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ / Ð°ÑÑÐ¸ÑÐµÐºÑÑÑÐ°.",
          },
          delegate: {
            title: "ÐÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
            subtitle: "ÐÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ / Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ðµ.",
          },
        },
      },
        exampleToolCalls: {
          label: "ÐÑÐ¸Ð¼ÐµÑÑ Ð²ÑÐ·Ð¾Ð²Ð¾Ð² Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾, Ð¿Ð¾ Ð¾Ð´Ð½Ð¾Ð¼Ñ Ð² ÑÑÑÐ¾ÐºÐµ)",
          placeholder: "Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ: execution.run.start â¦",
        },
      },
        settings: {
        groupTitle: "Ð¡ÑÐ±Ð°Ð³ÐµÐ½ÑÑ",
        disabled: {
          footer:
            "ÐÐ°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ. ÐÐºÐ»ÑÑÐ¸ÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð² ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â Ð¤ÑÐ½ÐºÑÐ¸Ð¸, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾Ð´ÑÐºÐ°Ð·ÐºÐ¸ Ð´Ð»Ñ Ð´ÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ.",
          enableExecutionRuns: {
            title: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð·Ð°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ",
            subtitle: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Â«Ð¤ÑÐ½ÐºÑÐ¸Ð¸Â»",
          },
        },
        footer:
          "ÐÑÐ°Ð²Ð¸Ð»Ð° Ð´Ð¾Ð±Ð°Ð²Ð»ÑÑÑÑÑ Ðº ÑÐ¸ÑÑÐµÐ¼Ð½Ð¾Ð¼Ñ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ð¹ Ð°Ð³ÐµÐ½Ñ Ð·Ð½Ð°Ð», ÐºÐ¾Ð³Ð´Ð° Ð¸ ÐºÐ°Ðº Ð²Ñ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð².",
        overview: {
          groupTitle: "ÐÐ±Ð·Ð¾Ñ",
          footer:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÑÑ ÑÑÑÐ°Ð½Ð¸ÑÑ, ÑÑÐ¾Ð±Ñ Ð½Ð°ÑÑÑÐ¾Ð¸ÑÑ ÑÑÐºÐ¾Ð²Ð¾Ð´ÑÑÐ²Ð¾ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ° Ð¸ Ð¿ÐµÑÐµÐ¹ÑÐ¸ Ðº Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼ ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÑÑÐµÐ³Ð¾ Ð¿Ð¾ÑÑÐ°Ð²ÑÐ¸ÐºÐ°, ÑÐµÑÐ²ÐµÑÐ½Ð¾Ð¹ ÑÐ°ÑÑÐ¸ Ð¸ ÑÐµÐ°Ð½ÑÐ°.",
          explainerTitle: "Ð§ÑÐ¾ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ð¸ÑÑÐµÑ ÑÑÐ° ÑÑÑÐ°Ð½Ð¸ÑÐ°",
          explainerSubtitle:
            "Ð ÑÐºÐ¾Ð²Ð¾Ð´ÑÑÐ²Ð¾ Ð¿Ð¾ Ð´ÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð², Ð° ÑÐ°ÐºÐ¶Ðµ ÑÑÑÐ»ÐºÐ¸ Ð½Ð° Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð´Ð»Ñ ÐºÐ¾Ð½ÐºÑÐµÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¾ÑÑÐ°Ð²ÑÐ¸ÐºÐ°.",
          happierStatusTitle: "Ð¡ÑÐ±Ð°Ð³ÐµÐ½ÑÑ",
          happierStatusEnabledSubtitle:
            "ÐÐºÐ»ÑÑÐµÐ½Ð¾. ÐÑ Ð¼Ð¾Ð¶ÐµÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð¸Ð· Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÑ ÑÐµÐ°Ð½ÑÐ¾Ð².",
          happierStatusDisabledSubtitle:
            "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾. ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐ½ÐºÑÐ¸Ð¹, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð².",
        },
        related: {
          groupTitle: "Ð¡Ð²ÑÐ·Ð°Ð½Ð½ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸",
          footer:
            "ÐÐ°Ð¿ÑÑÐº ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð¸ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¸Ð¼Ð¸ ÑÐ°ÐºÐ¶Ðµ Ð·Ð°Ð²Ð¸ÑÑÑ Ð¾Ñ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ñ ÑÐµÐ°Ð½ÑÐ°, Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð² Ð¸ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ð½ÑÑ ÑÐµÑÐ²ÐµÑÐ½ÑÑ ÑÐ°ÑÑÐµÐ¹.",
          sessionTitle: "ÐÐ¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ ÑÐµÐ°Ð½ÑÐ°",
          sessionSubtitle:
            "ÐÑÐ¿ÑÐ°Ð²ÐºÐ° ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹, ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ Ð·Ð°Ð½ÑÑÐ¾ÑÑÑÑ Ð¸ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¿Ð¾Ð²ÑÐ¾ÑÐ°/Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
          providersTitle: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÑ",
          providersSubtitle:
            "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸, ÑÑÐµÐ´Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð¸ Ð°Ð³ÐµÐ½ÑÐ° Ð´Ð»Ñ ÐºÐ¾Ð½ÐºÑÐµÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¾ÑÑÐ°Ð²ÑÐ¸ÐºÐ°.",
          backendsTitle: "ÐÐ°ÑÐ°Ð»Ð¾Ð³ ACP",
          backendsSubtitle: "ÐÐ°ÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²ÐµÑÐ½ÑÐµ ÑÐ°ÑÑÐ¸ Ð¸ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ðµ ÑÐµÐ»Ð¸ Ð·Ð°Ð¿ÑÑÐºÐ°.",
        },
        enableInjection: {
          title: "ÐÐ½ÑÑÑÑÐºÑÐ¸Ð¸ Ð´Ð»Ñ Ð·Ð°Ð¿ÑÑÐºÐ¾Ð² Happier",
          subtitle: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¸Ðµ ÑÐ´Ð°Ð»ÑÐµÑ Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑ Ð½Ð°ÑÐ¸Ð²Ð½Ð¾Ð¹ Ð¼Ð°ÑÑÑÑÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð¸ Ð¼ÐµÑÐ°Ð½Ð¸ÐºÑ Ð·Ð°Ð¿ÑÑÐºÐ¾Ð² Happier Ð¸Ð· ÑÐ¸ÑÑÐµÐ¼Ð½ÑÑ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ¾Ð² Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð¿ÑÐ¾Ð³ÑÐ°Ð¼Ð¼Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ.",
        },
        notifyParentOnCompletion: { title: 'Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÑÑÑ ÑÐ¾Ð´Ð¸ÑÐµÐ»ÑÑÐºÐ¸Ð¹ Ð°Ð³ÐµÐ½Ñ Ð¾ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ð¸', subtitle: 'ÐÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐ¾Ð´Ð¸ÑÐµÐ»ÑÑÐºÐ¾Ð¼Ñ Ð°Ð³ÐµÐ½ÑÑ ÑÑÑÑÐºÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ðµ ÑÐ¾Ð±ÑÑÐ¸Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ.' },
        characterBudget: {
          title: "ÐÐ¸Ð¼Ð¸Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ñ Ð¿ÑÐ°Ð²Ð¸Ð»",
          subtitle: ({ value }: { value: string }) => `${value} ÑÐ¸Ð¼Ð²Ð¾Ð»Ð¾Ð²`,
          promptTitle: "ÐÐ¸Ð¼Ð¸Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ñ Ð¿ÑÐ°Ð²Ð¸Ð»",
          promptBody:
            "ÐÐ°ÐºÑÐ¸Ð¼ÑÐ¼ ÑÐ¸Ð¼Ð²Ð¾Ð»Ð¾Ð² Ð´Ð»Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ñ Ð¿ÑÐ°Ð²Ð¸Ð» Ð·Ð°Ð¿ÑÑÐºÐ° Ð² ÑÐ¸ÑÑÐµÐ¼Ð½Ð¾Ð¼ Ð¿ÑÐ¾Ð¼Ð¿ÑÐµ.",
        },
        rules: {
          groupTitle: "ÐÑÐ°Ð²Ð¸Ð»Ð° Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº",
          footerEnabled:
            "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Ð½Ð° Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾, ÑÑÐ¾Ð±Ñ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ. ÐÐ³ÐµÐ½Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð¸Ñ ÐºÐ°Ðº Ð¿Ð¾Ð´ÑÐºÐ°Ð·ÐºÐ¸ Ð´Ð»Ñ Ð´ÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ.",
          footerDisabled: "ÐÐºÐ»ÑÑÐ¸ÑÐµ Ð²Ð½ÐµÐ´ÑÐµÐ½Ð¸Ðµ, ÑÑÐ¾Ð±Ñ Ð°ÐºÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐ°Ð²Ð¸Ð»Ð°.",
          emptyTitle: "ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð¿ÑÐ°Ð²Ð¸Ð»",
          emptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾, ÑÑÐ¾Ð±Ñ Ð½Ð°Ð¿ÑÐ°Ð²Ð»ÑÑÑ Ð´ÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ.",
          addRuleTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾",
          addRuleSubtitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²Ð¾Ðµ Ð¿ÑÐ°Ð²Ð¸Ð»Ð¾ Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº",
          untitled: "ÐÐµÐ· Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ñ",
          descriptionFallback: "ÐÐ¿Ð¸ÑÐ¸ÑÐµ, ÐºÐ¾Ð³Ð´Ð° Ð´ÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°ÑÑ.",
          tapToEdit: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ",
          meta: {
            target: ({ value }: { value: string }) => `Ð¦ÐµÐ»Ñ: ${value}`,
            model: ({ value }: { value: string }) => `ÐÐ¾Ð´ÐµÐ»Ñ: ${value}`,
            intent: ({ value }: { value: string }) => `ÐÐ°Ð¼ÐµÑÐµÐ½Ð¸Ðµ: ${value}`,
          },
        },
        preview: {
          title: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ",
          footer:
            "Ð­ÑÐ¾ (Ð¾Ð±ÑÐµÐ·Ð°Ð½Ð½ÑÐ¹) ÑÐµÐºÑÑ, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÐµÑÑÑ Ðº ÑÐ¸ÑÑÐµÐ¼Ð½Ð¾Ð¼Ñ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ.",
          systemPromptLabel: "Ð¡Ð¸ÑÑÐµÐ¼Ð½ÑÐ¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ (Ð´Ð¾Ð±Ð°Ð²Ð»ÐµÐ½Ð¾)",
        },
        providers: {
          claude: {
            title: "ÐÐ³ÐµÐ½ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Claude",
            footer: "ÐÐ¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ°, Ð·Ð°Ð²Ð¸ÑÑÑÐµÐµ Ð¾Ñ Ð¿Ð¾ÑÑÐ°Ð²ÑÐ¸ÐºÐ°, Ð¾ÑÑÐ°ÐµÑÑÑ Ð²Ð¾ Ð²Ð»Ð°Ð´ÐµÐ½Ð¸Ð¸ ÑÐºÑÐ°Ð½Ð° Ð½Ð°ÑÑÑÐ¾ÐµÐº Ð¿Ð¾ÑÑÐ°Ð²ÑÐ¸ÐºÐ°.",
            openTitle: "ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð² Claude",
            openSubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Agent Teams Ð¸ Ð´ÑÑÐ³Ð¸Ð¼ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸ÐµÐ¼ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð², ÑÐ¿ÐµÑÐ¸ÑÐ¸ÑÐ½ÑÐ¼ Ð´Ð»Ñ Claude.",
          },
        },
      },
    },

  settings: {
    title: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸",

    // Main settings hub category groups
    profileAndAccount: 'ÐÑÐ¾ÑÐ¸Ð»Ñ Ð¸ Ð°ÐºÐºÐ°ÑÐ½Ñ',
    aiAndAgents: 'ÐÐ Ð¸ Ð°Ð³ÐµÐ½ÑÑ',
    sessionsBehavior: 'Ð¡ÐµÑÑÐ¸Ð¸ Ð¸ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ',
    general: 'ÐÐ±ÑÐ¸Ðµ',
    filesAndSourceControl: 'Ð¤Ð°Ð¹Ð»Ñ Ð¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹',
    system: 'Ð¡Ð¸ÑÑÐµÐ¼Ð°',

    // Renamed / promoted items
    sessions: 'Ð¡ÐµÑÑÐ¸Ð¸',
    transcript: 'Ð¡ÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ð°',
    transcriptSubtitle: 'Ð Ð°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ, Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð¸ ÐºÐ¾Ð´Ð°',
    permissions: 'Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ',
    permissionsSubtitle: 'Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¸ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ð¹',
    filesSourceControl: 'Ð¤Ð°Ð¹Ð»Ñ Ð¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹',
    filesSourceControlSubtitle: 'Ð ÐµÐ´Ð°ÐºÑÐ¾Ñ, diff Ð¸ Ð¸Ð½ÑÐµÐ³ÑÐ°ÑÐ¸Ñ Ñ ÐºÐ¾Ð½ÑÑÐ¾Ð»ÐµÐ¼ Ð²ÐµÑÑÐ¸Ð¹',
    workspaces: 'Ð Ð°Ð±Ð¾ÑÐ¸Ðµ Ð¾Ð±Ð»Ð°ÑÑÐ¸',
    workspacesSubtitle: 'Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐ¼Ð¸ ÑÐ°Ð±Ð¾ÑÐ¸Ð¼Ð¸ Ð¾Ð±Ð»Ð°ÑÑÑÐ¼Ð¸, ÑÐ°ÑÐ¿Ð¾Ð»Ð¾Ð¶ÐµÐ½Ð¸ÑÐ¼Ð¸ Ð¸ checkout',

    connectedAccounts: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ",
    connectedAccountsDisabled: "ÐÐ¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ.",
    connectAccount: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ",
    github: "GitHub",
    machines: "ÐÐ°ÑÐ¸Ð½Ñ",
    features: "Ð¤ÑÐ½ÐºÑÐ¸Ð¸",
    social: "Ð¡Ð¾ÑÐ¸Ð°Ð»ÑÐ½Ð¾Ðµ",
    account: "ÐÐºÐºÐ°ÑÐ½Ñ",
    accountSubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÑÐµÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÑÑ",
    addYourPhone: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÐ»ÐµÑÐ¾Ð½",
    addYourPhoneSubtitle: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ QRâÐºÐ¾Ð´, ÑÑÐ¾Ð±Ñ Ð²Ð¾Ð¹ÑÐ¸ Ð½Ð° ÑÐµÐ»ÐµÑÐ¾Ð½Ðµ",
    addMachine: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
    machineSetupCurrentMachineTitle: "Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ",
    machineSetupCurrentMachineSubtitle: "Ð Ð°Ð·Ð²ÐµÑÐ½Ð¸ÑÐµ Happier Ð½Ð°Ð¿ÑÑÐ¼ÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ",
    machineSetupAdoptExistingTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÑÑ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÑ",
    machineSetupAdoptExistingSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð´ÐµÐ¼Ð¾Ð½Ð°/ÑÐ»ÑÐ¶Ð±Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ",
    machineSetupAdoptExistingProgressTitle: "ÐÑÐ¾Ð²ÐµÑÐºÐ° ÑÑÑÐµÑÑÐ²ÑÑÑÐµÐ¹ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸",
    machineSetupAdoptExistingNotReady: "ÐÐ¾ÑÐ¾Ð²Ð°Ñ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ° Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð°. ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.",
    machineSetupSshMachineTitle: "Ð£Ð´Ð°Ð»ÐµÐ½Ð½Ð°Ñ Ð¼Ð°ÑÐ¸Ð½Ð° ÑÐµÑÐµÐ· SSH",
    machineSetupSshMachineSubtitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ dev-Ð±Ð¾ÐºÑ, Ð²Ð¸ÑÑÑÐ°Ð»ÑÐ½ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸Ð»Ð¸ ÑÐµÑÐ²ÐµÑ Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ SSH.",
    machineSetupStagesTitle: "Ð§ÑÐ¾ Ð¿ÑÐ¾Ð¸ÑÑÐ¾Ð´Ð¸Ñ",
    machineSetupStageConnect: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµÑÑ Ð¸ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÐµ Ð´Ð¾ÑÑÑÐ¿",
    machineSetupStageInstall: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Happier Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ ÑÐ¾Ð¿ÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð¼Ð°ÑÐ¸Ð½Ñ",
    machineSetupStageFinish: "ÐÐ°Ð²ÐµÑÑÐ¸ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð²Ð¾ Ð²ÑÑÑÐ¾ÐµÐ½Ð½Ð¾Ð¼ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ",
    machineSetupComingSoon: "Ð¡ÐºÐ¾ÑÐ¾ Ð¿Ð¾ÑÐ²Ð¸ÑÑÑ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÑ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸ Ð¼Ð°ÑÐ¸Ð½Ñ.",
    machineSetupTaskWaitingForInput: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð²Ð²Ð¾Ð´Ð°",
    machineSetupRemoteSshTargetLabel: "SSH-Ð°Ð´ÑÐµÑ",
    machineSetupRemoteSshAgentAuthLabel: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ SSH-Ð°Ð³ÐµÐ½Ñ",
    machineSetupRemoteSshKeyFileAuthLabel: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ°Ð¹Ð» ÐºÐ»ÑÑÐ°",
    machineSetupRemoteSshIdentityFileLabel: "ÐÑÑÑ Ðº ÑÐ°Ð¹Ð»Ñ ÐºÐ»ÑÑÐ°",
    machineSetupRemoteRelayRuntimeLabel: "Ð¢Ð°ÐºÐ¶Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Relay Runtime Ð½Ð° ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
    machineSetupRemoteRelayRuntimeTitle: "Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐ¹ Relay Runtime",
    machineSetupRemoteRelayRuntimeReadyTitle: "ÐÐ¾ÑÐ¾Ð²Ð¾ Ð½Ð° ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
    machineSetupRemoteRelayRuntimeReadySubtitle: "Relay Runtime Ð±ÑÐ» ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿Ð¾ SSH. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐ¹ URL Relay Ð² ÑÐ»ÐµÐ´ÑÑÑÐ¸Ñ ÑÐµÑÐµÐ²ÑÑ ÑÐ°Ð³Ð°Ñ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
    machineSetupRemoteRelayRuntimeUrlTitle: "Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐ¹ URL Relay",
    machineSetupRemoteRelayKeepCurrentTitle: "ÐÑÑÐ°Ð²Ð¸ÑÑ ÑÐµÐºÑÑÐ¸Ð¹ Relay",
    machineSetupRemoteRelayKeepCurrentSubtitle: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ ÑÑÐ¾Ñ URL Relay Ð±ÐµÐ· Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ.",
    machineSetupRemoteRelaySwitchTitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° ÑÑÐ¾Ñ Relay",
    machineSetupRemoteRelaySwitchSubtitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÐµÑÑ ÑÐµÐ¹ÑÐ°Ñ Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ñ Ð½Ð¾Ð²ÑÐ¼ Relay.",
    machineSetupRemoteRelaySwitchConfirmTitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Relay?",
    machineSetupRemoteRelaySwitchConfirmBody: ({ relayUrl }: { relayUrl: string }) =>
      `ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Happier Ð½Ð° ${relayUrl} Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ?`,
    machineSetupRemotePromptTrustAction: "ÐÐ¾Ð²ÐµÑÑÑÑ ÐºÐ»ÑÑÑ ÑÐ¾ÑÑÐ°",
    machineSetupRemotePromptReplaceAction: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÐºÐ»ÑÑ",
    machineSetupRemotePromptApproveAction: "ÐÐ´Ð¾Ð±ÑÐ¸ÑÑ ÑÐ¾Ð¿ÑÑÐ¶ÐµÐ½Ð¸Ðµ",
    localRelayRuntime: {
      title: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Relay Runtime",
      statusTitle: "Ð¡ÑÐ°ÑÑÑ",
      statusChecking: "ÐÑÐ¾Ð²ÐµÑÐºÐ° Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Relay Runtime",
      statusNotInstalled: "ÐÑÑ Ð½Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ",
      statusStopped: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½, Ð½Ð¾ ÑÐµÐ¹ÑÐ°Ñ Ð½Ðµ Ð·Ð°Ð¿ÑÑÐµÐ½",
      statusRunningHealthy: "ÐÐ°Ð¿ÑÑÐµÐ½ Ð¸ Ð¾ÑÐ²ÐµÑÐ°ÐµÑ Ð½Ð¾ÑÐ¼Ð°Ð»ÑÐ½Ð¾",
      statusRunningNeedsAttention: "ÐÐ°Ð¿ÑÑÐµÐ½, Ð½Ð¾ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ° Ð·Ð´Ð¾ÑÐ¾Ð²ÑÑ ÑÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ",
      versionTitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½Ð°Ñ Ð²ÐµÑÑÐ¸Ñ",
      relayUrlTitle: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ URL Relay",
      installOrUpdateAction: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸Ð»Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Relay Runtime",
      startAction: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ Relay Runtime",
      stopAction: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Relay Runtime",
      refreshAction: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ°ÑÑÑ Relay",
      footer: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ self-hosted Relay Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð¿ÐµÑÐµÐ´ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸ÐµÐ¼ Ð´ÑÑÐ³Ð¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ².",
      progressTitle: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Relay Runtime",
      progressStepInspect: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Relay Runtime",
      progressStepHealth: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð·Ð´Ð¾ÑÐ¾Ð²ÑÐµ Relay",
      progressStepInstall: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Relay Runtime",
      progressStepStart: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ Relay Runtime",
      progressStepStop: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Relay Runtime",
    },
    localTailscale: {
      title: "ÐÑÐ¸Ð²Ð°ÑÐ½ÑÐ¹ Ð´Ð¾ÑÑÑÐ¿ ÑÐµÑÐµÐ· Tailscale",
      statusTitle: "Ð¡ÑÐ°ÑÑÑ",
      statusUnavailable: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Relay Runtime",
      statusIdle: "ÐÐ¾ÐºÐ° Ð½Ðµ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾",
      statusWorking: "ÐÐ°ÑÑÑÐ°Ð¸Ð²Ð°ÐµÐ¼ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐ¹ Ð¿ÑÐ¸Ð²Ð°ÑÐ½ÑÐ¹ Ð´Ð¾ÑÑÑÐ¿",
      statusReady: "ÐÐ¾ÑÐ¾Ð²Ð¾ Ð´Ð»Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ñ Ð´ÑÑÐ³Ð¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ² tailnet",
      statusInstallRequired: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Tailscale, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ",
      statusLoginRequired: "ÐÐ¾Ð¹Ð´Ð¸ÑÐµ Ð² Tailscale, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ",
      statusNeedsApproval: "ÐÐ¶Ð¸Ð´Ð°ÐµÐ¼ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ Ð² Tailscale",
      shareableUrlTitle: "ÐÑÐ¸Ð²Ð°ÑÐ½ÑÐ¹ URL Ð´Ð»Ñ Ð´Ð¾ÑÑÑÐ¿Ð°",
      approvalTitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ",
      approvalSubtitle: "ÐÐ°Ð²ÐµÑÑÐ¸ÑÐµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ Ð² Tailscale, Ð·Ð°ÑÐµÐ¼ Ð²ÐµÑÐ½Ð¸ÑÐµÑÑ ÑÑÐ´Ð°.",
      installTitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ°",
      installSubtitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Tailscale Ð¸ Ð²ÐµÑÐ½Ð¸ÑÐµÑÑ ÑÑÐ´Ð°.",
      loginTitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð²ÑÐ¾Ð´",
      loginSubtitle: "ÐÐ°Ð²ÐµÑÑÐ¸ÑÐµ Ð²ÑÐ¾Ð´ Ð² Tailscale Ð¸ Ð²ÐµÑÐ½Ð¸ÑÐµÑÑ ÑÑÐ´Ð°.",
      enableAction: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿ÑÐ¸Ð²Ð°ÑÐ½ÑÐ¹ Ð´Ð¾ÑÑÑÐ¿ ÑÐµÑÐµÐ· Tailscale",
      refreshAction: "ÐÐ¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð´Ð¾ÑÑÑÐ¿",
      openApprovalAction: "ÐÑÐºÑÑÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ Tailscale",
      openInstallAction: "ÐÑÐºÑÑÑÑ Ð·Ð°Ð³ÑÑÐ·ÐºÑ Tailscale",
      openLoginAction: "ÐÑÐºÑÑÑÑ Ð²ÑÐ¾Ð´ Ð² Tailscale",
      footer: "ÐÐ¾ÑÑÑÐ¿ Ð¾ÑÑÐ°ÑÑÑÑ Ð¿ÑÐ¸Ð²Ð°ÑÐ½ÑÐ¼ Ð²Ð½ÑÑÑÐ¸ tailnet. Ð¢ÐµÐ»ÐµÑÐ¾Ð½ Ð¸Ð»Ð¸ Ð´ÑÑÐ³Ð¾Ð¹ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ ÑÐ¾Ð¶Ðµ Ð´Ð¾Ð»Ð¶Ð½Ñ Ð±ÑÑÑ Ð² ÑÑÐ¾Ð¼ tailnet.",
      progressTitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¿ÑÐ¸Ð²Ð°ÑÐ½Ð¾Ð³Ð¾ Ð´Ð¾ÑÑÑÐ¿Ð° ÑÐµÑÐµÐ· Tailscale",
      progressStepDetect: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾ÑÑÑ Tailscale",
      progressStepInstall: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Tailscale",
      progressStepLogin: "ÐÐ¾Ð¹ÑÐ¸ Ð² Tailscale",
      progressStepServeEnable: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿ÑÐ¸Ð²Ð°ÑÐ½ÑÐ¹ Ð´Ð¾ÑÑÑÐ¿ Ðº Relay",
      progressStepVerifyUrl: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð¿ÑÐ¸Ð²Ð°ÑÐ½ÑÐ¹ URL",
    },
    systemTaskStepPrepare: "ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð¸ÑÑ Ð·Ð°Ð´Ð°ÑÑ",
    systemTaskStepInstallRuntime: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐµÐ´Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ",
    systemTaskStepFinish: "ÐÐ°Ð²ÐµÑÑÐ¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ",
    systemTaskCurrentStepLabel: "Ð¢ÐµÐºÑÑÐ¸Ð¹ ÑÐ°Ð³",
    systemTaskLatestUpdateLabel: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÐµÐµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
    systemTaskBridgeUnavailable: "Ð¡Ð¸ÑÑÐµÐ¼Ð½ÑÐµ Ð·Ð°Ð´Ð°ÑÐ¸ Ð¿Ð¾ÐºÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ Ð² ÑÑÐ¾Ð¹ ÑÐ±Ð¾ÑÐºÐµ.",
    systemTaskStartFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐ¸ÑÑÐµÐ¼Ð½ÑÑ Ð·Ð°Ð´Ð°ÑÑ.",
    appearance: "ÐÐ½ÐµÑÐ½Ð¸Ð¹ Ð²Ð¸Ð´",
    appearanceSubtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð²Ð½ÐµÑÐ½ÐµÐ³Ð¾ Ð²Ð¸Ð´Ð° Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
      voiceAssistant: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ",
      voiceAssistantSubtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¿ÑÐµÐ´Ð¿Ð¾ÑÑÐµÐ½Ð¸Ð¹ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð²Ð·Ð°Ð¸Ð¼Ð¾Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ",
      memorySearch: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿Ð¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸",
      memorySearchSubtitle: "ÐÐ¾Ð¸ÑÐº Ð¿Ð¾ Ð¿ÑÐ¾ÑÐ»ÑÐ¼ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐ°Ð¼ (Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ)",
      notifications: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ",
      notificationsSubtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹",
      attachments: "ÐÐ»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
      attachmentsSubtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸ ÑÐ°Ð¹Ð»Ð¾Ð²",
      sourceControl: "ÐÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹",
      sourceControlSubtitle: "Ð¡ÑÑÐ°ÑÐµÐ³Ð¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð² Ð¸ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð±ÑÐºÐµÐ½Ð´Ð°",
      automations: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
      automationsSubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸ÑÐ¼Ð¸ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÑÑÑÐ¸Ð¼Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐºÐ°Ð¼Ð¸",
      executionRunsSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð½Ð° ÑÐ°Ð·Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½Ð°Ñ",
      connectedServices: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ",
      connectedServicesSubtitle: "ÐÐ¾Ð´Ð¿Ð¸ÑÐºÐ¸ Claude/Codex Ð¸ OAuthâÐ¿ÑÐ¾ÑÐ¸Ð»Ð¸",
      channelBridges: "ÐÐ¾ÑÑÑ ÐºÐ°Ð½Ð°Ð»Ð¾Ð²",
      channelBridgesSubtitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ°Ð¹ÑÐµ Ð²Ð½ÐµÑÐ½Ð¸Ðµ ÑÐ°ÑÑ (Telegram) Ðº ÑÐµÑÑÐ¸ÑÐ¼",
      featuresTitle: "ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸",
      featuresSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¸Ð»Ð¸ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ½ÐºÑÐ¸Ð¸ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
      pets: "ÐÐ¸ÑÐ¾Ð¼ÑÑ",
      petsSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Blink Ð¸ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ²-ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð¾Ð² Ð´Ð»Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
    developer: "Ð Ð°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸Ðº",
    developerTools: "ÐÐ½ÑÑÑÑÐ¼ÐµÐ½ÑÑ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ°",
    about: "Ð Ð¿ÑÐ¾Ð³ÑÐ°Ð¼Ð¼Ðµ",
    actionsSettingsAboutSubtitle:
      "ÐÐºÐ»ÑÑÐ°Ð¹ÑÐµ Ð¸Ð»Ð¸ Ð¾ÑÐºÐ»ÑÑÐ°Ð¹ÑÐµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾, Ð¿Ð¾ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸ (UI/Ð³Ð¾Ð»Ð¾Ñ/MCP) Ð¸ Ð¿Ð¾ ÑÐ°Ð·Ð¼ÐµÑÐµÐ½Ð¸Ñ (Ð³Ð´Ðµ Ð¾Ð½Ð¸ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑÑÑ Ð² Ð¸Ð½ÑÐµÑÑÐµÐ¹ÑÐµ). ÐÑÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð±Ð»Ð¾ÐºÐ¸ÑÑÑÑÑÑ Ð¿Ð¾ Ð¿ÑÐ¸Ð½ÑÐ¸Ð¿Ñ failâclosed Ð²Ð¾ Ð²ÑÐµÐ¼Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ.",
    aboutFooter:
      "Happier Coder â Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½Ð¾Ðµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð´Ð»Ñ ÑÐ°Ð±Ð¾ÑÑ Ñ Codex Ð¸ Claude Code. ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÐºÐ²Ð¾Ð·Ð½Ð¾Ðµ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ, Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸ÐµÐ¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð½Ð° Ð´ÑÑÐ³Ð¸Ñ Ð²Ð°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ñ. ÐÐµ ÑÐ²ÑÐ·Ð°Ð½Ð¾ Ñ Anthropic.",
    whatsNew: "Ð§ÑÐ¾ Ð½Ð¾Ð²Ð¾Ð³Ð¾",
    whatsNewSubtitle: "ÐÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¸ ÑÐ»ÑÑÑÐµÐ½Ð¸Ñ",
    reportIssue: "Ð¡Ð¾Ð¾Ð±ÑÐ¸ÑÑ Ð¾ Ð¿ÑÐ¾Ð±Ð»ÐµÐ¼Ðµ",
    privacyPolicy: "ÐÐ¾Ð»Ð¸ÑÐ¸ÐºÐ° ÐºÐ¾Ð½ÑÐ¸Ð´ÐµÐ½ÑÐ¸Ð°Ð»ÑÐ½Ð¾ÑÑÐ¸",
    termsOfService: "Ð£ÑÐ»Ð¾Ð²Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
    rateUs: "ÐÑÐµÐ½Ð¸ÑÑ Happier",
    rateUsSubtitle: "ÐÑÐ»Ð¸ Ð²Ð°Ð¼ Ð½ÑÐ°Ð²Ð¸ÑÑÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ, Ð±ÑÑÑÑÐ°Ñ Ð¾ÑÐµÐ½ÐºÐ° Ð¾ÑÐµÐ½Ñ Ð¿Ð¾Ð¼Ð¾Ð¶ÐµÑ Ð½Ð°Ð¼",
    eula: "EULA",
    supportUs: "ÐÐ¾Ð´Ð´ÐµÑÐ¶Ð¸ÑÐµ Ð½Ð°Ñ",
    supportUsSubtitlePro: "Ð¡Ð¿Ð°ÑÐ¸Ð±Ð¾ Ð·Ð° Ð²Ð°ÑÑ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÑ!",
    supportUsSubtitle: "ÐÐ¾Ð´Ð´ÐµÑÐ¶Ð°ÑÑ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÐºÑ Ð¿ÑÐ¾ÐµÐºÑÐ°",
    scanQrCodeToAuthenticate: "ÐÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ QRâÐºÐ¾Ð´, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»",
    githubConnected: ({ login }: { login: string }) =>
      `ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½ ÐºÐ°Ðº @${login}`,
    connectGithubAccount: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ GitHub",
    claudeAuthSuccess: "Ð£ÑÐ¿ÐµÑÐ½Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾ Ðº Claude",
    exchangingTokens: "ÐÐ±Ð¼ÐµÐ½ ÑÐ¾ÐºÐµÐ½Ð¾Ð²...",
    usage: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ",
    usageSubtitle: "ÐÑÐ¾ÑÐ¼Ð¾ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ API Ð¸ Ð·Ð°ÑÑÐ°Ñ",
    profiles: "ÐÑÐ¾ÑÐ¸Ð»Ð¸",
    profilesSubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾ÑÐ¸Ð»ÑÐ¼Ð¸ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÐµÑÑÐ¸Ð¹",
    secrets: "Ð¡ÐµÐºÑÐµÑÑ",
    secretsSubtitle:
      "Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¼Ð¸ ÑÐµÐºÑÐµÑÐ°Ð¼Ð¸ (Ð¿Ð¾ÑÐ»Ðµ Ð²Ð²Ð¾Ð´Ð° Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑÑÑ)",
    terminal: "Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð»",
    session: "Ð¡ÐµÑÑÐ¸Ñ",
    sessionSubtitleTmuxEnabled: "Tmux Ð²ÐºÐ»ÑÑÑÐ½",
    sessionSubtitleMessageSendingAndTmux: "ÐÑÐ¿ÑÐ°Ð²ÐºÐ° ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð¸ tmux",
        actionsSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð±ÑÐ´ÐµÑ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑÑÑ ÐºÐ°Ð¶Ð´Ð¾Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸, Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÑÐ²ÑÐ·Ð¸ Ð¸ Ð¸Ð½ÑÐµÐ³ÑÐ°ÑÐ¸Ð¸.",
    prompts: "ÐÑÐ¾Ð¼Ð¿ÑÑ Ð¸ ÑÐºÐ¸Ð»Ð»Ñ",
    promptsSubtitle: "ÐÐ¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÐ° Ð¿ÑÐ¾Ð¼Ð¿ÑÐ¾Ð², ÑÐ°Ð±Ð»Ð¾Ð½Ñ Ð¸ ÑÑÐµÐºÐ¸",
    servers: "Relay",
			    serversSubtitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ Relay, Ð³ÑÑÐ¿Ð¿Ñ Ð¸ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
				    systemStatus: "Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ÑÐ¸ÑÑÐµÐ¼Ñ",
				    systemStatusSubtitle: "Relay, Ð°ÐºÐºÐ°ÑÐ½Ñ, Ð¼Ð°ÑÐ¸Ð½Ñ, Ð´ÐµÐ¼Ð¾Ð½",
		    mcpServers: "MCP-ÑÐµÑÐ²ÐµÑÑ",
		    mcpServersSubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÑÐ²ÐµÑÐ°Ð¼Ð¸ MCP Ð¸ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ°Ð¼Ð¸",
		    mcpServersComingSoon: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐµÑÐ²ÐµÑÐ¾Ð² MCP Ð¿Ð¾ÑÐ²ÑÑÑÑ Ð² Ð±Ð»Ð¸Ð¶Ð°Ð¹ÑÐµÐµ Ð²ÑÐµÐ¼Ñ.",
		    mcpServersStrictMode: "Ð¡ÑÑÐ¾Ð³Ð¸Ð¹ ÑÐµÐ¶Ð¸Ð¼",
		    mcpServersStrictModeSubtitle: "ÐÐ°ÐºÑÑÑÐ¸Ðµ Ð¿ÑÐ¸ ÑÐ±Ð¾Ðµ, ÐµÑÐ»Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐµÑÐ²ÐµÑÐ° MCP Ð½ÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½Ñ.",
		    mcpServersCatalogTitle: "ÐÐ°ÑÐ°Ð»Ð¾Ð³",
		    mcpServersUnnamed: "ÐÐµÐ·ÑÐ¼ÑÐ½Ð½ÑÐ¹ ÑÐµÑÐ²ÐµÑ",
		    mcpServersEmptyTitle: "Ð¡ÐµÑÐ²ÐµÑÐ¾Ð² MCP Ð¿Ð¾ÐºÐ° Ð½ÐµÑ",
		    mcpServersEmptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ ÑÐµÑÐ²ÐµÑÑ MCP, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¸Ñ Ð² ÑÐµÐ°Ð½ÑÐ°Ñ.",
		    mcpServersAddServer: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÑÐ²ÐµÑ",
		    mcpServersAddServerSubtitle: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð½Ð¾Ð²ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ ÑÐµÑÐ²ÐµÑÐ° MCP.",
		    mcpServersEditorTitle: "MCP-ÑÐµÑÐ²ÐµÑ",
		    mcpServersPickSecretTitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐµÐºÑÐµÑ",
		    mcpServersPickSecretNoneSubtitle: "Ð¡ÐµÐºÑÐµÑ Ð½Ðµ Ð²ÑÐ±ÑÐ°Ð½",
		    mcpServersEditorBasics: "ÐÑÐ½Ð¾Ð²Ñ",
		    mcpServersEditorStdio: "ÑÑÑÐ´Ð¸Ñ",
		    mcpServersEditorRemote: "Ð£Ð´Ð°Ð»ÐµÐ½Ð½ÑÐ¹",
		    mcpServersEditorBindings: "ÐÑÐ¸Ð²ÑÐ·ÐºÐ¸",
		    mcpServersFieldName: "ÐÐ¼Ñ",
		    mcpServersFieldTitle: "ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº",
		    mcpServersFieldTitlePlaceholder: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÐ¼ÑÐ¹ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº",
		    mcpServersFieldTransport: "Ð¢ÑÐ°Ð½ÑÐ¿Ð¾ÑÑ",
		    mcpServersFieldCommand: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð°",
		    mcpServersFieldArgs: "ÐÑÐ³ÑÐ¼ÐµÐ½ÑÑ",
		    mcpServersFieldUrl: "URL",
		    mcpServersBindingTitle: "Ð¡Ð²ÑÐ·ÑÐ²Ð°Ð½Ð¸Ðµ",
		    mcpServersBindingEnabled: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
		    mcpServersBindingEnabledSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¸Ð»Ð¸ Ð²ÑÐºÐ»ÑÑÐ¸ÑÑ ÑÑÑ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÑ",
		    mcpServersBindingTarget: "Ð¦ÐµÐ»Ñ",
		    mcpServersBindingTargetSubtitle: "ÐÐ´Ðµ Ð´Ð¾ÑÑÑÐ¿ÐµÐ½ ÑÑÐ¾Ñ ÑÐµÑÐ²ÐµÑ",
		    mcpServersBindingMachine: "ÐÐ°ÑÐ¸Ð½Ð°",
		    mcpServersBindingMachineSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ",
		    mcpServersBindingDeleteSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÑ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÑ",
		    mcpServersBindingTargetAllMachines: "ÐÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ",
		    mcpServersBindingTargetMachine: ({ machine }: { machine: string }) => `Machine: ${machine}`,
		    mcpServersBindingTargetWorkspace: ({ machine, path }: { machine: string; path: string }) =>
		      `Workspace: ${machine} â¢ ${path}`,
		    mcpServersBindingTargetAllMachinesSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð½Ð° ÐºÐ°Ð¶Ð´Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
		    mcpServersBindingTargetMachineTitle: "ÐÐ°ÑÐ¸Ð½Ð°",
		    mcpServersBindingTargetMachineSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð½Ð° Ð¾Ð´Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
		    mcpServersBindingTargetWorkspaceTitle: "Ð Ð°Ð±Ð¾ÑÐ°Ñ Ð¾Ð±Ð»Ð°ÑÑÑ",
		    mcpServersBindingTargetWorkspaceSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ Ð¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð½Ð¾Ð³Ð¾ Ð¿ÑÑÐ¸ Ðº ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸",
		    mcpServersValidationFailed: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐµÑÐ²ÐµÑÐ° MCP Ð½ÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½Ñ.",
		    mcpServersServerNotFound: "Ð¡ÐµÑÐ²ÐµÑ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½.",
		    mcpServersBindingsEmptyTitle: "ÐÑÐ¸Ð²ÑÐ·Ð¾Ðº Ð¿Ð¾ÐºÐ° Ð½ÐµÑ",
		    mcpServersBindingsEmptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÑ Ð´Ð»Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÑÐ²ÐµÑÐ°.",
		    mcpServersAddBinding: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÑ",
		    mcpServersAddBindingSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÐµ ÑÑÐ¾Ñ ÑÐµÑÐ²ÐµÑ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ¾Ð² Ð¸Ð»Ð¸ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ².",
		    mcpServersSaveDisabledSubtitle: "ÐÐµÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹ Ð´Ð»Ñ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ.",
		    mcpServersDeleteTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ MCP-ÑÐµÑÐ²ÐµÑ?",
		    mcpServersDeleteConfirm: ({ name }: { name: string }) => `Delete "${name}"?`,
		    mcpServersDeleteSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÐµ ÑÑÐ¾Ñ ÑÐµÑÐ²ÐµÑ Ð¸Ð· ÑÐ²Ð¾ÐµÐ³Ð¾ ÐºÐ°ÑÐ°Ð»Ð¾Ð³Ð°",
		    mcpServersNoMachineSelected: "ÐÐ°ÑÐ¸Ð½Ð° Ð½Ðµ Ð²ÑÐ±ÑÐ°Ð½Ð°",
		    mcpServersDetectedTitle: "ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾ Ð¸Ð· ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
		    mcpServersDetectedMachineTitle: "ÐÐ°ÑÐ¸Ð½Ð°",
		    mcpServersDetectedRefreshTitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²ÐµÑÑ",
		    mcpServersDetectedRefreshSubtitle: "Ð¡ÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð¹Ð»Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸ Ð¿Ð¾ÑÑÐ°Ð²ÑÐ¸ÐºÐ° Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ",
		    mcpServersDetectedWarningsTitle: "ÐÑÐµÐ´ÑÐ¿ÑÐµÐ¶Ð´ÐµÐ½Ð¸Ñ Ð¾Ð± Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ð¸",
		    mcpServersDetectedEmptyTitle: "Ð¡ÐµÑÐ²ÐµÑÑ MCP Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ñ",
		    mcpServersDetectedEmptySubtitle: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Â«ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑÂ», ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾ÑÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸ Claude/Codex/OpenCode.",
		    mcpServersImportTitle: "ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÐ²ÐµÑ MCP?",
		    mcpServersImportConfirm: ({ provider, name }: { provider: string; name: string }) => `Import "${name}" from ${provider}?`,
		    mcpServersImportAction: "ÐÐ¼Ð¿Ð¾ÑÑ",
		    mcpServersBindingSummaryAllMachines: "ÐÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ",
		    mcpServersBindingSummaryMachines: ({ count }: { count: number }) => `${count} machine${count === 1 ? "" : "s"}`,
		    mcpServersBindingSummaryWorkspaces: ({ count }: { count: number }) => `${count} workspace${count === 1 ? "" : "s"}`,
		    mcpServersBindingSummaryNone: "ÐÐµ ÑÐ²ÑÐ·Ð°Ð½",
		    mcpServersPickWorkspaceTitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÐºÐ¾ÑÐµÐ½Ñ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸",
		    mcpServersBindingWorkspaceRootTitle: "ÐÐ¾ÑÐµÐ½Ñ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸",
		    mcpServersBindingOverridesTitle: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ",
		    mcpServersBindingOverridesNone: "ÐÐ¸ÐºÐ°ÐºÐ¸Ñ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ð¹",
		    mcpServersBindingOverridesCount: ({ count }: { count: number }) => `${count} override${count === 1 ? "" : "s"}`,
		    mcpServersEditorEnv: "Ð¡ÑÐµÐ´Ð°",
		    mcpServersEnvAdd: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
		    mcpServersEnvAddSubtitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ ÑÑÐµÐ´Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÑÐ²ÐµÑÐ°",
		    mcpServersEnvEmptyTitle: "ÐÐµÑ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
		    mcpServersEnvEmptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¸Ð»Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð½ÑÐµ ÑÐµÐºÑÐµÑÑ.",
		    mcpServersEditorHeaders: "ÐÐ°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¸",
		    mcpServersHeadersAdd: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº",
		    mcpServersHeadersAddSubtitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¸ HTTP/SSE Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÑÐ²ÐµÑÐ°",
		    mcpServersHeadersEmptyTitle: "ÐÐµÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¾Ð²",
		    mcpServersHeadersEmptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¸, ÐµÑÐ»Ð¸ Ð²Ð°Ñ ÑÐµÑÐ²ÐµÑ ÑÑÐµÐ±ÑÐµÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
		    mcpServersEnvEditorTitle: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
		    mcpServersHeadersEditorTitle: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº",
		    mcpServersEnvKeyLabel: "ÐÐ¼Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
		    mcpServersEnvKeyPlaceholder: "API_KEY",
		    mcpServersHeaderKeyLabel: "ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°",
		    mcpServersHeaderKeyPlaceholder: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
		    mcpServersValueSourceTitle: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ",
		    mcpServersArgsPlaceholder: "--flag\nvalue",
		    mcpServersValueSourceLiteral: "ÐÑÐºÐ²Ð°Ð»ÑÐ½ÑÐ¹",
		    mcpServersValueSourceLiteralSubtitle: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÐµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ (Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÑÑÑÑ ÑÐ°Ð±Ð»Ð¾Ð½Ñ ${VAR})",
		    mcpServersValueSourceSavedSecret: "Ð¡Ð¾ÑÑÐ°Ð½ÐµÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ",
		    mcpServersValueSourceSavedSecretNamed: ({ name }: { name: string }) => `Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ: ${name}`,
		    mcpServersValueSourceSavedSecretSubtitle: "Ð¡ÑÑÐ»ÐºÐ° Ð½Ð° ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ",
		    mcpServersValueLiteralLabel: "Ð¦ÐµÐ½Ð¸ÑÑ",
		    mcpServersValueLiteralPlaceholder: "ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ Ð¸Ð»Ð¸ ${ENV_VAR}",
		    mcpServersValueSecretLabel: "Ð¡Ð¾ÑÑÐ°Ð½ÐµÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ",
		    mcpServersValueSecretSelect: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐµÐºÑÐµÑ",
		    mcpServersValueSecretSelectSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ",
		    mcpServersKeyInvalid: "ÐÐ»ÑÑ Ð½ÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÐµÐ½.",
		    mcpServersKeyAlreadyExists: "ÐÐ»ÑÑ ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ.",
		    mcpServersOverridesStdioTitle: "Ð¡ÑÐ´Ð¸Ð¾ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑ",
		    mcpServersOverridesCommandTitle: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð° Ð¾ÑÐ¼ÐµÐ½Ñ",
		    mcpServersOverridesCommandSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð´ÑÑÐ³ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸",
		    mcpServersOverridesArgsTitle: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ Ð°ÑÐ³ÑÐ¼ÐµÐ½ÑÑ",
		    mcpServersOverridesArgsSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐ°Ð·Ð½ÑÐµ Ð°ÑÐ³ÑÐ¼ÐµÐ½ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸ (Ð¿ÑÐ¾Ð±ÐµÐ» = Ð¿ÑÑÑÑÐµ Ð°ÑÐ³ÑÐ¼ÐµÐ½ÑÑ)",
		    mcpServersOverridesRemoteTitle: "Ð£Ð´Ð°Ð»ÐµÐ½Ð½Ð¾Ðµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ",
		    mcpServersOverridesUrlTitle: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ URL-Ð°Ð´ÑÐµÑ",
		    mcpServersOverridesUrlSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ URL-Ð°Ð´ÑÐµÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸",
		    mcpServersOverridesEnvPatchTitle: "ÐÐ°ÑÑ ÐºÐ¾Ð½Ð²ÐµÑÑÐ°",
		    mcpServersOverridesEnvPatchEmptyTitle: "ÐÐ¸ÐºÐ°ÐºÐ¸Ñ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ð¹ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
		    mcpServersOverridesEnvPatchEmptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ Ð¸Ð»Ð¸ ÑÐ´Ð°Ð»ÐµÐ½Ð¸Ñ Ð´Ð»Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ.",
		    mcpServersOverridesHeadersPatchTitle: "ÐÐ°ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¾Ð²",
		    mcpServersOverridesHeadersPatchEmptyTitle: "ÐÐµÑ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°",
		    mcpServersOverridesHeadersPatchEmptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ Ð¸Ð»Ð¸ ÑÐ´Ð°Ð»ÐµÐ½Ð¸Ñ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¾Ð².",
		    mcpServersOverridesDeleteValue: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÐ¾Ñ ÐºÐ»ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸",
		    mcpServersOverridesEnvPatchAddTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
		    mcpServersOverridesEnvPatchAddSubtitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÐµ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ env Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸.",
		    mcpServersOverridesEnvPatchDeleteTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ»ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
		    mcpServersOverridesEnvPatchDeleteSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÐµ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ env Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸.",
		    mcpServersOverridesHeadersPatchAddTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°",
		    mcpServersOverridesHeadersPatchAddSubtitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸",
		    mcpServersOverridesHeadersPatchDeleteTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ»ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°",
		    mcpServersOverridesHeadersPatchDeleteSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸",
		    mcpServersOverridesDeleteEnvTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ»ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
		    mcpServersOverridesDeleteEnvPrompt: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹ ÑÑÐµÐ´Ñ, ÐºÐ¾ÑÐ¾ÑÑÑ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸.",
		    mcpServersOverridesDeleteHeaderTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ»ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°",
		    mcpServersOverridesDeleteHeaderPrompt: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸.",
		    mcpServersOverridesCommandRequired: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, Ð½Ð¾ Ð¿ÑÑÑÐ¾.",
		    mcpServersOverridesUrlRequired: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ URL-Ð°Ð´ÑÐµÑÐ° Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, Ð½Ð¾ Ð¿ÑÑÑÐ¾.",
		    mcpServersTestTitle: "Ð¢ÐµÑÑ",
		    mcpServersTestFooter: "ÐÐ°Ð¿ÑÑÐºÐ°ÐµÑÑÑ Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. ",
		    mcpServersTestMachineTitle: "Ð¢ÐµÑÑ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ",
		    mcpServersTestBindingTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÑ",
		    mcpServersTestNoBinding: "ÐÐµÑ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸",
		    mcpServersTestNoBindingSubtitle: "Ð¢ÐµÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð±ÐµÐ· Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸",
		    mcpServersTestDirectoryTitle: "Ð Ð°Ð±Ð¾ÑÐ¸Ð¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³",
		    mcpServersTestDirectorySubtitle: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÐºÐ°ÑÐ°Ð»Ð¾Ð³",
		    mcpServersTestDirectoryPrompt: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ°Ð±Ð¾ÑÐ¸Ð¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Ð´Ð»Ñ ÑÐµÑÑÐ°.",
		    mcpServersTestRunTitle: "Ð¢ÐµÑÑÐ¾Ð²ÑÐ¹ ÑÐµÑÐ²ÐµÑ",
		    mcpServersTestRunSubtitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ Ð¸ Ð¿ÐµÑÐµÑÐ¸ÑÐ»Ð¸ÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ",
		    mcpServersTestResultOkTitle: "Ð¢ÐµÑÑ Ð¿ÑÐ¾Ð¹Ð´ÐµÐ½",
		    mcpServersTestResultOkSubtitle: ({ toolCount, durationMs }: { toolCount: number; durationMs: number }) => `${toolCount} tools Â· ${durationMs}ms`,
		    mcpServersTestResultErrorTitle: "Ð¢ÐµÑÑ Ð½Ðµ Ð¿ÑÐ¾Ð¹Ð´ÐµÐ½",
		    ...mcpServersUxTranslationExtension,
            ...acpCatalogTranslationExtension.settings,

		    // Dynamic settings messages
		    accountConnected: ({ service }: { service: string }) =>
		      `ÐÐºÐºÐ°ÑÐ½Ñ ${service} Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½`,
    machineStatus: ({
      name,
      status,
    }: {
      name: string;
      status: "online" | "offline";
    }) => `${name} ${status === "online" ? "Ð² ÑÐµÑÐ¸" : "Ð½Ðµ Ð² ÑÐµÑÐ¸"}`,
		  featureToggled: ({
		      feature,
		      enabled,
		    }: {
		      feature: string;
		      enabled: boolean;
		    }) => `${feature} ${enabled ? "Ð²ÐºÐ»ÑÑÐµÐ½Ð°" : "Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð°"}`,
		  },

		  systemStatus: {
		    sections: {
		      application: "ÐÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ",
		      updates: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
		      appHealth: "Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¸ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð°ÑÐ¸Ð¸",
		      currentServer: "Ð¢ÐµÐºÑÑÐ¸Ð¹ Relay",
      identity: "ÐÑÐ¾Ð´ Ð² Ð°ÐºÐºÐ°ÑÐ½Ñ",
      configuredServers: "ÐÐ°ÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ Relay",
      machinesActiveServer: "ÐÐ°ÑÐ¸Ð½Ñ (Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ Relay)",
      machinesOtherServer: ({ server }: { server: string }) => `ÐÐ°ÑÐ¸Ð½Ñ (${server})`,
      actions: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
    },
    application: {
      appVersion: "ÐÐµÑÑÐ¸Ñ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
      nativeVersion: "ÐÐ°ÑÐ¸Ð²Ð½Ð°Ñ Ð²ÐµÑÑÐ¸Ñ",
      buildNumber: "ÐÐ¾Ð¼ÐµÑ ÑÐ±Ð¾ÑÐºÐ¸",
      applicationId: "ID Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
      updateChannel: "ÐÐ°Ð½Ð°Ð» Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      updateId: "ID ÑÐµÐºÑÑÐµÐ³Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      runtimeVersion: "ÐÐµÑÑÐ¸Ñ runtime",
      updateCreatedAt: "ÐÑÐµÐ¼Ñ ÑÐµÐºÑÑÐµÐ³Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      launchSource: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº Ð·Ð°Ð¿ÑÑÐºÐ°",
      launchSourceEmbedded: "ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð½Ð°ÑÐ¸Ð²Ð½ÑÐ¹ Ð±Ð¸Ð½Ð°ÑÐ½Ð¸Ðº",
      launchSourceOta: "ÐÐ°Ð³ÑÑÐ¶ÐµÐ½Ð½Ð¾Ðµ OTA-Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      launchSourceUnknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
    },
    updates: {
      otaStatus: "Ð¡ÑÐ°ÑÑÑ OTA",
      lastChecked: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ°",
      openStore: "ÐÑÐºÑÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð² Ð¼Ð°Ð³Ð°Ð·Ð¸Ð½Ðµ",
      available: "ÐÐ¾ÑÑÑÐ¿Ð½Ð¾",
      checkNow: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
      checkNowSubtitle: "ÐÑÑÑÐ½ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ, ÐµÑÑÑ Ð»Ð¸ Ð±Ð¾Ð»ÐµÐµ Ð½Ð¾Ð²Ð¾Ðµ OTA-Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð² ÑÐµÐºÑÑÐµÐ¼ ÐºÐ°Ð½Ð°Ð»Ðµ.",
      applyNow: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÐ¹ÑÐ°Ñ",
      disabled: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾",
      applying: "ÐÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      readyToApply: "ÐÐ¾ÑÐ¾Ð²Ð¾ Ðº Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ",
      downloading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°",
      downloadingProgress: ({ progress }: { progress: string }) => `ÐÐ°Ð³ÑÑÐ·ÐºÐ° (${progress})`,
      checking: "ÐÑÐ¾Ð²ÐµÑÐºÐ°",
      error: "ÐÑÐ¸Ð±ÐºÐ°",
      upToDate: "ÐÐºÑÑÐ°Ð»ÑÐ½Ð¾",
      unknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
    },
    ui: {
      dataReady: "ÐÐ°Ð½Ð½ÑÐµ Ð³Ð¾ÑÐ¾Ð²Ñ",
      realtime: "Ð ÑÐµÐ°Ð»ÑÐ½Ð¾Ð¼ Ð²ÑÐµÐ¼ÐµÐ½Ð¸",
      socket: "Ð¡Ð¾ÐºÐµÑ",
      socketLastError: ({ error }: { error: string }) => `ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¾ÑÐ¸Ð±ÐºÐ°: ${error}`,
      lastSync: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð°ÑÐ¸Ñ",
    },
    server: {
      activeServer: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ Relay",
    },
    identity: {
      accountId: "ID Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
      username: "ÐÐ¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
    },
    servers: {
      noneConfigured: "Relay Ð½Ðµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ñ",
      active: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹",
    },
    machines: {
      none: "ÐÐµÑ Ð¼Ð°ÑÐ¸Ð½",
      status: ({ status }: { status: string }) => `Ð¡ÑÐ°ÑÑÑ: ${status}`,
    },
    machine: {
      unknownHost: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð°Ñ Ð¼Ð°ÑÐ¸Ð½Ð°",
      online: "Ð ÑÐµÑÐ¸",
      offline: "ÐÐµ Ð² ÑÐµÑÐ¸",
      fetchDoctorSnapshot: {
        loading: "ÐÐ¾Ð»ÑÑÐ°ÐµÐ¼ relay/Ð°ÐºÐºÐ°ÑÐ½Ñ Ð´ÐµÐ¼Ð¾Ð½Ð°â¦",
        invalid: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ doctor snapshot Ñ Ð¼Ð°ÑÐ¸Ð½Ñ",
      },
      daemonAttributionUnknown: "Relay/Ð°ÐºÐºÐ°ÑÐ½Ñ Ð´ÐµÐ¼Ð¾Ð½Ð°: Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
      daemonAttribution: ({ serverUrl, accountId }: { serverUrl: string; accountId: string }) =>
        `ÐÐµÐ¼Ð¾Ð½: ${serverUrl} â¢ ${accountId}`,
      daemonAttributionAge: ({ age }: { age: string }) => `ÐÑÐ¾Ð²ÐµÑÐµÐ½Ð¾: ${age}`,
      cliVersionBullet: ({ version }: { version: string }) => ` â¢ v${version}`,
    },
    mismatch: "ÐÐµÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²Ð¸Ðµ",
    time: {
      secondsAgo: ({ count }: { count: number }) => `${count}Ñ Ð½Ð°Ð·Ð°Ð´`,
      minutesAgo: ({ count }: { count: number }) => `${count}Ð¼ Ð½Ð°Ð·Ð°Ð´`,
      hoursAgo: ({ count }: { count: number }) => `${count}Ñ Ð½Ð°Ð·Ð°Ð´`,
      daysAgo: ({ count }: { count: number }) => `${count}Ð´ Ð½Ð°Ð·Ð°Ð´`,
    },
    actions: {
      runDiagnosis: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÑ",
      runDiagnosisSubtitle: "ÐÑÑÐ²Ð»ÑÐµÑ Ð½ÐµÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²Ð¸Ñ relay/Ð°ÐºÐºÐ°ÑÐ½Ñ/Ð´ÐµÐ¼Ð¾Ð½",
      refreshMachineAttribution: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð°ÑÑÐ¸Ð±ÑÑÐ¸Ñ Ð´ÐµÐ¼Ð¾Ð½Ð°",
      refreshMachineAttributionSubtitle: "ÐÐ¾Ð»ÑÑÐ¸ÑÑ relay/Ð°ÐºÐºÐ°ÑÐ½Ñ Ð´ÐµÐ¼Ð¾Ð½Ð° Ð´Ð»Ñ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¸Ñ Ð¼Ð°ÑÐ¸Ð½ Ð² ÑÐµÑÐ¸",
      copyJson: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ JSON ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ ÑÐ¸ÑÑÐµÐ¼Ñ",
      copyJsonSubtitle: "ÐÐ¾Ð´ÐµÐ»Ð¸ÑÑÑÑ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐ¼ ÑÐ½Ð¸Ð¼ÐºÐ¾Ð¼ Ð´Ð»Ñ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÐ¸",
    },
  },

  diagnosis: {
    title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ°",
    sections: {
      overview: "ÐÐ±Ð·Ð¾Ñ",
      actions: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
      pasteDoctorJson: "ÐÑÑÐ°Ð²Ð¸ÑÑ CLI doctor JSON",
      machineRuns: "ÐÐ°ÑÐ¸Ð½Ñ",
      serverProbe: "ÐÑÐ¾Ð²ÐµÑÐºÐ° ÑÐµÑÐ²ÐµÑÐ°",
      findings: "Ð ÐµÐ·ÑÐ»ÑÑÐ°ÑÑ",
    },
    overview: {
      activeServer: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ Relay",
      account: "ÐÐºÐºÐ°ÑÐ½Ñ",
      onlineMachines: "ÐÐ°ÑÐ¸Ð½Ñ Ð² ÑÐµÑÐ¸ (Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐµÑÐ²ÐµÑ)",
      cachedAttribution: ({ count }: { count: number }) => `ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ doctor snapshot Ð² ÐºÑÑÐµ: ${count}`,
    },
    actions: {
      run: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÑ",
      runSubtitle: "ÐÑÐ¾Ð²ÐµÑÑÐµÑ ÑÐµÑÐ²ÐµÑ, Ð°ÐºÐºÐ°ÑÐ½Ñ, Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ ÐºÑÐ´Ð° Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½ Ð´ÐµÐ¼Ð¾Ð½",
      copyReport: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¾ÑÑÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸",
      copyReportSubtitle: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐ¹ JSONâÐ¾ÑÑÑÑ Ð´Ð»Ñ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÐ¸",
    },
    pasteDoctorJson: {
      footer: "Ð¡Ð¾Ð²ÐµÑ: Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ `happier doctor --json` Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð¸ Ð²ÑÑÐ°Ð²ÑÑÐµ ÑÑÐ´Ð°.",
      placeholder: "{ \"capturedAt\": \"...\", ... }",
      parse: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð²ÑÑÐ°Ð²Ð»ÐµÐ½Ð½ÑÐ¹ JSON",
      ok: "ÐÑÑÐ°Ð²Ð»ÐµÐ½Ð½ÑÐ¹ doctor JSON Ð²ÑÐ³Ð»ÑÐ´Ð¸Ñ ÐºÐ¾ÑÑÐµÐºÑÐ½ÑÐ¼.",
      helper: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾: Ð²ÑÑÐ°Ð²ÑÑÐµ doctor JSON, ÑÑÐ¾Ð±Ñ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð½ÐµÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²Ð¸Ñ, ÐµÑÐ»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ð° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°.",
      error: ({ error }: { error: string }) => `ÐÐµÐºÐ¾ÑÑÐµÐºÑÐ½ÑÐ¹ doctor JSON: ${error}`,
    },
    machine: {
      invalidDoctorSnapshot: "ÐÐ°ÑÐ¸Ð½Ð° Ð²ÐµÑÐ½ÑÐ»Ð° Ð½ÐµÐºÐ¾ÑÑÐµÐºÑÐ½ÑÐ¹ doctor snapshot",
    },
    machineRuns: {
      none: "ÐÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½ Ð² ÑÐµÑÐ¸",
      idle: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ",
      loading: "ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑâ¦",
      ready: "ÐÐ¾ÑÐ¾Ð²Ð¾",
      error: "ÐÑÐ¸Ð±ÐºÐ°",
    },
    serverProbe: {
      title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ° ÑÐµÑÐ²ÐµÑÐ°",
      httpError: ({ status }: { status: string }) => `HTTP ${status}`,
    },
    findings: {
      notRun: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÑ, ÑÑÐ¾Ð±Ñ ÑÐ²Ð¸Ð´ÐµÑÑ ÑÐµÐ·ÑÐ»ÑÑÐ°ÑÑ",
      notRunSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑÑÑ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐµ, ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ (Ð±ÐµÐ· Ð»Ð¾Ð³Ð¾Ð², ÐµÑÐ»Ð¸ Ð½Ðµ Ð²ÐºÐ»ÑÑÐ°ÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÑ Ð² Ð±Ð°Ð³âÑÐµÐ¿Ð¾ÑÑ).",
      none: "ÐÑÐ¾Ð±Ð»ÐµÐ¼ Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾",
      noneSubtitle: "ÐÑÐ»Ð¸ Ð¿ÑÐ¾Ð±Ð»ÐµÐ¼Ð° Ð¾ÑÑÐ°ÑÑÑÑ, Ð¾ÑÐ¿ÑÐ°Ð²ÑÑÐµ Ð±Ð°Ð³âÑÐµÐ¿Ð¾ÑÑ Ñ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¾Ð¹.",
      code: ({ code }: { code: string }) => `ÐÐ¾Ð´: ${code}`,
      generic: {
        subtitle: ({ code }: { code: string }) => `ÐÐµÑÐ°Ð»Ð¸ Ð´Ð»Ñ ${code}`,
        steps: {
          reportIssue: "ÐÑÐ¿ÑÐ°Ð²ÑÑÐµ Ð±Ð°Ð³âÑÐµÐ¿Ð¾ÑÑ Ð¸ Ð¿ÑÐ¸Ð»Ð¾Ð¶Ð¸ÑÐµ ÑÑÐ¾Ñ Ð¾ÑÑÑÑ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸.",
        },
      },
      serverMismatch: {
        title: "ÐÐµÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²Ð¸Ðµ ÑÐµÑÐ²ÐµÑÐ° (UI vs Ð´ÐµÐ¼Ð¾Ð½)",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ ÐÐµÐ¼Ð¾Ð½: ${machine}`,
        steps: {
          chooseAccount: "ÐÐ¿ÑÐµÐ´ÐµÐ»Ð¸ÑÐµÑÑ, ÐºÐ°ÐºÐ¾Ð¹ ÑÐµÑÐ²ÐµÑ/Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ.",
          switchUiServer: "Ð¡Ð´ÐµÐ»Ð°Ð¹ÑÐµ ÑÐ°Ðº, ÑÑÐ¾Ð±Ñ UI Ð¸ Ð´ÐµÐ¼Ð¾Ð½ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð»Ð¸ Ð¾Ð´Ð¸Ð½ Ð¸ ÑÐ¾Ñ Ð¶Ðµ ÑÐµÑÐ²ÐµÑ.",
          restartDaemon: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð´ÐµÐ¼Ð¾Ð½ Ñ Ð¿ÑÐ°Ð²Ð¸Ð»ÑÐ½ÑÐ¼ ÑÐµÑÐ²ÐµÑÐ¾Ð¼ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
        },
      },
      serverMismatchPasted: {
        title: "ÐÐµÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²Ð¸Ðµ ÑÐµÑÐ²ÐµÑÐ° (UI vs Ð²ÑÑÐ°Ð²Ð»ÐµÐ½Ð½Ð¾Ðµ)",
        subtitle: ({ ui, pasted }: { ui: string; pasted: string }) => `UI: ${ui} â¢ ÐÑÑÐ°Ð²Ð»ÐµÐ½Ð¾: ${pasted}`,
      },
      settingsMismatch: {
        title: "ÐÐµÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²Ð¸Ðµ Ð½Ð°ÑÑÑÐ¾ÐµÐº CLI Ð¸ ÑÐ°ÐºÑÐ¸ÑÐµÑÐºÐ¾Ð³Ð¾ ÑÐµÑÐ²ÐµÑÐ°",
        subtitle: ({ settings, resolved }: { settings: string; resolved: string }) => `settings.json: ${settings} â¢ resolved: ${resolved}`,
      },
      accountMismatch: {
        title: "ÐÐµÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° (UI vs Ð´ÐµÐ¼Ð¾Ð½)",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ ÐÐµÐ¼Ð¾Ð½: ${machine}`,
        steps: {
          signInSameAccount: "Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ UI Ð¸ CLI Ð²ÑÐ¾Ð´ÑÑ Ð² Ð¾Ð´Ð¸Ð½ Ð¸ ÑÐ¾Ñ Ð¶Ðµ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð½Ð° Ð¾Ð´Ð½Ð¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ.",
          cliReauth: "Ð CLI: Ð²ÑÐ¹Ð´Ð¸ÑÐµ Ð¸ Ð·Ð°Ð½Ð¾Ð²Ð¾ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð½Ð° Ð½ÑÐ¶Ð½Ð¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ.",
        },
      },
      machineMissingAccount: {
        title: "Ð£ Ð¼Ð°ÑÐ¸Ð½Ñ Ð½ÐµÑ Ð¸Ð½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ð¸ Ð¾Ð± Ð°ÐºÐºÐ°ÑÐ½ÑÐµ",
      },
      noOnlineMachines: {
        title: "ÐÐµÑ Ð¼Ð°ÑÐ¸Ð½ Ð² ÑÐµÑÐ¸",
        steps: {
          startDaemon: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð´ÐµÐ¼Ð¾Ð½ (Ð¸ ÑÐ±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ Ð¾Ð½ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ Ð¿Ð¾ÑÑÐ¾ÑÐ½Ð½Ð¾).",
          checkNetwork: "ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐµÑÑ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
        },
      },
      serverDiagnosticsDisabled: {
        title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ° ÑÐµÑÐ²ÐµÑÐ° Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð°",
        steps: {
          ok: "Ð­ÑÐ¾ Ð½Ð¾ÑÐ¼Ð°Ð»ÑÐ½Ð¾, ÐµÑÐ»Ð¸ Ð½Ð° Ð²Ð°ÑÐµÐ¼ ÑÐµÑÐ²ÐµÑÐµ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ° Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð°.",
        },
      },
      serverAuthError: {
        title: "ÐÑÐ¸Ð±ÐºÐ° Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ ÑÐµÑÐ²ÐµÑÐ° (401)",
      },
      serverUnreachable: {
        title: "Ð¡ÐµÑÐ²ÐµÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
        steps: {
          checkServerUrl: "ÐÑÐ¾Ð²ÐµÑÑÑÐµ URL ÑÐµÑÐ²ÐµÑÐ° Ð¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ðº ÑÐµÑÐ¸.",
          tryAgain: "ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ ÑÑÑÑ Ð¿Ð¾Ð·Ð¶Ðµ.",
        },
      },
      serverHttpError: {
        title: "HTTPâÐ¾ÑÐ¸Ð±ÐºÐ° Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸ ÑÐµÑÐ²ÐµÑÐ°",
        subtitle: ({ status }: { status: string }) => `Ð¡ÐµÑÐ²ÐµÑ Ð¾ÑÐ²ÐµÑÐ¸Ð»: ${status}`,
      },
      activeServerNotInProfiles: {
        title: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐµÑÐ²ÐµÑ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½ Ð² ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»ÑÑ",
      },
      multipleServers: {
        title: "ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¾ ÑÐµÑÐ²ÐµÑÐ¾Ð² Ð½Ð° ÑÐ°Ð·Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½Ð°Ñ",
      },
    },
  },

  connectedServices: {
    importAccounts: {
        unknownResult: "Ð ÐµÐ·ÑÐ»ÑÑÐ°Ñ Ð¸Ð¼Ð¿Ð¾ÑÑÐ° Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐµÐ½. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐ¿Ð¸ÑÐ¾Ðº Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¸ Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ ÑÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¿ÐµÑÐµÐ´ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¿Ð¾Ð¿ÑÑÐºÐ¾Ð¹.",
        title: "ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ Ð²ÑÐ¾Ð´",
        failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð²ÑÐ¾Ð´. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð²ÑÐ¾Ð´ Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        actionDescription: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð²ÑÐ¾Ð´ Ñ Ð¾Ð´Ð½Ð¾Ð³Ð¾ Ð¸Ð· Ð²Ð°ÑÐ¸Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ¾Ð²",
        description: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ Ð²ÑÐ¾Ð´ Ð² Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ. ÐÐ±ÑÐ¸Ðµ ÑÐ¾ÐºÐµÐ½Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¼Ð¾Ð³ÑÑ Ð¼ÐµÐ½ÑÑÑÑÑ, Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð·Ð°Ð¿ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½ÑÐ¹ Ð²ÑÐ¾Ð´.",
        unsupported: "ÐÐ¼Ð¿Ð¾ÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½. ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¸Ð»Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ ÐµÐ³Ð¾ CLI.",
        credentialsUnavailable: "ÐÐµÑ Ð¿ÑÐ¸Ð³Ð¾Ð´Ð½Ð¾Ð³Ð¾ Ð²ÑÐ¾Ð´Ð°. ÐÐ¾Ð¹Ð´Ð¸ÑÐµ Ð² Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        profileConflict: "ÐÑÐ¾ÑÐ¸Ð»Ñ Ð¿ÑÐ¸Ð½Ð°Ð´Ð»ÐµÐ¶Ð¸Ñ Ð´ÑÑÐ³Ð¾Ð¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¸Ð»Ð¸ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»ÑÑ Ð¿ÑÐ¸ Ð¸Ð¼Ð¿Ð¾ÑÑÐµ. ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð½Ð¾Ð²Ð¾Ðµ Ð¸Ð¼Ñ.",
        reauthorizationRequired: "Ð¡Ð½Ð¾Ð²Ð° Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ Ð² Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        imported: "ÐÑÐ¾Ð´ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°Ð½",
        refreshFailed: "ÐÑÐ¾Ð´ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°Ð½, Ð½Ð¾ ÑÐ¿Ð¸ÑÐ¾Ðº Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð½Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð¸Ð»ÑÑ. ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ ÑÐ½Ð¾Ð²Ð°.",
    },
      subscription: {
          title: "ÐÐ¾Ð´Ð¿Ð¸ÑÐºÐ°",
          currentPeriod: "Ð¢ÐµÐºÑÑÐ¸Ð¹ Ð¿ÐµÑÐ¸Ð¾Ð´",
          renewal: "ÐÑÐ¾Ð´Ð»ÐµÐ½Ð¸Ðµ",
          renewalOn: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
          renewalOff: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾",
          active: "ÐÐºÑÐ¸Ð²Ð½Ð°",
          renews: ({ date }: { date: string }) => `ÐÑÐ¾Ð´Ð»ÐµÐ½Ð¸Ðµ ${date}`,
          ends: ({ date }: { date: string }) => `ÐÐºÐ¾Ð½ÑÐ°Ð½Ð¸Ðµ ${date}`,
          renewsInDays: ({ days }: { days: number }) => `ÐÑÐ¾Ð´Ð»ÐµÐ½Ð¸Ðµ ÑÐµÑÐµÐ· ${days} Ð´Ð½.`,
          endsInDays: ({ days }: { days: number }) => `ÐÐºÐ¾Ð½ÑÐ°Ð½Ð¸Ðµ ÑÐµÑÐµÐ· ${days} Ð´Ð½.`,
          periodEnds: ({ date }: { date: string }) => `Ð¢ÐµÐºÑÑÐ¸Ð¹ Ð¿ÐµÑÐ¸Ð¾Ð´ Ð·Ð°ÐºÐ°Ð½ÑÐ¸Ð²Ð°ÐµÑÑÑ ${date}`,
          period: ({ start, end }: { start: string; end: string }) => `${start} â ${end}`,
          periodStarted: ({ date }: { date: string }) => `ÐÐ°ÑÐ°Ð»Ð¾ ${date}`,
          accessUntil: ({ date }: { date: string }) => `ÐÐ¾ÑÑÑÐ¿ ÑÐ¾ÑÑÐ°Ð½ÑÐµÑÑÑ Ð´Ð¾ ${date}`,
          checked: ({ time }: { time: string }) => `ÐÑÐ¾Ð²ÐµÑÐµÐ½Ð¾: ${time}`,
          lastKnown: ({ summary }: { summary: string }) => `ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ Ð¸Ð·Ð²ÐµÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ: ${summary}`,
          unavailable: "Ð¡Ð²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ",
          refreshFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐµ. ÐÐ¾ÐºÐ°Ð·Ð°Ð½Ñ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ Ð¸Ð·Ð²ÐµÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ.",
          outdated: "Ð¡Ð²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐµ Ð¼Ð¾Ð³ÑÑ Ð±ÑÑÑ ÑÑÑÐ°ÑÐµÐ²ÑÐ¸Ð¼Ð¸.",
          none: "ÐÐµÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐ¸",
      },
    fallbackName: "ÐÐ¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¹ ÑÐµÑÐ²Ð¸Ñ",
    serviceNames: {
      claudeSubscription: "ÐÐ¾Ð´Ð¿Ð¸ÑÐºÐ° Claude",
      openaiCodex: "Codex Ð¾Ñ OpenAI",
      openai: "ÐÐ»ÑÑ API OpenAI",
      anthropic: "ÐÐ»ÑÑ API Anthropic",
      gemini: "Gemini Ð¾Ñ Google",
      antigravity: 'Google Antigravity',
      github: "GitHub",
    },
    title: "ÐÐ¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ",
    authChip: {
      label: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      labelWithCount: ({ count }: { count: number }) => `ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ: ${count}`,
      nativeLabel: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ CLI",
      connectedCountLabel: ({ count }: { count: number }) => `${count} Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾`,
      pendingStartLabel: ({ pool, account }: { pool: string; account: string }) => `${pool} (Ð·Ð°Ð¿ÑÑÐº Ð½Ð° ${account}â¦)`,
    },
    authSwitch: {
      activeTurnDisabled:
        "ÐÐ°Ð²ÐµÑÑÐ¸ÑÐµ Ð¸Ð»Ð¸ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÐºÑÑÐ¸Ð¹ ÑÐ¾Ð´ Ð¿ÐµÑÐµÐ´ ÑÐ¼ÐµÐ½Ð¾Ð¹ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
      readOnlyDisabled: "ÐÐ»Ñ ÑÐ¼ÐµÐ½Ñ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð½ÑÐ¶ÐµÐ½ Ð´Ð¾ÑÑÑÐ¿ Ð½Ð° ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ.",
      switchFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¼ÐµÐ½Ð¸ÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
            errors: {
                groupGenerationConflict: 'ÐÑÐ» Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»ÑÑ Ð´Ð¾ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐ¿Ð¸ÑÐ¾Ðº Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.',
                providerStateSharingUnavailable: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¾Ð±ÑÐµÐ³Ð¾ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ðº Ð´ÐµÐ¼Ð¾Ð½Ñ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.',
                profileDisconnected: 'ÐÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð½ÑÐ¶Ð½Ð¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ´ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸ÐµÐ¼.',
                profileMissing: 'ÐÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð±Ð¾Ð»ÑÑÐµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐ¿Ð¸ÑÐ¾Ðº Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹.',
                groupMissing: 'ÐÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð¿ÑÐ» Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð±Ð¾Ð»ÑÑÐµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐ¿Ð¸ÑÐ¾Ðº Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ Ð¿ÑÐ».',
                metadataUpdateFailed: 'Ð¡ÐµÑÑÐ¸Ð¸ Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð²ÑÐ±Ð¾Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð° Ð¿Ð¾ÑÐ»Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð°ÑÐ¸Ð¸ ÑÐµÑÑÐ¸Ð¸.',
                restartDisallowedByExecutionPolicy: 'Ð­ÑÐ¾ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ ÑÑÐµÐ±ÑÐµÑ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ°, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð·Ð°Ð¿ÑÐµÑÑÐ½ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ ÑÐ°Ð±Ð¾ÑÑ ÑÐµÑÑÐ¸Ð¸. ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð¿ÐµÑÐµÐ´ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸ÐµÐ¼ ÐµÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸.',
                restartFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ Ñ Ð½Ð¾Ð²ÑÐ¼ Ð²ÑÐ±Ð¾ÑÐ¾Ð¼ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸. ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.',
                hotApplyFailed: 'ÐÐ°Ð¿ÑÑÐµÐ½Ð½Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð¾ÑÐºÐ»Ð¾Ð½Ð¸Ð»Ð° Ð½Ð¾Ð²ÑÐ¹ Ð²ÑÐ±Ð¾Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸. ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.',
                agentMismatch: 'Ð­ÑÐ¾Ñ Ð²ÑÐ±Ð¾Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ Ð½Ðµ ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÐµÑ Ð±ÑÐºÐµÐ½Ð´Ñ ÑÐµÑÑÐ¸Ð¸.',
                sessionNotFound: 'Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð±Ð¾Ð»ÑÑÐµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð° Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.',
                unsupportedService: 'Ð­ÑÐ¾Ñ Ð±ÑÐºÐµÐ½Ð´ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ ÑÐµÑÐ²Ð¸Ñ.',
                accountSettingsRefreshFailed: 'ÐÐµÐ¼Ð¾Ð½ Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¿ÐµÑÐµÐ´ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸ÐµÐ¼ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸. ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.',
            },
      confirmTitle: "Ð¡Ð¼ÐµÐ½Ð¸ÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¸?",
      confirmBody:
        "Ð¡ÐµÑÑÐ¸Ñ Ð±ÑÐ´ÐµÑ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐµÐ½Ð° Ð¸Ð»Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸Ñ ÑÑÐµÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ° Ð¿ÐµÑÐµÐ´ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¼ ÑÐ¾Ð´Ð¾Ð¼.",
      confirmAction: "Ð¡Ð¼ÐµÐ½Ð¸ÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      status: {
        liveApplied: "ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð° Ð² ÑÐµÐºÑÑÐµÐ¼ ÑÐµÐ°Ð½ÑÐµ",
        credentialsRefreshed: "ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð°",
        restarting: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐº ÑÐµÑÑÐ¸Ð¸",
        appliesOnNextResume: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑÑ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¸",
        partialApplication: "ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ ÑÐ°ÑÑÐ¸ÑÐ½Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð°",
        partialApplicationForService: ({ service }: { service: string }) => `ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ ${service} Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð° Ð½Ðµ Ð¿Ð¾Ð»Ð½Ð¾ÑÑÑÑ`,
      },
      partialApply: {
        title: 'ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð° ÑÐ°ÑÑÐ¸ÑÐ½Ð¾',
        body: 'ÐÐ¾Ð²ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ ÑÐ¾ÑÑÐ°Ð½ÑÐ½, Ð½Ð¾ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÐµÐ³Ð¾ Ðº ÑÑÐ¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð½Ðµ Ð¿Ð¾Ð»Ð½Ð¾ÑÑÑÑ. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¸Ð»Ð¸ Ð¾ÑÐºÐ°ÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¾ÑÑÐ°Ð²Ð¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ Ð½Ð° Ð¿ÑÐµÐ¶Ð½ÐµÐ¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐµ.',
        retry: 'ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ Ðº ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸',
        revert: 'ÐÐµÑÐ½ÑÑÑÑÑ Ðº Ð¿ÑÐµÐ¶Ð½ÐµÐ¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ',
      },
    },
    defaultAuth: {
      title: "ÐÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð±ÑÐºÐµÐ½Ð´Ð° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      footer:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ, ÐºÐ¾ÑÐ¾ÑÑÐ¹ ÐºÐ°Ð¶Ð´ÑÐ¹ Ð±ÑÐºÐµÐ½Ð´ Ð±ÑÐ´ÐµÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
      agentDetailTitle: "ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      agentDetailFooter:
        "ÐÐ°Ð¿Ð¸ÑÑÐ²Ð°ÐµÑ ÑÐ¾ Ð¶Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ, ÑÑÐ¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð².",
      rowDetail: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      warning: {
        connected_profile_unavailable:
          "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½; Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð½Ð°ÑÐ¸Ð²Ð½Ð°Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ.",
        connected_group_unavailable:
          "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ Ð¿ÑÐ» Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½; Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð½Ð°ÑÐ¸Ð²Ð½Ð°Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ.",
        connected_group_disabled:
          "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ Ð¿ÑÐ»Ñ Ð·Ð´ÐµÑÑ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ; Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð½Ð°ÑÐ¸Ð²Ð½Ð°Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ.",
        connected_service_unsupported:
          "Ð­ÑÐ¾Ñ Ð±ÑÐºÐµÐ½Ð´ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ ÑÑÐ¾Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ ÑÐµÑÐ²Ð¸Ñ; Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð½Ð°ÑÐ¸Ð²Ð½Ð°Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ.",
      },
      poolSuggestion: {
        body: ({ pool }: { pool: string }) => `ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¿ÑÐ» ${pool}, ÑÑÐ¾Ð±Ñ ÑÐµÑÑÐ¸Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°Ð»Ð¸ÑÑ Ð² Ð¾Ð±ÑÐ¾Ð´ Ð»Ð¸Ð¼Ð¸ÑÐ¾Ð².`,
        accept: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿ÑÐ»",
        dismiss: "Ð¡ÐºÑÑÑÑ",
      },
    },
    list: {
      empty: "ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð².",
      connectedCount: ({ count }: { count: number }) =>
        `${count} ${plural({ count, one: "Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¹", few: "Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ", many: "Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ" })}`,
      needsReauth: "Ð½ÑÐ¶Ð½Ð° Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð°Ñ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      notConnected: "Ð½Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾",
      addServiceTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÑÐ²Ð¸Ñ",
      addServiceMessage: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐµÑÐ²Ð¸Ñ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ.",
    },
    providerStateSharing: {
      title: "ÐÐ±ÑÐµÐµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
      footer: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð² Ð²ÑÐµÐ³Ð´Ð° Ð¾ÑÑÐ°ÑÑÑÑ Ð¸Ð·Ð¾Ð»Ð¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð¹. Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¹ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÐ¾Ð²Ð¼ÐµÑÑÐ½Ð¾ Ð¼ÐµÐ¶Ð´Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¼Ð¸ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°Ð¼Ð¸, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÑ Ð¼Ð¾Ð³Ð»Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ Ð¾Ð´Ð½Ð¸ Ð¸ ÑÐµ Ð¶Ðµ ÑÐµÑÑÐ¸Ð¸; Ð¾ÑÐºÐ»ÑÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ ÑÑÐ°Ð½Ð¸ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÐ´ÐµÐ»ÑÐ½Ð¾.",
      configTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾Ð±ÑÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
      agentConfigTitle: ({ agent }: { agent: string }) => `ÐÐ±ÑÐ°Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ ${agent}`,
      configLinkedTitle: "Ð¡Ð²ÑÐ·Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ",
      configLinkedSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐ»ÐºÐ¸ ÑÐ°Ð¼, Ð³Ð´Ðµ Ð¾Ð½Ð¸ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÑÑÑÑ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ ÑÐ¸ÑÐ°Ð»Ð¸ ÑÐµÐºÑÑÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
      configCopiedTitle: "ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ½Ð¸Ð¼Ð¾Ðº ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸",
      configCopiedSubtitle: "ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¿ÑÐ¸ ÐºÐ°Ð¶Ð´Ð¾Ð¹ Ð¼Ð°ÑÐµÑÐ¸Ð°Ð»Ð¸Ð·Ð°ÑÐ¸Ð¸ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
      configIsolatedTitle: "ÐÐ·Ð¾Ð»Ð¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ",
      configIsolatedSubtitle: "ÐÐµ Ð¿ÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ Ð½Ð°ÑÐ¸Ð²Ð½ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð² home Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð².",
      stateTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾Ð±ÑÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð¸ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
      agentStateTitle: ({ agent }: { agent: string }) => `ÐÐ±ÑÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð¸ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ${agent}`,
      stateEnabledSubtitle: "ÐÐ¾Ð·Ð²Ð¾Ð»Ð¸ÑÑ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐ¼ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°Ð¼ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ ÑÐµ Ð¶Ðµ ÑÐµÑÑÐ¸Ð¸ Ð¼ÐµÐ¶Ð´Ñ Ð½Ð°ÑÐ¸Ð²Ð½Ð¾Ð¹ Ð¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð¹ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸ÐµÐ¹.",
      stateDisabledSubtitle: "Ð¥ÑÐ°Ð½Ð¸ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¾ÑÐ´ÐµÐ»ÑÐ½Ð¾, ÐµÑÐ»Ð¸ ÑÐ¿ÐµÑÐ¸Ð°Ð»ÑÐ½ÑÐ¹ Ð¿Ð¾ÑÐ¾Ðº Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ðµ Ð²ÐºÐ»ÑÑÐ¸Ð» Ð¾Ð±ÑÐ¸Ð¹ Ð´Ð¾ÑÑÑÐ¿.",
      sharedStatePrivacyTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾Ð±ÑÐµÐµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
      sharedStatePrivacyBody: ({ agent }: { agent: string }) =>
        `${agent} Ð¼Ð¾Ð¶ÐµÑ ÑÐ¸ÑÐ°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ ÑÐ°Ð¹Ð»Ñ ÑÐµÑÑÐ¸Ð¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¸Ð· home Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð². ÐÐºÐ»ÑÑÐ°Ð¹ÑÐµ ÑÑÐ¾ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð², ÐºÐ¾ÑÐ¾ÑÑÐµ Ð³Ð¾ÑÐ¾Ð²Ñ ÑÐ²ÑÐ·Ð°ÑÑ.`,
      sharedStateActiveNoteTitle: "Ð¡ÐµÑÑÐ¸Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑÑÑ ÑÐ¾Ð²Ð¼ÐµÑÑÐ½Ð¾ Ð¼ÐµÐ¶Ð´Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¼Ð¸ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°Ð¼Ð¸",
      sharedStateActiveNoteBody: "ÐÐ¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÑ Ð¼Ð¾Ð³ÑÑ ÑÐ¸ÑÐ°ÑÑ Ð²Ð°ÑÐ¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ ÑÐ°Ð¹Ð»Ñ ÑÐµÑÑÐ¸Ð¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð²Ð¾ Ð²ÑÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°Ñ. ÐÑÐºÐ»ÑÑÐ¸ÑÐµ Â«ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾Ð±ÑÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð¸ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°Â», ÑÑÐ¾Ð±Ñ ÑÑÐ°Ð½Ð¸ÑÑ ÑÐµÑÑÐ¸Ð¸ ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¾ÑÐ´ÐµÐ»ÑÐ½Ð¾.",
      unavailable: {
        notImplemented: "ÐÐ±ÑÐ¸Ð¹ Ð´Ð¾ÑÑÑÐ¿ Ð¿Ð¾ÐºÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
        dynamicDiagnosticsRequired: "ÐÐµÑÐµÐ´ Ð²ÐºÐ»ÑÑÐµÐ½Ð¸ÐµÐ¼ Ð¾Ð±ÑÐµÐ³Ð¾ Ð´Ð¾ÑÑÑÐ¿Ð° Ð½ÑÐ¶Ð½Ð° Ð¿ÑÐ¾Ð²ÐµÑÐºÐ° Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾ÑÑÐ¸ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ.",
      },
    },
    quota: {
      refreshing: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñâ¦",
      loading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°â¦",
      error: ({ message }: { message: string }) => `ÐÑÐ¸Ð±ÐºÐ°: ${message}`,
      lastUpdated: ({ time }: { time: string }) => `ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾: ${time}`,
      lastUpdatedStale: ({ time }: { time: string }) =>
        `ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾: ${time} â¢ ÑÑÑÐ°ÑÐµÐ»Ð¾`,
      noData: "ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð´Ð°Ð½Ð½ÑÑ Ð¿Ð¾ ÐºÐ²Ð¾ÑÐµ",
      planLabel: ({ plan }: { plan: string }) => `ÐÐ»Ð°Ð½: ${plan}`,
      recoveryCreditTitle: ({ count }: { count: number }) => count === 1 ? "1 reset available" : `${count} resets available`,
      recoveryCreditSubtitle: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÐµ ÑÐ±ÑÐ¾Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ, ÑÑÐ¾Ð±Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÐºÐ²Ð¾ÑÑ ÑÐµÐ¹ÑÐ°Ñ.",
      recoveryCreditExpires: ({ time }: { time: string }) => `Expires: ${time}`,
      recoveryCreditApplying: "ÐÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ ÑÐ±ÑÐ¾ÑÐ°â¦",
      recoveryCreditMachineUnavailable: "ÐÐµÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ, Ð½Ð° ÐºÐ¾ÑÐ¾ÑÐ¾Ð¹ Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÐ¾Ñ ÑÐ±ÑÐ¾Ñ.",
      recoveryCreditNothingToReset: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð½ÐµÑ Ð¸ÑÑÐµÑÐ¿Ð°Ð½Ð½Ð¾Ð³Ð¾ Ð¾ÐºÐ½Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ, ÐºÐ¾ÑÐ¾ÑÐ¾Ðµ Ð½ÑÐ¶Ð½Ð¾ ÑÐ±ÑÐ¾ÑÐ¸ÑÑ.",
      recoveryCreditBadge: ({ count }: { count: number }) => count === 1 ? "1 reset" : `${count} resets`,
      remaining: ({ percent }: { percent: string }) => `${percent} Ð¾ÑÑÐ°Ð»Ð¾ÑÑ`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `${percent} Ð¾ÑÑÐ°Ð»Ð¾ÑÑ Â· ÑÐ±ÑÐ¾Ñ ÑÐµÑÐµÐ· ${reset}`,
      usageCount: ({ used, limit }: { used: number; limit: number }) =>
        `${used}/${limit} Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¾`,
      duration: {
        seconds: ({ seconds }: { seconds: number }) => `${seconds} Ñ`,
        now: "ÑÐµÐ¹ÑÐ°Ñ",
        outdated: "ÑÑÑÐ°ÑÐµÐ»Ð¾",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}Ð´ ${hours}Ñ`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}Ñ ${minutes}Ð¼`,
        hours: ({ hours }: { hours: number }) => `${hours}Ñ`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}Ð¼`,
      },
    },
    account: {
      refreshA11y: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð¸ Ð»Ð¸Ð¼Ð¸ÑÑ",
      usageCaption: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ",
      resetsCaption: "Ð¡Ð±ÑÐ¾ÑÑ ÐºÐ²Ð¾ÑÑ",
      credits: {
        title: "ÐÑÐµÐ´Ð¸ÑÑ",
        balance: ({ balance }: { balance: string }) => `${balance} ÐºÑÐµÐ´Ð¸ÑÐ¾Ð²`,
        spent: "ÐÐµ Ð¾ÑÑÐ°Ð»Ð¾ÑÑ",
        includedUsed: "ÐÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð»Ð¸Ð¼Ð¸ÑÑ Ð¸ÑÑÐµÑÐ¿Ð°Ð½Ñ Â· Ð´Ð¾ÑÑÑÐ¿Ð½Ñ ÐºÑÐµÐ´Ð¸ÑÑ",
      },
      usedDetail: ({ used, limit }: { used: string; limit: string }) => `${used}/${limit} Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¾`,
      capacity: ({ percent }: { percent: number }) => `${percent}% ÑÐ¼ÐºÐ¾ÑÑÐ¸`,
      memberEnabledLabel: "ÐÐºÐ»ÑÑÐµÐ½Ð¾ Ð² Ð¿ÑÐ»Ðµ",
      poolsLabel: "ÐÑÐ»Ñ",
      planEmailSubtitle: ({ plan, email }: { plan: string; email: string }) => `${plan} Â· ${email}`,
      poolsCount: ({ count }: { count: number }) => count === 1 ? "1 Ð¿ÑÐ»" : `${count} Ð¿ÑÐ»Ð¾Ð²`,
      defaultStarA11y: "ÐÐºÐºÐ°ÑÐ½Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      setActiveA11y: "Ð¡Ð´ÐµÐ»Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð¼",
      activeMemberA11y: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ",
      resets: {
        use: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ",
        available: "Ð¡Ð±ÑÐ¾Ñ Ð´Ð¾ÑÑÑÐ¿ÐµÐ½",
        remainingCount: ({ count }: { count: number }) => `Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ ÑÐ±ÑÐ¾ÑÑ: ${count}`,
        appliesTo: ({ limits }: { limits: string }) => `ÐÑÐ¸Ð¼ÐµÐ½ÑÐµÑÑÑ Ðº: ${limits}`,
        fiveHourLimit: "ÐÐ¸Ð¼Ð¸Ñ Ð½Ð° 5 ÑÐ°ÑÐ¾Ð²",
        weeklyLimit: "ÐÐµÐ´ÐµÐ»ÑÐ½ÑÐ¹ Ð»Ð¸Ð¼Ð¸Ñ",
        unavailableReasons: {
          paused: "ÐÑÐ¸Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
          cooldown: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¾ÐºÐ¾Ð½ÑÐ°Ð½Ð¸Ñ Ð¿Ð°ÑÐ·Ñ",
          ineligible: "ÐÐµ ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÐµÑ ÑÑÐ»Ð¾Ð²Ð¸ÑÐ¼",
          not_selected: "ÐÐµ Ð²ÑÐ±ÑÐ°Ð½Ð¾",
          provider_unavailable: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
          not_started: "ÐÑÑ Ð½Ðµ Ð½Ð°ÑÐ°Ð»Ð¾ÑÑ",
          expired: "Ð¡ÑÐ¾Ðº Ð¸ÑÑÑÐº",
          consumed: "Ð£Ð¶Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¾",
          unknown: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
        },
        rowLabel: ({ date, countdown }: { date: string; countdown: string }) => `ÐÑÑÐµÐºÐ°ÐµÑ ${date} Â· ${countdown}`,
        now: "ÑÐµÐ¹ÑÐ°Ñ",
        inDays: ({ days }: { days: number }) => `ÑÐµÑÐµÐ· ${days}Ð´`,
        confirmTitle: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÐ¾Ñ ÑÐ±ÑÐ¾Ñ?",
        confirmMessage: "Ð­ÑÐ¾ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸Ñ ÑÐ±ÑÐ¾Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ, ÑÑÐ¾Ð±Ñ ÑÐµÐ¹ÑÐ°Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÐºÐ²Ð¾ÑÑ. ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð½ÐµÐ»ÑÐ·Ñ.",
        confirmCta: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ±ÑÐ¾Ñ",
      },
    },
    requestErrors: {
      unreachable: "ÐÐµ ÑÐ´Ð°ÑÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº ÑÐµÑÐ²ÐµÑÑ Happier. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐµÑÑ Ð¸Ð»Ð¸ VPN-Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
      timeout: "Ð¡ÐµÑÐ²ÐµÑ Happier Ð½Ðµ Ð¾ÑÐ²ÐµÑÐ¸Ð» Ð²Ð¾Ð²ÑÐµÐ¼Ñ.",
      serverHttp: ({ status }: { status: string }) => `Ð¡ÐµÑÐ²ÐµÑ Happier Ð²ÐµÑÐ½ÑÐ» Ð¾ÑÐ¸Ð±ÐºÑ (${status}). ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ ÑÐµÑÐµÐ· Ð¼Ð¸Ð½ÑÑÑ.`,
    },
    oauthPaste: {
      invalidConfig: "ÐÐµÐ²ÐµÑÐ½Ð°Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°.",
      connectWebGroupTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ (web)",
      connectWebDescription:
        "ÐÑÐºÑÐ¾Ð¹ÑÐµ URL Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸, Ð·Ð°Ð²ÐµÑÑÐ¸ÑÐµ OAuth Ð² Ð±ÑÐ°ÑÐ·ÐµÑÐµ, Ð·Ð°ÑÐµÐ¼ ÑÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ Ð¸ Ð²ÑÑÐ°Ð²ÑÑÐµ Ð¸ÑÐ¾Ð³Ð¾Ð²ÑÐ¹ URL ÑÐµÐ´Ð¸ÑÐµÐºÑÐ° Ð¾Ð±ÑÐ°ÑÐ½Ð¾ Ð² Happier.",
      openAuthorizationUrl: "ÐÑÐºÑÑÑÑ URL Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
      opensInNewTab: "ÐÑÐºÑÐ¾ÐµÑÑÑ Ð² Ð½Ð¾Ð²Ð¾Ð¹ Ð²ÐºÐ»Ð°Ð´ÐºÐµ",
      preparing: "ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²ÐºÐ°â¦",
      pasteRedirectUrl: "ÐÑÑÐ°Ð²Ð¸ÑÑ URL ÑÐµÐ´Ð¸ÑÐµÐºÑÐ°",
      pasteRedirectUrlPlaceholder: "ÐÑÑÐ°Ð²Ð¸ÑÑ URL ÑÐµÐ´Ð¸ÑÐµÐºÑÐ°",
      pasteRedirectUrlPromptBody:
        "ÐÐ¾ÑÐ»Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ OAuth ÑÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ Ð¸ÑÐ¾Ð³Ð¾Ð²ÑÐ¹ URL ÑÐµÐ´Ð¸ÑÐµÐºÑÐ° Ð¸Ð· Ð°Ð´ÑÐµÑÐ½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Ð±ÑÐ°ÑÐ·ÐµÑÐ° Ð¸ Ð²ÑÑÐ°Ð²ÑÑÐµ ÐµÐ³Ð¾ ÑÑÐ´Ð°.",
      providerOverrides: {
        antigravity: {
          connectWebDescription: "Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹ ÑÐ°Ð³: Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ ÑÐµÑÐµÐ· Google. Antigravity Ð¿Ð¾ÐºÐ°Ð¶ÐµÑ ÐºÐ¾Ð´ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð´Ð»Ñ ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ.",
          pasteRedirectUrlPromptBody: "1) ÐÐ¾Ð¹Ð´Ð¸ÑÐµ ÑÐµÑÐµÐ· Google. 2) Ð¡ÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ ÐºÐ¾Ð´ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ñ antigravity.google. 3) ÐÑÑÐ°Ð²ÑÑÐµ ÐµÐ³Ð¾ Ð½Ð¸Ð¶Ðµ, Ð¾ÑÑÐ°Ð²Ð¸Ð² ÑÑÐ¾ Ð¾ÐºÐ½Ð¾ Ð²ÑÐ¾Ð´Ð° Ð¾ÑÐºÑÑÑÑÐ¼.",
          pasteRedirectUrlPlaceholder: "ÐÑÑÐ°Ð²ÑÑÐµ ÐºÐ¾Ð´ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Antigravity",
          pasteRedirectUrlTitle: "ÐÑÑÐ°Ð²Ð¸ÑÑ ÐºÐ¾Ð´ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
        },
        claudeSubscription: {
          connectWebDescription:
            "Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹ ÑÐ°Ð³: Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ Ð½Ð° Ð¾ÑÐºÑÑÐ²ÑÐµÐ¹ÑÑ ÑÑÑÐ°Ð½Ð¸ÑÐµ. Claude Ð¼Ð¾Ð¶ÐµÑ Ð¿Ð¾ÐºÐ°Ð·Ð°ÑÑ ÑÑÑÐ¾ÐºÑ ÐºÐ¾Ð´Ð° Ð²Ð¼ÐµÑÑÐ¾ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¾Ð³Ð¾ ÑÐµÐ´Ð¸ÑÐµÐºÑÐ°.",
          pasteRedirectUrlPromptBody:
            "1) ÐÐ¾Ð¹Ð´Ð¸ÑÐµ Ð½Ð° Ð¾ÑÐºÑÑÐ²ÑÐµÐ¹ÑÑ ÑÑÑÐ°Ð½Ð¸ÑÐµ. 2) Ð¡ÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ Ð¸ÑÐ¾Ð³Ð¾Ð²ÑÐ¹ URL Ð¸Ð»Ð¸ Ð¿Ð¾Ð»Ð½Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ \"code#state\", Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð½Ð¾Ðµ Claude. 3) ÐÑÑÐ°Ð²ÑÑÐµ ÐµÐ³Ð¾ Ð² Ð¿Ð¾Ð»Ðµ Ð½Ð¸Ð¶Ðµ.",
          pasteRedirectUrlPlaceholder: "ÐÑÑÐ°Ð²ÑÑÐµ URL ÑÐµÐ´Ð¸ÑÐµÐºÑÐ° Ð¸Ð»Ð¸ code#state",
          errors: {
            missingState:
              "ÐÑÑÑÑÑÑÐ²ÑÐµÑ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ OAuth. ÐÑÐ»Ð¸ Claude Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑ ÐºÐ¾Ð´, ÑÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ Ð¿Ð¾Ð»Ð½Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ \"code#state\", Ð° Ð½Ðµ ÑÐ¾Ð»ÑÐºÐ¾ ÐºÐ¾Ð´.",
          },
        },
      },
      tryDeviceInstead: "ÐÐ¾Ð¿ÑÐ¾Ð±Ð¾Ð²Ð°ÑÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
      tryEmbeddedInstead: "ÐÐ¾Ð¿ÑÐ¾Ð±Ð¾Ð²Ð°ÑÑ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð±ÑÐ°ÑÐ·ÐµÑ",
      working: "ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑâ¦",
      alerts: {
        connectedTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId} (${profileId}) Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾.`,
        failedToOpenUrl: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÑÑÑÑ URL",
        failedToConnect: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ",
      },
      errors: {
        missingState: "ÐÑÑÑÑÑÑÐ²ÑÐµÑ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ OAuth Ð² URL ÑÐµÐ´Ð¸ÑÐµÐºÑÐ°.",
        stateMismatch: "Ð­ÑÐ¾Ñ Ð¾ÑÐ²ÐµÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð½Ðµ ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÐµÑ ÑÐµÐºÑÑÐµÐ¹ Ð¿Ð¾Ð¿ÑÑÐºÐµ. ÐÐ°ÑÐ½Ð¸ÑÐµ Ð½Ð¾Ð²ÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ.",
        rejected: ({ reason }: { reason: string }) => `ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¾ÑÐºÐ»Ð¾Ð½Ð¸Ð» Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ: ${reason}`,
        rejectedGeneric: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¾ÑÐºÐ»Ð¾Ð½Ð¸Ð» Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ.",
        exchangeOutcomeUnknown: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ðµ Ð²ÑÐ¾Ð´Ð°. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¸ Ð¿ÑÐ¸ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ÑÑÐ¸ Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ ÑÐ½Ð¾Ð²Ð° Ñ Ð½Ð¾Ð²ÑÐ¼ ÐºÐ¾Ð´Ð¾Ð¼.",
        responseKept: "ÐÐ°Ð¿ÑÐ¾Ñ Ð½Ðµ Ð±ÑÐ» Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¸ Ð½Ð°Ð¶Ð¼Ð¸ÑÐµ Â«ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑÂ», ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¶Ðµ Ð²ÑÑÐ°Ð²Ð»ÐµÐ½Ð½ÑÐ¹ Ð¾ÑÐ²ÐµÑ.",
      },
    },
    oauthEmbedded: {
      title: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ (Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð±ÑÐ°ÑÐ·ÐµÑ)",
      description:
        "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð²ÑÐ¾Ð´ Ð²Ð¾ Ð²ÑÑÑÐ¾ÐµÐ½Ð½Ð¾Ð¼ Ð±ÑÐ°ÑÐ·ÐµÑÐµ. ÐÑÐ»Ð¸ Ð½Ðµ Ð¿Ð¾Ð»ÑÑÐ¸ÑÑÑ, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¼ÐµÑÐ¾Ð´ Ð²ÑÑÐ°Ð²ÐºÐ¸ URL ÑÐµÐ´Ð¸ÑÐµÐºÑÐ°.",
      startButton: "ÐÐ°ÑÐ°ÑÑ Ð²ÑÐ¾Ð´",
    },
    deviceAuth: {
      invalidConfig: "ÐÐµÐ²ÐµÑÐ½Ð°Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°.",
      title: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ (ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾)",
      description:
        "ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÑÑÐ°Ð½Ð¸ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸, Ð²Ð²ÐµÐ´Ð¸ÑÐµ ÐºÐ¾Ð´ Ð¸ Ð´ÐµÑÐ¶Ð¸ÑÐµ ÑÑÐ¾Ñ ÑÐºÑÐ°Ð½ Ð¾ÑÐºÑÑÑÑÐ¼, Ð¿Ð¾ÐºÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑÑ.",
      openVerificationUrl: "ÐÑÐºÑÑÑÑ ÑÑÑÐ°Ð½Ð¸ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸",
      userCode: "ÐÐ¾Ð´ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
      securityHint:
        "Ð¡Ð¾Ð²ÐµÑ: Ð½Ð°Ð¶Ð¼Ð¸ÑÐµ Â«ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑÂ», ÑÑÐ¾Ð±Ñ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ¾Ð´. ÐÐ²Ð¾Ð´Ð¸ÑÐµ ÐµÐ³Ð¾ ÑÐ¾Ð»ÑÐºÐ¾ Ð½Ð° auth.openai.com. ÐÐ¸ÐºÐ¾Ð¼Ñ Ð½Ðµ ÑÐ¾Ð¾Ð±ÑÐ°Ð¹ÑÐµ ÑÑÐ¾Ñ ÐºÐ¾Ð´.",
      deviceAuthDisabledHint:
        "ÐÑÐ»Ð¸ ÑÑÑÐ°Ð½Ð¸ÑÐ° Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ ÑÐ¾Ð¾Ð±ÑÐ°ÐµÑ, ÑÑÐ¾ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð¿Ð¾ ÐºÐ¾Ð´Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð° Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð°, Ð²ÐºÐ»ÑÑÐ¸ÑÐµ Â«Enable device code authorization for CodexÂ» Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ ChatGPT Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
      preparing: "ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²ÐºÐ°â¦",
      waiting: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñâ¦",
      polling: "ÐÑÐ¾Ð²ÐµÑÐºÐ° Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñâ¦",
      usePasteInstead: "ÐÐ¼ÐµÑÑÐ¾ ÑÑÐ¾Ð³Ð¾ Ð²ÑÑÐ°Ð²ÑÑÐµ URL Ð¿ÐµÑÐµÐ½Ð°Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ",
      useBrowserInstead: "ÐÐ¼ÐµÑÑÐ¾ ÑÑÐ¾Ð³Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð±ÑÐ°ÑÐ·ÐµÑ",
      alerts: {
        connectedTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId} (${profileId}) Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾.`,
        failedToConnect: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ",
        failedToStart: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
      },
    },
    diagnostics: {
      title: {
        provider_session_state_unavailable_for_resume: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
        connected_service_materialization_identity_missing: "ÐÑÑÑÑÑÑÐ²ÑÐµÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°",
        resume_reachability_inputs_missing: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ",
        metadata_update_failed: "ÐÑÐ±Ð¾Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ Ð½Ðµ ÑÐ¾ÑÑÐ°Ð½ÑÐ½",
        no_eligible_group_member: "ÐÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾Ð³Ð¾ ÑÐµÐ·ÐµÑÐ²Ð½Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
        recovery_retry_scheduled: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾",
        recovery_dead_lettered: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÑÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ",
        runtime_auth_recovery_superseded: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð·Ð°Ð¼ÐµÐ½ÐµÐ½Ð¾",
        runtime_auth_generation_stale: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÑÑÑÐ°ÑÐµÐ»Ð¾",
        hot_apply_unavailable: "ÐÐ¾ÑÑÑÐµÐµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
        app_server_unavailable: "Ð¡ÐµÑÐ²ÐµÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
        provider_account_adoption_mismatch: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð½Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸Ð» Ð°ÐºÐºÐ°ÑÐ½Ñ",
        provider_account_identity_unverified: "ÐÐ´ÐµÐ½ÑÐ¸ÑÐ½Ð¾ÑÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð°",
        post_switch_verification_failed: "ÐÐºÐºÐ°ÑÐ½Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ",
        quota_snapshot_stale: "ÐÐ°Ð½Ð½ÑÐµ ÐºÐ²Ð¾ÑÑ ÑÑÑÐ°ÑÐµÐ»Ð¸",
        quota_fetch_disabled: "ÐÑÐ¾Ð²ÐµÑÐºÐ¸ ÐºÐ²Ð¾ÑÑ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ",
        quota_fetch_backoff: "ÐÑÐ¾Ð²ÐµÑÐºÐ¸ ÐºÐ²Ð¾ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ñ",
        auth_surface_weakly_verified: "ÐÐµÑÐµÐ·Ð°Ð¿Ð¸ÑÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ Ð¿ÑÐ¾Ð²ÐµÑÐµÐ½Ð°",
        connected_service_restart_requested: "ÐÐ°Ð¿ÑÐ¾ÑÐµÐ½ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐº ÑÐµÐ°Ð½ÑÐ°",
        connected_service_credential_reconnect_required: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÑ ÑÑÐµÑÐ½ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ Ð½ÑÐ¶Ð½Ð¾ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ",
        claude_subscription_missing_claude_code_scope: "ÐÐ»Ñ Ð´Ð¾ÑÑÑÐ¿Ð° Ðº Claude Code Ð½ÑÐ¶Ð½Ð¾ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ",
        claude_subscription_native_auth_materialization_failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð¸ÑÑ ÑÑÐµÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Claude Code",
        claude_subscription_setup_token_not_supported_for_unified: "Ð¢Ð¾ÐºÐµÐ½ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Claude Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐµÐ¶Ð¸Ð¼ Unified",
      },
      status: {
        providerSessionStateUnavailableForResume: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ½ÐµÑÑÐ¸ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ÑÐµÐ°Ð½ÑÐ°",
        providerAccountAdoptionMismatch: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¾ÑÑÐ°Ð»ÑÑ Ð² Ð´ÑÑÐ³Ð¾Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐµ",
        postSwitchVerificationFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
        recoveryRetryScheduled: "ÐÐ¾Ð²ÑÐ¾Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½",
        metadataUpdateFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ Ð²ÑÐ±Ð¾Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸",
        noEligibleGroupMember: "ÐÐµÑ Ð¿Ð¾Ð´ÑÐ¾Ð´ÑÑÐµÐ³Ð¾ ÑÐµÐ·ÐµÑÐ²Ð½Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
        provider_session_state_unavailable_for_resume: "Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ½ÐµÑÑÐ¸",
        connected_service_materialization_identity_missing: "ÐÑÑÑÑÑÑÐ²ÑÐµÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°",
        resume_reachability_inputs_missing: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ",
        metadata_update_failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ Ð²ÑÐ±Ð¾Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ ÑÐµÑÑÐ¸Ð¸",
        no_eligible_group_member: "ÐÐµÑ Ð¿Ð¾Ð´ÑÐ¾Ð´ÑÑÐµÐ³Ð¾ ÑÐµÐ·ÐµÑÐ²Ð½Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
        recovery_retry_scheduled: "ÐÐ°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½ Ð¿Ð¾Ð²ÑÐ¾Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
        recovery_dead_lettered: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¸ÑÑÐµÑÐ¿Ð°Ð»Ð¾ Ð»Ð¸Ð¼Ð¸Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¾Ð²",
        runtime_auth_recovery_superseded: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð·Ð°Ð¼ÐµÐ½ÐµÐ½Ð¾",
        runtime_auth_generation_stale: "ÐÐ¾ÐºÐ¾Ð»ÐµÐ½Ð¸Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÑÑÑÐ°ÑÐµÐ»Ð¾",
        hot_apply_unavailable: "ÐÐ¾ÑÑÑÐµÐµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
        app_server_unavailable: "Ð¡ÐµÑÐ²ÐµÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
        provider_account_adoption_mismatch: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¾ÑÑÐ°Ð»ÑÑ Ð² Ð´ÑÑÐ³Ð¾Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐµ",
        provider_account_identity_unverified: "ÐÐ´ÐµÐ½ÑÐ¸ÑÐ½Ð¾ÑÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð°",
        post_switch_verification_failed: "ÐÐºÐºÐ°ÑÐ½Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ",
        quota_snapshot_stale: "ÐÐ°Ð½Ð½ÑÐµ ÐºÐ²Ð¾ÑÑ ÑÑÑÐ°ÑÐµÐ»Ð¸",
        quota_fetch_disabled: "ÐÑÐ¾Ð²ÐµÑÐºÐ¸ ÐºÐ²Ð¾ÑÑ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ",
        quota_fetch_backoff: "ÐÑÐ¾Ð²ÐµÑÐºÐ¸ ÐºÐ²Ð¾ÑÑ Ð²ÑÐµÐ¼ÐµÐ½Ð½Ð¾ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ñ",
        auth_surface_weakly_verified: "ÐÐµÑÐµÐ·Ð°Ð¿Ð¸ÑÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ ÑÐ»Ð°Ð±Ð¾ Ð¿ÑÐ¾Ð²ÐµÑÐµÐ½Ð°",
        connected_service_restart_requested: "ÐÐ°Ð¿ÑÐ¾ÑÐµÐ½ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐº ÑÐµÐ°Ð½ÑÐ°",
        connected_service_credential_reconnect_required: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÑ ÑÑÐµÑÐ½ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ Ð½ÑÐ¶Ð½Ð¾ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ",
        claude_subscription_missing_claude_code_scope: "ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÑ Claude Ð´Ð»Ñ Claude Code",
        claude_subscription_native_auth_materialization_failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð¸ÑÑ Ð½Ð°ÑÐ¸Ð²Ð½ÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ Claude Code",
        claude_subscription_setup_token_not_supported_for_unified: "ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ Claude ÑÐµÑÐµÐ· OAuth Ð´Ð»Ñ ÑÐµÐ¶Ð¸Ð¼Ð° Unified",
      },
      body: {
        default: "ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        provider_session_state_unavailable_for_resume: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `Review connected accounts, then start fresh under the selected account or continue with the current account. ${agentId} reported: ${reason}.`,
        connected_service_materialization_identity_missing: "Ð ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Ð½ÐµÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾ÑÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°, Ð½ÑÐ¶Ð½Ð¾Ð³Ð¾ Ð´Ð»Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð³Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð¼Ð°ÑÐµÑÐ¸Ð°Ð»Ð¸Ð·Ð¾Ð²Ð°Ð½Ð½Ð¾Ð³Ð¾ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°. ÐÐ°ÑÐ½Ð¸ÑÐµ Ð·Ð°Ð½Ð¾Ð²Ð¾ Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð¼ Ð¸Ð»Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÐµ Ñ ÑÐµÐºÑÑÐ¸Ð¼.",
        resume_reachability_inputs_missing: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `The daemon could not verify ${agentId} resume state because required resume inputs were missing. Reported reason: ${reason}. Start fresh under the selected account or continue with the current account.`,
        metadata_update_failed: "Ð¡ÐµÑÑÐ¸Ñ Ð½Ðµ ÑÐ¼Ð¾Ð³Ð»Ð° ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð²ÑÐ±Ð¾Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¿Ð¾ÑÐ»Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð°ÑÐ¸Ð¸ ÑÐµÑÑÐ¸Ð¸.",
        no_eligible_group_member: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð² ÑÑÐ¾Ð¼ Ð¿ÑÐ»Ðµ Ð½ÐµÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°, Ð¿Ð¾Ð´ÑÐ¾Ð´ÑÑÐµÐ³Ð¾ Ð´Ð»Ñ ÑÐµÐ·ÐµÑÐ²Ð°. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¸ Ð¿ÑÐ¸ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ÑÑÐ¸ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ.",
        recovery_retry_scheduled: "Happier Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð» Ð¿Ð¾Ð²ÑÐ¾Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°. ÐÐ¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ Ð¸Ð»Ð¸ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ.",
        recovery_dead_lettered: "Happier Ð¸ÑÑÐµÑÐ¿Ð°Ð» Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ Ð¿Ð¾Ð²ÑÐ¾ÑÑ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ.",
        runtime_auth_recovery_superseded: "Ð­ÑÐ° Ð¿Ð¾Ð¿ÑÑÐºÐ° Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð·Ð°Ð¼ÐµÐ½ÐµÐ½Ð° Ð±Ð¾Ð»ÐµÐµ Ð½Ð¾Ð²ÑÐ¼ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸ÐµÐ¼ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°. Happier Ð½Ðµ Ð±ÑÐ´ÐµÑ Ð¿Ð¾Ð²ÑÐ¾ÑÑÑÑ ÑÑÑÐ°ÑÐµÐ²ÑÐ¸Ð¹ Ð°ÐºÐºÐ°ÑÐ½Ñ.",
        runtime_auth_generation_stale: "Ð­ÑÐ° Ð¿Ð¾Ð¿ÑÑÐºÐ° Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¾ÑÐ½Ð¾ÑÐ¸ÑÑÑ Ðº ÑÑÐ°ÑÐ¾Ð¼Ñ Ð¿Ð¾ÐºÐ¾Ð»ÐµÐ½Ð¸Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°. ÐÐ¾Ð¶Ð´Ð¸ÑÐµÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ³Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð¸Ð»Ð¸ Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ.",
        hot_apply_unavailable: "Ð­ÑÐ¾Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ Ð² Ð·Ð°Ð¿ÑÑÐµÐ½Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸. Happier Ð´Ð¾Ð¶Ð´ÑÑÑÑ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾Ð³Ð¾ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ° Ð¸Ð»Ð¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ Ð¿Ð¾Ð´ÑÐ¾Ð´ÑÑÐµÐ³Ð¾ Ð¿ÑÑÐ¸ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
        app_server_unavailable: "Ð¡ÐµÑÐ²ÐµÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð±ÑÐ» Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð´Ð»Ñ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ Ð¸Ð»Ð¸ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ, ÐºÐ¾Ð³Ð´Ð° ÑÐµÑÑÐ¸Ñ Ð±ÑÐ´ÐµÑ Ð³Ð¾ÑÐ¾Ð²Ð°.",
        provider_account_adoption_mismatch: "ÐÐ¾ÑÐ»Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¾ÑÑÐ°Ð»ÑÑ Ð² Ð´ÑÑÐ³Ð¾Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐµ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¸Ð»Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ.",
        provider_account_identity_unverified: "Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ½Ð¾ÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°. ÐÐ½ Ð±ÑÐ´ÐµÑ Ð¸Ð·Ð±ÐµÐ³Ð°ÑÑ ÑÐ°Ð·Ð²ÐµÑÐ²Ð»ÐµÐ½Ð¸Ñ Ð½Ð° ÑÐ¾Ñ Ð¶Ðµ Ð°ÐºÐºÐ°ÑÐ½Ñ, Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿Ð¾ÑÐ²Ð¸ÑÑÑ Ð±Ð¾Ð»ÐµÐµ Ð½Ð°Ð´ÑÐ¶Ð½Ð¾Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ.",
        post_switch_verification_failed: "Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ, ÑÑÐ¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¿ÑÐ¸Ð½ÑÐ» Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¸Ð»Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ.",
        quota_snapshot_stale: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐ½Ð¸Ð¼Ð¾Ðº ÐºÐ²Ð¾ÑÑ ÑÐ»Ð¸ÑÐºÐ¾Ð¼ ÑÑÐ°Ñ Ð´Ð»Ñ Ð¿ÑÐ¾Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ. Happier Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸Ñ ÑÐµÐ°ÐºÑÐ¸Ð²Ð½Ð¾Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ, Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿Ð¾ÑÐ²ÑÑÑÑ ÑÐ²ÐµÐ¶Ð¸Ðµ Ð´Ð°Ð½Ð½ÑÐµ ÐºÐ²Ð¾ÑÑ.",
        quota_fetch_disabled: "ÐÑÐ¾Ð²ÐµÑÐºÐ¸ ÐºÐ²Ð¾ÑÑ ÑÐµÐ¹ÑÐ°Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°. Happier Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐµÐ°ÐºÑÐ¸Ð²Ð½Ð¾Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ.",
        quota_fetch_backoff: "ÐÑÐ¾Ð²ÐµÑÐºÐ¸ ÐºÐ²Ð¾ÑÑ Ð²ÑÐµÐ¼ÐµÐ½Ð½Ð¾ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ñ Ð¿Ð¾ÑÐ»Ðµ Ð¾ÑÐ²ÐµÑÐ° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¸Ð»Ð¸ ÑÐµÑÐ¸. Happier Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÐºÐ²Ð¾ÑÑ Ð¿Ð¾Ð·Ð¶Ðµ.",
        auth_surface_weakly_verified: "Happier Ð¿ÑÐ¾Ð²ÐµÑÐ¸Ð», ÑÑÐ¾ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ ÑÐ°Ð¹Ð»Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ Ð±ÑÐ»Ð¸ Ð¿ÐµÑÐµÐ·Ð°Ð¿Ð¸ÑÐ°Ð½Ñ, Ð½Ð¾ ÑÑÐ¾Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð½Ðµ ÑÐ°ÑÐºÑÑÐ²Ð°ÐµÑ ÑÐ¾ÑÐ½ÑÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ½Ð¾ÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.",
        connected_service_restart_requested: "Happier Ð·Ð°Ð¿ÑÐ¾ÑÐ¸Ð» Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐ¹ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐº ÑÐµÐ°Ð½ÑÐ°, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ.",
        connected_service_credential_reconnect_required: "ÐÑÐ±ÑÐ°Ð½Ð½ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÑ ÑÑÐµÑÐ½ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ Ð½ÑÐ¶Ð½Ð¾ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ ÑÑÑ ÑÐµÑÑÐ¸Ñ Ð¼Ð¾Ð¶Ð½Ð¾ Ð±ÑÐ´ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ. ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        claude_subscription_missing_claude_code_scope: "Ð­ÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Claude Ð±ÑÐ» Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½ Ð´Ð¾ Ð²ÑÐ´Ð°ÑÐ¸ Ð¾Ð±Ð»Ð°ÑÑÐµÐ¹ Claude Code. ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÐµÐ³Ð¾, Ð·Ð°ÑÐµÐ¼ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¿ÑÐ»Ð°.",
        claude_subscription_native_auth_materialization_failed: "Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ ÑÐ¾Ð·Ð´Ð°ÑÑ ÑÐ°Ð¹Ð» Ð½Ð°ÑÐ¸Ð²Ð½ÑÑ ÑÑÐµÑÐ½ÑÑ Ð´Ð°Ð½Ð½ÑÑ Claude Code Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ. ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¸Ð»Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° Ð¿ÑÐ»Ð°.",
        claude_subscription_setup_token_not_supported_for_unified: "Ð ÐµÐ¶Ð¸Ð¼ Claude Unified Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ CLI Claude Ñ Ð½Ð°ÑÐ¸Ð²Ð½ÑÐ¼Ð¸ ÑÑÐµÑÐ½ÑÐ¼Ð¸ Ð´Ð°Ð½Ð½ÑÐ¼Ð¸ OAuth. ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÑÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ ÑÐµÑÐµÐ· OAuth Ð²Ð¼ÐµÑÑÐ¾ ÑÐ¾ÐºÐµÐ½Ð° Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸.",
      },
      actions: {
        viewLatestFork: "ÐÑÐºÑÑÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð²ÐµÑÐºÑ",
        viewNativeFork: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÐ¸Ð²Ð½ÑÑ Ð²ÐµÑÐºÑ",
      },
    },
    reconnect: {
      identityMismatchTitle: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ?",
      identityMismatchBody:
        "ÐÐ¾Ð²ÑÐµ ÑÑÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð¿ÑÐ¸Ð½Ð°Ð´Ð»ÐµÐ¶Ð°Ñ Ð´ÑÑÐ³Ð¾Ð¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°. ÐÐ¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ ÑÐ¾Ñ Ð¶Ðµ ID Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¸ Ð·Ð°Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ.",
      identityMismatchConfirm: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ",
      targetMismatch: "Ð­ÑÐ¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð²ÐµÑÐ½ÑÐ»Ð¾ ÑÑÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð´Ð»Ñ Ð´ÑÑÐ³Ð¾Ð³Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ. ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð·Ð°Ð½Ð¾Ð²Ð¾ Ð¸Ð· ÑÐµÐ»ÐµÐ²Ð¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ.",
    },
    detail: {
      unknownService: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½ÑÐ¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¹ ÑÐµÑÐ²Ð¸Ñ.",
      actionsGroupTitle: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
      actions: {
        setDefault: "Ð¡Ð´ÐµÐ»Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        unsetDefault: "Ð¡Ð½ÑÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        editLabel: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¼ÐµÑÐºÑ",
        reconnect: "ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ",
        replaceToken: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ¾ÐºÐµÐ½",
        openAccount: "ÐÑÐºÑÑÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ",
      },
      segments: {
        accounts: "ÐÐºÐºÐ°ÑÐ½ÑÑ",
        pools: "ÐÑÐ»Ñ",
      },
      setDefaultProfileTitle: "ÐÐ°Ð·Ð½Ð°ÑÐ¸ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      setDefaultProfileSubtitleDefault: ({ profileId }: { profileId: string }) =>
        `ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ: ${profileId}`,
      setDefaultProfileSubtitleChoose:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð±ÑÐ´ÐµÑ Ð²ÑÐ±ÑÐ°Ð½ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      setProfileLabelTitle: "ÐÐ°Ð´Ð°ÑÑ Ð¼ÐµÑÐºÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
      setProfileLabelSubtitle:
        "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð°Ñ Ð¼ÐµÑÐºÐ°, Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÐ¼Ð°Ñ Ð² ÑÐ¿Ð¸ÑÐºÐ°Ñ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
      addOauthProfileTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ OAuth",
      addOauthProfileSubtitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
      addOauthProfileDeviceTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÑÐµÐ· Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
      addOauthProfileDeviceSubtitle: "Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ Ð´Ð»Ñ web/ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÑ ÑÑÐµÐ´",
      addOauthProfilePasteTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÑÐµÐ· Ð²ÑÑÐ°Ð²ÐºÑ ÑÐµÐ´Ð¸ÑÐµÐºÑÐ°",
      signInWithGoogle: 'ÐÐ¾Ð¹ÑÐ¸ ÑÐµÑÐµÐ· Google',
      addOauthProfilePasteSubtitle: "Ð ÑÑÐ½Ð¾Ð¹ Ð¿Ð¾ÑÐ¾Ðº ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ/Ð²ÑÑÐ°Ð²ÐºÐ¸ URL ÑÐµÐ´Ð¸ÑÐµÐºÑÐ°",
      addOauthProfileBrowserTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÑÐµÐ· Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð±ÑÐ°ÑÐ·ÐµÑ",
      addOauthProfileBrowserSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð±ÑÐ°ÑÐ·ÐµÑ, ÐµÑÐ»Ð¸ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
      connectApiKeyTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÑÐµÐ· API-ÐºÐ»ÑÑ",
      connectApiKeySubtitle: "ÐÑÑÐ°Ð²ÑÑÐµ API-ÐºÐ»ÑÑ Anthropic",
      connectSetupTokenTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ setup-token",
      connectSetupTokenSubtitle: "ÐÑÑÐ°Ð²ÑÑÐµ setup-token Claude (Ð¸Ð· claude setup-token)",
      connectAccessTokenTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐ¾ÐºÐµÐ½ Ð´Ð¾ÑÑÑÐ¿Ð°",
      connectAccessTokenSubtitle: "ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÐµÑÑÐ¾Ð½Ð°Ð»ÑÐ½ÑÐ¹ ÑÐ¾ÐºÐµÐ½ Ð´Ð¾ÑÑÑÐ¿Ð° GitHub",
      openGithubTokenTemplateTitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÐ¾ÐºÐµÐ½ GitHub",
      openGithubTokenTemplateSubtitle: "ÐÑÐºÑÑÑÑ GitHub Ñ ÑÐ¶Ðµ Ð·Ð°Ð¿Ð¾Ð»Ð½ÐµÐ½Ð½ÑÐ¼Ð¸ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸ÑÐ¼Ð¸, Ð½ÑÐ¶Ð½ÑÐ¼Ð¸ Happier",
      disconnectConfirmBody: ({ service, profileId }: { service: string; profileId: string }) =>
        `ÐÑÐºÐ»ÑÑÐ¸ÑÑ ${service} (${profileId})?`,
      disconnectGroupCleanupConfirmBody: ({ service, profileId, groups }: { service: string; profileId: string; groups: string }) =>
        `ÐÑÐºÐ»ÑÑÐ¸ÑÑ ${service} (${profileId}) Ð¸ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð¸Ð· ${groups}?`,
      prompts: {
        profileIdTitle: "ID Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
        profileIdBody: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÐºÐ¾ÑÐ¾ÑÐºÑÑ Ð¼ÐµÑÐºÑ, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ work, personal, alt.",
        profileIdPlaceholder: "rabota",
        apiKeyTitle: "API-ÐºÐ»ÑÑ",
        apiKeyBody: "ÐÑÑÐ°Ð²ÑÑÐµ Ð²Ð°Ñ API-ÐºÐ»ÑÑ Anthropic.",
        apiKeyPlaceholder: "Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, sk-ant-â¦",
        setupTokenTitle: "Ð¢Ð¾ÐºÐµÐ½ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸",
        setupTokenBody: "ÐÑÑÐ°Ð²ÑÑÐµ Ð²Ð°Ñ setup-token Claude (Ð¸Ð· claude setup-token).",
        setupTokenPlaceholder: "Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, sk-ant-oat01-â¦",
        accessTokenTitle: "Ð¢Ð¾ÐºÐµÐ½ Ð´Ð¾ÑÑÑÐ¿Ð°",
        accessTokenBody: "ÐÑÑÐ°Ð²ÑÑÐµ Ð²Ð°Ñ Ð¿ÐµÑÑÐ¾Ð½Ð°Ð»ÑÐ½ÑÐ¹ ÑÐ¾ÐºÐµÐ½ Ð´Ð¾ÑÑÑÐ¿Ð° GitHub. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ fine-grained token Ñ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸ÑÐ¼Ð¸ Contents, Pull requests Ð¸ Administration Ð½Ð° ÑÑÐµÐ½Ð¸Ðµ Ð¸ Ð·Ð°Ð¿Ð¸ÑÑ, ÑÑÐ¾Ð±Ñ ÑÐ°Ð±Ð¾ÑÐ°Ð»Ð¸ PR Ð¸ Ð¿ÑÐ±Ð»Ð¸ÐºÐ°ÑÐ¸Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸ÐµÐ².",
        accessTokenPlaceholder: "github_pat_â¦",
        profileLabelTitle: "ÐÐµÑÐºÐ° Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
        profileLabelBody: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾. ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑÑÑ Ð² ÑÐ¿Ð¸ÑÐºÐ°Ñ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
        profileLabelPlaceholder: "Ð Ð°Ð±Ð¾ÑÐ¸Ð¹ Ð°ÐºÐºÐ°ÑÐ½Ñ",
      },
      alerts: {
        invalidProfileIdTitle: "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ ID Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
        invalidProfileIdBody:
          "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð±ÑÐºÐ²Ñ, ÑÐ¸ÑÑÑ, Ð´ÐµÑÐ¸Ñ Ð¸Ð»Ð¸ Ð¿Ð¾Ð´ÑÑÑÐºÐ¸Ð²Ð°Ð½Ð¸Ðµ (Ð¼Ð°ÐºÑ. 64).",
        unknownProfileTitle: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½ÑÐ¹ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
        unknownProfileBody: ({ profileId, service }: { profileId: string; service: string }) =>
          `ÐÑÐ¾ÑÐ¸Ð»Ñ Â«${profileId}Â» Ð½Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ Ð´Ð»Ñ ${service}.`,
        failedToOpenTokenSetupUrl: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐ¾ÐºÐµÐ½Ð° GitHub.",
      },
      errors: {
        credentialReferencedByGroup: "Ð­ÑÐ° ÑÑÐµÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð²ÑÐµ ÐµÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð¿ÑÐ»Ð¾Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð². Ð£Ð´Ð°Ð»Ð¸ÑÐµ ÐµÐµ Ð¸Ð· Ð¿ÑÐ»Ð° Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        credentialNotFound: "Ð­ÑÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð°Ñ ÑÑÐµÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ ÑÐ¶Ðµ ÑÐ´Ð°Ð»ÐµÐ½Ð°.",
        serviceUnsupportedServer: 'Ð­ÑÐ¾Ñ ÑÐµÑÑÐ°Ð½ÑÐ»ÑÑÐ¾Ñ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð´Ð°Ð½Ð½ÑÐ¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¹ ÑÐµÑÐ²Ð¸Ñ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÑÑÐ°Ð½ÑÐ»ÑÑÐ¾Ñ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÐµÐ³Ð¾.',
        credentialRequestFailed: "ÐÐ°Ð¿ÑÐ¾Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð¾Ð¹ ÑÑÐµÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸ Ð½Ðµ ÑÐ´Ð°Ð»ÑÑ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        groupRequestFailed: "ÐÐ°Ð¿ÑÐ¾Ñ Ð¿ÑÐ»Ð° Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð½Ðµ ÑÐ´Ð°Ð»ÑÑ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        generationConflict: "Ð­ÑÐ¾Ñ Ð¿ÑÐ» Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»ÑÑ Ð´Ð¾ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        groupNotFound: "Ð­ÑÐ¾Ñ Ð¿ÑÐ» Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        memberNotFound: "Ð­ÑÐ° ÑÑÐµÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÐ²Ð»ÑÐµÑÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¾Ð¼ Ð¿ÑÐ»Ð°. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        profileNotFound: "Ð­ÑÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð°Ñ ÑÑÐµÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        fallbackDisabled: "Ð ÑÑÐ½Ð¾Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¿ÑÐ»Ð° Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¾ ÑÑÐ¸Ð¼ ÑÐµÑÐ²ÐµÑÐ¾Ð¼.",
        requestFailed: "ÐÐ°Ð¿ÑÐ¾Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ° Ð½Ðµ ÑÐ´Ð°Ð»ÑÑ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        runtimeCooldown: ({ reset }: { reset: string }) =>
          `Ð­ÑÐ° ÑÑÐµÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸ Ð´Ð¾ ${reset}.`,
        runtimeCooldownWithoutReset: "Ð­ÑÐ° ÑÑÐµÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð²ÑÐµÐ¼ÐµÐ½Ð½Ð¾ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸.",
        runtimeCooldownOverrideTitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° ÑÑÐµÑÐ½ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸?",
        runtimeCooldownOverrideBody: ({ reset }: { reset: string }) =>
          `Ð­ÑÐ° ÑÑÐµÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸ Ð´Ð¾ ${reset}. ÐÑÐµ ÑÐ°Ð²Ð½Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° Ð½ÐµÐµ?`,
        runtimeCooldownOverrideBodyWithoutReset: "Ð­ÑÐ° ÑÑÐµÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð²ÑÐµÐ¼ÐµÐ½Ð½Ð¾ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸. ÐÑÐµ ÑÐ°Ð²Ð½Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° Ð½ÐµÐµ?",
        runtimeCooldownOverrideConfirm: "ÐÑÐµ ÑÐ°Ð²Ð½Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ",
        disconnectGroupCleanupRetryTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¸Ð· Ð¿ÑÐ»Ð¾Ð²?",
        disconnectGroupCleanupRetryBody: ({ service, profileId }: { service: string; profileId: string }) =>
          `${service} (${profileId}) Ð²ÑÐµ ÐµÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð¿ÑÐ»Ð¾Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð². Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¸Ð· Ð¿ÑÐ»Ð¾Ð² Ð¸ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ?`,
        disconnectGroupCleanupRetryConfirm: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¸ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ",
      },
      profiles: {
        empty: "ÐÑÐ¾ÑÐ¸Ð»ÐµÐ¹ Ð¿Ð¾ÐºÐ° Ð½ÐµÑ.",
        connected: "ÐÐ¾Ð´ÐºÐ»ÑÑÑÐ½",
        defaultBadge: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        needsReauth: "ÐÑÐ¶Ð½Ð° Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð°Ñ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
        refreshing: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
        refreshFailedRetryable: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ; Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸Ð¼ Ð¿Ð¾Ð¿ÑÑÐºÑ",
      },
      groups: {
        title: "ÐÑÐ»Ñ",
        empty: "ÐÑÐ»Ð¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ.",
        activeMember: ({ member }: { member: string }) => `ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ ${member}`,
        memberIdentity: ({ label, id }: { label: string; id: string }) => `${label} (${id})`,
        enabledMembers: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} Ð²ÐºÐ»ÑÑÐµÐ½Ð¾`,
        autoFallbackEnabled: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ð¹ ÑÐµÐ·ÐµÑÐ² Ð²ÐºÐ»ÑÑÐµÐ½",
        autoFallbackDisabled: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ð¹ ÑÐµÐ·ÐµÑÐ² Ð²ÑÐºÐ»ÑÑÐµÐ½",
        strategyPriority: "ÐÐ¾ÑÑÐ´Ð¾Ðº Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑÐ°",
        strategyLeastLimited: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð½Ð°Ð¸Ð¼ÐµÐ½ÐµÐµ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð½ÑÐ¹",
        strategyExpiryFirst: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð¸ÑÑÐµÐºÐ°ÑÑÐ°Ñ ÐºÐ²Ð¾ÑÐ°",
        strategyPerSessionSoftmax: "ÐÐ° ÑÐµÑÑÐ¸Ñ (Ð²Ð·Ð²ÐµÑÐµÐ½Ð½ÑÐ¹ ÑÐ»ÑÑÐ°Ð¹Ð½ÑÐ¹)",
        strategyPerSessionUniform: "На сессию (случайный)",
        strategyManual: "Ð ÑÑÐ½Ð¾Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ",
        priority: ({ priority }: { priority: string }) => `ÐÑÐ¸Ð¾ÑÐ¸ÑÐµÑ ${priority}`,
        statusReady: "ÐÐ¾ÑÐ¾Ð²Ð¾",
        statusExhausted: "ÐÑÑÐµÑÐ¿Ð°Ð½Ð¾",
        statusNeedsMembers: "ÐÑÐ¶Ð½Ñ Ð²ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¸",
        cooldown: ({ time }: { time: string }) => `ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð´Ð¾ ${time}`,
        memberActive: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÑÐ°ÑÑÐ½Ð¸Ðº",
        memberEnabled: "ÐÐºÐ»ÑÑÐµÐ½",
        memberDisabled: "ÐÑÐºÐ»ÑÑÐµÐ½",
        memberPriority: ({ priority }: { priority: number }) => `ÐÑÐ¸Ð¾ÑÐ¸ÑÐµÑ ${priority}`,
        memberExhaustedUntil: ({ time }: { time: string }) => `ÐÑÑÐµÑÐ¿Ð°Ð½Ð¾ Ð´Ð¾ ${time}`,
        memberQuotaExhaustedUntil: ({ time }: { time: string }) => `ÐÐ³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¸Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð´Ð¾ ${time}`,
        memberRateLimitedUntil: ({ time }: { time: string }) => `ÐÐ³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¸Ðµ ÑÐ°ÑÑÐ¾ÑÑ Ð´Ð¾ ${time}`,
        memberCapacityLimitedUntil: ({ time }: { time: string }) => `ÐÐ³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¸Ðµ ÑÐ¼ÐºÐ¾ÑÑÐ¸ Ð´Ð¾ ${time}`,
        memberAuthInvalidUntil: ({ time }: { time: string }) => `ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð½ÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½Ð° Ð´Ð¾ ${time}`,
        memberPlanUnavailableUntil: ({ time }: { time: string }) => `Ð¢Ð°ÑÐ¸Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð´Ð¾ ${time}`,
        memberValidationBlockedUntil: ({ time }: { time: string }) => `ÐÑÐ¾Ð²ÐµÑÐºÐ° Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð° Ð´Ð¾ ${time}`,
        memberLastFailure: ({ reason }: { reason: string }) => `ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¿ÑÐ¾Ð±Ð»ÐµÐ¼Ð°: ${reason}`,
        memberAutoDisabledModelNotEntitled: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸: Ð²ÑÐ±ÑÐ°Ð½Ð½Ð°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°",
        warningNoEnabledMembers: "ÐÐµÑ Ð²ÐºÐ»ÑÑÐµÐ½Ð½ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¾Ð², Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð´Ð»Ñ ÑÐµÐ·ÐµÑÐ²Ð°.",
        warningNoFallbackMember: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¸Ð»Ð¸ Ð²ÐºÐ»ÑÑÐ¸ÑÐµ ÐµÑÐµ Ð¾Ð´Ð½Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ð¹ ÑÐµÐ·ÐµÑÐ² ÑÐ¼Ð¾Ð¶ÐµÑ Ð¼ÐµÐ½ÑÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÑ.",
      },
      groupActions: {
        title: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿ÑÐ»Ð°",
        createTitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð¿ÑÐ»",
        createSubtitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÐ·ÐµÑÐ²Ð½ÑÐ¹ Ð¿ÑÐ» Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°.",
        groupIdTitle: "ID Ð¿ÑÐ»Ð°",
        groupIdBody: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÐºÐ¾ÑÐ¾ÑÐºÐ¸Ð¹ ID Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ»Ð° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°.",
        groupIdPlaceholder: "pul-komandy",
        invalidGroupIdTitle: "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ ID Ð¿ÑÐ»Ð°",
        invalidGroupIdBody: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð±ÑÐºÐ²Ñ, ÑÐ¸ÑÑÑ, ÑÐ¾ÑÐºÑ, Ð´ÐµÑÐ¸Ñ Ð¸Ð»Ð¸ Ð¿Ð¾Ð´ÑÐµÑÐºÐ¸Ð²Ð°Ð½Ð¸Ðµ (Ð¼Ð°ÐºÑ. 64).",
        displayNameTitle: "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÐ¼Ð¾Ðµ Ð¸Ð¼Ñ Ð¿ÑÐ»Ð°",
        displayNameBody: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾. ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑÑÑ Ð² Ð²ÑÐ±Ð¾ÑÐµ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ.",
        displayNamePlaceholder: "ÐÑÐ» ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
        editTitle: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÐ¼Ð¾Ðµ Ð¸Ð¼Ñ",
        deleteTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿ÑÐ»",
        deleteConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿ÑÐ»",
        deleteConfirmBody: ({ group }: { group: string }) => `Ð£Ð´Ð°Ð»Ð¸ÑÑ "${group}"? Ð¡ÐµÐ°Ð½ÑÐ°Ð¼, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑÐ¸Ð¼ ÑÑÐ¾Ñ Ð¿ÑÐ», Ð¿Ð¾Ð½Ð°Ð´Ð¾Ð±Ð¸ÑÑÑ Ð´ÑÑÐ³Ð¾Ð¹ Ð²ÑÐ±Ð¾Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.`,
        enableFallback: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ð¹ ÑÐµÐ·ÐµÑÐ²",
        disableFallback: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ð¹ ÑÐµÐ·ÐµÑÐ²",
        accountFallbackDisabled: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ð¹ ÑÐµÐ·ÐµÑÐ² Ð²ÑÐºÐ»ÑÑÐµÐ½ ÑÑÐ¸Ð¼ ÑÐµÑÐ²ÐµÑÐ¾Ð¼.",
        runtimeFallbackUnsupported: "Ð­ÑÐ¾Ñ ÑÐµÑÐ²Ð¸Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð´Ð»Ñ ÑÐµÐ·ÐµÑÐ²Ð½Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð²Ð¾ Ð²ÑÐµÐ¼Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ.",
        useManualStrategy: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐ½Ð¾Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ",
        usePriorityStrategy: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ÑÑÐ´Ð¾Ðº Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑÐ°",
        addMember: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
        addMemberSubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð² ÑÑÐ¾Ñ Ð¿ÑÐ».",
        noProfilesAvailable: "ÐÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ð¸ ÑÐ¶Ðµ ÑÐ²Ð»ÑÑÑÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°Ð¼Ð¸.",
        memberProfileTitle: "ÐÑÐ¾ÑÐ¸Ð»Ñ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
        memberProfileBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ID Ð¿ÑÐ¾ÑÐ¸Ð»Ñ, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð½ÑÐ¶Ð½Ð¾ Ð´Ð¾Ð±Ð°Ð²Ð¸ÑÑ Ð² ÑÑÐ¾Ñ Ð¿ÑÐ».",
        makeActive: "Ð¡Ð´ÐµÐ»Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¼",
        activeMember: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÑÐ°ÑÑÐ½Ð¸Ðº",
        enableMember: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
        disableMember: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
        editPriority: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑ",
        priorityTitle: "ÐÑÐ¸Ð¾ÑÐ¸ÑÐµÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
        priorityBody: "ÐÐµÐ½ÑÑÐ¸Ðµ ÑÐ¸ÑÐ»Ð° Ð¿ÑÐ¾Ð±ÑÑÑÑÑ Ð¿ÐµÑÐ²ÑÐ¼Ð¸.",
        invalidPriorityTitle: "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑ",
        invalidPriorityBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐµÐ»Ð¾Ðµ ÑÐ¸ÑÐ»Ð¾.",
        removeMember: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
        removeMemberConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
        removeMemberConfirmBody: ({ profileId }: { profileId: string }) => `Ð£Ð´Ð°Ð»Ð¸ÑÑ "${profileId}" Ð¸Ð· ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ»Ð°?`,
        removeMembersConfirmBody: ({ count, members }: { count: number; members: string }) => `Ð£Ð´Ð°Ð»Ð¸ÑÑ ${count === 1 ? "ÑÑÐ¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°" : `ÑÑÐ¸Ñ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¾Ð² (${count})`} Ð¸Ð· ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ»Ð°?\n\n${members}`,
        manageMembersTitle: 'Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°Ð¼Ð¸',
        manageMembersSubtitle: ({ count, total }: { count: number; total: number }) => `${count} Ð¸Ð· ${total} Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð²`,
        searchMembersPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¹",
        membersTitle: "Ð£ÑÐ°ÑÑÐ½Ð¸ÐºÐ¸",
        membersSubtitle: "ÐÑÐ¼ÐµÑÑÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ð¸, ÐºÐ¾ÑÐ¾ÑÑÐµ Ð½ÑÐ¶Ð½Ð¾ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð² ÑÑÐ¾Ñ Ð¿ÑÐ».",
      },
      groupDetail: {
        routeTitle: "ÐÑÐ»",
        nameTitle: "ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð¿ÑÐ»Ð°",
        namePromptBody: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¸Ð¼Ñ, ÐºÐ¾ÑÐ¾ÑÐ¾Ðµ Ð±ÑÐ´ÐµÑ Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð¾ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ Ð¸ Ð²ÑÐ±Ð¾ÑÐµ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸.",
        groupIdTitle: "ID Ð¿ÑÐ»Ð°",
        membersTitle: "Ð£ÑÐ°ÑÑÐ½Ð¸ÐºÐ¸",
        membersSubtitle: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} Ð²ÐºÐ»ÑÑÐµÐ½Ð¾`,
        optionsTitle: "ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ",
        autoSwitchTitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ð¹ ÑÐµÐ·ÐµÑÐ²",
        claudeCodeAutoContinueAtUsageLimitTitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Claude Ð¶Ð´Ð°ÑÑ ÑÐ±ÑÐ¾ÑÐ° Ð»Ð¸Ð¼Ð¸ÑÐ°",
        claudeCodeAutoContinueAtUsageLimitSubtitle: "Ð Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸ÑÑ Claude Ð¶Ð´ÑÑ ÑÐ±ÑÐ¾ÑÐ° Ð»Ð¸Ð¼Ð¸ÑÐ° Ð¸ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÐµÑ ÑÐ°Ð±Ð¾ÑÑ. ÐÑÐºÐ»ÑÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸ÐµÐ¼ ÑÐ¿ÑÐ°Ð²Ð»ÑÐ» Happier.",
        autoQuotaResetTitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ±ÑÐ¾ÑÑ ÐºÐ²Ð¾ÑÑ",
        autoQuotaResetSubtitle: "Ð Ð°ÑÑÐ¾Ð´ÑÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¹ ÑÐ±ÑÐ¾Ñ, ÑÐ¾Ð»ÑÐºÐ¾ ÐºÐ¾Ð³Ð´Ð° Ð½Ð¸ Ð¾Ð´Ð¸Ð½ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¿ÑÐ»Ð° Ð½Ðµ Ð³Ð¾ÑÐ¾Ð² Ð¸ Ð¸ÑÑÐµÑÐ¿Ð°Ð½Ð½ÑÑ ÐºÐ²Ð¾ÑÑ Ð¼Ð¾Ð¶Ð½Ð¾ ÑÐ±ÑÐ¾ÑÐ¸ÑÑ. ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¾.",
        autoDisablePlanInvalidTitle: "ÐÑÐºÐ»ÑÑÐ°ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÑ, ÐºÐ¾ÑÐ¾ÑÑÐ¼ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ",
        autoDisablePlanInvalidSubtitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð¾ÑÐºÐ»ÑÑÐ°ÐµÑ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð² Ð¿ÑÐ»Ðµ, ÐµÑÐ»Ð¸ ÐµÐ³Ð¾ ÑÐ°ÑÐ¸Ñ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ. ÐÐºÐºÐ°ÑÐ½Ñ Ð¼Ð¾Ð¶Ð½Ð¾ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð²ÑÑÑÐ½ÑÑ. ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¾.",
        autoSwitchEnabledSubtitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ°ÑÑÑÑ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°, ÐºÐ¾Ð³Ð´Ð° Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð½ÑÐ¶Ð½Ð¾ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ.",
        autoSwitchDisabledSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°, Ð¿Ð¾ÐºÐ° Ð²Ñ Ð½Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÐµ ÐµÐ³Ð¾ Ð²ÑÑÑÐ½ÑÑ.",
        strategyTitle: "Ð¡ÑÑÐ°ÑÐµÐ³Ð¸Ñ Ð²ÑÐ±Ð¾ÑÐ°",
        strategyPriorityTitle: "ÐÐ¾ÑÑÐ´Ð¾Ðº Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑÐ°",
        strategyPrioritySubtitle: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð¿ÑÐ¾Ð±Ð¾Ð²Ð°ÑÑ Ð¼ÐµÐ½ÑÑÐ¸Ðµ Ð½Ð¾Ð¼ÐµÑÐ° Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑÐ°.",
        strategyLeastLimitedTitle: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð¼ÐµÐ½ÐµÐµ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð½ÑÐ¹",
        strategyLeastLimitedSubtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° Ñ Ð½Ð°Ð¸Ð±Ð¾Ð»ÑÑÐµÐ¹ Ð¿ÑÐ¸Ð³Ð¾Ð´Ð½Ð¾Ð¹ ÐºÐ²Ð¾ÑÐ¾Ð¹.",
        strategyExpiryFirstSubtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ ÐºÐ²Ð¾ÑÑ Ñ Ð±Ð»Ð¸Ð¶Ð°Ð¹ÑÐ¸Ð¼ ÑÐ±ÑÐ¾ÑÐ¾Ð¼ Ð¸Ð»Ð¸ Ð¾ÐºÐ¾Ð½ÑÐ°Ð½Ð¸ÐµÐ¼, ÑÐ¾ÑÑÐ°Ð½ÑÑ Ð´Ð¾ÑÑÐ°ÑÐ¾ÑÐ½ÑÐ¹ Ð·Ð°Ð¿Ð°Ñ.",
        strategyPerSessionSoftmaxTitle: "ÐÐ° ÑÐµÑÑÐ¸Ñ (Ð²Ð·Ð²ÐµÑÐµÐ½Ð½ÑÐ¹ ÑÐ»ÑÑÐ°Ð¹Ð½ÑÐ¹)",
        strategyPerSessionSoftmaxSubtitle: "ÐÐ°Ð¶Ð´Ð°Ñ Ð½Ð¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ ÑÐ»ÑÑÐ°Ð¹Ð½Ð¾ Ð²ÑÐ±Ð¸ÑÐ°ÐµÑ ÑÐ²Ð¾Ð¹ Ð°ÐºÐºÐ°ÑÐ½Ñ, Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ñ Ð±Ð¾Ð»ÑÑÐ¸Ð¼ Ð¾ÑÑÐ°ÑÐºÐ¾Ð¼ ÐºÐ²Ð¾ÑÑ.",
        strategyPerSessionUniformTitle: "На сессию (случайный)",
        strategyPerSessionUniformSubtitle: "Каждая новая сессия случайно и равномерно выбирает свой аккаунт среди доступных, независимо от квоты.",
        softmaxTemperatureTitle: "Ð¢ÐµÐ¼Ð¿ÐµÑÐ°ÑÑÑÐ° (Ï)",
        softmaxTemperatureSubtitle: ({ value }: { value: string }) => `Ï = ${value}. ÐÑÑÐµ â ÑÐµÑÑÐ¸Ð¸ ÑÐ°ÑÐ¿ÑÐµÐ´ÐµÐ»ÑÑÑÑÑ ÑÐ°Ð²Ð½Ð¾Ð¼ÐµÑÐ½ÐµÐµ; Ð½Ð¸Ð¶Ðµ â Ð¿ÑÐµÐ´Ð¿Ð¾ÑÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ñ Ð½Ð°Ð¸Ð±Ð¾Ð»ÑÑÐ¸Ð¼ Ð¾ÑÑÐ°ÑÐºÐ¾Ð¼ ÐºÐ²Ð¾ÑÑ.`,
        softmaxTemperaturePromptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐµÐ¼Ð¿ÐµÑÐ°ÑÑÑÑ Ð¾Ñ 0,25 Ð´Ð¾ 10. ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ 1,5; ÑÐ¾ÑÐ¾ÑÐ¾ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ 1â3.",
        softmaxOffsetTitle: "Ð¡Ð¼ÐµÑÐµÐ½Ð¸Ðµ (Î´)",
        softmaxOffsetSubtitle: ({ value }: { value: string }) => `Î´ = ${value} Ð¿.Ð¿. ÐÐµ Ð´Ð°ÑÑ ÑÐ²ÐµÐ¶ÐµÐ¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð·Ð°Ð±Ð¸ÑÐ°ÑÑ ÐºÐ°Ð¶Ð´ÑÑ ÑÐµÑÑÐ¸Ñ.`,
        softmaxOffsetPromptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¼ÐµÑÐµÐ½Ð¸Ðµ Ð² Ð¿ÑÐ¾ÑÐµÐ½ÑÐ½ÑÑ Ð¿ÑÐ½ÐºÑÐ°Ñ Ð¾Ñ 0,1 Ð´Ð¾ 100. ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ 10; ÑÐ¾ÑÐ¾ÑÐ¾ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ 5â20.",
        invalidSoftmaxValueTitle: "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ",
        invalidSoftmaxTemperatureBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0,25 Ð´Ð¾ 10.",
        invalidSoftmaxOffsetBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0,1 Ð´Ð¾ 100.",
        softmaxFormulaTitle: "ÐÐ°Ðº Ð²Ð·Ð²ÐµÑÐ¸Ð²Ð°ÑÑÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÑ",
        softmaxFormulaBody: "w = (sâ² / (100 â sâ² + Î´))^(1/Ï), Ð³Ð´Ðµ sâ² = Ð¾ÑÑÐ°ÑÐ¾Ðº % / (1 + ÑÐµÐ·ÐµÑÐ²Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ).",
        strategyManualTitle: "Ð ÑÑÐ½Ð¾Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ",
        strategyManualSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°, Ð¿Ð¾ÐºÐ° Ð¾Ð½ Ð½Ðµ Ð±ÑÐ´ÐµÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½ Ð²ÑÑÑÐ½ÑÑ.",
        softSwitchThresholdTitle: "ÐÐ¾ÑÐ¾Ð³ Ð¼ÑÐ³ÐºÐ¾Ð³Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
        softSwitchThresholdSubtitle: ({ percent }: { percent: string }) => `ÐÐµÑÐµÐºÐ»ÑÑÐ°ÑÑÑÑ Ð½Ð¸Ð¶Ðµ ${percent}% Ð¾ÑÑÐ°ÑÐºÐ°, ÐµÑÐ»Ð¸ Ð² ÑÑÐ¾Ð¼ Ð¿ÑÐ»Ðµ ÐµÑÑÑ Ð´ÑÑÐ³Ð¾Ð¹ ÑÑÐ°ÑÑÐ½Ð¸Ðº Ñ Ð±Ð¾Ð»ÐµÐµ ÑÐ²ÐµÐ¶ÐµÐ¹ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾Ð¹ ÐºÐ²Ð¾ÑÐ¾Ð¹.`,
        softSwitchThresholdPromptTitle: "ÐÐ¾ÑÐ¾Ð³ Ð¼ÑÐ³ÐºÐ¾Ð³Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
        softSwitchThresholdPromptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿ÑÐ¾ÑÐµÐ½Ñ Ð¾ÑÑÐ°ÑÐºÐ°, Ð¿ÑÐ¸ ÐºÐ¾ÑÐ¾ÑÐ¾Ð¼ Happier Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐµÑÑÑ Ð±Ð¾Ð»ÐµÐµ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° Ð² ÑÑÐ¾Ð¼ Ð¿ÑÐ»Ðµ Ð¸Ð· Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¸Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð². ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ 0, ÑÑÐ¾Ð±Ñ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ Ð¿ÑÐµÐ´ÑÐ¿ÑÐµÐ´Ð¸ÑÐµÐ»ÑÐ½Ð¾Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ.",
        invalidSoftSwitchThresholdTitle: "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ Ð¿Ð¾ÑÐ¾Ð³",
        invalidSoftSwitchThresholdBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 100.",
        staleProbeTitle: "ÐÑÐ¾Ð²ÐµÑÑÑÑ ÑÑÑÐ°ÑÐµÐ²ÑÑÑ ÐºÐ²Ð¾ÑÑ ÑÐµÑÐµÐ·",
        staleProbeSubtitle: ({ minutes }: { minutes: string }) => `ÐÑÐ¾Ð²ÐµÑÑÑÑ ÑÐ½Ð¾Ð²Ð°, ÐºÐ¾Ð³Ð´Ð° Ð´Ð°Ð½Ð½ÑÐµ ÐºÐ²Ð¾ÑÑ ÑÑÐ°ÑÑÐµ ${minutes} Ð¼Ð¸Ð½.`,
        staleProbePromptTitle: "ÐÑÐ¾Ð²ÐµÑÑÑÑ ÑÑÑÐ°ÑÐµÐ²ÑÑÑ ÐºÐ²Ð¾ÑÑ ÑÐµÑÐµÐ·",
        staleProbePromptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ, ÑÐºÐ¾Ð»ÑÐºÐ¾ Ð¼Ð¸Ð½ÑÑ Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð´Ð°Ð½Ð½ÑÐµ ÐºÐ²Ð¾ÑÑ, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ Happier Ð¿ÑÐ¾Ð²ÐµÑÐ¸Ñ Ð¸Ñ ÑÐ½Ð¾Ð²Ð°.",
        invalidStaleProbeTitle: "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ Ð¸Ð½ÑÐµÑÐ²Ð°Ð» Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸",
        invalidStaleProbeBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð½Ðµ Ð¼ÐµÐ½ÐµÐµ 1 Ð¼Ð¸Ð½ÑÑÑ.",
        switchBudgetTitle: "ÐÐ¸Ð¼Ð¸ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¾Ð³Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
        switchBudgetSubtitle: ({ perTurn, perHour }: { perTurn: string; perHour: string }) => `ÐÐ¾ ${perTurn} Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ñ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ð¹ Ð·Ð° ÑÐ¾Ð´ Ð¸ ${perHour} Ð·Ð° ÑÐ°Ñ ÑÐµÑÑÐ¸Ð¸.`,
        recoveryModeTitle: "Ð ÐµÐ¶Ð¸Ð¼ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
        recoveryModeOffSubtitle: "ÐÐµ Ð²Ð¾ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÑÑ ÑÑÐ¾Ñ Ð¿ÑÐ» Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸.",
        recoveryModeWaitUntilResetSubtitle: "ÐÐ¾Ð¶Ð´Ð°ÑÑÑÑ ÑÐ±ÑÐ¾ÑÐ° Ð»Ð¸Ð¼Ð¸ÑÐ°, Ð·Ð°ÑÐµÐ¼ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ.",
        recoveryModeSwitchThenResumeSubtitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°, Ð·Ð°ÑÐµÐ¼ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ.",
        recoveryModeSwitchOrWaitSubtitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°, ÐµÑÐ»Ð¸ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾, Ð¸Ð½Ð°ÑÐµ Ð´Ð¾Ð¶Ð´Ð°ÑÑÑÑ ÑÐ±ÑÐ¾ÑÐ°.",
        recoveryPromptTitle: "ÐÐ¾Ð´ÑÐºÐ°Ð·ÐºÐ¸ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
        recoveryPromptSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ°Ð½Ð´Ð°ÑÑÐ½ÑÐµ Ð¿Ð¾Ð´ÑÐºÐ°Ð·ÐºÐ¸ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ»Ð°.",
        missingTitle: "ÐÑÐ» Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
        missingBody: ({ service, groupId }: { service: string; groupId: string }) =>
          `ÐÑÐ» "${groupId}" Ð½Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ Ð´Ð»Ñ ${service}.`,
      },
    },
    pools: {
      title: "ÐÑÐ»Ñ",
      autoBadge: "ÐÐ²ÑÐ¾",
      manualBadge: "ÐÑÑÑÐ½ÑÑ",
      capacity: ({ percent }: { percent: number }) => `${percent}% ÑÐ¼ÐºÐ¾ÑÑÐ¸`,
      avatarOverflowA11y: ({ count }: { count: number }) => `ÐµÑÑ ${count} ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¾Ð²`,
      memberWarningsA11y: ({ count }: { count: number }) => `${count} ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¾Ð² ÑÑÐµÐ±ÑÑÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ`,
      create: {
        title: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð¿ÑÐ»",
        subtitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÐ·ÐµÑÐ²Ð½ÑÐ¹ Ð¿ÑÐ» Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ²Ð¸ÑÐ°.",
      },
      empty: {
        title: "ÐÑÐ»Ð¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ",
        subtitle: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¿ÑÐ», ÑÑÐ¾Ð±Ñ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÑÑÑÑ Ð¼ÐµÐ¶Ð´Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°Ð¼Ð¸.",
      },
      loadError: {
        title: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð¿ÑÐ»Ñ",
        subtitle: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð¿ÑÐ»Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð². ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        staleTitle: "ÐÐ¾ÐºÐ°Ð·Ð°Ð½Ñ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ Ð¸Ð·Ð²ÐµÑÑÐ½ÑÐµ Ð¿ÑÐ»Ñ",
        staleSubtitle: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐ¿Ð¸ÑÐ¾Ðº Ð¿ÑÐ»Ð¾Ð². ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ, ÑÑÐ¾Ð±Ñ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÐµÐ³Ð¾.",
        retry: "ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾Ð¿ÑÑÐºÑ",
      },
      detail: {
        summaryTitle: "ÐÐ±Ð·Ð¾Ñ",
        serverActiveStatusTitle: "Ð¡Ð¾ÑÑÐ°Ð½ÐµÐ½Ð¾ Ð½Ð° ÑÐµÑÐ²ÐµÑÐµ",
        serverActiveStatusSubtitle: "Ð­ÑÐ¾ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½Ð°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð°Ñ ÑÑÑÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ. ÐÑÐ»Ð°Ð¹Ð½-Ð¼Ð°ÑÐ¸Ð½Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑ ÐµÑ Ð¿Ð¾ÑÐ»Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ; ÑÑÐ¾Ñ ÑÐºÑÐ°Ð½ Ð½Ðµ ÑÑÐ²ÐµÑÐ¶Ð´Ð°ÐµÑ, ÑÑÐ¾ Ð²ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ ÑÐ¶Ðµ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ñ.",
        summary: ({ count, strategy }: { count: number; strategy: string }) => `${count} Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Â· ${strategy}`,
        membersTitle: "Ð£ÑÐ°ÑÑÐ½Ð¸ÐºÐ¸",
        moveUp: "ÐÐ²ÐµÑÑ",
        moveDown: "ÐÐ½Ð¸Ð·",
        activeBadge: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹",
        noMembersTitle: "Ð£ÑÐ°ÑÑÐ½Ð¸ÐºÐ¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ",
        noMembersSubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð² ÑÑÐ¾Ñ Ð¿ÑÐ».",
        behaviorTitle: "ÐÐ¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ",
        quotaLimitsTitle: "ÐÐ¸Ð¼Ð¸ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
        quotaLimitsAll: "ÐÑÐµ Ð¿Ð¾Ð»ÑÑÐµÐ½Ð½ÑÐµ Ð»Ð¸Ð¼Ð¸ÑÑ",
        quotaLimitsAllDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð²ÑÐµ Ð»Ð¸Ð¼Ð¸ÑÑ, Ð¿Ð¾Ð»ÑÑÐµÐ½Ð½ÑÐµ Ð¾Ñ Ð²ÐºÐ»ÑÑÑÐ½Ð½ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¿ÑÐ»Ð°; Ð½Ð¾Ð²ÑÐµ Ð»Ð¸Ð¼Ð¸ÑÑ Ð²ÐºÐ»ÑÑÐ°ÑÑÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸.",
        quotaLimitsRefreshing: ({ count }: { count: number }) => `ÐÐ±Ð½Ð¾Ð²Ð»ÑÐµÑÑÑ Ð²ÐºÐ»ÑÑÑÐ½Ð½ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð²: ${count}; ÑÐ¿Ð¸ÑÐ¾Ðº Ð¿Ð¾ÐºÐ° Ð¼Ð¾Ð¶ÐµÑ Ð±ÑÑÑ Ð½ÐµÐ¿Ð¾Ð»Ð½ÑÐ¼.`,
        quotaLimitsSelected: ({ count }: { count: number }) => `ÐÑÐ±ÑÐ°Ð½Ð¾: ${count}`,
        quotaLimitsUnavailable: "ÐÐ¸Ð¼Ð¸ÑÑ Ð¿Ð¾ÑÐ²ÑÑÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð´Ð°Ð½Ð½ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð².",
        quotaLimitsSearch: "ÐÐ¾Ð¸ÑÐº Ð»Ð¸Ð¼Ð¸ÑÐ¾Ð²",
        quotaLimitNotReportedWithId: ({ id }: { id: string }) => `Ð¡ÐµÐ¹ÑÐ°Ñ Ð½Ðµ ÑÐ¾Ð¾Ð±ÑÐ°ÐµÑÑÑ Ð²ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð¼ Â· ID Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°: ${id}`,
        quotaLimitProviderTitle: "ÐÐ¸Ð¼Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
        quotaLimitDetails: ({ windowCount, windowSummary, accountCount, totalAccountCount }: { windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `ÐÐºÐ¾Ð½: ${windowCount} Â· ` : ''}ÐÐºÐ»ÑÑÑÐ½Ð½ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð²: ${accountCount} Ð¸Ð· ${totalAccountCount}`,
        quotaLimitModelDetails: ({ model, windowCount, windowSummary, accountCount, totalAccountCount }: { model: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${model} Â· ${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `ÐÐºÐ¾Ð½: ${windowCount} Â· ` : ''}ÐÐºÐ»ÑÑÑÐ½Ð½ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð²: ${accountCount} Ð¸Ð· ${totalAccountCount}`,
        quotaLimitProviderDetails: ({ id, windowCount, windowSummary, accountCount, totalAccountCount }: { id: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `ÐÐºÐ¾Ð½: ${windowCount} Â· ` : ''}ÐÐºÐ»ÑÑÑÐ½Ð½ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð²: ${accountCount} Ð¸Ð· ${totalAccountCount} Â· ID: ${id}`,
        advancedTitle: "ÐÐ¾Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»ÑÐ½Ð¾",
        advancedSubtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ, ÐºÐ¾Ð³Ð´Ð° Ð¸ ÐºÐ°Ðº ÑÑÐ¾Ñ Ð¿ÑÐ» Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÐµÑ Ð°ÐºÐºÐ°ÑÐ½ÑÑ.",
                manualApplyDivergenceTitle: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¾ Ð½Ð° ÑÐµÑÐ²ÐµÑÐµ, Ð½Ð¾ Ð½Ðµ Ð² Ð°ÐºÑÐ¸Ð²Ð½ÑÑ ÑÐµÑÑÐ¸ÑÑ",
                manualApplyDivergenceSubtitle: ({ detail }: { detail: string }) => `ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¸Ð·Ð¼ÐµÐ½ÑÐ½ Ð½Ð° ÑÐµÑÐ²ÐµÑÐµ, Ð½Ð¾ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÐµÐ³Ð¾ Ðº Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¼ ÑÐµÑÑÐ¸ÑÐ¼ Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ (${detail}). ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¸Ð»Ð¸ Ð²ÐµÑÐ½Ð¸ÑÐµÑÑ, ÑÑÐ¾Ð±Ñ Ð²ÑÑ Ð¾ÑÑÐ°Ð»Ð¾ÑÑ Ð½Ð° Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐµ.`,
                manualApplyRetry: "ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ Ðº Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¼ ÑÐµÑÑÐ¸ÑÐ¼",
                manualApplyRevert: "ÐÐµÑÐ½ÑÑÑÑÑ Ðº Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ",
                machineTarget: {
                  title: "ÐÐµÐ²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ðº Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
                  noBoundSession: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð½Ð¸ Ð¾Ð´Ð½Ð° Ð°ÐºÑÐ¸Ð²Ð½Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð½Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÑÐ¾Ñ Ð¿ÑÐ», Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð²Ð¶Ð¸Ð²ÑÑ. ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð² ÑÑÐ¾Ð¼ Ð¿ÑÐ»Ðµ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
                  offline: "ÐÐ°ÑÐ¸Ð½Ð°, Ð½Ð° ÐºÐ¾ÑÐ¾ÑÐ¾Ð¹ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ ÑÐµÑÑÐ¸Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ»Ð°, Ð¾ÑÐ»Ð°Ð¹Ð½, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ ÐµÑ Ð´Ð¾ÑÑÐ¸ÑÑ. ÐÐµÑÐ½Ð¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ Ð² Ð¾Ð½Ð»Ð°Ð¹Ð½ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
                },
      },
      behavior: {
        autoRestorePrimaryTitle: "ÐÐ¾ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÑÑ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ð¹ Ð¿ÑÐ¸ ÑÐ±ÑÐ¾ÑÐµ",
        autoRestorePrimarySubtitle: "ÐÐ¾Ð·Ð²ÑÐ°ÑÐ°ÑÑÑÑ Ðº Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ð¼Ñ ÑÑÐ°ÑÑÐ½Ð¸ÐºÑ, ÐºÐ¾Ð³Ð´Ð° ÐµÐ³Ð¾ ÐºÐ²Ð¾ÑÐ° ÑÐ±ÑÐ°ÑÑÐ²Ð°ÐµÑÑÑ.",
        switchOnGroupSubtitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ°ÑÑÑÑ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°, ÐºÐ¾Ð³Ð´Ð° ÑÑÐ¾ Ð¿ÑÐ¾Ð¸ÑÑÐ¾Ð´Ð¸Ñ.",
        switchOn: {
          usageLimit: "ÐÐ¾ÑÑÐ¸Ð³Ð½ÑÑ Ð»Ð¸Ð¼Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
          authExpired: "Ð¡ÑÐ¾Ðº Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð¸ÑÑÑÐº",
          accountChanged: "ÐÐºÐºÐ°ÑÐ½Ñ Ð¸Ð·Ð¼ÐµÐ½ÑÐ½",
          refreshFailure: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ",
        },
      },
      delete: {
        title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿ÑÐ»",
        subtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÐ¾Ñ Ð¿ÑÐ». ÐÐºÐºÐ°ÑÐ½ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¾Ð² Ð¾ÑÑÐ°Ð½ÑÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¼Ð¸.",
        confirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿ÑÐ»",
        confirmMessage: ({ name }: { name: string }) => `Ð£Ð´Ð°Ð»Ð¸ÑÑ "${name}"? Ð¡ÐµÐ°Ð½ÑÐ°Ð¼, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑÐ¸Ð¼ ÑÑÐ¾Ñ Ð¿ÑÐ», Ð¿Ð¾Ð½Ð°Ð´Ð¾Ð±Ð¸ÑÑÑ Ð´ÑÑÐ³Ð¾Ð¹ Ð²ÑÐ±Ð¾Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.`,
      },
    },
    profile: {
      profileId: "ID Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
      status: "Ð¡ÑÐ°ÑÑÑ",
      email: "Ð­Ð». Ð¿Ð¾ÑÑÐ°",
      accountId: "ID Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
      quotaTitle: "ÐÐ²Ð¾ÑÑ",
      defaultSubtitle: "Ð­ÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      setDefaultSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      disconnectSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
      reconnectSubtitle: "ÐÐ¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð¾Ð²Ð°ÑÑ ÑÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
      replaceTokenSubtitle: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
      connectionGroupTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ",
      connectedVia: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾ ÑÐµÑÐµÐ·",
      connectedViaToken: "Ð¢Ð¾ÐºÐµÐ½ Ð´Ð¾ÑÑÑÐ¿Ð°",
      connectedViaOauth: "OAuth",
      lastRefreshed: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÐµÐµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      refreshQuotaNow: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÐºÐ²Ð¾ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
      refreshQuotaNowSubtitle: "ÐÐ¾Ð»ÑÑÐ¸ÑÑ Ð°ÐºÑÑÐ°Ð»ÑÐ½Ð¾Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.",
      poolsGroupTitle: "ÐÑÐ»Ñ",
      pools: {
        emptyTitle: "ÐÐ¸ Ð² Ð¾Ð´Ð½Ð¾Ð¼ Ð¿ÑÐ»Ðµ",
        emptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ ÑÑÐ¾Ñ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð² Ð¿ÑÐ» Ð´Ð»Ñ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¾Ð³Ð¾ ÑÐµÐ·ÐµÑÐ²Ð°.",
      },
      addToPool: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² Ð¿ÑÐ»",
      addToPoolSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¾Ñ Ð°ÐºÐºÐ°ÑÐ½Ñ ÐºÐ°Ðº ÑÐµÐ·ÐµÑÐ²Ð½ÑÐ¹ Ð² Ð¿ÑÐ»Ðµ.",
      settingsGroupTitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸",
      setDefaultRowTitle: "Ð¡Ð´ÐµÐ»Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      removeGroupTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
    },
    authModal: {
      nativeAuthTitle: "ÐÐ°ÑÐ¸Ð²Ð½Ð°Ñ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð±ÑÐºÐµÐ½Ð´Ð°",
      nativeAuthSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð»Ð¾Ð³Ð¸Ð½ CLI / APIâÐºÐ»ÑÑÐ¸",
      groupReadySubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° Ñ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¼ ÑÐµÐ·ÐµÑÐ²Ð¾Ð¼",
      groupExhaustedSubtitle: "ÐÑÐµ Ð²ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¸ Ð¶Ð´ÑÑ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÐºÐ²Ð¾ÑÑ",
      groupNeedsMembersSubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¸Ð»Ð¸ Ð²ÐºÐ»ÑÑÐ¸ÑÐµ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° Ð¿ÐµÑÐµÐ´ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸ÐµÐ¼ Ð¿ÑÐ»Ð°",
      groupSwitchingSubtitle: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° Ð¿ÑÐ»Ð°",
      startOnMember: "ÐÐ°ÑÐ°ÑÑ Ð½Ð°",
      groupErrorSubtitle: "Ð­ÑÐ¾Ñ Ð¿ÑÐ» ÑÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ",
      groupUnknownSubtitle: "ÐÐ¾ÑÐ¾Ð²Ð½Ð¾ÑÑÑ ÐµÑÑ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÑÐµÑÑÑ",
      groupUnsupportedSubtitle: "Ð­ÑÐ¾Ñ runtime Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÑÑ Ð¿ÑÐ»Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð²",
      connectedServicesTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ",
      connectedServicesSubtitle: "ÐÐ°Ð³ÑÑÐ·Ð¸ÑÑ Ð¸ Ð¼Ð°ÑÐµÑÐ¸Ð°Ð»Ð¸Ð·Ð¾Ð²Ð°ÑÑ Ð¸Ð· Ð¾Ð±Ð»Ð°ÐºÐ° Happier",
      notConnectedTitle: "ÐÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð²",
      notConnectedSubtitle: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¾ÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸",
      profileLabel: "ÐÑÐ¾ÑÐ¸Ð»Ñ",
    },
  },

  attachments: {
    alerts: {
      fileTooLargeTitle: "Ð¤Ð°Ð¹Ð» ÑÐ»Ð¸ÑÐºÐ¾Ð¼ Ð±Ð¾Ð»ÑÑÐ¾Ð¹",
      fileTooLargeBody: ({ count }: { count: number }) =>
        `ÐÑÐ¾Ð¿ÑÑÐµÐ½Ð¾ ${count} ${plural({ count, one: "ÑÐ°Ð¹Ð»", few: "ÑÐ°Ð¹Ð»Ð°", many: "ÑÐ°Ð¹Ð»Ð¾Ð²" })}, Ð¿ÑÐµÐ²ÑÑÐ°ÑÑÐ¸Ñ Ð¼Ð°ÐºÑÐ¸Ð¼Ð°Ð»ÑÐ½ÑÐ¹ ÑÐ°Ð·Ð¼ÐµÑ Ð²Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¹.`,
      noClipboardImageTitle: "Ð Ð±ÑÑÐµÑÐµ Ð½ÐµÑ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ñ",
      noClipboardImageBody: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ, Ð·Ð°ÑÐµÐ¼ Ð²ÑÑÐ°Ð²ÑÑÐµ ÐµÐ³Ð¾ ÐºÐ°Ðº Ð²Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ.",
      cameraPermissionDeniedTitle: "ÐÑÐ¶ÐµÐ½ Ð´Ð¾ÑÑÑÐ¿ Ðº ÐºÐ°Ð¼ÐµÑÐµ",
      cameraPermissionDeniedBody: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÐµ Ð´Ð¾ÑÑÑÐ¿ Ðº ÐºÐ°Ð¼ÐµÑÐµ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°, ÑÑÐ¾Ð±Ñ ÑÐ´ÐµÐ»Ð°ÑÑ ÑÐ¾ÑÐ¾.",
    },
  },

  settingsAttachments: {
    disabled: {
      title: "ÐÐ»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
      footer: "Ð­ÑÐ° ÑÑÐ½ÐºÑÐ¸Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð° ÑÐµÑÐ²ÐµÑÐ¾Ð¼ Ð¸Ð»Ð¸ Ð¿Ð¾Ð»Ð¸ÑÐ¸ÐºÐ¾Ð¹ ÑÐ±Ð¾ÑÐºÐ¸.",
    },
    fileUploads: {
      title: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° ÑÐ°Ð¹Ð»Ð¾Ð²",
    },
    uploadLocation: {
      title: "ÐÐµÑÑÐ¾ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸",
      footer:
        "ÐÐ°Ð³ÑÑÐ·ÐºÐ¸ Ð² Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ workspace â ÑÐ°Ð¼ÑÐ¹ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐ¹ Ð²Ð°ÑÐ¸Ð°Ð½Ñ. ÐÐ°Ð³ÑÑÐ·ÐºÐ¸ Ð²Ð¾ Ð²ÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ ÐÐ¡ Ð¼Ð¾Ð³ÑÑ Ð¿Ð¾Ð¼Ð¾ÑÑ Ð¸Ð·Ð±ÐµÐ¶Ð°ÑÑ Ð°ÑÑÐµÑÐ°ÐºÑÐ¾Ð² Ð² ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¸, Ð½Ð¾ Ð¼Ð¾Ð³ÑÑ Ð±ÑÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ Ð´Ð»Ñ ÑÑÐµÐ½Ð¸Ñ Ð² Ð±Ð¾Ð»ÐµÐµ ÑÑÑÐ¾Ð³Ð¸Ñ Ð¿ÐµÑÐ¾ÑÐ½Ð¸ÑÐ°Ñ.",
      options: {
        workspace: {
          title: "ÐÐ¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ workspace (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
          subtitle:
            "ÐÐ°Ð³ÑÑÐ·ÐºÐ¸ Ð·Ð°Ð¿Ð¸ÑÑÐ²Ð°ÑÑÑÑ Ð² Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ workspace, ÑÑÐ¾Ð±Ñ Ð¿ÐµÑÐ¾ÑÐ½Ð¸ÑÐ° Ð°Ð³ÐµÐ½ÑÐ° Ð¼Ð¾Ð³Ð»Ð° Ð½Ð°Ð´ÑÐ¶Ð½Ð¾ ÑÐ¸ÑÐ°ÑÑ Ð¸Ñ.",
        },
        osTemp: {
          title: "ÐÑÐµÐ¼ÐµÐ½Ð½Ð°Ñ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ ÐÐ¡",
          subtitle:
            "ÐÐ°Ð³ÑÑÐ·ÐºÐ¸ Ð·Ð°Ð¿Ð¸ÑÑÐ²Ð°ÑÑÑÑ Ð²Ð¾ Ð²ÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ ÐÐ¡. Ð­ÑÐ¾ Ð¼Ð¾Ð¶ÐµÑ Ð½Ðµ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð² Ð±Ð¾Ð»ÐµÐµ ÑÑÑÐ¾Ð³Ð¸Ñ Ð¿ÐµÑÐ¾ÑÐ½Ð¸ÑÐ°Ñ.",
        },
      },
    },
    workspaceDirectory: {
      title: "ÐÐ¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ workspace",
      footer:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÐºÐ¾Ð³Ð´Ð° Ð¼ÐµÑÑÐ¾ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾ Ð½Ð° ÐÐ¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ workspace.",
      uploadsDirectory: {
        title: "ÐÐ¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ Ð·Ð°Ð³ÑÑÐ·Ð¾Ðº",
        promptTitle: "ÐÐ¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ Ð·Ð°Ð³ÑÑÐ·Ð¾Ðº",
        promptMessage:
          "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ workspace (Ð±ÐµÐ· Ð°Ð±ÑÐ¾Ð»ÑÑÐ½ÑÑ Ð¿ÑÑÐµÐ¹, Ð±ÐµÐ· ..).",
        invalidDirectoryTitle: "ÐÐµÐºÐ¾ÑÑÐµÐºÑÐ½Ð°Ñ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ",
        invalidDirectoryMessage:
          "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½ÑÐ¹ Ð¿ÑÑÑ, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ `.happier/uploads`.",
      },
    },
    sourceControlIgnore: {
      title: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹",
      footer:
        "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¸ÑÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð¿Ð¾Ð¼Ð¾Ð³Ð°ÑÑ Ð¸Ð·Ð±ÐµÐ¶Ð°ÑÑ ÑÐ»ÑÑÐ°Ð¹Ð½ÑÑ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð². ÐÑÐ»Ð¸ Ð²ÑÐ±ÑÐ°ÑÑ .gitignore, ÑÑÐ¾ Ð¼Ð¾Ð¶ÐµÑ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ Ð¾ÑÑÐ»ÐµÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐ¹ ÑÐ°Ð¹Ð».",
      options: {
        gitInfoExclude: {
          title: "ÐÐ³Ð½Ð¾ÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾ (.git/info/exclude) (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
          subtitle:
            "ÐÑÐµÐ´Ð¾ÑÐ²ÑÐ°ÑÐ°ÐµÑ ÑÐ»ÑÑÐ°Ð¹Ð½ÑÐµ ÐºÐ¾Ð¼Ð¼Ð¸ÑÑ Ð±ÐµÐ· Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ ÑÐ°Ð¹Ð»Ð¾Ð² ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ.",
        },
        gitignore: {
          title: "ÐÐ³Ð½Ð¾ÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÐµÐ· .gitignore",
          subtitle:
            "ÐÐ¾Ð±Ð°Ð²Ð»ÑÐµÑ Ð·Ð°Ð¿Ð¸ÑÑ Ð² ÑÐ°Ð¹Ð» .gitignore Ð² workspace (Ð¼Ð¾Ð¶ÐµÑ Ð±ÑÑÑ Ð·Ð°ÐºÐ¾Ð¼Ð¼Ð¸ÑÐµÐ½Ð¾).",
        },
        none: {
          title: "ÐÐµ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÑÑ Ð¿ÑÐ°Ð²Ð¸Ð»Ð° Ð¸Ð³Ð½Ð¾ÑÐ°",
          subtitle:
            "ÐÐ°Ð³ÑÑÐ·ÐºÐ¸ Ð¼Ð¾Ð³ÑÑ Ð¿Ð¾Ð¿Ð°ÑÑÑ Ð² ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹ Ð² Ð·Ð°Ð²Ð¸ÑÐ¸Ð¼Ð¾ÑÑÐ¸ Ð¾Ñ Ð½Ð°ÑÑÑÐ¾ÐµÐº ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ.",
        },
      },
      writeIgnoreRules: {
        title: "ÐÐ°Ð¿Ð¸ÑÑÐ²Ð°ÑÑ Ð¿ÑÐ°Ð²Ð¸Ð»Ð° Ð¸Ð³Ð½Ð¾ÑÐ°",
      },
    },
    limits: {
      title: "ÐÐ¸Ð¼Ð¸ÑÑ",
      footer:
        "Ð­ÑÐ¸ Ð»Ð¸Ð¼Ð¸ÑÑ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¼ Ð¾Ð±ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ¾Ð¼ Ð·Ð°Ð³ÑÑÐ·Ð¾Ðº CLI (Ð¿Ð¾ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸).",
      invalidValueTitle: "ÐÐµÐºÐ¾ÑÑÐµÐºÑÐ½Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ",
      maxAttachmentSize: {
        title: "ÐÐ°ÐºÑ. ÑÐ°Ð·Ð¼ÐµÑ Ð²Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ (Ð±Ð°Ð¹Ñ)",
        promptTitle: "ÐÐ°ÐºÑ. ÑÐ°Ð·Ð¼ÐµÑ Ð²Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ (Ð±Ð°Ð¹Ñ)",
        promptMessage: "ÐÑÐ¸Ð¼ÐµÑ: 26214400 Ð´Ð»Ñ 25MB.",
        invalidValueMessage: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 1024 Ð´Ð¾ 1073741824.",
      },
    },
  },

  settingsSourceControl: {
  title: 'Ð¤Ð°Ð¹Ð»Ñ Ð¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹',
  editor: 'Ð ÐµÐ´Ð°ÐºÑÐ¾Ñ',
  editorFooter: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐ° ÑÐ°Ð¹Ð»Ð¾Ð².',
  editorAutoSave: 'ÐÐ²ÑÐ¾ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ðµ',
  editorAutoSaveDescription: 'ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ ÑÐ¾ÑÑÐ°Ð½ÑÑÑ ÑÐ°Ð¹Ð»Ñ Ð¿Ð¾ÑÐ»Ðµ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ.',
  markdownEditMode: {
    title: 'Ð ÐµÐ¶Ð¸Ð¼ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ Markdown Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
    footer: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð¾ÑÐºÑÑÐ²Ð°ÑÑÑÑ ÑÐ°Ð¹Ð»Ñ Markdown Ð´Ð»Ñ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ. Rich - ÑÑÐ¾ WYSIWYG-ÑÐµÐ´Ð°ÐºÑÐ¾Ñ; raw ÑÐµÐ´Ð°ÐºÑÐ¸ÑÑÐµÑ Ð¸ÑÑÐ¾Ð´Ð½ÑÐ¹ ÐºÐ¾Ð´ Markdown Ð½Ð°Ð¿ÑÑÐ¼ÑÑ. Ð¤Ð°Ð¹Ð»Ñ, ÐºÐ¾ÑÐ¾ÑÑÐµ Ð½ÐµÐ»ÑÐ·Ñ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ Ð¿ÑÐµÐ¾Ð±ÑÐ°Ð·Ð¾Ð²Ð°ÑÑ ÑÑÐ´Ð° Ð¸ Ð¾Ð±ÑÐ°ÑÐ½Ð¾, Ð²ÑÐµÐ³Ð´Ð° Ð¾ÑÐºÑÑÐ²Ð°ÑÑÑÑ ÐºÐ°Ðº raw.',
    options: {
      rich: {
        title: 'Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½ÑÐ¹ (WYSIWYG)',
        subtitle: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÑÐ¹ÑÐµ Markdown Ð²Ð¸Ð·ÑÐ°Ð»ÑÐ½Ð¾ Ñ Ð¶Ð¸Ð²ÑÐ¼ ÑÐ¾ÑÐ¼Ð°ÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸ÐµÐ¼.',
      },
      raw: {
        title: 'ÐÑÑÐ¾Ð´Ð½ÑÐ¹ ÑÐµÐºÑÑ',
        subtitle: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÑÐ¹ÑÐµ Ð¸ÑÑÐ¾Ð´Ð½ÑÐ¹ ÐºÐ¾Ð´ Markdown Ð½Ð°Ð¿ÑÑÐ¼ÑÑ.',
      },
    },
    disabledReason: {
      mdx: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÐºÐ°Ðº Ð¾Ð±ÑÑÐ½ÑÐ¹ ÑÐµÐºÑÑ, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ ÑÑÐ¾ ÑÐ°Ð¹Ð» MDX.',
      tooLarge: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÐºÐ°Ðº Ð¾Ð±ÑÑÐ½ÑÐ¹ ÑÐµÐºÑÑ, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ ÑÑÐ¾Ñ ÑÐ°Ð¹Ð» ÑÐ»Ð¸ÑÐºÐ¾Ð¼ Ð²ÐµÐ»Ð¸Ðº Ð´Ð»Ñ ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐ° Rich.',
      referenceLinks: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÐºÐ°Ðº Ð¾Ð±ÑÑÐ½ÑÐ¹ ÑÐµÐºÑÑ, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ ÑÑÐ¾Ñ ÑÐ°Ð¹Ð» ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ñ ÑÑÑÐ»ÐºÐ¸ Ð² ÑÐ¾ÑÐ¼Ð°ÑÐµ reference.',
      footnotes: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÐºÐ°Ðº Ð¾Ð±ÑÑÐ½ÑÐ¹ ÑÐµÐºÑÑ, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ ÑÑÐ¾Ñ ÑÐ°Ð¹Ð» ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ñ ÑÐ½Ð¾ÑÐºÐ¸.',
      htmlOrJsx: 'Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÐºÐ°Ðº Ð¾Ð±ÑÑÐ½ÑÐ¹ ÑÐµÐºÑÑ, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ ÑÑÐ¾Ñ ÑÐ°Ð¹Ð» ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ñ HTML Ð¸Ð»Ð¸ JSX.',
    },
  },
    commitStrategy: {
      title: "Ð¡ÑÑÐ°ÑÐµÐ³Ð¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      footer:
        "ÐÑÐ¾Ð¼Ð°ÑÐ½ÑÐ¹ ÐºÐ¾Ð¼Ð¼Ð¸Ñ Ð¸Ð·Ð±ÐµÐ³Ð°ÐµÑ Ð²Ð·Ð°Ð¸Ð¼Ð½ÑÑ Ð¿Ð¾Ð¼ÐµÑ Ð² Ð¸Ð½Ð´ÐµÐºÑÐµ Ð¿ÑÐ¸ ÑÐ°Ð±Ð¾ÑÐµ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¸Ñ Ð°Ð³ÐµÐ½ÑÐ¾Ð². Staging Ð² Git Ð²ÐºÐ»ÑÑÐ°ÐµÑ Ð¸Ð½ÑÐµÑÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÑÐµÐ½Ð°ÑÐ¸Ð¸ include/exclude.",
      options: {
        atomic: {
          title: "ÐÑÐ¾Ð¼Ð°ÑÐ½ÑÐ¹ ÐºÐ¾Ð¼Ð¼Ð¸Ñ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
          subtitle:
            "ÐÐµÐ· liveâstaging Ð² Ð¸Ð½Ð´ÐµÐºÑÐµ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ. ÐÐ¾Ð¼Ð¼Ð¸ÑÐ¸Ñ Ð²ÑÐµ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¾Ð´Ð½Ð¾Ð¹ RPCâÐ¾Ð¿ÐµÑÐ°ÑÐ¸ÐµÐ¹.",
        },
        gitStaging: {
          title: "Ð Ð°Ð±Ð¾ÑÐ¸Ð¹ Ð¿ÑÐ¾ÑÐµÑÑ staging Ð² Git",
          subtitle:
            "ÐÐºÐ»ÑÑÐ°ÐµÑ include/exclude Ð¸ ÑÐ°ÑÑÐ¸ÑÐ½ÑÐ¹ staging Ð¿Ð¾ ÑÑÑÐ¾ÐºÐ°Ð¼ Ð´Ð»Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸ÐµÐ² Git.",
        },
      },
    },
    gitRoutingPreference: {
      title: "ÐÑÐµÐ´Ð¿Ð¾ÑÑÐµÐ½Ð¸Ðµ Ð¼Ð°ÑÑÑÑÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð´Ð»Ñ .git",
      footer:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ¾Ð¹ Ð±ÑÐºÐµÐ½Ð´ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ, ÐºÐ¾Ð³Ð´Ð° ÑÐµÐ¶Ð¸Ð¼ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ â .git.",
      options: {
        git: {
          title: "Ð ÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¸ .git Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Git",
          subtitle: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¸ ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´Ð¾Ð²Ð°Ð½Ð¾ Ð´Ð»Ñ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾ÑÑÐ¸.",
        },
        sapling: {
          title: "Ð ÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¸ .git Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ Sapling",
          subtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Sapling, ÐºÐ¾Ð³Ð´Ð° Ð´Ð¾ÑÑÑÐ¿Ð½Ñ Ð¸ Git, Ð¸ Sapling.",
        },
      },
    },
    remoteConfirmation: {
      title: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÑ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¹",
      footer:
        "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐµÐ¼, ÑÑÐµÐ±ÑÑÑ Ð»Ð¸ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¸ pull/push Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ.",
      pull: {
        title: "Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ´ pull",
        subtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ Ð¿ÐµÑÐµÐ´ Ð¿Ð¾Ð»ÑÑÐµÐ½Ð¸ÐµÐ¼ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹.",
      },
      push: {
        title: "Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ´ push",
        subtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ Ð¿ÐµÑÐµÐ´ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¾Ð¹ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð².",
      },
    },
    pushRejectionRecovery: {
      title: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¸ Ð¾ÑÐºÐ°Ð·Ðµ push",
      footer:
        "ÐÐ¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ, ÐºÐ¾Ð³Ð´Ð° push Ð¾ÑÐºÐ»Ð¾Ð½ÑÐ½, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ Ð²ÐµÑÐºÐ° Ð¾ÑÑÑÐ°ÑÑ Ð¾Ñ upstream.",
      options: {
        promptFetch: {
          title: "Ð¡Ð¿ÑÐ¾ÑÐ¸ÑÑ Ð¿ÐµÑÐµÐ´ fetch",
          subtitle:
            "Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ´ Ð·Ð°Ð¿ÑÑÐºÐ¾Ð¼ fetch, ÐºÐ¾Ð³Ð´Ð° push Ð¾ÑÐºÐ»Ð¾Ð½ÑÐ½ Ð¸Ð·âÐ·Ð° nonâfastâforward.",
        },
        autoFetch: {
          title: "ÐÐ²ÑÐ¾âfetch",
          subtitle:
            "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ fetch Ð¿Ð¾ÑÐ»Ðµ Ð¾ÑÐºÐ»Ð¾Ð½ÐµÐ½Ð¸Ñ nonâfastâforward push.",
        },
        manual: {
          title: "Ð ÑÑÐ½Ð¾Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
          subtitle:
            "ÐÐµ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ fetch Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð¿Ð¾ÑÐ»Ðµ Ð¾ÑÐºÐ»Ð¾Ð½ÐµÐ½Ð¸Ñ push.",
        },
      },
    },
    commitMessageGenerator: {
      title: "ÐÐµÐ½ÐµÑÐ°ÑÐ¾Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      footer:
        "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾: Ð³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐµÐ´Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ° Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ Ð¾Ð´Ð½Ð¾ÑÐ°Ð·Ð¾Ð²Ð¾Ð¹ Ð·Ð°Ð´Ð°ÑÐ¸ LLM. Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÐ° Ð·Ð°Ð¿ÑÑÐºÐ¾Ð² Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð½Ð° Ð´ÐµÐ¼Ð¾Ð½Ðµ.",
      backendItemTitle: ({ backendId }: { backendId: string }) =>
        `ÐÑÐºÐµÐ½Ð´ Ð³ÐµÐ½ÐµÑÐ°ÑÐ¾ÑÐ°: ${backendId}`,
      backendItemSubtitle:
        "ID Ð±ÑÐºÐµÐ½Ð´Ð°, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐ¹ Ð´Ð»Ñ Ð¾Ð´Ð½Ð¾ÑÐ°Ð·Ð¾Ð²Ð¾Ð¹ Ð³ÐµÐ½ÐµÑÐ°ÑÐ¸Ð¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°.",
      backendPromptTitle: "ÐÑÐºÐµÐ½Ð´ Ð´Ð»Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      backendPromptMessage: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ID Ð±ÑÐºÐµÐ½Ð´Ð°",
      instructionsPlaceholder: "ÐÐ½ÑÑÑÑÐºÑÐ¸Ð¸ Ð´Ð»Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
    },
    commitAttribution: {
      title: "ÐÐ²ÑÐ¾ÑÑÑÐ²Ð¾ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      footer:
        "ÐÑÐ»Ð¸ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð², ÑÐ³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ ÐÐ, Ð±ÑÐ´ÑÑ ÑÐ¾Ð´ÐµÑÐ¶Ð°ÑÑ ÐºÑÐµÐ´Ð¸ÑÑ CoâAuthoredâBy.",
      includeCoAuthoredBy: {
        title: "ÐÐ¾Ð±Ð°Ð²Ð»ÑÑÑ CoâAuthoredâBy",
      },
    },
    filesDisplay: {
      title: "ÐÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ ÑÐ°Ð¹Ð»Ð¾Ð²",
      footer:
        "ÐÐ¾Ð´ÑÐ²ÐµÑÐºÐ° ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ° ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð°Ñ Ð¸ Ð¼Ð¾Ð¶ÐµÑ Ð¾ÑÐºÐ»ÑÑÐ°ÑÑÑÑ Ð´Ð»Ñ Ð¾ÑÐµÐ½Ñ Ð±Ð¾Ð»ÑÑÐ¸Ñ diff.",
      diffRenderer: {
        options: {
          pierre: {
            title: "Ð ÐµÐ½Ð´ÐµÑÐµÑ diff: Pierre",
            subtitle:
              "ÐÑÑÑÐµÐµ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ diff Ð½Ð° web/desktop. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ workerâpipeline Ð¸ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ Ð´ÐµÐ»Ð°ÐµÑ fallback Ð¿ÑÐ¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾ÑÑÐ¸.",
          },
          happier: {
            title: "Ð ÐµÐ½Ð´ÐµÑÐµÑ diff: Happier",
            subtitle:
              "FallbackâÑÐµÐ½Ð´ÐµÑÐµÑ Ð´Ð»Ñ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾ÑÑÐ¸ Ð¸ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸.",
          },
        },
      },
      diffPresentation: {
        options: {
          unified: {
            title: "ÐÐ°ÐºÐµÑ diff: ÐÐ´Ð¸Ð½ÑÐ¹",
            subtitle:
              "ÐÐ¸Ð½ÐµÐ¹Ð½ÑÐ¹ Ð²Ð¸Ð´ (Ð¾Ð´Ð½Ð° ÐºÐ¾Ð»Ð¾Ð½ÐºÐ°). ÐÑÑÑÐµ Ð´Ð»Ñ ÑÐ·ÐºÐ¸Ñ ÑÐºÑÐ°Ð½Ð¾Ð² Ð¸ Ð±ÑÑÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°.",
          },
          split: {
            title: "ÐÐ°ÐºÐµÑ diff: Ð ÑÐ´Ð¾Ð¼",
            subtitle:
              "Ð Ð°Ð·Ð´ÐµÐ»ÑÐ½Ð½ÑÐ¹ Ð²Ð¸Ð´ (Ð´Ð²Ðµ ÐºÐ¾Ð»Ð¾Ð½ÐºÐ¸). ÐÑÑÑÐµ Ð´Ð»Ñ Ð±Ð¾Ð»ÑÑÐ¸Ñ ÑÐºÑÐ°Ð½Ð¾Ð² Ð¸ ÑÐ¾ÑÐ½ÑÑ ÑÑÐ°Ð²Ð½ÐµÐ½Ð¸Ð¹.",
          },
        },
      },
      syntaxHighlighting: {
        options: {
          off: {
            title: "ÐÐ¾Ð´ÑÐ²ÐµÑÐºÐ° ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ°: ÐÑÐºÐ»",
            subtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ diff Ð¸ ÑÐ°Ð¹Ð»Ñ ÐºÐ°Ðº Ð¾Ð±ÑÑÐ½ÑÐ¹ Ð¼Ð¾Ð½Ð¾ÑÐ¸ÑÐ¸Ð½Ð½ÑÐ¹ ÑÐµÐºÑÑ.",
          },
          simple: {
            title: "ÐÐ¾Ð´ÑÐ²ÐµÑÐºÐ° ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ°: ÐÑÐ¾ÑÑÐ°Ñ",
            subtitle:
              "ÐÑÑÑÑÐ°Ñ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐºÐ° Ð¿Ð¾ ÑÐ¾ÐºÐµÐ½Ð°Ð¼ Ð´Ð»Ñ ÑÐ°ÑÐ¿ÑÐ¾ÑÑÑÐ°Ð½ÑÐ½Ð½ÑÑ ÑÐ·ÑÐºÐ¾Ð².",
          },
          advanced: {
            title: "ÐÐ¾Ð´ÑÐ²ÐµÑÐºÐ° ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ°: Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½Ð°Ñ",
            subtitle:
              "ÐÐ¾Ð»ÐµÐµ ÑÐ¾ÑÐ½Ð°Ñ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐºÐ° Ð½Ð° web/desktop; fallback Ð½Ð° Ð¿ÑÐ¾ÑÑÑÑ Ð² native.",
          },
        },
      },
      changedFilesDensity: {
        options: {
          comfortable: {
            title: "ÐÐ»Ð¾ÑÐ½Ð¾ÑÑÑ Ð¸Ð·Ð¼ÐµÐ½ÑÐ½Ð½ÑÑ ÑÐ°Ð¹Ð»Ð¾Ð²: ÐÐ¾Ð¼ÑÐ¾ÑÑÐ½Ð°Ñ",
            subtitle: "ÐÐ¾Ð»ÐµÐµ ÐºÑÑÐ¿Ð½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ñ Ð±Ð¾Ð»ÐµÐµ ÑÐ¸ÑÐ°ÐµÐ¼ÑÐ¼Ð¸ Ð¿Ð¾Ð´Ð¿Ð¸ÑÑÐ¼Ð¸ Ð¸ ÑÑÐ°ÑÑÑÐ¾Ð¼.",
          },
          compact: {
            title: "ÐÐ»Ð¾ÑÐ½Ð¾ÑÑÑ Ð¸Ð·Ð¼ÐµÐ½ÑÐ½Ð½ÑÑ ÑÐ°Ð¹Ð»Ð¾Ð²: ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð°Ñ",
            subtitle:
              "ÐÐ¾Ð»ÐµÐµ ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÐµ ÑÑÑÐ¾ÐºÐ¸, ÑÑÐ¾Ð±Ñ Ð»ÐµÐ³ÑÐµ Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°ÑÑ Ð¿ÑÐ¸ Ð±Ð¾Ð»ÑÑÐ¾Ð¼ ÑÐ¸ÑÐ»Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹.",
          },
        },
      },
    },
    backends: {
      backendGroupTitle: ({ backendTitle }: { backendTitle: string }) =>
        `ÐÑÐºÐµÐ½Ð´: ${backendTitle}`,
      defaultDiffItemTitle: ({
        backendTitle,
        diffModeTitle,
      }: {
        backendTitle: string;
        diffModeTitle: string;
      }) => `Diff Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ ${backendTitle}: ${diffModeTitle}`,
      defaultDiffItemSubtitle:
        "Ð ÐµÐ¶Ð¸Ð¼ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¿ÑÐ¸ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐµ ÑÐ°Ð¹Ð»Ð¾Ð² Ñ Ð²ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¼Ð¸ Ð¸ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ð¼Ð¸ Ð´ÐµÐ»ÑÑÐ°Ð¼Ð¸.",
    },
    diffMode: {
      pending: "ÐÐ¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ",
      combined: "ÐÐ±ÑÐµÐ´Ð¸Ð½ÑÐ½Ð½ÑÐ¹",
      included: "ÐÐºÐ»ÑÑÑÐ½Ð½ÑÐµ",
    },
  },

  settingsDesktop: {
    nativeTitleBarTitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐ¾ÐºÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ° Windows',
    nativeTitleBarSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÑÐ°Ð½Ð´Ð°ÑÑÐ½ÑÑ ÑÐ°Ð¼ÐºÑ Ð¸ ÐºÐ½Ð¾Ð¿ÐºÐ¸ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ Ð¾ÐºÐ½Ð¾Ð¼ Windows.',
    nativeTitleBarChangeFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÑÐ¾ÐºÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.',
    nativeTitleBarPersistenceFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð¸Ð»Ð¸ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÑÑÑÐ¾ÐºÐ¸ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°. ÐÐ·Ð¼ÐµÐ½Ð¸ÑÐµ ÐµÑ ÑÐ½Ð¾Ð²Ð°, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾Ð¿ÑÑÐºÑ.',
    title: 'Ð Ð°Ð±Ð¾ÑÐ¸Ð¹ ÑÑÐ¾Ð»',
    footer: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸ÐµÐ¼ Happier Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.',
    backgroundServiceTitle: 'ÐÑÑÐ°Ð²Ð°ÑÑÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¼ Ð² ÑÐ¾Ð½Ðµ',
    backgroundServiceSubtitle: 'Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÐµÑ Ð¾ÑÐ²ÐµÑÐ°ÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð²ÑÑÐ¾Ð´Ð° Ð¸Ð· Happier â Ð½Ð° ÐºÐ°Ð¶Ð´Ð¾Ð¼ ÑÐµÐ»ÐµÐµ, Ðº ÐºÐ¾ÑÐ¾ÑÐ¾Ð¼Ñ Ð¾Ð½ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½: Happier Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑÑÑ Ð¿ÑÐ¸ Ð²ÑÐ¾Ð´Ðµ Ð¸ Ð¾ÑÑÐ°ÑÑÑÑ Ð² ÑÑÑÐ¾ÐºÐµ Ð¼ÐµÐ½Ñ Ð¸Ð»Ð¸ Ð² ÑÐ¸ÑÑÐµÐ¼Ð½Ð¾Ð¼ ÑÑÐµÐµ. ÐÑÐ»Ð¸ Ð²ÑÐºÐ»ÑÑÐ¸ÑÑ, Ð²ÑÑÐ¾Ð´ Ð¸Ð· Happier Ð¾ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ, Ð¸ ÑÐµÐ»ÐµÑÐ¾Ð½ Ð¸ Ð±ÑÐ°ÑÐ·ÐµÑ Ð½Ðµ ÑÐ¼Ð¾Ð³ÑÑ ÑÐ²ÑÐ·Ð°ÑÑÑÑ Ñ ÑÑÐ¸Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ¾Ð¼, Ð¿Ð¾ÐºÐ° Ð²Ñ ÑÐ½Ð¾Ð²Ð° Ð½Ðµ Ð¾ÑÐºÑÐ¾ÐµÑÐµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ.',
    backgroundServiceUnknown: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ° Happier Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð½Ðµ ÑÐ¾Ð¾Ð±ÑÐ°ÐµÑ, Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑÑÑ Ð»Ð¸ ÑÐ¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° Ð¿ÑÐ¸ Ð²ÑÐ¾Ð´Ðµ.',
    backgroundServiceNotSetUp: 'Ð¡ÑÐ°Ð½ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð¿Ð¾ÑÐ»Ðµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°.',
    backgroundServiceChangeFailed: 'ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ Ð½Ðµ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸Ð»Ð¾ÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.',
    trayOpen: 'ÐÑÐºÑÑÑÑ Happier',
    trayQuit: 'ÐÑÐ¹ÑÐ¸ Ð¸Ð· Happier',
    trayQuitKeepServices: 'ÐÑÐ¹ÑÐ¸ Ð¸Ð· Happier (ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ñ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ)',
    trayQuitStopServices: 'ÐÑÐ¹ÑÐ¸ Ð¸Ð· Happier Ð¸ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ',
    trayOpenInHappier: 'ÐÑÐºÑÑÑÑ Ð² Happier',
    traySettings: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸â¦',
    trayStartAtLogin: 'ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ Ð¿ÑÐ¸ Ð²ÑÐ¾Ð´Ðµ',
    trayStopAndQuit: 'ÐÑÐ¹ÑÐ¸ Ð¸Ð· Happier (Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ)',
    trayStart: 'ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ',
    trayRestart: 'ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ',
    trayStop: 'ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ',
    trayUserOwned: 'ÐÐ°ÑÑÑÐ¾ÐµÐ½Ð¾ Ð²Ð½Ðµ Happier',
    trayChecking: 'ÐÑÐ¾Ð²ÐµÑÐºÐ° ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±â¦',
    trayReadFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ',
    trayIncomplete: 'ÐÐµÐºÐ¾ÑÐ¾ÑÑÐµ ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ',
    trayNoServices: 'Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ ÐµÑÑ Ð½Ðµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½',
    trayWorking: 'ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑâ¦',
    trayStopConfirmTitle: ({ relay }: { relay: string }) => `ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Happier Ð´Ð»Ñ ${relay}?`,
    trayStopConfirmBody: ({ relay }: { relay: string }) => `Ð¡ÐµÐ°Ð½ÑÑ Ð°Ð³ÐµÐ½ÑÐ¾Ð², Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÐµ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð´Ð»Ñ ${relay}, Ð·Ð°Ð²ÐµÑÑÐ°ÑÑÑ, Ð¸ ÑÐµÐ»ÐµÑÐ¾Ð½ Ð¸ Ð±ÑÐ°ÑÐ·ÐµÑ Ð½Ðµ ÑÐ¼Ð¾Ð³ÑÑ ÑÐ²ÑÐ·Ð°ÑÑÑÑ Ñ Ð½Ð¸Ð¼ ÑÐ°Ð¼, Ð¿Ð¾ÐºÐ° ÑÐ»ÑÐ¶Ð±Ð° Ð½Ðµ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑÑ ÑÐ½Ð¾Ð²Ð°.`,
    trayStopAllConfirmTitle: 'ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ Happier Ð¸ Ð²ÑÐ¹ÑÐ¸?',
    trayStopAllConfirmBody: 'Ð¡ÐµÐ°Ð½ÑÑ Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð·Ð°Ð²ÐµÑÑÐ°ÑÑÑ, Ð¸ ÑÐµÐ»ÐµÑÐ¾Ð½ Ð¸ Ð±ÑÐ°ÑÐ·ÐµÑ Ð½Ðµ ÑÐ¼Ð¾Ð³ÑÑ ÑÐ²ÑÐ·Ð°ÑÑÑÑ Ñ Ð½Ð¸Ð¼, Ð¿Ð¾ÐºÐ° Ð²Ñ ÑÐ½Ð¾Ð²Ð° Ð½Ðµ Ð¾ÑÐºÑÐ¾ÐµÑÐµ Happier.',
    trayStopConfirmAction: 'ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ',
    trayActionFailedTitle: 'ÐÐµ Ð¿Ð¾Ð»ÑÑÐ¸Ð»Ð¾ÑÑ',
    trayQuitWaitForSystemTasks: "Happier ÐµÑÑ Ð½Ð°ÑÑÑÐ°Ð¸Ð²Ð°ÐµÑ Ð¸Ð»Ð¸ ÑÐ´Ð°Ð»ÑÐµÑ ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÑ. ÐÐ¾Ð¶Ð´Ð¸ÑÐµÑÑ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ Ð²ÑÐ¹ÑÐ¸ ÑÐ½Ð¾Ð²Ð°.",
    trayLoginItemFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ»ÐµÐ¼ÐµÐ½Ñ Ð²ÑÐ¾Ð´Ð° Happier',
    traySessions: ({ count }: { count: string }) => `Ð¡ÐµÐ°Ð½ÑÑ: ${count}`,
    closeStopTitle: 'Ð¡ÐµÑÑÐ¸Ð¸ Ð°Ð³ÐµÐ½ÑÐ° ÐµÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ',
    closeStopBody: 'ÐÐ°ÐºÑÑÑÐ¸Ðµ Happier Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð¸ Ð·Ð°Ð²ÐµÑÑÐ¸Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÐ¸ÐµÑÑ Ð·Ð´ÐµÑÑ ÑÐµÑÑÐ¸Ð¸.',
    closeStopUnknownTitle: 'ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ?',
    closeStopUnknownBody: 'Happier Ð½Ðµ Ð²Ð¸Ð´Ð¸Ñ, ÐºÐ°ÐºÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ. ÐÐ°ÐºÑÑÑÐ¸Ðµ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð¸ Ð·Ð°Ð²ÐµÑÑÐ¸Ñ ÑÐµ, ÑÑÐ¾ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ.',
    closeStopConfirm: 'ÐÑÑ ÑÐ°Ð²Ð½Ð¾ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ',
    closeStopKeep: 'ÐÑÑÐ°Ð²Ð¸ÑÑ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ',
    closeStopFailedBody: 'Happier Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¾Ð½ Ð¾ÑÑÐ°ÑÑÑÑ Ð² ÑÑÑÐ¾ÐºÐµ Ð¼ÐµÐ½Ñ Ð¸Ð»Ð¸ Ð² ÑÐ¸ÑÑÐµÐ¼Ð½Ð¾Ð¼ ÑÑÐµÐµ â Ð¾ÑÑÑÐ´Ð° Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð¿ÑÐ¾Ð±Ð¾Ð²Ð°ÑÑ ÐµÑÑ ÑÐ°Ð·.',
  },

  settingsPets: {
    title: 'ÐÐ¸ÑÐ¾Ð¼ÑÑ',
    previewTitle: 'ÐÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½ Blink',
    previewSubtitle: 'ÐÐµÐ±Ð¾Ð»ÑÑÐ¾Ð¹ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½ Ð´Ð»Ñ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ ÑÐµÑÑÐ¸Ð¸ Ð¸ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ Ðº ÑÐµÐ²ÑÑ.',
    disabledTitle: 'ÐÐ¸ÑÐ¾Ð¼ÑÑ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ',
    disabledSubtitle: 'ÐÐºÐ»ÑÑÐ¸ÑÐµ ÐÐ¸ÑÐ¾Ð¼ÑÐµÐ² Ð² ÑÑÐ½ÐºÑÐ¸ÑÑ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð¾Ð² Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
    disabledByServerTitle: 'ÐÐ¸ÑÐ¾Ð¼ÑÑ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ',
    disabledByServerSubtitle: 'ÐÐ´Ð¼Ð¸Ð½Ð¸ÑÑÑÐ°ÑÐ¾Ñ Ð¾ÑÐºÐ»ÑÑÐ¸Ð» Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ²-ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð¾Ð² Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÑÐ²ÐµÑÐ°.',
    accountTitle: 'ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
    enabledTitle: 'ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ²',
    enabledSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð° Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.',
    companionSizeTitle: 'Ð Ð°Ð·Ð¼ÐµÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°',
    companionSizeSubtitle: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ ÑÐ°Ð·Ð¼ÐµÑ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð° Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
    companionSizeValue: ({ percent }: { percent: number }) => `${percent}%`,
    deviceOverrideTitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ',
    deviceOverrideSubtitle: 'ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð¾ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ° Ð¸Ð· Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.',
    sourceTitle: 'ÐÑÑÐ¾ÑÐ½Ð¸Ðº Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°',
    builtInSubtitle: 'ÐÑÑÑÐ¾ÐµÐ½Ð¾ Ð² Happier.',
    builtInBlinkSubtitle: 'ÐÑÐµÐ²ÑÐ°ÑÐ°ÐµÑ ÑÐ¸Ð³Ð½Ð°Ð»Ñ ÑÐµÑÑÐ¸Ð¸ Ð² ÑÐ¿Ð¾ÐºÐ¾Ð¹Ð½ÑÐµ Ð¼Ð°Ð»ÐµÐ½ÑÐºÐ¸Ðµ Ð¸Ð½Ð´Ð¸ÐºÐ°ÑÐ¾ÑÑ.',
    builtInFurySubtitle: 'Ð¡ÑÑÐµÑÑ-ÑÐµÑÑÐ¸ÑÑÐµÑ ÑÐ»Ð¾Ð¶Ð½ÑÐµ Ð¿Ð¾ÑÐ¾ÐºÐ¸ Ð´Ð¾ Ð¿Ð¾Ð¿Ð°Ð´Ð°Ð½Ð¸Ñ Ð² Ð¿ÑÐ¾Ð´Ð°ÐºÑÐµÐ½.',
    builtInMiloSubtitle: 'ÐÐµÑÐ¶Ð¸Ñ UI Ð² Ð¿Ð¾ÑÑÐ´ÐºÐµ Ð¸ Ð´ÑÐµÐ¼Ð»ÐµÑ Ð½Ð° ÑÐ¿Ð°Ð²ÑÐ¸Ñ ÑÐµÑÑÐ°Ñ.',
    builtInOliSubtitle: 'Ð¢Ð¸ÑÐ¾ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐ¸ÐºÑÑ, Ð¿Ð¾ÐºÐ° ÑÐ±Ð¾ÑÐºÐ° Ð½Ðµ Ð·Ð°Ð¼ÐµÑÐ¸Ð»Ð°.',
    builtInTitiSubtitle: 'Ð Ð°Ð·Ð±Ð¸ÑÐ°ÐµÑ ÑÐµÐ»Ð¸Ð·Ð½ÑÐµ Ð·Ð°Ð¼ÐµÑÐºÐ¸ Ñ ÑÐ¾ÐºÑÑÐ¾Ð¼ senior staff.',
    localLibraryTitle: 'Ð­ÑÐ¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾',
    localLibraryFooter: 'ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¿Ð¸ÑÐ¾Ð¼ÑÑ Ð¾ÑÑÐ°ÑÑÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ, Ð¿Ð¾ÐºÐ° Ð²Ñ Ð½Ðµ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÑÐµÑÐµ Ð¸Ñ Ð² Ð°ÐºÐºÐ°ÑÐ½Ñ.',
    helpDocsTitle: 'Ð¡Ð¿ÑÐ°Ð²ÐºÐ° Ð¿Ð¾ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°Ð¼',
    helpDocsSubtitle: 'ÐÑÐºÑÑÑÑ Ð´Ð¾ÐºÑÐ¼ÐµÐ½ÑÐ°ÑÐ¸Ñ Happier Ð¿Ð¾ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐµ Ð¸ ÑÑÑÑÐ°Ð½ÐµÐ½Ð¸Ñ Ð½ÐµÐ¿Ð¾Ð»Ð°Ð´Ð¾Ðº.',
    detectCodexPetsTitle: 'ÐÐ±Ð½Ð°ÑÑÐ¶Ð¸Ð²Ð°ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ² Codex',
    detectCodexPetsSubtitle: 'ÐÑÐºÐ°ÑÑ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ² Ð² Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Codex homes.',
    detectedCodexPetsTileSubtitle: 'ÐÐ°Ð¹Ð´ÐµÐ½ Ð² Codex Ð¸ Ð³Ð¾ÑÐ¾Ð² Ð¿ÑÐ¸ÑÐ¾ÐµÐ´Ð¸Ð½Ð¸ÑÑÑÑ Ðº ÑÑÐ¾Ð¼Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ñ.',
    detectedCodexPetsEmptyTitle: 'ÐÐ¸ÑÐ¾Ð¼ÑÑ Codex Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ',
    detectedCodexPetsEmptySubtitle: 'Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ° Ð² Codex, Ð·Ð°ÑÐµÐ¼ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ðµ ÑÐ½Ð¾Ð²Ð°.',
    detectedCodexPetsErrorTitle: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð°ÑÑÐ¶Ð¸ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ² Codex',
    detectedCodexPetsErrorSubtitle: 'ÐÑÐ¾Ð²ÐµÑÑÑÐµ, ÑÑÐ¾ daemon Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½, Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.',
    detectedCodexPetsNoTargetTitle: 'ÐÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾Ð³Ð¾ daemon',
    detectedCodexPetsNoTargetSubtitle: 'ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Happier Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ, Ð·Ð°ÑÐµÐ¼ ÑÐ½Ð¾Ð²Ð° Ð¾Ð±Ð½Ð°ÑÑÐ¶ÑÑÐµ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ² Codex.',
    detectedCodexPetsDaemonMismatchTitle: 'ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ daemon Ð´Ð»Ñ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ²',
    detectedCodexPetsDaemonMismatchSubtitle: 'Ð­ÑÐ¾Ñ daemon ÐµÑÐµ Ð½Ðµ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÑÐµÑ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ². ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ stack Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.',
    useOnThisDeviceTitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ',
    useOnThisDeviceSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ° Ð±ÐµÐ· Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.',
    importedLocalSubtitle: 'ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾ Ð¸Ð· Codex Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
    removeFromDeviceTitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°',
    removeFromDeviceSubtitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÐ¾Ð³Ð¾ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ° Ñ ÑÑÐ¾Ð³Ð¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°.',
    accountLibraryTitle: 'ÐÐ¸Ð±Ð»Ð¸Ð¾ÑÐµÐºÐ° Ð°ÐºÐºÐ°ÑÐ½ÑÐ°',
    accountLibraryFooter: 'Ð¡Ð¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ Ð¿Ð¸ÑÐ¾Ð¼ÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½Ñ Ð½Ð° Ð²Ð°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ñ Ñ Ð²ÑÐ¾Ð´Ð¾Ð¼ Ð² Ð°ÐºÐºÐ°ÑÐ½Ñ.',
    accountPetTileSubtitle: 'Ð¡Ð¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾ Ð¸Ð· Ð²Ð°ÑÐµÐ³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.',
    removeFromDeviceDaemonErrorTitle: 'Ð£Ð´Ð°Ð»ÐµÐ½Ð¾ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾; Ð¾ÑÐ¸ÑÑÐºÐ° Ð´ÐµÐ¼Ð¾Ð½Ð° Ð½Ðµ ÑÐ´Ð°Ð»Ð°ÑÑ',
    removeFromDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `ÐÐ¸ÑÐ¾Ð¼ÐµÑ ÑÐ´Ð°Ð»ÐµÐ½ Ð¸Ð· ÑÐ¿Ð¸ÑÐºÐ° ÑÑÐ¾Ð³Ð¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°, Ð½Ð¾ Ð¾ÑÐ¸ÑÑÐºÐ° Ð´ÐµÐ¼Ð¾Ð½Ð° Ð²ÐµÑÐ½ÑÐ»Ð° ${code}.`,
    importToDeviceDaemonErrorTitle: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°',
    importToDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `ÐÐµÐ¼Ð¾Ð½ Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÑÐ¾Ð³Ð¾ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°. Ð¡Ð½Ð¾Ð²Ð° Ð¾Ð±Ð½Ð°ÑÑÐ¶ÑÑÐµ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ² Codex Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ. (${code})`,
    importToAccountTitle: 'ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð² Ð°ÐºÐºÐ°ÑÐ½Ñ',
    importToAccountSubtitle: 'ÐÐ°Ð³ÑÑÐ·Ð¸ÑÐµ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ð³Ð¾ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ° Ð´Ð»Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð½Ð° ÑÐ°Ð·Ð½ÑÑ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ñ.',
    desktopOverlayTitle: 'ÐÐ²ÐµÑÐ»ÐµÐ¹ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ ÑÑÐ¾Ð»Ð°',
    overlayTrayTitle: 'ÐÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°',
    overlayStatusWaiting: 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ',
    overlayStatusFailed: 'ÐÑÐ¸Ð±ÐºÐ°',
    overlayStatusReview: 'ÐÑÐ¾Ð²ÐµÑÐºÐ°',
    overlayStatusRunning: 'ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ',
    overlayQuickReplyPlaceholder: 'ÐÑÑÑÑÑÐ¹ Ð¾ÑÐ²ÐµÑ',
    overlayReplyAction: 'ÐÑÐ²ÐµÑÐ¸ÑÑ',
    overlayQuickReplyAction: 'ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð±ÑÑÑÑÑÐ¹ Ð¾ÑÐ²ÐµÑ',
    overlayDismissAction: 'Ð¡ÐºÑÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ',
    overlayTuckAction: 'Ð¡Ð¿ÑÑÑÐ°ÑÑ',
    overlayClosePetAction: 'ÐÐ°ÐºÑÑÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°',
    desktopOverlayEnabledTitle: 'ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¾Ð²ÐµÑÐ»ÐµÐ¹ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ ÑÑÐ¾Ð»Ð°',
    desktopOverlayEnabledSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ° Ð² Ð¿ÑÐ¾Ð·ÑÐ°ÑÐ½Ð¾Ð¼ Ð¾ÐºÐ½Ðµ-ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ðµ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ ÑÑÐ¾Ð»Ð°.',
    desktopOverlayDeviceOverrideTitle: 'ÐÐ²ÐµÑÐ»ÐµÐ¹ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ ÑÑÐ¾Ð»Ð° Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ',
    desktopOverlayVisibilityModeTitle: 'ÐÐ¸Ð´Ð¸Ð¼Ð¾ÑÑÑ Ð¾Ð²ÐµÑÐ»ÐµÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ',
    desktopOverlayVisibilityModeSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ¾Ð³Ð´Ð° Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ° Ð½Ð° ÑÐ°Ð±Ð¾ÑÐµÐ¼ ÑÑÐ¾Ð»Ðµ.',
    desktopOverlayResetPositionTitle: 'Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾Ð·Ð¸ÑÐ¸Ñ',
    desktopOverlayResetPositionSubtitle: 'ÐÐµÑÐ½ÑÑÑ Ð¾Ð²ÐµÑÐ»ÐµÐ¹ Ð² Ð¿ÑÐ°Ð²ÑÐ¹ Ð½Ð¸Ð¶Ð½Ð¸Ð¹ ÑÐ³Ð¾Ð».',
    overrideInherit: 'ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°',
    overrideEnabled: 'ÐÐºÐ»ÑÑÐµÐ½Ð¾',
    overrideDisabled: 'ÐÑÐºÐ»ÑÑÐµÐ½Ð¾',
    visibilityModeInherit: 'ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°',
    visibilityModeAlwaysWhenEnabled: 'ÐÑÐµÐ³Ð´Ð°, ÐºÐ¾Ð³Ð´Ð° Ð²ÐºÐ»ÑÑÐµÐ½Ð¾',
    visibilityModeAttentionOrActive: 'ÐÐ½Ð¸Ð¼Ð°Ð½Ð¸Ðµ Ð¸Ð»Ð¸ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ',
    visibilityModeAttentionOnly: 'Ð¢Ð¾Ð»ÑÐºÐ¾ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ðµ',
  },

  settingsNotifications: {
        mutePhoneWhenComputerFocusedTitle: "ÐÑÐºÐ»ÑÑÐ°ÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ ÑÐµÐ»ÐµÑÐ¾Ð½Ð° Ð¿ÑÐ¸ ÑÐ°Ð±Ð¾ÑÐµ Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ",
        mutePhoneWhenComputerFocusedSubtitle: "ÐÐµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Â«ÐÐ¾ÑÐ¾Ð²Ð¾Â» Ð¸ Ð·Ð°Ð¿ÑÐ¾ÑÑ, Ð¿Ð¾ÐºÐ° ÑÐ¾ÑÑ Ð±Ñ Ð¾Ð´Ð½Ð¾ Ð¾ÐºÐ½Ð¾ Happier Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð¸Ð¼ÐµÐµÑ ÑÐ¾ÐºÑÑ. ÐÐ½Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²ÑÑÑÑ, ÐºÐ¾Ð³Ð´Ð° Ð½Ð¸ Ð¾Ð´Ð½Ð¾ Ð¾ÐºÐ½Ð¾ Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð½Ðµ Ð±ÑÐ´ÐµÑ Ð² ÑÐ¾ÐºÑÑÐµ.",
    push: {
      title: "Push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ",
      footer:
        "Ð­ÑÐ¸ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑÑÑ Ð²Ð°ÑÐ¸Ð¼ CLI ÑÐµÑÐµÐ· Expo, ÐºÐ¾Ð³Ð´Ð° Ð²Ð°ÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸ ÑÑÐµÐ±ÑÐµÑÑÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ðµ.",
      enabledSubtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
      troubleshootTitle: "Ð£ÑÑÑÐ°Ð½ÐµÐ½Ð¸Ðµ Ð½ÐµÐ¿Ð¾Ð»Ð°Ð´Ð¾Ðº",
      troubleshootSubtitle: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð¸ Ð·Ð°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
    },
    connectedServices: {
      title: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
      footer: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸ÑÐ¼Ð¸ Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ð¸ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¸ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¸ ÐºÐ²Ð¾ÑÑ.",
      accountSwitch: {
        title: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
        subtitle: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° Happier Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÐµÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ð° Ð´ÑÑÐ³Ð¾Ð¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ",
      },
      quotaBlocked: {
        title: "ÐÐ²Ð¾ÑÐ° Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð°",
        subtitle: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¸Ð·-Ð·Ð° Ð¸ÑÑÐµÑÐ¿Ð°Ð½Ð½Ð¾Ð¹ ÐºÐ²Ð¾ÑÑ",
      },
      quotaRecovered: {
        title: "ÐÐ²Ð¾ÑÐ° Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°",
        subtitle: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ ÑÐ½Ð¾Ð²Ð° Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ",
      },
    },
    pushPriming: {
        title: 'ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ?',
        body: 'Happier Ð¼Ð¾Ð¶ÐµÑ ÑÐ¾Ð¾Ð±ÑÐ°ÑÑ, ÐºÐ¾Ð³Ð´Ð° Ð°Ð³ÐµÐ½Ñ Ð·Ð°Ð²ÐµÑÑÐ¸Ð» ÑÐ°Ð±Ð¾ÑÑ, Ð½ÑÐ¶Ð½Ð¾ ÑÐµÑÐµÐ½Ð¸Ðµ Ð¾ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¸ Ð¸Ð»Ð¸ Ð¾Ð½ Ð¶Ð´ÑÑ Ð²Ð°Ñ. Ð­ÑÐ¾ Ð¼Ð¾Ð¶Ð½Ð¾ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ Ð² Ð»ÑÐ±Ð¾Ð¹ Ð¼Ð¾Ð¼ÐµÐ½Ñ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ.',
        accept: 'ÐÐºÐ»ÑÑÐ¸ÑÑ',
        decline: 'ÐÐµ ÑÐµÐ¹ÑÐ°Ñ',
        blockedTitle: 'Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ñ',
        blockedBody: 'Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ Ð² ÑÐ¸ÑÑÐµÐ¼Ð½ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ. ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸, ÑÑÐ¾Ð±Ñ ÑÐ°Ð·ÑÐµÑÐ¸ÑÑ Ð¸Ñ.',
        openSettings: 'ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸',
        openSettingsFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÑÑÑÑ ÑÐ¸ÑÑÐµÐ¼Ð½ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸.',
    },
    pushTroubleshooting: {
            remoteTest: {
                title: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐ¹ ÑÐµÑÑ",
                subtitle: "ÐÑÐ¿ÑÐ°Ð²ÑÑÐµ Ð½Ð°ÑÑÐ¾ÑÑÐµÐµ push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ðµ Ð½Ð° ÑÑÐ¾Ñ ÑÐµÐ»ÐµÑÐ¾Ð½ ÑÐµÑÐµÐ· ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ, Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¹ Ðº ÑÑÐ¾Ð¼Ñ Home.",
                notRegistered: "ÐÐ°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÑÐ¹ÑÐµ ÑÐ¾ÐºÐµÐ½ ÑÑÐ¾Ð³Ð¾ ÑÐµÐ»ÐµÑÐ¾Ð½Ð° Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
                noMachine: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ðº ÑÑÐ¾Ð¼Ñ Home Ð´Ð»Ñ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÑÐ°.",
                accepted: "Push-ÑÐµÑÐ²Ð¸Ñ Ð¿ÑÐ¸Ð½ÑÐ» ÑÐµÑÑ. Ð­ÑÐ¾ Ð½Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´Ð°ÐµÑ Ð¿Ð¾Ð»ÑÑÐµÐ½Ð¸Ðµ Ð¸Ð»Ð¸ Ð¿Ð¾ÐºÐ°Ð· Ð½Ð° ÑÐµÐ»ÐµÑÐ¾Ð½Ðµ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ.",
                rejected: "Push-ÑÐµÑÐ²Ð¸Ñ Ð½Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸Ð» Ð¿ÑÐ¸ÑÐ¼. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð¸ ÑÐµÐ³Ð¸ÑÑÑÐ°ÑÐ¸Ñ Ð¿ÐµÑÐµÐ´ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¿Ð¾Ð¿ÑÑÐºÐ¾Ð¹.",
                invalidCredentials: "ÐÐ¾ÑÑÐ°Ð²ÑÐ¸Ðº push Ð¾ÑÐºÐ»Ð¾Ð½Ð¸Ð» ÑÑÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ APNs Ð¸Ð»Ð¸ FCM.",
                unsupported: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ CLI Happier Ð½Ð° Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð´Ð»Ñ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÑ ÑÐµÑÑÐ¾Ð².",
                unconfirmed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ ÑÐµÐ·ÑÐ»ÑÑÐ°Ñ. ÐÐ°Ð¿ÑÐ¾Ñ ÐµÑÑ Ð¼Ð¾Ð¶ÐµÑ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑÑÑ; Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð¿ÐµÑÐµÐ´ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¿Ð¾Ð¿ÑÑÐºÐ¾Ð¹.",
            },
      status: {
        title: "Ð¡ÑÐ°ÑÑÑ",
        footer: "ÐÑÐ¾Ð²ÐµÑÑÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°, ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ ÐÐ¡ Ð¸ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ÑÐµÐ³Ð¸ÑÑÑÐ°ÑÐ¸Ð¸ Ð½Ð° ÑÐµÑÐ²ÐµÑÐµ.",
        accountSettingTitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
        accountSettingEnabledSubtitle: "Push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð²ÐºÐ»ÑÑÐµÐ½Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
        accountSettingDisabledSubtitle: "Push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
      },
      permission: {
        title: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ",
        loading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°â¦",
        loadingSubtitle: "ÐÑÐ¾Ð²ÐµÑÑÐµÐ¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹",
        runtimeUnavailable: 'ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾',
        runtimeUnavailableSubtitle: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±ÑÐ°ÑÐ¸ÑÑÑÑ Ðº ÑÐ»ÑÐ¶Ð±Ðµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
        runtimeTimeoutSubtitle: 'Ð¡Ð»ÑÐ¶Ð±Ð° ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹ Ð½Ðµ Ð¾ÑÐ²ÐµÑÐ¸Ð»Ð°. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ðº ÑÐµÑÐ²ÐµÑÑ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÐºÐ¸ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.',
        unsupported: "ÐÐµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
        unsupportedSubtitle: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ push Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ Ð² Ð²ÐµÐ±-Ð²ÐµÑÑÐ¸Ð¸.",
        allowed: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¾",
        allowedSubtitle: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ ÑÐ°Ð·ÑÐµÑÐµÐ½Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ.",
        denied: "ÐÐ°Ð¿ÑÐµÑÐµÐ½Ð¾",
        notRequested: "ÐÐµ Ð·Ð°Ð¿ÑÐ¾ÑÐµÐ½Ð¾",
        canAskAgainSubtitle: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð¿ÑÐ¾ÑÐ¸ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ.",
        openSettingsSubtitle: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¾ÑÐºÑÑÑÑ ÑÐ¸ÑÑÐµÐ¼Ð½ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸.",
      },
      token: {
        title: "Ð­ÑÐ¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾",
        subtitle: ({ fingerprint }: { fingerprint: string }) =>
          `Ð¢ÐµÐºÑÑÐ¸Ð¹ ÑÐ¾ÐºÐµÐ½: ${fingerprint}`,
        unavailableSubtitle: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð»ÑÑÐ¸ÑÑ push-ÑÐ¾ÐºÐµÐ½ Expo.",
        checkingSubtitle: 'Ð§ÑÐµÐ½Ð¸Ðµ ÑÐ¾ÐºÐµÐ½Ð° ÑÑÐ¾Ð³Ð¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°â¦',
        runtimeUnavailableSubtitle: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±ÑÐ°ÑÐ¸ÑÑÑÑ Ðº ÑÐ»ÑÐ¶Ð±Ðµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
        runtimeTimeoutSubtitle: 'Ð¡Ð»ÑÐ¶Ð±Ð° ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹ Ð½Ðµ Ð¾ÑÐ²ÐµÑÐ¸Ð»Ð° Ð²Ð¾Ð²ÑÐµÐ¼Ñ.',
        deviceUnavailableSubtitle: 'Ð­ÑÐ° ÑÐ±Ð¾ÑÐºÐ° Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð²ÑÐ´Ð°ÑÑ push-ÑÐ¾ÐºÐµÐ½. Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð²ÐºÐ»ÑÑÐµÐ½Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐ±Ð¾ÑÐºÐ¸.',
        registered: "ÐÐ°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½",
      },
      actions: {
        title: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
        footer: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÑÐ¸ ÑÐ°Ð³Ð¸, ÐµÑÐ»Ð¸ push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð½Ðµ Ð¿ÑÐ¸ÑÐ¾Ð´ÑÑ.",
        requestPermissionTitle: "ÐÐ°Ð¿ÑÐ¾ÑÐ¸ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ",
        requestPermissionSubtitle: "ÐÐ¾Ð¿ÑÐ¾ÑÐ¸ÑÑ ÐÐ¡ Ð²ÑÐ´Ð°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ Ð½Ð° ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ.",
        reregisterTitle: "ÐÐµÑÐµÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ¾ÐºÐµÐ½",
        reregisterSubtitle: "Ð¡Ð½Ð¾Ð²Ð° Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ¾ÐºÐµÐ½ ÑÑÐ¾Ð³Ð¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð° Ð½Ð° ÑÐµÑÐ²ÐµÑ.",
        refreshTitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ",
        refreshSubtitle: "ÐÐµÑÐµÐ·Ð°Ð³ÑÑÐ·Ð¸ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ, ÑÐ¾ÐºÐµÐ½ Ð¸ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð° Ð½Ð° ÑÐµÑÐ²ÐµÑÐµ.",
      },
      devices: {
        title: "ÐÐ°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
        footer: ({ count, serverUrl }: { count: string; serverUrl: string }) =>
          `${count} ÑÐ¾ÐºÐµÐ½(Ð¾Ð²) Ð½Ð° ${serverUrl}`,
        emptyTitle: "ÐÐµÑ ÑÑÑÑÐ¾Ð¹ÑÑÐ²",
        emptySubtitle: "ÐÐ° ÑÐµÑÐ²ÐµÑÐµ Ð½ÐµÑ Ð·Ð°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÑ push-ÑÐ¾ÐºÐµÐ½Ð¾Ð² Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.",
        clientServerUrl: ({ url }: { url: string }) => `Ð¡ÐµÑÐ²ÐµÑ: ${url}`,
        registeredAt: ({ at }: { at: string }) => `ÐÐ°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾: ${at}`,
        lastSeenAt: ({ at }: { at: string }) => `ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ: ${at}`,
        thisDevice: "Ð­ÑÐ¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾",
      },
      loadError: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ ÑÑÐ°ÑÑÑ push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹.",
      authRequired: "ÐÐ¾Ð¹Ð´Ð¸ÑÐµ Ð² Ð°ÐºÐºÐ°ÑÐ½Ñ, ÑÑÐ¾Ð±Ñ ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸ÑÐ¼Ð¸.",
      remove: {
        confirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾",
        confirmBody: ({ fingerprint }: { fingerprint: string }) =>
          `Ð£Ð´Ð°Ð»Ð¸ÑÑ push-ÑÐ¾ÐºÐµÐ½ ${fingerprint}?`,
        error: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ push-ÑÐ¾ÐºÐµÐ½.",
      },
    },
    webhooks: {
      title: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð²ÐµÐ±ÑÑÐºÐ°",
      footer: "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð¾Ð± ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸ÑÑ Ð´Ð¾Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»ÑÐ½ÑÐ¼ ÐºÐ¾Ð½ÐµÑÐ½ÑÐ¼ ÑÐ¾ÑÐºÐ°Ð¼ Ð²ÐµÐ±-Ð¿ÐµÑÐµÑÐ²Ð°ÑÑÐ¸ÐºÐ° Ð² ÑÑÐ¾Ð¹ ÑÑÐµÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸.",
      addTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð²ÐµÐ±ÑÑÐº",
      addSubtitle: "ÐÐ¾ÑÑÐ°Ð²Ð»ÑÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð½Ð° Ð´ÑÑÐ³ÑÑ ÐºÐ¾Ð½ÐµÑÐ½ÑÑ ÑÐ¾ÑÐºÑ",
      emptyTitle: "ÐÐµÑ ÐºÐ°Ð½Ð°Ð»Ð¾Ð² Ð²ÐµÐ±ÑÑÐºÐ¾Ð²",
      emptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð²ÐµÐ±ÑÑÐº Ð´Ð»Ñ Ð´Ð¾ÑÑÐ°Ð²ÐºÐ¸ ÑÐ¾Ð±ÑÑÐ¸Ð¹ ÑÐ´Ð°Ð»ÐµÐ½Ð½Ð¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸ Ð·Ð° Ð¿ÑÐµÐ´ÐµÐ»Ñ Expo.",
      enabledTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð²ÐµÐ±ÑÑÐº",
      enabledSubtitle: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð²ÐµÐ±ÑÑÐºÐ° Ð²ÐºÐ»ÑÑÐµÐ½Ñ",
      disabledSubtitle: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð²ÐµÐ±ÑÑÐºÐ° Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ",
      channelEnabledSubtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ ÑÑÐ¾Ð¹ ÐºÐ¾Ð½ÐµÑÐ½Ð¾Ð¹ ÑÐ¾ÑÐºÐµ Ð¿Ð¾Ð»ÑÑÐ°ÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð¾Ð± Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸",
      urlPromptTitle: "URL Ð²ÐµÐ±ÑÑÐºÐ°",
      urlPromptSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐµÐ»ÐµÐ²Ð¾Ð¹ URL-Ð°Ð´ÑÐµÑ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð²ÐµÐ±-Ð¿ÐµÑÐµÑÐ²Ð°ÑÑÐ¸ÐºÐ° ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹.",
      urlPromptPlaceholder: 'https://hooks.example.test/notify',
      invalidUrlTitle: "ÐÐµÐ²ÐµÑÐ½ÑÐ¹ URL Ð²ÐµÐ±ÑÑÐºÐ°",
      invalidUrlSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½ÑÐ¹ URL-Ð°Ð´ÑÐµÑ HTTP Ð¸Ð»Ð¸ HTTPS.",
      deleteTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð²ÐµÐ±ÑÑÐº",
      deleteConfirm: ({ url }: { url: string }) =>
        `ÐÑÐµÐºÑÐ°ÑÐ¸ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð½Ð° ${url}?`,
      signingSecretTitle: "Ð¡ÐµÐºÑÐµÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ°Ð½Ð¸Ñ",
      signingSecretEmptySubtitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð¾Ð±ÑÐ¸Ð¹ ÑÐµÐºÑÐµÑ Ð´Ð»Ñ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ¸ Ð¿Ð¾Ð»ÐµÐ·Ð½ÑÑ Ð´Ð°Ð½Ð½ÑÑ Ð²ÐµÐ±-Ð¿ÐµÑÐµÑÐ²Ð°ÑÑÐ¸ÐºÐ°.",
      signingSecretConfiguredSubtitle: "ÐÐ¾Ð»ÐµÐ·Ð½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Webhook Ð¿Ð¾Ð´Ð¿Ð¸ÑÑÐ²Ð°ÑÑÑÑ Ð¾Ð±ÑÐ¸Ð¼ ÑÐµÐºÑÐµÑÐ¾Ð¼.",
      signingSecretPromptTitle: "Ð¡ÐµÐºÑÐµÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ¸ Ð²ÐµÐ±ÑÑÐºÐ°",
      signingSecretPromptSubtitleAdd: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¾Ð±ÑÐ¸Ð¹ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ°ÑÑ ÑÑÑ Ð¿Ð¾Ð»ÐµÐ·Ð½ÑÑ Ð½Ð°Ð³ÑÑÐ·ÐºÑ Ð²ÐµÐ±-Ð¿ÐµÑÐµÑÐ²Ð°ÑÑÐ¸ÐºÐ°.",
      signingSecretPromptSubtitleReplace: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð½Ð¾Ð²ÑÐ¹ Ð¾Ð±ÑÐ¸Ð¹ ÑÐµÐºÑÐµÑ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ ÑÐµÐºÑÐµÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ¸.",
      signingSecretPromptPlaceholder: "Ð¾Ð±ÑÐ¸Ð¹ ÑÐµÐºÑÐµÑ",
      signingSecretClearAction: "ÐÑÐ¸ÑÑÐ¸ÑÑ ÑÐµÐºÑÐµÑ",
      readyTitle: "ÐÐ¾ÑÐ¾Ð²ÑÐ¹",
      readySubtitle: "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ, ÐºÐ¾Ð³Ð´Ð° ÑÐ¾Ð´ Ð·Ð°ÐºÐ¾Ð½ÑÐ¸ÑÑÑ Ð¸ Ð°Ð³ÐµÐ½Ñ Ð±ÑÐ´ÐµÑ Ð¶Ð´Ð°ÑÑ Ð²Ð°ÑÐµÐ¹ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ.",
      readyPreviewTitle: "ÐÑÐµÐ²ÑÑ Ð³Ð¾ÑÐ¾Ð²ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
      readyPreviewSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐµÐºÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¿Ð¾Ð¼Ð¾ÑÐ½Ð¸ÐºÐ° Ð² Ð³Ð¾ÑÐ¾Ð²ÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð²ÐµÐ±ÑÑÐºÐ°.",
      requestPreviewTitle: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð²",
      requestPreviewSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ, ÑÑÐµÐ±ÑÑÑÐ¸Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ, Ð²Ð¾Ð¿ÑÐ¾ÑÑ Ð¸ Ð²Ð°ÑÐ¸Ð°Ð½ÑÑ Ð¾ÑÐ²ÐµÑÐ°. ÐÐ½Ð¸ Ð¼Ð¾Ð³ÑÑ Ð¿Ð¾ÑÐ²Ð¸ÑÑÑÑ Ð½Ð° ÑÐºÑÐ°Ð½Ðµ Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÐ¸.",
      permissionRequestsTitle: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð½Ð° ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ",
      permissionRequestsSubtitle: "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° ÑÐµÐ°Ð½Ñ Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
      userActionsTitle: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð½Ð° Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ",
      userActionsSubtitle: "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° ÑÐµÐ°Ð½ÑÑ ÑÑÐµÐ±ÑÐµÑÑÑ Ð¾ÑÐ²ÐµÑ Ð¸Ð»Ð¸ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ.",
    },
    badges: {
      title: "ÐÐ½Ð°ÑÐºÐ¸ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ",
      footer: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ Ð²Ð»Ð¸ÑÐµÑ Ð½Ð° Ð·Ð½Ð°ÑÐ¾Ðº Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
      enabledTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð·Ð½Ð°ÑÐºÐ¸",
      enabledSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð·Ð½Ð°ÑÐ¾Ðº Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ, ÐºÐ¾Ð³Ð´Ð° ÑÑÐµÐ±ÑÐµÑÑÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ðµ",
      unreadTitle: "ÐÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
      unreadSubtitle: "Ð¡ÑÐ¸ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ñ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½Ð¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑÑ Ð² ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐµ",
      permissionRequestsTitle: "ÐÐ°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
      permissionRequestsSubtitle: "Ð¡ÑÐ¸ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸, Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
      userActionsTitle: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹",
      userActionsSubtitle: "Ð¡ÑÐ¸ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸, Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð¾ÑÐ²ÐµÑÐ° Ð¸Ð»Ð¸ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ",
      queuedTitle: "ÐÐ¶Ð¸Ð´Ð°ÐµÑ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸",
      queuedSubtitle: "Ð¡ÑÐ¸ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ñ Ð¾ÑÐµÑÐµÐ´ÑÑ ÑÐ°Ð±Ð¾ÑÑ, ÐºÐ¾ÑÐ¾ÑÑÑ Ð½ÑÐ¶Ð½Ð¾ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ",
      friendRequestsTitle: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð² Ð´ÑÑÐ·ÑÑ",
      friendRequestsSubtitle: "ÐÐ¾Ð±Ð°Ð²Ð»ÑÑÑ Ð²ÑÐ¾Ð´ÑÑÐ¸Ðµ Ð·Ð°Ð¿ÑÐ¾ÑÑ Ð² Ð´ÑÑÐ·ÑÑ Ðº ÑÐ¸ÑÐ»Ð¾Ð²Ð¾Ð¼Ñ Ð·Ð½Ð°ÑÐºÑ",
      desktopDotTitle: "Ð¢Ð¾ÑÐºÐ° Ð² Ð´Ð¾ÐºÐµ (Ð´ÐµÑÐºÑÐ¾Ð¿)",
      desktopDotSubtitle: "ÐÐ° Ð´ÐµÑÐºÑÐ¾Ð¿Ðµ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ¾ÑÐºÑ, ÐºÐ¾Ð³Ð´Ð° ÐµÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð½ÐµÑÐ¸ÑÐ»Ð¾Ð²Ð°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ Ð²Ð¾ Ð²ÑÐ¾Ð´ÑÑÐ¸Ñ",
    },
    local: {
      title: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ",
      footer: "Ð­ÑÐ¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð²Ð»Ð¸ÑÑÑ Ð½Ð° ÑÐ¾, ÐºÐ°Ðº ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
      enabledSubtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ ÑÑÐ¾Ð¼Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ñ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ",
      readyTitle: "ÐÐ¾ÑÐ¾Ð²ÑÐ¹",
      readySubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ðµ Ð¾Ð± Ð¾ÐºÐ¾Ð½ÑÐ°Ð½Ð¸Ð¸ Ð¿Ð¾Ð²Ð¾ÑÐ¾ÑÐ°",
      readyPreviewTitle: "ÐÑÐµÐ²ÑÑ Ð³Ð¾ÑÐ¾Ð²ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
      readyPreviewSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾Ð¼Ð¾ÑÐ½Ð¸ÐºÐ° Ð² Ð³Ð¾ÑÐ¾Ð²ÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
      requestPreviewTitle: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð²",
      requestPreviewSubtitle: "ÐÐºÐ»ÑÑÐ°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ, ÑÑÐµÐ±ÑÑÑÐ¸Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ, Ð²Ð¾Ð¿ÑÐ¾ÑÑ Ð¸ Ð²Ð°ÑÐ¸Ð°Ð½ÑÑ Ð¾ÑÐ²ÐµÑÐ° Ð² Ð´Ð°Ð½Ð½ÑÐµ ÑÑÐ¾Ð³Ð¾ Ð²ÐµÐ±ÑÑÐºÐ°.",
      permissionRequestsTitle: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð½Ð° ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ",
      permissionRequestsSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ðµ, ÐºÐ¾Ð³Ð´Ð° ÑÐµÐ°Ð½Ñ ÑÑÐµÐ±ÑÐµÑ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
      userActionsTitle: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð½Ð° Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ",
      userActionsSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ðµ, ÐºÐ¾Ð³Ð´Ð° ÑÐµÐ°Ð½ÑÑ ÑÑÐµÐ±ÑÐµÑÑÑ Ð²Ð°ÑÐµ ÑÑÐ°ÑÑÐ¸Ðµ",
    },
    desktop: {
      title: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ ÑÑÐ¾Ð»Ð°",
      footer: "ÐÑÐ¾Ð²ÐµÑÑÐµÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Ð´Ð¾ÑÑÐ°Ð²ÐºÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ desktop-Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ.",
      permission: {
        title: "Ð¡Ð¸ÑÑÐµÐ¼Ð½Ð¾Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ",
        checkingSubtitle: "ÐÑÐ¾Ð²ÐµÑÑÐµÐ¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹ macOS",
        grantedSubtitle: "macOS ÑÐ°Ð·ÑÐµÑÐ°ÐµÑ ÑÑÐ¾Ð¼Ñ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ",
        notGrantedSubtitle: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð¿ÑÐ¾ÑÐ¸ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹ macOS",
        errorSubtitle: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ð¹ macOS",
      },
    },
    foregroundBehavior: {
      title: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸",
      footer:
        "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸ÑÐ¼Ð¸, Ð¿Ð¾ÐºÐ° Ð²Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÐµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ. Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð´Ð»Ñ Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°ÐµÐ¼Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Ð²ÑÐµÐ³Ð´Ð° ÑÐºÑÑÐ²Ð°ÑÑÑÑ.",
      full: "ÐÐ¾Ð»Ð½ÑÐµ",
      fullDescription: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð±Ð°Ð½Ð½ÐµÑ Ð¸ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð¸ÑÑ Ð·Ð²ÑÐº",
      silent: "Ð¢Ð¸ÑÐ¸Ðµ",
      silentDescription: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð±Ð°Ð½Ð½ÐµÑ Ð±ÐµÐ· Ð·Ð²ÑÐºÐ°",
      off: "ÐÑÐºÐ».",
      offDescription: "Ð¢Ð¾Ð»ÑÐºÐ¾ Ð·Ð½Ð°ÑÐ¾Ðº, Ð±ÐµÐ· Ð±Ð°Ð½Ð½ÐµÑÐ°",
    },
    types: {
      title: "Ð¢Ð¸Ð¿Ñ",
      footer: "ÐÑÐºÐ»ÑÑÐ¸ÑÐµ Ð¾ÑÐ´ÐµÐ»ÑÐ½ÑÐµ ÑÐ¸Ð¿Ñ, ÐµÑÐ»Ð¸ Ð²Ð°Ð¼ Ð½ÑÐ¶Ð½Ñ Ð½Ðµ Ð²ÑÐµ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ.",
      ready: {
        title: "ÐÐ¾ÑÐ¾Ð²Ð¾",
        subtitle:
          "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° ÑÐ¾Ð´ Ð·Ð°Ð²ÐµÑÑÑÐ½ Ð¸ Ð°Ð³ÐµÐ½Ñ Ð¶Ð´ÑÑ Ð²Ð°ÑÐµÐ¹ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
      },
      readyPreview: {
        title: "ÐÑÐµÐ²ÑÑ Ð³Ð¾ÑÐ¾Ð²ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
        subtitle: "ÐÐºÐ»ÑÑÐ¸ÑÐµ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐµÐºÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¿Ð¾Ð¼Ð¾ÑÐ½Ð¸ÐºÐ° Ð² push-ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ Ð¾ Ð³Ð¾ÑÐ¾Ð²ÑÑ Ð¿Ð¾Ð²Ð¾ÑÐ¾ÑÐ°Ñ.",
      },
      requestPreview: {
          title: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð²",
          subtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ, ÑÑÐµÐ±ÑÑÑÐ¸Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ, Ð²Ð¾Ð¿ÑÐ¾ÑÑ Ð¸ Ð²Ð°ÑÐ¸Ð°Ð½ÑÑ Ð¾ÑÐ²ÐµÑÐ°. ÐÐ½Ð¸ Ð¼Ð¾Ð³ÑÑ Ð¿Ð¾ÑÐ²Ð¸ÑÑÑÑ Ð½Ð° ÑÐºÑÐ°Ð½Ðµ Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÐ¸.",
      },
      permissionRequests: {
        title: "ÐÐ°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
        subtitle:
          "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° ÑÐµÑÑÐ¸Ñ Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð° Ð¸ Ð¶Ð´ÑÑ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
      },
      userActions: {
        title: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹",
        subtitle:
          "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° ÑÐµÑÑÐ¸Ð¸ Ð½ÑÐ¶ÐµÐ½ Ð¾ÑÐ²ÐµÑ Ð¸Ð»Ð¸ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ",
      },
    },
  },

    notifications: {
        permissionActionNeedsReview: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ Ð¾ÑÐ²ÐµÑ, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð½ÑÐ¹ Ð¸Ð· ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð·Ð°Ð¿ÑÐ¾ÑÑ, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ Ð¾ÑÐ²ÐµÑÐ°ÑÑ ÑÐ½Ð¾Ð²Ð°.",
        permissionActionReviewUnavailable: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÑÑÑÑ Home Ð¸ Ð°ÐºÐºÐ°ÑÐ½Ñ ÑÑÐ¾Ð³Ð¾ Ð¾ÑÐ²ÐµÑÐ°. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐ¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ðµ Ð¸ Ð²ÑÐ¾Ð´ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ, Ð·Ð°ÑÐµÐ¼ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð·Ð°Ð¿ÑÐ¾ÑÑ.",
      actions: {
            reviewPendingRequests: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð·Ð°Ð¿ÑÐ¾ÑÑ",
            questionReply: "ÐÑÐ²ÐµÑÐ¸ÑÑ",
            questionPlaceholder: "ÐÐ°Ñ Ð¾ÑÐ²ÐµÑ",
        allow: 'Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ',
        deny: 'ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ',
        answer: 'ÐÑÐ²ÐµÑÐ¸ÑÑ',
      },
      activity: {
        defaultSessionTitle: "Ð¡ÐµÑÑÐ¸Ñ",
        readyFallbackBody: "ÐÐ¾Ð²Ð¾ÑÐ¾Ñ Ð·Ð°ÐºÐ¾Ð½ÑÐµÐ½. ",
        permissionFallbackBody: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
        userActionFallbackBody: "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð½ÑÐ¶Ð´Ð°ÐµÑÑÑ Ð² Ð²Ð°ÑÐµÐ¼ Ð²ÐºÐ»Ð°Ð´Ðµ.",
        requestLabels: {
            command: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð°",
            file: "Ð¤Ð°Ð¹Ð»",
            selectOne: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¾Ð´Ð¸Ð½ Ð²Ð°ÑÐ¸Ð°Ð½Ñ",
            selectMultiple: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¾ Ð²Ð°ÑÐ¸Ð°Ð½ÑÐ¾Ð²",
            customAnswer: "ÐÐ¾Ð¶Ð½Ð¾ Ð²Ð²ÐµÑÑÐ¸ ÑÐ²Ð¾Ð¹ Ð¾ÑÐ²ÐµÑ",
            localMessages: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
            remoteMessages: "Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
        },
      },
      channels: {
        default: 'ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
        permissionRequests: 'ÐÐ°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹',
        userActionRequests: 'ÐÐ°Ð¿ÑÐ¾ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹',
      },
    },

  settingsProviders: {
        sessionRetention: {
            invalidSettings: "ÐÑÐ¿ÑÐ°Ð²ÑÑÐµ JSON Ð½Ð°ÑÑÑÐ¾ÐµÐº Claude Ð¸ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð´Ð»Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¿Ð¾Ð¿ÑÑÐºÐ¸.",
            permissionDenied: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÐµ Ð´Ð¾ÑÑÑÐ¿ Ðº ÑÐ°Ð¹Ð»Ñ Ð½Ð°ÑÑÑÐ¾ÐµÐº Claude Ð¸ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ.",
            writeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Claude. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð´Ð¾ÑÑÑÐ¿ Ðº ÑÐ°Ð¹Ð»Ñ Ð¸ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ.",
            managedUnreadable: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¾ÑÐ³Ð°Ð½Ð¸Ð·Ð°ÑÐ¸Ð¸. ÐÐµÑÐµÐ´ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸ÐµÐ¼ ÑÑÐ¾ÐºÐ° Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð² Claude.",
            group: "ÐÑÑÐ¿Ð¿Ð°",
            title: "Ð¥ÑÐ°Ð½ÐµÐ½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¹",
            footer: "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ ÑÑÐ¾Ðº ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ Claude Ð½Ð° ÑÑÐ¾Ð²Ð½Ðµ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð½Ð° Ð²ÑÐµÑ ÑÐ²Ð¾Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ð°Ñ. ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¾ÐµÐºÑÐ°, Ð¾ÑÐ³Ð°Ð½Ð¸Ð·Ð°ÑÐ¸Ð¸ Ð¸Ð»Ð¸ ÑÐ²Ð½Ð¾ Ð·Ð°Ð´Ð°Ð½Ð½ÑÐµ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ Ð·Ð°Ð¿ÑÑÐºÐ° Ð¼Ð¾Ð³ÑÑ ÐµÐ³Ð¾ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ.",
            policy: "Ð¥ÑÐ°Ð½Ð¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ",
            unmanaged: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ ÑÐµÐºÑÑÐ¸Ðµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸",
            unmanagedHint: "ÐÑÐµÐºÑÐ°ÑÐ¸ÑÑ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ; Ð¿ÑÐµÐ´ÑÐ´ÑÑÐ¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ ÑÐ¾ÑÑÐ°Ð½ÑÑÑÑÑ.",
            providerDefault: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Claude",
            providerDefaultHint: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ ÑÑÐ¾Ðº Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Claude Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            year: "1 Ð³Ð¾Ð´ (365 Ð´Ð½ÐµÐ¹)",
            century: "100 Ð»ÐµÑ (36 500 Ð´Ð½ÐµÐ¹)",
            custom: "ÐÑÑÐ³Ð¾Ð¹ ÑÑÐ¾Ðº",
            customDays: "ÐÐ¾Ð»Ð¸ÑÐµÑÑÐ²Ð¾ Ð´Ð½ÐµÐ¹",
            invalidDays: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿Ð¾Ð»Ð¾Ð¶Ð¸ÑÐµÐ»ÑÐ½Ð¾Ðµ ÑÐµÐ»Ð¾Ðµ ÑÐ¸ÑÐ»Ð¾ Ð´Ð½ÐµÐ¹.",
            machines: "Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ¾Ð²",
            noMachines: "ÐÐ´ÐµÑÑ Ð¿Ð¾ÑÐ²ÑÑÑÑ ÑÐ¾Ð¿ÑÑÐ¶ÑÐ½Ð½ÑÐµ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÑ.",
            native: "ÐÐ°ÑÐ¸Ð²Ð½ÑÐ¹ Claude",
            profile: "ÐÑÐ¾ÑÐ¸Ð»Ñ",
            applied: "ÐÐ°ÑÑÑÐ¾ÐµÐ½Ð¾",
            unmanagedStatus: "ÐÐµ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑÑÑ",
            pending: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°",
            unknown: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ daemon Ð´Ð»Ñ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ñ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ",
            error: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÐ¾Ðº ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ",
            managed: "ÐÐ¾Ð»Ð¸ÑÐ¸ÐºÐ° Ð¾ÑÐ³Ð°Ð½Ð¸Ð·Ð°ÑÐ¸Ð¸ Ð¼Ð¾Ð¶ÐµÑ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÐ¾Ðº ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ",
            offline: "ÐÐµ Ð² ÑÐµÑÐ¸ Â· Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÑÐ½Ð½Ð¾Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ",
            confirmTitle: "Ð¡Ð¾ÐºÑÐ°ÑÐ¸ÑÑ ÑÑÐ¾Ðº ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ Claude?",
            confirmBody: "ÐÐ¾Ð»ÐµÐµ ÐºÐ¾ÑÐ¾ÑÐºÐ¸Ð¹ ÑÑÐ¾Ðº Ð¼Ð¾Ð¶ÐµÑ Ð¿Ð¾Ð·Ð²Ð¾Ð»Ð¸ÑÑ Claude ÑÐ´Ð°Ð»Ð¸ÑÑ ÑÑÐ°ÑÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ. Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ. ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¾ÐµÐºÑÐ° Ð¸Ð»Ð¸ Ð¾ÑÐ³Ð°Ð½Ð¸Ð·Ð°ÑÐ¸Ð¸ Ð¼Ð¾Ð³ÑÑ Ð¸Ð¼ÐµÑÑ Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑ.",
            confirmAction: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÑÑÐ¾Ðº",
        },
    title: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÐÐ",
    entrySubtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ Ð´Ð»Ñ ÐºÐ¾Ð½ÐºÑÐµÑÐ½Ð¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
    footer:
      "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ Ð´Ð»Ñ ÐºÐ¾Ð½ÐºÑÐµÑÐ½Ð¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°. Ð­ÑÐ¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¼Ð¾Ð³ÑÑ Ð¿Ð¾Ð²Ð»Ð¸ÑÑÑ Ð½Ð° Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸.",
      configuration: 'ÐÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ',
      cliConnection: 'ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ CLI',
      capabilities: 'ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸',
      models: 'ÐÐ¾Ð´ÐµÐ»Ð¸',
    providerSubtitle: "ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ Ð´Ð»Ñ ÐºÐ¾Ð½ÐºÑÐµÑÐ½Ð¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
    stateEnabled: "ÐÐºÐ»ÑÑÑÐ½",
    stateDisabled: "ÐÑÐºÐ»ÑÑÑÐ½",
    channelStable: "Ð¡ÑÐ°Ð±Ð¸Ð»ÑÐ½ÑÐ¹",
    channelExperimental: "Ð­ÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐ¹",
    supported: "ÐÐ¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
    notSupported: "ÐÐµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
    allowed: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¾",
    notAllowed: "ÐÐµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¾",
    notAvailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
    enabledTitle: "ÐÐºÐ»ÑÑÑÐ½",
    enabledSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¾Ñ Ð±ÑÐºÐµÐ½Ð´ Ð² Ð²ÑÐ±Ð¾ÑÐµ, Ð¿ÑÐ¾ÑÐ¸Ð»ÑÑ Ð¸ ÑÐµÑÑÐ¸ÑÑ",
    releaseChannelTitle: "ÐÐ°Ð½Ð°Ð» Ð²ÑÐ¿ÑÑÐºÐ°",
    capabilitiesTitle: "ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸",
    resumeSupportTitle: "ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
    sessionModeSupportTitle: "ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° ÑÐµÐ¶Ð¸Ð¼Ð¾Ð² ÑÐµÑÑÐ¸Ð¸",
    runtimeModeSwitchingTitle: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ ÑÐµÐ¶Ð¸Ð¼Ð° Ð² ÑÐ°Ð½ÑÐ°Ð¹Ð¼Ðµ",
    localControlTitle: "ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ",
    resumeSupportSupported: "ÐÐ¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
    resumeSupportSupportedExperimental: "ÐÐ¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
    resumeSupportNotSupported: "ÐÐµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
    sessionModeNone: "ÐÐµÑ ÑÐµÐ¶Ð¸Ð¼Ð¾Ð² ACP",
    sessionModeAcpPolicyPresets: "ÐÑÐµÑÐµÑÑ Ð¿Ð¾Ð»Ð¸ÑÐ¸Ðº ACP",
    sessionModeAcpAgentModes: "Ð ÐµÐ¶Ð¸Ð¼Ñ Ð°Ð³ÐµÐ½ÑÐ¾Ð² ACP",
    sessionModeDynamicPolicyModes: "ÐÐ¸Ð½Ð°Ð¼Ð¸ÑÐµÑÐºÐ¸Ðµ ÑÐµÐ¶Ð¸Ð¼Ñ Ð¿Ð¾Ð»Ð¸ÑÐ¸Ðº",
    sessionModeDynamicAgentModes: "ÐÐ¸Ð½Ð°Ð¼Ð¸ÑÐµÑÐºÐ¸Ðµ ÑÐµÐ¶Ð¸Ð¼Ñ Ð°Ð³ÐµÐ½ÑÐ°",
    sessionModeStaticAgentModes: "Ð¡ÑÐ°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ ÑÐµÐ¶Ð¸Ð¼Ñ Ð°Ð³ÐµÐ½ÑÐ°",
    runtimeSwitchNone: "ÐÐµÑ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð² ÑÐ°Ð½ÑÐ°Ð¹Ð¼Ðµ",
    runtimeSwitchMetadataGating: "Ð§ÐµÑÐµÐ· Ð¼ÐµÑÐ°Ð´Ð°Ð½Ð½ÑÐµ",
    runtimeSwitchAcpSetSessionMode: "ACP: setSessionMode",
    runtimeSwitchSessionModeApi: "API ÑÐµÐ¶Ð¸Ð¼Ð° ÑÐµÑÑÐ¸Ð¸",
    runtimeSwitchProviderNative: "ÐÐ°ÑÐ¸Ð²Ð½ÑÐ¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ",
    modelsTitle: "ÐÐ¾Ð´ÐµÐ»Ð¸",
    modelSelectionTitle: "ÐÑÐ±Ð¾Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
    freeformModelIdsTitle: "ÐÑÐ¾Ð¸Ð·Ð²Ð¾Ð»ÑÐ½ÑÐµ ID Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹",
    defaultModelTitle: "ÐÐ¾Ð´ÐµÐ»Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    catalogModelListTitle: "ÐÐ°ÑÐ°Ð»Ð¾Ð³ Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹",
    catalogModelListEmpty: "ÐÐ°ÑÐ°Ð»Ð¾Ð³ Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹ Ð¿ÑÑÑ",
    dynamicModelProbeTitle: "ÐÐ¸Ð½Ð°Ð¼Ð¸ÑÐµÑÐºÐ¾Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹",
    dynamicModelProbeAuto: "ÐÐ²ÑÐ¾",
    dynamicModelProbeStaticOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐ°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ",
    nonAcpApplyScopeTitle: "ÐÐ±Ð»Ð°ÑÑÑ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸ (Ð±ÐµÐ· ACP)",
    nonAcpApplyScopeSpawnOnly: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð¿ÑÐ¸ ÑÑÐ°ÑÑÐµ ÑÐµÑÑÐ¸Ð¸",
    nonAcpApplyScopeNextPrompt: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼ Ð·Ð°Ð¿ÑÐ¾ÑÐµ",
    acpApplyBehaviorTitle: "ÐÐ¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸ (ACP)",
    acpApplyBehaviorSetModel: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð½Ð° Ð»ÐµÑÑ",
    acpApplyBehaviorRestartSession: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    acpConfigOptionTitle: "ID Ð¾Ð¿ÑÐ¸Ð¸ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸ Ð¼Ð¾Ð´ÐµÐ»Ð¸ ACP",
    cliConnectionTitle: "CLI Ð¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ",
    targetMachineTitle: "Ð¦ÐµÐ»ÐµÐ²Ð°Ñ Ð¼Ð°ÑÐ¸Ð½Ð°",
    detectedCliTitle: "ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð½ÑÐ¹ CLI",
    installSetupTitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²ÐºÐ° / Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°",
    installInfoSeeSetupGuide: "Ð¡Ð¼Ð¾ÑÑÐ¸ÑÐµ ÑÑÐºÐ¾Ð²Ð¾Ð´ÑÑÐ²Ð¾ Ð¿Ð¾ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐµ",
    installInfoUseProviderCliInstaller: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÑÑÐ°Ð½Ð¾Ð²ÑÐ¸Ðº CLI Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
    setup: {
        selectionFooter: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¾Ð´Ð½Ð¾Ð³Ð¾ Ð¸Ð»Ð¸ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð², Ð·Ð°ÑÐµÐ¼ Ð½Ð°ÑÑÑÐ¾Ð¹ÑÐµ Ð¸Ñ Ð¿Ð¾ Ð¾ÑÐµÑÐµÐ´Ð¸ Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
        startTitle: "ÐÐ°ÑÑÑÐ¾Ð¸ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð²",
        startDescription: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð² Ð² Ð¾ÑÐµÑÐµÐ´Ñ Ð¸ Ð¿ÑÐ¾Ð¹Ð´Ð¸ÑÐµ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÑ Ð¸ Ð²ÑÐ¾Ð´ Ð² Ð¾Ð´Ð½Ð¾Ð¼ ÐºÐ°Ð½Ð¾Ð½Ð¸ÑÐµÑÐºÐ¾Ð¼ Ð¿Ð¾ÑÐ¾ÐºÐµ.",
        queueTitle: "ÐÑÐµÑÐµÐ´Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð²",
        queueDescription: ({ provider }: { provider: string }) => `ÐÐ°Ð²ÐµÑÑÐ¸ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ${provider}, Ð·Ð°ÑÐµÐ¼ Ð¿ÐµÑÐµÑÐ¾Ð´Ð¸ÑÐµ Ðº ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÑ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸.`,
        activeDescription: "Ð¢ÐµÐºÑÑÐ¸Ð¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸",
        activeStatus: "Ð Ð¿ÑÐ¾ÑÐµÑÑÐµ",
        completedStatus: "ÐÐ¾ÑÐ¾Ð²Ð¾",
        skippedStatus: "ÐÑÐ¾Ð¿ÑÑÐµÐ½Ð¾",
        skipAction: "ÐÑÐ¾Ð¿ÑÑÑÐ¸ÑÑ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
        completedTitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð² Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð°",
        completedDescription: "ÐÑ Ð´Ð¾ÑÐ»Ð¸ Ð´Ð¾ ÐºÐ¾Ð½ÑÐ° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¾ÑÐµÑÐµÐ´Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð².",
    },
    cliSourcePreference: {
      title: "ÐÑÐµÐ´Ð¿Ð¾ÑÑÐµÐ½Ð¸Ðµ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ° CLI",
      subtitle:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð»Ð¸ Happier Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ ÑÐ¸ÑÑÐµÐ¼Ð½ÑÐ¹ CLI Ð¸Ð»Ð¸ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÑ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÑ, ÐºÐ¾Ð³Ð´Ð° Ð´Ð¾ÑÑÑÐ¿Ð½Ñ Ð¾Ð±Ð° Ð²Ð°ÑÐ¸Ð°Ð½ÑÐ°.",
      options: {
        systemFirst: {
          title: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐ¸ÑÑÐµÐ¼Ð½Ð°Ñ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ°",
          subtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ CLI, ÑÐ¶Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½ÑÐ¹ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
        },
        managedFirst: {
          title: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð°Ñ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ°",
          subtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ CLI, ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½ÑÐ¹ Happier Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
        },
      },
    },
    cliInstaller: {
      installTitle: ({ provider }: { provider: string }) =>
        `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ${provider} CLI`,
      reinstallTitle: ({ provider }: { provider: string }) =>
        `ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ${provider} CLI`,
      autoInstallUnavailable: "ÐÐ²ÑÐ¾-ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð° Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ.",
      installSubtitle:
        "Ð£ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑ CLI Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ (best-effort).",
      reinstallSubtitle:
        "ÐÐ¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑ ÑÑÑÐ°Ð½Ð¾Ð²ÑÐ¸Ðº Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°, Ð´Ð°Ð¶Ðµ ÐµÑÐ»Ð¸ CLI ÑÐ¶Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½.",
      confirmInstallTitle: ({ provider }: { provider: string }) => `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ${provider} CLI?`,
      confirmReinstallTitle: ({ provider }: { provider: string }) => `ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ${provider} CLI?`,
      confirmBody: ({ provider }: { provider: string }) =>
        `Ð­ÑÐ¾ Ð·Ð°Ð¿ÑÑÑÐ¸Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ ÑÑÑÐ°Ð½Ð¾Ð²ÑÐ¸ÐºÐ° ${provider} Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ð¹ÑÐµ ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð´Ð¾Ð²ÐµÑÑÐµÑÐµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÑ.`,
      confirmInstallConfirm: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
      confirmReinstallConfirm: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
      noMachineSelected: "ÐÐ°ÑÐ¸Ð½Ð° Ð½Ðµ Ð²ÑÐ±ÑÐ°Ð½Ð°.",
      installNotSupported: "Ð£ÑÑÐ°Ð½Ð¾Ð²ÐºÐ° Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      installFailed: "Ð£ÑÑÐ°Ð½Ð¾Ð²ÐºÐ° Ð½Ðµ ÑÐ´Ð°Ð»Ð°ÑÑ.",
      installed: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾.",
      logPath: ({ logPath }: { logPath: string }) => `ÐÐ¾Ð³: ${logPath}`,
    },
    setupGuideUrlTitle: "URL ÑÑÐºÐ¾Ð²Ð¾Ð´ÑÑÐ²Ð° Ð¿Ð¾ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐµ",
    authentication: {
      title: "ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ",
      footer: "ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ CLI Ð¸ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð²ÑÐ¾Ð´, ÐµÑÐ»Ð¸ Ð¾Ð½ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ.",
      terminalTitle: "Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð²ÑÐ¾Ð´Ð° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
      logInTitle: "ÐÐ¾Ð¹ÑÐ¸",
      logInSubtitle: "ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð¸ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð²ÑÐ¾Ð´ Ð² Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      reauthenticateTitle: "ÐÐ¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð²Ð¾Ð¹ÑÐ¸",
      reauthenticateSubtitle: "ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ Ð²ÑÐ¾Ð´ Ð² Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      deviceCodeTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐºÐ¾Ð´ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
      deviceCodeSubtitle: "ÐÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ Ð²ÑÐ¾Ð´ Ð½Ð° ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ Ð¸Ð»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ðµ Ð±ÐµÐ· Ð¸Ð½ÑÐµÑÑÐµÐ¹ÑÐ° Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ ÐºÐ¾Ð´Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°.",
      checkNowTitle: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
      checkNowSubtitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð½Ð¾Ðµ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸.",
      statusTitle: "Ð¡ÑÐ°ÑÑÑ",
      loggedInAsTitle: "ÐÑÐ¿Ð¾Ð»Ð½ÐµÐ½ Ð²ÑÐ¾Ð´ ÐºÐ°Ðº",
      methodTitle: "Ð¡Ð¿Ð¾ÑÐ¾Ð± Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸",
      sourceTitle: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº ÑÑÑÑÐ½ÑÑ Ð´Ð°Ð½Ð½ÑÑ",
      reasonTitle: "ÐÑÐ¾Ð±Ð»ÐµÐ¼Ð°",
      lastCheckedTitle: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ°",
      stateUnknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
      stateLoggedIn: "ÐÑÐ¿Ð¾Ð»Ð½ÐµÐ½ Ð²ÑÐ¾Ð´",
      stateLoggedOut: "ÐÑÐ¿Ð¾Ð»Ð½ÐµÐ½ Ð²ÑÑÐ¾Ð´",
      methods: {
        apiKeyEnv: "ÐÐµÑÐµÐ¼ÐµÐ½Ð½Ð°Ñ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ ÐºÐ»ÑÑÐ° API",
        authTokenEnv: "ÐÐµÑÐµÐ¼ÐµÐ½Ð½Ð°Ñ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ ÑÐ¾ÐºÐµÐ½Ð° Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸",
        credentialsFile: "Ð¤Ð°Ð¹Ð» ÑÑÑÑÐ½ÑÑ Ð´Ð°Ð½Ð½ÑÑ",
        oauthCli: "OAuth-Ð²ÑÐ¾Ð´ ÑÐµÑÐµÐ· CLI",
        configFile: "Ð¤Ð°Ð¹Ð» ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸",
        gcloudAdc: "Ð£ÑÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Google Cloud Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        unknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
      },
      reasons: {
        missingCredentials: "ÐÑÑÑÑÑÑÐ²ÑÑÑ ÑÑÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ",
        expired: "Ð¡ÑÐ¾Ðº Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ ÑÑÑÑÐ½ÑÑ Ð´Ð°Ð½Ð½ÑÑ Ð¸ÑÑÑÐº",
        cliMissing: "CLI Ð½Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½",
        probeFailed: "ÐÑÐ¾Ð²ÐµÑÐºÐ° ÑÑÐ°ÑÑÑÐ° Ð½Ðµ ÑÐ´Ð°Ð»Ð°ÑÑ",
        timeout: "ÐÑÑÐµÐºÐ»Ð¾ Ð²ÑÐµÐ¼Ñ Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ñ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ ÑÑÐ°ÑÑÑÐ°",
        unsupported: "ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð°Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
        interactiveBlocked: "ÐÐ½ÑÐµÑÐ°ÐºÑÐ¸Ð²Ð½ÑÐ¹ Ð²ÑÐ¾Ð´ Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½",
        notConfigured: "ÐÐµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ð¾",
      },
      sources: {
        environment: "ÐÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ",
        file: "Ð¤Ð°Ð¹Ð»",
        command: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð°",
        mixed: "Ð¡Ð¼ÐµÑÐ°Ð½Ð½ÑÐ¹",
      },
    },
    connectedServiceTitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¹ ÑÐµÑÐ²Ð¸Ñ",
    notFoundTitle: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
    notFoundSubtitle: "Ð£ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½ÐµÑ ÑÐºÑÐ°Ð½Ð° Ð½Ð°ÑÑÑÐ¾ÐµÐº.",
    noOptionsAvailable: "ÐÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð²Ð°ÑÐ¸Ð°Ð½ÑÐ¾Ð²",
    invalidNumber: "ÐÐµÐºÐ¾ÑÑÐµÐºÑÐ½Ð¾Ðµ ÑÐ¸ÑÐ»Ð¾",
    invalidJson: "ÐÐµÐºÐ¾ÑÑÐµÐºÑÐ½ÑÐ¹ JSON",
    plugins: {
            claude: {
                title: "Claude Code",
                responseLocationOptions: {
                    app_and_terminal: { title: "ÐÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð¸ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»", subtitle: "ÐÑÐ²ÐµÑÐ°Ð¹ÑÐµ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸ Happier Ð¸Ð»Ð¸ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ Claude Code." },
                    app_only: { title: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸", subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ Ð¿ÑÐ¾ÑÐµÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð² Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸. Claude Ð¿Ð¾-Ð¿ÑÐµÐ¶Ð½ÐµÐ¼Ñ Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐ¸Ð½Ð¸Ð¼Ð°ÑÑ Ð¾ÑÐ²ÐµÑÑ Ð² ÑÐ²Ð¾ÑÐ¼ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ." },
                    terminal_only: { title: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»", subtitle: "ÐÑÐ²ÐµÑÐ°Ð¹ÑÐµ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ Claude Code." },
                },
                sections: {
                    claudeModelDiscovery: {
                        title: "ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹",
                        footer: "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐµÑ, Ð±ÑÐ´ÐµÑ Ð»Ð¸ Happier Ð·Ð°Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ñ Anthropic Ð¼Ð¾Ð´ÐµÐ»Ð¸, Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐµ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ ÑÑÐµÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸ Claude."
                    },
                    claudeUnifiedTerminal: {
                        title: "ÐÐ´Ð¸Ð½ÑÐ¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÐ¹ runtime",
                        footer: "ÐÐ¾Ð³Ð´Ð° Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, Happier Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑ Ð¿ÑÐ¾Ð¼Ð¿ÑÑ Ð² ÑÑ Ð¶Ðµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÑ ÑÐµÑÑÐ¸Ñ Claude Code, Ð° Ð½Ðµ Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑ Ð¾ÑÐ´ÐµÐ»ÑÐ½ÑÐ¹ Agent SDK runner."
                    },
                    claudeCodeExperiments: {
                        title: "Ð­ÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÑ Claude Code",
                        footer: "Ð­ÑÐ¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ ÐºÐ°Ðº Ðº Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¼ ÑÐµÑÑÐ¸ÑÐ¼ Claude (ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»), ÑÐ°Ðº Ð¸ Ðº ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÐ¼ ÑÐµÑÑÐ¸ÑÐ¼ Claude (Agent SDK), Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÐ¼ Ð¸Ð· Happier."
                    },
                    claudeIdleReclaim: {
                        title: "ÐÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
                        footer: "Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹ Ð·Ð°Ð¿ÑÐ¾Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸Ñ ÑÑ Ð¶Ðµ ÑÐµÑÑÐ¸Ñ Claude Ð¸ Ð¼Ð¾Ð¶ÐµÑ Ð·Ð°Ð½ÑÑÑ Ð½ÐµÐ¼Ð½Ð¾Ð³Ð¾ Ð±Ð¾Ð»ÑÑÐµ Ð²ÑÐµÐ¼ÐµÐ½Ð¸. Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð² Ð¿Ð°Ð¼ÑÑÐ¸ Ð¾ÑÐ²Ð¾Ð±Ð¾Ð¶Ð´Ð°ÐµÑÑÑ. Ð¤Ð¾Ð½Ð¾Ð²ÑÐµ Ð·Ð°Ð´Ð°ÑÐ¸, Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½Ð°Ñ ÑÐ°Ð±Ð¾ÑÐ° Ð¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»ÑÐ½ÑÐµ ÑÐ¾ÑÐºÐ¸ ÑÐ°Ð¹Ð»Ð¾Ð² ÑÐ¾ÑÑÐ°Ð½ÑÑÑ Ð¿ÑÐ¾ÑÐµÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¼. Ð¡ÐµÑÑÐ¸Ð¸ ÐµÐ´Ð¸Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° Ð¾ÑÑÐ°ÑÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¼Ð¸."
                    },
                    claudeRemoteSdk: {
                        title: "ÐÐ»Ð°ÑÑÐ¸ÑÐµÑÐºÐ¸Ð¹ runtime (fallback Agent SDK)",
                        footer: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¿ÑÑÑ Agent SDK, ÐºÐ¾Ð³Ð´Ð° ÐµÐ´Ð¸Ð½ÑÐ¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÐ¹ runtime Ð²ÑÐºÐ»ÑÑÐµÐ½ Ð¸Ð»Ð¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½."
                    }
                },
                fields: {
                    claudeDynamicModelProbeEnabled: {
                        title: "ÐÐ±Ð½Ð°ÑÑÐ¶Ð¸Ð²Ð°ÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐµ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
                        subtitle: "Ð Ð°Ð·ÑÐµÑÐ°ÐµÑ Happier Ð¾Ð±ÑÐ°ÑÐ°ÑÑÑÑ Ðº Anthropic Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ ÑÑÐµÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÑÑ Claude. ÐÑÐºÐ»ÑÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Happier Ð±ÐµÐ· ÑÑÐµÐ½Ð¸Ñ ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½ÑÑ ÑÑÐµÑÐ½ÑÑ Ð´Ð°Ð½Ð½ÑÑ Claude Code."
                    },
                    claudeUnifiedTerminalEnabled: {
                        title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐµÐ´Ð¸Ð½ÑÐ¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÐ¹ runtime",
                        subtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Claude ÑÐµÑÐµÐ· ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÑ ÑÐµÑÑÐ¸Ñ, ÑÑÐ¾Ð±Ñ UI Ð¸ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» ÑÐ¾Ð²Ð¼ÐµÑÑÐ½Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð»Ð¸ Ð¾Ð´Ð¸Ð½ Ð·Ð°Ð¿ÑÑÐº Claude Code."
                    },
                    claudeUnifiedTerminalHost: {
                        title: "Ð¥Ð¾ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
                        subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Happier ÑÐ°Ð·Ð¼ÐµÑÐ°ÐµÑ Ð¾Ð±ÑÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÑ ÑÐµÑÑÐ¸Ñ Claude.",
                        options: {
                            auto: {
                                title: "ÐÐ²ÑÐ¾",
                                subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ tmux, ÐµÑÐ»Ð¸ Ð´Ð¾ÑÑÑÐ¿ÐµÐ½; Ð¸Ð½Ð°ÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ zellij."
                            },
                            tmux: {
                                title: "tmux",
                                subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¸ÑÑÐµÐ¼Ð½ÑÑ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÑ tmux."
                            },
                            zellij: {
                                title: "zellij",
                                subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð² Happier ÑÐ¾ÑÑ zellij."
                            }
                        }
                    },
                    claudeUnifiedTerminalQuestionResponseLocation: {
                        title: "ÐÑÐ²ÐµÑÑ Ð½Ð° Ð²Ð¾Ð¿ÑÐ¾ÑÑ",
                        subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð¾ÑÐ²ÐµÑÐ°ÑÑ Ð½Ð° Ð²Ð¾Ð¿ÑÐ¾ÑÑ Ð² ÑÐµÐ°Ð½ÑÐ°Ñ ÐµÐ´Ð¸Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°."
                    },
                    claudeUnifiedTerminalPermissionResponseLocation: {
                        title: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð² ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
                        subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´Ð°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð² ÑÐµÐ°Ð½ÑÐ°Ñ ÐµÐ´Ð¸Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°."
                    },
                    claudeUnifiedTerminalResumeChoice: {
                        title: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð±Ð¾Ð»ÑÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¹",
                        subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Happier Ð¾ÑÐ²ÐµÑÐ°ÐµÑ, ÐºÐ¾Ð³Ð´Ð° Claude ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÐµÑ, ÐºÐ°Ðº Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð±Ð¾Ð»ÑÑÑÑ ÑÐµÑÑÐ¸Ñ.",
                        options: {
                            ask_every_time: {
                                title: "Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ð·",
                                subtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð² ÑÐµÑÑÐ¸Ð¸ ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ð·, ÐºÐ¾Ð³Ð´Ð° Claude ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÐµÑ."
                            },
                            resume_from_summary: {
                                title: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð¸Ð· ÑÐ²Ð¾Ð´ÐºÐ¸",
                                subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÐ²Ð¾Ð´ÐºÑ Claude, ÑÑÐ¾Ð±Ñ Ð±Ð¾Ð»ÑÑÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÐ»Ð¸ÑÑ Ð±ÑÑÑÑÐµÐµ."
                            },
                            resume_full_session: {
                                title: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð¿Ð¾Ð»Ð½ÑÑ ÑÐµÑÑÐ¸Ñ",
                                subtitle: "ÐÐ°Ð³ÑÑÐ¶Ð°ÐµÑ Ð²ÐµÑÑ ÐºÐ¾Ð½ÑÐµÐºÑÑ ÑÐµÑÑÐ¸Ð¸, ÐºÐ¾Ð³Ð´Ð° Claude Ð¿ÑÐµÐ´Ð»Ð°Ð³Ð°ÐµÑ Ð²ÑÐ±Ð¾Ñ."
                            }
                        }
                    },
                    claudeUnifiedTerminalWorkspaceTrust: {
                        title: "ÐÐ¾Ð²ÐµÑÐ¸Ðµ Ðº ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸",
                        subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Happier Ð¾ÑÐ²ÐµÑÐ°ÐµÑ, ÐºÐ¾Ð³Ð´Ð° Claude ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÐµÑ, Ð´Ð¾Ð²ÐµÑÑÑÑ Ð»Ð¸ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸.",
                        options: {
                            ask_every_time: {
                                title: "Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ð·",
                                subtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð² ÑÐµÑÑÐ¸Ð¸ ÑÐ¾ÑÐ½ÑÐ¹ Ð²Ð¾Ð¿ÑÐ¾Ñ Ð¾ Ð´Ð¾Ð²ÐµÑÐ¸Ð¸ Ðº ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸."
                            },
                            always_trust_happier_workspaces: {
                                title: "ÐÑÐµÐ³Ð´Ð° Ð´Ð¾Ð²ÐµÑÑÑÑ ÑÐ°Ð±Ð¾ÑÐ¸Ð¼ Ð¾Ð±Ð»Ð°ÑÑÑÐ¼ Happier",
                                subtitle: "ÐÐ¾Ð²ÐµÑÑÑÑ ÑÐµÐºÑÑÐµÐ¼Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð·Ð°ÑÐ²Ð°ÑÐµÐ½Ð½Ð¾Ð¼Ñ Ð·Ð°Ð¿ÑÐ¾ÑÑ Claude Ð´Ð»Ñ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¾Ð±Ð»Ð°ÑÑÐµÐ¹, Ð¾ÑÐºÑÑÑÑÑ Happier."
                            },
                            always_reject_happier_workspaces: {
                                title: "ÐÑÐµÐ³Ð´Ð° Ð¾ÑÐºÐ»Ð¾Ð½ÑÑÑ ÑÐ°Ð±Ð¾ÑÐ¸Ðµ Ð¾Ð±Ð»Ð°ÑÑÐ¸ Happier",
                                subtitle: "ÐÑÐºÐ»Ð¾Ð½ÑÑÑ ÑÐµÐºÑÑÐ¸Ð¹ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð·Ð°ÑÐ²Ð°ÑÐµÐ½Ð½ÑÐ¹ Ð·Ð°Ð¿ÑÐ¾Ñ Claude Ð´Ð»Ñ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¾Ð±Ð»Ð°ÑÑÐµÐ¹, Ð¾ÑÐºÑÑÑÑÑ Happier."
                            }
                        }
                    },
                    claudeCodeIncludeInNativeHistory: {
                        title: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² Claude Code",
                        subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ Happier Ð´Ð»Ñ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ð¹ Claude, Ð²ÐºÐ»ÑÑÐ°Ñ Agent SDK. ÐÑÐ¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¸Ð¸ ÑÐ¾ÑÑÐ°Ð½ÑÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐµÐ´Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ."
                    },
                    claudeCodeExperimentalAgentTeamsEnabled: {
                        title: "ÐÑÐ¸Ð½ÑÐ´Ð¸ÑÐµÐ»ÑÐ½Ð¾ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Agent Teams",
                        subtitle: "ÐÐºÐ»ÑÑÐ°ÐµÑ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐ¹ Agent Teams Ð² Claude Code (ÑÐ¾Ð¹ Ð°Ð³ÐµÐ½ÑÐ¾Ð²) Ð²Ð¾ Ð²ÑÐµÑ ÑÐµÑÑÐ¸ÑÑ Claude, Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÑ Ð¸Ð· Happier."
                    },
                    claudeRemoteIdleReclaimEnabled: {
                        title: "ÐÑÐ²Ð¾Ð±Ð¾Ð¶Ð´Ð°ÑÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ Ð¿ÑÐ¾ÑÐµÑÑÑ Claude",
                        subtitle: "ÐÑÐ²Ð¾Ð±Ð¾Ð¶Ð´Ð°ÐµÑ Ð¿Ð°Ð¼ÑÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð¿ÐµÑÐ¸Ð¾Ð´Ð° Ð±ÐµÐ·Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ. ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð²ÑÐºÐ»ÑÑÐµÐ½Ð¾."
                    },
                    claudeRemoteIdleReclaimTimeoutMinutes: {
                        title: "ÐÑÐµÐ¼Ñ Ð±ÐµÐ·Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ (Ð¼Ð¸Ð½ÑÑÑ)",
                        subtitle: "ÐÑÐ±ÐµÑÐ¸, ÐºÐ°Ðº Ð´Ð¾Ð»Ð³Ð¾ ÑÐ´Ð°Ð»ÑÐ½Ð½Ð°Ñ ÑÐµÑÑÐ¸Ñ Claude Ñ Ð²ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð¹ Ð¾Ð¿ÑÐ¸ÐµÐ¹ Ð¾ÑÑÐ°ÑÑÑÑ Ð³Ð¾ÑÐ¾Ð²Ð¾Ð¹."
                    },
                    claudeRemoteAgentSdkEnabled: {
                        title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ fallback Agent SDK",
                        subtitle: "ÐÐ¾Ð³Ð´Ð° ÐµÐ´Ð¸Ð½ÑÐ¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÐ¹ runtime Ð²ÑÐºÐ»ÑÑÐµÐ½, Ð½Ð°Ð¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐµÑÑÐ¸Ð¸ Claude, ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÐµ Happier, ÑÐµÑÐµÐ· Agent SDK."
                    },
                    claudeRemoteDebugEnabled: {
                        title: "Ð ÐµÐ¶Ð¸Ð¼ debug",
                        subtitle: "ÐÐºÐ»ÑÑÐ°ÐµÑ debug-Ð»Ð¾Ð³Ð¸ Claude Code (ÑÐºÐ²Ð¸Ð²Ð°Ð»ÐµÐ½Ñ --debug)."
                    },
                    claudeRemoteVerboseEnabled: {
                        title: "ÐÐ¾Ð´ÑÐ¾Ð±Ð½Ð¾",
                        subtitle: "ÐÐºÐ»ÑÑÐ°ÐµÑ Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½Ð¾Ðµ Ð»Ð¾Ð³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ (ÑÐºÐ²Ð¸Ð²Ð°Ð»ÐµÐ½Ñ --verbose)."
                    },
                    claudeRemoteDebugCategories: {
                        title: "ÐÐ°ÑÐµÐ³Ð¾ÑÐ¸Ð¸ debug",
                        subtitle: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ¸Ð»ÑÑÑ ÐºÐ°ÑÐµÐ³Ð¾ÑÐ¸Ð¹. ÐÑÐ»Ð¸ Ð¿ÑÑÑÐ¾, Claude Ð»Ð¾Ð³Ð¸ÑÑÐµÑ Ð²ÑÐµ ÐºÐ°ÑÐµÐ³Ð¾ÑÐ¸Ð¸ debug.",
                        options: {
                            api: {
                                title: "API",
                                subtitle: "HTTP/API Ð·Ð°Ð¿ÑÐ¾ÑÑ Ð¸ Ð¾ÑÐ²ÐµÑÑ."
                            },
                            mcp: {
                                title: "MCP",
                                subtitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ MCP ÑÐµÑÐ²ÐµÑÐ¾Ð² Ð¸ ÑÑÐ°ÑÐ¸Ðº Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²."
                            },
                            hooks: {
                                title: "Hooks",
                                subtitle: "ÐÐ¸Ð·Ð½ÐµÐ½Ð½ÑÐ¹ ÑÐ¸ÐºÐ» ÑÑÐºÐ¾Ð² Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ðµ ÐºÐ¾Ð¼Ð°Ð½Ð´."
                            },
                            file: {
                                title: "Ð¤Ð°Ð¹Ð»Ñ",
                                subtitle: "ÐÐ¿ÐµÑÐ°ÑÐ¸Ð¸ ÑÐ°Ð¹Ð»Ð¾Ð²Ð¾Ð¹ ÑÐ¸ÑÑÐµÐ¼Ñ Ð¸ Ð²ÑÐ¿Ð¾Ð¼Ð¾Ð³Ð°ÑÐµÐ»ÑÐ½ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸."
                            },
                            '1p': {
                                title: "1p",
                                subtitle: "ÐÐ½ÑÑÑÐµÐ½Ð½ÑÑ first-party ÐºÐ°ÑÐµÐ³Ð¾ÑÐ¸Ñ."
                            }
                        }
                    },
                    claudeRemoteSettingSourcesV2: {
                        title: "ÐÑÑÐ¾ÑÐ½Ð¸ÐºÐ¸ Ð½Ð°ÑÑÑÐ¾ÐµÐº",
                        subtitle: "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐµÑ, ÐºÐ°ÐºÐ¸Ðµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Claude Ð·Ð°Ð³ÑÑÐ¶Ð°ÑÑÑÑ.",
                        options: {
                            user: {
                                title: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
                                subtitle: "ÐÐ°Ð³ÑÑÐ¶Ð°ÐµÑ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½ÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Claude."
                            },
                            project: {
                                title: "ÐÑÐ¾ÐµÐºÑ",
                                subtitle: "ÐÐ°Ð³ÑÑÐ¶Ð°ÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ (Ð²ÐºÐ»ÑÑÐ°Ñ CLAUDE.md)."
                            },
                            local: {
                                title: "ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð¾",
                                subtitle: "ÐÐ°Ð³ÑÑÐ¶Ð°ÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ."
                            }
                        }
                    },
                    claudeLocalPermissionBridgeEnabled: {
                        title: "Ð­ÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾: Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¼Ð¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
                        subtitle: "ÐÐµÑÐµÐ´Ð°Ð²Ð°Ð¹ÑÐµ Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¸Ð· ÐºÐ»Ð°ÑÑÐ¸ÑÐµÑÐºÐ¸Ñ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ ÑÐµÐ°Ð½ÑÐ¾Ð² Claude Ð² Happier. Ð¡ÐµÐ°Ð½ÑÑ ÐµÐ´Ð¸Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Ð²Ð°ÑÐ¸Ð°Ð½ÑÑ Ð¾ÑÐ²ÐµÑÐ° Ð²ÑÑÐµ."
                    },
                    claudeLocalPermissionBridgeWaitIndefinitely: {
                        title: "ÐÑÑÐ°Ð²Ð»ÑÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÑ Ð¾ÑÐºÑÑÑÑÐ¼Ð¸ Ð´Ð¾ Ð¾ÑÐ²ÐµÑÐ°",
                        subtitle: "ÐÐ¾Ð³Ð´Ð° Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, Happier Ð´ÐµÑÐ¶Ð¸Ñ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Claude Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸, Ð¿Ð¾ÐºÐ° Ð²Ñ Ð½Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÐµ Ð¸Ð»Ð¸ Ð½Ðµ Ð¾ÑÐºÐ»Ð¾Ð½Ð¸ÑÐµ Ð¸Ñ Ð² Ð¸Ð½ÑÐµÑÑÐµÐ¹ÑÐµ."
                    },
                    claudeLocalPermissionBridgeTimeoutSeconds: {
                        title: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ°Ð¹Ð¼Ð°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ (ÑÐµÐºÑÐ½Ð´Ñ)",
                        subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÐºÐ¾Ð³Ð´Ð° Ð±ÐµÑÐºÐ¾Ð½ÐµÑÐ½Ð¾Ðµ Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¾. ÐÐ¾ Ð¸ÑÑÐµÑÐµÐ½Ð¸Ð¸ ÑÑÐ¾Ð³Ð¾ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Happier Ð²Ð¾Ð·Ð²ÑÐ°ÑÐ°ÐµÑÑÑ Ðº ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½Ð¾Ð¼Ñ Ð·Ð°Ð¿ÑÐ¾ÑÑ Claude."
                    },
                    claudeRemoteEnableFileCheckpointing: {
                        title: "ÐÐ¾Ð½ÑÑÐ¾Ð»ÑÐ½ÑÐµ ÑÐ¾ÑÐºÐ¸ ÑÐ°Ð¹Ð»Ð¾Ð² + /rewind",
                        subtitle: "ÐÐºÐ»ÑÑÐ°ÐµÑ ÐºÐ¾Ð½ÑÑÐ¾Ð»ÑÐ½ÑÐµ ÑÐ¾ÑÐºÐ¸ ÑÐ°Ð¹Ð»Ð¾Ð² Ð¸ /rewind (ÑÐ¾Ð»ÑÐºÐ¾ ÑÐ°Ð¹Ð»Ñ; Ð´Ð¸Ð°Ð»Ð¾Ð³ Ð½Ðµ Ð¾ÑÐºÐ°ÑÑÐ²Ð°ÐµÑÑÑ). ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ /checkpoints Ð´Ð»Ñ ÑÐ¿Ð¸ÑÐºÐ° Ð¸ /rewind --confirm Ð´Ð»Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ (Ð±Ð¾Ð»ÑÑÐ¸Ðµ Ð½Ð°ÐºÐ»Ð°Ð´Ð½ÑÐµ ÑÐ°ÑÑÐ¾Ð´Ñ)."
                    },
                    claudeRemoteMaxThinkingTokens: {
                        title: "ÐÐ°ÐºÑÐ¸Ð¼ÑÐ¼ thinking-ÑÐ¾ÐºÐµÐ½Ð¾Ð²",
                        subtitle: "ÐÐ³ÑÐ°Ð½Ð¸ÑÐ¸Ð²Ð°ÐµÑ Ð²Ð½ÑÑÑÐµÐ½Ð½Ð¸Ð¹ Ð±ÑÐ´Ð¶ÐµÑ ÑÐ°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ð¹ Claude (null = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)."
                    },
                    claudeRemoteDisableTodos: {
                        title: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ TODO",
                        subtitle: "ÐÐ°Ð¿ÑÐµÑÐ°ÐµÑ Claude ÑÐ¾Ð·Ð´Ð°Ð²Ð°ÑÑ TODO Ð² ÑÐ´Ð°Ð»ÐµÐ½Ð½Ð¾Ð¼ ÑÐµÐ¶Ð¸Ð¼Ðµ."
                    },
                    claudeRemoteStrictMcpServerConfig: {
                        title: "Ð¡ÑÑÐ¾Ð³Ð°Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ MCP-ÑÐµÑÐ²ÐµÑÐ°",
                        subtitle: "ÐÐ°Ð²ÐµÑÑÐ°ÐµÑÑÑ Ð¾ÑÐ¸Ð±ÐºÐ¾Ð¹, ÐµÑÐ»Ð¸ Ð»ÑÐ±Ð°Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ MCP-ÑÐµÑÐ²ÐµÑÐ° Ð½ÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½Ð°."
                    },
                    claudeRemoteAdvancedOptionsJson: {
                        title: "Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½ÑÐµ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ (JSON)",
                        subtitle: "ÐÑÐ¾Ð´Ð²Ð¸Ð½ÑÑÑÐµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ Agent SDK Ð´Ð»Ñ Ð¾Ð¿ÑÑÐ½ÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÐµÐ¹ (Ð¿ÑÐ¾Ð²ÐµÑÑÑÑÑÑ Ð½Ð° ÐºÐ»Ð¸ÐµÐ½ÑÐµ)."
                    }
                }
            },
            opencode: {
                title: "OpenCode",
                sections: {
                    cliGeneration: {
                        title: "ÐÐµÑÑÐ¸Ñ OpenCode",
                        footer: "ÐÐ²ÑÐ¾Ð²ÑÐ±Ð¾Ñ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÑ opencode, Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÐµÑÑÑ Ð½Ð° opencode2 Ð¸ Ð¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑ API ÑÐµÑÐ²ÐµÑÐ° Ð¿Ð¾ÑÐ»Ðµ Ð·Ð°Ð¿ÑÑÐºÐ°. Ð¡ÑÐ°Ð±Ð¸Ð»ÑÐ½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼ Ð²ÑÐµÐ³Ð´Ð° Ð²ÑÐ±Ð¸ÑÐ°ÐµÑ opencode, Ð½Ð¾ Ð²ÑÑ ÑÐ°Ð²Ð½Ð¾ Ð¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑ V1 Ð¸Ð»Ð¸ V2. V2 Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÑ opencode2, Ð° Ð¸Ð½Ð°ÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ opencode Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼ V2. ÐÐ½ÑÑÑÑÐ¼ÐµÐ½ÑÑ MCP Happier ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ñ V2 Ð² ÑÐµÐ¶Ð¸Ð¼Ðµ ACP; ÑÐµÑÐ²ÐµÑÐ½ÑÐ¹ API Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð´Ð¸Ð½Ð°Ð¼Ð¸ÑÐµÑÐºÑÑ ÑÐµÐ³Ð¸ÑÑÑÐ°ÑÐ¸Ñ MCP."
                    },
                    backendMode: {
                        title: "Ð ÐµÐ¶Ð¸Ð¼ Ð±ÑÐºÐµÐ½Ð´Ð°",
                        footer: "Ð¡ÐµÑÐ²ÐµÑÐ½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼ Ð¾ÑÐºÑÑÐ²Ð°ÐµÑ Ð²Ð¾Ð¿ÑÐ¾ÑÑ Ð¸ Ð½Ð°ÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ¾ÑÐº. Ð ÐµÐ¶Ð¸Ð¼ ACP â ÑÑÑÐ°ÑÐµÐ²ÑÐ¸Ð¹ ÑÐµÐ·ÐµÑÐ²Ð½ÑÐ¹ Ð²Ð°ÑÐ¸Ð°Ð½Ñ."
                    },
                    server: {
                        title: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ðº ÑÐµÑÐ²ÐµÑÑ",
                        footer: "ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÐ¹ Happier Ð¶Ð¸Ð·Ð½ÐµÐ½Ð½ÑÐ¹ ÑÐ¸ÐºÐ» ÑÐµÑÐ²ÐµÑÐ° OpenCode. Ð£ÐºÐ°Ð¶Ð¸ÑÐµ Ð°Ð±ÑÐ¾Ð»ÑÑÐ½ÑÐ¹ URL http(s), ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº ÑÑÑÐµÑÑÐ²ÑÑÑÐµÐ¼Ñ ÑÐµÑÐ²ÐµÑÑ OpenCode."
                    }
                },
                fields: {
                    opencodeCliGeneration: {
                        title: "ÐÐ¾ÐºÐ¾Ð»ÐµÐ½Ð¸Ðµ CLI",
                        subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ OpenCode, ÐºÐ¾ÑÐ¾ÑÑÑ Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑ Happier.",
                        options: {
                            auto: { title: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)", subtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÑ opencode Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÐµÑÑÑ Ð½Ð° opencode2." },
                            stable: { title: "Ð¡ÑÐ°Ð±Ð¸Ð»ÑÐ½Ð°Ñ", subtitle: "ÐÑÐµÐ³Ð´Ð° Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑ opencode Ð¸ Ð¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑ API Ð¿Ð¾ÑÐ»Ðµ Ð·Ð°Ð¿ÑÑÐºÐ°." },
                            v2: { title: "V2", subtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÑ opencode2; Ð¸Ð½Ð°ÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑ opencode Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼ V2." }
                        }
                    },
                    opencodeBackendMode: {
                        title: "Ð ÐµÐ¶Ð¸Ð¼ Ð±ÑÐºÐµÐ½Ð´Ð° OpenCode",
                        subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¸Ð½ÑÐµÐ³ÑÐ°ÑÐ¸Ð¾Ð½Ð½ÑÐ¹ Ð±ÑÐºÐµÐ½Ð´.",
                        options: {
                            server: {
                                title: "Ð¡ÐµÑÐ²ÐµÑ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
                                subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÐµÑÐ²ÐµÑÐ½ÑÐµ API OpenCode Ð´Ð»Ñ Ð±Ð¾Ð»ÐµÐµ Ð±Ð¾Ð³Ð°ÑÑÑ ÑÑÐ½ÐºÑÐ¸Ð¹ Ð¸ Ð½Ð°Ð´ÐµÐ¶Ð½Ð¾ÑÑÐ¸."
                            },
                            acp: {
                                title: "ACP (ÑÑÑÐ°ÑÐµÐ²ÑÐ¸Ð¹)",
                                subtitle: "ÐÐ°Ð¿ÑÐ°Ð²Ð»ÑÐµÑ OpenCode ÑÐµÑÐµÐ· ACP; ÑÑÐ½ÐºÑÐ¸Ð¹ Ð¼ÐµÐ½ÑÑÐµ."
                            }
                        }
                    },
                    opencodeServerBaseUrl: {
                        title: "URL ÑÑÑÐµÑÑÐ²ÑÑÑÐµÐ³Ð¾ ÑÐµÑÐ²ÐµÑÐ° OpenCode",
                        subtitle: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾Ðµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ Ð´Ð»Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¾Ð³Ð¾ ÑÐµÑÐ²ÐµÑÐ° OpenCode."
                    }
                }
            },
            auggie: {
                title: "Auggie"
            },
            copilot: {
                title: "Copilot"
            },
            cursor: {
                title: "Cursor",
                sections: {
                    cli: {
                        title: "CLI Cursor",
                        footer: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÐºÐ¾Ð½ÐºÑÐµÑÐ½ÑÐ¹ Ð±Ð¸Ð½Ð°ÑÐ½ÑÐ¹ ÑÐ°Ð¹Ð» Cursor, ÐºÐ¾Ð³Ð´Ð° Ð°Ð²ÑÐ¾Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ñ Ð½ÐµÐ´Ð¾ÑÑÐ°ÑÐ¾ÑÐ½Ð¾. Happier Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÑ cursor-agent Ð¸ Ð¼Ð¾Ð¶ÐµÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ agent ÐºÐ°Ðº fallback, ÐµÑÐ»Ð¸ ÑÑÐ¾ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾."
                    }
                },
                fields: {
                    cursorBinaryPath: {
                        title: "ÐÑÑÑ Ðº Ð±Ð¸Ð½Ð°ÑÐ½Ð¾Ð¼Ñ ÑÐ°Ð¹Ð»Ñ Cursor",
                        subtitle: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ Ð°Ð±ÑÐ¾Ð»ÑÑÐ½ÑÐ¹ Ð¿ÑÑÑ Ðº cursor-agent Ð¸Ð»Ð¸ agent."
                    },
                    cursorApiEndpoint: {
                        title: "API-ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½Ñ Cursor",
                        subtitle: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾Ðµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ API-ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ° Cursor Agent."
                    },
                    cursorAgentFallbackEnabled: {
                        title: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ fallback Ð½Ð° agent",
                        subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ agent, ÐºÐ¾Ð³Ð´Ð° cursor-agent Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½."
                    }
                }
            },
            customAcp: {
                title: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ ACP"
            },
            gemini: {
                title: "Gemini"
            },
            kilo: {
                title: "Kilo"
            },
            kimi: {
                title: "Kimi"
            },
            kiro: {
                title: "Kiro"
            },
            devin: { title: "Devin" },
            agy: { title: 'Antigravity' },
            fx: { title: "FX" },
            droid: { title: "Factory Droid" },
            codebuddy: { title: "CodeBuddy" },
            grok: {
                title: "Grok Build"
            },
            pi: {
                title: "Pi"
            },
            qwen: {
                title: "Qwen Code"
            },
            codex: {
        title: "Codex",
        sections: {
          backendMode: {
            title: "Ð ÐµÐ¶Ð¸Ð¼ Ð¼Ð°ÑÑÑÑÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
            footer:
              "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð¼Ð°ÑÑÑÑÑÐ¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ Codex. App Server â ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÐ¼ÑÐ¹ Ð²Ð°ÑÐ¸Ð°Ð½Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ. ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹/ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐ¹ Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ñ App Server; ACP Ð¾ÑÑÐ°ÑÑÑÑ ÐºÐ°Ðº ÑÑÑÐ°ÑÐµÐ²ÑÐ¸Ð¹ Ð·Ð°Ð¿Ð°ÑÐ½Ð¾Ð¹ Ð²Ð°ÑÐ¸Ð°Ð½Ñ.",
          },
          installOverrides: {
            title: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ° ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸",
            footer:
              "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾. ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ¸ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
          },
        },
        fields: {
          codexReasoningSummaries: {
              title: "Ð¡Ð²Ð¾Ð´ÐºÐ¸ ÑÐ°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ð¹",
              footer: "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐµÑ, ÑÐ¾Ð·Ð´Ð°ÑÑ Ð»Ð¸ Codex ÑÐ²Ð¾Ð´ÐºÐ¸, Ð½ÐµÐ·Ð°Ð²Ð¸ÑÐ¸Ð¼Ð¾ Ð¾Ñ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ñ Ð² Ð¿ÐµÑÐµÐ¿Ð¸ÑÐºÐµ. ÐÑÐ¸Ð¼ÐµÐ½ÑÐµÑÑÑ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ Ð¸Ð»Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¸ ÑÐµÑÑÐ¸Ð¸. ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ÑÑÑ Ð·Ð°Ð²Ð¸ÑÐ¸Ñ Ð¾Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸.",
              generation: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ",
              options: {
                  default: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Codex Ð¸Ð»Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
                  enabled: "ÐÐ°Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ ÑÐ²Ð¾Ð´ÐºÐ¸, ÐµÑÐ»Ð¸ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð¸Ñ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ.",
                  disabled: "ÐÐµ ÑÐ¾Ð·Ð´Ð°Ð²Ð°ÑÑ ÑÐ²Ð¾Ð´ÐºÐ¸ ÑÐ°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ð¹.",
              },
          },
          codexBackendMode: {
            title: "Ð ÐµÐ¶Ð¸Ð¼ Ð¼Ð°ÑÑÑÑÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Codex",
            subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ App Server, ACP Ð¸Ð»Ð¸ MCP.",
            options: {
              appServer: {
                title: "Ð¡ÐµÑÐ²ÐµÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¹",
                subtitle: "Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÐ¼ÑÐ¹ Ð¾ÑÐ¸ÑÐ¸Ð°Ð»ÑÐ½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼ Codex app-server",
              },
              acp: {
                title: "ACP",
                subtitle: "ÐÐ°ÑÑÑÑÑÐ¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ Codex ÑÐµÑÐµÐ· ACP (codex-acp)",
              },
              mcp: {
                title: "MCP",
                subtitle: "Ð ÐµÐ¶Ð¸Ð¼ Codex MCP Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
              },
            },
          },
        },
      },
    },
  },

  workspaceCockpit: {
    openCockpit: 'ÐÑÐºÑÑÑÑ cockpit',
    openClassicView: 'ÐÑÐºÑÑÑÑ ÐºÐ»Ð°ÑÑÐ¸ÑÐµÑÐºÐ¸Ð¹ Ð²Ð¸Ð´',
    tabs: 'ÐÐºÐ»Ð°Ð´ÐºÐ¸',
    previousSession: 'ÐÑÐµÐ´ÑÐ´ÑÑÐ°Ñ ÑÐµÑÑÐ¸Ñ',
    nextSession: 'Ð¡Ð»ÐµÐ´ÑÑÑÐ°Ñ ÑÐµÑÑÐ¸Ñ',
    sessionPosition: ({ position, total }: { position: number; total: number }) => position + ' Ð¸Ð· ' + total,
    switchedToSession: ({ name, position, total }: { name: string; position: number; total: number }) => 'ÐÐµÑÐµÑÐ¾Ð´ Ðº ' + name + ', ' + position + ' Ð¸Ð· ' + total,
  },

  settingsAppearance: {
    tabBarAppearance: {
      sideRailTitle: "ÐÐºÐ»Ð°Ð´ÐºÐ¸ Ð½Ð° Ð±Ð¾ÐºÐ¾Ð²Ð¾Ð¹ Ð¿Ð°Ð½ÐµÐ»Ð¸",
      sideRailSubtitle: "ÐÑÐºÐ»ÑÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº Happier Ð¸ Ð¶ÐµÑÑÑ ÑÐ¼Ð°ÑÐ¸Ð²Ð°Ð½Ð¸Ñ.",
      title: 'ÐÐ°Ð½ÐµÐ»Ñ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº',
      footer: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð½Ð¸Ð¶Ð½ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº.',
      showLabels: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ¸ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº',
      size: 'Ð Ð°Ð·Ð¼ÐµÑ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº',
      sizeCompact: 'ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÐ¹',
      sizeRegular: 'ÐÐ±ÑÑÐ½ÑÐ¹',
      sizeLarge: 'ÐÐ¾Ð»ÑÑÐ¾Ð¹',
    },
    glass: {
      title: 'Ð¡ÑÐµÐºÐ»ÑÐ½Ð½ÑÐµ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸',
      footer: 'ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¿Ð¾Ð»ÑÐ¿ÑÐ¾Ð·ÑÐ°ÑÐ½ÑÐ¹ Ð¼Ð°ÑÐµÑÐ¸Ð°Ð» ÑÐ°Ð·Ð¼ÑÑÐ¸Ñ Ð´Ð»Ñ Ð¿Ð»Ð°Ð²Ð°ÑÑÐ¸Ñ ÑÑÐµÐºÐ»ÑÐ½Ð½ÑÑ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐµÐ¹ â Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº, ÐºÐ½Ð¾Ð¿ÐºÐ¸ Ð¿ÐµÑÐµÑÐ¾Ð´Ð° Ð²Ð½Ð¸Ð· Ð¸ Ð´ÑÑÐ³Ð¸Ñ.',
      enable: 'Ð Ð°Ð·Ð¼ÑÑÐ¸Ðµ ÑÑÐµÐºÐ»Ð°',
      intensity: 'ÐÐ½ÑÐµÐ½ÑÐ¸Ð²Ð½Ð¾ÑÑÑ ÑÐ°Ð·Ð¼ÑÑÐ¸Ñ',
      intensityLight: 'Ð¡Ð»Ð°Ð±Ð°Ñ',
      intensityRegular: 'ÐÐ±ÑÑÐ½Ð°Ñ',
      intensityStrong: 'Ð¡Ð¸Ð»ÑÐ½Ð°Ñ',
      composer: 'Ð¡ÑÐµÐºÐ»ÑÐ½Ð½ÑÐ¹ ÑÐµÐ´Ð°ÐºÑÐ¾Ñ',
      composerHint: 'ÐÐ¾Ð´ÑÑÑÐ¾Ð¹ÑÐµÑÑ Ð¿Ð¾Ð´ Ð¿Ð°Ð½ÐµÐ»Ñ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº â Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÐµÑ ÑÐ²ÐµÑ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸ Ð¸ Ð¾ÑÐ±ÑÐ°ÑÑÐ²Ð°Ð¹ÑÐµ ÑÐµÐ½Ñ Ð´Ð»Ñ ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐ° ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹.',
    },
    tabBarBadges: {
      title: 'ÐÐ½Ð°ÑÐºÐ¸ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº',
      footer: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ¸Ðµ Ð·Ð½Ð°ÑÐºÐ¸ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑÑÑ Ð½Ð° Ð½Ð¸Ð¶Ð½ÐµÐ¹ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº.',
      gitTitle: 'ÐÐ½Ð°ÑÐ¾Ðº Ð²ÐºÐ»Ð°Ð´ÐºÐ¸ Git',
      gitChangedFiles: 'ÐÐ·Ð¼ÐµÐ½ÑÐ½Ð½ÑÐµ ÑÐ°Ð¹Ð»Ñ',
      gitDiffLines: 'ÐÐ¾Ð±Ð°Ð²Ð»ÐµÐ½Ð½ÑÐµ Ð¸ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐµ ÑÑÑÐ¾ÐºÐ¸',
      gitOff: 'ÐÑÐºÐ».',
    },
    ...settingsAppearanceTranslationExtension,
    // Appearance settings screen
    theme: "Ð¢ÐµÐ¼Ð°",
    themeDescription: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÑÐ¸ÑÐµÐ»ÑÐ½ÑÑ ÑÐ²ÐµÑÐ¾Ð²ÑÑ ÑÑÐµÐ¼Ñ",
    themeOptions: {
      adaptive: "ÐÐ´Ð°Ð¿ÑÐ¸Ð²Ð½Ð°Ñ",
      light: "Ð¡Ð²ÐµÑÐ»Ð°Ñ",
      dark: "Ð¢ÑÐ¼Ð½Ð°Ñ",
    },
    themeDescriptions: {
      adaptive: "Ð¡Ð»ÐµÐ´Ð¾Ð²Ð°ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼ ÑÐ¸ÑÑÐµÐ¼Ñ",
      light: "ÐÑÐµÐ³Ð´Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ²ÐµÑÐ»ÑÑ ÑÐµÐ¼Ñ",
      dark: "ÐÑÐµÐ³Ð´Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¼Ð½ÑÑ ÑÐµÐ¼Ñ",
    },
    display: "ÐÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ",
    displayDescription: "Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¼Ð°ÐºÐµÑÐ¾Ð¼ Ð¸ Ð¸Ð½ÑÐµÑÐ²Ð°Ð»Ð°Ð¼Ð¸",
    contentWidth: "Ð¨Ð¸ÑÐ¸Ð½Ð° ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ð³Ð¾",
    contentWidthDescription:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð½Ð°ÑÐºÐ¾Ð»ÑÐºÐ¾ ÑÐ¸ÑÐ¾ÐºÐ¾ Ð¼Ð¾Ð¶ÐµÑ ÑÐ°ÑÑÑÐ³Ð¸Ð²Ð°ÑÑÑÑ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ðµ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ",
    contentWidthOptions: {
      compact: "ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð°Ñ",
      compactDescription: "ÐÐ³ÑÐ°Ð½Ð¸ÑÐ¸ÑÑ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ðµ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ 850 px",
      medium: "Ð¡ÑÐµÐ´Ð½ÑÑ",
      mediumDescription: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ð¼Ñ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ð¼Ñ ÑÐ¸ÑÐ¸Ð½Ñ Ð´Ð¾ 960 px",
      full: "ÐÐ° Ð²ÑÑ ÑÐ¸ÑÐ¸Ð½Ñ",
      fullDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ ÑÐ¸ÑÐ¸Ð½Ñ Ð¾ÐºÐ½Ð°",
    },
    feedback: "ÐÑÐºÐ»Ð¸Ðº",
    haptics: "Ð¢Ð°ÐºÑÐ¸Ð»ÑÐ½ÑÐ¹ Ð¾ÑÐºÐ»Ð¸Ðº",
    hapticsDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ°ÐºÑÐ¸Ð»ÑÐ½ÑÐ¹ Ð¾ÑÐºÐ»Ð¸Ðº Ð´Ð»Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹ Ð¸ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¿Ð¾ÑÑÐ´ÐºÐ° Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
    backdropBlur: "Ð Ð°Ð·Ð¼ÑÑÐ¸Ðµ ÑÐ¾Ð½Ð°",
    backdropBlurDescription:
      "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ°Ð·Ð¼ÑÑÐ¸Ðµ ÑÐ¾Ð½Ð° Ð·Ð° Ð¼Ð¾Ð´Ð°Ð»ÑÐ½ÑÐ¼Ð¸ Ð¾ÐºÐ½Ð°Ð¼Ð¸ Ð¸ Ð¼ÐµÐ½Ñ. ÐÑÐºÐ»ÑÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð²ÑÑÐ¸ÑÑ Ð¿ÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð¸ÑÐµÐ»ÑÐ½Ð¾ÑÑÑ Ð±ÑÐ°ÑÐ·ÐµÑÐ°.",
    multiPanePanels: "ÐÑÐ°Ð²ÑÐµ Ð¿Ð°Ð½ÐµÐ»Ð¸",
    multiPanePanelsDescription:
      "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÑÐµÐ¼ÑÐµ Ð¿Ð¾ ÑÐ°Ð·Ð¼ÐµÑÑ Ð¿ÑÐ°Ð²ÑÐµ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð´Ð»Ñ ÑÐ°Ð¹Ð»Ð¾Ð² Ð¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹ (web/tablet)",
    sessionsRightPaneDefaultOpen: "ÐÑÐµÐ³Ð´Ð° Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿ÑÐ°Ð²ÑÑ Ð±Ð¾ÐºÐ¾Ð²ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ Ð² ÑÐµÑÑÐ¸ÑÑ",
    sessionsRightPaneDefaultOpenDescription:
      "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð¾ÑÐºÑÑÐ²Ð°ÑÑ Ð¿ÑÐ°Ð²ÑÑ Ð±Ð¾ÐºÐ¾Ð²ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ Ð¿ÑÐ¸ Ð²ÑÐ¾Ð´Ðµ Ð² ÑÐµÑÑÐ¸Ñ (web/tablet)",
    detailsPaneTabsBehavior: "ÐÐºÐ»Ð°Ð´ÐºÐ¸ ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐ°",
    detailsPaneTabsBehaviorDescription:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð²ÐºÐ»Ð°Ð´Ð¾Ðº ÑÐ°Ð¹Ð»Ð¾Ð² Ð² Ð¿Ð°Ð½ÐµÐ»Ð¸ ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐ°",
    detailsPaneTabsBehaviorOptions: {
      preview: "ÐÐºÐ»Ð°Ð´ÐºÐ° Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°",
      persistent: "ÐÐ¾ÑÑÐ¾ÑÐ½Ð½ÑÐµ Ð²ÐºÐ»Ð°Ð´ÐºÐ¸",
    },
    inlineToolCalls: "ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ Ð²ÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
    inlineToolCallsDescription:
      "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑ Ð²ÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð¿ÑÑÐ¼Ð¾ Ð² ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÑ ÑÐ°ÑÐ°",
    expandTodoLists: "Ð Ð°Ð·Ð²ÐµÑÐ½ÑÑÑ ÑÐ¿Ð¸ÑÐºÐ¸ Ð·Ð°Ð´Ð°Ñ",
    expandTodoListsDescription: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð²ÑÐµ Ð·Ð°Ð´Ð°ÑÐ¸ Ð²Ð¼ÐµÑÑÐ¾ ÑÐ¾Ð»ÑÐºÐ¾ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹",
    showLineNumbersInDiffs: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½Ð¾Ð¼ÐµÑÐ° ÑÑÑÐ¾Ðº Ð² ÑÐ°Ð·Ð»Ð¸ÑÐ¸ÑÑ",
    showLineNumbersInDiffsDescription:
      "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑ Ð½Ð¾Ð¼ÐµÑÐ° ÑÑÑÐ¾Ðº Ð² ÑÐ°Ð·Ð»Ð¸ÑÐ¸ÑÑ ÐºÐ¾Ð´Ð°",
    showLineNumbersInToolViews:
      "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½Ð¾Ð¼ÐµÑÐ° ÑÑÑÐ¾Ðº Ð² Ð¿ÑÐµÐ´ÑÑÐ°Ð²Ð»ÐµÐ½Ð¸ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
    showLineNumbersInToolViewsDescription:
      "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑ Ð½Ð¾Ð¼ÐµÑÐ° ÑÑÑÐ¾Ðº Ð² ÑÐ°Ð·Ð»Ð¸ÑÐ¸ÑÑ Ð¿ÑÐµÐ´ÑÑÐ°Ð²Ð»ÐµÐ½Ð¸Ð¹ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
    chatCodeBlocks: {
        title: 'ÐÐ»Ð¾ÐºÐ¸ ÐºÐ¾Ð´Ð° Ð² ÑÐ°ÑÐµ',
        showWrapControls: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÑÐµÐ»Ð¸ Ð¿ÐµÑÐµÐ½Ð¾ÑÐ° ÑÑÑÐ¾Ðº',
        showWrapControlsDescription: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÑÐµÐ»Ñ Ð¿ÐµÑÐµÐ½Ð¾ÑÐ° ÑÑÑÐ¾Ðº Ð² ÐºÐ°Ð¶Ð´Ð¾Ð¼ Ð±Ð»Ð¾ÐºÐµ ÐºÐ¾Ð´Ð° Ð² ÑÐ°ÑÐµ',
        wrapByDefault: 'ÐÐµÑÐµÐ½Ð¾ÑÐ¸ÑÑ ÑÑÑÐ¾ÐºÐ¸ ÐºÐ¾Ð´Ð° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
        wrapByDefaultDescription: 'ÐÐµÑÐµÐ½Ð¾ÑÐ¸ÑÑ Ð´Ð»Ð¸Ð½Ð½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ð² Ð±Ð»Ð¾ÐºÐ°Ñ ÐºÐ¾Ð´Ð° Ð² ÑÐ°ÑÐµ, ÐµÑÐ»Ð¸ Ð´Ð»Ñ Ð±Ð»Ð¾ÐºÐ° Ð½Ðµ Ð²ÑÐ±ÑÐ°Ð½ Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÐ¶Ð¸Ð¼',
    },
    wrapLinesInDiffs: "ÐÐµÑÐµÐ½Ð¾Ñ ÑÑÑÐ¾Ðº Ð² Ð¿ÑÐµÐ´ÑÑÐ°Ð²Ð»ÐµÐ½Ð¸ÑÑ ÐºÐ¾Ð´Ð°",
    wrapLinesInDiffsDescription:
      "ÐÐµÑÐµÐ½Ð¾ÑÐ¸ÑÑ Ð´Ð»Ð¸Ð½Ð½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ð² Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°Ñ ÐºÐ¾Ð´Ð° Ð¸ ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐ°Ñ Ð²Ð¼ÐµÑÑÐ¾ Ð³Ð¾ÑÐ¸Ð·Ð¾Ð½ÑÐ°Ð»ÑÐ½Ð¾Ð¹ Ð¿ÑÐ¾ÐºÑÑÑÐºÐ¸",
    alwaysShowContextSize: "ÐÑÐµÐ³Ð´Ð° Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ°Ð·Ð¼ÐµÑ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°",
    alwaysShowContextSizeDescription:
      "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ° Ð´Ð°Ð¶Ðµ ÐºÐ¾Ð³Ð´Ð° Ð½Ðµ Ð±Ð»Ð¸Ð·ÐºÐ¾ Ðº Ð»Ð¸Ð¼Ð¸ÑÑ",
    agentInputActionBarLayout: "ÐÐ°Ð½ÐµÐ»Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹ Ð²Ð²Ð¾Ð´Ð°",
    agentInputActionBarLayoutDescription:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð½Ð°Ð´ Ð¿Ð¾Ð»ÐµÐ¼ Ð²Ð²Ð¾Ð´Ð°",
    agentInputActionBarLayoutOptions: {
      auto: "ÐÐ²ÑÐ¾",
      wrap: "ÐÐµÑÐµÐ½Ð¾Ñ",
      scroll: "ÐÑÐ¾ÐºÑÑÑÐºÐ°",
      collapsed: "Ð¡Ð²ÐµÑÐ½ÑÑÐ¾",
    },
    agentInputChipDensity: "ÐÐ»Ð¾ÑÐ½Ð¾ÑÑÑ ÑÐ¸Ð¿Ð¾Ð² Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹",
    agentInputChipDensityDescription:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð»Ð¸ ÑÐ¸Ð¿Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹ Ñ Ð¿Ð¾Ð´Ð¿Ð¸ÑÑÐ¼Ð¸ Ð¸Ð»Ð¸ ÑÐ¾Ð»ÑÐºÐ¾ Ð·Ð½Ð°ÑÐºÐ°Ð¼Ð¸",
    agentInputChipDensityOptions: {
      auto: "ÐÐ²ÑÐ¾",
      labels: "ÐÐ¾Ð´Ð¿Ð¸ÑÐ¸",
      icons: "Ð¢Ð¾Ð»ÑÐºÐ¾ Ð·Ð½Ð°ÑÐºÐ¸",
    },
    loadingIndicator: "ÐÐ½Ð´Ð¸ÐºÐ°ÑÐ¾Ñ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸",
    loadingIndicatorStyle: "Ð¡ÑÐ¸Ð»Ñ",
    loadingIndicatorDescription: "ÐÐ°Ðº Ð²ÑÐ³Ð»ÑÐ´ÑÑ Ð¸Ð½Ð´Ð¸ÐºÐ°ÑÐ¾ÑÑ, Ð¿Ð¾ÐºÐ° Ð¸Ð´ÑÑ ÑÐ°Ð±Ð¾ÑÐ°",
    loadingIndicatorFooter: "ÐÐ¾Ð³Ð´Ð° Ð²ÐºÐ»ÑÑÐµÐ½Ð¾ Â«Ð£Ð¼ÐµÐ½ÑÑÐµÐ½Ð¸Ðµ Ð´Ð²Ð¸Ð¶ÐµÐ½Ð¸ÑÂ», ÑÐ¾ÑÐµÑÐ½ÑÐµ ÑÑÐ¸Ð»Ð¸ Ð½Ðµ Ð´Ð²Ð¸Ð³Ð°ÑÑÑÑ, Ð° Ð¿Ð»Ð°Ð²Ð½Ð¾ Ð³Ð°ÑÐ½ÑÑ Ð¸ Ð¿Ð¾ÑÐ²Ð»ÑÑÑÑÑ, Ð° ÐÐ»Ð°ÑÑÐ¸ÑÐµÑÐºÐ¾Ðµ ÐºÐ¾Ð»ÑÑÐ¾ Ð¿ÐµÑÐµÑÑÐ°ÑÑ Ð²ÑÐ°ÑÐ°ÑÑÑÑ.",
    loadingIndicatorOptions: {
      wave: "ÐÐ¾Ð»Ð½Ð°",
      handwritten: "ÐÑ ÑÑÐºÐ¸",
      buildAndRelease: "Ð¡Ð±Ð¾ÑÐºÐ° Ð¸ Ð²ÑÐ¿ÑÑÐº",
      relay: "Ð­ÑÑÐ°ÑÐµÑÐ°",
      twinStems: "ÐÐ²Ð¾Ð¹Ð½ÑÐµ ÑÑÐµÐ±Ð»Ð¸",
      slowBreath: "ÐÐµÐ´Ð»ÐµÐ½Ð½Ð¾Ðµ Ð´ÑÑÐ°Ð½Ð¸Ðµ",
      starfield: "ÐÐ²ÑÐ·Ð´Ð½Ð¾Ðµ Ð¿Ð¾Ð»Ðµ",
      sweep: "Ð Ð°Ð·Ð²ÑÑÑÐºÐ°",
      radar: "Ð Ð°Ð´Ð°Ñ",
      ripple: "Ð ÑÐ±Ñ",
      aurora: "Ð¡Ð¸ÑÐ½Ð¸Ðµ",
      hWave: "H Â· ÐÐ¾Ð»Ð½Ð°",
      hHandwritten: "H Â· ÐÑ ÑÑÐºÐ¸",
      hBuildAndRelease: "H Â· Ð¡Ð±Ð¾ÑÐºÐ° Ð¸ Ð²ÑÐ¿ÑÑÐº",
      hRelay: "H Â· Ð­ÑÑÐ°ÑÐµÑÐ°",
      hTwinStems: "H Â· ÐÐ²Ð¾Ð¹Ð½ÑÐµ ÑÑÐµÐ±Ð»Ð¸",
      hSlowBreath: "H Â· ÐÐµÐ´Ð»ÐµÐ½Ð½Ð¾Ðµ Ð´ÑÑÐ°Ð½Ð¸Ðµ",
      hStarfield: "H Â· ÐÐ²ÑÐ·Ð´Ð½Ð¾Ðµ Ð¿Ð¾Ð»Ðµ",
      hSweep: "H Â· Ð Ð°Ð·Ð²ÑÑÑÐºÐ°",
      hRadar: "H Â· Ð Ð°Ð´Ð°Ñ",
      hRipple: "H Â· Ð ÑÐ±Ñ",
      hAurora: "H Â· Ð¡Ð¸ÑÐ½Ð¸Ðµ",
      classicRing: "ÐÐ»Ð°ÑÑÐ¸ÑÐµÑÐºÐ¾Ðµ ÐºÐ¾Ð»ÑÑÐ¾",
    },
    loadingIndicatorSpeed: "Ð¡ÐºÐ¾ÑÐ¾ÑÑÑ",
    loadingIndicatorSpeedDescription: "ÐÐ°Ðº Ð±ÑÑÑÑÐ¾ ÑÐ²ÐµÑ Ð¿ÑÐ¾ÑÐ¾Ð´Ð¸Ñ Ð¿Ð¾ ÑÐ¾ÑÐºÐ°Ð¼",
    loadingIndicatorSpeedOptions: {
      slow: "ÐÐµÐ´Ð»ÐµÐ½Ð½Ð¾",
      normal: "ÐÐ±ÑÑÐ½Ð¾",
      fast: "ÐÑÑÑÑÐ¾",
    },
    loadingIndicatorPause: "ÐÐ°ÑÐ·Ð°",
    loadingIndicatorPauseDescription: "Ð¡ÐºÐ¾Ð»ÑÐºÐ¾ ÑÐ¾ÑÐºÐ¸ Ð¾ÑÐ´ÑÑÐ°ÑÑ Ð¿ÐµÑÐµÐ´ ÐºÐ°Ð¶Ð´ÑÐ¼ ÑÐ¸ÐºÐ»Ð¾Ð¼",
    loadingIndicatorPauseOptions: {
      none: "ÐÐµÑ",
      short: "ÐÐ¾ÑÐ¾ÑÐºÐ°Ñ",
      long: "ÐÐ»Ð¸Ð½Ð½Ð°Ñ",
    },
    loadingIndicatorPauseUnavailable: "Ð­ÑÐ¾Ñ ÑÑÐ¸Ð»Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÑÐµÑÑÑ Ð±ÐµÐ· Ð¿Ð°ÑÐ·Ñ.",
    loadingIndicatorSpeedUnavailable: "ÐÐ»Ð°ÑÑÐ¸ÑÐµÑÐºÐ¾Ðµ ÐºÐ¾Ð»ÑÑÐ¾ Ð²ÑÐ°ÑÐ°ÐµÑÑÑ Ð² ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½Ð¾Ð¼ Ð¿Ð¾ÑÑÐ¾ÑÐ½Ð½Ð¾Ð¼ ÑÐµÐ¼Ð¿Ðµ.",
    avatarStyle: "Ð¡ÑÐ¸Ð»Ñ Ð°Ð²Ð°ÑÐ°ÑÐ°",
    avatarStyleDescription: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð²Ð½ÐµÑÐ½Ð¸Ð¹ Ð²Ð¸Ð´ Ð°Ð²Ð°ÑÐ°ÑÐ° ÑÐµÑÑÐ¸Ð¸",
    avatarOptions: {
      pixelated: "ÐÐ¸ÐºÑÐµÐ»ÑÐ½Ð°Ñ",
      gradient: "ÐÑÐ°Ð´Ð¸ÐµÐ½ÑÐ½Ð°Ñ",
      brutalist: "ÐÑÑÑÐ°Ð»Ð¸ÑÑÑÐºÐ°Ñ",
      meshGradient: "Ð¡ÐµÑÐ¾ÑÐ½ÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ",
      meshGradientOrganic: "Ð¡ÐµÑÐ¾ÑÐ½ÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð¾ÑÐ³Ð°Ð½Ð¸ÐºÐ°",
      meshGradientRows: "Ð¡ÐµÑÐ¾ÑÐ½ÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: ÑÑÐ´Ñ",
      meshGradientColumns: "Ð¡ÐµÑÐ¾ÑÐ½ÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: ÐºÐ¾Ð»Ð¾Ð½ÐºÐ¸",
      meshGradientDiagonal: "Ð¡ÐµÑÐ¾ÑÐ½ÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð´Ð¸Ð°Ð³Ð¾Ð½Ð°Ð»Ñ",
      meshGradientOval: "Ð¡ÐµÑÐ¾ÑÐ½ÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð¾Ð²Ð°Ð»",
      meshGradientWaves: "Ð¡ÐµÑÐ¾ÑÐ½ÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð²Ð¾Ð»Ð½Ñ",
      meshGradientSoftNoise: "Ð¡ÐµÑÐ¾ÑÐ½ÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð¼ÑÐ³ÐºÐ¸Ð¹ ÑÑÐ¼",
      photoGradient: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ",
      photoGradientRows: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: ÑÑÐ´Ñ",
      photoGradientColumns: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: ÐºÐ¾Ð»Ð¾Ð½ÐºÐ¸",
      photoGradientDiagonal: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð´Ð¸Ð°Ð³Ð¾Ð½Ð°Ð»Ñ",
      photoGradientWaves: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð²Ð¾Ð»Ð½Ñ",
      photoGradientOval: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð¾Ð²Ð°Ð»",
      photoGradientValueNoise: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: Ð¼ÑÐ³ÐºÐ¸Ð¹ ÑÑÐ¼",
      photoGradientVoronoi: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: ÑÑÐµÐ¹ÐºÐ¸",
      photoGradientMeshGrid: "Ð¡Ð»Ð¾Ð¸ÑÑÑÐ¹ Ð³ÑÐ°Ð´Ð¸ÐµÐ½Ñ: ÑÐµÑÐºÐ°",
    },
    showFlavorIcons: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¸ÐºÐ¾Ð½ÐºÐ¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð² ÐÐ",
    showFlavorIconsDescription:
      "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑ Ð¸ÐºÐ¾Ð½ÐºÐ¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð² ÐÐ Ð½Ð° Ð°Ð²Ð°ÑÐ°ÑÐ°Ñ ÑÐµÑÑÐ¸Ð¹",
    compactSessionView: "ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÐ¹ Ð²Ð¸Ð´ ÑÐµÑÑÐ¸Ð¹",
    compactSessionViewDescription:
      "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð² Ð±Ð¾Ð»ÐµÐµ ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð¾Ð¼ Ð²Ð¸Ð´Ðµ",
    compactSessionViewMinimal: "ÐÐ¸Ð½Ð¸Ð¼Ð°Ð»ÑÐ½ÑÐ¹ ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÐ¹ Ð²Ð¸Ð´",
    compactSessionViewMinimalDescription:
      "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ°Ð¼ÑÐ¹ ÑÐ·ÐºÐ¸Ð¹ Ð¼Ð°ÐºÐµÑ ÑÑÑÐ¾ÐºÐ¸ ÑÐµÑÑÐ¸Ð¸",
    text: "Ð¢ÐµÐºÑÑ",
    textDescription: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° ÑÐ°Ð·Ð¼ÐµÑÐ° ÑÐµÐºÑÑÐ° Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸",
    textSize: "Ð Ð°Ð·Ð¼ÐµÑ ÑÐµÐºÑÑÐ°",
    textSizeDescription: "Ð¡Ð´ÐµÐ»Ð°ÑÑ ÑÐµÐºÑÑ Ð±Ð¾Ð»ÑÑÐµ Ð¸Ð»Ð¸ Ð¼ÐµÐ½ÑÑÐµ",
    textSizeOptions: {
      xxsmall: "ÐÑÐµÐ½Ñ Ð¾ÑÐµÐ½Ñ Ð¼Ð°Ð»ÐµÐ½ÑÐºÐ¸Ð¹",
      xsmall: "ÐÑÐµÐ½Ñ Ð¼Ð°Ð»ÐµÐ½ÑÐºÐ¸Ð¹",
      small: "ÐÐ°Ð»ÐµÐ½ÑÐºÐ¸Ð¹",
      default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      large: "ÐÐ¾Ð»ÑÑÐ¾Ð¹",
      xlarge: "ÐÑÐµÐ½Ñ Ð±Ð¾Ð»ÑÑÐ¾Ð¹",
      xxlarge: "ÐÑÐµÐ½Ñ Ð¾ÑÐµÐ½Ñ Ð±Ð¾Ð»ÑÑÐ¾Ð¹",
    },
    itemDensity: "ÐÐ»Ð¾ÑÐ½Ð¾ÑÑÑ ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ¾Ð²",
    itemDensityDescription: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐ°Ð·Ð¼ÐµÑ ÑÑÑÐ¾Ðº ÑÐ¿Ð¸ÑÐºÐ¾Ð² Ð¸ Ð½Ð°ÑÑÑÐ¾ÐµÐº Ð²Ð¾ Ð²ÑÑÐ¼ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸",
    itemDensityOptions: {
      comfortable: "Ð¡ÑÐ°Ð½Ð´Ð°ÑÑÐ½Ð°Ñ",
      comfortableDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ°Ð½Ð´Ð°ÑÑÐ½ÑÐ¹ ÑÐ°Ð·Ð¼ÐµÑ Ð¸ Ð¸Ð½ÑÐµÑÐ²Ð°Ð»Ñ ÑÑÑÐ¾Ðº",
      cozy: "Ð¡ÑÐµÐ´Ð½ÑÑ",
      cozyDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½ÐµÐ¼Ð½Ð¾Ð³Ð¾ Ð±Ð¾Ð»ÐµÐµ Ð¿Ð»Ð¾ÑÐ½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ð±ÐµÐ· Ð¿ÐµÑÐµÑÐ¾Ð´Ð° Ðº ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð¾Ð¼Ñ Ð²Ð¸Ð´Ñ",
      compact: "ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð°Ñ",
      compactDescription: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð±Ð¾Ð»ÑÑÐµ ÑÑÑÐ¾Ðº Ð½Ð° ÑÐºÑÐ°Ð½Ðµ Ñ Ð¼ÐµÐ½ÑÑÐ¸Ð¼Ð¸ Ð¸Ð½ÑÐµÑÐ²Ð°Ð»Ð°Ð¼Ð¸",
    },
  },

  settingsChannelBridges: {
    unsupported: "ÐÐ¾ÑÑÑ ÐºÐ°Ð½Ð°Ð»Ð¾Ð² Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÑÑÑÑ Ð² ÑÑÐ¾Ð¹ ÑÑÐµÐ´Ðµ.",
    enableInFeatures: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¼Ð¾ÑÑÑ ÐºÐ°Ð½Ð°Ð»Ð¾Ð²",
    enableInFeaturesSubtitle: "ÐÐ¾ÑÑÑ ÐºÐ°Ð½Ð°Ð»Ð¾Ð² â ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð°Ñ ÑÑÐ½ÐºÑÐ¸Ñ Ð¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ.",
    description: "ÐÐ¾ÑÑÑ ÐºÐ°Ð½Ð°Ð»Ð¾Ð² Ð¿Ð¾Ð·Ð²Ð¾Ð»ÑÑÑ Ð¿ÑÐ¸Ð²ÑÐ·ÑÐ²Ð°ÑÑ Ð²Ð½ÐµÑÐ½Ð¸Ðµ ÑÐ°ÑÑ (Telegram) Ðº ÑÐµÑÑÐ¸ÑÐ¼ Ð¸ Ð¿ÐµÑÐµÑÑÐ»Ð°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð°Ð³ÐµÐ½ÑÑ.",
    telegramTitle: "Telegram",
    telegramFooter: "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Telegram ÑÐµÑÐµÐ· CLI, Ð·Ð°ÑÐµÐ¼ ÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ°Ð¼Ð¸ Ð² Telegram Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ /sessions, /attach, /detach, /help.",
  },

  settingsFeatures: {
    // Features settings screen
    experiments: "Ð­ÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÑ",
    experimentsDescription:
      "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸, ÐºÐ¾ÑÐ¾ÑÑÐµ Ð²ÑÑ ÐµÑÑ ÑÐ°Ð·ÑÐ°Ð±Ð°ÑÑÐ²Ð°ÑÑÑÑ. Ð­ÑÐ¸ ÑÑÐ½ÐºÑÐ¸Ð¸ Ð¼Ð¾Ð³ÑÑ Ð±ÑÑÑ Ð½ÐµÑÑÐ°Ð±Ð¸Ð»ÑÐ½ÑÐ¼Ð¸ Ð¸Ð»Ð¸ Ð¸Ð·Ð¼ÐµÐ½ÑÑÑÑÑ Ð±ÐµÐ· Ð¿ÑÐµÐ´ÑÐ¿ÑÐµÐ¶Ð´ÐµÐ½Ð¸Ñ.",
    experimentalFeatures: "Ð­ÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸",
    experimentalFeaturesEnabled: "Ð­ÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸ Ð²ÐºÐ»ÑÑÐµÐ½Ñ",
    experimentalFeaturesDisabled: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÑÑÐ°Ð±Ð¸Ð»ÑÐ½ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸",
    experimentalOptions: "Ð­ÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐµ Ð¾Ð¿ÑÐ¸Ð¸",
    experimentalOptionsDescription:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ¸Ðµ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸ Ð²ÐºÐ»ÑÑÐµÐ½Ñ.",
    localTogglesTitle: "Ð¤ÑÐ½ÐºÑÐ¸Ð¸",
    localTogglesFooter:
      "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÑÐµÐ»Ð¸ Ð¿Ð¾ ÑÑÐ½ÐºÑÐ¸ÑÐ¼ (Ð½ÐµÐ·Ð°Ð²Ð¸ÑÐ¸Ð¼Ð¾ Ð¾Ñ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÐ¸ ÑÐµÑÐ²ÐµÑÐ°).",
    featureDiagnostics: {
      title: "ÐÐ¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ° ÑÑÐ½ÐºÑÐ¸Ð¹",
      footer:
        "ÐÑÐ¾Ð³Ð¾Ð²ÑÐµ ÑÐµÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÑÐ½ÐºÑÐ¸ÑÐ¼ (Ð¿Ð¾Ð»Ð¸ÑÐ¸ÐºÐ° ÑÐ±Ð¾ÑÐºÐ¸, Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð°Ñ Ð¿Ð¾Ð»Ð¸ÑÐ¸ÐºÐ°, Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ Ð´ÐµÐ¼Ð¾Ð½Ð°/ÑÐµÑÐ²ÐµÑÐ° Ð¸ Ð¾Ð±Ð»Ð°ÑÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ).",
      decisionUnknown: "Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
      decisionEnabled: "Ð²ÐºÐ»ÑÑÐµÐ½Ð¾",
      decisionBlocked: ({
        state,
        blockedBy,
        code,
      }: {
        state: string;
        blockedBy: string | null;
        code: string;
      }) => `${state} (blockedBy=${blockedBy ?? "null"}, code=${code})`,
    },
    expAutomations: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
    expAutomationsSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¸Ð½ÑÐµÑÑÐµÐ¹Ñ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¹ Ð¸ Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
    expExecutionRuns: "ÐÐ°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ð¹",
    expExecutionRunsSubtitle:
      "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ Ð·Ð°Ð¿ÑÑÐºÐ°Ð¼Ð¸ (ÑÑÐ±-Ð°Ð³ÐµÐ½ÑÑ / ÑÐµÐ²ÑÑ)",
    expAttachmentsUploads: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð²Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¹",
    expAttachmentsUploadsSubtitle:
      "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð·Ð°Ð³ÑÑÐ·ÐºÑ ÑÐ°Ð¹Ð»Ð¾Ð²/Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ð¹ Ð´Ð»Ñ ÑÑÐµÐ½Ð¸Ñ Ð°Ð³ÐµÐ½ÑÐ¾Ð¼ Ñ Ð´Ð¸ÑÐºÐ°",
    expUsageReporting: "ÐÑÑÑÑÑ Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸",
    expUsageReportingSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐºÑÐ°Ð½Ñ Ð¾ÑÑÑÑÐ¾Ð² Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸ Ð¸ ÑÐ¾ÐºÐµÐ½Ð°Ñ",
    expScmOperations: "ÐÐ¿ÐµÑÐ°ÑÐ¸Ð¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹",
    expScmOperationsSubtitle:
      "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐµ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¸ Ð·Ð°Ð¿Ð¸ÑÐ¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹ (stage/commit/push/pull)",
    expFilesReviewComments: "ÐÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸ Ðº ÑÐ°Ð¹Ð»Ð°Ð¼",
    expFilesReviewCommentsSubtitle:
      "ÐÐ¾Ð±Ð°Ð²Ð»ÑÑÑ Ð¿Ð¾ÑÑÑÐ¾ÑÐ½ÑÐµ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸ Ð¸Ð· Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ° ÑÐ°Ð¹Ð»Ð¾Ð² Ð¸ diff, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÐºÐ°Ðº ÑÑÑÑÐºÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
    expFilesDiffSyntaxHighlighting: "ÐÐ¾Ð´ÑÐ²ÐµÑÐºÐ° ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ° Ð² diff",
    expFilesDiffSyntaxHighlightingSubtitle:
      "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐºÑ ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ° Ð² diff Ð¸ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐµ ÐºÐ¾Ð´Ð° (Ñ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¸ÑÐ¼Ð¸ Ð¿ÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð¸ÑÐµÐ»ÑÐ½Ð¾ÑÑÐ¸)",
    expFilesAdvancedSyntaxHighlighting: "Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½Ð°Ñ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐºÐ° ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ°",
    expFilesAdvancedSyntaxHighlightingSubtitle:
      "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð±Ð¾Ð»ÐµÐµ ÑÐ¾ÑÐ½ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐºÑ ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ° (ÑÐ¾Ð»ÑÐºÐ¾ Ð²ÐµÐ±, Ð¼Ð¾Ð¶ÐµÑ Ð·Ð°Ð¼ÐµÐ´Ð»ÑÑÑ)",
    expFilesEditor: "ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ ÑÐµÐ´Ð°ÐºÑÐ¾Ñ ÑÐ°Ð¹Ð»Ð¾Ð²",
    expFilesEditorSubtitle:
      "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÑÐ°Ð¹Ð»Ð¾Ð² Ð¿ÑÑÐ¼Ð¾ Ð² ÑÐ°Ð¹Ð»Ð¾Ð²Ð¾Ð¼ Ð¼ÐµÐ½ÐµÐ´Ð¶ÐµÑÐµ (Monaco Ð½Ð° Ð²ÐµÐ±Ðµ/Ð´ÐµÑÐºÑÐ¾Ð¿Ðµ, CodeMirror Ð½Ð° Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½ÑÑ)",
    expMarkdownRichEditor: "Ð ÐµÐ´Ð°ÐºÑÐ¾Ñ Markdown Ñ ÑÐ¾ÑÐ¼Ð°ÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸ÐµÐ¼",
    expMarkdownRichEditorSubtitle:
      "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÐ´Ð°ÐºÑÐ¾Ñ Markdown Ñ ÑÐ¾ÑÐ¼Ð°ÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸ÐµÐ¼ (WYSIWYG) Ð² ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐµ ÑÐ°Ð¹Ð»Ð¾Ð², Ñ Ð¾ÑÐºÐ°ÑÐ¾Ð¼ Ðº Ð¸ÑÑÐ¾Ð´Ð½Ð¾Ð¼Ñ ÑÐµÐºÑÑÑ Ð¿ÑÐ¸ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ÑÑÐ¸",
    expEmbeddedTerminal: "ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»",
    expEmbeddedTerminalSubtitle:
      "ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð½Ð°ÑÑÐ¾ÑÑÐ¸Ð¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð²Ð½ÑÑÑÐ¸ ÑÐµÑÑÐ¸Ð¹.",
    expSessionType: "ÐÑÐ±Ð¾Ñ ÑÐ¸Ð¿Ð° ÑÐµÑÑÐ¸Ð¸",
    expSessionTypeSubtitle:
      "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð²ÑÐ±Ð¾Ñ ÑÐ¸Ð¿Ð° ÑÐµÑÑÐ¸Ð¸ (Ð¿ÑÐ¾ÑÑÐ°Ñ Ð¸Ð»Ð¸ worktree)",
    expZen: "Zen",
    expZenSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð½Ð°Ð²Ð¸Ð³Ð°ÑÐ¸Ñ Zen",
    expVoiceAuthFlow: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ Ð³Ð¾Ð»Ð¾ÑÐ°",
    expVoiceAuthFlowSubtitle:
      "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð¿Ð¾ÑÐ¾Ðº (Ñ ÑÑÑÑÐ¾Ð¼ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐ¸)",
    voice: "ÐÐ¾Ð»Ð¾Ñ",
    voiceSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸",
    expVoiceAgent: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°Ð³ÐµÐ½Ñ",
    expVoiceAgentSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÐµ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸ Ð½Ð° Ð±Ð°Ð·Ðµ Ð´ÐµÐ¼Ð¾Ð½Ð° (ÑÑÐµÐ±ÑÑÑÑÑ Ð·Ð°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ð¹)",
    expConnectedServices: "ÐÐ¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ",
    expConnectedServicesSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð² Ð¸ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÑ Ðº ÑÐµÑÑÐ¸ÑÐ¼",
    expConnectedServicesQuotas: "ÐÐ²Ð¾ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð²",
    expConnectedServicesQuotasSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð±ÐµÐ¹Ð´Ð¶Ð¸ ÐºÐ²Ð¾Ñ Ð¸ ÑÑÑÑÑÐ¸ÐºÐ¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð²",
    expChannelBridges: "ÐÐ¾ÑÑÑ ÐºÐ°Ð½Ð°Ð»Ð¾Ð²",
    expChannelBridgesSubtitle: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ°Ð¹ÑÐµ Telegram Ð¸ Ð´ÑÑÐ³Ð¸Ðµ ÑÐ°ÑÑ Ðº ÑÐµÑÑÐ¸ÑÐ¼ Happier (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
    expMemorySearch: "ÐÐ¾Ð¸ÑÐº Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸",
    expMemorySearchSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐºÑÐ°Ð½Ñ Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¾Ð¸ÑÐºÐ° Ð¿Ð¾ Ð¿Ð°Ð¼ÑÑÐ¸",
    expSessionsDirect: "ÐÑÑÐ¼ÑÐµ ÑÐµÑÑÐ¸Ð¸",
    expSessionsDirectSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¸ Ð¾ÑÐºÑÑÐ²Ð°ÑÑ Ð² Ð±Ð¾ÐºÐ¾Ð²Ð¾Ð¹ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð¿ÑÑÐ¼ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
    expSessionsFolders: "ÐÐ°Ð¿ÐºÐ¸ ÑÐµÑÑÐ¸Ð¹",
    expSessionsFoldersSubtitle: "ÐÑÐ³Ð°Ð½Ð¸Ð·ÑÐ¹ÑÐµ ÑÐµÐ°Ð½ÑÑ Happier Ð½Ð° Ð±Ð¾ÐºÐ¾Ð²Ð¾Ð¹ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð¿Ð¾ Ð¿Ð°Ð¿ÐºÐ°Ð¼ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²",
    expPetsCompanion: "ÐÐ¸ÑÐ¾Ð¼ÑÑ",
    expPetsCompanionSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð° Blink Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð²ÑÐ±Ð¾Ñ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ²",
    expFriends: "ÐÑÑÐ·ÑÑ",
    expFriendsSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ½ÐºÑÐ¸Ð¸ Ð´ÑÑÐ·ÐµÐ¹ (Ð²ÐºÐ»Ð°Ð´ÐºÐ° Â«ÐÑÐ¾Ð´ÑÑÐ¸ÐµÂ» Ð¸ Ð¾Ð±Ð¼ÐµÐ½ ÑÐµÑÑÐ¸ÑÐ¼Ð¸)",
    webFeatures: "ÐÐµÐ±-ÑÑÐ½ÐºÑÐ¸Ð¸",
    webFeaturesDescription:
      "Ð¤ÑÐ½ÐºÑÐ¸Ð¸, Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐµ ÑÐ¾Ð»ÑÐºÐ¾ Ð² Ð²ÐµÐ±-Ð²ÐµÑÑÐ¸Ð¸ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ.",
    enterToSend: "Enter Ð´Ð»Ñ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸",
    enterToSendEnabled:
      "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Enter Ð´Ð»Ñ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ (Shift+Enter Ð´Ð»Ñ Ð½Ð¾Ð²Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸)",
    enterToSendDisabled: "Enter Ð²ÑÑÐ°Ð²Ð»ÑÐµÑ Ð½Ð¾Ð²ÑÑ ÑÑÑÐ¾ÐºÑ",
    historyScope: "ÐÑÑÐ¾ÑÐ¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
    historyScopePerSession: "ÐÐµÑÐµÐ±Ð¾Ñ Ð¸ÑÑÐ¾ÑÐ¸Ð¸ Ð¿Ð¾ ÑÐµÐ°Ð½ÑÑ",
    historyScopeGlobal: "ÐÐµÑÐµÐ±Ð¾Ñ Ð¸ÑÑÐ¾ÑÐ¸Ð¸ Ð¿Ð¾ Ð²ÑÐµÐ¼ ÑÐµÐ°Ð½ÑÐ°Ð¼",
    historyScopeModalTitle: "ÐÑÑÐ¾ÑÐ¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
    historyScopeModalMessage:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð¿ÐµÑÐµÐ±Ð¸ÑÐ°ÐµÑ Ð»Ð¸ ArrowUp/ArrowDown ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÑÐ¾Ð»ÑÐºÐ¾ ÑÑÐ¾Ð³Ð¾ ÑÐµÐ°Ð½ÑÐ° Ð¸Ð»Ð¸ Ð²ÑÐµÑ ÑÐµÐ°Ð½ÑÐ¾Ð².",
    historyScopePerSessionOption: "ÐÐ¾ ÑÐµÐ°Ð½ÑÑ",
    historyScopeGlobalOption: "ÐÐ»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾",
      commandPalette: "ÐÐ°Ð»Ð¸ÑÑÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´",
      commandPaletteEnabled: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐ¾ÑÐµÑÐ°Ð½Ð¸Ðµ ÐºÐ»Ð°Ð²Ð¸Ñ Ð´Ð»Ñ Ð¾ÑÐºÑÑÑÐ¸Ñ",
      commandPaletteDisabled: "ÐÑÑÑÑÑÐ¹ Ð´Ð¾ÑÑÑÐ¿ Ðº ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°Ð¼ Ð¾ÑÐºÐ»ÑÑÑÐ½",
      hideInactiveSessions: "Ð¡ÐºÑÑÐ²Ð°ÑÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
      hideInactiveSessionsSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð² ÑÐ¿Ð¸ÑÐºÐµ ÑÐ¾Ð»ÑÐºÐ¾ Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐ°ÑÑ",
      hiddenInactiveSessionsEmptyStateTitle: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð½ÐµÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÑ ÑÐµÑÑÐ¸Ð¹",
      hiddenInactiveSessionsEmptyStateSubtitle: "ÐÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ ÑÐºÑÑÑÑ Ð² ÑÑÐ¾Ð¼ ÑÐ¿Ð¸ÑÐºÐµ",
      hiddenInactiveSessionsSectionTitle: "ÐÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
      hiddenInactiveSessionsSectionSubtitle: "Ð¡ÐºÑÑÑÑ Ð² Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ð¼ ÑÐ¿Ð¸ÑÐºÐµ, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ ÑÐ°Ð¼ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐ°ÑÑ",
    sessionListGroupGitWorktrees: "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÐ¸Ðµ Ð´ÐµÑÐµÐ²ÑÑ Git Ð¿Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ",
    sessionListGroupGitWorktreesSubtitle: "ÐÐ±ÑÐµÐ´Ð¸Ð½ÑÑÑ ÑÐµÐ°Ð½ÑÑ Ð¾Ð´Ð½Ð¾Ð³Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ. ÐÑÐºÐ»ÑÑÐ¸ÑÐµ Ð´Ð»Ñ Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐ¸ Ð¿Ð¾ ÐºÐ°ÑÐ°Ð»Ð¾Ð³Ð°Ð¼.",
    sessionListActiveGrouping: "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐ° Ð°ÐºÑÐ¸Ð²Ð½ÑÑ ÑÐµÑÑÐ¸Ð¹",
    sessionListActiveGroupingSubtitle:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð³ÑÑÐ¿Ð¿Ð¸ÑÑÑÑÑÑ Ð² Ð±Ð¾ÐºÐ¾Ð²Ð¾Ð¹ Ð¿Ð°Ð½ÐµÐ»Ð¸",
    sessionListInactiveGrouping: "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐ° Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÑ ÑÐµÑÑÐ¸Ð¹",
    sessionListInactiveGroupingSubtitle:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð³ÑÑÐ¿Ð¿Ð¸ÑÑÑÑÑÑ Ð² Ð±Ð¾ÐºÐ¾Ð²Ð¾Ð¹ Ð¿Ð°Ð½ÐµÐ»Ð¸",
    sessionListGrouping: {
      projectTitle: "ÐÑÐ¾ÐµÐºÑ",
      projectSubtitle: "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ Ð¼Ð°ÑÐ¸Ð½Ðµ Ð¸ Ð¿ÑÑÐ¸",
      dateTitle: "ÐÐ°ÑÐ°",
      dateSubtitle: "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ Ð´Ð°ÑÐµ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸",
    },
    groupInactiveSessionsByProject:
      "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ Ð¿ÑÐ¾ÐµÐºÑÐ°Ð¼",
    groupInactiveSessionsByProjectSubtitle:
      "ÐÑÐ³Ð°Ð½Ð¸Ð·Ð¾Ð²Ð°ÑÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐ°ÑÑ Ð¿Ð¾ Ð¿ÑÐ¾ÐµÐºÑÐ°Ð¼",
    environmentBadge: "ÐÐµÐ¹Ð´Ð¶ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
    environmentBadgeSubtitle:
      "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¼Ð°Ð»ÐµÐ½ÑÐºÐ¸Ð¹ Ð±ÐµÐ¹Ð´Ð¶ ÑÑÐ´Ð¾Ð¼ Ñ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸ÐµÐ¼ Happier Ñ ÑÐµÐºÑÑÐ¸Ð¼ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸ÐµÐ¼ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
    enhancedSessionWizard: "Ð£Ð»ÑÑÑÐµÐ½Ð½ÑÐ¹ Ð¼Ð°ÑÑÐµÑ ÑÐµÑÑÐ¸Ð¹",
    enhancedSessionWizardEnabled: "ÐÐ°ÑÐ½ÑÐµÑ Ñ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¼ Ð°ÐºÑÐ¸Ð²ÐµÐ½",
    enhancedSessionWizardDisabled: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÑÐ°Ð½Ð´Ð°ÑÑÐ½ÑÐ¹ Ð»Ð°ÑÐ½ÑÐµÑ",
    profiles: "ÐÑÐ¾ÑÐ¸Ð»Ð¸ ÐÐ",
    profilesEnabled: "ÐÑÐ±Ð¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¹ Ð²ÐºÐ»ÑÑÑÐ½",
    profilesDisabled: "ÐÑÐ±Ð¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¹ Ð¾ÑÐºÐ»ÑÑÑÐ½",
    pickerSearch: "ÐÐ¾Ð¸ÑÐº Ð² Ð²ÑÐ±Ð¾ÑÐµ",
    pickerSearchSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð»Ðµ Ð¿Ð¾Ð¸ÑÐºÐ° Ð² Ð²ÑÐ±Ð¾ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ Ð¿ÑÑÐ¸",
    machinePickerSearch: "ÐÐ¾Ð¸ÑÐº Ð¼Ð°ÑÐ¸Ð½",
    machinePickerSearchSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð»Ðµ Ð¿Ð¾Ð¸ÑÐºÐ° Ð¿ÑÐ¸ Ð²ÑÐ±Ð¾ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ",
    pathPickerSearch: "ÐÐ¾Ð¸ÑÐº Ð¿ÑÑÐµÐ¹",
    pathPickerSearchSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð»Ðµ Ð¿Ð¾Ð¸ÑÐºÐ° Ð¿ÑÐ¸ Ð²ÑÐ±Ð¾ÑÐµ Ð¿ÑÑÐ¸",
  },

    errors: {
    quotaRefreshFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð´Ð°Ð½Ð½ÑÐµ Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
    quotaRefreshRetryAt: ({ time }: { time: string }) => `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð´Ð°Ð½Ð½ÑÐµ Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¿Ð¾ÑÐ»Ðµ ${time}.`,
    machineRpcDecryptionFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ°ÑÑÐ¸ÑÑÐ¾Ð²Ð°ÑÑ Ð´Ð°Ð½Ð½ÑÐµ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°. ÐÐ¾Ð¹Ð´Ð¸ÑÐµ Ñ ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÑÑÐ¸Ð¼ ÐºÐ»ÑÑÐ¾Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    machineRpcContextUnavailable: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ðº ÑÑÐ¾Ð¼Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐ¿Ð¸ÑÐ¾Ðº ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ¾Ð² Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    networkError: "ÐÑÐ¾Ð¸Ð·Ð¾ÑÐ»Ð° Ð¾ÑÐ¸Ð±ÐºÐ° ÑÐµÑÐ¸",
    serverError: "ÐÑÐ¾Ð¸Ð·Ð¾ÑÐ»Ð° Ð¾ÑÐ¸Ð±ÐºÐ° ÑÐµÑÐ²ÐµÑÐ°",
    unknownError: "ÐÑÐ¾Ð¸Ð·Ð¾ÑÐ»Ð° Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð°Ñ Ð¾ÑÐ¸Ð±ÐºÐ°",
    connectionTimeout: "ÐÑÐµÐ¼Ñ ÑÐ¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ñ Ð¸ÑÑÐµÐºÐ»Ð¾",
    authenticationFailed: "ÐÑÐ¸Ð±ÐºÐ° Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
    permissionDenied: "ÐÐ¾ÑÑÑÐ¿ Ð·Ð°Ð¿ÑÐµÑÐµÐ½",
    permissionDeniedReadOnlyMode: "ÐÑÐºÐ»Ð¾Ð½ÐµÐ½Ð¾ ÑÐµÐ¶Ð¸Ð¼Ð¾Ð¼ Â«Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸ÐµÂ» (Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¸ Ð·Ð°Ð¿Ð¸ÑÐ¸ Ð·Ð°Ð¿ÑÐµÑÐµÐ½Ñ).",
    permissionCanceled: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ Ð¾ÑÐ¼ÐµÐ½ÐµÐ½Ð¾",
    permissionCanceledSessionInactive: "Ð¡ÐµÑÑÐ¸Ñ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½Ð° â ÑÑÐ¾Ñ Ð·Ð°Ð¿ÑÐ¾Ñ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ.",
      fileNotFound: "Ð¤Ð°Ð¹Ð» Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
      invalidFormat: "ÐÐµÐ²ÐµÑÐ½ÑÐ¹ ÑÐ¾ÑÐ¼Ð°Ñ",
      operationFailed: "ÐÐ¿ÐµÑÐ°ÑÐ¸Ñ Ð½Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð°",
      signupDisabled: "ÐÐ° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¾ ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ðµ Ð½Ð¾Ð²ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð². ÐÐ¾Ð¹Ð´Ð¸ÑÐµ Ð² ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¸Ð»Ð¸ Ð¿Ð¾Ð¿ÑÐ¾ÑÐ¸ÑÐµ Ð°Ð´Ð¼Ð¸Ð½Ð¸ÑÑÑÐ°ÑÐ¾ÑÐ° ÑÐµÑÐ²ÐµÑÐ° Ð²ÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÐ³Ð¸ÑÑÑÐ°ÑÐ¸Ñ.",
      failedToForkSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ ÑÐµÑÑÐ¸Ð¸",
      daemonUnavailableTitle: "ÐÐµÐ¼Ð¾Ð½ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
      daemonUnavailableBody:
        "Happier Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº Ð´ÐµÐ¼Ð¾Ð½Ñ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. ÐÐ½ Ð¼Ð¾Ð¶ÐµÑ Ð±ÑÑÑ Ð¾ÑÐ»Ð°Ð¹Ð½, ÐµÑÑ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑÑÑ Ð¸Ð»Ð¸ Ð±ÑÑÑ Ð¾ÑÐºÐ»ÑÑÑÐ½ Ð¾Ñ ÑÐµÑÐ²ÐµÑÐ°.",
      tryAgain: "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°",
      contactSupport: "ÐÑÐ»Ð¸ Ð¿ÑÐ¾Ð±Ð»ÐµÐ¼Ð° ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑÑ, Ð¾Ð±ÑÐ°ÑÐ¸ÑÐµÑÑ Ð² Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÑ",
      sessionNotFound: "Ð¡ÐµÑÑÐ¸Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð°",
        voiceSessionFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ",
        voiceServiceUnavailable: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÑÐµÑÐ²Ð¸Ñ Ð²ÑÐµÐ¼ÐµÐ½Ð½Ð¾ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
        voiceSessionLimitStarted: ({ duration }: { duration: string }) =>
          `ÐÐ¸Ð¼Ð¸Ñ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸: Ð¿ÑÐ¸Ð¼ÐµÑÐ½Ð¾ ${duration}.`,
        voiceSessionLimitExpiring: ({ duration }: { duration: string }) =>
          `ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑÑ Ð¿ÑÐ¸Ð¼ÐµÑÐ½Ð¾ ÑÐµÑÐµÐ· ${duration}.`,
        voiceSessionLimitExpired:
          "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð´Ð¾ÑÑÐ¸Ð³Ð»Ð° ÑÐµÐºÑÑÐµÐ³Ð¾ Ð»Ð¸Ð¼Ð¸ÑÐ° Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð¸ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð°ÑÑ.",
      voiceAlreadyStarting: "ÐÐ¾Ð»Ð¾Ñ ÑÐ¶Ðµ Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑÑÑ Ð² Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
      oauthInitializationFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¸Ð½Ð¸ÑÐ¸Ð°Ð»Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐ¾ÑÐµÑÑ OAuth",
      tokenStorageFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ ÑÐ¾ÐºÐµÐ½Ñ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸",
      oauthStateMismatch: "ÐÑÐ¸Ð±ÐºÐ° Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑÐ¸. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°",
    providerAlreadyLinked: ({ provider }: { provider: string }) =>
      `${provider} ÑÐ¶Ðµ Ð¿ÑÐ¸Ð²ÑÐ·Ð°Ð½ Ðº ÑÑÑÐµÑÑÐ²ÑÑÑÐµÐ¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Happier. Ð§ÑÐ¾Ð±Ñ Ð²Ð¾Ð¹ÑÐ¸ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ, Ð¿ÑÐ¸Ð²ÑÐ¶Ð¸ÑÐµ ÐµÐ³Ð¾ Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°, Ð½Ð° ÐºÐ¾ÑÐ¾ÑÐ¾Ð¼ Ð²Ñ ÑÐ¶Ðµ Ð²Ð¾ÑÐ»Ð¸.`,
    tokenExchangeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð¼ÐµÐ½ÑÑÑ ÐºÐ¾Ð´ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
    oauthAuthorizationDenied: "Ð Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð¾ÑÐºÐ°Ð·Ð°Ð½Ð¾",
    webViewLoadFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ ÑÑÑÐ°Ð½Ð¸ÑÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸",
    failedToLoadProfile: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
    userNotFound: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
    sessionDeleted: "Ð¡ÐµÑÑÐ¸Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°",
    sessionDeletedDescription:
      "ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾, Ð¾Ð½Ð° Ð±ÑÐ»Ð° ÑÐ´Ð°Ð»ÐµÐ½Ð° Ð¸Ð»Ð¸ Ñ Ð²Ð°Ñ Ð±Ð¾Ð»ÑÑÐµ Ð½ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð°.",

    // Error functions with context
    fieldError: ({ field, reason }: { field: string; reason: string }) =>
      `${field}: ${reason}`,
    validationError: ({
      field,
      min,
      max,
    }: {
      field: string;
      min: number;
      max: number;
    }) => `${field} Ð´Ð¾Ð»Ð¶Ð½Ð¾ Ð±ÑÑÑ Ð¾Ñ ${min} Ð´Ð¾ ${max}`,
    retryIn: ({ seconds }: { seconds: number }) =>
      `ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ ÑÐµÑÐµÐ· ${seconds} ${plural({ count: seconds, one: "ÑÐµÐºÑÐ½Ð´Ñ", few: "ÑÐµÐºÑÐ½Ð´Ñ", many: "ÑÐµÐºÑÐ½Ð´" })}`,
    errorWithCode: ({
      message,
      code,
    }: {
      message: string;
      code: number | string;
    }) => `${message} (ÐÑÐ¸Ð±ÐºÐ° ${code})`,
    disconnectServiceFailed: ({ service }: { service: string }) =>
      `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ ${service}`,
    connectServiceFailed: ({ service }: { service: string }) =>
      `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ${service}. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.`,
    failedToLoadFriends: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ ÑÐ¿Ð¸ÑÐ¾Ðº Ð´ÑÑÐ·ÐµÐ¹",
    failedToAcceptRequest: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¸Ð½ÑÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ",
    failedToRejectRequest: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÐ»Ð¾Ð½Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ",
    failedToRemoveFriend: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð´ÑÑÐ³Ð°",
    searchFailed: "ÐÐ¾Ð¸ÑÐº Ð½Ðµ ÑÐ´Ð°Ð»ÑÑ. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    failedToSendRequest: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ",
    failedToResumeSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    failedToSendMessage: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
    failedToSwitchControl: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÐ¶Ð¸Ð¼ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ",
    cannotShareWithSelf: "ÐÐµÐ»ÑÐ·Ñ Ð¿Ð¾Ð´ÐµÐ»Ð¸ÑÑÑÑ Ñ ÑÐ°Ð¼Ð¸Ð¼ ÑÐ¾Ð±Ð¾Ð¹",
    canOnlyShareWithFriends: "ÐÐ¾Ð¶Ð½Ð¾ Ð´ÐµÐ»Ð¸ÑÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ñ Ð´ÑÑÐ·ÑÑÐ¼Ð¸",
    shareNotFound: "ÐÐ±ÑÐ¸Ð¹ Ð´Ð¾ÑÑÑÐ¿ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
    publicShareNotFound: "ÐÑÐ±Ð»Ð¸ÑÐ½Ð°Ñ ÑÑÑÐ»ÐºÐ° Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð° Ð¸Ð»Ð¸ Ð¸ÑÑÐµÐºÐ»Ð°",
    consentRequired: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ ÑÐ¾Ð³Ð»Ð°ÑÐ¸Ðµ Ð´Ð»Ñ Ð´Ð¾ÑÑÑÐ¿Ð°",
    maxUsesReached: "ÐÐ¾ÑÑÐ¸Ð³Ð½ÑÑ Ð»Ð¸Ð¼Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¹",
    invalidShareLink: "ÐÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½Ð°Ñ Ð¸Ð»Ð¸ Ð¿ÑÐ¾ÑÑÐ¾ÑÐµÐ½Ð½Ð°Ñ ÑÑÑÐ»ÐºÐ° Ð´Ð»Ñ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    missingPermissionId: "ÐÑÑÑÑÑÑÐ²ÑÐµÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ Ð·Ð°Ð¿ÑÐ¾ÑÐ° ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ",
    codexResumeNotInstalledTitle: "Ð¡ÐµÑÐ²ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Codex Ð½Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
    codexResumeNotInstalledMessage:
      "Ð§ÑÐ¾Ð±Ñ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ Codex, ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÑÐ²ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Codex Ð½Ð° ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ (ÐÐµÑÐ°Ð»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ñ â Installables).",
    codexAcpNotInstalledTitle: "Codex ACP Ð½Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
    codexAcpNotInstalledMessage:
      "Ð§ÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½Ñ Codex ACP, ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ codex-acp Ð½Ð° ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ (ÐÐµÑÐ°Ð»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ñ â Installables) Ð¸Ð»Ð¸ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÐµ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½Ñ.",
  },

  deps: {
    installNotSupported:
      "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier CLI, ÑÑÐ¾Ð±Ñ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÑ Ð·Ð°Ð²Ð¸ÑÐ¸Ð¼Ð¾ÑÑÑ.",
    installFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
    installed: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
    installLog: ({ path }: { path: string }) => `ÐÐ¾Ð³ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸: ${path}`,
    installable: {
        downloading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°â¦ ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ.",
        install: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
        update: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ",
        reinstall: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
        localEmbeddings: {
            title: "Ð¡ÑÐµÐ´Ð° Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ ÑÐ¼Ð±ÐµÐ´Ð´Ð¸Ð½Ð³Ð¾Ð²",
            description: "Ð£ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ ÑÑÐµÐ´Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ. ÐÐ»Ñ ÑÐµÐ¼Ð°Ð½ÑÐ¸ÑÐµÑÐºÐ¾Ð³Ð¾ Ð¿Ð¾Ð¸ÑÐºÐ° Ð±ÐµÐ· Ð¸Ð½ÑÐµÑÐ½ÐµÑÐ° ÑÐ°ÐºÐ¶Ðµ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÐµ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ, Ð¿Ð¾ÐºÐ° ÐµÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ.",
        },
        difftastic: {
            title: "Difftastic",
            description: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Difftastic Ð´Ð»Ñ ÑÑÐ°Ð²Ð½ÐµÐ½Ð¸Ñ ÐºÐ¾Ð´Ð° Ñ ÑÑÑÑÐ¾Ð¼ ÑÐ¸Ð½ÑÐ°ÐºÑÐ¸ÑÐ° Ð´Ð¾ Ð¿ÐµÑÐµÑÐ¾Ð´Ð° Ð² Ð°Ð²ÑÐ¾Ð½Ð¾Ð¼Ð½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼.",
        },
      codexResume: {
        title: "Ð¡ÐµÑÐ²ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Codex",
      },
      codexAcp: {
        title: "ÐÐ´Ð°Ð¿ÑÐµÑ Codex ACP",
      },
      agyAcpServer: {
          title: "Ð¡ÐµÑÐ²ÐµÑ Agy ACP",
      },
      githubCli: {
        title: "CLI GitHub",
      },
    },
    ui: {
      notAvailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
      notAvailableUpdateCli: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾ (Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ CLI)",
      errorRefresh: "ÐÑÐ¸Ð±ÐºÐ° (Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ)",
      installed: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      installedWithVersion: ({ version }: { version: string }) =>
        `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾ (v${version})`,
      installedUpdateAvailable: ({
        installedVersion,
        latestVersion,
      }: {
        installedVersion: string;
        latestVersion: string;
      }) =>
        `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾ (v${installedVersion}) â Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ (v${latestVersion})`,
      notInstalled: "ÐÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      latest: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ",
      latestSubtitle: ({ version, tag }: { version: string; tag: string }) =>
        `${version} (tag: ${tag})`,
      registryCheck: "ÐÑÐ¾Ð²ÐµÑÐºÐ° ÑÐµÐµÑÑÑÐ°",
      registryCheckFailed: ({ error }: { error: string }) => `ÐÑÐ¸Ð±ÐºÐ°: ${error}`,
      installSource: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸",
      installSourceDefault: "(Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)",
      lastInstallLog: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ Ð»Ð¾Ð³ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸",
      installLogTitle: "ÐÐ¾Ð³ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸",
    },
  },

  newSession: {
    terminalHostUnavailableTitle: "Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
    terminalHostUnavailableBody: ({ host }: { host: string }) => `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Ð¸Ð»Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ ${host} Ð¸ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ ÐµÐ³Ð¾ ÑÐµÑÐ²ÐµÑ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ Ð»Ð¸Ð±Ð¾ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð». Ð§ÐµÑÐ½Ð¾Ð²Ð¸Ðº ÑÐ¾ÑÑÐ°Ð½ÑÐ½.`,
    ...newSessionMcpTranslationExtension,
    ...acpCatalogTranslationExtension.newSession,
    // Used by new-session screen and launch flows
    title: "ÐÐ°ÑÐ°ÑÑ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ",
    selectAiProfileTitle: "ÐÑÐ±ÑÐ°ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ ÐÐ",
    selectAiProfileDescription:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ ÐÐ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ðº Ð²Ð°ÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸.",
    changeProfile: "Ð¡Ð¼ÐµÐ½Ð¸ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
    aiBackendSelectedByProfile:
      "ÐÑÐºÐµÐ½Ð´ ÐÐ Ð²ÑÐ±Ð¸ÑÐ°ÐµÑÑÑ Ð²Ð°ÑÐ¸Ð¼ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¼. Ð§ÑÐ¾Ð±Ñ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ ÐµÐ³Ð¾, Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ.",
    selectAiBackendTitle: "ÐÑÐ±ÑÐ°ÑÑ Ð±ÑÐºÐµÐ½Ð´ ÐÐ",
    aiBackendLimitedByProfileAndMachineClis:
      "ÐÐ³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¾ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¼ Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¼Ð¸ CLI Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
    aiBackendSelectWhichAiRuns:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ¾Ð¹ ÐÐ Ð±ÑÐ´ÐµÑ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð² Ð²Ð°ÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸.",
    aiBackendNotCompatibleWithSelectedProfile:
      "ÐÐµÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾ Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¼.",
    aiBackendCliNotDetectedOnMachine: ({ cli }: { cli: string }) =>
      `${cli} CLI Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.`,
    selectMachineTitle: "ÐÑÐ±ÑÐ°ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
    selectMachineDescription: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð±ÑÐ´ÐµÑ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ ÑÑÐ° ÑÐµÑÑÐ¸Ñ.",
    selectPathTitle: "ÐÑÐ±ÑÐ°ÑÑ Ð¿ÑÑÑ",
    selectWorkingDirectoryTitle: "ÐÑÐ±ÑÐ°ÑÑ ÑÐ°Ð±Ð¾ÑÑÑ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ",
    selectWorkingDirectoryDescription:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿Ð°Ð¿ÐºÑ, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÑ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´ Ð¸ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°.",
    selectPermissionModeTitle: "ÐÑÐ±ÑÐ°ÑÑ ÑÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
    selectPermissionModeDescription:
      "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ, Ð½Ð°ÑÐºÐ¾Ð»ÑÐºÐ¾ ÑÑÑÐ¾Ð³Ð¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ ÑÑÐµÐ±ÑÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ.",
    selectModelTitle: "ÐÑÐ±ÑÐ°ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ ÐÐ",
    selectModelDescription: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð¾Ð´ÐµÐ»Ñ, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÑ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸ÐµÐ¹.",
	    checkout: {
	      selectTitle: "ÐÑÐ±ÑÐ°ÑÑ checkout",
	      noWorktree: "Ð¢ÐµÐºÑÑÐ°Ñ Ð¿Ð°Ð¿ÐºÐ°",
          noWorktreeSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¶Ðµ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ Ð¿Ð°Ð¿ÐºÑ Ð±ÐµÐ· Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸ checkout workspace.",
          noWorktreeSectionTitle: "Ð¢ÐµÐºÑÑÐ°Ñ Ð¿Ð°Ð¿ÐºÐ°",
	          existingWorktreesSectionTitle: "Ð¡Ð²ÑÐ·Ð°Ð½Ð½ÑÐµ checkouts",
	          actionsSectionTitle: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
		      newWorktree: "ÐÐ¾Ð²ÑÐ¹ worktree",
		      newWorktreeSubtitle: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð½Ð¾Ð²ÑÐ¹ Git worktree Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
		      pendingWorktreeSubtitle: ({ branch, path }: { branch: string; path: string }) => `ÐÐ· ${branch} Â· ${path}`,
              existingWorktree: "Ð¡ÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ worktree",
              existingWorktreeSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ Git worktree Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
              existingWorktreeEmptyTitle: "ÐÐµÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ñ worktree",
              existingWorktreeEmptySubtitle: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐ¾Ð·Ð´Ð°Ð¹ÑÐµ Git worktree Ð¸Ð»Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ ÐÐ¾Ð²ÑÐ¹ worktree.",
	          newWorktreeDetailWorkspace: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐ¹ checkout Ð² ÑÑÐ¾Ð¼ workspace.",
	          newWorktreeDetailBranch: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐµÐºÑÑÐµÐµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ Ð¸ Ð²ÑÐ±ÑÐ°ÑÑ Ð½Ð¾Ð²Ð¾Ðµ Ð¸Ð¼Ñ Ð²ÐµÑÐºÐ¸/worktree.",
          branchPickerTitle: "ÐÐ°ÑÐ°ÑÑ Ñ",
          branchPickerCurrentHead: "Ð¢ÐµÐºÑÑÐ¸Ð¹ ÑÐ¸Ð»Ð¸Ð°Ð»",
          branchPickerCurrentHeadDescription: "ÐÐ°ÑÐ½Ð¸ÑÐµ Ñ Ð²ÐµÑÐºÐ¸, Ð¸Ð·Ð²Ð»ÐµÑÐµÐ½Ð½Ð¾Ð¹ Ð² Ð´Ð°Ð½Ð½ÑÐ¹ Ð¼Ð¾Ð¼ÐµÐ½Ñ Ð² ÑÑÐ¾Ð¼ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¸.",
          branchPickerEmpty: "ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ Ð½ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð²ÐµÑÐ²ÐµÐ¹.",
          branchPickerSearchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð²ÐµÑÐ¾Ðºâ¦",
          branchPickerRefreshA11y: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð²ÐµÑÐºÐ¸",
          branchPickerLoadingA11y: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð²ÐµÑÐ¾Ðº",
          branchPickerRefreshingA11y: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð²ÐµÑÐ²ÐµÐ¹",
          primaryDetailDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ð¹ ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐ¹ checkout ÑÑÐ¾Ð³Ð¾ workspace Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
          gitWorktreeDetailDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¶Ðµ ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐ¹ Git worktree checkout Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
          existingBranchWorktreeDescription: "Ð ÑÑÐ¾Ð¹ Ð²ÐµÑÐºÐµ ÑÐ¶Ðµ ÐµÑÑÑ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾. ",
          existingBranchDescription: "Ð­ÑÑ Ð²ÐµÑÐºÑ Ð¼Ð¾Ð¶Ð½Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½ÐµÐ¿Ð¾ÑÑÐµÐ´ÑÑÐ²ÐµÐ½Ð½Ð¾ Ð² Ð½Ð¾Ð²Ð¾Ð¼ ÑÐ°Ð±Ð¾ÑÐµÐ¼ Ð´ÐµÑÐµÐ²Ðµ Ð¸Ð»Ð¸ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð½Ð° ÐµÐµ Ð¾ÑÐ½Ð¾Ð²Ðµ Ð½Ð¾Ð²ÑÑ Ð²ÐµÑÐºÑ.",
          createNewBranchFromBranchHint: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Apply, ÑÑÐ¾Ð±Ñ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÑ Ð²ÐµÑÐºÑ Ð¸ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾ Ð¸Ð· ÑÑÐ¾Ð¹ Ð²ÐµÑÐºÐ¸.",
          useExistingBranchAction: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÑÑ Ð²ÐµÑÐºÑ",
          useExistingWorktreeAction: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐµÐµ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾",
          detailBranch: ({ branch }: { branch: string }) => `ÐÐµÑÐºÐ°: ${branch}`,
          detailPath: ({ path }: { path: string }) => `ÐÑÑÑ: ${path}`,
          detailLinkedWorkspace: "Ð¡Ð²ÑÐ·Ð°Ð½Ð¾ Ñ ÑÐµÐºÑÑÐ¸Ð¼ ÑÐ°Ð±Ð¾ÑÐ¸Ð¼ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾Ð¼.",
	    },
	    selectSessionTypeTitle: "ÐÑÐ±ÑÐ°ÑÑ ÑÐ¸Ð¿ ÑÐµÑÑÐ¸Ð¸",
	    selectSessionTypeDescription:
	      "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐ¾ÑÑÑÑ ÑÐµÑÑÐ¸Ñ Ð¸Ð»Ð¸ ÑÐµÑÑÐ¸Ñ, Ð¿ÑÐ¸Ð²ÑÐ·Ð°Ð½Ð½ÑÑ Ðº Git worktree.",
	    searchPathsPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¿ÑÑÐµÐ¹...",
	    noMachinesFound:
	      "ÐÐ°ÑÐ¸Ð½Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ. Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð·Ð°Ð¿ÑÑÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ Happier Ð½Ð° Ð²Ð°ÑÐµÐ¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.",
	    allMachinesOffline: "ÐÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ Ð½Ðµ Ð² ÑÐµÑÐ¸",
	    machineOfflineInlineTitle: "ÐÐ°ÑÐ¸Ð½Ð° Ð¾ÑÐ»Ð°Ð¹Ð½",
	    machineOfflineInlineBody:
	      "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð´ÐµÐ¼Ð¾Ð½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ Ð¸Ð»Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³ÑÑ Ð¿ÐµÑÐµÐ´ ÑÐ¾Ð·Ð´Ð°Ð½Ð¸ÐµÐ¼ ÑÐµÑÑÐ¸Ð¸.",
	    machineOfflineCannotStartStatus: "Ð½Ðµ Ð² ÑÐµÑÐ¸ (Ð½ÐµÐ»ÑÐ·Ñ Ð½Ð°ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ñ)",
        automationChip: {
            default: 'ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ',
            interval: ({ minutes }: { minutes: number }) => `ÐÐ°Ð¶Ð´ÑÐµ ${minutes} Ð¼Ð¸Ð½`,
            cron: 'Cron-ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ',
        },
	    machineDetails: "ÐÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ Ð´ÐµÑÐ°Ð»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ñ â",
	    directoryDoesNotExist: "ÐÐ¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð°",
	    createDirectoryConfirm: ({ directory }: { directory: string }) =>
	      `ÐÐ¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ ${directory} Ð½Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ. Ð¥Ð¾ÑÐ¸ÑÐµ ÑÐ¾Ð·Ð´Ð°ÑÑ ÐµÑ?`,
	    sessionStarted: "Ð¡ÐµÑÑÐ¸Ñ Ð·Ð°Ð¿ÑÑÐµÐ½Ð°",
    sessionStartedMessage: "Ð¡ÐµÑÑÐ¸Ñ ÑÑÐ¿ÐµÑÐ½Ð¾ Ð·Ð°Ð¿ÑÑÐµÐ½Ð°.",
    sessionSpawningFailed: "ÐÑÐ¸Ð±ÐºÐ° ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ñ ÑÐµÑÑÐ¸Ð¸ - ID ÑÐµÑÑÐ¸Ð¸ Ð½Ðµ Ð¿Ð¾Ð»ÑÑÐµÐ½.",
    failedToStart:
      "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ. Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ daemon Ð·Ð°Ð¿ÑÑÐµÐ½ Ð½Ð° ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
    sessionTimeout:
      "ÐÑÐµÐ¼Ñ Ð·Ð°Ð¿ÑÑÐºÐ° ÑÐµÑÑÐ¸Ð¸ Ð¸ÑÑÐµÐºÐ»Ð¾. ÐÐ°ÑÐ¸Ð½Ð° Ð¼Ð¾Ð¶ÐµÑ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð¼ÐµÐ´Ð»ÐµÐ½Ð½Ð¾ Ð¸Ð»Ð¸ daemon Ð½Ðµ Ð¾ÑÐ²ÐµÑÐ°ÐµÑ.",
    notConnectedToServer:
      "ÐÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ðº ÑÐµÑÐ²ÐµÑÑ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¸Ð½ÑÐµÑÐ½ÐµÑ-ÑÐ¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ðµ.",
    daemonRpcUnavailableTitle: "ÐÐµÐ¼Ð¾Ð½ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
    daemonRpcUnavailableBody:
      "Happier Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº Ð´ÐµÐ¼Ð¾Ð½Ñ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. ÐÐ½ Ð¼Ð¾Ð¶ÐµÑ Ð±ÑÑÑ Ð¾ÑÐ»Ð°Ð¹Ð½, ÐµÑÑ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑÑÑ Ð¸Ð»Ð¸ Ð±ÑÑÑ Ð¾ÑÐºÐ»ÑÑÑÐ½ Ð¾Ñ ÑÐµÑÐ²ÐµÑÐ°.",
    launchStillPendingTitle: "ÐÐ°Ð¿ÑÑÐº Ð²ÑÑ ÐµÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ",
    createdWithSetupIssueTitle: "Ð¡ÐµÐ°Ð½Ñ ÑÐ¾Ð·Ð´Ð°Ð½",
    createdWithSetupIssueBody: "Ð¡ÐµÐ°Ð½Ñ ÑÐ¾Ð·Ð´Ð°Ð½, Ð½Ð¾ Ð½Ð°ÑÐ°Ð»ÑÐ½Ð°Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ° Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð°. ÐÐ¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐºÑÐ°Ð½Ðµ, Ð½Ðµ ÑÐ¾Ð·Ð´Ð°Ð²Ð°Ñ Ð½Ð¾Ð²ÑÐ¹ ÑÐµÐ°Ð½Ñ.",
    launchStillPendingBody:
      "Happier ÐµÑÑ Ð½Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸Ð» Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ. ÐÐ°Ð¿ÑÐ¾Ñ Ð½Ð° Ð·Ð°Ð¿ÑÑÐº ÑÐ¾ÑÑÐ°Ð½ÑÐ½. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐ¾Ñ Ð¶Ðµ Ð·Ð°Ð¿ÑÑÐº Ð±ÐµÐ· ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ñ Ð´ÑÐ±Ð»Ð¸ÐºÐ°ÑÐ° ÑÐµÑÑÐ¸Ð¸.",
    connectedServiceSwitchUnavailable: {
      title: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
      body: ({ reason, agentId }: { reason: string; agentId: string }) =>
        `Ð­ÑÑ ÑÐµÑÑÐ¸Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¿Ð¾Ð´ Ð½Ð¾Ð²Ð¾Ð¹ ÑÑÑÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÑÑ, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ Ð¿ÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ ${agentId} Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ½ÐµÑÑÐ¸ (${reason}).\n\nÐÐ¼ÐµÑÑÐ¾ ÑÑÐ¾Ð³Ð¾ Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ Ð½Ð°ÑÐ°ÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾ Ð¿Ð¾Ð´ Ð½Ð¾Ð²Ð¾Ð¹ ÑÑÑÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÑÑ â ÑÑÐ¾ Ð½Ð°ÑÐ½ÑÑ Ð½Ð¾Ð²ÑÐ¹ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ Ð±ÐµÐ· Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ¹ Ð¸ÑÑÐ¾ÑÐ¸Ð¸.`,
      startFreshAction: "ÐÐ°ÑÐ°ÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾ Ð¿Ð¾Ð´ Ð½Ð¾Ð²Ð¾Ð¹ ÑÑÑÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÑÑ",
    },
    startingSession: "ÐÐ°Ð¿ÑÑÐº ÑÐµÑÑÐ¸Ð¸...",
    startNewSessionInFolder: "ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð·Ð´ÐµÑÑ",
    noMachineSelected: "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ Ð´Ð»Ñ Ð·Ð°Ð¿ÑÑÐºÐ° ÑÐµÑÑÐ¸Ð¸",
    noPathSelected: "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´Ð¸ÑÐµÐºÑÐ¾ÑÐ¸Ñ Ð´Ð»Ñ Ð·Ð°Ð¿ÑÑÐºÐ° ÑÐµÑÑÐ¸Ð¸",
    machinePicker: {
      searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¼Ð°ÑÐ¸Ð½...",
      recentTitle: "ÐÐµÐ´Ð°Ð²Ð½Ð¸Ðµ",
      favoritesTitle: "ÐÐ·Ð±ÑÐ°Ð½Ð½Ð¾Ðµ",
      allTitle: "ÐÑÐµ",
      emptyMessage: "ÐÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½",
    },
    pathPicker: {
      enterPathTitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿ÑÑÑ",
      enterPathPlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿ÑÑÑ...",
      customPathTitle: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ Ð¿ÑÑÑ",
      truncatedDirectoryInfo: ({ count }: { count: number }) => `ÐÐ¾ÐºÐ°Ð·Ð°Ð½Ñ Ð¿ÐµÑÐ²ÑÐµ ${count} ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ¾Ð²`,
      recentTitle: "ÐÐµÐ´Ð°Ð²Ð½Ð¸Ðµ",
      favoritesTitle: "ÐÐ·Ð±ÑÐ°Ð½Ð½Ð¾Ðµ",
      suggestedTitle: "Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÐ¼ÑÐµ",
      allTitle: "ÐÑÐµ",
      emptyRecent: "ÐÐµÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ñ Ð¿ÑÑÐµÐ¹",
      emptyFavorites: "ÐÐµÑ Ð¸Ð·Ð±ÑÐ°Ð½Ð½ÑÑ Ð¿ÑÑÐµÐ¹",
      emptySuggested: "ÐÐµÑ ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÐ¼ÑÑ Ð¿ÑÑÐµÐ¹",
      emptyAll: "ÐÐµÑ Ð¿ÑÑÐµÐ¹",
      inThisFolderTitle: "Ð ÑÑÐ¾Ð¹ Ð¿Ð°Ð¿ÐºÐµ",
      openInTreeBrowserLabel: "ÐÑÐºÑÑÑÑ Ð² Ð´ÐµÑÐµÐ²Ðµ",
      openFolderLabel: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ Ð¿Ð°Ð¿ÐºÐ¸",
      emptyInThisFolder: "ÐÐµÑ ÑÐ¾Ð²Ð¿Ð°Ð´ÐµÐ½Ð¸Ð¹ Ð² ÑÑÐ¾Ð¹ Ð¿Ð°Ð¿ÐºÐµ",
      favoriteAdd: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² Ð¸Ð·Ð±ÑÐ°Ð½Ð½Ð¾Ðµ",
      favoriteRemove: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¸Ð· Ð¸Ð·Ð±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾",
      hints: {
        navigate: "Ð½Ð°Ð²Ð¸Ð³Ð°ÑÐ¸Ñ",
        commit: "Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ Ð¿ÑÑÑ",
        autocomplete: "Ð°Ð²ÑÐ¾Ð´Ð¾Ð¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ðµ",
        walkUp: "Ð½Ð° ÑÑÐ¾Ð²ÐµÐ½Ñ Ð²ÑÑÐµ",
      },
    },
    sessionType: {
      title: "Ð¢Ð¸Ð¿ ÑÐµÑÑÐ¸Ð¸",
      simple: "ÐÑÐ¾ÑÑÐ°Ñ",
      worktree: "Ð Ð°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾",
      comingSoon: "Ð¡ÐºÐ¾ÑÐ¾ Ð±ÑÐ´ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾",
    },
    profileAvailability: {
      requiresAgent: ({ agent }: { agent: string }) => `Ð¢ÑÐµÐ±ÑÐµÑÑÑ ${agent}`,
      cliNotDetected: ({ cli }: { cli: string }) => `${cli} CLI Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½`,
    },
    profileSelection: {
      workspaceDefault: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð°",
    },
    cliBanners: {
      cliNotDetectedTitle: ({ cli }: { cli: string }) =>
        `${cli} CLI Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½`,
      dontShowFor: "ÐÐµ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÑÐ¾ Ð¿ÑÐµÐ´ÑÐ¿ÑÐµÐ¶Ð´ÐµÐ½Ð¸Ðµ Ð´Ð»Ñ",
      thisMachine: "ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ",
      anyMachine: "Ð»ÑÐ±Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ",
      installCommand: ({ command }: { command: string }) =>
        `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ: ${command} â¢`,
      installCliIfAvailable: ({ cli }: { cli: string }) =>
        `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ${cli} CLI, ÐµÑÐ»Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾ â¢`,
      viewInstallationGuide: "ÐÑÐºÑÑÑÑ ÑÑÐºÐ¾Ð²Ð¾Ð´ÑÑÐ²Ð¾ Ð¿Ð¾ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐµ â",
      viewGeminiDocs: "ÐÑÐºÑÑÑÑ Ð´Ð¾ÐºÑÐ¼ÐµÐ½ÑÐ°ÑÐ¸Ñ Gemini â",
    },
    worktree: {
      creating: ({ name }: { name: string }) =>
        `Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ worktree '${name}'...`,
      notGitRepo: "Worktree ÑÑÐµÐ±ÑÐµÑ Ð½Ð°Ð»Ð¸ÑÐ¸Ñ git ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ",
      failed: ({ error }: { error: string }) =>
        `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ worktree: ${error}`,
      success: "Worktree ÑÑÐ¿ÐµÑÐ½Ð¾ ÑÐ¾Ð·Ð´Ð°Ð½",
      createTitle: "ÐÐ¾Ð²ÑÐ¹ worktree Ð¸Ð· Ð²ÐµÑÐºÐ¸",
      backToRoot: "Worktrees",
      searchPlaceholder: "ÐÐ¾Ð¸ÑÐº worktrees",
      searchBranchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð²ÐµÑÐ¾Ðº",
      sections: {
        localBranches: "ÐÐÐÐÐÐ¬ÐÐ«Ð ÐÐÐ¢ÐÐ",
        remoteBranches: "Ð£ÐÐÐÐÐÐÐ«Ð ÐÐÐ¢ÐÐ",
      },
      statusPill: {
        clean: "ÑÐ¸ÑÑÐ¾",
        idle: "Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½Ð¾",
        // FR4-10: StatusPill renders the count separately; suffix-only.
        changesSuffix: ({ count }: { count: number }) =>
          plural({ count, one: "Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ", few: "Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ", many: "Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹" }),
      },
      branchRow: {
        reuseLabel: "ÐÑÑÑ worktree",
        reuseSubtitle: ({ path }: { path: string }) => path,
      },
      nameStep: {
        title: "ÐÐ°Ð·Ð¾Ð²Ð¸ÑÐµ worktree",
        backLabel: "ÐÐµÑÐºÐ¸",
        placeholder: "ÐÐ°Ð·Ð¾Ð²Ð¸ÑÐµ ÑÑÐ¾Ñ worktree",
        emptyHint: "Ð­ÑÐ¾ ÑÑÐ°Ð½ÐµÑ Ð¸Ð¼ÐµÐ½ÐµÐ¼ Ð½Ð¾Ð²Ð¾Ð¹ Ð²ÐµÑÐºÐ¸ Ð¸ worktree.",
        suggestedSectionTitle: "ÐÑÐµÐ´Ð»Ð¾Ð¶ÐµÐ½Ð¾",
        suggestedSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ðµ Ð¸Ð¼Ñ",
        useSuggested: ({ name }: { name: string }) => `ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿ÑÐµÐ´Ð»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ Ð¸Ð¼Ñ: ${name}`,
        createNamed: ({ name }: { name: string }) => `Ð¡Ð¾Ð·Ð´Ð°ÑÑ worktree: ${name}`,
        customHint: "ÐÐ»Ð¸ Ð²Ð²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð²ÑÑÐµ Ð´Ð»Ñ ÑÐ²Ð¾ÐµÐ³Ð¾ worktree",
        hints: {
          create: "ÑÐ¾Ð·Ð´Ð°ÑÑ",
          back: "Ð½Ð°Ð·Ð°Ð´",
        },
      },
      reuseOrCreate: {
        title: "Ð£ Ð²ÐµÑÐºÐ¸ ÑÐ¶Ðµ ÐµÑÑÑ worktree",
        useExisting: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ worktree",
        createNew: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ worktree Ð¸Ð· ÑÑÐ¾Ð¹ Ð²ÐµÑÐºÐ¸",
        createNewSubtitle: "ÐÑÐ²ÐµÑÐ²Ð¸ÑÑ Ð² Ð½Ð¾Ð²ÑÐ¹ worktree Ñ Ð¸Ð¼ÐµÐ½ÐµÐ¼",
      },
      hints: {
        navigate: "Ð½Ð°Ð²Ð¸Ð³Ð°ÑÐ¸Ñ",
        select: "Ð²ÑÐ±ÑÐ°ÑÑ",
        back: "Ð½Ð°Ð·Ð°Ð´",
      },
    },
    resume: {
      title: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
      optional: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ: Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾",
      chipOptional: ({ agent }: { agent: string }) => `ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ ${agent}`,
      pickerTitle: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
      subtitle: ({ agent }: { agent: string }) =>
        `ÐÑÑÐ°Ð²ÑÑÐµ ID ÑÐµÑÑÐ¸Ð¸ ${agent} Ð´Ð»Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ñ`,
      placeholder: ({ agent }: { agent: string }) =>
        `ÐÑÑÐ°Ð²ÑÑÐµ ID ÑÐµÑÑÐ¸Ð¸ ${agent}â¦`,
      browse: "ÐÑÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ ÑÐµÐ°Ð½ÑÑ",
      paste: "ÐÑÑÐ°Ð²Ð¸ÑÑ",
      save: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ",
      clearAndRemove: "ÐÑÐ¸ÑÑÐ¸ÑÑ",
      helpText: "ID ÑÐµÑÑÐ¸Ð¸ Ð¼Ð¾Ð¶Ð½Ð¾ Ð½Ð°Ð¹ÑÐ¸ Ð½Ð° ÑÐºÑÐ°Ð½Ðµ Ð¸Ð½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ð¸ Ð¾ ÑÐµÑÑÐ¸Ð¸.",
      cannotApplyBody:
        "Ð­ÑÐ¾Ñ ID Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÐ¹ÑÐ°Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ. Happier Ð²Ð¼ÐµÑÑÐ¾ ÑÑÐ¾Ð³Ð¾ Ð½Ð°ÑÐ½ÑÑ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ.",
    },
    codexResumeBanner: {
      title: "Ð¡ÐµÑÐ²ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Codex",
      updateAvailable: "ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      systemCodexVersion: ({ version }: { version: string }) =>
        `Ð¡Ð¸ÑÑÐµÐ¼Ð½ÑÐ¹ Codex: ${version}`,
      resumeServerVersion: ({ version }: { version: string }) =>
        `Ð¡ÐµÑÐ²ÐµÑ Codex resume: ${version}`,
      notInstalled: "Ð½Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½",
      latestVersion: ({ version }: { version: string }) =>
        `(Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ ${version})`,
      registryCheckFailed: ({ error }: { error: string }) =>
        `ÐÑÐ¾Ð²ÐµÑÐºÐ° ÑÐµÐµÑÑÑÐ° Ð½Ðµ ÑÐ´Ð°Ð»Ð°ÑÑ: ${error}`,
      install: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
      update: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ",
      reinstall: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
    },
    codexResumeInstallModal: {
      installTitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÐ²ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Codex?",
      updateTitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÐ²ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Codex?",
      reinstallTitle: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÐ²ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Codex?",
      description:
        "Ð­ÑÐ¾ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐ¹ wrapper MCP-ÑÐµÑÐ²ÐµÑÐ° Codex, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐ¹ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¹ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
    },
    codexAcpBanner: {
      title: "Codex ACP",
      install: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
      update: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ",
      reinstall: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
    },
    codexAcpInstallModal: {
      installTitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Codex ACP?",
      updateTitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Codex ACP?",
      reinstallTitle: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Codex ACP?",
      description:
        "Ð­ÑÐ¾ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½ÑÐ¹ ACP-Ð°Ð´Ð°Ð¿ÑÐµÑ Ð´Ð»Ñ Codex, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð·Ð°Ð³ÑÑÐ·ÐºÑ/Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÑÐµÐ´Ð¾Ð².",
    },
    agyAcpBanner: {
        title: "Ð¡ÐµÑÐ²ÐµÑ Agy ACP",
        install: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
        update: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ",
        reinstall: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
    },
    agyAcpInstallModal: {
        installTitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÐ²ÐµÑ Agy ACP?",
        updateTitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÐ²ÐµÑ Agy ACP?",
        reinstallTitle: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÐ²ÐµÑ Agy ACP?",
        description: "Ð­ÑÐ¾ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ Ð¾ÑÐ¸ÑÐ¸Ð°Ð»ÑÐ½ÑÐ¹ Ð·Ð°ÐºÑÐµÐ¿Ð»ÑÐ½Ð½ÑÐ¹ ÑÐµÑÐ²ÐµÑ Agy ACP, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð´Ð»Ñ ÑÐµÑÑÐ¸Ð¹ Agy. ÐÐ½ÑÐµÑÐ°ÐºÑÐ¸Ð²Ð½ÑÐ¹ CLI agy ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑÑÑ Ð¾ÑÐ´ÐµÐ»ÑÐ½Ð¾.",
    },
        githubCliBanner: {
            title: 'GitHub CLI',
            install: 'Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ',
            update: 'ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ',
            reinstall: 'ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ',
        },
    githubCliInstallModal: {
      installTitle: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ GitHub CLI?",
      updateTitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ GitHub CLI?",
      reinstallTitle: "ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ GitHub CLI?",
      description:
        "Ð£ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑ GitHub CLI, ÑÑÐ¾Ð±Ñ Happier Ð¼Ð¾Ð³ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ GitHub Ð² ÑÑÐµÐ½Ð°ÑÐ¸ÑÑ pull request.",
    },
  },

  sessionHistory: {
    // Used by session history screen
    title: "ÐÑÑÐ¾ÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¹",
    empty: "Ð¡ÐµÑÑÐ¸Ð¸ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ",
    today: "Ð¡ÐµÐ³Ð¾Ð´Ð½Ñ",
    yesterday: "ÐÑÐµÑÐ°",
    daysAgo: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "Ð´ÐµÐ½Ñ", few: "Ð´Ð½Ñ", many: "Ð´Ð½ÐµÐ¹" })} Ð½Ð°Ð·Ð°Ð´`,
    viewAll: "ÐÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ Ð²ÑÐµ ÑÐµÑÑÐ¸Ð¸",
  },

  sessionHandoff: sessionHandoffTranslationExtensions.ru,

  server: {
    // Used by Server Configuration screen (app/(app)/server.tsx)
    serverConfiguration: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Relay",
    enterServerUrl: "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð²Ð²ÐµÐ´Ð¸ÑÐµ URL Relay",
    notValidHappyServer: "Ð­ÑÐ¾ Ð½Ðµ Ð²Ð°Ð»Ð¸Ð´Ð½ÑÐ¹ Relay Happier",
    changeServer: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ Relay",
    continueWithServer: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ñ ÑÑÐ¸Ð¼ Relay?",
    resetToDefault: "Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    resetServerDefault: "Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ Relay Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ?",
    validating: "ÐÑÐ¾Ð²ÐµÑÐºÐ°...",
    validatingServer: "ÐÑÐ¾Ð²ÐµÑÐºÐ° Relay...",
    serverReturnedError: "Relay Ð²ÐµÑÐ½ÑÐ» Ð¾ÑÐ¸Ð±ÐºÑ",
    failedToConnectToServer: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº Relay",
    currentlyUsingCustomServer: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ Relay",
    customServerUrlLabel: "URL Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¾Ð³Ð¾ Relay",
    advancedFeatureFooter:
      "Ð­ÑÐ¾ ÑÐ°ÑÑÐ¸ÑÐµÐ½Ð½Ð°Ñ ÑÑÐ½ÐºÑÐ¸Ñ. ÐÐ·Ð¼ÐµÐ½ÑÐ¹ÑÐµ Relay ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð·Ð½Ð°ÐµÑÐµ, ÑÑÐ¾ Ð´ÐµÐ»Ð°ÐµÑÐµ. ÐÐ°Ð¼ Ð½ÑÐ¶Ð½Ð¾ Ð±ÑÐ´ÐµÑ Ð²ÑÐ¹ÑÐ¸ Ð¸ Ð²Ð¾Ð¹ÑÐ¸ ÑÐ½Ð¾Ð²Ð° Ð¿Ð¾ÑÐ»Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Relays.",
    useThisServer: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¾Ñ Relay",
    autoConfigHint:
      "ÐÑÐ»Ð¸ Ð²Ñ ÑÐ¾ÑÑÐ¸ÑÐµ ÑÐ°Ð¼Ð¸: ÑÐ½Ð°ÑÐ°Ð»Ð° Ð½Ð°ÑÑÑÐ¾Ð¹ÑÐµ Relay, Ð·Ð°ÑÐµÐ¼ Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ (Ð¸Ð»Ð¸ ÑÐ¾Ð·Ð´Ð°Ð¹ÑÐµ Ð°ÐºÐºÐ°ÑÐ½Ñ), Ð·Ð°ÑÐµÐ¼ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð».",
    renameServer: "ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ Relay",
    renameServerPrompt: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð½Ð¾Ð²Ð¾Ðµ Ð¸Ð¼Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Relay.",
    renameServerGroup: "ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ Ð³ÑÑÐ¿Ð¿Ñ Relay",
    renameServerGroupPrompt: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð½Ð¾Ð²Ð¾Ðµ Ð¸Ð¼Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð³ÑÑÐ¿Ð¿Ñ Relay.",
    serverNamePlaceholder: "ÐÐ¼Ñ Relay",
    cannotRenameCloud: "ÐÐ±Ð»Ð°ÑÐ½ÑÐ¹ Relay Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ.",
    removeServer: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Relay",
    removeServerConfirm: ({ name }: { name: string }) =>
      `Ð£Ð´Ð°Ð»Ð¸ÑÑ "${name}" Ð¸Ð· ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÑ Relay?`,
    removeServerDisconnectsThisComputer: ({ name }: { name: string }) => `Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ ÑÐ°ÐºÐ¶Ðµ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑÑ Ð¾Ñ Â«${name}Â», Ð¸ ÑÐµÑÑÐ¸Ð¸ Ð°Ð³ÐµÐ½ÑÐ¾Ð², Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÐµ Ð·Ð´ÐµÑÑ Ð´Ð»Ñ Ð½ÐµÐ³Ð¾, Ð¾ÑÑÐ°Ð½Ð¾Ð²ÑÑÑÑ.`,
    removeServerMayDisconnectThisComputer: ({ name }: { name: string }) => `ÐÑÐ»Ð¸ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½ Ðº Â«${name}Â», Ð¾Ð½ ÑÐ¾Ð¶Ðµ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑÑ, Ð¸ ÑÐµÑÑÐ¸Ð¸ Ð°Ð³ÐµÐ½ÑÐ¾Ð², Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÐµ Ð·Ð´ÐµÑÑ Ð´Ð»Ñ Ð½ÐµÐ³Ð¾, Ð¾ÑÑÐ°Ð½Ð¾Ð²ÑÑÑÑ.`,
    removeServerEndsSessions: ({ count }: { count: number }) => count === 1 ? 'Ð¡ÐµÐ¹ÑÐ°Ñ Ð·Ð´ÐµÑÑ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ 1 ÑÐµÑÑÐ¸Ñ Ð°Ð³ÐµÐ½ÑÐ°.' : `Ð¡ÐµÐ¹ÑÐ°Ñ Ð·Ð´ÐµÑÑ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð°Ð³ÐµÐ½ÑÐ¾Ð²: ${count}.`,
    removeServerKeepsUserService: ({ name }: { name: string }) => `Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ° Ð´Ð»Ñ Â«${name}Â» Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ð° Ð²Ð½Ðµ Happier, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¾Ð½Ð° Ð¾ÑÑÐ°Ð½ÐµÑÑÑ ÐºÐ°Ðº ÐµÑÑÑ.`,
    removeServerDisconnectFailed: 'Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð¾Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÐ»ÐµÑ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ ÑÐµÐ»ÐµÐ¹ ÑÐ¾ÑÑÐ°Ð½ÑÐ½. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.',
    removeServerAnywayTitle: 'ÐÑÑ ÑÐ°Ð²Ð½Ð¾ ÑÐ´Ð°Ð»Ð¸ÑÑ?',
    removeServerAnywayBody: ({ name }: { name: string }) => `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ ÑÐ»ÑÐ¶Ð±Ð° Ð´Ð»Ñ Â«${name}Â» Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð·Ð´ÐµÑÑ Ð¿Ð¾ÑÐ»Ðµ ÑÐ´Ð°Ð»ÐµÐ½Ð¸Ñ. ÐÑ Ð¼Ð¾Ð¶Ð½Ð¾ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð¿Ð¾Ð·Ð¶Ðµ ÑÐµÑÐµÐ· Happier CLI.`,
    removeServerAnywayConfirm: 'ÐÑÑ ÑÐ°Ð²Ð½Ð¾ ÑÐ´Ð°Ð»Ð¸ÑÑ',
    removeServerGroup: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð³ÑÑÐ¿Ð¿Ñ Relay",
    removeServerGroupConfirm: ({ name }: { name: string }) =>
      `Ð£Ð´Ð°Ð»Ð¸ÑÑ "${name}" Ð¸Ð· ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÑ Ð³ÑÑÐ¿Ð¿ Relay?`,
    cannotRemoveCloud: "ÐÐ±Ð»Ð°ÑÐ½ÑÐ¹ Relay Ð½ÐµÐ»ÑÐ·Ñ ÑÐ´Ð°Ð»Ð¸ÑÑ.",
    signOutThisServer: "Ð¢Ð°ÐºÐ¶Ðµ Ð²ÑÐ¹ÑÐ¸ Ñ ÑÑÐ¾Ð³Ð¾ Relay?",
    signOutThisServerPrompt:
      "ÐÐ° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ ÑÑÑÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Relay.",
    savedServersTitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ Relay",
    signedIn: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð¾Ð²Ð°Ð½",
    signedOut: "ÐÐµ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð¾Ð²Ð°Ð½",
    authStatusUnknown: "Ð¡ÑÐ°ÑÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐµÐ½",
    switchToServer: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° ÑÑÐ¾Ñ Relay",
    active: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹",
    default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    addServerTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Relay",
    switchForThisTab: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð²ÐºÐ»Ð°Ð´ÐºÐ¸",
    makeDefaultOnDevice: "Ð¡Ð´ÐµÐ»Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ",
    serverNameLabel: "ÐÐ¼Ñ Relay",
    addAndUse: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ",
    addTargetsTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ",
    addServerSubtitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð½Ð¾Ð²ÑÐ¹ Relay Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° Ð½ÐµÐ³Ð¾",
    notificationAddServerHint: "Ð­ÑÐ¾Ñ Relay ÐµÑÑ Ð½Ðµ ÑÐ¾ÑÑÐ°Ð½ÑÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ. ÐÐ¾Ð±Ð°Ð²ÑÑÐµ ÐµÐ³Ð¾ Ð½Ð¸Ð¶Ðµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.",
    serverCount: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "Relay", few: "Relay", many: "Relay" })}`,
    useCanonicalServerUrlTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐºÐ°Ð½Ð¾Ð½Ð¸ÑÐµÑÐºÐ¸Ð¹ URL Relay?",
    useCanonicalServerUrlBody:
      "Ð­ÑÐ¾Ñ Relay ÑÐ¾Ð¾Ð±ÑÐ°ÐµÑ ÐºÐ°Ð½Ð¾Ð½Ð¸ÑÐµÑÐºÐ¸Ð¹ URL, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð´Ð¾Ð»Ð¶ÐµÐ½ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ñ Ð´ÑÑÐ³Ð¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ². ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐµÐ³Ð¾ Ð²Ð¼ÐµÑÑÐ¾ Ð²Ð²ÐµÐ´ÑÐ½Ð½Ð¾Ð³Ð¾?",
    insecureHttpUrlTitle: "ÐÐµÐ±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐ¹ URL Relay",
    insecureHttpUrlBody:
      "Ð­ÑÐ¾Ñ URL Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ http:// Ð¸ Ð¼Ð¾Ð¶ÐµÑ Ð½Ðµ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ñ ÑÐµÐ»ÐµÑÐ¾Ð½Ð° Ð¸Ð»Ð¸ Ð²Ð½Ðµ Ð²Ð°ÑÐµÐ¹ LAN. ÐÐ¾ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ HTTPS. ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð²ÑÑ ÑÐ°Ð²Ð½Ð¾?",
    signedOutSwitchConfirmTitle: "ÐÑ Ð½Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ñ",
    signedOutSwitchConfirmBody:
      "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° ÑÑÐ¾Ñ Relay Ð¸ Ð¿ÐµÑÐµÐ¹ÑÐ¸ Ð½Ð° Ð³Ð»Ð°Ð²Ð½ÑÐ¹ ÑÐºÑÐ°Ð½, ÑÑÐ¾Ð±Ñ Ð²Ñ Ð¼Ð¾Ð³Ð»Ð¸ Ð²Ð¾Ð¹ÑÐ¸ Ð¸Ð»Ð¸ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ?",
    addServerGroupTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð³ÑÑÐ¿Ð¿Ñ Relay",
    addServerGroupSubtitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð³ÑÑÐ¿Ð¿Ñ Relay Ð´Ð»Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð³Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
    serverGroupNameLabel: "ÐÐ¼Ñ Ð³ÑÑÐ¿Ð¿Ñ",
    serverGroupNamePlaceholder: "ÐÐ¾Ñ Ð³ÑÑÐ¿Ð¿Ð° Relay",
    serverGroupServersLabel: "Relay",
    saveServerGroup: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ Ð³ÑÑÐ¿Ð¿Ñ",
    serverGroupMustHaveServer: "ÐÑÑÐ¿Ð¿Ð° Relay Ð´Ð¾Ð»Ð¶Ð½Ð° Ð²ÐºÐ»ÑÑÐ°ÑÑ ÑÐ¾ÑÑ Ð±Ñ Ð¾Ð´Ð¸Ð½ Relay.",
    relayDrift: {
        bannerDifferentRelayTitle: "Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð° Ðº Ð´ÑÑÐ³Ð¾Ð¼Ñ Relay",
        bannerNeedsAuthTitle: "Ð¤Ð¾Ð½Ð¾Ð²Ð¾Ð¹ ÑÐ»ÑÐ¶Ð±Ðµ Ð½ÑÐ¶Ð½Ð¾ Ð²Ð¾Ð¹ÑÐ¸ Ð² ÑÑÐ¾Ñ Relay",
        bannerNeedsAuthDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `The app is using ${activeRelayUrl}, but the background service still needs approval or sign-in.`,
        bannerAccountMismatchTitle: 'Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° Ð²Ð¾ÑÐ»Ð° Ð¿Ð¾Ð´ Ð´ÑÑÐ³Ð¸Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð¼',
        bannerAccountMismatchDescription: ({ relay, account, appAccount }: { relay: string; account: string; appAccount: string }) => `Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½ Ðº ${relay} ÐºÐ°Ðº ${account}, Ð° Ð½Ðµ ${appAccount}.`,
        bannerNotConfiguredTitle: "Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° ÐµÑÑ Ð½Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð° Ðº ÑÑÐ¾Ð¼Ñ Relay",
        bannerNotConfiguredDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `The app is using ${activeRelayUrl}, but this computer has not finished connecting the background service.`,
        bannerNotInstalledTitle: "Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° Ð½Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð° Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Relay",
        bannerNotInstalledDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `The app is using ${activeRelayUrl}, but this computer still needs to install the background service for it.`,
        bannerNotRunningTitle: "Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°, Ð½Ð¾ Ð½Ðµ Ð·Ð°Ð¿ÑÑÐµÐ½Ð°",
        bannerNotRunningDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `The app is using ${activeRelayUrl}, but the background service is stopped and needs to be started again.`,
        repairAction: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ðº ÑÑÐ¾Ð¼Ñ Relay",
        connectHereAction: 'ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ ÑÑÐ´Ð°',
        connectedElsewhere: ({ relay }: { relay: string }) => `Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½ Ðº ${relay}.`,
        connectedElsewhereAs: ({ relay, account }: { relay: string; account: string }) => `Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½ Ðº ${relay} ÐºÐ°Ðº ${account}.`,
        serviceConnectedElsewhere: ({ relay }: { relay: string }) => `Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð° Ðº ${relay}.`,
        progressTitle: 'ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ ÑÐ¾Ð½Ð¾Ð²Ð¾Ð¹ ÑÐ»ÑÐ¶Ð±Ñ Ðº ÑÑÐ¾Ð¼Ñ Relay',
        progressStepPrepare: 'ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ',
        progressStepAuthenticate: 'ÐÐ°Ð²ÐµÑÑÐ¸ÑÑ Ð²ÑÐ¾Ð´ Ð¸ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ',
        statusUnknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
    },
    retention: {
        title: "ÐÐ¾Ð»Ð¸ÑÐ¸ÐºÐ° ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ",
        summary: "Ð¡Ð²Ð¾Ð´ÐºÐ°",
        keepForever: "ÐÐµÐ· Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¾Ð³Ð¾ ÑÐ´Ð°Ð»ÐµÐ½Ð¸Ñ",
        automaticDeletionEnabled: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¾Ðµ ÑÐ´Ð°Ð»ÐµÐ½Ð¸Ðµ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾",
        detailsUnavailable: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¾Ðµ ÑÐ´Ð°Ð»ÐµÐ½Ð¸Ðµ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, Ð½Ð¾ ÑÑÐ¾Ñ ÐºÐ»Ð¸ÐµÐ½Ñ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿Ð¾ÐºÐ°Ð·Ð°ÑÑ Ð²ÑÐµ Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ Ð¿Ð¾Ð»Ð¸ÑÐ¸ÐºÐ¸",
        singlePolicySummary: ({ domain, policy }: { domain: string; policy: string }) => `${domain}: ${policy}`,
        relayCleanupSummary: ({ policies }: { policies: string }) => `Ð­ÑÐ¾Ñ Relay Ð¾ÑÐ¸ÑÐ°ÐµÑ ${policies}.`,
        relayCleanupAfterDays: ({ domain, count }: { domain: string; count: number }) => `${domain} ÑÐµÑÐµÐ· ${count} ${plural({ count, one: 'Ð´ÐµÐ½Ñ', few: 'Ð´Ð½Ñ', many: 'Ð´Ð½ÐµÐ¹' })}`,
        relayCleanupInactiveSessionsAfterDays: ({ count }: { count: number }) => `Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ ÑÐµÑÐµÐ· ${count} ${plural({ count, one: 'Ð´ÐµÐ½Ñ', few: 'Ð´Ð½Ñ', many: 'Ð´Ð½ÐµÐ¹' })}`,
        deleteInactiveSessionsDays: ({ count }: { count: number }) => `Ð£Ð´Ð°Ð»ÑÐµÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ ÑÐµÑÐµÐ· ${count} ${plural({ count, one: 'Ð´ÐµÐ½Ñ', few: 'Ð´Ð½Ñ', many: 'Ð´Ð½ÐµÐ¹' })}.`,
        deleteOlderThanDays: ({ count }: { count: number }) => `Ð£Ð´Ð°Ð»ÑÐµÑ Ð´Ð°Ð½Ð½ÑÐµ ÑÐµÑÐµÐ· ${count} ${plural({ count, one: 'Ð´ÐµÐ½Ñ', few: 'Ð´Ð½Ñ', many: 'Ð´Ð½ÐµÐ¹' })}.`,
        sessionNotice: ({ count }: { count: number }) => `Ð­ÑÐ¾Ñ Relay ÑÐ´Ð°Ð»ÑÐµÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ÑÐ»Ðµ ${count} ${plural({ count, one: 'Ð´Ð½Ñ', few: 'Ð´Ð½ÐµÐ¹', many: 'Ð´Ð½ÐµÐ¹' })} Ð±ÐµÐ·Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ.`,
        sessions: "Ð¡ÐµÑÑÐ¸Ð¸",
        sessionMessages: "Ð¢ÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÑ ÑÐµÑÑÐ¸Ð¹",
        sidechainMessages: "Ð¢ÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð²",
        accountChanges: "ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
        voiceSessionLeases: "ÐÑÐµÐ½Ð´Ñ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ ÑÐµÑÑÐ¸Ð¹",
        feedItems: "Ð­Ð»ÐµÐ¼ÐµÐ½ÑÑ Ð»ÐµÐ½ÑÑ",
        sessionShareAccessLogs: "ÐÑÑÐ½Ð°Ð»Ñ Ð´Ð¾ÑÑÑÐ¿Ð° Ðº Ð¾Ð±ÑÐ¸Ð¼ ÑÐµÑÑÐ¸ÑÐ¼",
        publicShareAccessLogs: "ÐÑÑÐ½Ð°Ð»Ñ Ð´Ð¾ÑÑÑÐ¿Ð° Ðº Ð¿ÑÐ±Ð»Ð¸ÑÐ½ÑÐ¼ ÑÑÑÐ»ÐºÐ°Ð¼",
        terminalAuthRequests: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
        accountAuthRequests: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
        authPairingSessions: "Ð¡ÐµÑÑÐ¸Ð¸ ÑÐ¾Ð¿ÑÑÐ¶ÐµÐ½Ð¸Ñ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
        repeatKeys: "ÐÐ»ÑÑÐ¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¾Ð²",
        globalLocks: "ÐÐ»Ð¾Ð±Ð°Ð»ÑÐ½ÑÐµ Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÐ¸",
        automationRuns: "ÐÐ°Ð¿ÑÑÐºÐ¸ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¹",
        automationRunEvents: "Ð¡Ð¾Ð±ÑÑÐ¸Ñ Ð·Ð°Ð¿ÑÑÐºÐ¾Ð² Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¹",
    },
    multiServerView: {
      title: "ÐÐ°ÑÐ°Ð»Ð»ÐµÐ»ÑÐ½ÑÐ¹ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¸Ñ Relay",
      footer: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð¾Ð±ÑÐµÐ´Ð¸Ð½ÑÑÑ Ð»Ð¸ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¾ Relay Ð² Ð¾Ð´Ð½Ð¾Ð¼ ÑÐ¿Ð¸ÑÐºÐµ ÑÐµÑÑÐ¸Ð¹.",
      enableTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¿Ð°ÑÐ°Ð»Ð»ÐµÐ»ÑÐ½ÑÐ¹ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ",
      enableSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð²Ð¼ÐµÑÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ Relay",
      presentationTitle: "Ð ÐµÐ¶Ð¸Ð¼ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ñ",
      presentation: {
        flatWithBadges: "ÐÐ»Ð¾ÑÐºÐ¸Ð¹ ÑÐ¿Ð¸ÑÐ¾Ðº Ñ Ð±ÐµÐ¹Ð´Ð¶Ð°Ð¼Ð¸ Relay",
        groupedByServer: "Ð¡Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾ Ð¿Ð¾ Relay",
      },
    },
  },

  sessionTags: {
    searchOrAddPlaceholder: "ÐÐ°Ð¹ÑÐ¸ Ð¸Ð»Ð¸ Ð´Ð¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÐ³Ð¸",
    editTagsLabel: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÐ³Ð¸",
    noTagsFound: "Ð¢ÐµÐ³Ð¸ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ",
    newTagItem: "ÐÐ¾Ð²ÑÐ¹ ÑÐµÐ³â¦",
    newTagTitle: "ÐÐ¾Ð²ÑÐ¹ ÑÐµÐ³",
    newTagMessage: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð½Ð¾Ð²Ð¾Ð³Ð¾ ÑÐµÐ³Ð°.",
    newTagConfirm: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ",
  },

  sessionDrafts: {
    sectionTitle: 'Ð§ÐµÑÐ½Ð¾Ð²Ð¸ÐºÐ¸', badge: 'Ð§ÐµÑÐ½Ð¾Ð²Ð¸Ðº', untitled: 'Ð§ÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð±ÐµÐ· Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ñ', continueEditing: 'ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ', startAnother: 'ÐÐ°ÑÐ°ÑÑ Ð´ÑÑÐ³Ð¾Ð¹', startedOpen: "Ð¡ÐµÑÑÐ¸Ñ Ð·Ð°Ð¿ÑÑÐµÐ½Ð° Â· ÐÑÐºÑÑÑÑ",
    status: { offline: 'ÐÐµ Ð² ÑÐµÑÐ¸', syncing: 'Ð¡Ð¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð°ÑÐ¸Ñ', conflict: 'ÐÐ¾Ð½ÑÐ»Ð¸ÐºÑ', machineUnavailable: 'ÐÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½', attachmentNeedsAttention: 'ÐÐ»Ð¾Ð¶ÐµÐ½Ð¸Ðµ ÑÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ', starting: 'ÐÐ°Ð¿ÑÑÐº', startFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ' },
    error: { title: 'ÐÑÐ¸Ð±ÐºÐ° ÑÐµÑÐ½Ð¾Ð²Ð¸ÐºÐ°', storageDescription: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ ÑÑÐ¾Ñ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ. Ð¡ÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ ÑÐµÐºÑÑ Ð² Ð½Ð°Ð´ÑÐ¶Ð½Ð¾Ðµ Ð¼ÐµÑÑÐ¾, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ ÑÐ¹ÑÐ¸; ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ðµ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑÑ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¸.', encryptionDescription: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.", showDetailsHint: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑ, Ð¿Ð¾ÑÐµÐ¼Ñ Ð² ÑÐµÑÐ½Ð¾Ð²Ð¸ÐºÐµ Ð¾ÑÐ¸Ð±ÐºÐ°' },
    new: { action: 'ÐÐ¾Ð²ÑÐ¹ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº' }, delete: { action: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº', confirmTitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº?', confirmDescription: 'Ð­ÑÐ¾Ñ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð±ÑÐ´ÐµÑ ÑÐ´Ð°Ð»ÑÐ½ Ñ Ð²Ð°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ².' },
    conflict: { title: 'ÐÐ¾Ð½ÑÐ»Ð¸ÐºÑ ÑÐµÑÐ½Ð¾Ð²Ð¸ÐºÐ°', description: 'Ð­ÑÐ¾ Ð¿Ð¾Ð»Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¾ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.', mine: 'ÐÐ° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ', synced: 'Ð¡Ð¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾', useSynced: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ðµ', keepDevice: 'ÐÑÑÐ°Ð²Ð¸ÑÑ Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°', copyMine: 'Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¼Ð¾Ñ', copied: 'Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾', copyFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ', field: { text: 'Ð¢ÐµÐºÑÑ', mentions: 'Ð£Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ñ', attachments: 'ÐÐ»Ð¾Ð¶ÐµÐ½Ð¸Ñ', recipient: 'ÐÐ¾Ð»ÑÑÐ°ÑÐµÐ»Ñ', agentContinuation: 'ÐÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ðµ Ð°Ð³ÐµÐ½ÑÐ°', executionRunDelivery: 'ÐÐ¾ÑÑÐ°Ð²ÐºÐ° Ð·Ð°Ð¿ÑÑÐºÐ°' } },
  },
  sessionsList: {
    serverHeader: ({ server }: { server: string }) => `Ð¡ÐµÑÐ²ÐµÑ: ${server}`,
    storagePersistedTab: "Happier",
    storageDirectTab: "ÐÑÑÐ¼ÑÐµ",
    renameWorkspace: 'ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÑÑ Ð¾Ð±Ð»Ð°ÑÑÑ',
    renameWorkspacePromptTitle: 'ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÑÑ Ð¾Ð±Ð»Ð°ÑÑÑ',
    renameWorkspacePromptPlaceholder: 'ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ðµ...',
    resetWorkspaceName: 'Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ðµ',
    viewOptions: 'ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ Ð²Ð¸Ð´Ð°',
    searchSessions: 'ÐÐ¾Ð¸ÑÐº ÑÐµÐ°Ð½ÑÐ¾Ð²',
    searchSessionsPlaceholder: 'ÐÐ¾Ð¸ÑÐº ÑÐµÐ°Ð½ÑÐ¾Ð²...',
    filterByTags: 'Ð¤Ð¸Ð»ÑÑÑ Ð¿Ð¾ ÑÐµÐ³Ð°Ð¼',
    folders: 'ÐÐ°Ð¿ÐºÐ¸',
    addFolder: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    addFolderPromptTitle: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    addSubfolder: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿Ð¾Ð´Ð¿Ð°Ð¿ÐºÑ',
    addSubfolderPromptTitle: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿Ð¾Ð´Ð¿Ð°Ð¿ÐºÑ',
    folderNamePlaceholder: 'ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð¿Ð°Ð¿ÐºÐ¸',
    renameFolder: 'ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    renameFolderPromptTitle: 'ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    moveFolder: 'ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    deleteFolder: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    deleteFolderPromptTitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ',
    deleteFolderPromptDescription: 'Ð¡ÐµÑÑÐ¸Ð¸ Ð² ÑÑÐ¾Ð¹ Ð¿Ð°Ð¿ÐºÐµ Ð¾ÑÑÐ°Ð½ÑÑÑÑ Ð² ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸.',
    newSessionInFolder: 'ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð² Ð¿Ð°Ð¿ÐºÐµ',
    clearFolderFocus: 'Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ ÑÐ¾ÐºÑÑ Ð¿Ð°Ð¿ÐºÐ¸',
    folderVisibility: 'ÐÐ¸Ð´Ð¸Ð¼Ð¾ÑÑÑ Ð¿Ð°Ð¿Ð¾Ðº',
    folderViewTree: 'ÐÐ¸Ð´ Ð¿Ð°Ð¿Ð¾Ðº',
    folderViewOff: 'Ð¡ÐºÑÑÑÑ Ð¿Ð°Ð¿ÐºÐ¸',
    folderSortMode: 'ÐÐ¾ÑÑÐ´Ð¾Ðº Ð¿Ð°Ð¿Ð¾Ðº',
    folderSortFoldersFirst: 'Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð¿Ð°Ð¿ÐºÐ¸',
    folderSortFoldersFirstDescription: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð°Ð¿ÐºÐ¸ Ð¿ÐµÑÐµÐ´ ÑÐµÑÑÐ¸ÑÐ¼Ð¸ Ð² ÐºÐ°Ð¶Ð´Ð¾Ð¹ Ð³ÑÑÐ¿Ð¿Ðµ.',
    folderSortMixed: 'ÐÐ¼ÐµÑÑÐµ Ñ ÑÐµÑÑÐ¸ÑÐ¼Ð¸',
    folderSortMixedDescription: 'Ð¡Ð¾ÑÑÐ°Ð½ÑÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ Ð¿Ð¾ÑÑÐ´Ð¾Ðº Ð¿Ð°Ð¿Ð¾Ðº Ð¸ ÑÐµÑÑÐ¸Ð¹.',
    folderSortMixedDisabledInDateMode: 'Ð¡Ð¼ÐµÑÐ°Ð½Ð½ÑÐ¹ Ð¿Ð¾ÑÑÐ´Ð¾Ðº Ð¿Ð°Ð¿Ð¾Ðº Ð´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð² Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¾Ð¼ Ð¿Ð¾ÑÑÐ´ÐºÐµ.',
    filters: 'Ð¤Ð¸Ð»ÑÑÑÑ',
    moveToFolder: 'ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ Ð² Ð¿Ð°Ð¿ÐºÑ',
    moveToWorkspaceRoot: 'ÐÐ¾ÑÐµÐ½Ñ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸',
        sessionFallbackLabel: 'Session',
        moveSheetTitle: ({ item }: { item: string }) => 'Move ' + item,
        moveSheetDestinationLabel: 'Destination',
        moveSheetSubmit: 'Move',
        moveSheetSearchPlaceholder: 'Search folders...',
        moveSheetEmpty: 'No move targets available',
        moveSheetDestinations: 'Destinations',
        moveSheetDisabledDescendant: 'Cannot move into itself or a child folder.',
        moveSheetDisabledMaxDepth: 'This would exceed the folder depth limit.',
        moveSheetDisabledCurrent: 'Already in this location.',
        moveSheetDisabledUnavailable: 'This destination is not available.',
        dragHandleA11yLabel: 'Drag handle',
        dragA11yPickedUp: ({ item }: { item: string }) => 'Picked up ' + item + '.',
        dragA11yDroppedReorder: ({ item, destination }: { item: string; destination: string }) => 'Moved ' + item + ' near ' + destination + '.',
        dragA11yDroppedNest: ({ item, destination }: { item: string; destination: string }) => 'Moved ' + item + ' into ' + destination + '.',
        dragA11yDroppedRoot: ({ item, destination }: { item: string; destination: string }) => 'Moved ' + item + ' to ' + destination + '.',
        dragA11yCancelled: ({ item }: { item: string }) => 'Move cancelled for ' + item + '.',
        dragA11yBlocked: ({ item, reason }: { item: string; reason: string }) => 'Could not move ' + item + ': ' + reason,
        dragA11yBlockedDescendantCycle: 'destination is inside the moved folder',
        dragA11yBlockedLeafCannotBeParent: 'sessions cannot contain other items',
        dragA11yBlockedMaxDepth: 'folder depth limit reached',
        dragA11yBlockedSamePosition: 'already in that position',
        dragA11yBlockedWorkspaceScope: 'destination is in another workspace',
        dragA11yBlockedNoTarget: 'no destination selected',
        dragA11yBlockedDirectSession: 'direct sessions cannot be moved to folders',
        dragA11yBlockedFeatureDisabled: 'session folders are not enabled',
        dragA11yBlockedUnsupportedItem: 'this item cannot be moved to folders',
        dragA11yBlockedDateOrderingMode: 'ÐÐ¾ÑÑÐ´Ð¾Ðº ÑÐµÑÑÐ¸Ð¹ Ð¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑÑÑ ÑÐµÐºÑÑÐµÐ¹ ÑÐ¾ÑÑÐ¸ÑÐ¾Ð²ÐºÐ¾Ð¹ Ð¿Ð¾ Ð´Ð°ÑÐµ.',
        selectionSelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionA11ySelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionCheckboxA11yLabel: 'ÐÑÐ±ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ñ',
        selectionSelectAction: 'ÐÑÐ±ÑÐ°ÑÑ',
        selectionSelectAllVisible: 'ÐÑÐ±ÑÐ°ÑÑ Ð²ÑÐµ',
        selectionSelectAllVisibleA11yLabel: 'ÐÑÐ±ÑÐ°ÑÑ Ð²ÑÐµ Ð²Ð¸Ð´Ð¸Ð¼ÑÐµ ÑÐµÑÑÐ¸Ð¸',
        selectionAddTags: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÐ³Ð¸',
        selectionRemoveTags: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐµÐ³Ð¸',
        selectionSetTags: 'ÐÐ°Ð´Ð°ÑÑ ÑÐµÐ³Ð¸',
        selectionKeepInAttention: 'ÐÑÑÐ°Ð²Ð¸ÑÑ Ð² Â«Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸ÑÂ»',
        selectionRemoveFromAttention: 'Ð£Ð±ÑÐ°ÑÑ Ð¸Ð· Â«Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸ÑÂ»',
        selectionAddTagsPromptTitle: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐµÐ³Ð¸',
        selectionRemoveTagsPromptTitle: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐµÐ³Ð¸',
        selectionSetTagsPromptTitle: 'ÐÐ°Ð´Ð°ÑÑ ÑÐµÐ³Ð¸',
        selectionTagsPromptMessage: 'Ð Ð°Ð·Ð´ÐµÐ»ÑÐ¹ÑÐµ ÑÐµÐ³Ð¸ Ð·Ð°Ð¿ÑÑÑÐ¼Ð¸.',
        selectionTagsPlaceholder: 'ÑÐµÐ³-Ð¾Ð´Ð¸Ð½, ÑÐµÐ³-Ð´Ð²Ð°',
        selectionCancelA11yLabel: 'ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð²ÑÐ±Ð¾Ñ ÑÐµÑÑÐ¸Ð¹',
        selectionProgress: ({ completed, total }: { completed: number; total: number }) => `${completed} of ${total} complete`,
        selectionCancelRunningA11yLabel: 'ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼Ð¸ ÑÐµÑÑÐ¸ÑÐ¼Ð¸',
        selectionResult: ({ succeeded, failed, skipped }: { succeeded: number; failed: number; skipped: number }) => `${succeeded} succeeded, ${failed} failed, ${skipped} skipped`,
        selectionDismissResultA11yLabel: 'Ð¡ÐºÑÑÑÑ ÑÐµÐ·ÑÐ»ÑÑÐ°Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼Ð¸ ÑÐµÑÑÐ¸ÑÐ¼Ð¸',
        selectionConfirm: ({ action, count }: { action: string; count: number }) => `${action} ${count} selected ${count === 1 ? 'session' : 'sessions'}?`,
        selectionConfirmA11yLabel: ({ action }: { action: string }) => `Confirm ${action}`,
        selectionMoveSheetSourceLabel: ({ count }: { count: number }) => `${count} selected ${count === 1 ? 'session' : 'sessions'}`,
        orderingMode: {
            title: 'ÐÐ¾ÑÑÐ´Ð¾Ðº ÑÐµÑÑÐ¸Ð¹',
            description: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÑÑÐ½Ð¾Ð¹ Ð¿Ð¾ÑÑÐ´Ð¾Ðº Ð¸Ð»Ð¸ ÑÑÐ°Ð±Ð¸Ð»ÑÐ½ÑÑ ÑÐ¾ÑÑÐ¸ÑÐ¾Ð²ÐºÑ Ð¿Ð¾ Ð´Ð°ÑÐµ.',
            custom: 'Custom order',
            created: 'Sort by created date',
            updated: 'Sort by last activity',
        },
    attentionSectionTitle: 'Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ',
    reminders: {
      due: 'ÐÑÐµÐ¼Ñ Ð½Ð°Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ñ',
      title: 'ÐÐ°Ð¿Ð¾Ð¼Ð½Ð¸ÑÑ', inOneHour: 'Ð§ÐµÑÐµÐ· 1 ÑÐ°Ñ', inThreeHours: 'Ð§ÐµÑÐµÐ· 3 ÑÐ°ÑÐ°',
      tomorrowMorning: 'ÐÐ°Ð²ÑÑÐ° ÑÑÑÐ¾Ð¼', nextWeek: 'ÐÐ° ÑÐ»ÐµÐ´ÑÑÑÐµÐ¹ Ð½ÐµÐ´ÐµÐ»Ðµ', custom: 'ÐÑÐ±ÑÐ°ÑÑ Ð´Ð°ÑÑ Ð¸ Ð²ÑÐµÐ¼Ñâ¦',
      customTitle: 'ÐÑÐ±ÑÐ°ÑÑ Ð´Ð°ÑÑ Ð¸ Ð²ÑÐµÐ¼Ñ', customMessage: 'ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¼ÐµÑÑÐ½ÑÐµ Ð´Ð°ÑÑ Ð¸ Ð²ÑÐµÐ¼Ñ',
      customPlaceholder: '2026-09-08 09:00', futureTimeRequired: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð²ÑÐµÐ¼Ñ Ð² Ð±ÑÐ´ÑÑÐµÐ¼.',
      dateLabel: 'ÐÐ°ÑÐ°', timeLabel: 'ÐÑÐµÐ¼Ñ', addToPresets: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² ÑÐ°Ð±Ð»Ð¾Ð½Ñ',
      datePlaceholder: 'ÐÐÐÐ-ÐÐ-ÐÐ', hourLabel: 'Ñ', minuteLabel: 'Ð¼Ð¸Ð½',
      setReminder: 'Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð½Ð°Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ðµ',
      remove: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð½Ð°Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ðµ',
      presetPreviewUnavailable: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ ÐºÐ¾ÑÑÐµÐºÑÐ½Ð¾Ðµ Ð²ÑÐµÐ¼Ñ Ð² Ð±ÑÐ´ÑÑÐµÐ¼ Ð´Ð»Ñ Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°.',
      managePresets: 'Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐ°Ð±Ð»Ð¾Ð½Ð°Ð¼Ð¸', managePresetsMessage: 'ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²ÑÐ²Ð°Ð¹ÑÐµ, Ð¼ÐµÐ½ÑÐ¹ÑÐµ Ð¿Ð¾ÑÑÐ´Ð¾Ðº Ð¸Ð»Ð¸ ÑÐ´Ð°Ð»ÑÐ¹ÑÐµ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ Ð½Ð°Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ñ.',
      presetName: 'ÐÐ°Ð·Ð²Ð°Ð½Ð¸Ðµ ÑÐ°Ð±Ð»Ð¾Ð½Ð°', movePresetUp: 'ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ Ð²Ð²ÐµÑÑ', movePresetDown: 'ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ Ð²Ð½Ð¸Ð·',
      noPresets: 'ÐÐµÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÑ ÑÐ°Ð±Ð»Ð¾Ð½Ð¾Ð²', noPresetsMessage: 'Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÐµ ÑÐ°Ð±Ð»Ð¾Ð½ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼ Ð²ÑÐ±Ð¾ÑÐµ ÑÐ²Ð¾ÐµÐ³Ð¾ Ð²ÑÐµÐ¼ÐµÐ½Ð¸.',
    },
    appearance: {
      setColor: 'ÐÐ°Ð´Ð°ÑÑ ÑÐ²ÐµÑ',
      customColor: 'Ð¡Ð²Ð¾Ð¹ ÑÐ²ÐµÑâ¦',
      customColorTitle: 'Ð¡Ð²Ð¾Ð¹ ÑÐ²ÐµÑ',
      customColorMessage: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¾ÑÑÐµÐ½Ð¾Ðº Ð¸Ð»Ð¸ Ð²Ð²ÐµÐ´Ð¸ÑÐµ ÑÐµÑÑÐ½Ð°Ð´ÑÐ°ÑÐµÑÐ¸ÑÐ½Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ.',
      invalidColor: 'ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐµÑÑÐ½Ð°Ð´ÑÐ°ÑÐµÑÐ¸ÑÐ½Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ #3A7BD5.',
      removeColor: 'Ð£Ð±ÑÐ°ÑÑ ÑÐ²ÐµÑ',
      inheritedFromProject: 'ÐÐ· Ð¿ÑÐ¾ÐµÐºÑÐ°',
      customColorLabel: ({ hex }: { hex: string }) => `Ð¡Ð²Ð¾Ð¹ ÑÐ²ÐµÑ ${hex}`,
      colors: { blue: 'Ð¡Ð¸Ð½Ð¸Ð¹', green: 'ÐÐµÐ»ÑÐ½ÑÐ¹', orange: 'ÐÑÐ°Ð½Ð¶ÐµÐ²ÑÐ¹', yellow: 'ÐÑÐ»ÑÑÐ¹', red: 'ÐÑÐ°ÑÐ½ÑÐ¹', indigo: 'ÐÐ½Ð´Ð¸Ð³Ð¾', purple: 'Ð¤Ð¸Ð¾Ð»ÐµÑÐ¾Ð²ÑÐ¹' },
    },
    workingSectionTitle: 'Ð ÑÐ°Ð±Ð¾ÑÐµ',
    hideInactiveSessions: 'Ð¡ÐºÑÑÑÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸',
    showInactiveSessions: 'ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸',
  },

  directSessions: {
    browseTitle: "ÐÑÐ¾ÑÐ¼Ð¾ÑÑ ÑÐµÑÑÐ¸Ð¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
    browseOpenExisting: "ÐÑÐ¾ÑÐ¼Ð¾ÑÑ ÑÐµÑÑÐ¸Ð¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
    browseActionSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ, Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¸ ÑÐµÑÑÐ¸Ñ, ÑÑÐ¾Ð±Ñ Ð¾ÑÐºÑÑÑÑ ÐµÑ Ð·Ð´ÐµÑÑ.",
    browseFiltersTitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº",
    browseMachines: "ÐÐ°ÑÐ¸Ð½Ñ",
    browseProviders: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÑ",
    browseSources: "ÐÑÑÐ¾ÑÐ½Ð¸ÐºÐ¸",
    browseSourceCodexUserHome: "ÐÐ¾Ð¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Codex",
    browseSourceCodexConnectedServices: ({ service }: { service: string }) => `${service} connected services`,
    browseSourceClaudeDefault: "Ð¡ÑÐ°Ð½Ð´Ð°ÑÑÐ½Ð°Ñ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Claude",
    browseSourceOpenCodeDefault: "Ð¡ÑÐ°Ð½Ð´Ð°ÑÑÐ½ÑÐ¹ ÑÐµÑÐ²ÐµÑ OpenCode",
    browseSourceAcpAgentSessions: 'Ð¡ÐµÑÑÐ¸Ð¸ Ð°Ð³ÐµÐ½ÑÐ°',
    browseSourcePiDefault: "ÐÐ°ÑÐ°Ð»Ð¾Ð³ Ð°Ð³ÐµÐ½ÑÐ° Pi Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    browseCandidates: "ÐÐ¾ÑÑÑÐ¿Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
    browseNoMachines: "ÐÐ»Ñ Ð¿ÑÑÐ¼ÑÑ ÑÐµÑÑÐ¸Ð¹ Ð¿Ð¾ÐºÐ° Ð½ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½.",
    browseNoCandidates: "ÐÐ»Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÑÐµÑÑÐ¸Ð¸ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ.",
    browseActivityRunning: "ÐÐ°Ð¿ÑÑÐµÐ½Ð°",
        browseActivityRunningNow: "ÐÐ°Ð¿ÑÑÐµÐ½Ð° ÑÐµÐ¹ÑÐ°Ñ",
    browseActivityRecent: "ÐÐµÐ´Ð°Ð²Ð½ÑÑ",
    browseActivityIdle: "ÐÐµÐ°ÐºÑÐ¸Ð²Ð½Ð°",
    browseActivityUnknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
        browseSearchPlaceholder: "ÐÑÐºÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸â¦",
        browseNoSearchResults: "ÐÐ¸ Ð¾Ð´Ð½Ð° ÑÐµÑÑÐ¸Ñ Ð¿Ð¾ÐºÐ° Ð½Ðµ ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÐµÑ ÑÑÐ¾Ð¼Ñ Ð¿Ð¾Ð¸ÑÐºÑ.",
    browseLoadMore: "ÐÐ°Ð³ÑÑÐ·Ð¸ÑÑ ÐµÑÑ ÑÐµÑÑÐ¸Ð¸",
    browseFailedToLoad: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
    browseLinkFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¸Ð²ÑÐ·Ð°ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ ÑÐµÑÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
    deleteCandidateActionsAccessibilityLabel: ({ title }: { title: string }) => `ÐÑÑÐ³Ð¸Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð´Ð»Ñ ${title}`,
    deleteCandidateConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°?",
    deleteCandidateConfirmMessage: ({ title, provider }: { title: string; provider: string }) => `Ð£Ð´Ð°Ð»Ð¸ÑÑ Â«${title}Â» Ð¸Ð· ${provider}? Ð­ÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð½ÐµÐ»ÑÐ·Ñ Ð¾ÑÐ¼ÐµÐ½Ð¸ÑÑ.`,
    deleteCandidateFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
  },

    workspacePresentation: {
        checkoutKinds: {
            primary: 'ÐÑÐ½Ð¾Ð²Ð½Ð¾Ð¹ checkout',
            git_worktree: "Ð Ð°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾ Git",
        },
    },
    sourceControlWorkspace: {
        createTitle: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÐ²ÑÐ·Ð°Ð½Ð½Ð¾Ðµ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾',
        createSubtitle: 'ÐÐ¾Ð±Ð°Ð²ÑÑÐµ ÑÑÐ¾Ñ checkout Ð² ÑÐ²ÑÐ·Ð°Ð½Ð½Ð¾Ðµ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾ Ð¸ Ð¾ÑÐºÑÐ¾Ð¹ÑÐµ ÐµÐ³Ð¾ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸.',
        otherCheckoutsTitle: 'ÐÑÑÐ³Ð¸Ðµ checkouts',
        unlinkedWorktreesTitle: 'ÐÐµÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐµ worktree',
        createSessionInWorktreeTitle: 'Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÐµÑÑÐ¸Ñ Ð·Ð´ÐµÑÑ',
        adoptWorktreeTitle: 'ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ worktree Ð² ÑÐ°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾',
    },

	  sessionInfo: {
	    // Used by Session Info screen (app/(app)/session/[id]/info.tsx)
	    title: "ÐÐ½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ Ð¾ ÑÐµÑÑÐ¸Ð¸",
	    killSession: "ÐÐ°Ð²ÐµÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    killSessionConfirm: "ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ?",
    stopSession: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    stopSessionConfirm: "ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ?",
    stopSessionControlUnavailable: "Happier Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÑÑÐ¸ÐµÐ¹. Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ ÑÐµÑÑÐ¸Ð¸ Ð¸ Ð´ÐµÐ¼Ð¾Ð½ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ñ Ðº ÑÐµÑÐ¸, Ð·Ð°ÑÐµÐ¼ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
    archiveSession: "ÐÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
    archiveSessionConfirm: "ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ Ð°ÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ?",
    workspaceTitle: "Ð Ð°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾",
    workspaceLabel: "Ð Ð°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾",
    linkWorkspaceTitle: "Ð¡Ð²ÑÐ·Ð°ÑÑ ÑÑÐ¾ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾",
    linkWorkspaceSubtitle: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ ÑÐ²ÑÐ·Ð°Ð½Ð½Ð¾Ðµ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾ Ð¸Ð· ÑÑÐ¾Ð³Ð¾ Ð¿ÑÑÐ¸ ÑÐµÑÑÐ¸Ð¸ Ð¸ Ð¾ÑÐºÑÐ¾Ð¹ÑÐµ ÐµÐ³Ð¾ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸.",
    openWorkspaceTitle: "ÐÑÐºÑÑÑÑ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾",
    openWorkspaceSubtitle: "ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐ²ÑÐ·Ð°Ð½Ð½Ð¾Ð³Ð¾ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð°.",
    createWorktreeTitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ worktree",
    createWorktreeSubtitle: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ, ÐºÐ¾ÑÐ¾ÑÐ°Ñ ÑÐ¾Ð·Ð´Ð°ÑÑ Git worktree Ð² ÑÑÐ¾Ð¼ ÑÐ²ÑÐ·Ð°Ð½Ð½Ð¾Ð¼ ÑÐ°Ð±Ð¾ÑÐµÐ¼ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ðµ.",
    locationLabel: "Ð Ð°ÑÐ¿Ð¾Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ",
    checkoutLabel: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ",
    happySessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Happier ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    failedToCopySessionId: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ID ÑÐµÑÑÐ¸Ð¸ Happier",
    happySessionId: "ID ÑÐµÑÑÐ¸Ð¸ Happier",
    claudeCodeSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Claude Code",
    claudeCodeSessionIdCopied:
      "ID ÑÐµÑÑÐ¸Ð¸ Claude Code ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    aiProfile: "ÐÑÐ¾ÑÐ¸Ð»Ñ ÐÐ",
    aiProvider: "ÐÐ¾ÑÑÐ°Ð²ÑÐ¸Ðº ÐÐ",
    failedToCopyClaudeCodeSessionId:
      "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ID ÑÐµÑÑÐ¸Ð¸ Claude Code",
    codexSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Codex",
    codexSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Codex ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    failedToCopyCodexSessionId: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ID ÑÐµÑÑÐ¸Ð¸ Codex",
    opencodeSessionId: "ID ÑÐµÑÑÐ¸Ð¸ OpenCode",
    opencodeSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ OpenCode ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    geminiSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Gemini",
    geminiSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Gemini ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    auggieSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Auggie",
    auggieSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Auggie ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    qwenSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Qwen Code",
    qwenSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Qwen Code ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    kimiSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Kimi",
    kimiSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Kimi ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    kiloSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Kilo",
    kiloSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Kilo ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    kiroSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Kiro",
    kiroSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Kiro ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    devinSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Devin",
    devinSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Devin ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    agySessionId: "ID ÑÐµÑÑÐ¸Ð¸ Agy",
    agySessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Agy ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    fxSessionId: "ID ÑÐµÑÑÐ¸Ð¸ FX",
    fxSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ FX ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    droidSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Factory Droid",
    codebuddySessionId: "ID ÑÐµÑÑÐ¸Ð¸ CodeBuddy",
    droidSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Factory Droid ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    codebuddySessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ CodeBuddy ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    customAcpSessionId: "ID Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¾Ð¹ ACP-ÑÐµÑÑÐ¸Ð¸",
    grokSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Grok",
    grokSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Grok ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    customAcpSessionIdCopied: "ID Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¾Ð¹ ACP-ÑÐµÑÑÐ¸Ð¸ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    piSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Pi",
    piSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Pi ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    copilotSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Copilot",
    copilotSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Copilot ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    cursorSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Cursor",
    cursorSessionIdCopied: "ID ÑÐµÑÑÐ¸Ð¸ Cursor ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    metadataCopied: "ÐÐµÑÐ°Ð´Ð°Ð½Ð½ÑÐµ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ñ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    failedToCopyMetadata: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¼ÐµÑÐ°Ð´Ð°Ð½Ð½ÑÐµ",
    failedToKillSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    failedToStopSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    failedToArchiveSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð°ÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
    connectionStatus: "Ð¡ÑÐ°ÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
    created: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¾",
    lastUpdated: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÐµÐµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
    sequence: "ÐÐ¾ÑÐ»ÐµÐ´Ð¾Ð²Ð°ÑÐµÐ»ÑÐ½Ð¾ÑÑÑ",
    quickActions: "ÐÑÑÑÑÑÐµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ",
    markSessionRead: "ÐÑÐ¼ÐµÑÐ¸ÑÑ ÐºÐ°Ðº Ð¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÑ",
    markSessionReadSubtitle: "Ð¡Ð½ÑÑÑ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½Ð¾Ðµ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ðµ Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
    markSessionUnread: "ÐÑÐ¼ÐµÑÐ¸ÑÑ ÐºÐ°Ðº Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÑ",
    markSessionUnreadSubtitle: "ÐÑÑÐ°Ð²Ð¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ Ð² ÑÐ¿Ð¸ÑÐºÐµ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÑ",
    keepInAttention: "ÐÑÑÐ°Ð²Ð¸ÑÑ Ð² Â«Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸ÑÂ»",
    keepInAttentionSubtitle: "ÐÑÑÐ°Ð½ÐµÑÑÑ Ð·Ð´ÐµÑÑ Ð´Ð°Ð¶Ðµ Ð¿Ð¾ÑÐ»Ðµ Ð¿ÑÐ¾ÑÑÐµÐ½Ð¸Ñ",
    removeFromAttention: "Ð£Ð±ÑÐ°ÑÑ Ð¸Ð· Â«Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸ÑÂ»",
    removeFromAttentionSubtitle: "ÐÐ¾ÑÐ»Ðµ Ð¿ÑÐ¾ÑÑÐµÐ½Ð¸Ñ ÑÐ½Ð¾Ð²Ð° Ð¾Ð¿ÑÑÑÐ¸ÑÑÑ Ð½Ð¸Ð¶Ðµ Ð² ÑÐ¿Ð¸ÑÐºÐµ",
    executionRunsSubtitle: "ÐÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ Ð·Ð°Ð¿ÑÑÐºÐ¸ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
    automationsTitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
    automationsSubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¼Ð¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÐ¼Ð¸ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
    viewSessionLogTitle: "ÐÑÐºÑÑÑÑ Ð»Ð¾Ð³ ÑÐµÑÑÐ¸Ð¸",
    viewSessionLogSubtitle: "ÐÑÐºÑÑÑÑ ÑÐ²Ð¾ÑÑ Ð»Ð¾Ð³Ð° Ð² ÑÐµÐ°Ð»ÑÐ½Ð¾Ð¼ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
    pinSession: "ÐÐ°ÐºÑÐµÐ¿Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
        unpinSession: "ÐÑÐºÑÐµÐ¿Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
        pinLimitExceeded: ({ count }: { count: number }) => `ÐÐ¾Ð¶Ð½Ð¾ Ð·Ð°ÐºÑÐµÐ¿Ð¸ÑÑ Ð´Ð¾ ${count.toLocaleString()} ÑÐµÐ°Ð½ÑÐ¾Ð². ÐÑÐºÑÐµÐ¿Ð¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÐ°Ð½Ñ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.`,
    copyResumeCommand: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
    resumeCommand: ({ sessionId }: { sessionId: string }) =>
      `happier resume ${sessionId}`,
    viewMachine: "ÐÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
    viewMachineSubtitle: "ÐÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ Ð´ÐµÑÐ°Ð»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ ÑÐµÑÑÐ¸Ð¸",
    killSessionSubtitle: "ÐÐµÐ¼ÐµÐ´Ð»ÐµÐ½Ð½Ð¾ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    stopSessionSubtitle: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¿ÑÐ¾ÑÐµÑÑ ÑÐµÑÑÐ¸Ð¸",
    archiveSessionSubtitle: "ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ Ð² ÐÑÑÐ¸Ð²",
    archivedSessions: "ÐÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
    inactiveAndArchivedSessions: "ÐÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ Ð¸ Ð°ÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
    unarchiveSession: "Ð Ð°Ð·Ð°ÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
    unarchiveSessionConfirm: "ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ ÑÐ°Ð·Ð°ÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ?",
    unarchiveSessionSubtitle: "ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ Ð¾Ð±ÑÐ°ÑÐ½Ð¾ Ð² ÐÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ",
    failedToUnarchiveSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ°Ð·Ð°ÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
    metadata: "ÐÐµÑÐ°Ð´Ð°Ð½Ð½ÑÐµ",
    host: "Ð¥Ð¾ÑÑ",
    path: "ÐÑÑÑ",
    operatingSystem: "ÐÐ¿ÐµÑÐ°ÑÐ¸Ð¾Ð½Ð½Ð°Ñ ÑÐ¸ÑÑÐµÐ¼Ð°",
    processId: "ID Ð¿ÑÐ¾ÑÐµÑÑÐ°",
    happyHome: "ÐÐ¾Ð¼Ð°ÑÐ½Ð¸Ð¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Happier",
    attachFromTerminal: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð¸Ð· ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
    tmuxTarget: "Ð¦ÐµÐ»Ñ tmux",
    tmuxFallback: "ÐÐ°Ð¿Ð°ÑÐ½Ð¾Ð¹ tmux",
    copyMetadata: "ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¼ÐµÑÐ°Ð´Ð°Ð½Ð½ÑÐµ",
    copyDebugInformation: "ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¸Ð½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ",
    sessionInformation: "ÐÐ½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ Ð¾ ÑÐµÑÑÐ¸Ð¸",
    happierSessionId: "ID ÑÐµÑÑÐ¸Ð¸ Happier",
    providerSessionId: ({ provider }: { provider: string }) => `ID ÑÐµÑÑÐ¸Ð¸ ${provider}`,
    debugInformationCopyLabel: "ÐÐ½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ",
    providerSessionLogs: ({ provider }: { provider: string }) => `ÐÑÑÐ½Ð°Ð»Ñ ÑÐµÐ°Ð½ÑÐ° ${provider}`,
    agentState: "Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð°Ð³ÐµÐ½ÑÐ°",
    rawJsonDevMode: "Ð¡ÑÑÐ¾Ð¹ JSON (ÑÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ°)",
    sessionStatus: "Ð¡ÑÐ°ÑÑÑ ÑÐµÑÑÐ¸Ð¸",
    fullSessionObject: "ÐÐ¾Ð»Ð½ÑÐ¹ Ð¾Ð±ÑÐµÐºÑ ÑÐµÑÑÐ¸Ð¸",
    controlledByUser: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÐµÐ¼",
    pendingRequests: "ÐÐ¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð·Ð°Ð¿ÑÐ¾ÑÑ",
    activity: "ÐÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
    thinking: "ÐÑÐ¼Ð°ÐµÑ",
    thinkingSince: "ÐÑÐ¼Ð°ÐµÑ Ñ",
    thinkingLevel: "Ð£ÑÐ¾Ð²ÐµÐ½Ñ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ð¹",
    peerReportFrom: ({ name }: { name: string }) => `ÐÑÑÑÑ Ð¾Ñ ${name}`,
    peerMessageFrom: ({ name }: { name: string }) => `Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¾Ñ ${name}`,
    peerUnnamedSender: "Ð´ÑÑÐ³Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°",
    cliVersion: "ÐÐµÑÑÐ¸Ñ CLI",
    cliVersionOutdated: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ CLI",
    cliVersionOutdatedMessage: ({
      currentVersion,
      requiredVersion,
    }: {
      currentVersion: string;
      requiredVersion: string;
    }) =>
      `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð° Ð²ÐµÑÑÐ¸Ñ ${currentVersion}. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð´Ð¾ ${requiredVersion} Ð¸Ð»Ð¸ Ð½Ð¾Ð²ÐµÐµ`,
    updateCliInstructions:
      "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ happier self update",
    deleteSession: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    deleteSessionSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ Ð½Ð°Ð²ÑÐµÐ³Ð´Ð°",
    deleteSessionConfirm: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ Ð½Ð°Ð²ÑÐµÐ³Ð´Ð°?",
    deleteSessionWarning:
      "Ð­ÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð½ÐµÐ»ÑÐ·Ñ Ð¾ÑÐ¼ÐµÐ½Ð¸ÑÑ. ÐÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¸ Ð´Ð°Ð½Ð½ÑÐµ, ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐµ Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸ÐµÐ¹, Ð±ÑÐ´ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ñ Ð½Ð°Ð²ÑÐµÐ³Ð´Ð°.",
    stopAndDeleteSession: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸ ÑÐ´Ð°Ð»Ð¸ÑÑ",
    stopAndDeleteSessionWarning: "Ð¡ÐµÑÑÐ¸Ñ Ð±ÑÐ´ÐµÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°, Ð° Ð²ÑÐµ ÐµÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¸ Ð´Ð°Ð½Ð½ÑÐµ Ð±ÑÐ´ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ñ Ð½Ð°Ð²ÑÐµÐ³Ð´Ð°. Ð­ÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð½ÐµÐ»ÑÐ·Ñ Ð¾ÑÐ¼ÐµÐ½Ð¸ÑÑ.",
    failedToDeleteSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
    sessionDeleted: "Ð¡ÐµÑÑÐ¸Ñ ÑÑÐ¿ÐµÑÐ½Ð¾ ÑÐ´Ð°Ð»ÐµÐ½Ð°",
    manageSharing: "Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ Ð´Ð¾ÑÑÑÐ¿Ð¾Ð¼",
    manageSharingSubtitle:
      "ÐÐ¾Ð´ÐµÐ»Ð¸ÑÑÑÑ ÑÐµÑÑÐ¸ÐµÐ¹ Ñ Ð´ÑÑÐ·ÑÑÐ¼Ð¸ Ð¸Ð»Ð¸ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð¿ÑÐ±Ð»Ð¸ÑÐ½ÑÑ ÑÑÑÐ»ÐºÑ",
    renameSession: "ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
    renameSessionSubtitle: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÐ¼Ð¾Ðµ Ð¸Ð¼Ñ ÑÐµÑÑÐ¸Ð¸",
    renameSessionPlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸...",
    forkSession: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ ÑÐµÑÑÐ¸Ð¸",
    forkSessionSubtitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ Ð¸Ð· Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ³Ð¾ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°",
    newSessionSameSetup: "ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ Ñ ÑÐ¾Ð¹ Ð¶Ðµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¾Ð¹",
    newSessionSameSetupSubtitle: "ÐÐ¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ, Ð¿Ð°Ð¿ÐºÑ, Ð´Ð²Ð¸Ð¶Ð¾Ðº, Ð¼Ð¾Ð´ÐµÐ»Ñ Ð¸ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
    failedToRenameSession: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
    failedToMarkSessionRead: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¼ÐµÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ ÐºÐ°Ðº Ð¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÑ",
    failedToMarkSessionUnread: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¼ÐµÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ ÐºÐ°Ðº Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÑ",
    sessionRenamed: "Ð¡ÐµÑÑÐ¸Ñ ÑÑÐ¿ÐµÑÐ½Ð¾ Ð¿ÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°Ð½Ð°",
  },

  components: {
    emptyMainScreen: {
      // Used by SessionGettingStartedGuidance component
      readyToCode: "ÐÐ¾ÑÐ¾Ð²Ñ Ðº Ð¿ÑÐ¾Ð³ÑÐ°Ð¼Ð¼Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ?",
      installCli: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Happier CLI",
      runIt: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ ÐµÐ³Ð¾",
      scanQrCode: "ÐÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ QR-ÐºÐ¾Ð´",
      openCamera: "ÐÑÐºÑÑÑÑ ÐºÐ°Ð¼ÐµÑÑ",
      runCommand: "$ happier",
    },
    emptyMessages: {
      noMessagesYet: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð¿Ð¾ÐºÐ° Ð½ÐµÑ",
      created: ({ time }: { time: string }) => `Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¾ ${time}`,
    },
    emptySessionsTablet: {
      noActiveSessions: "ÐÐµÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÑ ÑÐµÑÑÐ¸Ð¹",
      startNewSessionDescription:
        "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ Ð½Ð° Ð»ÑÐ±Ð¾Ð¹ Ð¸Ð· Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÑ Ð¼Ð°ÑÐ¸Ð½.",
      startNewSessionButton: "ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ",
      openTerminalToStart:
        "ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð½Ð¾Ð²ÑÐ¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ, ÑÑÐ¾Ð±Ñ Ð½Ð°ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ñ.",
    },
  },

  zen: {
    title: "Zen",
    add: {
      placeholder: "Ð§ÑÐ¾ Ð½ÑÐ¶Ð½Ð¾ ÑÐ´ÐµÐ»Ð°ÑÑ?",
    },
    home: {
      noTasksYet: "ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð·Ð°Ð´Ð°Ñ. ÐÐ°Ð¶Ð¼Ð¸ÑÐµ +, ÑÑÐ¾Ð±Ñ Ð´Ð¾Ð±Ð°Ð²Ð¸ÑÑ.",
    },
    view: {
      workOnTask: "Ð Ð°Ð±Ð¾ÑÐ°ÑÑ Ð½Ð°Ð´ Ð·Ð°Ð´Ð°ÑÐµÐ¹",
      clarify: "Ð£ÑÐ¾ÑÐ½Ð¸ÑÑ",
      delete: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
      linkedSessions: "Ð¡Ð²ÑÐ·Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸",
      tapTaskTextToEdit: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Ð½Ð° ÑÐµÐºÑÑ Ð·Ð°Ð´Ð°ÑÐ¸, ÑÑÐ¾Ð±Ñ Ð¾ÑÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
    },
  },

  profile: {
    userProfile: "ÐÑÐ¾ÑÐ¸Ð»Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
    details: "ÐÐµÑÐ°Ð»Ð¸",
    firstName: "ÐÐ¼Ñ",
    lastName: "Ð¤Ð°Ð¼Ð¸Ð»Ð¸Ñ",
    username: "ÐÐ¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
    status: "Ð¡ÑÐ°ÑÑÑ",
  },

  status: {
    connected: "Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾",
    connecting: "Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ",
    disconnected: "Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¾",
    error: "Ð¾ÑÐ¸Ð±ÐºÐ°",
    online: "Ð² ÑÐµÑÐ¸",
    working: "ÑÐ°Ð±Ð¾ÑÐ°Ñ...",
    workingRetained: "ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ, Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹â¦",
    keptInAttention: "Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ð¾ Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ",
    archiving: "Ð°ÑÑÐ¸Ð²Ð°ÑÐ¸Ñâ¦",
    backgroundActive: ({ count }: { count: number }) => `${count} Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ Ð² ÑÐ¾Ð½Ðµ`,
    activityUnknown: "ÑÑÐ°ÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
    readyForReview: "Ð³Ð¾ÑÐ¾Ð²Ð¾ Ðº Ð¿ÑÐ¾Ð²ÐµÑÐºÐµ",
    offline: "Ð½Ðµ Ð² ÑÐµÑÐ¸",
    lastSeen: ({ time }: { time: string }) => `Ð² ÑÐµÑÐ¸ ${time}`,
    actionRequired: "ÑÑÐµÐ±ÑÐµÑÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ",
    waitingForYourResponse: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð²Ð°ÑÐµÐ³Ð¾ Ð¾ÑÐ²ÐµÑÐ°",
    permissionRequired: "ÑÑÐµÐ±ÑÐµÑÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ",
    activeNow: "ÐÐºÑÐ¸Ð²ÐµÐ½ ÑÐµÐ¹ÑÐ°Ñ",
    unknown: "Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
  },

  connectionStatus: {
    title: "Ð¡Ð¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ðµ",
    thisComputerConnectedTo: ({ relay }: { relay: string }) => `Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½ Ðº ${relay}`,
    thisComputerRelayConnected: 'ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾',
    thisComputerRelayOffline: 'ÐÐµ Ð² ÑÐµÑÐ¸',
    thisComputerRelayNeedsAttention: 'Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ',
    thisComputerSetUpFor: ({ relay }: { relay: string }) => `ÐÐ°ÑÑÑÐ¾ÐµÐ½Ð¾ Ð´Ð»Ñ ${relay}`,
    labels: {
      server: "Ð¡ÐµÑÐ²ÐµÑ",
      socket: "Ð¡Ð¾ÐºÐµÑ",
      authenticated: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð¾Ð²Ð°Ð½Ð¾",
      lastSync: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð°ÑÐ¸Ñ",
      nextRetry: "Ð¡Ð»ÐµÐ´ÑÑÑÐ°Ñ Ð¿Ð¾Ð¿ÑÑÐºÐ°",
      lastError: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¾ÑÐ¸Ð±ÐºÐ°",
      thisComputer: 'Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ',
    },
  },

  time: {
    justNow: "ÑÐ¾Ð»ÑÐºÐ¾ ÑÑÐ¾",
    minutesAgo: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "Ð¼Ð¸Ð½ÑÑÑ", few: "Ð¼Ð¸Ð½ÑÑÑ", many: "Ð¼Ð¸Ð½ÑÑ" })} Ð½Ð°Ð·Ð°Ð´`,
    hoursAgo: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "ÑÐ°Ñ", few: "ÑÐ°ÑÐ°", many: "ÑÐ°ÑÐ¾Ð²" })} Ð½Ð°Ð·Ð°Ð´`,
    nowShort: "ÑÐµÐ¹ÑÐ°Ñ",
    minutesAgoShort: ({ count }: { count: number }) => `${count}Ð¼ Ð½Ð°Ð·Ð°Ð´`,
    hoursAgoShort: ({ count }: { count: number }) => `${count}Ñ Ð½Ð°Ð·Ð°Ð´`,
    daysAgoShort: ({ count }: { count: number }) => `${count}Ð´ Ð½Ð°Ð·Ð°Ð´`,
  },

  commandMenu: {
    empty: 'ÐÐµÑ ÑÐµÐ·ÑÐ»ÑÑÐ°ÑÐ¾Ð²',
  },

  selectionList: {
    emptyMatch: "Ð¡Ð¾Ð²Ð¿Ð°Ð´ÐµÐ½Ð¸Ð¹ Ð½ÐµÑ",
    clearInput: "ÐÑÐ¸ÑÑÐ¸ÑÑ",
    backTo: ({ label }: { label: string }) => `ÐÐ°Ð·Ð°Ð´ Ðº ${label}`,
    dynamicSectionError: "Ð§ÑÐ¾-ÑÐ¾ Ð¿Ð¾ÑÐ»Ð¾ Ð½Ðµ ÑÐ°Ðº",
    pathNotFound: "ÐÑÑÑ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
    backShortcut: "Ð½Ð°Ð·Ð°Ð´",
  },

  session: {
    inputPlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ...",
    transcriptNavigation: {
      title: "ÐÐ°Ð²Ð¸Ð³Ð°ÑÐ¸Ñ",
      modeAll: "ÐÑÐµ",
      modePinned: "ÐÐ°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½ÑÐµ",
      entryCount: ({ count }: { count: number }) => `${count} Ð·Ð°Ð¿Ð¸ÑÐµÐ¹`,
      pinnedCount: ({ count }: { count: number }) => `${count} Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¾`,
      emptyPinnedTitle: "ÐÐµÑ Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
      emptyPinnedBody: "ÐÐ°ÐºÑÐµÐ¿Ð»ÑÐ¹ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ, ÑÑÐ¾Ð±Ñ Ð²Ð°Ð¶Ð½ÑÐµ ÑÐ°Ð³Ð¸ Ð±ÑÐ»Ð¸ Ð·Ð´ÐµÑÑ.",
      emptyAllTitle: "ÐÐµÑ Ð·Ð°Ð¿Ð¸ÑÐµÐ¹ Ð½Ð°Ð²Ð¸Ð³Ð°ÑÐ¸Ð¸",
      emptyAllBody: "ÐÐ´ÐµÑÑ Ð¿Ð¾ÑÐ²ÑÑÑÑ ÑÐ°Ð³Ð¸ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð¸ Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
      entryA11y: ({ label }: { label: string }) => `ÐÐµÑÐµÐ¹ÑÐ¸ Ðº ${label}`,
      entryPinnedA11y: ({ label }: { label: string }) => `ÐÐµÑÐµÐ¹ÑÐ¸ Ðº Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½Ð¾Ð¼Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ: ${label}`,
      fallbackPinnedAssistant: "ÐÐ°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ°",
      fallbackPinnedTool: "ÐÐ°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
      fallbackPinnedMessage: "ÐÐ°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
      pinMessageA11y: "ÐÐ°ÐºÑÐµÐ¿Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
      unpinMessageA11y: "ÐÑÐºÑÐµÐ¿Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
      pinToolCallA11y: "ÐÐ°ÐºÑÐµÐ¿Ð¸ÑÑ Ð²ÑÐ·Ð¾Ð² Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
      unpinToolCallA11y: "ÐÑÐºÑÐµÐ¿Ð¸ÑÑ Ð²ÑÐ·Ð¾Ð² Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
      jumpFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ¹ÑÐ¸ Ðº ÑÑÐ¾Ð¼Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
      emptyPinnedHint: "ÐÐ°Ð²ÐµÐ´Ð¸ÑÐµ ÐºÑÑÑÐ¾Ñ Ð½Ð° ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð·Ð½Ð°ÑÐ¾Ðº Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¸Ñ, ÑÑÐ¾Ð±Ñ Ð·Ð°ÐºÑÐµÐ¿Ð¸ÑÑ ÐµÐ³Ð¾.",
      emptyPinnedPrivacy: "ÐÐ°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÑÐ¾ÑÑÐ°Ð½ÑÑÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
      awaitingReply: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¾ÑÐ²ÐµÑÐ°",
      replyNotLoaded: "ÐÑÐ²ÐµÑ ÐµÑÑ Ð½Ðµ Ð·Ð°Ð³ÑÑÐ¶ÐµÐ½",
      loadingBody: "Ð¤Ð¾ÑÐ¼Ð¸ÑÑÐµÐ¼ ÑÑÐ¾Ð½Ð¾Ð»Ð¾Ð³Ð¸Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
      railScrollUpA11y: "ÐÑÐ¾ÐºÑÑÑÐ¸ÑÑ Ð½Ð°Ð²Ð¸Ð³Ð°ÑÐ¸Ñ Ð²Ð²ÐµÑÑ",
      railScrollDownA11y: "ÐÑÐ¾ÐºÑÑÑÐ¸ÑÑ Ð½Ð°Ð²Ð¸Ð³Ð°ÑÐ¸Ñ Ð²Ð½Ð¸Ð·",
    },
    usageLimitRecovery: {
        overloadTitle: "ÐÐ¾Ð´ÐµÐ»Ñ Ð¿ÐµÑÐµÐ³ÑÑÐ¶ÐµÐ½Ð°",
        overloadWaiting: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¿Ð¾Ð¿ÑÑÐºÐ¸.",
        overloadDispatching: "ÐÐ¾Ð²ÑÐ¾ÑÐ½Ð°Ñ Ð¿Ð¾Ð¿ÑÑÐºÐ°.",
        overloadAwaiting: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¾ÑÐ²ÐµÑÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸.",
        overloadStopped: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ Ð¿Ð¾Ð¿ÑÑÐºÐ¸ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ñ. ÐÐ¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð²ÑÑÑÐ½ÑÑ.",
        overloadExhausted: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ Ð¿Ð¾Ð¿ÑÑÐºÐ¸ Ð¸ÑÑÐµÑÐ¿Ð°Ð½Ñ. ÐÐ¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð²ÑÑÑÐ½ÑÑ.",
        overloadOffline: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµÑÑ Ðº Ð¼Ð°ÑÐ¸Ð½Ðµ ÑÐµÑÑÐ¸Ð¸, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¿Ð¾Ð¿ÑÑÐ¾Ðº.",
        stopRetrying: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¿Ð¾Ð¿ÑÑÐºÐ¸",
        overloadCountdown: ({ seconds, attempt }: { seconds: number; attempt: number }) => `ÐÐ¾Ð´ÐµÐ»Ñ Ð¿ÐµÑÐµÐ³ÑÑÐ¶ÐµÐ½Ð° â Ð¿Ð¾Ð²ÑÐ¾Ñ ÑÐµÑÐµÐ· ${seconds} Ñ Â· Ð¿Ð¾Ð¿ÑÑÐºÐ° ${attempt}`,
        overloadAttempt: ({ attempt }: { attempt: number }) => `ÐÐ¾Ð¿ÑÑÐºÐ° ${attempt}`,
      title: "ÐÐ¾ÑÑÐ¸Ð³Ð½ÑÑ Ð»Ð¸Ð¼Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
      readyTitle: "ÐÐ¸Ð¼Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ ÑÐ±ÑÐ¾ÑÐµÐ½",
      resetBody: ({ time, duration }: { time: string; duration?: string }) =>
        `Ð­ÑÐ¾Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¿ÑÐ¾ÑÐ¸Ñ ÑÐµÑÑÐ¸Ñ Ð¿Ð¾Ð´Ð¾Ð¶Ð´Ð°ÑÑ Ð´Ð¾ ${time}${duration ? ` (${duration})` : ''} Ð¿ÐµÑÐµÐ´ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸ÐµÐ¼.`,
      genericBody: "Ð­ÑÐ¾Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¿ÑÐ¾ÑÐ¸Ñ ÑÐµÑÑÐ¸Ñ Ð¿Ð¾Ð´Ð¾Ð¶Ð´Ð°ÑÑ Ð¿ÐµÑÐµÐ´ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸ÐµÐ¼.",
      stoppedBody: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¾Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾ Ð¸ Ð½Ðµ Ð±ÑÐ´ÐµÑ Ð¿Ð¾Ð²ÑÐ¾ÑÑÑÑÑÑ ÑÐ°Ð¼Ð¾. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð½Ð¸Ð¶Ðµ.",
      resetCreditBody: ({ count }: { count: number }) =>
        `${count} ${count === 1 ? "ÑÐ±ÑÐ¾Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð´Ð¾ÑÑÑÐ¿ÐµÐ½" : "ÑÐ±ÑÐ¾ÑÐ° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð´Ð¾ÑÑÑÐ¿Ð½Ñ"}.`,
      resetCreditExpiresBody: ({ count, time }: { count: number; time: string }) =>
        `${count} ${count === 1 ? "ÑÐ±ÑÐ¾Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð´Ð¾ÑÑÑÐ¿ÐµÐ½" : "ÑÐ±ÑÐ¾ÑÐ° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð´Ð¾ÑÑÑÐ¿Ð½Ñ"}; ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¹ Ð¸ÑÑÐµÐºÐ°ÐµÑ ${time}.`,
      readyBody: "Ð¢ÐµÐ¿ÐµÑÑ Ð¼Ð¾Ð¶Ð½Ð¾ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ.",
      enableAction: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð¿Ð¾ÑÐ»Ðµ ÑÐ±ÑÐ¾ÑÐ° Ð»Ð¸Ð¼Ð¸ÑÐ°",
      cancelAction: "ÐÐµ Ð¶Ð´Ð°ÑÑ",
      checkNowAction: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð»Ð¸Ð¼Ð¸Ñ ÑÐµÐ¹ÑÐ°Ñ",
      consumeResetCreditAction: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ±ÑÐ¾Ñ",
      resumeNowAction: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
      switchFallbackNowAction: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° ÑÐµÐ·ÐµÑÐ²Ð½ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ",
      switchAccountNowAction: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ ÑÐµÐ¹ÑÐ°Ñ",
      retryTemporaryThrottleAction: "ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
      rememberAction: "ÐÑÐµÐ³Ð´Ð° Ð¶Ð´Ð°ÑÑ Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ",
      forgetAction: "Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ð·",
      hideBannerAction: "Ð¡ÐºÑÑÑÑ Ð±Ð°Ð½Ð½ÐµÑ Ð»Ð¸Ð¼Ð¸ÑÐ° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
      showBannerAction: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð±Ð°Ð½Ð½ÐµÑ Ð»Ð¸Ð¼Ð¸ÑÐ° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
      statusLimitReached: "ÐÐ¸Ð¼Ð¸Ñ Ð´Ð¾ÑÑÐ¸Ð³Ð½ÑÑ",
      statusTemporaryThrottle: "ÐÑÐµÐ¼ÐµÐ½Ð½Ð¾ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¾",
      statusReady: "ÐÐ¾ÑÐ¾Ð²Ð¾ Ðº Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      statusWaiting: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ ÑÐ±ÑÐ¾ÑÐ° Ð»Ð¸Ð¼Ð¸ÑÐ°",
      statusWaitingUntil: ({ time }: { time: string }) => `ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð´Ð¾ ${time}`,
      statusWaitingResetUntil: ({ time }: { time: string }) => `ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ ÑÐ±ÑÐ¾ÑÐ° ÐºÐ²Ð¾ÑÑ (ÑÐ±ÑÐ¾Ñ Ð² ${time})`,
      statusAccountRotationPending: "ÐÐ¶Ð¸Ð´Ð°ÐµÑÑÑ ÑÐ¾ÑÐ°ÑÐ¸Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
      statusChecking: "ÐÑÐ¾Ð²ÐµÑÐºÐ° Ð»Ð¸Ð¼Ð¸ÑÐ°",
      statusPaused: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¿ÑÐ¸Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      statusExhausted: "ÐÑÑÐ¿Ð¿Ð° Ð¸ÑÑÐµÑÐ¿Ð°Ð½Ð°",
    },
    workState: {
      commandDescription: "ÐÐ°Ð´Ð°ÑÑ Ð¸Ð»Ð¸ Ð¿Ð¾ÑÐ¼Ð¾ÑÑÐµÑÑ ÑÐµÐ»Ñ ÑÐµÐ°Ð½ÑÐ°",
      unsupportedTitle: "Ð¦ÐµÐ»Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°",
      unsupportedMessage:
        "Ð­ÑÐ¾Ñ backend Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÑÐµÐ¼ÑÐµ ÑÐµÐ»Ð¸ ÑÐµÐ°Ð½ÑÐ°.",
      notReadyTitle: "Ð­Ð»ÐµÐ¼ÐµÐ½ÑÑ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÐ»ÑÑ ÐµÑÑ Ð½Ðµ Ð³Ð¾ÑÐ¾Ð²Ñ",
      notReadyMessage:
        "Ð­ÑÐ¾Ñ ÑÐµÐ°Ð½Ñ ÐµÑÑ Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ Ð·Ð°Ð´Ð°ÑÑ ÑÐµÐ»Ñ ÑÐµÑÐµÐ· Ð¼Ð³Ð½Ð¾Ð²ÐµÐ½Ð¸Ðµ.",
      noCurrentGoalTitle: "ÐÐµÑ ÑÐµÐ»Ð¸ Ð´Ð»Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      noCurrentGoalMessage:
        "ÐÐ°Ð´Ð°Ð¹ÑÐµ ÑÐµÐ»Ñ, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ Ð¿ÑÐ¸Ð¾ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÑÑ Ð¸Ð»Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ ÐµÐµ.",
      dirtyCloseTitle: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ ÑÐµÐ»Ð¸?",
      dirtyCloseBody: "ÐÐµÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð½ÑÐµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ ÑÐµÐ»Ð¸ Ð±ÑÐ´ÑÑ Ð¿Ð¾ÑÐµÑÑÐ½Ñ.",
      emptyPlaceholder: "ÐÐ´ÐµÑÑ Ð¿Ð¾ÐºÐ° Ð½Ð¸ÑÐµÐ³Ð¾ Ð½ÐµÑ",
      badge: {
        goal: ({ title }: { title: string }) => `Ð¦ÐµÐ»Ñ: ${title}`,
        goalPaused: "Ð¦ÐµÐ»Ñ Ð¿ÑÐ¸Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°",
        goalBlocked: "Ð¦ÐµÐ»Ñ Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð°",
        goalBudgetLimited: "Ð¦ÐµÐ»Ñ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð° Ð±ÑÐ´Ð¶ÐµÑÐ¾Ð¼",
        goalComplete: "Ð¦ÐµÐ»Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð°",
        item: ({ title }: { title: string }) => title,
      },
      group: {
        active: "ÐÐºÑÐ¸Ð²Ð½ÑÐµ",
        pending: "ÐÐ¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ",
        blockedPaused: "ÐÐ°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ñ Ð¸Ð»Ð¸ Ð¿ÑÐ¸Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ñ",
        done: "ÐÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ñ Ð¸Ð»Ð¸ Ð¾ÑÐ¼ÐµÐ½ÐµÐ½Ñ",
      },
    activity: {
        sectionTitle: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ",
        openFullRoster: "ÐÑÐºÑÑÑÑ Ð²ÑÐµÑ Ð°Ð³ÐµÐ½ÑÐ¾Ð²",
    },
    workflow: {
        join: ({ left, right }: { left: string; right: string }) => `${left} Â· ${right}`,
    },
      goal: {
        title: "Ð¦ÐµÐ»Ñ",
        placeholder: "ÐÐ° ÑÐµÐ¼ Ð´Ð¾Ð»Ð¶ÐµÐ½ ÑÐ¾ÑÑÐµÐ´Ð¾ÑÐ¾ÑÐ¸ÑÑÑÑ ÑÑÐ¾Ñ ÑÐµÐ°Ð½Ñ?",
        set: "ÐÐ°Ð´Ð°ÑÑ ÑÐµÐ»Ñ",
        setTitle: "ÐÐ°Ð´Ð°Ð¹ÑÐµ ÑÐµÐ»Ñ",
        setSubtitle: "ÐÐ°Ð´Ð°Ð¹ÑÐµ ÑÐ¾ÐºÑÑ ÑÐµÑÑÐ¸Ð¸, ÑÑÐ¾Ð±Ñ Ð°Ð³ÐµÐ½Ñ Ð½Ðµ Ð¾ÑÐºÐ»Ð¾Ð½ÑÐ»ÑÑ Ð¾Ñ ÑÐµÐ»Ð¸.",
        addBudget: "+ ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð»Ð¸Ð¼Ð¸Ñ Ð±ÑÐ´Ð¶ÐµÑÐ° (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
        removeBudget: "Ð£Ð±ÑÐ°ÑÑ Ð±ÑÐ´Ð¶ÐµÑ",
        noUsageYet: "ÐÐ¾ÐºÐ° Ð½ÐµÑ ÑÐ°ÑÑÐ¾Ð´Ð°",
        tokensSuffix: ({ count }: { count: string }) => `${count} ÑÐ¾ÐºÐµÐ½Ð¾Ð²`,
        pause: "ÐÐ°ÑÐ·Ð°",
        resume: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ",
        clear: "ÐÑÐ¸ÑÑÐ¸ÑÑ",
        clearTitle: "ÐÑÐ¸ÑÑÐ¸ÑÑ ÑÐµÐ»Ñ?",
        clearBody: "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÑÐµÐ¼ÑÑ ÑÐµÐ»Ñ Ð¸Ð· ÑÑÐ¾Ð³Ð¾ ÑÐµÐ°Ð½ÑÐ°.",
        statusActive: "ÐÐºÑÐ¸Ð²Ð½Ð°",
        statusPaused: "ÐÑÐ¸Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°",
        statusComplete: "ÐÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð°",
        statusBudgetLimited: "ÐÐ³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð° Ð±ÑÐ´Ð¶ÐµÑÐ¾Ð¼",
        budgetReachedBody: "Ð­ÑÐ° ÑÐµÐ»Ñ Ð´Ð¾ÑÑÐ¸Ð³Ð»Ð° Ð±ÑÐ´Ð¶ÐµÑÐ° ÑÐ¾ÐºÐµÐ½Ð¾Ð². Ð£Ð±ÐµÑÐ¸ÑÐµ Ð±ÑÐ´Ð¶ÐµÑ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.",
        removeBudgetAndResume: "Ð£Ð±ÑÐ°ÑÑ Ð±ÑÐ´Ð¶ÐµÑ Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ",
        statusInterrupted: "ÐÑÐµÑÐ²Ð°Ð½Ð¾",
        tokenBudget: "ÐÑÐ´Ð¶ÐµÑ ÑÐ¾ÐºÐµÐ½Ð¾Ð²",
        budgetProgress: ({ used, budget }: { used: string; budget: string }) => `${used} / ${budget}`,
        budgetCaption: ({ budget }: { budget: string }) => `Ð¸Ð· Ð±ÑÐ´Ð¶ÐµÑÐ° ${budget}`,
        budgetPlaceholder: "ÐÐ¸Ð¼Ð¸Ñ ÑÐ¾ÐºÐµÐ½Ð¾Ð²",
        invalidBudget: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿Ð¾Ð»Ð¾Ð¶Ð¸ÑÐµÐ»ÑÐ½ÑÐ¹ Ð±ÑÐ´Ð¶ÐµÑ ÑÐ¾ÐºÐµÐ½Ð¾Ð².",
        pending: "Ð£ÑÑÐ°Ð½Ð¾Ð²ÐºÐ° ÑÐµÐ»Ð¸â¦",
        stillWaiting: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñâ¦",
        accessibilityCurrent: ({ objective }: { objective: string }) => `Ð¢ÐµÐºÑÑÐ°Ñ ÑÐµÐ»Ñ: ${objective}`,
        errorUnsupportedResponse: "ÐÐµÐ¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐ¹ Ð¾ÑÐ²ÐµÑ Ð¾Ñ RPC ÑÐµÐ°Ð½ÑÐ°",
        errorUnknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð°Ñ Ð¾ÑÐ¸Ð±ÐºÐ°",
        errorCannotResume: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÐ°Ð½Ñ Ð´Ð»Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð½Ð°ÑÐ¸Ð²Ð½Ð¾Ð¹ ÑÐµÐ»Ð¸",
      },
    },
    rightPanel: {
      tabs: {
        git: "Git",
      },
    },
    toolCalls: "ÐÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
    toolCallsCollapsedPreviewMore: ({ count }: { count: number }) => `+${count} ÐµÑÑâ¦`,
    agentContinuation: {
      currentAgentAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. ÐÐµÐ´ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ.`,
      currentAgentLastUsedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐ°Ð· Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð»ÑÑ Ð² ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.`,
      currentAgentLastReportedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐ°Ð· ÑÐ¾Ð¾Ð±ÑÐ°Ð»ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.`,
      armedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. ÐÑÐ±ÑÐ°Ð½ Ð´Ð»Ñ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.`,
      detailTitle: ({ agent }: { agent: string }) => `ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ñ ${agent}`,
      sendLabel: ({ agent }: { agent: string }) => `ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ñ ${agent}`,
      detailDescription: 'ÐÐµÐ´Ð°Ð²Ð½Ð¸Ð¹ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ ÑÐ¾ÑÑÐ°Ð½ÑÐµÑÑÑ ÐºÐ°Ðº ÑÐµÐºÑÑ; Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ñ Ð¸ ÑÐ°Ð¹Ð»Ñ â Ð½ÐµÑ. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑÑ Ð´Ð¾ Ð²Ð°ÑÐµÐ³Ð¾ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.',
      detailDescriptionEmpty: 'Ð Ð°Ð·Ð³Ð¾Ð²Ð¾ÑÐ°, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð¼Ð¾Ð¶Ð½Ð¾ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ, Ð¿Ð¾ÐºÐ° Ð½ÐµÑ. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑÑ Ð´Ð¾ Ð²Ð°ÑÐµÐ³Ð¾ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.',
      announcement: ({ agent }: { agent: string }) => `${agent} Ð²ÑÐ±ÑÐ°Ð½ Ð´Ð»Ñ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾.`,
      dividerTitle: ({ from: from_, to }: { from: string; to: string }) => `Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð° Ñ ${from_} Ð½Ð° ${to}`,
      handedOver: {
          open: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð¿ÐµÑÐµÐ´Ð°Ð½Ð½ÑÐ¹ Ð·Ð´ÐµÑÑ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
          title: "ÐÐµÑÐµÐ´Ð°Ð½Ð½ÑÐ¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
          reconstructed: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾ ÑÐµÐ¹ÑÐ°Ñ Ð¸Ð· ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐ° ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸, Ð° Ð½Ðµ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¾ ÑÐ¾Ð³Ð´Ð°, â Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¼Ð¾Ð¶ÐµÑ Ð¾ÑÐ»Ð¸ÑÐ°ÑÑÑÑ Ð¾Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð½Ð¾Ð³Ð¾. Ð¢Ð¾, ÑÑÐ¾ Ð¾ÑÑÐ»ÐµÐ¶Ð¸Ð²Ð°Ð» Ð¿ÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹ Ð°Ð³ÐµÐ½Ñ, Ð¸ ÐµÐ³Ð¾ ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½ÑÐ¹ Ð¶ÑÑÐ½Ð°Ð» Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð½ÐµÐ»ÑÐ·Ñ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¾Ð½Ð¸ Ð½Ðµ Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ñ.",
          loading: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµâ¦",
          empty: "ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð±ÑÐ»Ð¾ Ð¿ÐµÑÐµÐ´Ð°Ð½Ð¾. ÐÐµ Ð±ÑÐ»Ð¾ Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ³Ð¾ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐ° Ð´Ð»Ñ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ñ.",
          unavailableOperation: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ CLI Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ, ÑÑÐ¾Ð±Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ¾.",
          notRebuildable: "ÐÐ´ÐµÑÑ ÐºÐ¾Ð½ÑÐµÐºÑÑ Ð±ÑÐ» Ð¿ÐµÑÐµÐ´Ð°Ð½, Ð½Ð¾ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸ ÐµÐ³Ð¾ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ñ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÐµÐ³Ð¾ Ð½ÐµÐ»ÑÐ·Ñ.",
          unavailableSource: "Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ¾ Ð½ÐµÐ»ÑÐ·Ñ.",
          unreachable: "Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ ÑÐ²ÑÐ·Ð°ÑÑÑÑ Ñ Ð¼Ð°ÑÐ¸Ð½Ð¾Ð¹, Ð³Ð´Ðµ ÑÐ°Ð·Ð¼ÐµÑÐµÐ½Ð° ÑÑÐ° ÑÐµÑÑÐ¸Ñ.",
          retryAction: "ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ",
          jumpAction: "ÐÐµÑÐµÐ¹ÑÐ¸ Ðº Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ¼Ñ Ð²ÐºÐ»ÑÑÑÐ½Ð½Ð¾Ð¼Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
      },
      checking: "ÐÑÐ¾Ð²ÐµÑÐºÐ° Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾ÑÑÐ¸â¦",
      unavailable: {
        unsupportedSession: ({ agent }: { agent: string }) => `Ð­ÑÑ ÑÐµÑÑÐ¸Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ñ ${agent}.`,
        updateCli: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ CLI Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ, ÑÑÐ¾Ð±Ñ ÑÐ¼ÐµÐ½Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÐ°.",
        updateOrReconnect: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ CLI, ÑÑÐ¾Ð±Ñ ÑÐ¼ÐµÐ½Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÐ°.",
        targetNotProven: ({ agent }: { agent: string }) => `ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð½Ð° ${agent} Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ.`,
        targetUnavailable: ({ agent }: { agent: string }) => `${agent} Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.`,
      },
      transition: {
        rejected: {
          unsupportedOperation: 'Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ ÑÐ¼ÐµÐ½Ñ Ð°Ð³ÐµÐ½ÑÐ°. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾.',
          forbidden: 'Ð£ Ð²Ð°Ñ Ð½ÐµÑ Ð¿ÑÐ°Ð² Ð¼ÐµÐ½ÑÑÑ Ð°Ð³ÐµÐ½ÑÐ° ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾.',
          sameTarget: ({ agent }: { agent: string }) => `Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ ÑÐ¶Ðµ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ Ñ ${agent}. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾.`,
          staleSelection: 'Ð¡ÐµÑÑÐ¸Ñ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»Ð°ÑÑ, Ð¿Ð¾ÐºÐ° Ð²Ñ Ð²ÑÐ±Ð¸ÑÐ°Ð»Ð¸. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾ â Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.',
          targetUnavailable: ({ agent }: { agent: string }) => `${agent} Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾.`,
          sourceNotIdle: ({ agent }: { agent: string }) => `${agent} ÐµÑÑ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾ â Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ, ÐºÐ¾Ð³Ð´Ð° Ð¾Ð½ Ð·Ð°ÐºÐ¾Ð½ÑÐ¸Ñ.`,
          sourceStopFailed: ({ agent }: { agent: string }) => `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ${agent}, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð½Ð¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»Ð¾ÑÑ. ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾.`,
        },
        conflictingDestination: ({ agent }: { agent: string }) => `ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾. Ð£ ÑÑÐ¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÑÐ¶Ðµ ÐµÑÑÑ Ð´ÑÑÐ³Ð¾Ð¹ Ð°Ð´ÑÐµÑÐ°Ñ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¾Ð½Ð¾ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð·Ð°Ð¾Ð´Ð½Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ Ð½Ð° ${agent}. Ð£Ð±ÐµÑÐ¸ÑÐµ Ð¾Ð´Ð½Ð¾ Ð¸Ð· Ð´Ð²ÑÑ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²ÑÑÐµ ÑÐ½Ð¾Ð²Ð°.`,
        sourceStopped: ({ source, agent }: { source: string; agent: string }) => `${source} Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½, Ð½Ð¾ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð½Ð° ${agent} Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑ. ÐÐ°ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾.`,
        switched: ({ agent }: { agent: string }) => `Ð¢ÐµÐ¿ÐµÑÑ ÑÑÐ° ÑÐµÑÑÐ¸Ñ â ${agent}, Ð½Ð¾ Ð²Ð°ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾. ÐÑÐ¿ÑÐ°Ð²ÑÑÐµ ÐµÐ³Ð¾ ÐµÑÑ ÑÐ°Ð·.`,
        /** Compact status for the collapsed composer banner badge. */
        badgeLabel: 'Ð¡Ð¼ÐµÐ½Ð° Ð°Ð³ÐµÐ½ÑÐ°',
        /** Delegates to the Sessionâs existing resume owner; never a second start path. */
        resumeAction: 'ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ',
        unknown: 'Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ ÑÐµÐ·ÑÐ»ÑÑÐ°Ñ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐµÑÑÐ¸Ñ, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ½Ð¾Ð²Ð°.',
      },
    },
    sourceContext: {
        chipLabel: ({ session }: { session: string }) => `ÐÐ· ${session}`,
        unknownSession: "Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        detailTitle: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ðµ Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        detailBodyLatest: ({ session }: { session: string }) => `Ð Ð°Ð·Ð³Ð¾Ð²Ð¾Ñ Ð¸Ð· ${session} Ð±ÑÐ´ÐµÑ Ð¿ÐµÑÐµÐ½ÐµÑÑÐ½ ÐºÐ°Ðº ÐºÐ¾Ð½ÑÐµÐºÑÑ ÑÑÐ¾Ð¹ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.`,
        detailBodyAtMessage: ({ session }: { session: string }) => `Ð Ð°Ð·Ð³Ð¾Ð²Ð¾Ñ Ð¸Ð· ${session}, Ð´Ð¾ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ, Ð±ÑÐ´ÐµÑ Ð¿ÐµÑÐµÐ½ÐµÑÑÐ½ ÐºÐ°Ðº ÐºÐ¾Ð½ÑÐµÐºÑÑ ÑÑÐ¾Ð¹ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.`,
        carriedOver: "Ð Ð°Ð·Ð³Ð¾Ð²Ð¾Ñ Ð±ÑÐ´ÐµÑ Ð¿ÐµÑÐµÐ½ÐµÑÑÐ½",
        removeAction: "Ð£Ð±ÑÐ°ÑÑ",
        removeA11y: "Ð£Ð±ÑÐ°ÑÑ Ð¸ÑÑÐ¾Ð´Ð½ÑÐ¹ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ",
        keepAction: "ÐÑÑÐ°Ð²Ð¸ÑÑ",
        serverMismatch: "Ð­ÑÐ¾Ñ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ Happier. ÐÐµÑÐ½Ð¸ÑÐµÑÑ Ðº Ð½ÐµÐ¼Ñ Ð¸Ð»Ð¸ ÑÐ±ÐµÑÐ¸ÑÐµ Ð¸ÑÑÐ¾Ð´Ð½ÑÐ¹ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ, ÑÑÐ¾Ð±Ñ Ð½Ð°ÑÐ°ÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾.",
    },
    forking: {
      dividerTitle: "ÐÐµÑÐºÐ° Ð¸Ð· Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ³Ð¾ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°",
      dividerTitleWithParent: ({ parent }: { parent: string }) => `ÐÐµÑÐºÐ° Ð¸Ð· ${parent}`,
      dividerSubtitle: "ÐÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ (ÑÐ¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ)",
      openParent: "ÐÑÐºÑÑÑÑ",
      openParentA11y: "ÐÑÐºÑÑÑÑ ÑÐ¾Ð´Ð¸ÑÐµÐ»ÑÑÐºÑÑ ÑÐµÑÑÐ¸Ñ",
      forkFromMessageA11y: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ Ð¾Ñ ÑÑÐ¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
      strategy: {
          title: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ ÑÐµÑÑÐ¸Ð¸",
          subtitleLatest: "ÐÑÐ²ÐµÑÐ²Ð¸ÑÑÑÑ Ð¾Ñ ÑÐµÐºÑÑÐµÐ³Ð¾ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ ÑÑÐ¾Ð³Ð¾ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐ°.",
          subtitleFromMessage: "ÐÑÐ²ÐµÑÐ²Ð¸ÑÑÑÑ Ð¾Ñ ÑÑÐ¾Ð³Ð¾ Ð¼ÐµÑÑÐ° Ð² ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐµ.",
          recommended: "Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ",
          native: {
              title: "ÐÐ°ÑÐ¸Ð²Ð½Ð°Ñ Ð²ÐµÑÐºÐ°",
              subtitle: "ÐÐ³ÐµÐ½Ñ Ð²ÐµÑÐ²Ð¸Ñ ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½ÑÐ¹ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ. ÐÐ»Ð¸Ð¶Ðµ Ð²ÑÐµÐ³Ð¾ Ðº Ð¾ÑÐ¸Ð³Ð¸Ð½Ð°Ð»Ñ.",
          },
          replay: {
              title: "ÐÐµÑÐºÐ° ÑÐµÑÐµÐ· Replay",
              subtitle: "Happier Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð¸Ñ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ ÐºÐ°Ðº ÐºÐ¾Ð½ÑÐµÐºÑÑ Ð´Ð»Ñ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
          },
          configure: {
              title: "ÐÐ°ÑÑÑÐ¾Ð¸ÑÑ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ",
              subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°, Ð¼Ð¾Ð´ÐµÐ»Ñ, Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸Ð»Ð¸ Ð¿Ð°Ð¿ÐºÑ Ð¸ Ð¿ÐµÑÐµÐ½ÐµÑÐ¸ÑÐµ ÑÑÐ¾Ñ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ.",
          },
          unavailable: {
              nativeAgent: "Ð­ÑÐ¾Ñ Ð°Ð³ÐµÐ½Ñ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¾ÑÐ²ÐµÑÐ²Ð¸ÑÑ ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½ÑÐ¹ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ.",
              nativeFromMessage: "Ð­ÑÐ¾Ñ Ð°Ð³ÐµÐ½Ñ Ð¼Ð¾Ð¶ÐµÑ Ð¾ÑÐ²ÐµÑÐ²Ð¸ÑÑ Ð²ÐµÑÑ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ, Ð½Ð¾ Ð½Ðµ Ð¾Ñ Ð±Ð¾Ð»ÐµÐµ ÑÐ°Ð½Ð½ÐµÐ³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
              replayOff: "Replay Ð¾ÑÐºÐ»ÑÑÑÐ½ Ð² ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ.",
              replaySettingsAction: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Replay",
          },
          progress: {
              creatingNative: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ Ð½Ð°ÑÐ¸Ð²Ð½Ð¾Ð¹ Ð²ÐµÑÐºÐ¸â¦",
              creatingReplay: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ Ð²ÐµÑÐºÐ¸ Replayâ¦",
              opening: "ÐÑÐºÑÑÑÐ¸Ðµ Ð²ÐµÑÐºÐ¸â¦",
              stalledTitle: "ÐÐµÑÐºÐ° ÑÐ¾Ð·Ð´Ð°Ð½Ð°",
              stalledBody: "ÐÐ½Ð° ÐµÑÑ Ð½Ðµ Ð¿Ð¾ÑÐ²Ð¸Ð»Ð°ÑÑ Ð·Ð´ÐµÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ Ð¾ÑÐºÑÑÑÑ ÐµÑ ÑÐ½Ð¾Ð²Ð°.",
              openAction: "ÐÑÐºÑÑÑÑ Ð²ÐµÑÐºÑ",
          },
          unknown: {
              title: "Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ðµ Ð²ÐµÑÐºÐ¸",
              body: "ÐÐ°Ð¿ÑÐ¾Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð²ÐµÑÐºÐ° Ð¼Ð¾Ð¶ÐµÑ ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²Ð¾Ð²Ð°ÑÑ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÑÑÐ¾ Ð²Ð¼ÐµÑÑÐ¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¿Ð¾Ð¿ÑÑÐºÐ¸: Ð²ÑÐ¾ÑÐ°Ñ Ð¿Ð¾Ð¿ÑÑÐºÐ° Ð¼Ð¾Ð¶ÐµÑ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð´ÑÐ±Ð»Ð¸ÐºÐ°Ñ.",
              checkAction: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð²ÐµÑÐºÑ",
              checking: "ÐÐ¾Ð¸ÑÐº Ð²Ð°ÑÐµÐ¹ Ð²ÐµÑÐºÐ¸â¦",
              noneFound: "ÐÐ¾Ð´ÑÐ¾Ð´ÑÑÐµÐ¹ Ð²ÐµÑÐºÐ¸ Ð¿Ð¾ÐºÐ° Ð½ÐµÑ. ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾, Ð¾Ð½Ð° ÐµÑÑ Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑÑÑ â Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ ÑÐ½Ð¾Ð²Ð°.",
              ambiguous: "ÐÐ°Ð¹Ð´ÐµÐ½Ð¾ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾Ð´ÑÐ¾Ð´ÑÑÐ¸Ñ Ð²ÐµÑÐ¾Ðº. ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÐ¿Ð¸ÑÐ¾Ðº ÑÐµÑÑÐ¸Ð¹ Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð½ÑÐ¶Ð½ÑÑ.",
          },
          failure: {
              updateRequired: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ CLI Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ, ÑÑÐ¾Ð±Ñ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
              generic: "Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ.",
          },
      },
	    },
	    transcriptGap: {
	      earlierMessages: "ÐÐ¾Ð»ÐµÐµ ÑÐ°Ð½Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
	      laterMessages: "ÐÐ¾Ð»ÐµÐµ Ð¿Ð¾Ð·Ð´Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
	    },
	    rollback: {
	      latestTurnA11y: 'ÐÑÐºÐ°ÑÐ¸ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐ¾Ð´',
	      beforeUserMessageA11y: 'ÐÑÐºÐ°ÑÐ¸ÑÑ Ðº ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ Ð´Ð¾ ÑÑÐ¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ',
	    },
	    resuming: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ...",
	    resumeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ",
        pendingActivation: {
            waiting_offline: { title: 'Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ', body: 'ÐÐ½Ð¾ Ð±ÑÐ´ÐµÑ Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð¾, ÐºÐ¾Ð³Ð´Ð° ÑÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° Ð¸ ÐµÑ daemon ÑÐ½Ð¾Ð²Ð° Ð±ÑÐ´ÑÑ Ð¾Ð½Ð»Ð°Ð¹Ð½.' },
            waiting: { title: 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ', body: 'ÐÐ°ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¾ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸, Ð¿Ð¾ÐºÐ° daemon Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÐµÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ.' },
            failed: { title: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ', body: 'ÐÐ°ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾-Ð¿ÑÐµÐ¶Ð½ÐµÐ¼Ñ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¾ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ, ÐºÐ¾Ð³Ð´Ð° Ð±ÑÐ´ÐµÑÐµ Ð³Ð¾ÑÐ¾Ð²Ñ.' },
            queued: { title: 'Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸', body: 'Ð ÑÑÐ¾Ð¹ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ ÐµÑÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸. ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ ÐµÑ, ÐºÐ¾Ð³Ð´Ð° Ð±ÑÐ´ÐµÑÐµ Ð³Ð¾ÑÐ¾Ð²Ñ.' },
            queued_offline: { title: 'Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¾Ð¶Ð¸Ð´Ð°ÐµÑ ÑÑÑÐ½Ð¾Ð³Ð¾ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ', body: 'ÐÐ½Ð¾ Ð¾ÑÑÐ°Ð½ÐµÑÑÑ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸, Ð¿Ð¾ÐºÐ° Ð²Ñ Ð½Ðµ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÑÑ ÑÐµÑÑÐ¸Ñ.' },
            actions: { retry: 'ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ', resume: 'ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ', process_when_online: 'ÐÐ±ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ', keepQueued: 'ÐÑÑÐ°Ð²Ð¸ÑÑ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸', autoResumeOptions: 'ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ Ð°Ð²ÑÐ¾Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ' },
        },
        composerBanners: {
            showBannerAction: 'ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð±Ð°Ð½Ð½ÐµÑ',
            hideBannerAction: 'Ð¡ÐºÑÑÑÑ Ð±Ð°Ð½Ð½ÐµÑ',
	    },
	    runnerRestartBackgroundWork: {
	        title: 'ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ ÑÐ¾Ð½Ð¾Ð²Ð°Ñ ÑÐ°Ð±Ð¾ÑÐ°',
	        body: ({ count }: { count: number }) => `Ð¤Ð¾Ð½Ð¾Ð²ÑÑ Ð·Ð°Ð´Ð°Ñ Ð² ÑÐ°Ð±Ð¾ÑÐµ: ${count}. ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐº Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ Ð¸Ñ.`,
	        confirmAction: 'ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ',
	    },
	    staleRunner: {
	      title: "Ð¡ÐµÑÑÐ¸Ñ Ð²ÑÑ ÐµÑÑ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ Ð½Ð° ÑÑÐ°ÑÐ¾Ð¹ CLI",
	      body: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ runner ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð½Ð° Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÐ½Ð½Ð¾Ð¹ CLI Ð´ÐµÐ¼Ð¾Ð½Ð°. Ð¡ÐµÑÑÐ¸Ñ Happier Ð¾ÑÑÐ°Ð½ÐµÑÑÑ ÑÐ¾Ð¹ Ð¶Ðµ.",
	      busyBody: "Runner ÑÐµÑÑÐ¸Ð¸ Ð·Ð°Ð½ÑÑ. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¿Ð¾ÑÐ»Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ ÑÐµÐºÑÑÐµÐ¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸.",
	      failureBody: "Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÑÐ¾Ñ runner ÑÐµÑÑÐ¸Ð¸. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¿Ð¾ÑÐ»Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÑÑÐ¸Ð¸.",
	      identityChangedBody: "Runner ÑÐµÑÑÐ¸Ð¸ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»ÑÑ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ Ð·Ð°Ð¿ÑÐ¾ÑÐ° Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ°. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
	      ineligibleBody: "Ð­ÑÐ¾Ñ runner ÑÐµÑÑÐ¸Ð¸ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ Ð¿Ð¾Ð´ÑÐ¾Ð´Ð¸Ñ Ð´Ð»Ñ Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð³Ð¾ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ°.",
	      unsupportedBody: "Ð­ÑÐ¾Ñ Ð´ÐµÐ¼Ð¾Ð½ ÐµÑÑ Ð½Ðµ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÑÐµÑ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ñ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ° runner ÑÐµÑÑÐ¸Ð¸.",
	      versionUnknownBody: "Happier Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ, ÐºÐ°ÐºÑÑ Ð²ÐµÑÑÐ¸Ñ CLI Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÑÐ¾Ñ runner.",
	      restartAction: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ runner",
	      restartPendingAction: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐº...",
	      statusBadge: "Ð¡ÑÐ°ÑÐ°Ñ CLI",
	      showBannerAction: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ðµ Ð¾ ÑÑÐ°ÑÐ¾Ð¹ CLI",
	      hideBannerAction: "Ð¡ÐºÑÑÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ðµ Ð¾ ÑÑÐ°ÑÐ¾Ð¹ CLI",
	      errorTitle: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐº runner Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
	      errorBody: "ÐÐµÐ¼Ð¾Ð½ Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÑÐ¾Ñ runner ÑÐµÑÑÐ¸Ð¸. Ð¡ÐµÑÑÐ¸Ñ Ð¿Ð¾-Ð¿ÑÐµÐ¶Ð½ÐµÐ¼Ñ Ð´Ð¾ÑÑÑÐ¿Ð½Ð°.",
	    },
	    mcpRestartRequired: {
	        title: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ MCP",
	        body: "MCP-ÑÐµÑÐ²ÐµÑÑ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ ÑÐµÑÑÐ¸Ð¸. ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ ÑÑÐ¾Ñ Ð¿ÑÐ¾ÑÐµÑÑ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÐ½Ð½ÑÐ¹ Ð²ÑÐ±Ð¾Ñ.",
	        failureBody: "Happier Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð¿ÑÐ¾ÑÐµÑÑ. ÐÐ°Ñ Ð²ÑÐ±Ð¾Ñ MCP ÑÐ¾ÑÑÐ°Ð½ÑÐ½ Ð¸ Ð±ÑÐ´ÐµÑ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÐ½ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼ Ð·Ð°Ð¿ÑÑÐºÐµ.",
	        restartAction: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ",
	        restartPendingAction: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐºâ¦",
	        badgeLabel: "ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ MCP",
	        showBannerAction: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ðµ Ð¾ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐµ MCP",
	        hideBannerAction: "Ð¡ÐºÑÑÑÑ ÑÐ²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ðµ Ð¾ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐµ MCP",
	        errorTitle: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐº ÑÐµÑÑÐ¸Ð¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
	        errorBody: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð¿ÑÐ¾ÑÐµÑÑ. ÐÐ°Ñ Ð²ÑÐ±Ð¾Ñ MCP ÑÐ¾ÑÑÐ°Ð½ÑÐ½ Ð¸ Ð±ÑÐ´ÐµÑ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÐ½ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼ Ð·Ð°Ð¿ÑÑÐºÐµ ÑÐµÑÑÐ¸Ð¸.",
	    },
	    invalidLinkTitle: "ÐÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½Ð°Ñ ÑÑÑÐ»ÐºÐ° Ð½Ð° ÑÐµÑÑÐ¸Ñ",
	    invalidLinkDescription: "Ð¡ÑÑÐ»ÐºÐ° Ð½Ð° ÑÐµÑÑÐ¸Ñ Ð¾ÑÑÑÑÑÑÐ²ÑÐµÑ Ð¸Ð»Ð¸ Ð½ÐµÐ´ÐµÐ¹ÑÑÐ²Ð¸ÑÐµÐ»ÑÐ½Ð°. ÐÑÐ¾Ð²ÐµÑÑÑÐµ URL Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
	    resumeSupportNoteChecking:
	      "ÐÑÐ¸Ð¼ÐµÑÐ°Ð½Ð¸Ðµ: Happier Ð²ÑÑ ÐµÑÑ Ð¿ÑÐ¾Ð²ÐµÑÑÐµÑ, Ð¼Ð¾Ð¶ÐµÑ Ð»Ð¸ ÑÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
	    resumeSupportNoteUnverified:
	      "ÐÑÐ¸Ð¼ÐµÑÐ°Ð½Ð¸Ðµ: Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
    resumeSupportDetails: {
      cliNotDetected: "CLI Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      capabilityProbeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸.",
      acpProbeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÑ ACP-Ð¿ÑÐ¾Ð²ÐµÑÐºÑ.",
      loadSessionFalse: "ÐÐ³ÐµÐ½Ñ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð·Ð°Ð³ÑÑÐ·ÐºÑ ÑÐµÑÑÐ¸Ð¹.",
    },
    inactiveResumable: "ÐÐµÐ°ÐºÑÐ¸Ð²Ð½Ð° (Ð¼Ð¾Ð¶Ð½Ð¾ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ)",
    inactiveMachineOffline: "ÐÐµÐ°ÐºÑÐ¸Ð²Ð½Ð° (Ð¼Ð°ÑÐ¸Ð½Ð° Ð½Ðµ Ð² ÑÐµÑÐ¸)",
    inactiveNotResumable: "ÐÐµÐ°ÐºÑÐ¸Ð²Ð½Ð°",
    inactiveNotResumableNoticeTitle: "Ð­ÑÑ ÑÐµÑÑÐ¸Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ",
    inactiveNotResumableNoticeBody: ({ provider }: { provider: string }) =>
      `Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð° Ð¸ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð±ÑÑÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð°, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ ${provider} Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ° Ð·Ð´ÐµÑÑ. ÐÐ°ÑÐ½Ð¸ÑÐµ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.`,
    machineOfflineNoticeTitle: "ÐÐ°ÑÐ¸Ð½Ð° Ð½Ðµ Ð² ÑÐµÑÐ¸",
    machineOfflineNoticeBody: ({ machine }: { machine: string }) =>
      `â${machine}â Ð½Ðµ Ð² ÑÐµÑÐ¸. Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿Ð¾ÑÑÐ°Ð²Ð¸ÑÑ Ð² Ð¾ÑÐµÑÐµÐ´Ñ ÑÐµÐ¹ÑÐ°Ñ; Happier Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸Ñ, ÐºÐ¾Ð³Ð´Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ ÑÐ½Ð¾Ð²Ð° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑ.`,
        machineOfflineCannotResume:
          "ÐÐ°ÑÐ¸Ð½Ð° Ð½Ðµ Ð² ÑÐµÑÐ¸. ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÐµÑ, ÑÑÐ¾Ð±Ñ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÑ ÑÐµÑÑÐ¸Ñ.",
        openRuns: "ÐÑÐºÑÑÑÑ Ð·Ð°Ð¿ÑÑÐºÐ¸ ÑÐµÑÑÐ¸Ð¸",
        openAutomations: "ÐÑÐºÑÑÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ ÑÐµÑÑÐ¸Ð¸",
        openSubagents: ({ count }: { count: number }) => (count > 0 ? `ÐÑÐºÑÑÑÑ Ð°Ð³ÐµÐ½ÑÐ¾Ð² (${count})` : 'ÐÑÐºÑÑÑÑ Ð°Ð³ÐµÐ½ÑÐ¾Ð²'),
        openTranscriptNavigation: "ÐÑÐºÑÑÑÑ Ð½Ð°Ð²Ð¸Ð³Ð°ÑÐ¸Ñ Ð¿Ð¾ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÑ",
        participants: {
          to: 'ÐÐ¾Ð¼Ñ',
          lead: 'ÐÐ»Ð°Ð²Ð½ÑÐ¹',
          sendToTitle: 'ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ',
          broadcast: ({ teamId }: { teamId: string }) => `Ð Ð°ÑÑÑÐ»ÐºÐ°: ${teamId}`,
          executionRun: ({ runId }: { runId: string }) => `ÐÐ°Ð¿ÑÑÐº ${runId}`,
          cardTo: ({ label }: { label: string }) => `ÐÐ¾Ð¼Ñ: ${label}`,
          unsupportedAttachmentsOrReviewComments: 'ÐÑÐ¿ÑÐ°Ð²ÐºÐ° Ð¿Ð¾Ð»ÑÑÐ°ÑÐµÐ»Ñ Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð²Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¸Ð»Ð¸ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸ ÑÐµÐ²ÑÑ.',
        },
        // Agent-activity row vocabulary. Status is rendered as a translated word, never as a raw
        // enum, so colour is never the only carrier of an abnormal state.
        agentActivity: {
            composer: {
                workflowsWithAgents: ({ workflows, agents }: { workflows: number; agents: number }) =>
                    `Ð Ð°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÐµÑÑÐ¾Ð²: ${workflows}, Ð°Ð³ÐµÐ½ÑÐ¾Ð²: ${agents}`,
                workflowsRunning: ({ count }: { count: number }) => `Ð Ð°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÐµÑÑÐ¾Ð² Ð² ÑÐ°Ð±Ð¾ÑÐµ: ${count}`,
                subagentsWorking: ({ count }: { count: number }) => `Ð¡ÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð² ÑÐ°Ð±Ð¾ÑÐµ: ${count}`,
                backgroundTasksRunning: ({ count }: { count: number }) => `Ð¤Ð¾Ð½Ð¾Ð²ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´ Ð² ÑÐ°Ð±Ð¾ÑÐµ: ${count}`,
            },
          untitled: "ÐÐ³ÐµÐ½Ñ Ð±ÐµÐ· Ð¸Ð¼ÐµÐ½Ð¸",
          screenTitle: "ÐÐ³ÐµÐ½ÑÑ",
          transcriptScreenTitle: "Ð¡ÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ð° Ð°Ð³ÐµÐ½ÑÐ°",
          menuTitle: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ Ð°Ð³ÐµÐ½ÑÐ°",
          row: {
            a11yLabel: ({ title, status }: { title: string; status: string }) => `${title}, ${status}`,
              expand: ({ title }: { title: string }) => `ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð½ÐµÐ´Ð°Ð²Ð½ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ: ${title}`,
              collapse: ({ title }: { title: string }) => `Ð¡ÐºÑÑÑÑ Ð½ÐµÐ´Ð°Ð²Ð½ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ: ${title}`,
          },
          staleness: {
            quiet: "ÐÐµÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹",
            stale: ({ minutes }: { minutes: number }) => `ÐÐµÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹ Ð±Ð¾Ð»ÐµÐµ ${minutes} Ð¼Ð¸Ð½`,
          },
          sessionNotice: {
            stopped: "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð° â Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð½Ð¾Ðµ Ð¼Ð¾Ð¶ÐµÑ ÑÐ¶Ðµ Ð½Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ.",
            stoppedAuth: "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð° Ð¸Ð·-Ð·Ð° Ð¸ÑÑÑÐºÑÐµÐ³Ð¾ Ð²ÑÐ¾Ð´Ð° â Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð½Ð¾Ðµ Ð¼Ð¾Ð¶ÐµÑ ÑÐ¶Ðµ Ð½Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ.",
            unobserved: "ÐÐ° ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸ÐµÐ¹ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ Ð²ÐµÐ´ÑÑÑÑ Ð½Ð°Ð±Ð»ÑÐ´ÐµÐ½Ð¸Ðµ â Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð½Ð¾Ðµ Ð¼Ð¾Ð¶ÐµÑ ÑÐ¶Ðµ Ð½Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÑÑ.",
          },
          backgroundTask: {
              title: "Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°",
              statusWithDuration: ({ status, duration }: { status: string; duration: string }) => `${status} Â· ${duration}`,
              openCommand: "ÐÑÐºÑÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð² ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐµ",
          },
          preview: {
              openDetails: 'ÐÑÐºÑÑÑÑ Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸',
              empty: 'ÐÐ¾ÐºÐ° Ð½Ð¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð·Ð°Ð¿Ð¸ÑÐ°Ð½Ð¾',
          },
          status: {
            queued: "Ð Ð¾ÑÐµÑÐµÐ´Ð¸",
            starting: "ÐÐ°Ð¿ÑÑÐºÐ°ÐµÑÑÑ",
            running: "ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ",
            waiting: "ÐÐ¶Ð¸Ð´Ð°ÐµÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ",
            blocked: "ÐÐ°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½",
            succeeded: "ÐÐ°Ð²ÐµÑÑÑÐ½",
            failed: "ÐÑÐ¸Ð±ÐºÐ°",
            timedOut: "Ð¢Ð°Ð¹Ð¼-Ð°ÑÑ",
            cancelled: "ÐÑÐ¼ÐµÐ½ÑÐ½",
            unknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
          },
          time: {
            staleA11y: ({ duration }: { duration: string }) => `ÐÑÐ¾ÑÐ»Ð¾ ${duration}, Ð½ÐµÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹`,
            hoursMinutes: ({ hours, minutes }: { hours: number; minutes: string }) => `${hours} Ñ ${minutes} Ð¼Ð¸Ð½`,
            elapsedA11y: ({ duration }: { duration: string }) => `ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ ${duration}`,
            totalA11y: ({ duration }: { duration: string }) => `ÐÐ°Ð½ÑÐ»Ð¾ ${duration}`,
          },
          action: {
            openFull: "ÐÑÐºÑÑÑÑ Ð¿Ð¾Ð»Ð½ÑÐ¹ Ð²Ð¸Ð´",
            openAdvanced: "Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½ÑÐµ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ",
            send: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
            stop: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
            delete: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
            deleteConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÐ¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°?",
            deleteConfirmMessage: ({ title }: { title: string }) => `${title} Ð±ÑÐ´ÐµÑ ÑÐ´Ð°Ð»ÑÐ½ Ð¸Ð· ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.`,
            deleteConfirmAction: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
            deleteTeam: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
            deleteTeamConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ?",
            deleteTeamConfirmMessage: "ÐÑÐµ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ¸ ÑÑÐ¾Ð¹ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð±ÑÐ´ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ñ. ÐÑÐ¼ÐµÐ½Ð¸ÑÑ ÑÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð½ÐµÐ»ÑÐ·Ñ.",
            deleteTeamConfirmAction: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
          },
          section: {
            working: "Ð ÑÐ°Ð±Ð¾ÑÐµ",
            finished: "ÐÐ°Ð²ÐµÑÑÑÐ½Ð½ÑÐµ",
          },
          list: {
            showAllFinished: ({ count }: { count: number }) => `ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð²ÑÐµ (${count})`,
          },
          empty: {
            firstUseTitle: "ÐÐ´ÐµÑÑ Ð¿Ð¾ÑÐ²ÑÑÑÑ Ð²Ð°ÑÐ¸ Ð°Ð³ÐµÐ½ÑÑ",
            firstUseSubtitle: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð¾Ð´Ð½Ð¾Ð³Ð¾ â Ð¸ ÑÐ²Ð¸Ð´Ð¸ÑÐµ, ÑÑÐ¾ Ð¾Ð½ Ð´ÐµÐ»Ð°ÐµÑ, ÑÐºÐ¾Ð»ÑÐºÐ¾ ÑÑÐ¾ Ð·Ð°Ð½ÑÐ»Ð¾ Ð¸ ÐºÐ¾Ð³Ð´Ð° ÐµÐ¼Ñ Ð½ÑÐ¶Ð½Ð° Ð²Ð°ÑÐ° Ð¿Ð¾Ð¼Ð¾ÑÑ.",
          },
        },
        subagents: {
          messages: {
            teamLabel: ({ teamId }: { teamId: string }) => `ÐÐ¾Ð¼Ð°Ð½Ð´Ð°: ${teamId}`,
            memberLabel: ({ memberLabel, teamId }: { memberLabel: string; teamId: string }) =>
              `${memberLabel} Â· ${teamId}`,
            launch: {
              createTeamTitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
              createMemberTitle: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
            },
            command: {
              deleteTeamTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
              deleteMemberTitle: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
            },
          },
                    panel: {
            title: "ÐÐ³ÐµÐ½ÑÑ",
            active: "ÐÐºÑÐ¸Ð²Ð½ÑÐµ",
            recent: "ÐÐµÐ´Ð°Ð²Ð½Ð¸Ðµ",
            emptyActive: "ÐÐµÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÑ Ð°Ð³ÐµÐ½ÑÐ¾Ð².",
            emptyRecent: "ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ñ Ð°Ð³ÐµÐ½ÑÐ¾Ð².",
            tabWithRunningCount: ({ count }: { count: number }) => `ÐÐ³ÐµÐ½ÑÑ, Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ: ${count}`,
            openFull: "ÐÑÐºÑÑÑÑ Ð¿Ð¾Ð»Ð½Ð¾Ðµ Ð¿ÑÐµÐ´ÑÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ",
            openAdvancedRun: "ÐÐµÑÐ°Ð»Ð¸ Ð·Ð°Ð¿ÑÑÐºÐ°",
            send: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
            delete: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
            launchSectionTitle: "ÐÐ°Ð¿ÑÑÐº",
            launchSectionSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ°Ð¹ÑÐµ Ð½Ð¾Ð²ÑÑ Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð¸Ð· ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
            sectionCount: ({ count }: { count: number }) => `${count}`,
            groupCount: ({ count }: { count: number }) => `${count} Ð°Ð³ÐµÐ½ÑÐ¾Ð²`,
            launchExecutionRunsTitle: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ",
            launchExecutionRunsSubtitle: "ÐÑÐºÑÑÑÑ Ð·Ð°Ð¿ÑÑÐº Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ñ ÑÐ°Ð±Ð»Ð¾Ð½Ð°Ð¼Ð¸ Ð¾Ð±Ð·Ð¾ÑÐ°, Ð¿Ð»Ð°Ð½Ð° Ð¸Ð»Ð¸ Ð´ÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ.",
            launchExecutionRunsAdvanced: "Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½ÑÐµâ¦",
            launchClaudeTeamsTitle: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Claude",
            launchClaudeTeamsSubtitle: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð¸Ð»Ð¸ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÐµ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ° Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ ÑÑÑÑÐºÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´ Claude Ð´Ð»Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´.",
            teamIdLabel: "ID ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
            teamIdPlaceholder: "id-ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
            teamDescriptionPlaceholder: "ÐÐ° ÑÑÐ¾ Ð¾ÑÐ²ÐµÑÐ°ÐµÑ ÑÑÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°?",
            launchClaudeTeamA11y: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Claude",
            launchClaudeTeamAction: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
            teammateTeamIdLabel: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð° ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
            teammateLabelPlaceholder: "ÐÐµÑÐºÐ° ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
            teammateInstructionsPlaceholder: "Ð§ÑÐ¾ Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð´ÐµÐ»Ð°ÑÑ ÑÑÐ¾Ñ ÑÑÐ°ÑÑÐ½Ð¸Ðº?",
            launchTeammateA11y: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
            launchTeammateAction: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°",
            typeFact: ({ value }: { value: string }) => `Ð¢Ð¸Ð¿: ${value}`,
            nativeTypeFact: ({ value }: { value: string }) => `ÐÐ°ÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ¸Ð¿: ${value}`,
            modelFact: ({ value }: { value: string }) => `ÐÐ¾Ð´ÐµÐ»Ñ: ${value}`,
            agentIdFact: ({ value }: { value: string }) => `ID Ð°Ð³ÐµÐ½ÑÐ°: ${value}`,
            durationFact: ({ value }: { value: string }) => `ÐÐ»Ð¸ÑÐµÐ»ÑÐ½Ð¾ÑÑÑ: ${value}`,
            providerFact: ({ value }: { value: string }) => `ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ: ${value}`,
            backendFact: ({ value }: { value: string }) => `ÐÑÐºÐµÐ½Ð´: ${value}`,
            intentFact: ({ value }: { value: string }) => `ÐÐ°Ð¼ÐµÑÐµÐ½Ð¸Ðµ: ${value}`,
            errors: {
              teamIdRequired: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²Ð²ÐµÐ´Ð¸ÑÐµ ID ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ.",
              memberTeamIdRequired: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²Ð²ÐµÐ´Ð¸ÑÐµ ID ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°.",
              memberLabelRequired: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²Ð²ÐµÐ´Ð¸ÑÐµ Ð¼ÐµÑÐºÑ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°.",
              memberInstructionsRequired: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²Ð²ÐµÐ´Ð¸ÑÐµ Ð¸Ð½ÑÑÑÑÐºÑÐ¸Ð¸ Ð´Ð»Ñ ÑÑÐ°ÑÑÐ½Ð¸ÐºÐ°.",
            },
          },
          details: {
            unavailable: "Ð­ÑÐ¾Ñ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿Ñ Ð°Ð³ÐµÐ½ÑÐ° Ð±Ð¾Ð»ÑÑÐµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½.",
          },
          kind: {
            execution_run: "ÐÐ°Ð¿ÑÑÐº Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ",
            agent_team_member: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÐ¹ Ð°Ð³ÐµÐ½Ñ",
            subagent_sidechain: "Ð¡ÑÐ±Ð°Ð³ÐµÐ½Ñ",
          },
          intent: {
            review: "Ð ÐµÐ²ÑÑ",
            plan: "ÐÐ»Ð°Ð½",
            delegate: "ÐÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
          },
        },
        actionMenu: {
          openA11y: "ÐÑÐºÑÑÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ ÑÐµÑÑÐ¸Ð¸",
        },
      detailsPanel: {
        emptyHint: "ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÐ°Ð¹Ð» Ð¸Ð»Ð¸ diff Ð½Ð° Ð¿ÑÐ°Ð²Ð¾Ð¹ Ð¿Ð°Ð½ÐµÐ»Ð¸.",
        unsupportedTab: "Ð­ÑÐ° Ð²ÐºÐ»Ð°Ð´ÐºÐ° Ð´ÐµÑÐ°Ð»ÐµÐ¹ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ.",
        transcriptFromOtherSession: "Ð­ÑÐ° ÑÐ°ÑÑÐ¸ÑÑÐ¾Ð²ÐºÐ° Ð¾ÑÐ½Ð¾ÑÐ¸ÑÑÑ Ðº Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
        closeA11y: "ÐÐ°ÐºÑÑÑÑ Ð´ÐµÑÐ°Ð»Ð¸",
          openRightSidebarA11y: "ÐÑÐºÑÑÑÑ Ð¿ÑÐ°Ð²ÑÑ Ð±Ð¾ÐºÐ¾Ð²ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ",
          closeRightSidebarA11y: "ÐÐ°ÐºÑÑÑÑ Ð¿ÑÐ°Ð²ÑÑ Ð±Ð¾ÐºÐ¾Ð²ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ",
          openTabA11y: ({ title }: { title: string }) => `ÐÑÐºÑÑÑÑ Ð²ÐºÐ»Ð°Ð´ÐºÑ ${title}`,
          pinTabA11y: "ÐÐ°ÐºÑÐµÐ¿Ð¸ÑÑ Ð²ÐºÐ»Ð°Ð´ÐºÑ",
          unpinTabA11y: "ÐÑÐºÑÐµÐ¿Ð¸ÑÑ Ð²ÐºÐ»Ð°Ð´ÐºÑ",
          pinnedTabA11y: "ÐÐ°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½Ð°Ñ Ð²ÐºÐ»Ð°Ð´ÐºÐ°",
          closeTabA11y: "ÐÐ°ÐºÑÑÑÑ Ð²ÐºÐ»Ð°Ð´ÐºÑ",
          enterFocusModeA11y: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÐ¶Ð¸Ð¼ ÑÐ¾ÐºÑÑÐ° Ð¿Ð°Ð½ÐµÐ»Ð¸",
          exitFocusModeA11y: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÐ¶Ð¸Ð¼ ÑÐ¾ÐºÑÑÐ° Ð¿Ð°Ð½ÐµÐ»Ð¸",
      },
  
      actionsDraft: {
        noInputHints: "Ð£ ÑÑÐ¾Ð³Ð¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð½ÐµÑ Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº Ð²Ð²Ð¾Ð´Ð°.",
        validation: {
          requiredField: ({ field }: { field: string }) =>
            `ÐÐ¾Ð»Ðµ Â«${field}Â» Ð¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾.`,
        },
      },

    planOutput: {
      title: "ÐÐ»Ð°Ð½",
      recommendedBackend: "Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÐ¼ÑÐ¹ Ð±ÑÐºÐµÐ½Ð´",
      risks: "Ð Ð¸ÑÐºÐ¸",
      milestones: "ÐÐµÑÐ¸",
      adoptPlan: "ÐÑÐ¸Ð½ÑÑÑ Ð¿Ð»Ð°Ð½",
      sending: "ÐÑÐ¿ÑÐ°Ð²ÐºÐ°â¦",
      failedToAdopt: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¸Ð½ÑÑÑ Ð¿Ð»Ð°Ð½",
      a11y: {
        adoptPlan: "ÐÑÐ¸Ð½ÑÑÑ Ð¿Ð»Ð°Ð½",
      },
    },

    reviewFindings: {
      title: ({ count }: { count: number }) => `ÐÐ°Ð¼ÐµÑÐ°Ð½Ð¸Ñ ÑÐµÐ²ÑÑ (${count})`,
      questionsTitle: "ÐÐ¾Ð¿ÑÐ¾ÑÑ Ð¾Ñ ÑÐµÐ²ÑÑÐµÑÐ°",
      assumptionsTitle: "ÐÑÐµÐ´Ð¿Ð¾Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ",
      findingTitle: ({
        status,
        severity,
        category,
        title,
      }: {
        status: string;
        severity: string;
        category: string;
        title: string;
      }) => `[${status}] [${severity}/${category}] ${title}`,
      status: {
        untriaged: "ÐÐ¶Ð¸Ð´Ð°ÐµÑ ÑÐµÑÐµÐ½Ð¸Ñ",
        accept: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ",
        reject: "ÐÐ³Ð½Ð¾ÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
        defer: "Ð ÐµÑÐ¸ÑÑ Ð¿Ð¾Ð·Ð¶Ðµ",
        needsRefinement: "ÐÐ°Ð¿ÑÐ¾ÑÐ¸ÑÑ ÑÑÐ¾ÑÐ½ÐµÐ½Ð¸Ðµ",
      },
      refinementPlaceholder: "Ð§ÑÐ¾ Ð½ÑÐ¶Ð½Ð¾ ÑÑÐ¾ÑÐ½Ð¸ÑÑ?",
      actions: {
        applyTriage: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿Ð¾ ÑÐµÐ²ÑÑ",
        applying: "ÐÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµâ¦",
        askReviewer: "Ð¡Ð¿ÑÐ¾ÑÐ¸ÑÑ ÑÐµÐ²ÑÑÐµÑÐ°",
        answerQuestion: "ÐÑÐ²ÐµÑÐ¸ÑÑ ÑÐµÐ²ÑÑÐµÑÑ",
        applyAcceptedFindings: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ Ð·Ð°Ð¼ÐµÑÐ°Ð½Ð¸Ñ",
        sendFollowUp: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÑÐ¾ÑÐ½ÐµÐ½Ð¸Ðµ",
        sending: "ÐÑÐ¿ÑÐ°Ð²ÐºÐ°â¦",
      },
      errors: {
        applyTriageFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿Ð¾ ÑÐµÐ²ÑÑ.",
        followUpFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÑÐ¾ÑÐ½ÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐµÐ²ÑÑ.",
        applyAcceptedFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ Ð¸ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ.",
      },
    },

        pendingMessages: {
          title: "ÐÑÐ»Ð¾Ð¶ÐµÐ½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
          indicator: ({ count }: { count: number }) => `ÐÐ¶Ð¸Ð´Ð°ÐµÑ (${count})`,
          badgeLabel: ({ count }: { count: number }) =>
            count > 0 ? `ÐÐ¶Ð¸Ð´Ð°ÐµÑ (+${count})` : "ÐÐ¶Ð¸Ð´Ð°ÐµÑ",
          deliveryStatus: {
            blocked: "ÐÐ°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾",
            deliveryUncertain: 'Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð´Ð¾ÑÑÐ°Ð²ÐºÐ¸ Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾',
            delivering: "ÐÐ¾ÑÑÐ°Ð²Ð»ÑÐµÑÑÑ",
            queuedInClaude: "Ð Ð¾ÑÐµÑÐµÐ´Ð¸ Ð² Claude",
            queued: 'Ð Ð¾ÑÐµÑÐµÐ´Ð¸',
            sending: 'ÐÑÐ¿ÑÐ°Ð²ÐºÐ°â¦',
            sendFailed: 'ÐÐµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾',
            waitingForTurn: 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ',
          },
          deliveryBlockedReasons: {
            terminalComposerDraft: "Ð§ÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ Ð±Ð»Ð¾ÐºÐ¸ÑÑÐµÑ Ð´Ð¾ÑÑÐ°Ð²ÐºÑ",
            runtimeConfigBlocked: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐµÐ´Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð±Ð»Ð¾ÐºÐ¸ÑÑÑÑ Ð´Ð¾ÑÑÐ°Ð²ÐºÑ",
            unsupportedAction: "Ð­ÑÐ¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð½ÐµÐ¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼Ð¾Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð´Ð¾ÑÑÐ°Ð²ÐºÐ¸",
            providerUnavailableBeforeAcceptance: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð²ÑÐµÐ¼ÐµÐ½Ð½Ð¾ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
            ambiguousTerminalDelivery: "Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð´Ð¾ÑÑÐ°Ð²ÐºÐ¸ Ð½ÐµÐ¾Ð´Ð½Ð¾Ð·Ð½Ð°ÑÐ½Ð¾",
            terminalHostUnreachable: "Ð¥Ð¾ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
            runtimeDisposedBeforeDelivery: "Ð¡ÑÐµÐ´Ð° Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð·Ð°ÐºÑÑÐ»Ð°ÑÑ Ð´Ð¾ Ð´Ð¾ÑÑÐ°Ð²ÐºÐ¸",
            invalidPromptText: "Ð¢ÐµÐºÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð´Ð¾ÑÑÐ°Ð²Ð¸ÑÑ",
            manualUserHandled: "ÐÑÐ¼ÐµÑÐµÐ½Ð¾ ÐºÐ°Ðº Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð½Ð¾Ðµ",
            attemptExpiredBeforeWrite: "ÐÐ¾Ð¿ÑÑÐºÐ° Ð´Ð¾ÑÑÐ°Ð²ÐºÐ¸ Ð¸ÑÑÐµÐºÐ»Ð° Ð´Ð¾ Ð·Ð°Ð¿Ð¸ÑÐ¸",
            providerRejectedBeforeAcceptance: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¾ÑÐºÐ»Ð¾Ð½Ð¸Ð» ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
            steeringUnavailable: "ÐÐµÐ²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ Ð½Ð°Ð¿ÑÐ°Ð²Ð¸ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ¾Ð´",
            payloadTooLarge: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÑÐ»Ð¸ÑÐºÐ¾Ð¼ Ð±Ð¾Ð»ÑÑÐ¾Ðµ",
            unknown: "Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð´Ð¾ÑÑÐ°Ð²ÐºÐ¸ ÑÑÐµÐ±ÑÐµÑ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸",
          },
	          empty: "ÐÐµÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹.",
	          decryptFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ°ÑÑÐ¸ÑÑÐ¾Ð²Ð°ÑÑ ÑÑÐ¾ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
	          sendFailedNotice: 'Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.',
	          waitingForTurnNotice: ({ minutes }: { minutes: number }) =>
	              minutes > 0
	                  ? `ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ ÑÐµÐºÑÑÐµÐ¹ Ð·Ð°Ð´Ð°ÑÐ¸ Â· Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ ${minutes} Ð¼Ð¸Ð½`
	                  : 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ ÑÐµÐºÑÑÐµÐ¹ Ð·Ð°Ð´Ð°ÑÐ¸',
	          waitingForPredecessorNotice: 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ³Ð¾ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ',
	          waitingForRuntimeActivityNotice: 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸ ÑÑÐµÐ´Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ',
	          runtimeActivityUnknownNotice: 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸ ÑÑÐµÐ´Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ',
	          waitingForRuntimeNotice: 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ ÑÑÐµÐ´Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ',
	          steerUnavailableWaitingForTurnNotice: 'Ð¡ÐµÐ¹ÑÐ°Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð½Ð°Ð¿ÑÐ°Ð²Ð¸ÑÑ Ð² ÑÑÐ¾Ñ ÑÐ¾Ð´ Â· Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð½ÐµÐ³Ð¾',
	          nonSteerableNotice: "Ð¢ÐµÐºÑÑÐ¸Ð¹ ÑÐ¾Ð´ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐ¸Ð½ÑÑÑ ÑÑÐ¾ÑÐ½ÐµÐ½Ð¸Ðµ Ð¿Ð¾ÑÐ»Ðµ ÑÑÐ¾Ð³Ð¾ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ ÑÐµÐ¶Ð¸Ð¼Ð°. Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÑÑ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¼, Ð»Ð¸Ð±Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐµÑÐ²Ð°ÑÑ.",
	          steerBlockedTerminalDraftNotice: 'ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ: ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð² Ð¿Ð¾Ð»Ðµ Ð²Ð²Ð¾Ð´Ð° ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° Ð±Ð»Ð¾ÐºÐ¸ÑÑÐµÑ Ð´Ð¾ÑÑÐ°Ð²ÐºÑ. ÐÑÐ¸ÑÑÐ¸ÑÐµ ÐµÐ³Ð¾ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ Ð¸Ð»Ð¸ Ð¿ÑÐµÑÐ²Ð¸ÑÐµ ÑÐ¾Ð´.',
	          clearTerminalComposer: {
	            action: "ÐÑÐ¸ÑÑÐ¸ÑÑ Ð¿Ð¾Ð»Ðµ",
	            confirmTitle: "ÐÑÐ¸ÑÑÐ¸ÑÑ Ð¿Ð¾Ð»Ðµ Ð²Ð²Ð¾Ð´Ð° ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°?",
	            confirmBody: "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ Ð½ÐµÐ¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð½ÑÐ¹ ÑÐµÐºÑÑ, Ð²Ð²ÐµÐ´ÑÐ½Ð½ÑÐ¹ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ. ÐÐ¾ÑÐ»Ðµ ÑÑÐ¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸ ÑÐ¼Ð¾Ð³ÑÑ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÑ.",
	            confirmButton: "ÐÑÐ¸ÑÑÐ¸ÑÑ Ð¿Ð¾Ð»Ðµ",
	          },
	          actions: {
          up: "ÐÐ²ÐµÑÑ",
          down: "ÐÐ½Ð¸Ð·",
          edit: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
            viewMore: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÐµÑÑ",
            viewLess: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð¼ÐµÐ½ÑÑÐµ",
          steerNow: "ÐÐ°Ð¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
          sendNow: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
          sendToAgentNow: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
          sendNowInterrupt: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ (Ð¿ÑÐµÑÐ²Ð°ÑÑ)",
          interruptAndRunNow: "ÐÑÐµÑÐ²Ð°ÑÑ Ð¸ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ",
          continueWaiting: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ðµ",
          dismiss: "ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ",
          sendAsNew: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÐºÐ°Ðº Ð½Ð¾Ð²Ð¾Ðµ",
          retryDelivery: "ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ",
          retrySend: 'ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÑ',
          markHandled: "ÐÑÐ¼ÐµÑÐ¸ÑÑ ÐºÐ°Ðº Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð½Ð¾Ðµ",
          requeue: "ÐÐµÑÐ½ÑÑÑ Ð² Ð¾ÑÐµÑÐµÐ´Ñ",
        },
        editPrompt: {
          title: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
        },
        removeConfirm: {
          title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ?",
          body: "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
        },
        discardConfirm: {
          title: "ÐÑÐ±ÑÐ¾ÑÐ¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ?",
          body: "Ð­ÑÐ¾ ÑÐ¾ÑÑÐ°Ð½Ð¸Ñ Ð¾ÑÐ±ÑÐ¾ÑÐµÐ½Ð½ÑÑ ÐºÐ¾Ð¿Ð¸Ñ Ð¸ Ð½Ðµ Ð¿Ð¾Ð·Ð²Ð¾Ð»Ð¸Ñ Happier Ð´Ð¾ÑÑÐ°Ð²Ð¸ÑÑ ÑÑÐ¾ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
        },
        markHandledConfirm: {
          title: "ÐÑÐ¼ÐµÑÐ¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÐºÐ°Ðº Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð½Ð¾Ðµ?",
          body: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÑÐ¾ ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ ÑÐ¶Ðµ Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð» ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¸Ð»Ð¸ Ð²Ñ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÐ¾ÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Happier Ð´Ð¾ÑÑÐ°Ð²Ð»ÑÐ» ÐµÐ³Ð¾.",
        },
        dismissDeliveryConfirm: {
          title: "ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ Ð´Ð¾ÑÑÐ°Ð²ÐºÑ Ñ Ð½ÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐ½Ð½ÑÐ¼ ÑÐµÐ·ÑÐ»ÑÑÐ°ÑÐ¾Ð¼?",
          body: "ÐÑÑÐ¾Ð´Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð±ÑÐ´ÐµÑ Ð·Ð°Ð°ÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾ Ð±ÐµÐ· Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸. ÐÑÐ»Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¿Ð¾Ð·Ð¶Ðµ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸Ñ Ð´Ð¾ÑÑÐ°Ð²ÐºÑ, Happier Ð²ÑÑ ÐµÑÑ ÑÐ¼Ð¾Ð¶ÐµÑ Ð´Ð¾Ð±Ð°Ð²Ð¸ÑÑ Ð¸ÑÑÐ¾Ð´Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð² ÑÐ°ÑÑÐ¸ÑÑÐ¾Ð²ÐºÑ.",
        },
        sendAsNewConfirm: {
          title: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÑÐ¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÐºÐ°Ðº Ð½Ð¾Ð²Ð¾Ðµ?",
          body: "ÐÐ¾ÑÑÐ°Ð²ÐºÐ° Ñ Ð½ÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐ½Ð½ÑÐ¼ ÑÐµÐ·ÑÐ»ÑÑÐ°ÑÐ¾Ð¼ Ð±ÑÐ´ÐµÑ Ð·Ð°Ð°ÑÑÐ¸Ð²Ð¸ÑÐ¾Ð²Ð°Ð½Ð°, Ð° Ð½Ð¾Ð²Ð°Ñ ÐºÐ¾Ð¿Ð¸Ñ Ð¿Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ð° Ð² Ð¾ÑÐµÑÐµÐ´Ñ. ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¼Ð¾Ð³ ÑÐ¶Ðµ Ð¿Ð¾Ð»ÑÑÐ¸ÑÑ Ð¸ÑÑÐ¾Ð´Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¾Ð½Ð¾ Ð¼Ð¾Ð¶ÐµÑ Ð±ÑÑÑ Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð¾ Ð´Ð²Ð°Ð¶Ð´Ñ.",
        },
        sendConfirm: {
          title: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ?",
          interruptTitle: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ (Ð¿ÑÐµÑÐ²Ð°ÑÑ)?",
          backgroundTitle: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÑ ÑÐµÐ¹ÑÐ°Ñ?",
          body: "Ð­ÑÐ¾ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ñ ÑÐµÐºÑÑÐ¸Ð¹ ÑÐ¾Ð´ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð½ÐµÐ¼ÐµÐ´Ð»ÐµÐ½Ð½Ð¾.",
          backgroundBody: "ÐÐ³ÐµÐ½Ñ Ð¿Ð¾Ð»ÑÑÐ¸Ñ ÑÑÐ¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÑÐµÐ¹ÑÐ°Ñ. Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ°Ð±Ð¾ÑÐ° Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑÑ.",
          resumeBody: "Ð­ÑÐ¾ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸Ñ ÑÐµÐ°Ð½Ñ Ð¸ Ð½ÐµÐ¼ÐµÐ´Ð»ÐµÐ½Ð½Ð¾ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
        },
        discarded: {
          title: "ÐÑÐ±ÑÐ¾ÑÐµÐ½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
          subtitle:
            "Ð­ÑÐ¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ Ð½Ð°ÑÐ¾Ð´ÑÑÑÑ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸. Ð ÐµÐ·ÑÐ»ÑÑÐ°Ñ Ð´Ð¾ÑÑÐ°Ð²ÐºÐ¸ Ð¼Ð¾Ð¶ÐµÑ Ð±ÑÑÑ Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐµÐ½; Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ Ð¸ÑÑÐ¾ÑÐ¸Ñ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐ° Ð¿ÐµÑÐµÐ´ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¾Ð¹.",
          label: "ÐÑÐ±ÑÐ¾ÑÐµÐ½Ð¾",
          removeConfirm: {
            title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¾ÑÐ±ÑÐ¾ÑÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ?",
            body: "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ Ð¾ÑÐ±ÑÐ¾ÑÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
          },
        },
        errors: {
          updateFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
          deleteFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
          discardFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ±ÑÐ¾ÑÐ¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
          sendFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
          restoreFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¾ÑÐ±ÑÐ¾ÑÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
          deleteDiscardedFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð¾ÑÐ±ÑÐ¾ÑÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
          sendDiscardedFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¾ÑÐ±ÑÐ¾ÑÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
          reorderFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ Ð¿Ð¾ÑÑÐ´Ð¾Ðº Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
          retryDeliveryFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½ÑÑ Ð´Ð¾ÑÑÐ°Ð²ÐºÑ",
          actionConflict: "Ð¡Ð¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐµÐ³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»Ð¾ÑÑ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÐµÐ³Ð¾ ÑÐµÐºÑÑÐµÐµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
          retrySendFailed: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ',
          markHandledFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¼ÐµÑÐ¸ÑÑ Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð½ÑÑ Ð´Ð¾ÑÑÐ°Ð²ÐºÑ ÐºÐ°Ðº Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð½ÑÑ",
          clearTerminalComposerFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¸ÑÑÐ¸ÑÑ Ð¿Ð¾Ð»Ðµ Ð²Ð²Ð¾Ð´Ð° ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
          clearTerminalComposerUnsupported: "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð¾ÑÐ¸ÑÑÐºÑ Ð¿Ð¾Ð»Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° Ð¸Ð· Happier.",
          clearTerminalComposerUnsafe: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ Ð¾ÑÐ¸ÑÑÐ¸ÑÑ Ð¿Ð¾Ð»Ðµ Ð²Ð²Ð¾Ð´Ð° ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°.",
        },
      },
      sharing: {
        title: "ÐÐ±ÑÐ¸Ð¹ Ð´Ð¾ÑÑÑÐ¿",
        directSharing: "ÐÑÑÐ¼Ð¾Ð¹ Ð´Ð¾ÑÑÑÐ¿",
        addShare: "ÐÐ¾Ð´ÐµÐ»Ð¸ÑÑÑÑ Ñ Ð´ÑÑÐ³Ð¾Ð¼",
      accessLevel: "Ð£ÑÐ¾Ð²ÐµÐ½Ñ Ð´Ð¾ÑÑÑÐ¿Ð°",
      shareWith: "ÐÐ¾Ð´ÐµÐ»Ð¸ÑÑÑÑ Ñ",
      sharedWith: "ÐÐ¾ÑÑÑÐ¿ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½",
      noShares: "ÐÐµ Ð¿Ð¾Ð´ÐµÐ»ÐµÐ½Ð¾",
      viewOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ",
      viewOnlyDescription:
        "ÐÐ¾Ð¶Ð½Ð¾ Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°ÑÑ, Ð½Ð¾ Ð½ÐµÐ»ÑÐ·Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
      viewOnlyMode: "Ð¢Ð¾Ð»ÑÐºÐ¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ (Ð¾Ð±ÑÐ°Ñ ÑÐµÑÑÐ¸Ñ)",
      noEditPermission: "Ð£ Ð²Ð°Ñ Ð´Ð¾ÑÑÑÐ¿ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÑÐµÐ½Ð¸Ñ Ðº ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
      canEdit: "ÐÐ¾Ð¶Ð½Ð¾ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
      canEditDescription: "ÐÐ¾Ð¶Ð½Ð¾ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
      canManage: "ÐÐ¾Ð¶Ð½Ð¾ ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ",
      canManageDescription: "ÐÐ¾Ð¶Ð½Ð¾ ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼Ð¸ Ð¾Ð±ÑÐµÐ³Ð¾ Ð´Ð¾ÑÑÑÐ¿Ð°.",
      manageSharingDenied:
        "Ð£ Ð²Ð°Ñ Ð½ÐµÑ Ð¿ÑÐ°Ð² Ð½Ð° ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼Ð¸ Ð¾Ð±ÑÐµÐ³Ð¾ Ð´Ð¾ÑÑÑÐ¿Ð° Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
      stopSharing: "ÐÑÐµÐºÑÐ°ÑÐ¸ÑÑ Ð´Ð¾ÑÑÑÐ¿",
      stopSharingDescription: "ÐÑÐ·ÑÐ²Ð°ÐµÑ Ð¿ÑÑÐ¼Ð¾Ð¹ Ð´Ð¾ÑÑÑÐ¿ ÑÑÐ¾Ð³Ð¾ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ.",
      recipientMissingKeys:
        "Ð­ÑÐ¾Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ ÐµÑÑ Ð½Ðµ Ð·Ð°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð» ÐºÐ»ÑÑÐ¸ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ñ.",
      permissionApprovals: "ÐÐ¾Ð¶ÐµÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´Ð°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ",
      allowPermissionApprovals: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
      allowPermissionApprovalsDescription:
        "ÐÐ¾Ð·Ð²Ð¾Ð»ÑÐµÑ ÑÑÐ¾Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´Ð°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¸ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ Ð½Ð° Ð²Ð°ÑÐµÐ¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.",
      permissionApprovalsDisabledTitle: "ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¾",
      permissionApprovalsDisabledPublic:
        "ÐÑÐ±Ð»Ð¸ÑÐ½ÑÐµ ÑÑÑÐ»ÐºÐ¸ Ð´Ð¾ÑÑÑÐ¿Ð½Ñ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°. ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾.",
      permissionApprovalsDisabledReadOnly:
        "Ð£ Ð²Ð°Ñ Ð´Ð¾ÑÑÑÐ¿ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÑÐµÐ½Ð¸Ñ Ðº ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
      permissionApprovalsDisabledInactive:
        "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½Ð°. ÐÐ¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾.",
      permissionApprovalsDisabledNotGranted:
        "ÐÐ»Ð°Ð´ÐµÐ»ÐµÑ Ð½Ðµ ÑÐ°Ð·ÑÐµÑÐ¸Ð» Ð²Ð°Ð¼ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´Ð°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
      publicReadOnlyTitle: "ÐÑÐ±Ð»Ð¸ÑÐ½Ð°Ñ ÑÑÑÐ»ÐºÐ° (ÑÐ¾Ð»ÑÐºÐ¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ)",
      publicReadOnlyBody:
        "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð¾Ð¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°Ð½Ð° Ð¿Ð¾ Ð¿ÑÐ±Ð»Ð¸ÑÐ½Ð¾Ð¹ ÑÑÑÐ»ÐºÐµ. ÐÑ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¸ Ð²ÑÐ²Ð¾Ð´ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð², Ð½Ð¾ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑÐµ Ð²Ð·Ð°Ð¸Ð¼Ð¾Ð´ÐµÐ¹ÑÑÐ²Ð¾Ð²Ð°ÑÑ Ð¸Ð»Ð¸ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´Ð°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ.",

      publicLink: "ÐÑÐ±Ð»Ð¸ÑÐ½Ð°Ñ ÑÑÑÐ»ÐºÐ°",
      publicLinkActive: "ÐÑÐ±Ð»Ð¸ÑÐ½Ð°Ñ ÑÑÑÐ»ÐºÐ° Ð°ÐºÑÐ¸Ð²Ð½Ð°",
      publicLinkDescription:
        "ÐÑÐ±Ð¾Ð¹, Ñ ÐºÐ¾Ð³Ð¾ ÐµÑÑÑ ÑÑÐ° ÑÑÑÐ»ÐºÐ°, Ð¼Ð¾Ð¶ÐµÑ Ð°Ð½Ð¾Ð½Ð¸Ð¼Ð½Ð¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ ÑÐµÑÑÐ¸Ñ. Ð£Ð´Ð°Ð»Ð¸ÑÐµ Ð¸Ð»Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÑÑÐ»ÐºÑ, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ¾Ð·Ð²Ð°ÑÑ Ð´Ð¾ÑÑÑÐ¿ Ñ Ð²ÑÐµÑ.",
      createPublicLink: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð¿ÑÐ±Ð»Ð¸ÑÐ½ÑÑ ÑÑÑÐ»ÐºÑ",
      regeneratePublicLink: "ÐÐµÑÐµÑÐ¾Ð·Ð´Ð°ÑÑ Ð¿ÑÐ±Ð»Ð¸ÑÐ½ÑÑ ÑÑÑÐ»ÐºÑ",
      deletePublicLink: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿ÑÐ±Ð»Ð¸ÑÐ½ÑÑ ÑÑÑÐ»ÐºÑ",
      linkToken: "Ð¢Ð¾ÐºÐµÐ½ ÑÑÑÐ»ÐºÐ¸",
      tokenNotRecoverable: "Ð¢Ð¾ÐºÐµÐ½ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
      tokenNotRecoverableDescription:
        "ÐÐ¾ ÑÐ¾Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸ÑÐ¼ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑÐ¸ ÑÐ¾ÐºÐµÐ½Ñ Ð¿ÑÐ±Ð»Ð¸ÑÐ½ÑÑ ÑÑÑÐ»Ð¾Ðº ÑÑÐ°Ð½ÑÑÑÑ Ð² Ð²Ð¸Ð´Ðµ ÑÐµÑÐ° Ð¸ Ð½Ðµ Ð¼Ð¾Ð³ÑÑ Ð±ÑÑÑ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ñ. ÐÐµÑÐµÑÐ¾Ð·Ð´Ð°Ð¹ÑÐµ ÑÑÑÐ»ÐºÑ, ÑÑÐ¾Ð±Ñ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ ÑÐ¾ÐºÐµÐ½.",

      expiresIn: "ÐÑÑÐµÐºÐ°ÐµÑ ÑÐµÑÐµÐ·",
      expiresOn: "ÐÑÑÐµÐºÐ°ÐµÑ",
      days7: "7 Ð´Ð½ÐµÐ¹",
      days30: "30 Ð´Ð½ÐµÐ¹",
      never: "ÐÐ¸ÐºÐ¾Ð³Ð´Ð°",

      maxUsesLabel: "ÐÐ°ÐºÑÐ¸Ð¼ÑÐ¼ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¹",
      unlimited: "ÐÐµÐ· Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¸Ð¹",
      uses10: "10 Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¹",
      uses50: "50 Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¹",
      usageCount: "ÐÐ¾Ð»Ð¸ÑÐµÑÑÐ²Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¹",
      usageCountWithMax: ({ used, max }: { used: number; max: number }) =>
        `${used}/${max} Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¹`,
      usageCountUnlimited: ({ used }: { used: number }) =>
        `${used} Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¹`,

      requireConsent: "Ð¢ÑÐµÐ±Ð¾Ð²Ð°ÑÑ ÑÐ¾Ð³Ð»Ð°ÑÐ¸Ðµ",
      requireConsentDescription:
        "ÐÐ°Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ ÑÐ¾Ð³Ð»Ð°ÑÐ¸Ðµ Ð¿ÐµÑÐµÐ´ ÑÐµÐ¼, ÐºÐ°Ðº Ð»Ð¾Ð³Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð´Ð¾ÑÑÑÐ¿.",
      consentRequired: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ ÑÐ¾Ð³Ð»Ð°ÑÐ¸Ðµ",
      consentDescription:
        "Ð­ÑÐ° ÑÑÑÐ»ÐºÐ° ÑÑÐµÐ±ÑÐµÑ Ð²Ð°ÑÐµÐ³Ð¾ ÑÐ¾Ð³Ð»Ð°ÑÐ¸Ñ Ð½Ð° Ð·Ð°Ð¿Ð¸ÑÑ IP-Ð°Ð´ÑÐµÑÐ° Ð¸ user agent.",
      acceptAndView: "ÐÑÐ¸Ð½ÑÑÑ Ð¸ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ",
      sharedBy: ({ name }: { name: string }) => `ÐÐ¾Ð´ÐµÐ»Ð¸Ð»ÑÑ ${name}`,

      shareNotFound: "Ð¡ÑÑÐ»ÐºÐ° Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð° Ð¸Ð»Ð¸ Ð¸ÑÑÐµÐºÐ»Ð°",
      failedToDecrypt: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ°ÑÑÐ¸ÑÑÐ¾Ð²Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
      noMessages: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð¿Ð¾ÐºÐ° Ð½ÐµÑ",
      session: "Ð¡ÐµÑÑÐ¸Ñ",
    },
  },

  commandPalette: {
    placeholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð¸Ð»Ð¸ Ð¿Ð¾Ð¸ÑÐº...",
    noCommandsFound: "ÐÐ¾Ð¼Ð°Ð½Ð´Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ",
        shortcutsHelpTitle: 'Ð¡Ð¾ÑÐµÑÐ°Ð½Ð¸Ñ ÐºÐ»Ð°Ð²Ð¸Ñ',
        shortcutsHelpBody: ({ shortcuts }: { shortcuts: string }) => `ÐÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐ¾ÑÐµÑÐ°Ð½Ð¸Ñ:\n${shortcuts}`,
        shortcutsHelpEmpty: 'ÐÐ° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð½ÐµÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÑ ÑÐ¾ÑÐµÑÐ°Ð½Ð¸Ð¹.',
        shortcutsHelpCommandPalette: 'ÐÑÐºÑÑÑÑ Ð¿Ð°Ð»Ð¸ÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´',
        shortcutsHelpHelp: 'ÐÑÐºÑÑÑÑ ÑÐ¾ÑÐµÑÐ°Ð½Ð¸Ñ ÐºÐ»Ð°Ð²Ð¸Ñ',
        shortcutsHelpNewSession: 'ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸Ñ',
        commands: {
            sessionsCategory: 'Sessions',
            navigationCategory: 'Navigation',
            recentSessionsCategory: 'Recent Sessions',
            runsCategory: 'Runs',
            voiceCategory: 'Voice',
            systemCategory: 'System',
            developerCategory: 'Developer',
            newSessionTitle: 'New Session',
            newSessionSubtitle: 'Start a new chat session',
            viewAllSessionsTitle: 'View All Sessions',
            viewAllSessionsSubtitle: 'Browse your chat history',
            settingsTitle: 'Settings',
            settingsSubtitle: 'Configure your preferences',
            accountTitle: 'Account',
            accountSubtitle: 'Manage your account',
            connectTerminalTitle: 'Scan QR to connect terminal',
            connectTerminalSubtitle: 'Approve the connection shown in your terminal',
            memorySearchTitle: 'Search Memory',
            memorySearchSubtitle: 'Search across past conversations',
            sessionFallbackTitle: ({ id }: { id: string }) => `Session ${id}`,
            sessionFallbackSubtitle: 'Switch to session',
            sessionRequiredTitle: 'Session required',
            sessionRequiredBody: 'Open a session first so this command can target it.',
            startReviewRunTitle: 'Start review run',
            startPlanRunTitle: 'Start plan run',
            startDelegationRunTitle: 'Start delegation run',
            executionRunsSubtitle: 'Execution runs',
            openSessionRunsTitle: 'Open session runs',
            runsForCurrentSessionSubtitle: 'Runs for current session',
            runsAcrossMachinesSubtitle: 'Runs across machines',
            resetVoiceAgentTitle: 'Reset voice agent',
            voiceSubtitle: 'Voice',
            signOutTitle: 'Sign Out',
            signOutSubtitle: 'Sign out of your account',
            developerMenuTitle: 'Developer Menu',
            developerMenuSubtitle: 'Access developer tools',
        },
    pets: {
      category: "ÐÐ¸ÑÐ¾Ð¼ÑÑ",
      wakeTitle: "Ð Ð°Ð·Ð±ÑÐ´Ð¸ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°",
      wakeSubtitle: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð° Ð½Ð° ÑÑÐ¾Ð¹ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸.",
      tuckTitle: "Ð£Ð±ÑÐ°ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°",
      tuckSubtitle: "Ð¡ÐºÑÑÑÑ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð° Ð½Ð° ÑÑÐ¾Ð¹ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸.",
      resetPositionTitle: "Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾Ð·Ð¸ÑÐ¸Ñ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°",
      resetPositionSubtitle: "ÐÐµÑÐ½ÑÑÑ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½Ð° Ð² Ð¼ÐµÑÑÐ¾ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
      chooseTitle: "ÐÑÐ±ÑÐ°ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐ°",
      chooseSubtitle: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ².",
      refreshCodexTitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ² Codex",
      refreshCodexSubtitle: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¸ Ð½Ð°Ð¹ÑÐ¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Ð¿Ð¸ÑÐ¾Ð¼ÑÐµÐ² Codex.",
    },
  },

  commandView: {
    completedWithNoOutput: "[ÐÐ¾Ð¼Ð°Ð½Ð´Ð° Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð° Ð±ÐµÐ· Ð²ÑÐ²Ð¾Ð´Ð°]",
  },

  delegation: {
    output: {
      title: "ÐÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
      deliverablesTitle: "Ð ÐµÐ·ÑÐ»ÑÑÐ°ÑÑ",
    },
  },

  modelPickerOverlay: {
    refreshModelsA11y: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
    loadingModelsA11y: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹â¦",
    refreshingModelsA11y: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹â¦",
    searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹â¦",
    customTitle: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹â¦",
    effectiveLabel: ({ label }: { label: string }) => `Ð¤Ð°ÐºÑÐ¸ÑÐµÑÐºÐ¸: ${label}`,
  },

      voiceAssistant: {
        connecting: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ...",
        active: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ Ð°ÐºÑÐ¸Ð²ÐµÐ½",
        connectionError: "ÐÑÐ¸Ð±ÐºÐ° ÑÐ¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ñ",
        label: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ",
      tapToEnd: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ",
    },

        voiceSurface: {
          start: "Ð¡ÑÐ°ÑÑ",
          stop: "Ð¡ÑÐ¾Ð¿",
          selectSessionToStart: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾Ñ",
          targetSession: "Ð¦ÐµÐ»ÐµÐ²Ð°Ñ ÑÐµÑÑÐ¸Ñ",
          noTarget: "Ð¡ÐµÑÑÐ¸Ñ Ð½Ðµ Ð²ÑÐ±ÑÐ°Ð½Ð°",
          clearTarget: "ÐÑÐ¸ÑÑÐ¸ÑÑ ÑÐµÐ»Ñ",
          errors: {
              sendFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð² ÑÐµÑÑÐ¸Ñ.",
              sttFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°ÑÑ ÑÐºÐ°Ð·Ð°Ð½Ð½Ð¾Ðµ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
              sttTimeout: "ÐÑÐµÐ¼Ñ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸ Ð¸ÑÑÐµÐºÐ»Ð¾. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
              sttAuthFailed: "Ð¡ÐµÑÐ²Ð¸Ñ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸ Ð¾ÑÐºÐ»Ð¾Ð½Ð¸Ð» API-ÐºÐ»ÑÑ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÐºÐ»ÑÑ Ð¸ ÐµÐ³Ð¾ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¸Ñ Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐ¾Ð»Ð¾Ñ.",
              sttRateLimited: "ÐÑÐµÐ²ÑÑÐµÐ½ Ð»Ð¸Ð¼Ð¸Ñ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð² ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸. ÐÐ¾Ð´Ð¾Ð¶Ð´Ð¸ÑÐµ Ð½ÐµÐ¼Ð½Ð¾Ð³Ð¾ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
              missingSttBaseUrl: "Ð£ÐºÐ°Ð¶Ð¸ÑÐµ URL ÑÐµÑÐ²ÐµÑÐ° ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸ Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐ¾Ð»Ð¾Ñ.",
              missingSttApiKey: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ API-ÐºÐ»ÑÑ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸ Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐ¾Ð»Ð¾Ñ.",
              recordingStartFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½. Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ ÐµÐ³Ð¾ Ð½Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð´ÑÑÐ³Ð¾Ðµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ.",
              recordingStopFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
              deviceSttUnavailable: "Ð Ð°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÐ¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ. ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸ Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐ¾Ð»Ð¾Ñ.",
              speechPermissionDenied: "ÐÐ¾ÑÑÑÐ¿ Ðº Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½Ñ Ð¸Ð»Ð¸ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸ Ð·Ð°Ð¿ÑÐµÑÑÐ½. Ð Ð°Ð·ÑÐµÑÐ¸ÑÐµ ÐµÐ³Ð¾ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°.",
              deviceSttStartFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÐ¸. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
              localNeuralSttUnavailable: "Ð Ð°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÐ¸ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð² ÑÑÐ¾Ð¹ ÑÐ±Ð¾ÑÐºÐµ. ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸ Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐ¾Ð»Ð¾Ñ.",
              localNeuralPackNotInstalled: "Ð¡ÐºÐ°ÑÐ°Ð¹ÑÐµ ÑÐµÑÐµÐ²ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐ¾Ð»Ð¾Ñ.",
              localNeuralSttStartFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÐ¸ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
              localNeuralAudioCaptureFailed: "ÐÐ¸ÐºÑÐ¾ÑÐ¾Ð½ Ð½ÐµÐ¾Ð¶Ð¸Ð´Ð°Ð½Ð½Ð¾ Ð¾ÑÐºÐ»ÑÑÐ¸Ð»ÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
              ttsFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÑÑÐ¸ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð¾ÑÐ²ÐµÑ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÑÐ¸Ð½ÑÐµÐ· ÑÐµÑÐ¸ Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â ÐÐ¾Ð»Ð¾Ñ.",
              voiceAgentRequiresFeature: ({ feature }: { feature: string }) => `ÐÐ»Ñ ÑÐµÐ¶Ð¸Ð¼Ð° Ð°Ð³ÐµÐ½ÑÐ° Ð²ÐºÐ»ÑÑÐ¸ÑÐµ Â«${feature}Â» Ð² ÑÐ°Ð·Ð´ÐµÐ»Ðµ ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ â Ð¤ÑÐ½ÐºÑÐ¸Ð¸.`,
              voiceAgentUnavailable: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°Ð³ÐµÐ½Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ.",
              generic: "Ð ÑÐ°Ð±Ð¾ÑÐµ Ð³Ð¾Ð»Ð¾ÑÐ° Ð²Ð¾Ð·Ð½Ð¸ÐºÐ»Ð° Ð¿ÑÐ¾Ð±Ð»ÐµÐ¼Ð°.",
          },
          a11y: {
            teleport: "Ð¢ÐµÐ»ÐµÐ¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°",
            toggleActivity: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
            clearActivity: "ÐÑÐ¸ÑÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
            bargeIn: "ÐÐµÑÐµÐ±Ð¸ÑÑ",
            cancelTurn: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð¾ÑÐ²ÐµÑ",
          },
        },

      voiceActivity: {
        title: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
        empty: "ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸.",
        clear: "ÐÑÐ¸ÑÑÐ¸ÑÑ",
        format: {
          voiceAgent: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°Ð³ÐµÐ½Ñ",
          you: "ÐÑ",
          assistant: "ÐÑÑÐ¸ÑÑÐµÐ½Ñ",
          assistantStreaming: "ÐÑÑÐ¸ÑÑÐµÐ½Ñâ¦",
          action: "ÐÐµÐ¹ÑÑÐ²Ð¸Ðµ",
          error: "ÐÑÐ¸Ð±ÐºÐ°",
          status: "Ð¡ÑÐ°ÑÑÑ",
          started: "ÐÐ°Ð¿ÑÑÐµÐ½Ð¾",
          stopped: "ÐÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
          errorFallback: "Ð¾ÑÐ¸Ð±ÐºÐ°",
          eventFallback: "ÑÐ¾Ð±ÑÑÐ¸Ðµ",
        },
      },

      devVoiceQa: {
        menuTitle: "Ð¡ÑÐµÐ½Ð´ QA Ð´Ð»Ñ Ð³Ð¾Ð»Ð¾ÑÐ°",
        menuSubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐµÐ°Ð»ÑÐ½ÑÐ¼ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÐ¼ Ð°Ð³ÐµÐ½ÑÐ¾Ð¼ ÑÐµÐºÑÑÐ¾Ð²ÑÐ¼Ð¸ Ð·Ð°Ð¿ÑÐ¾ÑÐ°Ð¼Ð¸",
        title: "Ð¡ÑÐµÐ½Ð´ QA Ð´Ð»Ñ Ð³Ð¾Ð»Ð¾ÑÐ°",
        subtitle: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÑÐ°Ð½ÑÐ°Ð¹Ð¼ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð·Ð°Ð¿ÑÐ¾ÑÑ Ð±ÐµÐ· Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½Ð°.",
        instructions: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÑÐ¾Ñ ÑÐºÑÐ°Ð½, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð²ÐµÑÑÑÑ ÑÐµÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ° Ð¸Ð»Ð¸ ÑÐµÐ°Ð½Ñ ElevenLabs Ñ Ð´ÐµÑÐµÑÐ¼Ð¸Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¼Ð¸ ÑÐµÐºÑÑÐ¾Ð²ÑÐ¼Ð¸ Ð·Ð°Ð¿ÑÐ¾ÑÐ°Ð¼Ð¸. ÐÑÑÐ°Ð²ÑÑÐµ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ ÑÐµÐ°Ð½ÑÐ° Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐµÐºÑÑÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ ÑÐµÐ»Ñ Ð¸Ð»Ð¸ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½ÑÐ¹ ÑÐµÐ°Ð½Ñ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°.",
        configurationTitle: "ÐÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ",
        configuredProvider: "ÐÐ°ÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ",
        qaProvider: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ QA",
        qaStatus: "Ð¡ÑÐ°ÑÑÑ QA",
        targetSession: "Ð¢ÐµÐºÑÑÐ¸Ð¹ ÑÐµÐ»ÐµÐ²Ð¾Ð¹ ÑÐµÐ°Ð½Ñ",
        runtimeSession: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐµÐ°Ð½Ñ ÑÐ°Ð½ÑÐ°Ð¹Ð¼Ð°",
        inputsTitle: "ÐÑÐ¾Ð´Ð½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ",
        sessionIdLabel: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ ID ÑÐµÐ°Ð½ÑÐ°",
        sessionIdPlaceholder: "ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐµÐºÑÑÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ ÑÐµÐ»Ñ",
        initialContextLabel: "ÐÐ°ÑÐ°Ð»ÑÐ½ÑÐ¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
        initialContextPlaceholder: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÐ¹ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ QA-ÑÐµÐ°Ð½ÑÐ°",
        promptLabel: "ÐÐ°Ð¿ÑÐ¾Ñ",
        promptPlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐµÐºÑÑ, ÐºÐ¾ÑÐ¾ÑÑÐ¹ ÑÐ¾ÑÐ¸ÑÐµ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¼Ñ Ð°Ð³ÐµÐ½ÑÑ",
        contextUpdateLabel: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°",
        contextUpdatePlaceholder: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾Ðµ Ð¿Ð¾ÑÐ»ÐµÐ´ÑÑÑÐµÐµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°",
        actionsTitle: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
        sendContext: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
        usesCurrentProvider: "Ð­ÑÐ¾Ñ ÑÑÐµÐ½Ð´ Ð²ÑÐµÐ³Ð´Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð²Ð°ÑÐ¸ ÑÐµÐºÑÑÐ¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¸ ÑÐµÐ°Ð»ÑÐ½ÑÐµ Ð¸Ð½ÑÐµÐ³ÑÐ°ÑÐ¸Ð¸ ÑÐ°Ð½ÑÐ°Ð¹Ð¼Ð°.",
        localModeHint: "ÐÐ»Ñ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ QA ÑÑÐµÐ±ÑÐµÑÑÑ Local voice Ñ ÑÐµÐ¶Ð¸Ð¼Ð¾Ð¼ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐ° Agent.",
        elevenLabsHint: "ÐÐ»Ñ QA ElevenLabs Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ ElevenLabs Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð±ÑÑÑ Ð½Ð°ÑÑÑÐ¾ÐµÐ½, Ð° ÑÐµÐ°Ð½Ñ ÑÐµÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð´Ð¾Ð»Ð¶ÐµÐ½ ÑÑÐ¿ÐµÑÐ½Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ.",
        transcriptTitle: "Ð Ð°ÑÑÐ¸ÑÑÐ¾Ð²ÐºÐ° QA",
        transcriptEmpty: "Ð Ð°ÑÑÐ¸ÑÑÐ¾Ð²ÐºÐ° QA Ð¿Ð¾ÐºÐ° Ð¾ÑÑÑÑÑÑÐ²ÑÐµÑ.",
        activityTitle: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
        activityEmpty: "ÐÐ»Ñ ÑÐµÐºÑÑÐµÐ³Ð¾ QA-ÑÐµÐ°Ð½ÑÐ° Ð¿Ð¾ÐºÐ° Ð½ÐµÑ Ð·Ð°Ð¿Ð¸ÑÐ°Ð½Ð½Ð¾Ð¹ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸.",
      },

    agentInput: {
        keepKeyboard: { label: "ÐÐµ Ð·Ð°ÐºÑÑÐ²Ð°ÑÑ ÐºÐ»Ð°Ð²Ð¸Ð°ÑÑÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸" },
        historyPosition: ({ index, total }: { index: number; total: number }) => `${index} Ð¸Ð· ${total}`,
        sendOptions: {
            title: "ÐÐ°ÑÐ¸Ð°Ð½ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸",
            sendAndStartAnother: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¸ Ð½Ð°ÑÐ°ÑÑ ÐµÑÑ Ð¾Ð´Ð½Ñ",
            sendAndOpen: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¸ Ð¾ÑÐºÑÑÑÑ ÑÐµÑÑÐ¸Ñ",
            queue: "Ð Ð¾ÑÐµÑÐµÐ´Ñ",
            hint: "Ð£Ð´ÐµÑÐ¶Ð¸Ð²Ð°Ð¹ÑÐµ, ÑÑÐ¾Ð±Ñ Ð²ÑÐ±ÑÐ°ÑÑ ÑÐ¿Ð¾ÑÐ¾Ð± Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸",
        },
        chipPicker: {
            selectedOptionAccessibilityLabel: ({ option }: { option: string }) => `${option}. ÐÑÐ±ÑÐ°Ð½Ð¾.`,
        },
        suggestionGroups: {
            files: 'Ð¤Ð°Ð¹Ð»Ñ',
            plugins: 'ÐÐ»Ð°Ð³Ð¸Ð½Ñ',
            sessions: 'Ð¡ÐµÑÑÐ¸Ð¸',
            skills: 'ÐÐ°Ð²ÑÐºÐ¸',
            commands: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ñ',
        },
        nonSteerableSend: {
            title: 'ÐÐ³ÐµÐ½Ñ Ð·Ð°Ð½ÑÑ',
            modeChangeMessage: 'ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ ÑÐµÐ¶Ð¸Ð¼Ð° ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ðº Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÐµÐ¼ÑÑÑ ÑÐ¾Ð´Ñ.',
            providerConfigMessage: 'ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ ÑÑÐ¾Ð¹ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½ÐµÐ»ÑÐ·Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ðº Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÐµÐ¼ÑÑÑ ÑÐ¾Ð´Ñ.',
            specialCommandMessage: 'Ð­ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð½ÐµÐ»ÑÐ·Ñ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÑ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ ÑÐ¾Ð´Ð°.',
            interruptAndSend: 'ÐÑÐµÑÐ²Ð°ÑÑ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ',
            applySettingAndSteer: 'ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð¸ Ð½Ð°Ð¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ',
            applyNamedSettingAndSteer: ({ setting, value }: { setting: string; value: string }) => `ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ${setting} â ${value} Ð¸ Ð½Ð°Ð¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ`,
            steerWithoutApplying: 'ÐÐ°Ð¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°Ñ Ð±ÐµÐ· Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ (Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑÑ ÑÐ¾ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¼ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÐµÐ¼)',
            queueForAfterTurn: 'Ð Ð¾ÑÐµÑÐµÐ´Ñ Ð¿Ð¾ÑÐ»Ðµ ÑÐ¾Ð´Ð°',
        },
      dropToAttach: "ÐÐµÑÐµÑÐ°ÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¸ÐºÑÐµÐ¿Ð¸ÑÑ ÑÐ°Ð¹Ð»Ñ",
      providerUsage: {
        title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
        titleForProvider: ({ provider }: { provider: string }) => `ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ ${provider}`,
        activeAccount: ({ account }: { account: string }) => `ÐÐºÐºÐ°ÑÐ½Ñ: ${account}`,
        accessibilityLabel: ({ value }: { value: string }) =>
          `ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°: ${value}`,
        remaining: ({ percent }: { percent: string }) => `Ð¾ÑÑÐ°Ð»Ð¾ÑÑ ${percent}`,
        remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
          `Ð¾ÑÑÐ°Ð»Ð¾ÑÑ ${percent} Â· ÑÐ±ÑÐ¾Ñ ÑÐµÑÐµÐ· ${reset}`,
        usedCount: ({ used, limit }: { used: string; limit: string }) =>
          `${used}/${limit} Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¾`,
        duration: {
          now: "ÑÐµÐ¹ÑÐ°Ñ",
          outdated: "ÑÑÑÐ°ÑÐµÐ»Ð¾",
          daysHours: ({ days, hours }: { days: number; hours: number }) =>
            `${days}Ð´ ${hours}Ñ`,
          hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
            `${hours}Ñ ${minutes}Ð¼`,
          hours: ({ hours }: { hours: number }) => `${hours}Ñ`,
          minutes: ({ minutes }: { minutes: number }) => `${minutes}Ð¼`,
        },
      },
      usageOverflow: {
        accessibilityLabel: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÑÐºÑÑÑÑÐµ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸",
      },
      envVars: {
        title: "ÐÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
        titleWithCount: ({ count }: { count: number }) =>
          `ÐÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ (${count})`,
      },
    resumeChip: {
      withId: ({ title, id }: { title: string; id: string }) =>
        `${title}: ${id}`,
      withIdTruncated: ({
        title,
        prefix,
        suffix,
      }: {
        title: string;
        prefix: string;
        suffix: string;
      }) => `${title}: ${prefix}â¦${suffix}`,
    },
    permissionMode: {
      title: "Ð ÐÐÐÐ Ð ÐÐÐ ÐÐ¨ÐÐÐÐ",
      effectiveLabel: ({ label }: { label: string }) => `Ð­ÑÑÐµÐºÑÐ¸Ð²Ð½Ð¾: ${label}`,
      nativeModeOverrides: ({ mode }: { mode: string }) => `Ð ÐµÐ¶Ð¸Ð¼ Ð°Ð³ÐµÐ½ÑÐ° ${mode} Ð¸Ð¼ÐµÐµÑ Ð¿ÑÐ¸Ð¾ÑÐ¸ÑÐµÑ Ð½Ð°Ð´ ÑÑÐ¾Ð¹ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¾Ð¹ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹. Ð¡Ð±ÑÐ¾ÑÑÑÐµ Ð²ÑÐ±Ð¾Ñ ÑÐµÐ¶Ð¸Ð¼Ð°, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹.`,
            usePermissionSetting: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹',
      default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      readOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
      acceptEdits: "ÐÑÐ¸Ð½Ð¸Ð¼Ð°ÑÑ Ð¿ÑÐ°Ð²ÐºÐ¸",
      safeYolo: "ÐÐ²ÑÐ¾",
      yolo: "YOLO",
      plan: "Ð ÐµÐ¶Ð¸Ð¼ Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ",
      bypassPermissions: "YOLO ÑÐµÐ¶Ð¸Ð¼",
      badgeAccept: "ÐÑÐ¸Ð½ÑÑÑ",
      badgePlan: "ÐÐ»Ð°Ð½",
      badgeReadOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
      badgeSafeYolo: "ÐÐ²ÑÐ¾",
      badgeYolo: "YOLO",
      badgeAcceptAllEdits: "ÐÑÐ¸Ð½Ð¸Ð¼Ð°ÑÑ Ð²ÑÐµ Ð¿ÑÐ°Ð²ÐºÐ¸",
      badgeBypassAllPermissions: "ÐÐ±ÑÐ¾Ð´ Ð²ÑÐµÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
      badgePlanMode: "Ð ÐµÐ¶Ð¸Ð¼ Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ",
    },
    agent: {
      claude: "Claude",
      codex: "Codex",
      opencode: "OpenCode",
      gemini: "Gemini",
      auggie: "Auggie",
      qwen: "Qwen Code",
      kimi: "Kimi",
      kilo: "Kilo",
      kiro: "Kiro",
      devin: "Devin",
      agy: 'Antigravity',
      fx: "FX",
      droid: "Factory Droid",
      codebuddy: "CodeBuddy",
      customAcp: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ ÐÐÐ",
      pi: "Pi",
      copilot: "Copilot",
      cursor: "Cursor",
      grok: "Grok",
    },
    auggieIndexingChip: {
      on: "ÐÐ½Ð´ÐµÐºÑÐ°ÑÐ¸Ñ Ð²ÐºÐ»ÑÑÐµÐ½Ð°",
      off: "ÐÐ½Ð´ÐµÐºÑÐ°ÑÐ¸Ñ Ð²ÑÐºÐ»ÑÑÐµÐ½Ð°",
    },
      model: {
        title: "ÐÐÐÐÐÐ¬",
        useCliSettings: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ CLI",
        configureInCli: "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ CLI",
        running: ({ model }: { model: string }) => `Ð¡ÐµÐ¹ÑÐ°Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ: ${model}`,
        lastUsed: ({ model }: { model: string }) => `ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð½Ð°Ñ: ${model}`,
        lastReported: ({ model }: { model: string }) => `ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ ÑÐ¾Ð¾Ð±ÑÑÐ½Ð½Ð°Ñ: ${model}`,
        applyTimingNextMessage: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑÑ ÑÐ¾ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
        applyTimingNewSession: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑÑ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        selectedForResume: "ÐÑÐ±ÑÐ°Ð½Ð½Ð°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð±ÑÐ´ÐµÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
        extendedContextToggleLabel: 'ÐÐ¾Ð½ÑÐµÐºÑÑ 1M',
        extendedContextToggleDescription: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ°ÑÑÐ¸ÑÐµÐ½Ð½Ð¾Ðµ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ Ð² 1 Ð¼Ð»Ð½ ÑÐ¾ÐºÐµÐ½Ð¾Ð² Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¼Ð¾Ð´ÐµÐ»Ð¸.',
        extendedContextLabel: ({ model }: { model: string }) => `${model} (1M)`,
        customDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ID Ð¼Ð¾Ð´ÐµÐ»Ð¸, ÐºÐ¾ÑÐ¾ÑÐ¾Ð³Ð¾ Ð½ÐµÑ Ð² ÑÐ¿Ð¸ÑÐºÐµ.",
        customPromptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ID Ð¼Ð¾Ð´ÐµÐ»Ð¸",
        customPlaceholder: "Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ: claude-3.5-sonnet",
      },
    codexPermissionMode: {
      title: "Ð ÐÐÐÐ Ð ÐÐÐ ÐÐ¨ÐÐÐÐ",
      default: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ CLI",
      plan: "Ð ÐµÐ¶Ð¸Ð¼ Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ",
      readOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
      safeYolo: "ÐÐ²ÑÐ¾",
      yolo: "YOLO",
      badgePlan: "ÐÐ»Ð°Ð½",
      badgeReadOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
      badgeSafeYolo: "ÐÐ²ÑÐ¾",
      badgeYolo: "YOLO",
    },
    codexModel: {
      title: "ÐÐÐÐÐÐ¬ CODEX",
      gpt5CodexLow: "gpt-5-codex Ð½Ð¸Ð·ÐºÐ¸Ð¹",
      gpt5CodexMedium: "gpt-5-codex ÑÑÐµÐ´Ð½Ð¸Ð¹",
      gpt5CodexHigh: "gpt-5-codex Ð²ÑÑÐ¾ÐºÐ¸Ð¹",
      gpt5Minimal: "GPT-5 ÐÐ¸Ð½Ð¸Ð¼Ð°Ð»ÑÐ½ÑÐ¹",
      gpt5Low: "GPT-5 ÐÐ¸Ð·ÐºÐ¸Ð¹",
      gpt5Medium: "GPT-5 Ð¡ÑÐµÐ´Ð½Ð¸Ð¹",
      gpt5High: "GPT-5 ÐÑÑÐ¾ÐºÐ¸Ð¹",
    },
    geminiPermissionMode: {
      title: "Ð ÐÐÐÐ Ð ÐÐÐ ÐÐ¨ÐÐÐÐ",
      default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      readOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
      safeYolo: "ÐÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐ¹ YOLO",
      yolo: "YOLO",
      badgeReadOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
      badgeSafeYolo: "ÐÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐ¹ YOLO",
      badgeYolo: "YOLO",
    },
    geminiModel: {
      title: "ÐÐÐÐÐÐ¬ GEMINI",
      gemini25Pro: {
        label: "Gemini 2.5 Pro",
        description: "Ð¡Ð°Ð¼Ð°Ñ Ð¼Ð¾ÑÐ½Ð°Ñ",
      },
      gemini25Flash: {
        label: "Gemini 2.5 Flash",
        description: "ÐÑÑÑÑÐ¾ Ð¸ ÑÑÑÐµÐºÑÐ¸Ð²Ð½Ð¾",
      },
      gemini25FlashLite: {
        label: "Gemini 2.5 Flash Lite",
        description: "Ð¡Ð°Ð¼Ð°Ñ Ð±ÑÑÑÑÐ°Ñ",
      },
    },
    context: {
      remaining: ({ percent }: { percent: number }) => `ÐÑÑÐ°Ð»Ð¾ÑÑ ${percent}%`,
      badgeLabel: "ÐÐ¾Ð½ÑÐµÐºÑÑ",
      windowTitle: "ÐÐºÐ½Ð¾ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°",
      usedDetail: ({
        percent,
        used,
        total,
      }: {
        percent: string;
        used: string;
        total: string;
      }) => `${percent} â¢ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¾ ${used}/${total} ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°`,
      description: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ ÑÐ¿Ð»Ð¾ÑÐ½ÑÐµÑ ÐºÐ¾Ð½ÑÐµÐºÑÑ, ÐºÐ¾Ð³Ð´Ð° ÑÑÐ¾ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾.",
    },
    suggestion: {
      fileLabel: "Ð¤ÐÐÐ",
      folderLabel: "ÐÐÐÐÐ",
    },
    mode: {
      sectionTitle: "Ð ÐµÐ¶Ð¸Ð¼",
      badge: ({ name }: { name: string }) => `Ð ÐµÐ¶Ð¸Ð¼: ${name}`,
      badgePending: ({ name }: { name: string }) => `Ð ÐµÐ¶Ð¸Ð¼: ${name} (Ð¾Ð¶Ð¸Ð´Ð°ÐµÑ)`,
      refreshModesA11y: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÐ¶Ð¸Ð¼Ñ",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `ÐÐ¶Ð¸Ð´Ð°ÐµÑ: Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ñ ${from} Ð½Ð° ${to}`,
      currentMode: ({ name }: { name: string }) => `Ð¢ÐµÐºÑÑÐ¸Ð¹: ${name}`,
      loadingModes: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° ÑÐµÐ¶Ð¸Ð¼Ð¾Ð²â¦",
      refreshingModes: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÐ¶Ð¸Ð¼Ð¾Ð²â¦",
      useDefaultModeHint: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐµÐ¶Ð¸Ð¼ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°.",
      startIn: ({ name }: { name: string }) => `ÐÐ°Ð¿ÑÑÐº Ð²: ${name}`,
      build: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ",
      buildDescription: "ÐÐ¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      plan: "ÐÐ»Ð°Ð½",
      planDescription: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð¿Ð¾Ð´ÑÐ¼Ð°ÑÑ",
    },
    acp: {
      modeSectionTitle: "Ð ÐµÐ¶Ð¸Ð¼",
      refreshModesA11y: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÐ¶Ð¸Ð¼Ñ",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `ÐÐ¶Ð¸Ð´Ð°ÐµÑ: Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ñ ${from} Ð½Ð° ${to}`,
      currentMode: ({ name }: { name: string }) => `Ð¢ÐµÐºÑÑÐ¸Ð¹: ${name}`,
      loadingModes: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° ÑÐµÐ¶Ð¸Ð¼Ð¾Ð²â¦",
      refreshingModes: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÐ¶Ð¸Ð¼Ð¾Ð²â¦",
      useDefaultModeHint: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐµÐ¶Ð¸Ð¼ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°.",
      startIn: ({ name }: { name: string }) => `ÐÐ°Ð¿ÑÑÐº Ð²: ${name}`,
      optionsSectionTitle: "ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ",
      currentValue: ({ value }: { value: string }) => `Ð¢ÐµÐºÑÑÐ¸Ð¹: ${value}`,
      optionOverriddenBy: ({ name }: { name: string }) => `ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¾: ${name}`,
      pendingValue: ({
        current,
        requested,
      }: {
        current: string;
        requested: string;
      }) => `ÐÐ¶Ð¸Ð´Ð°ÐµÑ: ${current} â ${requested}`,
    },
    actionMenu: {
      title: "ÐÐÐÐ¡Ð¢ÐÐÐ¯",
      files: "Ð¤Ð°Ð¹Ð»Ñ",
      stop: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
    },
    noMachinesAvailable: "ÐÐµÑ Ð¼Ð°ÑÐ¸Ð½",
  },

  machineLauncher: {
    showLess: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð¼ÐµÐ½ÑÑÐµ",
    showAll: ({ count }: { count: number }) =>
      `ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð²ÑÐµ (${count} ${plural({ count, one: "Ð¿ÑÑÑ", few: "Ð¿ÑÑÐ¸", many: "Ð¿ÑÑÐµÐ¹" })})`,
    enterCustomPath: "ÐÐ²ÐµÑÑÐ¸ ÑÐ²Ð¾Ð¹ Ð¿ÑÑÑ",
    offlineUnableToSpawn: "ÐÐµÐ²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ ÑÐ¾Ð·Ð´Ð°ÑÑ ÑÐµÑÑÐ¸Ñ, Ð¼Ð°ÑÐ¸Ð½Ð° offline",
  },

  sidebar: {
    sessionsTitle: "Happier",
  },

  toolView: {
    open: "ÐÑÐºÑÑÑÑ Ð´ÐµÑÐ°Ð»Ð¸",
    expand: "Ð Ð°Ð·Ð²ÐµÑÐ½ÑÑÑ/ÑÐ²ÐµÑÐ½ÑÑÑ",
    input: "ÐÑÐ¾Ð´Ð½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ",
    output: "Ð ÐµÐ·ÑÐ»ÑÑÐ°Ñ",
    payloadTruncated: "ÐÐ¾Ð»ÑÑÐ°Ñ Ð½Ð°Ð³ÑÑÐ·ÐºÐ° Ð¾Ð±ÑÐµÐ·Ð°Ð½Ð° Ð´Ð»Ñ Ð¿ÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð¸ÑÐµÐ»ÑÐ½Ð¾ÑÑÐ¸.",
    showFullPayload: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð¿Ð¾Ð»Ð½ÑÑ Ð½Ð°Ð³ÑÑÐ·ÐºÑ",
    showLessPayload: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð¼ÐµÐ½ÑÑÐµ",
  },

  tools: {
    common: {
      more: ({ count }: { count: number }) => `+${count} ÐµÑÑ`,
      elapsedSeconds: ({ seconds }: { seconds: string }) => `${seconds}Ñ`,
      unknownToolTitle: "ÐÐ½ÑÑÑÑÐ¼ÐµÐ½Ñ",
    },
    taskOutputView: {
      waitingForTask: "ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ ÑÐ¾Ð½Ð¾Ð²Ð¾Ð¹ Ð·Ð°Ð´Ð°ÑÐ¸.",
    },
    taskStopView: {
      stoppedCommandLabel: "ÐÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½Ð°Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°",
    },
    bashView: {
      backgroundNotice: "ÐÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾ Ð² ÑÐ¾Ð½Ð¾Ð²ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼ â ÑÑÐ¾Ñ ÑÐ°Ð³ Ð½Ðµ Ð¶Ð´ÑÑ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ.",
      commandDiffTitle: "Ð¡ÑÑÐ°Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°",
      commandDiffHint:
        "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ ÑÐºÑÑÐ²Ð°ÐµÑ ÐºÐ¾ÑÐ¾ÑÐºÐ¸Ð¹ Ð¿ÑÐµÑÐ¸ÐºÑ Ð¾ÑÐ¸ÑÑÐºÐ¸ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ, ÑÑÐ¾Ð±Ñ ÐµÐ³Ð¾ Ð±ÑÐ»Ð¾ Ð»ÐµÐ³ÑÐµ ÑÐ¸ÑÐ°ÑÑ. ÐÐ¾Ð»Ð½Ð°Ñ ÑÑÑÐ°Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð° Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð° Ð½Ð¸Ð¶Ðµ.",
    },
    webFetch: {
      httpStatus: ({ status }: { status: number }) => `HTTP ${status}`,
    },
    codeSearch: {
      aggregateMatchUnavailable: '1 ÑÐ¾Ð²Ð¿Ð°Ð´ÐµÐ½Ð¸Ðµ; Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸ Ð½Ðµ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ñ.',
      aggregateMatchesUnavailable: ({ count }: { count: number }) => `${count} ÑÐ¾Ð²Ð¿Ð°Ð´ÐµÐ½Ð¸Ð¹; Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸ Ð½Ðµ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ñ.`,
      aggregateFilesUnavailable: ({ count }: { count: number }) => `${count} ÑÐ°Ð¹Ð»Ð¾Ð²; Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸ Ð½Ðµ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ñ.`,
      detailsUnavailable: "ÐÐ¾Ð¸ÑÐº Ð·Ð°Ð²ÐµÑÑÑÐ½; Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸ Ð½Ðµ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ñ.",
      truncated: "Ð ÐµÐ·ÑÐ»ÑÑÐ°ÑÑ Ð¼Ð¾Ð³ÑÑ Ð±ÑÑÑ ÑÐ¾ÐºÑÐ°ÑÐµÐ½Ñ.",
    },
    fullView: {
      description: "ÐÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ",
      inputParams: "ÐÑÐ¾Ð´Ð½ÑÐµ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ",
      output: "Ð ÐµÐ·ÑÐ»ÑÑÐ°Ñ",
      error: "ÐÑÐ¸Ð±ÐºÐ°",
      completed: "ÐÐ½ÑÑÑÑÐ¼ÐµÐ½Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½ ÑÑÐ¿ÐµÑÐ½Ð¾",
      noOutput: "Ð ÐµÐ·ÑÐ»ÑÑÐ°Ñ Ð½Ðµ Ð¿Ð¾Ð»ÑÑÐµÐ½",
      running: "ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ...",
      debug: "ÐÑÐ»Ð°Ð´ÐºÐ°",
      show: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ",
      hide: "Ð¡ÐºÑÑÑÑ",
      rawJsonDevMode: "ÐÑÑÐ¾Ð´Ð½ÑÐ¹ JSON (ÑÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ°)",
    },
    agentTeamView: {
      team: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð°",
      member: "Ð£ÑÐ°ÑÑÐ½Ð¸Ðº",
      type: "Ð¢Ð¸Ð¿",
      content: "Ð¡Ð¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ",
      status: "Ð¡ÑÐ°ÑÑÑ",
      description: "ÐÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ",
    },
    subAgentRunView: {
      planTitle: "ÐÐ»Ð°Ð½",
      delegateTitle: "ÐÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
      reviewDigestTitle: "Ð¡Ð²Ð¾Ð´ÐºÐ° ÑÐµÐ²ÑÑ",
    },
  workflowActivityView: {
      untitled: "Ð Ð°Ð±Ð¾ÑÐ¸Ð¹ Ð¿ÑÐ¾ÑÐµÑÑ",
      loading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°â¦",
      unavailable: "Ð¡Ð²ÐµÐ´ÐµÐ½Ð¸Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ",
      noDetail: "ÐÐ¾Ð»ÑÑÐµ Ð½ÐµÑ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ð¹",
      statusActive: "ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ",
      statusComplete: "ÐÐ°Ð²ÐµÑÑÐµÐ½Ð¾",
      statusFailed: "ÐÑÐ¸Ð±ÐºÐ°",
      statusStopped: "ÐÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      statusInterrupted: "ÐÑÐµÑÐ²Ð°Ð½Ð¾",
      statusBlocked: "ÐÐ°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾",
      statusCancelled: "ÐÑÐ¼ÐµÐ½ÐµÐ½Ð¾",
      statusUnknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
      phaseUntitled: "Ð­ÑÐ°Ð¿",
      phaseActivity: "ÐÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
      phaseComplete: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¾`,
      phaseActive: ({ count }: { count: number }) => `${count} Ð°ÐºÑÐ¸Ð²Ð½Ð¾`,
      phaseFailed: ({ count }: { count: number }) => `${count} Ñ Ð¾ÑÐ¸Ð±ÐºÐ¾Ð¹`,
      phaseBlocked: ({ count }: { count: number }) => `${count} Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾`,
      phasePending: ({ count }: { count: number }) => `${count} Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸`,
      phaseSummary: ({ index, total, complete, agents }: { index: number; total: number; complete: number; agents: number }) => `Ð­ÑÐ°Ð¿ ${index} Ð¸Ð· ${total} Â· ${complete}/${agents} Ð°Ð³ÐµÐ½ÑÐ¾Ð²`,
      agentFraction: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} Ð°Ð³ÐµÐ½ÑÐ¾Ð²`,
      agentsCount: ({ count }: { count: number }) => `${count} Ð°Ð³ÐµÐ½ÑÐ¾Ð²`,
      tokens: ({ tokens }: { tokens: string }) => `${tokens} ÑÐ¾ÐºÐµÐ½Ð¾Ð²`,
      toolCalls: ({ count }: { count: number }) => `${count} Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²`,
      showMore: ({ count }: { count: number }) => `ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ${count}`,
      detailShowMore: 'ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð±Ð¾Ð»ÑÑÐµ',
      detailShowLess: 'ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð¼ÐµÐ½ÑÑÐµ',
  },
    changeTitleView: {
      titleLabel: "ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº",
    },
    enterPlanMode: {
      title: "ÐÐºÐ»ÑÑÐµÐ½ ÑÐµÐ¶Ð¸Ð¼ Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ",
      body:
        "Ð¢ÐµÐ¿ÐµÑÑ Ð°Ð³ÐµÐ½Ñ ÑÐ½Ð°ÑÐ°Ð»Ð° Ð±ÑÐ´ÐµÑ Ð¿ÑÐµÐ´Ð»Ð°Ð³Ð°ÑÑ ÑÑÑÑÐºÑÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð¿Ð»Ð°Ð½ Ð¿ÐµÑÐµÐ´ ÑÐµÐ¼, ÐºÐ°Ðº Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ. ÐÐ¾Ð³Ð´Ð° Ð±ÑÐ´ÐµÑÐµ Ð³Ð¾ÑÐ¾Ð²Ñ, Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ Ð²ÑÐ¹ÑÐ¸ Ð¸Ð· ÑÐµÐ¶Ð¸Ð¼Ð° Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ Ð¸Ð»Ð¸ Ð·Ð°Ð¿ÑÐ¾ÑÐ¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ.",
    },
    structuredResult: {
      exit: "ÐÐ¾Ð´ Ð²ÑÑÐ¾Ð´Ð°",
      stdout: "Ð¡ÑÐ°Ð½Ð´Ð°ÑÑÐ½ÑÐ¹ Ð²ÑÐ²Ð¾Ð´",
      stderr: "Ð¡ÑÐ°Ð½Ð´Ð°ÑÑÐ½Ð°Ñ Ð¾ÑÐ¸Ð±ÐºÐ°",
      diff: "Ð Ð°Ð·Ð»Ð¸ÑÐ¸Ñ",
      result: "Ð ÐµÐ·ÑÐ»ÑÑÐ°Ñ",
      items: "Ð­Ð»ÐµÐ¼ÐµÐ½ÑÑ",
      more: ({ count }: { count: number }) => `+${count} ÐµÑÑ`,
    },
    taskLikeSummary: {
      createTaskWithSubject: ({ subject }: { subject: string }) => `Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ°: ${subject}`,
      createTask: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ°",
      listTasks: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ¾Ð²",
      updateTaskWithIdStatus: ({ id, status }: { id: string; status: string }) => `ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ° ${id} â ${status}`,
      updateTaskWithId: ({ id }: { id: string }) => `ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ° ${id}`,
      updateTask: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ±Ð°Ð³ÐµÐ½ÑÐ°",
    },
    taskView: {
      moreTools: ({ count }: { count: number }) => `+${count} ÐµÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²`,
    },
    workspaceIndexingPermission: {
      defaultTitle: "ÐÐ½Ð´ÐµÐºÑÐ°ÑÐ¸Ñ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð°",
      description:
        "ÐÐ½Ð´ÐµÐºÑÐ°ÑÐ¸Ñ Ð¿Ð¾Ð¼Ð¾Ð³Ð°ÐµÑ Ð°Ð³ÐµÐ½ÑÑ Ð±ÑÑÑÑÐµÐµ Ð¸ÑÐºÐ°ÑÑ Ð¿Ð¾ Ð²Ð°ÑÐµÐ¼Ñ ÐºÐ¾Ð´Ñ Ð¸ Ð´Ð°Ð²Ð°ÑÑ Ð±Ð¾Ð»ÐµÐµ ÑÐ¾ÑÐ½ÑÐµ Ð¾ÑÐ²ÐµÑÑ. ÐÐ½Ð° Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐ¾ÑÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð¹Ð»Ñ Ð² ÑÐ°Ð±Ð¾ÑÐµÐ¼ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ðµ.",
      optionFallback: "ÐÐ°ÑÐ¸Ð°Ð½Ñ",
      chooseOptionHint: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð²Ð°ÑÐ¸Ð°Ð½Ñ Ð½Ð¸Ð¶Ðµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.",
    },
    acpHistoryImport: {
      title: "ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¸?",
      defaultNote:
        "Ð­ÑÐ° Ð¸ÑÑÐ¾ÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÐ»Ð¸ÑÐ°ÐµÑÑÑ Ð¾Ñ ÑÐ¾Ð³Ð¾, ÑÑÐ¾ ÑÐ¶Ðµ ÐµÑÑÑ Ð² Happier. ÐÐ¼Ð¿Ð¾ÑÑ Ð¼Ð¾Ð¶ÐµÑ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð´ÑÐ±Ð»Ð¸ÐºÐ°ÑÑ.",
      counts: {
        local: ({ count }: { count: number }) => `ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð¾: ${count}`,
        remote: ({ count }: { count: number }) => `Ð£Ð´Ð°Ð»ÑÐ½Ð½Ð¾: ${count}`,
      },
      preview: {
        localTail: "ÐÐ¾ÐºÐ°Ð»ÑÐ½Ð¾ (ÑÐ²Ð¾ÑÑ)",
        remoteTail: "Ð£Ð´Ð°Ð»ÑÐ½Ð½Ð¾ (ÑÐ²Ð¾ÑÑ)",
        unknownRole: "Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
      },
      actions: {
        import: "ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
        skip: "ÐÑÐ¾Ð¿ÑÑÑÐ¸ÑÑ",
      },
    },
    multiEdit: {
      editNumber: ({ index, total }: { index: number; total: number }) =>
        `ÐÑÐ°Ð²ÐºÐ° ${index} Ð¸Ð· ${total}`,
      replaceAll: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ Ð²ÑÐµ",
      summaryEdits: ({ count }: { count: number }) =>
        `${count} ${plural({ count, one: "Ð¿ÑÐ°Ð²ÐºÐ°", few: "Ð¿ÑÐ°Ð²ÐºÐ¸", many: "Ð¿ÑÐ°Ð²Ð¾Ðº" })}`,
    },
    subAgentTitle: ({ label }: { label: string }) => `${label} ÐÐ³ÐµÐ½Ñ`,
    names: {
      task: "ÐÐ°Ð´Ð°ÑÐ°",
      subAgent: "Ð¡ÑÐ±Ð°Ð³ÐµÐ½Ñ",
      terminal: "Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð»",
      searchFiles: "ÐÐ¾Ð¸ÑÐº ÑÐ°Ð¹Ð»Ð¾Ð²",
      search: "ÐÐ¾Ð¸ÑÐº",
      searchContent: "ÐÐ¾Ð¸ÑÐº ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ð³Ð¾",
      listFiles: "Ð¡Ð¿Ð¸ÑÐ¾Ðº ÑÐ°Ð¹Ð»Ð¾Ð²",
      planProposal: "ÐÑÐµÐ´Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð¿Ð»Ð°Ð½Ð°",
      readFile: "Ð§ÑÐµÐ½Ð¸Ðµ ÑÐ°Ð¹Ð»Ð°",
      editFile: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÑÐ°Ð¹Ð»Ð°",
      writeFile: "ÐÐ°Ð¿Ð¸ÑÑ ÑÐ°Ð¹Ð»Ð°",
      fetchUrl: "ÐÐ¾Ð»ÑÑÐµÐ½Ð¸Ðµ URL",
      readNotebook: "Ð§ÑÐµÐ½Ð¸Ðµ Ð±Ð»Ð¾ÐºÐ½Ð¾ÑÐ°",
      editNotebook: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð±Ð»Ð¾ÐºÐ½Ð¾ÑÐ°",
      todoList: "Ð¡Ð¿Ð¸ÑÐ¾Ðº Ð·Ð°Ð´Ð°Ñ",
      webSearch: "ÐÐµÐ±-Ð¿Ð¾Ð¸ÑÐº",
      reasoning: "Ð Ð°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ðµ",
      applyChanges: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ°Ð¹Ð»",
      viewDiff: "ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð² ÑÐ°Ð¹Ð»Ðµ",
      turnDiff: "ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð·Ð° ÑÐ¾Ð´",
      question: "ÐÐ¾Ð¿ÑÐ¾Ñ",
      changeTitle: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº",
      switchMode: "Ð¡Ð¼ÐµÐ½Ð¸ÑÑ ÑÐµÐ¶Ð¸Ð¼",
      taskOutput: "ÐÑÐ²Ð¾Ð´ Ð·Ð°Ð´Ð°ÑÐ¸",
      taskStop: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð°Ð´Ð°ÑÑ",
    },
    geminiExecute: {
      cwd: ({ cwd }: { cwd: string }) => `ð ${cwd}`,
    },
    desc: {
      terminalCmd: ({ cmd }: { cmd: string }) => `Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð»(ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°: ${cmd})`,
      searchPattern: ({ pattern }: { pattern: string }) =>
        `ÐÐ¾Ð¸ÑÐº(ÑÐ°Ð±Ð»Ð¾Ð½: ${pattern})`,
      searchPath: ({ basename }: { basename: string }) =>
        `ÐÐ¾Ð¸ÑÐº(Ð¿ÑÑÑ: ${basename})`,
      fetchUrlHost: ({ host }: { host: string }) =>
        `ÐÐ¾Ð»ÑÑÐµÐ½Ð¸Ðµ URL(Ð°Ð´ÑÐµÑ: ${host})`,
      editNotebookMode: ({ path, mode }: { path: string; mode: string }) =>
        `Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð±Ð»Ð¾ÐºÐ½Ð¾ÑÐ°(ÑÐ°Ð¹Ð»: ${path}, ÑÐµÐ¶Ð¸Ð¼: ${mode})`,
      todoListCount: ({ count }: { count: number }) =>
        `Ð¡Ð¿Ð¸ÑÐ¾Ðº Ð·Ð°Ð´Ð°Ñ(ÐºÐ¾Ð»Ð¸ÑÐµÑÑÐ²Ð¾: ${count})`,
      webSearchQuery: ({ query }: { query: string }) =>
        `ÐÐµÐ±-Ð¿Ð¾Ð¸ÑÐº(Ð·Ð°Ð¿ÑÐ¾Ñ: ${query})`,
      grepPattern: ({ pattern }: { pattern: string }) =>
        `grep(ÑÐ°Ð±Ð»Ð¾Ð½: ${pattern})`,
      multiEditEdits: ({ path, count }: { path: string; count: number }) =>
        `${path} (${count} ${plural({ count, one: "Ð¿ÑÐ°Ð²ÐºÐ°", few: "Ð¿ÑÐ°Ð²ÐºÐ¸", many: "Ð¿ÑÐ°Ð²Ð¾Ðº" })})`,
      readingFile: ({ file }: { file: string }) => `Ð§ÑÐµÐ½Ð¸Ðµ ${file}`,
      writingFile: ({ file }: { file: string }) => `ÐÐ°Ð¿Ð¸ÑÑ ${file}`,
      modifyingFile: ({ file }: { file: string }) => `ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ ${file}`,
      modifyingFiles: ({ count }: { count: number }) =>
        `ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ ${count} ${plural({ count, one: "ÑÐ°Ð¹Ð»Ð°", few: "ÑÐ°Ð¹Ð»Ð¾Ð²", many: "ÑÐ°Ð¹Ð»Ð¾Ð²" })}`,
      modifyingMultipleFiles: ({
        file,
        count,
      }: {
        file: string;
        count: number;
      }) => `${file} Ð¸ ÐµÑÑ ${count}`,
      showingDiff: "ÐÐ¾ÐºÐ°Ð· Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹",
      turnDiffRecap: "Ð¡Ð²Ð¾Ð´ÐºÐ° Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹ Ð·Ð° ÑÑÐ¾Ñ ÑÐ¾Ð´",
    },
    askUserQuestion: {
        submit: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¾ÑÐ²ÐµÑ",
        dismiss: 'ÐÐ°ÐºÑÑÑÑ Ð²Ð¾Ð¿ÑÐ¾Ñ',
        dismissed: 'ÐÐ¾Ð¿ÑÐ¾Ñ Ð·Ð°ÐºÑÑÑ',
        submissionFailures: {
            unconfirmed: "Happier Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ Ð²Ð°Ñ Ð¾ÑÐ²ÐµÑ. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¸Ð»Ð¸ Ð¾ÑÐºÑÐ¾Ð¹ÑÐµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Claude, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ ÐµÐ³Ð¾.",
            update: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier CLI Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
            reconnect: "ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ÑÑÐ¾Ñ ÑÐµÐ°Ð½Ñ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
            retry: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¸Ð½ÑÑÑ Ð¾ÑÐ²ÐµÑ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ ÐµÐ³Ð¾ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        },
      claudeDialogNotice: {
        header: "ÐÐ¸Ð°Ð»Ð¾Ð³ Claude",
        question: "Claude Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑ Ð´Ð¸Ð°Ð»Ð¾Ð³. ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð», ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ ÐµÐ³Ð¾ Ð¸ Ð²ÑÐ±ÑÐ°ÑÑ, ÐºÐ°Ðº Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.",
        openTerminal: "ÐÑÐºÑÑÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»",
        description: "ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð´Ð¸Ð°Ð»Ð¾Ð³ Ð¸ Ð¾ÑÐ²ÐµÑÑÑÐµ Ð½Ð° Ð½ÐµÐ³Ð¾ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ Claude.",
      },
      multipleQuestions: ({ count }: { count: number }) =>
        `${count} ${plural({ count, one: "Ð²Ð¾Ð¿ÑÐ¾Ñ", few: "Ð²Ð¾Ð¿ÑÐ¾ÑÐ°", many: "Ð²Ð¾Ð¿ÑÐ¾ÑÐ¾Ð²" })}`,
      other: "ÐÑÑÐ³Ð¾Ðµ",
      otherDescription: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ²Ð¾Ð¹ Ð¾ÑÐ²ÐµÑ",
      otherPlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð²Ð°Ñ Ð¾ÑÐ²ÐµÑ...",
    },
    exitPlanMode: {
    selectionLimit: ({ count }: { count: number }) => `ÐÐ¾Ð¶Ð½Ð¾ Ð²ÑÐ±ÑÐ°ÑÑ Ð´Ð¾ ${count} Ð¾ÑÐ²ÐµÑÐ¾Ð². Ð¡Ð½Ð¸Ð¼Ð¸ÑÐµ Ð¾Ð´Ð¸Ð½ Ð²ÑÐ±Ð¾Ñ, ÑÑÐ¾Ð±Ñ Ð²ÑÐ±ÑÐ°ÑÑ Ð´ÑÑÐ³Ð¾Ð¹.`,
      approve: "ÐÐ´Ð¾Ð±ÑÐ¸ÑÑ Ð¿Ð»Ð°Ð½",
      reject: "ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ",
      requestChanges: "ÐÐ¾Ð¿ÑÐ¾ÑÐ¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ",
      planMissing:
        "Ð¢ÐµÐºÑÑ Ð¿Ð»Ð°Ð½Ð° Ð½Ðµ Ð±ÑÐ» Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½. ÐÐ¾ÑÐ¼Ð¾ÑÑÐ¸ÑÐµ Ð¿Ð»Ð°Ð½ Ð² ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¸ Ð²ÑÑÐµ Ð¸Ð»Ð¸ Ð¿Ð¾Ð¿ÑÐ¾ÑÐ¸ÑÐµ Ð°Ð³ÐµÐ½ÑÐ° Ð²ÐºÐ»ÑÑÐ¸ÑÑ ÐµÐ³Ð¾ Ð² Ð·Ð°Ð¿ÑÐ¾Ñ Ð½Ð° Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
      requestChangesPlaceholder:
        "ÐÐ°Ð¿Ð¸ÑÐ¸ÑÐµ Claude, ÑÑÐ¾ Ð²Ñ ÑÐ¾ÑÐ¸ÑÐµ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ Ð² ÑÑÐ¾Ð¼ Ð¿Ð»Ð°Ð½Ðµâ¦",
      requestChangesSend: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¹",
      requestChangesEmpty: "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð½Ð°Ð¿Ð¸ÑÐ¸ÑÐµ, ÑÑÐ¾ Ð²Ñ ÑÐ¾ÑÐ¸ÑÐµ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ.",
      requestChangesFailed:
        "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ Ð½Ð° Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
      responded: "ÐÑÐ²ÐµÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½",
      approvalMessage:
        "Ð¯ Ð¾Ð´Ð¾Ð±ÑÑÑ ÑÑÐ¾Ñ Ð¿Ð»Ð°Ð½. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ð¹ÑÐµ ÑÐµÐ°Ð»Ð¸Ð·Ð°ÑÐ¸Ñ.",
      rejectionMessage:
        "Ð¯ Ð½Ðµ Ð¾Ð´Ð¾Ð±ÑÑÑ ÑÑÐ¾Ñ Ð¿Ð»Ð°Ð½. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿ÐµÑÐµÑÐ°Ð±Ð¾ÑÐ°Ð¹ÑÐµ ÐµÐ³Ð¾ Ð¸Ð»Ð¸ ÑÐ¿ÑÐ¾ÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ñ ÑÐ¾ÑÑ.",
    },
  },

  files: {
            revealInFiles: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð² ÑÐ°Ð¹Ð»Ð°Ñ",
            openChanges: "ÐÑÐºÑÑÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ",
    searchPlaceholder: "ÐÐ¾Ð¸ÑÐº ÑÐ°Ð¹Ð»Ð¾Ð²...",
    clearSearchA11y: "ÐÑÐ¸ÑÑÐ¸ÑÑ Ð¿Ð¾Ð¸ÑÐº",
    createFileA11y: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÐ°Ð¹Ð»",
    createFolderA11y: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð¿Ð°Ð¿ÐºÑ",
    createFilePromptTitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÐ°Ð¹Ð»",
    createFilePromptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿ÑÑÑ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ ÐºÐ¾ÑÐ½Ñ Ð¿ÑÐ¾ÐµÐºÑÐ°.",
    createFileInvalidPath:
      "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ Ð¿ÑÑÑ ÑÐ°Ð¹Ð»Ð°. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¿ÑÑÑ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ workspace, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ src/new-file.ts.",
    createFileFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ ÑÐ°Ð¹Ð».",
	    createFolderPromptTitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð¿Ð°Ð¿ÐºÑ",
	    createFolderPromptBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿ÑÑÑ Ð¿Ð°Ð¿ÐºÐ¸ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ ÐºÐ¾ÑÐ½Ñ Ð¿ÑÐ¾ÐµÐºÑÐ°.",
	    createFolderInvalidPath:
	      "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ Ð¿ÑÑÑ Ð¿Ð°Ð¿ÐºÐ¸. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¿ÑÑÑ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ workspace, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ src/new-folder.",
	    createFolderFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð¿Ð°Ð¿ÐºÑ.",
	    repositoryTree: {
	      actions: {
	        copyPath: "ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÑÑ",
	        download: "Ð¡ÐºÐ°ÑÐ°ÑÑ",
	        downloadAsZip: "Ð¡ÐºÐ°ÑÐ°ÑÑ ÐºÐ°Ðº ZIP",
	        openWith: 'ÐÑÐºÑÑÑÑ Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ',
	        share: 'ÐÐ¾Ð´ÐµÐ»Ð¸ÑÑÑÑ',
	      },
	      dropToUpload: "ÐÐµÑÐµÑÐ°ÑÐ¸ÑÐµ ÑÐ°Ð¹Ð»Ñ Ð´Ð»Ñ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸",
	      rename: {
	        title: "ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ",
	        body: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð½Ð¾Ð²ÑÐ¹ Ð¿ÑÑÑ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ ÐºÐ¾ÑÐ½Ñ Ð¿ÑÐ¾ÐµÐºÑÐ°.",
	        invalidPath:
	          "ÐÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼ÑÐ¹ Ð¿ÑÑÑ. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¿ÑÑÑ Ð¾ÑÐ½Ð¾ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ workspace, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ src/new-file.ts.",
	        failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ.",
	        conflicts: {
	          title: "Ð¦ÐµÐ»Ñ ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ",
	          body: ({ path }: { path: string }) => `Â«${path}Â» ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ. Ð§ÑÐ¾ Ð²Ñ ÑÐ¾ÑÐ¸ÑÐµ ÑÐ´ÐµÐ»Ð°ÑÑ?`,
	        },
	      },
	      deleteFolder: {
	        title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ?",
	        body: ({ path }: { path: string }) =>
	          `Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ ${path} Ð¸ Ð²ÑÑ ÐµÑ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ?`,
	        confirm: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ",
	      },
	      deleteFile: {
	        title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð¹Ð»?",
	        body: ({ path }: { path: string }) => `Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð¹Ð» ${path}?`,
	      },
	      delete: {
	        failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ.",
	      },
	      download: {
	        notReady: "Ð¡ÐºÐ°ÑÐ¸Ð²Ð°Ð½Ð¸Ðµ Ð¿Ð¾ÐºÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾.",
	      },
	    },
	    changeRow: {
	      viewDiffA11y: ({ file }: { file: string }) => `ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ diff Ð´Ð»Ñ ${file}`,
	      status: {
	        untracked: "ÐÐµÐ¾ÑÑÐ»ÐµÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐ¹ ÑÐ°Ð¹Ð»",
        added: "ÐÐ¾Ð²ÑÐ¹ ÑÐ°Ð¹Ð»",
        deleted: "Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐ¹ ÑÐ°Ð¹Ð»",
        renamed: "ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°Ð½Ð½ÑÐ¹ ÑÐ°Ð¹Ð»",
        copied: "Ð¡ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ ÑÐ°Ð¹Ð»",
        conflicted: "Ð¤Ð°Ð¹Ð» Ñ ÐºÐ¾Ð½ÑÐ»Ð¸ÐºÑÐ¾Ð¼",
        modified: "ÐÐ·Ð¼ÐµÐ½ÑÐ½Ð½ÑÐ¹ ÑÐ°Ð¹Ð»",
      },
    },
    projectLinkPicker: {
      title: "ÐÑÐ¸Ð²ÑÐ·Ð°ÑÑ ÑÐ°Ð¹Ð» Ð¿ÑÐ¾ÐµÐºÑÐ°",
      searchFailed: "ÐÐ¾Ð¸ÑÐº Ð½Ðµ ÑÐ´Ð°Ð»ÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
    },
    detachedHead: "Ð¾ÑÐ´ÐµÐ»ÑÐ½Ð½ÑÐ¹ HEAD",
    branchSwitchDialog: {
      title: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð²ÐµÑÐºÑ",
      body: "Ð£ Ð²Ð°Ñ ÐµÑÑÑ Ð½ÐµÐ·Ð°ÐºÐ¾Ð¼Ð¼Ð¸ÑÐµÐ½Ð½ÑÐµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ. ÐÐ°Ðº Ð²Ñ ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾ÑÑÑÐ¿Ð¸ÑÑ?",
      leaveTitle: ({ branch }: { branch: string }) => `ÐÑÑÐ°Ð²Ð¸ÑÑ Ð¼Ð¾Ð¸ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð½Ð° ${branch}`,
      leaveSubtitle: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ stash Ð½Ð° ÑÐµÐºÑÑÐµÐ¹ Ð²ÐµÑÐºÐµ Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ.",
      bringTitle: ({ branch }: { branch: string }) => `ÐÐµÑÐµÐ½ÐµÑÑÐ¸ Ð¼Ð¾Ð¸ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð½Ð° ${branch}`,
      bringSubtitle: "ÐÐ¾Ð¿ÑÐ¾Ð±Ð¾Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð¸ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð½Ð° Ð½Ð¾Ð²Ð¾Ð¹ Ð²ÐµÑÐºÐµ.",
    },
    branchMenu: {
      openA11y: "ÐÑÐºÑÑÑÑ Ð¼ÐµÐ½Ñ Ð²ÐµÑÐ¾Ðº",
      failedToLoad: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð²ÐµÑÐºÐ¸.",
      unavailable: "Ð¡Ð¿Ð¸ÑÐ¾Ðº Ð²ÐµÑÐ¾Ðº Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
      empty: "ÐÐµÑÐºÐ¸ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ",
      searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð²ÐµÑÐ¾Ðº...",
      category: {
        actions: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ",
        branches: "ÐÐµÑÐºÐ¸",
        worktrees: "Ð Ð°Ð±Ð¾ÑÐ¸Ðµ Ð´ÐµÑÐµÐ²ÑÑ",
        remote: "Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐµ",
        local: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐµ",
        options: "ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ",
      },
      publish: {
        title: "ÐÐ¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°ÑÑ Ð²ÐµÑÐºÑ",
        subtitle: "ÐÐ°Ð¿ÑÑÐ¸ÑÑ ÑÐµÐºÑÑÑÑ Ð²ÐµÑÐºÑ Ð² upstream-Ð²ÐµÑÐºÑ Ð½Ð° ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð¼ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¸",
        short: "ÐÐ¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°ÑÑ",
        failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°ÑÑ Ð²ÐµÑÐºÑ.",
      },
      create: {
        title: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ",
        subtitle: ({ name }: { name: string }) => `Ð¡Ð¾Ð·Ð´Ð°ÑÑ "${name}"`,
        failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ.",
      },
      switch: {
        failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð²ÐµÑÐºÑ.",
      },
      branch: {
        upstream: ({ upstream }: { upstream: string }) => `Upstream: ${upstream}`,
      },
      remotes: {
        show: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐµ Ð²ÐµÑÐºÐ¸",
        hide: "Ð¡ÐºÑÑÑÑ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐµ Ð²ÐµÑÐºÐ¸",
        subtitle: "ÐÐºÐ»ÑÑÐ°ÑÑ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐµ Ð²ÐµÑÐºÐ¸ Ð² ÑÐ¿Ð¸ÑÐ¾Ðº",
      },
      worktrees: {
        createFromCurrentBranchTitle: "ÐÐ¾Ð²Ð¾Ðµ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾ Ð¸Ð· ÑÐµÐºÑÑÐµÐ¹ Ð²ÐµÑÐºÐ¸",
        createFromCurrentBranchSubtitle: ({ branch }: { branch: string }) => `Create a new worktree from ${branch} and start a session there.`,
        createFromCurrentBranchDetachedSubtitle: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÐµÑÑ Ð½Ð° Ð²ÐµÑÐºÑ Ð¿ÐµÑÐµÐ´ ÑÐ¾Ð·Ð´Ð°Ð½Ð¸ÐµÐ¼ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð´ÐµÑÐµÐ²Ð° Ð¸Ð· ÑÐµÐºÑÑÐµÐ¹ Ð²ÐµÑÐºÐ¸.",
        createFromAnotherBranchTitle: "ÐÐ¾Ð²Ð¾Ðµ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾ Ð¸Ð· Ð´ÑÑÐ³Ð¾Ð¹ Ð²ÐµÑÐºÐ¸",
        createFromAnotherBranchSubtitle: "ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð¿Ð¾ÑÐ¾Ðº Ð½Ð¾Ð²Ð¾Ð³Ð¾ ÑÐµÐ°Ð½ÑÐ°, ÑÑÐ¾Ð±Ñ Ð²ÑÐ±ÑÐ°ÑÑ Ð´ÑÑÐ³ÑÑ Ð²ÐµÑÐ²Ñ Ð¸Ð»Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐµÐµ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾.",
        removeTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾",
        removeSubtitle: ({ target }: { target: string }) => `Remove ${target} from this repository.`,
        removeConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾?",
        removeConfirmBody: ({ path }: { path: string }) => `Remove the worktree at ${path}? This cannot be undone.`,
        removeConfirmButton: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾",
        pruneTitle: "ÐÐ±ÑÐµÐ·Ð°Ð¹ÑÐµ Ð·Ð°Ð»ÐµÐ¶Ð°Ð²ÑÐ¸ÐµÑÑ ÑÐ°Ð±Ð¾ÑÐ¸Ðµ Ð´ÐµÑÐµÐ²ÑÑ",
        pruneSubtitle: "ÐÑÐ¸ÑÑÐ¸ÑÐµ ÑÑÑÐ°ÑÐµÐ²ÑÐ¸Ðµ Ð¼ÐµÑÐ°Ð´Ð°Ð½Ð½ÑÐµ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð´ÐµÑÐµÐ²Ð° Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ.",
        createFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾.",
        removeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾.",
        pruneFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±ÑÐµÐ·Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÐ¸Ðµ Ð´ÐµÑÐµÐ²ÑÑ.",
      },
      pullRequests: {
        checkoutLocalTitle: "ÐÐ¾Ð»ÑÑÐ¸ÑÑ pull request",
        checkoutLocalSubtitle: "ÐÑÑÐ°Ð²ÑÑÐµ URL PR Ð¸Ð»Ð¸ merge request, Ð½Ð¾Ð¼ÐµÑ Ð»Ð¸Ð±Ð¾ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ checkout.",
        openWorktreeTitle: "ÐÑÐºÑÑÑÑ pull request Ð² ÑÐ°Ð±Ð¾ÑÐµÐ¼ Ð´ÐµÑÐµÐ²Ðµ",
        openWorktreeSubtitle: "ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð¸ÑÑ pull request Ð² Ð¾ÑÐ´ÐµÐ»ÑÐ½Ð¾Ð¼ ÑÐ°Ð±Ð¾ÑÐµÐ¼ Ð´ÐµÑÐµÐ²Ðµ Ð¸ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÑÐ°Ð¼ ÑÐµÑÑÐ¸Ñ.",
        promptTitle: "Ð¡ÑÑÐ»ÐºÐ° Ð½Ð° pull request",
        promptBody: "ÐÑÑÐ°Ð²ÑÑÐµ URL pull request Ð¸Ð»Ð¸ merge request, Ð½Ð¾Ð¼ÐµÑ Ð»Ð¸Ð±Ð¾ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ checkout.",
        promptPlaceholder: "https://github.com/owner/repo/pull/123",
        invalidReferenceBody: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÐºÐ¾ÑÑÐµÐºÑÐ½ÑÑ ÑÑÑÐ»ÐºÑ Ð½Ð° pull request Ð¸Ð»Ð¸ merge request.",
        checkoutFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð»ÑÑÐ¸ÑÑ pull request.",
        worktreeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð¸ÑÑ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð´ÐµÑÐµÐ²Ð¾ pull request.",
      },
      indexLock: {
        title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÑÐ°ÑÐµÐ²ÑÑÑ Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÑ Git?",
        body: "Git ÑÐ¾Ð¾Ð±ÑÐ¸Ð» Ð¾ Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÐµ Ð¸Ð½Ð´ÐµÐºÑÐ°. ÐÑÐ»Ð¸ Ð´ÑÑÐ³Ð°Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð° Git Ð½Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ, Happier Ð¼Ð¾Ð¶ÐµÑ ÑÐ´Ð°Ð»Ð¸ÑÑ ÑÑÑÐ°ÑÐµÐ²ÑÑÑ Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        confirm: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÑ Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ",
        recoveryFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÑ Ð¸Ð½Ð´ÐµÐºÑÐ° Git.",
      },
      stashOverwrite: {
        title: "ÐÐµÑÐµÐ·Ð°Ð¿Ð¸ÑÐ°ÑÑ stash Ð´Ð»Ñ Ð²ÐµÑÐºÐ¸?",
        body: ({ branch }: { branch: string }) =>
          `Stash Ð´Ð»Ñ ${branch} ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ. ÐÐµÑÐµÐ·Ð°Ð¿Ð¸ÑÐ°ÑÑ ÐµÐ³Ð¾?`,
        confirm: "ÐÐµÑÐµÐ·Ð°Ð¿Ð¸ÑÐ°ÑÑ stash",
      },
    },
    stash: {
      summaryA11y: "ÐÑÐºÑÑÑÑ Ð´ÐµÑÐ°Ð»Ð¸ stash",
      summaryTitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÐµ stash-Ð¸",
      detailsTitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÐµ stash-Ð¸",
      empty: "ÐÐµÑ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼ÑÑ stash-ÐµÐ¹.",
      failedToLoad: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ stash-Ð¸.",
      failedToLoadDiff: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ diff stash-Ð°.",
      diffTruncated: "Diff Ð¾Ð±ÑÐµÐ·Ð°Ð½ (Ð»Ð¸Ð¼Ð¸Ñ Ð²ÑÐ²Ð¾Ð´Ð°).",
      writeDisabled: "ÐÐ¿ÐµÑÐ°ÑÐ¸Ð¸ Ð·Ð°Ð¿Ð¸ÑÐ¸ Ð² ÐºÐ¾Ð½ÑÑÐ¾Ð»Ðµ Ð²ÐµÑÑÐ¸Ð¹ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ.",
      noSelection: "ÐÑÐ±ÐµÑÐ¸ÑÐµ stash, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.",
      selectA11y: ({ stash }: { stash: string }) => `ÐÑÐ±ÑÐ°ÑÑ stash ${stash}`,
      restore: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
      discard: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
      restoreFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ stash.",
      discardFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ stash.",
      restoreConfirm: {
        title: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¸Ð· stash-Ð°?",
        body: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸Ñ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ðº ÑÐ°Ð±Ð¾ÑÐµÐ¼Ñ Ð´ÐµÑÐµÐ²Ñ. ÐÐ¾Ð½ÑÐ»Ð¸ÐºÑÑ Ð¼Ð¾Ð³ÑÑ Ð¿Ð¾ÑÑÐµÐ±Ð¾Ð²Ð°ÑÑ ÑÑÑÐ½Ð¾Ð³Ð¾ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ.",
        confirm: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
      },
      discardConfirm: {
        title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¸Ð· stash-Ð°?",
        body: "Ð­ÑÐ¾ Ð½Ð°Ð²ÑÐµÐ³Ð´Ð° ÑÐ´Ð°Ð»Ð¸Ñ ÑÑÐ¾Ñ stash.",
        confirm: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
      },
    },
    summary: ({ staged, unstaged }: { staged: number; unstaged: number }) =>
      `${staged} Ð¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð»ÐµÐ½Ð¾ â¢ ${unstaged} Ð½Ðµ Ð¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð»ÐµÐ½Ð¾`,
    branchSummary: {
      ahead: "ÐÐ¿ÐµÑÐµÐ´Ð¸",
      behind: "ÐÐ¾Ð·Ð°Ð´Ð¸",
      included: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
      staged: "ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð»ÐµÐ½Ð¾",
      pending: "ÐÐ¶Ð¸Ð´Ð°ÐµÑ",
      unstaged: "ÐÐµ Ð¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð»ÐµÐ½Ð¾",
      upstreamLabel: ({ upstream }: { upstream: string }) => `Upstream ${upstream}`,
      noUpstream: "ÐÐµÑ upstream",
    },
    stageActions: {
      selectPendingDiffMode:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐµÐ¶Ð¸Ð¼ diff Â«ÐÐ¶Ð¸Ð´Ð°ÐµÑÂ», ÑÑÐ¾Ð±Ñ Ð²ÑÐ±ÑÐ°ÑÑ ÑÑÑÐ¾ÐºÐ¸ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°.",
      unableToBuildPatchFromSelection:
        "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð±ÑÐ°ÑÑ Ð¿Ð°ÑÑ Ð¸Ð· Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ ÑÑÑÐ¾Ðº.",
      diffChangedRefreshAndReselect:
        "Diff Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»ÑÑ â Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ð·Ð°Ð½Ð¾Ð²Ð¾.",
    },
    discardChangesFor: ({ path }: { path: string }) => `ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ${path}`,
    commitSelection: {
      addToCommit: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² ÐºÐ¾Ð¼Ð¼Ð¸Ñ",
      removeFromCommit: "Ð£Ð±ÑÐ°ÑÑ Ð¸Ð· ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
    },
    sourceControlStatus: {
      changedFilesLabel: ({ count }: { count: number }) =>
        `${count} ${plural({ count, one: "ÑÐ°Ð¹Ð»", few: "ÑÐ°Ð¹Ð»Ð°", many: "ÑÐ°Ð¹Ð»Ð¾Ð²" })}`,
    },
    repositoryChangedFiles: ({ count }: { count: number }) =>
      `ÐÐ·Ð¼ÐµÐ½ÑÐ½Ð½ÑÐµ ÑÐ°Ð¹Ð»Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ (${count})`,
    sessionAttributedChanges: ({ count }: { count: number }) =>
      `ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ, Ð¿ÑÐ¸Ð²ÑÐ·Ð°Ð½Ð½ÑÐµ Ðº ÑÐµÑÑÐ¸Ð¸ (${count})`,
    latestTurnChanges: ({ count }: { count: number }) =>
      `ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ³Ð¾ ÑÐ¾Ð´Ð° (${count})`,
    selectedForCommitChanges: ({ count }: { count: number }) =>
      `ÐÑÐ±ÑÐ°Ð½Ð¾ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ° (${count})`,
    latestTurnDescription:
      'ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¾Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¸Ð· Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ³Ð¾ Ð·Ð°Ð²ÐµÑÑÑÐ½Ð½Ð¾Ð³Ð¾ ÑÐ¾Ð´Ð°.',
    otherRepositoryChanges: ({ count }: { count: number }) =>
      `ÐÑÐ¾ÑÐ¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ (${count})`,
    attributionReliabilityHigh:
      "ÐÐ°Ð¸Ð»ÑÑÑÐ°Ñ Ð°ÑÑÐ¸Ð±ÑÑÐ¸Ñ. ÐÑÐµÐ´ÑÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ Ð¾ÑÑÐ°ÑÑÑÑ Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ¾Ð¼ Ð¸ÑÑÐ¸Ð½Ñ.",
    attributionReliabilityLimited:
      "ÐÐ°Ð´ÑÐ¶Ð½Ð¾ÑÑÑ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð°: Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¾ ÑÐµÑÑÐ¸Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ. ÐÐ¾ÐºÐ°Ð·Ð°Ð½Ð° ÑÐ¾Ð»ÑÐºÐ¾ Ð¿ÑÑÐ¼Ð°Ñ Ð°ÑÑÐ¸Ð±ÑÑÐ¸Ñ.",
    attributionLegendFull:
      "Ð¿ÑÑÐ¼Ð°Ñ = Ð¸Ð· Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¹ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸, Ð²ÑÐ²ÐµÐ´ÐµÐ½Ð½Ð°Ñ = Ð°ÑÑÐ¸Ð±ÑÑÐ¸Ñ Ð½Ð° Ð¾ÑÐ½Ð¾Ð²Ðµ ÑÐ½Ð¸Ð¼ÐºÐ¾Ð²",
    attributionLegendDirectOnly: "Ð¿ÑÑÐ¼Ð°Ñ = Ð¸Ð· Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¹ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
    inferredSuppressed: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "Ð²ÑÐ²ÐµÐ´ÐµÐ½Ð½ÑÐ¹ ÑÐ°Ð¹Ð» Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½", few: "Ð²ÑÐ²ÐµÐ´ÐµÐ½Ð½ÑÑ ÑÐ°Ð¹Ð»Ð° Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ñ", many: "Ð²ÑÐ²ÐµÐ´ÐµÐ½Ð½ÑÑ ÑÐ°Ð¹Ð»Ð¾Ð² Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½Ñ" })} Ð² Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ.`,
    noSessionAttributedChanges:
      "ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ, Ð¿ÑÐ¸Ð²ÑÐ·Ð°Ð½Ð½ÑÐµ Ðº ÑÐµÑÑÐ¸Ð¸, Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ñ.",
    noLatestTurnChanges:
      "ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ³Ð¾ ÑÐ¾Ð´Ð° Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ñ.",
    notRepo: "ÐÐµ ÑÐ²Ð»ÑÐµÑÑÑ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸ÐµÐ¼ ÑÐ¸ÑÑÐµÐ¼Ñ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹",
    notUnderSourceControl: "Ð­ÑÐ° Ð¿Ð°Ð¿ÐºÐ° Ð½Ðµ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð¿Ð¾Ð´ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸ÐµÐ¼ ÑÐ¸ÑÑÐµÐ¼Ñ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹",
    repositoryInit: {
      initialize: "ÐÐ½Ð¸ÑÐ¸Ð°Ð»Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹",
      initializing: "ÐÐ½Ð¸ÑÐ¸Ð°Ð»Ð¸Ð·Ð°ÑÐ¸Ñâ¦",
      confirmTitle: "ÐÐ½Ð¸ÑÐ¸Ð°Ð»Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹?",
      confirmBody: "Ð¡Ð¾Ð·Ð´Ð°ÐµÑ Git-ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹ Ð² ÑÑÐ¾Ð¹ Ð¿Ð°Ð¿ÐºÐµ. Ð¡ÑÑÐµÑÑÐ²ÑÑÑÐ¸Ðµ ÑÐ°Ð¹Ð»Ñ Ð½Ðµ Ð±ÑÐ´ÑÑ Ð´Ð¾Ð±Ð°Ð²Ð»ÐµÐ½Ñ Ð² Ð¸Ð½Ð´ÐµÐºÑ Ð¸Ð»Ð¸ Ð·Ð°ÐºÐ¾Ð¼Ð¼Ð¸ÑÐµÐ½Ñ.",
      errors: {
        failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¸Ð½Ð¸ÑÐ¸Ð°Ð»Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹.",
      },
    },
    searching: "ÐÐ¾Ð¸ÑÐº ÑÐ°Ð¹Ð»Ð¾Ð²...",
      noFilesFound: "Ð¤Ð°Ð¹Ð»Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ñ",
      noFilesInProject: "Ð¤Ð°Ð¹Ð»Ð¾Ð² Ð² Ð¿ÑÐ¾ÐµÐºÑÐµ Ð½ÐµÑ",
      repositoryFolderLoadFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ",
      repositoryCollapseAll: "Ð¡Ð²ÐµÑÐ½ÑÑÑ Ð²ÑÐµ",
    commitCreated: "ÐÐ¾Ð¼Ð¼Ð¸Ñ ÑÐ¾Ð·Ð´Ð°Ð½",
    commitRefreshFailed: ({ sha }: { sha: string }) => `ÐÐ¾Ð¼Ð¼Ð¸Ñ ${sha} ÑÐ¾Ð·Ð´Ð°Ð½, Ð½Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð´Ð°Ð½Ð½ÑÐµ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹.`,
    refreshingRepository: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñâ¦",
    retryRefresh: "ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
    sourceControlOperationsLog: {
      title: "ÐÐµÐ´Ð°Ð²Ð½Ð¸Ðµ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹",
      allSessions: "ÐÑÐµ ÑÐµÑÑÐ¸Ð¸",
      thisSession: "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ",
      emptyThisSession: "ÐÐµÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ñ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¹ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
    },
    operationsHistory: {
      recentCommits: "ÐÐµÐ´Ð°Ð²Ð½Ð¸Ðµ ÐºÐ¾Ð¼Ð¼Ð¸ÑÑ",
      noCommitsAvailable: "ÐÐ¾Ð¼Ð¼Ð¸ÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ.",
      loadMore: "ÐÐ°Ð³ÑÑÐ·Ð¸ÑÑ ÐµÑÑ ÐºÐ¾Ð¼Ð¼Ð¸ÑÑ",
    },
      reviewFilterPlaceholder: "Ð¤Ð¸Ð»ÑÑÑ ÑÐ°Ð¹Ð»Ð¾Ð²...",
      reviewNoMatches: "ÐÐµÑ ÑÐ¾Ð²Ð¿Ð°Ð´ÐµÐ½Ð¸Ð¹",
      reviewLargeDiffOneAtATime: "ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½ Ð±Ð¾Ð»ÑÑÐ¾Ð¹ diff; Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð±ÑÐ´ÑÑ Ð¿Ð¾Ð´Ð³ÑÑÐ¶Ð°ÑÑÑÑ Ð¿ÑÐ¸ Ð¿ÑÐ¾ÐºÑÑÑÐºÐµ.",
      reviewDiffRequestFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ diff",
      reviewPreviousHunk: "ÐÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹ Ð±Ð»Ð¾Ðº",
      reviewNextHunk: "Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹ Ð±Ð»Ð¾Ðº",
      reviewUnableToLoadDiff: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ diff",
      tryDifferentTerm: "ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ Ð¿Ð¾Ð¸ÑÐºÐ¾Ð²ÑÐ¹ Ð·Ð°Ð¿ÑÐ¾Ñ",
      previousSearchResults: "Ð ÐµÐ·ÑÐ»ÑÑÐ°ÑÑ Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ³Ð¾ Ð¿Ð¾Ð¸ÑÐºÐ°",
      searchResults: ({ count }: { count: number }) =>
        `Ð ÐµÐ·ÑÐ»ÑÑÐ°ÑÑ Ð¿Ð¾Ð¸ÑÐºÐ° (${count})`,
    projectRoot: "ÐÐ¾ÑÐµÐ½Ñ Ð¿ÑÐ¾ÐµÐºÑÐ°",
    stagedChanges: ({ count }: { count: number }) =>
      `ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð»ÐµÐ½Ð½ÑÐµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ (${count})`,
      unstagedChanges: ({ count }: { count: number }) =>
        `ÐÐµÐ¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð»ÐµÐ½Ð½ÑÐµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ (${count})`,
	      // File viewer strings
	      fileReadFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ ÑÐ°Ð¹Ð»",
	      androidFileActionsUnavailable: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ Ñ ÑÐ°Ð¹Ð»Ð°Ð¼Ð¸ Android Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ Ð² ÑÑÐ¾Ð¹ Ð²ÐµÑÑÐ¸Ð¸ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
	      fileSharingUnavailable: "ÐÐ±Ð¼ÐµÐ½ ÑÐ°Ð¹Ð»Ð°Ð¼Ð¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
	      fileCleanupFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð²ÑÐµÐ¼ÐµÐ½Ð½ÑÐ¹ ÑÐ°Ð¹Ð»",
	      fileTooLargeToPreview: "Ð¤Ð°Ð¹Ð» ÑÐ»Ð¸ÑÐºÐ¾Ð¼ Ð±Ð¾Ð»ÑÑÐ¾Ð¹ Ð´Ð»Ñ Ð¿ÑÐµÐ´Ð²Ð°ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°",
	      fileWriteFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿Ð¸ÑÐ°ÑÑ ÑÐ°Ð¹Ð»",
	      fileEditor: {
	        experimentalHint:
	          "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾. Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð¿Ð¸ÑÐ°ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¾Ð±ÑÐ°ÑÐ½Ð¾ Ð² worktree ÑÐµÑÑÐ¸Ð¸.",
	        frontmatterReadOnly: "Frontmatter (ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÑÐµÐ½Ð¸Ñ)",
      },
      fileEditingUnsupported:
        "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ ÑÐ°Ð¹Ð»Ð¾Ð² Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½Ð½ÑÐ¼ Ð´ÐµÐ¼Ð¾Ð½Ð¾Ð¼. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¸ Ð·Ð°Ð¿Ð¸ÑÐ¸.",
      fileChangedExternally:
        "Ð­ÑÐ¾Ñ ÑÐ°Ð¹Ð» Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»ÑÑ Ð½Ð° Ð´Ð¸ÑÐºÐµ, Ð¿Ð¾ÐºÐ° Ð²Ñ ÐµÐ³Ð¾ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð»Ð¸. Ð§ÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½ Ð±ÐµÐ· Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹; Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð²ÐµÑÑÐ¸Ñ ÑÐ°Ð¹Ð»Ð° Ð¿ÐµÑÐµÐ´ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¸ÐµÐ¼.",
      selectionFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð²ÑÐ±Ð¾Ñ",
      openReviewCommentsFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÑÑÑÑ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸ Ðº ÑÐµÐ²ÑÑ",
        reviewPreviousFile: "ÐÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹ ÑÐ°Ð¹Ð»",
                  reviewNextFile: "Ð¡Ð»ÐµÐ´ÑÑÑÐ¸Ð¹ ÑÐ°Ð¹Ð»",
                  reviewComments: {
          title: ({ count }: { count: number }) => `ÐÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸ ÑÐµÐ²ÑÑ (${count})`,
          placeholder: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¹ Ðº ÑÐµÐ²ÑÑâ¦",
          jump: "ÐÐµÑÐµÐ¹ÑÐ¸",
          addCommentA11y: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¹",
          closeCommentA11y: "ÐÐ°ÐºÑÑÑÑ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¹",
          draftsChipLabel: ({ count }: { count: number }) => `Ð ÐµÐ²ÑÑ (${count})`,
          modalSubtitle: "ÐÑÐ¾Ð²ÐµÑÑÑÐµ, ÐºÐ°ÐºÐ¸Ðµ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸ Ð±ÑÐ´ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ñ ÑÐ¾ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¼ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÐµÐ¼.",
          modalSummary: ({ included, count }: { included: number; count: number }) =>
            `${included} Ð¸Ð· ${count} Ð²ÑÐ±ÑÐ°Ð½Ð¾ Ð´Ð»Ñ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ°`,
          goToComposer: 'ÐÐµÑÐµÐ¹ÑÐ¸ Ðº ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ',
          detachOrDiscardTitle: "Ð£Ð±ÑÐ°ÑÑ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸ ÑÐµÐ²ÑÑ?",
          detachOrDiscardBody:
            "ÐÑÐºÑÐµÐ¿Ð»ÐµÐ½Ð¸Ðµ ÑÐ¾ÑÑÐ°Ð½Ð¸Ñ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸, Ð½Ð¾ Ð¸ÑÐºÐ»ÑÑÐ¸Ñ Ð¸Ñ Ð¸Ð· ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ°. Ð£Ð´Ð°Ð»ÐµÐ½Ð¸Ðµ ÑÐ´Ð°Ð»Ð¸Ñ Ð¸Ñ Ð¿Ð¾Ð»Ð½Ð¾ÑÑÑÑ.",
          detachFromPrompt: "ÐÑÐºÑÐµÐ¿Ð¸ÑÑ Ð¾Ñ Ð¿ÑÐ¾Ð¼Ð¿ÑÐ°",
          errors: {
            empty: "ÐÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¹ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð±ÑÑÑ Ð¿ÑÑÑÑÐ¼",
            couldNotMapSelection: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð¿Ð¾ÑÑÐ°Ð²Ð¸ÑÑ Ð²ÑÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ ÑÐ¾ ÑÑÑÐ¾ÐºÐ¾Ð¹ diff",
          },
        },
        commitDetails: {
          missingContext: "ÐÐµ ÑÐ²Ð°ÑÐ°ÐµÑ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ° ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
          failedToLoadDiff: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ diff ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
          diffUnavailableTitle: "Diff ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½",
          diffUnavailableHint:
            "ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ Ð¾ÑÐºÑÑÑÑ ÐºÐ¾Ð¼Ð¼Ð¸Ñ ÑÐ½Ð¾Ð²Ð° Ð½Ð° ÑÐºÑÐ°Ð½Ðµ Â«Ð¤Ð°Ð¹Ð»ÑÂ».",
          commitLabel: "ÐÐ¾Ð¼Ð¼Ð¸Ñ",
          running: ({ operation }: { operation: string }) =>
            `ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ: ${operation}`,
          revert: {
            title: "ÐÑÐºÐ°ÑÐ¸ÑÑ ÐºÐ¾Ð¼Ð¼Ð¸Ñ",
            button: "ÐÑÐºÐ°ÑÐ¸ÑÑ ÐºÐ¾Ð¼Ð¼Ð¸Ñ",
            confirm: "ÐÑÐºÐ°ÑÐ¸ÑÑ",
            success: "ÐÐ¾Ð¼Ð¼Ð¸Ñ ÑÑÐ¿ÐµÑÐ½Ð¾ Ð¾ÑÐºÐ°ÑÐ°Ð½",
            failed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÐ°ÑÐ¸ÑÑ ÐºÐ¾Ð¼Ð¼Ð¸Ñ",
          },
        },
        commitRevertUnavailable: "ÐÑÐºÐ°Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°.",
	        commitMessageEditor: {
	          placeholder: "Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
	          generate: "Ð¡Ð³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
	          generating: "ÐÐµÐ½ÐµÑÐ°ÑÐ¸Ñâ¦",
	          applySuggestion: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð¿ÑÐµÐ´Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ",
	          suggestionReady: "ÐÐ¾ÑÐ¾Ð²Ð° Ð¿Ð¾Ð´ÑÐºÐ°Ð·ÐºÐ°. ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ?",
	          commit: "Ð¡Ð´ÐµÐ»Ð°ÑÑ ÐºÐ¾Ð¼Ð¼Ð¸Ñ",
	          generateFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
	          generatorDisabled: "ÐÐµÐ½ÐµÑÐ°ÑÐ¾Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ° Ð¾ÑÐºÐ»ÑÑÑÐ½",
	        },
      commitAdjacentPush: {
        accessibilityLabel: ({ target }: { target: string }) => `Push Ð² ${target}`,
        confirm: {
          title: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ ÐºÐ¾Ð¼Ð¼Ð¸ÑÑ?",
          body: ({ target }: { target: string }) =>
            `ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ ÐºÐ¾Ð¼Ð¼Ð¸ÑÑ Ð² ${target}.`,
          push: "ÐÐ°",
          notNow: "ÐÐµÑ",
          pushAndDontAskAgain: "Push Ð¸ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ",
        },
      },
      loadingFile: ({ fileName }: { fileName: string }) =>
        `ÐÐ°Ð³ÑÑÐ·ÐºÐ° ${fileName}...`,
        binaryFile: "ÐÐ¸Ð½Ð°ÑÐ½ÑÐ¹ ÑÐ°Ð¹Ð»",
        videoPreview: 'ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð²Ð¸Ð´ÐµÐ¾',
        imagePreviewTooLarge: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ñ ÑÐ»Ð¸ÑÐºÐ¾Ð¼ Ð±Ð¾Ð»ÑÑÐ¾Ð¹ Ð´Ð»Ñ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ñ",
        sessionMedia: {
          generatedImageA11y: ({ name }: { name: string }) => `ÐÑÐºÑÑÑÑ ÑÐ³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ ${name}`,
          attachmentImageA11y: ({ name }: { name: string }) => `ÐÑÐºÑÑÑÑ Ð¿ÑÐ¸ÐºÑÐµÐ¿Ð»ÐµÐ½Ð½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ ${name}`,
          toolArtifactImageA11y: ({ name }: { name: string }) => `ÐÑÐºÑÑÑÑ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ Ð°ÑÑÐµÑÐ°ÐºÑÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° ${name}`,
          imageUnavailable: 'ÐÐ·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾',
        },
        cannotDisplayBinary: "ÐÐµÐ²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ Ð¾ÑÐ¾Ð±ÑÐ°Ð·Ð¸ÑÑ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ Ð±Ð¸Ð½Ð°ÑÐ½Ð¾Ð³Ð¾ ÑÐ°Ð¹Ð»Ð°",
        diff: "Ð Ð°Ð·Ð»Ð¸ÑÐ¸Ñ",
      file: "Ð¤Ð°Ð¹Ð»",
      markdown: "Markdown",
    diffModes: {
      pending: "ÐÐ¶Ð¸Ð´Ð°ÐµÑ",
      included: "ÐÐºÐ»ÑÑÐµÐ½Ð¾",
      combined: "ÐÐ±ÑÐµÐ´Ð¸Ð½ÐµÐ½Ð¾",
    },
    fileActions: {
      selectEntireFileForCommit: 'ÐÑÐ±ÑÐ°ÑÑ Ð²ÐµÑÑ ÑÐ°Ð¹Ð» Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°',
      selectLines: 'ÐÑÐ±ÑÐ°ÑÑ ÑÑÑÐ¾ÐºÐ¸',
      selectForCommit: "ÐÑÐ±ÑÐ°ÑÑ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      selectFilesToCommit: "ÐÑÐ±ÑÐ°ÑÑ ÑÐ°Ð¹Ð»Ñ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      stageFile: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² stage",
      removeFromSelection: "Ð£Ð±ÑÐ°ÑÑ Ð¸Ð· Ð²ÑÐ±Ð¾ÑÐ°",
      removeFromCommitSelection: "Ð£Ð±ÑÐ°ÑÑ Ð¸Ð· Ð²ÑÐ±Ð¾ÑÐ° Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      unstageFile: "Ð£Ð±ÑÐ°ÑÑ Ð¸Ð· stage",
      selectionHint:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ Â«ÐÐºÐ»ÑÑÐµÐ½Ð¾Â» Ð¸Ð»Ð¸ Â«ÐÐ¶Ð¸Ð´Ð°ÐµÑÂ», ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð²ÑÐ±Ð¾Ñ ÑÑÑÐ¾Ðº.",
      selectedLines: {
        selectLinesForCommit: "ÐÑÐ±ÑÐ°ÑÑ ÑÑÑÐ¾ÐºÐ¸ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
        stageSelectedLines: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ð² stage",
        unstageSelectedLines: "Ð£Ð±ÑÐ°ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ð¸Ð· stage",
      },
      clearSelection: "ÐÑÐ¸ÑÑÐ¸ÑÑ Ð²ÑÐ±Ð¾Ñ",
    },
	    toolbar: {
	      changedFiles: "ÐÐ·Ð¼ÐµÐ½ÑÐ½Ð½ÑÐµ ÑÐ°Ð¹Ð»Ñ",
	      projectFiles: "ÐÑÐ¾ÐµÐºÑ",
	      allFiles: "ÐÑÐµ ÑÐ°Ð¹Ð»Ñ",
	      projectFilesUnavailable: "Ð¤Ð¸Ð»ÑÑÑ Ð¿ÑÐ¾ÐµÐºÑÐ° Ð·Ð´ÐµÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½. ÐÐ¾ÐºÐ°Ð·Ð°Ð½Ñ Ð²ÑÐµ ÑÐ°Ð¹Ð»Ñ.",
	      hiddenFiles: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÑÐºÑÑÑÑÐµ ÑÐ°Ð¹Ð»Ñ",
	      details: "ÐÐ¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸",
	      upload: "ÐÐ°Ð³ÑÑÐ·Ð¸ÑÑ",
	      uploadFiles: "ÐÐ°Ð³ÑÑÐ·Ð¸ÑÑ ÑÐ°Ð¹Ð»Ñ",
	      uploadFolder: "ÐÐ°Ð³ÑÑÐ·Ð¸ÑÑ Ð¿Ð°Ð¿ÐºÑ",
      allRepositoryFiles: "ÐÑÐµ ÑÐ°Ð¹Ð»Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ",
      repositoryView: "ÐÐ¸Ð´ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ",
      selectedForCommitView: "ÐÑÐ±ÑÐ°Ð½Ð¾ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      turnView: "ÐÐ¸Ð´ ÑÐ¾Ð´Ð°",
      sessionView: "ÐÐ¸Ð´ ÑÐµÑÑÐ¸Ð¸",
      view: "ÐÐ¸Ð´",
      review: "Ð ÐµÐ²ÑÑ",
      list: "Ð¡Ð¿Ð¸ÑÐ¾Ðº",
      scm: "Git",
    },
    transfers: {
      preparingUpload: ({ count }: { count: number }) =>
        `ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²ÐºÐ° Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸ (${count} ÑÐ°Ð¹Ð»Ð¾Ð²)â¦`,
      uploading: ({
        completed,
        total,
        uploaded,
        totalBytes,
      }: {
        completed: number;
        total: number;
        uploaded: string;
        totalBytes: string;
      }) => `ÐÐ°Ð³ÑÑÐ·ÐºÐ° ${completed}/${total} Â· ${uploaded} / ${totalBytes}`,
      downloading: ({
        name,
        downloaded,
        totalBytes,
      }: {
        name: string;
        downloaded: string;
        totalBytes: string;
      }) => `Ð¡ÐºÐ°ÑÐ¸Ð²Ð°Ð½Ð¸Ðµ ${name} Â· ${downloaded} / ${totalBytes}`,
    },
    upload: {
      conflicts: {
        title: "ÐÐ¾Ð½ÑÐ»Ð¸ÐºÑÑ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸",
        body: ({
          conflictCount,
          totalCount,
        }: {
          conflictCount: number;
          totalCount: number;
        }) =>
          `${conflictCount} Ð¸Ð· ${totalCount} ÑÐ°Ð¹Ð»Ð¾Ð² ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÑÑ. Ð§ÑÐ¾ ÑÐ´ÐµÐ»Ð°ÑÑ?`,
        keepBoth: {
          title: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ Ð¾Ð±Ð°",
          subtitle:
            "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Â« (1)Â», Â« (2)Â», â¦ Ðº ÐºÐ¾Ð½ÑÐ»Ð¸ÐºÑÑÑÑÐ¸Ð¼ Ð¸Ð¼ÐµÐ½Ð°Ð¼.",
        },
        replace: {
          title: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ",
          subtitle: "ÐÐµÑÐµÐ·Ð°Ð¿Ð¸ÑÐ°ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ðµ ÑÐ°Ð¹Ð»Ñ.",
        },
        skip: {
          title: "ÐÑÐ¾Ð¿ÑÑÑÐ¸ÑÑ",
          subtitle: "ÐÐ°Ð³ÑÑÐ¶Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÑÐ°Ð¹Ð»Ñ, ÐºÐ¾ÑÐ¾ÑÑÑ ÐµÑÑ Ð½ÐµÑ.",
        },
      },
    },
    fileEmpty: "Ð¤Ð°Ð¹Ð» Ð¿ÑÑÑÐ¾Ð¹",
    noChanges: "ÐÐµÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹ Ð´Ð»Ñ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ñ",
    sourceControlOperations: {
      title: "ÐÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹",
      actorThisSession: "ÑÑÐ° ÑÐµÑÑÐ¸Ñ",
      actorSession: ({ sessionIdPrefix }: { sessionIdPrefix: string }) =>
        `ÑÐµÑÑÐ¸Ñ ${sessionIdPrefix}`,
      running: ({ operation, actor }: { operation: string; actor: string }) =>
        `ÐÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ: ${operation} Â· ${actor}`,
      lockedBy: ({ actor }: { actor: string }) =>
        `ÐÐ¿ÐµÑÐ°ÑÐ¸Ð¸ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹ Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ñ ${actor}.`,
      globalLock:
        "ÐÐ¿ÐµÑÐ°ÑÐ¸Ð¸ Ð²ÑÐµÐ¼ÐµÐ½Ð½Ð¾ Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ñ, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ Ð´ÑÑÐ³Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹.",
      selection: ({ count }: { count: number }) =>
        count === 1
          ? "ÐÑÐ±ÑÐ°Ð½ 1 ÑÐ°Ð¹Ð» Ð´Ð»Ñ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°."
          : `ÐÑÐ±ÑÐ°Ð½Ð¾ ${count} ÑÐ°Ð¹Ð»Ð¾Ð² Ð´Ð»Ñ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°.`,
      clear: "ÐÑÐ¸ÑÑÐ¸ÑÑ",
      conflictsDetected:
        "ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ñ ÐºÐ¾Ð½ÑÐ»Ð¸ÐºÑÑ. ÐÐ¾Ð¼Ð¼Ð¸Ñ, pull Ð¸ push Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ñ Ð´Ð¾ Ð¸Ñ ÑÑÑÑÐ°Ð½ÐµÐ½Ð¸Ñ.",
      actions: {
        fetch: "ÐÐ¾Ð»ÑÑÐ¸ÑÑ",
        pull: "Ð¡ÐºÐ°ÑÐ°ÑÑ",
        push: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ",
      },
      blockedHints: {
        lock: "ÐÐ»Ð¾ÐºÐ¸ÑÐ¾Ð²ÐºÐ°",
        commitBlocked: "ÐÐ¾Ð¼Ð¼Ð¸Ñ Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½",
        pullBlocked: "Pull Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½",
        pushBlocked: "Push Ð·Ð°Ð±Ð»Ð¾ÐºÐ¸ÑÐ¾Ð²Ð°Ð½",
      },
      update: {
        remotes: {
          title: "Ð£Ð´Ð°Ð»ÐµÐ½Ð½ÑÐµ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¸",
          empty: "ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ Ð½Ðµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ñ ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÐµ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¸.",
          addTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÐ¹ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹",
          editTitle: ({ name }: { name: string }) => `ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ ${name}`,
          add: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÐ¹",
          remove: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
          nameLabel: "ÐÐ¼Ñ ÑÐ´Ð°Ð»ÐµÐ½Ð½Ð¾Ð³Ð¾",
          fetchUrlLabel: "URL Ð´Ð»Ñ fetch",
          pushUrlLabel: "URL Ð´Ð»Ñ push",
          namePlaceholder: "origin",
          fetchUrlPlaceholder: "URL Ð´Ð»Ñ fetch",
          pushUrlPlaceholder: "URL Ð´Ð»Ñ push (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
          noFetchUrl: "ÐÐµÑ URL Ð´Ð»Ñ fetch",
          removeConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÐ¹ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹?",
          removeConfirmBody: ({ name }: { name: string }) =>
            `Ð£Ð´Ð°Ð»Ð¸ÑÑ ${name} Ð¸Ð· ÑÑÐ¾Ð³Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ?`,
          errors: {
            nameRequired: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ ÑÐ´Ð°Ð»ÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ.",
            fetchUrlRequired: "ÐÐ²ÐµÐ´Ð¸ÑÐµ URL Ð´Ð»Ñ fetch.",
            addFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð´Ð¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÐ¹ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹.",
            saveFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÐ¹ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹.",
            removeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ð½ÑÐ¹ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹.",
          },
        },
        publishRepository: {
          title: "ÐÐ¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°ÑÑ Ð² GitHub",
          body: "Ð¡Ð¾Ð·Ð´Ð°ÐµÑ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹ GitHub Ð¸ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÐµÑ ÐµÐ³Ð¾ ÐºÐ°Ðº origin.",
          ownerLabel: "ÐÐ»Ð°Ð´ÐµÐ»ÐµÑ",
          repositoryNameLabel: "ÐÐ¼Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ",
          repositoryNamePlaceholder: "Ð¸Ð¼Ñ-ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ",
          visibilityLabel: "ÐÐ¸Ð´Ð¸Ð¼Ð¾ÑÑÑ",
          private: "ÐÑÐ¸Ð²Ð°ÑÐ½ÑÐ¹",
          public: "ÐÑÐ±Ð»Ð¸ÑÐ½ÑÐ¹",
          internal: "ÐÐ½ÑÑÑÐµÐ½Ð½Ð¸Ð¹",
          remoteKindLabel: "URL ÑÐ´Ð°Ð»ÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ",
          httpsRemote: "Ð£Ð´Ð°Ð»ÐµÐ½Ð½ÑÐ¹ HTTPS",
          sshRemote: "Ð£Ð´Ð°Ð»ÐµÐ½Ð½ÑÐ¹ SSH",
          originConflictLabel: "Ð¡ÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹ origin",
          keepOrigin: "ÐÐµ Ð·Ð°Ð¼ÐµÐ½ÑÑÑ",
          setOriginUrl: "ÐÐ°Ð´Ð°ÑÑ URL origin",
          pushCurrentBranch: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐºÑÑÑÑ Ð²ÐµÑÐºÑ",
          publish: "ÐÐ¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°ÑÑ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹",
          publishing: "ÐÑÐ±Ð»Ð¸ÐºÐ°ÑÐ¸Ñâ¦",
          noTargets: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ GitHub Ð¸Ð»Ð¸ Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ ÑÐµÑÐµÐ· gh CLI, ÑÑÐ¾Ð±Ñ Ð¾Ð¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°ÑÑ ÑÑÐ¾Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹.",
          errors: {
            targetRequired: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¸Ð»Ð¸ Ð¾ÑÐ³Ð°Ð½Ð¸Ð·Ð°ÑÐ¸Ñ GitHub.",
            nameRequired: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ.",
            loadTargetsFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ ÑÐµÐ»Ð¸ Ð¿ÑÐ±Ð»Ð¸ÐºÐ°ÑÐ¸Ð¸ GitHub.",
            publishFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð¿ÑÐ±Ð»Ð¸ÐºÐ¾Ð²Ð°ÑÑ ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹.",
          },
        },
        branchIntegration: {
          title: "Merge Ð¸ rebase",
          sourceLabel: "ÐÑÑÐ¾Ð´Ð½Ð°Ñ Ð²ÐµÑÐºÐ°",
          sourcePlaceholder: "ÐÐµÑÐºÐ° Ð¸Ð»Ð¸ ÑÐ´Ð°Ð»ÐµÐ½Ð½Ð°Ñ ÑÑÑÐ»ÐºÐ°",
          merge: "Ð¡Ð»Ð¸ÑÑ",
          rebase: "ÐÐµÑÐµÐ±Ð°Ð·Ð¸ÑÐ¾Ð²Ð°ÑÑ",
          continue: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ",
          abort: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ",
          operationInProgress: ({ operation, source }: { operation: string; source: string }) =>
            `${operation} Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ Ð¸Ð· ${source}`,
          errors: {
            sourceRequired: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸ÑÑÐ¾Ð´Ð½ÑÑ Ð²ÐµÑÐºÑ Ð¸Ð»Ð¸ ÑÑÑÐ»ÐºÑ.",
            mergeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÑ merge Ð²ÐµÑÐºÐ¸.",
            rebaseFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÑ rebase Ð²ÐµÑÐºÐ¸.",
            continueFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ñ.",
            abortFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¼ÐµÐ½Ð¸ÑÑ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ñ.",
          },
        },
        pullRequests: {
          title: "ÐÐ°Ð¿ÑÐ¾Ñ Ð½Ð° ÑÐ»Ð¸ÑÐ½Ð¸Ðµ",
          readyTitle: "ÐÐ¾ÑÐ¾Ð²Ð¾ Ðº Ð¾ÑÐºÑÑÑÐ¸Ñ pull request",
          view: "ÐÑÐºÑÑÑÑ PR",
          openOrReuse: "ÐÑÐºÑÑÑÑ Ð¸Ð»Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ PR",
          pushAndOpen: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¸ Ð¾ÑÐºÑÑÑÑ PR",
          createFeatureBranch: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ feature-Ð²ÐµÑÐºÑ",
          createFeatureBranchAndOpen: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð²ÐµÑÐºÑ Ð¸ Ð¾ÑÐºÑÑÑÑ PR",
          featureBranchPromptTitle: "ÐÐ¼Ñ feature-Ð²ÐµÑÐºÐ¸",
          featureBranchPromptBody: "Happier Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑ Ð½Ð° ÑÑÑ Ð²ÐµÑÐºÑ Ð¿ÐµÑÐµÐ´ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸ÐµÐ¼.",
          defaultBranchRequiresFeature: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ feature-Ð²ÐµÑÐºÑ Ð¿ÐµÑÐµÐ´ Ð¾ÑÐºÑÑÑÐ¸ÐµÐ¼ pull request Ð¸Ð· Ð²ÐµÑÐºÐ¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
          defaultBranchDenied: "ÐÐµÐ»ÑÐ·Ñ Ð¾ÑÐºÑÑÐ²Ð°ÑÑ pull request Ð½Ð°Ð¿ÑÑÐ¼ÑÑ Ð¸Ð· Ð²ÐµÑÐºÐ¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
          states: {
            ready: "ÐÐ¾ÑÐ¾Ð²Ð¾",
            open: "ÐÑÐºÑÑÑ",
            closed: "ÐÐ°ÐºÑÑÑ",
            merged: "Ð¡Ð»Ð¸Ñ",
          },
          status: {
            creating: "ÐÑÐºÑÑÑÐ¸Ðµ pull requestâ¦",
            creatingFeatureBranch: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ feature-Ð²ÐµÑÐºÐ¸â¦",
            creatingFeatureBranchPullRequest: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ feature-Ð²ÐµÑÐºÐ¸ Ð¸ Ð¾ÑÐºÑÑÑÐ¸Ðµ pull requestâ¦",
            pushingAndCreating: "ÐÑÐ¿ÑÐ°Ð²ÐºÐ° Ð²ÐµÑÐºÐ¸ Ð¸ Ð¾ÑÐºÑÑÑÐ¸Ðµ pull requestâ¦",
          },
          unavailable: {
            notRepositoryTitle: "Ð ÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹ Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½",
            notRepositoryBody: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ pull request Ð¿Ð¾ÑÐ²ÑÑÑÑ, ÐºÐ¾Ð³Ð´Ð° ÑÑÐ° ÑÐµÑÑÐ¸Ñ Ð±ÑÐ´ÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð° Ðº ÑÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ñ ÑÐ¸ÑÑÐµÐ¼Ñ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹.",
            unknownProviderTitle: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ ÑÐ¾ÑÑÐ¸Ð½Ð³Ð° Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½",
            unknownProviderBody: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ remote GitHub, GitLab Ð¸Ð»Ð¸ Bitbucket, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ pull request.",
            noBranchTitle: "ÐÐµÑÐºÐ° Ð½Ðµ Ð²ÑÐ±ÑÐ°Ð½Ð°",
            noBranchBody: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÐµÑÑ Ð½Ð° Ð²ÐµÑÐºÑ Ð¿ÐµÑÐµÐ´ Ð¾ÑÐºÑÑÑÐ¸ÐµÐ¼ pull request.",
            detachedHeadTitle: "ÐÑÑÐ¾ÐµÐ´Ð¸Ð½ÐµÐ½Ð½ÑÐ¹ HEAD",
            detachedHeadBody: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÐµÑÑ Ð½Ð° Ð²ÐµÑÐºÑ Ð¿ÐµÑÐµÐ´ Ð¾ÑÐºÑÑÑÐ¸ÐµÐ¼ pull request.",
          },
          errors: {
            featureBranchRequired: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ feature-Ð²ÐµÑÐºÑ Ð¿ÐµÑÐµÐ´ Ð¾ÑÐºÑÑÑÐ¸ÐµÐ¼ pull request.",
            openFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÑÑÑÑ pull request.",
            branchNameRequired: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ feature-Ð²ÐµÑÐºÐ¸.",
            createBranchFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ feature-Ð²ÐµÑÐºÑ.",
            stackedFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ workflow pull request.",
          },
        },
      },
    },
  },

  executionRuns: {
    newRun: {
      headerTitle: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ðµ",
      sections: {
        intent: "ÐÐ°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ",
        permissions: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ",
        backends: "ÐÑÐºÐµÐ½Ð´Ñ",
        instructions: "ÐÐ½ÑÑÑÑÐºÑÐ¸Ð¸",
      },
      intents: {
        review: "Ð ÐµÐ²ÑÑ",
        plan: "ÐÐ»Ð°Ð½",
        delegate: "ÐÐµÐ»ÐµÐ³Ð¸ÑÐ¾Ð²Ð°ÑÑ",
      },
      permissionModes: {
        readOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
        default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      },
      instructionsPlaceholder: "Ð§ÑÐ¾ Ð´Ð¾Ð»Ð¶ÐµÐ½ ÑÐ´ÐµÐ»Ð°ÑÑ Ð¿Ð¾Ð´Ð°Ð³ÐµÐ½Ñ?",
      actions: {
        start: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ",
      },
      guidancePreview: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð¿Ð¾Ð´ÑÐºÐ°Ð·Ð¾Ðº",
      a11y: {
        startRun: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ðµ",
        cancel: "ÐÑÐ¼ÐµÐ½Ð°",
        selectIntent: ({ intent }: { intent: string }) =>
          `ÐÑÐ±ÑÐ°ÑÑ Ð½Ð°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ ${intent}`,
        selectPermissionMode: ({ mode }: { mode: string }) =>
          `ÐÑÐ±ÑÐ°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ ${mode}`,
        toggleBackend: ({ backendId }: { backendId: string }) =>
          `ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð±ÑÐºÐµÐ½Ð´ ${backendId}`,
      },
    },
    details: {
      titles: {
        executionRun: "ÐÐ°Ð¿ÑÑÐº Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ",
        executionRunWithIntent: ({ intent }: { intent: string }) => `${intent}: Ð·Ð°Ð¿ÑÑÐº Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ`,
      },
      labels: {
        status: "Ð¡ÑÐ°ÑÑÑ",
        statusValue: ({ value }: { value: string }) => `Status: ${value}`,
        runId: ({ value }: { value: string }) => `Run ID: ${value}`,
        backend: ({ value }: { value: string }) => `Backend: ${value}`,
        permissions: ({ value }: { value: string }) => `Permissions: ${value}`,
        mode: ({ value }: { value: string }) => `Mode: ${value}`,
        intent: "ÐÐ°Ð¼ÐµÑÐµÐ½Ð¸Ðµ",
        backendId: "ID Ð±ÑÐºÐµÐ½Ð´Ð°",
        permissionMode: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
        retentionPolicy: "ÐÐ¾Ð»Ð¸ÑÐ¸ÐºÐ° ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ",
        runClass: "ÐÐ»Ð°ÑÑ Ð·Ð°Ð¿ÑÑÐºÐ°",
        ioMode: "Ð ÐµÐ¶Ð¸Ð¼ Ð²Ð²Ð¾Ð´Ð°/Ð²ÑÐ²Ð¾Ð´Ð°",
      },
      launchOrigin: {
        crossSession: ({ sessionId }: { sessionId: string }) => `ÐÐ°Ð¿ÑÑÐµÐ½Ð¾ Ð¸Ð· ÑÐµÑÑÐ¸Ð¸ ${sessionId}`,
        externalCli: "ÐÐ°Ð¿ÑÑÐµÐ½Ð¾ Ð¸Ð·Ð²Ð½Ðµ ÑÐµÑÐµÐ· CLI",
        externalMcp: "ÐÐ°Ð¿ÑÑÐµÐ½Ð¾ Ð¸Ð·Ð²Ð½Ðµ ÑÐµÑÐµÐ· MCP",
        externalAction: "ÐÐ°Ð¿ÑÑÐµÐ½Ð¾ Ð¸Ð·Ð²Ð½Ðµ ÑÐµÑÐµÐ· Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Happier",
        externalUnknown: "ÐÐ°Ð¿ÑÑÐµÐ½Ð¾ Ð¸Ð·Ð²Ð½Ðµ (Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐµÐ½)",
        legacyUnknown: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº Ð·Ð°Ð¿ÑÑÐºÐ° Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐµÐ½",
      },
      timestamps: {
        started: "ÐÐ°ÑÐ°ÑÐ¾",
        finished: "ÐÐ°Ð²ÐµÑÑÐµÐ½Ð¾",
      },
    },
  },

      settingsActions: {
        aboutSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ ÐºÐ°Ð¶Ð´Ð¾Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð±ÑÐ´ÐµÑ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑÑÑ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸, Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÑÐ²ÑÐ·Ð¸ Ð¸ Ð¸Ð½ÑÐµÐ³ÑÐ°ÑÐ¸Ð¸. ",
        aboutFooter: "Ð­ÑÐ¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾ Ðº Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼ Ð²Ð°ÑÐµÐ¹ ÑÑÐµÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ. ",
        searchPlaceholder: "ÐÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿Ð¾Ð¸ÑÐºÐ°",
        detailSearchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐµÐ¹",
        noResults: "ÐÐµÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹, ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÑÑÐ¸Ñ Ð²Ð°ÑÐµÐ¼Ñ ÑÐµÐºÑÑÐµÐ¼Ñ Ð·Ð°Ð¿ÑÐ¾ÑÑ.",
        noTargetsMatch: "ÐÐµÑ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐµÐ¹, ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÑÑÐ¸Ñ ÑÐµÐºÑÑÐµÐ¼Ñ Ð¿Ð¾Ð¸ÑÐºÑ.",
        noDescription: "ÐÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ Ð¿Ð¾ÐºÐ° Ð¾ÑÑÑÑÑÑÐ²ÑÐµÑ.",
        requireApproval: "Ð¢ÑÐµÐ±Ð¾Ð²Ð°ÑÑ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
        invalidActionTitle: "ÐÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð¾",
        invalidActionSubtitle: "Ð­ÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð±Ð¾Ð»ÑÑÐµ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð² ÑÑÐ¾Ð¹ ÑÐ±Ð¾ÑÐºÐµ.",
        configureActionAccessibilityLabel: "ÐÐ°ÑÑÑÐ¾Ð¸ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ",
        approvalHelpTitle: "Ð ÐµÐ¶Ð¸Ð¼Ñ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
        approvalHelpBody: "Â«Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑÂ» ÑÑÐµÐ±ÑÐµÑ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¿ÐµÑÐµÐ´ Ð·Ð°Ð¿ÑÑÐºÐ¾Ð¼ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¸Ð· ÑÑÐ¾Ð¹ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸. Ð­Ð»ÐµÐ¼ÐµÐ½ÑÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¼Ð¾Ð³ÑÑ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð´Ð¸Ð°Ð»Ð¾Ð³ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ. ÐÐ»Ñ AI-ÑÐµÑÑÐ¸Ð¹ Ð·Ð°Ð¿ÑÐ¾Ñ Ð¿Ð¾Ð¿Ð°Ð´Ð°ÐµÑ Ð² ÑÑÑÐµÑÑÐ²ÑÑÑÑÑ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÑ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð¸ Ð½Ðµ Ð¶Ð´ÑÑ Ð² Ð¼Ð¾Ð´Ð°Ð»ÑÐ½Ð¾Ð¼ Ð¾ÐºÐ½Ðµ. Â«Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¾Â» Ð¿Ð¾Ð·Ð²Ð¾Ð»ÑÐµÑ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð±ÐµÐ· Ð·Ð°Ð¿ÑÐ¾ÑÐ° Ð½Ð° Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
        toolExposure: {
            title: "Ð­ÐºÑÐ¿Ð¾Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
            footer: "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐµÑ, Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑÑÑ Ð»Ð¸ Ð¿Ð¾Ð´ÑÐ¾Ð´ÑÑÐ¸Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ ÐºÐ°Ðº Ð¿ÑÑÐ¼ÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ Ð¸Ð»Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½Ñ ÑÐ¾Ð»ÑÐºÐ¾ ÑÐµÑÐµÐ· Ð¿Ð¾Ð¸ÑÐº Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹.",
            subtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐµÐ³Ð¸ÑÑÑÐ°ÑÐ¸ÐµÐ¹ Ð¿ÑÑÐ¼Ð¾Ð³Ð¾ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸.",
            disabledSubtitle: "ÐÐºÐ»ÑÑÐ¸ÑÐµ ÑÑÑ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÑ Ð¿ÐµÑÐµÐ´ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸ÐµÐ¼ ÑÐºÑÐ¿Ð¾Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°.",
            options: {
                default: {
                    subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð´ÑÐºÑÐ° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÐ¸.",
                },
                defaultDiscoverableOnly: {
                    title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ (ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾Ð¸ÑÐº)",
                },
                defaultDirect: {
                    title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ (Ð¿ÑÑÐ¼Ð¾Ð¹ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½Ñ)",
                },
                discoverableOnly: {
                    title: "Ð¢Ð¾Ð»ÑÐºÐ¾ Ð¿Ð¾Ð¸ÑÐº",
                    subtitle: "ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ÑÐµÑÐµÐ· Ð¿Ð¾Ð¸ÑÐº Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹ Ð±ÐµÐ· Ð´Ð¾Ð±Ð°Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿ÑÑÐ¼Ð¾Ð³Ð¾ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°.",
                },
                direct: {
                    title: "ÐÑÑÐ¼Ð¾Ð¹ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½Ñ",
                    subtitle: "ÐÐ°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ ÐºÐ°Ðº Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½Ñ Ð´Ð»Ñ Ð¿ÑÑÐ¼Ð¾Ð³Ð¾ Ð²ÑÐ·Ð¾Ð²Ð°.",
                },
            },
        },
        spawnPolicy: {
            title: "ÐÐ¾Ð»Ð¸ÑÐ¸ÐºÐ° ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ñ AI-ÑÐµÑÑÐ¸Ð¹",
            footer: "Ð­ÑÐ¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÐºÐ¾Ð³Ð´Ð° Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ Ð²Ð½ÑÑÑÐ¸ ÑÐµÑÑÐ¸Ð¸ Happier ÑÐ¾Ð·Ð´Ð°ÐµÑ Ð´ÑÑÐ³ÑÑ ÑÐµÑÑÐ¸Ñ. Ð£Ð½Ð°ÑÐ»ÐµÐ´Ð¾Ð²Ð°Ð½Ð½ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐ¾Ð´Ð¸ÑÐµÐ»ÑÑÐºÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÑÐ°ÑÑÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ñ; Ð·Ð°Ð¿ÑÐµÑÐµÐ½Ð½ÑÐµ ÑÐ»ÐµÐ¼ÐµÐ½ÑÑ Ð¾ÑÐºÐ»Ð¾Ð½ÑÑÑ ÑÐ²Ð½ÑÐµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ Ñ Ð¿Ð¾Ð½ÑÑÐ½Ð¾Ð¹ Ð¾ÑÐ¸Ð±ÐºÐ¾Ð¹.",
            toggles: {
                allowCustomDirectory: { title: "ÐÑÑÐ³Ð¾Ð¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÑ Ð²ÑÐ±ÑÐ°ÑÑ Ð´ÑÑÐ³Ð¾Ð¹ ÑÐ°Ð±Ð¾ÑÐ¸Ð¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³." },
                allowCrossMachine: { title: "Ð¦ÐµÐ»Ð¸ Ð½Ð° Ð´ÑÑÐ³Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ð°Ñ", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ðµ Ð½Ð° Ð´ÑÑÐ³Ð¾Ð¹ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ." },
                allowBackendTargetOverride: { title: "Ð¦ÐµÐ»Ñ backend", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð²ÑÐ±ÑÐ°ÑÑ Ð´ÑÑÐ³Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ° Ð¸Ð»Ð¸ Ð´ÑÑÐ³ÑÑ ÑÐµÐ»Ñ backend." },
                allowModelOverride: { title: "ÐÐ¾Ð´ÐµÐ»Ñ", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð²ÑÐ±ÑÐ°ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð²Ð¼ÐµÑÑÐ¾ Ð½Ð°ÑÐ»ÐµÐ´Ð¾Ð²Ð°Ð½Ð¸Ñ ÑÐ¾Ð´Ð¸ÑÐµÐ»ÑÑÐºÐ¾Ð¹ Ð¼Ð¾Ð´ÐµÐ»Ð¸." },
                allowPermissionModeOverride: { title: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ ÑÐ°Ð²Ð½ÑÐµ Ð¸Ð»Ð¸ Ð±Ð¾Ð»ÐµÐµ Ð½Ð¸Ð·ÐºÐ¸Ðµ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ. ÐÐ¾Ð²ÑÑÐµÐ½Ð¸Ðµ Ð¿ÑÐ°Ð² Ð²ÑÐµ ÑÐ°Ð²Ð½Ð¾ Ð¾ÑÐºÐ»Ð¾Ð½ÑÐµÑÑÑ." },
                allowAgentModeOverride: { title: "Ð ÐµÐ¶Ð¸Ð¼ Ð°Ð³ÐµÐ½ÑÐ°", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð²ÑÐ±ÑÐ°ÑÑ ÑÐµÐ¶Ð¸Ð¼ Ð°Ð³ÐµÐ½ÑÐ° Ð¸Ð»Ð¸ ÑÐµÑÑÐ¸Ð¸." },
                allowConfigOptionOverrides: { title: "ÐÐ°ÑÐ°Ð¼ÐµÑÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ ÑÑÐ¸Ð»Ð¸Ðµ ÑÐ°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ñ Ð¸ workflow." },
                allowProfileOverride: { title: "ÐÑÐ¾ÑÐ¸Ð»Ñ", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð²ÑÐ±Ð¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¿Ð¾ id Ð±ÐµÐ· ÑÐ°ÑÐºÑÑÑÐ¸Ñ ÑÐµÐºÑÐµÑÐ¾Ð²." },
                allowEnvironmentVariables: { title: "ÐÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ ÑÐ²Ð½ÑÐµ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð² Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸ÑÑ." },
                allowConnectedServicesOverride: { title: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÑÐ²Ð¸ÑÑ", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð²ÑÐ±Ð¾Ñ Ð¿ÑÐ¸Ð²ÑÐ·Ð¾Ðº Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÑ ÑÐµÑÐ²Ð¸ÑÐ¾Ð² Ð¿Ð¾ ÑÑÑÐ»ÐºÐµ." },
                allowMcpSelectionOverride: { title: "ÐÑÐ±Ð¾Ñ MCP", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ ÑÐ½Ð°ÑÐ»ÐµÐ´Ð¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð²ÑÐ±Ð¾Ñ ÑÐµÑÐ²ÐµÑÐ¾Ð² MCP." },
                allowTranscriptStorageOverride: { title: "Ð¥ÑÐ°Ð½ÐµÐ½Ð¸Ðµ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐ°", subtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð²ÑÐ±ÑÐ°ÑÑ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼ ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ." },
            },
            permissionCeiling: {
                title: "ÐÐ¾ÑÐ¾Ð»Ð¾Ðº ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
                subtitle: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ Ð´Ð¾Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»ÑÐ½ÑÐ¹ Ð¿Ð¾ÑÐ¾Ð»Ð¾Ðº Ð½Ð¸Ð¶Ðµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð²ÑÐ·ÑÐ²Ð°ÑÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸.",
                options: {
                    inherit: { title: "ÐÐµÐ· Ð´Ð¾Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»ÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¾ÑÐ¾Ð»ÐºÐ°", subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð²ÑÐ·ÑÐ²Ð°ÑÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸ ÐºÐ°Ðº ÐµÐ´Ð¸Ð½ÑÑÐ²ÐµÐ½Ð½ÑÐ¹ Ð¿Ð¾ÑÐ¾Ð»Ð¾Ðº." },
                    default: { title: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ", subtitle: "Ð¢ÑÐµÐ±ÑÐµÑ Ð¾Ð±ÑÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ð¹ Ð¸Ð»Ð¸ Ð½Ð¸Ð¶Ðµ." },
                    acceptEdits: { title: "ÐÑÐ¸Ð½Ð¸Ð¼Ð°ÑÑ Ð¿ÑÐ°Ð²ÐºÐ¸", subtitle: "Ð Ð°Ð·ÑÐµÑÐ°ÐµÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ Ð¿ÑÐ°Ð²ÐºÐ¸, Ð½Ð¾ Ð½Ðµ Ð¿Ð¾Ð»Ð½ÑÐ¹ bypass." },
                    bypassPermissions: { title: "ÐÐ±ÑÐ¾Ð´ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹", subtitle: "Ð Ð°Ð·ÑÐµÑÐ°ÐµÑ Ð¿Ð¾Ð»Ð½ÑÐ¹ Ð¾Ð±ÑÐ¾Ð´ ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð¾Ð½ ÐµÑÑÑ Ñ Ð²ÑÐ·ÑÐ²Ð°ÑÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸." },
                    plan: { title: "ÐÐ»Ð°Ð½", subtitle: "ÐÐ³ÑÐ°Ð½Ð¸ÑÐ¸Ð²Ð°ÐµÑ ÑÐ¾Ð·Ð´Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸ÐµÐ¼ Ð¸Ð»Ð¸ ÑÐ¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸ÐµÐ¼." },
                    "read-only": { title: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ", subtitle: "ÐÐ³ÑÐ°Ð½Ð¸ÑÐ¸Ð²Ð°ÐµÑ ÑÐ¾Ð·Ð´Ð°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ ÑÐµÐ¶Ð¸Ð¼Ð¾Ð¼ ÑÐ¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ñ." },
                    "safe-yolo": { title: "ÐÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐ¹ yolo", subtitle: "Ð Ð°Ð·ÑÐµÑÐ°ÐµÑ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐµ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ Ð·Ð°Ð¿Ð¸ÑÐ¸ Ð² ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸." },
                    yolo: { title: "Ð ÐµÐ¶Ð¸Ð¼ yolo", subtitle: "Ð Ð°Ð·ÑÐµÑÐ°ÐµÑ Ð´Ð¾ yolo ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð¾Ð½ ÐµÑÑÑ Ñ Ð²ÑÐ·ÑÐ²Ð°ÑÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸." },
                },
            },
        },
        status: {
            allowed: ({ count }: { count: number }) => `${count} ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¾`,
            askFirst: ({ count }: { count: number }) => `${count} ÑÐ½Ð°ÑÐ°Ð»Ð° ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ`,
            off: ({ count }: { count: number }) => `${count} Ð²ÑÐºÐ».`,
            unavailable: ({ count }: { count: number }) => `${count} Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾`,
        },
        modes: {
            off: "ÐÑÐºÐ».",
            askFirst: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ",
            allowed: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¾",
        },
        sections: {
            app: "Ð Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸",
            voice: "ÐÐ¾Ð»Ð¾Ñ",
            integrations: "ÐÐ½ÑÐµÐ³ÑÐ°ÑÐ¸Ð¸",
        },
        badges: {
            unavailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
        },
        reasons: {
            voiceFeature: "ÐÐºÐ»ÑÑÐ¸ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð¿Ð¾Ð¼Ð¾ÑÐ½Ð¸ÐºÐ°, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑ ÑÐµÐ»Ñ.",
            voiceInventoryPrivacy: "Ð§ÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÑ ÑÐµÐ»Ñ, Ð²ÐºÐ»ÑÑÐ¸ÑÐµ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑ Â«ÐÐ¾Ð´ÐµÐ»Ð¸ÑÑÑÑ Ð¸Ð½Ð²ÐµÐ½ÑÐ°ÑÐµÐ¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Â» Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ ÐºÐ¾Ð½ÑÐ¸Ð´ÐµÐ½ÑÐ¸Ð°Ð»ÑÐ½Ð¾ÑÑÐ¸ Voice Assistant.",
            mcpFeature: "ÐÐºÐ»ÑÑÐ¸ÑÐµ ÑÐµÑÐ²ÐµÑÑ MCP, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑ ÑÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ ÑÐµÑÐµÐ· MCP.",
            executionRunsFeature: "ÐÐºÐ»ÑÑÐ¸ÑÐµ Ð·Ð°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð¸Ð»Ð¸ ÑÐµÐ»Ñ.",
            memorySearchFeature: "Ð§ÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ, Ð²ÐºÐ»ÑÑÐ¸ÑÐµ Ð¿Ð¾Ð¸ÑÐº Ð² Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð¹ Ð¿Ð°Ð¼ÑÑÐ¸.",
            sessionHandoffFeature: "Ð§ÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ, Ð²ÐºÐ»ÑÑÐ¸ÑÐµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÑ Ð¿ÐµÑÐµÐ´Ð°ÑÐ¸ Ð¾Ð±ÑÐ»ÑÐ¶Ð¸Ð²Ð°Ð½Ð¸Ñ ÑÐµÐ°Ð½ÑÐ°.",
            notAvailableInThisApp: 'Ð­ÑÐ° ÑÐ¾ÑÐºÐ° Ð¿Ð¾ÐºÐ°Ð·Ð° Ð¿Ð¾ÐºÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð° Ð² ÑÑÐ¾Ð¼ ÐºÐ»Ð¸ÐµÐ½ÑÐµ.',
        },
        targets: {
            session_header: {
                title: "ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº ÑÐµÐ°Ð½ÑÐ°",
                subtitle: "ÐÐ¸Ð´ÐµÐ½ Ð½Ð° Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ° ÑÐµÐ°Ð½ÑÐ°.",
            },
            session_action_menu: {
                title: "ÐÐµÐ½Ñ ÑÐµÐ°Ð½ÑÐ°",
                subtitle: "ÐÐ¸Ð´Ð½Ð¾ Ð² Ð¼ÐµÐ½Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹ ÑÐµÐ°Ð½ÑÐ°.",
            },
            session_info: {
                title: "ÐÐµÑÐ°Ð»Ð¸ ÑÐµÐ°Ð½ÑÐ°",
                subtitle: "ÐÐ¸Ð´ÐµÐ½ Ð½Ð° ÑÐºÑÐ°Ð½Ðµ Ð¸Ð½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ð¸ Ð¾ ÑÐµÐ°Ð½ÑÐµ.",
            },
            command_palette: {
                title: "ÐÐ°Ð»Ð¸ÑÑÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´",
                subtitle: "ÐÐ¸Ð´ÐµÐ½ Ð² Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾Ð¹ Ð¿Ð°Ð»Ð¸ÑÑÐµ ÐºÐ¾Ð¼Ð°Ð½Ð´.",
            },
            slash_command: {
                title: "Ð¡Ð»ÑÑ-ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°",
                subtitle: "ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ Ð² ÑÑÐµÐ´ÑÑÐ²Ð°Ñ Ð²ÑÐ±Ð¾ÑÐ° Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹ Ð² ÑÑÐ¸Ð»Ðµ ÐºÐ¾ÑÐ¾Ð¹ ÑÐµÑÑÑ.",
            },
            agent_input_chips: {
                title: "ÐÐ¾Ð¼Ð¿Ð¾Ð·Ð¸ÑÐ¾ÑÑÐºÐ¸Ðµ ÑÐ¸ÑÐºÐ¸",
                subtitle: "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÑÑÑ Ð² Ð²Ð¸Ð´Ðµ Ð±ÑÑÑÑÑÑ ÑÐ¸ÑÐµÐº ÑÑÐ´Ð¾Ð¼ Ñ Ð²ÑÐ¾Ð´Ð¾Ð¼ Ð°Ð³ÐµÐ½ÑÐ°.",
            },
            voice_panel: {
                title: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ Ð¿Ð°Ð½ÐµÐ»Ñ",
                subtitle: "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÑÑÑ Ð½Ð° Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð¿Ð¾Ð¼Ð¾ÑÐ½Ð¸ÐºÐ°.",
            },
            run_list: {
                title: "Ð¡Ð¿Ð¸ÑÐ¾Ðº Ð·Ð°Ð¿ÑÑÐºÐ¾Ð²",
                subtitle: "ÐÐ¸Ð´ÐµÐ½ Ð¸Ð· ÑÐ¿Ð¸ÑÐºÐ¾Ð² Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ.",
            },
            run_card: {
                title: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ ÐºÐ°ÑÑÑ",
                subtitle: "ÐÐ¸Ð´Ð½Ð¾ Ð½Ð° ÐºÐ°ÑÑÐ¾ÑÐºÐ°Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ.",
            },
            voice_tool: {
                title: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½Ñ",
                subtitle: "ÐÐ¾ÑÑÑÐ¿ÐµÐ½ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¼Ñ Ð°Ð³ÐµÐ½ÑÑ Ð² ÐºÐ°ÑÐµÑÑÐ²Ðµ Ð²ÑÐ·ÑÐ²Ð°ÐµÐ¼Ð¾Ð³Ð¾ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°.",
            },
            voice_action_block: {
                title: "ÐÐ»Ð¾Ðº Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹",
                subtitle: "ÐÐ¾ÐºÐ°Ð·Ð°Ð½Ð¾ Ð²Ð½ÑÑÑÐ¸ Ð±Ð»Ð¾ÐºÐ¾Ð² Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹ Ð¸ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐµÐ¹.",
            },
            session_agent: {
                title: "AI-ÑÐµÑÑÐ¸Ñ",
                subtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°Ð¼Ð¸, Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¼Ð¸ Ð¿Ð¾Ð¼Ð¾ÑÐ½Ð¸ÐºÑ, ÑÐ°Ð±Ð¾ÑÐ°ÑÑÐµÐ¼Ñ Ð²Ð½ÑÑÑÐ¸ ÑÐµÑÑÐ¸Ð¸ Happier.",
            },
            mcp: {
                title: 'MCP',
                subtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ Ð²Ð½ÐµÑÐ½Ð¸Ð¼Ð¸ MCP-ÐºÐ»Ð¸ÐµÐ½ÑÐ°Ð¼Ð¸, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑÐ¸Ð¼Ð¸ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ð¹ MCP Happier.",
            },
            cli: {
                title: "ÐÐ½ÑÐµÑÑÐµÐ¹Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÐ°Ð½ÑÐ¾Ð¼",
                subtitle: "ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ÑÐµÑÐµÐ· Ð¸Ð½ÑÐµÑÑÐµÐ¹Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÐ°Ð½ÑÐ¾Ð¼.",
            },
            contextual_ui: {
                title: "ÐÐ¾Ð½ÑÐµÐºÑÑÐ½ÑÐ¹ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ Ð¸Ð½ÑÐµÑÑÐµÐ¹Ñ",
                subtitle: "ÐÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÑÑÑ Ð½Ð° ÐºÐ¾Ð½ÑÐµÐºÑÑÐ½ÑÑ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¾Ð³Ð¾ Ð¸Ð½ÑÐµÑÑÐµÐ¹ÑÐ°, ÐºÐ¾ÑÐ¾ÑÑÐµ Ð½Ðµ Ð¸Ð¼ÐµÑÑ ÑÐ¿ÐµÑÐ¸Ð°Ð»ÑÐ½Ð¾Ð³Ð¾ ÑÐ°Ð·Ð¼ÐµÑÐµÐ½Ð¸Ñ.",
            },
        },
    },

settingsSession: {
    terminalHostTitle: 'Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÐ¹ ÑÐ¾ÑÑ Ð´Ð»Ñ Ð½Ð¾Ð²ÑÑ ÑÐµÐ°Ð½ÑÐ¾Ð²',
    terminalHostNone: 'ÐÐµÐ· ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½Ð¾Ð³Ð¾ ÑÐ¾ÑÑÐ°',
    newSessionAfterSend: { title: "ÐÐ¾ÑÐ»Ðµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸", footer: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Ð¿ÑÐ¾Ð¸ÑÑÐ¾Ð´Ð¸Ñ Ð¿ÑÐ¸ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐµ Ð¸Ð· ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐ° Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸. Ð£Ð´ÐµÑÐ¶Ð¸Ð²Ð°Ð¹ÑÐµ Â«ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑÂ», ÑÑÐ¾Ð±Ñ Ð²ÑÐ±ÑÐ°ÑÑ Ð´ÑÑÐ³Ð¾Ð¹ Ð²Ð°ÑÐ¸Ð°Ð½Ñ Ð´Ð»Ñ Ð¾Ð´Ð½Ð¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.", openTitle: "ÐÑÐºÑÑÑÑ ÑÐµÑÑÐ¸Ñ", openSubtitle: "ÐÐµÑÐµÐ¹ÑÐ¸ Ðº ÑÐµÑÑÐ¸Ð¸ ÑÑÐ°Ð·Ñ Ð¿Ð¾ÑÐ»Ðµ Ð·Ð°Ð¿ÑÑÐºÐ°.", startAnotherTitle: "ÐÑÑÐ°ÑÑÑÑ Ð¸ Ð½Ð°ÑÐ°ÑÑ ÐµÑÑ Ð¾Ð´Ð½Ñ", startAnotherSubtitle: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð·Ð°Ð¿ÑÑÐº Ð² ÑÐ¾Ð½Ðµ Ð¸ Ð¾ÑÐºÑÑÑÑ Ð½Ð¾Ð²ÑÐ¹ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº." },
    newSessionDraftEntry: {
        title: 'Ð§ÐµÑÐ½Ð¾Ð²Ð¸ÐºÐ¸ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸',
        footer: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÑÑ Ð»Ð¸ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð¸Ð»Ð¸ Ð¾ÑÐºÑÑÐ²Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð¿ÑÐ¸ Ð²ÑÐ±Ð¾ÑÐµ Â«ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸ÑÂ».',
        resumeTitle: 'ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¿ÑÐµÐ´ÑÐ´ÑÑÐ¸Ð¹ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº',
        resumeSubtitle: 'ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº, Ð½Ð°ÑÐ°ÑÑÐ¹ ÑÐµÑÐµÐ· Â«ÐÐ¾Ð²ÑÑ ÑÐµÑÑÐ¸ÑÂ» Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
        freshTitle: 'ÐÑÐµÐ³Ð´Ð° Ð½Ð°ÑÐ¸Ð½Ð°ÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾',
        freshSubtitle: 'ÐÑÐºÑÑÐ²Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð¿ÑÐ¸ ÐºÐ°Ð¶Ð´Ð¾Ð¼ Ð²ÑÐ±Ð¾ÑÐµ Â«ÐÐ¾Ð²Ð°Ñ ÑÐµÑÑÐ¸ÑÂ».',
    },
	    sessionList: {
	        title: 'Ð¡Ð¿Ð¸ÑÐ¾Ðº ÑÐµÑÑÐ¸Ð¹',
	        footer: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ, ÑÑÐ¾ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑÑÑ Ð² ÐºÐ°Ð¶Ð´Ð¾Ð¹ ÑÑÑÐ¾ÐºÐµ ÑÐµÑÑÐ¸Ð¸.',
	        tagsTitle: 'Ð¢ÐµÐ³Ð¸ ÑÐµÑÑÐ¸Ð¸',
	        tagsEnabledSubtitle: 'Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÐ³Ð°Ð¼Ð¸ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÑÑÑ Ð² ÑÐ¿Ð¸ÑÐºÐµ',
	        tagsDisabledSubtitle: 'Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÐ³Ð°Ð¼Ð¸ ÑÐºÑÑÑÐ¾',
         agentActivityCountTitle: 'Ð¡ÑÑÑÑÐ¸Ðº Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð² ÑÑÑÐ¾ÐºÐ°Ñ',
         agentActivityCountEnabledSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ, ÑÐºÐ¾Ð»ÑÐºÐ¾ Ð°Ð³ÐµÐ½ÑÐ¾Ð² ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ Ð² ÐºÐ°Ð¶Ð´Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸',
         agentActivityCountDisabledSubtitle: 'ÐÐµ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÑÑÑÑÐ¸ÐºÐ¸ Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð² ÑÑÑÐ¾ÐºÐ°Ñ',
	        workingStatusAnimatedTextTitle: 'ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ ÑÐ°Ð±Ð¾ÑÐ¸Ð¹ ÑÐµÐºÑÑ',
	        workingStatusAnimatedTextEnabledSubtitle: 'ÐÐµÐ½ÑÑÑ ÑÐ°Ð±Ð¾ÑÐ¸Ðµ Ð³Ð»Ð°Ð³Ð¾Ð»Ñ, Ð¿Ð¾ÐºÐ° ÑÐµÑÑÐ¸Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ',
	        workingStatusAnimatedTextDisabledSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾ÑÑÐ¾ÑÐ½Ð½ÑÑ Ð¼ÐµÑÐºÑ ÑÐ°Ð±Ð¾ÑÐ°Ñ..., Ð¿Ð¾ÐºÐ° ÑÐµÑÑÐ¸Ñ Ð²ÑÐ¿Ð¾Ð»Ð½ÑÐµÑÑÑ',
	        backgroundWorkAttentionModeTitle: "ÐÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÐµ Ð¾ÑÐ²ÐµÑÑ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ ÑÐ¾Ð½Ð¾Ð²Ð¾Ð¹ ÑÐ°Ð±Ð¾ÑÑ",
	        backgroundWorkAttentionModeSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÐµ Ð¾ÑÐ²ÐµÑÑ, Ð¿Ð¾ÐºÐ° Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÐµÑÑÑ ÑÐ¾Ð½Ð¾Ð²Ð°Ñ ÑÐ°Ð±Ð¾ÑÐ°. ÐÐ°Ð¿ÑÐ¾ÑÑ Ðº Ð²Ð°Ð¼ Ð¿Ð¾-Ð¿ÑÐµÐ¶Ð½ÐµÐ¼Ñ ÑÑÐµÐ±ÑÑÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ.",
	        backgroundWorkAttentionKeepWorkingTitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÑÑ ÑÑÐ°ÑÑÑ ÑÐ°Ð±Ð¾ÑÑ",
	        backgroundWorkAttentionKeepWorkingSubtitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÑÑ ÑÑÐ°ÑÑÑ ÑÐ°Ð±Ð¾ÑÑ Ð¸ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ¸Ð½ÑÑ ÑÐ¾ÑÐºÑ Ð² ÑÐµÐ½ÑÑÐµ Ð´Ð»Ñ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÑ Ð¾ÑÐ²ÐµÑÐ¾Ð²",
	        backgroundWorkAttentionKeepWorkingUnreadTitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÑÐ°ÑÑÑ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½Ð¾Ð³Ð¾ Ð² Â«Ð ÑÐ°Ð±Ð¾ÑÐµÂ»",
	        backgroundWorkAttentionKeepWorkingUnreadSubtitle: "ÐÑÑÐ°Ð²Ð»ÑÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² Â«Ð ÑÐ°Ð±Ð¾ÑÐµÂ» Ð¸ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÑÐ°ÑÑÑ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½Ð¾Ð³Ð¾, Ð¿Ð¾ÐºÐ° Ð²Ñ Ð½Ðµ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÐµÑÐµ Ð¾ÑÐ²ÐµÑ",
	        backgroundWorkAttentionShowUnreadTitle: "ÐÐµÑÐµÐ¼ÐµÑÐ°ÑÑ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð² Â«Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸ÑÂ»",
	        backgroundWorkAttentionShowUnreadSubtitle: "ÐÐµÑÐµÐ¼ÐµÑÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ñ Ð½ÐµÐ¿ÑÐ¾ÑÐ¸ÑÐ°Ð½Ð½ÑÐ¼Ð¸ Ð¾ÑÐ²ÐµÑÐ°Ð¼Ð¸ Ð² Â«Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸ÑÂ», Ð¿Ð¾ÐºÐ° Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÐµÑÑÑ ÑÐ¾Ð½Ð¾Ð²Ð°Ñ ÑÐ°Ð±Ð¾ÑÐ°",
	        attentionPromotionModeTitle: 'Ð¡ÐµÑÑÐ¸Ð¸, ÑÑÐµÐ±ÑÑÑÐ¸Ðµ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ',
	        attentionPromotionModeSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐµÑÑÐ¸Ð¸, Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð²Ð°Ñ Ð¸Ð»Ð¸ Ð³Ð¾ÑÐ¾Ð²ÑÐµ Ðº Ð¿ÑÐ¾Ð²ÐµÑÐºÐµ',
	        attentionPromotionModeOffTitle: 'ÐÑÑÐ°Ð²Ð»ÑÑÑ Ð½Ð° Ð¾Ð±ÑÑÐ½Ð¾Ð¼ Ð¼ÐµÑÑÐµ',
	        attentionPromotionModeOffSubtitle: 'Ð¡Ð¾ÑÑÐ°Ð½ÑÑÑ ÑÐ¿Ð¸ÑÐ¾Ðº Ñ ÑÐµÐºÑÑÐµÐ¹ Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐ¾Ð¹ Ð¸ ÑÐ¾ÑÑÐ¸ÑÐ¾Ð²ÐºÐ¾Ð¹',
	        attentionPromotionModeGlobalTitle: 'ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð²Ð²ÐµÑÑÑ',
	        attentionPromotionModeGlobalSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¾Ð´Ð½Ñ ÑÐµÐºÑÐ¸Ñ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ Ð²ÑÑÐµ Ð¾ÑÑÐ°Ð»ÑÐ½ÑÑ',
	        attentionPromotionModeWithinGroupsTitle: 'ÐÐµÑÐµÐ¼ÐµÑÐ°ÑÑ Ð²Ð²ÐµÑÑ ÑÐµÐºÑÑÐµÐ¹ Ð³ÑÑÐ¿Ð¿Ñ',
	        attentionPromotionModeWithinGroupsSubtitle: 'ÐÑÑÐ°Ð²Ð»ÑÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² Ð¸Ñ Ð¿Ð°Ð¿ÐºÐµ Ð¸Ð»Ð¸ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸',
	        reminderAutoClearOnOpenTitle: "Ð£Ð±Ð¸ÑÐ°ÑÑ Ð½Ð°Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ñ Ð¿ÑÐ¸ Ð¾ÑÐºÑÑÑÐ¸Ð¸",
	        reminderAutoClearOnOpenSubtitle: "ÐÑÐºÐ»ÑÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ ÑÐ±Ð¸ÑÐ°ÑÑ Ð½Ð°ÑÑÑÐ¿Ð¸Ð²ÑÐ¸Ðµ Ð½Ð°Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ñ Ð²ÑÑÑÐ½ÑÑ. ÐÑÐ´ÑÑÐ¸Ðµ Ð¾ÑÑÐ°ÑÑÑÑ Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¼Ð¸.",
	        attentionStandingDefaultTitle: 'ÐÑÑÐ°Ð²Ð»ÑÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² Â«Ð¢ÑÐµÐ±ÑÐµÑ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸ÑÂ»',
	        attentionStandingDefaultEnabledSubtitle: 'ÐÐ°Ð¶Ð´Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð¾ÑÑÐ°ÑÑÑÑ, Ð¿Ð¾ÐºÐ° Ð²Ñ ÐµÑ Ð½Ðµ ÑÐ±ÐµÑÑÑÐµ',
	        attentionStandingDefaultDisabledSubtitle: 'ÐÑÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ Ð¾Ð´Ð½Ð¾Ð¹',
	        attentionStandingDefaultUnavailableSubtitle: 'Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²ÑÐ±ÐµÑÐ¸ÑÐµ ÑÐ°Ð·Ð¼ÐµÑÐµÐ½Ð¸Ðµ Ð² Â«Ð¡ÐµÑÑÐ¸Ð¸, ÑÑÐµÐ±ÑÑÑÐ¸Ðµ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸ÑÂ»',
	        workingPlacementModeTitle: 'Ð¡ÐµÑÑÐ¸Ð¸ Ð² ÑÐ°Ð±Ð¾ÑÐµ',
	        workingPlacementModeSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐµÑÑÐ¸Ð¸, ÐºÐ¾ÑÐ¾ÑÑÐµ ÑÐµÐ¹ÑÐ°Ñ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ',
	        workingPlacementModeOffTitle: 'ÐÑÑÐ°Ð²Ð¸ÑÑ Ð½Ð° Ð¾Ð±ÑÑÐ½Ð¾Ð¼ Ð¼ÐµÑÑÐµ',
	        workingPlacementModeOffSubtitle: 'Ð¡Ð¾ÑÑÐ°Ð½ÑÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² ÑÐ°Ð±Ð¾ÑÐµ ÑÐ¾ÑÐ½Ð¾ Ð¿Ð¾ ÑÐµÐºÑÑÐµÐ¹ Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐµ Ð¸ ÑÐ¾ÑÑÐ¸ÑÐ¾Ð²ÐºÐµ',
	        workingPlacementModeGlobalTitle: 'ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ²ÐµÑÑÑ',
	        workingPlacementModeGlobalSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐµÐºÑÐ¸Ñ ÑÐ°Ð±Ð¾ÑÑ Ð¿Ð¾Ð´ ÑÐµÑÑÐ¸ÑÐ¼Ð¸, ÑÑÐµÐ±ÑÑÑÐ¸Ð¼Ð¸ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ',
	        workingPlacementModeWithinGroupsTitle: 'ÐÐµÑÐµÐ¼ÐµÑÑÐ¸ÑÑ Ð²Ð²ÐµÑÑ ÑÐµÐºÑÑÐµÐ¹ Ð³ÑÑÐ¿Ð¿Ñ',
	        workingPlacementModeWithinGroupsSubtitle: 'ÐÑÑÐ°Ð²Ð»ÑÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² ÑÐ°Ð±Ð¾ÑÐµ Ð² Ð¸Ñ Ð¿Ð°Ð¿ÐºÐµ Ð¸Ð»Ð¸ ÑÐ°Ð±Ð¾ÑÐµÐ¹ Ð¾Ð±Ð»Ð°ÑÑÐ¸',
	        narrowWorkingIndicatorTitle: 'ÐÐ½Ð´Ð¸ÐºÐ°ÑÐ¾Ñ ÑÐ°Ð±Ð¾ÑÑ Ð² ÑÐ·ÐºÐ¾Ð¼ ÑÐ¿Ð¸ÑÐºÐµ',
	        narrowWorkingIndicatorSpinnerSelectedSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½ÐµÐ±Ð¾Ð»ÑÑÐ¾Ð¹ Ð½ÐµÐ¹ÑÑÐ°Ð»ÑÐ½ÑÐ¹ ÑÐ¿Ð¸Ð½Ð½ÐµÑ Ð² ÑÐ·ÐºÐ¸Ñ ÑÑÑÐ¾ÐºÐ°Ñ',
	        narrowWorkingIndicatorPulseSelectedSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿ÑÐ»ÑÑÐ¸ÑÑÑÑÑÑ ÑÐ¾ÑÐºÑ Ð² ÑÐ·ÐºÐ¸Ñ ÑÑÑÐ¾ÐºÐ°Ñ',
	        narrowWorkingIndicatorSpinnerTitle: 'Ð¡Ð¿Ð¸Ð½Ð½ÐµÑ',
	        narrowWorkingIndicatorSpinnerSubtitle: 'ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÐ¹ Ð½ÐµÐ¹ÑÑÐ°Ð»ÑÐ½ÑÐ¹ ÑÐ¿Ð¸Ð½Ð½ÐµÑ, Ð¿Ð¾ÐºÐ° ÑÐµÑÑÐ¸Ñ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ.',
	        narrowWorkingIndicatorPulseTitle: 'ÐÑÐ»ÑÑÐ¸ÑÑÑÑÐ°Ñ ÑÐ¾ÑÐºÐ°',
	        narrowWorkingIndicatorPulseSubtitle: 'ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð°Ñ Ð°Ð½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°Ð½Ð½Ð°Ñ ÑÐ¾ÑÐºÐ°, Ð¿Ð¾ÐºÐ° ÑÐµÑÑÐ¸Ñ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ.',
	        workingIndicatorTitle: 'ÐÐ½Ð´Ð¸ÐºÐ°ÑÐ¾Ñ ÑÐ°Ð±Ð¾ÑÑ',
	        workingIndicatorSpinnerSelectedSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½ÐµÐ±Ð¾Ð»ÑÑÐ¾Ð¹ Ð½ÐµÐ¹ÑÑÐ°Ð»ÑÐ½ÑÐ¹ ÑÐ¿Ð¸Ð½Ð½ÐµÑ, Ð¿Ð¾ÐºÐ° ÑÐµÑÑÐ¸Ð¸ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ',
	        workingIndicatorPulseSelectedSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿ÑÐ»ÑÑÐ¸ÑÑÑÑÑÑ ÑÐ¾ÑÐºÑ, Ð¿Ð¾ÐºÐ° ÑÐµÑÑÐ¸Ð¸ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ',
	        workingIndicatorSpinnerTitle: 'Ð¡Ð¿Ð¸Ð½Ð½ÐµÑ',
	        workingIndicatorSpinnerSubtitle: 'ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÐ¹ Ð½ÐµÐ¹ÑÑÐ°Ð»ÑÐ½ÑÐ¹ ÑÐ¿Ð¸Ð½Ð½ÐµÑ, Ð¿Ð¾ÐºÐ° ÑÐµÑÑÐ¸Ñ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ.',
	        workingIndicatorPulseTitle: 'ÐÑÐ»ÑÑÐ¸ÑÑÑÑÐ°Ñ ÑÐ¾ÑÐºÐ°',
	        workingIndicatorPulseSubtitle: 'ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð°Ñ Ð°Ð½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°Ð½Ð½Ð°Ñ ÑÐ¾ÑÐºÐ°, Ð¿Ð¾ÐºÐ° ÑÐµÑÑÐ¸Ñ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ.',
	        identityDisplayTitle: 'ÐÐ´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ ÑÐµÑÑÐ¸Ð¸',
	        identityDisplaySubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿ÐµÑÐµÐ´ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸ÑÐ¼Ð¸ ÑÐµÑÑÐ¸Ð¹ Ð² ÑÐ¿Ð¸ÑÐºÐµ.',
	        identityDisplayAvatarTitle: 'ÐÐ²Ð°ÑÐ°Ñ',
	        identityDisplayAvatarSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ¾Ð·Ð´Ð°Ð½Ð½ÑÐ¹ Ð°Ð²Ð°ÑÐ°Ñ ÐºÐ°Ð¶Ð´Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.',
	        identityDisplayAgentLogoTitle: 'ÐÐ¾Ð³Ð¾ÑÐ¸Ð¿ Ð°Ð³ÐµÐ½ÑÐ°',
	        identityDisplayAgentLogoSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð»Ð¾Ð³Ð¾ÑÐ¸Ð¿ Ð°Ð³ÐµÐ½ÑÐ° ÐºÐ°Ð¶Ð´Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.',
	        identityDisplayNoneTitle: 'ÐÐµÑ',
	        identityDisplayNoneSubtitle: 'Ð¡ÐºÑÑÑÑ Ð¸Ð´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ Ð² ÑÑÑÐ¾ÐºÐ°Ñ ÑÐµÑÑÐ¸Ð¹.',
	        headerIdentityDisplayTitle: 'ÐÐ´ÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¾Ñ Ð² Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐµ ÑÐµÑÑÐ¸Ð¸',
	        headerIdentityDisplaySubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÑÑÑ Ð¿ÐµÑÐµÐ´ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸ÐµÐ¼ Ð²Ð½ÑÑÑÐ¸ ÑÐµÑÑÐ¸Ð¸.',
	        headerIdentityDisplayAvatarTitle: 'ÐÐ²Ð°ÑÐ°Ñ',
	        headerIdentityDisplayAvatarSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð°Ð²Ð°ÑÐ°Ñ ÑÐµÑÑÐ¸Ð¸.',
	        headerIdentityDisplayAgentLogoTitle: 'ÐÐ¾Ð³Ð¾ÑÐ¸Ð¿ Ð°Ð³ÐµÐ½ÑÐ°',
	        headerIdentityDisplayAgentLogoSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð»Ð¾Ð³Ð¾ÑÐ¸Ð¿ Ð°Ð³ÐµÐ½ÑÐ°, Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÐµÐ³Ð¾ ÑÐµÑÑÐ¸Ñ.',
	        headerIdentityDisplayNoneTitle: 'ÐÐ¸ÑÐµÐ³Ð¾',
	        headerIdentityDisplayNoneSubtitle: 'ÐÐ°ÑÐ¸Ð½Ð°ÑÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº Ñ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÑÐ¸Ð¸.',
	        activeColorTitle: 'ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ²ÐµÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°',
	        activeColorSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ²ÐµÑ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°.',
	        activeColorActivityAndAttentionTitle: 'ÐÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ Ð¸ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ðµ',
	        activeColorActivityAndAttentionSubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ²ÐµÑ Ð´Ð»Ñ ÑÐ°Ð±Ð¾ÑÐ°ÑÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¹ Ð¸ ÑÐµÑÑÐ¸Ð¹, ÑÑÐµÐ±ÑÑÑÐ¸Ñ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ.',
	        activeColorAttentionOnlyTitle: 'Ð¢Ð¾Ð»ÑÐºÐ¾ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ðµ',
	        activeColorAttentionOnlySubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ²ÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÐµÑÑÐ¸Ð¹, ÑÑÐµÐ±ÑÑÑÐ¸Ñ Ð²Ð°ÑÐµÐ³Ð¾ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ.',
	        activeColorAllActiveTitle: 'ÐÑÐµ Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸',
	        activeColorAllActiveSubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ²ÐµÑ Ð´Ð»Ñ ÐºÐ°Ð¶Ð´Ð¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð¹ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.',
	        folderSortModeTitle: 'ÐÐ¾ÑÑÐ´Ð¾Ðº Ð¿Ð°Ð¿Ð¾Ðº',
	        folderSortModeSubtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð¿Ð°Ð¿ÐºÐ¸ Ð¸ ÑÐµÑÑÐ¸Ð¸ ÑÐ°ÑÐ¿Ð¾Ð»Ð°Ð³Ð°ÑÑÑÑ Ð² ÑÐ¿Ð¸ÑÐºÐµ.',
	        folderSortModeFoldersFirstTitle: 'Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð¿Ð°Ð¿ÐºÐ¸',
	        folderSortModeFoldersFirstSubtitle: 'ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿Ð°Ð¿ÐºÐ¸ Ð½Ð°Ð´ ÑÐµÑÑÐ¸ÑÐ¼Ð¸ Ð² ÐºÐ°Ð¶Ð´Ð¾Ð¼ ÑÐ°Ð±Ð¾ÑÐµÐ¼ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ðµ Ð¸Ð»Ð¸ Ð¿Ð°Ð¿ÐºÐµ.',
	        folderSortModeMixedTitle: 'ÐÐ¿ÐµÑÐµÐ¼ÐµÑÐºÑ Ñ ÑÐµÑÑÐ¸ÑÐ¼Ð¸',
	        folderSortModeMixedSubtitle: 'Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð¿Ð°Ð¿ÐºÐ°Ð¼ Ð¸ ÑÐµÑÑÐ¸ÑÐ¼ ÑÐ¾ÑÑÐ°Ð½ÑÑÑ ÑÐ¾ÑÐ½ÑÐ¹ Ð¾Ð±ÑÐ¸Ð¹ Ð¿Ð¾ÑÑÐ´Ð¾Ðº.',
	        sectionModeTitle: 'Ð Ð°Ð·Ð´ÐµÐ»Ñ ÑÐµÑÑÐ¸Ð¹',
	        sectionModeActivitySelectedSubtitle: 'Ð Ð°Ð·Ð´ÐµÐ»ÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ Ð¸ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸',
	        sectionModeSingleSelectedSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð·Ð´ÐµÐ» ÑÐµÑÑÐ¸Ð¹, ÑÐ³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð¿Ð¾ workspace',
	        sectionModeActivityTitle: 'ÐÐºÑÐ¸Ð²Ð½ÑÐµ Ð¸ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ',
	        sectionModeActivitySubtitle: 'Ð Ð°Ð·Ð´ÐµÐ»ÑÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸ Ð¿ÐµÑÐµÐ´ Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐ¾Ð¹ Ð¿Ð¾ workspace.',
	        sectionModeSingleTitle: 'ÐÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð²Ð¼ÐµÑÑÐµ',
	        sectionModeSingleSubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð·Ð´ÐµÐ» ÑÐµÑÑÐ¸Ð¹ Ð¸ ÑÐ¾ÑÑÐ°Ð½ÑÑÑ Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÑ Ð¿Ð¾ workspace Ð´Ð»Ñ ÐºÐ°Ð¶Ð´Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.',
	        workspacePathDisplayTitle: 'ÐÐ¼ÐµÐ½Ð° ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²',
	        workspacePathDisplayNameSelectedSubtitle: 'ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¸Ð¼Ñ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ¹ Ð¿Ð°Ð¿ÐºÐ¸',
	        workspacePathDisplayPathSelectedSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð»Ð½ÑÐ¹ Ð¿ÑÑÑ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð°',
	        workspacePathDisplayName: 'ÐÐ¼Ñ Ð¿Ð°Ð¿ÐºÐ¸',
	        workspacePathDisplayNameDescription: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ ÑÐµÐ³Ð¼ÐµÐ½Ñ Ð¿ÑÑÐ¸, ÐµÑÐ»Ð¸ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾ Ð½Ðµ Ð¿ÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°Ð½Ð¾.',
	        workspacePathDisplayPath: 'ÐÐ¾Ð»Ð½ÑÐ¹ Ð¿ÑÑÑ',
	        workspacePathDisplayPathDescription: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾ÑÐ¼Ð°ÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð¿ÑÑÑ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð°, ÐµÑÐ»Ð¸ Ð¾Ð½Ð¾ Ð½Ðµ Ð¿ÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°Ð½Ð¾.',
	        workspaceFaviconsTitle: 'Ð¤Ð°Ð²Ð¸ÐºÐ¾Ð½Ñ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²',
	        workspaceFaviconsEnabledSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½Ð°Ð¹Ð´ÐµÐ½Ð½ÑÐµ ÑÐ°Ð²Ð¸ÐºÐ¾Ð½Ñ Ð¿ÑÐ¾ÐµÐºÑÐ° ÑÑÐ´Ð¾Ð¼ Ñ Ð¸Ð¼ÐµÐ½Ð°Ð¼Ð¸ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²',
	        workspaceFaviconsDisabledSubtitle: 'Ð¡ÐºÑÑÐ²Ð°ÑÑ ÑÐ°Ð²Ð¸ÐºÐ¾Ð½Ñ Ð¿ÑÐ¾ÐµÐºÑÐ° Ð² Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°Ñ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²',
	        workspaceMachineSubtitlesTitle: 'ÐÐ¼ÐµÐ½Ð° Ð¼Ð°ÑÐ¸Ð½',
	        workspaceMachineSubtitlesEnabledSubtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¸Ð¼Ñ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¿Ð¾Ð´ Ð¸Ð¼ÐµÐ½Ð°Ð¼Ð¸ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ², ÐºÐ¾Ð³Ð´Ð° ÑÑÐ¾ Ð½ÑÐ¶Ð½Ð¾',
	        workspaceMachineSubtitlesDisabledSubtitle: 'Ð¡ÐºÑÑÐ²Ð°ÑÑ Ð¸Ð¼ÐµÐ½Ð° Ð¼Ð°ÑÐ¸Ð½ Ð² Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°Ñ ÑÐ°Ð±Ð¾ÑÐ¸Ñ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²',
	      },
	    mobileWorkspaceExperience: {
	        groupTitle: 'ÐÐ¾Ð±Ð¸Ð»ÑÐ½Ð¾Ðµ ÑÐ°Ð±Ð¾ÑÐµÐµ Ð¿ÑÐ¾ÑÑÑÐ°Ð½ÑÑÐ²Ð¾',
	        groupFooter: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐµÐ¼, ÐºÐ°Ðº ÑÐºÑÐ°Ð½Ñ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÐ³Ð°Ð½Ð¸Ð·Ð¾Ð²Ð°Ð½Ñ Ð½Ð° ÑÐµÐ»ÐµÑÐ¾Ð½Ð°Ñ.',
	        title: 'Ð ÐµÐ¶Ð¸Ð¼ ÐºÐ¾ÐºÐ¿Ð¸ÑÐ°',
	        subtitle: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÐºÐµÑ Ð´Ð»Ñ ÑÐµÐ»ÐµÑÐ¾Ð½Ð° Ð²Ð½ÑÑÑÐ¸ ÑÐµÑÑÐ¸Ð¹.',
	        options: {
	            cockpitTitle: 'ÐÐ¾ÐºÐ¿Ð¸Ñ',
	            cockpitSubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð¸Ð¶Ð½Ð¸Ðµ Ð²ÐºÐ»Ð°Ð´ÐºÐ¸ Ð´Ð»Ñ ÑÐ°ÑÐ°, ÑÐ°Ð¹Ð»Ð¾Ð², Git, Ð²ÐºÐ»Ð°Ð´Ð¾Ðº Ð¸ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°.',
	            classicTitle: 'ÐÐ»Ð°ÑÑÐ¸ÑÐµÑÐºÐ¸Ð¹',
	            classicSubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿ÑÐµÐ¶Ð½Ð¸Ð¹ Ð¼Ð°ÐºÐµÑ ÑÐºÑÐ°Ð½Ð° ÑÐµÑÑÐ¸Ð¸.',
	        },
	    },
	    cockpitSwipeNavigation: {
	        title: 'Ð¡Ð²Ð°Ð¹Ð¿ Ð¼ÐµÐ¶Ð´Ñ ÑÐµÑÑÐ¸ÑÐ¼Ð¸',
	        enabledSubtitle: 'ÐÑÐ¾Ð²ÐµÐ´Ð¸ÑÐµ Ð¿Ð¾ Ð½Ð¸Ð¶Ð½ÐµÐ¹ Ð¿Ð°Ð½ÐµÐ»Ð¸, ÑÑÐ¾Ð±Ñ ÑÐ¼ÐµÐ½Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ',
	        disabledSubtitle: 'Ð¡Ð²Ð°Ð¹Ð¿Ñ Ð¿Ð¾ Ð½Ð¸Ð¶Ð½ÐµÐ¹ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð½Ðµ Ð¼ÐµÐ½ÑÑÑ ÑÐµÑÑÐ¸Ñ',
	    },
	    input: {
	        title: 'ÐÐ½ÐµÑÐ½Ð¸Ð¹ Ð²Ð¸Ð´ Ð²Ð²Ð¾Ð´Ð°',
	        footer: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð²Ð½ÐµÑÐ½Ð¸Ð¹ Ð²Ð¸Ð´ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð²Ð²Ð¾Ð´Ð° Ð°Ð³ÐµÐ½ÑÐ°.',
	    },
        detailedBehavior: {
            title: 'ÐÐ¾Ð´ÑÐ¾Ð±Ð½Ð¾Ðµ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸',
            footer: 'ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð¾ÑÐ´ÐµÐ»ÑÐ½ÑÐµ ÑÑÑÐ°Ð½Ð¸ÑÑ Ð´Ð»Ñ Ð²Ð²Ð¾Ð´Ð°, Ð»Ð¸Ð¼Ð¸ÑÐ¾Ð² Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°, Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¸ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°.',
        },
        rootGroups: {
            launchDefaults: { title: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ', footer: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð½Ð°ÑÐ¸Ð½Ð°ÑÑÑÑ Ð½Ð¾Ð²ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¸ ÐºÐ°ÐºÐ¸Ðµ Ð²Ð°ÑÐ¸Ð°Ð½ÑÑ Ð·Ð°Ð¿Ð¾Ð¼Ð¸Ð½Ð°ÑÑÑÑ.' },
            listOrganization: { title: 'ÐÑÐ³Ð°Ð½Ð¸Ð·Ð°ÑÐ¸Ñ ÑÐ¿Ð¸ÑÐºÐ° ÑÐµÑÑÐ¸Ð¹', footer: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¿Ð¾ÑÑÐ´Ð¾Ðº, Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÑ, ÑÐ°Ð·Ð´ÐµÐ»Ñ, Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¸ ÑÑÐ°Ð½Ð´Ð°ÑÑÐ½ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.' },
            rowDetails: { title: 'ÐÐµÑÐ°Ð»Ð¸ ÑÑÑÐ¾Ðº ÑÐµÑÑÐ¸Ð¹', footer: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ¸Ðµ Ð¼ÐµÑÐºÐ¸ Ð¸ Ð²Ð¸Ð·ÑÐ°Ð»ÑÐ½ÑÐµ Ð´ÐµÑÐ°Ð»Ð¸ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑÑÑ Ð² ÐºÐ°Ð¶Ð´Ð¾Ð¹ ÑÑÑÐ¾ÐºÐµ ÑÐµÑÑÐ¸Ð¸.' },
            activitySignals: { title: 'Ð¡Ð¸Ð³Ð½Ð°Ð»Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸ Ð¸ ÑÑÐ°ÑÑÑÐ°', footer: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ, ÐºÐ°Ðº Ð²ÑÐ´ÐµÐ»ÑÑÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ, Ð²ÑÐ¿Ð¾Ð»Ð½ÑÑÑÐ¸ÐµÑÑ Ð¸ ÑÑÐµÐ±ÑÑÑÐ¸Ðµ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ ÑÐµÑÑÐ¸Ð¸.' },
            mobileLayout: { title: 'ÐÐ¾Ð±Ð¸Ð»ÑÐ½Ð°Ñ ÐºÐ¾Ð¼Ð¿Ð¾Ð½Ð¾Ð²ÐºÐ° ÑÐµÑÑÐ¸Ð¸', footer: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ ÐºÐ¾Ð¼Ð¿Ð¾Ð½Ð¾Ð²ÐºÑ ÑÐµÐ»ÐµÑÐ¾Ð½Ð°, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÑ Ð²Ð½ÑÑÑÐ¸ ÑÐµÑÑÐ¸Ð¹. Ð ÑÐµÐ¶Ð¸Ð¼Ðµ ÐºÐ¾ÐºÐ¿Ð¸ÑÐ° ÑÐ²Ð°Ð¹Ð¿ Ð²Ð»ÐµÐ²Ð¾ Ð¸Ð»Ð¸ Ð²Ð¿ÑÐ°Ð²Ð¾ Ð¿Ð¾ Ð½Ð¸Ð¶Ð½ÐµÐ¹ Ð¿Ð°Ð½ÐµÐ»Ð¸ Ð¿ÐµÑÐµÑÐ¾Ð´Ð¸Ñ Ðº ÑÐ»ÐµÐ´ÑÑÑÐµÐ¹ Ð¸Ð»Ð¸ Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸ Ð² Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ¼ ÑÐ²Ð¸Ð´ÐµÐ½Ð½Ð¾Ð¼ Ð¿Ð¾ÑÑÐ´ÐºÐµ ÑÐ¿Ð¸ÑÐºÐ°.' },
            agentPersonalization: { title: 'ÐÐ½ÑÑÑÑÐºÑÐ¸Ð¸ prompt Ð´Ð»Ñ Ð°Ð³ÐµÐ½ÑÐ°', footer: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¸Ð½ÑÑÑÑÐºÑÐ¸Ð¸, ÐºÐ¾ÑÐ¾ÑÑÐµ Ð¿ÑÐ¾ÑÑÑ Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð½Ð°Ð·ÑÐ²Ð°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¸ Ð¿ÑÐµÐ´Ð»Ð°Ð³Ð°ÑÑ Ð¾ÑÐ²ÐµÑÑ.' },
        },
        composer: {
            title: 'ÐÐ²Ð¾Ð´ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ°',
            entrySubtitle: 'ÐÑÐ¿ÑÐ°Ð²ÐºÐ° Ð¿Ð¾ Enter, Ð¸ÑÑÐ¾ÑÐ¸Ñ, Ð²Ð½ÐµÑÐ½Ð¸Ð¹ Ð²Ð¸Ð´ Ð²Ð²Ð¾Ð´Ð° Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ°, ÐºÐ¾Ð³Ð´Ð° Ð°Ð³ÐµÐ½Ñ Ð·Ð°Ð½ÑÑ.',
        },
        providerLimits: {
            title: 'ÐÐ¸Ð¼Ð¸ÑÑ Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°',
            entrySubtitle: 'ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿Ð¾ÑÐ»Ðµ Ð»Ð¸Ð¼Ð¸ÑÐ¾Ð² Ð¸ Ð¸Ð½Ð´Ð¸ÐºÐ°ÑÐ¾Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ ÑÑÐ´Ð¾Ð¼ Ñ Ð²Ð²Ð¾Ð´Ð¾Ð¼.',
        },
        resume: {
            title: 'ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¸ Ð¿ÐµÑÐµÐ´Ð°ÑÐ°',
            entrySubtitle: 'ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÑÐµÐ· Ð¿Ð¾Ð²ÑÐ¾Ñ transcript Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÐµÑÐµÐ½Ð¾ÑÐ° ÑÐµÑÑÐ¸Ð¹ Ð¼ÐµÐ¶Ð´Ñ Ð¼Ð°ÑÐ¸Ð½Ð°Ð¼Ð¸.',
        },
        runtime: {
            title: 'Ð¡ÑÐµÐ´Ð° Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð¸ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»',
            entrySubtitle: 'Tmux, Ð¾ÐºÐ½Ð° Windows Terminal Ð¸ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾ÑÑÑ Terminal Connect.',
        },
    banners: {
        title: 'ÐÐ°Ð½Ð½ÐµÑÑ',
        footer: 'ÐÐ°Ð½Ð½ÐµÑÑ Ð½Ð°Ð´ Ð¿Ð¾Ð»ÐµÐ¼ Ð²Ð²Ð¾Ð´Ð° Ð¼Ð¾Ð¶Ð½Ð¾ ÑÐ²ÐµÑÐ½ÑÑÑ Ð² Ð·Ð½Ð°ÑÐ¾Ðº ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ. ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð·Ð°Ð¿Ð¾Ð¼Ð¸Ð½Ð°ÑÑ Ð»Ð¸ ÑÑÐ¾.',
        rememberVisibilityTitle: 'ÐÐ°Ð¿Ð¾Ð¼Ð¸Ð½Ð°ÑÑ Ð²Ð¸Ð´Ð¸Ð¼Ð¾ÑÑÑ Ð±Ð°Ð½Ð½ÐµÑÐ¾Ð²',
        rememberVisibilitySubtitle: 'ÐÐ°ÐºÑÑÑÑÐµ Ð±Ð°Ð½Ð½ÐµÑÑ Ð¾ÑÑÐ°ÑÑÑÑ ÑÐºÑÑÑÑÐ¼Ð¸ Ð²Ð¾ Ð²ÑÐµÑ ÑÐµÑÑÐ¸ÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
        resetHiddenTitle: 'ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð²ÑÐµ ÑÐºÑÑÑÑÐµ Ð±Ð°Ð½Ð½ÐµÑÑ',
        resetHiddenSubtitle: 'ÐÑÐ¸ÑÑÐ¸ÑÑ ÑÐ¿Ð¸ÑÐ¾Ðº Ð±Ð°Ð½Ð½ÐµÑÐ¾Ð², ÑÐºÑÑÑÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.',
    },
    inputBehavior: {
        keepFocusTitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÑÑ ÑÐ¾ÐºÑÑ Ð² ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐµ Ð¿Ð¾ÑÐ»Ðµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸",
        keepFocusSubtitle: "ÐÑÑÐ°Ð²Ð°ÑÑÑÑ Ð² Ð¿Ð¾Ð»Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ, ÑÑÐ¾Ð±Ñ ÑÑÐ°Ð·Ñ Ð½Ð°Ð¿Ð¸ÑÐ°ÑÑ ÑÐ»ÐµÐ´ÑÑÑÐµÐµ.",
        typeToFocusTitle: "ÐÐµÑÐ°ÑÐ°ÑÑ Ð¾ÑÐºÑÐ´Ð° ÑÐ³Ð¾Ð´Ð½Ð¾",
        typeToFocusSubtitle: "ÐÐ°ÑÐ½Ð¸ÑÐµ Ð¿ÐµÑÐ°ÑÐ°ÑÑ Ð²Ð½Ðµ ÑÐµÐºÑÑÐ¾Ð²Ð¾Ð³Ð¾ Ð¿Ð¾Ð»Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÐµÑÐµÐ¹ÑÐ¸ Ð² Ð¿Ð¾Ð»Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
        title: 'ÐÐ¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð²Ð²Ð¾Ð´Ð°',
        footer: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÑ Ð¿Ð¾ Enter Ð¸ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¸ÑÑÐ¾ÑÐ¸Ð¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹.',
        enterToSendEnabledNativeSubtitle: 'ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Enter, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ',
    },
    windows: {
        title: 'Windows',
        defaultModeTitle: 'Ð ÐµÐ¶Ð¸Ð¼ ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Windows Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
        windowNameTitle: 'ÐÐ¼Ñ Ð¾ÐºÐ½Ð° Windows Terminal',
        windowNamePlaceholder: 'happier',
        windowNameHint: 'Ð¡ÐµÑÑÐ¸Ð¸, Ð¾ÑÐºÑÑÑÑÐµ Ð² Windows Terminal, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ ÑÑÐ¾ Ð¸Ð¼ÐµÐ½Ð¾Ð²Ð°Ð½Ð½Ð¾Ðµ Ð¾ÐºÐ½Ð¾, ÑÑÐ¾Ð±Ñ Ð½Ð¾Ð²ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¼Ð¾Ð³Ð»Ð¸ Ð¿Ð¾ÑÐ²Ð»ÑÑÑÑÑ ÐºÐ°Ðº Ð²ÐºÐ»Ð°Ð´ÐºÐ¸.',
    },
    advanced: {
        title: 'ÐÐ¾Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»ÑÐ½Ð¾',
    },
    messageSending: {
      inactiveResumePolicyTitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¾Ðµ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿Ð¾ÑÐ»Ðµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸",
      inactiveResumePolicySubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Happier Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð´ÐµÐ»Ð°ÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ Ð² Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÑ ÑÐµÑÑÐ¸Ñ.",
      inactiveResumePolicy: {
        whenAvailableTitle: "Ð¡ÐµÐ¹ÑÐ°Ñ Ð¸Ð»Ð¸ Ð¿Ð¾ÑÐ»Ðµ Ð²Ð¾Ð·Ð²ÑÐ°ÑÐµÐ½Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ñ",
        whenAvailableSubtitle: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ°Ð·Ñ, ÐµÑÐ»Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½Ð°; Ð¸Ð½Ð°ÑÐµ Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð¿Ð¾ÑÐ»Ðµ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ daemon.",
        onlineOnlyTitle: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ð° Ð¾Ð½Ð»Ð°Ð¹Ð½",
        onlineOnlySubtitle: "ÐÐ¾Ð¿ÑÐ¾Ð±Ð¾Ð²Ð°ÑÑ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð· Ð¿ÑÐ¸ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐµ. ÐÑÐ»Ð¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°, Ð¾ÑÑÐ°Ð²Ð¸ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸.",
        manualTitle: "ÐÐ¸ÐºÐ¾Ð³Ð´Ð° Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸",
        manualSubtitle: "ÐÑÐµÐ³Ð´Ð° Ð¾ÑÑÐ°Ð²Ð»ÑÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸ Ð´Ð¾ ÑÑÑÐ½Ð¾Ð³Ð¾ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÑÑÐ¸Ð¸.",
      },
      title: "ÐÑÐ¿ÑÐ°Ð²ÐºÐ° ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
      footer: 'ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Ð¿ÑÐ¾Ð¸ÑÑÐ¾Ð´Ð¸Ñ, ÐºÐ¾Ð³Ð´Ð° Ð²Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ ÑÐ°Ð±Ð¾ÑÑ Ð°Ð³ÐµÐ½ÑÐ°.',
      busySend: {
        addToTurnTitle: 'ÐÐ°Ð¿ÑÐ°Ð²Ð¸ÑÑ Ð² ÑÐµÐºÑÑÐ¸Ð¹ ÑÐ¾Ð´',
        addToTurnSubtitle: 'ÐÐ³ÐµÐ½Ñ ÑÑÐ°Ð·Ñ ÑÐ¸ÑÐ°ÐµÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÐµÑ ÑÐ°Ð±Ð¾ÑÑ, ÐºÐ°Ðº Ð¿ÑÐ¸ Ð²Ð²Ð¾Ð´Ðµ Ð² ÐµÐ³Ð¾ ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½Ð¾Ð¼ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ. ÐÑÐ»Ð¸ Ð¾Ð½ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐ¸Ð½ÑÑÑ ÐµÐ³Ð¾ Ð¿Ð¾ÑÑÐµÐ´Ð¸ ÑÐ¾Ð´Ð°, ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¶Ð´ÑÑ Ð² Â«ÐÐ¶Ð¸Ð´Ð°ÑÑÐ¸ÑÂ» Ð´Ð¾ ÐºÐ¾Ð½ÑÐ° ÑÐ¾Ð´Ð°.',
        waitForTurnTitle: 'Ð Ð¾ÑÐµÑÐµÐ´Ñ Ð´Ð¾ ÐºÐ¾Ð½ÑÐ° ÑÐ¾Ð´Ð°',
        waitForTurnSubtitle: 'Ð¡Ð¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¾ÑÑÐ°ÑÑÑÑ Ð² Â«ÐÐ¶Ð¸Ð´Ð°ÑÑÐ¸ÑÂ», Ð³Ð´Ðµ ÐµÐ³Ð¾ Ð¼Ð¾Ð¶Ð½Ð¾ Ð¸Ð·Ð¼ÐµÐ½Ð¸ÑÑ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÑÑÐ°Ð²Ð¸ÑÑ, Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑÑÑ Ð¿Ð¾ÑÐ»Ðµ ÑÐ¾Ð´Ð°.',
        interruptTitle: 'ÐÑÐµÑÐ²Ð°ÑÑ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ',
        interruptSubtitle: 'ÐÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑ ÑÐ°Ð±Ð¾ÑÑ Ð°Ð³ÐµÐ½ÑÐ° Ð¸ ÑÑÐ°Ð·Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.',
      },
      inactiveSessionsTitle: 'ÐÐµÐ°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÐ°Ð½ÑÑ',
      inactiveSessionsFooter: 'ÐÑÐ¸Ð¼ÐµÐ½ÑÐµÑÑÑ Ð¿ÑÐ¸ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐµ Ð² ÑÐµÐ°Ð½Ñ, Ð°Ð³ÐµÐ½Ñ ÐºÐ¾ÑÐ¾ÑÐ¾Ð³Ð¾ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½ Ð¸Ð»Ð¸ Ð¼Ð°ÑÐ¸Ð½Ð° Ð½Ðµ Ð² ÑÐµÑÐ¸.',
        pendingDrainModeTitle: "ÐÐ±ÑÐ°Ð±Ð¾ÑÐºÐ° Ð¾ÑÐµÑÐµÐ´Ð¸ Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ñ",
        pendingDrainModeFooter:
          "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð·Ð°Ð±Ð¸ÑÐ°ÐµÑ Ð»Ð¸ Ð°Ð³ÐµÐ½Ñ Ð¾Ð´Ð½Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð¿ÑÐ¸ ÐºÐ°Ð¶Ð´Ð¾Ð¹ Ð³Ð¾ÑÐ¾Ð²Ð½Ð¾ÑÑÐ¸ Ð¸Ð»Ð¸ Ð¾Ð±ÑÐ°Ð±Ð°ÑÑÐ²Ð°ÐµÑ Ð²ÑÑ Ð¾ÑÐµÑÐµÐ´Ñ Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ñ ÑÑÐ°Ð·Ñ.",
        pendingDrainMode: {
          oneAtATimeTitle: "ÐÐ¾ Ð¾Ð´Ð½Ð¾Ð¼Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
          oneAtATimeSubtitle:
            "ÐÐ±ÑÐ°Ð±Ð°ÑÑÐ²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÑÐ»ÐµÐ´ÑÑÑÐµÐµ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐµÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ð·, ÐºÐ¾Ð³Ð´Ð° Ð°Ð³ÐµÐ½Ñ Ð³Ð¾ÑÐ¾Ð².",
          drainAllTitle: "ÐÐ±ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð²ÑÑ Ð¾ÑÐµÑÐµÐ´Ñ",
          drainAllSubtitle:
            "ÐÐ±ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð²ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸ Ð²Ð¼ÐµÑÑÐµ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¹ Ð³Ð¾ÑÐ¾Ð²Ð½Ð¾ÑÑÐ¸ (ÑÑÐ°ÑÐ¾Ðµ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ).",
        },
        pendingDeliveryTimingTitle: "ÐÐ¾Ð³Ð´Ð° Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð¾ÑÐµÑÐµÐ´Ñ",
        pendingDeliveryTimingFooter:
          "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð»Ð¸ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¿Ð¾ÑÐ»Ðµ Ð³Ð¾ÑÐ¾Ð²Ð½Ð¾ÑÑÐ¸ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ð³Ð¾ Ð¾ÑÐ²ÐµÑÐ° Ð¸Ð»Ð¸ Ð¶Ð´Ð°ÑÑ, Ð¿Ð¾ÐºÐ° Ð²ÑÑ Ð¾ÑÑÐ»ÐµÐ¶Ð¸Ð²Ð°ÐµÐ¼Ð°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ runtime ÑÑÐ°Ð½ÐµÑ Ð½ÐµÐ°ÐºÑÐ¸Ð²Ð½Ð¾Ð¹.",
        pendingDeliveryTiming: {
          afterForegroundReadyTitle: "ÐÐ¾ÑÐ»Ðµ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ð³Ð¾ Ð¾ÑÐ²ÐµÑÐ°",
          afterForegroundReadySubtitle:
            "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ, ÐºÐ°Ðº ÑÐ¾Ð»ÑÐºÐ¾ Ð°Ð³ÐµÐ½Ñ Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐ¸Ð½ÑÑÑ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¹ ÑÐ¾Ð´.",
          afterRuntimeIdleTitle: "ÐÐ¾Ð³Ð´Ð° runtime Ð½ÐµÐ°ÐºÑÐ¸Ð²ÐµÐ½",
          afterRuntimeIdleSubtitle:
            "ÐÐµÑÐ¶Ð°ÑÑ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð¾ÑÐµÑÐµÐ´Ð¸, Ð¿Ð¾ÐºÐ° Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÐµÑÑÑ Ð¾ÑÑÐ»ÐµÐ¶Ð¸Ð²Ð°ÐµÐ¼Ð°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ runtime.",
        },
        nonSteerablePromptTitle: 'ÐÐ¾Ð³Ð´Ð° ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð½ÐµÐ»ÑÐ·Ñ Ð½Ð°Ð¿ÑÐ°Ð²Ð¸ÑÑ Ð² Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ ÑÐ¾Ð´',
        nonSteerablePromptFooter: 'Ð¡Ð¼ÐµÐ½Ð° ÑÐµÐ¶Ð¸Ð¼Ð° ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¸ /clear Ð¸Ð»Ð¸ /compact Ð½Ðµ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ Ð² ÑÐµÑÐµÐ´Ð¸Ð½Ðµ ÑÐ¾Ð´Ð°. ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Happier Ð´ÐµÐ»Ð°ÐµÑ Ñ ÑÐ°ÐºÐ¸Ð¼Ð¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÐ¼Ð¸, Ð¿Ð¾ÐºÐ° Ð°Ð³ÐµÐ½Ñ Ð·Ð°Ð½ÑÑ.',
        nonSteerablePrompt: {
            askTitle: 'Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ð·',
            askSubtitle: 'ÐÑÐµÐ´Ð»Ð°Ð³Ð°ÑÑ Â«ÐÑÐµÑÐ²Ð°ÑÑ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐµÐ¹ÑÐ°ÑÂ» Ð¸Ð»Ð¸ Â«Ð Ð¾ÑÐµÑÐµÐ´Ñ Ð¿Ð¾ÑÐ»Ðµ ÑÐ¾Ð´Ð°Â».',
            queueSilentlyTitle: 'Ð Ð¾ÑÐµÑÐµÐ´Ñ Ð±ÐµÐ· Ð²Ð¾Ð¿ÑÐ¾ÑÐ°',
            queueSilentlySubtitle: 'ÐÐ¾Ð¼ÐµÑÐ°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð² ÐÐ¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð±ÐµÐ· Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ñ.',
            offTitle: 'ÐÑÐºÐ». (ÐºÐ°Ðº ÑÐ°Ð½ÑÑÐµ)',
            offSubtitle: 'ÐÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÐºÐ°Ðº ÑÐ°Ð½ÑÑÐµ, Ð´Ð°Ð¶Ðµ ÐµÑÐ»Ð¸ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ Ð½Ðµ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑÑ Ð² ÑÐµÑÐµÐ´Ð¸Ð½Ðµ ÑÐ¾Ð´Ð°.',
        },
      },
      usageLimitRecovery: {
        title: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿Ð¾ÑÐ»Ðµ Ð»Ð¸Ð¼Ð¸ÑÐ° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
        footer:
          "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÑÑÐ¾ Happier Ð´ÐµÐ»Ð°ÐµÑ, ÐºÐ¾Ð³Ð´Ð° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¿ÑÐ¾ÑÐ¸Ñ Ð¿Ð¾Ð´Ð¾Ð¶Ð´Ð°ÑÑ Ð¿ÐµÑÐµÐ´ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸ÐµÐ¼.",
        modeTitle: "ÐÐ¾Ð³Ð´Ð° Ð´Ð¾ÑÑÐ¸Ð³Ð½ÑÑ Ð»Ð¸Ð¼Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ",
        askTitle: "Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ð·",
        askSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ ÑÐµÑÑÐ¸Ð¸ Ð¿ÐµÑÐµÐ´ Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸ÐµÐ¼ Ð¸Ð»Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¾Ð¼.",
        askSelectedSubtitle: "Ð¡Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ´ Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸ÐµÐ¼ Ð¸Ð»Ð¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¾Ð¼.",
        autoWaitTitle: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸",
        autoWaitSubtitle:
          "ÐÐ´Ð°ÑÑ Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ, ÐºÐ¾Ð³Ð´Ð° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ ÑÐ¾Ð¾Ð±ÑÐ¸Ñ, ÑÑÐ¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ ÑÐ½Ð¾Ð²Ð° Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾.",
        autoWaitSelectedSubtitle: "ÐÐ´Ð°ÑÑ Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸.",
        resumePromptTitle: "ÐÑÐ¾Ð¼Ð¿Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ñ",
        resumePromptStandardTitle: "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð¿ÑÐ¾Ð¼Ð¿Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ñ",
        resumePromptStandardSubtitle:
          "ÐÐ¾ÑÐ»Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¿Ð¾Ð¿ÑÐ¾ÑÐ¸ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ñ Ð¿ÑÐµÑÐ²Ð°Ð½Ð½Ð¾Ð³Ð¾ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°.",
        resumePromptStandardSelectedSubtitle:
          "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð¿ÑÐ¾Ð¼Ð¿Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ñ Ð¿Ð¾ÑÐ»Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
        resumePromptOffTitle: "ÐÐµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸",
        resumePromptOffSubtitle:
          "ÐÑÑÐ°Ð²Ð¸ÑÑ ÑÐµÑÑÐ¸Ñ Ð² Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ð¸ ÑÑÑÐ½Ð¾Ð³Ð¾ Ð²Ð²Ð¾Ð´Ð° Ð¿Ð¾ÑÐ»Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
        resumePromptOffSelectedSubtitle:
          "ÐÐ¶Ð¸Ð´Ð°ÑÑ ÑÑÑÐ½Ð¾Ð³Ð¾ Ð²Ð²Ð¾Ð´Ð° Ð¿Ð¾ÑÐ»Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
        resumePromptCustomTitle: "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ²Ð¾Ð¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ",
        resumePromptCustomSubtitle:
          "ÐÐ¾ÑÐ»Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½ÑÐ¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ñ.",
        resumePromptCustomSelectedSubtitle:
          "ÐÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÑÐ²Ð¾Ð¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ñ Ð¿Ð¾ÑÐ»Ðµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
        customResumePromptTitle: "Ð¡Ð²Ð¾Ð¹ Ð¿ÑÐ¾Ð¼Ð¿Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ñ",
        customResumePromptPlaceholder: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ð¹ Ñ ÑÐ¾Ð³Ð¾ Ð¼ÐµÑÑÐ°, Ð³Ð´Ðµ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ð»ÑÑ.",
      },
      providerUsageGauge: {
          numberTitle: "Ð§Ð¸ÑÐ»Ð¾ Ð² ÑÐµÐ½ÑÑÐµ ÐºÐ¾Ð»ÐµÑ",
          numberSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð»Ð¸Ð¼Ð¸Ñ Ð´Ð»Ñ ÑÐ¸ÑÐ»Ð° Ð²Ð½ÑÑÑÐ¸ ÐºÐ¾Ð»ÐµÑ. ÐÑÐ»Ð¸ Ð¾Ð½ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÐ°Ð¼ÑÐ¹ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐ¸Ð²Ð°ÑÑÐ¸Ð¹ Ð»Ð¸Ð¼Ð¸Ñ.",
        title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
        footer:
          "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¸Ð½Ð´Ð¸ÐºÐ°ÑÐ¾ÑÑ ÑÐµÐ´Ð°ÐºÑÐ¾ÑÐ° Ð´Ð»Ñ Ð²ÑÐµÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð². ÐÐ½Ð¸ ÑÑÐ¸ÑÑÐ²Ð°ÑÑ Ð»Ð¸Ð¼Ð¸ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ, Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ Ð² ÐºÐ°Ð¶Ð´Ð¾Ð¼ Ð¿ÑÐ»Ðµ. ÐÐ·Ð±ÑÐ°Ð½Ð½ÑÐµ Ð»Ð¸Ð¼Ð¸ÑÑ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÑÑ Ð¸Ð½Ð´Ð¸ÐºÐ°ÑÐ¾ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.",
        visibilityTitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¸Ð½Ð´Ð¸ÐºÐ°ÑÐ¾Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
        visibilityEnabledSubtitle:
          "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¾ÑÑÐ°Ð²ÑÑÑÑÑ ÐºÐ²Ð¾ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÑÑÐ´Ð¾Ð¼ Ñ Ð¿Ð¾Ð»ÐµÐ¼ Ð²Ð²Ð¾Ð´Ð°, ÐºÐ¾Ð³Ð´Ð° Ð¾Ð½Ð° Ð´Ð¾ÑÑÑÐ¿Ð½Ð°.",
        visibilityHiddenSubtitle: "Ð¡ÐºÑÑÑÑ ÐºÐ²Ð¾ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° ÑÑÐ´Ð¾Ð¼ Ñ Ð¿Ð¾Ð»ÐµÐ¼ Ð²Ð²Ð¾Ð´Ð°.",
        windowTitle: "ÐÐµÑÐ¸Ð¾Ð´Ñ Ð¸Ð½Ð´Ð¸ÐºÐ°ÑÐ¾ÑÐ¾Ð²",
        labelsTitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ',
        labelsSubtitle: 'ÐÐ¾Ð´Ð¿Ð¸ÑÑÐ²Ð°ÑÑ Ð¸Ð½Ð´Ð¸ÐºÐ°ÑÐ¾ÑÑ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ° Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.',
        windowMostConstrainedTitle: "Ð¡Ð°Ð¼Ð¾Ðµ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð½Ð¾Ðµ",
        windowMostConstrainedSubtitle:
          "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½Ð°Ð´ÑÐ¶Ð½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ ÐºÐ²Ð¾ÑÑ Ñ Ð½Ð°Ð¸Ð¼ÐµÐ½ÑÑÐ¸Ð¼ Ð¾ÑÑÐ°ÑÐºÐ¾Ð¼.",
        windowDailyTitle: "ÐÐ½ÐµÐ²Ð½Ð¾Ðµ",
        windowDailySubtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ Ð´Ð½ÐµÐ²Ð½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ ÐºÐ²Ð¾ÑÑ.",
        windowWeeklyTitle: "ÐÐµÐ´ÐµÐ»ÑÐ½Ð¾Ðµ",
        windowWeeklySubtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ Ð½ÐµÐ´ÐµÐ»ÑÐ½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ ÐºÐ²Ð¾ÑÑ.",
        windowSessionTitle: "ÐÐ¾ÑÐ¾ÑÐºÐ¸Ð¹ Ð¿ÐµÑÐ¸Ð¾Ð´",
        windowSessionSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ¾ÑÐ¾ÑÐºÐ¸Ðµ Ð¿ÐµÑÐ¸Ð¾Ð´Ñ ÐºÐ²Ð¾ÑÑ, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ Ð¿ÑÑÑ ÑÐ°ÑÐ¾Ð².",
        windowPrimaryTitle: "ÐÑÐ½Ð¾Ð²Ð½Ð¾Ðµ",
        windowPrimarySubtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ Ð¾ÑÐ½Ð¾Ð²Ð½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ ÐºÐ²Ð¾ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
        windowSecondaryTitle: "ÐÐ¾Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»ÑÐ½Ð¾Ðµ",
        windowSecondarySubtitle: "ÐÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÑÑ Ð´Ð¾Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»ÑÐ½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ ÐºÐ²Ð¾ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
      },
      thinking: {
        title: "Ð Ð°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ",
        footer:
          "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐµÑ, ÐºÐ°Ðº ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ð¹ Ð°Ð³ÐµÐ½ÑÐ° Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑÑÑ Ð² ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ðµ ÑÐµÑÑÐ¸Ð¸.",
          displayModeTitle: "ÐÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ð¹",
          displayMode: {
            inlineSummaryTitle: "ÐÑÑÑÐ¾ÐµÐ½Ð½Ð¾Ðµ (ÑÐ²Ð¾Ð´ÐºÐ°)",
            inlineSummarySubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¾Ð´Ð½Ð¾ÑÑÑÐ¾ÑÐ½ÑÑ ÑÐ²Ð¾Ð´ÐºÑ; Ð½Ð°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ ÑÐ°ÑÐºÑÑÑÑ.",
            inlineTitle: "ÐÑÑÑÐ¾ÐµÐ½Ð½Ð¾Ðµ (Ð¿Ð¾Ð»Ð½Ð¾ÑÑÑÑ)",
            inlineSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð»Ð½ÑÐ¹ ÑÐµÐºÑÑ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ð¹ Ð¿ÑÑÐ¼Ð¾ Ð² ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ðµ.",
            toolTitle: "ÐÐ°ÑÑÐ¾ÑÐºÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
            toolSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ ÐºÐ°Ðº ÐºÐ°ÑÑÐ¾ÑÐºÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° Â«Ð Ð°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸ÐµÂ».",
            hiddenTitle: "Ð¡ÐºÑÑÑÐ¾Ðµ",
            hiddenSubtitle: "Ð¡ÐºÑÑÐ²Ð°ÑÑ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ Ð¸Ð· ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ.",
          },
              inlineChromeTitle: "ÐÐ°ÑÑÐ¾ÑÐºÐ¸ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ð¹",
              inlineChromeSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð²ÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ Ñ Ð»ÑÐ³ÐºÐ¸Ð¼ ÑÐ¾Ð½Ð¾Ð¼ ÐºÐ°ÑÑÐ¾ÑÐºÐ¸.",
        },
      toolRendering: {
        title: "ÐÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
          footer:
            "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐµÑ, ÑÐºÐ¾Ð»ÑÐºÐ¾ Ð´ÐµÑÐ°Ð»ÐµÐ¹ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑÑÑ Ð½Ð° ÑÐºÐ°Ð»Ðµ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ ÑÐµÑÑÐ¸Ð¸. Ð­ÑÐ¾ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¸Ð½ÑÐµÑÑÐµÐ¹ÑÐ°, Ð½Ðµ Ð²Ð»Ð¸ÑÐµÑ Ð½Ð° Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð°Ð³ÐµÐ½ÑÐ°.",
          defaultToolDetailLevelTitle: "Ð£ÑÐ¾Ð²ÐµÐ½Ñ Ð´ÐµÑÐ°Ð»Ð¸Ð·Ð°ÑÐ¸Ð¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
          expandedToolDetailLevelTitle: "Ð£ÑÐ¾Ð²ÐµÐ½Ñ Ð´ÐµÑÐ°Ð»ÐµÐ¹ Ð¿ÑÐ¸ ÑÐ°ÑÐºÑÑÑÐ¸Ð¸",
          cardTapActionTitle: "ÐÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð¿Ð¾ Ð½Ð°Ð¶Ð°ÑÐ¸Ñ",
          timelineChrome: {
            title: "Ð¡ÑÐ¸Ð»Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð² ÑÐ°Ð¹Ð¼Ð»Ð°Ð¹Ð½Ðµ",
            cardsTitle: "ÐÐ°ÑÑÐ¾ÑÐºÐ¸",
          cardsSubtitle:
            "ÐÐ°ÑÑÐ¾ÑÐºÐ¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ñ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼ÑÐ¼ Ð²Ð½ÑÑÑÐ¸ (Ð² Ð·Ð°Ð²Ð¸ÑÐ¸Ð¼Ð¾ÑÑÐ¸ Ð¾Ñ ÑÑÐ¾Ð²Ð½Ñ Ð´ÐµÑÐ°Ð»Ð¸Ð·Ð°ÑÐ¸Ð¸).",
          activityFeedTitle: "ÐÐµÐ½ÑÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
          activityFeedSubtitle:
            "ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÐµ ÑÑÑÐ¾ÐºÐ¸, Ð¾Ð¿ÑÐ¸Ð¼Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ Ð´Ð»Ñ Ð²ÑÑÐ¾ÐºÐ¾Ð¹ Ð¿Ð»Ð¾ÑÐ½Ð¾ÑÑÐ¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð².",
        },
        cardDensity: {
          title: "ÐÐ»Ð¾ÑÐ½Ð¾ÑÑÑ ÐºÐ°ÑÑÐ¾ÑÐµÐº",
          comfortableTitle: "ÐÐ¾Ð¼ÑÐ¾ÑÑÐ½Ð¾",
          comfortableSubtitle: "ÐÐ¾Ð»ÑÑÐµ Ð¾ÑÑÑÑÐ¿Ð¾Ð² Ð¸ Ð±Ð¾Ð»ÐµÐµ ÑÑÑÐºÐ¾Ðµ ÑÐ°Ð·Ð´ÐµÐ»ÐµÐ½Ð¸Ðµ.",
          compactTitle: "ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð¾",
          compactSubtitle: "ÐÐ¾Ð»ÐµÐµ Ð¿Ð»Ð¾ÑÐ½ÑÐµ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¸ Ð¸ Ð¼ÐµÐ½ÑÑÐµ Ð¾ÑÑÑÑÐ¿Ð¾Ð².",
        },
        activityFeed: {
          defaultDetailTitle: "ÐÐµÑÐ°Ð»Ð¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ (Ð»ÐµÐ½ÑÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²)",
          expandedDetailTitle: "ÐÐµÑÐ°Ð»Ð¸ Ð¿ÑÐ¸ ÑÐ°ÑÐºÑÑÑÐ¸Ð¸ (Ð»ÐµÐ½ÑÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²)",
          tapActionTitle: "ÐÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð¿Ð¾ Ð½Ð°Ð¶Ð°ÑÐ¸Ñ (Ð»ÐµÐ½ÑÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²)",
          tapAction: {
            expandTitle: "Ð Ð°ÑÐºÑÑÑÑ",
            expandSubtitle: "ÐÐ°Ð¶Ð°ÑÐ¸Ðµ ÑÐ°ÑÐºÑÑÐ²Ð°ÐµÑ Ð¸Ð»Ð¸ ÑÐ²Ð¾ÑÐ°ÑÐ¸Ð²Ð°ÐµÑ Ð´ÐµÑÐ°Ð»Ð¸ Ð²Ð½ÑÑÑÐ¸.",
            openTitle: "ÐÑÐºÑÑÑÑ",
            openSubtitle: "ÐÐ°Ð¶Ð°ÑÐ¸Ðµ Ð¾ÑÐºÑÑÐ²Ð°ÐµÑ ÑÐºÑÐ°Ð½ Ð¿Ð¾Ð»Ð½Ð¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°.",
          },
          defaultExpandedTitle: "Ð Ð°ÑÐºÑÑÐ²Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
          defaultExpandedSubtitle:
            "Ð Ð°ÑÐºÑÑÐ²Ð°ÑÑ ÑÑÑÐ¾ÐºÐ¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð² Ð»ÐµÐ½ÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð².",
        },
        localControlDefaultTitle: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ",
        showDebugByDefaultTitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¾ÑÐ»Ð°Ð´ÐºÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        showDebugByDefaultSubtitle:
          "ÐÐ²ÑÐ¾ÑÐ°Ð·Ð²Ð¾ÑÐ¾Ñ Ð¸ÑÑÐ¾Ð´Ð½ÑÑ Ð´Ð°Ð½Ð½ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° Ð² Ð¿Ð¾Ð»Ð½Ð¾Ð¼ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐµ.",
      },
      transcript: {
        title: "Ð¡ÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ð°",
        entrySubtitle: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ",
        footer:
          "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ ÑÐ°ÑÐ¾Ð² Ð¸ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ.",
        codeDiffs: 'ÐÐ¾Ð´ Ð¸ diff',
        codeDiffsFooter: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ ÐºÐ¾Ð´Ð° Ð¸ diff Ð² ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ðµ.',
        layoutTitle: "ÐÐ°ÐºÐµÑ",
        layoutFooter:
          "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼ÐµÐ¶Ð´Ñ Ð¿ÑÐ¾ÑÑÐ¾Ð¹ Ð»Ð¸Ð½ÐµÐ¹Ð½Ð¾Ð¹ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ð¾Ð¹ Ð¸ Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐ¾Ð¹ Ð¿Ð¾ ÑÐ¾Ð´Ð°Ð¼.",
        layoutPickerTitle: "ÐÐ°ÐºÐµÑ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ",
        messageTimestampsTitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð´Ð°ÑÑ Ð¸ Ð²ÑÐµÐ¼Ñ Ð¿Ð¾Ð´ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÐ¼Ð¸",
        messageTimestampsSubtitle:
          "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑ Ð¼ÐµÑÐºÑ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð¿Ð¾Ð´ ÐºÐ°Ð¶Ð´ÑÐ¼ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÐµÐ¼ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð¸ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ°.",
        messageTimestamps: {
          hoverWebHiddenMobileTitle: "ÐÑÐ¸ Ð½Ð°Ð²ÐµÐ´ÐµÐ½Ð¸Ð¸ Ð² Ð²ÐµÐ±Ðµ, ÑÐºÑÑÑÐ¾ Ð½Ð° Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½ÑÑ",
          hoverWebHiddenMobileSubtitle:
            "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¼ÐµÑÐºÐ¸ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð²Ð¼ÐµÑÑÐµ Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸ÑÐ¼Ð¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð²ÐµÐ±Ðµ Ð¸ ÑÐºÑÑÐ²Ð°ÑÑ Ð¸Ñ Ð½Ð° Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½ÑÑ.",
          hoverWebAlwaysMobileTitle: "ÐÑÐ¸ Ð½Ð°Ð²ÐµÐ´ÐµÐ½Ð¸Ð¸ Ð² Ð²ÐµÐ±Ðµ, Ð²ÑÐµÐ³Ð´Ð° Ð½Ð° Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½ÑÑ",
          hoverWebAlwaysMobileSubtitle:
            "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¼ÐµÑÐºÐ¸ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð²Ð¼ÐµÑÑÐµ Ñ Ð´ÐµÐ¹ÑÑÐ²Ð¸ÑÐ¼Ð¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð²ÐµÐ±Ðµ Ð¸ Ð²ÑÐµÐ³Ð´Ð° Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¸Ñ Ð½Ð° Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½ÑÑ.",
          alwaysTitle: "ÐÑÐµÐ³Ð´Ð° Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ",
          alwaysSubtitle: "ÐÑÐµÐ³Ð´Ð° Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¼ÐµÑÐºÐ¸ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð¿Ð¾Ð´ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÐ¼Ð¸ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ.",
          neverTitle: "ÐÐ¸ÐºÐ¾Ð³Ð´Ð°",
          neverSubtitle: "Ð¡ÐºÑÑÐ²Ð°ÑÑ Ð¼ÐµÑÐºÐ¸ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð¿Ð¾Ð´ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÐ¼Ð¸ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ.",
        },
        messageActions: {
          groupTitle: 'ÐÐµÐ¹ÑÑÐ²Ð¸Ñ Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÐ¼Ð¸',
          groupFooter: 'ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð²ÑÐ±Ð¾Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð¸ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿ÐµÑÐµÑÑÐ»ÐºÐ¸ Ð² ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ðµ.',
          selectionEnabled: {
            title: 'ÐÐºÐ»ÑÑÐ¸ÑÑ Ð²ÑÐ±Ð¾Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹',
            subtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð·Ð½Ð°ÑÐ¾Ðº Ð²ÑÐ±Ð¾ÑÐ° Ð¿Ð¾Ð´ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÐ¼Ð¸, ÑÑÐ¾Ð±Ñ ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÑÑÐ»Ð°ÑÑ Ð¸Ñ Ð¼Ð°ÑÑÐ¾Ð²Ð¾',
          },
          sendToSessionEnabled: {
            title: 'ÐÐºÐ»ÑÑÐ¸ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÑ Ð² ÑÐµÑÑÐ¸Ñ',
            subtitle: 'ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¼Ð°ÑÑÐ¾Ð²Ð¾Ðµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸, ÐºÐ¾ÑÐ¾ÑÐ¾Ðµ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÐµÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð´ÑÑÐ³Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸',
          },
          template: {
            title: 'Ð¨Ð°Ð±Ð»Ð¾Ð½ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ Ð² ÑÐµÑÑÐ¸Ñ',
            subtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ {{MESSAGES}}, {{SELECTED_COUNT}} Ð¸ {{SOURCE_SESSION_NAME}} ÐºÐ°Ðº Ð·Ð°Ð¿Ð¾Ð»Ð½Ð¸ÑÐµÐ»Ð¸',
            placeholder: '{{MESSAGES}}',
            warningMissingPlaceholder: 'Ð¡Ð¾Ð²ÐµÑ: Ð´Ð¾Ð±Ð°Ð²ÑÑÐµ {{MESSAGES}}, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð´Ð°ÑÑ Ð¼ÐµÑÑÐ¾ Ð´Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹',
          },
          bulkCopyFormat: {
            title: 'Ð¤Ð¾ÑÐ¼Ð°Ñ ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ',
            subtitle: 'ÐÐ°Ðº ÑÐ¾ÑÐ¼Ð°ÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ',
            markdownLabeled: 'Markdown Ñ Ð¼ÐµÑÐºÐ°Ð¼Ð¸ ÑÐ¾Ð»ÐµÐ¹ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)',
            plain: 'ÐÐ±ÑÑÐ½ÑÐ¹ ÑÐµÐºÑÑ',
          },
        },
        layout: {
          linearTitle: "ÐÐ¸Ð½ÐµÐ¹Ð½ÑÐ¹",
          linearSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÐºÐ°Ðº Ð¿Ð»Ð¾ÑÐºÐ¸Ð¹ ÑÐ¿Ð¸ÑÐ¾Ðº.",
          turnsTitle: "Ð¥Ð¾Ð´Ñ",
          turnsSubtitle: "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² ÑÐ¾Ð´Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ/Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ.",
        },
        toolCallsGroupTitle: "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð²ÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
        toolCallsGroupSubtitle:
          "ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð¾ Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð²ÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð² ÑÐµÐºÑÐ¸Ñ Â«ÐÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²Â» Ð²Ð½ÑÑÑÐ¸ ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ ÑÐ¾Ð´Ð°.",
        toolCallsGroupBackgroundTitle: "Ð¤Ð¾Ð½ Ð³ÑÑÐ¿Ð¿ Ð²ÑÐ·Ð¾Ð²Ð¾Ð²",
        toolCallsGroupBackgroundSubtitle:
          "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ¾Ð½ Ð·Ð° Ð³ÑÑÐ¿Ð¿Ð°Ð¼Ð¸ Ð²ÑÐ·Ð¾Ð²Ð¾Ð² Ð² ÑÐµÐ¶Ð¸Ð¼Ðµ Ð»ÐµÐ½ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð².",
        toolAppearanceTitle: "ÐÐ¸Ð´ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
        toolAppearanceSubtitle:
          "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ, ÐºÐ°Ðº Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ Ð²ÑÐ³Ð»ÑÐ´ÑÑ Ð² ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ðµ.",
        motionTitle: "ÐÐ½Ð¸Ð¼Ð°ÑÐ¸Ð¸",
        motionFooter: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð°Ð½Ð¸Ð¼Ð°ÑÐ¸ÑÐ¼Ð¸ Ð² ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ðµ.",
        motionPickerTitle: "ÐÐ½Ð¸Ð¼Ð°ÑÐ¸Ð¸",
        motion: {
          offTitle: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾",
          offSubtitle: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ Ð°Ð½Ð¸Ð¼Ð°ÑÐ¸Ð¸ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ.",
          subtleTitle: "ÐÐµÐ½Ð°Ð²ÑÐ·ÑÐ¸Ð²Ð¾ (Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)",
          subtleSubtitle: "ÐÑÑÑÑÐ°Ñ Ð¼Ð¸Ð½Ð¸Ð¼Ð°Ð»ÑÐ½Ð°Ñ Ð°Ð½Ð¸Ð¼Ð°ÑÐ¸Ñ Ð´Ð»Ñ Ð½Ð¾Ð²Ð¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸.",
          fullTitle: "ÐÐ¾Ð»Ð½Ð¾",
          fullSubtitle: "ÐÐ¾Ð»ÐµÐµ Ð²ÑÑÐ°Ð·Ð¸ÑÐµÐ»ÑÐ½ÑÐµ Ð°Ð½Ð¸Ð¼Ð°ÑÐ¸Ð¸ Ð¸ Ð¿ÐµÑÐµÑÐ¾Ð´Ñ.",
        },
        advancedMotionTitle: "Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½ÑÐµ Ð°Ð½Ð¸Ð¼Ð°ÑÐ¸Ð¸â¦",
        advancedMotionSubtitle:
          "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¾ÐºÐ½Ð¾ ÑÐ²ÐµÐ¶ÐµÑÑÐ¸ Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÑÐµÐ»Ð¸ Ð°Ð½Ð¸Ð¼Ð°ÑÐ¸Ð¹.",
        scrollTitle: "ÐÑÐ¾ÐºÑÑÑÐºÐ°",
        scrollFooter:
          "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¸ÐµÐ¼ ÑÐ½Ð¸Ð·Ñ Ð¸ ÐºÐ½Ð¾Ð¿ÐºÐ¾Ð¹ Ð¿ÐµÑÐµÑÐ¾Ð´Ð° Ðº Ð½Ð¸Ð·Ñ.",
        scrollPinTitle: "ÐÐ°ÐºÑÐµÐ¿Ð¸ÑÑ Ð²Ð½Ð¸Ð·Ñ",
          scrollPinSubtitle:
            "Ð¡Ð»ÐµÐ´Ð¾Ð²Ð°ÑÑ Ð·Ð° Ð½Ð¾Ð²ÑÐ¼Ð¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÑÐ¼Ð¸, ÐºÐ¾Ð³Ð´Ð° Ð²Ñ Ð²Ð½Ð¸Ð·Ñ.",
          jumpToBottomTitle: "ÐÐµÑÐµÐ¹ÑÐ¸ Ð²Ð½Ð¸Ð·",
          jumpToBottomButtonLabel: "Ð Ð½Ð¸Ð·Ñ",
          jumpToBottomButtonNewActivityLabel: ({ count }: { count: number }) => `ÐÐ¾Ð²Ð°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ: ${count}. Ð Ð½Ð¸Ð·Ñ`,
          jumpToBottomSubtitle:
            "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ½Ð¾Ð¿ÐºÑ, ÐºÐ¾Ð³Ð´Ð° Ð²Ñ Ð¿ÑÐ¾ÐºÑÑÑÐ¸Ð»Ð¸ Ð²Ð²ÐµÑÑ Ð¸ Ð¿ÑÐ¸ÑÐ»Ð° Ð½Ð¾Ð²Ð°Ñ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ.",
            advancedScrollTitle: "Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½Ð°Ñ Ð¿ÑÐ¾ÐºÑÑÑÐºÐ°â¦",
          advancedScrollSubtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¿Ð¾ÑÐ¾Ð³Ð¸ Ð¸ ÑÑÑÑÑÐ¸ÐºÐ¸.",
          advancedTitle: "Ð Ð°ÑÑÐ¸ÑÐµÐ½Ð½ÑÐµâ¦",
          advancedSubtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð¸ÑÐµÐ»ÑÐ½Ð¾ÑÑÐ¸ Ð¸ Ð¾ÑÐ»Ð°Ð´ÐºÐ¸.",
          advanced: {
            turnGroupingTitle: "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐ° ÑÐ¾Ð´Ð¾Ð²",
            turnGroupingFooter:
            "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐµÑ, ÐºÐ°Ðº ÑÐ¾ÑÐ¼Ð¸ÑÑÑÑÑÑ Ð³ÑÑÐ¿Ð¿Ñ Ð²ÑÐ·Ð¾Ð²Ð¾Ð² Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð²Ð½ÑÑÑÐ¸ ÑÐ¾Ð´Ð¾Ð².",
            performanceTitle: "ÐÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð¸ÑÐµÐ»ÑÐ½Ð¾ÑÑÑ",
            performanceFooter: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¾Ð¸Ð·Ð²Ð¾Ð´Ð¸ÑÐµÐ»ÑÐ½Ð¾ÑÑÐ¸ Ð´Ð»Ñ ÑÑÑÐ¸Ð¼Ð¸Ð½Ð³Ð° Ð¸ ÑÐ¿Ð¸ÑÐºÐ°.",
            coalesceEnabledTitle: "ÐÐ±ÑÐµÐ´Ð¸Ð½ÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÑÑÐ¸Ð¼Ð¸Ð½Ð³Ð°",
            coalesceEnabledSubtitle:
              "ÐÐ±ÑÐµÐ´Ð¸Ð½ÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐ¾ÐºÐµÑÐ°, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾ÐºÑÑÑÐºÐ° Ð¾ÑÑÐ°Ð²Ð°Ð»Ð°ÑÑ Ð¿Ð»Ð°Ð²Ð½Ð¾Ð¹.",
            coalesceWindowTitle: "ÐÐºÐ½Ð¾ Ð¾Ð±ÑÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ñ",
            coalesceWindowSubtitle: ({ value }: { value: string }) => `Ð¢ÐµÐºÑÑÐµÐµ: ${value}ms`,
            coalesceWindowPromptTitle: "ÐÐºÐ½Ð¾ Ð¾Ð±ÑÐµÐ´Ð¸Ð½ÐµÐ½Ð¸Ñ (ms)",
            coalesceWindowPromptBody:
              "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ, ÐºÐ°Ðº ÑÐ°ÑÑÐ¾ Ð±ÑÑÐµÑÐ¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÑÑÐ¸Ð¼Ð¸Ð½Ð³Ð° Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ Ðº ÑÑÐ¾ÑÑ.",
            coalesceMaxBatchTitle: "ÐÐ°ÐºÑ. ÑÐ°Ð·Ð¼ÐµÑ Ð¿Ð°ÐºÐµÑÐ°",
            coalesceMaxBatchSubtitle: ({ value }: { value: string }) => `Ð¢ÐµÐºÑÑÐµÐµ: ${value}`,
            coalesceMaxBatchPromptTitle: "ÐÐ°ÐºÑ. ÑÐ°Ð·Ð¼ÐµÑ Ð¿Ð°ÐºÐµÑÐ°",
            coalesceMaxBatchPromptBody:
              "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Ð²ÐµÑÑÐ½Ð¸Ð¹ Ð¿ÑÐµÐ´ÐµÐ» ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹, Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÐµÐ¼ÑÑ Ð·Ð° Ð¾Ð´Ð¸Ð½ flush.",
            streamingPartialOutputTitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ°ÑÑÐ¸ÑÐ½ÑÐ¹ Ð²ÑÐ²Ð¾Ð´ Ð¿ÑÐ¸ ÑÑÑÐ¸Ð¼Ð¸Ð½Ð³Ðµ",
            streamingPartialOutputSubtitle:
              "ÐÑÐ»Ð¸ Ð²ÑÐºÐ»ÑÑÐµÐ½Ð¾, ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ° Ð¿Ð¾ÑÐ²ÑÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ÑÐ»Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ.",
            thinkingPulseStaleTitle: "ÐÐºÐ½Ð¾ ÑÑÑÐ°ÑÐµÐ²Ð°Ð½Ð¸Ñ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ",
            thinkingPulseStaleSubtitle: ({ value }: { value: string }) => `Ð¢ÐµÐºÑÑÐµÐµ: ${value}ms`,
            thinkingPulseStalePromptTitle: "ÐÐºÐ½Ð¾ ÑÑÑÐ°ÑÐµÐ²Ð°Ð½Ð¸Ñ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ (ms)",
            thinkingPulseStalePromptBody:
              "Ð¡ÐºÑÑÐ²Ð°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾Ðµ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ðµ Ð¿Ð¾ÑÐ»Ðµ ÑÑÐ¾Ð³Ð¾ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ Ð±ÐµÐ· Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹.",
          toolCallsStrategyTitle: "Ð¡ÑÑÐ°ÑÐµÐ³Ð¸Ñ Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²ÐºÐ¸ Ð²ÑÐ·Ð¾Ð²Ð¾Ð²",
          toolCallsStrategy: {
            consecutiveTitle: "ÐÐ¾ÑÐ»ÐµÐ´Ð¾Ð²Ð°ÑÐµÐ»ÑÐ½ÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ (Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)",
            consecutiveSubtitle:
              "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð² Â«ÐÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²Â» ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ÑÐ»ÐµÐ´Ð¾Ð²Ð°ÑÐµÐ»ÑÐ½ÑÐµ Ð²ÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð².",
            allToolsTitle: "ÐÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ Ð² ÑÐ¾Ð´Ðµ",
            allToolsSubtitle:
              "ÐÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð²ÑÐµ Ð²ÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð² ÑÐ¾Ð´Ðµ Ð² Ð¾Ð´Ð½Ñ ÑÐµÐºÑÐ¸Ñ Â«ÐÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²Â».",
          },
            toolCallsCollapsedPreviewCountTitle: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ (ÑÐ²ÐµÑÐ½ÑÑÐ¾)",
            toolCallsCollapsedPreviewCountSubtitle: ({ value }: { value: string }) => `ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ ${value} Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½Ñ(Ð°/Ð¾Ð²), ÐºÐ¾Ð³Ð´Ð° Â«ÐÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²Â» ÑÐ²ÐµÑÐ½ÑÑÑ.`,
            toolCallsCollapsedPreviewCount: {
              offTitle: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾",
              offSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº Â«ÐÑÐ·Ð¾Ð²Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²Â».",
              oneTitle: "1 Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½Ñ",
              oneSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ°Ð¼ÑÐ¹ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½Ñ Ð² Ð²Ð¸Ð´Ðµ ÑÑÑÐ¾ÐºÐ¸ Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°.",
              twoTitle: "2 Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
              twoSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ 2 Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° Ð² Ð²Ð¸Ð´Ðµ ÑÑÑÐ¾Ðº Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°.",
              threeTitle: "3 Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
              threeSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ 3 Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° Ð² Ð²Ð¸Ð´Ðµ ÑÑÑÐ¾Ðº Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°.",
              countTitle: ({ value }: { value: string }) => `${value} Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²`,
              countSubtitle: ({ value }: { value: string }) =>
                `ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ${value} Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð² Ð²Ð¸Ð´Ðµ ÑÑÑÐ¾Ðº Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°.`,
            },
          motionTitle: "ÐÐ½Ð¸Ð¼Ð°ÑÐ¸Ð¸ (ÑÐ°ÑÑÐ¸Ñ.)",
          motionFooter:
            "ÐÐ½Ð¸Ð¼Ð°ÑÐ¸Ð¸ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ñ Ð¾ÐºÐ½Ð¾Ð¼ ÑÐ²ÐµÐ¶ÐµÑÑÐ¸, ÑÑÐ¾Ð±Ñ Ð¸ÑÑÐ¾ÑÐ¸Ñ Ð¾ÑÑÐ°Ð²Ð°Ð»Ð°ÑÑ ÑÑÐ°Ð±Ð¸Ð»ÑÐ½Ð¾Ð¹.",
          freshnessTitle: "ÐÐºÐ½Ð¾ ÑÐ²ÐµÐ¶ÐµÑÑÐ¸",
          freshnessSubtitle: ({ value }: { value: string }) => `Ð¢ÐµÐºÑÑÐµÐµ: ${value}ms`,
          freshnessPromptTitle: "ÐÐºÐ½Ð¾ ÑÐ²ÐµÐ¶ÐµÑÑÐ¸ (ms)",
          freshnessPromptBody:
            "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ, ÐºÐ°Ðº Ð´Ð¾Ð»Ð³Ð¾ Ð½Ð¾Ð²ÑÐµ ÑÐ»ÐµÐ¼ÐµÐ½ÑÑ ÑÑÐ¸ÑÐ°ÑÑÑÑ Â«ÑÐ²ÐµÐ¶Ð¸Ð¼Ð¸Â» Ð´Ð»Ñ Ð°Ð½Ð¸Ð¼Ð°ÑÐ¸Ð¹.",
          animateNewItemsTitle: "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð½Ð¾Ð²ÑÐµ ÑÐ»ÐµÐ¼ÐµÐ½ÑÑ",
          animateNewItemsSubtitle:
            "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð½Ð¾Ð²ÑÐµ Ð¿Ð¾ÑÐ¾ÐºÐ¾Ð²ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ.",
          animateToolExpandCollapseTitle:
            "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°ÑÐºÑÑÑÐ¸Ðµ/ÑÐ²Ð¾ÑÐ°ÑÐ¸Ð²Ð°Ð½Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
          animateToolExpandCollapseSubtitle:
            "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÐµÑÐµÑÐ¾Ð´Ñ ÑÐ°ÑÐºÑÑÑÐ¸Ñ/ÑÐ²Ð¾ÑÐ°ÑÐ¸Ð²Ð°Ð½Ð¸Ñ Ð²Ð½ÑÑÑÐ¸.",
          animateToolExpandCollapseFreshOnlyTitle:
            "Ð Ð°ÑÐºÑÑÑÐ¸Ðµ/ÑÐ²Ð¾ÑÐ°ÑÐ¸Ð²Ð°Ð½Ð¸Ðµ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÐ²ÐµÐ¶Ð¸Ñ",
          animateToolExpandCollapseFreshOnlySubtitle:
            "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°ÑÐºÑÑÑÐ¸Ðµ/ÑÐ²Ð¾ÑÐ°ÑÐ¸Ð²Ð°Ð½Ð¸Ðµ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÐ²ÐµÐ¶Ð¸Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð².",
          animateThinkingTitle: "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ",
          animateThinkingSubtitle:
            "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿Ð¾ÑÐ¾ÐºÐ¾Ð²ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÑÐ°Ð·Ð¼ÑÑÐ»ÐµÐ½Ð¸Ñ, ÐºÐ¾Ð³Ð´Ð° Ð¾Ð½Ð¸ Ð²Ð¸Ð´Ð¸Ð¼Ñ.",
          scrollTitle: "ÐÑÐ¾ÐºÑÑÑÐºÐ° (ÑÐ°ÑÑÐ¸Ñ.)",
          scrollFooter:
            "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð¿Ð¾ÑÐ¾Ð³Ð¸ Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¸Ñ Ð¸ Ð¿Ð¾Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¿ÐµÑÐµÑÐ¾Ð´Ð° Ð²Ð½Ð¸Ð·.",
          pinOffsetTitle: "ÐÐ¾ÑÐ¾Ð³ ÑÐ¼ÐµÑÐµÐ½Ð¸Ñ Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¸Ñ",
          pinOffsetSubtitle: ({ value }: { value: string }) => `Ð¢ÐµÐºÑÑÐµÐµ: ${value}px`,
          pinOffsetPromptTitle: "ÐÐ¾ÑÐ¾Ð³ ÑÐ¼ÐµÑÐµÐ½Ð¸Ñ Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¸Ñ (px)",
          pinOffsetPromptBody:
            "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ, Ð½Ð°ÑÐºÐ¾Ð»ÑÐºÐ¾ Ð´Ð°Ð»ÐµÐºÐ¾ Ð¾Ñ Ð½Ð¸Ð·Ð° ÑÑÐ¸ÑÐ°ÐµÑÑÑ Ð·Ð°ÐºÑÐµÐ¿Ð»ÑÐ½Ð½ÑÐ¼.",
          autoFollowTitle: "ÐÐ²ÑÐ¾ÑÐ»ÐµÐ´Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð¿ÑÐ¸ Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¸Ð¸",
          autoFollowSubtitle:
            "ÐÐ¾Ð³Ð´Ð° Ð·Ð°ÐºÑÐµÐ¿Ð»ÐµÐ½Ð¾, Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ ÑÐ»ÐµÐ´Ð¾Ð²Ð°ÑÑ Ð·Ð° Ð½Ð¾Ð²Ð¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑÑ.",
          jumpMinNewCountTitle: "ÐÐ¸Ð½Ð¸Ð¼ÑÐ¼ Ð½Ð¾Ð²ÑÑ Ð´Ð»Ñ ÐºÐ½Ð¾Ð¿ÐºÐ¸",
          jumpMinNewCountSubtitle: ({ value }: { value: string }) => `Ð¢ÐµÐºÑÑÐµÐµ: ${value}`,
          jumpMinNewCountPromptTitle: "ÐÐ¸Ð½Ð¸Ð¼ÑÐ¼ Ð½Ð¾Ð²ÑÑ (ÐºÐ½Ð¾Ð¿ÐºÐ°)",
          jumpMinNewCountPromptBody:
            "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ½Ð¾Ð¿ÐºÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ÑÐ»Ðµ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð»Ð¸ÑÐµÑÑÐ²Ð° Ð½Ð¾Ð²ÑÑ ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ¾Ð².",
          jumpAnimateScrollTitle: "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÐµÑÐµÑÐ¾Ð´ Ð²Ð½Ð¸Ð·",
          jumpAnimateScrollSubtitle:
            "ÐÐ½Ð¸Ð¼Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐ¾ÐºÑÑÑÐºÑ Ð¿ÑÐ¸ Ð¿ÐµÑÐµÑÐ¾Ð´Ðµ Ð²Ð½Ð¸Ð·.",
        },
      },
        toolDetailOverrides: {
          title: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ Ð´ÐµÑÐ°Ð»Ð¸Ð·Ð°ÑÐ¸Ð¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
          entrySubtitle: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ Ð¾ÑÐ´ÐµÐ»ÑÐ½ÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ",
          footer:
            "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ ÑÑÐ¾Ð²ÐµÐ½Ñ Ð´ÐµÑÐ°Ð»Ð¸Ð·Ð°ÑÐ¸Ð¸ Ð´Ð»Ñ ÐºÐ¾Ð½ÐºÑÐµÑÐ½ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð². ÐÑÐ¸Ð¼ÐµÐ½ÑÐµÑÑÑ Ðº ÐºÐ°Ð½Ð¾Ð½Ð¸ÑÐµÑÐºÐ¾Ð¼Ñ Ð¸Ð¼ÐµÐ½Ð¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° (V2) Ð¿Ð¾ÑÐ»Ðµ Ð½Ð¾ÑÐ¼Ð°Ð»Ð¸Ð·Ð°ÑÐ¸Ð¸.",
          expandedTitle: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ñ ÑÐ°ÑÐºÑÑÑÐ¾Ð³Ð¾ Ð²Ð¸Ð´Ð°",
          expandedFooter: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ ÑÑÐ¾Ð²ÐµÐ½Ñ Ð´ÐµÑÐ°Ð»Ð¸Ð·Ð°ÑÐ¸Ð¸ Ð¿ÑÐ¸ ÑÐ°ÑÐºÑÑÑÐ¸Ð¸ Ð´Ð»Ñ ÐºÐ¾Ð½ÐºÑÐµÑÐ½ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð².",
        },
      permissions: {
        title: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ",
        entrySubtitle: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
        footer:
          "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¸ Ð¿Ð¾ÑÑÐ´Ð¾Ðº Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹ Ðº Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÐ¼ ÑÐµÑÑÐ¸ÑÐ¼.",
        promptSurfaceTitle: "ÐÐ°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
        promptSurfaceFooter:
          "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÑ Ð½Ð° Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ¶Ð´ÐµÐ½Ð¸Ðµ.",
        applyChangesFooter:
          "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ¾Ð³Ð´Ð° Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð²ÑÑÑÐ¿Ð°ÑÑ Ð² ÑÐ¸Ð»Ñ Ð´Ð»Ñ Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÑ ÑÐµÑÑÐ¸Ð¹.",
        backendFooter:
          "ÐÐ°Ð´Ð°Ð¹ÑÐµ ÑÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ ÑÐµÑÑÐ¸Ð¹ Ñ ÑÑÐ¸Ð¼ Ð±ÑÐºÐµÐ½Ð´Ð¾Ð¼.",
        defaultPermissionModeTitle: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        promptSurface: {
          composerTitle: "Ð ÑÐ´Ð¾Ð¼ Ñ Ð²Ð²Ð¾Ð´Ð¾Ð¼ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
          composerSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½ÑÐµ ÐºÐ°ÑÑÐ¾ÑÐºÐ¸ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ ÑÑÐ´Ð¾Ð¼ Ñ Ð²Ð²Ð¾Ð´Ð¾Ð¼.",
          transcriptTitle: "Ð ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ðµ",
          transcriptSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð²Ð½ÑÑÑÐ¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð².",
          bothTitle: "ÐÐ±Ð°",
          bothSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÑÐ´Ð¾Ð¼ Ñ Ð²Ð²Ð¾Ð´Ð¾Ð¼ Ð¸ Ð²Ð½ÑÑÑÐ¸ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ.",
        },
        applyTiming: {
          immediateTitle: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð½ÐµÐ¼ÐµÐ´Ð»ÐµÐ½Ð½Ð¾",
          nextPromptTitle: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¸",
        },
      },
      subAgentGuidanceEntry: {
        openSubtitle: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐ±-Ð°Ð³ÐµÐ½ÑÐ°",
      },
      handoff: settingsSessionHandoffTranslationExtensions.ru,
      sessionCreation: {
        title: "ÐÐ¾Ð´Ð°Ð»ÑÐ½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        footer: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð¾ÑÐºÑÑÐ²Ð°ÐµÑÑÑ Ð¼Ð¾Ð´Ð°Ð»ÑÐ½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Ð¸ ÐºÐ°Ðº Ð±ÑÑÑÑÑÐµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿ÑÐ¾ÐµÐºÑÐ° Ð·Ð°Ð¿Ð¾Ð»Ð½ÑÑÑ ÐµÐ³Ð¾.",
        modalModeTitle: "Ð ÐµÐ¶Ð¸Ð¼ Ð¼Ð¾Ð´Ð°Ð»ÑÐ½Ð¾Ð³Ð¾ Ð¾ÐºÐ½Ð° Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        modalModeSimpleTitle: "ÐÑÐ¾ÑÑÐ¾Ð¹",
        modalModeSimpleSubtitle: "ÐÑÐºÑÑÐ²Ð°ÐµÑ ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ Ñ ÑÐ¾ÐºÑÑÐ¾Ð¼ Ð½Ð° Ð¿Ð¾Ð»Ðµ Ð²Ð²Ð¾Ð´Ð°.",
        modalModeWizardTitle: "ÐÐ°ÑÑÐµÑ",
        modalModeWizardSubtitle: "ÐÑÐºÑÑÐ²Ð°ÐµÑ Ð¿Ð¾ÑÐ°Ð³Ð¾Ð²ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ñ Ð¾ÑÐ´ÐµÐ»ÑÐ½ÑÐ¼Ð¸ ÑÐµÐ»ÐµÐºÑÐ¾ÑÐ°Ð¼Ð¸.",
        wizardModeTitle: "Ð ÐµÐ¶Ð¸Ð¼ Ð¼Ð°ÑÑÐµÑÐ°",
        wizardModeEnabledSubtitle: "ÐÑÐºÑÑÐ²Ð°ÐµÑ Ð¿Ð¾ÑÐ°Ð³Ð¾Ð²ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ñ Ð¾ÑÐ´ÐµÐ»ÑÐ½ÑÐ¼Ð¸ ÑÐµÐ»ÐµÐºÑÐ¾ÑÐ°Ð¼Ð¸.",
        wizardModeDisabledSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð¾Ðµ Ð¾ÐºÐ½Ð¾ Ñ ÑÐ¾ÐºÑÑÐ¾Ð¼ Ð½Ð° Ð¿Ð¾Ð»Ðµ Ð²Ð²Ð¾Ð´Ð°.",
        rememberLastProjectSelectionsTitle: "ÐÐ°Ð¿Ð¾Ð¼Ð¸Ð½Ð°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ Ð²ÑÐ±Ð¾ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð¿ÑÐ¾ÐµÐºÑÐ°",
        rememberLastProjectSelectionsEnabledSubtitle:
          "ÐÑÑÑÑÑÐµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿ÑÐ¾ÐµÐºÑÐ° Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ, Ð¿Ð°Ð¿ÐºÑ, Ð´Ð²Ð¸Ð¶Ð¾Ðº, Ð¼Ð¾Ð´ÐµÐ»Ñ Ð¸ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ ÑÐ°Ð¼Ð¾Ð¹ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
        rememberLastProjectSelectionsDisabledSubtitle:
          "ÐÑÑÑÑÑÐµ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¿ÑÐ¾ÐµÐºÑÐ° ÑÐ¾Ð»ÑÐºÐ¾ Ð¿ÑÐµÐ´Ð²Ð°ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾ Ð²ÑÐ±Ð¸ÑÐ°ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ Ð¿Ð°Ð¿ÐºÑ Ð¿ÑÐ¾ÐµÐºÑÐ°.",
        rememberLastEngineSelectionsTitle: "ÐÐ°Ð¿Ð¾Ð¼Ð¸Ð½Ð°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð¸ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ Ð´Ð»Ñ ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ Ð´Ð²Ð¸Ð¶ÐºÐ°",
        rememberLastEngineSelectionsEnabledSubtitle:
          "ÐÐ¾Ð²ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð²Ð¾ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ, ÑÐµÐ¶Ð¸Ð¼ Ð¸ Ð¿Ð°ÑÐ°Ð¼ÐµÑÑÑ Ð´Ð²Ð¸Ð¶ÐºÐ°, Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐµ Ð² ÑÑÐ¾Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐµ.",
        rememberLastEngineSelectionsDisabledSubtitle:
          "ÐÐ¾Ð²ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ, ÐµÑÐ»Ð¸ ÑÑÐ»ÑÐº Ð¿ÑÐ¾ÐµÐºÑÐ° Ð¸Ð»Ð¸ ÑÐµÑÐ½Ð¾Ð²Ð¸Ðº Ð½Ðµ Ð·Ð°Ð´Ð°ÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ.",
        wizardSettingsTitle: "ÐÐ°ÑÑÐµÑ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        wizardSettingsSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ°Ð¶Ð´ÑÐ¹ ÑÐµÐ»ÐµÐºÑÐ¾Ñ Ð¼Ð°ÑÑÐµÑÐ° ÑÐ¿Ð¸ÑÐºÐ¾Ð¼ Ð¸Ð»Ð¸ Ð²ÑÐ¿Ð°Ð´Ð°ÑÑÐ¸Ð¼ Ð¼ÐµÐ½Ñ.",
        wizardDispositionTitle: "Ð Ð°ÑÐ¿Ð¾Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð¼Ð°ÑÑÐµÑÐ°",
        wizardDispositionSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°ÐºÐ¸Ðµ ÑÐµÐ»ÐµÐºÑÐ¾ÑÑ Ð¼Ð°ÑÑÐµÑÐ° Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ¿Ð¸ÑÐºÐ°Ð¼Ð¸ Ð¸Ð»Ð¸ Ð²ÑÐ¿Ð°Ð´Ð°ÑÑÐ¸Ð¼Ð¸ Ð¼ÐµÐ½Ñ.",
        wizardLayoutTitle: "ÐÐ°ÐºÐµÑ Ð¼Ð°ÑÑÐµÑÐ°",
        wizardLayoutFooter: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐ°ÑÐ¿Ð¾Ð»Ð¾Ð¶ÐµÐ½Ð¸ÐµÐ¼ ÑÐ°Ð·Ð´ÐµÐ»Ð¾Ð² Ð¼Ð°ÑÑÐµÑÐ° Ð½Ð° ÑÐ¸ÑÐ¾ÐºÐ¸Ñ ÑÐºÑÐ°Ð½Ð°Ñ.",
        wizardColumnsTitle: "ÐÐ°ÐºÐµÑ Ð² Ð´Ð²Ðµ ÐºÐ¾Ð»Ð¾Ð½ÐºÐ¸",
        wizardColumnsEnabledSubtitle: "Ð Ð°Ð·Ð¼ÐµÑÐ°ÐµÑ ÑÐ²ÑÐ·Ð°Ð½Ð½ÑÐµ ÑÐµÐ»ÐµÐºÑÐ¾ÑÑ ÑÑÐ´Ð¾Ð¼ Ð½Ð° ÑÐ¸ÑÐ¾ÐºÐ¸Ñ ÑÐºÑÐ°Ð½Ð°Ñ.",
        wizardColumnsDisabledSubtitle: "Ð Ð°Ð·Ð¼ÐµÑÐ°ÐµÑ Ð²ÑÐµ ÑÐµÐ»ÐµÐºÑÐ¾ÑÑ Ð¼Ð°ÑÑÐµÑÐ° Ð² Ð¾Ð´Ð½Ð¾Ð¹ ÐºÐ¾Ð»Ð¾Ð½ÐºÐµ.",
        defaultWorktreeTitle: "Ð¡Ð¾Ð·Ð´Ð°Ð²Ð°ÑÑ worktree Ð´Ð»Ñ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ð¹",
        defaultWorktreeEnabledSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ°Ð¹ÑÐµ ÐºÐ°Ð¶Ð´ÑÑ Ð½Ð¾Ð²ÑÑ Git-ÑÐµÑÑÐ¸Ñ Ð² Ð½Ð¾Ð²Ð¾Ð¼ worktree.",
        defaultWorktreeDisabledSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ°Ð¹ÑÐµ Ð½Ð¾Ð²ÑÐµ Git-ÑÐµÑÑÐ¸Ð¸ Ð² Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¿Ð°Ð¿ÐºÐµ.",
        wizardPresentationTitle: "ÐÐ°ÐºÐµÑ ÑÐµÐ»ÐµÐºÑÐ¾ÑÐ¾Ð² Ð¼Ð°ÑÑÐµÑÐ°",
        wizardPresentationFooter:
          "Auto Ð¾ÑÑÐ°Ð²Ð»ÑÐµÑ ÐºÐ¾ÑÐ¾ÑÐºÐ¸Ðµ ÑÐ°Ð·Ð´ÐµÐ»Ñ ÑÐ¿Ð¸ÑÐºÐ°Ð¼Ð¸ Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ°ÐµÑ Ð´Ð»Ð¸Ð½Ð½ÑÐµ ÑÐ°Ð·Ð´ÐµÐ»Ñ Ð½Ð° Ð²ÑÐ¿Ð°Ð´Ð°ÑÑÐ¸Ðµ Ð¼ÐµÐ½Ñ Ñ Ð¿Ð¾Ð¸ÑÐºÐ¾Ð¼.",
        wizardPresentationAutoTitle: "Auto",
        wizardPresentationAutoSubtitle:
          "ÐÐ¾Ð·Ð²Ð¾Ð»ÑÑÐµ Happier Ð²ÑÐ±ÑÐ°ÑÑ Ð»ÑÑÑÐ¸Ð¹ Ð¼Ð°ÐºÐµÑ Ð´Ð»Ñ Ð¾Ð±ÑÐµÐ¼Ð° ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ð³Ð¾.",
        wizardPresentationListTitle: "Ð¡Ð¿Ð¸ÑÐ¾Ðº",
        wizardPresentationListSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð²ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ð¿ÑÑÐ¼Ð¾ Ð² Ð¼Ð°ÑÑÐµÑÐµ.",
        wizardPresentationDropdownTitle: "ÐÑÐ¿Ð°Ð´Ð°ÑÑÐµÐµ Ð¼ÐµÐ½Ñ",
        wizardPresentationDropdownSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÑ ÑÑÑÐ¾ÐºÑ, Ð¾ÑÐºÑÑÐ²Ð°ÑÑÑÑ Ð¿Ð¾Ð»Ð½ÑÐ¹ ÑÐµÐ»ÐµÐºÑÐ¾Ñ.",
      },
          promptPersonalization: {
              title: 'Prompt personalization',
              footer: 'Choose which built-in instructions Happier adds to new agent sessions. This does not hide options an agent already sends.',
              askAgentToRenameSessionsTitle: 'Session title updates',
              askAgentToRenameSessionsNeverTitle: 'Never',
              askAgentToRenameSessionsNeverSubtitle: 'Do not prompt agents to set session titles.',
              askAgentToRenameSessionsInitialTitle: 'At session start',
              askAgentToRenameSessionsInitialSubtitle: 'Prompt agents to set a short title from the first user message.',
              askAgentToRenameSessionsOngoingTitle: 'When the task changes',
              askAgentToRenameSessionsOngoingSubtitle: 'Prompt agents to set titles at session start and when the task changes.',
              askAgentToRenameSessionsInitialSelectedSubtitle: 'Agents are prompted to set a title at session start.',
              askAgentToRenameSessionsOngoingSelectedSubtitle: 'Agents are prompted to update titles when the task changes.',
              askAgentToRenameSessionsDisabledSubtitle: 'Agents are not prompted to set titles; manual renaming still works.',
              askAgentToSuggestReplyOptionsTitle: 'Ask the agent to suggest reply options',
              askAgentToSuggestReplyOptionsEnabledSubtitle: 'The prompt asks agents to propose quick reply options when useful.',
              askAgentToSuggestReplyOptionsDisabledSubtitle: 'The prompt does not ask agents to add quick reply options.',
          },
      defaultPermissions: {
        title: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        footer:
          "ÐÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸. ÐÑÐ¾ÑÐ¸Ð»Ð¸ Ð¼Ð¾Ð³ÑÑ Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÑÑÑ.",
        applyPermissionChangesTitle: "ÐÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
        applyPermissionChangesImmediateSubtitle:
          "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ Ð½ÐµÐ¼ÐµÐ´Ð»ÐµÐ½Ð½Ð¾ Ð´Ð»Ñ Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÑ ÑÐµÑÑÐ¸Ð¹ (Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¼ÐµÑÐ°Ð´Ð°Ð½Ð½ÑÑ ÑÐµÑÑÐ¸Ð¸).",
        applyPermissionChangesNextPromptSubtitle: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¿ÑÐ¸ ÑÐ»ÐµÐ´ÑÑÑÐµÐ¼ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¸.",
      },
          defaultStorage: {
              title: "Ð¢Ð¸Ð¿ ÑÐµÐ°Ð½ÑÐ° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
              footer: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð±ÑÐ´ÑÑ Ð»Ð¸ Ð½Ð¾Ð²ÑÐµ ÑÐµÐ°Ð½ÑÑ Ð½Ð°ÑÐ¸Ð½Ð°ÑÑÑÑ ÐºÐ°Ðº ÑÐµÐ°Ð½ÑÑ Happier Ð¸Ð»Ð¸ ÐºÐ°Ðº Ð¿ÑÑÐ¼ÑÐµ ÑÐµÐ°Ð½ÑÑ, Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð¼.",
              globalTitle: "ÐÐ»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
              persistedSubtitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÐ¹ÑÐµ Ð½Ð¾Ð²ÑÐµ ÑÐµÐ°Ð½ÑÑ Ð² Happier Ð¸ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÑÐ¹ÑÐµ Ð¸Ñ Ð¼ÐµÐ¶Ð´Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ð¼Ð¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
              directSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ°Ð¹ÑÐµ Ð¿ÑÑÐ¼ÑÐµ ÑÐµÐ°Ð½ÑÑ Ñ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¾Ð¹ Ðº ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÑ, ÐµÑÐ»Ð¸ Ð¿Ð¾ÑÑÐ°Ð²ÑÐ¸Ðº Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ ÑÑÐ¾.",
              globalSubtitle: ({ label }: { label: string }) => `Global default: ${label}`,
              useGlobalDefault: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
              currently: ({ label }: { label: string }) => `Currently: ${label}`,
          },
      replayResume: {
        title: "ÐÐ¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð´Ð»Ñ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
        footer:
          "ÐÐ¾Ð³Ð´Ð° Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾, Ð¼Ð¾Ð¶Ð½Ð¾ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÑÑÐ¸ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ Ð² Ð½Ð¾Ð²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ ÐºÐ°Ðº ÐºÐ¾Ð½ÑÐµÐºÑÑ.",
        enabledTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð´Ð»Ñ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
        enabledSubtitleOn:
          "ÐÑÐµÐ´Ð»Ð°Ð³Ð°ÑÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÑÐµÐ· Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ, ÐºÐ¾Ð³Ð´Ð° Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾.",
        enabledSubtitleOff: "ÐÐµ Ð¿ÑÐµÐ´Ð»Ð°Ð³Ð°ÑÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÑÐµÑÐµÐ· Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ.",
        strategyTitle: "Ð¡ÑÑÐ°ÑÐµÐ³Ð¸Ñ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ñ",
        strategy: {
          recentTitle: "ÐÐµÐ´Ð°Ð²Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
          recentSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ.",
          summaryRecentTitle: "Ð¡Ð²Ð¾Ð´ÐºÐ° + Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
          summaryRecentSubtitle:
            "ÐÐºÐ»ÑÑÐ¸ÑÑ ÐºÑÐ°ÑÐºÑÑ ÑÐ²Ð¾Ð´ÐºÑ Ð¸ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ (Ð¿Ð¾ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸).",
        },
        summaryRunner: {
          title: "ÐÐµÐ½ÐµÑÐ°ÑÐ¾Ñ ÑÐ²Ð¾Ð´Ð¾Ðº (Ð¿Ð¾ Ð·Ð°Ð¿ÑÐ¾ÑÑ)",
          backendTitle: "ÐÑÐºÐµÐ½Ð´",
          backendPlaceholder: "claude (Ð¿ÑÐ¸Ð¼ÐµÑ)",
          searchBackendsPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð±ÑÐºÐµÐ½Ð´Ð¾Ð²â¦",
          modelTitle: "ÐÐ¾Ð´ÐµÐ»Ñ (LLM)",
          modelPlaceholder: "default (Ð¿ÑÐ¸Ð¼ÐµÑ)",
          searchModelsPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹â¦",
          notSet: "ÐÐµ Ð·Ð°Ð´Ð°Ð½Ð¾",
          customTitle: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹",
          customBackendIdSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ id Ð±ÑÐºÐµÐ½Ð´Ð° (Ð½Ð°Ð¿Ñ. claude).",
          customModelIdSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ id Ð¼Ð¾Ð´ÐµÐ»Ð¸ (Ð½Ð°Ð¿Ñ. default).",
          requiresModelNotice: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð½Ð¸Ð¶Ðµ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð´Ð»Ñ ÑÐ²Ð¾Ð´ÐºÐ¸. ÐÐµÐ· Ð½ÐµÑ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
          requiresExecutionRunsNotice: "ÐÐ»Ñ ÑÐ²Ð¾Ð´Ð¾Ðº Ð½ÑÐ¶Ð½Ñ Ð·Ð°Ð¿ÑÑÐºÐ¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ, Ð° Ð¾Ð½Ð¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ Ð² ÑÑÐ¾Ð¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐµ. ÐÐ¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÐ´ÐµÐ½Ð¸Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
        },
        recentMessagesTitle: "ÐÐ¾Ð»Ð¸ÑÐµÑÑÐ²Ð¾ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
        recentMessagesPlaceholder: "16",
        maxSeedCharsTitle: "ÐÐ¸Ð¼Ð¸Ñ seed (ÑÐ¸Ð¼Ð²Ð¾Ð»Ñ)",
        maxSeedCharsPlaceholder: "50000",
        maxSeedCharsRange: ({ min, max }: { min: number; max: number }) => `ÐÑ ${min} Ð´Ð¾ ${max} ÑÐ¸Ð¼Ð²Ð¾Ð»Ð¾Ð². Ð§Ð¸ÑÐ»Ð¾ Ð²Ð½Ðµ ÑÑÐ¾Ð³Ð¾ Ð´Ð¸Ð°Ð¿Ð°Ð·Ð¾Ð½Ð° ÑÐ¾ÑÑÐ°Ð½ÑÐµÑÑÑ ÐºÐ°Ðº Ð±Ð»Ð¸Ð¶Ð°Ð¹ÑÐ°Ñ Ð³ÑÐ°Ð½Ð¸ÑÐ°.`,
      },
      toolDetailLevel: {
        titleOnlyTitle: "Ð¢Ð¾Ð»ÑÐºÐ¾ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº",
        titleOnlySubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° Ð½Ð° ÑÐºÐ°Ð»Ðµ Ð²ÑÐµÐ¼ÐµÐ½Ð¸ (Ð±ÐµÐ· Ð¿Ð¾Ð´Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ°, Ð±ÐµÐ· ÑÐµÐ»Ð°).",
        compactTitle: "ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð¾",
        compactSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ° + ÐºÐ¾ÑÐ¾ÑÐºÐ¸Ð¹ Ð¿Ð¾Ð´Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº Ð² Ð¾Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐµ (Ð±ÐµÐ· ÑÐµÐ»Ð°).",
        summaryTitle: "Ð¡Ð²Ð¾Ð´ÐºÐ°",
        summarySubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ¾Ð¼Ð¿Ð°ÐºÑÐ½ÑÑ, Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÑ ÑÐ²Ð¾Ð´ÐºÑ Ð½Ð° ÑÐºÐ°Ð»Ðµ Ð²ÑÐµÐ¼ÐµÐ½Ð¸.",
        fullTitle: "ÐÐ¾Ð»Ð½Ð¾Ðµ",
        fullSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð¿Ð¾Ð»Ð½ÑÐµ Ð´ÐµÑÐ°Ð»Ð¸ Ð¿ÑÑÐ¼Ð¾ Ð½Ð° ÑÐºÐ°Ð»Ðµ Ð²ÑÐµÐ¼ÐµÐ½Ð¸.",
        defaultTitle: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        defaultSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
          styleDefaultTitle: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
          styleDefaultSubtitle: "ÐÐ°ÑÑÐ¾ÑÐºÐ¸: Ð¡Ð²Ð¾Ð´ÐºÐ°. ÐÐµÐ½ÑÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²: ÐÐ¾Ð¼Ð¿Ð°ÐºÑÐ½Ð¾.",
          expandedStyleDefaultTitle: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
          expandedStyleDefaultSubtitle: "ÐÐ°ÑÑÐ¾ÑÐºÐ¸: ÐÐ¾Ð»Ð½Ð¾Ðµ. ÐÐµÐ½ÑÐ° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²: Ð¡Ð²Ð¾Ð´ÐºÐ°.",
      },
      terminalConnect: {
        title: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
        legacySecretExportTitle: "Ð­ÐºÑÐ¿Ð¾ÑÑ ÑÑÑÐ°ÑÐµÐ²ÑÐµÐ³Ð¾ ÑÐµÐºÑÐµÑÐ° (ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾ÑÑÑ)",
        legacySecretExportEnabledSubtitle:
          "ÐÐºÐ»ÑÑÐµÐ½Ð¾: ÑÐºÑÐ¿Ð¾ÑÑÐ¸ÑÑÐµÑ ÑÑÑÐ°ÑÐµÐ²ÑÐ¸Ð¹ ÑÐµÐºÑÐµÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð´Ð»Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ ÑÑÐ°ÑÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð¾Ð². ÐÐµ ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ.",
        legacySecretExportDisabledSubtitle:
          "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ): Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ ÐºÐ»ÑÑ ÐºÐ¾Ð½ÑÐµÐ½ÑÐ° Ð´Ð»Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð¾Ð² (Terminal Connect V2).",
      },
  },
  windowsRemoteSessionLaunchMode: {
    hidden: "Ð¡ÐºÑÑÑÑÐ¹",
    shortHidden: "Ð¡ÐºÑÑÑÑÐ¹",
    hiddenSubtitle: "ÐÐ°Ð¿ÑÑÐºÐ°ÐµÑ ÑÐµÑÑÐ¸Ñ Ð² ÑÐ¾Ð½Ðµ Ð±ÐµÐ· Ð¾ÑÐºÑÑÑÐ¸Ñ Ð¾ÐºÐ½Ð° ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°.",
    windowsTerminal: "Windows Terminal",
    shortWindowsTerminal: "WT",
    windowsTerminalSubtitle: "ÐÑÐºÑÑÐ²Ð°ÐµÑ ÑÐµÑÑÐ¸Ñ ÐºÐ°Ðº Ð²ÐºÐ»Ð°Ð´ÐºÑ Ð² Ð¾Ð±ÑÐµÐ¼ Ð¾ÐºÐ½Ðµ Windows Terminal.",
    console: "ÐÐ¾Ð½ÑÐ¾Ð»Ñ",
    shortConsole: "ÐÐ¾Ð½ÑÐ¾Ð»Ñ",
    consoleSubtitle: "ÐÑÐºÑÑÐ²Ð°ÐµÑ ÑÐµÑÑÐ¸Ñ Ð² ÑÑÐ°Ð½Ð´Ð°ÑÑÐ½Ð¾Ð¼ Ð¾ÐºÐ½Ðµ ÐºÐ¾Ð½ÑÐ¾Ð»Ð¸ Windows.",
  },
  settingsVoice: {
    // Voice settings screen
    modeTitle: "ÐÐ¾Ð»Ð¾Ñ",
    modeDescription:
      "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸. ÐÑ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¿Ð¾Ð»Ð½Ð¾ÑÑÑÑ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾Ñ, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Happier Voice (ÑÑÐµÐ±ÑÐµÑÑÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐ°) Ð¸Ð»Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ²Ð¾Ð¹ Ð°ÐºÐºÐ°ÑÐ½Ñ ElevenLabs.",
    mode: {
      off: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾",
      offSubtitle: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ Ð²ÑÐµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÐµ ÑÑÐ½ÐºÑÐ¸Ð¸",
      happier: "Happier Voice",
      happierSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Happier Voice (ÑÑÐµÐ±ÑÐµÑÑÑ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐ°)",
      local: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ OSS Ð³Ð¾Ð»Ð¾Ñ",
      localSubtitle:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐµ STT/TTS ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÑ",
      byo: "Ð¡Ð²Ð¾Ð¹ ElevenLabs",
      byoSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ²Ð¾Ð¹ API-ÐºÐ»ÑÑ Ð¸ Ð°Ð³ÐµÐ½ÑÐ° ElevenLabs",
    },
    ui: {
      title: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÑ",
      footer: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐºÑÐ°Ð½Ð½ÑÐ¹ ÑÐ¸Ð´ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÑ ÑÐ¾Ð±ÑÑÐ¸Ð¹ (Ð½Ðµ Ð·Ð°Ð¿Ð¸ÑÑÐ²Ð°ÐµÑÑÑ Ð² ÑÐµÑÑÐ¸Ñ).",
      activityFeedEnabled: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÐ¸Ð´ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸",
      activityFeedEnabledSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÐµ ÑÐ¾Ð±ÑÑÐ¸Ñ Ð½Ð° ÑÐºÑÐ°Ð½Ðµ",
      activityFeedAutoExpandOnStart: "ÐÐ²ÑÐ¾-ÑÐ°ÑÐºÑÑÑÐ¸Ðµ Ð¿ÑÐ¸ ÑÑÐ°ÑÑÐµ",
      activityFeedAutoExpandOnStartSubtitle: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ ÑÐ°ÑÐºÑÑÐ²Ð°ÑÑ ÑÐ¸Ð´ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ Ð³Ð¾Ð»Ð¾ÑÐ°",
      scopeTitle: "Ð¡ÐºÐ¾ÑÐ¿ Ð³Ð¾Ð»Ð¾ÑÐ° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      scopeSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ: Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾ (Ð°ÐºÐºÐ°ÑÐ½Ñ) Ð¸Ð»Ð¸ Ð² ÑÐ°Ð¼ÐºÐ°Ñ ÑÐµÑÑÐ¸Ð¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
      scopeGlobal: "ÐÐ»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾ (Ð°ÐºÐºÐ°ÑÐ½Ñ)",
      scopeGlobalSubtitle: "ÐÐ¾Ð»Ð¾Ñ Ð¾ÑÑÐ°ÐµÑÑÑ Ð²Ð¸Ð´Ð¸Ð¼ÑÐ¼ Ð¿ÑÐ¸ Ð½Ð°Ð²Ð¸Ð³Ð°ÑÐ¸Ð¸",
      scopeSession: "Ð¡ÐµÑÑÐ¸Ñ",
      scopeSessionSubtitle: "ÐÐ¾Ð»Ð¾Ñ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑÑÑ Ð² ÑÐµÑÑÐ¸Ð¸, Ð³Ð´Ðµ Ð¾Ð½ Ð±ÑÐ» Ð·Ð°Ð¿ÑÑÐµÐ½",
      surfaceLocationTitle: "Ð Ð°Ð·Ð¼ÐµÑÐµÐ½Ð¸Ðµ",
      surfaceLocationSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð³Ð´Ðµ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÐµÑÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ Ð¿Ð¾Ð²ÐµÑÑÐ½Ð¾ÑÑÑ.",
      surfaceLocation: {
        autoTitle: "ÐÐ²ÑÐ¾",
        autoSubtitle: "ÐÐ»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾ Ð² ÑÐ°Ð¹Ð´Ð±Ð°ÑÐµ; ÑÐµÑÑÐ¸Ñ Ð² ÑÐµÑÑÐ¸Ð¸.",
        sidebarTitle: "Ð¡Ð°Ð¹Ð´Ð±Ð°Ñ",
        sidebarSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð² ÑÐ°Ð¹Ð´Ð±Ð°ÑÐµ.",
        sessionTitle: "Ð¡ÐµÑÑÐ¸Ñ",
        sessionSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð½Ð°Ð´ Ð¿Ð¾Ð»ÐµÐ¼ Ð²Ð²Ð¾Ð´Ð° Ð² ÑÐµÑÑÐ¸Ð¸.",
      },
      updates: {
        title: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÐµÑÑÐ¸Ð¹",
        footer: "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ ÐºÐ°ÐºÐ¾Ð¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ Ð¿Ð¾Ð»ÑÑÐ°ÐµÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ.",
        activeSessionTitle: "ÐÐºÑÐ¸Ð²Ð½Ð°Ñ ÑÐµÐ»ÐµÐ²Ð°Ñ ÑÐµÑÑÐ¸Ñ",
        activeSessionSubtitle: "Ð§ÑÐ¾ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð´Ð»Ñ ÑÐµÐ»ÐµÐ²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
        otherSessionsTitle: "ÐÑÑÐ³Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸",
        otherSessionsSubtitle: "Ð§ÑÐ¾ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸ Ð´Ð»Ñ Ð½ÐµÑÐµÐ»ÐµÐ²ÑÑ ÑÐµÑÑÐ¸Ð¹.",
        level: {
          noneTitle: "ÐÐµÑ",
          noneSubtitle: "ÐÐµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ.",
          activityTitle: "Ð¢Ð¾Ð»ÑÐºÐ¾ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
          activitySubtitle: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÑÑÐ¸ÐºÐ¸ Ð¸ Ð²ÑÐµÐ¼Ñ.",
          summariesTitle: "Ð¡Ð²Ð¾Ð´ÐºÐ¸",
          summariesSubtitle: "ÐÐ¾ÑÐ¾ÑÐºÐ¸Ðµ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½ÑÐµ ÑÐ²Ð¾Ð´ÐºÐ¸ (Ð±ÐµÐ· ÑÐµÐºÑÑÐ° ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹).",
          snippetsTitle: "Ð¡Ð½Ð¸Ð¿Ð¿ÐµÑÑ",
          snippetsSubtitle: "ÐÐ¾ÑÐ¾ÑÐºÐ¸Ðµ ÑÑÐ°Ð³Ð¼ÐµÐ½ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ (ÑÐ¸ÑÐº Ð¿ÑÐ¸Ð²Ð°ÑÐ½Ð¾ÑÑÐ¸).",
        },
        snippetsMaxMessagesTitle: "ÐÐ°ÐºÑ. ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
        snippetsMaxMessagesSubtitle: "ÐÐ¸Ð¼Ð¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð½Ð° Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ.",
        includeUserMessagesInSnippetsTitle: "ÐÐºÐ»ÑÑÐ°ÑÑ Ð²Ð°ÑÐ¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
        includeUserMessagesInSnippetsSubtitle: "ÐÑÐ»Ð¸ Ð²ÐºÐ»ÑÑÐµÐ½Ð¾, ÑÐ½Ð¸Ð¿Ð¿ÐµÑÑ Ð¼Ð¾Ð³ÑÑ Ð²ÐºÐ»ÑÑÐ°ÑÑ Ð²Ð°ÑÐ¸ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
        otherSessionsSnippetsModeTitle: "Ð¡Ð½Ð¸Ð¿Ð¿ÐµÑÑ Ð´ÑÑÐ³Ð¸Ñ ÑÐµÑÑÐ¸Ð¹",
        otherSessionsSnippetsModeSubtitle: "ÐÐ¾Ð³Ð´Ð° ÑÐ°Ð·ÑÐµÑÐµÐ½Ñ ÑÐ½Ð¸Ð¿Ð¿ÐµÑÑ Ð´Ð»Ñ Ð´ÑÑÐ³Ð¸Ñ ÑÐµÑÑÐ¸Ð¹.",
        otherSessionsSnippetsMode: {
          neverTitle: "ÐÐ¸ÐºÐ¾Ð³Ð´Ð°",
          neverSubtitle: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ ÑÐ½Ð¸Ð¿Ð¿ÐµÑÑ Ð´Ð»Ñ Ð´ÑÑÐ³Ð¸Ñ ÑÐµÑÑÐ¸Ð¹.",
          onDemandTitle: "ÐÐ¾ Ð·Ð°Ð¿ÑÐ¾ÑÑ",
          onDemandSubtitle: "Ð Ð°Ð·ÑÐµÑÐ°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ ÑÐ²Ð½Ð¾Ð¼Ñ Ð·Ð°Ð¿ÑÐ¾ÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ.",
          autoTitle: "ÐÐ²ÑÐ¾",
          autoSubtitle: "Ð Ð°Ð·ÑÐµÑÐ°ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ðµ ÑÐ½Ð¸Ð¿Ð¿ÐµÑÑ (ÑÑÐ¼Ð½Ð¾).",
        },
      },
    },
    byo: {
      title: "Ð¡Ð²Ð¾Ð¹ ElevenLabs",
	      agentReuseDialog: {
	        title: "ÐÐ³ÐµÐ½Ñ Happier ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ",
	        messageWithId: ({ name, id }: { name: string; id: string }) =>
	          `ÐÑ Ð½Ð°ÑÐ»Ð¸ ÑÑÑÐµÑÑÐ²ÑÑÑÐµÐ³Ð¾ Ð°Ð³ÐµÐ½ÑÐ° ElevenLabs (Â«${name}Â», id: ${id}).\n\nÐ¥Ð¾ÑÐ¸ÑÐµ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÐµÐ³Ð¾ Ð¸Ð»Ð¸ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²Ð¾Ð³Ð¾?`,
	        messageNoId: ({ name }: { name: string }) =>
	          `ÐÑ Ð½Ð°ÑÐ»Ð¸ ÑÑÑÐµÑÑÐ²ÑÑÑÐµÐ³Ð¾ Ð°Ð³ÐµÐ½ÑÐ° ElevenLabs (Â«${name}Â»).\n\nÐ¥Ð¾ÑÐ¸ÑÐµ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÐµÐ³Ð¾ Ð¸Ð»Ð¸ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²Ð¾Ð³Ð¾?`,
	        actions: {
	          createNew: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹",
	          updateExisting: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ð¹",
	        },
	      },
      configured:
        "ÐÐ°ÑÑÑÐ¾ÐµÐ½Ð¾. ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ° Ð±ÑÐ´ÐµÑ ÑÐ¿Ð¸ÑÑÐ²Ð°ÑÑÑÑ Ñ Ð²Ð°ÑÐµÐ³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° ElevenLabs.",
      notConfigured:
        "ÐÐ²ÐµÐ´Ð¸ÑÐµ API-ÐºÐ»ÑÑ ElevenLabs Ð¸ ID Ð°Ð³ÐµÐ½ÑÐ°, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð³Ð¾Ð»Ð¾Ñ Ð±ÐµÐ· Ð¿Ð¾Ð´Ð¿Ð¸ÑÐºÐ¸.",
      createAccount: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ ElevenLabs",
      createAccountSubtitle:
        "ÐÐ°ÑÐµÐ³Ð¸ÑÑÑÐ¸ÑÑÐ¹ÑÐµÑÑ (Ð¸Ð»Ð¸ Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ), Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ ÑÐ¾Ð·Ð´Ð°Ð²Ð°ÑÑ API-ÐºÐ»ÑÑ",
      openApiKeys: "ÐÑÐºÑÑÑÑ API-ÐºÐ»ÑÑÐ¸ ElevenLabs",
      openApiKeysSubtitle: "ElevenLabs â Developers â API Keys â Create API key",
      apiKeyHelp: "ÐÐ°Ðº ÑÐ¾Ð·Ð´Ð°ÑÑ API-ÐºÐ»ÑÑ",
      apiKeyHelpSubtitle:
        "ÐÐ¾ÑÐ°Ð³Ð¾Ð²Ð°Ñ Ð¸Ð½ÑÑÑÑÐºÑÐ¸Ñ Ð¿Ð¾ ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ñ Ð¸ ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ API-ÐºÐ»ÑÑÐ° ElevenLabs",
      apiKeyHelpDialogTitle: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ API-ÐºÐ»ÑÑÐ° ElevenLabs",
      apiKeyHelpDialogBody:
        "ÐÑÐºÑÐ¾Ð¹ÑÐµ ElevenLabs â Developers â API Keys â Create API key â ÑÐºÐ¾Ð¿Ð¸ÑÑÐ¹ÑÐµ ÐºÐ»ÑÑ.",
      autoprovCreate: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð°Ð³ÐµÐ½ÑÐ° Happier",
      autoprovCreateSubtitle:
        "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÐ° Happier Ð² Ð²Ð°ÑÐµÐ¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐµ ElevenLabs Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ API-ÐºÐ»ÑÑÐ°",
      autoprovUpdate: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÐ°",
      autoprovUpdateSubtitle: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÐ° Ð´Ð¾ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÐµÐ³Ð¾ ÑÐ°Ð±Ð»Ð¾Ð½Ð° Happier",
      autoprovCreated: ({ agentId }: { agentId: string }) =>
        `ÐÐ³ÐµÐ½Ñ ÑÐ¾Ð·Ð´Ð°Ð½: ${agentId}`,
      autoprovUpdated: "ÐÐ³ÐµÐ½Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÐ½",
      autoprovFailed:
        "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ/Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÐ°. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
      agentId: "ID Ð°Ð³ÐµÐ½ÑÐ°",
      agentIdSet: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      agentIdNotSet: "ÐÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      agentIdTitle: "ID Ð°Ð³ÐµÐ½ÑÐ° ElevenLabs",
      agentIdDescription: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ID Ð°Ð³ÐµÐ½ÑÐ° Ð¸Ð· Ð¿Ð°Ð½ÐµÐ»Ð¸ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ ElevenLabs.",
      agentIdPlaceholder: "agent_...",
      apiKey: "API-ÐºÐ»ÑÑ",
      apiKeySet: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      apiKeyNotSet: "ÐÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      apiKeyTitle: "API-ÐºÐ»ÑÑ ElevenLabs",
      apiKeyDescription:
        "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð²Ð°Ñ API-ÐºÐ»ÑÑ ElevenLabs. ÐÐ½ ÑÑÐ°Ð½Ð¸ÑÑÑ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð² Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð¼ Ð²Ð¸Ð´Ðµ.",
      apiKeyPlaceholder: "xi-api-ÐºÐ»ÑÑ",
      voiceSearchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²",
      speakerBoostTitle: "Ð£ÑÐ¸Ð»ÐµÐ½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ°",
      speakerBoostSubtitle: "Ð£Ð»ÑÑÑÐ¸ÑÑ ÑÑÑÐºÐ¾ÑÑÑ Ð¸ Ð¿ÑÐ¸ÑÑÑÑÑÐ²Ð¸Ðµ (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾).",
      speakerBoostAuto: "ÐÐ²ÑÐ¾",
      speakerBoostAutoSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ElevenLabs Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
      speakerBoostOn: "ÐÐºÐ»",
      speakerBoostOnSubtitle: "ÐÑÐ¸Ð½ÑÐ´Ð¸ÑÐµÐ»ÑÐ½Ð¾ Ð²ÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ¸Ð»ÐµÐ½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ°.",
      speakerBoostOff: "ÐÑÐºÐ»",
      speakerBoostOffSubtitle: "ÐÑÐ¸Ð½ÑÐ´Ð¸ÑÐµÐ»ÑÐ½Ð¾ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ¸Ð»ÐµÐ½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ°.",
      voiceGroupTitle: "ÐÐ¾Ð»Ð¾Ñ",
      voiceGroupFooter:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð³Ð¾Ð²Ð¾ÑÐ¸Ñ Ð²Ð°Ñ Ð°Ð³ÐµÐ½Ñ ElevenLabs. ÐÐ·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½ÑÑÑÑÑ Ð¿ÑÐ¸ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¸ Ð°Ð³ÐµÐ½ÑÐ°.",
      provisioningGroupTitle: "ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²ÐºÐ° Ð°Ð³ÐµÐ½ÑÐ°",
      provisioningGroupFooter:
        "ÐÑÐ»Ð¸ Ð²Ñ Ð¼ÐµÐ½ÑÐµÑÐµ Ð³Ð¾Ð»Ð¾Ñ/Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸, Ð½Ð°Ð¶Ð¼Ð¸ÑÐµ Â«ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð°Ð³ÐµÐ½ÑÐ°Â» Ð´Ð»Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð² ElevenLabs.",
      realtime: {
        call: {
          title: "ÐÐ²Ð¾Ð½Ð¾Ðº",
          welcome: {
            title: "ÐÑÐ¸Ð²ÐµÑÑÑÐ²Ð¸Ðµ",
            subtitle: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾Ðµ Ð¿ÑÐ¸Ð²ÐµÑÑÑÐ²Ð¸Ðµ Ð² Ð½Ð°ÑÐ°Ð»Ðµ Ð·Ð²Ð¾Ð½ÐºÐ°.",
            detail: {
              off: "ÐÑÐºÐ».",
              immediate: "Ð¡ÑÐ°Ð·Ñ",
              onFirstTurn: "ÐÐ° Ð¿ÐµÑÐ²Ð¾Ð¼ Ð¾Ð±ÑÐ°ÑÐµÐ½Ð¸Ð¸",
            },
            options: {
              offSubtitle: "ÐÐµÐ· Ð¿ÑÐ¸Ð²ÐµÑÑÑÐ²Ð¸Ñ.",
              immediateSubtitle:
                "ÐÑÐ¸Ð²ÐµÑÑÑÐ²Ð¾Ð²Ð°ÑÑ ÑÑÐ°Ð·Ñ Ð¿Ð¾ÑÐ»Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð·Ð²Ð¾Ð½ÐºÐ°.",
              onFirstTurnSubtitle:
                "ÐÑÐ¸Ð²ÐµÑÑÑÐ²Ð¾Ð²Ð°ÑÑ Ð² Ð½Ð°ÑÐ°Ð»Ðµ Ð¿ÐµÑÐ²Ð¾Ð³Ð¾ Ð¾ÑÐ²ÐµÑÐ°.",
            },
          },
        },
        voicePicker: {
          title: "ÐÐ¾Ð»Ð¾Ñ",
          subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð³Ð¾Ð»Ð¾Ñ ElevenLabs Ð´Ð»Ñ Ð¾ÑÐ²ÐµÑÐ¾Ð².",
          missingApiKeyTitle: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ API-ÐºÐ»ÑÑ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ°",
          loadingTitle: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²â¦",
          errorTitle: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ°",
          errorSubtitle: "ÐÑÐ¾Ð²ÐµÑÑÑÐµ API-ÐºÐ»ÑÑ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
        },
        modelPicker: {
          title: "ÐÐ¾Ð´ÐµÐ»Ñ",
          subtitle:
            "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾: Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ id Ð¼Ð¾Ð´ÐµÐ»Ð¸ TTS ElevenLabs.",
          detailAuto: "ÐÐ²ÑÐ¾",
          options: {
            autoTitle: "ÐÐ²ÑÐ¾",
            autoSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ ElevenLabs Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            multilingualV2Subtitle: "Ð§Ð°ÑÑÑÐ¹ Ð²ÑÐ±Ð¾Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ (Ð¼ÑÐ»ÑÑÐ¸ÑÐ·ÑÑÐ½Ð°Ñ).",
            turboV2Subtitle:
              "ÐÐµÐ½ÑÑÐµ Ð·Ð°Ð´ÐµÑÐ¶ÐºÐ° (ÐµÑÐ»Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð² Ð²Ð°ÑÐµÐ¼ ÑÐ°ÑÐ¸ÑÐµ).",
            turboV25Subtitle: "Turbo 2.5 (ÐµÑÐ»Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾).",
            customTitle: "Ð¡Ð²Ð¾Ñâ¦",
            customSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ id Ð¼Ð¾Ð´ÐµÐ»Ð¸.",
          },
          prompt: {
            title: "ID Ð¼Ð¾Ð´ÐµÐ»Ð¸",
            body: "ÐÐ²ÐµÐ´Ð¸ÑÐµ id Ð¼Ð¾Ð´ÐµÐ»Ð¸ ElevenLabs Ð¸Ð»Ð¸ Ð¾ÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
          },
        },
        voiceSettings: {
          default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
          stability: {
            title: "Ð¡ÑÐ°Ð±Ð¸Ð»ÑÐ½Ð¾ÑÑÑ",
            subtitle: "0â1. ÐÑÑÑÐ¾ = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            promptTitle: "Ð¡ÑÐ°Ð±Ð¸Ð»ÑÐ½Ð¾ÑÑÑ (0â1)",
            promptBody:
              "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 1. ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            invalid: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 1.",
          },
          similarityBoost: {
            title: "Ð£ÑÐ¸Ð»ÐµÐ½Ð¸Ðµ ÑÑÐ¾Ð´ÑÑÐ²Ð°",
            subtitle: "0â1. ÐÑÑÑÐ¾ = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            promptTitle: "Ð£ÑÐ¸Ð»ÐµÐ½Ð¸Ðµ ÑÑÐ¾Ð´ÑÑÐ²Ð° (0â1)",
            promptBody:
              "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 1. ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            invalid: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 1.",
          },
          style: {
            title: "Ð¡ÑÐ¸Ð»Ñ",
            subtitle: "0â1. ÐÑÑÑÐ¾ = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            promptTitle: "Ð¡ÑÐ¸Ð»Ñ (0â1)",
            promptBody:
              "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 1. ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            invalid: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 1.",
          },
          speed: {
            title: "Ð¡ÐºÐ¾ÑÐ¾ÑÑÑ",
            subtitle: "0.5â2. ÐÑÑÑÐ¾ = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            promptTitle: "Ð¡ÐºÐ¾ÑÐ¾ÑÑÑ (0.5â2)",
            promptBody:
              "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0.5 Ð´Ð¾ 2. ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
            invalid: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0.5 Ð´Ð¾ 2.",
          },
        },
        getStartedTitle: "ÐÐ°ÑÐ°ÑÑ",
      },
      apiKeySaveFailed:
        "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ API-ÐºÐ»ÑÑ. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
      disconnect: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ",
      disconnectSubtitle:
        "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð´Ð°Ð½Ð½ÑÐµ ElevenLabs",
      disconnectTitle: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ ElevenLabs",
      disconnectDescription:
        "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ API-ÐºÐ»ÑÑ ElevenLabs Ð¸ ID Ð°Ð³ÐµÐ½ÑÐ°.",
      disconnectConfirm: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ",
    },
    local: {
      title: "ÐÐ¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ OSS Ð³Ð¾Ð»Ð¾Ñ",
      footer:
        "ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐµ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÑ Ð´Ð»Ñ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ñ ÑÐµÑÐ¸ (STT) Ð¸ Ð¾Ð·Ð²ÑÑÐ¸Ð²Ð°Ð½Ð¸Ñ (TTS).",
      localhostWarning:
        "ÐÑÐ¸Ð¼ÐµÑÐ°Ð½Ð¸Ðµ: Â«localhostÂ» Ð¸ Â«127.0.0.1Â» Ð¾Ð±ÑÑÐ½Ð¾ Ð½Ðµ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð½Ð° ÑÐµÐ»ÐµÑÐ¾Ð½Ð°Ñ. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ LAN IP ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ° Ð¸Ð»Ð¸ ÑÑÐ½Ð½ÐµÐ»Ñ.",
      notSet: "ÐÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      apiKeySet: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      apiKeyNotSet: "ÐÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
      baseUrlPlaceholder: "http://192.168.1.10:8000/v1",
      apiKeyPlaceholder: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾",
      apiKeySaveFailed:
        "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾ÑÑÐ°Ð½Ð¸ÑÑ API-ÐºÐ»ÑÑ. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
      googleCloudTts: {
        provider: {
          title: "Google Cloud: ÑÐ¸Ð½ÑÐµÐ· ÑÐµÑÐ¸",
          subtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐ²Ð¾Ð¹ APIâÐºÐ»ÑÑ Google Cloud Ð´Ð»Ñ ÑÐ¸Ð½ÑÐµÐ·Ð° Ð°ÑÐ´Ð¸Ð¾.",
          detail: "Google Cloud (GCP)",
        },
        common: {
          default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        },
        apiKey: {
          title: "APIâÐºÐ»ÑÑ Google Cloud",
          promptTitle: "APIâÐºÐ»ÑÑ Google Cloud",
          promptBody:
            "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ APIâÐºÐ»ÑÑ Ñ Ð²ÐºÐ»ÑÑÐµÐ½Ð½ÑÐ¼ Text-to-Speech API. ÐÐ¿ÑÐ¸Ð¾Ð½Ð°Ð»ÑÐ½Ð¾: Ð¾Ð³ÑÐ°Ð½Ð¸ÑÑÑÐµ ÐºÐ»ÑÑ ÑÑÐ¸Ð¼ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸ÐµÐ¼ (iOS bundle id / Android package+SHA1).",
        },
        androidCertSha1: {
          title: "SHAâ1 ÑÐµÑÑÐ¸ÑÐ¸ÐºÐ°ÑÐ° Android (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
          subtitle:
            "ÐÑÐ¶Ð½Ð¾ ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð²Ñ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐ¸Ð»Ð¸ APIâÐºÐ»ÑÑ ÑÐ²Ð¾Ð¸Ð¼ AndroidâÐ¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸ÐµÐ¼.",
          promptTitle: "SHAâ1 ÑÐµÑÑÐ¸ÑÐ¸ÐºÐ°ÑÐ° Android",
          promptBody: "ÐÑÐ¸Ð¼ÐµÑ: AA:BB:CC:... (Ð¸Ð· ÑÐµÑÑÐ¸ÑÐ¸ÐºÐ°ÑÐ° Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ¸).",
        },
        language: {
          title: "Ð¯Ð·ÑÐº",
          subtitle: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ¸Ð»ÑÑÑ ÑÐ¿Ð¸ÑÐºÐ° Ð³Ð¾Ð»Ð¾ÑÐ¾Ð².",
          searchPlaceholder: "ÐÐ¾Ð¸ÑÐº ÑÐ·ÑÐºÐ¾Ð²",
          allTitle: "ÐÑÐµ",
          allSubtitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ° Ð´Ð»Ñ Ð²ÑÐµÑ ÑÐ·ÑÐºÐ¾Ð².",
        },
        speakingRate: {
          title: "Ð¡ÐºÐ¾ÑÐ¾ÑÑÑ ÑÐµÑÐ¸",
          subtitle: "0.25â4.0 (Ð¿ÑÑÑÐ¾ = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ Ð³Ð¾Ð»Ð¾ÑÐ°).",
          promptTitle: "Ð¡ÐºÐ¾ÑÐ¾ÑÑÑ ÑÐµÑÐ¸",
          promptBody:
            "ÐÐ°Ð´Ð°Ð¹ÑÐµ ÑÐºÐ¾ÑÐ¾ÑÑÑ ÑÐµÑÐ¸ (0.25â4.0). ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼ Ð´Ð»Ñ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
        },
        pitch: {
          title: "ÐÑÑÐ¾ÑÐ°",
          subtitle: "-20â20 (Ð¿ÑÑÑÐ¾ = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ Ð³Ð¾Ð»Ð¾ÑÐ°).",
          promptTitle: "ÐÑÑÐ¾ÑÐ°",
          promptBody:
            "ÐÐ°Ð´Ð°Ð¹ÑÐµ Ð²ÑÑÐ¾ÑÑ (-20â20). ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼ Ð´Ð»Ñ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
        },
        voice: {
          title: "ÐÐ¾Ð»Ð¾Ñ",
          subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð³Ð¾Ð»Ð¾Ñ Google Cloud.",
          searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²",
          selectPrompt: "ÐÑÐ±ÑÐ°ÑÑâ¦",
          setApiKeyPrompt: "Ð£ÐºÐ°Ð¶Ð¸ÑÐµ APIâÐºÐ»ÑÑ",
          loadingTitle: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²â¦",
        },
        format: {
          title: "Ð¤Ð¾ÑÐ¼Ð°Ñ",
          subtitle: "MP3 Ð¼ÐµÐ½ÑÑÐµ; WAV Ð±ÐµÐ· ÑÐ¶Ð°ÑÐ¸Ñ.",
          mp3Subtitle: "ÐÐµÐ½ÑÑÐµ ÑÐ°Ð·Ð¼ÐµÑ, ÑÐ¸ÑÐ¾ÐºÐ°Ñ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾ÑÑÑ.",
          wavSubtitle: "ÐÐ¾Ð»ÑÑÐµ ÑÐ°Ð·Ð¼ÐµÑ, Ð±ÐµÐ· ÑÐ¶Ð°ÑÐ¸Ñ.",
        },
        alerts: {
          missingApiKey: "ÐÑÑÑÑÑÑÐ²ÑÐµÑ APIâÐºÐ»ÑÑ Google Cloud.",
          missingVoice: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð³Ð¾Ð»Ð¾Ñ Google Cloud.",
        },
      },
      googleGeminiStt: {
        provider: {
          title: "Google Gemini (Ð°ÑÐ´Ð¸Ð¾)",
          subtitle: "Ð Ð°ÑÑÐ¸ÑÑÐ¾Ð²ÑÐ²Ð°Ð¹ÑÐµ Ð°ÑÐ´Ð¸Ð¾ Ñ Ð¿Ð¾Ð¼Ð¾ÑÑÑ Ð¼ÑÐ»ÑÑÐ¸Ð¼Ð¾Ð´Ð°Ð»ÑÐ½ÑÑ Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹ Gemini.",
          detail: "Gemini Ð¾Ñ Google",
        },
        apiKey: {
          title: "API-ÐºÐ»ÑÑ Gemini",
          promptTitle: "API-ÐºÐ»ÑÑ Gemini",
          promptBody: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ API-ÐºÐ»ÑÑ Ð² Google AI Studio (Gemini API).",
        },
        model: {
          title: "ÐÐ¾Ð´ÐµÐ»Ñ Gemini",
          subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð¾Ð´ÐµÐ»Ñ Gemini Ð´Ð»Ñ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐ¸Ð¸.",
          searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹",
          customTitle: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ id Ð¼Ð¾Ð´ÐµÐ»Ð¸â¦",
          customSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð²ÑÑÑÐ½ÑÑ.",
          loadingModelsTitle: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹â¦",
          promptTitle: "ÐÐ¾Ð´ÐµÐ»Ñ Gemini",
          promptBody: "ÐÑÐ¸Ð¼ÐµÑ: gemini-2.5-flash",
        },
        language: {
          title: "Ð¯Ð·ÑÐº",
          subtitle: "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð°Ñ Ð¿Ð¾Ð´ÑÐºÐ°Ð·ÐºÐ° Ð´Ð»Ñ Ð¿Ð¾Ð²ÑÑÐµÐ½Ð¸Ñ ÑÐ¾ÑÐ½Ð¾ÑÑÐ¸ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐ¸Ð¸.",
          searchPlaceholder: "ÐÐ¾Ð¸ÑÐº ÑÐ·ÑÐºÐ¾Ð²",
          autoTitle: "ÐÐ²ÑÐ¾",
          autoSubtitle: "ÐÐµ Ð¿ÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ ÑÐ·ÑÐºÐ¾Ð²ÑÑ Ð¿Ð¾Ð´ÑÐºÐ°Ð·ÐºÑ.",
        },
      },
      kokoro: {
        common: {
          default: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
          none: "ÐÐµÑ",
        },
        runtime: {
          title: "Ð¡ÑÐµÐ´Ð° Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Kokoro",
          unsupportedSubtitle: "Kokoro Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ/Ð² ÑÑÐ¾Ð¹ ÑÑÐµÐ´Ðµ.",
          unavailableDetail: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
        },
        manifest: {
          title: "ÐÐ°Ð½Ð¸ÑÐµÑÑ Ð¿Ð°ÐºÐµÑÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸",
          subtitle:
            "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑÑÑ Ð¿Ð°ÐºÐµÑÑ Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹ Happier (Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑÑÑ ÑÐµÑÐµÐ· EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS).",
          detailResolved: "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐ½",
          detailMissing: "ÐÑÑÑÑÑÑÐ²ÑÐµÑ",
        },
        assetPack: {
          title: "ÐÐ°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸ Kokoro",
          subtitleNative: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð½Ð°Ð±Ð¾Ñ ÑÐµÑÑÑÑÐ¾Ð² Kokoro.",
          subtitleWeb: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ ÑÑÐµÐ´Ñ Kokoro.",
        },
        model: {
          title: "ÐÐ¾Ð´ÐµÐ»Ñ Kokoro",
          subtitleNative: "Ð¡ÐºÐ°ÑÐ°Ð¹ÑÐµ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼ÑÐµ ÑÐ°Ð¹Ð»Ñ Ð´Ð»Ñ ÑÐ¸Ð½ÑÐµÐ·Ð° Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
          subtitleWeb: "Ð¡ÐºÐ°ÑÐ¸Ð²Ð°ÐµÑÑÑ Ð¿Ð¾ Ð·Ð°Ð¿ÑÐ¾ÑÑ. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ WebAssembly (Ð±ÐµÑÐ°).",
        },
        modelStatus: {
          downloading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°â¦",
          downloadingPrefix: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°",
          ready: "ÐÐ¾ÑÐ¾Ð²Ð¾",
          error: "ÐÑÐ¸Ð±ÐºÐ°",
          notDownloaded: "ÐÐµ ÑÐºÐ°ÑÐ°Ð½Ð¾",
        },
        removeAssets: {
          title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð¹Ð»Ñ Kokoro",
          subtitle: "ÐÑÐ²Ð¾Ð±Ð¾Ð´Ð¸ÑÐµ Ð¼ÐµÑÑÐ¾, ÑÐ´Ð°Ð»Ð¸Ð² ÑÐºÐ°ÑÐ°Ð½Ð½ÑÐµ ÑÐ°Ð¹Ð»Ñ Kokoro.",
          detailRemove: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
          confirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð¹Ð»Ñ Kokoro?",
          confirmBody: "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ ÑÐºÐ°ÑÐ°Ð½Ð½ÑÐµ ÑÐ°Ð¹Ð»Ñ Kokoro Ñ ÑÑÐ¾Ð³Ð¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°.",
          confirmButton: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
        },
        updates: {
          title: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
          subtitle: "ÐÑÑÑÐ½ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ, Ð´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð»Ð¸ Ð±Ð¾Ð»ÐµÐµ Ð½Ð¾Ð²ÑÐ¹ Ð¿Ð°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸.",
          check: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ",
          upToDate: "ÐÐºÑÑÐ°Ð»ÑÐ½Ð¾",
          updateAvailable: "ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
        },
        alerts: {
          runtimeUnsupported: {
            body: "Kokoro Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ/Ð² ÑÑÐ¾Ð¹ ÑÑÐµÐ´Ðµ.",
          },
          missingManifest: {
            title: "ÐÑÑÑÑÑÑÐ²ÑÐµÑ URL Ð¼Ð°Ð½Ð¸ÑÐµÑÑÐ°",
            body: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ URL Ð¼Ð°Ð½Ð¸ÑÐµÑÑÐ° Ð¿Ð°ÐºÐµÑÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸. ÐÑÐ¾Ð²ÐµÑÑÑÐµ EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS (Ð¸Ð»Ð¸ ÑÑÑÐ°ÑÐµÐ²ÑÐ¸Ðµ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Kokoro).",
          },
          notInstalledTitle: "ÐÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
          notInstalledBody:
            "Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐºÐ°ÑÐ°Ð¹ÑÐµ Ð¿Ð°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐºÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹.",
          upToDateTitle: "ÐÐºÑÑÐ°Ð»ÑÐ½Ð¾",
          upToDateBody: "ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿Ð°ÐºÐµÑÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð½ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹.",
          updateAvailableTitle: "ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `Ð¡ÐºÐ°ÑÐ°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð²ÐµÑÑÐ¸Ñ ÑÑÐ¾Ð³Ð¾ Ð¿Ð°ÐºÐµÑÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐµÐ¹ÑÐ°Ñ?${remoteBuild ? `\n\nÐ£Ð´Ð°Ð»ÑÐ½Ð½Ð°Ñ ÑÐ±Ð¾ÑÐºÐ°: ${remoteBuild}` : ""}`,
          updatedTitle: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
          updatedBody: "ÐÐ°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÑÐ¿ÐµÑÐ½Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÐ½.",
          updateFailedTitle: "ÐÑÐ¸Ð±ÐºÐ° Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
          updateFailedBody: ({ message }: { message: string }) =>
            `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ¾Ñ Ð¿Ð°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸.\n\n${message}`,
        },
        voice: {
          title: "ÐÐ¾Ð»Ð¾Ñ",
          subtitleNative: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð³Ð¾Ð»Ð¾Ñ Kokoro.",
          searchPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²",
          titleWeb: "ÐÐ¾Ð»Ð¾Ñ Kokoro",
          subtitleWeb: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð³Ð¾Ð»Ð¾Ñ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð´Ð»Ñ Ð¾ÑÐ²ÐµÑÐ¾Ð².",
          loadingVoicesTitle: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²â¦",
        },
        speed: {
          title: "Ð¡ÐºÐ¾ÑÐ¾ÑÑÑ",
          subtitle: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° ÑÐºÐ¾ÑÐ¾ÑÑÐ¸ ÑÐµÑÐ¸ (0,5â2,0).",
        },
        web: {
          warmingUp: "ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²ÐºÐ°â¦",
          clearCache: {
            confirmTitle: "ÐÑÐ¸ÑÑÐ¸ÑÑ ÐºÑÑ Kokoro?",
            confirmBody:
              "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ ÑÐºÐ°ÑÐ°Ð½Ð½ÑÐµ ÑÐ°Ð¹Ð»Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð¸ Ð³Ð¾Ð»Ð¾ÑÐ° Kokoro Ñ ÑÑÐ¾Ð³Ð¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°.",
            confirmButton: "ÐÑÐ¸ÑÑÐ¸ÑÑ",
          },
          cacheDetail: {
            modelFiles: "Ð¤Ð°Ð¹Ð»Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
            voices: "ÐÐ¾Ð»Ð¾ÑÐ°",
          },
          cache: {
            title: "ÐÑÑ Kokoro",
            subtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐºÐ°ÑÐ°Ð½Ð½ÑÐ¼Ð¸ ÑÐ°Ð¹Ð»Ð°Ð¼Ð¸ Kokoro Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
          },
        },
      },
      modelPackDownload: {
        progress: ({ loaded, total }: { loaded: string; total: string }) => `${loaded} Ð¸Ð· ${total}`,
        progressWithFiles: ({ loaded, total, filesDone, filesTotal }: { loaded: string; total: string; filesDone: number; filesTotal: number }) =>
          `${loaded} Ð¸Ð· ${total} Â· ${filesDone} Ð¸Ð· ${filesTotal} ${plural({ count: filesTotal, one: 'ÑÐ°Ð¹Ð»Ð°', few: 'ÑÐ°Ð¹Ð»Ð¾Ð²', many: 'ÑÐ°Ð¹Ð»Ð¾Ð²' })}`,
        progressAccessibilityLabel: "Ð¥Ð¾Ð´ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸",
        verifyingDetail: "ÐÑÐ¾Ð²ÐµÑÐºÐ°",
        verifyingProgress: ({ verified, total, filesDone, filesTotal }: { verified: string; total: string; filesDone: number; filesTotal: number }) =>
          `ÐÑÐ¾Ð²ÐµÑÐµÐ½Ð¾ ${verified} Ð¸Ð· ${total} Â· ${filesDone} Ð¸Ð· ${filesTotal} ${plural({ count: filesTotal, one: 'ÑÐ°Ð¹Ð»Ð°', few: 'ÑÐ°Ð¹Ð»Ð¾Ð²', many: 'ÑÐ°Ð¹Ð»Ð¾Ð²' })}`,
        verifyingAccessibilityLabel: "Ð¥Ð¾Ð´ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸",
        failedDetail: "ÐÑÐ¸Ð±ÐºÐ°",
        failedSubtitle: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð¸ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ. ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ.",
        failedResumableSubtitle: ({ size }: { size: string }) => `ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð°ÑÑ. ${size} ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¾ â Ð½Ð°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.`,
        incompleteDetail: "ÐÐµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¾",
        incompleteSubtitle: ({ size }: { size: string }) => `ÐÐ°Ð³ÑÑÐ¶ÐµÐ½Ð¾ ${size}. ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.`,
        discardSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÐµ Ð½ÐµÐ·Ð°Ð²ÐµÑÑÑÐ½Ð½ÑÑ Ð·Ð°Ð³ÑÑÐ·ÐºÑ, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ²Ð¾Ð±Ð¾Ð´Ð¸ÑÑ Ð¼ÐµÑÑÐ¾.",
        discardConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð½ÐµÐ·Ð°Ð²ÐµÑÑÑÐ½Ð½ÑÑ Ð·Ð°Ð³ÑÑÐ·ÐºÑ?",
        discardConfirmBody: ({ size }: { size: string }) => `ÐÑÐ´ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ñ ÑÐ¶Ðµ Ð·Ð°Ð³ÑÑÐ¶ÐµÐ½Ð½ÑÐµ ${size}. ÐÐ¾Ð´ÐµÐ»Ñ Ð¼Ð¾Ð¶Ð½Ð¾ Ð±ÑÐ´ÐµÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ ÑÐ½Ð¾Ð²Ð° Ð¿Ð¾Ð·Ð¶Ðµ.`,
        insufficientStorage: ({ required, available }: { required: string; available: string }) =>
            `ÐÐµÐ´Ð¾ÑÑÐ°ÑÐ¾ÑÐ½Ð¾ ÑÐ²Ð¾Ð±Ð¾Ð´Ð½Ð¾Ð³Ð¾ Ð¼ÐµÑÑÐ°. ÐÐ»Ñ Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸ Ð½ÑÐ¶Ð½Ð¾ ${required}, Ð° ÑÐ²Ð¾Ð±Ð¾Ð´Ð½Ð¾ ÑÐ¾Ð»ÑÐºÐ¾ ${available}.`,
      },
      localNeuralStt: {
        modelPack: {
          title: "ÐÐ°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
          subtitle: "Id Ð¿Ð°ÐºÐµÑÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸ STT (streaming).",
        },
        modelFiles: {
          title: "Ð¤Ð°Ð¹Ð»Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
          subtitle:
            "Ð¡ÐºÐ°ÑÐ°Ð¹ÑÐµ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼ÑÐµ ÑÐ°Ð¹Ð»Ñ, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð¿Ð¾ÑÐ¾ÐºÐ¾Ð²ÑÐ¹ STT Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",
        },
        removeModelFiles: {
          title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð¹Ð»Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
          subtitle: "ÐÑÐ²Ð¾Ð±Ð¾Ð´Ð¸ÑÐµ Ð¼ÐµÑÑÐ¾, ÑÐ´Ð°Ð»Ð¸Ð² ÑÐºÐ°ÑÐ°Ð½Ð½ÑÐµ ÑÐ°Ð¹Ð»Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸.",
          confirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ°Ð¹Ð»Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸?",
          confirmBody:
            "Ð­ÑÐ¾ ÑÐ´Ð°Ð»Ð¸Ñ ÑÐºÐ°ÑÐ°Ð½Ð½ÑÐ¹ Ð¿Ð°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸ STT Ñ ÑÑÐ¾Ð³Ð¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°.",
        },
        status: {
          installed: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
          installedWithBuild: ({ build }: { build: string }) =>
            `Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾ â¢ ${build}`,
          notInstalled: "ÐÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
        },
        alerts: {
          downloadFailedTitle: "ÐÑÐ¸Ð±ÐºÐ° Ð·Ð°Ð³ÑÑÐ·ÐºÐ¸",
          downloadFailedBody: ({ message }: { message: string }) =>
            `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ°ÑÐ°ÑÑ ÑÑÐ¾Ñ Ð¿Ð°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸.\n\n${message}`,
          notInstalledTitle: "ÐÐµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
          notInstalledBody:
            "Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐºÐ°ÑÐ°Ð¹ÑÐµ Ð¿Ð°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸, ÑÑÐ¾Ð±Ñ Ð²ÐºÐ»ÑÑÐ¸ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐºÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹.",
          upToDateBody:
            "ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿Ð°ÐºÐµÑÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð½ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹.",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `Ð¡ÐºÐ°ÑÐ°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð²ÐµÑÑÐ¸Ñ ÑÑÐ¾Ð³Ð¾ Ð¿Ð°ÐºÐµÑÐ° Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐµÐ¹ÑÐ°Ñ?${remoteBuild ? `\n\nÐ£Ð´Ð°Ð»ÑÐ½Ð½Ð°Ñ ÑÐ±Ð¾ÑÐºÐ°: ${remoteBuild}` : ""}`,
          updatedTitle: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
          updatedBody: "ÐÐ°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÑÐ¿ÐµÑÐ½Ð¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÐ½.",
          updateFailedTitle: "ÐÑÐ¸Ð±ÐºÐ° Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
          updateFailedBody: ({ message }: { message: string }) =>
            `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐ¾Ñ Ð¿Ð°ÐºÐµÑ Ð¼Ð¾Ð´ÐµÐ»Ð¸.\n\n${message}`,
        },
      },
      conversationMode: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾ÑÐ°",
      conversationModeSubtitle:
        "ÐÐ°Ð¿ÑÑÐ¼ÑÑ Ð² ÑÐµÑÑÐ¸Ñ, Ð¸Ð»Ð¸ ÑÐµÑÐµÐ· Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾Ñ Ñ ÑÐ²Ð½ÑÐ¼ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð¼",
      conversation: {
        mode: {
          voiceAgentSubtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ° (ÑÐ²Ð½ÑÐ¹ ÐºÐ¾Ð¼Ð¼Ð¸Ñ, ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²).",
          directTitle: "ÐÑÑÐ¼Ð°Ñ ÑÐµÑÑÐ¸Ñ",
          directSubtitle: "ÐÐ¾Ð²Ð¾ÑÐ¸ÑÐµ Ð½Ð°Ð¿ÑÑÐ¼ÑÑ Ð² Ð°ÐºÑÐ¸Ð²Ð½ÑÑ ÑÐµÑÑÐ¸Ñ.",
        },
        handsFree: {
          title: "Ð¥ÑÐ½Ð´ÑâÑÑÐ¸",
          enableTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ hands-free",
          silenceTitle: "Ð¢Ð°Ð¹Ð¼Ð°ÑÑ ÑÐ¸ÑÐ¸Ð½Ñ (Ð¼Ñ)",
          minSpeechTitle: "ÐÐ¸Ð½Ð¸Ð¼Ð°Ð»ÑÐ½Ð°Ñ ÑÐµÑÑ (Ð¼Ñ)",
          pushToTalkTitle: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð³Ð¾Ð²Ð¾ÑÐ¸ÑÑ",
          pushToTalkSubtitle: "Ð­ÑÐ¾Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°ÑÑ Ð³Ð¾ÑÐ¾Ð²ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ â Ð½Ð°Ð¶Ð¼Ð¸ÑÐµ Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½ ÐµÑÑ ÑÐ°Ð·, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ. ÐÐ»Ñ ÑÐµÐ¶Ð¸Ð¼Ð° Ð±ÐµÐ· ÑÑÐº Ð²ÑÐ±ÐµÑÐ¸ÑÐµ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÐ¸ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð° Ð¸Ð»Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ðµ Ð½ÐµÐ¹ÑÐ¾Ð½Ð½Ð¾Ðµ.",
        },
        customBackendIdSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ id Ð±ÑÐºÐµÐ½Ð´Ð°.",
        searchBackendsPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð±ÑÐºÐµÐ½Ð´Ð¾Ð²",
        searchModelsPlaceholder: "ÐÐ¾Ð¸ÑÐº Ð¼Ð¾Ð´ÐµÐ»ÐµÐ¹",
        machineAutoSubtitle:
          "ÐÐ²ÑÐ¾Ð²ÑÐ±Ð¾Ñ Ð¼Ð°ÑÐ¸Ð½Ñ Ð½Ð° Ð¾ÑÐ½Ð¾Ð²Ðµ Ð½ÐµÐ´Ð°Ð²Ð½ÐµÐ³Ð¾ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ.",
        rootSessionPolicy: {
          title: "ÐÐ¾Ð»Ð¸ÑÐ¸ÐºÐ° ÐºÐ¾ÑÐ½ÐµÐ²Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
          fallbackSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿Ð¾Ð»Ð¸ÑÐ¸ÐºÑ.",
          singleTitle: "ÐÐ´Ð¸Ð½Ð¾ÑÐ½Ð°Ñ",
          singleSubtitle: "ÐÐ°Ð¶Ð´ÑÐ¹ ÑÐ°Ð· ÑÐ¾Ð·Ð´Ð°Ð²Ð°ÑÑ Ð½Ð¾Ð²ÑÑ ÐºÐ¾ÑÐ½ÐµÐ²ÑÑ ÑÐµÑÑÐ¸Ñ.",
          keepWarmTitle: "ÐÐµÑÐ¶Ð°ÑÑ ÑÑÐ¿Ð»Ð¾Ð¹",
          keepWarmSubtitle:
            "ÐÐ¾ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐ¸ Ð¿ÐµÑÐµÐ¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ¿Ð»ÑÑ ÐºÐ¾ÑÐ½ÐµÐ²ÑÑ ÑÐµÑÑÐ¸Ñ.",
          maxWarmRootsTitle: "ÐÐ°ÐºÑ. ÑÑÐ¿Ð»ÑÑ ÐºÐ¾ÑÐ½ÐµÐ¹",
          maxWarmRootsSubtitle:
            "ÐÐ³ÑÐ°Ð½Ð¸ÑÐ¸ÑÑ ÑÐ¸ÑÐ»Ð¾ ÑÑÐ¿Ð»ÑÑ ÐºÐ¾ÑÐ½ÐµÐ²ÑÑ ÑÐµÑÑÐ¸Ð¹.",
        },
        persistence: {
          title: "Ð¡Ð¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ðµ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð¿ÑÐ°",
          ephemeralTitle: "ÐÑÐµÐ¼ÐµÐ½Ð½Ð¾",
          ephemeralSubtitle:
            "ÐÐµ ÑÐ¾ÑÑÐ°Ð½ÑÑÑ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ° Ð¼ÐµÐ¶Ð´Ñ ÑÐµÑÑÐ¸ÑÐ¼Ð¸.",
          persistentTitle: "ÐÐ¾ÑÑÐ¾ÑÐ½Ð½Ð¾",
          persistentSubtitle:
            "Ð¡Ð¾ÑÑÐ°Ð½ÑÑÑ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ° Ð¼ÐµÐ¶Ð´Ñ ÑÐµÑÑÐ¸ÑÐ¼Ð¸ (Ñ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸ÐµÐ¼).",
        },
        resetVoiceAgent: {
          title: "Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°",
          subtitle: "ÐÑÐ¸ÑÐ°ÐµÑ Ð¿Ð¾ÑÑÐ¾ÑÐ½Ð½Ð¾Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°.",
          confirmBody:
            "Ð­ÑÐ¾ Ð¾ÑÐ¸ÑÑÐ¸Ñ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½Ð¾Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ðµ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°. ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð½ÐµÐ»ÑÐ·Ñ.",
        },
        agentSettings: {
          title: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°Ð³ÐµÐ½Ñ",
        },
        backend: {
          daemonSubtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð²Ð°Ñ Ð±ÑÐºÐµÐ½Ð´ Happier Ð¸ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
          openAiSubtitle:
            "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ðº OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐ¼ HTTP ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ°Ð¼.",
        },
        agentMachine: {
          title: "ÐÐ°ÑÐ¸Ð½Ð° Ð°Ð³ÐµÐ½ÑÐ°",
          fallbackSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, Ð³Ð´Ðµ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°.",
          stayInVoiceHomeTitle: "ÐÑÑÐ°Ð²Ð°ÑÑÑÑ Ð² voice home",
          stayInVoiceHomeEnabledSubtitle:
            "ÐÐµÑÐ¶Ð°ÑÑ Ð°Ð³ÐµÐ½ÑÐ° Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ voice home.",
          stayInVoiceHomeDisabledSubtitle:
            "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð°Ð³ÐµÐ½ÑÑ ÑÐ»ÐµÐ´Ð¾Ð²Ð°ÑÑ Ð·Ð° Ð¼Ð°ÑÐ¸Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
          allowTeleportTitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ ÑÐµÐ»ÐµÐ¿Ð¾ÑÑ",
          teleportEnabledSubtitle:
            "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð¿ÐµÑÐµÐ½Ð¾Ñ Ð°Ð³ÐµÐ½ÑÐ° Ð½Ð° Ð´ÑÑÐ³ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¿ÑÐ¸ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ÑÑÐ¸.",
          teleportDisabledSubtitle: "Ð¢ÐµÐ»ÐµÐ¿Ð¾ÑÑ Ð¾ÑÐºÐ»ÑÑÑÐ½.",
        },
        machineRecovery: {
          switchTitle: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ Ð¼Ð°ÑÐ¸Ð½Ð° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°",
          switchBody: ({ currentMachine, nextMachine }: { currentMachine: string; nextMachine: string }) =>
            `Ð¢ÐµÐºÑÑÐ°Ñ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð°Ñ Ð¼Ð°ÑÐ¸Ð½Ð° (${currentMachine}) Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°.\n\nÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾Ñ Ð½Ð° ${nextMachine}?`,
          switchAction: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
          replayTitle: "ÐÐµÑÐµÐ½ÐµÑÑÐ¸ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ?",
          replayBody: ({ nextMachine }: { nextMachine: string }) =>
            `ÐÐ¾Ð¶Ð½Ð¾ Ð½Ð°ÑÐ°ÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾ Ð½Ð° ${nextMachine} Ð¸Ð»Ð¸ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð¸ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÑÑÐ¸ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ð¹ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ Ñ Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ¹ Ð¼Ð°ÑÐ¸Ð½Ñ.`,
          replayAction: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ Ð¸ Ð²Ð¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÑÑÐ¸ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ð¹ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
          startFreshAction: "ÐÐ°ÑÐ°ÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾",
        },
        agentSource: {
          followSessionTitle: "Ð¡Ð»ÐµÐ´Ð¾Ð²Ð°ÑÑ Ð·Ð° ÑÐµÑÑÐ¸ÐµÐ¹",
          followSessionSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð±ÑÐºÐµÐ½Ð´ Ð¸ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¸.",
          fixedAgentTitle: "Ð¤Ð¸ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð°Ð³ÐµÐ½Ñ",
          fixedAgentSubtitle:
            "ÐÑÐµÐ³Ð´Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÐºÑÐµÑÐ½ÑÐ¹ Ð°Ð³ÐµÐ½Ñ-Ð±ÑÐºÐµÐ½Ð´.",
        },
        permissionPolicy: {
          readOnlySubtitle: "ÐÐ¸Ð´Ð¸Ñ ÐºÐ¾Ð½ÑÐµÐºÑÑ, Ð½Ð¾ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ.",
          noToolsSubtitle:
            "ÐÐ¾Ð»Ð¶ÐµÐ½ Ð¸Ð·Ð±ÐµÐ³Ð°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð² Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð¸ Ð½Ð¸ÐºÐ¾Ð³Ð´Ð° Ð½Ðµ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ.",
        },
        chatModelSource: {
          sessionSubtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐµÑÑÐ¸Ð¸ Ð´Ð»Ñ ÑÐ°ÑÐ° Ð°Ð³ÐµÐ½ÑÐ°.",
          customSubtitle:
            "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ id Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐ°ÑÐ° Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°.",
        },
        chatModelId: {
          title: "ID Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐ°ÑÐ° Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°",
          subtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ, ÐºÐ¾Ð³Ð´Ð° Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐ°ÑÐ° Ð·Ð°Ð´Ð°Ð½ ÐºÐ°Ðº Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ.",
        },
        commitModelSource: {
          chatSubtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ ÑÐ°ÑÐ° Ð°Ð³ÐµÐ½ÑÐ° Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð².",
          sessionSubtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÑÐµÑÑÐ¸Ð¸ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð².",
          customSubtitle:
            "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ id Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ° Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°.",
        },
        commitModelId: {
          title: "ID Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ° Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°",
          subtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ, ÐºÐ¾Ð³Ð´Ð° Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº Ð¼Ð¾Ð´ÐµÐ»Ð¸ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ° Ð·Ð°Ð´Ð°Ð½ ÐºÐ°Ðº Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ.",
        },
        commitIsolation: {
          title: "ÐÐ·Ð¾Ð»ÑÑÐ¸Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð²",
          subtitle:
            "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾ÑÐ´ÐµÐ»ÑÐ½ÑÑ vendor-ÑÐµÑÑÐ¸Ñ Ð´Ð»Ñ Ð³ÐµÐ½ÐµÑÐ°ÑÐ¸Ð¸ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ¾Ð² (Ð´Ð»Ñ Ð¾Ð¿ÑÑÐ½ÑÑ).",
        },
        resumability: {
          modeTitle: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
          replayTitle: "ÐÐ¾Ð²ÑÐ¾Ñ",
          replaySubtitle: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ, Ð¿ÑÐ¾Ð¸Ð³ÑÑÐ²Ð°Ñ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
          providerResumeTitle: "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°",
          providerResumeSubtitle:
            "ÐÐ¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ Ð¿Ð¾ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ ÑÐµÑÑÐ¸Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° (ÐµÑÐ»Ð¸ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ).",
          disabledVoiceAgent: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Happier Voice Agent.",
          disabledDaemonBackend: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð±ÑÐºÐµÐ½Ð´ ÐÐµÐ¼Ð¾Ð½.",
          disabledAgentNoProviderResume:
            "ÐÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Ð°Ð³ÐµÐ½Ñ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°.",
        },
        providerResumeFallback: {
          title: "Ð¤Ð¾Ð»Ð±ÑÐº Ð½Ð° Ð¿Ð¾Ð²ÑÐ¾Ñ",
          subtitle:
            "ÐÑÐ»Ð¸ Ð²Ð¾Ð·Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ, Ð¿ÐµÑÐµÐ¹ÑÐ¸ Ð½Ð° Ð¿Ð¾Ð²ÑÐ¾Ñ.",
        },
        replayRecentMessagesPromptBody:
          "Ð¡ÐºÐ¾Ð»ÑÐºÐ¾ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð²ÐºÐ»ÑÑÐ¸ÑÑ (1â100).",
        prewarm: {
          title: "ÐÑÐ¾Ð³ÑÐµÐ² Ð¿ÑÐ¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ð¸",
          subtitle: "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ° ÑÑÐ°Ð·Ñ Ð¿ÑÐ¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ð¸.",
        },
        welcome: {
          title: "ÐÑÐ¸Ð²ÐµÑÑÑÐ²ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ",
          offTitle: "ÐÑÐºÐ».",
          offSubtitle: "ÐÐµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð¿ÑÐ¸Ð²ÐµÑÑÑÐ²ÐµÐ½Ð½Ð¾Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ.",
          immediateTitle: "Ð¡ÑÐ°Ð·Ñ",
          immediateSubtitle:
            "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¿ÑÐ¸Ð²ÐµÑÑÑÐ²Ð¸Ðµ ÑÑÐ°Ð·Ñ Ð¿Ð¾ÑÐ»Ðµ Ð·Ð°Ð¿ÑÑÐºÐ° Ð°Ð³ÐµÐ½ÑÐ°.",
          onFirstTurnTitle: "ÐÐ° Ð¿ÐµÑÐ²Ð¾Ð¼ Ð¾Ð±ÑÐ°ÑÐµÐ½Ð¸Ð¸",
          onFirstTurnSubtitle:
            "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð¿ÑÐ¸Ð²ÐµÑÑÑÐ²Ð¸Ðµ, ÐºÐ¾Ð³Ð´Ð° Ð²Ñ Ð·Ð°Ð³Ð¾Ð²Ð¾ÑÐ¸ÑÐµ Ð²Ð¿ÐµÑÐ²ÑÐµ.",
        },
        verbosity: {
          shortSubtitle: "ÐÐµÑÐ¶Ð°ÑÑ Ð¾ÑÐ²ÐµÑÑ Ð°Ð³ÐµÐ½ÑÐ° ÐºÑÐ°ÑÐºÐ¸Ð¼Ð¸.",
          balancedSubtitle:
            "Ð Ð°Ð·ÑÐµÑÐ°ÑÑ ÑÑÑÑ Ð±Ð¾Ð»ÑÑÐµ Ð´ÐµÑÐ°Ð»ÐµÐ¹ Ð¿ÑÐ¸ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ÑÑÐ¸.",
        },
        streaming: {
          title: "Ð¡ÑÑÐ¸Ð¼Ð¸Ð½Ð³",
          enableTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÑÑÐ¸Ð¼Ð¸Ð½Ð³",
          enableSubtitle:
            "Ð¢ÑÐ°Ð½ÑÐ»Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐ°ÑÑÐ¸ÑÐ½ÑÐ¹ ÑÐµÐºÑÑ Ð°Ð³ÐµÐ½ÑÐ° Ð¿Ð¾ Ð¼ÐµÑÐµ Ð³ÐµÐ½ÐµÑÐ°ÑÐ¸Ð¸ (Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð´Ð»Ñ Ð¿Ð¾ÑÐ¾ÐºÐ¾Ð²Ð¾Ð¹ ÑÐµÑÐ¸).",
          enableTtsTitle: "ÐÐºÐ»ÑÑÐ¸ÑÑ ÑÑÑÐ¸Ð¼Ð¸Ð½Ð³ TTS",
          enableTtsSubtitle:
            "ÐÐ·Ð²ÑÑÐ¸Ð²Ð°ÑÑ Ð¾ÑÐ²ÐµÑ Ð²Ð¾ Ð²ÑÐµÐ¼Ñ ÑÑÑÐ¸Ð¼Ð¸Ð½Ð³Ð° (ÑÑÐµÐ±ÑÐµÑÑÑ ÑÑÑÐ¸Ð¼Ð¸Ð½Ð³).",
          ttsChunkCharsTitle: "Ð Ð°Ð·Ð¼ÐµÑ ÑÐ°Ð½ÐºÐ° TTS (ÑÐ¸Ð¼Ð²Ð¾Ð»Ñ)",
          ttsChunkCharsPromptBody:
            "Ð¡ÐºÐ¾Ð»ÑÐºÐ¾ ÑÐ¸Ð¼Ð²Ð¾Ð»Ð¾Ð² Ð±ÑÑÐµÑÐ¸Ð·Ð¾Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ´ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð¼ ÑÐ»ÐµÐ´ÑÑÑÐµÐ³Ð¾ ÑÐ°Ð½ÐºÐ° TTS (32â2000).",
        },
        network: {
          title: "Ð¡ÐµÑÑ",
          timeoutTitle: "Ð¢Ð°Ð¹Ð¼Ð°ÑÑ ÑÐµÑÐ¸ (Ð¼Ñ)",
          timeoutPromptBody:
            "Ð¢Ð°Ð¹Ð¼Ð°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÐ¾Ð² Ðº Ð²Ð°ÑÐ¸Ð¼ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ°Ð¼ (1000â60000).",
        },
      },
      mediatorBackend: "ÐÑÐºÐµÐ½Ð´ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ°",
      mediatorBackendSubtitle:
        "ÐÐµÐ¼Ð¾Ð½ (Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð²Ð°Ñ Ð±ÑÐºÐµÐ½Ð´ Happier) Ð¸Ð»Ð¸ OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐ¹ HTTP",
      mediatorBackendDaemon: "ÐÐµÐ¼Ð¾Ð½",
      mediatorBackendOpenAi: "OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐ¹ HTTP",
      mediatorAgentSource: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº Ð°Ð³ÐµÐ½ÑÐ° Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ°",
      mediatorAgentSourceSubtitle:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð±ÑÐºÐµÐ½Ð´ ÑÐµÑÑÐ¸Ð¸ Ð¸Ð»Ð¸ Ð¿ÑÐ¸Ð½ÑÐ´Ð¸ÑÐµÐ»ÑÐ½Ð¾ Ð²ÑÐ±ÑÐ°ÑÑ ÐºÐ¾Ð½ÐºÑÐµÑÐ½ÑÐ¹ Ð°Ð³ÐµÐ½Ñ",
      mediatorAgentSourceSession: "ÐÑÐºÐµÐ½Ð´ ÑÐµÑÑÐ¸Ð¸",
      mediatorAgentSourceAgent: "ÐÐ¾Ð½ÐºÑÐµÑÐ½ÑÐ¹ Ð°Ð³ÐµÐ½Ñ",
      mediatorAgentId: "ÐÐ³ÐµÐ½Ñ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ°",
      mediatorAgentIdSubtitle:
        "ÐÐ°ÐºÐ¾Ð¹ Ð°Ð³ÐµÐ½Ñ-Ð±ÑÐºÐµÐ½Ð´ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð´Ð»Ñ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ° (ÐºÐ¾Ð³Ð´Ð° Ð½Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÐµÑÑÐ¸Ñ)",
      mediatorPermissionPolicy: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ°",
      mediatorPermissionPolicySubtitle:
        "ÐÐ³ÑÐ°Ð½Ð¸ÑÑÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð²Ð¾ Ð²ÑÐµÐ¼Ñ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¸Ð¸",
      mediatorPermissionReadOnly: "Ð¢Ð¾Ð»ÑÐºÐ¾ ÑÑÐµÐ½Ð¸Ðµ",
      mediatorPermissionNoTools: "ÐÐµÐ· Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
      mediatorVerbosity: "ÐÐ¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÑ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ°",
      mediatorVerbositySubtitle: "ÐÐ°ÑÐºÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½ÑÐ¼ Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð±ÑÑÑ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾Ñ",
      mediatorVerbosityShort: "ÐÐ¾ÑÐ¾ÑÐºÐ¾",
      mediatorVerbosityBalanced: "Ð¡Ð±Ð°Ð»Ð°Ð½ÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾",
      mediatorIdleTtl: "TTL Ð±ÐµÐ·Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ°",
      mediatorIdleTtlSubtitle: "ÐÐ²ÑÐ¾-Ð¾ÑÑÐ°Ð½Ð¾Ð²ÐºÐ° Ð¿Ð¾ÑÐ»Ðµ Ð±ÐµÐ·Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ (60â3600Ñ)",
      mediatorIdleTtlTitle: "TTL Ð±ÐµÐ·Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ° (ÑÐµÐºÑÐ½Ð´Ñ)",
      mediatorIdleTtlDescription: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 60 Ð´Ð¾ 3600.",
      mediatorIdleTtlInvalid: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 60 Ð´Ð¾ 3600.",
      mediatorChatModelSource: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ° (ÑÐ°Ñ)",
      mediatorChatModelSourceSubtitle:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ ÑÐµÑÑÐ¸Ð¸ Ð¸Ð»Ð¸ ÑÐ²Ð¾Ñ Ð±ÑÑÑÑÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ",
      mediatorChatModelSourceSession: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÐµÑÑÐ¸Ð¸",
      mediatorChatModelSourceCustom: "Ð¡Ð²Ð¾Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ",
      mediatorCommitModelSource: "ÐÑÑÐ¾ÑÐ½Ð¸Ðº Ð¼Ð¾Ð´ÐµÐ»Ð¸ Ð¼ÐµÐ´Ð¸Ð°ÑÐ¾ÑÐ° (ÐºÐ¾Ð¼Ð¼Ð¸Ñ)",
      mediatorCommitModelSourceSubtitle:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¼Ð¾Ð´ÐµÐ»Ñ ÑÐ°ÑÐ°, Ð¼Ð¾Ð´ÐµÐ»Ñ ÑÐµÑÑÐ¸Ð¸ Ð¸Ð»Ð¸ ÑÐ²Ð¾Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ",
      mediatorCommitModelSourceChat: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÐ°ÑÐ°",
      mediatorCommitModelSourceSession: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÐµÑÑÐ¸Ð¸",
      mediatorCommitModelSourceCustom: "Ð¡Ð²Ð¾Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ",
      chatBaseUrl: "ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL ÑÐ°ÑÐ°",
      chatBaseUrlTitle: "ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL ÑÐ°ÑÐ°",
      chatBaseUrlDescription:
        "ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL Ð´Ð»Ñ OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ð³Ð¾ chat completion ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ° (Ð¾Ð±ÑÑÐ½Ð¾ Ð·Ð°ÐºÐ°Ð½ÑÐ¸Ð²Ð°ÐµÑÑÑ Ð½Ð° /v1).",
      chatApiKey: "Chat API-ÐºÐ»ÑÑ",
      chatApiKeyTitle: "Chat API-ÐºÐ»ÑÑ",
      chatApiKeyDescription:
        "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ API-ÐºÐ»ÑÑ Ð´Ð»Ñ chat ÑÐµÑÐ²ÐµÑÐ° (ÑÑÐ°Ð½Ð¸ÑÑÑ Ð² Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð¼ Ð²Ð¸Ð´Ðµ). ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ¸ÑÑÐ¸ÑÑ.",
      chatModel: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÐ°ÑÐ°",
      chatModelSubtitle: "ÐÑÑÑÑÐ°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ Ð´Ð»Ñ Ð¶Ð¸Ð²Ð¾Ð³Ð¾ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð´Ð¸Ð°Ð»Ð¾Ð³Ð°",
      chatModelTitle: "ÐÐ¾Ð´ÐµÐ»Ñ ÑÐ°ÑÐ°",
      chatModelDescription:
        "ÐÐ¼Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð¾Ðµ Ð½Ð° chat ÑÐµÑÐ²ÐµÑ (OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ðµ Ð¿Ð¾Ð»Ðµ).",
      modelCustomTitle: "Ð¡Ð²Ð¾Ð¹â¦",
      modelCustomSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ID Ð¼Ð¾Ð´ÐµÐ»Ð¸",
      commitModel: "ÐÐ¾Ð´ÐµÐ»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      commitModelSubtitle:
        "ÐÐ¾Ð´ÐµÐ»Ñ Ð´Ð»Ñ Ð³ÐµÐ½ÐµÑÐ°ÑÐ¸Ð¸ ÑÐ¸Ð½Ð°Ð»ÑÐ½Ð¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ-Ð¸Ð½ÑÑÑÑÐºÑÐ¸Ð¸",
      commitModelTitle: "ÐÐ¾Ð´ÐµÐ»Ñ ÐºÐ¾Ð¼Ð¼Ð¸ÑÐ°",
      commitModelDescription:
        "ÐÐ¼Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð¾Ðµ Ð¿ÑÐ¸ Ð³ÐµÐ½ÐµÑÐ°ÑÐ¸Ð¸ ÑÐ¸Ð½Ð°Ð»ÑÐ½Ð¾Ð³Ð¾ commit ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
      chatTemperature: "Ð¢ÐµÐ¼Ð¿ÐµÑÐ°ÑÑÑÐ° ÑÐ°ÑÐ°",
      chatTemperatureSubtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÐ»ÑÑÐ°Ð¹Ð½Ð¾ÑÑÑÑ (0â2)",
      chatTemperatureTitle: "Ð¢ÐµÐ¼Ð¿ÐµÑÐ°ÑÑÑÐ° ÑÐ°ÑÐ°",
      chatTemperatureDescription: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 2.",
      chatTemperatureInvalid: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 2.",
      chatMaxTokens: "ÐÐ°ÐºÑ. ÑÐ¾ÐºÐµÐ½Ð¾Ð² ÑÐ°ÑÐ°",
      chatMaxTokensSubtitle: "ÐÐ³ÑÐ°Ð½Ð¸ÑÐ¸ÑÑ Ð´Ð»Ð¸Ð½Ñ Ð¾ÑÐ²ÐµÑÐ° (Ð¿ÑÑÑÐ¾ = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)",
      chatMaxTokensTitle: "ÐÐ°ÐºÑ. ÑÐ¾ÐºÐµÐ½Ð¾Ð² ÑÐ°ÑÐ°",
      chatMaxTokensDescription:
        "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿Ð¾Ð»Ð¾Ð¶Ð¸ÑÐµÐ»ÑÐ½Ð¾Ðµ ÑÐµÐ»Ð¾Ðµ ÑÐ¸ÑÐ»Ð¾ Ð¸Ð»Ð¸ Ð¾ÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼.",
      chatMaxTokensPlaceholder: "ÐÑÑÑÐ¾ = Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      chatMaxTokensUnlimited: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      chatMaxTokensInvalid: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿Ð¾Ð»Ð¾Ð¶Ð¸ÑÐµÐ»ÑÐ½Ð¾Ðµ ÑÐ¸ÑÐ»Ð¾ Ð¸Ð»Ð¸ Ð¾ÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼.",
      sttBaseUrl: "ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL STT",
      sttBaseUrlTitle: "Ð ÐµÑÑ Ð² ÑÐµÐºÑÑ",
      sttBaseUrlDescription:
        "ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL Ð´Ð»Ñ OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ð³Ð¾ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ° ÑÑÐ°Ð½ÑÐºÑÐ¸Ð±Ð°ÑÐ¸Ð¸ (Ð¾Ð±ÑÑÐ½Ð¾ Ð·Ð°ÐºÐ°Ð½ÑÐ¸Ð²Ð°ÐµÑÑÑ Ð½Ð° /v1).",
      sttApiKey: "STT API-ÐºÐ»ÑÑ",
      sttApiKeyTitle: "STT API-ÐºÐ»ÑÑ",
      sttApiKeyDescription:
        "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ API-ÐºÐ»ÑÑ Ð´Ð»Ñ STT ÑÐµÑÐ²ÐµÑÐ° (ÑÑÐ°Ð½Ð¸ÑÑÑ Ð² Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð¼ Ð²Ð¸Ð´Ðµ). ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ¸ÑÑÐ¸ÑÑ.",
      sttModel: "STT Ð¼Ð¾Ð´ÐµÐ»Ñ",
      sttModelSubtitle: "ÐÐ¼Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð¾Ðµ Ð² Ð·Ð°Ð¿ÑÐ¾ÑÐ°Ñ ÑÑÐ°Ð½ÑÐºÑÐ¸Ð±Ð°ÑÐ¸Ð¸",
      sttModelTitle: "STT Ð¼Ð¾Ð´ÐµÐ»Ñ",
      sttModelDescription:
        "ÐÐ¼Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð¾Ðµ Ð½Ð° STT ÑÐµÑÐ²ÐµÑ (OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ðµ Ð¿Ð¾Ð»Ðµ).",
      deviceStt: "STT Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      deviceSttSubtitle:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÐ¸ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð²Ð¼ÐµÑÑÐ¾ OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ð³Ð¾ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ°",
      sttProvider: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ STT",
      neuralStt: {
        title: "STT Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ",
        webFallbackSubtitle: "Ð Ð°Ð±Ð¾ÑÐ°ÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð² Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½Ð¾Ð¼ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸. Ð Ð±ÑÐ°ÑÐ·ÐµÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÐ¸ Ð±ÑÐ°ÑÐ·ÐµÑÐ°.",
      },
      ttsBaseUrl: "ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL TTS",
      ttsBaseUrlTitle: "Ð¢ÐµÐºÑÑ Ð² ÑÐµÑÑ",
      ttsBaseUrlDescription:
        "ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL Ð´Ð»Ñ OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ð³Ð¾ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ° Ð¾Ð·Ð²ÑÑÐ¸Ð²Ð°Ð½Ð¸Ñ (Ð¾Ð±ÑÑÐ½Ð¾ Ð·Ð°ÐºÐ°Ð½ÑÐ¸Ð²Ð°ÐµÑÑÑ Ð½Ð° /v1).",
      ttsApiKey: "TTS API-ÐºÐ»ÑÑ",
      ttsApiKeyTitle: "TTS API-ÐºÐ»ÑÑ",
      ttsApiKeyDescription:
        "ÐÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½ÑÐ¹ API-ÐºÐ»ÑÑ Ð´Ð»Ñ TTS ÑÐµÑÐ²ÐµÑÐ° (ÑÑÐ°Ð½Ð¸ÑÑÑ Ð² Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð¼ Ð²Ð¸Ð´Ðµ). ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¾ÑÐ¸ÑÑÐ¸ÑÑ.",
      ttsModel: "TTS Ð¼Ð¾Ð´ÐµÐ»Ñ",
      ttsModelSubtitle: "ÐÐ¼Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð¾Ðµ Ð² Ð·Ð°Ð¿ÑÐ¾ÑÐ°Ñ Ð¾Ð·Ð²ÑÑÐ¸Ð²Ð°Ð½Ð¸Ñ",
      ttsModelTitle: "TTS Ð¼Ð¾Ð´ÐµÐ»Ñ",
      ttsModelDescription:
        "ÐÐ¼Ñ Ð¼Ð¾Ð´ÐµÐ»Ð¸, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð¾Ðµ Ð½Ð° TTS ÑÐµÑÐ²ÐµÑ (OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ðµ Ð¿Ð¾Ð»Ðµ).",
      ttsVoice: "TTS Ð³Ð¾Ð»Ð¾Ñ",
      ttsVoiceSubtitle: "ÐÐ¼Ñ/ID Ð³Ð¾Ð»Ð¾ÑÐ°, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð¾Ðµ Ð² Ð·Ð°Ð¿ÑÐ¾ÑÐ°Ñ Ð¾Ð·Ð²ÑÑÐ¸Ð²Ð°Ð½Ð¸Ñ",
      ttsVoiceTitle: "TTS Ð³Ð¾Ð»Ð¾Ñ",
      ttsVoiceDescription:
        "ÐÐ¼Ñ/ID Ð³Ð¾Ð»Ð¾ÑÐ°, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÐ¼Ð¾Ðµ Ð½Ð° TTS ÑÐµÑÐ²ÐµÑ (OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ðµ Ð¿Ð¾Ð»Ðµ).",
      ttsFormat: "TTS ÑÐ¾ÑÐ¼Ð°Ñ",
      ttsFormatSubtitle: "Ð¤Ð¾ÑÐ¼Ð°Ñ Ð°ÑÐ´Ð¸Ð¾, Ð²Ð¾Ð·Ð²ÑÐ°ÑÐ°ÐµÐ¼ÑÐ¹ TTS",
      ttsFormatOptions: {
        mp3Subtitle: "ÐÐµÐ½ÑÑÐ¸Ð¹ ÑÐ°Ð·Ð¼ÐµÑ, ÑÐ¸ÑÐ¾ÐºÐ°Ñ ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾ÑÑÑ.",
        wavSubtitle: "ÐÐ¾Ð»ÑÑÐ¸Ð¹ ÑÐ°Ð·Ð¼ÐµÑ, Ð±ÐµÐ· ÑÐ¶Ð°ÑÐ¸Ñ.",
      },
      testTts: "Ð¢ÐµÑÑ TTS",
      testTtsSubtitle:
        "ÐÐ¾ÑÐ¿ÑÐ¾Ð¸Ð·Ð²ÐµÑÑÐ¸ ÐºÐ¾ÑÐ¾ÑÐºÐ¸Ð¹ Ð¿ÑÐ¸Ð¼ÐµÑ Ñ ÑÐµÐºÑÑÐ¸Ð¼Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼Ð¸ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ TTS (Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð¸Ð»Ð¸ ÑÐµÑÐµÐ· ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½Ñ)",
      testTtsSample: "ÐÑÐ¸Ð²ÐµÑ Ð¾Ñ Happier. Ð­ÑÐ¾ ÑÐµÑÑ Ð²Ð°ÑÐµÐ³Ð¾ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾Ð³Ð¾ TTS.",
      testTtsMissingBaseUrl: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° ÑÐºÐ°Ð¶Ð¸ÑÐµ TTS Base URL.",
      testTtsFailed:
        "Ð¢ÐµÑÑ TTS Ð½Ðµ ÑÐ´Ð°Ð»ÑÑ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ base URL, API-ÐºÐ»ÑÑ, Ð¼Ð¾Ð´ÐµÐ»Ñ Ð¸ Ð³Ð¾Ð»Ð¾Ñ.",
      deviceTts: "TTS Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      deviceTtsSubtitle:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¸Ð½ÑÐµÐ· ÑÐµÑÐ¸ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð²Ð¼ÐµÑÑÐ¾ OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼Ð¾Ð³Ð¾ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½ÑÐ°",
      ttsProvider: "ÐÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ TTS",
      ttsProviderSubtitle:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ TTS Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ, OpenAI-ÑÐ¾Ð²Ð¼ÐµÑÑÐ¸Ð¼ÑÐ¹ ÑÐ½Ð´Ð¿Ð¾Ð¸Ð½Ñ Ð¸Ð»Ð¸ Kokoro (Ð²ÐµÐ±/Ð´ÐµÑÐºÑÐ¾Ð¿)",

      autoSpeak: "ÐÐ²ÑÐ¾-Ð¾Ð·Ð²ÑÑÐ¸Ð²Ð°Ð½Ð¸Ðµ Ð¾ÑÐ²ÐµÑÐ¾Ð²",
      autoSpeakSubtitle:
        "ÐÐ·Ð²ÑÑÐ¸Ð²Ð°ÑÑ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¹ Ð¾ÑÐ²ÐµÑ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ° Ð¿Ð¾ÑÐ»Ðµ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
      bargeIn: "ÐÐµÑÐµÐ±Ð¸Ð²Ð°Ð½Ð¸Ðµ",
      speaking: "ÐÐ¾Ð²Ð¾ÑÐ¸Ñâ¦",
    },
    privacy: {
      title: "ÐÐ¾Ð½ÑÐ¸Ð´ÐµÐ½ÑÐ¸Ð°Ð»ÑÐ½Ð¾ÑÑÑ",
      footer: "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²ÑÐµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÑ Ð¿Ð¾Ð»ÑÑÐ°ÑÑ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ ÑÐµÑÑÐ¸Ð¸.",
      shareSessionSummary: "ÐÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ ÐºÑÐ°ÑÐºÐ¾Ðµ Ð¾Ð¿Ð¸ÑÐ°Ð½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸",
      shareSessionSummarySubtitle:
        "ÐÐ¾Ð±Ð°Ð²Ð»ÑÑÑ summary ÑÐµÑÑÐ¸Ð¸ Ð² Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
      shareRecentMessages: "ÐÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ",
      shareRecentMessagesSubtitle:
        "ÐÐ¾Ð±Ð°Ð²Ð»ÑÑÑ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
      recentMessagesCount: "ÐÐ¾Ð»Ð¸ÑÐµÑÑÐ²Ð¾ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
      recentMessagesCountSubtitle:
        "Ð¡ÐºÐ¾Ð»ÑÐºÐ¾ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹ Ð²ÐºÐ»ÑÑÐ°ÑÑ (0â50)",
      recentMessagesCountTitle: "ÐÐ¾Ð»Ð¸ÑÐµÑÑÐ²Ð¾ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ñ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹",
      recentMessagesCountDescription: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 50.",
      recentMessagesCountInvalid: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¸ÑÐ»Ð¾ Ð¾Ñ 0 Ð´Ð¾ 50.",
      shareToolNames: "ÐÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ Ð¸Ð¼ÐµÐ½Ð° Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
      shareToolNamesSubtitle: "ÐÐ¾Ð±Ð°Ð²Ð»ÑÑÑ Ð¸Ð¼ÐµÐ½Ð°/Ð¾Ð¿Ð¸ÑÐ°Ð½Ð¸Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² Ð² Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
      shareDeviceInventory: "ÐÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ ÑÐ¿Ð¸ÑÐ¾Ðº ÑÑÑÑÐ¾Ð¹ÑÑÐ²",
      shareDeviceInventorySubtitle: "Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ Ð³Ð¾Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°ÑÑ Ð½ÐµÐ´Ð°Ð²Ð½Ð¸Ðµ ÑÐ°Ð±Ð¾ÑÐ¸Ðµ Ð¾Ð±Ð»Ð°ÑÑÐ¸, Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ ÑÐµÑÐ²ÐµÑÑ",
      shareToolArgs: "ÐÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ Ð°ÑÐ³ÑÐ¼ÐµÐ½ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
      shareToolArgsSubtitle: "ÐÐ¾Ð±Ð°Ð²Ð»ÑÑÑ Ð°ÑÐ³ÑÐ¼ÐµÐ½ÑÑ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² (Ð¼Ð¾Ð¶ÐµÑ ÑÐ¾Ð´ÐµÑÐ¶Ð°ÑÑ Ð¿ÑÑÐ¸ Ð¸Ð»Ð¸ ÑÐµÐºÑÐµÑÑ)",
      sharePermissionRequests: "ÐÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
      sharePermissionRequestsSubtitle: "ÐÐµÑÐµÑÑÐ»Ð°ÑÑ Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð² Ð³Ð¾Ð»Ð¾Ñ",
      shareFilePaths: "ÐÐµÑÐµÐ´Ð°Ð²Ð°ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¿ÑÑÐ¸",
      shareFilePathsSubtitle:
        "ÐÐ¾Ð±Ð°Ð²Ð»ÑÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð¿ÑÑÐ¸ Ð² Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ ÐºÐ¾Ð½ÑÐµÐºÑÑ (Ð½Ðµ ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
    },
    languageTitle: "Ð¯Ð·ÑÐº",
    languageDescription:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÑÐ¸ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ·ÑÐº Ð´Ð»Ñ Ð²Ð·Ð°Ð¸Ð¼Ð¾Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ Ñ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²ÑÐ¼ Ð¿Ð¾Ð¼Ð¾ÑÐ½Ð¸ÐºÐ¾Ð¼. Ð­ÑÐ° Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ° ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÑÐµÑÑÑ Ð½Ð° Ð²ÑÐµÑ Ð²Ð°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ñ.",
    preferredLanguage: "ÐÑÐµÐ´Ð¿Ð¾ÑÑÐ¸ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ·ÑÐº",
    preferredLanguageSubtitle:
      "Ð¯Ð·ÑÐº, Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐ¹ Ð´Ð»Ñ Ð¾ÑÐ²ÐµÑÐ¾Ð² Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð¿Ð¾Ð¼Ð¾ÑÐ½Ð¸ÐºÐ°",
    language: {
      searchPlaceholder: "ÐÐ¾Ð¸ÑÐº ÑÐ·ÑÐºÐ¾Ð²...",
      title: "Ð¯Ð·ÑÐºÐ¸",
      footer: ({ count }: { count: number }) =>
        `ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ${count} ${plural({ count, one: "ÑÐ·ÑÐº", few: "ÑÐ·ÑÐºÐ°", many: "ÑÐ·ÑÐºÐ¾Ð²" })}`,
      autoDetect: "ÐÐ²ÑÐ¾Ð¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ",
      autoDetectSubtitle: "ÐÑÑÑÑ ÑÐ°ÑÐ¿Ð¾Ð·Ð½Ð°Ð²Ð°Ð½Ð¸Ðµ ÑÐµÑÐ¸Ñ ÑÐ°Ð¼Ð¾ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ).",
      customTitle: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹â¦",
      customSubtitle: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ·ÑÐºÐ¾Ð²Ð¾Ð¹ ÑÐµÐ³ BCP-47.",
      options: {
        english: "ÐÐ½Ð³Ð»Ð¸Ð¹ÑÐºÐ¸Ð¹",
        englishUs: "ÐÐ½Ð³Ð»Ð¸Ð¹ÑÐºÐ¸Ð¹ (Ð¡Ð¨Ð)",
        french: "Ð¤ÑÐ°Ð½ÑÑÐ·ÑÐºÐ¸Ð¹",
        spanish: "ÐÑÐ¿Ð°Ð½ÑÐºÐ¸Ð¹",
      },
    },
  },

  settingsAccount: {
    // Account settings screen
    accountInformation: "ÐÐ½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ Ð¾Ð± Ð°ÐºÐºÐ°ÑÐ½ÑÐµ",
    status: "Ð¡ÑÐ°ÑÑÑ",
    statusActive: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹",
    statusNotAuthenticated: "ÐÐµ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð¾Ð²Ð°Ð½",
    anonymousId: "ÐÐ½Ð¾Ð½Ð¸Ð¼Ð½ÑÐ¹ ID",
    publicId: "ÐÑÐ±Ð»Ð¸ÑÐ½ÑÐ¹ ID",
    notAvailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
    linkNewDevice: "Ð¡ÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ QR Ð´Ð»Ñ Ð¿ÑÐ¸Ð²ÑÐ·ÐºÐ¸ Ð½Ð¾Ð²Ð¾Ð³Ð¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
    linkNewDeviceSubtitle: "ÐÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ QRâÐºÐ¾Ð´, Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð½ÑÐ¹ Ð½Ð° Ð½Ð¾Ð²Ð¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ",
    profile: "ÐÑÐ¾ÑÐ¸Ð»Ñ",
    name: "ÐÐ¼Ñ",
    github: "GitHub",
    showGitHubOnProfile: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ Ð² Ð¿ÑÐ¾ÑÐ¸Ð»Ðµ",
    showProviderOnProfile: ({ provider }: { provider: string }) =>
      `ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ${provider} Ð² Ð¿ÑÐ¾ÑÐ¸Ð»Ðµ`,
    tapToDisconnect: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Ð´Ð»Ñ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
    server: "Ð¡ÐµÑÐ²ÐµÑ",
    backup: "Ð ÐµÐ·ÐµÑÐ²Ð½Ð°Ñ ÐºÐ¾Ð¿Ð¸Ñ",
    backupDescription:
      "ÐÐ°Ñ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ - ÐµÐ´Ð¸Ð½ÑÑÐ²ÐµÐ½Ð½ÑÐ¹ ÑÐ¿Ð¾ÑÐ¾Ð± Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð²Ð°Ñ Ð°ÐºÐºÐ°ÑÐ½Ñ. Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÐµ ÐµÐ³Ð¾ Ð² Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾Ð¼ Ð¼ÐµÑÑÐµ, Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ Ð² Ð¼ÐµÐ½ÐµÐ´Ð¶ÐµÑÐµ Ð¿Ð°ÑÐ¾Ð»ÐµÐ¹.",
    secretKey: "Ð¡ÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ",
    tapToReveal: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Ð´Ð»Ñ Ð¿Ð¾ÐºÐ°Ð·Ð°",
    tapToHide: "ÐÐ°Ð¶Ð¼Ð¸ÑÐµ Ð´Ð»Ñ ÑÐºÑÑÑÐ¸Ñ",
    secretKeyLabel: "Ð¡ÐÐÐ ÐÐ¢ÐÐ«Ð ÐÐÐ®Ð§ (ÐÐÐÐÐÐ¢Ð ÐÐÐ¯ ÐÐÐÐÐ ÐÐÐÐÐÐ¯)",
    secretKeyCopied:
      "Ð¡ÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°. Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÐµ ÐµÐ³Ð¾ Ð² Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾Ð¼ Ð¼ÐµÑÑÐµ!",
    secretKeyCopyFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ",
    privacy: "ÐÐ¾Ð½ÑÐ¸Ð´ÐµÐ½ÑÐ¸Ð°Ð»ÑÐ½Ð¾ÑÑÑ",
    privacyDescription:
      "ÐÐ¾Ð¼Ð¾Ð³Ð¸ÑÐµ ÑÐ»ÑÑÑÐ¸ÑÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ, Ð¿Ð¾Ð´ÐµÐ»Ð¸Ð²ÑÐ¸ÑÑ Ð°Ð½Ð¾Ð½Ð¸Ð¼Ð½ÑÐ¼Ð¸ Ð´Ð°Ð½Ð½ÑÐ¼Ð¸ Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸. ÐÐ¸ÐºÐ°ÐºÐ°Ñ Ð»Ð¸ÑÐ½Ð°Ñ Ð¸Ð½ÑÐ¾ÑÐ¼Ð°ÑÐ¸Ñ Ð½Ðµ ÑÐ¾Ð±Ð¸ÑÐ°ÐµÑÑÑ.",
    analytics: "ÐÐ½Ð°Ð»Ð¸ÑÐ¸ÐºÐ°",
    analyticsDisabled: "ÐÐ°Ð½Ð½ÑÐµ Ð½Ðµ Ð¿ÐµÑÐµÐ´Ð°ÑÑÑÑ",
    analyticsEnabled: "ÐÐ½Ð¾Ð½Ð¸Ð¼Ð½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸ Ð¿ÐµÑÐµÐ´Ð°ÑÑÑÑ",
    crashReports: "ÐÑÑÑÑÑ Ð¾ ÑÐ±Ð¾ÑÑ",
    crashReportsDisabled: "ÐÑÑÑÑÑ Ð¾ ÑÐ±Ð¾ÑÑ Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑÑÑ",
    crashReportsEnabled: "ÐÑÑÑÑÑ Ð¾ ÑÐ±Ð¾ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑÑÑ",
    dangerZone: "ÐÐ¿Ð°ÑÐ½Ð°Ñ Ð·Ð¾Ð½Ð°",
    logout: "ÐÑÐ¹ÑÐ¸",
    logoutSubtitle: "ÐÑÐ¹ÑÐ¸ Ð¸Ð· Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¸ Ð¾ÑÐ¸ÑÑÐ¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ",
    logoutConfirm:
      "ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ Ð²ÑÐ¹ÑÐ¸? Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ Ð²Ñ ÑÐ¾ÑÑÐ°Ð½Ð¸Ð»Ð¸ ÑÐµÐ·ÐµÑÐ²Ð½ÑÑ ÐºÐ¾Ð¿Ð¸Ñ ÑÐµÐºÑÐµÑÐ½Ð¾Ð³Ð¾ ÐºÐ»ÑÑÐ°!",
    encryptionUpdateFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ñ",
    requireE2ee: "Ð¢ÑÐµÐ±Ð¾Ð²Ð°ÑÑ ÑÐºÐ²Ð¾Ð·Ð½Ð¾Ðµ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
    requireE2eeDescription: "ÐÑÐºÐ»Ð¾Ð½ÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¸ ÑÐµÐ°Ð½ÑÑ Ð² Ð¾ÑÐºÑÑÑÐ¾Ð¼ Ð²Ð¸Ð´Ðµ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð¸ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÑ Ð´ÐµÐ¼Ð¾Ð½Ð°Ñ.",
    requireE2eeNeedsEncryptionTitle: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²ÐºÐ»ÑÑÐ¸ÑÐµ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
    requireE2eeNeedsEncryptionDescription: "ÐÐºÐ»ÑÑÐ¸ÑÐµ ÑÐºÐ²Ð¾Ð·Ð½Ð¾Ðµ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ ÑÑÐµÐ±Ð¾Ð²Ð°ÑÑ ÐµÐ³Ð¾.",
    secretKeyMissing: "Ð¡ÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½. Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ Ð°ÐºÐºÐ°ÑÐ½Ñ.",
    restoreRequiredTitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
    restoreRequiredBody:
      "Ð£ ÑÑÐ¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° ÐµÑÑÑ Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½Ð°Ñ Ð¸ÑÑÐ¾ÑÐ¸Ñ. Ð§ÑÐ¾Ð±Ñ ÑÐ½Ð¾Ð²Ð° Ð²ÐºÐ»ÑÑÐ¸ÑÑ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ, Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ. ÐÑÐ»Ð¸ Ð²Ñ Ð¿Ð¾ÑÐµÑÑÐ»Ð¸ ÐºÐ»ÑÑ, Ð¼Ð¾Ð¶Ð½Ð¾ ÑÐ±ÑÐ¾ÑÐ¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ Ð¸ Ð½Ð°ÑÐ°ÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾ (ÑÑÐ°ÑÑÑ Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½ÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð½ÐµÐ»ÑÐ·Ñ).",
  },

  connectButton: {
    authenticate: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
    authenticateWithUrlPaste: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° ÑÐµÑÐµÐ· URL",
    pasteAuthUrl: "ÐÑÑÐ°Ð²ÑÑÐµ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¾Ð½Ð½ÑÐ¹ URL Ð¸Ð· ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
  },

  updates: {
    title: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
    thisAppTitle: "Happier",
    happierCliTitle: "Happier CLI",
    sections: {
      thisApp: "Ð­ÑÐ¾ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ",
      thisComputer: "Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ",
      machine: "ÐÐ°ÑÐ¸Ð½Ð°",
    },
    offline: "ÐÐµ Ð² ÑÐµÑÐ¸",
    pill: {
      updates: ({ count }: { count: number }) => plural({ count, one: "Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ", few: "Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ", many: "Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹" }),
      running: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµâ¦",
      ready: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð´Ð»Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      failed: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑ",
      required: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      completed: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
    },
    a11y: {
      pillAvailable: ({ count }: { count: number }) => `ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ, Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾: ${count}`,
      pillRunning: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ, Ð¸Ð´ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      pillReady: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ, Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð´Ð»Ñ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¸Ñ",
      pillFailed: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ, Ð¾Ð´Ð½Ð¾ Ð¸Ð· Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑ",
      pillRequired: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ, ÑÑÐµÐ±ÑÐµÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      pillCompleted: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ, Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð¾",
      rowOn: ({ title, where }: { title: string; where: string }) => `${title} Ð½Ð° ${where}`,
      actionOn: ({ action, title, where }: { action: string; title: string; where: string }) => `${action} ${title} Ð½Ð° ${where}`,
      progress: ({ percent }: { percent: number }) => `${percent} Ð¿ÑÐ¾ÑÐµÐ½ÑÐ¾Ð²`,
    },
    summary: {
      checking: "ÐÐ¾Ð¸ÑÐº Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹â¦",
      available: ({ count }: { count: number }) => plural({ count, one: `ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ`, few: `ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ`, many: `ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹` }),
      updatingBatch: ({ done, total }: { done: number; total: number }) => `ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ${Math.min(done + 1, total)} Ð¸Ð· ${total}â¦`,
      updating: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµâ¦",
      keepWorking: "ÐÐ¾Ð¶Ð½Ð¾ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÑÑ ÑÐ°Ð±Ð¾ÑÑ.",
      ready: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Happier",
      failedCount: ({ count }: { count: number }) => plural({ count, one: `${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑ`, few: `${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¸ÑÑ`, many: `${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¸ÑÑ` }),
      notCheckedYet: "ÐÑÑ Ð½Ðµ Ð¿ÑÐ¾Ð²ÐµÑÐµÐ½Ð¾",
      required: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      upToDate: "ÐÑÑ Ð°ÐºÑÑÐ°Ð»ÑÐ½Ð¾",
      unknown: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð½ÐµÐºÐ¾ÑÐ¾ÑÑÐµ Ð²ÐµÑÑÐ¸Ð¸",
      unchecked: "ÐÐµÑ Ð¸Ð·Ð²ÐµÑÑÐ½ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹",
      uncheckedMeta: "ÐÐµÐºÐ¾ÑÐ¾ÑÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ ÐµÑÑ Ð½Ðµ Ð¿ÑÐ¾Ð²ÐµÑÐµÐ½Ñ.",
      offline: "ÐÐµÐºÐ¾ÑÐ¾ÑÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ Ð½Ðµ Ð² ÑÐµÑÐ¸",
      checkedAt: ({ time }: { time: string }) => `ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ°: ${time}`,
      upToDateDescription: "Happier, ÐµÐ³Ð¾ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ° Ð¸ Ð²Ð°ÑÐ¸ Ð°Ð³ÐµÐ½ÑÑ Ð² Ð°ÐºÑÑÐ°Ð»ÑÐ½Ð¾Ð¼ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ð¸.",
      unknownDescription: "Ð§Ð°ÑÑÑ ÑÐ²ÐµÐ´ÐµÐ½Ð¸Ð¹ Ð¾Ð± Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸ÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð° Ð¸Ð»Ð¸ Ð²Ð·ÑÑÐ° Ð¸Ð· ÐºÑÑÐ°. ÐÐ¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸ ÑÐºÐ°Ð·Ð°Ð½Ñ Ð² ÑÐ¾Ð¾ÑÐ²ÐµÑÑÑÐ²ÑÑÑÐ¸Ñ ÑÑÑÐ¾ÐºÐ°Ñ.",
      offlineDescription: "ÐÑÑ Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾Ðµ Ð°ÐºÑÑÐ°Ð»ÑÐ½Ð¾. ÐÐ°ÑÐ¸Ð½Ñ Ð½Ðµ Ð² ÑÐµÑÐ¸ Ð±ÑÐ´ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐµÐ½Ñ, ÐºÐ¾Ð³Ð´Ð° Ð²ÐµÑÐ½ÑÑÑÑ.",
    },
    settingsSubtitle: {
      upToDate: "ÐÑÑ Ð°ÐºÑÑÐ°Ð»ÑÐ½Ð¾",
      available: ({ count }: { count: number }) => plural({ count, one: `ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ`, few: `ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ`, many: `ÐÐ¾ÑÑÑÐ¿Ð½Ð¾ ${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹` }),
      running: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµâ¦",
      ready: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      required: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      failed: "ÐÐ´Ð½Ð¾ Ð¸Ð· Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑ",
      unknown: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð²ÑÐµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      unchecked: "ÐÐµÐºÐ¾ÑÐ¾ÑÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÑ Ð½Ðµ Ð¿ÑÐ¾Ð²ÐµÑÐµÐ½Ñ",
      offline: "ÐÐµÐºÐ¾ÑÐ¾ÑÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ Ð½Ðµ Ð² ÑÐµÑÐ¸",
      checking: "ÐÐ¾Ð¸ÑÐº Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹â¦",
    },
    action: {
      update: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ",
      updateAll: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð²ÑÑ",
      restart: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð´Ð»Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      reload: "ÐÐµÑÐµÐ·Ð°Ð³ÑÑÐ·Ð¸ÑÑ",
      storeIos: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð² App Store",
      storeAndroid: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ Ð² Google Play",
      checkNow: "ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      stopAfterThis: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¿Ð¾ÑÐ»Ðµ ÑÐµÐºÑÑÐµÐ³Ð¾",
      skipVersion: "ÐÑÐ¾Ð¿ÑÑÑÐ¸ÑÑ ÑÑÑ Ð²ÐµÑÑÐ¸Ñ",
      openUpdates: "ÐÑÐºÑÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      whatsNew: "Ð§ÑÐ¾ Ð½Ð¾Ð²Ð¾Ð³Ð¾",
      viewLog: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ Ð¶ÑÑÐ½Ð°Ð»",
    },
    row: {
      versionChange: ({ from, to }: { from: string; to: string }) => `${from} â ${to}`,
      upToDateVersion: ({ version }: { version: string }) => `ÐÐºÑÑÐ°Ð»ÑÐ½Ð¾ Â· ${version}`,
      available: ({ version }: { version: string }) => `ÐÐ¾ÑÑÑÐ¿Ð½Ð° Ð²ÐµÑÑÐ¸Ñ ${version}`,
      downloading: ({ version }: { version: string }) => `ÐÐ°Ð³ÑÑÐ·ÐºÐ° ${version}`,
      downloadingUpdate: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ",
      updatingTo: ({ version }: { version: string }) => `ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð´Ð¾ ${version}â¦`,
      updating: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµâ¦",
      restarting: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐºâ¦",
      restartingService: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐº ÑÐ¾Ð½Ð¾Ð²Ð¾Ð¹ ÑÐ»ÑÐ¶Ð±Ñâ¦",
      readyVersion: ({ version }: { version: string }) => `ÐÐµÑÑÐ¸Ñ ${version} Ð³Ð¾ÑÐ¾Ð²Ð°`,
      ready: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð³Ð¾ÑÐ¾Ð²Ð¾",
      webNewBuild: "ÐÐ¾ÑÐ¾Ð²Ð° Ð±Ð¾Ð»ÐµÐµ Ð½Ð¾Ð²Ð°Ñ Ð²ÐµÑÑÐ¸Ñ Happier",
      requiredApp: "Ð­ÑÐ° Ð²ÐµÑÑÐ¸Ñ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑÑÑ Happier.",
      appCheckFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð½Ð°Ð»Ð¸ÑÐ¸Ðµ Ð½Ð¾Ð²Ð¾Ð¹ Ð²ÐµÑÑÐ¸Ð¸.",
      appDownloadFailed: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð°ÑÑ.",
      appInstallFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ.",
      cachedRelease: "Ð¡Ð²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ Ð²ÑÐ¿ÑÑÐºÐµ Ð¸Ð· ÐºÑÑÐ°; Ð·Ð´ÐµÑÑ Ð½Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑÑÑ",
      cachedReleaseChannel: ({ channel }: { channel: string }) => `Ð¡Ð²ÐµÐ´ÐµÐ½Ð¸Ñ Ð¾ Ð²ÑÐ¿ÑÑÐºÐµ ${channel} Ð¸Ð· ÐºÑÑÐ°; Ð·Ð´ÐµÑÑ Ð½Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑÑÑ`,
      manualUpdateInterruptsSessions: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ. Ð¡Ð»ÑÐ¶Ð±Ñ Ð¼Ð¾Ð³ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑÑÑ, Ð° Ð°ÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÐ°Ð½ÑÑ â Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑÑÑ.",
      latestUnknown: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð½Ð°Ð»Ð¸ÑÐ¸Ðµ Ð½Ð¾Ð²Ð¾Ð¹ Ð²ÐµÑÑÐ¸Ð¸",
      rolledBack: ({ kept, target }: { kept: string; target: string }) => `ÐÐµÑÑÐ¸Ñ ${target} Ð½Ðµ Ð·Ð°Ð¿ÑÑÑÐ¸Ð»Ð°ÑÑ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¾ÑÑÐ°Ð»Ð°ÑÑ ${kept}.`,
      installedByYou: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾ Ð²Ð°Ð¼Ð¸",
      updateItYourWay: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÐµÐ¼ Ð¶Ðµ ÑÐ¿Ð¾ÑÐ¾Ð±Ð¾Ð¼, ÐºÐ¾ÑÐ¾ÑÑÐ¼ ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°Ð»Ð¸.",
      offline: "ÐÐµÐ»ÑÐ·Ñ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð±ÐµÐ· ÑÐµÑÐ¸",
      skipped: ({ version }: { version: string }) => `ÐÐµÑÑÐ¸Ñ ${version} Ð¿ÑÐ¾Ð¿ÑÑÐµÐ½Ð°`,
      checking: "ÐÑÐ¾Ð²ÐµÑÐºÐ°â¦",
      failedGeneric: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.",
      remoteUnsupported: "Ð­ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÐµÑ Ð½Ð° ÑÐ°Ð¼Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      archiveExpandedByteLimit: "ÐÐ°Ð³ÑÑÐ¶ÐµÐ½Ð½Ð°Ñ ÑÑÐµÐ´Ð° Ð¿ÑÐµÐ²ÑÑÐ°ÐµÑ Ð¾Ð³ÑÐ°Ð½Ð¸ÑÐµÐ½Ð¸Ðµ ÑÐ°Ð·Ð¼ÐµÑÐ° ÑÐ°ÑÐ¿Ð°ÐºÐ¾Ð²ÐºÐ¸. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier Ð¿ÐµÑÐµÐ´ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¹ Ð¿Ð¾Ð¿ÑÑÐºÐ¾Ð¹.",
      updateNotVerified: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸Ð»Ð¾ÑÑ, Ð½Ð¾ Ð²ÐµÑÑÐ¸Ñ Ð½Ðµ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»Ð°ÑÑ.",
      rolledBackLocal: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð½Ðµ Ð·Ð°Ð¿ÑÑÑÐ¸Ð»Ð¾ÑÑ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð° Ð¿ÑÐµÐ´ÑÐ´ÑÑÐ°Ñ Ð²ÐµÑÑÐ¸Ñ.",
      smokeFailed: "ÐÐ¾Ð²Ð°Ñ Ð²ÐµÑÑÐ¸Ñ Ð½Ðµ Ð·Ð°ÑÐ°Ð±Ð¾ÑÐ°Ð»Ð° Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð½Ð¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð»Ð¾ÑÑ.",
      waitingReconnect: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾, Ð¾Ð¶Ð¸Ð´Ð°Ð½Ð¸Ðµ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð³Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ",
      couldNotStart: ({ message }: { message: string }) => `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ: ${message}`,
      restartsService: 'ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ°ÐµÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ; ÑÐµÐ°Ð½ÑÑ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ°ÑÑÑ.',
      alreadyCurrent: 'Ð£Ð¶Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾',
      anotherUpdateRunning: 'ÐÐ° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ ÑÐ¶Ðµ Ð¸Ð´ÑÑ Ð´ÑÑÐ³Ð¾Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ, ÐºÐ¾Ð³Ð´Ð° Ð¾Ð½Ð¾ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑÑ.',
      outcomeUnknown: 'ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÑÐ²ÐµÑÐ´Ð¸ÑÑ, ÑÑÐ¾ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð½Ð°ÑÐ°Ð»Ð¾ÑÑ. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ.',
      othersUpToDate: ({ count }: { count: number }) => plural({ count, one: `ÐÑÑ ${count} ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½Ñ Ð°ÐºÑÑÐ°Ð»ÐµÐ½`, few: `ÐÑÑ ${count} ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÐ° Ð°ÐºÑÑÐ°Ð»ÑÐ½Ñ`, many: `ÐÑÑ ${count} ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÐ¾Ð² Ð°ÐºÑÑÐ°Ð»ÑÐ½Ñ` }),
      waitingOffline: ({ count }: { count: number }) => plural({ count, one: `${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¶Ð´ÑÑ, Ð¿Ð¾ÐºÐ° Ð¼Ð°ÑÐ¸Ð½Ð° ÑÐ½Ð¾Ð²Ð° Ð±ÑÐ´ÐµÑ Ð² ÑÐµÑÐ¸`, few: `${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð¶Ð´ÑÑ, Ð¿Ð¾ÐºÐ° Ð¼Ð°ÑÐ¸Ð½Ð° ÑÐ½Ð¾Ð²Ð° Ð±ÑÐ´ÐµÑ Ð² ÑÐµÑÐ¸`, many: `${count} Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹ Ð¶Ð´ÑÑ, Ð¿Ð¾ÐºÐ° Ð¼Ð°ÑÐ¸Ð½Ð° ÑÐ½Ð¾Ð²Ð° Ð±ÑÐ´ÐµÑ Ð² ÑÐµÑÐ¸` }),
    },
    footer: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÑÑÑÑ Ð½Ð° ÐºÐ°Ð¶Ð´Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. ÐÐ¾ÑÐ»Ðµ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Happier Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ°ÐµÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ.",
    tray: {
      available: ({ count }: { count: number }) => `ÐÐ¾ÑÑÑÐ¿Ð½Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ (${count})â¦`,
      running: "ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµâ¦",
      ready: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð´Ð»Ñ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Happier",
      required: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµâ¦",
      failed: "ÐÐ´Ð½Ð¾ Ð¸Ð· Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ð¹ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑâ¦",
    },
  },

  changelog: {
    // Used by the changelog screen
    version: ({ version }: { version: number }) => `ÐÐµÑÑÐ¸Ñ ${version}`,
    noEntriesAvailable: "ÐÐ°Ð¿Ð¸ÑÐ¸ Ð¶ÑÑÐ½Ð°Ð»Ð° Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ.",
  },

  releaseNotes: {
    viewFullChangelog: "ÐÑÐµ Ð¿ÑÐ¸Ð¼ÐµÑÐ°Ð½Ð¸Ñ Ðº Ð²ÑÐ¿ÑÑÐºÑ",
    mediaUnavailable: "ÐÐµÐ´Ð¸Ð° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾",
    storyDeck: {
      dragToDismiss: "ÐÐ¾ÑÑÐ½Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð·Ð°ÐºÑÑÑÑ",
      letsGo: "ÐÐ¾ÐµÑÐ°Ð»Ð¸!",
      slideAnnouncement: ({ title, current, total }: { title: string; current: number; total: number }) => `${title} - ${current} / ${total}`,
    },
    defaultTitle: "Ð§ÑÐ¾ Ð½Ð¾Ð²Ð¾Ð³Ð¾",
    onboardingShowcase: {
                "title": "ÐÐ¾Ð±ÑÐ¾ Ð¿Ð¾Ð¶Ð°Ð»Ð¾Ð²Ð°ÑÑ Ð² Happier",
                "subtitle": "ÐÐ°ÑÐ¸ AI-Ð°Ð³ÐµÐ½ÑÑ Ð²ÐµÐ·Ð´Ðµ, Ð³Ð´Ðµ Ð²Ñ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑÐµ.",
                "cards": {
                    "welcome": {
                        "title": "ÐÐ¾Ð±ÑÐ¾ Ð¿Ð¾Ð¶Ð°Ð»Ð¾Ð²Ð°ÑÑ Ð² Happier",
                        "everywhereTitle": "ÐÐ°ÑÐ¸ AI-Ð°Ð³ÐµÐ½ÑÑ Ð²ÐµÐ·Ð´Ðµ, Ð³Ð´Ðµ Ð²Ñ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑÐµ",
                        "everywhereBody": "Claude Code, Codex, OpenCode, Pi Ð¸ Ð¼Ð½Ð¾Ð³Ð¾Ðµ Ð´ÑÑÐ³Ð¾Ðµ: Ð½Ð° ÑÐµÐ»ÐµÑÐ¾Ð½Ðµ, Ð¿Ð»Ð°Ð½ÑÐµÑÐµ, Ð² Ð±ÑÐ°ÑÐ·ÐµÑÐµ Ð¸Ð»Ð¸ Ð½Ð° desktop.",
                        "cockpitTitle": "ÐÐ°Ñ Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½ÑÐ¹ cockpit",
                        "cockpitBody": "Ð§Ð°Ñ, ÑÐ°Ð¹Ð»Ñ, Git, ÑÐµÐ´Ð°ÐºÑÐ¾Ñ, ÑÐµÑÐ¼Ð¸Ð½Ð°Ð». ÐÑÑ, ÑÑÐ¾ Ð½ÑÐ¶Ð½Ð¾, ÑÑÐ¾Ð±Ñ ÑÐ¾Ð±ÑÐ°ÑÑ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¹ Ð¿ÑÐ¾ÐµÐºÑ, Ñ Ð²Ð°Ñ Ð¿Ð¾Ð´ ÑÑÐºÐ¾Ð¹.",
                        "existingTitle": "Ð¡ÑÑÐµÑÑÐ²ÑÑÑÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ ÑÐ¶Ðµ Ð·Ð´ÐµÑÑ",
                        "existingBody": "ÐÑÐ±ÑÑ ÑÐµÑÑÐ¸Ñ Claude, Codex Ð¸Ð»Ð¸ OpenCode, Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÑ Ð½Ð° Ð²Ð°ÑÐµÐ¹ Ð¼Ð°ÑÐ¸Ð½Ðµ, Ð¼Ð¾Ð¶Ð½Ð¾ Ð¾ÑÐºÑÑÑÑ Ð² Happier Ð²Ð¶Ð¸Ð²ÑÑ.",
                        "voiceTitle": "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ Ð´Ð»Ñ Ð±ÑÐµÐ¹Ð½ÑÑÐ¾ÑÐ¼Ð°",
                        "voiceBody": "Ð¡Ð¿ÑÐ¾ÑÐ¸ÑÐµ, ÑÑÐ¾ Ð´ÐµÐ»Ð°ÑÑ Ð²Ð°ÑÐ¸ Ð°Ð³ÐµÐ½ÑÑ, Ð¾Ð´Ð¾Ð±ÑÑÐ¹ÑÐµ Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ. ÐÐµÐ· ÑÑÐº.",
                        "reviewTitle": "ÐÑÐ¾Ð²ÐµÑÑÐ¹ÑÐµ diff Ð¸ Ð¾ÑÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸",
                        "reviewBody": "ÐÑÐ¼ÐµÑÐ°Ð¹ÑÐµ ÐºÐ¾Ð½ÐºÑÐµÑÐ½ÑÐµ ÑÑÑÐ¾ÐºÐ¸ Ð² ÑÐ°Ð¹Ð»Ð°Ñ Ð¸Ð»Ð¸ diff, Ð²ÑÐ±Ð¸ÑÐ°Ð¹ÑÐµ Ð·Ð°Ð¼ÐµÑÐºÐ¸ Ð´Ð»Ñ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ Ð¸ Ð¿ÐµÑÐµÐ´Ð°Ð²Ð°Ð¹ÑÐµ Ð¸Ñ Ð°Ð³ÐµÐ½ÑÑ.",
                        "subagentsTitle": "Subagents Ð¼ÐµÐ¶Ð´Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°Ð¼Ð¸",
                        "subagentsBody": "ÐÐ°Ð¿ÑÑÐºÐ°Ð¹ÑÐµ subagents Codex Ð¸Ð· ÑÐµÑÑÐ¸Ð¸ Claude. ÐÐµÐ»Ð¸ÑÐµ ÑÐ°Ð±Ð¾ÑÑ Ð¼ÐµÐ¶Ð´Ñ Ð°Ð³ÐµÐ½ÑÐ°Ð¼Ð¸. ÐÐ°ÑÑÑÑÑÐ¸Ð·Ð¸ÑÑÐ¹ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¼ÐµÐ¶Ð´Ñ ÑÐµÑÑÐ¸ÑÐ¼Ð¸.",
                        "tuisTitle": "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð»ÑÐ±Ð¸Ð¼ÑÐµ TUI",
                        "tuisBody": "ÐÐ°Ð¿ÑÑÐºÐ°Ð¹ÑÐµ Claude Code, Codex Ð¸Ð»Ð¸ OpenCode Ð² Ð¸Ñ Ð½Ð°ÑÐ¸Ð²Ð½Ð¾Ð¼ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½Ð¾Ð¼ UI. Happier Ð·Ð°ÑÐ²Ð°ÑÑÐ²Ð°ÐµÑ ÐµÐ³Ð¾ Ð¸ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÑÐµÑ Ð½Ð° Ð²ÑÐµ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°.",
                        "inboxTitle": "ÐÐ´Ð¸Ð½ inbox. ÐÐ°Ð¶Ð´Ð°Ñ ÑÐµÑÑÐ¸Ñ.",
                        "inboxBody": "ÐÑÐµ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ðµ Ð¾Ð´Ð¾Ð±ÑÐµÐ½Ð¸Ñ, Ð·Ð°Ð¿ÑÐ¾ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¸ Ð³Ð¾ÑÐ¾Ð²ÑÐµ Ðº Ð¿ÑÐ¾Ð²ÐµÑÐºÐµ ÑÐµÑÑÐ¸Ð¸ ÑÐ¾ Ð²ÑÐµÑ Ð¼Ð°ÑÐ¸Ð½ Ð² Ð¾Ð´Ð½Ð¾Ð¼ Ð¼ÐµÑÑÐµ.",
                        "mcpTitle": "ÐÐ´Ð¸Ð½ MCP-ÐºÐ¾Ð½ÑÐ¸Ð³. ÐÐ°Ð¶Ð´ÑÐ¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ.",
                        "mcpBody": "ÐÐ¿ÑÐµÐ´ÐµÐ»Ð¸ÑÐµ MCP-ÑÐµÑÐ²ÐµÑÑ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð·. ÐÐ½Ð¸ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð²Ð¾ Ð²ÑÐµÑ backend, Ð²ÐºÐ»ÑÑÐ°Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð² Ð±ÐµÐ· Ð½Ð°ÑÐ¸Ð²Ð½Ð¾Ð¹ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÐ¸ MCP.",
                        "controlTitle": "Ð¡ÑÐ°Ð²ÑÑÐµ Ð² Ð¾ÑÐµÑÐµÐ´Ñ, Ð½Ð°Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ, fork, rollback",
                        "controlBody": "Ð¡ÑÐ°Ð²ÑÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð¾ÑÐµÑÐµÐ´Ñ, Ð¿Ð¾ÐºÐ° Ð°Ð³ÐµÐ½Ñ Ð·Ð°Ð½ÑÑ. ÐÐ°Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐµÐºÑÑÐ¸Ð¹ turn. ÐÐµÐ»Ð°Ð¹ÑÐµ fork Ð¾Ñ Ð»ÑÐ±Ð¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ. ÐÑÐºÐ°ÑÑÐ²Ð°Ð¹ÑÐµ Ð¿ÑÐ¸ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ÑÑÐ¸.",
                        "automationsTitle": "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
                        "automationsBody": "ÐÐ»Ð°Ð½Ð¸ÑÑÐ¹ÑÐµ ÑÐµÐ³ÑÐ»ÑÑÐ½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð´Ð»Ñ Ð¼Ð¾Ð½Ð¸ÑÐ¾ÑÐ¸Ð½Ð³Ð° PR, Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ issues Ð¸Ð»Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð»ÑÐ±ÑÑ Ð·Ð°Ð´Ð°Ñ Ð¿Ð¾ ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ñ.",
                        "accountsTitle": "ÐÐµÑÐºÐ¾Ð»ÑÐºÐ¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¸ ÐºÐ²Ð¾ÑÑ",
                        "accountsBody": "ÐÐ¾Ð´ÐºÐ»ÑÑÐ°Ð¹ÑÐµ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Claude Ð¸Ð»Ð¸ OpenAI: Ð»Ð¸ÑÐ½ÑÐ¹, ÑÐ°Ð±Ð¾ÑÐ¸Ð¹, ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÐ¹. ÐÑÑÐ»ÐµÐ¶Ð¸Ð²Ð°Ð¹ÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ Ð¿ÑÑÐ¼Ð¾ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸.",
                        "promptsTitle": "Prompts, skills Ð¸ Ð¿ÑÐ¾ÑÐ¸Ð»Ð¸",
                        "promptsBody": "ÐÐµÑÐµÐ¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÐ¼ÑÐµ prompts, bundles skills Ð¸ backend-Ð¿ÑÐ¾ÑÐ¸Ð»Ð¸, ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ Ð¼ÐµÐ¶Ð´Ñ Ð²ÑÐµÐ¼Ð¸ ÑÐµÑÑÐ¸ÑÐ¼Ð¸ Ð¸ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ð¼Ð¸.",
                        "privacyTitle": "Open-source. End-to-end encryption. Self-hostable.",
                        "privacyBody": "ÐÐ°ÑÐ¸ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÑÐ°ÑÑÑÑ Ð¿ÑÐ¸Ð²Ð°ÑÐ½ÑÐ¼Ð¸. ÐÑÑÐ¾Ð´Ð½ÑÐ¹ ÐºÐ¾Ð´ Ð¾ÑÐºÑÑÑ. Self-host Ð¾Ð´Ð½Ð¾Ð¹ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð¾Ð¹.",
                        "petsTitle": "ÐÐ¾Ð·Ð½Ð°ÐºÐ¾Ð¼ÑÑÐµÑÑ Ñ Pets",
                        "petsBody": "ÐÐ°Ð»ÐµÐ½ÑÐºÐ¸Ð¹ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½ Ð´Ð»Ñ Ð´Ð¾Ð»Ð³Ð¸Ñ ÑÐµÑÑÐ¸Ð¹. ÐÐ¾Ð»ÐµÐ·Ð½ÑÐ¹? ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾. ÐÑÐ°ÑÐ¾Ð²Ð°ÑÐµÐ»ÑÐ½ÑÐ¹? ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐ½Ð½Ð¾."
                    },
                    "anywhere": {
                        "title": "ÐÐ°ÑÐ½Ð¸ÑÐµ Ð³Ð´Ðµ ÑÐ³Ð¾Ð´Ð½Ð¾. ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ð¹ÑÐµ Ð²ÐµÐ·Ð´Ðµ.",
                        "wideTitle": "ÐÐ°ÑÐ½Ð¸ÑÐµ Ð³Ð´Ðµ ÑÐ³Ð¾Ð´Ð½Ð¾.\nÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ð¹ÑÐµ Ð²ÐµÐ·Ð´Ðµ.",
                        "body": "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð¾ÑÐºÑÐ´Ð° ÑÐ³Ð¾Ð´Ð½Ð¾. Ð¡Ð»ÐµÐ´Ð¸ÑÐµ Ð²Ð¶Ð¸Ð²ÑÑ, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¸ Ð¾Ð´Ð¾Ð±ÑÑÐ¹ÑÐµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ñ ÑÐµÐ»ÐµÑÐ¾Ð½Ð°, Ð±ÑÐ°ÑÐ·ÐµÑÐ° Ð¸Ð»Ð¸ desktop.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ ÑÐµÑÑÐ¸Ð¹ Ð°Ð³ÐµÐ½ÑÐ¾Ð² Ð¼ÐµÐ¶Ð´Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ð¼Ð¸."
                    },
                    "terminalTuis": {
                        "title": "ÐÑÐ±Ð¸ÑÐµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»? ÐÑ ÑÐ¾Ð¶Ðµ!",
                        "wideTitle": "ÐÑÐ±Ð¸ÑÐµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»?\nÐÑ ÑÐ¾Ð¶Ðµ!",
                        "body": "ÐÐ°Ð¿ÑÑÐºÐ°Ð¹ÑÐµ Claude Code, Codex Ð¸Ð»Ð¸ OpenCode Ð² Ð¸Ñ Ð½Ð°ÑÐ¸Ð²Ð½Ð¾Ð¼ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½Ð¾Ð¼ UI. Ð¡Ð»ÐµÐ´Ð¸ÑÐµ, Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð¸ Ð¾Ð´Ð¾Ð±ÑÑÐ¹ÑÐµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ñ ÑÐµÐ»ÐµÑÐ¾Ð½Ð°.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð°ÑÐ¸Ð¸ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½Ð¾Ð³Ð¾ TUI."
                    },
                    "cockpit": {
                        "title": "ÐÑÑ, ÑÑÐ¾ Ð½ÑÐ¶Ð½Ð¾. Ð Ð¾Ð´Ð½Ð¾ ÐºÐ°ÑÐ°Ð½Ð¸Ðµ.",
                        "wideTitle": "ÐÑÑ, ÑÑÐ¾ Ð½ÑÐ¶Ð½Ð¾.\nÐ Ð¾Ð´Ð½Ð¾ ÐºÐ°ÑÐ°Ð½Ð¸Ðµ",
                        "body": "Ð§Ð°Ñ, ÑÐ°Ð¹Ð»Ñ, Git, ÑÐµÐ´Ð°ÐºÑÐ¾Ñ, ÑÐµÑÐ¼Ð¸Ð½Ð°Ð». ÐÐ·Ð°Ð¸Ð¼Ð¾Ð´ÐµÐ¹ÑÑÐ²ÑÐ¹ÑÐµ Ñ Ð°Ð³ÐµÐ½ÑÐ¾Ð¼, Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°Ð¹ÑÐµ Ð¸ ÑÐµÐ´Ð°ÐºÑÐ¸ÑÑÐ¹ÑÐµ ÑÐ°Ð¹Ð»Ñ, Ð¿ÑÐ¾Ð²ÐµÑÑÐ¹ÑÐµ diff, ÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð²ÐµÑÐºÐ°Ð¼Ð¸ Git, Ð¾ÑÐºÑÑÐ²Ð°Ð¹ÑÐµ PR Ð¸ Ð¶Ð¸Ð²Ð¾Ð¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð».",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½Ð¾Ð³Ð¾ cockpit."
                    },
                    "existingSessions": {
                        "title": "Ð¡ÐµÑÑÐ¸Ð¸ Claude, Codex, OpenCode? Ð£Ð¶Ðµ Ð·Ð´ÐµÑÑ.",
                        "body": "ÐÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°Ð¹ÑÐµ Ð»ÑÐ±ÑÐµ ÑÐµÑÑÐ¸Ð¸ Claude, Codex Ð¸Ð»Ð¸ OpenCode, Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÐµ ÑÐµÐ¹ÑÐ°Ñ Ð¸Ð»Ð¸ Ð½ÐµÑ.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ ÑÑÑÐµÑÑÐ²ÑÑÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð²."
                    },
                    "voiceAssistant": {
                        "title": "ÐÐ¾Ð»Ð»ÐµÐ³Ð°, Ñ ÐºÐ¾ÑÐ¾ÑÑÐ¼ Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð³Ð¾Ð²Ð¾ÑÐ¸ÑÑ",
                        "wideTitle": "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ: ÐºÐ¾Ð»Ð»ÐµÐ³Ð°, Ñ ÐºÐ¾ÑÐ¾ÑÑÐ¼ Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð³Ð¾Ð²Ð¾ÑÐ¸ÑÑ",
                        "body": "ÐÐ¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð¹ Ð°ÑÑÐ¸ÑÑÐµÐ½Ñ ÑÐ»ÐµÐ´Ð¸Ñ Ð·Ð° Ð²ÑÐµÐ¼Ð¸ Ð·Ð°Ð¿ÑÑÐµÐ½Ð½ÑÐ¼Ð¸ ÑÐµÑÑÐ¸ÑÐ¼Ð¸. ÐÐ±ÑÑÐ¶Ð´Ð°Ð¹ÑÐµ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ðµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ, Ð¾Ð´Ð¾Ð±ÑÑÐ¹ÑÐµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð¸ Ð¼Ð½Ð¾Ð³Ð¾Ðµ Ð´ÑÑÐ³Ð¾Ðµ Ð±ÐµÐ· ÑÑÐº.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ Ð°ÑÑÐ¸ÑÑÐµÐ½ÑÐ°."
                    },
                    "reviewComments": {
                        "title": "ÐÑÐ¾Ð²ÐµÑÑÐ¹ÑÐµ ÐºÐ¾Ð´ Ð¸ Ð¾ÑÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÐºÐ¾Ð¼Ð¼ÐµÐ½ÑÐ°ÑÐ¸Ð¸",
                        "body": "ÐÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°Ð¹ÑÐµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð¸ diff Ð²Ð°ÑÐµÐ³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°. ÐÑÐ¼ÐµÑÐ°Ð¹ÑÐµ ÑÐ¾ÑÐ½ÑÐµ ÑÑÑÐ¾ÐºÐ¸, ÐºÐ¾ÑÐ¾ÑÑÐµ ÑÐ¾ÑÐ¸ÑÐµ Ð¸ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ. ÐÑÐ¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð¸Ñ Ð°Ð³ÐµÐ½ÑÑ Ð² ÑÐµÐºÑÑÐµÐ¹ ÑÐµÑÑÐ¸Ð¸ Ð¸Ð»Ð¸ Ð½Ð¾Ð²Ð¾Ð¹.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ review comments."
                    },
                    "subagents": {
                        "title": "ÐÐ´Ð½Ð° ÑÐµÑÑÐ¸Ñ, subagents ÑÐ°Ð·Ð½ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ¾Ð²",
                        "body": "ÐÐ°Ð¿ÑÑÐºÐ°Ð¹ÑÐµ Codex, Claude Ð¸Ð»Ð¸ Ð´ÑÑÐ³Ð¸Ñ subagents Ð² Ð»ÑÐ±Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐ¸Ð»ÑÐ½ÑÐµ ÑÑÐ¾ÑÐ¾Ð½Ñ ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ Ð¸ Ð·Ð°ÑÑÐ°Ð²ÑÑÐµ Ð¸Ñ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð²Ð¼ÐµÑÑÐµ Ð² Ð¾Ð´Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ subagents Ð¼ÐµÐ¶Ð´Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°Ð¼Ð¸."
                    },
                    "inbox": {
                        "title": "ÐÐ¾Ð»ÑÑÐµ Ð½Ðµ ÑÐµÑÑÐ¹ÑÐµ Ð½Ð¸ÑÑ",
                        "body": "ÐÐ°Ð¿ÑÑÐµÐ½Ð¾ 10 ÑÐµÑÑÐ¸Ð¹, Ð¸ Ð½ÐµÐ¿Ð¾Ð½ÑÑÐ½Ð¾, ÑÑÐ¾ ÑÑÐµÐ±ÑÐµÑ Ð²Ð°ÑÐµÐ³Ð¾ Ð²Ð½Ð¸Ð¼Ð°Ð½Ð¸Ñ? Inbox Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÐµÑ Ð²ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ Ð¿Ð¾ Ð²ÑÐµÐ¼ ÑÐµÑÑÐ¸ÑÐ¼ Ð¸ Ð¼Ð°ÑÐ¸Ð½Ð°Ð¼.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾Ð³Ð¾ inbox."
                    },
                    "mcp": {
                        "title": "ÐÐ´Ð¸Ð½ ÐºÐ¾Ð½ÑÐ¸Ð³. ÐÐ°Ð¶Ð´ÑÐ¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ.",
                        "wideTitle": "ÐÐ´Ð¸Ð½ ÐºÐ¾Ð½ÑÐ¸Ð³.\nÐÐ°Ð¶Ð´ÑÐ¹ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ.",
                        "body": "ÐÐ¿ÑÐµÐ´ÐµÐ»Ð¸ÑÐµ MCP Ð¾Ð´Ð¸Ð½ ÑÐ°Ð· Ð² Happier, Ð¸ Ð¾Ð½Ð¸ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð²Ð¾ Ð²ÑÐµÑ backend, Ð´Ð°Ð¶Ðµ ÑÐµÑ, Ð³Ð´Ðµ Ð½ÐµÑ Ð½Ð°ÑÐ¸Ð²Ð½Ð¾Ð¹ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶ÐºÐ¸ MCP. Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ skills, prompts Ð¸ Ð½Ðµ ÑÐ¾Ð»ÑÐºÐ¾!",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Ð¾Ð±ÑÐµÐ¹ ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸ MCP."
                    },
                    "queue": {
                        "title": "ÐÑÐµÑÐµÐ´Ñ, steering, fork, rollback",
                        "body": "Ð¡ÑÐ°Ð²ÑÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ Ð² Ð¾ÑÐµÑÐµÐ´Ñ, Ð¿Ð¾ÐºÐ° Ð°Ð³ÐµÐ½Ñ Ð·Ð°Ð½ÑÑ. ÐÐ°Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐµÐºÑÑÑÑ ÑÐµÑÑÐ¸Ñ. ÐÐµÐ»Ð°Ð¹ÑÐµ fork Ð¾Ñ Ð»ÑÐ±Ð¾Ð³Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ. ÐÑÐºÐ°ÑÑÐ²Ð°Ð¹ÑÐµÑÑ, ÐµÑÐ»Ð¸ Ð²ÑÑ Ð¿Ð¾ÑÐ»Ð¾ Ð½Ðµ ÑÑÐ´Ð°.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð² ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ ÑÐµÑÑÐ¸Ð¸."
                    },
                    "automations": {
                        "title": "ÐÐ°Ñ Ð°Ð³ÐµÐ½Ñ Ð¿Ð¾ ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ñ",
                        "body": "ÐÐ»Ð°Ð½Ð¸ÑÑÐ¹ÑÐµ ÑÐµÐ³ÑÐ»ÑÑÐ½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð´Ð»Ñ Ð¼Ð¾Ð½Ð¸ÑÐ¾ÑÐ¸Ð½Ð³Ð° pull requests, Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ issues Ð¸Ð»Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸Ñ Ð»ÑÐ±ÑÑ Ð·Ð°Ð´Ð°Ñ Ð¿Ð¾ ÑÐ°ÑÐ¿Ð¸ÑÐ°Ð½Ð¸Ñ.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Ð·Ð°Ð¿Ð»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÑ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¹ Ð°Ð³ÐµÐ½ÑÐ¾Ð²."
                    },
                    "accounts": {
                        "title": "ÐÑÐ»ÑÑÐ¸Ð°ÐºÐºÐ°ÑÐ½ÑÑ Ð¸ Ð¾ÑÑÐ»ÐµÐ¶Ð¸Ð²Ð°Ð½Ð¸Ðµ ÐºÐ²Ð¾Ñ",
                        "body": "ÐÐ¾Ð´ÐºÐ»ÑÑÐ°Ð¹ÑÐµ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² OpenAI Ð¸Ð»Ð¸ Claude. ÐÑÑÐ»ÐµÐ¶Ð¸Ð²Ð°Ð¹ÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð¸ ÐºÐ²Ð¾ÑÑ ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ Ð¿ÑÑÐ¼Ð¾ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð½ÑÑ Ð°ÐºÐºÐ°ÑÐ½ÑÐ¾Ð² Ð¸ ÐºÐ²Ð¾Ñ."
                    },
                    "privacy": {
                        "title": "Open-source. End-to-end encryption.",
                        "wideTitle": "ÐÑÐºÑÑÑÑÐ¹ Ð¸ÑÑÐ¾Ð´Ð½ÑÐ¹ ÐºÐ¾Ð´.\nÐ¡ÐºÐ²Ð¾Ð·Ð½Ð¾Ðµ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ.",
                        "body": "ÐÐ°Ñ ÐºÐ¾Ð´, prompts Ð¸ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ ÑÐµÑÑÐ¸Ð¹ ÑÐ¸ÑÑÑÑÑÑÑ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð´Ð¾ Ð¾ÑÐ¿ÑÐ°Ð²ÐºÐ¸ Ð½Ð° Ð»ÑÐ±Ð¾Ð¹ ÑÐµÑÐ²ÐµÑ. Private by design. Open by default.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Ð¿ÑÐ¸Ð²Ð°ÑÐ½Ð¾ÑÑÐ¸ Ð¸ self-hosting."
                    },
                    "pets": {
                        "title": "ÐÐ¸ÐºÐ¾Ð³Ð´Ð° Ð½Ðµ Ð¾ÑÑÐ°Ð²Ð°Ð¹ÑÐµÑÑ Ð¾Ð´Ð½Ð¸. Meet Pets.",
                        "wideTitle": "ÐÐ¸ÐºÐ¾Ð³Ð´Ð° Ð½Ðµ Ð¾ÑÑÐ°Ð²Ð°Ð¹ÑÐµÑÑ Ð¾Ð´Ð½Ð¸.\nÐÐ¾Ð·Ð½Ð°ÐºÐ¾Ð¼ÑÑÐµÑÑ Ñ Pets.",
                        "body": "ÐÐ°Ð»ÐµÐ½ÑÐºÐ¸Ð¹ ÐºÐ¾Ð¼Ð¿Ð°Ð½ÑÐ¾Ð½, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð¿Ð¾Ð¼Ð¾Ð³Ð°ÐµÑ Ð´ÐµÑÐ¶Ð°ÑÑ ÑÐ¾ÐºÑÑ Ð¼ÐµÐ¶Ð´Ñ ÑÐµÑÑÐ¸ÑÐ¼Ð¸. ÐÐ¾Ð»ÐµÐ·Ð½ÑÐ¹? ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾. ÐÑÐ°ÑÐ¾Ð²Ð°ÑÐµÐ»ÑÐ½ÑÐ¹? ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÐ½Ð½Ð¾.",
                        "alt": "ÐÐ±ÑÑÑÐ°ÐºÑÐ½Ð¾Ðµ Ð¸Ð·Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ðµ-Ð·Ð°Ð³Ð»ÑÑÐºÐ° Ð´Ð»Ñ Pets."
                    }
                }
            },
  },

  terminal: {
    // Used by terminal connection screens
    webBrowserRequired: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð²ÐµÐ±-Ð±ÑÐ°ÑÐ·ÐµÑ",
    webBrowserRequiredDescription:
      "Ð¡ÑÑÐ»ÐºÐ¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° Ð¼Ð¾Ð¶Ð½Ð¾ Ð¾ÑÐºÑÑÐ²Ð°ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð² Ð²ÐµÐ±-Ð±ÑÐ°ÑÐ·ÐµÑÐµ Ð¿Ð¾ ÑÐ¾Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸ÑÐ¼ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑÐ¸. ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐºÐ°Ð½ÐµÑ QR-ÐºÐ¾Ð´Ð¾Ð² Ð¸Ð»Ð¸ Ð¾ÑÐºÑÐ¾Ð¹ÑÐµ ÑÑÑ ÑÑÑÐ»ÐºÑ Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.",
    processingConnection: "ÐÐ±ÑÐ°Ð±Ð¾ÑÐºÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ...",
    invalidConnectionLink: "ÐÐµÐ²ÐµÑÐ½Ð°Ñ ÑÑÑÐ»ÐºÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
    invalidConnectionLinkDescription:
      "Ð¡ÑÑÐ»ÐºÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð¾ÑÑÑÑÑÑÐ²ÑÐµÑ Ð¸Ð»Ð¸ Ð½ÐµÐ²ÐµÑÐ½Ð°. ÐÑÐ¾Ð²ÐµÑÑÑÐµ URL Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    connectTerminal: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»",
    terminalRequestDescription:
      "Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð·Ð°Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÐµÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ðº Ð²Ð°ÑÐµÐ¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ Happier Coder. Ð­ÑÐ¾ Ð¿Ð¾Ð·Ð²Ð¾Ð»Ð¸Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ñ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð¸ Ð¿Ð¾Ð»ÑÑÐ°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
    connectionDetails: "ÐÐµÑÐ°Ð»Ð¸ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ",
    publicKey: "ÐÑÐ±Ð»Ð¸ÑÐ½ÑÐ¹ ÐºÐ»ÑÑ",
    encryption: "Ð¨Ð¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
    endToEndEncrypted: "Ð¡ÐºÐ²Ð¾Ð·Ð½Ð¾Ðµ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
    acceptConnection: "ÐÑÐ¸Ð½ÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ",
    connecting: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ...",
    reject: "ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ",
    security: "ÐÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑÑ",
    securityFooter:
      "Ð­ÑÐ° ÑÑÑÐ»ÐºÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð±ÑÐ»Ð° Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð° Ð² Ð²Ð°ÑÐµÐ¼ Ð±ÑÐ°ÑÐ·ÐµÑÐµ Ð¸ Ð½Ð¸ÐºÐ¾Ð³Ð´Ð° Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐ»Ð°ÑÑ Ð½Ð° ÑÐµÑÐ²ÐµÑ. ÐÐ°ÑÐ¸ Ð»Ð¸ÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð¾ÑÑÐ°Ð½ÑÑÑÑ Ð² Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑÐ¸, Ð¸ ÑÐ¾Ð»ÑÐºÐ¾ Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ ÑÐ°ÑÑÐ¸ÑÑÐ¾Ð²Ð°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
    securityFooterDevice:
      "Ð­ÑÐ¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð±ÑÐ»Ð¾ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð¾ Ð½Ð° Ð²Ð°ÑÐµÐ¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ Ð¸ Ð½Ð¸ÐºÐ¾Ð³Ð´Ð° Ð½Ðµ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÐ»Ð¾ÑÑ Ð½Ð° ÑÐµÑÐ²ÐµÑ. ÐÐ°ÑÐ¸ Ð»Ð¸ÑÐ½ÑÐµ Ð´Ð°Ð½Ð½ÑÐµ Ð¾ÑÑÐ°Ð½ÑÑÑÑ Ð² Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑÐ¸, Ð¸ ÑÐ¾Ð»ÑÐºÐ¾ Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ ÑÐ°ÑÑÐ¸ÑÑÐ¾Ð²Ð°ÑÑ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ñ.",
    clientSideProcessing: "ÐÐ±ÑÐ°Ð±Ð¾ÑÐºÐ° Ð½Ð° ÑÑÐ¾ÑÐ¾Ð½Ðµ ÐºÐ»Ð¸ÐµÐ½ÑÐ°",
    linkProcessedLocally: "Ð¡ÑÑÐ»ÐºÐ° Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð° Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾ Ð² Ð±ÑÐ°ÑÐ·ÐµÑÐµ",
    linkProcessedOnDevice: "Ð¡ÑÑÐ»ÐºÐ° Ð¾Ð±ÑÐ°Ð±Ð¾ÑÐ°Ð½Ð° Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾ Ð½Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ",
    switchServerToConnectTerminal: ({ serverUrl }: { serverUrl: string }) =>
      `Ð­ÑÐ¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð´Ð»Ñ ${serverUrl}. ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÑÐ²ÐµÑ Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ?`,
  },

  terminalEmbedded: {
    dockMenuA11y: "ÐÐ°ÐºÑÐµÐ¿Ð¸ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»",
    settings: {
      locationTitle: "Ð Ð°ÑÐ¿Ð¾Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð²ÑÑÑÐ¾ÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
    },
    quickKeys: {
      esc: "ESC",
      tab: "TAB",
      ctrlC: "Ctrl + C",
      ctrlD: "Ctrl + D",
      enter: "ÐÐ²Ð¾Ð´",
    },
    location: {
      sidebar: "ÐÐ¾ÐºÐ¾Ð²Ð°Ñ Ð¿Ð°Ð½ÐµÐ»Ñ",
      details: "ÐÐ°Ð½ÐµÐ»Ñ Ð´ÐµÑÐ°Ð»ÐµÐ¹",
      bottom: "ÐÐ¸Ð¶Ð½ÑÑ Ð¿Ð°Ð½ÐµÐ»Ñ",
    },
    errors: {
      missingMachineTarget: "Ð ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÑÑÑÑÑÐ²ÑÐµÑ ÑÐµÐ»Ñ Ð¼Ð°ÑÐ¸Ð½Ñ.",
      rpcTargetUnavailable: "RPC Ð¼Ð°ÑÐ¸Ð½Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ.",
      machineUnreachable: "ÐÐ°ÑÐ¸Ð½Ð° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°.",
      disabled: "ÐÐ¾Ð´Ð´ÐµÑÐ¶ÐºÐ° ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð° Ð² ÐºÐ¾Ð½ÑÐ¸Ð³ÑÑÐ°ÑÐ¸Ð¸ Ð´ÐµÐ¼Ð¾Ð½Ð°. ÐÐºÐ»ÑÑÐ¸ÑÐµ ÐµÑ Ð¸ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð´ÐµÐ¼Ð¾Ð½.",
      notFound: "Ð¡ÐµÑÑÐ¸Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð°. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ.",
      cwdDenied: "Ð£ Ð´ÐµÐ¼Ð¾Ð½Ð° Ð½ÐµÑ Ð¿ÑÐ°Ð² Ð½Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ ÑÑÐ¾Ð³Ð¾ ÑÐ°Ð±Ð¾ÑÐµÐ³Ð¾ ÐºÐ°ÑÐ°Ð»Ð¾Ð³Ð°.",
      spawnFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð¿ÑÐ¾ÑÐµÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°.",
      invalidRequest: "ÐÐµÐ²ÐµÑÐ½ÑÐ¹ Ð·Ð°Ð¿ÑÐ¾Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°.",
      busy: "Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð·Ð°Ð½ÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    },
  },

  modals: {
    // Used across connect flows and settings
    authenticateTerminal: "ÐÐ²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
    pasteUrlFromTerminal: "ÐÑÑÐ°Ð²ÑÑÐµ URL Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸ Ð¸Ð· Ð²Ð°ÑÐµÐ³Ð¾ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
    deviceLinkedSuccessfully: "Ð£ÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾ ÑÑÐ¿ÐµÑÐ½Ð¾ ÑÐ²ÑÐ·Ð°Ð½Ð¾",
    terminalConnectedSuccessfully: "Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð» ÑÑÐ¿ÐµÑÐ½Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½",
    terminalAlreadyConnected: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ ÑÐ¶Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¾",
    terminalConnectionAlreadyUsedDescription: "Ð­ÑÐ° ÑÑÑÐ»ÐºÐ° Ð´Ð»Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ ÑÐ¶Ðµ Ð±ÑÐ»Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð° Ð´ÑÑÐ³Ð¸Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾Ð¼. Ð§ÑÐ¾Ð±Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ Ð½ÐµÑÐºÐ¾Ð»ÑÐºÐ¾ ÑÑÑÑÐ¾Ð¹ÑÑÐ² Ðº Ð¾Ð´Ð½Ð¾Ð¼Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ñ, Ð²ÑÐ¹Ð´Ð¸ÑÐµ Ð¸Ð· ÑÐ¸ÑÑÐµÐ¼Ñ Ð¸ Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ Ð² Ð¾Ð´Ð½Ñ Ð¸ ÑÑ Ð¶Ðµ ÑÑÐµÑÐ½ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ Ð½Ð° Ð²ÑÐµÑ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ñ.",
    authRequestExpired: "ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð¸ÑÑÐµÐºÐ»Ð¾",
    authRequestExpiredDescription: "Ð¡ÑÐ¾Ðº Ð´ÐµÐ¹ÑÑÐ²Ð¸Ñ ÑÑÑÐ»ÐºÐ¸ Ð´Ð»Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð¸ÑÑÐµÐº. Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð½Ð¾Ð²ÑÑ ÑÑÑÐ»ÐºÑ Ñ Ð²Ð°ÑÐµÐ³Ð¾ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°.",
    pleaseSignInFirst: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð²Ð¾Ð¹Ð´Ð¸ÑÐµ Ð² Ð°ÐºÐºÐ°ÑÐ½Ñ (Ð¸Ð»Ð¸ ÑÐ¾Ð·Ð´Ð°Ð¹ÑÐµ Ð½Ð¾Ð²ÑÐ¹).",
    invalidAuthUrl: "ÐÐµÐ²ÐµÑÐ½ÑÐ¹ URL Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
    microphoneAccessRequiredTitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð´Ð¾ÑÑÑÐ¿ Ðº Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½Ñ",
    microphoneAccessRequiredRequestPermission:
      "Happier Ð½ÑÐ¶ÐµÐ½ Ð´Ð¾ÑÑÑÐ¿ Ðº Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½Ñ Ð´Ð»Ñ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ ÑÐ°ÑÐ°. Ð Ð°Ð·ÑÐµÑÐ¸ÑÐµ Ð´Ð¾ÑÑÑÐ¿, ÐºÐ¾Ð³Ð´Ð° Ð¿Ð¾ÑÐ²Ð¸ÑÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ.",
    microphoneAccessRequiredEnableInSettings:
      "Happier Ð½ÑÐ¶ÐµÐ½ Ð´Ð¾ÑÑÑÐ¿ Ðº Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½Ñ Ð´Ð»Ñ Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð¾Ð³Ð¾ ÑÐ°ÑÐ°. ÐÐºÐ»ÑÑÐ¸ÑÐµ Ð´Ð¾ÑÑÑÐ¿ Ðº Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½Ñ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°.",
    microphoneAccessRequiredBrowserInstructions:
      "Ð Ð°Ð·ÑÐµÑÐ¸ÑÐµ Ð´Ð¾ÑÑÑÐ¿ Ðº Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½Ñ Ð² Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ñ Ð±ÑÐ°ÑÐ·ÐµÑÐ°. ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾, Ð½ÑÐ¶Ð½Ð¾ Ð½Ð°Ð¶Ð°ÑÑ Ð½Ð° Ð·Ð½Ð°ÑÐ¾Ðº Ð·Ð°Ð¼ÐºÐ° Ð² Ð°Ð´ÑÐµÑÐ½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐµ Ð¸ Ð²ÐºÐ»ÑÑÐ¸ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ Ð¼Ð¸ÐºÑÐ¾ÑÐ¾Ð½Ð° Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÑÐ°Ð¹ÑÐ°.",
    openSettings: "ÐÑÐºÑÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸",
    developerMode: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ°",
    developerModeEnabled: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ° Ð²ÐºÐ»ÑÑÐµÐ½",
    developerModeDisabled: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ° Ð¾ÑÐºÐ»ÑÑÐµÐ½",
    disconnectGithub: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ GitHub",
    disconnectGithubConfirm:
      "ÐÑÐ¸ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ð¸Ð¸ ÑÑÐ½ÐºÑÐ¸Ñ Â«ÐÑÑÐ·ÑÑÂ» Ð¸ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÑ Ð´ÐµÐ»Ð¸ÑÑÑÑ Ñ Ð´ÑÑÐ·ÑÑÐ¼Ð¸ ÑÑÐ°Ð½ÑÑ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ, Ð¿Ð¾ÐºÐ° Ð²Ñ Ð½Ðµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ GitHub ÑÐ½Ð¾Ð²Ð°.",
    disconnectService: ({ service }: { service: string }) =>
      `ÐÑÐºÐ»ÑÑÐ¸ÑÑ ${service}`,
    disconnectServiceConfirm: ({ service }: { service: string }) =>
      `ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ Ð¾ÑÐºÐ»ÑÑÐ¸ÑÑ ${service} Ð¾Ñ Ð²Ð°ÑÐµÐ³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°?`,
    disconnect: "ÐÑÐºÐ»ÑÑÐ¸ÑÑ",
    failedToConnectTerminal: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»",
    cameraPermissionsRequiredToConnectTerminal:
      "ÐÐ»Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð° ÑÑÐµÐ±ÑÐµÑÑÑ Ð´Ð¾ÑÑÑÐ¿ Ðº ÐºÐ°Ð¼ÐµÑÐµ",
    failedToLinkDevice: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ²ÑÐ·Ð°ÑÑ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾",
    deviceLinkRequestNotFound: "ÐÐ° ÑÑÐ¾Ð¼ ÑÐµÑÑÐ°Ð½ÑÐ»ÑÑÐ¾ÑÐµ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½ Ð¾Ð¶Ð¸Ð´Ð°ÑÑÐ¸Ð¹ Ð·Ð°Ð¿ÑÐ¾Ñ Ð½Ð° Ð¿ÑÐ¸Ð²ÑÐ·ÐºÑ. Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ Ð¾Ð±Ð° ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Ð¾Ð´Ð¸Ð½ Ð¸ ÑÐ¾Ñ Ð¶Ðµ ÑÐµÑÑÐ°Ð½ÑÐ»ÑÑÐ¾Ñ, Ð·Ð°ÑÐµÐ¼ ÑÐ¾Ð·Ð´Ð°Ð¹ÑÐµ Ð½Ð¾Ð²ÑÐ¹ QR-ÐºÐ¾Ð´.",
    cameraPermissionsRequiredToScanQr:
      "ÐÐ»Ñ ÑÐºÐ°Ð½Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ QR-ÐºÐ¾Ð´Ð¾Ð² ÑÑÐµÐ±ÑÐµÑÑÑ Ð´Ð¾ÑÑÑÐ¿ Ðº ÐºÐ°Ð¼ÐµÑÐµ",
    qrScannerUnavailable:
      "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÑÑÑÑ ÑÐºÐ°Ð½ÐµÑ QR. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð° Ð¸Ð»Ð¸ Ð²Ð²ÐµÐ´Ð¸ÑÐµ URL Ð²ÑÑÑÐ½ÑÑ.",
  },

    navigation: {
      // Navigation titles and screen headers
      connectTerminal: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»",
      linkNewDevice: "Ð¡Ð²ÑÐ·Ð°ÑÑ Ð½Ð¾Ð²Ð¾Ðµ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð¾",
      restoreWithSecretKey: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÐºÑÐµÑÐ½ÑÐ¼ ÐºÐ»ÑÑÐ¾Ð¼",
      whatsNew: "Ð§ÑÐ¾ Ð½Ð¾Ð²Ð¾Ð³Ð¾",
      friends: "ÐÑÑÐ·ÑÑ",
      automations: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¸",
      automation: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      newAutomation: "ÐÐ¾Ð²Ð°Ñ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ñ",
      sourceControl: "ÐÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð²ÐµÑÑÐ¸Ð¹",
      developerTools: "ÐÐ½ÑÑÑÑÐ¼ÐµÐ½ÑÑ ÑÐ°Ð·ÑÐ°Ð±Ð¾ÑÑÐ¸ÐºÐ°",
      listComponentsDemo: "ÐÐµÐ¼Ð¾ ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÐ¾Ð² ÑÐ¿Ð¸ÑÐºÐ°",
      typography: "Ð¢Ð¸Ð¿Ð¾Ð³ÑÐ°ÑÐ¸ÐºÐ°",
      colors: "Ð¦Ð²ÐµÑÐ°",
      toolViewsDemo: "ÐÐµÐ¼Ð¾ Ð¿ÑÐµÐ´ÑÑÐ°Ð²Ð»ÐµÐ½Ð¸Ð¹ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ¾Ð²",
      maskedProgress: "ÐÐ°ÑÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð¿ÑÐ¾Ð³ÑÐµÑÑ",
      shimmerViewDemo: "ÐÐµÐ¼Ð¾ ÑÑÑÐµÐºÑÐ° Shimmer",
      multiTextInput: "ÐÐ½Ð¾Ð³Ð¾ÑÑÑÐ¾ÑÐ½ÑÐ¹ Ð²Ð²Ð¾Ð´ ÑÐµÐºÑÑÐ°",
      connectClaude: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº Claude",
      zenNewTask: "ÐÐ¾Ð²Ð°Ñ Ð·Ð°Ð´Ð°ÑÐ°",
      zenTaskDetails: "ÐÐµÑÐ°Ð»Ð¸ Ð·Ð°Ð´Ð°ÑÐ¸",
    },

  welcome: {
    // Main welcome screen for unauthenticated users
    title: "ÐÐ¾Ð±Ð¸Ð»ÑÐ½ÑÐ¹ ÐºÐ»Ð¸ÐµÐ½Ñ Codex Ð¸ Claude Code",
    subtitle:
      "Ð¡ÐºÐ²Ð¾Ð·Ð½Ð¾Ðµ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ, Ñ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸ÐµÐ¼ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð½Ð° Ð´ÑÑÐ³Ð¸Ñ Ð²Ð°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ñ.",
    createAccount: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ",
    chooseEncryptionTitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ðµ",
    chooseEncryptionBody: "Ð­ÑÐ¾Ñ ÑÐµÑÐ²ÐµÑ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑ ÐºÐ°Ðº Ð·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ, ÑÐ°Ðº Ð¸ Ð½ÐµÐ·Ð°ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÑ. ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Ð²Ñ ÑÐ¾ÑÐ¸ÑÐµ ÑÑÐ°Ð½Ð¸ÑÑ Ð´Ð°Ð½Ð½ÑÐµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.",
    chooseEncryptionEncrypted: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐ¾ ÑÐºÐ²Ð¾Ð·Ð½ÑÐ¼ ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸ÐµÐ¼",
    chooseEncryptionPlain: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð±ÐµÐ· ÑÐ¸ÑÑÐ¾Ð²Ð°Ð½Ð¸Ñ",
    signUpWithProvider: ({ provider }: { provider: string }) =>
      `ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÐµÑÐµÐ· ${provider}`,
    signInWithCertificate: "ÐÐ¾Ð¹ÑÐ¸ Ð¿Ð¾ ÑÐµÑÑÐ¸ÑÐ¸ÐºÐ°ÑÑ",
    linkOrRestoreAccount: "Ð¡Ð²ÑÐ·Ð°ÑÑ Ð¸Ð»Ð¸ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð°ÐºÐºÐ°ÑÐ½Ñ",
    loginWithMobileApp: "ÐÐ¾Ð¹ÑÐ¸ ÑÐµÑÐµÐ· Ð¼Ð¾Ð±Ð¸Ð»ÑÐ½Ð¾Ðµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ",
    serverUnavailableTitle: "ÐÐµ ÑÐ´Ð°ÑÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº Relay",
    serverUnavailableBody: ({ serverUrl }: { serverUrl: string }) =>
      `ÐÑ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÐ¼ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ðº ${serverUrl}. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ Ð¸Ð»Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ Relay, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.`,
    serverIncompatibleTitle: "Relay Ð½Ðµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
    serverIncompatibleBody: ({ serverUrl }: { serverUrl: string }) =>
      `Relay Ð¿Ð¾ Ð°Ð´ÑÐµÑÑ ${serverUrl} Ð²ÐµÑÐ½ÑÐ» Ð½ÐµÐ¾Ð¶Ð¸Ð´Ð°Ð½Ð½ÑÐ¹ Ð¾ÑÐ²ÐµÑ. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÑÑÐ¾Ñ Relay Ð¸Ð»Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ð¹ Relay, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ.`,

    // Unified onboarding redesign â BrandPanel (left pane / mobile hero)
    brandTaglineLine1: "ÐÐ°ÑÐ½Ð¸ Ð³Ð´Ðµ ÑÐ³Ð¾Ð´Ð½Ð¾.",
    brandTaglineLine2: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ð¹ Ð³Ð´Ðµ ÑÐ³Ð¾Ð´Ð½Ð¾.",
    brandSubTagline: "ÐÐ´Ð¸Ð½ÑÐ¹ ÑÐµÐ½ÑÑ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ Ð°Ð³ÐµÐ½ÑÐ°-Ð¿ÑÐ¾Ð³ÑÐ°Ð¼Ð¼Ð¸ÑÑÐ° â Ð½Ð° Ð²ÑÐµÑ Ð²Ð°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ñ.",
    brandTrustStrip: "Ð¡ÐÐÐÐÐÐÐ Ð¨ÐÐ¤Ð ÐÐÐÐÐÐ Â· ÐÐ¢ÐÐ Ð«Ð¢Ð«Ð ÐÐ¡Ð¥ÐÐÐÐ«Ð ÐÐÐ Â· SELF-HOSTING",
    providerMarkRowAccessibilityLabel: "ÐÐ¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÐ¼ÑÐµ ÐÐ-Ð°Ð³ÐµÐ½ÑÑ Ð´Ð»Ñ Ð¿ÑÐ¾Ð³ÑÐ°Ð¼Ð¼Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ",

    // Unified onboarding redesign â welcome decision (right pane)
    welcomeQuestionTitle: "ÐÐ¾Ð±ÑÐ¾ Ð¿Ð¾Ð¶Ð°Ð»Ð¾Ð²Ð°ÑÑ.",
    welcomeQuestionSubtitle: "ÐÑ Ð·Ð´ÐµÑÑ Ð²Ð¿ÐµÑÐ²ÑÐµ?",
    welcomeQuestionBody: "Happier â ÑÑÐ¾ ÑÐµÐ½ÑÑ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñ Ð²Ð°ÑÐ¸Ð¼Ð¸ ÐÐ-Ð°Ð³ÐµÐ½ÑÐ°Ð¼Ð¸ Ð´Ð»Ñ Ð¿ÑÐ¾Ð³ÑÐ°Ð¼Ð¼Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ. Email Ð½Ðµ Ð½ÑÐ¶ÐµÐ½. ÐÐ°Ñ Ð°ÐºÐºÐ°ÑÐ½Ñ â ÑÑÐ¾ Ð¿ÑÐ¸Ð²Ð°ÑÐ½ÑÐ¹ ÐºÐ»ÑÑ, ÑÐ³ÐµÐ½ÐµÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",

    welcomePrimaryButton: "ÐÐ¿ÐµÑÐ²ÑÐµ Ð·Ð´ÐµÑÑ â Ð½Ð°ÑÐ½ÑÐ¼",
    welcomePrimarySubtitle: "ÐÐ´Ð½Ð¾ ÐºÐ°ÑÐ°Ð½Ð¸Ðµ. ÐÐµÐ· ÑÐ¾ÑÐ¼. ÐÐ°Ñ ÐºÐ»ÑÑ ÑÑÐ°Ð½Ð¸ÑÑÑ Ð·Ð´ÐµÑÑ.",

    welcomeSecondaryButton: "ÐÐ¾Ð¹ÑÐ¸ â Ñ ÑÐ¶Ðµ Ð¿Ð¾Ð»ÑÐ·ÑÑÑÑ Happier",
    welcomeSecondarySubtitle: "ÐÑÑÐºÐ°Ð½Ð¸ÑÑÐ¹ÑÐµ QR-ÐºÐ¾Ð´ Ð¸Ð»Ð¸ Ð²Ð²ÐµÐ´Ð¸ÑÐµ ÑÐµÐºÑÐµÑÐ½ÑÐ¹ ÐºÐ»ÑÑ",

    // Unified onboarding redesign â returning-user copy variants.
    // Shown when localSettings.hasCompletedAuthOnce === true, i.e. the
    // user has already created an account or signed in at least once on
    // this device. A returning user gets a warmer, more personal welcome
    // than "First time here?".
    //
    // useReturningGreeting() picks ONE title and ONE subtitle from these
    // pools at random â per-mount, locked via useRef so it doesn't change
    // mid-render. Titles and subtitles are picked independently, so any
    // (4 Ã 3) = 12 combinations are possible. The intent is to make the
    // returning experience feel alive rather than canned.
    //
    // The title pool is "welcome"-style (greeting). Aim: fits on one
    // line at 44px on a ~370px wide pane. The subtitle pool is
    // "let's go"-style (inviting question or call-to-action). Aim: fits
    // on one or two lines at 44px.
    welcomeReturningTitle1: "Ð¡ Ð²Ð¾Ð·Ð²ÑÐ°ÑÐµÐ½Ð¸ÐµÐ¼.",
    welcomeReturningTitle2: "Ð Ð°Ð´Ñ Ð²Ð°Ñ Ð²Ð¸Ð´ÐµÑÑ.",
    welcomeReturningTitle3: "Ð¥Ð¾ÑÐ¾ÑÐ¾, ÑÑÐ¾ Ð²Ñ Ð·Ð´ÐµÑÑ.",
    welcomeReturningTitle4: "ÐÐ¾Ð±ÑÐ¾ Ð¿Ð¾Ð¶Ð°Ð»Ð¾Ð²Ð°ÑÑ Ð´Ð¾Ð¼Ð¾Ð¹.",
    welcomeReturningSubtitle1: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸Ð¼ Ñ ÑÐ¾Ð³Ð¾ Ð¶Ðµ Ð¼ÐµÑÑÐ°.",
    welcomeReturningSubtitle2: "ÐÐ¾ÑÐ¾Ð²Ñ Ð¿ÑÐ¸ÑÑÑÐ¿Ð¸ÑÑ?",
    welcomeReturningSubtitle3: "Ð§ÑÐ¾ ÑÑÑÐ¾Ð¸Ð¼ ÑÐµÐ³Ð¾Ð´Ð½Ñ?",

    // Returning-user buttons. For returning users we invert the visual
    // hierarchy: Login becomes the filled primary action (probability of
    // intent is high), Start fresh becomes the bordered secondary action.
    // "I already use Happier" is dropped from the login button title for
    // returning users because â they obviously do already use Happier.
    welcomeReturningLoginButton: "ÐÐ¾Ð¹ÑÐ¸ â Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸Ð¼ Ñ ÑÐ¾Ð³Ð¾ Ð¶Ðµ Ð¼ÐµÑÑÐ°",
    welcomeReturningStartFreshButton: "ÐÐ°ÑÐ°ÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾ â ÑÐ¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð°ÐºÐºÐ°ÑÐ½Ñ",
    welcomeReturningStartFreshSubtitle: "Ð¡Ð³ÐµÐ½ÐµÑÐ¸ÑÑÐ¹ÑÐµ Ð½Ð¾Ð²ÑÐ¹ ÐºÐ»ÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ðµ.",

    // Welcome step footer links
    welcomeFooterRelay: "Self-hosting?",
    welcomeFooterRelayAction: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÑÐ²Ð¾Ð¹ Relay",
    // Shown in place of welcomeFooterRelay when the active server is a
    // custom (non-Happier-Cloud) relay. The action below the label is the
    // relay's host (optionally with :port) followed by a small pencil
    // icon so the user can tap to edit. Long hostnames are truncated with
    // a tail-ellipsis to avoid colliding with the right-side Docs group.
    welcomeFooterRelayActiveLabel: "ÐÐ°Ñ relay:",
    welcomeFooterRelayEditAccessibility: "ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ relay",
    welcomeFooterDocs: "ÐÑÐ¶Ð½Ð° Ð¿Ð¾Ð¼Ð¾ÑÑ?",
    welcomeFooterDocsAction: "ÐÐ¾ÐºÑÐ¼ÐµÐ½ÑÐ°ÑÐ¸Ñ",
    welcomeFooterGithubLabel: "Ð ÐµÐ¿Ð¾Ð·Ð¸ÑÐ¾ÑÐ¸Ð¹ GitHub",
    welcomeFooterDiscordLabel: "Ð¡Ð¾Ð¾Ð±ÑÐµÑÑÐ²Ð¾ Discord",

    // Mobile brand hero CTA
    brandHeroGetStarted: "ÐÐ°ÑÐ°ÑÑ",
  },

  sessionGettingStarted: {
    title: {
      connectMachine: "ÐÐ°ÑÑÑÐ¾Ð¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ",
      startDaemon: "ÐÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ",
      createSession: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
      selectSession: "ÐÑÐ±ÑÐ°ÑÑ ÑÐµÑÑÐ¸Ñ",
      loading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ°â¦",
    },
    cliFollowUpTitle: "ÐÐ»ÑÑÐµÑÐ½Ð°ÑÐ¸Ð²Ð° ÑÐµÑÐµÐ· ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» (Ð½ÐµÐ¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾)",
    manualDisclosure: {
      show: "ÐÐ¾ÐºÐ°Ð·Ð°ÑÑ ÑÐ°Ð³Ð¸ Ð´Ð»Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
      hide: "Ð¡ÐºÑÑÑÑ ÑÐ°Ð³Ð¸ Ð´Ð»Ñ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°",
    },
    subtitle: {
      connectMachine: ({ targetLabel }: { targetLabel: string }) =>
        `ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð½Ð°ÑÑÐ¾Ð»ÑÐ½ÑÐ¹ Ð¼Ð°ÑÑÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ðº ${targetLabel}. ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÑÑÐ½ÑÐµ ÑÐ°Ð³Ð¸ ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÑÐµ Ð¿ÑÑÑ ÑÐµÑÐµÐ· ÑÐµÑÐ¼Ð¸Ð½Ð°Ð».`,
      startDaemon: ({ targetLabel }: { targetLabel: string }) =>
        `ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð½Ð°ÑÑÐ¾Ð»ÑÐ½ÑÐ¹ Ð¼Ð°ÑÑÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸, ÑÑÐ¾Ð±Ñ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð´Ð»Ñ ${targetLabel}. ÐÑÐºÑÐ¾Ð¹ÑÐµ ÑÑÑÐ½ÑÐµ ÑÐ°Ð³Ð¸ ÑÐ¾Ð»ÑÐºÐ¾ ÐµÑÐ»Ð¸ Ð²Ñ ÑÐ¶Ðµ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.`,
      connectMachineElsewhere: ({ targetLabel }: { targetLabel: string }) => `ÐÑÐºÑÐ¾Ð¹ÑÐµ Happier Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ, ÐºÐ¾ÑÐ¾ÑÑÐ¹ ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ Ðº ${targetLabel}, Ð¸Ð»Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ Ð½Ð° Ð½ÑÐ¼ ÑÐ°Ð³Ð¸ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ Ð½Ð¸Ð¶Ðµ.`,
      startDaemonElsewhere: ({ targetLabel }: { targetLabel: string }) => `ÐÑÐºÑÐ¾Ð¹ÑÐµ Happier Ð½Ð° ÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ, ÑÑÐ¾Ð±Ñ ÑÐ½Ð¾Ð²Ð° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÐµÐ³Ð¾ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ðº ${targetLabel}, Ð¸Ð»Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ Ð½Ð° Ð½ÑÐ¼ ÑÐ°Ð³Ð¸ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ Ð½Ð¸Ð¶Ðµ.`,
      createSession: "ÐÐ°ÑÐ½Ð¸ÑÐµ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ ÐºÐ½Ð¾Ð¿ÐºÐ¾Ð¹ + Ð¸Ð»Ð¸ Ð¸Ð· ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°.",
      selectSession: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐµÑÑÐ¸Ñ Ð² Ð±Ð¾ÐºÐ¾Ð²Ð¾Ð¹ Ð¿Ð°Ð½ÐµÐ»Ð¸, ÑÑÐ¾Ð±Ñ Ð¾ÑÐºÑÑÑÑ ÐµÑ Ð·Ð´ÐµÑÑ.",
      loading: "ÐÐ°Ð³ÑÑÐ¶Ð°ÐµÐ¼ Ð²Ð°ÑÐ¸ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ ÑÐµÑÑÐ¸Ð¸â¦",
    },
    steps: {
      openSetup: {
        title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð°ÑÑÐ¾Ð»ÑÐ½ÑÐ¹ Ð¼Ð°ÑÑÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸",
        description: "Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÐ¼ÑÐ¹ Ð¿ÑÑÑ. ÐÐ½ Ð½Ð°ÑÑÑÐ°Ð¸Ð²Ð°ÐµÑ Relay, ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð¸ Ð¾ÑÑÐ°Ð²Ð»ÑÐµÑ Ð¾ÑÑÐ°Ð»ÑÐ½ÑÑ ÑÐ°ÑÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸.",
      },
      startDaemonOpenSetup: {
        description: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð½Ð°ÑÑÐ¾Ð»ÑÐ½ÑÐ¹ Ð¼Ð°ÑÑÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸, ÑÑÐ¾Ð±Ñ Ð¿ÐµÑÐµÐ¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ Ð¸Ð»Ð¸ Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ Ð¿ÐµÑÐµÑÐ¾Ð´Ð¸ÑÑ Ðº ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»ÑÐ½ÑÐ¼ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð°Ð¼.",
      },
      installCli: {
        title: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ CLI",
        description: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ ÑÑÐ¾ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð· Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ, ÐºÐ¾ÑÐ¾ÑÑÑ ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ.",
        copyLabel: "ÐÐ¾Ð¼Ð°Ð½Ð´Ð° ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸",
      },
      serverSetup: {
        title: "ÐÑÐ±ÑÐ°ÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¹ Relay",
        description: "ÐÐ´Ð¸Ð½ ÑÐ°Ð·, ÑÑÐ¾Ð±Ñ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ðµ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ ÑÐ°Ð±Ð¾ÑÐ°Ð»Ð¸ Ñ Ð½ÑÐ¶Ð½ÑÐ¼ Relay.",
        copyLabel: "ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Relay",
      },
      authLogin: {
        title: "ÐÐ¾Ð¹ÑÐ¸",
        description: "ÐÑÐ²ÐµÐ´ÐµÑ QR-ÐºÐ¾Ð´ Ð¸Ð»Ð¸ ÑÑÑÐ»ÐºÑ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¸Ð²ÑÐ·Ð°ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Ðº Ð²Ð°ÑÐµÐ¼Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÑ.",
        copyLabel: "ÐÑÐ¾Ð´",
      },
      daemonInstall: {
        title: "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)",
        description: "ÐÐµÑÐ¶Ð¸Ñ Happier Ð³Ð¾ÑÐ¾Ð²ÑÐ¼ Ð² ÑÐ¾Ð½Ðµ Ð´Ð»Ñ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÑ Ð·Ð°Ð¿ÑÑÐºÐ¾Ð².",
        copyLabel: "Ð£ÑÑÐ°Ð½Ð¾Ð²ÐºÐ° ÑÐ»ÑÐ¶Ð±Ñ",
      },
      startDaemonInstall: {
        description: "Ð£ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑ Ð²ÑÐµÐ³Ð´Ð° Ð°ÐºÑÐ¸Ð²Ð½ÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð¸ Ð·Ð°Ð¿ÑÑÐºÐ°ÐµÑ ÐµÑ.",
      },
      daemonStart: {
        title: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð·",
        description: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ, ÐµÑÐ»Ð¸ Ð¾Ð½Ð° Ð½ÑÐ¶Ð½Ð° ÑÐ¾Ð»ÑÐºÐ¾ ÑÐµÐ¹ÑÐ°Ñ.",
        copyLabel: "ÐÐ°Ð¿ÑÑÐº ÑÐ»ÑÐ¶Ð±Ñ",
      },
      createSession: {
        title: "Ð¡Ð¾Ð·Ð´Ð°ÑÑ ÑÐµÑÑÐ¸Ñ",
        description: "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÐºÐ½Ð¾Ð¿ÐºÑ + Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸ Ð¸Ð»Ð¸ Ð²ÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ Ð¾Ð´Ð½Ñ Ð¸Ð· ÑÑÐ¸Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ.",
        copyLabel: "Ð¡Ð¾Ð·Ð´Ð°Ð½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸",
      },
      startSession: {
        title: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ ÑÐµÑÑÐ¸Ñ Ñ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°",
        description: "ÐÐ»Ð¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ ÐºÐ½Ð¾Ð¿ÐºÑ + Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸.",
        copyLabel: "ÐÐ°Ð¿ÑÑÐº ÑÐµÑÑÐ¸Ð¸",
      },
    },
  },

    setupSurface: {
        acquisitionResolvingReleaseStatus: "ÐÐ¾Ð¸ÑÐº Ð²ÐµÑÑÐ¸Ð¸ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Happier.",
        acquisitionDownloadingStatus: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Happier.",
        acquisitionVerifyingStatus: "ÐÑÐ¾Ð²ÐµÑÐºÐ° Ð·Ð°Ð³ÑÑÐ¶ÐµÐ½Ð½Ð¾Ð³Ð¾ ÑÐ°Ð¹Ð»Ð°.",
        acquisitionUnpackingStatus: "Ð Ð°ÑÐ¿Ð°ÐºÐ¾Ð²ÐºÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Happier.",
        acquisitionInstallingStatus: "Ð£ÑÑÐ°Ð½Ð¾Ð²ÐºÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Happier.",
        acquisitionFinalizingStatus: "ÐÐ°Ð²ÐµÑÑÐµÐ½Ð¸Ðµ ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ¸ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸.",
        acquisitionCheckingCliStatus: "ÐÑÐ¾Ð²ÐµÑÐºÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Happier.",
        acquisitionCheckingDaemonStatus: "ÐÑÐ¾Ð²ÐµÑÐºÐ° ÑÐ¾Ð½Ð¾Ð²Ð¾Ð¹ ÑÐ»ÑÐ¶Ð±Ñ.",
        acquisitionReleaseFailed: "Happier Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð½Ð°Ð¹ÑÐ¸ Ð²ÐµÑÑÐ¸Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        acquisitionDownloadFailed: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð°. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        acquisitionVerificationFailed: "Happier Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾Ð²ÐµÑÐ¸ÑÑ Ð·Ð°Ð³ÑÑÐ¶ÐµÐ½Ð½ÑÐ¹ ÑÐ°Ð¹Ð». ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        acquisitionInstallFailed: "Ð£ÑÑÐ°Ð½Ð¾Ð²ÐºÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð°. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
        acquisitionDownloadBytes: ({ received }: { received: string }) => `ÐÐ°Ð³ÑÑÐ¶ÐµÐ½Ð¾ ${received}`,
        acquisitionDownloadBytesTotal: ({ received, total }: { received: string; total: string }) => `ÐÐ°Ð³ÑÑÐ¶ÐµÐ½Ð¾ ${received} Ð¸Ð· ${total}`,
    checkingTitle: 'ÐÑÐ¾Ð²ÐµÑÑÐµÐ¼ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ',
    checkingStatus: ({ relay }: { relay: string }) => `Ð¡Ð¼Ð¾ÑÑÐ¸Ð¼, ÑÑÐ¾ Ñ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ° ÑÐ¶Ðµ ÐµÑÑÑ Ð´Ð»Ñ ${relay}.`,
    workingTitle: 'ÐÐ°ÑÑÑÐ°Ð¸Ð²Ð°ÐµÐ¼ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ',
    movingTitle: ({ relay }: { relay: string }) => `ÐÐµÑÐµÐ½Ð¾ÑÐ¸Ð¼ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð½Ð° ${relay}`,
    stagePrepareStatus: 'ÐÐ¾ÑÐ¾Ð²Ð¸Ð¼ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ Happier Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.',
    stageConnectStatus: ({ relay }: { relay: string }) => `ÐÐ¾Ð´ÐºÐ»ÑÑÐ°ÐµÐ¼ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ðº ${relay}. ÐÑ Ð²Ð°Ñ Ð½Ð¸ÑÐµÐ³Ð¾ Ð½Ðµ ÑÑÐµÐ±ÑÐµÑÑÑ.`,
    stageConnectStatusAs: ({ relay, account }: { relay: string; account: string }) => `ÐÐ¾Ð´ÐºÐ»ÑÑÐ°ÐµÐ¼ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ðº ${relay} ÐºÐ°Ðº ${account}. ÐÐ¸ÑÐµÐ³Ð¾ Ð´ÐµÐ»Ð°ÑÑ Ð½Ðµ Ð½ÑÐ¶Ð½Ð¾.`,
    stageServiceStatus: 'Ð£ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÐ¼ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ, ÐºÐ¾ÑÐ¾ÑÐ°Ñ Ð´ÐµÑÐ¶Ð¸Ñ Ð²Ð°ÑÐ¸ ÑÐµÑÑÐ¸Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¼Ð¸.',
    stageServiceStartStatus: 'ÐÐ°Ð¿ÑÑÐºÐ°ÐµÐ¼ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ, ÐºÐ¾ÑÐ¾ÑÐ°Ñ Ð´ÐµÑÐ¶Ð¸Ñ Ð²Ð°ÑÐ¸ ÑÐµÑÑÐ¸Ð¸ Ð´Ð¾ÑÑÑÐ¿Ð½ÑÐ¼Ð¸.',
    stageServiceRestartStatus: 'ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÐºÐ°ÐµÐ¼ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ñ Ð½Ð¾Ð²ÑÐ¼Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼Ð¸.',
    stageVerifyStatus: ({ relay }: { relay: string }) => `ÐÑÐ¾Ð²ÐµÑÑÐµÐ¼, ÑÑÐ¾ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¾ÑÐ²ÐµÑÐ°ÐµÑ Ð½Ð° ${relay}.`,
    blockedTitle: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°',
    blockedStatusFallback: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÑ Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ. ÐÐ°ÑÐ° ÑÑÑÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð¸ ÑÐµÑÑÐ¸Ð¸ Ð½Ðµ Ð·Ð°ÑÑÐ¾Ð½ÑÑÑ.',
    blockedServiceConflictStatus: 'Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð½ÑÐ¶Ð½Ð¾ ÑÐ°Ð·Ð¾Ð±ÑÐ°ÑÑÑÑ Ñ Ð´ÑÑÐ³Ð¾Ð¹ ÑÐ¾Ð½Ð¾Ð²Ð¾Ð¹ ÑÐ»ÑÐ¶Ð±Ð¾Ð¹ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ. ÐÐ½Ð° Ð¾ÑÑÐ°Ð»Ð°ÑÑ ÐºÐ°Ðº Ð±ÑÐ»Ð° â Ð¾ÑÐºÑÐ¾Ð¹ÑÐµ Â«ÐÐ¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸Â», ÑÑÐ¾Ð±Ñ ÑÐ²Ð¸Ð´ÐµÑÑ, Ñ ÐºÐ°ÐºÐ¾Ð¹.',
    blockedServiceManagerUnavailableStatus: 'Happier Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ. ÐÑÐºÑÐ¾Ð¹ÑÐµ Â«ÐÐ¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸Â» Ð´Ð»Ñ Ð¿Ð¾Ð»ÑÑÐµÐ½Ð¸Ñ Ð¿Ð¾Ð¼Ð¾ÑÐ¸ Ð¸Ð»Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ð¹ÑÐµ ÑÐ°Ð±Ð¾ÑÐ°ÑÑ Ð½Ð° Ð´ÑÑÐ³Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ð°Ñ.',
    blockedConsentDeclinedStatus: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°. Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð°, ÐºÐ¾ÑÐ¾ÑÐ°Ñ ÑÐ¶Ðµ Ð±ÑÐ»Ð° Ð·Ð´ÐµÑÑ, Ð¾ÑÑÐ°Ð»Ð°ÑÑ ÑÐ¾Ð²Ð½Ð¾ ÑÐ°ÐºÐ¾Ð¹ Ð¶Ðµ.',
    blockedAccountKeptStatus: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°. Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¾ÑÑÐ°ÑÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÑÐ½ Ðº Ð°ÐºÐºÐ°ÑÐ½ÑÑ, Ð² ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð¾Ð½ Ð²Ð¾ÑÑÐ».',
    blockedAccountChangedStatus: 'ÐÐ¾ Ð²ÑÐµÐ¼Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð²Ð¾ÑÑÐ» Ð² Ð´ÑÑÐ³Ð¾Ð¹ Ð°ÐºÐºÐ°ÑÐ½Ñ, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ð»Ð°ÑÑ Ð´Ð¾ ÑÐ¾Ð¿ÑÑÐ¶ÐµÐ½Ð¸Ñ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.',
    blockedPairingDeclinedStatus: 'Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð½Ðµ Ð±ÑÐ» Ð¾Ð´Ð¾Ð±ÑÐµÐ½ Ð´Ð»Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ñ. ÐÐ°ÑÐ° ÑÑÑÑÐ½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑ Ð¸ ÑÐµÑÑÐ¸Ð¸ Ð½Ðµ Ð·Ð°ÑÑÐ¾Ð½ÑÑÑ.',
    blockedPairingIncompleteStatus: 'ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¸Ðµ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ° Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑ.',
    blockedCliOutdatedStatus: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ° Happier Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ ÑÑÐ°ÑÐµÐµ, ÑÐµÐ¼ ÑÑÐµÐ±ÑÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.',
    blockedCliChannelOutdatedStatus: ({ channel }: { channel: string }) => `ÐÐ° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ CLI ÐºÐ°Ð½Ð°Ð»Ð° ${channel}, Ð¸ Ð¾Ð½Ð° ÑÑÐ°ÑÐµÐµ, ÑÐµÐ¼ Ð½ÑÐ¶Ð½Ð¾ ÑÑÐ¾Ð¼Ñ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ.`,
    blockedCliChannelOutdatedVersionStatus: ({ channel, version }: { channel: string; version: string }) => `ÐÐ° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ CLI ÐºÐ°Ð½Ð°Ð»Ð° ${channel}. ÐÑ Ð½Ð¾Ð²ÐµÐ¹ÑÐ°Ñ Ð²ÐµÑÑÐ¸Ñ, ${version}, ÑÑÐ°ÑÐµÐµ, ÑÐµÐ¼ Ð½ÑÐ¶Ð½Ð¾ ÑÑÐ¾Ð¼Ñ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ.`,
    blockedCliUnresponsiveStatus: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ° Happier Ð¿ÐµÑÐµÑÑÐ°Ð»Ð° Ð¾ÑÐ²ÐµÑÐ°ÑÑ.',
        blockedCliUnavailableStatus: "Happier Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ.",
    blockedCliFailedStatus: 'Happier Ð½Ðµ ÑÐ¼Ð¾Ð³ Ð´Ð¾ ÐºÐ¾Ð½ÑÐ° Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°.',
    blockedStepStatus: ({ step }: { step: string }) => `ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ: ${step}`,
    unreachableStatus: ({ relay }: { relay: string }) => `Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¾ÑÐ²ÐµÑÐ°ÐµÑ Ð½Ð° ${relay}.`,
    notConvergedStatus: ({ relay }: { relay: string }) => `Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ ÐµÑÑ Ð½Ðµ Ð·Ð°ÐºÐ¾Ð½ÑÐ¸Ð»Ð° Ð·Ð°Ð¿ÑÑÐº Ð´Ð»Ñ ${relay}.`,
    canceledTitle: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¾ÑÐ¼ÐµÐ½ÐµÐ½Ð°',
    canceledStatus: 'ÐÐ¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¾ÑÑÐ°Ð»Ð¾ÑÑ Ð½Ð°Ð¿Ð¾Ð»Ð¾Ð²Ð¸Ð½Ñ ÑÐ´ÐµÐ»Ð°Ð½Ð½ÑÐ¼. ÐÐ¾Ð²ÑÐ¾ÑÐ½ÑÐ¹ Ð·Ð°Ð¿ÑÑÐº Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸Ñ Ñ ÑÑÐ¾Ð³Ð¾ Ð¼ÐµÑÑÐ°.',
    stepOfTotal: ({ step, total }: { step: number; total: number }) => `Ð¨Ð°Ð³ ${step} Ð¸Ð· ${total}`,
    hideDetails: 'Ð¡ÐºÑÑÑÑ Ð¿Ð¾Ð´ÑÐ¾Ð±Ð½Ð¾ÑÑÐ¸',
    consentTitle: 'ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ?',
    consentBodyFallback: 'ÐÐ° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ ÑÐ¶Ðµ ÐµÑÑÑ ÑÐ¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° Happier, ÐºÐ¾ÑÐ¾ÑÐ¾Ð¹ Ð½Ðµ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑ ÑÑÐ¾ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ.',
    consentServicesList: ({ services }: { services: string }) => `ÐÐ°ÑÑÐ¾Ð½ÑÑÑÐµ ÑÐ»ÑÐ¶Ð±Ñ: ${services}`,
    consentConfirm: 'ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ',
    consentKeep: 'ÐÑÑÐ°Ð²Ð¸ÑÑ ÑÐµÐºÑÑÑÑ ÑÐ»ÑÐ¶Ð±Ñ',
    relayMoveTitle: 'ÐÐµÑÐµÐ½ÐµÑÑÐ¸ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð½Ð° ÑÑÐ¾Ñ Relay?',
    relayMoveBody: ({ relay }: { relay: string }) => `\u0424\u043e\u043d\u043e\u0432\u0430\u044f \u0441\u043b\u0443\u0436\u0431\u0430 \u044d\u0442\u043e\u0433\u043e \u043a\u043e\u043c\u043f\u044c\u044e\u0442\u0435\u0440\u0430 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u043d\u0430 \u0434\u0440\u0443\u0433\u043e\u043c Relay. \u041f\u0435\u0440\u0435\u043d\u0435\u0441\u0442\u0438 \u0435\u0451 \u043d\u0430 ${relay}?`,
    relayMoveConfirm: 'ÐÐµÑÐµÐ½ÐµÑÑÐ¸',
    relayMoveKeep: 'ÐÑÑÐ°Ð²Ð¸ÑÑ ÐºÐ°Ðº ÐµÑÑÑ',
    relayMoveAlways: 'ÐÑÐµÐ³Ð´Ð° Ð¿ÐµÑÐµÐ½Ð¾ÑÐ¸ÑÑ',
    relayConnectToo: ({ relay }: { relay: string }) => `ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÐ°ÐºÐ¶Ðµ Ðº ${relay}`,
    relayMoveBodyFromTo: ({ from, to }: { from: string; to: string }) => `Ð¤Ð¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ° Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð° Ðº ${from}. ÐÐµÑÐµÐ½ÐµÑÑÐ¸ ÐµÑ Ð½Ð° ${to}? ÐÐ° ${from} Ð¾Ð½Ð° Ð¿ÐµÑÐµÑÑÐ°Ð½ÐµÑ Ð¾ÑÐ²ÐµÑÐ°ÑÑ.`,
    accountMoveTitle: ({ account }: { account: string }) => `ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð½Ð° ${account}?`,
    accountMoveBody: ({ from, to, relay }: { from: string; to: string; relay: string }) => `ÐÐ° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½ Ð²ÑÐ¾Ð´ Ð² ${relay} ÐºÐ°Ðº ${from}. ÐÐ¾ÑÐ»Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð½Ð° ${to} Ñ ${from} Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ Ð±ÑÐ´ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð° Ðº ÑÑÐ¾Ð¼Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÑ.`,
    accountMoveBodyAcrossRelays: ({ from, fromRelay, to, toRelay }: { from: string; fromRelay: string; to: string; toRelay: string }) => `ÐÐ° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½ Ð²ÑÐ¾Ð´ Ð² ${fromRelay} ÐºÐ°Ðº ${from}. ÐÐ¾ÑÐ»Ðµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ñ Ð½Ð° ${to} Ð² ${toRelay} Ñ ${from} Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ Ð±ÑÐ´ÐµÑ Ð´Ð¾ÑÑÑÐ¿Ð° Ðº ÑÑÐ¾Ð¼Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÑ.`,
    accountMoveConfirm: 'ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑ',
    consentTakeoverTitle: 'ÐÐ¾Ð²ÐµÑÐ¸ÑÑ Happier ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ?',
    consentTakeoverConfirm: 'ÐÐµÑÐµÐ´Ð°ÑÑ',
    continueWithoutAction: 'ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð±ÐµÐ· ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°',
    updateCliAction: 'ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ',
    cliChoiceTitle: ({ version }: { version: string }) => `Happier CLI ${version} ÑÐ¶Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½`,
    cliChoiceTitleUnknownVersion: 'Happier CLI ÑÐ¶Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½',
    cliChoiceBody: ({ path }: { path: string }) => `ÐÐ½ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð² ${path}. Happier Ð¼Ð¾Ð¶ÐµÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ²Ð¾Ñ ÐºÐ¾Ð¿Ð¸Ñ, Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ ÐµÑ Ð¸ Ð¿Ð¾ÑÑÐ°Ð²Ð¸ÑÑ Ð¿ÐµÑÐ²Ð¾Ð¹ Ð² PATH â Ð¸Ð»Ð¸ Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑÑÑ ÑÑÐ¾Ð¹.`,
    cliChoiceBodyOutdated: ({ path }: { path: string }) => `ÐÐ½ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð² ${path} Ð¸ ÑÐ»Ð¸ÑÐºÐ¾Ð¼ ÑÑÐ°ÑÑÐ¹ Ð´Ð»Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸. Happier Ð¼Ð¾Ð¶ÐµÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ²Ð¾Ñ Ð°ÐºÑÑÐ°Ð»ÑÐ½ÑÑ ÐºÐ¾Ð¿Ð¸Ñ Ð¸ Ð¿Ð¾ÑÑÐ°Ð²Ð¸ÑÑ ÐµÑ Ð¿ÐµÑÐ²Ð¾Ð¹ Ð² PATH â Ð¸Ð»Ð¸ Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¾ÑÑÐ°Ð²Ð¸ÑÑ ÑÐ²Ð¾Ñ Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ ÐµÑ ÑÐ°Ð¼Ð¸.`,
    cliChoiceTitleMissing: 'ÐÐ°Ñ Happier CLI Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½',
    cliChoiceBodyMissing: ({ path }: { path: string }) => `ÐÑ ÑÐµÑÐ¸Ð»Ð¸ Ð¾ÑÑÐ°Ð²Ð¸ÑÑ ÑÐ¾Ñ, ÑÑÐ¾ Ð±ÑÐ» Ð² ${path}, Ð½Ð¾ ÐµÐ³Ð¾ ÑÐ°Ð¼ Ð±Ð¾Ð»ÑÑÐµ Ð½ÐµÑ. Happier Ð¼Ð¾Ð¶ÐµÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ²Ð¾Ñ ÐºÐ¾Ð¿Ð¸Ñ Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð»ÑÑÑ ÐµÑ â Ð¸Ð»Ð¸ Ð²Ñ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¿ÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐ²Ð¾Ð¹ Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð¸Ð¼ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑÑÑ.`,
    cliChoiceBodyKeepBlocked: ({ path, link }: { path: string; link: string }) => `ÐÐ½ Ð½Ð°ÑÐ¾Ð´Ð¸ÑÑÑ Ð² ${path}, Ð½Ð¾ Ð½Ð¾Ð²ÑÐµ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ñ ÑÐ½Ð°ÑÐ°Ð»Ð° Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑ CLI Happier ÑÐµÑÐµÐ· ${link}, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Happier Ð½Ðµ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÐ». ÐÐ¾Ð·Ð²Ð¾Ð»ÑÑÐµ Happier ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¾Ð¹ Ð¸Ð»Ð¸ ÑÐ´Ð°Ð»Ð¸ÑÐµ ${link} Ð¸ Ð·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÑÐ½Ð¾Ð²Ð°, ÑÑÐ¾Ð±Ñ Ð¾ÑÑÐ°Ð²Ð¸ÑÑ ÑÐ²Ð¾Ð¹.`,
    cliChoiceNotNow: 'ÐÐµ ÑÐµÐ¹ÑÐ°Ñ',
    cliChoiceManage: 'ÐÑÑÑÑ Happier ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑ',
    cliChoiceKeep: 'ÐÑÑÐ°Ð²Ð¸ÑÑ Ð¼Ð¾Ð¹',
    blockedCliChoiceStatus: 'ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ° Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ð»Ð°ÑÑ, Ð½Ð¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ð². Ð§ÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ, Ð²ÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÑÐ¾ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¾Ð¹.',
    blockedCliOwnOutdatedStatus: ({ command }: { command: string }) => `ÐÐ°ÑÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ° ÑÐ»Ð¸ÑÐºÐ¾Ð¼ ÑÑÐ°ÑÐ°Ñ Ð´Ð»Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÐµÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð¾Ð¹ ${command}`,
    blockedCliOwnOutdatedUnknownStatus: 'ÐÐ°ÑÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ° ÑÐ»Ð¸ÑÐºÐ¾Ð¼ ÑÑÐ°ÑÐ°Ñ Ð´Ð»Ñ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÐµÑ ÑÐ°Ð¼, Ð¾ÑÐºÑÐ´Ð° Ð²Ñ ÐµÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸Ð»Ð¸.',
    blockedCliOwnMissingStatus: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ°, ÐºÐ¾ÑÐ¾ÑÑÑ Ð²Ñ Ð¾ÑÑÐ°Ð²Ð¸Ð»Ð¸, Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°. ÐÐµÑÐµÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ ÐµÑ Ð¸Ð»Ð¸ Ð¿Ð¾Ð·Ð²Ð¾Ð»ÑÑÐµ Happier ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¾Ð¹.',
    cliTrustTitle: 'Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ ÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ?',
    cliTrustBody: ({ command }: { command: string }) => `Happier Ð½Ðµ ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°Ð» ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ Ð² ${command}. Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ Ð´Ð°ÑÑ ÐµÐ¹ Ð´Ð¾ÑÑÑÐ¿ Ð½Ð° ÑÑÐµÐ½Ð¸Ðµ Ð¸ Ð·Ð°Ð¿Ð¸ÑÑ ÑÐµÑÑÐ¸Ð¹ ÑÑÐ¾Ð¹ ÑÑÑÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸. Ð Ð°Ð·ÑÐµÑÐ°Ð¹ÑÐµ ÑÐ¾Ð»ÑÐºÐ¾ ÑÑ, ÑÑÐ¾ Ð¿Ð¾Ð¼ÐµÑÑÐ¸Ð»Ð¸ ÑÑÐ´Ð° ÑÐ°Ð¼Ð¸.`,
    cliTrustBodyUnknownCommand: 'Happier Ð½Ðµ ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°Ð» ÑÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ. Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ðµ Ð´Ð°ÑÑ ÐµÐ¹ Ð´Ð¾ÑÑÑÐ¿ Ð½Ð° ÑÑÐµÐ½Ð¸Ðµ Ð¸ Ð·Ð°Ð¿Ð¸ÑÑ ÑÐµÑÑÐ¸Ð¹ ÑÑÐ¾Ð¹ ÑÑÑÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸. Ð Ð°Ð·ÑÐµÑÐ°Ð¹ÑÐµ ÑÐ¾Ð»ÑÐºÐ¾ ÑÑ, ÑÑÐ¾ Ð¿Ð¾Ð¼ÐµÑÑÐ¸Ð»Ð¸ ÑÑÐ´Ð° ÑÐ°Ð¼Ð¸.',
    cliTrustApprove: 'Ð Ð°Ð·ÑÐµÑÐ¸ÑÑ',
  },

  setupOnboarding: {
    screenTitle: "ÐÐ°ÑÑÑÐ¾Ð¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ",
    webDesktopOnlyTitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°",
    webDesktopOnlyBody: "ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð´Ð»Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°, ÑÑÐ¾Ð±Ñ Ð½Ð°ÑÑÑÐ¾Ð¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ. ÐÐµÐ±âÐ¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð¼Ð¾Ð¶ÐµÑ Ð¿Ð¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÑÑÐ°ÑÑÑ, Ð½Ð¾ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸Ð»Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¸ÑÑ ÑÐ¾Ð½Ð¾Ð²ÑÑ ÑÐ»ÑÐ¶Ð±Ñ.",
    preAuthTitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Relay Ð¿ÐµÑÐµÐ´ Ð²ÑÐ¾Ð´Ð¾Ð¼",
    preAuthBody: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Relay, ÐºÐ¾ÑÐ¾ÑÑÐ¹ Ð²Ñ ÑÐ¾ÑÐ¸ÑÐµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ, Ð¿ÑÐµÐ¶Ð´Ðµ ÑÐµÐ¼ ÑÐ¾Ð·Ð´Ð°Ð²Ð°ÑÑ, Ð²Ð¾ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÑÑ Ð¸Ð»Ð¸ Ð²ÑÐ¾Ð´Ð¸ÑÑ Ð² Ð°ÐºÐºÐ°ÑÐ½Ñ.",
    preAuthContinueHint: "ÐÐ¾ÑÐ»Ðµ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶ÐµÐ½Ð¸Ñ Happier Ð²ÐµÑÐ½ÑÑ Ð²Ð°Ñ Ð½Ð° ÑÐºÑÐ°Ð½ Ð²ÑÐ¾Ð´Ð° Ð´Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾ Relay, Ð° Ð·Ð°ÑÐµÐ¼ Ð²ÐµÑÐ½ÑÑÑÑ ÑÑÐ´Ð°, ÑÑÐ¾Ð±Ñ Ð·Ð°Ð²ÐµÑÑÐ¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ.",
    currentRelayTitle: "ÐÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Relay",
    currentRelayDescription: ({ relayUrl }: { relayUrl: string }) => `ÐÑÐ±ÑÐ°Ð½Ð½ÑÐ¹ Relay: ${relayUrl}`,
    savedRelaysTitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ Relay",
    customRelayUrlLabel: "URL Relay",
    relayNameLabel: "ÐÐ¼Ñ Relay",
    addAndUseRelay: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Relay",
    changeRelayAction: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð´ÑÑÐ³Ð¾Ð¹ URL Relay",
    continueToAuth: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½ÑÐ¼ Relay",
    continueWithLocalRelayAction: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ñ ÑÑÐ¸Ð¼ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¼ Relay",
    postAuthTitle: "ÐÐ°Ð²ÐµÑÑÐ¸ÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ°",
    postAuthBody: "ÐÑ Ð²Ð¾ÑÐ»Ð¸. ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÐµ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð´Ð³Ð¾ÑÐ¾Ð²Ð¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð´Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾ Relay.",
    controlPanelTitle: "Ð¡Ð²Ð¾Ð´ÐºÐ° Ð³Ð¾ÑÐ¾Ð²Ð½Ð¾ÑÑÐ¸",
    activeRelaySummaryTitle: "ÐÐºÑÐ¸Ð²Ð½ÑÐ¹ Relay",
    resumeIntentTitle: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ",
    resumeIntentBody: "ÐÐ¾Ð¹Ð´Ð¸ÑÐµ Ð¸Ð»Ð¸ ÑÐ¾Ð·Ð´Ð°Ð¹ÑÐµ Ð°ÐºÐºÐ°ÑÐ½Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÑÑÐ¾Ð³Ð¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐ° Ð´Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾ Relay.",
    openSetupAction: "ÐÐ°ÑÑÑÐ¾Ð¸ÑÑ ÑÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ",
  },

  review: {
    // Used by utils/requestReview.ts
    enjoyingApp: "ÐÑÐ°Ð²Ð¸ÑÑÑ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ?",
    feedbackPrompt: "ÐÑ Ð±ÑÐ´ÐµÐ¼ ÑÐ°Ð´Ñ Ð²Ð°ÑÐµÐ¼Ñ Ð¾ÑÐ·ÑÐ²Ñ!",
    yesILoveIt: "ÐÐ°, Ð¼Ð½Ðµ Ð½ÑÐ°Ð²Ð¸ÑÑÑ!",
    notReally: "ÐÐµ ÑÐ¾Ð²ÑÐµÐ¼",
  },

	  items: {
	    // Used by Item component for copy toast
	    copiedToClipboard: ({ label }: { label: string }) =>
	      `${label} ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¾ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°`,
	    failedToCopyToClipboard: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
	  },

    machine: {
    offlineUnableToSpawn: "ÐÐ°Ð¿ÑÑÐº Ð¾ÑÐºÐ»ÑÑÑÐ½: Ð¼Ð°ÑÐ¸Ð½Ð° Ð¾ÑÐ»Ð°Ð¹Ð½",
    offlineHelp:
      "â¢ Ð£Ð±ÐµÐ´Ð¸ÑÐµÑÑ, ÑÑÐ¾ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ Ð¾Ð½Ð»Ð°Ð¹Ð½\nâ¢ ÐÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ `happier daemon status` Ð´Ð»Ñ Ð´Ð¸Ð°Ð³Ð½Ð¾ÑÑÐ¸ÐºÐ¸\nâ¢ ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÐµ Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð²ÐµÑÑÐ¸Ñ CLI? ÐÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ `happier self update`",
    launchNewSessionInDirectory: "ÐÐ°Ð¿ÑÑÑÐ¸ÑÑ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ Ð² Ð¿Ð°Ð¿ÐºÐµ",
    customPathPlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ²Ð¾Ð¹ Ð¿ÑÑÑ",
    tools: {
      title: "ÐÐ½ÑÑÑÑÐ¼ÐµÐ½ÑÑ",
      installablesTitle: "Ð£ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÐ¼ÑÐµ",
      installablesSubtitle:
        "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÐ¼ÑÐ¼Ð¸ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°Ð¼Ð¸ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ.",
    },
    installables: {
      screenTitle: "Ð£ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÐ¼ÑÐµ",
      aboutGroupTitle: "Ð ÑÐ°Ð·Ð´ÐµÐ»Ðµ",
      aboutSubtitle:
        "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°Ð¼Ð¸, ÐºÐ¾ÑÐ¾ÑÑÐµ Happier Ð¼Ð¾Ð¶ÐµÑ ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÑÑ Ð¸ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÑÑ Ð² Ð°ÐºÑÑÐ°Ð»ÑÐ½Ð¾Ð¼ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ð¸ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      experimentalGroupTitle: ({ title }: { title: string }) =>
        `${title} (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)`,
      autoInstallTitle: "ÐÐ²ÑÐ¾ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ° Ð¿ÑÐ¸ Ð½ÐµÐ¾Ð±ÑÐ¾Ð´Ð¸Ð¼Ð¾ÑÑÐ¸",
      autoInstallSubtitle:
        "Ð£ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÑ Ð² ÑÐ¾Ð½Ðµ, ÐºÐ¾Ð³Ð´Ð° ÑÑÐ¾ ÑÑÐµÐ±ÑÐµÑÑÑ Ð´Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾ Ð±ÑÐºÐµÐ½Ð´Ð° (bestâeffort).",
      autoUpdateTitle: "ÐÐ²ÑÐ¾Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      autoUpdatePromptTitle: "ÐÐ²ÑÐ¾Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ",
      autoUpdatePromptBody:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Happier Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð¾Ð±ÑÐ°Ð±Ð°ÑÑÐ²Ð°ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÑÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÐµÐ¼Ð¾Ð³Ð¾ ÑÐ»ÐµÐ¼ÐµÐ½ÑÐ°.",
      autoUpdateModes: {
        off: "ÐÑÐºÐ»ÑÑÐµÐ½Ð¾",
        notify: "Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÑÑÑ",
        auto: "ÐÐ²ÑÐ¾",
      },
    },
    daemon: "ÐÐµÐ¼Ð¾Ð½",
    status: "Ð¡ÑÐ°ÑÑÑ",
    daemonStatus: {
      unknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
      stopped: "ÐÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½",
      likelyAlive: "ÐÐµÑÐ¾ÑÑÐ½Ð¾, ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ",
    },
    thisComputer: {
        notSetUp: 'Ð­ÑÐ¾Ñ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑ ÐµÑÑ Ð½Ðµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½.',
        connectedAs: ({ relay, account }: { relay: string; account: string }) => `ÐÐ¾Ð´ÐºÐ»ÑÑÐµÐ½Ð¾ Ðº ${relay} ÐºÐ°Ðº ${account}.`,
        cliTitle: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ°',
        cliManaged: ({ version }: { version: string }) => `Happier ${version}, ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½ ÑÑÐ¸Ð¼ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸ÐµÐ¼`,
        cliManagedOnChannel: ({ channel, version }: { channel: string; version: string }) => `CLI ${channel} ${version}, ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½ ÑÑÐ¸Ð¼ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸ÐµÐ¼`,
        cliChoiceManaged: 'Ð£Ð¿ÑÐ°Ð²Ð»ÑÐµÑÑÑ Happier',
        cliChoiceOwn: ({ path }: { path: string }) => `ÐÐ°ÑÐ° â ${path}`,
        cliChoiceChange: 'ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ, ÐºÑÐ¾ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¾Ð¹',
        cliOldCopyTitle: 'Ð¡ÑÐ°ÑÐ°Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ°',
        cliOldCopyRemove: ({ path, command }: { path: string; command: string }) => `ÐÑÑ ÐµÑÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð° Ð² ${path}. Ð£Ð´Ð°Ð»Ð¸ÑÐµ ÐµÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð¾Ð¹ ${command}`,
        cliOldCopyPath: ({ path }: { path: string }) => `ÐÑÑ ÐµÑÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð° Ð² ${path}.`,
        cliChannelStable: 'Ð¡ÑÐ°Ð±Ð¸Ð»ÑÐ½ÑÐ¹',
        cliChannelPreview: 'Preview',
        cliChannelDev: 'Dev',
        cliManagedUnknownVersion: 'Ð£ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð° ÑÑÐ¸Ð¼ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸ÐµÐ¼',
        cliFromPath: ({ version, path }: { version: string; path: string }) => `${version} Ð¸Ð· ${path}`,
        updateCliTitle: 'ÐÐ±Ð½Ð¾Ð²Ð¸ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ',
        updateCliAvailable: ({ version }: { version: string }) => `ÐÐ¾ÑÑÑÐ¿ÐµÐ½ Happier ${version}.`,
        updateCliKept: ({ version, command }: { version: string; command: string }) => `ÐÐ¾ÑÑÑÐ¿ÐµÐ½ Happier ${version}. ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ ÐµÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð¾Ð¹ ${command}`,
        relayAccount: ({ account }: { account: string }) => `ÐÑÐ¾Ð´ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½ ÐºÐ°Ðº ${account}`,
        updatingCli: 'ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸',
        cliNotManaged: 'Ð­ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ ÑÑÑÐ°Ð½Ð¾Ð²Ð¸Ð» Ð½Ðµ Happier, Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð¾Ð½ ÐµÑ Ð½Ðµ Ð·Ð°Ð¼ÐµÐ½Ð¸Ñ.',
        cliUpdateFailed: 'ÐÐ±Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐ¸Ð»Ð¾ÑÑ. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.',
        cliUpdateRestartNotConverged: 'ÐÐ¾Ð¼Ð°Ð½Ð´Ð½Ð°Ñ ÑÑÑÐ¾ÐºÐ° Ð¾Ð±Ð½Ð¾Ð²Ð»ÐµÐ½Ð°, Ð½Ð¾ ÑÐ¾Ð½Ð¾Ð²Ð°Ñ ÑÐ»ÑÐ¶Ð±Ð° Ð²ÑÑ ÐµÑÑ ÑÐ°Ð±Ð¾ÑÐ°ÐµÑ Ð½Ð° Ð¿ÑÐµÐ´ÑÐ´ÑÑÐµÐ¹ Ð²ÐµÑÑÐ¸Ð¸. ÐÐ¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÑ ÑÐ°Ð·.',
    },
    cliPath: {
      title: "Ð¢ÐµÑÐ¼Ð¸Ð½Ð°Ð»",
      footer: "Happier Desktop Ð¸Ð·Ð¼ÐµÐ½ÑÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ ÑÐ¾Ð·Ð´Ð°Ð½Ð½ÑÐµ Ð¸Ð¼ Ð·Ð°Ð¿Ð¸ÑÐ¸ PATH; Ð·Ð°Ð¿Ð¸ÑÐ¸ ÑÑÑÐ°Ð½Ð¾Ð²ÑÐ¸ÐºÐ° Ð¾Ð±Ð¾Ð»Ð¾ÑÐºÐ¸ Ð¾ÑÑÐ°ÑÑÑÑ Ð±ÐµÐ· Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ð¹.",
      cleanupTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÑ Desktop",
      cleanupSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½ÑÑ ÑÑÑÐ¾ÐºÑ Ð¸ ÑÐ¾Ð½Ð¾Ð²ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ Desktop, Ð·Ð°ÑÐµÐ¼ Ð²ÑÐ¹ÑÐ¸.",
      cleanupConfirmTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÑ Desktop Ð¸ Ð²ÑÐ¹ÑÐ¸?",
      cleanupConfirmBody: "ÐÑÐ´ÑÑ ÑÐ´Ð°Ð»ÐµÐ½Ñ ÑÐ°Ð¹Ð»Ñ ÐºÐ¾Ð¼Ð°Ð½Ð´Ð½Ð¾Ð¹ ÑÑÑÐ¾ÐºÐ¸, Ð·Ð°Ð¿Ð¸ÑÐ¸ PATH Ð¸ ÑÐ»ÑÐ¶Ð±Ñ, Ð¿ÑÐ¸Ð½Ð°Ð´Ð»ÐµÐ¶Ð°ÑÐ¸Ðµ Desktop, ÐµÑÐ»Ð¸ Ð¾Ð½Ð¸ Ð½Ðµ Ð½ÑÐ¶Ð½Ñ Ð´ÑÑÐ³Ð¾Ð¼Ñ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Desktop. ÐÐ±ÑÐ¸Ðµ Ð¸ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½ÑÐµ Ð²Ð°Ð¼Ð¸ ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÑ, Ð¸ÑÑÐ¾ÑÐ¸Ñ ÑÐµÐ°Ð½ÑÐ¾Ð² Ð¸ Ð´Ð°Ð½Ð½ÑÐµ ÑÑÑÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸ ÑÐ¾ÑÑÐ°Ð½ÑÑÑÑ. Ð£Ð´Ð°Ð»ÑÐµÐ¼ÑÐµ ÑÐ»ÑÐ¶Ð±Ñ Ð¾ÑÑÐ°Ð½Ð°Ð²Ð»Ð¸Ð²Ð°ÑÑÑÑ, ÑÑÐ¾ Ð¼Ð¾Ð¶ÐµÑ Ð¿ÑÐµÑÐ²Ð°ÑÑ ÑÐµÐºÑÑÐ¸Ðµ ÑÐµÐ°Ð½ÑÑ Ð¸ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐ¹ Ð´Ð¾ÑÑÑÐ¿.\n\nÐÐ¾ÑÐ»Ðµ Ð¾ÑÐ¸ÑÑÐºÐ¸ Desktop Ð·Ð°ÐºÑÐ¾ÐµÑÑÑ. ÐÐ°ÑÐµÐ¼ ÑÐ´Ð°Ð»Ð¸ÑÐµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ ÑÑÐµÐ´ÑÑÐ²Ð°Ð¼Ð¸ Ð¾Ð¿ÐµÑÐ°ÑÐ¸Ð¾Ð½Ð½Ð¾Ð¹ ÑÐ¸ÑÑÐµÐ¼Ñ; Ð² macOS Ð¸Ð»Ð¸ Ð¿Ð¾ÑÑÐ°ÑÐ¸Ð²Ð½Ð¾Ð¼ Linux ÑÐ´Ð°Ð»Ð¸ÑÐµ Ð¿Ð°ÐºÐµÑ Ð¸Ð»Ð¸ ÑÐ°Ð¹Ð» Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ. ÐÑÐ¸ Ð¿Ð¾Ð²ÑÐ¾ÑÐ½Ð¾Ð¼ Ð¾ÑÐºÑÑÑÐ¸Ð¸ Desktop ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÑ Ð¼Ð¾Ð³ÑÑ Ð±ÑÑÑ Ð½Ð°ÑÑÑÐ¾ÐµÐ½Ñ Ð·Ð°Ð½Ð¾Ð²Ð¾.",
      cleanupConfirmAction: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÑ Ð¸ Ð²ÑÐ¹ÑÐ¸",
      cleanupBusy: "Ð£Ð´Ð°Ð»ÐµÐ½Ð¸Ðµ ÐºÐ¾Ð¼Ð¿Ð¾Ð½ÐµÐ½ÑÐ¾Ð² Desktopâ¦",
      cleanupFailed: "ÐÑÐ¸ÑÑÐºÐ° Ð½Ðµ Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð°. ÐÐ¾Ð²ÑÐ¾ÑÐ¸ÑÐµ Ð¿Ð¾Ð¿ÑÑÐºÑ.",
      cleanupQuitFailed: "ÐÑÐ¸ÑÑÐºÐ° Ð·Ð°Ð²ÐµÑÑÐµÐ½Ð°, Ð½Ð¾ Desktop Ð½Ðµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°ÐºÑÑÑÑÑÑ. ÐÐ°ÐºÑÐ¾Ð¹ÑÐµ Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð¿ÐµÑÐµÐ´ ÑÐ´Ð°Ð»ÐµÐ½Ð¸ÐµÐ¼.",
      addTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ happier Ð² PATH",
      addSubtitle: "Ð¡Ð´ÐµÐ»Ð°ÑÑ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ happier Ð´Ð¾ÑÑÑÐ¿Ð½Ð¾Ð¹ Ð² Ð½Ð¾Ð²ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ð°Ñ.",
      removeTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ happier Ð¸Ð· PATH",
      removeSubtitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð·Ð°Ð¿Ð¸ÑÐ¸ PATH, Ð´Ð¾Ð±Ð°Ð²Ð»ÐµÐ½Ð½ÑÐµ Happier Desktop.",
      added: "ÐÐ¾Ð±Ð°Ð²Ð»ÐµÐ½Ð¾. ÐÑÐºÑÐ¾Ð¹ÑÐµ Ð½Ð¾Ð²ÑÐ¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð», ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ happier.",
      alreadyPresent: "happier ÑÐ¶Ðµ ÐµÑÑÑ Ð² Ð²Ð°ÑÐµÐ¼ PATH.",
      existingCommand: ({ path }: { path: string }) => `Ð Ð²Ð°ÑÐµÐ¼ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ ÑÐ¶Ðµ Ð¾ÑÐ²ÐµÑÐ°ÐµÑ Ð´ÑÑÐ³Ð¾Ð¹ happier (${path}), Ð¿Ð¾ÑÑÐ¾Ð¼Ñ Ð½Ð¸ÑÐµÐ³Ð¾ Ð½Ðµ Ð´Ð¾Ð±Ð°Ð²Ð»ÐµÐ½Ð¾.`,
      removed: "ÐÐ°Ð¿Ð¸ÑÐ¸ PATH, Ð´Ð¾Ð±Ð°Ð²Ð»ÐµÐ½Ð½ÑÐµ Happier Desktop, ÑÐ´Ð°Ð»ÐµÐ½Ñ.",
      nothingToRemove: "Happier Desktop Ð½Ðµ Ð´Ð¾Ð±Ð°Ð²Ð»ÑÐ» Ð·Ð°Ð¿Ð¸ÑÐ¸ PATH.",
    },
    stopDaemon: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ daemon",
    stopDaemonConfirmTitle: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð´ÐµÐ¼Ð¾Ð½?",
    stopDaemonConfirmBody:
      "ÐÑ Ð½Ðµ ÑÐ¼Ð¾Ð¶ÐµÑÐµ ÑÐ¾Ð·Ð´Ð°Ð²Ð°ÑÑ Ð½Ð¾Ð²ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ, Ð¿Ð¾ÐºÐ° Ð½Ðµ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð´ÐµÐ¼Ð¾Ð½ Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ. Ð¢ÐµÐºÑÑÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÑÐ°Ð½ÑÑÑÑ Ð°ÐºÑÐ¸Ð²Ð½ÑÐ¼Ð¸.",
    daemonStoppedTitle: "ÐÐµÐ¼Ð¾Ð½ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½",
    stopDaemonFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð´ÐµÐ¼Ð¾Ð½. ÐÐ¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾, Ð¾Ð½ Ð½Ðµ Ð·Ð°Ð¿ÑÑÐµÐ½.",
    renameTitle: "ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
    renameDescription:
      "ÐÐ°Ð¹ÑÐµ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ Ð¸Ð¼Ñ. ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ hostname Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
      renamePlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¼Ð°ÑÐ¸Ð½Ñ",
      renamedSuccess: "ÐÐ°ÑÐ¸Ð½Ð° ÑÑÐ¿ÐµÑÐ½Ð¾ Ð¿ÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°Ð½Ð°",
      renameFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
      actions: {
        removeMachine: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
        removeMachineSubtitle:
          "ÐÑÐ·ÑÐ²Ð°ÐµÑ Ð´Ð¾ÑÑÑÐ¿ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸ ÑÐ´Ð°Ð»ÑÐµÑ ÐµÑ Ð¸Ð· Ð²Ð°ÑÐµÐ³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.",
        removeMachineConfirmBody:
          "Ð­ÑÐ¾ Ð¾ÑÐ·Ð¾Ð²ÑÑ Ð´Ð¾ÑÑÑÐ¿ Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ (Ð²ÐºÐ»ÑÑÐ°Ñ ÐºÐ»ÑÑÐ¸ Ð´Ð¾ÑÑÑÐ¿Ð° Ð¸ Ð½Ð°Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸Ð·Ð°ÑÐ¸Ð¹). ÐÑ ÑÐ¼Ð¾Ð¶ÐµÑÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð¿Ð¾Ð·Ð¶Ðµ, ÑÐ½Ð¾Ð²Ð° Ð²Ð¾Ð¹Ð´Ñ ÑÐµÑÐµÐ· CLI.",
        removeMachineAlreadyRemoved:
          "Ð­ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° ÑÐ¶Ðµ ÑÐ´Ð°Ð»ÐµÐ½Ð° Ð¸Ð· Ð²Ð°ÑÐµÐ³Ð¾ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.",
      },
      replacementRepair: {
        replaceWithMachine: "ÐÑÐ¼ÐµÑÐ¸ÑÑ ÐºÐ°Ðº Ð·Ð°Ð¼ÐµÐ½ÑÐ½Ð½ÑÑ",
        replaceWithMachineSubtitle: ({ machine }: { machine: string }) =>
          `ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ${machine} ÐºÐ°Ðº Ð·Ð°Ð¼ÐµÐ½Ñ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ.`,
        chooseReplacementSubtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ, ÐºÐ¾ÑÐ¾ÑÐ°Ñ Ð·Ð°Ð¼ÐµÐ½ÑÐµÑ ÑÑÑ.",
        pickerTitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð·Ð°Ð¼ÐµÐ½ÑÑÑÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
        pickerCandidatesTitle: "ÐÐ¾Ð´ÑÐ¾Ð´ÑÑÐ¸Ðµ Ð¼Ð°ÑÐ¸Ð½Ñ",
        confirmTitle: "ÐÑÐ¼ÐµÑÐ¸ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ ÐºÐ°Ðº Ð·Ð°Ð¼ÐµÐ½ÑÐ½Ð½ÑÑ?",
        confirmBody: ({ machine }: { machine: string }) =>
          `ÐÑÐ´ÑÑÐ¸Ðµ Ð·Ð°Ð¿ÑÑÐºÐ¸ Ð¸ ÑÑÐ°ÑÑÐµ ÑÐµÑÑÐ¸Ð¸ ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ñ Ð±ÑÐ´ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ${machine}.`,
        confirmAction: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ",
        undo: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð·Ð°Ð¼ÐµÐ½Ñ",
        undoSubtitle: ({ machine }: { machine: string }) =>
          `Ð­ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° ÑÐµÐ¹ÑÐ°Ñ Ð·Ð°Ð¼ÐµÐ½ÐµÐ½Ð° Ð½Ð° ${machine}.`,
        undoConfirmTitle: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð·Ð°Ð¼ÐµÐ½Ñ Ð¼Ð°ÑÐ¸Ð½Ñ?",
        undoConfirmBody:
          "Ð­ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° ÑÐ½Ð¾Ð²Ð° Ð¿Ð¾ÑÐ²Ð¸ÑÑÑ ÐºÐ°Ðº ÑÐµÐ»Ñ Ð·Ð°Ð¿ÑÑÐºÐ°, ÐµÑÐ»Ð¸ Ð¾Ð½Ð° Ð´Ð¾ÑÑÑÐ¿Ð½Ð°.",
        undoAction: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ",
        error: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð·Ð°Ð¼ÐµÐ½Ñ Ð¼Ð°ÑÐ¸Ð½Ñ.",
      },
      lastKnownPid: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ Ð¸Ð·Ð²ÐµÑÑÐ½ÑÐ¹ PID",
      lastKnownHttpPort: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ð¹ Ð¸Ð·Ð²ÐµÑÑÐ½ÑÐ¹ HTTP Ð¿Ð¾ÑÑ",
      startedAt: "ÐÐ°Ð¿ÑÑÐµÐ½ Ð²",
      cliVersion: "ÐÐµÑÑÐ¸Ñ CLI",
    daemonStateVersion: "ÐÐµÑÑÐ¸Ñ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ daemon",
    activeSessions: ({ count }: { count: number }) =>
      `ÐÐºÑÐ¸Ð²Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ (${count})`,
    machineGroup: "ÐÐ°ÑÐ¸Ð½Ð°",
    host: "Ð¥Ð¾ÑÑ",
    machineId: "ID Ð¼Ð°ÑÐ¸Ð½Ñ",
    username: "ÐÐ¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ",
    homeDirectory: "ÐÐ¾Ð¼Ð°ÑÐ½Ð¸Ð¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³",
    platform: "ÐÐ»Ð°ÑÑÐ¾ÑÐ¼Ð°",
    architecture: "ÐÑÑÐ¸ÑÐµÐºÑÑÑÐ°",
    lastSeen: "ÐÐ¾ÑÐ»ÐµÐ´Ð½ÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
    never: "ÐÐ¸ÐºÐ¾Ð³Ð´Ð°",
    metadataVersion: "ÐÐµÑÑÐ¸Ñ Ð¼ÐµÑÐ°Ð´Ð°Ð½Ð½ÑÑ",
    detectedClis: "ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð½ÑÐµ CLI",
    detectedCliDetected: "ÐÐ±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾",
    detectedCliNotDetected: "ÐÐµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¾",
    detectedCliUnknown: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾",
    detectedCliNotSupported: "ÐÐµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ (Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ @happier-dev/cli)",
    untitledSession: "ÐÐµÐ·ÑÐ¼ÑÐ½Ð½Ð°Ñ ÑÐµÑÑÐ¸Ñ",
    back: "ÐÐ°Ð·Ð°Ð´",
    notFound: "ÐÐ°ÑÐ¸Ð½Ð° Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð°",
    unknownMachine: "Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð°Ñ Ð¼Ð°ÑÐ¸Ð½Ð°",
    unknownPath: "Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½ÑÐ¹ Ð¿ÑÑÑ",
    previousSessionsTitle: "ÐÑÐµÐ´ÑÐ´ÑÑÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸ (Ð´Ð¾ 5 Ð¿Ð¾ÑÐ»ÐµÐ´Ð½Ð¸Ñ)",
    tmux: {
      overrideTitle: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
      overrideEnabledSubtitle: "Ð­ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÐ²Ð¾Ð¹ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð´Ð»Ñ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ð¹.",
      overrideDisabledSubtitle: "ÐÐ¾Ð²ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð½Ð°ÑÐ»ÐµÐ´ÑÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð» Ð°ÐºÐºÐ°ÑÐ½ÑÐ°.",
      notDetectedSubtitle: "tmux Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      notDetectedMessage:
        "tmux Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÐµ tmux Ð¸ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½Ð¸Ðµ.",
    },
    windows: {
      title: "Windows",
      remoteSessionConsoleTitle: "ÐÐ¾ÐºÐ°Ð·ÑÐ²Ð°ÑÑ ÐºÐ¾Ð½ÑÐ¾Ð»Ñ Ð´Ð»Ñ ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÑ ÑÐµÑÑÐ¸Ð¹",
      remoteSessionConsoleVisibleSubtitle:
        "Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð¾ÑÐºÑÑÐ²Ð°ÑÑÑÑ Ð² Ð²Ð¸Ð´Ð¸Ð¼Ð¾Ð¼ Ð¾ÐºÐ½Ðµ ÐºÐ¾Ð½ÑÐ¾Ð»Ð¸ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      remoteSessionConsoleHiddenSubtitle:
        "Ð£Ð´Ð°Ð»ÑÐ½Ð½ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑÑÑ ÑÐºÑÑÑÐ¾, ÑÑÐ¾Ð±Ñ Ð¸Ð·Ð±ÐµÐ¶Ð°ÑÑ Ð¼ÐµÑÑÐ°Ð½Ð¸Ñ/Ð¾ÑÐºÑÑÑÐ¸Ñ Ð¾ÐºÐ¾Ð½.",
      remoteSessionConsoleUpdateFailed:
        "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÑ ÐºÐ¾Ð½ÑÐ¾Ð»Ð¸ Ð´Ð»Ñ Windows-ÑÐµÑÑÐ¸Ð¹.",
      remoteSessionModeTitle: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
      remoteSessionModeOverrideTitle: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»Ð¸ÑÑ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼ Windows-ÑÐµÑÑÐ¸Ð¸",
      remoteSessionModeOverrideEnabledSubtitle:
        "Ð­ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÑÐ¾Ð±ÑÑÐ²ÐµÐ½Ð½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼ ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Windows.",
      remoteSessionModeOverrideDisabledSubtitle:
        "Ð­ÑÐ° Ð¼Ð°ÑÐ¸Ð½Ð° Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ Ð²Ð°Ñ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼ ÑÐ´Ð°Ð»ÑÐ½Ð½Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸ Windows.",
      windowsTerminalUnavailableSuffix: "Windows Terminal Ð½Ðµ Ð¾Ð±Ð½Ð°ÑÑÐ¶ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
    },
  },

  message: {
    provenanceFrom: ({ source }: { source: string }) => `ÐÑ ${source}`,
    provenanceSession: 'Ð¡ÐµÑÑÐ¸Ñ',
    sessionReferenceUnavailable: "Ð¡ÐµÑÑÐ¸Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°",
    sessionReferenceOpen: ({ name }: { name: string }) => `ÐÑÐºÑÑÑÑ ÑÐµÑÑÐ¸Ñ ${name}`,
    switchedToMode: ({ mode }: { mode: string }) =>
      `ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¾ Ð² ÑÐµÐ¶Ð¸Ð¼ ${mode}`,
    discarded: "ÐÑÐ±ÑÐ¾ÑÐµÐ½Ð¾",
    readAloudA11y: "ÐÑÐ¾ÑÐ¸ÑÐ°ÑÑ Ð²ÑÐ»ÑÑ",
    stopReadAloudA11y: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÑÐµÐ½Ð¸Ðµ Ð²ÑÐ»ÑÑ",
    readAloudFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¾ÑÐ¸ÑÐ°ÑÑ ÑÑÐ¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ Ð²ÑÐ»ÑÑ. ÐÑÐ¾Ð²ÐµÑÑÑÐµ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð³Ð¾Ð»Ð¾ÑÐ°.",
    recoveredHistory: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð½Ð°Ñ Ð¸ÑÑÐ¾ÑÐ¸Ñ",
    unknownEvent: "ÐÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾Ðµ ÑÐ¾Ð±ÑÑÐ¸Ðµ",
    contextCompactionStarted: "Ð¡Ð¶Ð°ÑÐ¸Ðµ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ°...",
    contextCompactionCompleted: "ÐÐ¾Ð½ÑÐµÐºÑÑ ÑÐ¶Ð°Ñ",
    contextCompactionFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¶Ð°ÑÑ ÐºÐ¾Ð½ÑÐµÐºÑÑ",
    contextCompactionCancelled: "Ð¡Ð¶Ð°ÑÐ¸Ðµ ÐºÐ¾Ð½ÑÐµÐºÑÑÐ° Ð¾ÑÐ¼ÐµÐ½ÐµÐ½Ð¾",
    contextCompactionPaused: "ÐÐ¾Ð½ÑÐµÐºÑÑ ÑÐ¶Ð°Ñ; Ð¾ÑÐ¿ÑÐ°Ð²ÑÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ",
    usageLimitUntil: ({ time }: { time: string }) =>
      `ÐÐ¸Ð¼Ð¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð´Ð¾ÑÑÐ¸Ð³Ð½ÑÑ Ð´Ð¾ ${time}`,
    connectedServiceDirectAccountSwitch: ({ provider, from, to }: { provider: string; from: string; to: string }) =>
      `ÐÐºÐºÐ°ÑÐ½Ñ ${provider} Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½ Ñ ${from} Ð½Ð° ${to}`,
    connectedServiceGroupAccountSwitch: ({ provider, group, from, to }: { provider: string; group: string; from: string; to: string }) =>
      `ÐÑÑÐ¿Ð¿Ð° ${group} Ð´Ð»Ñ ${provider} Ð¿ÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð° Ñ ${from} Ð½Ð° ${to}`,
    providerQuotaWait: ({ time }: { time: string }) =>
      `ÐÐ¶Ð¸Ð´Ð°Ð½Ð¸Ðµ ÑÐ±ÑÐ¾ÑÐ° ÐºÐ²Ð¾ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð² ${time}`,
    providerQuotaRecovered: "ÐÐ²Ð¾ÑÐ° Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°",
    connectedServiceSwitchDeferred: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð¾ Ð´Ð¾ Ð³ÑÐ°Ð½Ð¸ÑÑ ÑÐ¾Ð´Ð°",
    connectedServiceSwitchDeferredIdle: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¾ÑÐ»Ð¾Ð¶ÐµÐ½Ð¾ Ð´Ð¾ Ð¿ÑÐ¾ÑÑÐ¾Ñ ÑÐµÑÑÐ¸Ð¸",
    connectedServiceSwitchDeferralCompleted: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð³Ð¾ÑÐ¾Ð²Ð¾",
    connectedServiceSwitchDeferralCancelled: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð¾ÑÐ¼ÐµÐ½ÐµÐ½Ð¾",
    connectedServiceSwitchDeferralSuperseded: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð·Ð°Ð¼ÐµÐ½ÐµÐ½Ð¾ Ð±Ð¾Ð»ÐµÐµ Ð½Ð¾Ð²ÑÐ¼",
    providerStateSharingDegraded: "Ð¡Ð¾Ð²Ð¼ÐµÑÑÐ½Ð¾Ðµ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ ÑÐ¾ÑÑÐ¾ÑÐ½Ð¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¾ ÑÐ°ÑÑÐ¸ÑÐ½Ð¾",
    connectedServiceRuntimeAuthRecoveryRecovered: "ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð²Ð¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð°",
    connectedServiceRuntimeAuthRecoveryCancelled: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¾ÑÐ¼ÐµÐ½ÐµÐ½Ð¾",
        connectedServiceRuntimeAuthRecoveryStopped: "ÐÐ¾ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾; Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸Ñ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¾Ð² Ð½Ðµ Ð±ÑÐ´ÐµÑ",
    runtimeConfigOutcomeAppliesBeforeNextMessage: "ÐÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑÑ Ð¿ÐµÑÐµÐ´ Ð²Ð°ÑÐ¸Ð¼ ÑÐ»ÐµÐ´ÑÑÑÐ¸Ð¼ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸ÐµÐ¼",
    runtimeConfigOutcomeQueuedUntilReady: "Ð Ð¾ÑÐµÑÐµÐ´Ð¸ Ð´Ð¾ Ð³Ð¾ÑÐ¾Ð²Ð½Ð¾ÑÑÐ¸",
    runtimeConfigOutcomeAlreadySet: "Ð£Ð¶Ðµ ÑÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½Ð¾",
    runtimeConfigOutcomeSessionMode: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐµÑÑÐ¸Ð¸",
    runtimeConfigOutcomeKeyModel: "ÐÐ¾Ð´ÐµÐ»Ñ",
    runtimeConfigOutcomeKeyFallbackModel: "Ð ÐµÐ·ÐµÑÐ²Ð½Ð°Ñ Ð¼Ð¾Ð´ÐµÐ»Ñ",
    runtimeConfigOutcomeKeyPermissionMode: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹",
    runtimeConfigOutcomeKeyReasoningEffort: "Ð£ÑÐ¾Ð²ÐµÐ½Ñ ÑÐ°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ð¹",
    runtimeConfigOutcomeKeyMaxThinkingTokens: "ÐÑÐ´Ð¶ÐµÑ ÑÐ°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ð¹",
    runtimeConfigOutcomeKeyLaunchOption: "ÐÐ°ÑÐ°Ð¼ÐµÑÑ Ð·Ð°Ð¿ÑÑÐºÐ°",
    runtimeConfigOutcomeRequiresRestart: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÐº",
    runtimeConfigOutcomeRequiresInteractiveControl: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ",
    runtimeConfigOutcomeUnsupported: "ÐÐµ Ð¿Ð¾Ð´Ð´ÐµÑÐ¶Ð¸Ð²Ð°ÐµÑÑÑ",
    runtimeConfigOutcomeFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¿ÑÐ¸Ð¼ÐµÐ½Ð¸ÑÑ",
    unknownTime: "Ð½ÐµÐ¸Ð·Ð²ÐµÑÑÐ½Ð¾Ðµ Ð²ÑÐµÐ¼Ñ",
  },

  chatFooter: {
    permissionsTerminalOnly:
      "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶Ð°ÑÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð² ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»Ðµ. Ð¡Ð±ÑÐ¾ÑÑÑÐµ Ð¸Ñ Ð¸Ð»Ð¸ Ð¾ÑÐ¿ÑÐ°Ð²ÑÑÐµ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ðµ, ÑÑÐ¾Ð±Ñ ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð¸Ð· Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ.",
    sessionRunningLocally:
      "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð·Ð°Ð¿ÑÑÐµÐ½Ð° Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾ Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ. ÐÑ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¿ÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼, ÑÑÐ¾Ð±Ñ ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ Ð¸Ð· Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ.",
    sessionRunningLocallyAndRemotely:
      "Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð»Ð¾ÐºÐ°Ð»ÑÐ½Ð¾ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½Ð° Ð¸ Ð¿Ð¾-Ð¿ÑÐµÐ¶Ð½ÐµÐ¼Ñ ÑÐ¿ÑÐ°Ð²Ð»ÑÐµÑÑÑ Ð¸Ð· Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ.",
    switchingToRemote: "ÐÐµÑÐµÐºÐ»ÑÑÐµÐ½Ð¸Ðµ Ð² ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐ¹ ÑÐµÐ¶Ð¸Ð¼â¦",
    switchToRemote: "ÐÐµÑÐµÐºÐ»ÑÑÐ¸ÑÑÑÑ Ð½Ð° ÑÐ´Ð°Ð»ÑÐ½Ð½ÑÐ¹",
    detachLocalTerminal: "ÐÑÑÐ¾ÐµÐ´Ð¸Ð½Ð¸ÑÑ ÑÐµÑÐ¼Ð¸Ð½Ð°Ð»",
    directSessionTakeoverAvailable:
      "Ð­ÑÐ° Ð¿ÑÑÐ¼Ð°Ñ ÑÐµÑÑÐ¸Ñ Ð´Ð¾ÑÑÑÐ¿Ð½Ð° Ð½Ð° Ð²Ð°ÑÐµÐ¹ Ð¼Ð°ÑÐ¸Ð½Ðµ. ÐÐ¾Ð·ÑÐ¼Ð¸ÑÐµ ÐµÑ Ð¿Ð¾Ð´ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð² Happier, ÑÑÐ¾Ð±Ñ ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑ ÐµÑ Ð·Ð´ÐµÑÑ.",
    directSessionMachineOffline:
      "Ð­ÑÐ° Ð¿ÑÑÐ¼Ð°Ñ ÑÐµÑÑÐ¸Ñ ÑÐµÐ¹ÑÐ°Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð°, Ð¿Ð¾ÑÐ¾Ð¼Ñ ÑÑÐ¾ Ð¼Ð°ÑÐ¸Ð½Ð° Ð¾ÑÐ»Ð°Ð¹Ð½.",
    switchingToDirectTakeover: "ÐÐµÑÑÐ¼ ÑÑÑ Ð¿ÑÑÐ¼ÑÑ ÑÐµÑÑÐ¸Ñ Ð¿Ð¾Ð´ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñâ¦",
    switchingToPersistedTakeover: "ÐÐµÑÑÐ¼ ÑÐµÑÑÐ¸Ñ Ð¿Ð¾Ð´ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð¸ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÑÐµÐ¼ ÐµÑâ¦",
    takeOverDirect: "ÐÐ·ÑÑÑ Ð¿Ð¾Ð´ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ",
    takeOverPersist: "ÐÐ·ÑÑÑ Ð¿Ð¾Ð´ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð¸ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
    directImportPreparing: "ÐÐ¾Ð´Ð³Ð¾ÑÐ¾Ð²ÐºÐ° Ð¸Ð¼Ð¿Ð¾ÑÑÐ°â¦",
    directImportReading: "Ð§ÑÐµÐ½Ð¸Ðµ Ð¸ÑÑÐ¾ÑÐ¸Ð¸â¦",
    directImportImporting: "ÐÐ¼Ð¿Ð¾ÑÑ Ð¸ÑÑÐ¾ÑÐ¸Ð¸â¦",
    directImportStarting: "ÐÐ°Ð¿ÑÑÐº ÑÐµÑÑÐ¸Ð¸â¦",
    directImportConverting: "ÐÐ°Ð²ÐµÑÑÐµÐ½Ð¸Ðµ Ð¿ÐµÑÐµÐ´Ð°ÑÐ¸ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ñâ¦",
    directImportCancelling: "ÐÑÑÐ°Ð½Ð¾Ð²ÐºÐ° Ð¸Ð¼Ð¿Ð¾ÑÑÐ°â¦",
    directImportCancelled: "ÐÐ¼Ð¿Ð¾ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð»ÐµÐ½. ÐÑÑÐ¾ÑÐ¸Ñ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð°; Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ.",
    directImportFailed: "ÐÐ¼Ð¿Ð¾ÑÑ Ð½Ðµ ÑÐ´Ð°Ð»ÑÑ. ÐÑÑÐ¾ÑÐ¸Ñ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð°; Ð¼Ð¾Ð¶Ð½Ð¾ Ð¿Ð¾Ð²ÑÐ¾ÑÐ¸ÑÑ.",
    directImportStatusUnavailable: "Ð¥Ð¾Ð´ Ð¸Ð¼Ð¿Ð¾ÑÑÐ° Ð½ÐµÐ´Ð¾ÑÑÑÐ¿ÐµÐ½. ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµÑÑ Ð·Ð°Ð½Ð¾Ð²Ð¾ Ð¸Ð»Ð¸ Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ ÐµÑÑ ÑÐ°Ð·.",
    directImportRequiresDaemonUpgrade: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Happier Ð½Ð° ÑÑÐ¾Ð¼ ÐºÐ¾Ð¼Ð¿ÑÑÑÐµÑÐµ Ð´Ð»Ñ Ð¸Ð¼Ð¿Ð¾ÑÑÐ° Ñ Ð¾ÑÐ¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸ÐµÐ¼ ÑÐ¾Ð´Ð° Ð¸ Ð¾ÑÑÐ°Ð½Ð¾Ð²ÐºÐ¾Ð¹.",
    directImportStop: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸Ð¼Ð¿Ð¾ÑÑ",
    directImportCount: ({ count }: { count: number }) => `ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹: ${count}`,
    directImportCountWithTotal: ({ count, total }: { count: number; total: number }) => `ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð¾ ÑÐ¾Ð¾Ð±ÑÐµÐ½Ð¸Ð¹: ${count} Ð¸Ð· ${total}`,
    directTakeoverDialogTitle: "ÐÑÐ¾Ð´Ð¾Ð»Ð¶Ð¸ÑÑ ÑÑÑ Ð¿ÑÑÐ¼ÑÑ ÑÐµÑÑÐ¸Ñ Ð² Happier?",
    directTakeoverDialogBody: "ÐÑÐ±ÐµÑÐ¸ÑÐµ, ÐºÐ°Ðº Happier Ð´Ð¾Ð»Ð¶ÐµÐ½ Ð²Ð·ÑÑÑ ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ. ÐÑÑÐ¼Ð¾Ð¹ ÑÐµÐ¶Ð¸Ð¼ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°ÐµÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°. ÐÐ¼Ð¿Ð¾ÑÑ Ð¿ÐµÑÐµÐ½Ð¾ÑÐ¸Ñ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ Ð² Happier.",
    directTakeoverDialogDirectTitle: "ÐÐ·ÑÑÑ Ð¿Ð¾Ð´ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ",
    directTakeoverDialogDirectBody: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸ÐµÐ¹ Ð² Happier Ð±ÐµÐ· Ð¸Ð¼Ð¿Ð¾ÑÑÐ° ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ Ð² Happier.",
    directTakeoverDialogPersistTitle: "ÐÐ·ÑÑÑ Ð¿Ð¾Ð´ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ Ð¸ Ð¸Ð¼Ð¿Ð¾ÑÑÐ¸ÑÐ¾Ð²Ð°ÑÑ",
    directTakeoverDialogPersistBody: "ÐÐ¼Ð¿Ð¾ÑÑÐ¸ÑÑÐ¹ÑÐµ ÑÑÐµÐ½Ð¾Ð³ÑÐ°Ð¼Ð¼Ñ Ð² Happier Ð¸ Ð¿ÑÐ¾Ð´Ð¾Ð»Ð¶Ð°Ð¹ÑÐµ Ñ Ð¿Ð¾Ð»Ð½ÑÐ¼ Ð½Ð°Ð±Ð¾ÑÐ¾Ð¼ Ð²Ð¾Ð·Ð¼Ð¾Ð¶Ð½Ð¾ÑÑÐµÐ¹ ÑÐµÐ°Ð½ÑÐ° Happier.",
    directTakeoverDialogForceStopTitle: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð¿Ð¾Ð¿ÑÐ¾Ð±Ð¾Ð²Ð°ÑÑ Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿ÑÐ¾ÑÐµÑÑ",
    directTakeoverDialogForceStopBody: "Happier Ð¾Ð±Ð½Ð°ÑÑÐ¶Ð¸Ð» Ð´Ð¾Ð²ÐµÑÐµÐ½Ð½ÑÐ¹ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿ÑÐ¾ÑÐµÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸. ÐÐºÐ»ÑÑÐ¸ÑÐµ ÑÑÐ¾, ÐµÑÐ»Ð¸ ÑÐ¾ÑÐ¸ÑÐµ, ÑÑÐ¾Ð±Ñ Happier Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸Ð» ÐµÐ³Ð¾ Ð¿ÐµÑÐµÐ´ Ð·Ð°ÑÐ²Ð°ÑÐ¾Ð¼.",
    directTakeoverForceStopConfirmTitle: "Ð¡Ð½Ð°ÑÐ°Ð»Ð° Ð¾ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿ÑÐ¾ÑÐµÑÑ?",
    directTakeoverForceStopConfirmBody: "Happier Ð¾Ð±Ð½Ð°ÑÑÐ¶Ð¸Ð» Ð´Ð¾Ð²ÐµÑÐµÐ½Ð½ÑÐ¹ Ð»Ð¾ÐºÐ°Ð»ÑÐ½ÑÐ¹ Ð¿ÑÐ¾ÑÐµÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿ÑÑÐ¼Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸. ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÐµÐ³Ð¾ Ð¿ÐµÑÐµÐ´ Ð·Ð°ÑÐ²Ð°ÑÐ¾Ð¼ Ð·Ð´ÐµÑÑ?",
    directTakeoverForceStopConfirmAction: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸ Ð²Ð·ÑÑÑ Ð¿Ð¾Ð´ ÐºÐ¾Ð½ÑÑÐ¾Ð»Ñ",
  },

    codex: {
      // Codex permission dialog buttons
      permissions: {
        yesAlwaysAllowCommand: "ÐÐ°, ÑÐ°Ð·ÑÐµÑÐ¸ÑÑ Ð³Ð»Ð¾Ð±Ð°Ð»ÑÐ½Ð¾",
        yesForSession: "ÐÐ°, Ð¸ Ð½Ðµ ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        stop: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
        stopAndExplain: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ Ð¸ Ð¾Ð±ÑÑÑÐ½Ð¸ÑÑ, ÑÑÐ¾ Ð´ÐµÐ»Ð°ÑÑ",
      },
    },

    claude: {
      // Claude permission dialog buttons
      permissions: {
        yesAllowAllEdits: "ÐÐ°, ÑÐ°Ð·ÑÐµÑÐ¸ÑÑ Ð²ÑÐµ Ð¿ÑÐ°Ð²ÐºÐ¸ Ð² ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        yesForTool: "ÐÐ°, Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¸Ð½ÑÑÑÑÐ¼ÐµÐ½ÑÐ°",
        yesForCommandPrefix:
          "ÐÐ°, Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐµÑÐ¸ÐºÑÐ° ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
        yesForSubcommand: "ÐÐ°, Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ ÑÐ¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ Ð¿Ð¾Ð´ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ",
        yesForCommandName: "ÐÐ°, ÑÐ°Ð·ÑÐµÑÐ°ÑÑ Ð²ÑÐµ ÑÐ¾Ð²Ð¿Ð°Ð´Ð°ÑÑÐ¸Ðµ ÐºÐ¾Ð¼Ð°Ð½Ð´Ñ Ð² ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
        stop: "ÐÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ",
        noTellClaude: "ÐÐµÑ, Ð´Ð°ÑÑ Ð¾Ð±ÑÐ°ÑÐ½ÑÑ ÑÐ²ÑÐ·Ñ",
      },
    },

  settingsLanguage: {
    // Language settings screen
    title: "Ð¯Ð·ÑÐº",
    description:
      "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÑÐ¸ÑÐµÐ»ÑÐ½ÑÐ¹ ÑÐ·ÑÐº Ð¸Ð½ÑÐµÑÑÐµÐ¹ÑÐ° Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ. ÐÐ°ÑÑÑÐ¾Ð¹ÐºÐ¸ ÑÐ¸Ð½ÑÑÐ¾Ð½Ð¸Ð·Ð¸ÑÑÑÑÑÑ Ð½Ð° Ð²ÑÐµÑ Ð²Ð°ÑÐ¸Ñ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°Ñ.",
    currentLanguage: "Ð¢ÐµÐºÑÑÐ¸Ð¹ ÑÐ·ÑÐº",
    automatic: "ÐÐ²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸",
    automaticSubtitle: "ÐÐ¿ÑÐµÐ´ÐµÐ»ÑÑÑ Ð¿Ð¾ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ°Ð¼ ÑÑÑÑÐ¾Ð¹ÑÑÐ²Ð°",
    needsRestart: "Ð¯Ð·ÑÐº Ð¸Ð·Ð¼ÐµÐ½ÑÐ½",
    needsRestartMessage:
      "ÐÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ðµ Ð½ÑÐ¶Ð½Ð¾ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ Ð´Ð»Ñ Ð¿ÑÐ¸Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ Ð½Ð¾Ð²ÑÑ ÑÐ·ÑÐºÐ¾Ð²ÑÑ Ð½Ð°ÑÑÑÐ¾ÐµÐº.",
    restartNow: "ÐÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÑ",
  },

  textSelection: {
    // Text selection screen
    selectText: "ÐÑÐ´ÐµÐ»Ð¸ÑÑ Ð´Ð¸Ð°Ð¿Ð°Ð·Ð¾Ð½ ÑÐµÐºÑÑÐ°",
    title: "ÐÑÐ´ÐµÐ»Ð¸ÑÑ ÑÐµÐºÑÑ",
    noTextProvided: "Ð¢ÐµÐºÑÑ Ð½Ðµ Ð¿ÑÐµÐ´Ð¾ÑÑÐ°Ð²Ð»ÐµÐ½",
    textNotFound: "Ð¢ÐµÐºÑÑ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½ Ð¸Ð»Ð¸ ÑÑÑÐ°ÑÐµÐ»",
    textCopied: "Ð¢ÐµÐºÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    failedToCopy: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÑÐµÐºÑÑ Ð² Ð±ÑÑÐµÑ Ð¾Ð±Ð¼ÐµÐ½Ð°",
    noTextToCopy: "ÐÐµÑ ÑÐµÐºÑÑÐ° Ð´Ð»Ñ ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ",
    failedToOpen:
      "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐºÑÑÑÑ Ð²ÑÐ±Ð¾Ñ ÑÐµÐºÑÑÐ°. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
  },

    markdown: {
      // Markdown copy functionality
      codeCopied: "ÐÐ¾Ð´ ÑÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½",
      copyFailed: "ÐÑÐ¸Ð±ÐºÐ° ÐºÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°Ð½Ð¸Ñ",
      mermaidRenderFailed: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾ÑÐ¾Ð±ÑÐ°Ð·Ð¸ÑÑ Ð´Ð¸Ð°Ð³ÑÐ°Ð¼Ð¼Ñ mermaid",
      table: {
          open: "ÐÑÐºÑÑÑÑ ÑÐ°Ð±Ð»Ð¸ÑÑ",
          copyCsv: "ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ°Ðº CSV",
          copyMarkdown: "ÐÐ¾Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ ÐºÐ°Ðº Markdown",
          csvLabel: "CSV",
          viewerTitle: "Ð¢Ð°Ð±Ð»Ð¸ÑÐ°",
      },
      diffLabel: "ÐÐ¸ÑÑ",
      codeLabel: "ÐÐ¾Ð´",

      // Slash menu commands (Lane G)
      slash: {
          heading1: { label: 'ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº 1', description: 'ÐÐ¾Ð»ÑÑÐ¾Ð¹ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº' },
          heading2: { label: 'ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº 2', description: 'Ð¡ÑÐµÐ´Ð½Ð¸Ð¹ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº' },
          heading3: { label: 'ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº 3', description: 'ÐÐ°Ð»ÑÐ¹ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº' },
          bulletList: { label: 'ÐÐ°ÑÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ ÑÐ¿Ð¸ÑÐ¾Ðº', description: 'ÐÐµÑÐ¿Ð¾ÑÑÐ´Ð¾ÑÐµÐ½Ð½ÑÐ¹ ÑÐ¿Ð¸ÑÐ¾Ðº' },
          orderedList: { label: 'ÐÑÐ¼ÐµÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ ÑÐ¿Ð¸ÑÐ¾Ðº', description: 'Ð£Ð¿Ð¾ÑÑÐ´Ð¾ÑÐµÐ½Ð½ÑÐ¹ ÑÐ¿Ð¸ÑÐ¾Ðº' },
          taskList: { label: 'Ð¡Ð¿Ð¸ÑÐ¾Ðº Ð·Ð°Ð´Ð°Ñ', description: 'Ð¡Ð¿Ð¸ÑÐ¾Ðº Ñ ÑÐ»Ð°Ð¶ÐºÐ°Ð¼Ð¸' },
          blockquote: { label: 'Ð¦Ð¸ÑÐ°ÑÐ°', description: 'ÐÐ»Ð¾Ðº ÑÐ¸ÑÐ°ÑÑ' },
          codeBlock: { label: 'ÐÐ»Ð¾Ðº ÐºÐ¾Ð´Ð°', description: 'ÐÐ»Ð¾Ðº ÐºÐ¾Ð´Ð°' },
          horizontalRule: { label: 'Ð Ð°Ð·Ð´ÐµÐ»Ð¸ÑÐµÐ»Ñ', description: 'ÐÐ¾ÑÐ¸Ð·Ð¾Ð½ÑÐ°Ð»ÑÐ½Ð°Ñ Ð»Ð¸Ð½Ð¸Ñ' },
          groups: { headings: 'ÐÐ°Ð³Ð¾Ð»Ð¾Ð²ÐºÐ¸', lists: 'Ð¡Ð¿Ð¸ÑÐºÐ¸', blocks: 'ÐÐ»Ð¾ÐºÐ¸' },
      },

      // Link bubble (Lane H)
      linkBubble: {
          open: 'ÐÑÐºÑÑÑÑ',
          edit: 'ÐÐ·Ð¼ÐµÐ½Ð¸ÑÑ',
          unlink: 'Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÑÐ»ÐºÑ',
          cancel: 'ÐÑÐ¼ÐµÐ½Ð°',
          save: 'Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ',
          inputPlaceholder: 'ÐÑÑÐ°Ð²ÑÑÐµ Ð¸Ð»Ð¸ Ð²Ð²ÐµÐ´Ð¸ÑÐµ ÑÑÑÐ»ÐºÑâ¦',
      },
    },

    // Accessibility labels for the rich markdown editor formatting toolbar.
    markdownEditorToolbar: {
      bold: "ÐÐ¾Ð»ÑÐ¶Ð¸ÑÐ½ÑÐ¹",
      italic: "ÐÑÑÑÐ¸Ð²",
      strikethrough: "ÐÐ°ÑÑÑÐºÐ½ÑÑÑÐ¹",
      code: "ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹ ÐºÐ¾Ð´",
      heading1: "ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº 1",
      heading2: "ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº 2",
      heading3: "ÐÐ°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº 3",
      bulletList: "ÐÐ°ÑÐºÐ¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ ÑÐ¿Ð¸ÑÐ¾Ðº",
      orderedList: "ÐÑÐ¼ÐµÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ ÑÐ¿Ð¸ÑÐ¾Ðº",
      taskList: "Ð¡Ð¿Ð¸ÑÐ¾Ðº Ð·Ð°Ð´Ð°Ñ",
      blockquote: "Ð¦Ð¸ÑÐ°ÑÐ°",
      codeBlock: "ÐÐ»Ð¾Ðº ÐºÐ¾Ð´Ð°",
      horizontalRule: "Ð Ð°Ð·Ð´ÐµÐ»Ð¸ÑÐµÐ»Ñ",
      openLink: "ÐÑÐºÑÑÑÑ ÑÑÑÐ»ÐºÑ",
      unlink: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÑÑÐ»ÐºÑ",
    },

    artifacts: {
    // Artifacts feature
    title: "ÐÑÑÐµÑÐ°ÐºÑÑ",
    countSingular: "1 Ð°ÑÑÐµÑÐ°ÐºÑ",
    countPlural: ({ count }: { count: number }) => {
      const n = Math.abs(count);
      const n10 = n % 10;
      const n100 = n % 100;

      if (n10 === 1 && n100 !== 11) {
        return `${count} Ð°ÑÑÐµÑÐ°ÐºÑ`;
      }
      if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) {
        return `${count} Ð°ÑÑÐµÑÐ°ÐºÑÐ°`;
      }
      return `${count} Ð°ÑÑÐµÑÐ°ÐºÑÐ¾Ð²`;
    },
    empty: "ÐÑÑÐµÑÐ°ÐºÑÐ¾Ð² Ð¿Ð¾ÐºÐ° Ð½ÐµÑ",
    emptyDescription: "Ð¡Ð¾Ð·Ð´Ð°Ð¹ÑÐµ Ð¿ÐµÑÐ²ÑÐ¹ Ð°ÑÑÐµÑÐ°ÐºÑ, ÑÑÐ¾Ð±Ñ Ð½Ð°ÑÐ°ÑÑ",
    new: "ÐÐ¾Ð²ÑÐ¹ Ð°ÑÑÐµÑÐ°ÐºÑ",
    edit: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð°ÑÑÐµÑÐ°ÐºÑ",
    delete: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
    updateError:
      "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð¾Ð±Ð½Ð¾Ð²Ð¸ÑÑ Ð°ÑÑÐµÑÐ°ÐºÑ. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÐµÑÐµ ÑÐ°Ð·.",
    deleteError: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð°ÑÑÐµÑÐ°ÐºÑ. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    notFound: "ÐÑÑÐµÑÐ°ÐºÑ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
    discardChanges: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ?",
    discardChangesDescription:
      "Ð£ Ð²Ð°Ñ ÐµÑÑÑ Ð½ÐµÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð½ÑÐµ Ð¸Ð·Ð¼ÐµÐ½ÐµÐ½Ð¸Ñ. ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ Ð¸Ñ Ð¾ÑÐ¼ÐµÐ½Ð¸ÑÑ?",
    deleteConfirm: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð°ÑÑÐµÑÐ°ÐºÑ?",
    deleteConfirmDescription: "Ð­ÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð½ÐµÐ»ÑÐ·Ñ Ð¾ÑÐ¼ÐµÐ½Ð¸ÑÑ",
    noContent: "ÐÐµÑ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ð³Ð¾",
    untitled: "ÐÐµÐ· Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ñ",
    titleLabel: "ÐÐÐÐÐÐÐÐÐ",
    titlePlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº Ð´Ð»Ñ Ð²Ð°ÑÐµÐ³Ð¾ Ð°ÑÑÐµÑÐ°ÐºÑÐ°",
    bodyLabel: "Ð¡ÐÐÐÐ ÐÐÐÐÐ",
    bodyPlaceholder: "ÐÐ°Ð¿Ð¸ÑÐ¸ÑÐµ Ð²Ð°Ñ ÐºÐ¾Ð½ÑÐµÐ½Ñ Ð·Ð´ÐµÑÑ...",
    emptyFieldsError: "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð²Ð²ÐµÐ´Ð¸ÑÐµ Ð·Ð°Ð³Ð¾Ð»Ð¾Ð²Ð¾Ðº Ð¸Ð»Ð¸ ÑÐ¾Ð´ÐµÑÐ¶Ð¸Ð¼Ð¾Ðµ",
    createError: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð°ÑÑÐµÑÐ°ÐºÑ. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°.",
    save: "Ð¡Ð¾ÑÑÐ°Ð½Ð¸ÑÑ",
    saving: "Ð¡Ð¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ðµ...",
    loading: "ÐÐ°Ð³ÑÑÐ·ÐºÐ° Ð°ÑÑÐµÑÐ°ÐºÑÐ¾Ð²...",
    error: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð°ÑÑÐµÑÐ°ÐºÑ",
  },

  friends: {
    // Friends feature
    title: "ÐÑÑÐ·ÑÑ",
    manageFriends: "Ð£Ð¿ÑÐ°Ð²Ð»ÑÐ¹ÑÐµ ÑÐ²Ð¾Ð¸Ð¼Ð¸ Ð´ÑÑÐ·ÑÑÐ¼Ð¸ Ð¸ ÑÐ²ÑÐ·ÑÐ¼Ð¸",
    sharedSessions: "ÐÐ±ÑÐ¸Ðµ ÑÐµÑÑÐ¸Ð¸",
    noSharedSessions: "ÐÐ¾ÐºÐ° Ð½ÐµÑ Ð¾Ð±ÑÐ¸Ñ ÑÐµÑÑÐ¸Ð¹",
    searchTitle: "ÐÐ°Ð¹ÑÐ¸ Ð´ÑÑÐ·ÐµÐ¹",
    pendingRequests: "ÐÐ°Ð¿ÑÐ¾ÑÑ Ð² Ð´ÑÑÐ·ÑÑ",
    myFriends: "ÐÐ¾Ð¸ Ð´ÑÑÐ·ÑÑ",
    noFriendsYet: "Ð£ Ð²Ð°Ñ Ð¿Ð¾ÐºÐ° Ð½ÐµÑ Ð´ÑÑÐ·ÐµÐ¹",
    findFriends: "ÐÐ°Ð¹ÑÐ¸ Ð´ÑÑÐ·ÐµÐ¹",
    remove: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
    pendingRequest: "ÐÐ¶Ð¸Ð´Ð°ÐµÑÑÑ",
    sentOn: ({ date }: { date: string }) => `ÐÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½Ð¾ ${date}`,
    accept: "ÐÑÐ¸Ð½ÑÑÑ",
    reject: "ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ",
    addFriend: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² Ð´ÑÑÐ·ÑÑ",
    alreadyFriends: "Ð£Ð¶Ðµ Ð² Ð´ÑÑÐ·ÑÑÑ",
    requestPending: "ÐÐ°Ð¿ÑÐ¾Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½",
    searchInstructions: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð´Ð»Ñ Ð¿Ð¾Ð¸ÑÐºÐ° Ð´ÑÑÐ·ÐµÐ¹",
    searchPlaceholder: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ...",
    searching: "ÐÐ¾Ð¸ÑÐº...",
    userNotFound: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
    noUserFound: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ñ ÑÐ°ÐºÐ¸Ð¼ Ð¸Ð¼ÐµÐ½ÐµÐ¼ Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½",
    checkUsername: "ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð¸ Ð¿Ð¾Ð¿ÑÐ¾Ð±ÑÐ¹ÑÐµ ÑÐ½Ð¾Ð²Ð°",
    howToFind: "ÐÐ°Ðº Ð½Ð°Ð¹ÑÐ¸ Ð´ÑÑÐ·ÐµÐ¹",
    findInstructions:
      "ÐÑÐ¸ÑÐµ Ð´ÑÑÐ·ÐµÐ¹ Ð¿Ð¾ Ð¸Ð¼ÐµÐ½Ð¸ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ. Ð Ð·Ð°Ð²Ð¸ÑÐ¸Ð¼Ð¾ÑÑÐ¸ Ð¾Ñ ÑÐµÑÐ²ÐµÑÐ° Ð²Ð°Ð¼ Ð¼Ð¾Ð¶ÐµÑ Ð¿Ð¾ÑÑÐµÐ±Ð¾Ð²Ð°ÑÑÑÑ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ° Ð¸Ð»Ð¸ Ð²ÑÐ±ÑÐ°ÑÑ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÐÑÑÐ·ÐµÐ¹.",
    emptyTitle: "ÐÐµÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÐ¸ Ð´ÑÑÐ·ÐµÐ¹",
    emptyDescription: "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ Ð´ÑÑÐ·ÐµÐ¹, ÑÑÐ¾Ð±Ñ Ð´ÐµÐ»Ð¸ÑÑÑÑ ÑÐµÑÑÐ¸ÑÐ¼Ð¸ Ð¸ Ð²Ð¸Ð´ÐµÑÑ Ð°ÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ Ð·Ð´ÐµÑÑ.",
    activity: "ÐÐºÑÐ¸Ð²Ð½Ð¾ÑÑÑ",
    requestSent: "ÐÐ°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½!",
    requestAccepted: "ÐÐ°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ Ð¿ÑÐ¸Ð½ÑÑ!",
    requestRejected: "ÐÐ°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ Ð¾ÑÐºÐ»Ð¾Ð½ÑÐ½",
    friendRemoved: "ÐÑÑÐ³ ÑÐ´Ð°Ð»ÑÐ½",
    confirmRemove: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¸Ð· Ð´ÑÑÐ·ÐµÐ¹",
    confirmRemoveMessage: "ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ ÑÐ´Ð°Ð»Ð¸ÑÑ ÑÑÐ¾Ð³Ð¾ Ð´ÑÑÐ³Ð°?",
    cannotAddYourself: "ÐÑ Ð½Ðµ Ð¼Ð¾Ð¶ÐµÑÐµ Ð¾ÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ ÑÐ°Ð¼Ð¾Ð¼Ñ ÑÐµÐ±Ðµ",
    bothMustHaveGithub:
      "ÐÐ±Ð° Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð´Ð¾Ð»Ð¶Ð½Ñ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ÑÑÐµÐ±ÑÐµÐ¼Ð¾Ð³Ð¾ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑÐ°, ÑÑÐ¾Ð±Ñ ÑÑÐ°ÑÑ Ð´ÑÑÐ·ÑÑÐ¼Ð¸",
    status: {
      none: "ÐÐµ Ð¿Ð¾Ð´ÐºÐ»ÑÑÐµÐ½",
      requested: "ÐÐ°Ð¿ÑÐ¾Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½",
      pending: "ÐÐ°Ð¿ÑÐ¾Ñ Ð¾Ð¶Ð¸Ð´Ð°ÐµÑÑÑ",
      friend: "ÐÑÑÐ·ÑÑ",
      rejected: "ÐÑÐºÐ»Ð¾Ð½ÐµÐ½Ð¾",
    },
    acceptRequest: "ÐÑÐ¸Ð½ÑÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ",
    removeFriend: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¸Ð· Ð´ÑÑÐ·ÐµÐ¹",
    removeFriendConfirm: ({ name }: { name: string }) =>
      `ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ ÑÐ´Ð°Ð»Ð¸ÑÑ ${name} Ð¸Ð· Ð´ÑÑÐ·ÐµÐ¹?`,
    requestSentDescription: ({ name }: { name: string }) =>
      `ÐÐ°Ñ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÐµÐ½ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ ${name}`,
    requestFriendship: "ÐÑÐ¿ÑÐ°Ð²Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ",
    cancelRequest: "ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ",
    cancelRequestConfirm: ({ name }: { name: string }) =>
      `ÐÑÐ¼ÐµÐ½Ð¸ÑÑ Ð²Ð°Ñ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ Ðº ${name}?`,
    denyRequest: "ÐÑÐºÐ»Ð¾Ð½Ð¸ÑÑ Ð·Ð°Ð¿ÑÐ¾Ñ",
    nowFriendsWith: ({ name }: { name: string }) =>
      `Ð¢ÐµÐ¿ÐµÑÑ Ð²Ñ Ð´ÑÑÐ·ÑÑ Ñ ${name}`,
    disabled: "ÐÑÑÐ·ÑÑ Ð¾ÑÐºÐ»ÑÑÐµÐ½Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ.",
    username: {
      required: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑÑÑ Ð´ÑÑÐ·ÑÑÐ¼Ð¸.",
      taken: "Ð­ÑÐ¾ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ ÑÐ¶Ðµ Ð·Ð°Ð½ÑÑÐ¾.",
      invalid: "Ð­ÑÐ¾ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð½ÐµÐ´Ð¾Ð¿ÑÑÑÐ¸Ð¼Ð¾.",
      disabled: "ÐÑÑÐ·ÑÑ Ð¿Ð¾ Ð¸Ð¼ÐµÐ½Ð¸ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð½Ðµ Ð²ÐºÐ»ÑÑÐµÐ½Ñ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ.",
      preferredNotAvailable:
        "ÐÐ°ÑÐµ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÐ¼Ð¾Ðµ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ðµ.",
      preferredNotAvailableWithLogin: ({ login }: { login: string }) =>
        `ÐÐ°ÑÐµ Ð¿ÑÐµÐ´Ð¿Ð¾ÑÐ¸ÑÐ°ÐµÐ¼Ð¾Ðµ Ð¸Ð¼Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»Ñ @${login} Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ. ÐÐ¾Ð¶Ð°Ð»ÑÐ¹ÑÑÐ°, Ð²ÑÐ±ÐµÑÐ¸ÑÐµ Ð´ÑÑÐ³Ð¾Ðµ.`,
    },
    githubGate: {
      title: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ GitHub, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑÑÑ Ð´ÑÑÐ·ÑÑÐ¼Ð¸",
      body: "ÐÑÑÐ·ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Ð¸Ð¼ÐµÐ½Ð° Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÐµÐ¹ GitHub Ð´Ð»Ñ Ð¿Ð¾Ð¸ÑÐºÐ° Ð¸ Ð¾Ð±Ð¼ÐµÐ½Ð°.",
      connect: "ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ GitHub",
      notAvailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾?",
      notConfigured: "GitHub OAuth Ð½Ðµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ.",
    },
    providerGate: {
      title: ({ provider }: { provider: string }) =>
        `ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÐµ ${provider}, ÑÑÐ¾Ð±Ñ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑÑÑ Ð´ÑÑÐ·ÑÑÐ¼Ð¸`,
      body: ({ provider }: { provider: string }) =>
        `ÐÑÑÐ·ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑ Ð¸Ð¼ÐµÐ½Ð° Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÐµÐ¹ ${provider} Ð´Ð»Ñ Ð¿Ð¾Ð¸ÑÐºÐ° Ð¸ Ð¾Ð±Ð¼ÐµÐ½Ð°.`,
      connect: ({ provider }: { provider: string }) => `ÐÐ¾Ð´ÐºÐ»ÑÑÐ¸ÑÑ ${provider}`,
      notAvailable: "ÐÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ð¾?",
      notConfigured: ({ provider }: { provider: string }) =>
        `${provider} OAuth Ð½Ðµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½ Ð½Ð° ÑÑÐ¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ.`,
    },
  },

  usage: {
    // Usage panel strings
    today: "Ð¡ÐµÐ³Ð¾Ð´Ð½Ñ",
    last7Days: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ 7 Ð´Ð½ÐµÐ¹",
    last30Days: "ÐÐ¾ÑÐ»ÐµÐ´Ð½Ð¸Ðµ 30 Ð´Ð½ÐµÐ¹",
    totalTokens: "ÐÑÐµÐ³Ð¾ ÑÐ¾ÐºÐµÐ½Ð¾Ð²",
    totalCost: "ÐÐ±ÑÐ°Ñ ÑÑÐ¾Ð¸Ð¼Ð¾ÑÑÑ",
    tokens: "Ð¢Ð¾ÐºÐµÐ½Ñ",
    cost: "Ð¡ÑÐ¾Ð¸Ð¼Ð¾ÑÑÑ",
    usageOverTime: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ Ð²Ð¾ Ð²ÑÐµÐ¼ÐµÐ½Ð¸",
    byModel: "ÐÐ¾ Ð¼Ð¾Ð´ÐµÐ»Ð¸",
    noData: "ÐÐ°Ð½Ð½ÑÐµ Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸ Ð½ÐµÐ´Ð¾ÑÑÑÐ¿Ð½Ñ",
    errors: {
      notAuthenticated: "ÐÐ¾Ð¹Ð´Ð¸ÑÐµ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾ÑÐ¼Ð°ÑÑÐ¸Ð²Ð°ÑÑ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ðµ.",
      failedToLoad: "ÐÐµ ÑÐ´Ð°Ð»Ð¾ÑÑ Ð·Ð°Ð³ÑÑÐ·Ð¸ÑÑ Ð´Ð°Ð½Ð½ÑÐµ Ð¾Ð± Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸.",
    },
  },

  feed: {
    // Feed notifications for friend requests and acceptances
    friendRequestFrom: ({ name }: { name: string }) =>
      `${name} Ð¾ÑÐ¿ÑÐ°Ð²Ð¸Ð» Ð²Ð°Ð¼ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ`,
    friendRequestGeneric: "ÐÐ¾Ð²ÑÐ¹ Ð·Ð°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ",
    friendAccepted: ({ name }: { name: string }) =>
      `ÐÑ ÑÐµÐ¿ÐµÑÑ Ð´ÑÑÐ·ÑÑ Ñ ${name}`,
    friendAcceptedGeneric: "ÐÐ°Ð¿ÑÐ¾Ñ Ð² Ð´ÑÑÐ·ÑÑ Ð¿ÑÐ¸Ð½ÑÑ",
  },

  secrets: {
    addTitle: "ÐÐ¾Ð²ÑÐ¹ ÑÐµÐºÑÐµÑ",
    savedTitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐµ ÑÐµÐºÑÐµÑÑ",
    badgeReady: "Ð¡ÐµÐºÑÐµÑÑ",
    badgeRequired: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ ÑÐµÐºÑÐµÑ",
    missingForProfile: ({ env }: { env: string | null }) =>
      `ÐÐµ ÑÐ²Ð°ÑÐ°ÐµÑ ÑÐµÐºÑÐµÑÐ° (${env ?? "ÑÐµÐºÑÐµÑ"}). ÐÐ°ÑÑÑÐ¾Ð¹ÑÐµ ÐµÐ³Ð¾ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ Ð¸Ð»Ð¸ Ð²ÑÐ±ÐµÑÐ¸ÑÐµ/Ð²Ð²ÐµÐ´Ð¸ÑÐµ ÑÐµÐºÑÐµÑ.`,
    defaultForProfileTitle: "Ð¡ÐµÐºÑÐµÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    defineDefaultForProfileTitle:
      "Ð£ÑÑÐ°Ð½Ð¾Ð²Ð¸ÑÑ ÑÐµÐºÑÐµÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
    addSubtitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ",
    noneTitle: "ÐÐµÑ",
    noneSubtitle:
      "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐ¹ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð¼Ð°ÑÐ¸Ð½Ñ Ð¸Ð»Ð¸ Ð²Ð²ÐµÐ´Ð¸ÑÐµ ÑÐµÐºÑÐµÑ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
    emptyTitle: "ÐÐµÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÑ ÐºÐ»ÑÑÐµÐ¹",
    emptySubtitle:
      "ÐÐ¾Ð±Ð°Ð²ÑÑÐµ ÑÐµÐºÑÐµÑ, ÑÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ð¸ Ñ ÑÑÐµÐ±Ð¾Ð²Ð°Ð½Ð¸ÐµÐ¼ ÑÐµÐºÑÐµÑÐ° Ð±ÐµÐ· Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ.",
    savedHiddenSubtitle: "Ð¡Ð¾ÑÑÐ°Ð½ÑÐ½ (Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ ÑÐºÑÑÑÐ¾)",
    defaultLabel: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    fields: {
      name: "ÐÐ¼Ñ",
      value: "ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ",
    },
    placeholders: {
      nameExample: "Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, Work OpenAI",
      valueExample: "ÑÐº-...",
    },
    validation: {
      nameRequired: "ÐÐ¼Ñ Ð¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾.",
      valueRequired: "ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ Ð¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾.",
    },
    actions: {
      replace: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ",
      replaceValue: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ",
      setDefault: "Ð¡Ð´ÐµÐ»Ð°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      unsetDefault: "Ð£Ð±ÑÐ°ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    },
    prompts: {
      renameTitle: "ÐÐµÑÐµÐ¸Ð¼ÐµÐ½Ð¾Ð²Ð°ÑÑ ÑÐµÐºÑÐµÑ",
      renameDescription: "ÐÐ±Ð½Ð¾Ð²Ð¸ÑÐµ Ð¿Ð¾Ð½ÑÑÐ½Ð¾Ðµ Ð¸Ð¼Ñ Ð´Ð»Ñ ÑÑÐ¾Ð³Ð¾ ÐºÐ»ÑÑÐ°.",
      replaceValueTitle: "ÐÐ°Ð¼ÐµÐ½Ð¸ÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ ÑÐµÐºÑÐµÑÐ°",
      replaceValueDescription:
        "ÐÑÑÐ°Ð²ÑÑÐµ Ð½Ð¾Ð²Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ ÑÐµÐºÑÐµÑÐ°. ÐÐ¾ÑÐ»Ðµ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ñ Ð¾Ð½Ð¾ Ð±Ð¾Ð»ÑÑÐµ Ð½Ðµ Ð±ÑÐ´ÐµÑ Ð¿Ð¾ÐºÐ°Ð·Ð°Ð½Ð¾.",
      deleteTitle: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÑÐµÐºÑÐµÑ",
      deleteConfirm: ({ name }: { name: string }) =>
        `Ð£Ð´Ð°Ð»Ð¸ÑÑ Â«${name}Â»? Ð­ÑÐ¾ Ð½ÐµÐ»ÑÐ·Ñ Ð¾ÑÐ¼ÐµÐ½Ð¸ÑÑ.`,
    },
  },

  profiles: {
    // Profile management feature
    title: "ÐÑÐ¾ÑÐ¸Ð»Ð¸",
    subtitle: "Ð£Ð¿ÑÐ°Ð²Ð»ÐµÐ½Ð¸Ðµ Ð¿ÑÐ¾ÑÐ¸Ð»ÑÐ¼Ð¸ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÐµÑÑÐ¸Ð¹",
    sessionUses: ({ profile }: { profile: string }) =>
      `Ð­ÑÐ° ÑÐµÑÑÐ¸Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ: ${profile}`,
    profilesFixedPerSession:
      "ÐÑÐ¾ÑÐ¸Ð»Ð¸ ÑÐ¸ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ñ Ð´Ð»Ñ ÐºÐ°Ð¶Ð´Ð¾Ð¹ ÑÐµÑÑÐ¸Ð¸. Ð§ÑÐ¾Ð±Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð´ÑÑÐ³Ð¾Ð¹ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ, Ð½Ð°ÑÐ½Ð¸ÑÐµ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ñ.",
    noProfile: "ÐÐµÐ· ÐÑÐ¾ÑÐ¸Ð»Ñ",
    noProfileDescription: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    defaultModel: "ÐÐ¾Ð´ÐµÐ»Ñ Ð¿Ð¾ Ð£Ð¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
    addProfile: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÐÑÐ¾ÑÐ¸Ð»Ñ",
    profileName: "ÐÐ¼Ñ ÐÑÐ¾ÑÐ¸Ð»Ñ",
    enterName: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
    baseURL: "ÐÐ°Ð·Ð¾Ð²ÑÐ¹ URL",
    authToken: "Ð¢Ð¾ÐºÐµÐ½ ÐÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸",
    enterToken: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐ¾ÐºÐµÐ½ Ð°ÑÑÐµÐ½ÑÐ¸ÑÐ¸ÐºÐ°ÑÐ¸Ð¸",
    model: "ÐÐ¾Ð´ÐµÐ»Ñ",
    tmuxSession: "Ð¡ÐµÑÑÐ¸Ñ Tmux",
    enterTmuxSession: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ ÑÐµÑÑÐ¸Ð¸ tmux",
    tmuxTempDir: "ÐÑÐµÐ¼ÐµÐ½Ð½ÑÐ¹ ÐºÐ°ÑÐ°Ð»Ð¾Ð³ Tmux",
    enterTmuxTempDir: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¿ÑÑÑ Ðº Ð²ÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¼Ñ ÐºÐ°ÑÐ°Ð»Ð¾Ð³Ñ",
    tmuxUpdateEnvironment: "ÐÐ±Ð½Ð¾Ð²Ð»ÑÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð°Ð²ÑÐ¾Ð¼Ð°ÑÐ¸ÑÐµÑÐºÐ¸",
    nameRequired: "ÐÐ¼Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾",
    invalidProfile: 'ÐÐµÑÐµÐ´ ÑÐ¾ÑÑÐ°Ð½ÐµÐ½Ð¸ÐµÐ¼ Ð¿ÑÐ¾Ð²ÐµÑÑÑÐµ Ð¸Ð¼Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ, Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¸ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.',
    deleteConfirm: ({ name }: { name: string }) =>
      `ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ ÑÐ´Ð°Ð»Ð¸ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ "${name}"?`,
    editProfile: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ ÐÑÐ¾ÑÐ¸Ð»Ñ",
    addProfileTitle: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ ÐÐ¾Ð²ÑÐ¹ ÐÑÐ¾ÑÐ¸Ð»Ñ",
    builtIn: "ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐ¹",
    custom: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹",
    builtInSaveAsHint:
      "Ð¡Ð¾ÑÑÐ°Ð½ÐµÐ½Ð¸Ðµ Ð²ÑÑÑÐ¾ÐµÐ½Ð½Ð¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ ÑÐ¾Ð·Ð´Ð°ÑÑ Ð½Ð¾Ð²ÑÐ¹ Ð¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ.",
    builtInNames: {
      anthropic: "Anthropic (Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)",
      deepseek: "DeepSeek (Ð Ð°ÑÑÑÐ¶Ð´ÐµÐ½Ð¸Ðµ)",
      zai: "Z.AI (GLM-4.6)",
      minimax: "MiniMax (M3.1 Flash)",
      minimaxCn: "MiniMax (M3.1 Flash, CN)",
      codex: "Codex (Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)",
      openai: "OpenAI (GPT-5)",
      azureOpenai: "Azure OpenAI",
      gemini: "Gemini (Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)",
      geminiApiKey: "Gemini (ÐºÐ»ÑÑ API)",
      geminiVertex: "Gemini (Vertex AI)",
    },
    groups: {
      favorites: "ÐÐ·Ð±ÑÐ°Ð½Ð½Ð¾Ðµ",
      custom: "ÐÐ°ÑÐ¸ Ð¿ÑÐ¾ÑÐ¸Ð»Ð¸",
      builtIn: "ÐÑÑÑÐ¾ÐµÐ½Ð½ÑÐµ Ð¿ÑÐ¾ÑÐ¸Ð»Ð¸",
    },
    actions: {
      viewEnvironmentVariables: "ÐÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
      addToFavorites: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð² Ð¸Ð·Ð±ÑÐ°Ð½Ð½Ð¾Ðµ",
      removeFromFavorites: "Ð£Ð±ÑÐ°ÑÑ Ð¸Ð· Ð¸Ð·Ð±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾",
      editProfile: "Ð ÐµÐ´Ð°ÐºÑÐ¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
      duplicateProfile: "ÐÑÐ±Ð»Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
      deleteProfile: "Ð£Ð´Ð°Ð»Ð¸ÑÑ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ",
    },
    copySuffix: "(ÐÐ¾Ð¿Ð¸Ñ)",
    duplicateName: "ÐÑÐ¾ÑÐ¸Ð»Ñ Ñ ÑÐ°ÐºÐ¸Ð¼ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸ÐµÐ¼ ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ",
    setupInstructions: {
      title: "ÐÐ½ÑÑÑÑÐºÑÐ¸Ð¸ Ð¿Ð¾ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐµ",
      viewCloudGuide: "ÐÑÐºÑÑÑÑ Ð¾ÑÐ¸ÑÐ¸Ð°Ð»ÑÐ½Ð¾Ðµ ÑÑÐºÐ¾Ð²Ð¾Ð´ÑÑÐ²Ð¾",
    },
    machineLogin: {
      title: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð²ÑÐ¾Ð´ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ",
      subtitle: "Ð­ÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑ ÐºÑÑ Ð²ÑÐ¾Ð´Ð° CLI Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
      status: {
        loggedIn: "ÐÑÐ¾Ð´ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½",
        notLoggedIn: "ÐÑÐ¾Ð´ Ð½Ðµ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½",
      },
      claudeCode: {
        title: "Claude Code",
        instructions:
          "ÐÐ°Ð¿ÑÑÑÐ¸ÑÐµ `claude`, Ð·Ð°ÑÐµÐ¼ Ð²Ð²ÐµÐ´Ð¸ÑÐµ `/login`, ÑÑÐ¾Ð±Ñ Ð²Ð¾Ð¹ÑÐ¸.",
        warning:
          "ÐÑÐ¸Ð¼ÐµÑÐ°Ð½Ð¸Ðµ: ÑÑÑÐ°Ð½Ð¾Ð²ÐºÐ° `ANTHROPIC_AUTH_TOKEN` Ð¿ÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑ Ð²ÑÐ¾Ð´ ÑÐµÑÐµÐ· CLI.",
      },
      codex: {
        title: "Codex",
        instructions: "ÐÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ `codex login`, ÑÑÐ¾Ð±Ñ Ð²Ð¾Ð¹ÑÐ¸.",
      },
      geminiCli: {
        title: "Gemini CLI",
        instructions: "ÐÑÐ¿Ð¾Ð»Ð½Ð¸ÑÐµ `gemini auth`, ÑÑÐ¾Ð±Ñ Ð²Ð¾Ð¹ÑÐ¸.",
      },
    },
    requirements: {
      secretRequired: "Ð¡ÐµÐºÑÐµÑ",
      configured: "ÐÐ°ÑÑÑÐ¾ÐµÐ½ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ",
      notConfigured: "ÐÐµ Ð½Ð°ÑÑÑÐ¾ÐµÐ½",
      checking: "ÐÑÐ¾Ð²ÐµÑÐºÐ°â¦",
      missingConfigForProfile: ({ env }: { env: string }) =>
        `Ð­ÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ ÑÑÐµÐ±ÑÐµÑ Ð½Ð°ÑÑÑÐ¾Ð¹ÐºÐ¸ ${env} Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ.`,
      modalTitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ ÑÐµÐºÑÐµÑ",
      modalBody:
        "ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ ÑÑÐµÐ±ÑÐµÑÑÑ ÑÐµÐºÑÐµÑ.\n\nÐÐ¾ÑÑÑÐ¿Ð½ÑÐµ Ð²Ð°ÑÐ¸Ð°Ð½ÑÑ:\nâ¢ ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð¼Ð°ÑÐ¸Ð½Ñ (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ)\nâ¢ ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ Ð¸Ð· Ð½Ð°ÑÑÑÐ¾ÐµÐº Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ\nâ¢ ÐÐ²ÐµÑÑÐ¸ ÑÐµÐºÑÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸",
      sectionTitle: "Ð¢ÑÐµÐ±Ð¾Ð²Ð°Ð½Ð¸Ñ",
      sectionSubtitle:
        "Ð­ÑÐ¸ Ð¿Ð¾Ð»Ñ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÑÑÑÑ Ð´Ð»Ñ Ð¿ÑÐµÐ´Ð²Ð°ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾Ð¹ Ð¿ÑÐ¾Ð²ÐµÑÐºÐ¸ Ð³Ð¾ÑÐ¾Ð²Ð½Ð¾ÑÑÐ¸ Ð¸ ÑÑÐ¾Ð±Ñ Ð¸Ð·Ð±ÐµÐ¶Ð°ÑÑ Ð½ÐµÐ¾Ð¶Ð¸Ð´Ð°Ð½Ð½ÑÑ Ð¾ÑÐ¸Ð±Ð¾Ðº.",
      secretEnvVarPromptDescription:
        "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¾Ð±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾Ð¹ ÑÐµÐºÑÐµÑÐ½Ð¾Ð¹ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, OPENAI_API_KEY).",
      modalHelpWithEnv: ({ env }: { env: string }) =>
        `ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ ÑÑÐµÐ±ÑÐµÑÑÑ ${env}. ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¾Ð´Ð¸Ð½ Ð²Ð°ÑÐ¸Ð°Ð½Ñ Ð½Ð¸Ð¶Ðµ.`,
      modalHelpGeneric:
        "ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ ÑÑÐµÐ±ÑÐµÑÑÑ ÑÐµÐºÑÐµÑ. ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¾Ð´Ð¸Ð½ Ð²Ð°ÑÐ¸Ð°Ð½Ñ Ð½Ð¸Ð¶Ðµ.",
      chooseOptionTitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð²Ð°ÑÐ¸Ð°Ð½Ñ",
      machineEnvStatus: {
        theMachine: "Ð¼Ð°ÑÐ¸Ð½Ðµ",
        checkFor: ({ env }: { env: string }) => `ÐÑÐ¾Ð²ÐµÑÐ¸ÑÑ ${env}`,
        checking: ({ env }: { env: string }) => `ÐÑÐ¾Ð²ÐµÑÑÐµÐ¼ ${env}â¦`,
        found: ({ env, machine }: { env: string; machine: string }) =>
          `${env} Ð½Ð°Ð¹Ð´ÐµÐ½ Ð½Ð° ${machine}`,
        notFound: ({ env, machine }: { env: string; machine: string }) =>
          `${env} Ð½Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½ Ð½Ð° ${machine}`,
      },
      machineEnvSubtitle: {
        checking: "ÐÑÐ¾Ð²ÐµÑÑÐµÐ¼ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð´ÐµÐ¼Ð¾Ð½Ð°â¦",
        found: "ÐÐ°Ð¹Ð´ÐµÐ½Ð¾ Ð² Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ð¸ Ð´ÐµÐ¼Ð¾Ð½Ð° Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ.",
        notFound:
          "Ð£ÐºÐ°Ð¶Ð¸ÑÐµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð² Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ð¸ Ð´ÐµÐ¼Ð¾Ð½Ð° Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ Ð¸ Ð¿ÐµÑÐµÐ·Ð°Ð¿ÑÑÑÐ¸ÑÐµ Ð´ÐµÐ¼Ð¾Ð½.",
      },
      options: {
        none: {
          title: "ÐÐµÑ",
          subtitle: "ÐÐµ ÑÑÐµÐ±ÑÐµÑ ÑÐµÐºÑÐµÑÐ° Ð¸Ð»Ð¸ Ð²ÑÐ¾Ð´Ð° ÑÐµÑÐµÐ· CLI.",
        },
        machineLogin: {
          subtitle: "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð²ÑÐ¾Ð´ ÑÐµÑÐµÐ· CLI Ð½Ð° ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
          longSubtitle:
            "Ð¢ÑÐµÐ±ÑÐµÑÑÑ Ð±ÑÑÑ Ð°Ð²ÑÐ¾ÑÐ¸Ð·Ð¾Ð²Ð°Ð½Ð½ÑÐ¼ ÑÐµÑÐµÐ· CLI Ð´Ð»Ñ Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð³Ð¾ Ð±ÑÐºÐµÐ½Ð´Ð° ÐÐ Ð½Ð° ÑÐµÐ»ÐµÐ²Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
        },
        useMachineEnvironment: {
          title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð¼Ð°ÑÐ¸Ð½Ñ",
          subtitleWithEnv: ({ env }: { env: string }) =>
            `ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ${env} Ð¸Ð· Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð´ÐµÐ¼Ð¾Ð½Ð°.`,
          subtitleGeneric: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐµÐºÑÐµÑ Ð¸Ð· Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð´ÐµÐ¼Ð¾Ð½Ð°.",
        },
        useSavedSecret: {
          title: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ",
          subtitle: "ÐÑÐ±ÐµÑÐ¸ÑÐµ (Ð¸Ð»Ð¸ Ð´Ð¾Ð±Ð°Ð²ÑÑÐµ) ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ Ð² Ð¿ÑÐ¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ð¸.",
        },
        enterOnce: {
          title: "ÐÐ²ÐµÑÑÐ¸ ÑÐµÐºÑÐµÑ",
          subtitle:
            "ÐÑÑÐ°Ð²ÑÑÐµ ÑÐµÐºÑÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸ (Ð¾Ð½ Ð½Ðµ Ð±ÑÐ´ÐµÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½).",
        },
      },
      secretEnvVar: {
        title: "ÐÐµÑÐµÐ¼ÐµÐ½Ð½Ð°Ñ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð´Ð»Ñ ÑÐµÐºÑÐµÑÐ°",
        subtitle:
          "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ, ÐºÐ¾ÑÐ¾ÑÑÑ ÑÑÐ¾Ñ Ð¿ÑÐ¾Ð²Ð°Ð¹Ð´ÐµÑ Ð¾Ð¶Ð¸Ð´Ð°ÐµÑ Ð´Ð»Ñ ÑÐµÐºÑÐµÑÐ° (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, OPENAI_API_KEY).",
        label: "ÐÐ¼Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
      },
      sections: {
        machineEnvironment: "ÐÐºÑÑÐ¶ÐµÐ½Ð¸Ðµ Ð¼Ð°ÑÐ¸Ð½Ñ",
        useOnceTitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð·",
        useOnceLabel: "ÐÐ²ÐµÐ´Ð¸ÑÐµ ÑÐµÐºÑÐµÑ",
        useOnceFooter:
          "ÐÑÑÐ°Ð²ÑÑÐµ ÑÐµÐºÑÐµÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÑÐ¾Ð¹ ÑÐµÑÑÐ¸Ð¸. ÐÐ½ Ð½Ðµ Ð±ÑÐ´ÐµÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½.",
      },
      actions: {
        useMachineEnvironment: {
          subtitle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐµÐºÑÐµÑ, ÐºÐ¾ÑÐ¾ÑÑÐ¹ ÑÐ¶Ðµ ÐµÑÑÑ Ð½Ð° Ð¼Ð°ÑÐ¸Ð½Ðµ.",
        },
        useOnceButton: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð¾Ð´Ð¸Ð½ ÑÐ°Ð· (ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ ÑÐµÑÑÐ¸Ð¸)",
      },
    },
    defaultPermissionMode: {
      title: "Ð ÐµÐ¶Ð¸Ð¼ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ð¹ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      descriptions: {
        default: "ÐÐ°Ð¿ÑÐ°ÑÐ¸Ð²Ð°ÑÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ",
        acceptEdits: "ÐÐ²ÑÐ¾-Ð¾Ð´Ð¾Ð±ÑÑÑÑ Ð¿ÑÐ°Ð²ÐºÐ¸",
        plan: "ÐÐ»Ð°Ð½Ð¸ÑÐ¾Ð²Ð°ÑÑ Ð¿ÐµÑÐµÐ´ Ð²ÑÐ¿Ð¾Ð»Ð½ÐµÐ½Ð¸ÐµÐ¼",
        bypassPermissions: "ÐÑÐ¾Ð¿ÑÑÐºÐ°ÑÑ Ð²ÑÐµ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ",
      },
    },
    defaultBackend: {
        title: 'ÐÑÐºÐµÐ½Ð´ ÐÐ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
        footer: 'ÐÐ°Ð¿ÑÑÐºÐ°ÐµÑ Ð½Ð¾Ð²ÑÐµ ÑÐµÑÑÐ¸Ð¸ Ð½Ð° ÑÑÐ¾Ð¼ Ð±ÑÐºÐµÐ½Ð´Ðµ, ÐºÐ¾Ð³Ð´Ð° Ð²ÑÐ±ÑÐ°Ð½ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð¸ Ð´ÑÑÐ³Ð¾Ð¹ Ð±ÑÐºÐµÐ½Ð´ Ð½Ðµ Ð²ÑÐ±ÑÐ°Ð½.',
        noneTitle: 'ÐÐµÐ· Ð±ÑÐºÐµÐ½Ð´Ð° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ',
        noneSubtitle: 'Happier Ð²ÑÐ±Ð¸ÑÐ°ÐµÑ Ð±ÑÐºÐµÐ½Ð´ ÐºÐ°Ðº Ð¾Ð±ÑÑÐ½Ð¾.',
        selectedSubtitle: 'ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ ÑÐµÑÑÐ¸Ð¸ Ñ ÑÑÐ¸Ð¼ Ð¿ÑÐ¾ÑÐ¸Ð»ÐµÐ¼.',
    },
    defaultPermissions: {
      title: "Ð Ð°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      footer:
        "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑ ÑÐ°Ð·ÑÐµÑÐµÐ½Ð¸Ñ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð½Ð° ÑÑÐ¾Ð²Ð½Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ° Ð´Ð»Ñ Ð½Ð¾Ð²ÑÑ ÑÐµÑÑÐ¸Ð¹, ÐºÐ¾Ð³Ð´Ð° Ð²ÑÐ±ÑÐ°Ð½ ÑÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ.",
      accountDefaultSubtitle: ({ label }: { label: string }) =>
        `ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð´Ð»Ñ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°: ${label}`,
      useAccountDefault: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð°ÐºÐºÐ°ÑÐ½ÑÐ°",
      currently: ({ label }: { label: string }) => `Ð¡ÐµÐ¹ÑÐ°Ñ: ${label}`,
    },
    defaultStorage: {
      title: "Ð¢Ð¸Ð¿ ÑÐµÐ°Ð½ÑÐ° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      footer: "ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÑÐµÑ ÑÐ¸Ð¿ ÑÐµÐ°Ð½ÑÐ° Happier/Ð¿ÑÑÐ¼Ð¾Ð³Ð¾ ÑÐµÐ°Ð½ÑÐ° Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ Ð½Ð° ÑÑÐ¾Ð²Ð½Ðµ ÑÑÐµÑÐ½Ð¾Ð¹ Ð·Ð°Ð¿Ð¸ÑÐ¸ Ð´Ð»Ñ Ð½Ð¾Ð²ÑÑ ÑÐµÐ°Ð½ÑÐ¾Ð², ÐºÐ¾Ð³Ð´Ð° Ð²ÑÐ±ÑÐ°Ð½ ÑÑÐ¾Ñ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ.",
      accountDefaultSubtitle: ({ label }: { label: string }) => `Account default: ${label}`,
      useAccountDefault: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐµÑÐ½ÑÑ Ð·Ð°Ð¿Ð¸ÑÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
      currently: ({ label }: { label: string }) => `Currently: ${label}`,
    },
    aiBackend: {
      title: "ÐÐµÐºÐµÐ½Ð´ ÐÐ",
      selectAtLeastOneError: "ÐÑÐ±ÐµÑÐ¸ÑÐµ ÑÐ¾ÑÑ Ð±Ñ Ð¾Ð´Ð¸Ð½ Ð±ÐµÐºÐµÐ½Ð´ ÐÐ.",
      claudeSubtitle: "CLI Claude",
      codexSubtitle: "CLI Codex",
      opencodeSubtitle: "CLI OpenCode",
      geminiSubtitleExperimental: "Gemini CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      auggieSubtitle: "Auggie CLI",
      qwenSubtitleExperimental: "Qwen Code CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      kimiSubtitleExperimental: "Kimi Code CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      kiloSubtitleExperimental: "Kilo CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      kiroSubtitleExperimental: "Kiro CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      devinSubtitleExperimental: "Devin CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      agySubtitleExperimental: "Antigravity CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      fxSubtitleExperimental: "FX CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      droidSubtitleExperimental: "Factory Droid CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      codebuddySubtitleExperimental: "CodeBuddy Code CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      customAcpSubtitleExperimental: "ÐÐ¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÐµÐ»ÑÑÐºÐ¸Ð¹ ACP CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      grokSubtitleExperimental: "Grok Build CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      piSubtitleExperimental: "Pi CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      copilotSubtitleExperimental: "GitHub Copilot CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
      cursorSubtitleExperimental: "Cursor Agent CLI (ÑÐºÑÐ¿ÐµÑÐ¸Ð¼ÐµÐ½ÑÐ°Ð»ÑÐ½Ð¾)",
    },
    tmux: {
      title: "Tmux",
      spawnSessionsTitle: "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² Tmux",
      spawnSessionsEnabledSubtitle: "Ð¡ÐµÑÑÐ¸Ð¸ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑÑÑ Ð² Ð½Ð¾Ð²ÑÑ Ð¾ÐºÐ½Ð°Ñ tmux.",
      spawnSessionsDisabledSubtitle:
        "Ð¡ÐµÑÑÐ¸Ð¸ Ð·Ð°Ð¿ÑÑÐºÐ°ÑÑÑÑ Ð² Ð¾Ð±ÑÑÐ½Ð¾Ð¹ Ð¾Ð±Ð¾Ð»Ð¾ÑÐºÐµ (Ð±ÐµÐ· Ð¸Ð½ÑÐµÐ³ÑÐ°ÑÐ¸Ð¸ Ñ tmux)",
      isolatedServerTitle: "ÐÐ·Ð¾Ð»Ð¸ÑÐ¾Ð²Ð°Ð½Ð½ÑÐ¹ ÑÐµÑÐ²ÐµÑ tmux",
      isolatedServerEnabledSubtitle:
        "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² Ð¸Ð·Ð¾Ð»Ð¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð¼ ÑÐµÑÐ²ÐµÑÐµ tmux (ÑÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑÐµÑÑÑ).",
      isolatedServerDisabledSubtitle:
        "ÐÐ°Ð¿ÑÑÐºÐ°ÑÑ ÑÐµÑÑÐ¸Ð¸ Ð² Ð²Ð°ÑÐµÐ¼ tmux-ÑÐµÑÐ²ÐµÑÐµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ.",
      sessionNamePlaceholder: "ÐÑÑÑÐ¾ = ÑÐµÐºÑÑÐ°Ñ/Ð¿Ð¾ÑÐ»ÐµÐ´Ð½ÑÑ ÑÐµÑÑÐ¸Ñ",
      tempDirPlaceholder: "ÐÑÑÐ°Ð²ÑÑÐµ Ð¿ÑÑÑÑÐ¼ Ð´Ð»Ñ Ð°Ð²ÑÐ¾Ð³ÐµÐ½ÐµÑÐ°ÑÐ¸Ð¸",
    },
    previewMachine: {
      title: "ÐÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
      itemTitle: "ÐÐ°ÑÐ¸Ð½Ð° Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ° Ð´Ð»Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
      selectMachine: "ÐÑÐ±ÑÐ°ÑÑ Ð¼Ð°ÑÐ¸Ð½Ñ",
      resolveSubtitle:
        "ÐÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ ÑÐ¾Ð»ÑÐºÐ¾ Ð´Ð»Ñ Ð¿ÑÐµÐ´Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ° Ð²ÑÑÐ¸ÑÐ»ÐµÐ½Ð½ÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ð¹ Ð½Ð¸Ð¶Ðµ (Ð½Ðµ Ð¼ÐµÐ½ÑÐµÑ ÑÐ¾, ÑÑÐ¾ ÑÐ¾ÑÑÐ°Ð½ÑÐµÑÑÑ).",
      selectSubtitle:
        "ÐÑÐ±ÐµÑÐ¸ÑÐµ Ð¼Ð°ÑÐ¸Ð½Ñ, ÑÑÐ¾Ð±Ñ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐµÑÑ Ð²ÑÑÐ¸ÑÐ»ÐµÐ½Ð½ÑÐµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ Ð½Ð¸Ð¶Ðµ.",
    },
    environmentVariables: {
      title: "ÐÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ",
      addVariable: "ÐÐ¾Ð±Ð°Ð²Ð¸ÑÑ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ",
      namePlaceholder: "ÐÐ¼Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹ (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, MY_CUSTOM_VAR)",
      valuePlaceholder: "ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, my-value Ð¸Ð»Ð¸ ${MY_VAR})",
      validation: {
        nameRequired: "ÐÐ²ÐµÐ´Ð¸ÑÐµ Ð¸Ð¼Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹.",
        invalidNameFormat:
          "ÐÐ¼ÐµÐ½Ð° Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÑ Ð´Ð¾Ð»Ð¶Ð½Ñ ÑÐ¾Ð´ÐµÑÐ¶Ð°ÑÑ Ð·Ð°Ð³Ð»Ð°Ð²Ð½ÑÐµ Ð±ÑÐºÐ²Ñ, ÑÐ¸ÑÑÑ Ð¸ Ð¿Ð¾Ð´ÑÑÑÐºÐ¸Ð²Ð°Ð½Ð¸Ñ Ð¸ Ð½Ðµ Ð¼Ð¾Ð³ÑÑ Ð½Ð°ÑÐ¸Ð½Ð°ÑÑÑÑ Ñ ÑÐ¸ÑÑÑ.",
        duplicateName: "Ð¢Ð°ÐºÐ°Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð°Ñ ÑÐ¶Ðµ ÑÑÑÐµÑÑÐ²ÑÐµÑ.",
      },
      card: {
        valueLabel: "ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ:",
        fallbackValueLabel: "ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ:",
        valueInputPlaceholder: "ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ",
        defaultValueInputPlaceholder: "ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        fallbackDisabledForVault:
          "Fallback Ð¾ÑÐºÐ»ÑÑÑÐ½ Ð¿ÑÐ¸ Ð¸ÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°Ð½Ð¸Ð¸ ÑÑÐ°Ð½Ð¸Ð»Ð¸ÑÐ° ÑÐµÐºÑÐµÑÐ¾Ð².",
        secretNotRetrieved:
          "Ð¡ÐµÐºÑÐµÑÐ½Ð¾Ðµ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ â Ð½Ðµ Ð¸Ð·Ð²Ð»ÐµÐºÐ°ÐµÑÑÑ Ð¸Ð· ÑÐ¾Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ð¹ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑÐ¸",
        secretToggleLabel: "Ð¡ÐºÑÑÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð² UI",
        secretToggleSubtitle:
          "Ð¡ÐºÑÑÐ²Ð°ÐµÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð² UI Ð¸ Ð½Ðµ Ð¸Ð·Ð²Ð»ÐµÐºÐ°ÐµÑ ÐµÐ³Ð¾ Ñ Ð¼Ð°ÑÐ¸Ð½Ñ Ð´Ð»Ñ Ð¿ÑÐµÐ´Ð²Ð°ÑÐ¸ÑÐµÐ»ÑÐ½Ð¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¼Ð¾ÑÑÐ°.",
        secretToggleEnforcedByDaemon: "ÐÑÐ¸Ð½ÑÐ´Ð¸ÑÐµÐ»ÑÐ½Ð¾ Ð´ÐµÐ¼Ð¾Ð½Ð¾Ð¼",
        secretToggleEnforcedByVault: "ÐÑÐ¸Ð½ÑÐ´Ð¸ÑÐµÐ»ÑÐ½Ð¾ ÑÑÐ°Ð½Ð¸Ð»Ð¸ÑÐµÐ¼ ÑÐµÐºÑÐµÑÐ¾Ð²",
        secretToggleResetToAuto: "Ð¡Ð±ÑÐ¾ÑÐ¸ÑÑ Ð½Ð° Ð°Ð²ÑÐ¾",
        requirementRequiredLabel: "ÐÐ±ÑÐ·Ð°ÑÐµÐ»ÑÐ½Ð¾",
        requirementRequiredSubtitle:
          "ÐÐ»Ð¾ÐºÐ¸ÑÑÐµÑ ÑÐ¾Ð·Ð´Ð°Ð½Ð¸Ðµ ÑÐµÑÑÐ¸Ð¸, ÐµÑÐ»Ð¸ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð°Ñ Ð¾ÑÑÑÑÑÑÐ²ÑÐµÑ.",
        requirementUseVaultLabel: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÑÐ°Ð½Ð¸Ð»Ð¸ÑÐµ ÑÐµÐºÑÐµÑÐ¾Ð²",
        requirementUseVaultSubtitle:
          "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ ÑÐ¾ÑÑÐ°Ð½ÑÐ½Ð½ÑÐ¹ ÑÐµÐºÑÐµÑ (Ð±ÐµÐ· fallback-Ð·Ð½Ð°ÑÐµÐ½Ð¸Ð¹).",
        defaultSecretLabel: "Ð¡ÐµÐºÑÐµÑ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
        overridingDefault: ({ expectedValue }: { expectedValue: string }) =>
          `ÐÐµÑÐµÐ¾Ð¿ÑÐµÐ´ÐµÐ»ÐµÐ½Ð¸Ðµ Ð´Ð¾ÐºÑÐ¼ÐµÐ½ÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð³Ð¾ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ: ${expectedValue}`,
        useMachineEnvToggle: "ÐÑÐ¿Ð¾Ð»ÑÐ·Ð¾Ð²Ð°ÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð¸Ð· Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¼Ð°ÑÐ¸Ð½Ñ",
        resolvedOnSessionStart:
          "Ð Ð°Ð·ÑÐµÑÐ°ÐµÑÑÑ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ ÑÐµÑÑÐ¸Ð¸ Ð½Ð° Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ.",
        sourceVariableLabel: "ÐÐµÑÐµÐ¼ÐµÐ½Ð½Ð°Ñ-Ð¸ÑÑÐ¾ÑÐ½Ð¸Ðº",
        sourceVariablePlaceholder:
          "ÐÐ¼Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½Ð¾Ð¹-Ð¸ÑÑÐ¾ÑÐ½Ð¸ÐºÐ° (Ð½Ð°Ð¿ÑÐ¸Ð¼ÐµÑ, Z_AI_MODEL)",
        checkingMachine: ({ machine }: { machine: string }) =>
          `ÐÑÐ¾Ð²ÐµÑÐºÐ° ${machine}...`,
        emptyOnMachine: ({ machine }: { machine: string }) =>
          `ÐÑÑÑÐ¾ Ð½Ð° ${machine}`,
        emptyOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `ÐÑÑÑÐ¾ Ð½Ð° ${machine} (Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)`,
        notFoundOnMachine: ({ machine }: { machine: string }) =>
          `ÐÐµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð¾ Ð½Ð° ${machine}`,
        notFoundOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `ÐÐµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð¾ Ð½Ð° ${machine} (Ð¸ÑÐ¿Ð¾Ð»ÑÐ·ÑÐµÑÑÑ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ðµ Ð¿Ð¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ)`,
        valueFoundOnMachine: ({ machine }: { machine: string }) =>
          `ÐÐ½Ð°ÑÐµÐ½Ð¸Ðµ Ð½Ð°Ð¹Ð´ÐµÐ½Ð¾ Ð½Ð° ${machine}`,
        differsFromDocumented: ({ expectedValue }: { expectedValue: string }) =>
          `ÐÑÐ»Ð¸ÑÐ°ÐµÑÑÑ Ð¾Ñ Ð´Ð¾ÐºÑÐ¼ÐµÐ½ÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ð³Ð¾ Ð·Ð½Ð°ÑÐµÐ½Ð¸Ñ: ${expectedValue}`,
      },
      preview: {
        secretValueHidden: ({ value }: { value: string }) =>
          `${value} â ÑÐºÑÑÑÐ¾ Ð¸Ð· ÑÐ¾Ð¾Ð±ÑÐ°Ð¶ÐµÐ½Ð¸Ð¹ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑÐ¸`,
        hiddenValue: "***ÑÐºÑÑÑÐ¾***",
        emptyValue: "(Ð¿ÑÑÑÐ¾)",
        sessionWillReceive: ({
          name,
          value,
        }: {
          name: string;
          value: string;
        }) => `Ð¡ÐµÑÑÐ¸Ñ Ð¿Ð¾Ð»ÑÑÐ¸Ñ: ${name} = ${value}`,
      },
      previewModal: {
        titleWithProfile: ({ profileName }: { profileName: string }) =>
          `ÐÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Â· ${profileName}`,
        descriptionPrefix:
          "Ð­ÑÐ¸ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ Ð¾ÑÐ¿ÑÐ°Ð²Ð»ÑÑÑÑÑ Ð¿ÑÐ¸ Ð·Ð°Ð¿ÑÑÐºÐµ ÑÐµÑÑÐ¸Ð¸. ÐÐ½Ð°ÑÐµÐ½Ð¸Ñ ÑÐ°Ð·ÑÐµÑÐ°ÑÑÑÑ Ð´ÐµÐ¼Ð¾Ð½Ð¾Ð¼ Ð½Ð°",
        descriptionFallbackMachine: "Ð²ÑÐ±ÑÐ°Ð½Ð½Ð¾Ð¹ Ð¼Ð°ÑÐ¸Ð½Ðµ",
        descriptionSuffix: ".",
        emptyMessage: "ÐÐ»Ñ ÑÑÐ¾Ð³Ð¾ Ð¿ÑÐ¾ÑÐ¸Ð»Ñ Ð½Ðµ Ð·Ð°Ð´Ð°Ð½Ñ Ð¿ÐµÑÐµÐ¼ÐµÐ½Ð½ÑÐµ Ð¾ÐºÑÑÐ¶ÐµÐ½Ð¸Ñ.",
        checkingSuffix: "(Ð¿ÑÐ¾Ð²ÐµÑÐºÐ°â¦)",
        detail: {
          fixed: "Ð¤Ð¸ÐºÑÐ¸ÑÐ¾Ð²Ð°Ð½Ð½Ð¾Ðµ",
          machine: "ÐÐ°ÑÐ¸Ð½Ð°",
          checking: "ÐÑÐ¾Ð²ÐµÑÐºÐ°",
          fallback: "ÐÐ¾ ÑÐ¼Ð¾Ð»ÑÐ°Ð½Ð¸Ñ",
          missing: "ÐÑÑÑÑÑÑÐ²ÑÐµÑ",
        },
      },
    },
    delete: {
      title: "Ð£Ð´Ð°Ð»Ð¸ÑÑ ÐÑÐ¾ÑÐ¸Ð»Ñ",
      message: ({ name }: { name: string }) =>
        `ÐÑ ÑÐ²ÐµÑÐµÐ½Ñ, ÑÑÐ¾ ÑÐ¾ÑÐ¸ÑÐµ ÑÐ´Ð°Ð»Ð¸ÑÑ "${name}"? Ð­ÑÐ¾ Ð´ÐµÐ¹ÑÑÐ²Ð¸Ðµ Ð½ÐµÐ»ÑÐ·Ñ Ð¾ÑÐ¼ÐµÐ½Ð¸ÑÑ.`,
      confirm: "Ð£Ð´Ð°Ð»Ð¸ÑÑ",
      cancel: "ÐÑÐ¼ÐµÐ½Ð°",
    },
  },
} as const;

export type TranslationsRu = typeof ru;
