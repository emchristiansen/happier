/**
 * Chinese (Simplified) translations for the Happier app
 * Values can be:
 * - String constants for static text
 * - Functions with typed object parameters for dynamic text
 */

import type { TranslationStructure } from "../_types";

const mcpServersUxTranslationExtension = {
  mcpServersConfiguredEmptySubtitle: 'åå»ºä¸ä¸ªæå¡å¨ãå¯¼å¥ä¸»æº JSONï¼æå®è£æ¨èé¢è®¾ã',
  mcpServersHeroSubtitle: ({ configuredCount }: { configuredCount: number }) => `å¨ Happier ä¸­å·²éç½® ${configuredCount} ä¸ª`,
  mcpServersHeroSubtitleEmpty: 'åªéåå»ºä¸æ¬¡æå¡å¨ï¼é¢è§å®ä»¬éç¨çä½ç½®ï¼å¹¶å¯¼å¥å¶ä»å·¥å·å·²ç»å¨ä½¿ç¨çéç½®ã',
  mcpServersSegmentConfigured: 'å·²éç½®',
  mcpServersSegmentConfiguredSubtitle: 'ä½ ç Happier ç®å½',
  mcpServersSegmentDetected: 'å·²æ£æµå°',
  mcpServersSegmentDetectedSubtitle: 'å¨æä¾æ¹éç½®æä»¶ä¸­æ¾å°',
  mcpServersSegmentPreview: 'é¢è§',
  mcpServersSegmentPreviewSubtitle: 'æ¬æ¬¡ä¼è¯å°è·å¾çåå®¹',
  mcpServersAdvancedTitle: 'é«çº§',
  mcpServersAdvancedSubtitle: 'ä¸¥æ ¼æ¨¡å¼ä¸éªè¯è¡ä¸º',
  mcpServersDetectedDirectoryTitle: 'é¡¹ç®ç®å½',
  mcpServersDetectedDirectorySubtitle: 'é¡¹ç®çº§éç½®çå¯éå·¥ä½åºè·¯å¾',
  mcpServersDetectedDirectoryPlaceholder: '/é¡¹ç®/è·¯å¾',
  mcpServersPreviewAgentTitle: 'åç«¯',
  mcpServersPreviewMachineTitle: 'æºå¨',
  mcpServersPreviewDeliveryTitle: 'å·¥å·äº¤ä»',
  mcpServersPreviewDirectoryTitle: 'å·¥ä½åºç®å½',
  mcpServersPreviewDirectorySubtitle: 'éæ©ä½ è®¡åå¨å¶ä¸­å¯å¨ä¼è¯çæä»¶å¤¹',
  mcpServersPreviewDirectoryPlaceholder: '/workspace/è·¯å¾',
  mcpServersPreviewRefreshTitle: 'å·æ°é¢è§',
  mcpServersPreviewRefreshSubtitle: 'ä¸ºæ­¤ä¸ä¸æè§£æ Happier åæä¾æ¹åç MCP æå¡å¨',
  mcpServersPreviewEmptyTitle: 'å°æ é¢è§',
  mcpServersPreviewEmptySubtitle: 'éæ©ä¸ä¸ªåç«¯ãæºå¨åç®å½ï¼ç¶åå·æ°ä»¥æ£æ¥å®éçæç MCP éã',
  mcpServersPreviewDirectoryRequired: 'éæ©ä¸ä¸ªç®å½ä»¥é¢è§æ­¤ä¼è¯ã',
  mcpServersBuiltInDescription: 'å¨ Happier ä¼è¯ä¸­å§ç»å¯ç¨ã',
  mcpServersSourceHappier: 'Happier',
  mcpServersSourceBuiltIn: 'åç½®',
  mcpServersSourceDetected: 'å·²æ£æµå°',
  mcpServersQuickInstallTitle: 'å¿«éå®è£',
  mcpServersQuickInstallSubtitle: 'ä¸æ­¥å®è£å¸¸è§çå¼åè MCP æå¡å¨ã',
  mcpServersQuickInstallAction: 'å®è£',
  mcpServersQuickInstallEmptyTitle: 'éæ©ä¸ä¸ªé¢è®¾',
  mcpServersQuickInstallEmptySubtitle: 'éæ©ä¸ä¸ªæ¨èç MCP æå¡å¨ç»§ç»­ã',
  mcpServersEditAction: 'ç¼è¾',
  mcpServersDeleteAction: 'ç§»é¤',
  mcpServersAddServerFlowSubtitle: 'æå¨éç½®æå¡å¨ãå¯¼å¥ä¸»æº JSONï¼æä»ç²¾éé¢è®¾å¼å§ã',
  mcpServersAddFlowConfigureTitle: 'éç½®',
  mcpServersAddFlowConfigureSubtitle: 'æå¨è®¾ç½®',
  mcpServersAddFlowImportJsonTitle: 'å¯¼å¥ JSON',
  mcpServersAddFlowImportJsonSubtitle: 'ç²è´´ä¸»æºéç½®',
  mcpServersAddFlowQuickInstallTitle: 'å¿«éå®è£',
  mcpServersAddFlowQuickInstallSubtitle: 'ç²¾éé¢è®¾',
  mcpServersFieldCommandLine: 'å½ä»¤è¡',
  mcpServersFieldCommandLinePlaceholder: 'npx -y @modelcontextprotocol/server-playwright',
  mcpServersTransportLocalTitle: 'æ¬å°å½ä»¤',
  mcpServersTransportLocalSubtitle: 'å¨æéæºå¨ä¸è¿è¡',
  mcpServersTransportHttpTitle: 'è¿ç¨ HTTP',
  mcpServersTransportHttpSubtitle: 'æ¥èª HTTP ç«¯ç¹çæ¡¥æ¥',
  mcpServersTransportSseTitle: 'è¿ç¨ SSE',
  mcpServersTransportSseSubtitle: 'æ¥èªæå¡å¨åéäºä»¶çæ¡¥æ¥',
  mcpServersAdvancedCommandEditorTitle: 'é«çº§å½ä»¤ç¼è¾å¨',
  mcpServersAdvancedCommandEditorSubtitle: 'æå¨æåå½ä»¤ååæ°',
  mcpServersCancelSubtitle: 'ç¦»å¼èä¸ä¿å­æ­¤èç¨¿',
  mcpServersImportJsonTitle: 'ç²è´´ MCP ä¸»æº JSON',
  mcpServersImportJsonSubtitle: 'æä»¬æ¯æ README åæ¡é¢ä¸»æºä¸­å¸¸è§çæ ¼å¼ã',
  mcpServersImportJsonPlaceholder: '{"mcpServers":{"æµè¯":{"command":"npx","args":["-y","@playwright/mcp@latest"]}}}',
  mcpServersImportJsonErrorTitle: 'å¯¼å¥éè¯¯',
  mcpServersImportJsonWarningsTitle: 'å¯¼å¥è­¦å',
  mcpServersImportJsonEmptyTitle: 'å°æªè§£æåºæå¡å¨',
  mcpServersImportJsonEmptySubtitle: 'ç²è´´ä¸»æº MCP JSONï¼ä»¥å¨å¯¼å¥åé¢è§æå¡å¨ã',
  mcpServersImportJsonAction: 'å¯¼å¥æå¡å¨',
  mcpServersImportMappingSavedSecret: 'ä½¿ç¨å·²ä¿å­çå¯é¥',
  mcpServersImportMappingMachineEnv: 'ä½¿ç¨æºå¨ç¯å¢åé',
  mcpServersImportSecretNamePlaceholder: 'å·²ä¿å­çå¯é¥åç§°',
  mcpServersImportSecretValuePlaceholder: 'å·²ä¿å­çå¯é¥å¼',
  mcpServersImportMachineEnvPlaceholder: 'ENV_VAR_NAME',
  mcpServersImportMappingMissingSecretName: ({ input }: { input: string }) => `è¯·è¾å¥ ${input} çå·²ä¿å­å¯é¥åç§°ã`,
  mcpServersImportMappingMissingSecretValue: ({ input }: { input: string }) => `è¯·è¾å¥ ${input} çå·²ä¿å­å¯é¥å¼ï¼æåæ¢å°æºå¨ç¯å¢åéã`,
  mcpServersImportMappingMissingMachineEnvName: ({ input }: { input: string }) => `è¯·è¾å¥ ${input} çæºå¨ç¯å¢åéåã`,
  mcpServersAuthSavedSecret: 'å·²ä¿å­çå¯é¥',
  mcpServersAuthMachineEnv: 'æºå¨ç¯å¢åé',
  mcpServersAuthPlainText: 'ææ',
  mcpServersAuthUnknown: 'æªç¥è®¤è¯',
  mcpServersAuthNone: 'æ è®¤è¯',
  mcpServersScopeAllMachines: 'æææºå¨',
  mcpServersScopeMachine: 'æºå¨',
  mcpServersScopeWorkspace: 'å·¥ä½åº',
  mcpServersScopeProviderProject: 'æä¾æ¹é¡¹ç®éç½®',
  mcpServersScopeProviderUser: 'æä¾æ¹ç¨æ·éç½®',
  mcpServersScopeBuiltIn: 'åç½®',
  mcpServersStatusActive: 'æ´»è·',
  mcpServersStatusAvailable: 'å¯ç¨',
  mcpServersStatusUnavailable: 'ä¸å¯ç¨',
  mcpServersStatusDetected: ({ provider }: { provider: string }) => `å·²å¨ ${provider} ä¸­å¯ç¨`,
  mcpServersStatusDisabledInProvider: ({ provider }: { provider: string }) => `å·²å¨ ${provider} ä¸­ç¦ç¨`,
  mcpServersEditorAppliesTo: 'éç¨äº',
  mcpServersEditorAppliesToSubtitle: 'éæ© Happier é»è®¤åºå°æ­¤æå¡å¨æ·»å å°åªéã',
  mcpServersAddApplyRule: 'æ·»å éç¨è§å',
  mcpServersAddApplyRuleSubtitle: 'éæ©æ­¤æå¡å¨é»è®¤åºéç¨çä½ç½®ã',
  mcpServersAddApplyRuleHelp: 'ä¿å­æ­¤éç¨è§åï¼ä½¿å¶æä¸ºè¯¥æå¡å¨éç½®çä¸é¨åã',
  mcpServersAddApplyRuleSave: 'ä¿å­éç¨è§å',
  mcpServersDeliveryNativeTitle: 'åç MCP',
  mcpServersDeliveryNativeSubtitle: 'æ­¤åç«¯å° Happier å·¥å·ä½ä¸ºåç MCP æå¡å¨æ¥æ¶ã',
  mcpServersDeliveryShellBridgeTitle: 'Happier Shell æ¡¥æ¥',
  mcpServersDeliveryShellBridgeSubtitle: 'æ­¤åç«¯éè¿ `happier tools` æ¡¥æ¥è°ç¨ Happier å·¥å·ã',
  mcpServersDeliveryUnsupportedTitle: 'ä¸æ¯æ',
  mcpServersDeliveryUnsupportedSubtitle: 'æ­¤åç«¯å½åä¸æ¥æ¶ Happier å·¥å·ã',
} as const;

const newSessionMcpTranslationExtension = {
  mcpChipLabel: 'MCP',
  mcpChipLabelWithCount: ({ count }: { count: number }) => `MCP ${count}`,
  mcpModalTitle: 'MCP æå¡å¨',
  mcpModalSubtitle: ({ machineName, directory }: { machineName: string; directory: string }) =>
    `é¢è§ ${machineName} ä¸ ${directory} å¯ç¨ç MCP æå¡å¨ã`,
  mcpManagedToggleTitle: 'æç®¡ MCP æå¡å¨',
  mcpManagedToggleSubtitle: 'å½æç®¡ MCP æå¡å¨å¯ç¨äºæ­¤ä¼è¯æ¶å°å¶åå«è¿æ¥ã',
  mcpOpenSettingsTitle: 'æå¼ MCP è®¾ç½®',
  mcpOpenSettingsSubtitle: 'ç®¡çå·²éç½®çæå¡å¨ãç»å®åå¯¼å¥éé¡¹ã',
  mcpUnavailableNoContextTitle: 'è¯·åéæ©æºå¨åç®å½',
  mcpUnavailableNoContextSubtitle: 'MCP é¢è§éè¦åæ¶æä¾ç®æ æºå¨åå·¥ä½åºç®å½ã',
  mcpSelectedSectionTitle: 'å·²éæ©',
  mcpAvailableSectionTitle: 'å¯ç¨',
  mcpUnavailableSectionTitle: 'ä¸å¯ç¨',
  mcpDetectedSectionTitle: 'å¨æä¾åéç½®ä¸­æ£æµå°',
  mcpDetectedSectionTitleForAgent: ({ agentName }: { agentName: string }) => `å¨ ${agentName} éç½®ä¸­æ£æµå°`,
  mcpDetectedEmptyTitle: 'æªæ£æµå° MCP æå¡å¨',
  mcpDetectedEmptySubtitle: 'å·æ°ä»¥æ«ææ­¤æºå¨ä¸çæä¾åéç½®æä»¶ã',
  mcpDetectedUnsupportedTitle: 'æ£æµå°ç MCP æå¡å¨ä¸å¯ç¨',
  mcpDetectedUnsupportedSubtitle: 'æ´æ°æ­¤æºå¨ä¸ç Happier ä»¥å¯ç¨æä¾åéç½®æ«æã',
  mcpHappierSectionTitle: 'Happier MCP æå¡å¨',
  mcpHappierEmptyTitle: 'Happier ä¸­æªå®ä¹ MCP æå¡å¨',
  mcpHappierEmptySubtitle: 'å¨è®¾ç½®ä¸­å®ä¹ MCP æå¡å¨ä»¥å¨ä¼è¯ä¸­ä½¿ç¨ã',
  mcpReasonActiveByDefault: 'é»è®¤åå«',
  mcpReasonForcedIncluded: 'ç±éç½®è¦æ±',
  mcpReasonForcedExcluded: 'å·²è¢«éç½®æé¤',
  mcpReasonManagedDisabled: 'æç®¡ MCP æå¡å¨å·²ç¦ç¨',
  mcpReasonBindingDisabled: 'å·²è¢«æå¡å¨ç»å®ç¦ç¨',
  mcpReasonAvailablePortable: 'éç¨äºæ­¤ä¼è¯',
  mcpReasonNotPortable: 'ä¸éç¨äºæ­¤ä¼è¯',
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
    title: 'ä¼è¯åè¡¨å¯åº¦',
    subtitle: 'éæ©ä¾§è¾¹æ ä¸­ä¼è¯çæ¾ç¤ºæ¹å¼',
    detailed: 'è¯¦ç»',
    detailedDescription: 'å¸¦å¤´ååç¶æçå®æ´å°ºå¯¸è¡',
    cozy: 'ä¸­ç­',
    cozyDescription: 'æ´å°çå¸¦å¤´åè¡',
    narrow: 'çªç',
    narrowDescription: 'å¸¦å¾®åå¤´åççªè¡',
  },
} as const;

const zhHansAcpCatalogSettingsExtension = {
    acpCatalog: 'ACP åç«¯',
    acpCatalogSubtitle: 'ç®¡çåç½®åèªå®ä¹ ACP åç«¯',
    acpCatalogBuiltIn: 'åç½® ACP',
    acpCatalogBuiltInFooter: 'åç½®çéç¨ ACP ä»£çå®ä¹å¨å±äº«ç®å½ä¸­ï¼å¹¶éè¿å±äº« ACP è¿è¡æ¶è¿è¡ã',
    acpCatalogBackends: 'èªå®ä¹åç«¯',
    acpCatalogBackendsFooter: 'æ¯ä¸ªèªå®ä¹åç«¯é½æ¯ä¸ä¸ªå¯éçãå¼å®¹ ACP ç CLI å®ä¹ï¼æ¥æèªå·±çå¯å¨å¨ãé»è®¤å¼åè®¤è¯è®¾ç½®ã',
    acpCatalogBackendsEmptyTitle: 'æ²¡æèªå®ä¹ ACP åç«¯',
    acpCatalogBackendsEmptySubtitle: 'æ·»å ä¸ä¸ªåç«¯ä»¥åå»ºå¯éæ©çèªå®ä¹ ACP åç«¯ã',
    acpCatalogAddBackend: 'æ·»å  ACP åç«¯',
    acpCatalogAddBackendSubtitle: 'åå»ºä¸ä¸ªèªå®ä¹ ACP åç«¯',
    acpCatalogBackendEditorTitle: 'ACP åç«¯',
    acpCatalogBasics: 'åºç¡',
    acpCatalogLauncher: 'å¯å¨å¨',
    acpCatalogEnv: 'ç¯å¢',
    acpCatalogAddEnv: 'æ·»å ç¯å¢åé',
    acpCatalogAddEnvSubtitle: 'å­å¨å­é¢å¼æç»å®å·²ä¿å­çå¯é¥',
    acpCatalogEnvEmptyTitle: 'æ²¡æç¯å¢åé',
    acpCatalogEnvEmptySubtitle: 'ä¸ºæ­¤åç«¯æ·»å å¯å¨æ¶åéã',
    acpCatalogAuth: 'è®¤è¯',
    acpCatalogAuthSupport: 'è®¤è¯æ¯æ',
    acpCatalogAuthParser: 'ç¶æè§£æå¨',
    acpCatalogCapabilities: 'è½å',
    acpCatalogTransportProfile: 'ä¼ è¾éç½®',
    acpCatalogSupportsLoadSession: 'æ¯ææ¢å¤ä¼è¯',
    acpCatalogSupportsModes: 'æ¯ææ¨¡å¼',
    acpCatalogSupportsModels: 'æ¯ææ¨¡å',
    acpCatalogSupportsConfigOptions: 'æ¯æéç½®éé¡¹',
    acpCatalogPromptImageSupport: 'æç¤ºå¾çæ¯æ',
    acpCatalogFieldId: 'ID',
    acpCatalogFieldName: 'åç§°',
    acpCatalogFieldTitle: 'æ é¢',
    acpCatalogFieldDescription: 'è¯´æ',
    acpCatalogFieldCommand: 'å½ä»¤',
    acpCatalogFieldArgs: 'åæ°ï¼æ¯è¡ä¸ä¸ªï¼',
    acpCatalogMachineLoginKey: 'æºå¨ç»å½å¯é¥',
    acpCatalogDocsUrl: 'ææ¡£ URL',
    acpCatalogLoginCommand: 'ç»å½å½ä»¤',
    acpCatalogLoginArgs: 'ç»å½åæ°ï¼æ¯è¡ä¸ä¸ªï¼',
    acpCatalogStatusCommand: 'ç¶æå½ä»¤ä»¤çï¼æ¯è¡ä¸ä¸ªï¼',
    acpCatalogDefaultMode: 'é»è®¤æ¨¡å¼',
    acpCatalogDefaultModel: 'é»è®¤æ¨¡å',
    acpCatalogDeleteBackendTitle: 'å é¤ ACP åç«¯ï¼',
    acpCatalogDeleteBackendConfirm: ({ name }: { name: string }) => `å é¤â${name}âï¼`,
    acpCatalogValidationFailed: 'ACP ç®å½è®¾ç½®æ æã',
} as const;

const acpCatalogTranslationExtension = {
  settings: zhHansAcpCatalogSettingsExtension,
  newSession: {},
} as const;

const memoryEmbeddingsTranslationExtension = {
  status: {
    embeddingsTitle: 'åµå¥è¿è¡æ¶',
    embeddingsProviderTitle: 'åµå¥æä¾æ¹',
    embeddingsModelTitle: 'åµå¥æ¨¡å',
    embeddingsDisabled: 'åµå¥å·²å³é­',
    embeddingsReady: 'åµå¥å·²å°±ç»ª',
    embeddingsDownloading: 'åµå¥æ¨¡åæ­£å¨ä¸è½½',
    embeddingsFallback: 'åµå¥ä¸å¯ç¨ï¼æ­£å¨ä½¿ç¨çº¯ææ¬åé',
    embeddingsUnavailable: 'åµå¥ä¸å¯ç¨',
    embeddingsError: 'åµå¥åå§åå¤±è´¥',
    embeddingsProviderLocal: 'æ¬å°æ¨¡å',
    embeddingsProviderOpenAiCompatible: 'å¼å®¹ OpenAI çç«¯ç¹',
  },
  embeddings: {
    groupTitle: 'åµå¥',
    groupFooter:
      'å¯éï¼éè¿æ¬å°æ¨¡åæä½ èªå·±ç OpenAI å¼å®¹ç«¯ç¹æ¥æåæ·±åº¦æç´¢çæåºææã',
    mode: {
      title: 'åµå¥æ¨¡å¼',
      options: {
        disabledTitle: 'å³é­',
        disabledSubtitle: 'æ·±åº¦æç´¢ä»ä½¿ç¨ææ¬æåº',
        balancedTitle: 'å¹³è¡¡',
        balancedSubtitle: 'å¿«ééªè¯è¿çæ¬å°é¢è®¾',
        longContextTitle: 'é¿ä¸ä¸æ',
        longContextSubtitle: 'æ´éåæ´å¤§çå¯¹è¯å',
        qualityTitle: 'è´¨é',
        qualitySubtitle: 'ç¨äºè¯ä¼°çæ´é«ææ¬æ¬å°é¢è®¾',
        customTitle: 'èªå®ä¹',
        customSubtitle: 'éæ©ä½ èªå·±çæä¾æ¹åæ¨¡å',
      },
    },
    provider: {
      title: 'æä¾æ¹',
      options: {
        localTitle: 'æ¬å°æ¨¡å',
        localSubtitle: 'ç± Happier ç®¡çï¼å¹¶å¨é¦æ¬¡ä½¿ç¨æ¶ä¸è½½',
        openAiCompatibleTitle: 'å¼å®¹ OpenAI çç«¯ç¹',
        openAiCompatibleSubtitle: 'ä½¿ç¨ä½ èªå·±çåµå¥æå¡å¨å API å¯é¥',
      },
    },
    notSet: 'æªè®¾ç½®',
    secretSet: 'å·²è®¾ç½®',
    secretNotSet: 'æªè®¾ç½®',
    queryPrefixTitle: 'æ¥è¯¢åç¼',
    queryPrefixPromptBody: 'å¨åµå¥åéå å°ç¨æ·æç´¢æ¥è¯¢çå¯éåç¼ã',
    documentPrefixTitle: 'ææ¡£åç¼',
    documentPrefixPromptBody: 'å¨åµå¥åéå å°å·²ç´¢å¼è®°å¿åçå¯éåç¼ã',
    openAi: {
      baseUrlTitle: 'åºç¡ URL',
      baseUrlPromptBody: 'è¾å¥å¼å®¹ OpenAI çåµå¥ç«¯ç¹åºç¡ URLã',
      modelTitle: 'è¿ç¨æ¨¡å',
      modelPromptBody: 'è¾å¥è¦åè¿ç¨ç«¯ç¹è¯·æ±çåµå¥æ¨¡å IDã',
      apiKeyTitle: 'API å¯é¥',
      apiKeyPromptBody: 'è¾å¥è¿ç¨åµå¥ç«¯ç¹ä½¿ç¨ç API å¯é¥ã',
      dimensionsTitle: 'ç»´åº¦',
      dimensionsPromptBody: 'æ¯æè¯¥è®¾ç½®çç«¯ç¹å¯éçè¾åºç»´åº¦è¦çã',
    },
    advanced: {
      ftsWeightTitle: 'ææ¬æåæé',
      ftsWeightPromptBody: 'åå¹¶ç»ææ¶ SQLite å¨ææåçç¸å¯¹æéã',
      embeddingWeightTitle: 'åµå¥æåæé',
      embeddingWeightPromptBody: 'åå¹¶ç»ææ¶åµå¥ç¸ä¼¼åº¦çç¸å¯¹æéã',
    },
  },
} as const;

const promptLibraryUxRefinementTranslationExtension = {
  zhHans: {
    promptsSubtitle: 'å¯å¤ç¨çæç¤ºè¯ææ¡£',
    skillsSubtitle: 'å¯å¤ç¨çæè½å',
    addPrompt: 'æ·»å æ°æç¤ºè¯',
    addPromptSubtitle: 'åå»ºæ°çæç¤ºè¯ææ¡£',
    addSkill: 'æ·»å æ°æè½',
    addSkillSubtitle: 'åå»ºæ°çæè½å',
    newTemplateSubtitle: 'åå»ºå¯å¤ç¨çææ æ¨¡æ¿',
    noPrompts: 'è¿æ²¡ææç¤ºè¯',
    noPromptsSubtitle: 'åå»ºä¸ä¸ªæç¤ºè¯ï¼å¼å§æå»ºæ¨¡æ¿åç³»ç»æç¤ºè¡¥ååå®¹ã',
    noSkills: 'è¿æ²¡ææè½',
    noSkillsSubtitle: 'åå»ºä¸ä¸ªæè½åï¼ä»¥å¤ç¨ SKILL.md æä»¤ã',
    imported: 'å·²å¯¼å¥',
    builtIn: 'åç½®',
    general: 'å¸¸è§',
    promptNameLabel: 'æç¤ºè¯åç§°',
    promptContent: 'æç¤ºè¯åå®¹',
    skillNameLabel: 'æè½åç§°',
    skillContent: 'SKILL.md åå®¹',
    supportingFiles: 'æ¯ææä»¶',
    supportingFilesEmptyTitle: 'è¿æ²¡ææ¯ææä»¶',
    supportingFilesEmptySubtitle: 'æ·»å å¯å¤ç¨æä»¶ï¼ä»¥ä¾¿éæ­¤æè½ä¸èµ·å¯¼åºã',
    supportingFilesSaveFirstTitle: 'è¯·åä¿å­æ­¤æè½',
    supportingFilesSaveFirstSubtitle: 'ååå»ºæè½ï¼åæ·»å æ¯ææä»¶ã',
    addSupportingFile: 'æ·»å æ¯ææä»¶',
    addSupportingFileSubtitle: 'å¨æ­¤æè½åä¸­åå»ºå¦ä¸ä¸ªæä»¶',
    editSupportingFile: 'ç¼è¾æ¯ææä»¶',
    newSupportingFile: 'æ°å»ºæ¯ææä»¶',
    supportingFilePathLabel: 'æä»¶è·¯å¾',
    supportingFilePathPlaceholder: 'templates/review.md',
    supportingFileContent: 'æä»¶åå®¹',
    supportingFileTextSubtitle: 'ææ¬æä»¶',
    supportingFileBinarySubtitle: 'äºè¿å¶æä»¶ Â· ä»å¯¼åº',
    deleteSupportingFileTitle: 'å é¤æ¯ææä»¶ï¼',
    deleteSupportingFileConfirm: 'è¿ä¼ä»æè½åä¸­ç§»é¤æ­¤æä»¶ã',
    linkedAssetsCount: ({ count }: { count: number }) => `${count} ä¸ªå¯¼åº`,
    manageExternalAssets: 'ç®¡çå¤é¨èµæº',
    deleteLibraryItemTitle: 'å é¤èµæåºæ¡ç®ï¼',
    deleteLibraryItemBody: 'è¿ä¼ä»èµæåºä¸­ç§»é¤è¯¥æ¡ç®ï¼å¹¶åæ¶å¼ç¨å®çæ¨¡æ¿æç³»ç»æç¤ºè¡¥ååå®¹ã',
    folders: 'æä»¶å¤¹',
    foldersSubtitle: 'ç¨å½åæä»¶å¤¹æ´çæç¤ºè¯åæè½',
    addFolder: 'æ·»å æä»¶å¤¹',
    addFolderSubtitle: 'ä¸ºèµæåºæ¡ç®åå»ºå¯å¤ç¨æä»¶å¤¹',
    foldersEmptyTitle: 'è¿æ²¡ææä»¶å¤¹',
    foldersEmptySubtitle: 'åå»ºæä»¶å¤¹æ¥æ´çæç¤ºè¯åæè½ã',
    renameFolder: 'éå½åæä»¶å¤¹',
    deleteFolderTitle: 'å é¤æä»¶å¤¹ï¼',
    deleteFolderBody: 'è¿ä¼ç§»é¤å½åä½¿ç¨æ­¤æä»¶å¤¹çæç¤ºè¯åæè½ä¸çæä»¶å¤¹å³èã',
    folderUsageCount: ({ count }: { count: number }) => `${count} ä¸ªæ¡ç®`,
    folderLabel: 'æä»¶å¤¹',
    folderPlaceholder: 'æä»¶å¤¹åç§°',
    tagsLabel: 'æ ç­¾',
    tagsPlaceholder: 'æ ç­¾ä¸, æ ç­¾äº',
    addToStackSubtitle: 'éæ©è¦æ·»å å°è¿éçæç¤ºè¯ææè½',
    externalAssetsImportAction: 'å¯¼å¥',
    externalAssetsLinkedTo: ({ title }: { title: string }) => `å·²é¾æ¥å° ${title}`,
    externalAssetsExportTarget: 'ç®æ ',
    externalAssetsInstallMethod: 'å®è£æ¹å¼',
    externalAssetsInstallMethodCopy: 'å¤å¶æä»¶',
    externalAssetsInstallMethodCopySubtitle: 'å°ç¬ç«å¯æ¬åå¥æéç®æ ä½ç½®',
    externalAssetsInstallMethodSymlink: 'ç¬¦å·é¾æ¥ï¼æ¨èï¼',
    externalAssetsInstallMethodSymlinkSubtitle: 'å°ç®æ é¾æ¥å° Happier ç®¡ççå¯æ¬ï¼ä¾¿äºåç»­æ´æ°',
    registriesAddGitSourceSubtitle: 'æ·»å  Git ä»åºææ¬å°æ£åºä½ä¸ºæ³¨åè¡¨æ¥æº',
    registriesSourceTitleLabel: 'æ¥æºæ é¢',
    registriesSourceUrlLabel: 'ä»åº URL ææ¬å°è·¯å¾',
    registriesSearchLabel: 'æç´¢æ³¨åè¡¨',
    registriesSearchPlaceholder: 'æç´¢æè½ï¼ä¾å¦ï¼designï¼',
    registriesItemSource: 'æ¥æºä»åº',
    registriesItemPath: 'æ³¨åè¡¨è·¯å¾',
    registriesItemFiles: 'æ¯ææä»¶',
    registriesItemPreview: 'SKILL.md é¢è§',
    registriesItemPreviewUnavailable: 'æ­¤æ³¨åè¡¨æ¡ç®æ²¡æå¯ç¨ç SKILL.md é¢è§ã',
    registriesItemImportSubtitle: 'å°æ­¤æè½åå¯¼å¥ Happier èµæåº',
    registriesItemInstallAction: 'å®è£å°æºå¨',
    registriesItemInstallConfirmTitle: 'å®è£æ­¤æ³¨åè¡¨æ¡ç®ï¼',
    registriesItemInstallConfirmBody: 'è¿ä¼åææè½å¯¼å¥ä½ çèµæåºï¼åå®è£å°æéæºå¨ç®æ ã',
    templateTargetPromptLabel: 'æç¤ºè¯',
    templateTargetPromptPlaceholder: 'éæ©ä¸ä¸ªæç¤ºè¯',
    editSelectedPrompt: 'ç¼è¾æéæç¤ºè¯',
    editSelectedPromptDisabled: 'è¯·åéæ©ä¸ä¸ªæç¤ºè¯',
    templateNameLabel: 'æ¨¡æ¿åç§°',
    templateTokenLabel: 'ææ å½ä»¤',
    templatesEmptyTitle: 'è¿æ²¡ææ¨¡æ¿',
    templatesEmptySubtitle: 'åå»ºä¸ä¸ªææ æ¨¡æ¿ä»¥ä¾¿å¿«éæå¥æç¤ºè¯ã',
    librarySearchPlaceholder: 'æç´¢èµæåº',
  },
} as const;

const sessionHandoffTranslationExtensions = {
  'zh-Hans': {
    transferSessionData: {
      title: "ä¼ è¾ä¼è¯æ°æ®",
      subtitle: "å°æ­¤ä¼è¯çå¯¹è¯åå²å¤å¶å°å¦ä¸å°æºå¨ãå¦æé£éå·²æè®°å½ï¼è¯·å³é­æ­¤éé¡¹ã",
      checking: "æ­£å¨æ£æ¥ä¸¤å°æºå¨æ¯å¦æ¯æâ¦",
      agentRequiresTransfer: "æ­¤æºè½ä½éè¦å¨æºå¨ä¹é´ä¼ è¾ä¼è¯æ°æ®ã",
      updateRequired: "è¯·æ´æ°ä¸¤å°æºå¨ä¸ç Happier ä»¥å³é­æ­¤éé¡¹ã",
      sessionMissing: "ç®æ æºå¨ä¸æ²¡ææ­¤ä¼è¯çå¯¹è¯åå²ãè¯·å¼å¯âä¼ è¾ä¼è¯æ°æ®âåéè¯ã",
      workspaceRequiresTransfer: "è¯·å¼å¯âä¼ è¾ä¼è¯æ°æ®âä»¥å¤å¶æåæ­¥å·¥ä½åºæä»¶ã",
    },
    activeWarning: {
      title: 'æ­¤ä¼è¯ä»å¨æ­¤è®¾å¤ä¸è¿è¡',
      message: 'å¼å§ç§»äº¤åï¼Happier ä¼åå¨è¿å°è®¾å¤ä¸åæ­¢æ­¤ä¼è¯ï¼ç¶ååå°å¶è½¬ç§»å°æéè®¾å¤ã',
      confirm: 'å¨æ­¤åæ­¢å¹¶ç§»äº¤',
    },
    progress: {
      title: 'æ­£å¨ç§»äº¤ä¼è¯',
      message: 'æ­£å¨åå¤ç®æ æºå¨å¹¶è¿ç§»ä¼è¯ç¶æã',
      planned: 'å·²è®¡å',
      transferred: 'å·²ä¼ è¾',
      remaining: 'å©ä½',
      timeline: {
        scanSource: 'æ«ææº',
        plan: 'è§åæ´æ¹',
        transferBlobs: 'ä¼ è¾æä»¶',
        stageTarget: 'åå¤ç®æ ',
        apply: 'åºç¨æ´æ¹',
        importSession: 'å¯¼å¥ä¼è¯',
        finalize: 'å®æ',
      },
    },
    failure: {
      title: 'ä¼è¯ç§»äº¤å¤±è´¥',
      message: 'æ æ³å®æç§»äº¤ãä½ å¯ä»¥éè¯è¿æ¬¡ä¼ è¾ã',
    },
    recovery: {
      title: 'æ­¤è®¾å¤ä¸çä¼è¯å¨ç§»äº¤å®æåå·²åæ­¢',
      messageAfterSourceStop:
        'Happier å·²ç»å¨è¿å°è®¾å¤ä¸åæ­¢äºæ­¤ä¼è¯ï¼ä½æªè½å¨ç®æ è®¾å¤ä¸å®æå¯å¨ãä½ å¯ä»¥å¨è¿ééæ°å¯å¨ï¼æå¨æ¢å¤ç®æ è®¾å¤æé´ä¿æå¶åæ­¢ç¶æã',
      restartOnSource: 'å¨æºç«¯éå¯',
      keepStopped: 'ä¿æåæ­¢',
    },
  },
} as const;

const settingsSessionHandoffTranslationExtensions = {
  'zh-Hans': {
    title: 'ä¼è¯ç§»äº¤',
    groupTitle: 'ä¼è¯ç§»äº¤',
    groupFooter: 'éæ©å¨æºå¨ä¹é´ç§»å¨ä¼è¯æ¶ä½¿ç¨çé»è®¤éé¡¹ã',
    entrySubtitle: 'æå¼ç§»äº¤é»è®¤è®¾ç½®',
    workspaceTransfer: {
      groupTitle: 'å·¥ä½åºä¼ è¾',
      groupFooter: 'å³å®ç§»äº¤æ¶æ¯å¦å¤å¶å·¥ä½åºï¼ä»¥åé»è®¤å¦ä½å¤çå²çªã',
      title: 'ä¼ è¾å·¥ä½åº',
      enabledSubtitle: 'é»è®¤å°å·¥ä½åºå¤å¶å°ç®æ æºå¨ã',
      disabledSubtitle: 'é»è®¤ä¿æç®æ å·¥ä½åºä¸åã',
      strategy: {
        title: 'å·¥ä½åºä¼ è¾ç­ç¥',
        subtitle: 'éæ©ä¼ è¾å®æ´å¿«ç§ï¼æåªåæ­¥åæ´ã',
        transferSnapshotTitle: 'ä¼ è¾å¿«ç§',
        transferSnapshotSubtitle: 'å¯¼åºå¹¶ä¼ è¾å®æ´çå·¥ä½åºå¿«ç§ã',
        syncChangesTitle: 'åæ­¥åæ´',
        syncChangesSubtitle: 'æ¯è¾æºåç®æ å·¥ä½åºï¼åªåºç¨æéçåååæ´ã',
      },
    },
    conflictPolicy: {
      title: 'å·¥ä½åºå²çªç­ç¥',
      subtitle: 'éæ©å½ç®æ è·¯å¾å·²å­å¨æ¶è¦æ§è¡çæä½ã',
      createSiblingCopyTitle: 'åå»ºåçº§å¯æ¬',
      createSiblingCopySubtitle: 'ä¿çç°æç®æ è·¯å¾ï¼å¹¶ä¸ºè¿æ¬¡ç§»äº¤åå»ºä¸ä¸ªåçº§å¯æ¬ã',
      replaceExistingTitle: 'æ¿æ¢ç°æè·¯å¾',
      replaceExistingSubtitle: 'ç¡®è®¤åæ¿æ¢ç°æç®æ è·¯å¾ã',
    },
    includeIgnoredMode: {
      title: 'å·²å¿½ç¥æä»¶',
      subtitle: 'éæ©å¨ä¼ è¾å·¥ä½åºæ¶å¦ä½å¤çè¢« git å¿½ç¥çæä»¶ã',
      excludeTitle: 'æé¤å·²å¿½ç¥æä»¶',
      excludeSubtitle: 'é»è®¤è·³è¿å·²å¿½ç¥æä»¶ã',
      includeSelectedTitle: 'åå«éå®çå·²å¿½ç¥æä»¶',
      includeSelectedSubtitle: 'åªå¤å¶ä¸å·²éç½® glob å¹éçå·²å¿½ç¥è·¯å¾ã',
      globsTitle: 'å·²å¿½ç¥æä»¶åå« glob',
      globsPlaceholder: 'dist/**, .env.local',
    },
    directTargetMode: {
      title: 'ç´æ¥ä¼è¯ç®æ æ¨¡å¼',
      subtitle: 'éæ©ç§»äº¤ç´æ¥ä¼è¯æ¶åºæ§è¡çæä½ã',
      groupTitle: 'ç´æ¥ä¼è¯ç§»äº¤',
      groupFooter: 'ä»å¨æºä¼è¯å½åä¸ºç´æ¥ä¼è¯æ¶éç¨ã',
      keepDirectTitle: 'ä¿æç´æ¥æ¨¡å¼',
      keepDirectSubtitle: 'å½æä¾åæ¯ææ¶ï¼å°ç®æ æ¢å¤ä¸ºç´æ¥ä¼è¯ã',
      convertToPersistedTitle: 'è½¬æ¢ä¸º Happier',
      convertToPersistedSubtitle: 'å¯¼å¥ä¼è¯è®°å½ï¼å¹¶ä½ä¸º Happier ä¼è¯ç»§ç»­ã',
    },
  },
} as const;

/**
 * Chinese plural helper function
 * @param options - Object containing count, singular, and plural forms
 * @returns The appropriate form based on count
 */
function plural({
  count,
  singular,
  plural,
}: {
  count: number;
  singular: string;
  plural: string;
}): string {
  return count === 1 ? singular : plural;
}

export const zhHans: TranslationStructure = {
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
            composerAbortConfirm: 'ç¡®è®¤ä¸­æ­¢',
            composerFocus: 'èç¦è¾å¥æ¡',
            composerSendImmediate: 'åæ¢åéæ¹å¼ï¼æé / å¼å¯¼ï¼',
            composerSendInterrupt: 'ä¸­æ­å¹¶åé',
            composerSendAlternateAfterSend: "åéå¹¶å¼å§å¦ä¸ä¸ª / æå¼",
            composerSendPending: 'åéå°å¾å¤çéå',
            commandPaletteOpen: 'æå¼å½ä»¤é¢æ¿',
            modeCycle: 'åæ¢æ¨¡å¼',
            shortcutsHelpOpen: 'æå¼å¿«æ·é®å¸®å©',
            sessionNew: 'åå»ºæ°ä¼è¯',
            sessionMruNext: 'ä¸ä¸ä¸ªæè¿ä¼è¯',
            sessionMruPrevious: 'ä¸ä¸ä¸ªæè¿ä¼è¯',
            sessionVisibleNext: 'ä¸ä¸ä¸ªå¯è§ä¼è¯',
            sessionVisiblePrevious: 'ä¸ä¸ä¸ªå¯è§ä¼è¯',
            sessionsRowMoveUp: 'Move selected row up',
            sessionsRowMoveDown: 'Move selected row down',
            sessionsRowMoveToFolder: 'Move selected row to folder',
            sessionsRowMoveToWorkspaceRoot: 'Move selected row to workspace root',
            sessionsSelectionToggleFocused: 'éæ©èç¦çä¼è¯',
            sessionsSelectionExtendUp: 'åä¸æ©å±ä¼è¯éæ©',
            sessionsSelectionExtendDown: 'åä¸æ©å±ä¼è¯éæ©',
            sessionsSelectionSelectAll: 'éæ©ææå¯è§ä¼è¯',
            sessionsSelectionClear: 'æ¸é¤ä¼è¯éæ©',
            settingsOpen: 'æå¼è®¾ç½®',
            transcriptScrollBottom: 'æ»å¨å°è½¬å½åºé¨',
            transcriptScrollPageDown: 'è½¬å½åä¸ç¿»é¡µ',
            transcriptScrollPageUp: 'è½¬å½åä¸ç¿»é¡µ',
            transcriptScrollTop: 'æ»å¨å°è½¬å½é¡¶é¨',
        },
    },

  tabs: {
    // Tab navigation labels
    inbox: "æ¶ä»¶ç®±",
    friends: "å¥½å",
    sessions: "ä¼è¯",
    settings: "è®¾ç½®",
  },

  transcript: {

    quote: {

      action: 'å¼ç¨',

      actionA11y: 'å¨æ¶æ¯ä¸­å¼ç¨æéææ¬',

    },

    selection: {

      enterA11y: 'è¿å¥éæ©æ¨¡å¼',

      exitA11y: 'éåºéæ©æ¨¡å¼',

      rowA11y: ({ role, preview }: { role: string; preview: string }) => `${role}: ${preview}`,

      selectedCount: ({ count }: { count: number }) => count === 1 ? 'å·²éæ© 1 æ¡æ¶æ¯' : `å·²éæ© ${count} æ¡æ¶æ¯`,

      selectAll: 'å¨é',

      deselectAll: 'åæ¶å¨é',

      cancel: 'åæ¶',

      copy: 'å¤å¶',

      copyA11y: ({ count }: { count: number }) => count === 1 ? 'å¤å¶ 1 æ¡æ¶æ¯' : `å¤å¶ ${count} æ¡æ¶æ¯`,

      send: 'åé',

      sendA11y: ({ count }: { count: number }) => count === 1 ? 'å° 1 æ¡æ¶æ¯åéå°å¦ä¸ä¸ªä¼è¯' : `å° ${count} æ¡æ¶æ¯åéå°å¦ä¸ä¸ªä¼è¯`,

      copySuccess: 'å·²å¤å¶',

      copyFailed: 'å¤å¶å¤±è´¥',

      sendTo: {

        modalTitle: 'åéå°ä¼è¯',

        modalSubtitle: 'å°æéæ¶æ¯è¿½å å°å¦ä¸ä¸ªä¼è¯èç¨¿',

        newSession: 'æ°ä¼è¯',

        newSessionSubtitle: 'è¿½å å°æ°ä¼è¯èç¨¿',

        searchPlaceholder: 'æç´¢ä¼è¯...',

        noResults: 'æ²¡æå¹éçä¼è¯',

        currentExcluded: 'å½åä¼è¯æªæ¾ç¤º',

        preview: 'é¢è§',

        previewNote: 'è¿å°æ¾ç¤ºå¨ç®æ è¾å¥æ¡ä¸­',

        addNote: 'æ·»å å¤æ³¨ï¼å¯éï¼',

        addNotePlaceholder: 'è¾å¥è¦æ·»å å°å¼å¤´çå¤æ³¨...',

        send: 'åé',

        cancel: 'åæ¶',

        sendFailed: 'åéå¤±è´¥',

        sendSuccessNavigating: 'å·²åé â æ­£å¨æå¼ä¼è¯',

      },

    },

    progress: {

      catchingUp: 'æ­£å¨è¿½èµ¶â¦',

    },

    unsupportedContent: {
      unparsedUserMessage: 'æ æ³è§£æçç¨æ·æ¶æ¯',
      unparsedAgentMessage: 'æ æ³è§£æçå©ææ¶æ¯',
      unsupportedAgentOutput: 'ä¸æ¯æçè¾åº',
      unsupportedTranscriptRecord: 'ä¸æ¯æçè®°å½',
    },

  },


  inbox: {
    // Inbox screen
    emptyTitle: "å·²å¨é¨å¤çå®",
    emptyDescription: "ç®åæ²¡æå¾å¤ççè¯·æ±ææ´æ°ã",
    approvals: "å®¡æ¹",
    permissions: "æé",
    errors: "éè¯¯",
    markAllRead: "å¨é¨æ ä¸ºå·²è¯»",
    openInbox: "æå¼æ¶ä»¶ç®±",
    updates: "å¨æ",
    actionOperations: {
      sections: { inProgress: "è¿è¡ä¸­", needsAttention: "éè¦å¤ç", recent: "æè¿" },
      clearRecent: "æ¸é¤æè¿è®°å½",
      status: { accepted: "å·²æ¥å", running: "è¿è¡ä¸­", succeeded: "å·²æå", failed: "å¤±è´¥", cancelled: "å·²åæ¶", reconnecting: "æ­£å¨éæ°è¿æ¥", unavailable: "ç¶æä¸å¯ç¨", setupNeedsAttention: "ä¼è¯å·²åå»ºï¼è®¾ç½®éè¦å¤ç" },
      empty: "é¿æ¶é´è¿è¡çæä½ä¼æ¾ç¤ºå¨è¿éã",
      openHint: "æå¼æä½è¯¦æ",
      stop: "åæ­¢",
      dismiss: "éè",
      stopFailed: "æ æ³åæ­¢æ­¤æä½ãå®å¯è½ä»å¨è¿è¡ã",
      detail: { status: "ç¶æ", progress: "è¿åº¦", error: "éè¯¯", warning: "è­¦å", result: "ç»æ", recoveryReference: "æ¢å¤å¼ç¨" },
    },
  },

  approvals: {
    title: "å®¡æ¹",
    untitled: "æªå½åå®¡æ¹",
    details: "è¯¦æ",
    fieldStatus: "ç¶æ",
    fieldAction: "å¨ä½",
    fieldFailureReason: "å¤±è´¥åå ",
    approve: "æ¹å",
    reject: "æç»",
    loadError: "å è½½å®¡æ¹å¤±è´¥ã",
    decisionError: "æ´æ°å®¡æ¹å¤±è´¥ã",
    confirmApproveTitle: "æ¹åè¯·æ±ï¼",
    confirmApproveBody: "è¿å°æ§è¡æè¯·æ±çå¨ä½ã",
    confirmRejectTitle: "æç»è¯·æ±ï¼",
    confirmRejectBody: "è¿å°æç»è¯¥è¯·æ±ã",
    status: {
      open: "å¾å¤ç",
      approved: "å·²æ¹å",
      rejected: "å·²æç»",
      executed: "å·²æ§è¡",
      failed: "å¤±è´¥",
      canceled: "å·²åæ¶",
    },
  },

  promptLibrary: {
    sections: "ååº",
    library: "èµæåº",
    librarySubtitle: "ç®¡çæç¤ºè¯ä¸æè½",
    create: "åå»º",
    newPrompt: "æ°å»ºæç¤ºè¯",
    newSkill: "æ°å»ºæè½",
    prompts: "æç¤ºè¯",
    skills: "æè½",
    untitledPrompt: "æªå½åæç¤ºè¯",
    untitledSkill: "æªå½åæè½",
    origin: "æ¥æº",
    schema: "ç»æ",
    editPrompt: "ç¼è¾æç¤ºè¯",
    editSkill: "ç¼è¾æè½",
    titlePlaceholder: "æ é¢",
	    saveError: "ä¿å­å¤±è´¥ã",
	    templates: "æ¨¡æ¿",
	    templatesSubtitle: "åå»ºå¹¶ç®¡ç / ææ æ¨¡æ¿",
	    newTemplate: "æ°å»ºæ¨¡æ¿",
	    stacks: "å æ ",
	    stacksSubtitle: "å°æç¤ºè¯ä¸æè½éå å°ä¼è¯åä¸ªäººèµæ",
        externalAssets: "å¤é¨èµæº",
        externalAssetsSubtitle: "ä»å·²è¿æ¥çæºå¨å¯¼å¥æè½åæç¤ºè¯èµæº",
        externalAssetsContext: "åç°ä¸ä¸æ",
        externalAssetsMachine: "æºå¨",
        externalAssetsScope: "èå´",
        externalAssetsProjectScope: "é¡¹ç®",
        externalAssetsProjectScopeSubtitle: "å¨å·¥ä½åºè·¯å¾ä¸­åç°èµæº",
        externalAssetsUserScope: "ç¨æ·",
        externalAssetsUserScopeSubtitle: "å¨ç¨æ·çº§æä»¶å¤¹ä¸­åç°èµæº",
        externalAssetsProjectDirectory: "é¡¹ç®ç®å½",
        externalAssetsProjectDirectoryRequired: "å¯¼å¥æå¯¼åºé¡¹ç®èå´èµæºåï¼è¯·åéæ©é¡¹ç®ç®å½ã",
        externalAssetsRefresh: "å·æ°å¤é¨èµæº",
        externalAssetsRefreshSubtitle: "ä¸ºæéæºå¨åèå´åç°æç¤ºè¯èµæº",
        externalAssetsTypes: "èµæºç±»å",
        externalAssetsNoMachine: "éæ©ä¸å°æºå¨ä»¥ç»§ç»­ã",
        externalAssetsNoTypes: "æ²¡æå¤é¨èµæºç±»å",
        externalAssetsNoTypesSubtitle: "è¿å°æºå¨å°æªæ´é²ä»»ä½æç¤ºè¯èµæºééå¨ã",
        externalAssetsNoItems: "æªæ¾å°å¤é¨èµæº",
        externalAssetsNoItemsSubtitle: "éæ©æºå¨ãèå´æç®å½åè¯·å·æ°ã",
        externalAssetsUnsupportedImport: "è¿éåªè½å¯¼å¥åºäº bundle çæç¤ºè¯èµæºã",
        externalAssetsExportTitle: "å¯¼åºå¤é¨èµæº",
        externalAssetsExportOptions: "å¯¼åºéé¡¹",
        externalAssetsExportType: "èµæºç±»å",
        externalAssetsExportAction: "å¯¼åº",
        externalAssetsExportConfirmTitle: "å¯¼åºå¤é¨èµæºï¼",
        externalAssetsExportConfirmBody: "è¿ä¼å°æéæç¤ºèµæºåå¥å¤é¨ä½ç½®ã",
        externalAssetsExportTargetPathPlaceholder: "ç®æ è·¯å¾ï¼ä¾å¦ review/code.mdï¼",
        externalAssetsExportTargetNamePlaceholder: "ç®æ åç§°ï¼ä¾å¦ reviewerï¼",
        externalAssetsDeleteConfirmTitle: "å é¤å¤é¨èµæºï¼",
        externalAssetsDeleteConfirmBody: "è¿ä¼ä»ç£çå é¤å·²é¾æ¥çå¤é¨èµæºã",
        externalAssetsLinkedTitle: "å·²é¾æ¥çå¤é¨èµæº",
        registries: "æ³¨åè¡¨",
        registriesSubtitle: "æµè§æè½æ³¨åè¡¨å¹¶å° bundle å¯¼å¥åºä¸­",
        registriesContext: "æ³¨åè¡¨ä¸ä¸æ",
        registriesNoMachine: "éæ©ä¸å°æºå¨ä»¥ç»§ç»­ã",
        registriesRefresh: "å·æ°æ³¨åè¡¨",
        registriesRefreshSubtitle: "ä¸ºæéæºå¨å è½½åç½®åå·²éç½®çæ³¨åè¡¨æ¥æº",
        registriesAddGitSource: "æ·»å  Git æ¥æº",
        registriesAddGitSourceAction: "ä¿å­ Git æ¥æº",
        registriesAddGitSourceActionSubtitle: "å°æ­¤ä»åºä¿å­ä¸ºæ³¨åè¡¨æ¥æº",
        registriesAddGitSourceError: "è¯·åæ¶å¡«åæ é¢åä»åº URLã",
        registriesSourceTitlePlaceholder: "æ¥æºæ é¢",
        registriesSourceUrlPlaceholder: "ä»åº URL ææ¬å°è·¯å¾",
        registriesSources: "æ¥æº",
        registriesNoSources: "æªå è½½ä»»ä½æ³¨åè¡¨æ¥æº",
        registriesNoSourcesSubtitle: "æ·»å  Git æ¥æºæå·æ°ä»¥å è½½åç½®æ¥æºã",
        registriesItems: "æ³¨åè¡¨æ¡ç®",
        registriesNoItems: "æ²¡ææ³¨åè¡¨æ¡ç®",
        registriesNoItemsSubtitle: "éæ©ä¸ä¸ªæ¥æºä»¥æ«æå¯ç¨æè½ã",
	    editTemplate: "ç¼è¾æ¨¡æ¿",
    tokenPlaceholder: "æ è®°ï¼ä¾å¦ /dailyï¼",
    codingStack: "ç¼ç å æ ",
    codingStackSubtitle: "åºç¨äºç¼ç ä¼è¯",
    voiceStack: "è¯­é³å æ ",
    voiceStackSubtitle: "åºç¨äº Happier Voice",
    profileStacks: "ä¸ªäººèµæå æ ",
    profileStacksSubtitle: ({ count }: { count: number }) => `${count} ä¸ªä¸ªäººèµæ`,
    profileStackCount: ({ count }: { count: number }) => `${count} é¡¹`,
    noProfilesTitle: "æ²¡æä¸ªäººèµæ",
    noProfilesSubtitle: "åå»ºä¸ªäººèµæä»¥ä½¿ç¨ä¸ªäººèµæå æ ã",
    stackEntries: "å æ æ¡ç®",
    stackPlacementSkill: "æè½è¯´æ",
    stackPlacementComposer: "æå¥å°ç¼è¾å¨",
    stackPlacementSystem: "è¿½å å°ç³»ç»",
    stackEmptyTitle: "æ­¤å æ ä¸ºç©º",
    stackEmptySubtitle: "æ·»å æç¤ºè¯ææè½ä»¥å¼å§ã",
    actions: "æä½",
    addToStack: "æ·»å å°å æ ",
    stackAlreadyContainsPrompt: "æ­¤å æ å·²åå«è¯¥é¡¹ã",
    stackPickerNoPrompts: "ææ æç¤ºè¯ã",
    stackPickerNoSkills: "ææ æè½ã",
    removeFromStack: "ä»å æ ç§»é¤ï¼",
    removeFromStackConfirm: "è¿å°ä»å æ ç§»é¤è¯¥é¡¹ã",
    deleteTemplate: "å é¤æ¨¡æ¿ï¼",
    deleteTemplateConfirm: "è¿å°å é¤è¯¥æ¨¡æ¿ã",
    templateTokenReserved: "è¯¥æ è®°å·²ä¿çã",
    templateTokenConflictsWithAction: "è¯¥æ è®°ä¸åç½®æä½å²çªã",
    templateTokenDuplicate: "è¯¥æ è®°å·²è¢«ä½¿ç¨ã",
    templateTarget: "ç®æ æç¤ºè¯",
    templateBehavior: "è¡ä¸º",
    templateBehaviorInsert: "æå¥",
    templateBehaviorInsertOnSend: "åéæ¶æå¥",
    templateBehaviorInsertAndSend: "æå¥å¹¶åé",
    templateAllowArgs: "åè®¸åæ°",
    templateAllowArgsSubtitle: "å¯ç¨åï¼æ è®°åçææ¬ä¼ä½ä¸º $args ä¼ å¥ã",
        ...promptLibraryUxRefinementTranslationExtension.zhHans,
  },

  runs: {
    title: "è¿è¡",
    empty: "ææ è¿è¡è®°å½ã",
    groupLabel: ({ groupId }: { groupId: string }) => `ç» ${groupId}`,
    showFinished: "æ¾ç¤ºå·²å®æ",
    unknownMachine: "æªç¥æºå¨",
    failedToLoad: "å è½½è¿è¡å¤±è´¥",
    noMachinesAvailable: "æ²¡æå¯ç¨çæºå¨ã",
    serverTitle: ({ serverId }: { serverId: string }) => `æå¡å¨ ${serverId}`,
    machinesSubtitle: "æºå¨",
    openMachine: "æå¼æºå¨",
    a11y: {
      toggleFinished: "åæ¢å·²å®æè¿è¡",
      refresh: "å·æ°è¿è¡",
    },
    openSession: "æå¼ä¼è¯",
    sessionTitle: ({ sessionId }: { sessionId: string }) => `ä¼è¯ ${sessionId}`,
    runLabel: ({ runId }: { runId: string }) => `è¿è¡ ${runId}`,
    detail: {
      pid: ({ pid }: { pid: number }) => `PID ${pid}`,
      cpu: ({ percent }: { percent: string }) => `${percent}% CPU`,
      memory: ({ megabytes }: { megabytes: number }) => `${megabytes} MB`,
    },
    runDetails: {
      failedToLoad: "å è½½è¿è¡å¤±è´¥",
      latestToolResultTitle: "ææ°å·¥å·ç»æ",
      a11y: {
        refreshRun: "å·æ°è¿è¡",
      },
    },
    stop: {
      stopRunA11y: "åæ­¢è¿è¡",
      stopLabel: "åæ­¢è¿è¡",
      stoppingLabel: "æ­£å¨åæ­¢â¦",
      stopRunFailedTitle: "åæ­¢è¿è¡å¤±è´¥",
      stopRunFailedBody:
        "éè¿ä¼è¯ RPC åæ­¢è¯¥è¿è¡å¤±è´¥ãæ¯å¦æ¹ä¸ºåæ­¢æ´ä¸ªä¼è¯è¿ç¨ï¼è¿å°æ§è¡ç ´åæ§æä½ï¼å¹¶åæ­¢è¯¥ä¼è¯ä¸­çææè¿è¡ã",
      stopSession: "åæ­¢ä¼è¯",
      failedToStopRun: "æ æ³åæ­¢è¿è¡",
      failedToStopSession: "æ æ³åæ­¢ä¼è¯",
    },
    send: {
      placeholder: "åéå°è¿è¡â¦",
      a11y: {
        sendToRun: "åéå°è¿è¡",
      },
      sendLabel: "åé",
      sendingLabel: "æ­£å¨åéâ¦",
      failedToSend: "åéå¤±è´¥",
    },
    delivery: {
      title: "åéæ¹å¼",
      cardDelivery: ({ label }: { label: string }) => `åéæ¹å¼ï¼${label}`,
      steerLabel: "å¼å¯¼",
      steerHelp: "å¨è¿è¡å¿ç¢æ¶åéå¼å¯¼æ¶æ¯ï¼è¥æ¯æï¼ã",
      interruptLabel: "ä¸­æ­",
      interruptHelp: "åæ¶å½åååï¼ç¶åä½ä¸ºæ°åååéä½ çæ¶æ¯ã",
      promptLabel: "æç¤º",
    },
  },

  sessionLog: {
    title: "ä¼è¯æ¥å¿",
    devModeRequiredTitle: "éè¦å¼åèæ¨¡å¼",
    devModeRequiredBody: "è¦æ¥çä¼è¯æ¥å¿ï¼è¯·å¨è®¾ç½®ä¸­å¯ç¨å¼åèæ¨¡å¼ã",
    logPathTitle: "æ¥å¿è·¯å¾",
    unavailable: "ä¸å¯ç¨",
    logPathCopyLabel: "ä¼è¯æ¥å¿è·¯å¾",
    refreshTailTitle: "å·æ°æ¥å¿å°¾é¨",
    refreshTailSubtitle: ({ maxBytes }: { maxBytes: string }) =>
      `è¯»åæå ${maxBytes} å­è`,
    copyVisibleTitle: "å¤å¶å¯è§æ¥å¿",
    copyVisibleSubtitleLoaded: "å°å½åå°¾é¨å¤å¶å°åªè´´æ¿",
    copyVisibleSubtitleEmpty: "æªå è½½æ¥å¿åå®¹",
    copyLogLabel: "ä¼è¯æ¥å¿",
    statusTitle: "æ¥å¿ç¶æ",
    readErrorTitle: "è¯»åéè¯¯",
    tailTitle: "æ¥å¿å°¾é¨",
    tailTitleTruncated: "æ¥å¿å°¾é¨ï¼å·²æªæ­ï¼",
    noOutputYet: "ï¼ææ æ¥å¿è¾åºï¼",
    readFailed: "è¯»åä¼è¯æ¥å¿å¤±è´¥",
  },

  automations: {
    openA11y: "æå¼èªå¨å",
    gate: {
      disabledTitle: "èªå¨åå·²ç¦ç¨",
      disabledBody: "è¯·å¨è®¾ç½®ä¸­å¯ç¨ï¼ç¶åå¼å¯å®éªåè½ä¸èªå¨åã",
    },
    edit: {
      title: "ç¼è¾èªå¨å",
      saveAutomationLabel: "ä¿å­èªå¨å",
      messageLabel: "æ¶æ¯",
      messagePlaceholder: "è¦åéçæ¶æ¯",
      messageHelpText: "è¯¥æ¶æ¯å°ä½ä¸ºå¾åéçç¨æ·æ¶æ¯æå¥ä¼è¯éåã",
      updateFailed: "æ´æ°èªå¨åå¤±è´¥ã",
      loadTemplateFailed: "å è½½èªå¨åæ¨¡æ¿å¤±è´¥ã",
    },
    form: {
      groupAutomationTitle: "èªå¨å",
      groupScheduleTitle: "è®¡å",
      toggleEnableTitle: "å¯ç¨èªå¨å",
      toggleEnableSubtitle:
        "å°æ­¤æ°ä¼è¯æ¨¡æ¿åå»ºä¸ºè®¡åèªå¨åï¼èä¸æ¯ç«å³å¼å§ã",
      toggleEnabledTitle: "å·²å¯ç¨",
      toggleEnabledSubtitle: "ç¦ç¨åï¼å°ä¸ä¼æ§è¡ä»»ä½è®¡åè¿è¡ã",
      labels: {
        name: "åç§°",
        descriptionOptional: "æè¿°ï¼å¯éï¼",
        everyMinutes: "æ¯éï¼åéï¼",
        cronExpression: "CRON è¡¨è¾¾å¼",
        timezoneOptional: "æ¶åºï¼å¯éï¼",
      },
      placeholders: {
        name: "æ»ç»æè¿æ´»å¨",
        description: "ç»èªå·±çå¤æ³¨",
        everyMinutes: "60",
        cronExpression: "*/5 * * * *",
        timezone: "UTC æ America/New_York",
      },
      schedule: {
        intervalTitle: "é´é",
        intervalSubtitle: "æ¯ N åéè¿è¡ä¸æ¬¡ã",
        cronTitle: "Cron è¡¨è¾¾å¼",
        cronSubtitle: "é«çº§è®¡åè¡¨è¾¾å¼ã",
        manualTitle: "æå¨",
        manualSubtitle: "ä»å¨åºç¨ãAPI æ CLI è§¦åæ¶è¿è¡ã",
        cronHelpText: "æ å 5 æ®µ cronï¼åé å°æ¶ ææ¥ æ ææã",
      },
      sentence: {
        run: "è¿è¡",
        every: "æ¯é",
        onSchedule: "æè®¡å",
        runEvery: "è¿è¡é´é",
        minutes: "åé",
        presets: "é¢è®¾",
        intervalUnits: {
          minutes: "åé",
          hours: "å°æ¶",
          days: "å¤©",
        },
        cronFieldGuide: {
          minute: "åé",
          hour: "å°æ¶",
          dayOfMonth: "æ¥æ",
          month: "æä»½",
          weekday: "ææ",
        },
        useCron: "æ¹ç¨ cron è¡¨è¾¾å¼",
        useInterval: "åæ¢å°é´é",
        addNotes: "æ·»å å¤æ³¨",
        notes: "å¤æ³¨",
        localTimezone: "æ¬å°æ¶é´",
        scheduleControlA11y: "ç¼è¾èªå¨åè®¡å",
        intervalValue: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `${minutes / (24 * 60)} å¤©`;
          if (minutes === 60) return "1 å°æ¶";
          if (minutes % 60 === 0) return `${minutes / 60} å°æ¶`;
          return `${minutes} åé`;
        },
        intervalCadence: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `æ¯ ${minutes / (24 * 60)} å¤©`;
          if (minutes === 60) return "æ¯å°æ¶";
          if (minutes % 60 === 0) return `æ¯ ${minutes / 60} å°æ¶`;
          return `æ¯ ${minutes} åé`;
        },
        cronPresets: {
          weekdays9am: "å·¥ä½æ¥ 9:00",
          hourly: "æ¯å°æ¶",
          monday9am: "å¨ä¸ 9:00",
          dailyMidnight: "æ¯å¤©åå¤",
        },
        cronCadences: {
          weekdays9am: "å·¥ä½æ¥ 9:00",
          hourly: "æ¯å°æ¶",
          monday9am: "æ¯å¨ä¸ 9:00",
          dailyMidnight: "æ¯å¤©åå¤",
        },
        cronCadenceExpression: ({ expression }: { expression: string }) => `æ cron è®¡å ${expression}`,
        timezone: ({ timezone }: { timezone: string }) => `æ¶åºï¼${timezone}`,
      },
    },
    session: {
      emptyTitle: "ææ èªå¨å",
      emptyBody: "æ·»å ä¸ä¸ªèªå¨åï¼å°è®¡åæ¶æ¯æå¥æ­¤ä¼è¯éåã",
      addAutomation: "æ·»å èªå¨å",
      failedToLoad: "å è½½èªå¨åå¤±è´¥ã",
    },
    screen: {
      emptyTitle: "ææ èªå¨å",
      emptyBody: "å¯å¨âæ°å»ºä¼è¯âæµç¨ä¸­åå»ºï¼ä»¥å¨æºå¨ä¸è¿è¡è®¡åä¼è¯ã",
      createAutomationA11y: "åå»ºèªå¨å",
    },
    detail: {
      invalidId: "æ æçèªå¨å IDã",
      notFound: "æªæ¾å°èªå¨åã",
      unknownDate: "æªç¥",
      notScheduled: "æªè®¡å",
      overviewGroupTitle: "æ¦è§",
      overview: {
        nameTitle: "åç§°",
        scheduleTitle: "è®¡å",
        statusTitle: "ç¶æ",
        nextRunTitle: "ä¸æ¬¡è¿è¡",
      },
      status: {
        active: "å¯ç¨",
        paused: "å·²æå",
      },
      actionsGroupTitle: "æä½",
      runNowTitle: "ç«å³è¿è¡",
      runNowQueuedBadge: "å·²æé",
      runNowQueuedLine: "å·²æéã",
      runNowQueuedSubtitle: "å·²æéãåéçå®æ¤è¿ç¨å°å¨å¯ç¨æ¶æ§è¡ã",
      pauseAutomation: "æåèªå¨å",
      resumeAutomation: "æ¢å¤èªå¨å",
      editAutomation: "ç¼è¾èªå¨å",
      deleteAutomation: "å é¤èªå¨å",
      deleteConfirmTitle: "å é¤èªå¨å",
      deleteConfirmMessage: "æ­¤èªå¨ååå¶è®¡åå°è¢«ç§»é¤ã",
      deleteConfirmButton: "å é¤",
      machineAssignmentsTitle: "æºå¨åé",
      machineAssignmentsFooter: "è³å°å¯ç¨ä¸å°æºå¨ï¼èªå¨åæè½è¿è¡ã",
      refreshFailed: "å·æ°èªå¨åå¤±è´¥ã",
      runFailed: "è¿è¡èªå¨åå¤±è´¥ã",
      deleteFailed: "å é¤èªå¨åå¤±è´¥ã",
      assignmentsUpdateFailed: "æ´æ°æºå¨åéå¤±è´¥ã",
      recentRunsTitle: "æè¿è¿è¡",
      runMeta: {
        scheduled: ({ time }: { time: string }) => `è®¡åï¼${time}`,
        updated: ({ time }: { time: string }) => `æ´æ°ï¼${time}`,
        error: ({ message }: { message: string }) => `éè¯¯ï¼${message}`,
      },
    },
    create: {
      defaultName: "å®æ¶æ¶æ¯",
      createFailed: "åå»ºèªå¨åå¤±è´¥ã",
      unavailableGroupTitle: "ä¸å¯ç¨",
      cannotCreateForSession: "æ æ³ä¸ºæ­¤ä¼è¯åå»ºèªå¨å",
      sessionNotFound: "æªæ¾å°ä¼è¯ã",
      missingMachineId: "æ­¤ä¼è¯ç¼ºå°æºå¨ IDã",
      missingResumeKey: "æ­¤ä¼è¯å°æªå è½½ç¨äºæ¢å¤çå å¯å¯é¥ã",
      createButtonTitle: "åå»ºèªå¨å",
    },
  },

  appCrash: {
      saveDiagnostics: "ä¿å­è¯æ­ä¿¡æ¯",
      diagnosticsSaveFailed: "æ æ³ä¿å­è¯æ­ä¿¡æ¯ãå´©æºè¯¦æä»ç¶å¯ç¨ãè¯·éè¯æå¤å¶è¯¦æã",
    copyFailed: "æ æ³å¤å¶å´©æºè¯¦æãè¯·éè¯ã",
    discardFailed: "æ æ³ä¸¢å¼å·²ä¿å­çå´©æºãè¯·éè¯ã",
    restartWithoutReport: "ä¸ä¿å­å¹¶éå¯",
    reportSaveFailed: "æ æ³ä¿å­å´©æºè¯¦æãè¯·å¨éå¯åå¤å¶éè¯¯è¯¦æï¼æéè¯æ¥åã",
    savedReportNotice: "å·²ä¿å­çå´©æºæ¾ç¤ºå¨ä¸æ¹ãè¯·å¨æäº¤åæ£æ¥å¹¶ç¼è¾ãæäº¤æä¸¢å¼åï¼ä¿¡æ¯ä¼ä¿çå¨æ­¤è®¾å¤ä¸ã",
    discardSavedReport: "ä¸¢å¼å·²ä¿å­çå´©æº",
    stackTruncated: "æ­¤å­æ®µä¸­çå æ å·²ç¼©ç­ãå®æ´å´©æºä¿¡æ¯ä»ä¿å­å¨æ­¤è®¾å¤ä¸ã",
    title: "åºéäº",
    subtitle: "Happier åçäºæå¤éè¯¯ãä½ å¯ä»¥éå¯åºç¨çé¢ï¼æå¤å¶è¯¦ç»ä¿¡æ¯ä»¥ä¾¿æ¯æææ¥ã",
    detailsTitle: "éè¯¯è¯¦æ",
    restart: "éå¯åºç¨",
    restartAndReportIssue: "éå¯å¹¶æäº¤é®é¢æ¥å",
    copyDetails: "å¤å¶éè¯¯è¯¦æ",
  },

  webCryptoGate: {
    title: "éè¦å®å¨è¿æ¥",
    subtitle:
      "æ­¤é¡µé¢éè¦ WebCrypto æ¥ä¿æ¤ä½ çæ°æ®ãç±äºæµè§å¨è¦æ±å®å¨ä¸ä¸æï¼å¦ HTTPS/localhostï¼ï¼æ­¤æ¥æºæ æ³ä½¿ç¨ WebCryptoã",
    howToFix: "å¦ä½è§£å³",
    fixHttps: "éè¿ HTTPS æå¼ UIï¼æ¨èï¼ã",
    fixTunnel: "å¦éå¨å±åç½è®¿é®ï¼è¯·ä½¿ç¨ HTTPS é§éæå¸¦ TLS çååä»£çã",
    fixLocalhost: "å¦æå¨åä¸å°æºå¨ä¸è®¿é®ï¼è¯·ä½¿ç¨ http://localhostï¼åç¯å°åä¼è¢«è§ä¸ºå®å¨ï¼ã",
    currentOrigin: "å½åæ¥æº",
    secureContext: "å®å¨ä¸ä¸æ",
    copyDetails: "å¤å¶è¯¦æ",
    reload: "å·æ°",
  },

  common: {
    // Simple string constants
    add: "æ·»å ",
    edit: "ç¼è¾",
    duplicate: "å¤å¶",
    actions: "æä½",
    moreActions: "æ´å¤æä½",
    moreActionsHint: "æå¼åå«æ´å¤æä½çèå",
    cancel: "åæ¶",
    close: "å³é­",
    minimizeWindow: "æå°åçªå£",
    maximizeWindow: "æå¤§åçªå£",
    restoreWindow: "è¿åçªå£",
    closeWindow: "å³é­çªå£",
    dismissKeyboard: 'æ¶èµ·é®ç',
    open: "æå¼",
    authenticate: "è®¤è¯",
    save: "ä¿å­",
    saveAs: "å¦å­ä¸º",
		    error: "éè¯¯",
		    success: "æå",
		    info: "ä¿¡æ¯",
		    comingSoon: "å³å°æ¨åº",
		    ok: "ç¡®å®",
		    continue: "ç»§ç»­",
		    back: "è¿å",
        previous: "ä¸ä¸ä¸ª",
        next: "ä¸ä¸ä¸ª",
	    start: "å¼å§",
	    create: "åå»º",
    rename: "éå½å",
    remove: "ç§»é¤",
    update: "æ´æ°",
    commit: "æäº¤",
    history: "åå²",
      applied: "å·²åºç¨",
      signOut: "éåºç»å½",
      keep: "ä¿ç",
      use: "ä½¿ç¨",
      reset: "éç½®",
      logout: "ç»åº",
      yes: "æ¯",
      no: "å¦",
    on: "å¼å¯",
    off: "å³é­",
    discard: "æ¾å¼",
    discardChanges: "æ¾å¼æ´æ¹",
    unsavedChangesWarning: "ä½ ææªä¿å­çæ´æ¹ã",
    keepEditing: "ç»§ç»­ç¼è¾",
    version: "çæ¬",
    details: "è¯¦æ",
    copied: "å·²å¤å¶",
    copy: "å¤å¶",
    copyWithLabel: ({ label }: { label: string }) => `å¤å¶ ${label}`,
    paste: "ç²è´´",
    pasteImage: "ç²è´´å¾ç",
    expand: "å±å¼",
    collapse: "æ¶èµ·",
    command: "å½ä»¤",
    scanning: "æ«æä¸­...",
    urlPlaceholder: "https://example.com",
    home: "ä¸»é¡µ",
    message: "æ¶æ¯",
    send: "åé",
    attach: "éå ",
    addImage: "æ·»å å¾ç",
    takePhoto: "æç§",
    addFile: "æ·»å æä»¶",
    linkFile: "é¾æ¥æä»¶",
    files: "æä»¶",
    path: "è·¯å¾",
    fileViewer: "æä»¶æ¥çå¨",
    loading: "å è½½ä¸­...",
    retry: "éè¯",
    or: "æ",
    delete: "å é¤",
    deleted: "å·²å é¤",
    optional: "å¯éç",
    noMatches: "æ å¹éç»æ",
    all: "å¨é¨",
    machine: "æºå¨",
    clearSearch: "æ¸é¤æç´¢",
    refresh: "å·æ°",
    default: "é»è®¤",
    enabled: "å·²å¯ç¨",
    disabled: "å·²ç¦ç¨",
    done: "å®æ",
    reorder: "éæ°æåº",
    moveUp: "ä¸ç§»",
    moveDown: "ä¸ç§»",
    none: "â",
    unavailable: "ä¸å¯ç¨",
    dialog: "å¯¹è¯æ¡",
    requestFailed: "è¯·æ±å¤±è´¥ã",
  },

  ui: {
    resizableDockedPane: {
      resizeA11y: "è°æ´é¢æ¿å¤§å°",
      resizeHint: "ä½¿ç¨å·¦å³æ¹åé®è°æ´å¤§å°",
    },
  },

  dropdown: {
    category: {
      general: "å¸¸è§",
      results: "ç»æ",
    },
    createItem: {
      prefix: "æ·»å ",
    },
  },

  profile: {
    userProfile: "ç¨æ·èµæ",
    details: "è¯¦æ",
    firstName: "å",
    lastName: "å§",
    username: "ç¨æ·å",
    status: "ç¶æ",
  },

  status: {
    connected: "å·²è¿æ¥",
    connecting: "è¿æ¥ä¸­",
    disconnected: "å·²æ­å¼",
    error: "éè¯¯",
    online: "å¨çº¿",
    working: "æ­£å¨å·¥ä½...",
    workingRetained: "å·¥ä½ä¸­ï¼ç­å¾æ´æ°â¦",
    keptInAttention: "å·²ä¿çå¨éè¦æ³¨æ",
    archiving: "æ­£å¨å½æ¡£â¦",
    backgroundActive: ({ count }: { count: number }) => `åå°è¿è¡ ${count} é¡¹`,
    activityUnknown: "æ´»å¨ç¶æä¸å¯ç¨",
    readyForReview: "å·²å¯å®¡æ ¸",
    offline: "ç¦»çº¿",
    lastSeen: ({ time }: { time: string }) => `æåæ´»è·æ¶é´ ${time}`,
    actionRequired: "éè¦æä½",
    waitingForYourResponse: "ç­å¾ä½ çåå¤",
    permissionRequired: "éè¦æé",
    activeNow: "å½åæ´»è·",
    unknown: "æªç¥",
  },

  connectionStatus: {
    title: "è¿æ¥",
    thisComputerConnectedTo: ({ relay }: { relay: string }) => `è¿å°çµèå·²è¿æ¥å° ${relay}`,
    thisComputerRelayConnected: 'å·²è¿æ¥',
    thisComputerRelayOffline: 'ç¦»çº¿',
    thisComputerRelayNeedsAttention: 'éè¦å¤ç',
    thisComputerSetUpFor: ({ relay }: { relay: string }) => `å·²ä¸º ${relay} è®¾ç½®`,
    labels: {
      server: "æå¡å¨",
      socket: "å¥æ¥å­",
      authenticated: "å·²è®¤è¯",
      lastSync: "ä¸æ¬¡åæ­¥",
      nextRetry: "ä¸æ¬¡éè¯",
      lastError: "ä¸æ¬¡éè¯¯",
      thisComputer: 'è¿å°çµè',
    },
  },

  time: {
    justNow: "åå",
    minutesAgo: ({ count }: { count: number }) => `${count} åéå`,
    hoursAgo: ({ count }: { count: number }) => `${count} å°æ¶å`,
    nowShort: "ç°å¨",
    minutesAgoShort: ({ count }: { count: number }) => `${count}åéå`,
    hoursAgoShort: ({ count }: { count: number }) => `${count}å°æ¶å`,
    daysAgoShort: ({ count }: { count: number }) => `${count}å¤©å`,
  },

  commandMenu: {
    empty: 'æ ç»æ',
  },

  selectionList: {
    emptyMatch: "æ å¹éé¡¹",
    clearInput: "æ¸é¤",
    backTo: ({ label }: { label: string }) => `è¿å ${label}`,
    dynamicSectionError: "åºéäº",
    pathNotFound: "æªæ¾å°è·¯å¾",
    backShortcut: "è¿å",
  },

  connect: {
    restoreAccount: "æ¢å¤è´¦æ·",
    enterSecretKey: "è¯·è¾å¥å¯é¥",
    invalidSecretKey: "æ æçå¯é¥ï¼è¯·æ£æ¥åéè¯ã",
    enterUrlManually: "æå¨è¾å¥ URL",
    scanComputerQrUnavailableTitle: "æ æ³æ«æçµèç«¯äºç»´ç ",
    scanComputerQrUnavailableBody:
      "æ­¤æå¡å¨å·²ç¦ç¨è¯¥ç»å½æ¹å¼ãè¯·ä½¿ç¨ä¸æ¹çå¶ä»éé¡¹æ¢å¤ä½ çè´¦å·ã",
    scanComputerQrInstructions: "æ«æçµèç«¯ Happierï¼è®¾ç½® â æ·»å ææºï¼ä¸­æ¾ç¤ºçäºç»´ç ã",
    scanComputerQrButton: "æ«æäºç»´ç ç»å½",
    waitingForApproval: "ç­å¾ç¡®è®¤â¦",
    showQrInstead: "æ¹ä¸ºæ¾ç¤ºäºç»´ç ",
    addPhoneQrInstructions: "ç¨ Happier ææºåºç¨æ«ææ­¤äºç»´ç ï¼å¨ææºä¸ç»å½ã",
    serverUrlNotEmbeddedTitle: "å¨ææºä¸è®¾ç½®æå¡å¨",
    serverUrlNotEmbeddedBody:
      "æ­¤äºç»´ç æ æ³åå«æå¡å¨å°åï¼å ä¸ºæå¡å¨è¢«è®¾ç½®ä¸º localhostãè¯·å¨ææºä¸åå¾ è®¾ç½® â æå¡å¨ï¼æ·»å ä¸ä¸ªææºå¯è®¿é®ç URLï¼ä¾å¦å±åç½ IP æ Tailscale URLï¼ï¼ç¶ååæ«æä¸æ¬¡ã",
    pairingRequestTitle: "éå¯¹è¯·æ±",
    pairingRequestBody: "ç¡®è®¤è¯¥éªè¯ç ä¸ææºä¸æ¾ç¤ºçä¸è´ï¼ç¶åæ¹åã",
    pairingAlreadyRequestedTitle: "äºç»´ç å·²è¢«ä½¿ç¨",
    pairingAlreadyRequestedBody:
      "æ­¤äºç»´ç å·²å¨å¦ä¸é¨ææºä¸æ«æãè¯·å¨çµèä¸çææ°çäºç»´ç ã",
    deviceLabel: "è®¾å¤",
    confirmCodeLabel: "ç¡®è®¤ç ",
    approveButton: "æ¹å",
    generateNewQrCode: "çææ°çäºç»´ç ",
    pairingQrExpired: "æ­¤äºç»´ç å·²è¿æãè¯·çææ°çäºç»´ç ã",
    openMachine: "æå¼æºå¨",
    terminalUrlPlaceholder: "happier://terminal?...",
    accountUrlPlaceholder: "happier:///account?...",
    restoreQrInstructions: "å¨å·²ç»å½çè®¾å¤ä¸åå¾ è®¾ç½® â è´¦æ· å¹¶æ«ææ­¤äºç»´ç ã",
    externalAuthVerifiedTitle: ({ provider }: { provider: string }) =>
      `${provider} éªè¯å®æ`,
    externalAuthVerifiedBody: ({ provider }: { provider: string }) =>
      `æä»¬æ¾å°äºä¸ ${provider} å³èçç°æ Happier è´¦æ·ãè¦å¨æ­¤è®¾å¤ä¸å®æç»å½ï¼è¯·ä½¿ç¨äºç»´ç æä½ çå¯é¥æ¢å¤è´¦æ·å¯é¥ã`,
    restoreWithSecretKeyInstead: "æ¹ç¨å¯é¥æ¢å¤",
    restoreWithSecretKeyDescription: "è¾å¥ä½ çå¯é¥ä»¥æ¢å¤è´¦æ·è®¿é®æéã",
    lostAccessLink: "æ æ³è®¿é®ï¼",
    lostAccessTitle: "æ æ³è®¿é®ä½ çè´¦æ·ï¼",
    lostAccessBody:
      "å¦æä½ å·²æ²¡æä»»ä½è®¾å¤ä¸æ­¤è´¦æ·å³èï¼å¹¶ä¸ä¸¢å¤±äºå¯é¥ï¼ä½ å¯ä»¥éè¿èº«ä»½æä¾æ¹éç½®è´¦æ·ãè¿å°åå»ºä¸ä¸ªæ°ç Happier è´¦æ·ãæ§çå å¯åå²æ æ³æ¢å¤ã",
    lostAccessContinue: ({ provider }: { provider: string }) =>
      `ä½¿ç¨ ${provider} ç»§ç»­`,
    lostAccessConfirmTitle: "éç½®è´¦æ·ï¼",
    lostAccessConfirmBody:
      "è¿å°åå»ºä¸ä¸ªæ°è´¦æ·å¹¶éæ°ç»å®ä½ çèº«ä»½ãæ§çå å¯åå²æ æ³æ¢å¤ã",
    lostAccessConfirmButton: "éç½®å¹¶ç»§ç»­",
    secretKeyPlaceholder: "XXXXX-XXXXX-XXXXX...",
    linkNewDeviceTitle: "é¾æ¥æ°è®¾å¤",
    linkNewDeviceSubtitle: "æ«ææ°è®¾å¤ä¸æ¾ç¤ºçäºç»´ç ä»¥å°å¶é¾æ¥å°æ­¤è´¦æ·",
    pairingConnectionWarningTitle: "æå¡å¨å·²æ­å¼è¿æ¥",
    pairingConnectionWarningBody: "éå¯¹éè¦è½å¤è®¿é®æå¡å¨ãè¯·æ£æ¥è¿æ¥ï¼ææ«æå¶ä»æå¡å¨çäºç»´ç ã",
    linkNewDeviceQrInstructions: "å¨æ°è®¾å¤ä¸æå¼ Happier å¹¶æ¾ç¤ºäºç»´ç ",
    scanQrCodeOnDevice: "æ«æäºç»´ç ",
    unsupported: {
      connectTitle: ({ name }: { name: string }) => `è¿æ¥ ${name}`,
      runCommandInTerminal: "å¨ç»ç«¯ä¸­è¿è¡ä»¥ä¸å½ä»¤ï¼",
      runCommandInTerminalWithCommand: ({ command }: { command: string }) =>
        `å¨ç»ç«¯ä¸­è¿è¡ä»¥ä¸å½ä»¤ï¼\n\n${command}`,
      command: ({ name }: { name: string }) => `happier connect ${name}`,
    },
  },

  bugReports: {
    reportSession: "æ¥åæ­¤ä¼è¯çé®é¢",
    sessionPickerTitle: "ç¸å³ä¼è¯",
    sessionPickerSubtitle: "éæ©æ­¤æ¥åæ¶åçä¼è¯ã",
    sessionPickerSearchPlaceholder: "æç´¢ä¼è¯",
    sessionPickerNoResults: "æ²¡æå¹éçä¼è¯",
    noRelatedSession: "æ ç¸å³ä¼è¯",
    composer: {
      scopeChanged: "æéè´¦å·å·²æ´æ¹ãè¯·éæ°éæ©ä¼è¯ï¼åéå è¯æ­ä¿¡æ¯ã",
      addMoreDetails: "æ·»å æ´å¤è¯¦æï¼éå¡«ï¼",
      technicalInformation: "ææ¯ä¿¡æ¯",
      relatedSession: "ç¸å³ä¼è¯ï¼éå¡«ï¼",
      chooseSession: "éæ©ä¼è¯",
      changeSession: "æ´æ¢ä¼è¯",
      removeSession: "ç§»é¤ä¼è¯",
      selectedSession: "å·²éæ©ä¼è¯",
      logOptions: {
        daemonTitle: "åºç¨åå®æ¤è¿ç¨æ¥å¿",
        daemonDetail: "åºç¨æ´»å¨ï¼ä»¥åæéè®¡ç®æºåæå¡å¨çè¿æ¥æ¥å¿ã",
        sessionTitle: "Happier ä¼è¯æ¥å¿",
        sessionDetail: "æå©äºæä»¬è°æ¥æ­¤é®é¢çä¼è¯æ´»å¨ã",
        providerTitle: "æä¾åå¯¹è¯è®°å½",
        providerDetail: "éè¦æ¶éä¸æä¾åçä¼è¯å¯¹è¯è®°å½ã",
        technicalOnly: "ä»åå«ææ¯ä¿¡æ¯",
        technicalOnlyDetail: "æ­¤æ¥åä¸åå«ä»»ä½åå§æ¥å¿ã",
      },
      collection: {
        collected: "å·²éå ",
        unavailable: "ä¸å¯ç¨",
        disabled: "æªåå«",
        unsupported: "æ´æ° CLI ä»¥éå è¿äºæ¥å¿",
        skipped: "å·²è·³è¿",
        error: "æ æ³æ¶é",
      },
      alerts: {
        previewUnavailableTitle: "æ æ³é¢è§",
        previewUnavailableBody: "æ æ³æå»ºè¯æ­é¢è§ã",
        submittedTitle: "Bug æ¥åå·²æäº¤",
        submittedExistingIssueBody: ({ issueNumber, reportId }: { issueNumber: number; reportId: string }) =>
          `å·²å¨ issue #${issueNumber} åå¸è¯è®ºã\n\næ¥å ID: ${reportId}`,
        submittedNewIssueBody: ({ issueNumber, reportId }: { issueNumber: number; reportId: string }) =>
          `å·²åå»º issue #${issueNumber}ã\n\næ¥å ID: ${reportId}`,
        submitFailedTitle: "æäº¤å¤±è´¥",
        submitFailedFallbackMessage: "æ æ³æäº¤æ­¤æ¥åã",
        submitFailedBody: ({ message }: { message: string }) =>
          `${message}\n\næ¯å¦æ¹ä¸ºæå¼ä¸ä¸ªé¢å¡«ç GitHub issueï¼`,
        openFallbackIssueButton: "æå¼å¤ç¨ issue",
      },
      diagnostics: {
        title: "è¯æ­",
        subtitle: "éæ©è¦åå«çåå®¹ï¼å¹¶å¨æäº¤åé¢è§ã",
        includeTitle: "åå«è¯æ­",
        includeSubtitle: "éå å·²è±æçè°è¯èµæï¼ä»¥å å¿«å®ä½ã",
        disabledByServerSuffix: "ï¼æå¡å¨å·²ç¦ç¨ï¼",
        pasteDoctorJson: {
          title: "CLI doctor JSONï¼å¯éï¼",
          subtitle:
            "å¦æ UI æ æ³è®¿é®ä½ çæºå¨ï¼è¯·å¨çµèä¸è¿è¡ `happier doctor --json` å¹¶ç²è´´å°è¿éã",
          placeholder: '{ "capturedAt": "...", ... }',
          invalid: ({ error }: { error: string }) => `doctor JSON æ æï¼${error}`,
          valid: "doctor JSON çèµ·æ¥ææï¼å°éæ¥åä¸èµ·æäº¤ã",
        },
        previewButton: "é¢è§è¯æ­",
        preview: {
          title: "è¯æ­é¢è§",
          helper:
            "è¿äºå·¥ä»¶å°éæ¥åä¸èµ·ä¸ä¼ ï¼å·²è±æå¹¶éå¶å¤§å°ï¼ãç¹æé¡¹ç®ä»¥æ¥çå®æ´åå®¹ã",
          empty: "ä¸ä¼åéä»»ä½è¯æ­å·¥ä»¶ã",
          openArtifactA11y: ({ filename }: { filename: string }) =>
            `æå¼ ${filename}`,
        },
        kinds: {
          app: {
            title: "åºç¨è¯æ­",
            detail: "åºç¨æ§å¶å°æ¥å¿ãæè¿çç¨æ·æä½ä»¥åä¼è¯æè¦ã",
          },
          daemon: {
            title: "å®æ¤è¿ç¨è¯æ­",
            detail: "å®æ¤è¿ç¨æè¦ä»¥åæéæºå¨ä¸çæè¿å®æ¤è¿ç¨æ¥å¿ã",
          },
          stackService: {
            title: "Stack æå¡è¯æ­",
            detail: "Stack ä¸ä¸æä¸æè¿ç Stack æ¥å¿ï¼å¦å¯ç¨ï¼ã",
          },
          server: {
            title: "æå¡å¨è¯æ­",
            detail: "å½åæ´»å¨æå¡å¨çå¿«ç§ã",
          },
        },
      },
      issueDetails: {
        title: "æè¿°é®é¢",
        subtitle: "åªéæ é¢åç®ç­æè¿°å³å¯å¼å§ã",
        titleLabel: "æ é¢ï¼å¿å¡«ï¼",
        titlePlaceholder: "ç®ç­çé®é¢æ é¢",
        githubUsernameLabel: "GitHub ç¨æ·åï¼å¯éï¼",
        githubUsernamePlaceholder: "å°å¨ issue æ­£æä¸­ä½ä¸ºèç³»æ¹å¼ä½¿ç¨",
        summaryLabel: "åçäºä»ä¹ï¼ï¼å¿å¡«ï¼",
        summaryPlaceholder: "è¯·åè¯æä»¬åºäºä»ä¹é®é¢ã",
        currentBehaviorLabel: "å½åè¡ä¸ºï¼å¯éï¼",
        currentBehaviorPlaceholder: "å®éåçäºä»ä¹ï¼",
        expectedBehaviorLabel: "ææè¡ä¸ºï¼å¯éï¼",
        expectedBehaviorPlaceholder: "åºè¯¥åçä»ä¹ï¼",
        reproductionStepsLabel: "å¤ç°æ­¥éª¤ï¼å¯éï¼",
        reproductionStepsPlaceholder: "1. æå¼ Happier\n2. å¼å§ä¸ä¸ªä¼è¯\n3. ...",
        whatChangedLabel: "æè¿æä»ä¹ååï¼å¯éï¼",
        whatChangedPlaceholder: "æ´æ°ãéç½®åæ´ãæ°çè®¾ç½®æ­¥éª¤â¦â¦",
      },
      similarIssues: {
        title: "å¯è½çéå¤é®é¢",
        subtitle:
          "å¦æå¶ä¸­æä¸ªé®é¢ä¸ä½ çæåµç¸ç¬¦ï¼ä½ å¯ä»¥ææ¥åä½ä¸ºè¯è®ºåå¸ï¼èä¸æ¯æ°å¼ä¸ä¸ª issueã",
        searching: "æ­£å¨æç´¢ issueâ¦",
        selectedTitle: ({ number }: { number: number }) => `ä½¿ç¨ issue #${number}`,
        selectedSubtitle: "ç¹å»ä»¥åæ¢ååå»ºæ° issueã",
        useIssueA11y: ({ number }: { number: number }) => `ä½¿ç¨ issue #${number}`,
        issueState: {
          open: "æªå³é­",
          closed: "å·²å³é­",
        },
      },
      frequencySeverity: {
        title: "é¢çä¸ä¸¥éç¨åº¦",
        frequencyLabel: "é¢ç",
        severityLabel: "ä¸¥éç¨åº¦",
        frequency: {
          always: "æ»æ¯",
          often: "ç»å¸¸",
          sometimes: "ææ¶",
          once: "ä¸æ¬¡",
        },
        severity: {
          blocker: "é»æ­",
          high: "é«",
          medium: "ä¸­",
          low: "ä½",
        },
      },
      environment: {
        title: "ç¯å¢ï¼å¯ç¼è¾ï¼",
        appVersionLabel: "åºç¨çæ¬",
        platformLabel: "å¹³å°",
        osVersionLabel: "ç³»ç»çæ¬",
        deviceModelLabel: "è®¾å¤åå·",
        serverUrlLabel: "æå¡å¨ URL",
        serverVersionLabel: "æå¡å¨çæ¬ï¼å¯éï¼",
        deploymentTypeLabel: "é¨ç½²ç±»å",
        deploymentType: {
          cloud: "äºç«¯",
          selfHosted: "èªæç®¡",
          enterprise: "ä¼ä¸",
        },
      },
      consent: {
        title: "åéå",
        understandTitle: "åäº«æ­¤æ¥ååæéè¯æ­ä¿¡æ¯",
        understandSubtitle: "æ¥åæå­ä¼å¬å¼ãè¯æ­éä»¶ä¼ä»¥éå¬å¼æ¹å¼åéç» Happier ç»´æ¤èãä¼è¯æ¥å¿å¯è½åå«å¯¹è¯çæ®µã",
      },
      submit: {
        requiredFieldsHint: "å¡«åå¿å¡«é¡¹åæè½æäº¤ã",
        submitting: "æ­£å¨æäº¤â¦",
        addToIssue: ({ number }: { number: number }) => `æ·»å å° issue #${number}`,
        submitNew: "æäº¤ Bug æ¥å",
      },
    },
  },

  memorySearchSettings: {
    disabled: {
      footer: "å¨âåè½âä¸­å¯ç¨è®°å¿æç´¢ä»¥éç½®æ¬å°ç´¢å¼ã",
      title: "è®°å¿æç´¢å·²ç¦ç¨",
      subtitle: "æå¼ è®¾ç½® â åè½ ä»¥å¯ç¨ memory.search",
      openFeatureSettings: "æå¼åè½è®¾ç½®",
      alertTitle: "è®°å¿æç´¢å·²ç¦ç¨",
      alertBody: "å¨ è®¾ç½® â åè½ ä¸­å¯ç¨ memory.searchã",
    },
    enabled: {
      title: "å·²å¯ç¨",
      subtitle: "å¨æ­¤è®¾å¤ä¸æå»ºå¹¶ç»´æ¤æ¬å°ç´¢å¼",
      footer:
        "å¯ç¨åï¼Happier ä¼åºäºå·²è§£å¯çå¯¹è¯è®°å½å¨è®¾å¤æ¬å°æå»ºç´¢å¼ï¼ä»¥æ¯æå¿«éåå¿ä¸æç´¢ã",
    },
    budgets: {
      groupTitle: "ç£çéé¢",
      groupFooter: "éå¶æ¬å°è®°å¿ç´¢å¼å¯ä½¿ç¨çç£çç©ºé´ï¼å°½åèä¸ºå°åæ¶ï¼ã",
      mbLabel: ({ mb }: { mb: number }) => `${mb} MB`,
      lightTitle: "è½»éç´¢å¼éé¢",
      lightPromptTitle: "è½»éç´¢å¼éé¢",
      lightPromptBody: "æ­¤è®¾å¤ä¸è½»éï¼æè¦åçï¼ç´¢å¼çæå¤§ MBã",
      deepTitle: "æ·±åº¦ç´¢å¼éé¢",
      deepPromptTitle: "æ·±åº¦ç´¢å¼éé¢",
      deepPromptBody: "æ­¤è®¾å¤ä¸æ·±åº¦ï¼ååï¼ç´¢å¼çæå¤§ MBã",
    },
    privacy: {
      groupTitle: "éç§",
      groupFooter: "å¨ç¦ç¨è®°å¿æç´¢æ¶å é¤æ¬å°æ´¾çç´¢å¼åæ¨¡åç¼å­ã",
      deleteOnDisableTitle: "ç¦ç¨æ¶å é¤",
      deleteOnDisableSubtitle: "å³é­è®°å¿æç´¢æ¶ç§»é¤æ¬å°ç´¢å¼åç¼å­",
    },
    screen: {
      machineLabel: ({ machine }: { machine: string }) => `æºå¨ï¼${machine}`,
      searchPlaceholder: "æç´¢è®°å¿",
      enableLocalSearch: "å¯ç¨æ¬å°è®°å¿æç´¢",
      emptyResults: "ææ åå­ç»æ",
    },
    status: {
      title: "æ¬å°ç´¢å¼ç¶æ",
      diskUsageTitle: "ç£çä½¿ç¨æåµ",
      disabled: "æ­¤è®¾å¤å·²ç¦ç¨æ¬å°è®°å¿æç´¢",
      empty: "æ¬å°è®°å¿æç´¢å·²å¯ç¨ï¼ä½å°æªç´¢å¼å¯æç´¢åå®¹",
      indexing: "æ¬å°è®°å¿æç´¢æ­£å¨ç´¢å¼è½¬å½åå®¹",
      waiting: "æ¬å°è®°å¿æç´¢æ­£å¨ç­å¾ä¸ä¸æ¬¡ç´¢å¼è¿è¡",
      error: "æ¬å°è®°å¿æç´¢éè¦å¤ç",
      readyLight: "æ­¤è®¾å¤ä¸çè½»éç´¢å¼å·²å°±ç»ª",
      readyDeep: "æ­¤è®¾å¤ä¸çæ·±åº¦ç´¢å¼å·²å°±ç»ª",
      unavailableLight: "æ­¤è®¾å¤ä¸çè½»éç´¢å¼å°æªå°±ç»ª",
      unavailableDeep: "æ­¤è®¾å¤ä¸çæ·±åº¦ç´¢å¼å°æªå°±ç»ª",
      diskUsage: ({ lightMb, deepMb }: { lightMb: number; deepMb: number }) =>
        `è½»é ${lightMb} MB Â· æ·±åº¦ ${deepMb} MB`,
      diskUsageFormatted: ({ light, deep }: { light: string; deep: string }) => `Light ${light} Â· Deep ${deep}`,
      diskUsageUnavailable: "ç£çä½¿ç¨æåµä¸å¯ç¨",
      ...memoryEmbeddingsTranslationExtension.status,
    },
    machine: {
      title: "è®¾å¤",
      changeTitle: "æ´æ¢è®¾å¤",
      noMachine: "æ è®¾å¤",
    },
    indexMode: {
      title: "ç´¢å¼æ¨¡å¼",
      footer:
        "è½»éæ¨¡å¼åªå­å¨è¾å°çæè¦åçãæ·±åº¦æ¨¡å¼æ´å¨é¢ï¼ä½å ç¨æ´å¤ç£çã",
      triggerTitle: "æ¨¡å¼",
      options: {
        lightTitle: "è½»éï¼æ¨èï¼",
        lightSubtitle: "ä»æè¦åç",
        deepTitle: "æ·±åº¦",
        deepSubtitle: "å¨æ¬å°ç´¢å¼æ¶æ¯åç",
      },
    },
    backfill: {
      title: "åå¡«",
      footer: "æ§å¶å¯ç¨æ¬å°è®°å¿æ¶è¦ç´¢å¼å¤å°åå²è®°å½ã",
      triggerTitle: "ç­ç¥",
      options: {
        newOnlyTitle: "ä»æ°åå®¹ï¼æ¨èï¼",
        newOnlySubtitle: "ä»ç´¢å¼å¯ç¨ä¹ååå»ºçåå®¹",
        last30DaysTitle: "æè¿30å¤©",
        last30DaysSubtitle: "åå¡«æè¿çä¼è¯",
        allHistoryTitle: "å¨é¨åå²",
        allHistorySubtitle: "åå¡«å¨é¨ï¼å¯è½éè¦æ¶é´ï¼",
      },
    },
    indexContents: {
      groupTitle: "ç´¢å¼åå®¹",
      title: "å¯æç´¢åå®¹",
      subtitle: ({ sessions, lightShards, deepChunks }: { sessions: number; lightShards: number; deepChunks: number }) =>
        `${sessions} ä¸ªä¼è¯ Â· ${lightShards} ä¸ªè½»éåç Â· ${deepChunks} ä¸ªæ·±åº¦å`,
    },
    queue: {
      groupTitle: "åå¡«åéå",
      title: "ç´¢å¼éå",
      subtitle: ({ selected, queued, indexing, indexed, empty, failed, waiting }: { selected: number; queued: number; indexing: number; indexed: number; empty: number; failed: number; waiting: number }) =>
        `${selected} ä¸ªå·²éæ© Â· ${queued} ä¸ªæéä¸­ Â· ${indexing} ä¸ªæ­£å¨ç´¢å¼ Â· ${indexed} ä¸ªå·²ç´¢å¼ Â· ${empty} ä¸ªä¸ºç©º Â· ${failed} ä¸ªå¤±è´¥ Â· ${waiting} ä¸ªç­å¾ä¸­`,
      workerPhase: ({ phase }: { phase: string }) => `å½åé¶æ®µï¼${phase}`,
    },
    lastRun: {
      groupTitle: "ä¸æ¬¡ç´¢å¼è¿è¡",
      title: "ä¸æ¬¡è¿è¡",
      subtitle: ({ considered, processed, semanticRows, failures }: { considered: number; processed: number; semanticRows: number; failures: number }) =>
        `${considered} ä¸ªå·²æ£æ¥ Â· ${processed} ä¸ªå·²å¤ç Â· ${semanticRows} ä¸ªè¯­ä¹è¡ Â· ${failures} ä¸ªå¤±è´¥`,
    },
    coverage: {
      title: "åå®¹è¦çèå´",
      footer: "æ§å¶å¨æéä¼è¯ä¸­ç´¢å¼åªäºè¯­ä¹è½¬å½åå®¹ã",
      triggerTitle: "è¦çèå´",
      options: {
        fullTitle: "ææéå®åå²",
        fullSubtitle: "ç´¢å¼æ¯æ¡éå®çç¨æ·åå©ææ¶æ¯",
        latestMessagesTitle: "ææ°æ¶æ¯",
        latestMessagesSubtitle: "ä¸ºæ¯ä¸ªä¼è¯ç´¢å¼æéæ°éçè¿æè¯­ä¹æ¶æ¯",
        latestDaysTitle: "æè¿å¤©æ°",
        latestDaysSubtitle: "ç´¢å¼æè¿å¤©æ°çªå£åçè¯­ä¹æ¶æ¯",
        sinceEnabledTitle: "å¯ç¨ä»¥æ¥",
        sinceEnabledSubtitle: "ç´¢å¼å¯ç¨æ¬å°è®°å¿ååå»ºçåå®¹",
      },
    },
    contentPolicy: {
      title: "å·²ç´¢å¼åå®¹",
      footer: "é»è®¤ç´¢å¼ç¨æ·åå©ææ¶æ¯ãææçæä¾åè¯¦æä¿æå³é­ï¼é¤éæç¡®å¯ç¨ã",
      userMessagesTitle: "ç¨æ·æ¶æ¯",
      userMessagesSubtitle: "åå«ä½ ç¼åçæç¤ºååå¤",
      assistantMessagesTitle: "å©ææ¶æ¯",
      assistantMessagesSubtitle: "åå«å©æçæç»åå¤",
      reasoningTitle: "æ¨ç",
      reasoningSubtitle: "ä»å¨å®æ¤è¿ç¨æ¯ææ¶åå«æ¨çæè¦",
      toolSummariesTitle: "å·¥å·æè¦",
      toolSummariesSubtitle: "åå«ç»è¿æ¸ççå·¥å·æ´»å¨æè¦",
      toolOutputsTitle: "åå§å·¥å·è¾åº",
      toolOutputsSubtitle: "ä¿æå³é­ï¼é¤éä½ ææè®©æ¬å°ç´¢å¼åå«åå§å·¥å·è¾åºææ¬",
    },
    hints: {
      title: "è®°å¿æç¤ºçæ",
      footer: "æ§å¶è½»éè®°å¿æç´¢çæè¦åççææ¹å¼ã",
      backend: {
        title: "æè¦åç«¯",
        promptTitle: "æè¦åç«¯",
        promptBody: "è¾å¥ä¸ä¸ª execution-run åç«¯ idï¼ä¾å¦ï¼claudeãcodexï¼ã",
      },
      model: {
        title: "æè¦æ¨¡å",
        promptTitle: "æè¦æ¨¡å",
        promptBody: "è¾å¥è¦ä¼ éç»åç«¯çæ¨¡å idã",
      },
      permissions: {
        triggerTitle: "æè¦æé",
        options: {
          noToolsTitle: "æ å·¥å·ï¼æ¨èï¼",
          noToolsSubtitle: "ä»æ»ç»ææ¬",
          readOnlyTitle: "åªè¯»",
          readOnlySubtitle: "å¨æ¯ææ¶åè®¸ä¸æ¹åç¶æçå·¥å·",
        },
      },
    },
    embeddings: {
      modelTitle: "åµå¥æ¨¡å",
      promptBody: "è¾å¥æ¬å° transformers æ¨¡å idã",
      modelPlaceholder: "Xenova/all-MiniLM-L6-v2",
      ...memoryEmbeddingsTranslationExtension.embeddings,
    },
  },

  subAgentGuidance: {
    ruleEditor: {
      header: {
        newRule: "æ°è§å",
        editRule: "ç¼è¾è§å",
      },
      enabled: {
        title: "å¯ç¨",
      },
      enabledState: {
        enabled: "å·²å¯ç¨",
        disabled: "å·²ç¦ç¨",
      },
      common: {
        noPreference: "æ åå¥½",
      },
      titleField: {
        label: "æ é¢ï¼å¯éï¼",
        placeholder: "ä¾å¦ï¼UI å·¥ä½",
      },
      descriptionField: {
        label: "ä½æ¶åºè®©ä»£çè¿è¡å§æ´¾ï¼",
        placeholder: "æè¿°ä½æ¶/å¦ä½å§æ´¾â¦",
      },
      backendPicker: {
        title: "ç®æ åç«¯ï¼å¯éï¼",
        searchPlaceholder: "æç´¢åç«¯",
        noPreference: {
          subtitle: "è®©ä»£çéæ©åç«¯ã",
        },
      },
      modelPicker: {
        title: "ç®æ æ¨¡åï¼å¯éï¼",
        searchPlaceholder: "æç´¢æ¨¡å",
        noPreference: {
          subtitle: "è®©åç«¯éæ©é»è®¤æ¨¡åã",
        },
      },
      intent: {
        title: "å»ºè®®æå¾ï¼å¯éï¼",
        noPreference: {
          subtitle: "è®©ä»£çå³å®æå¾ã",
        },
        options: {
          review: {
            title: "å®¡æ¥",
            subtitle: "ä»£ç å®¡æ¥ / åç°ã",
          },
          plan: {
            title: "è§å",
            subtitle: "è§å / æ¶æã",
          },
          delegate: {
            title: "å§æ´¾",
            subtitle: "å§æ´¾ / æ§è¡ã",
          },
        },
      },
      exampleToolCalls: {
        label: "ç¤ºä¾å·¥å·è°ç¨ï¼å¯éï¼æ¯è¡ä¸ä¸ªï¼",
        placeholder: "ä¾å¦ï¼execution.run.start â¦",
      },
    },
        settings: {
      groupTitle: "å­ä»£ç",
      disabled: {
        footer:
          "Execution runs å·²ç¦ç¨ãè¯·å¨ è®¾ç½® â åè½ ä¸­å¯ç¨ Execution Runs ä»¥ä½¿ç¨å§æ´¾æå¼ã",
        enableExecutionRuns: {
          title: "å¯ç¨ Execution Runs",
          subtitle: "æå¼åè½è®¾ç½®",
        },
      },
      footer:
        "è§åä¼è¿½å å°ç³»ç»æç¤ºè¯ä¸­ï¼è®©ä¸»ä»£çç¥éä½ å¸æä½æ¶ä»¥åå¦ä½å¯å¨å­ä»£çè¿è¡ã",
      overview: {
        groupTitle: "æ¦è§",
        footer: "ä½¿ç¨æ­¤é¡µé¢éç½®å­ä»£çæå¯¼ï¼å¹¶è·³è½¬å°ç¸å³çæä¾æ¹ãåç«¯åä¼è¯è®¾ç½®ã",
        explainerTitle: "æ­¤é¡µé¢æ§å¶ä»ä¹",
        explainerSubtitle: "å­ä»£ççå§æ´¾æå¯¼ï¼ä»¥åæååæä¾æ¹å­ä»£çè®¾ç½®çé¾æ¥ã",
        happierStatusTitle: "å­ä»£ç",
        happierStatusEnabledSubtitle: "å·²å¯ç¨ãä½ å¯ä»¥ä»åæ¯æçä¼è¯ä¸­å¯å¨å­ä»£çã",
        happierStatusDisabledSubtitle: "å·²ç¦ç¨ãè¯·å¨âåè½âè®¾ç½®ä¸­å¯ç¨å­ä»£çã",
      },
      related: {
        groupTitle: "ç¸å³è®¾ç½®",
        footer: "å­ä»£çå¯å¨åæ§å¶ä¹åå³äºä¼è¯è¡ä¸ºãæä¾æ¹åå·²éç½®åç«¯ã",
        sessionTitle: "ä¼è¯è¡ä¸º",
        sessionSubtitle: "æ¶æ¯åéãå¿ç¢å¼å¯¼ååæ¾/æ¢å¤è¡ä¸ºã",
        providersTitle: "æä¾æ¹",
        providersSubtitle: "æä¾æ¹ç¸å³çè®¤è¯ãè¿è¡æ¶åä»£çè®¾ç½®ã",
        backendsTitle: "ACP ç®å½",
        backendsSubtitle: "å·²éç½®åç«¯åèªå®ä¹å¯å¨ç®æ ã",
      },
      enableInjection: {
        title: "Happier è¿è¡æä»¤",
        subtitle: "å³é­åï¼ç¼ç ä»£ççç³»ç»æç¤ºè¯ä¸­å°ç§»é¤åçä¼åè·¯ç±è¯´æå Happier è¿è¡æºå¶ã",
      },
      notifyParentOnCompletion: { title: 'è¿è¡å®ææ¶éç¥ç¶ä»£ç', subtitle: 'åç¶ä»£çåéç»æåçå®æäºä»¶ã' },
      characterBudget: {
        title: "èªå®ä¹è§åå­ç¬¦ä¸é",
        subtitle: ({ value }: { value: string }) => `${value} ä¸ªå­ç¬¦`,
        promptTitle: "èªå®ä¹è§åå­ç¬¦ä¸é",
        promptBody: "ç³»ç»æç¤ºè¯ä¸­èªå®ä¹è¿è¡è§åçæå¤§å­ç¬¦æ°ã",
      },
      rules: {
        groupTitle: "æå¼è§å",
        footerEnabled: "ç¹å»è§åä»¥ç¼è¾ãä»£çä¼å°å¶ä½ä¸ºå§æ´¾æç¤ºã",
        footerDisabled: "å¯ç¨æ³¨å¥ä»¥æ¿æ´»è§åã",
        emptyTitle: "è¿æ²¡æè§å",
        emptySubtitle: "æ·»å è§åä»¥æå¯¼å§æ´¾ã",
        addRuleTitle: "æ·»å è§å",
        addRuleSubtitle: "åå»ºæ°çæå¼è§å",
        untitled: "æªå½åè§å",
        descriptionFallback: "æè¿°ä½æ¶å§æ´¾ã",
        tapToEdit: "ç¹å»ç¼è¾",
        meta: {
          target: ({ value }: { value: string }) => `ç®æ ï¼${value}`,
          model: ({ value }: { value: string }) => `æ¨¡åï¼${value}`,
          intent: ({ value }: { value: string }) => `æå¾ï¼${value}`,
        },
      },
      preview: {
        title: "é¢è§",
        footer: "è¿æ¯è¿½å å°ç³»ç»æç¤ºè¯ä¸­çï¼æªæ­åçï¼ææ¬ã",
        systemPromptLabel: "ç³»ç»æç¤ºè¯ï¼å·²è¿½å ï¼",
      },
      providers: {
        claude: {
          title: "Claude å¢éä»£ç",
          footer: "æä¾æ¹ç¹å®çå­ä»£çè¡ä¸ºä»ç±æä¾æ¹è®¾ç½®é¡µé¢è´è´£ã",
          openTitle: "Claude å­ä»£çéé¡¹",
          openSubtitle: "ç®¡ç Agent Teams åå¶ä» Claude ç¹å®çå­ä»£çè¡ä¸ºã",
        },
      },
    },
  },

  settings: {
    title: "è®¾ç½®",

    // Main settings hub category groups
    profileAndAccount: 'ä¸ªäººèµæä¸è´¦å·',
    aiAndAgents: 'AI ä¸ä»£ç',
    sessionsBehavior: 'ä¼è¯ä¸è¡ä¸º',
    general: 'å¸¸è§',
    filesAndSourceControl: 'æä»¶ä¸æºä»£ç ç®¡ç',
    system: 'ç³»ç»',

    // Renamed / promoted items
    sessions: 'ä¼è¯',
    transcript: 'ä¼è¯è®°å½',
    transcriptSubtitle: 'æèãå·¥å·æ¸²æä¸ä»£ç æ¾ç¤º',
    permissions: 'æé',
    permissionsSubtitle: 'æéæ¨¡å¼ä¸æ¹åè¡ä¸º',
    filesSourceControl: 'æä»¶ä¸æºä»£ç ç®¡ç',
    filesSourceControlSubtitle: 'ç¼è¾å¨ãå·®å¼å¯¹æ¯ä¸æºä»£ç ç®¡çéæ',
    workspaces: 'å·¥ä½åº',
    workspacesSubtitle: 'ç®¡çå·²å³èçå·¥ä½åºãä½ç½®åç­¾åº',

    connectedAccounts: "å·²è¿æ¥è´¦æ·",
    connectedAccountsDisabled: "å·²ç¦ç¨å·²è¿æ¥çæå¡ã",
    connectAccount: "è¿æ¥è´¦æ·",
    github: "GitHub",
    machines: "è®¾å¤",
    features: "åè½",
    social: "ç¤¾äº¤",
    account: "è´¦æ·",
    accountSubtitle: "ç®¡çæ¨çè´¦æ·è¯¦æ",
    addYourPhone: "æ·»å ææº",
    addYourPhoneSubtitle: "æ¾ç¤ºäºç»´ç ä»¥ä¾¿å¨ææºä¸ç»å½",
    addMachine: "æ·»å è®¾å¤",
    machineSetupCurrentMachineTitle: "è¿å°çµè",
    machineSetupCurrentMachineSubtitle: "ç´æ¥å¨æ­¤è®¾å¤ä¸åå§å Happier",
    machineSetupAdoptExistingTitle: "éç¨ç°æå®è£",
    machineSetupAdoptExistingSubtitle: "ä½¿ç¨æ­¤è®¾å¤ä¸å·²æçå®æ¤è¿ç¨/æå¡éç½®",
    machineSetupAdoptExistingProgressTitle: "æ­£å¨æ£æ¥ç°æå®è£",
    machineSetupAdoptExistingNotReady: "æªæ¾å°å¯ç¨çå®è£ãè¯·æ¹ä¸ºå¨æ­¤è®¾å¤ä¸å¼å§è®¾ç½®ã",
    machineSetupSshMachineTitle: "éè¿ SSH è¿æ¥è¿ç¨è®¾å¤",
    machineSetupSshMachineSubtitle: "ä½¿ç¨ SSH è¿æ¥å¼åæºãèææºææå¡å¨",
    machineSetupStagesTitle: "æµç¨",
    machineSetupStageConnect: "è¿æ¥å¹¶éªè¯è®¿é®æé",
    machineSetupStageInstall: "å®è£ Happier å¹¶éå¯¹è®¾å¤",
    machineSetupStageFinish: "å¨åç½®ç»ç«¯ä¸­å®æè®¾ç½®",
    machineSetupComingSoon: "è®¾å¤åå§ååè½å³å°æ¨åºã",
    machineSetupTaskWaitingForInput: "ç­å¾è¾å¥",
    machineSetupRemoteSshTargetLabel: "SSH ç®æ ",
    machineSetupRemoteSshAgentAuthLabel: "ä½¿ç¨ SSH ä»£ç",
    machineSetupRemoteSshKeyFileAuthLabel: "ä½¿ç¨èº«ä»½æä»¶",
    machineSetupRemoteSshIdentityFileLabel: "èº«ä»½æä»¶è·¯å¾",
    machineSetupRemoteRelayRuntimeLabel: "ä¹å¨è¿ç¨æºå¨ä¸å®è£ Relay è¿è¡æ¶",
    machineSetupRemoteRelayRuntimeTitle: "è¿ç¨ Relay è¿è¡æ¶",
    machineSetupRemoteRelayRuntimeReadyTitle: "å·²å¨è¿ç¨æºå¨ä¸å°±ç»ª",
    machineSetupRemoteRelayRuntimeReadySubtitle: "Relay è¿è¡æ¶å·²å¨ SSH è®¾ç½®è¿ç¨ä¸­å®è£å®æãåç»­å¨è¯¥æºå¨ä¸è¿è¡ç½ç»éç½®æ¶ï¼è¯·ä½¿ç¨è¿ç¨ Relay URLã",
    machineSetupRemoteRelayRuntimeUrlTitle: "è¿ç¨ Relay URL",
    machineSetupRemoteRelayKeepCurrentTitle: "ä¿çå½å Relay",
    machineSetupRemoteRelayKeepCurrentSubtitle: "ä¿å­æ­¤ Relay URLï¼ä½ä¸åæ¢ã",
    machineSetupRemoteRelaySwitchTitle: "åæ¢å°æ­¤ Relay",
    machineSetupRemoteRelaySwitchSubtitle: "ç«å³åæ¢å¹¶å¨æ°ç Relay ä¸ç»§ç»­è®¾ç½®ã",
    machineSetupRemoteRelaySwitchConfirmTitle: "åæ¢ Relayï¼",
    machineSetupRemoteRelaySwitchConfirmBody: ({ relayUrl }: { relayUrl: string }) =>
      `åæ¢ Happier å° ${relayUrl} å¹¶ç»§ç»­è®¾ç½®ï¼`,
    machineSetupRemotePromptTrustAction: "ä¿¡ä»»ä¸»æºå¯é¥",
    machineSetupRemotePromptReplaceAction: "æ¿æ¢å·²ä¿å­çå¯é¥",
    machineSetupRemotePromptApproveAction: "æ¹åéå¯¹",
    localRelayRuntime: {
      title: 'æ¬å° Relay è¿è¡æ¶',
      statusTitle: 'ç¶æ',
      statusChecking: 'æ­£å¨æ£æ¥æ¬å° Relay è¿è¡æ¶',
      statusNotInstalled: 'è¿å°çµèä¸å°æªå®è£',
      statusStopped: 'å·²å®è£ï¼ä½å½åæªè¿è¡',
      statusRunningHealthy: 'æ­£å¨è¿è¡ä¸ååºæ­£å¸¸',
      statusRunningNeedsAttention: 'æ­£å¨è¿è¡ï¼ä½å¥åº·æ£æ¥éè¦å³æ³¨',
      versionTitle: 'å·²å®è£çæ¬',
      relayUrlTitle: 'æ¬å° Relay URL',
      installOrUpdateAction: 'å®è£ææ´æ° Relay è¿è¡æ¶',
      startAction: 'å¯å¨ Relay è¿è¡æ¶',
      stopAction: 'åæ­¢ Relay è¿è¡æ¶',
      refreshAction: 'å·æ° Relay ç¶æ',
      footer: 'å¨è¿æ¥å¶ä»è®¾å¤ä¹åï¼åç®¡çè¿å°çµèä¸è¿è¡çèªæç®¡ Relayã',
      progressTitle: 'æ­£å¨æ´æ°æ¬å° Relay è¿è¡æ¶',
      progressStepInspect: 'æ£æ¥æ¬å° Relay è¿è¡æ¶',
      progressStepHealth: 'æ£æ¥ Relay å¥åº·ç¶æ',
      progressStepInstall: 'å®è£ Relay è¿è¡æ¶',
      progressStepStart: 'å¯å¨ Relay è¿è¡æ¶',
      progressStepStop: 'åæ­¢ Relay è¿è¡æ¶',
    },
    localTailscale: {
      title: 'éè¿ Tailscale çç§å¯è®¿é®',
      statusTitle: 'ç¶æ',
      statusUnavailable: 'è¯·åå¯å¨æ¬å° Relay è¿è¡æ¶',
      statusIdle: 'å°æªå¯ç¨',
      statusWorking: 'æ­£å¨éç½®å®å¨çç§å¯è®¿é®',
      statusReady: 'å·²å¯ä¾å¶ä» tailnet è®¾å¤ä½¿ç¨',
      statusInstallRequired: 'å®è£ Tailscale ä»¥ç»§ç»­',
      statusLoginRequired: 'ç»å½ Tailscale ä»¥ç»§ç»­',
      statusNeedsApproval: 'æ­£å¨ç­å¾ Tailscale æ¹å',
      shareableUrlTitle: 'å¯åäº«çç§å¯ URL',
      approvalTitle: 'éè¦æ¹å',
      approvalSubtitle: 'å®æ Tailscale æ¹åæµç¨ååè¿åè¿éã',
      installTitle: 'éè¦å®è£',
      installSubtitle: 'å®è£ Tailscale ååè¿åè¿éã',
      loginTitle: 'éè¦ç»å½',
      loginSubtitle: 'å®æ Tailscale ç»å½æµç¨ååè¿åè¿éã',
      enableAction: 'å¯ç¨éè¿ Tailscale çç§å¯è®¿é®',
      refreshAction: 'éæ°æ£æ¥ç§å¯è®¿é®',
      openApprovalAction: 'æå¼ Tailscale æ¹å',
      openInstallAction: 'æå¼ Tailscale ä¸è½½',
      openLoginAction: 'æå¼ Tailscale ç»å½',
      footer: 'è¿ä¼å°è®¿é®éå¶å¨ tailnet åãä½ çææºæå¶ä»çµèä¹å¿é¡»å å¥åä¸ä¸ª tailnetã',
      progressTitle: 'æ­£å¨éç½® Tailscale å®å¨è®¿é®',
      progressStepDetect: 'æ£æ¥ Tailscale å¯ç¨æ§',
      progressStepInstall: 'å®è£ Tailscale',
      progressStepLogin: 'ç»å½ Tailscale',
      progressStepServeEnable: 'å¯ç¨ Relay ç§å¯è®¿é®',
      progressStepVerifyUrl: 'éªè¯å¯åäº« URL',
    },
    systemTaskStepPrepare: "åå¤ä»»å¡",
    systemTaskStepInstallRuntime: "å®è£è¿è¡æ¶",
    systemTaskStepFinish: "å®æè®¾ç½®",
    systemTaskCurrentStepLabel: "å½åæ­¥éª¤",
    systemTaskLatestUpdateLabel: "ææ°è¿å±",
    systemTaskBridgeUnavailable: "æ­¤æå»ºä¸­ææ¶æ æ³ä½¿ç¨ç³»ç»ä»»å¡ã",
    systemTaskStartFailed: "æ æ³å¯å¨ç³»ç»ä»»å¡ã",
    appearance: "å¤è§",
    appearanceSubtitle: "èªå®ä¹åºç¨å¤è§",
    voiceAssistant: "è¯­é³å©æ",
    voiceAssistantSubtitle: "éç½®è¯­é³äº¤äºåå¥½",
    memorySearch: "æ¬å°è®°å¿æç´¢",
    memorySearchSubtitle: "å¨è®¾å¤æ¬å°æç´¢è¿å¾å¯¹è¯",
    notifications: "éç¥",
    notificationsSubtitle: "æ¨ééç¥åå¥½è®¾ç½®",
    attachments: "éä»¶",
    attachmentsSubtitle: "æä»¶ä¸ä¼ åå¥½è®¾ç½®",
    sourceControl: "çæ¬æ§å¶",
    sourceControlSubtitle: "æäº¤ç­ç¥ä¸åç«¯è¡ä¸º",
    automations: "èªå¨å",
    automationsSubtitle: "ç®¡çå®æ¶ä¼è¯ä¸å¨ææ§è¿è¡",
    executionRunsSubtitle: "è·¨è®¾å¤æ§è¡è¿è¡",
    connectedServices: "å·²è¿æ¥æå¡",
    connectedServicesSubtitle: "Claude/Codex è®¢éä¸ OAuth éç½®",
    channelBridges: "é¢éæ¡¥æ¥",
    channelBridgesSubtitle: "å°å¤é¨èå¤©ï¼Telegramï¼æ¡¥æ¥å°ä¼è¯",
    featuresTitle: "åè½",
    featuresSubtitle: "å¯ç¨æç¦ç¨åºç¨åè½",
    pets: "å® ç©",
    petsSubtitle: "éæ© Blink åæ­¤è®¾å¤ä¸çå® ç©ä¼ä¼´",
    developer: "å¼åè",
    developerTools: "å¼åèå·¥å·",
    about: "å³äº",
    actionsSettingsAboutSubtitle:
      "å¯å¨å±ãæçé¢ï¼UI/è¯­é³/MCPï¼ä»¥åæå±ç¤ºä½ç½®ï¼å¨çé¢ä¸­åºç°çä½ç½®ï¼å¯ç¨æç¦ç¨æä½ãè¢«ç¦ç¨çæä½å¨è¿è¡æ¶ä¼ä»¥å®å¨æ¹å¼ï¼fail-closedï¼è¢«é»æ­¢ã",
    aboutFooter:
      "Happier Coder æ¯ä¸ä¸ª Codex å Claude Code ç§»å¨å®¢æ·ç«¯ãé»è®¤å¯ç¨ç«¯å°ç«¯å å¯ï¼å¹¶å¯å¨å¶ä»è®¾å¤ä¸æ¢å¤æ¨çè´¦æ·ãä¸ Anthropic æ å³èã",
    whatsNew: "æ´æ°æ¥å¿",
    whatsNewSubtitle: "æ¥çææ°æ´æ°åæ¹è¿",
    reportIssue: "æ¥åé®é¢",
    privacyPolicy: "éç§æ¿ç­",
    termsOfService: "æå¡æ¡æ¬¾",
    rateUs: "ç» Happier è¯å",
    rateUsSubtitle: "å¦æä½ åæ¬¢è¿æ¬¾åºç¨ï¼æ¬¢è¿ç»æä»¬ä¸ä¸ªç®ç­è¯å",
    eula: "æç»ç¨æ·è®¸å¯åè®®",
    supportUs: "æ¯ææä»¬",
    supportUsSubtitlePro: "æè°¢æ¨çæ¯æï¼",
    supportUsSubtitle: "æ¯æé¡¹ç®å¼å",
    scanQrCodeToAuthenticate: "æ«æäºç»´ç è¿æ¥ç»ç«¯",
    githubConnected: ({ login }: { login: string }) => `å·²è¿æ¥ä¸º @${login}`,
    connectGithubAccount: "è¿æ¥æ¨ç GitHub è´¦æ·",
    claudeAuthSuccess: "æåè¿æ¥å° Claude",
    exchangingTokens: "æ­£å¨äº¤æ¢ä»¤ç...",
    usage: "ä½¿ç¨æåµ",
    usageSubtitle: "æ¥ç API ä½¿ç¨æåµåè´¹ç¨",
    profiles: "éç½®æä»¶",
    profilesSubtitle: "ç®¡çç¯å¢éç½®æä»¶ååé",
    secrets: "æºå¯",
    secretsSubtitle: "ç®¡çå·²ä¿å­çæºå¯ï¼è¾å¥åå°ä¸åæ¾ç¤ºï¼",
    terminal: "ç»ç«¯",
    session: "ä¼è¯",
    sessionSubtitleTmuxEnabled: "å·²å¯ç¨ Tmux",
    sessionSubtitleMessageSendingAndTmux: "æ¶æ¯åéä¸ tmux",
    actionsSubtitle: "éæ©æ¯ä¸ªæä½å¨åºç¨ãè¯­é³åéæä¸­çæ¾ç¤ºä½ç½®ã",
    prompts: "æç¤ºè¯ä¸æè½",
    promptsSubtitle: "æç¤ºè¯åºãæ¨¡æ¿åå æ ",
    servers: "Relay",
    serversSubtitle: "å·²ä¿å­ç Relayãåç»åé»è®¤è®¾ç½®",
    systemStatus: "ç³»ç»ç¶æ",
    systemStatusSubtitle: "Relayãè´¦å·ãæºå¨ãå®æ¤è¿ç¨",
    mcpServers: "MCP æå¡å¨",
    mcpServersSubtitle: "ç®¡ç MCP æå¡å¨åç»å®",
    mcpServersComingSoon: "MCP æå¡å¨è®¾ç½®å³å°æ¨åºã",
    mcpServersStrictMode: "ä¸¥æ ¼æ¨¡å¼",
    mcpServersStrictModeSubtitle: "å½ MCP æå¡å¨è®¾ç½®æ ææ¶ä»¥å¤±è´¥å³é­ã",
    mcpServersCatalogTitle: "ç®å½",
    mcpServersUnnamed: "æªå½åæå¡å¨",
    mcpServersEmptyTitle: "è¿æ²¡æ MCP æå¡å¨",
    mcpServersEmptySubtitle: "æ·»å  MCP æå¡å¨åå³å¯å¨ä¼è¯ä¸­ä½¿ç¨ã",
    mcpServersAddServer: "æ·»å æå¡å¨",
    mcpServersAddServerSubtitle: "åå»ºä¸ä¸ªæ°ç MCP æå¡å¨æ¡ç®",
    mcpServersEditorTitle: "MCP æå¡å¨",
    mcpServersPickSecretTitle: "éæ©å¯é¥",
    mcpServersPickSecretNoneSubtitle: "æªéæ©å¯é¥",
    mcpServersEditorBasics: "åºç¡",
    mcpServersEditorStdio: "æ åè¾å¥è¾åº",
    mcpServersEditorRemote: "è¿ç¨",
    mcpServersEditorBindings: "ç»å®",
    mcpServersFieldName: "åç§°",
    mcpServersFieldTitle: "æ é¢",
    mcpServersFieldTitlePlaceholder: "å¯éæ¾ç¤ºæ é¢",
    mcpServersFieldTransport: "ä¼ è¾",
    mcpServersFieldCommand: "å½ä»¤",
    mcpServersFieldArgs: "åæ°",
    mcpServersFieldUrl: "URL",
    mcpServersBindingTitle: "ç»å®",
    mcpServersBindingEnabled: "å·²å¯ç¨",
    mcpServersBindingEnabledSubtitle: "åæ¢æ­¤ç»å®çå¼å³",
    mcpServersBindingTarget: "ç®æ ",
    mcpServersBindingTargetSubtitle: "æ­¤æå¡å¨å¯ç¨çä½ç½®",
    mcpServersBindingMachine: "è®¾å¤",
    mcpServersBindingMachineSubtitle: "éæ©è®¾å¤",
    mcpServersBindingDeleteSubtitle: "ç§»é¤æ­¤ç»å®",
    mcpServersBindingTargetAllMachines: "ææè®¾å¤",
		    mcpServersBindingTargetMachine: ({ machine }: { machine: string }) => `è®¾å¤ï¼${machine}`,
		    mcpServersBindingTargetWorkspace: ({ machine, path }: { machine: string; path: string }) =>
		      `å·¥ä½åºï¼${machine} â¢ ${path}`,
    mcpServersBindingTargetAllMachinesSubtitle: "å¨æ¯å°è®¾å¤ä¸å¯ç¨",
    mcpServersBindingTargetMachineTitle: "è®¾å¤",
    mcpServersBindingTargetMachineSubtitle: "ä»å¨åå°è®¾å¤ä¸å¯ç¨",
    mcpServersBindingTargetWorkspaceTitle: "å·¥ä½åº",
    mcpServersBindingTargetWorkspaceSubtitle: "ä»å¯¹ç¹å® workspace è·¯å¾å¯ç¨",
    mcpServersValidationFailed: "MCP æå¡å¨è®¾ç½®æ æã",
    mcpServersServerNotFound: "æªæ¾å°æå¡å¨ã",
    mcpServersBindingsEmptyTitle: "è¿æ²¡æç»å®",
    mcpServersBindingsEmptySubtitle: "æ·»å ä¸ä¸ªç»å®å³å¯ä½¿ç¨æ­¤æå¡å¨ã",
    mcpServersAddBinding: "æ·»å ç»å®",
    mcpServersAddBindingSubtitle: "ä¸ºè®¾å¤æ workspace å¯ç¨æ­¤æå¡å¨",
    mcpServersSaveDisabledSubtitle: "æ²¡æå¯ä¿å­çæ´æ¹ã",
    mcpServersDeleteTitle: "å é¤ MCP æå¡å¨ï¼",
		    mcpServersDeleteConfirm: ({ name }: { name: string }) => `å é¤ â${name}âï¼`,
    mcpServersDeleteSubtitle: "å°æ­¤æå¡å¨ä»ä½ çç®å½ä¸­ç§»é¤",
    mcpServersNoMachineSelected: "æªéæ©è®¾å¤",
    mcpServersDetectedTitle: "ä»æä¾æ¹éç½®ä¸­æ£æµå°",
    mcpServersDetectedMachineTitle: "è®¾å¤",
    mcpServersDetectedRefreshTitle: "å·æ°æ£æµå°çæå¡å¨",
    mcpServersDetectedRefreshSubtitle: "æ«ææ­¤è®¾å¤ä¸çæä¾æ¹éç½®æä»¶",
    mcpServersDetectedWarningsTitle: "æ£æµè­¦å",
    mcpServersDetectedEmptyTitle: "æªæ£æµå° MCP æå¡å¨",
    mcpServersDetectedEmptySubtitle: "ç¹å»å·æ°ä»¥æ«æ Claude/Codex/OpenCode éç½®ã",
    mcpServersImportTitle: "å¯¼å¥ MCP æå¡å¨ï¼",
		    mcpServersImportConfirm: ({ provider, name }: { provider: string; name: string }) => `ä» ${provider} å¯¼å¥ â${name}â åï¼`,
    mcpServersImportAction: "å¯¼å¥",
    mcpServersBindingSummaryAllMachines: "ææè®¾å¤",
		    mcpServersBindingSummaryMachines: ({ count }: { count: number }) => `${count} å°è®¾å¤`,
		    mcpServersBindingSummaryWorkspaces: ({ count }: { count: number }) => `${count} ä¸ª workspace`,
    mcpServersBindingSummaryNone: "æªç»å®",
    mcpServersPickWorkspaceTitle: "éæ© workspace æ ¹ç®å½",
    mcpServersBindingWorkspaceRootTitle: "workspace æ ¹ç®å½",
    mcpServersBindingOverridesTitle: "è¦çé¡¹",
    mcpServersBindingOverridesNone: "æ²¡æè¦çé¡¹",
		    mcpServersBindingOverridesCount: ({ count }: { count: number }) => `${count} ä¸ªè¦çé¡¹`,
    mcpServersEditorEnv: "ç¯å¢",
    mcpServersEnvAdd: "æ·»å ç¯å¢åé",
    mcpServersEnvAddSubtitle: "ä¸ºæ­¤æå¡å¨è®¾ç½®ç¯å¢åé",
    mcpServersEnvEmptyTitle: "æ²¡æç¯å¢åé",
    mcpServersEnvEmptySubtitle: "æ·»å ç¯å¢åéæä½¿ç¨å·²ä¿å­å¯é¥ã",
    mcpServersEditorHeaders: "è¯·æ±å¤´",
    mcpServersHeadersAdd: "æ·»å è¯·æ±å¤´",
    mcpServersHeadersAddSubtitle: "ä¸ºæ­¤æå¡å¨è®¾ç½® HTTP/SSE è¯·æ±å¤´",
    mcpServersHeadersEmptyTitle: "æ²¡æè¯·æ±å¤´",
    mcpServersHeadersEmptySubtitle: "å¦ææå¡å¨éè¦è®¤è¯ï¼è¯·æ·»å è¯·æ±å¤´ã",
    mcpServersEnvEditorTitle: "ç¼è¾ç¯å¢åé",
    mcpServersHeadersEditorTitle: "ç¼è¾è¯·æ±å¤´",
    mcpServersEnvKeyLabel: "ç¯å¢åéå",
		    mcpServersEnvKeyPlaceholder: "API_KEY",
    mcpServersHeaderKeyLabel: "è¯·æ±å¤´å",
		    mcpServersHeaderKeyPlaceholder: "Authorization",
    mcpServersValueSourceTitle: "å¼æ¥æº",
		    mcpServersArgsPlaceholder: "--flag\nvalue",
    mcpServersValueSourceLiteral: "å­é¢é",
    mcpServersValueSourceLiteralSubtitle: "å­å¨ä¸ä¸ªå¼ï¼æ¯æ ${VAR} æ¨¡æ¿ï¼",
    mcpServersValueSourceSavedSecret: "å·²ä¿å­å¯é¥",
    mcpServersValueSourceSavedSecretNamed: ({ name }: { name: string }) => `å·²ä¿å­å¯é¥ï¼${name}`,
    mcpServersValueSourceSavedSecretSubtitle: "å¼ç¨å·²ä¿å­å¯é¥",
    mcpServersValueLiteralLabel: "å¼",
    mcpServersValueLiteralPlaceholder: "å¼æ ${ENV_VAR}",
    mcpServersValueSecretLabel: "å·²ä¿å­å¯é¥",
    mcpServersValueSecretSelect: "éæ©å¯é¥",
    mcpServersValueSecretSelectSubtitle: "éæ©ä¸ä¸ªå·²ä¿å­å¯é¥",
    mcpServersKeyInvalid: "é®æ æã",
    mcpServersKeyAlreadyExists: "é®å·²å­å¨ã",
    mcpServersOverridesStdioTitle: "æ åè¾å¥è¾åºè¦ç",
    mcpServersOverridesCommandTitle: "è¦çå½ä»¤",
    mcpServersOverridesCommandSubtitle: "ä¸ºæ­¤ç»å®ä½¿ç¨ä¸åçå½ä»¤",
    mcpServersOverridesArgsTitle: "è¦çåæ°",
    mcpServersOverridesArgsSubtitle: "ä¸ºæ­¤ç»å®ä½¿ç¨ä¸åçåæ°ï¼çç©ºè¡¨ç¤ºæ åæ°ï¼",
    mcpServersOverridesRemoteTitle: "è¿ç¨è¦ç",
    mcpServersOverridesUrlTitle: "è¦ç URL",
    mcpServersOverridesUrlSubtitle: "ä¸ºæ­¤ç»å®ä½¿ç¨ä¸åç URL",
    mcpServersOverridesEnvPatchTitle: "ç¯å¢è¡¥ä¸",
    mcpServersOverridesEnvPatchEmptyTitle: "æ²¡æç¯å¢è¦çé¡¹",
    mcpServersOverridesEnvPatchEmptySubtitle: "ä¸ºç¯å¢åéæ·»å è¦çæå é¤é¡¹ã",
    mcpServersOverridesHeadersPatchTitle: "è¯·æ±å¤´è¡¥ä¸",
    mcpServersOverridesHeadersPatchEmptyTitle: "æ²¡æè¯·æ±å¤´è¦çé¡¹",
    mcpServersOverridesHeadersPatchEmptySubtitle: "ä¸ºè¯·æ±å¤´æ·»å è¦çæå é¤é¡¹ã",
    mcpServersOverridesDeleteValue: "å é¤æ­¤ç»å®çè¿ä¸ªé®",
    mcpServersOverridesEnvPatchAddTitle: "æ·»å ç¯å¢åéè¦ç",
    mcpServersOverridesEnvPatchAddSubtitle: "ä¸ºæ­¤ç»å®è®¾ç½®æè¦çä¸ä¸ªç¯å¢åé",
    mcpServersOverridesEnvPatchDeleteTitle: "å é¤ç¯å¢åéé®",
    mcpServersOverridesEnvPatchDeleteSubtitle: "ä¸ºæ­¤ç»å®ç§»é¤ä¸ä¸ªç¯å¢åé",
    mcpServersOverridesHeadersPatchAddTitle: "æ·»å è¯·æ±å¤´è¦ç",
    mcpServersOverridesHeadersPatchAddSubtitle: "ä¸ºæ­¤ç»å®è®¾ç½®æè¦çä¸ä¸ªè¯·æ±å¤´",
    mcpServersOverridesHeadersPatchDeleteTitle: "å é¤è¯·æ±å¤´é®",
    mcpServersOverridesHeadersPatchDeleteSubtitle: "ä¸ºæ­¤ç»å®ç§»é¤ä¸ä¸ªè¯·æ±å¤´",
    mcpServersOverridesDeleteEnvTitle: "å é¤ç¯å¢åéé®",
    mcpServersOverridesDeleteEnvPrompt: "è¾å¥è¦ä¸ºæ­¤ç»å®å é¤çç¯å¢åéåã",
    mcpServersOverridesDeleteHeaderTitle: "å é¤è¯·æ±å¤´é®",
    mcpServersOverridesDeleteHeaderPrompt: "è¾å¥è¦ä¸ºæ­¤ç»å®å é¤çè¯·æ±å¤´åã",
    mcpServersOverridesCommandRequired: "å·²å¯ç¨å½ä»¤è¦çï¼ä½åå®¹ä¸ºç©ºã",
    mcpServersOverridesUrlRequired: "å·²å¯ç¨ URL è¦çï¼ä½åå®¹ä¸ºç©ºã",
    mcpServersTestTitle: "æµè¯",
    mcpServersTestFooter: "å¨æéè®¾å¤ä¸è¿è¡ãç»æä¸­ä¸ä¼æ¾ç¤ºä»»ä½å¯é¥ã",
    mcpServersTestMachineTitle: "å¨è®¾å¤ä¸æµè¯",
    mcpServersTestBindingTitle: "ä½¿ç¨ç»å®",
    mcpServersTestNoBinding: "æ ç»å®",
    mcpServersTestNoBindingSubtitle: "å¨ä¸ä½¿ç¨ç»å®è¦ççæåµä¸æµè¯",
    mcpServersTestDirectoryTitle: "å·¥ä½ç®å½",
    mcpServersTestDirectorySubtitle: "ç¹æä»¥è®¾ç½®ç®å½",
    mcpServersTestDirectoryPrompt: "è¾å¥æµè¯çå·¥ä½ç®å½ã",
    mcpServersTestRunTitle: "æµè¯æå¡å¨",
    mcpServersTestRunSubtitle: "è¿æ¥å¹¶ååºå·¥å·",
    mcpServersTestResultOkTitle: "æµè¯æå",
		    mcpServersTestResultOkSubtitle: ({ toolCount, durationMs }: { toolCount: number; durationMs: number }) => `${toolCount} ä¸ªå·¥å· Â· ${durationMs}ms`,
		    mcpServersTestResultErrorTitle: "æµè¯å¤±è´¥",
        ...mcpServersUxTranslationExtension,
        ...acpCatalogTranslationExtension.settings,

		    // Dynamic settings messages
		    accountConnected: ({ service }: { service: string }) =>
		      `å·²è¿æ¥ ${service} è´¦æ·`,
    machineStatus: ({
      name,
      status,
    }: {
      name: string;
      status: "online" | "offline";
    }) => `${name} ${status === "online" ? "å¨çº¿" : "ç¦»çº¿"}`,
		  featureToggled: ({
		      feature,
		      enabled,
		    }: {
		      feature: string;
		      enabled: boolean;
		    }) => `${feature} å·²${enabled ? "å¯ç¨" : "ç¦ç¨"}`,
		  },

	  systemStatus: {
	    sections: {
	      application: "åºç¨",
	      updates: "æ´æ°",
	      appHealth: "åºç¨ä¸åæ­¥ç¶æ",
	      currentServer: "å½å Relay",
      identity: "å·²ç»å½èº«ä»½",
      configuredServers: "å·²éç½® Relay",
      machinesActiveServer: "æºå¨ï¼å½å Relayï¼",
      machinesOtherServer: ({ server }: { server: string }) => `æºå¨ï¼${server}ï¼`,
      actions: "æä½",
    },
    application: {
      appVersion: "åºç¨çæ¬",
      nativeVersion: "åççæ¬",
      buildNumber: "æå»ºå·",
      applicationId: "åºç¨ ID",
      updateChannel: "æ´æ°éé",
      updateId: "å½åæ´æ° ID",
      runtimeVersion: "è¿è¡æ¶çæ¬",
      updateCreatedAt: "å½åæ´æ°æ¶é´",
      launchSource: "å¯å¨æ¥æº",
      launchSourceEmbedded: "åç½®åçäºè¿å¶",
      launchSourceOta: "å·²ä¸è½½ç OTA æ´æ°",
      launchSourceUnknown: "æªç¥",
    },
    updates: {
      otaStatus: "OTA ç¶æ",
      lastChecked: "ä¸æ¬¡æ£æ¥",
      openStore: "æå¼ååºæ´æ°",
      available: "å¯ç¨",
      checkNow: "ç«å³æ£æ¥",
      checkNowSubtitle: "æå¨æ£æ¥å½åæ´æ°ééä¸æ¯å¦æè¾æ°ç OTA æ´æ°ã",
      applyNow: "ç«å³åºç¨æ´æ°",
      disabled: "å·²ç¦ç¨",
      applying: "æ­£å¨åºç¨æ´æ°",
      readyToApply: "å¯ç«å³åºç¨",
      downloading: "ä¸è½½ä¸­",
      downloadingProgress: ({ progress }: { progress: string }) => `ä¸è½½ä¸­ (${progress})`,
      checking: "æ£æ¥ä¸­",
      error: "éè¯¯",
      upToDate: "å·²æ¯ææ°",
      unknown: "æªç¥",
    },
    ui: {
      dataReady: "æ°æ®å°±ç»ª",
      realtime: "å®æ¶",
      socket: "å¥æ¥å­",
      socketLastError: ({ error }: { error: string }) => `æè¿éè¯¯ï¼${error}`,
      lastSync: "æè¿åæ­¥",
    },
    server: {
      activeServer: "å½å Relay",
    },
    identity: {
      accountId: "è´¦å· ID",
      username: "ç¨æ·å",
    },
    servers: {
      noneConfigured: "æªéç½® Relay",
      active: "å½å",
    },
    machines: {
      none: "ææ æºå¨",
      status: ({ status }: { status: string }) => `ç¶æï¼${status}`,
    },
    machine: {
      unknownHost: "æªç¥æºå¨",
      online: "å¨çº¿",
      offline: "ç¦»çº¿",
      fetchDoctorSnapshot: {
        loading: "æ­£å¨è·åå®æ¤è¿ç¨ç Relay/è´¦å·â¦",
        invalid: "æ æ³ä»æºå¨è¯»å doctor snapshot",
      },
      daemonAttributionUnknown: "å®æ¤è¿ç¨ Relay/è´¦å·ï¼æªç¥",
      daemonAttribution: ({ serverUrl, accountId }: { serverUrl: string; accountId: string }) =>
        `å®æ¤è¿ç¨ï¼${serverUrl} â¢ ${accountId}`,
      daemonAttributionAge: ({ age }: { age: string }) => `æè¿æ£æ¥ï¼${age}`,
      cliVersionBullet: ({ version }: { version: string }) => ` â¢ v${version}`,
    },
    mismatch: "ä¸å¹é",
    time: {
      secondsAgo: ({ count }: { count: number }) => `${count} ç§å`,
      minutesAgo: ({ count }: { count: number }) => `${count} åéå`,
      hoursAgo: ({ count }: { count: number }) => `${count} å°æ¶å`,
      daysAgo: ({ count }: { count: number }) => `${count} å¤©å`,
    },
    actions: {
      runDiagnosis: "è¿è¡è¯æ­",
      runDiagnosisSubtitle: "æ£æµ Relay/è´¦å·/å®æ¤è¿ç¨ä¸å¹é",
      refreshMachineAttribution: "å·æ°å®æ¤è¿ç¨å½å±ä¿¡æ¯",
      refreshMachineAttributionSubtitle: "ä¸ºé¨åå¨çº¿æºå¨è·åå®æ¤è¿ç¨ Relay/è´¦å·",
      copyJson: "å¤å¶ç³»ç»ç¶æ JSON",
      copyJsonSubtitle: "å¤å¶ä¸ä¸ªå·²è±æçå¿«ç§ç¨äºæ¯æ",
    },
  },

  diagnosis: {
    title: "è¯æ­",
    sections: {
      overview: "æ¦è§",
      actions: "æä½",
      pasteDoctorJson: "ç²è´´ CLI doctor JSON",
      machineRuns: "æºå¨è¿è¡æåµ",
      serverProbe: "æå¡å¨æ¢æµ",
      findings: "åç°çé®é¢",
    },
    overview: {
      activeServer: "å½å Relay",
      account: "è´¦å·",
      onlineMachines: "å¨çº¿æºå¨ï¼å½åæå¡å¨ï¼",
      cachedAttribution: ({ count }: { count: number }) => `å¯ç¨ç¼å­ doctor snapshotï¼${count} ä¸ª`,
    },
    actions: {
      run: "è¿è¡è¯æ­",
      runSubtitle: "æ£æ¥æå¡å¨ãè´¦å·ãæºå¨ä¸å®æ¤è¿ç¨ç®æ ",
      copyReport: "å¤å¶è¯æ­æ¥å",
      copyReportSubtitle: "å¤å¶å·²è±æç JSON æ¥åç¨äºæ¯æ",
    },
    pasteDoctorJson: {
      footer: "æç¤ºï¼å¨çµèä¸è¿è¡ `happier doctor --json` å¹¶ç²è´´å°è¿éã",
      placeholder: '{ "capturedAt": "...", ... }',
      parse: "éªè¯ç²è´´ç JSON",
      ok: "ç²è´´ç doctor JSON çèµ·æ¥ææã",
      helper: "å¯éï¼å½æºå¨ä¸å¯è¾¾æ¶ï¼ç²è´´ doctor JSON æ¥è¯æ­è´¦å·/æå¡å¨ä¸å¹éã",
      error: ({ error }: { error: string }) => `doctor JSON æ æï¼${error}`,
    },
    machine: {
      invalidDoctorSnapshot: "æºå¨è¿åäºæ æç doctor snapshot",
    },
    machineRuns: {
      none: "æ²¡æå¯ç¨çå¨çº¿æºå¨",
      idle: "ç©ºé²",
      loading: "è¿è¡ä¸­â¦",
      ready: "å®æ",
      error: "éè¯¯",
    },
    serverProbe: {
      title: "æå¡å¨è¯æ­",
      httpError: ({ status }: { status: string }) => `HTTP ${status}`,
    },
    findings: {
      notRun: "è¿è¡è¯æ­ä»¥æ¥çç»æ",
      notRunSubtitle: "æ­¤å¤åªè¿è¡å®å¨çè±ææ£æ¥ï¼é¤éä½ å¨ Bug æ¥åä¸­åå«è¯æ­ï¼å¦åä¸ä¼ä¸ä¼ æ¥å¿ï¼ã",
      none: "æªåç°é®é¢",
      noneSubtitle: "å¦é®é¢ä»ç¶å­å¨ï¼è¯·æäº¤åå«è¯æ­ç Bug æ¥åã",
      code: ({ code }: { code: string }) => `ä»£ç ï¼${code}`,
      generic: {
        subtitle: ({ code }: { code: string }) => `å³äº ${code} çè¯¦æ`,
        steps: {
          reportIssue: "æäº¤ Bug æ¥åå¹¶éä¸æ­¤è¯æ­æ¥åã",
        },
      },
      serverMismatch: {
        title: "æå¡å¨ä¸å¹éï¼UI vs å®æ¤è¿ç¨ï¼",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UIï¼${ui} â¢ å®æ¤è¿ç¨ï¼${machine}`,
        steps: {
          chooseAccount: "ç¡®è®¤ä½ å¸æä½¿ç¨çæå¡å¨/è´¦å·ã",
          switchUiServer: "å° UI ä¸å®æ¤è¿ç¨åæ¢å°åä¸æå¡å¨ï¼æåä¹ï¼ã",
          restartDaemon: "è®©å®æ¤è¿ç¨æåæ­£ç¡®æå¡å¨åéå¯ï¼å¹¶éè¯ã",
        },
      },
      serverMismatchPasted: {
        title: "æå¡å¨ä¸å¹éï¼UI vs ç²è´´ç doctorï¼",
        subtitle: ({ ui, pasted }: { ui: string; pasted: string }) => `UIï¼${ui} â¢ ç²è´´ï¼${pasted}`,
      },
      settingsMismatch: {
        title: "CLI è®¾ç½®ä¸è§£æå°çæå¡å¨ä¸ä¸è´",
        subtitle: ({ settings, resolved }: { settings: string; resolved: string }) => `settings.jsonï¼${settings} â¢ è§£æï¼${resolved}`,
      },
      accountMismatch: {
        title: "è´¦å·ä¸å¹éï¼UI vs å®æ¤è¿ç¨ï¼",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UIï¼${ui} â¢ å®æ¤è¿ç¨ï¼${machine}`,
        steps: {
          signInSameAccount: "ç¡®ä¿ UI ä¸ CLI å¨åä¸æå¡å¨ä¸ç»å½åä¸è´¦å·ã",
          cliReauth: "å¨ CLI ä¸­éåºå¹¶å¨æ­£ç¡®æå¡å¨ä¸éæ°ç»å½ã",
        },
      },
      machineMissingAccount: {
        title: "æºå¨ç¼ºå°è´¦å·ä¿¡æ¯",
      },
      noOnlineMachines: {
        title: "æ²¡æå¨çº¿æºå¨",
        steps: {
          startDaemon: "å¯å¨å®æ¤è¿ç¨ï¼å¹¶ç¡®ä¿æç»­è¿è¡ï¼ã",
          checkNetwork: "æ£æ¥ç½ç»è¿æ¥å¹¶éè¯ã",
        },
      },
      serverDiagnosticsDisabled: {
        title: "æå¡å¨è¯æ­å·²ç¦ç¨",
        steps: {
          ok: "å¦æä½ çæå¡å¨ç¦ç¨äºè¯æ­ï¼è¿æ¯æ­£å¸¸ç°è±¡ã",
        },
      },
      serverAuthError: {
        title: "æå¡å¨è®¤è¯éè¯¯ï¼401ï¼",
      },
      serverUnreachable: {
        title: "æ æ³è®¿é®æå¡å¨",
        steps: {
          checkServerUrl: "æ£æ¥æå¡å¨ URL ä¸ç½ç»è¿æ¥ã",
          tryAgain: "ç¨åéè¯ã",
        },
      },
      serverHttpError: {
        title: "æå¡å¨è¯æ­ HTTP éè¯¯",
        subtitle: ({ status }: { status: string }) => `æå¡å¨è¿åï¼${status}`,
      },
      activeServerNotInProfiles: {
        title: "å½åæå¡å¨ä¸å¨å·²ä¿å­çæå¡å¨éç½®ä¸­",
      },
      multipleServers: {
        title: "å¨å¤å°æºå¨ä¸æ£æµå°å¤ä¸ªæå¡å¨",
      },
    },
  },

  connectedServices: {
    importAccounts: {
        unknownResult: "å¯¼å¥ç»ææªç¥ãè¯·å·æ°è´¦æ·åè¡¨å¹¶æ£æ¥æ­¤éç½®ååéè¯ã",
        title: "å¯¼å¥å·²æç»å½",
        failed: "æ æ³å¯¼å¥ç»å½ãè¯·ç¡®è®¤å·²å¨æéæºå¨ä¸ç»å½ï¼ç¶åéè¯ã",
        actionDescription: "ä»ä½ çæå°æºå¨å¤å¶ç»å½",
        description: "å°ç»å½å¤å¶å°å å¯éç½®ãå±äº«çå·æ°ä»¤çå¯è½è½®æ¢ï¼æ¬æºåºç¨å¯è½è¦æ±éæ°ç»å½ã",
        unsupported: "æ æ³å¯¼å¥ãè¯·éæ©å¶ä»æºå¨ææ´æ°å¶CLIã",
        credentialsUnavailable: "æ²¡æå¯ç¨çç»å½ãè¯·å¨æ¬æºåºç¨ä¸­ç»å½åéè¯ã",
        profileConflict: "éç½®å±äºå¶ä»è´¦æ·ï¼æå¨å¯¼å¥æé´åçäºååãè¯·éæ©æ°åç§°ã",
        reauthorizationRequired: "è¯·å¨æ¬æºåºç¨ä¸­éæ°ç»å½åéè¯ã",
        imported: "ç»å½å·²å¯¼å¥",
        refreshFailed: "ç»å½å·²å¯¼å¥ï¼ä½è´¦æ·åè¡¨æªå·æ°ãè¯·éæ°æå¼å·²è¿æ¥æå¡ã",
    },
      subscription: {
          title: "è®¢é",
          currentPeriod: "å½åå¨æ",
          renewal: "ç»­è®¢",
          renewalOn: "å¼å¯",
          renewalOff: "å³é­",
          active: "ææ",
          renews: ({ date }: { date: string }) => `${date}ç»­è®¢`,
          ends: ({ date }: { date: string }) => `${date}ç»æ`,
          renewsInDays: ({ days }: { days: number }) => `${days}å¤©åç»­è®¢`,
          endsInDays: ({ days }: { days: number }) => `${days}å¤©åç»æ`,
          periodEnds: ({ date }: { date: string }) => `å½åå¨æäº${date}ç»æ`,
          period: ({ start, end }: { start: string; end: string }) => `${start} â ${end}`,
          periodStarted: ({ date }: { date: string }) => `${date}å¼å§`,
          accessUntil: ({ date }: { date: string }) => `è®¿é®æéä¿çè³${date}`,
          checked: ({ time }: { time: string }) => `æ£æ¥æ¶é´ï¼${time}`,
          lastKnown: ({ summary }: { summary: string }) => `ä¸æ¬¡å·²ç¥ä¿¡æ¯ï¼${summary}`,
          unavailable: "è®¢éè¯¦æä¸å¯ç¨",
          refreshFailed: "æ æ³å·æ°è®¢éè¯¦æãæ­£å¨æ¾ç¤ºä¸æ¬¡è·åçä¿¡æ¯ã",
          outdated: "è®¢éè¯¦æå¯è½å·²è¿æã",
          none: "æ è®¢é",
      },
    fallbackName: "å·²è¿æ¥æå¡",
    serviceNames: {
      claudeSubscription: "Claude è®¢é",
      openaiCodex: "OpenAI Codexï¼OpenAIï¼",
      openai: "OpenAI API å¯é¥",
      anthropic: "Anthropic API å¯é¥",
      gemini: "Google Geminiï¼è°·æ­ï¼",
      antigravity: 'Google Antigravity',
      github: "GitHub",
    },
    title: "å·²è¿æ¥æå¡",
    authChip: {
      label: "è®¤è¯",
      labelWithCount: ({ count }: { count: number }) => `è®¤è¯ï¼${count}`,
      nativeLabel: "CLI è®¤è¯",
      connectedCountLabel: ({ count }: { count: number }) => `${count} ä¸ªå·²è¿æ¥`,
      pendingStartLabel: ({ pool, account }: { pool: string; account: string }) => `${pool}ï¼æ­£å¨ä»¥ ${account} å¯å¨â¦ï¼`,
    },
    authSwitch: {
      activeTurnDisabled: "è¯·åå®ææåæ­¢å½åååï¼ç¶åååæ¢è®¤è¯ã",
      readOnlyDisabled: "ä½ éè¦ç¼è¾æéæè½åæ¢è®¤è¯ã",
      switchFailed: "æ æ³ä¸ºæ­¤ä¼è¯åæ¢è®¤è¯ã",
            errors: {
                groupGenerationConflict: 'è´¦å·æ± å¨åæ¢å®æåå·²æ´æ¹ãå·æ°è´¦å·åè¡¨åéè¯ã',
                providerStateSharingUnavailable: 'æ æ³å¨æ­¤æºå¨ä¸æ£æ¥æä¾åç¶æå±äº«è®¾ç½®ãå·æ°å®æ¤è¿ç¨è¿æ¥åéè¯ã',
                profileDisconnected: 'æéå·²è¿æ¥è´¦å·éè¦éæ°è®¤è¯åæè½ä½¿ç¨ã',
                profileMissing: 'æéå·²è¿æ¥è´¦å·ä¸åå¯ç¨ãå·æ°è´¦å·åè¡¨å¹¶éæ©å¶ä»è´¦å·ã',
                groupMissing: 'æéè´¦å·æ± ä¸åå¯ç¨ãå·æ°è´¦å·åè¡¨å¹¶éæ©å¶ä»è´¦å·æ± ã',
                metadataUpdateFailed: 'ä¼è¯æ æ³ä¿å­æ°çè®¤è¯éæ©ãè¯·å¨ä¼è¯å®æåæ­¥åéè¯ã',
                restartDisallowedByExecutionPolicy: 'æ­¤è®¤è¯æ´æ¹éè¦éå¯ï¼ä½ä¼è¯è¿è¡æé´ä¸åè®¸éå¯ãè¯·ååæ­¢ä¼è¯ï¼åæ´æ¹å¶è®¤è¯ã',
                restartFailed: 'æ æ³ä½¿ç¨æ°çè®¤è¯éæ©éå¯ä¼è¯ãåæ­¢ä¼è¯åéè¯ã',
                hotApplyFailed: 'æ­£å¨è¿è¡çä¼è¯æç»äºæ°çè®¤è¯éæ©ãéå¯ä¼è¯åéè¯ã',
                agentMismatch: 'æ­¤è®¤è¯éæ©ä¸ä¼è¯åç«¯ä¸å¹éã',
                sessionNotFound: 'æ­¤ä¼è¯å¨æéæºå¨ä¸ä¸åå¯ç¨ã',
                unsupportedService: 'æ­¤åç«¯ä¸æ¯ææéè¿æ¥æå¡ã',
                accountSettingsRefreshFailed: 'å®æ¤è¿ç¨æ æ³å¨åæ¢è®¤è¯åå·æ°è´¦å·è®¾ç½®ãéæ°è¿æ¥åéè¯ã',
            },
      confirmTitle: "åæ¢ä¼è¯è®¤è¯ï¼",
      confirmBody: "ä¼è¯ä¼å¨ä¸ä¸åååéå¯ææ´æ°å¶è¿æ¥æå¡å­æ®ã",
      confirmAction: "åæ¢è®¤è¯",
      status: {
        liveApplied: "å·²å¨è¿è¡ä¸­çä¼è¯ä¸­åæ¢è®¤è¯",
        credentialsRefreshed: "è®¤è¯å·²å·æ°",
        restarting: "æ­£å¨éå¯ä¼è¯",
        appliesOnNextResume: "ä¸æ¬¡æ¢å¤æ¶åºç¨",
        partialApplication: "èº«ä»½éªè¯å·²é¨ååæ¢",
        partialApplicationForService: ({ service }: { service: string }) => `${service} è®¤è¯æªå®å¨åæ¢`,
      },
      partialApply: {
        title: 'è®¤è¯é¨ååæ¢',
        body: 'æ°è´¦æ·å·²ä¿å­ï¼ä½åºç¨å°æ­¤è¿è¡ä¸­çä¼è¯æªå®å¨æåãè¯·éè¯ï¼æè¿åä»¥ä½¿æ­¤ä¼è¯ä¿æå¨ä¹åçè´¦æ·ã',
        retry: 'éè¯åºç¨å°æ­¤ä¼è¯',
        revert: 'è¿åå°ä¹åçè´¦æ·',
      },
    },
    defaultAuth: {
      title: "é»è®¤åç«¯éç½®",
      footer: "éæ©æ¯ä¸ªåç«¯å¨æ°ä¼è¯å¼å§æ¶è¦ä½¿ç¨çå·²è¿æ¥è´¦å·ã",
      agentDetailTitle: "é»è®¤è®¤è¯",
      agentDetailFooter: "è¿ä¼åå¥ä¸âè¿æ¥æå¡âè®¾ç½®ä¸­ç¸åçé»è®¤å¼ã",
      rowDetail: "é»è®¤",
      warning: {
        connected_profile_unavailable: "é»è®¤å·²è¿æ¥è´¦å·ä¸å¯ç¨ï¼å°ä½¿ç¨åçè®¤è¯ã",
        connected_group_unavailable: "é»è®¤å·²è¿æ¥æ± ä¸å¯ç¨ï¼å°ä½¿ç¨åçè®¤è¯ã",
        connected_group_disabled: "æ­¤å¤å·²åç¨å·²è¿æ¥æ± ï¼å°ä½¿ç¨åçè®¤è¯ã",
        connected_service_unsupported: "æ­¤åç«¯ä¸æ¯æè¯¥è¿æ¥æå¡ï¼å°ä½¿ç¨åçè®¤è¯ã",
      },
      poolSuggestion: {
        body: ({ pool }: { pool: string }) => `ä½¿ç¨ ${pool} æ± ï¼è®©ä¼è¯å¨è§¦åéçéå¶æ¶èªå¨è½®æ¢ã`,
        accept: "ä½¿ç¨æ± ",
        dismiss: "å¿½ç¥",
      },
    },
    list: {
      empty: "ææ¶æ²¡æå·²è¿æ¥æå¡ã",
      connectedCount: ({ count }: { count: number }) => `${count} ä¸ªå·²è¿æ¥`,
      needsReauth: "éè¦éæ°è®¤è¯",
      notConnected: "æªè¿æ¥",
      addServiceTitle: "è¿æ¥æå¡",
      addServiceMessage: "éæ©è¦è¿æ¥è´¦å·çæå¡ã",
    },
    providerStateSharing: {
      title: "æä¾åç¶æå±äº«",
      footer: "å·²è¿æ¥æå¡çè®¤è¯å§ç»ä¿æéç¦»ãä¼è¯ç¶æé»è®¤å¨ä½ å·²è¿æ¥çè´¦æ·ä¹é´å±äº«ï¼ä»¥ä¾¿åæ¯æçæä¾åæ¢å¤åä¸ä¼è¯ï¼å³é­åå¯è®©åè´¦æ·çä¼è¯ä¿æåç¦»ã",
      configTitle: "å±äº«æä¾åéç½®",
      agentConfigTitle: ({ agent }: { agent: string }) => `${agent} éç½®å±äº«`,
      configLinkedTitle: "é¾æ¥å®æ¶éç½®",
      configLinkedSubtitle: "å¨æ¯ææ¶ä½¿ç¨é¾æ¥ï¼è®©å·²è¿æ¥æå¡ä¼è¯è¯»åå½åæä¾åéç½®ã",
      configCopiedTitle: "å¤å¶éç½®å¿«ç§",
      configCopiedSubtitle: "æ¯æ¬¡ç©åè®¤è¯æ¶å¤å¶æä¾åéç½®ã",
      configIsolatedTitle: "ä¿æéç½®éç¦»",
      configIsolatedSubtitle: "ä¸è¦æåçæä¾åéç½®å±äº«å°å·²è¿æ¥æå¡ä¸»ç®å½ã",
      stateTitle: "å±äº«æä¾åä¼è¯åç¶æ",
      agentStateTitle: ({ agent }: { agent: string }) => `${agent} ä¼è¯åç¶æå±äº«`,
      stateEnabledSubtitle: "åè®¸æ¯æçæä¾åå¨åçè®¤è¯åå·²è¿æ¥æå¡è®¤è¯ä¹é´æ¢å¤åä¸ä¼è¯ã",
      stateDisabledSubtitle: "é¤éæä¾åä¸ç¨æµç¨å¯ç¨å±äº«ï¼å¦åä¿ææä¾åä¼è¯åæ¬å°ç¶æåç¦»ã",
      sharedStatePrivacyTitle: "å±äº«æä¾åç¶æ",
      sharedStatePrivacyBody: ({ agent }: { agent: string }) =>
        `${agent} å¯è½ä¼ä»å·²è¿æ¥æå¡ä¸»ç®å½è¯»åæ¬å°æä¾åä¼è¯æä»¶ãä»å¯¹ä½ æ¿æå³èçè´¦æ·å¯ç¨ã`,
      sharedStateActiveNoteTitle: "ä¼è¯å¨å·²è¿æ¥è´¦æ·ä¹é´å±äº«",
      sharedStateActiveNoteBody: "åæ¯æçæä¾åå¯ä»¥å¨ä½ è¿æ¥çææè´¦æ·ä¸­è¯»åæ¬å°æä¾åä¼è¯æä»¶ãå³é­âå±äº«æä¾åä¼è¯åç¶æâå¯è®©åè´¦æ·çä¼è¯ä¿æåç¦»ã",
      unavailable: {
        notImplemented: "æ­¤æä¾åå°ä¸æ¯æå±äº«ã",
        dynamicDiagnosticsRequired: "å±äº«éè¦åè¿è¡è¿è¡æ¶å¯ç¨æ§æ£æ¥ï¼ä¹åæè½å¯ç¨ã",
      },
    },
    quota: {
      refreshing: "æ­£å¨å·æ°ç¨éâ¦",
      loading: "å è½½ä¸­â¦",
      error: ({ message }: { message: string }) => `éè¯¯ï¼${message}`,
      lastUpdated: ({ time }: { time: string }) => `æåæ´æ°ï¼${time}`,
      lastUpdatedStale: ({ time }: { time: string }) =>
        `æåæ´æ°ï¼${time} â¢ è¿æ`,
      noData: "ææ éé¢æ°æ®",
      planLabel: ({ plan }: { plan: string }) => `æ¹æ¡ï¼${plan}`,
      recoveryCreditTitle: ({ count }: { count: number }) => count === 1 ? "1 reset available" : `${count} resets available`,
      recoveryCreditSubtitle: "ç«å³åºç¨ç¨ééç½®ä»¥æ¢å¤éé¢ã",
      recoveryCreditExpires: ({ time }: { time: string }) => `Expires: ${time}`,
      recoveryCreditApplying: "æ­£å¨åºç¨éç½®â¦",
      recoveryCreditMachineUnavailable: "æ²¡æå¯ç¨äºåºç¨æ­¤éç½®çæ´»å¨æºå¨ã",
      recoveryCreditNothingToReset: "å½åæ²¡æéè¦éç½®çå·²èå°½ç¨éçªå£ã",
      recoveryCreditBadge: ({ count }: { count: number }) => count === 1 ? "1 reset" : `${count} resets`,
      remaining: ({ percent }: { percent: string }) => `å©ä½ ${percent}`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `å©ä½ ${percent} Â· ${reset} åéç½®`,
      usageCount: ({ used, limit }: { used: number; limit: number }) =>
        `${used}/${limit} å·²ç¨`,
      duration: {
        seconds: ({ seconds }: { seconds: number }) => `${seconds}ç§`,
        now: "ç°å¨",
        outdated: "å·²è¿æ",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}å¤© ${hours}å°æ¶`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}å°æ¶ ${minutes}åé`,
        hours: ({ hours }: { hours: number }) => `${hours}å°æ¶`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}åé`,
      },
    },
    account: {
      refreshA11y: "å·æ°ç¨éåéé¢",
      usageCaption: "ç¨é",
      resetsCaption: "éé¢éç½®",
      credits: {
        title: "é¢åº¦",
        balance: ({ balance }: { balance: string }) => `${balance} é¢åº¦`,
        spent: "å·²ç¨å®",
        includedUsed: "å¥é¤åé¢åº¦å·²ç¨å® Â· å¯ä½¿ç¨é¢åº¦",
      },
      usedDetail: ({ used, limit }: { used: string; limit: string }) => `å·²ç¨ ${used}/${limit}`,
      capacity: ({ percent }: { percent: number }) => `å®¹é ${percent}%`,
      memberEnabledLabel: "å·²å¨æ± ä¸­å¯ç¨",
      poolsLabel: "æ± ",
      planEmailSubtitle: ({ plan, email }: { plan: string; email: string }) => `${plan} Â· ${email}`,
      poolsCount: ({ count }: { count: number }) => `${count} ä¸ªæ± `,
      defaultStarA11y: "é»è®¤è´¦æ·",
      setActiveA11y: "è®¾ä¸ºæ´»å¨è´¦æ·",
      activeMemberA11y: "æ´»å¨è´¦æ·",
      resets: {
        use: "ä½¿ç¨",
        available: "å¯ç¨éç½®",
        remainingCount: ({ count }: { count: number }) => `å·²ä¿å­çéç½®ï¼${count}`,
        appliesTo: ({ limits }: { limits: string }) => `éç¨äºï¼${limits}`,
        fiveHourLimit: "5 å°æ¶éå¶",
        weeklyLimit: "æ¯å¨éå¶",
        unavailableReasons: {
          paused: "å·²æå",
          cooldown: "ç­å¾å·å´ç»æ",
          ineligible: "ä¸ç¬¦åæ¡ä»¶",
          not_selected: "æªéæ©",
          provider_unavailable: "æä¾åä¸å¯ç¨",
          not_started: "å°æªå¼å§",
          expired: "å·²è¿æ",
          consumed: "å·²ä½¿ç¨",
          unknown: "å½åä¸å¯ç¨",
        },
        rowLabel: ({ date, countdown }: { date: string; countdown: string }) => `${date} å°æ Â· ${countdown}`,
        now: "ç°å¨",
        inDays: ({ days }: { days: number }) => `${days} å¤©å`,
        confirmTitle: "ä½¿ç¨æ­¤éç½®ï¼",
        confirmMessage: "è¿ä¼åºç¨ä¸æ¬¡ç¨ééç½®ä»¥ç«å³æ¢å¤éé¢ãæ­¤æä½æ æ³æ¤éã",
        confirmCta: "ä½¿ç¨éç½®",
      },
    },
    requestErrors: {
      unreachable: "æ æ³è¿æ¥å° Happier æå¡å¨ãè¯·æ£æ¥ç½ç»æ VPN è¿æ¥åéè¯ã",
      timeout: "Happier æå¡å¨æªè½åæ¶ååºã",
      serverHttp: ({ status }: { status: string }) => `Happier æå¡å¨è¿åäºéè¯¯ï¼${status}ï¼ãè¯·ç¨åéè¯ã`,
    },
    oauthPaste: {
      invalidConfig: "å·²è¿æ¥æå¡éç½®æ æã",
      connectWebGroupTitle: "è¿æ¥ï¼ç½é¡µï¼",
      connectWebDescription:
        "æå¼ææ URLï¼å¨æµè§å¨ä¸­å®æ OAuthï¼ç¶åå°æç»éå®åç URL å¤å¶å¹¶ç²è´´å Happierã",
      openAuthorizationUrl: "æå¼ææ URL",
      opensInNewTab: "å°å¨æ°æ ç­¾é¡µä¸­æå¼",
      preparing: "åå¤ä¸­â¦",
      pasteRedirectUrl: "ç²è´´éå®å URL",
      pasteRedirectUrlPlaceholder: "ç²è´´éå®å URL",
      pasteRedirectUrlPromptBody:
        "å®æ OAuth åï¼ä»æµè§å¨å°åæ å¤å¶æç»éå®åç URL å¹¶ç²è´´å°è¿éã",
      providerOverrides: {
        antigravity: {
          connectWebDescription: "ä¸ä¸æ­¥ï¼ä½¿ç¨ Google ç»å½ãAntigravity ä¼æ¾ç¤ºå¯å¤å¶çææç ã",
          pasteRedirectUrlPromptBody: "1) ä½¿ç¨ Google ç»å½ã2) å¤å¶ antigravity.google æ¾ç¤ºçææç ã3) ä¿ææ­¤ç»å½é¡µé¢æå¼ï¼å¹¶ç²è´´å°ä¸æ¹ã",
          pasteRedirectUrlPlaceholder: "ç²è´´ Antigravity ææç ",
          pasteRedirectUrlTitle: "ç²è´´ææç ",
        },
        claudeSubscription: {
          connectWebDescription:
            "ä¸ä¸æ­¥ï¼å¨æå¼çé¡µé¢ä¸­ç»å½ãClaude å¯è½ä¼æ¾ç¤ºä¸æ®µä»£ç å­ç¬¦ä¸²ï¼èä¸æ¯èªå¨éå®åã",
          pasteRedirectUrlPromptBody:
            "1) å¨æå¼çé¡µé¢ä¸­ç»å½ã2) å¤å¶æç» URLï¼æ Claude æ¾ç¤ºçå®æ´ \"code#state\" å¼ã3) ç²è´´å°ä¸æ¹è¾å¥æ¡ä¸­ã",
          pasteRedirectUrlPlaceholder: "ç²è´´éå®å URL æ code#state",
          errors: {
            missingState:
              "ç¼ºå° OAuth stateãå¦æ Claude æ¾ç¤ºä»£ç ï¼è¯·å¤å¶å®æ´ç \"code#state\"ï¼èä¸åªæ¯ä»£ç æ¬èº«ã",
          },
        },
      },
      tryDeviceInstead: "æ¹ç¨è®¾å¤è®¤è¯",
      tryEmbeddedInstead: "æ¹ç¨åºç¨åæµè§å¨",
      working: "å¤çä¸­â¦",
      alerts: {
        connectedTitle: "å·²è¿æ¥",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId}ï¼${profileId}ï¼å·²è¿æ¥ã`,
        failedToOpenUrl: "æ æ³æå¼é¾æ¥",
        failedToConnect: "è¿æ¥å¤±è´¥",
      },
      errors: {
        missingState: "éå®å URL ä¸­ç¼ºå° OAuth stateã",
        stateMismatch: "æ­¤ææååºä¸å½åå°è¯ä¸å¹éãè¯·éæ°å¼å§ææã",
        rejected: ({ reason }: { reason: string }) => `æä¾æ¹æç»äºææï¼${reason}`,
        rejectedGeneric: "æä¾æ¹æç»äºææã",
        exchangeOutcomeUnknown: "æ æ³ç¡®è®¤ç»å½æ¯å¦å·²å®æãè¯·æ£æ¥å·²è¿æ¥çè´¦æ·ï¼å¦ééæ°ç»å½ï¼è¯·ä½¿ç¨æ°éªè¯ç ã",
        responseKept: "è¯·æ±æªåéãè¯·æ£æ¥ç½ç»è¿æ¥ï¼ç¶åæâç»§ç»­âä½¿ç¨å·²ç²è´´çååºã",
      },
    },
    oauthEmbedded: {
      title: "è¿æ¥ï¼åºç¨åæµè§å¨ï¼",
      description:
        "å¨ååµæµè§å¨ä¸­å¼å§ç»å½ãå¦æå¤±è´¥ï¼è¯·ä½¿ç¨ç²è´´éå®å URL çæ¹å¼ã",
      startButton: "å¼å§ç»å½",
    },
    deviceAuth: {
      invalidConfig: "å·²è¿æ¥æå¡éç½®æ æã",
      title: "è¿æ¥ï¼è®¾å¤ï¼",
      description:
        "æå¼éªè¯é¡µé¢ï¼è¾å¥ä»£ç ï¼å¹¶ä¿ææ­¤é¡µé¢æå¼ï¼ç´å°è¿æ¥å®æã",
      openVerificationUrl: "æå¼éªè¯é¡µé¢",
      userCode: "ç¨æ·ä»£ç ",
      securityHint:
        "æç¤ºï¼ç¹å»âå¤å¶âå³å¯å¤å¶ä»£ç ãè¯·åªå¨ auth.openai.com è¾å¥æ­¤ä»£ç ï¼åå¿ä¸ä»»ä½äººåäº«ã",
      deviceAuthDisabledHint:
        "å¦æéªè¯é¡µé¢æç¤ºè®¾å¤ä»£ç ææå·²ç¦ç¨ï¼è¯·å¨ ChatGPT è®¾ç½®ä¸­å¯ç¨âEnable device code authorization for Codexâï¼ç¶åéè¯ã",
      preparing: "æ­£å¨åå¤â¦",
      waiting: "ç­å¾æ¹åâ¦",
      polling: "æ­£å¨è½®è¯¢æ¹åâ¦",
      usePasteInstead: "æ¹ç¨ç²è´´éå®å URL",
      useBrowserInstead: "æ¹ç¨åºç¨åæµè§å¨",
      alerts: {
        connectedTitle: "å·²è¿æ¥",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId}ï¼${profileId}ï¼å·²è¿æ¥ã`,
        failedToConnect: "è¿æ¥å¤±è´¥",
        failedToStart: "æ æ³å¯å¨è®¾å¤èº«ä»½éªè¯",
      },
    },
    diagnostics: {
      title: {
        provider_session_state_unavailable_for_resume: "åæ¢ä¸å¯ç¨",
        connected_service_materialization_identity_missing: "ç¼ºå°å·²è¿æ¥æå¡èº«ä»½",
        resume_reachability_inputs_missing: "æ æ³éªè¯ä¼è¯æ¢å¤",
        metadata_update_failed: "èº«ä»½éªè¯éæ©æªä¿å­",
        no_eligible_group_member: "æ²¡æå¯ç¨çå¤ç¨è´¦å·",
        recovery_retry_scheduled: "å·²è®¡åæä¾åæ¢å¤",
        recovery_dead_lettered: "æä¾åæ¢å¤éè¦å¤ç",
        runtime_auth_recovery_superseded: "æä¾åæ¢å¤å·²è¢«åä»£",
        runtime_auth_generation_stale: "æä¾åæ¢å¤å·²è¿æ",
        hot_apply_unavailable: "ç­åæ¢è´¦å·ä¸å¯ç¨",
        app_server_unavailable: "æä¾ååºç¨æå¡å¨ä¸å¯ç¨",
        provider_account_adoption_mismatch: "æä¾åæªåæ¢è´¦å·",
        provider_account_identity_unverified: "æä¾åè´¦å·èº«ä»½æªéªè¯",
        post_switch_verification_failed: "æ æ³éªè¯æä¾åè´¦å·",
        quota_snapshot_stale: "éé¢æ°æ®å·²è¿æ",
        quota_fetch_disabled: "éé¢æ£æ¥å·²ç¦ç¨",
        quota_fetch_backoff: "éé¢æ£æ¥å·²éé¿",
        auth_surface_weakly_verified: "èº«ä»½éªè¯éåå·²éªè¯",
        connected_service_restart_requested: "å·²è¯·æ±éå¯ä¼è¯",
        connected_service_credential_reconnect_required: "å·²è¿æ¥çè´¦æ·éè¦éæ°è¿æ¥",
        claude_subscription_missing_claude_code_scope: "Claude Code è®¿é®éè¦éæ°è¿æ¥",
        claude_subscription_native_auth_materialization_failed: "æ æ³åå¤ Claude Code å­æ®",
        claude_subscription_setup_token_not_supported_for_unified: "Claude è®¾ç½®ä»¤çæ æ³å¯å¨ Unified æ¨¡å¼",
      },
      status: {
        providerSessionStateUnavailableForResume: "æ æ³è¿ç§»ä¼è¯ç¶æ",
        providerAccountAdoptionMismatch: "æä¾åä»åçå¨å¦ä¸ä¸ªè´¦å·",
        postSwitchVerificationFailed: "æ æ³éªè¯æä¾åè´¦å·",
        recoveryRetryScheduled: "å·²å®ææä¾åæ¢å¤éè¯",
        metadataUpdateFailed: "æ æ³ä¿å­èº«ä»½éªè¯éæ©",
        noEligibleGroupMember: "æ²¡æå¯ç¨çå¤ç¨è´¦å·",
        provider_session_state_unavailable_for_resume: "æ æ³æºå¸¦ä¼è¯ç¶æ",
        connected_service_materialization_identity_missing: "ç¼ºå°å·²è¿æ¥æå¡èº«ä»½",
        resume_reachability_inputs_missing: "æ æ³éªè¯ä¼è¯æ¢å¤",
        metadata_update_failed: "æ æ³ä¿å­ä¼è¯èº«ä»½éªè¯éæ©",
        no_eligible_group_member: "æ²¡æç¬¦åæ¡ä»¶çå¤ç¨è´¦å·",
        recovery_retry_scheduled: "å·²è®¡åéè¯æä¾åæ¢å¤",
        recovery_dead_lettered: "æä¾åæ¢å¤å·²è¾¾å°éè¯ä¸é",
        runtime_auth_recovery_superseded: "æä¾åæ¢å¤å·²è¢«åä»£",
        runtime_auth_generation_stale: "æä¾åæ¢å¤ä»£æ¬¡å·²è¿æ",
        hot_apply_unavailable: "ç­åæ¢è´¦å·ä¸å¯ç¨",
        app_server_unavailable: "æä¾ååºç¨æå¡å¨ä¸å¯ç¨",
        provider_account_adoption_mismatch: "æä¾ååçå¨å¶ä»è´¦å·",
        provider_account_identity_unverified: "æä¾åè´¦å·èº«ä»½æªéªè¯",
        post_switch_verification_failed: "æ æ³éªè¯æä¾åè´¦å·",
        quota_snapshot_stale: "éé¢æ°æ®å·²è¿æ",
        quota_fetch_disabled: "éé¢æ£æ¥å·²ç¦ç¨",
        quota_fetch_backoff: "éé¢æ£æ¥ææ¶éé¿",
        auth_surface_weakly_verified: "èº«ä»½éªè¯éåä»å¼±éªè¯",
        connected_service_restart_requested: "å·²è¯·æ±éå¯ä¼è¯",
        connected_service_credential_reconnect_required: "å·²è¿æ¥çè´¦æ·éè¦éæ°è¿æ¥",
        claude_subscription_missing_claude_code_scope: "ä¸º Claude Code éæ°è¿æ¥ Claude è®¢é",
        claude_subscription_native_auth_materialization_failed: "æ æ³åå¤ Claude Code åçè®¤è¯",
        claude_subscription_setup_token_not_supported_for_unified: "ä¸º Unified æ¨¡å¼ä½¿ç¨ OAuth éæ°è¿æ¥ Claude",
      },
      body: {
        default: "æ£æ¥å·²è¿æ¥è´¦å·åéè¯ã",
        provider_session_state_unavailable_for_resume: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `Review connected accounts, then start fresh under the selected account or continue with the current account. ${agentId} reported: ${reason}.`,
        connected_service_materialization_identity_missing: "æ­¤ä¼è¯ç¼ºå°å¤ç¨å·²ç©åæä¾åç¶ææéçå·²è¿æ¥æå¡èº«ä»½ãè¯·ä½¿ç¨æéè´¦å·éæ°å¼å§ï¼æç»§ç»­ä½¿ç¨å½åè´¦å·ã",
        resume_reachability_inputs_missing: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `The daemon could not verify ${agentId} resume state because required resume inputs were missing. Reported reason: ${reason}. Start fresh under the selected account or continue with the current account.`,
        metadata_update_failed: "ä¼è¯æ æ³ä¿å­æ°çèº«ä»½éªè¯éæ©ãè¯·å¨ä¼è¯åæ­¥å®æåéè¯ã",
        no_eligible_group_member: "æ­¤æ± ä¸­å½åæ²¡æç¬¦åå¤ç¨æ¡ä»¶çè´¦å·ãè¯·æ£æ¥å·²è¿æ¥è´¦å·ï¼å¹¶å¨éè¦æ¶éæ°è¿æ¥éç½®æä»¶ã",
        recovery_retry_scheduled: "Happier å·²è®¡åéè¯æä¾åæ¢å¤ãä½ å¯ä»¥ç«å³éè¯ææ£æ¥å·²è¿æ¥è´¦å·ã",
        recovery_dead_lettered: "Happier å·²èå°½èªå¨æä¾åæ¢å¤éè¯ãè¯·æ£æ¥å·²è¿æ¥è´¦å·æéæ°è¿æ¥æééç½®æä»¶ã",
        runtime_auth_recovery_superseded: "è¿æ¬¡æä¾åæ¢å¤å°è¯å·²è¢«æ´æ°çè¿æ¥æå¡ç¶æåä»£ãHappier ä¸ä¼ç»§ç»­éè¯è¿ä¸ªè¿æè´¦å·ã",
        runtime_auth_generation_stale: "è¿æ¬¡æä¾åæ¢å¤å°è¯å±äºè¾æ§çè¿æ¥æå¡ä»£æ¬¡ãè¯·ç­å¾ææ°åæ¢å®æï¼ææ£æ¥å·²è¿æ¥è´¦å·ã",
        hot_apply_unavailable: "è¯¥æä¾åæ æ³å¨æ­£å¨è¿è¡çä¼è¯ä¸­å®å¨åæ¢èº«ä»½éªè¯ãHappier ä¼ç­å¾å®å¨éå¯æä¸ä¸ä¸ªå¯ç¨çæ¢å¤è·¯å¾ã",
        app_server_unavailable: "æä¾ååºç¨æå¡å¨æ æ³ç¨äºéªè¯æåºç¨èº«ä»½éªè¯åæ¢ãè¯·å¨ä¼è¯åå¤å¥½åéè¯ã",
        provider_account_adoption_mismatch: "åæ¢åæä¾åä»åçå¨å¶ä»è´¦å·ãè¯·æ£æ¥å·²è¿æ¥è´¦å·æéè¯åæ¢ã",
        provider_account_identity_unverified: "Happier æ æ³è¯æå½åæä¾åè´¦å·èº«ä»½ãå¨è·å¾æ´å¼ºè¯æåï¼å®ä¼é¿åååä¸è´¦å·ååã",
        post_switch_verification_failed: "Happier æ æ³éªè¯æä¾åæ¯å¦éç¨äºæéè´¦å·ãè¯·æ£æ¥å·²è¿æ¥è´¦å·æéè¯åæ¢ã",
        quota_snapshot_stale: "ææ°éé¢å¿«ç§å¤ªæ§ï¼æ æ³é©±å¨ä¸»å¨åæ¢ãHappier ä¼ç»§ç»­ä½¿ç¨è¢«å¨æ¢å¤ï¼ç´å°ææ°çéé¢æ°æ®ã",
        quota_fetch_disabled: "è¯¥æä¾åå½åå·²ç¦ç¨éé¢æ£æ¥ãHappier ä¼ç»§ç»­ä½¿ç¨è¢«å¨æ¢å¤ã",
        quota_fetch_backoff: "æ¶å°æä¾åæç½ç»ååºåï¼éé¢æ£æ¥ææ¶éé¿ãHappier ç¨åä¼éè¯å·æ°éé¢ã",
        auth_surface_weakly_verified: "Happier å·²éªè¯æéèº«ä»½éªè¯æä»¶å·²è¢«éåï¼ä½è¯¥æä¾åä¸å¬å¼ç¡®åçå½åè´¦å·èº«ä»½ã",
        connected_service_restart_requested: "Happier å·²è¯·æ±å®å¨éå¯ä¼è¯ï¼ä»¥åºç¨æéçå·²è¿æ¥è´¦æ·ã",
        connected_service_credential_reconnect_required: "æ¢å¤æ­¤ä¼è¯åï¼éè¦éæ°è¿æ¥æéçå·²è¿æ¥è´¦æ·ãè¯·éæ°è¿æ¥è¯¥éç½®ï¼ç¶åéè¯ã",
        claude_subscription_missing_claude_code_scope: "æ­¤ Claude éç½®æ¯å¨æäº Claude Code èå´ä¹åè¿æ¥çãè¯·éæ°è¿æ¥å®ï¼ç¶åéè¯ä¼è¯æè´¦å·æ± åæ¢ã",
        claude_subscription_native_auth_materialization_failed: "Happier æ æ³ä¸ºæ­¤éç½®åå»º Claude Code åçå­æ®æä»¶ãè¯·éæ°è¿æ¥è¯¥éç½®ï¼æéæ©è´¦å·æ± ä¸­çå¶ä»æåã",
        claude_subscription_setup_token_not_supported_for_unified: "Claude Unified æ¨¡å¼å¿é¡»ä½¿ç¨åç OAuth å­æ®å¯å¨ Claude CLIãè¯·ä½¿ç¨ OAuth éæ°è¿æ¥æ­¤éç½®ï¼èä¸æ¯è®¾ç½®ä»¤çã",
      },
      actions: {
        viewLatestFork: "æ¥çææ°åå",
        viewNativeFork: "æ¥çåçåå",
      },
    },
    reconnect: {
      identityMismatchTitle: "æ¿æ¢å·²è¿æ¥è´¦å·ï¼",
      identityMismatchBody:
        "æ°çå­æ®å±äºå¦ä¸ä¸ªæä¾åè´¦å·ãç¡®è®¤åå°ä¿çç¸åçéç½® IDï¼å¹¶æ¿æ¢ä¸å¶å³èçè´¦å·ã",
      identityMismatchConfirm: "æ¿æ¢è´¦å·",
      targetMismatch: "æ­¤æ¬¡éæ°è¿æ¥è¿åäºå¦ä¸ä¸ªå·²è¿æ¥éç½®çå­æ®ãè¯·ä»ç®æ éç½®éæ°å¼å§è¿æ¥ã",
    },
    detail: {
      unknownService: "æªç¥çå·²è¿æ¥æå¡ã",
      actionsGroupTitle: "æä½",
      actions: {
        setDefault: "è®¾ä¸ºé»è®¤",
        unsetDefault: "åæ¶é»è®¤",
        editLabel: "ç¼è¾æ ç­¾",
        reconnect: "éæ°è¿æ¥",
        replaceToken: "æ¿æ¢ä»¤ç",
        openAccount: "æå¼è´¦å·",
      },
      segments: {
        accounts: "è´¦å·",
        pools: "æ± ",
      },
      setDefaultProfileTitle: "è®¾ç½®é»è®¤éç½®",
      setDefaultProfileSubtitleDefault: ({ profileId }: { profileId: string }) =>
        `é»è®¤ï¼${profileId}`,
      setDefaultProfileSubtitleChoose: "éæ©é»è®¤ä½¿ç¨çéç½®",
      setProfileLabelTitle: "è®¾ç½®éç½®æ ç­¾",
      setProfileLabelSubtitle: "å¨ææéæ©å¨ä¸­æ¾ç¤ºçå¯éæ ç­¾",
      addOauthProfileTitle: "æ·»å  OAuth éç½®",
      addOauthProfileSubtitle: "è¿æ¥æ°çè´¦å·éç½®",
      addOauthProfileDeviceTitle: "éè¿è®¾å¤è®¤è¯æ·»å ",
      addOauthProfileDeviceSubtitle: "æ¨èç¨äº Web/è¿ç¨ç¯å¢",
      addOauthProfilePasteTitle: "éè¿ç²è´´éå®åæ·»å ",
      signInWithGoogle: 'ä½¿ç¨ Google ç»å½',
      addOauthProfilePasteSubtitle: "æå¨å¤å¶/ç²è´´éå®å URL æµç¨",
      addOauthProfileBrowserTitle: "éè¿åºç¨åæµè§å¨æ·»å ",
      addOauthProfileBrowserSubtitle: "å¨æ¯æçç¯å¢ä¸­ä½¿ç¨ååµæµè§å¨",
      connectApiKeyTitle: "éè¿ API å¯é¥è¿æ¥",
      connectApiKeySubtitle: "ç²è´´ Anthropic ç API å¯é¥",
      connectSetupTokenTitle: "éè¿ setup-token è¿æ¥",
      connectSetupTokenSubtitle: "ç²è´´ Claude ç setup-tokenï¼æ¥èª claude setup-tokenï¼",
      connectAccessTokenTitle: "éè¿è®¿é®ä»¤çè¿æ¥",
      connectAccessTokenSubtitle: "ç²è´´ GitHub personal access token",
      openGithubTokenTemplateTitle: "åå»º GitHub ä»¤ç",
      openGithubTokenTemplateSubtitle: "æå¼ GitHubï¼å¹¶é¢å¡« Happier éè¦çæé",
      disconnectConfirmBody: ({ service, profileId }: { service: string; profileId: string }) =>
        `æ­å¼ ${service}ï¼${profileId}ï¼ï¼`,
      disconnectGroupCleanupConfirmBody: ({ service, profileId, groups }: { service: string; profileId: string; groups: string }) =>
        `æ­å¼ ${service}ï¼${profileId}ï¼å¹¶ä» ${groups} ä¸­ç§»é¤ï¼`,
      prompts: {
        profileIdTitle: "éç½® ID",
        profileIdBody: "ä½¿ç¨ workãpersonalãalt ä¹ç±»çç­æ ç­¾ã",
        profileIdPlaceholder: "work-cn",
        apiKeyTitle: "API å¯é¥",
        apiKeyBody: "ç²è´´ä½ ç Anthropic API å¯é¥ã",
        apiKeyPlaceholder: "ä¾å¦ sk-ant-â¦",
        setupTokenTitle: "è®¾ç½®ä»¤ç",
        setupTokenBody: "ç²è´´ä½ ç Claude setup-tokenï¼æ¥èª claude setup-tokenï¼ã",
        setupTokenPlaceholder: "ä¾å¦ sk-ant-oat01-â¦",
        accessTokenTitle: "è®¿é®ä»¤ç",
        accessTokenBody: "ç²è´´ä½ ç GitHub personal access tokenãä½¿ç¨å° ContentsãPull requests å Administration è®¾ç½®ä¸ºè¯»åç fine-grained tokenï¼ä»¥ä¾¿ PR åä»åºåå¸æµç¨å¯ä»¥è¿è¡ã",
        accessTokenPlaceholder: "github_pat_â¦",
        profileLabelTitle: "éç½®æ ç­¾",
        profileLabelBody: "å¯éãå¨è®¤è¯éæ©å¨ä¸­æ¾ç¤ºã",
        profileLabelPlaceholder: "å·¥ä½è´¦å·",
      },
      alerts: {
        invalidProfileIdTitle: "éç½® ID æ æ",
        invalidProfileIdBody: "ä½¿ç¨å­æ¯ãæ°å­ãè¿å­ç¬¦æä¸åçº¿ï¼æå¤ 64ï¼ã",
        unknownProfileTitle: "æªç¥éç½®",
        unknownProfileBody: ({ profileId, service }: { profileId: string; service: string }) =>
          `å¨ ${service} ä¸­ä¸å­å¨åä¸ºâ${profileId}âçéç½®ã`,
        failedToOpenTokenSetupUrl: "æ æ³æå¼ GitHub ä»¤çè®¾ç½®ã",
      },
      errors: {
        credentialReferencedByGroup: "æ­¤è´¦å·ä»è¢«è´¦å·æ± ä½¿ç¨ãè¯·åä»æ± ä¸­ç§»é¤ï¼ç¶åéè¯ã",
        credentialNotFound: "æ­¤å·²è¿æ¥è´¦å·å·²è¢«ç§»é¤ã",
        serviceUnsupportedServer: 'æ­¤ä¸­ç»§ä¸æ¯ææ­¤è¿æ¥æå¡ãè¯·æ´æ°ä¸­ç»§ä»¥è¿æ¥è¯¥æå¡ã',
        credentialRequestFailed: "å·²è¿æ¥è´¦å·è¯·æ±å¤±è´¥ãè¯·å·æ°å·²è¿æ¥æå¡åéè¯ã",
        groupRequestFailed: "è´¦å·æ± è¯·æ±å¤±è´¥ãè¯·å·æ°å·²è¿æ¥æå¡åéè¯ã",
        generationConflict: "æ­¤è´¦å·æ± å¨æä½å®æåå·²æ´æ¹ãè¯·å·æ°å·²è¿æ¥æå¡åéè¯ã",
        groupNotFound: "æ­¤è´¦å·æ± å·²ä¸å­å¨ãè¯·å·æ°å·²è¿æ¥æå¡åéè¯ã",
        memberNotFound: "æ­¤è´¦å·å·²ä¸åæ¯è¯¥æ± æåãè¯·å·æ°å·²è¿æ¥æå¡åéè¯ã",
        profileNotFound: "æ­¤å·²è¿æ¥è´¦å·å·²ä¸å­å¨ãè¯·å·æ°å·²è¿æ¥æå¡åéè¯ã",
        fallbackDisabled: "æ­¤æå¡å¨å·²ç¦ç¨æå¨æ± åæ¢ã",
        requestFailed: "å·²è¿æ¥æå¡è¯·æ±å¤±è´¥ãè¯·å·æ°å·²è¿æ¥æå¡åéè¯ã",
        runtimeCooldown: ({ reset }: { reset: string }) =>
          `æ­¤è´¦å·æ­£å¨å·å´ï¼ç´å° ${reset}ã`,
        runtimeCooldownWithoutReset: "æ­¤è´¦å·ææ¶æ­£å¨å·å´ã",
        runtimeCooldownOverrideTitle: "åæ¢å°æ­£å¨å·å´çè´¦å·ï¼",
        runtimeCooldownOverrideBody: ({ reset }: { reset: string }) =>
          `æ­¤è´¦å·æ­£å¨å·å´ï¼ç´å° ${reset}ãä»è¦åæ¢å°å®åï¼`,
        runtimeCooldownOverrideBodyWithoutReset: "æ­¤è´¦å·ææ¶æ­£å¨å·å´ãä»è¦åæ¢å°å®åï¼",
        runtimeCooldownOverrideConfirm: "ä»ç¶åæ¢",
        disconnectGroupCleanupRetryTitle: "ä»æ± ä¸­ç§»é¤ï¼",
        disconnectGroupCleanupRetryBody: ({ service, profileId }: { service: string; profileId: string }) =>
          `${service}ï¼${profileId}ï¼ä»è¢«è´¦å·æ± ä½¿ç¨ãè¦ä»æ± ä¸­ç§»é¤å¹¶æ­å¼è¿æ¥åï¼`,
        disconnectGroupCleanupRetryConfirm: "ç§»é¤å¹¶æ­å¼",
      },
      profiles: {
        empty: "ææ éç½®ã",
        connected: "å·²è¿æ¥",
        defaultBadge: "é»è®¤",
        needsReauth: "éè¦éæ°è®¤è¯",
        refreshing: "æ­£å¨å·æ°",
        refreshFailedRetryable: "å·æ°å¤±è´¥ï¼å°éè¯",
      },
      groups: {
        title: "æ± ",
        empty: "ææ æ± ã",
        activeMember: ({ member }: { member: string }) => `å½å ${member}`,
        memberIdentity: ({ label, id }: { label: string; id: string }) => `${label} (${id})`,
        enabledMembers: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} å·²å¯ç¨`,
        autoFallbackEnabled: "èªå¨åéå¼å¯",
        autoFallbackDisabled: "èªå¨åéå³é­",
        strategyPriority: "ä¼åçº§é¡ºåº",
        strategyLeastLimited: "æå°åéä¼å",
        strategyExpiryFirst: "ä¼åä½¿ç¨å³å°å°æçé¢åº¦",
        strategyPerSessionSoftmax: "æä¼è¯ï¼å æéæºï¼",
        strategyPerSessionUniform: "按会话（随机）",
        strategyManual: "æå¨åæ¢",
        priority: ({ priority }: { priority: string }) => `ä¼åçº§ ${priority}`,
        statusReady: "å°±ç»ª",
        statusExhausted: "å·²èå°½",
        statusNeedsMembers: "éè¦å·²å¯ç¨æå",
        cooldown: ({ time }: { time: string }) => `å·å´è³ ${time}`,
        memberActive: "å½åæå",
        memberEnabled: "å·²å¯ç¨",
        memberDisabled: "å·²ç¦ç¨",
        memberPriority: ({ priority }: { priority: number }) => `ä¼åçº§ ${priority}`,
        memberExhaustedUntil: ({ time }: { time: string }) => `èå°½è³ ${time}`,
        memberQuotaExhaustedUntil: ({ time }: { time: string }) => `ç¨éåéè³ ${time}`,
        memberRateLimitedUntil: ({ time }: { time: string }) => `éçåéè³ ${time}`,
        memberCapacityLimitedUntil: ({ time }: { time: string }) => `å®¹éåéè³ ${time}`,
        memberAuthInvalidUntil: ({ time }: { time: string }) => `èº«ä»½éªè¯æ æè³ ${time}`,
        memberPlanUnavailableUntil: ({ time }: { time: string }) => `å¥é¤ä¸å¯ç¨è³ ${time}`,
        memberValidationBlockedUntil: ({ time }: { time: string }) => `éªè¯é»æ­¢è³ ${time}`,
        memberLastFailure: ({ reason }: { reason: string }) => `ä¸æ¬¡é®é¢ï¼${reason}`,
        memberAutoDisabledModelNotEntitled: "å·²èªå¨åç¨ï¼æéæ¨¡åä¸å¯ç¨",
        warningNoEnabledMembers: "æ²¡æå¯ç¨äºåéçå·²å¯ç¨æåã",
        warningNoFallbackMember: "è¯·åæ·»å æå¯ç¨å¦ä¸ä¸ªæåï¼èªå¨åéæè½åæ¢è´¦å·ã",
      },
      groupActions: {
        title: "æ± æä½",
        createTitle: "åå»ºæ± ",
        createSubtitle: "ä¸ºæ­¤å·²è¿æ¥æå¡æ·»å åéæ± ã",
        groupIdTitle: "æ±  ID",
        groupIdBody: "ä¸ºæ­¤å·²è¿æ¥æå¡æ± éæ©ä¸ä¸ªç®ç­ IDã",
        groupIdPlaceholder: "team-pool-cn",
        invalidGroupIdTitle: "æ±  ID æ æ",
        invalidGroupIdBody: "è¯·ä½¿ç¨å­æ¯ãæ°å­ãç¹ãè¿å­ç¬¦æä¸åçº¿ï¼æå¤ 64 ä¸ªå­ç¬¦ï¼ã",
        displayNameTitle: "æ± æ¾ç¤ºåç§°",
        displayNameBody: "å¯éãæ¾ç¤ºå¨èº«ä»½éæ©å¨åè®¾ç½®ä¸­ã",
        displayNamePlaceholder: "å¢éè´¦å·æ± ",
        editTitle: "ç¼è¾æ¾ç¤ºåç§°",
        deleteTitle: "å é¤æ± ",
        deleteConfirmTitle: "å é¤æ± ",
        deleteConfirmBody: ({ group }: { group: string }) => `å é¤â${group}âï¼ä½¿ç¨æ­¤æ± çä¼è¯å°éè¦éæ©å¦ä¸ä¸ªè´¦å·ã`,
        enableFallback: "å¯ç¨èªå¨åé",
        disableFallback: "ç¦ç¨èªå¨åé",
        accountFallbackDisabled: "æ­¤æå¡å¨å·²ç¦ç¨èªå¨åéã",
        runtimeFallbackUnsupported: "æ­¤æå¡ä¸è½ç¨äºè¿è¡æ¶è´¦å·å¤ç¨ã",
        useManualStrategy: "ä½¿ç¨æå¨åæ¢",
        usePriorityStrategy: "ä½¿ç¨ä¼åçº§é¡ºåº",
        addMember: "æ·»å æå",
        addMemberSubtitle: "å°ç°æå·²è¿æ¥éç½®æä»¶æ·»å å°æ­¤æ± ã",
        noProfilesAvailable: "ææå·²è¿æ¥éç½®æä»¶é½å·²æ¯æåã",
        memberProfileTitle: "æåéç½®æä»¶",
        memberProfileBody: "è¾å¥è¦æ·»å å°æ­¤æ± çéç½®æä»¶ IDã",
        makeActive: "è®¾ä¸ºå½å",
        activeMember: "å½åæå",
        enableMember: "å¯ç¨æå",
        disableMember: "ç¦ç¨æå",
        editPriority: "ç¼è¾ä¼åçº§",
        priorityTitle: "æåä¼åçº§",
        priorityBody: "æ°å­è¶å°è¶åå°è¯ã",
        invalidPriorityTitle: "ä¼åçº§æ æ",
        invalidPriorityBody: "è¯·è¾å¥æ´æ°ã",
        removeMember: "ç§»é¤æå",
        removeMemberConfirmTitle: "ç§»é¤æå",
        removeMemberConfirmBody: ({ profileId }: { profileId: string }) => `ä»æ­¤æ± ç§»é¤â${profileId}âï¼`,
        removeMembersConfirmBody: ({ count, members }: { count: number; members: string }) => `è¦ä»æ­¤æ± ç§»é¤${count === 1 ? "è¿ä½æå" : `è¿ ${count} ä½æå`}åï¼\n\n${members}`,
        manageMembersTitle: 'ç®¡çæå',
        manageMembersSubtitle: ({ count, total }: { count: number; total: number }) => `${total} ä¸ªè´¦æ·ä¸­ç ${count} ä¸ª`,
        searchMembersPlaceholder: "æç´¢éç½®æä»¶",
        membersTitle: "æå",
        membersSubtitle: "å¾éè¦åå«å¨æ­¤æ± ä¸­çéç½®æä»¶ã",
      },
      groupDetail: {
        routeTitle: "æ± ",
        nameTitle: "æ± åç§°",
        namePromptBody: "éæ©å¨è®¾ç½®åèº«ä»½éæ©å¨ä¸­æ¾ç¤ºçåç§°ã",
        groupIdTitle: "æ±  ID",
        membersTitle: "æå",
        membersSubtitle: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} å·²å¯ç¨`,
        optionsTitle: "éé¡¹",
        autoSwitchTitle: "èªå¨åé",
        claudeCodeAutoContinueAtUsageLimitTitle: "è®©Claudeå¨è¾¾å°ç¨éä¸éæ¶ç­å¾",
        claudeCodeAutoContinueAtUsageLimitSubtitle: "å¯¹äºæ°ä¼è¯ï¼è®©Claudeç­å¾ç¨éä¸ééç½®åèªå¨ç»§ç»­ãå³é­åç±Happierç®¡çæ¢å¤ã",
        autoQuotaResetTitle: "èªå¨ä½¿ç¨éé¢éç½®",
        autoQuotaResetSubtitle: "ä»å½æ± ä¸­æ²¡æå¯ç¨è´¦æ·ä¸èå°½çéé¢å¯ä»¥éç½®æ¶ï¼ææ¶èå·²ä¿å­çéç½®æ¬¡æ°ãé»è®¤å³é­ã",
        autoDisablePlanInvalidTitle: "åç¨æ æ³ä½¿ç¨æéæ¨¡åçè´¦æ·",
        autoDisablePlanInvalidSubtitle: "å½è´¦æ·å¥é¤æ æ³ä½¿ç¨æéæ¨¡åæ¶ï¼èªå¨åç¨è¯¥æ± è´¦æ·ãä½ å¯ä»¥æå¨éæ°å¯ç¨ãé»è®¤å³é­ã",
        autoSwitchEnabledSubtitle: "å½å½åè´¦å·éè¦æ¢å¤æ¶åæ¢å°å¦ä¸ä¸ªæåã",
        autoSwitchDisabledSubtitle: "ç»§ç»­ä½¿ç¨å½åæåï¼ç´å°ä½ æå¨åæ¢ã",
        strategyTitle: "éæ©ç­ç¥",
        strategyPriorityTitle: "ä¼åçº§é¡ºåº",
        strategyPrioritySubtitle: "åå°è¯è¾ä½çä¼åçº§æ°å­ã",
        strategyLeastLimitedTitle: "éå¶è¾å°ä¼å",
        strategyLeastLimitedSubtitle: "ä¼åä½¿ç¨å¯ç¨éé¢æå¤çæåã",
        strategyExpiryFirstSubtitle: "å¨ä¿çè¶³å¤ä½éçåæä¸ï¼ä¼åä½¿ç¨ææ©éç½®æå°æçå¯ç¨é¢åº¦ã",
        strategyPerSessionSoftmaxTitle: "æä¼è¯ï¼å æéæºï¼",
        strategyPerSessionSoftmaxSubtitle: "æ¯ä¸ªæ°ä¼è¯éæºéæ©èªå·±çè´¦å·ï¼ä¼åå©ä½éé¢æ´å¤çè´¦å·ã",
        strategyPerSessionUniformTitle: "按会话（随机）",
        strategyPerSessionUniformSubtitle: "每个新会话在可用账号中均匀随机选择自己的账号，不考虑配额。",
        softmaxTemperatureTitle: "æ¸©åº¦ (Ï)",
        softmaxTemperatureSubtitle: ({ value }: { value: string }) => `Ï = ${value}ãè¶é«ä¼è¯åå¸è¶ååï¼è¶ä½è¶ååå©ä½éé¢æå¤çè´¦å·ã`,
        softmaxTemperaturePromptBody: "è¾å¥ 0.25 å° 10 ä¹é´çæ¸©åº¦ãé»è®¤å¼ä¸º 1.5ï¼1 å° 3 ææè¾å¥½ã",
        softmaxOffsetTitle: "åç§» (Î´)",
        softmaxOffsetSubtitle: ({ value }: { value: string }) => `Î´ = ${value} ä¸ªç¾åç¹ãé²æ­¢å¨æ°è´¦å·æ¿æ¥ææä¼è¯ã`,
        softmaxOffsetPromptBody: "è¾å¥ 0.1 å° 100 ä¹é´çåç§»ï¼ç¾åç¹ï¼ãé»è®¤å¼ä¸º 10ï¼5 å° 20 ææè¾å¥½ã",
        invalidSoftmaxValueTitle: "æ æçå¼",
        invalidSoftmaxTemperatureBody: "è¯·è¾å¥ 0.25 å° 10 ä¹é´çæ°å­ã",
        invalidSoftmaxOffsetBody: "è¯·è¾å¥ 0.1 å° 100 ä¹é´çæ°å­ã",
        softmaxFormulaTitle: "è´¦å·å¦ä½å æ",
        softmaxFormulaBody: "w = (sâ² / (100 â sâ² + Î´))^(1/Ï)ï¼å¶ä¸­ sâ² = å©ä½% / (1 + é¢çæ°)ã",
        strategyManualTitle: "æå¨åæ¢",
        strategyManualSubtitle: "åªä½¿ç¨å½åæåï¼ç´å°æå¨æ´æ¹ã",
        softSwitchThresholdTitle: "è½¯åæ¢éå¼",
        softSwitchThresholdSubtitle: ({ percent }: { percent: string }) => `å½æ­¤æ± ä¸­æå¦ä¸ä¸ªæåæ¥ææ´æ°çå¯ç¨é¢åº¦æ¶ï¼å¨å©ä½ä½äº ${percent}% æ¶åæ¢ã`,
        softSwitchThresholdPromptTitle: "è½¯åæ¢éå¼",
        softSwitchThresholdPromptBody: "è¾å¥å©ä½ç¾åæ¯ï¼Happier å°å¨è¯¥å¼ä»¥ä¸ä¼åéæ©æ­¤å¤è´¦å·æ± ä¸­æ´å®å¨çæåãä½¿ç¨ 0 å¯å³é­é¢é²æ§åæ¢ã",
        invalidSoftSwitchThresholdTitle: "éå¼æ æ",
        invalidSoftSwitchThresholdBody: "è¯·è¾å¥ 0 å° 100 ä¹é´çæ°å­ã",
        staleProbeTitle: "éé¢æ°æ®è¿æåéæ°æ£æ¥",
        staleProbeSubtitle: ({ minutes }: { minutes: string }) => `å½éé¢æ°æ®æ©äº ${minutes} åéæ¶åæ¬¡æ£æ¥ã`,
        staleProbePromptTitle: "éé¢æ°æ®è¿æåéæ°æ£æ¥",
        staleProbePromptBody: "è¾å¥éé¢æ°æ®å¯éå¤ä½¿ç¨çåéæ°ï¼è¶è¿å Happier ä¼éæ°æ£æ¥ã",
        invalidStaleProbeTitle: "æ£æ¥é´éæ æ",
        invalidStaleProbeBody: "è¯·è¾å¥è³å° 1 åéã",
        switchBudgetTitle: "èªå¨åæ¢éå¶",
        switchBudgetSubtitle: ({ perTurn, perHour }: { perTurn: string; perHour: string }) => `æ¯è½®æå¤ ${perTurn} æ¬¡èªå¨åæ¢ï¼æ¯å°æ¶ä¼è¯æå¤ ${perHour} æ¬¡ã`,
        recoveryModeTitle: "æ¢å¤æ¨¡å¼",
        recoveryModeOffSubtitle: "ä¸èªå¨æ¢å¤æ­¤æ± ã",
        recoveryModeWaitUntilResetSubtitle: "ç­å¾éå¶éç½®åç»§ç»­ã",
        recoveryModeSwitchThenResumeSubtitle: "åæ¢å°å¶ä»æååç»§ç»­ã",
        recoveryModeSwitchOrWaitSubtitle: "å¯è¡æ¶åæ¢å°å¶ä»æåï¼å¦åç­å¾éç½®ã",
        recoveryPromptTitle: "æ¢å¤æç¤º",
        recoveryPromptSubtitle: "å¯¹æ­¤æ± ä½¿ç¨æ åæ¢å¤åç»§ç»­æç¤ºã",
        missingTitle: "æªæ¾å°æ± ",
        missingBody: ({ service, groupId }: { service: string; groupId: string }) =>
          `${service} ä¸­ä¸å­å¨åä¸ºâ${groupId}âçæ± ã`,
      },
    },
    pools: {
      title: "æ± ",
      autoBadge: "èªå¨",
      manualBadge: "æå¨",
      capacity: ({ percent }: { percent: number }) => `å®¹é ${percent}%`,
      avatarOverflowA11y: ({ count }: { count: number }) => `å¦æ ${count} åæå`,
      memberWarningsA11y: ({ count }: { count: number }) => `${count} åæåéè¦æ³¨æ`,
      create: {
        title: "åå»ºæ± ",
        subtitle: "ä¸ºæ­¤å·²è¿æ¥æå¡æ·»å åéæ± ã",
      },
      empty: {
        title: "ææ æ± ",
        subtitle: "åå»ºæ± ä»¥å¨è´¦å·é´èªå¨åéã",
      },
      loadError: {
        title: "æ æ³å è½½æ± ",
        subtitle: "è´¦å·æ± å è½½å¤±è´¥ãè¯·æ£æ¥ç½ç»è¿æ¥åéè¯ã",
        staleTitle: "æ¾ç¤ºæè¿ä¸æ¬¡å·²ç¥çæ± ",
        staleSubtitle: "æ æ³å·æ°ææ°çæ± åè¡¨ãè¯·éè¯ä»¥æ´æ°ã",
        retry: "éè¯",
      },
      detail: {
        summaryTitle: "æ¦è§",
        serverActiveStatusTitle: "å·²ä¿å­å°æå¡å¨",
        serverActiveStatusSubtitle: "è¿æ¯æå¡å¨ä¸æä¹ä¿å­çæ´»å¨è´¦å·ãç¦»çº¿è®¾å¤å°å¨éæ°è¿æ¥æ¶åºç¨ï¼æ­¤é¡µé¢å¹¶ä¸è¡¨ç¤ºææè®¾å¤é½å·²å®æåæ­¥ã",
        summary: ({ count, strategy }: { count: number; strategy: string }) => `${count} ä¸ªè´¦å· Â· ${strategy}`,
        membersTitle: "æå",
        moveUp: "ä¸ç§»",
        moveDown: "ä¸ç§»",
        activeBadge: "å½å",
        noMembersTitle: "ææ æå",
        noMembersSubtitle: "å°å·²è¿æ¥è´¦å·æ·»å å°æ­¤æ± ã",
        behaviorTitle: "è¡ä¸º",
        quotaLimitsTitle: "ä½¿ç¨éå¶",
        quotaLimitsAll: "ææå·²æ¥åçéå¶",
        quotaLimitsAllDescription: "ä½¿ç¨æ± ä¸­å·²å¯ç¨è´¦å·æ¥åçææéå¶ï¼æ°æ¥åçéå¶ä¼èªå¨åå«ã",
        quotaLimitsRefreshing: ({ count }: { count: number }) => `æ­£å¨å·æ° ${count} ä¸ªå·²å¯ç¨è´¦å·ï¼éå¶åè¡¨å¯è½ä»ä¸å®æ´ã`,
        quotaLimitsSelected: ({ count }: { count: number }) => `å·²éæ© ${count} é¡¹`,
        quotaLimitsUnavailable: "å·æ°è´¦æ·æ°æ®åä¼æ¾ç¤ºä½¿ç¨éå¶ã",
        quotaLimitsSearch: "æç´¢ä½¿ç¨éå¶",
        quotaLimitNotReportedWithId: ({ id }: { id: string }) => `å½åæ²¡æå·²å¯ç¨è´¦å·æ¥å Â· æä¾æ¹ IDï¼${id}`,
        quotaLimitProviderTitle: "æä¾æ¹éå¶",
        quotaLimitDetails: ({ windowCount, windowSummary, accountCount, totalAccountCount }: { windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} ä¸ªçªå£ Â· ` : ''}${totalAccountCount} ä¸ªå·²å¯ç¨è´¦å·ä¸­æ ${accountCount} ä¸ªæ¥å`,
        quotaLimitModelDetails: ({ model, windowCount, windowSummary, accountCount, totalAccountCount }: { model: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${model} Â· ${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} ä¸ªçªå£ Â· ` : ''}${totalAccountCount} ä¸ªå·²å¯ç¨è´¦å·ä¸­æ ${accountCount} ä¸ªæ¥å`,
        quotaLimitProviderDetails: ({ id, windowCount, windowSummary, accountCount, totalAccountCount }: { id: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} ä¸ªçªå£ Â· ` : ''}${totalAccountCount} ä¸ªå·²å¯ç¨è´¦å·ä¸­æ ${accountCount} ä¸ªæ¥å Â· IDï¼${id}`,
        advancedTitle: "é«çº§",
        advancedSubtitle: "å¾®è°æ­¤æ± åæ¢è´¦å·çæ¶æºåæ¹å¼ã",
                manualApplyDivergenceTitle: "å·²å¨æå¡å¨ä¸åæ¢ï¼ä½æªå¨è¿è¡ä¸­çä¼è¯ä¸­çæ",
                manualApplyDivergenceSubtitle: ({ detail }: { detail: string }) => `æ´»å¨è´¦å·å·²å¨æå¡å¨ä¸æ´æ¹ï¼ä½æªè½åºç¨å°è¿è¡ä¸­çä¼è¯ï¼${detail}ï¼ãè¯·éè¯ï¼æè¿åä»¥è®©ææåå®¹ä¿æå¨ä¸ä¸ä¸ªè´¦å·ã`,
                manualApplyRetry: "éè¯åºç¨å°è¿è¡ä¸­çä¼è¯",
                manualApplyRevert: "è¿åå°ä¸ä¸ä¸ªè´¦å·",
                machineTarget: {
                  title: "æ æ³åºç¨å°è¿è¡ä¸­çä¼è¯",
                  noBoundSession: "å½åæ²¡æè¿è¡ä¸­çä¼è¯å¨ä½¿ç¨æ­¤æ± ï¼å æ­¤æ æ³å®æ¶åºç¨åæ¢ãè¯·å¨æ­¤æ± ä¸å¯å¨ä¸ä¸ªä¼è¯åéè¯ã",
                  offline: "è¿è¡æ­¤æ± ä¼è¯çæºå¨å·²ç¦»çº¿ï¼åæ¢æ æ³éè¾¾ãè¯·è®©è¯¥æºå¨éæ°ä¸çº¿åéè¯ã",
                },
      },
      behavior: {
        autoRestorePrimaryTitle: "éç½®æ¶æ¢å¤ä¸»è´¦å·",
        autoRestorePrimarySubtitle: "å½é¦éæåçéé¢éç½®ååæ¢åå®ã",
        switchOnGroupSubtitle: "åçæ­¤æåµæ¶åæ¢å°å¶ä»æåã",
        switchOn: {
          usageLimit: "å·²è¾¾ç¨éä¸é",
          authExpired: "èº«ä»½éªè¯å·²è¿æ",
          accountChanged: "è´¦å·å·²æ´æ¹",
          refreshFailure: "å·æ°å¤±è´¥",
        },
      },
      delete: {
        title: "å é¤æ± ",
        subtitle: "å é¤æ­¤æ± ãæåè´¦å·ä»ä¿æè¿æ¥ã",
        confirmTitle: "å é¤æ± ",
        confirmMessage: ({ name }: { name: string }) => `å é¤â${name}âï¼ä½¿ç¨æ­¤æ± çä¼è¯å°éè¦éæ©å¦ä¸ä¸ªè´¦å·ã`,
      },
    },
    profile: {
      profileId: "éç½® ID",
      status: "ç¶æ",
      email: "é®ç®±",
      accountId: "è´¦å· ID",
      quotaTitle: "éé¢",
      defaultSubtitle: "æ­¤éç½®é»è®¤éä¸­",
      setDefaultSubtitle: "é»è®¤ä½¿ç¨æ­¤éç½®",
      disconnectSubtitle: "ç§»é¤æ­¤éç½®çå­æ®",
      reconnectSubtitle: "éæ°è®¤è¯æ­¤éç½®",
      replaceTokenSubtitle: "æ¿æ¢æ­¤éç½®çå­æ®",
      connectionGroupTitle: "è¿æ¥",
      connectedVia: "è¿æ¥æ¹å¼",
      connectedViaToken: "è®¿é®ä»¤ç",
      connectedViaOauth: "OAuth",
      lastRefreshed: "ä¸æ¬¡å·æ°",
      refreshQuotaNow: "ç«å³å·æ°éé¢",
      refreshQuotaNowSubtitle: "è·åæ­¤è´¦å·çææ°ç¨éã",
      poolsGroupTitle: "æ± ",
      pools: {
        emptyTitle: "æªå å¥ä»»ä½æ± ",
        emptySubtitle: "å°æ­¤è´¦å·æ·»å å°æ± ä»¥å®ç°èªå¨åéã",
      },
      addToPool: "æ·»å å°æ± ",
      addToPoolSubtitle: "å°æ­¤è´¦å·ç¨ä½æ± ä¸­çå¤ç¨è´¦å·ã",
      settingsGroupTitle: "è®¾ç½®",
      setDefaultRowTitle: "è®¾ä¸ºé»è®¤",
      removeGroupTitle: "ç§»é¤",
    },
    authModal: {
      nativeAuthTitle: "åç«¯åçè®¤è¯",
      nativeAuthSubtitle: "ä½¿ç¨æ¬å° CLI ç»å½ / API å¯é¥",
      groupReadySubtitle: "ä½¿ç¨å½åæåï¼å¹¶å¯å¨éè¦æ¶åé",
      groupExhaustedSubtitle: "ææå·²å¯ç¨æåé½å¨ç­å¾é¢åº¦æ¢å¤",
      groupNeedsMembersSubtitle: "ä½¿ç¨æ­¤æ± åè¯·æ·»å æå¯ç¨æå",
      groupSwitchingSubtitle: "æ­£å¨åæ¢æ± æå",
      startOnMember: "èµ·å§è´¦æ·",
      groupErrorSubtitle: "æ­¤æ± éè¦å¤ç",
      groupUnknownSubtitle: "å°±ç»ªç¶æä»å¨åæ­¥",
      groupUnsupportedSubtitle: "æ­¤è¿è¡æ¶æ æ³åæ¢è´¦å·æ± ",
      connectedServicesTitle: "ä½¿ç¨å·²è¿æ¥æå¡",
      connectedServicesSubtitle: "ä» Happier äºè·åå¹¶çæ",
      notConnectedTitle: "æ²¡æå·²è¿æ¥çæå¡",
      notConnectedSubtitle: "ç¹ææå¼è®¾ç½®",
      profileLabel: "éç½®æä»¶",
    },
  },

  attachments: {
    alerts: {
      fileTooLargeTitle: "æä»¶è¿å¤§",
      fileTooLargeBody: ({ count }: { count: number }) =>
        `å·²è·³è¿ ${count} ä¸ªè¶è¿æå¤§éä»¶å¤§å°çæä»¶ã`,
      noClipboardImageTitle: "åªè´´æ¿ä¸­æ²¡æå¾ç",
      noClipboardImageBody: "è¯·åå¤å¶å¾çï¼ç¶åå°å¶ç²è´´ä¸ºéä»¶ã",
      cameraPermissionDeniedTitle: "éè¦ç¸æºæé",
      cameraPermissionDeniedBody: "è¯·å¨è®¾å¤è®¾ç½®ä¸­åè®¸è®¿é®ç¸æºä»¥æç§ã",
    },
  },

  settingsAttachments: {
    disabled: {
      title: "éä»¶",
      footer: "æ­¤åè½å·²è¢«æå¡å¨ææå»ºç­ç¥ç¦ç¨ã",
    },
    fileUploads: {
      title: "æä»¶ä¸ä¼ ",
    },
    uploadLocation: {
      title: "ä¸ä¼ ä½ç½®",
      footer:
        "ä¸ä¼ å°å·¥ä½åºç®å½æå¼å®¹ãä¸ä¼ å°ç³»ç»ä¸´æ¶ç®å½å¯ç¨äºé¿åå¨ä»åºä¸­çä¸æä»¶ï¼ä½å¨æ´ä¸¥æ ¼çæ²çä¸­å¯è½æ æ³è¯»åã",
      options: {
        workspace: {
          title: "å·¥ä½åºç®å½ï¼æ¨èï¼",
          subtitle:
            "ä¸ä¼ åå®¹ä¼åå¥å·¥ä½åºç¸å¯¹ç®å½ï¼ä»¥ä¾¿ä»£çæ²çè½å¤å¯é è¯»åã",
        },
        osTemp: {
          title: "ç³»ç»ä¸´æ¶ç®å½",
          subtitle:
            "ä¸ä¼ åå®¹ä¼åå¥ç³»ç»ä¸´æ¶ç®å½ãå¨æ´ä¸¥æ ¼çæ²çä¸­å¯è½ä¼åºé®é¢ã",
        },
      },
    },
    workspaceDirectory: {
      title: "å·¥ä½åºç®å½",
      footer: "ä»å¨ä¸ä¼ ä½ç½®è®¾ç½®ä¸ºå·¥ä½åºç®å½æ¶ä½¿ç¨ã",
      uploadsDirectory: {
        title: "ä¸ä¼ ç®å½",
        promptTitle: "ä¸ä¼ ç®å½",
        promptMessage:
          "è¯·è¾å¥å·¥ä½åºç¸å¯¹ç®å½ï¼ä¸åè®¸ç»å¯¹è·¯å¾ï¼ä¸åè®¸ ..ï¼ã",
        invalidDirectoryTitle: "ç®å½æ æ",
        invalidDirectoryMessage: "è¯·ä½¿ç¨ç¸å¯¹è·¯å¾ï¼ä¾å¦ `.happier/uploads`ã",
      },
    },
    sourceControlIgnore: {
      title: "çæ¬æ§å¶å¿½ç¥",
      footer:
        "ä»æ¬å°å¿½ç¥å¯é¿åè¯¯æäº¤ãå¦æéæ© .gitignoreï¼å¯è½ä¼ä¿®æ¹è¢«è·è¸ªçæä»¶ã",
      options: {
        gitInfoExclude: {
          title: "æ¬å°å¿½ç¥ï¼.git/info/excludeï¼ï¼æ¨èï¼",
          subtitle: "æ éä¿®æ¹ä»åºæä»¶å³å¯é¿åè¯¯æäº¤ã",
        },
        gitignore: {
          title: "éè¿ .gitignore å¿½ç¥",
          subtitle: "ä¼å¨å·¥ä½åºç .gitignore ä¸­åå¥æ¡ç®ï¼å¯è½è¢«æäº¤ï¼ã",
        },
        none: {
          title: "ä¸åå¥å¿½ç¥è§å",
          subtitle:
            "æ ¹æ®ä»åºéç½®ï¼ä¸ä¼ çæä»¶å¯è½ä¼è¢«çæ¬æ§å¶æ¾åã",
        },
      },
      writeIgnoreRules: {
        title: "åå¥å¿½ç¥è§å",
      },
    },
    limits: {
      title: "éå¶",
      footer: "è¿äºéå¶ç±æ¬å° CLI ä¸ä¼ å¤çå¨å°½åæ§è¡ã",
      invalidValueTitle: "å¼æ æ",
      maxAttachmentSize: {
        title: "éä»¶æå¤§å¤§å°ï¼å­èï¼",
        promptTitle: "éä»¶æå¤§å¤§å°ï¼å­èï¼",
        promptMessage: "ç¤ºä¾ï¼25MB ä¸º 26214400ã",
        invalidValueMessage: "è¯·è¾å¥ 1024 å° 1073741824 ä¹é´çæ°å­ã",
      },
    },
  },

  settingsSourceControl: {
  title: 'æä»¶ä¸æºä»£ç ç®¡ç',
  editor: 'ç¼è¾å¨',
  editorFooter: 'éç½®æä»¶ç¼è¾å¨çè¡ä¸ºã',
  editorAutoSave: 'èªå¨ä¿å­',
  editorAutoSaveDescription: 'ç¼è¾åèªå¨ä¿å­æä»¶ã',
  markdownEditMode: {
    title: 'é»è®¤ Markdown ç¼è¾æ¨¡å¼',
    footer: 'éæ© Markdown æä»¶ä»¥ä½ç§æ¹å¼æå¼è¿è¡ç¼è¾ãå¯ææ¬æä¾æè§å³æå¾ (WYSIWYG) ç¼è¾å¨ï¼æºç æ¨¡å¼ç´æ¥ç¼è¾ Markdown æºç ãæ æ³å®å¨ååè½¬æ¢çæä»¶å§ç»ä»¥æºç æ¨¡å¼æå¼ã',
    options: {
      rich: {
        title: 'å¯ææ¬ (WYSIWYG)',
        subtitle: 'éè¿å®æ¶æ ¼å¼åå¯è§åç¼è¾ Markdownã',
      },
      raw: {
        title: 'æºç ææ¬',
        subtitle: 'ç´æ¥ç¼è¾ Markdown æºç ã',
      },
    },
    disabledReason: {
      mdx: 'ç±äºè¿æ¯ MDX æä»¶ï¼æ­£å¨ä»¥æºç ææ¬ç¼è¾ã',
      tooLarge: 'ç±äºæ­¤æä»¶å¯¹äºå¯ææ¬ç¼è¾å¨æ¥è¯´è¿å¤§ï¼æ­£å¨ä»¥æºç ææ¬ç¼è¾ã',
      referenceLinks: 'ç±äºæ­¤æä»¶åå«å¼ç¨æ ·å¼é¾æ¥ï¼æ­£å¨ä»¥æºç ææ¬ç¼è¾ã',
      footnotes: 'ç±äºæ­¤æä»¶åå«èæ³¨ï¼æ­£å¨ä»¥æºç ææ¬ç¼è¾ã',
      htmlOrJsx: 'ç±äºæ­¤æä»¶åå« HTML æ JSXï¼æ­£å¨ä»¥æºç ææ¬ç¼è¾ã',
    },
  },
    commitStrategy: {
      title: "æäº¤ç­ç¥",
      footer:
        "åå­æäº¤å¯é¿åå¤ä»£çå¯¹ç´¢å¼çå¹²æ°ãGit æå­æ¯æäº¤äºå¼ include/exclude å·¥ä½æµã",
      options: {
        atomic: {
          title: "åå­æäº¤ï¼æ¨èï¼",
          subtitle:
            "ä¸ä¼å¨ä»åºç´¢å¼ä¸­è¿è¡å®æ¶æå­ãä¸æ¬¡ RPC æä½æäº¤ææå¾æäº¤æ´æ¹ã",
        },
        gitStaging: {
          title: "Git æå­å·¥ä½æµ",
          subtitle:
            "ä¸º Git ä»åºå¯ç¨ include/exclude ä¸æè¡é¨åæå­ã",
        },
      },
    },
    gitRoutingPreference: {
      title: ".git è·¯ç±åå¥½",
      footer: "éæ©å½ä»åºæ¨¡å¼ä¸º .git æ¶ä¼åä½¿ç¨çåç«¯ã",
      options: {
        git: {
          title: ".git ä»åºä½¿ç¨ Git",
          subtitle: "é»è®¤ä¸æ¨èï¼å¼å®¹æ§æå¥½ã",
        },
        sapling: {
          title: ".git ä»åºä¼å Sapling",
          subtitle: "å½ Git å Sapling é½å¯ç¨æ¶ä½¿ç¨ Sapling åç«¯ã",
        },
      },
    },
    remoteConfirmation: {
      title: "è¿ç¨ç¡®è®¤",
      footer: "æ§å¶ pull/push æ¯å¦éè¦ç¡®è®¤ã",
      pull: {
        title: "pull åè¯¢é®",
        subtitle: "æåè¿ç¨æ´æ¹åæ¾ç¤ºç¡®è®¤ã",
      },
      push: {
        title: "push åè¯¢é®",
        subtitle: "æ¨éæ¬å°æäº¤åæ¾ç¤ºç¡®è®¤ã",
      },
    },
    pushRejectionRecovery: {
      title: "Push è¢«æç»åçæ¢å¤",
      footer: "å½ push å åæ¯è½åäº upstream èè¢«æç»æ¶çè¡ä¸ºã",
      options: {
        promptFetch: {
          title: "æç¤ºæ§è¡ fetch",
          subtitle:
            "å½ non-fast-forward push è¢«æç»æ¶ï¼å¨æ§è¡ fetch åè¯¢é®ã",
        },
        autoFetch: {
          title: "èªå¨ fetch",
          subtitle: "non-fast-forward push è¢«æç»åèªå¨æ§è¡ fetchã",
        },
        manual: {
          title: "æå¨æ¢å¤",
          subtitle: "push è¢«æç»åä¸èªå¨æ§è¡ fetchã",
        },
      },
    },
    commitMessageGenerator: {
      title: "æäº¤ä¿¡æ¯çæå¨",
      footer:
        "å¯éï¼éè¿ä¸æ¬¡æ§ LLM ä»»å¡çææäº¤ä¿¡æ¯å»ºè®®ãéè¦ daemon æ¯æ execution runsã",
      backendItemTitle: ({ backendId }: { backendId: string }) =>
        `çæåç«¯ï¼${backendId}`,
      backendItemSubtitle: "ç¨äºä¸æ¬¡æ§çææäº¤ä¿¡æ¯çåç«¯ IDã",
      backendPromptTitle: "æäº¤ä¿¡æ¯åç«¯",
      backendPromptMessage: "è¾å¥åç«¯ ID",
      instructionsPlaceholder: "æäº¤ä¿¡æ¯æä»¤",
    },
    commitAttribution: {
      title: "æäº¤ç½²å",
      footer:
        "å¯ç¨åï¼AI çæçæäº¤ä¿¡æ¯å°åå« Co-Authored-By ç½²åã",
      includeCoAuthoredBy: {
        title: "åå« Co-Authored-By",
      },
    },
    filesDisplay: {
      title: "æä»¶æ¾ç¤º",
      footer: "è¯­æ³é«äº®ä¸ºå®éªåè½ï¼è¶å¤§ diff å¯è½ä¼è¢«ç¦ç¨ã",
      diffRenderer: {
        options: {
          pierre: {
            title: "Diff æ¸²æå¨ï¼Pierre",
            subtitle:
              "å¨ web/desktop ä¸æä¾æä½³ diff æ¸²æãä½¿ç¨ worker ç®¡çº¿ï¼è¥ä¸å¯ç¨ä¼å®å¨éçº§ã",
          },
          happier: {
            title: "Diff æ¸²æå¨ï¼Happier",
            subtitle: "å¼å®¹ä¸æéç¨çéçº§æ¸²æå¨ã",
          },
        },
      },
      diffPresentation: {
        options: {
          unified: {
            title: "Diff å¸å±ï¼ç»ä¸",
            subtitle: "åèè§å¾ï¼ååï¼ãéåçªå±ä¸å¿«éæµè§ã",
          },
          split: {
            title: "Diff å¸å±ï¼å¹¶æ",
            subtitle: "åæ è§å¾ï¼ååï¼ãéåå¤§å±ä¸ç²¾ç¡®å¯¹æ¯ã",
          },
        },
      },
      syntaxHighlighting: {
        options: {
          off: {
            title: "è¯­æ³é«äº®ï¼å³é­",
            subtitle: "å° diff ä¸æä»¶æ¸²æä¸ºçº¯ç­å®½ææ¬ã",
          },
          simple: {
            title: "è¯­æ³é«äº®ï¼ç®å",
            subtitle: "ä¸ºå¸¸è§è¯­è¨æä¾å¿«éçåºäº token çé«äº®ã",
          },
          advanced: {
            title: "è¯­æ³é«äº®ï¼é«çº§",
            subtitle: "å¨ web/desktop ä¸æ´é«ä¿çï¼å¨åçç«¯éçº§ä¸ºç®åæ¨¡å¼ã",
          },
        },
      },
      changedFilesDensity: {
        options: {
          comfortable: {
            title: "åæ´æä»¶å¯åº¦ï¼èé",
            subtitle: "æ´å¤§çè¡é«ï¼æä»¶å¯æ é¢ä¸ç¶ææ´æ¸æ°ã",
          },
          compact: {
            title: "åæ´æä»¶å¯åº¦ï¼ç´§å",
            subtitle: "å½åæ´æä»¶å¾å¤æ¶æ´ææµè§çç´§åè¡ã",
          },
        },
      },
    },
    backends: {
      backendGroupTitle: ({ backendTitle }: { backendTitle: string }) =>
        `${backendTitle} åç«¯`,
      defaultDiffItemTitle: ({
        backendTitle,
        diffModeTitle,
      }: {
        backendTitle: string;
        diffModeTitle: string;
      }) => `${backendTitle} é»è®¤ diffï¼${diffModeTitle}`,
      defaultDiffItemSubtitle: "æ¥çåå«ä¸å¾å¤çå¢éæ¶çé»è®¤æ¨¡å¼ã",
    },
    diffMode: {
      pending: "å¾å¤ç",
      combined: "åå¹¶",
      included: "å·²åå«",
    },
  },

  settingsDesktop: {
    nativeTitleBarTitle: 'ä½¿ç¨ Windows æ é¢æ ',
    nativeTitleBarSubtitle: 'æ¾ç¤º Windows æ åçªå£è¾¹æ¡åæ§å¶æé®ã',
    nativeTitleBarChangeFailed: 'æ æ³æ´æ¹æ é¢æ ãè¯·éè¯ã',
    nativeTitleBarPersistenceFailed: 'æ æ³å è½½æä¿å­æ é¢æ åå¥½è®¾ç½®ãè¯·åæ¬¡æ´æ¹æ­¤è®¾ç½®ä»¥éè¯ã',
    title: 'æ¡é¢',
    footer: 'æ§å¶ Happier å¨è¿å°çµèä¸çè¡ä¸ºã',
    backgroundServiceTitle: 'å¨åå°ä¿æå¯è¿æ¥',
    backgroundServiceSubtitle: 'éåº Happier åï¼è¿å°çµèä»ä¼å¨å®è¿æ¥çæ¯ä¸ªä¸­ç»§ä¸ç»§ç»­ååºï¼Happier ä¼å¨ä½ ç»å½æ¶å¯å¨ï¼å¹¶çå¨èåæ æç³»ç»æçä¸­ãå³æä¹åï¼éåº Happier ä¼åæ­¢åå°æå¡ï¼ä½ çææºåæµè§å¨å¨ä½ åæ¬¡æå¼åºç¨ä¹åé½æ æ³è¿å°è¿å°çµèã',
    backgroundServiceUnknown: 'è¿å°çµèä¸ç Happier å½ä»¤è¡æ²¡ææ¥ååå°æå¡æ¯å¦å¨ç»å½æ¶å¯å¨ã',
    backgroundServiceNotSetUp: 'è®¾ç½®å¥½è¿å°çµèåå³å¯ä½¿ç¨ã',
    backgroundServiceChangeFailed: 'æ´æ¹æªçæãè¯·éè¯ã',
    trayOpen: 'æå¼ Happier',
    trayQuit: 'éåº Happier',
    trayQuitKeepServices: 'éåº Happierï¼åå°æå¡ä¿æè¿è¡ï¼',
    trayQuitStopServices: 'éåº Happier å¹¶åæ­¢åå°æå¡',
    trayOpenInHappier: 'å¨ Happier ä¸­æå¼',
    traySettings: 'è®¾ç½®â¦',
    trayStartAtLogin: 'ç»å½æ¶å¯å¨',
    trayStopAndQuit: 'éåº Happierï¼åæ­¢åå°æå¡ï¼',
    trayStart: 'å¯å¨',
    trayRestart: 'éæ°å¯å¨',
    trayStop: 'åæ­¢',
    trayUserOwned: 'å¨ Happier ä¹å¤è®¾ç½®',
    trayChecking: 'æ­£å¨æ£æ¥åå°æå¡â¦',
    trayReadFailed: 'æ æ³è¯»ååå°æå¡',
    trayIncomplete: 'é¨ååå°æå¡æ æ³è¯»å',
    trayNoServices: 'è¿å°çµèå°æªè®¾ç½®',
    trayWorking: 'æ­£å¨å¤çâ¦',
    trayStopConfirmTitle: ({ relay }: { relay: string }) => `åæ­¢ç¨äº ${relay} ç Happier åå°æå¡ï¼`,
    trayStopConfirmBody: ({ relay }: { relay: string }) => `è¿å°çµèä¸ä¸º ${relay} è¿è¡çä»£çä¼è¯å°ç»æï¼å¨å®åæ¬¡å¯å¨ä¹åï¼ä½ çææºåæµè§å¨é½æ æ³å¨é£éè¿å°å®ã`,
    trayStopAllConfirmTitle: 'åæ­¢ Happier åå°æå¡å¹¶éåºï¼',
    trayStopAllConfirmBody: 'è¿å°çµèä¸è¿è¡çä»£çä¼è¯å°ç»æï¼å¨ä½ åæ¬¡æå¼ Happier ä¹åï¼ä½ çææºåæµè§å¨é½æ æ³è¿å°å®ã',
    trayStopConfirmAction: 'åæ­¢',
    trayActionFailedTitle: 'æ²¡ææå',
    trayQuitWaitForSystemTasks: "Happier ä»å¨è®¾ç½®æç§»é¤ç»ä»¶ãè¯·ç­å¾å®æååå°è¯éåºã",
    trayLoginItemFailed: 'æ æ³æ´æ° Happier çç»å½é¡¹',
    traySessions: ({ count }: { count: string }) => `ä¼è¯ï¼${count}`,
    closeStopTitle: 'æºè½ä½ä¼è¯ä»å¨è¿è¡',
    closeStopBody: 'å³é­ Happier ä¼åæ­¢è¿å°çµèä¸çåå°æå¡ï¼å¹¶ç»æå¨è¿éè¿è¡çä¼è¯ã',
    closeStopUnknownTitle: 'è¦åæ­¢åå°æå¡åï¼',
    closeStopUnknownBody: 'Happier çä¸å°è¿å°çµèä¸æ­£å¨è¿è¡åªäºä¼è¯ãå³é­å®ä¼åæ­¢åå°æå¡ï¼å¹¶ç»ææ­£å¨è¿è¡çä¼è¯ã',
    closeStopConfirm: 'ä»ç¶åæ­¢',
    closeStopKeep: 'è®©å®ç»§ç»­è¿è¡',
    closeStopFailedBody: 'Happier æ æ³åæ­¢åå°æå¡ï¼å æ­¤ä¼çå¨èåæ æç³»ç»æçä¸­ï¼ä½ å¯ä»¥å¨é£ééè¯ã',
  },

  settingsPets: {
    title: 'å® ç©',
    previewTitle: 'Blink ä¼ä¼´',
    previewSubtitle: 'ç¨äºä¼è¯ç¶æåå®¡éæéçå°ä¼ä¼´ã',
    disabledTitle: 'å® ç©å·²åç¨',
    disabledSubtitle: 'å¨åè½ä¸­å¯ç¨å® ç©ï¼å³å¯å¨æ­¤è®¾å¤ä¸ä½¿ç¨ä¼ä¼´ã',
    disabledByServerTitle: 'æ­¤æå¡å¨å·²åç¨å® ç©',
    disabledByServerSubtitle: 'ç®¡çåå·²ä¸ºæ­¤æå¡å¨å³é­å® ç©ä¼ä¼´ã',
    accountTitle: 'è´¦æ·é»è®¤å¼',
    enabledTitle: 'å¯ç¨å® ç©',
    enabledSubtitle: 'ä¸ºæ­¤è´¦æ·æ¾ç¤ºä¼ä¼´çé¢ã',
    companionSizeTitle: 'å® ç©å¤§å°',
    companionSizeSubtitle: 'è°æ´æ­¤è®¾å¤ä¸çä¼ä¼´å¤§å°ã',
    companionSizeValue: ({ percent }: { percent: number }) => `${percent}%`,
    deviceOverrideTitle: 'å¨æ­¤è®¾å¤ä¸ä½¿ç¨',
    deviceOverrideSubtitle: 'å¨æ¬å°è¦çè´¦æ·å® ç©è®¾ç½®ã',
    sourceTitle: 'å® ç©æ¥æº',
    builtInSubtitle: 'åç½®äº Happierã',
    builtInBlinkSubtitle: 'æä¼è¯ä¿¡å·åæå®éçå°ç¶æç¯ã',
    builtInFurySubtitle: 'å¨è¿å¥çäº§åååæµè¯æ£ææµç¨ã',
    builtInMiloSubtitle: 'ä¿æ UI æ´æ´ï¼å¹¶è¶´å¨å¤±è´¥æµè¯ä¸æç¹ã',
    builtInOliSubtitle: 'å¨æå»ºå¯è§åææååºä¿®å¤ã',
    builtInTitiSubtitle: 'ä»¥èµæ·± staff çä¸æ³¨åæ£åå¸è¯´æã',
    localLibraryTitle: 'æ­¤è®¾å¤',
    localLibraryFooter: 'æ¬å°å® ç©ä¼çå¨æ­¤è®¾å¤ä¸ï¼é¤éä½ å°å®ä»¬å¯¼å¥è´¦æ·ã',
    helpDocsTitle: 'å® ç©å¸®å©',
    helpDocsSubtitle: 'æå¼ Happier ææ¡£ä»¥æ¥çè®¾ç½®åæéæé¤ã',
    detectCodexPetsTitle: 'æ£æµ Codex å® ç©',
    detectCodexPetsSubtitle: 'å¨æ¬å° Codex homes ä¸­æ¥æ¾å¼å®¹å® ç©ã',
    detectedCodexPetsTileSubtitle: 'å·²å¨ Codex ä¸­æ¾å°ï¼åå¤å å¥æ­¤è®¾å¤ã',
    detectedCodexPetsEmptyTitle: 'æªæ¾å° Codex å® ç©',
    detectedCodexPetsEmptySubtitle: 'å¨ Codex ä¸­åå»ºä¸ä¸ªï¼ç¶ååæ¬¡è¿è¡æ£æµã',
    detectedCodexPetsErrorTitle: 'æ æ³æ£æµ Codex å® ç©',
    detectedCodexPetsErrorSubtitle: 'è¯·æ£æ¥ daemon æ¯å¦å·²è¿æ¥ï¼ç¶åéè¯ã',
    detectedCodexPetsNoTargetTitle: 'æ²¡æå¯ç¨ç daemon',
    detectedCodexPetsNoTargetSubtitle: 'å¨æ­¤çµèä¸å¯å¨ Happierï¼ç¶ååæ¬¡æ£æµ Codex å® ç©ã',
    detectedCodexPetsDaemonMismatchTitle: 'æ´æ° daemon ä»¥æ£æµå® ç©',
    detectedCodexPetsDaemonMismatchSubtitle: 'æ­¤ daemon å°æªå¼æ¾å® ç©æ£æµãå·æ° stack åéè¯ã',
    useOnThisDeviceTitle: 'å¨æ­¤è®¾å¤ä¸ä½¿ç¨',
    useOnThisDeviceSubtitle: 'éæ©æ¬å°å® ç©ä¸ä¸æ´æ¹è´¦æ·é»è®¤å¼ã',
    importedLocalSubtitle: 'å·²ä»æ­¤è®¾å¤ä¸ç Codex å¯¼å¥ã',
    removeFromDeviceTitle: 'ä»è®¾å¤ç§»é¤',
    removeFromDeviceSubtitle: 'ä»æ­¤è®¾å¤ç§»é¤æ­¤æ¬å°å® ç©ã',
    accountLibraryTitle: 'è´¦æ·åº',
    accountLibraryFooter: 'å·²åæ­¥çå® ç©å¯å¨ä½ ç»å½çè®¾å¤ä¸ä½¿ç¨ã',
    accountPetTileSubtitle: 'å·²ä»ä½ çè´¦æ·åæ­¥ã',
    removeFromDeviceDaemonErrorTitle: 'å·²å¨æ¬æºç§»é¤ï¼daemon æ¸çå¤±è´¥',
    removeFromDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `å® ç©å·²ä»æ­¤è®¾å¤åè¡¨ä¸­ç§»é¤ï¼ä½ daemon æ¸çè¿åäº ${code}ã`,
    importToDeviceDaemonErrorTitle: 'æ æ³å¯¼å¥å® ç©',
    importToDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `daemon æ æ³å¯¼å¥æ­¤å® ç©ãè¯·éæ°æ£æµ Codex å® ç©ååè¯ã(${code})`,
    importToAccountTitle: 'å¯¼å¥å°è´¦æ·',
    importToAccountSubtitle: 'ä¸ä¼ å¼å®¹çæ¬å°å® ç©ä»¥è·¨è®¾å¤ä½¿ç¨ã',
    desktopOverlayTitle: 'æ¡é¢æ¬æµ®å±',
    overlayTrayTitle: 'å® ç©æ´»å¨',
    overlayStatusWaiting: 'ç­å¾ä¸­',
    overlayStatusFailed: 'å¤±è´¥',
    overlayStatusReview: 'å®¡æ¥',
    overlayStatusRunning: 'è¿è¡ä¸­',
    overlayQuickReplyPlaceholder: 'å¿«éåå¤',
    overlayReplyAction: 'åå¤',
    overlayQuickReplyAction: 'åéå¿«éåå¤',
    overlayDismissAction: 'å¿½ç¥æ´»å¨',
    overlayTuckAction: 'æ¶èµ·',
    overlayClosePetAction: 'å³é­å® ç©',
    desktopOverlayEnabledTitle: 'å¯ç¨æ¡é¢æ¬æµ®å±',
    desktopOverlayEnabledSubtitle: 'å¨éææ¡é¢ä¼ä¼´çªå£ä¸­æ¾ç¤ºå® ç©ã',
    desktopOverlayDeviceOverrideTitle: 'æ­¤è®¾å¤ä¸çæ¡é¢æ¬æµ®å±',
    desktopOverlayVisibilityModeTitle: 'æ­¤è®¾å¤ä¸çæ¬æµ®å±å¯è§æ§',
    desktopOverlayVisibilityModeSubtitle: 'éæ©æ¡é¢å® ç©å¨æ¬æºä½æ¶æ¾ç¤ºã',
    desktopOverlayResetPositionTitle: 'éç½®ä½ç½®',
    desktopOverlayResetPositionSubtitle: 'å°æ¬æµ®å±ç§»åå³ä¸è§ã',
    overrideInherit: 'è´¦æ·å¼',
    overrideEnabled: 'å·²å¯ç¨',
    overrideDisabled: 'å·²åç¨',
    visibilityModeInherit: 'è´¦æ·å¼',
    visibilityModeAlwaysWhenEnabled: 'å¯ç¨æ¶å§ç»æ¾ç¤º',
    visibilityModeAttentionOrActive: 'éè¦æ³¨æææ´»è·æ¶',
    visibilityModeAttentionOnly: 'ä»éè¦æ³¨ææ¶',
  },

  settingsNotifications: {
        mutePhoneWhenComputerFocusedTitle: "çµèçªå£è·å¾ç¦ç¹æ¶éé³ææºéç¥",
        mutePhoneWhenComputerFocusedSubtitle: "ä»»ä¸çµèä¸ç Happier çªå£è·å¾ç¦ç¹æ¶ï¼ä¸åéå°±ç»ªåè¯·æ±æ¨ééç¥ãææçµèçªå£é½å¤±å»ç¦ç¹åæ¢å¤éç¥ã",
    badges: {
      title: "æ­¤è®¾å¤ä¸çè§æ ",
      footer: "éæ©å¨æ­¤è®¾å¤ä¸åªäºæ´»å¨ä¼å½±ååºç¨å¾æ è§æ ã",
      enabledTitle: "å¯ç¨è§æ ",
      enabledSubtitle: "å½æéè¦å³æ³¨çæ´»å¨æ¶æ¾ç¤ºåºç¨å¾æ è§æ ",
      unreadTitle: "æªè¯»ä¼è¯",
      unreadSubtitle: "ç»è®¡å­å¨æªè¯»è½¬å½æ´»å¨çä¼è¯",
      permissionRequestsTitle: "æéè¯·æ±",
      permissionRequestsSubtitle: "ç»è®¡ç­å¾æ¹åçä¼è¯",
      userActionsTitle: "æä½è¯·æ±",
      userActionsSubtitle: "ç»è®¡ç­å¾åç­æç¡®è®¤çä¼è¯",
      queuedTitle: "æéçç¨æ·è¾å¥",
      queuedSubtitle: "ç»è®¡ä»éåéå¾ååå®¹çä¼è¯",
      friendRequestsTitle: "å¥½åè¯·æ±",
      friendRequestsSubtitle: "å°æ¶å°çå¥½åè¯·æ±è®¡å¥æ°å­è§æ ",
      desktopDotTitle: "æ¡é¢ Dock åç¹",
      desktopDotSubtitle: "å¨æ¡é¢ä¸ï¼å½åªæéæ°å­æ¶ä»¶ç®±æ´»å¨æ¶æ¾ç¤ºä¸ä¸ªåç¹",
    },
    local: {
      title: "æ­¤è®¾å¤ä¸çæ¬å°éç¥",
      footer: "è¿äºæ§ä»¶ä¼å½±åéç¥å¨æ­¤è®¾å¤ä¸çæ¾ç¤ºæ¹å¼ã",
      enabledSubtitle: "åè®¸æ­¤è®¾å¤æ¾ç¤ºæ¬å°éç¥",
      readyTitle: "å°±ç»ª",
      readySubtitle: "å½ä¸è½®å®ææ¶æ¾ç¤ºæ¬å°éç¥",
      readyPreviewTitle: "å°±ç»ªæ¶æ¯é¢è§",
      readyPreviewSubtitle: "å¨æ­¤è®¾å¤çå°±ç»ªéç¥ä¸­åå«ææ°å©ææ¶æ¯",
      requestPreviewTitle: "è¯·æ±é¢è§",
      requestPreviewSubtitle: "åå«éè¦ææçå½ä»¤ãé®é¢ååç­éé¡¹ãè¿äºåå®¹å¯è½ä¼æ¾ç¤ºå¨éå±ä¸ã",
      permissionRequestsTitle: "æéè¯·æ±",
      permissionRequestsSubtitle: "å½ä¼è¯éè¦æ¹åæ¶æ¾ç¤ºæ¬å°éç¥",
      userActionsTitle: "æä½è¯·æ±",
      userActionsSubtitle: "å½ä¼è¯éè¦ä½ çè¾å¥æ¶æ¾ç¤ºæ¬å°éç¥",
    },
    desktop: {
      title: "æ¡é¢éç¥",
      footer: "æ£æ¥æ­¤æ¡é¢åºç¨çæ¬å°éç¥æéã",
      permission: {
        title: "ç³»ç»æé",
        checkingSubtitle: "æ­£å¨æ£æ¥ macOS éç¥æé",
        grantedSubtitle: "macOS åè®¸æ­¤åºç¨åééç¥",
        notGrantedSubtitle: "ç¹æä»¥è¯·æ± macOS éç¥æé",
        errorSubtitle: "æ æ³è¯»å macOS éç¥æé",
      },
    },
    push: {
      title: "æ¨ééç¥",
      footer:
        "å½ä¼è¯éè¦ä½ å³æ³¨æ¶ï¼è¿äºéç¥ä¼ç±ä½ ç CLI éè¿ Expo åéã",
      enabledSubtitle: "åè®¸æ­¤è´¦æ·æ¥æ¶æ¨ééç¥",
      troubleshootTitle: "æéææ¥",
      troubleshootSubtitle: "æ¥çæéåå·²æ³¨åè®¾å¤",
    },
    connectedServices: {
      title: "æä¾åæ¢å¤",
      footer: "æ§å¶è´¦æ·åæ¢åéé¢æ¢å¤éç¥ã",
      accountSwitch: {
        title: "è´¦æ·åæ¢",
        subtitle: "å½ Happier èªå¨å°æä¾ååæ¢å°å¦ä¸ä¸ªå·²è¿æ¥è´¦æ·æ¶éç¥",
      },
      quotaBlocked: {
        title: "éé¢åé»",
        subtitle: "å½æä¾åå éé¢èå°½èæ æ³ç»§ç»­æ¶éç¥",
      },
      quotaRecovered: {
        title: "éé¢å·²æ¢å¤",
        subtitle: "å½åé»çæä¾åå¯ä»¥åæ¬¡ç»§ç»­æ¶éç¥",
      },
    },
    pushPriming: {
        title: 'å¼å¯éç¥ï¼',
        body: 'Happier å¯ä»¥å¨æºè½ä½å®æå·¥ä½ãéè¦æéå³å®ææ­£å¨ç­å¾ä½ æ¶éç¥ä½ ãä½ éæ¶å¯ä»¥å¨è®¾ç½®ä¸­æ´æ¹ã',
        accept: 'å¼å¯',
        decline: 'æä¸',
        blockedTitle: 'éç¥å·²è¢«é»æ­¢',
        blockedBody: 'æ­¤åºç¨çéç¥å·²å¨ç³»ç»è®¾ç½®ä¸­å³é­ãè¯·æå¼è®¾ç½®ä»¥åè®¸éç¥ã',
        openSettings: 'æå¼è®¾ç½®',
        openSettingsFailed: 'æ æ³æå¼ç³»ç»è®¾ç½®ã',
    },
    pushTroubleshooting: {
            remoteTest: {
                title: "åéè¿ç¨æµè¯",
                subtitle: "éè¿è¿æ¥å°æ­¤ Home çæºå¨ï¼åæ­¤ææºåéçå®çæ¨ééç¥ã",
                notRegistered: "è¯·æ³¨åæ­¤ææºçä»¤çï¼ç¶åéè¯ã",
                noMachine: "è¯·å°æºå¨è¿æ¥å°æ­¤ Homeï¼ä»¥åéè¿ç¨æµè¯ã",
                accepted: "æ¨éæå¡å·²æ¥åæµè¯ãè¿å¹¶ä¸ç¡®è®¤ææºå·²æ¶å°ææ¾ç¤ºéç¥ãè¯·æ£æ¥éç¥ã",
                rejected: "æ¨éæå¡æªç¡®è®¤æ¥åãåæ¬¡å°è¯åï¼è¯·æ£æ¥éç¥åæ³¨åç¶æã",
                invalidCredentials: "æ¨éæä¾åæç»äºæ­¤åºç¨çå­æ®ãè¯·æ£æ¥ APNs æ FCM éç½®ã",
                unsupported: "è¯·æ´æ°æè¿æ¥æºå¨ç Happier CLIï¼ä»¥åéè¿ç¨æµè¯ã",
                unconfirmed: "æ æ³ç¡®è®¤ç»æãè¯·æ±ä»å¯è½å®æï¼åæ¬¡å°è¯åè¯·æ£æ¥éç¥ã",
            },
      status: {
        title: "ç¶æ",
        footer: "æ£æ¥è´¦æ·è®¾ç½®ãç³»ç»æéä»¥åæå¡å¨æ³¨åç¶æã",
        accountSettingTitle: "è´¦æ·è®¾ç½®",
        accountSettingEnabledSubtitle: "æ­¤è´¦æ·å·²å¯ç¨æ¨ééç¥",
        accountSettingDisabledSubtitle: "æ­¤è´¦æ·å·²ç¦ç¨æ¨ééç¥",
      },
      permission: {
        title: "æé",
        loading: "å è½½ä¸­â¦",
        loadingSubtitle: "æ­£å¨æ£æ¥éç¥æé",
        runtimeUnavailable: 'ä¸å¯ç¨',
        runtimeUnavailableSubtitle: 'æ æ³å¨æ­¤è®¾å¤ä¸è¿æ¥éç¥æå¡ã',
        runtimeTimeoutSubtitle: 'éç¥æå¡æªååºãè¯·æ£æ¥å¼åæå¡å¨è¿æ¥åéè¯ã',
        unsupported: "ä¸æ¯æ",
        unsupportedSubtitle: "Web ä¸æ æ³ä½¿ç¨æ¨éæéã",
        allowed: "å·²åè®¸",
        allowedSubtitle: "æ­¤åºç¨å·²åè®¸éç¥ã",
        denied: "å·²æç»",
        notRequested: "æªè¯·æ±",
        canAskAgainSubtitle: "ç¹æä»¥è¯·æ±æéã",
        openSettingsSubtitle: "ç¹æä»¥æå¼ç³»ç»è®¾ç½®ã",
      },
      token: {
        title: "æ­¤è®¾å¤",
        subtitle: ({ fingerprint }: { fingerprint: string }) => `å½åä»¤çï¼${fingerprint}`,
        unavailableSubtitle: "æ æ³è·å Expo æ¨éä»¤çã",
        checkingSubtitle: 'æ­£å¨è¯»åæ­¤è®¾å¤çä»¤çâ¦',
        runtimeUnavailableSubtitle: 'æ æ³å¨æ­¤è®¾å¤ä¸è¿æ¥éç¥æå¡ã',
        runtimeTimeoutSubtitle: 'éç¥æå¡æªå¨è§å®æ¶é´åååºã',
        deviceUnavailableSubtitle: 'æ­¤çæ¬æ æ³æä¾æ¨éä»¤çãè¯·ç¡®è®¤æ­¤åºç¨çæ¬å·²å¯ç¨æ¨ééç¥ã',
        registered: "å·²æ³¨å",
      },
      actions: {
        title: "æä½",
        footer: "å¦ææ¨ééç¥æªéè¾¾ï¼è¯·å°è¯ä»¥ä¸æ­¥éª¤ã",
        requestPermissionTitle: "è¯·æ±æé",
        requestPermissionSubtitle: "åç³»ç»è¯·æ±éç¥æéã",
        reregisterTitle: "éæ°æ³¨åä»¤ç",
        reregisterSubtitle: "åæ¬¡å°æ­¤è®¾å¤ä»¤çåéå°æå¡å¨ã",
        refreshTitle: "å·æ°",
        refreshSubtitle: "éæ°å è½½æéãä»¤çåæå¡å¨è®¾å¤ã",
      },
      devices: {
        title: "å·²æ³¨åè®¾å¤",
        footer: ({ count, serverUrl }: { count: string; serverUrl: string }) => `${serverUrl} ä¸æ ${count} ä¸ªä»¤ç`,
        emptyTitle: "æ²¡æè®¾å¤",
        emptySubtitle: "æ­¤è´¦æ·å¨æå¡å¨ä¸æ²¡ææ³¨åä»»ä½æ¨éä»¤çã",
        clientServerUrl: ({ url }: { url: string }) => `æå¡å¨ï¼${url}`,
        registeredAt: ({ at }: { at: string }) => `æ³¨åï¼${at}`,
        lastSeenAt: ({ at }: { at: string }) => `æååºç°ï¼${at}`,
        thisDevice: "æ­¤è®¾å¤",
      },
      loadError: "æ æ³å è½½æ¨ééç¥ç¶æã",
      authRequired: "è¯·åç»å½ä»¥ç®¡çæ¨ééç¥ã",
      remove: {
        confirmTitle: "ç§»é¤è®¾å¤",
        confirmBody: ({ fingerprint }: { fingerprint: string }) => `è¦ç§»é¤æ¨éä»¤ç ${fingerprint} åï¼`,
        error: "ç§»é¤æ¨éä»¤çå¤±è´¥ã",
      },
    },
    webhooks: {
      title: "Webhook éç¥",
      footer: "å°è¿ç¨æ´»å¨éç¥åéå°æ­¤è´¦å·çå¶ä» webhook ç«¯ç¹ã",
      addTitle: "æ·»å  webhook",
      addSubtitle: "å°éç¥åéå°å¦ä¸ä¸ªç«¯ç¹",
      emptyTitle: "æ²¡æ webhook æ¸ é",
      emptySubtitle: "æ·»å  webhook ä»¥å°è¿ç¨æ´»å¨äºä»¶åéå° Expo push ä¹å¤ã",
      enabledTitle: "å¯ç¨ webhook",
      enabledSubtitle: "Webhook éç¥å·²å¯ç¨",
      disabledSubtitle: "Webhook éç¥å·²ç¦ç¨",
      channelEnabledSubtitle: "åè®¸æ­¤ç«¯ç¹æ¥æ¶æ´»å¨éç¥",
      urlPromptTitle: "Webhook å°å",
      urlPromptSubtitle: "è¾å¥æ­¤éç¥ webhook çç®æ  URLã",
      urlPromptPlaceholder: "https://hooks.example.test/notify",
      invalidUrlTitle: "æ æç webhook URL",
      invalidUrlSubtitle: "è¯·è¾å¥ææç HTTP æ HTTPS URLã",
      deleteTitle: "ç§»é¤ webhook",
      deleteConfirm: ({ url }: { url: string }) => `åæ­¢å ${url} åééç¥ï¼`,
      signingSecretTitle: "ç­¾åå¯é¥",
      signingSecretEmptySubtitle: "æ·»å ä¸ä¸ªå±äº«å¯é¥æ¥ç­¾å webhook è½½è·",
      signingSecretConfiguredSubtitle: "Webhook è½½è·å·²ä½¿ç¨å±äº«å¯é¥ç­¾å",
      signingSecretPromptTitle: "Webhook ç­¾åå¯é¥",
      signingSecretPromptSubtitleAdd: "è¾å¥ä¸ä¸ªå±äº«å¯é¥æ¥ç­¾åæ­¤ webhook è½½è·ã",
      signingSecretPromptSubtitleReplace: "è¾å¥ä¸ä¸ªæ°çå±äº«å¯é¥æ¥æ¿æ¢ç°æç­¾åå¯é¥ã",
      signingSecretPromptPlaceholder: "shared-secret",
      signingSecretClearAction: "æ¸é¤å¯é¥",
      readyTitle: "å°±ç»ª",
      readySubtitle: "å½ä¸è½®å®æä¸ä»£çæ­£å¨ç­å¾ä½ çå½ä»¤æ¶åé",
      readyPreviewTitle: "å°±ç»ªæ¶æ¯é¢è§",
      readyPreviewSubtitle: "å¨æ­¤ webhook çå°±ç»ªéç¥ä¸­åå«ææ°å©ææ¶æ¯ææ¬",
      requestPreviewTitle: "è¯·æ±é¢è§",
      requestPreviewSubtitle: "å¨æ­¤ webhook çæ°æ®ä¸­åå«éè¦ææçå½ä»¤ãé®é¢ååç­éé¡¹ã",
      permissionRequestsTitle: "æéè¯·æ±",
      permissionRequestsSubtitle: "å½ä¼è¯å ç­å¾æ¹åèè¢«é»å¡æ¶åé",
      userActionsTitle: "æä½è¯·æ±",
      userActionsSubtitle: "å½ä¼è¯éè¦åç­æç¡®è®¤æ¶åé",
    },
    foregroundBehavior: {
      title: "åºç¨åéç¥",
      footer:
        "æ§å¶æ¨ä½¿ç¨åºç¨æ¶çéç¥æ¹å¼ãå½åæ­£å¨æ¥ççä¼è¯çéç¥å§ç»ä¼è¢«éé³ã",
      full: "å®æ´",
      fullDescription: "æ¾ç¤ºæ¨ªå¹å¹¶æ­æ¾å£°é³",
      silent: "éé³",
      silentDescription: "æ¾ç¤ºæ¨ªå¹ä½ä¸æ­æ¾å£°é³",
      off: "å³é­",
      offDescription: "ä»æ¾ç¤ºè§æ ï¼ä¸æ¾ç¤ºæ¨ªå¹",
    },
    types: {
      title: "ç±»å",
      footer: "å¦æä½ åªæ³è¦æäºæéï¼å¯ä»¥ç¦ç¨åç¬çç±»åã",
      ready: {
        title: "å°±ç»ª",
        subtitle: "å½ä¸è½®å®æä¸ä»£çæ­£å¨ç­å¾ä½ çå½ä»¤æ¶éç¥",
      },
      readyPreview: {
        title: "å°±ç»ªæ¶æ¯é¢è§",
        subtitle: "å¨âå°±ç»ªâè½®æ¬¡çæ¨ééç¥ä¸­åå«ææ°å©ææ¶æ¯ææ¬",
      },
      requestPreview: {
          title: "è¯·æ±é¢è§",
          subtitle: "åå«éè¦ææçå½ä»¤ãé®é¢ååç­éé¡¹ãè¿äºåå®¹å¯è½ä¼æ¾ç¤ºå¨éå±ä¸ã",
      },
      permissionRequests: {
        title: "æéè¯·æ±",
        subtitle: "å½ä¼è¯å ç­å¾æ¹åèè¢«é»å¡æ¶éç¥",
      },
      userActions: {
        title: "æä½è¯·æ±",
        subtitle: "å½ä¼è¯éè¦ä½ çåç­æç¡®è®¤æ¶éç¥",
      },
    },
  },

  notifications: {
      permissionActionNeedsReview: "æ æ³ç¡®è®¤ä»éç¥åéçåå¤ãè¯·åæ¥çå¾å¤çè¯·æ±ï¼åæ¬¡åå¤ã",
      permissionActionReviewUnavailable: "æ æ³æå¼æ­¤åå¤å¯¹åºç Home åè´¦æ·ãè¯·å¨è®¾ç½®ä¸­æ£æ¥è¿æ¥åç»å½ç¶æï¼ç¶åæ¥çå¾å¤çè¯·æ±ã",
    actions: {
          reviewPendingRequests: "æ¥çå¾å¤çè¯·æ±",
          questionReply: "åå¤",
          questionPlaceholder: "ä½ çåç­",
      allow: 'åè®¸',
      deny: 'æç»',
      answer: 'åç­',
    },
    activity: {
      defaultSessionTitle: "ä¼è¯",
      readyFallbackBody: "æ¬è½®å·²ç»æãæå¼ä¼è¯ç»§ç»­ã",
      permissionFallbackBody: "éè¦æ¹åã",
      userActionFallbackBody: "æ­¤ä¼è¯éè¦ä½ çè¾å¥ã",
      requestLabels: {
          command: "å½ä»¤",
          file: "æä»¶",
          selectOne: "åé",
          selectMultiple: "å¤é",
          customAnswer: "åè®¸èªå®ä¹åç­",
          localMessages: "æ¬å°æ¶æ¯",
          remoteMessages: "è¿ç¨æ¶æ¯",
      },
    },
    channels: {
      default: 'é»è®¤',
      permissionRequests: 'æéè¯·æ±',
      userActionRequests: 'æä½è¯·æ±',
    },
  },

  settingsProviders: {
        sessionRetention: {
            invalidSettings: "ä¿®å¤ Claude è®¾ç½®ä¸­æ æç JSONï¼ç¶åéæ°è¿æ¥æ­¤æºå¨ä»¥éè¯ã",
            permissionDenied: "åè®¸è®¿é® Claude è®¾ç½®æä»¶ï¼ç¶åéæ°è¿æ¥æ­¤æºå¨ä»¥éè¯ã",
            writeFailed: "æ æ³ä¿å­ Claude è®¾ç½®ãæ£æ¥æä»¶è®¿é®æéï¼ç¶åéæ°è¿æ¥æ­¤æºå¨ä»¥éè¯ã",
            managedUnreadable: "æ æ³è¯»åç»ç»è®¾ç½®ãæ´æ¹ä¿çæéåï¼è¯·æ£æ¥ Claude ä¸­çæéã",
            group: "ç»",
            title: "ä¼è¯ä¿çæé",
            footer: "å¨åå°æºå¨ä¸éç½® Claude ç¨æ·çº§ä¿çæéãé¡¹ç®ãç»ç»ææ¾å¼å¯å¨è®¾ç½®å¯è½è¦çæ­¤è®¾ç½®ã",
            policy: "ä¿çæ¬å°åå²",
            unmanaged: "ä¿çç°æè®¾ç½®",
            unmanagedHint: "åæ­¢ç®¡çä¿çæéï¼ä¹åçä¿®æ¹ä¿æä¸åã",
            providerDefault: "Claude é»è®¤å¼",
            providerDefaultHint: "ç§»é¤ç¨æ·çº§æ¸çæéï¼ä½¿ç¨ Claude é»è®¤å¼ã",
            year: "1 å¹´ï¼365 å¤©ï¼",
            century: "100 å¹´ï¼36,500 å¤©ï¼",
            custom: "èªå®ä¹å¤©æ°",
            customDays: "å¤©æ°",
            invalidDays: "è¯·è¾å¥æ­£æ´æ°å¤©æ°ã",
            machines: "æºå¨ç¶æ",
            noMachines: "å·²éå¯¹çæºå¨å°æ¾ç¤ºå¨æ­¤å¤ã",
            native: "åç Claude",
            profile: "éç½®æ¡£æ¡",
            applied: "å·²éç½®",
            unmanagedStatus: "æªç®¡ç",
            pending: "ç­å¾æºå¨",
            unknown: "æ´æ° daemon ä»¥æ¥åç¶æ",
            error: "æ æ³åºç¨ä¿çæé",
            managed: "ç»ç»ç­ç¥å¯è½è¦çä¿çæé",
            offline: "ç¦»çº¿ Â· ä¸æ¬¡ç¡®è®¤çç¶æ",
            confirmTitle: "ç¼©ç­ Claude ä¼è¯ä¿çæéï¼",
            confirmBody: "è¾ç­çæéå¯è½ä½¿ Claude å é¤è¾æ©çæ¬å°åå²ãå é¤çåå²æ æ³æ¢å¤ãé¡¹ç®æç»ç»è®¾ç½®å¯è½ä¼è¦çæ­¤ç¨æ·è®¾ç½®ã",
            confirmAction: "åºç¨ä¿çæé",
        },
    title: "AI æä¾åè®¾ç½®",
    entrySubtitle: "éç½®æä¾åä¸å±éé¡¹",
    footer: "éç½®æä¾åä¸å±éé¡¹ãè¿äºè®¾ç½®å¯è½ä¼å½±åä¼è¯è¡ä¸ºã",
      configuration: 'éç½®',
      cliConnection: 'CLI è¿æ¥',
      capabilities: 'è½å',
      models: 'æ¨¡å',
    providerSubtitle: "æä¾åä¸å±è®¾ç½®",
    stateEnabled: "å·²å¯ç¨",
    stateDisabled: "å·²ç¦ç¨",
    channelStable: "ç¨³å®ç",
    channelExperimental: "å®éªç",
    supported: "æ¯æ",
    notSupported: "ä¸æ¯æ",
    allowed: "åè®¸",
    notAllowed: "ä¸åè®¸",
    notAvailable: "ä¸å¯ç¨",
    enabledTitle: "å·²å¯ç¨",
    enabledSubtitle: "å¨éæ©å¨ãéç½®æä»¶åä¼è¯ä¸­ä½¿ç¨æ­¤åç«¯",
    releaseChannelTitle: "åå¸æ¸ é",
    capabilitiesTitle: "è½å",
    resumeSupportTitle: "æ¢å¤æ¯æ",
    sessionModeSupportTitle: "ä¼è¯æ¨¡å¼æ¯æ",
    runtimeModeSwitchingTitle: "è¿è¡æ¶æ¨¡å¼åæ¢",
    localControlTitle: "æ¬å°æ§å¶",
    resumeSupportSupported: "æ¯æ",
    resumeSupportSupportedExperimental: "æ¯æï¼å®éªï¼",
    resumeSupportNotSupported: "ä¸æ¯æ",
    sessionModeNone: "æ  ACP æ¨¡å¼",
    sessionModeAcpPolicyPresets: "ACP ç­ç¥é¢è®¾",
    sessionModeAcpAgentModes: "ACP ä»£çæ¨¡å¼",
    sessionModeDynamicPolicyModes: "å¨æç­ç¥æ¨¡å¼",
    sessionModeDynamicAgentModes: "å¨æä»£çæ¨¡å¼",
    sessionModeStaticAgentModes: "éæä»£çæ¨¡å¼",
    runtimeSwitchNone: "æ è¿è¡æ¶åæ¢",
    runtimeSwitchMetadataGating: "ç±åæ°æ®é¨æ§",
    runtimeSwitchAcpSetSessionMode: "ACPï¼setSessionMode",
    runtimeSwitchSessionModeApi: "ä¼è¯æ¨¡å¼ API",
    runtimeSwitchProviderNative: "æä¾ååç",
    modelsTitle: "æ¨¡å",
    modelSelectionTitle: "æ¨¡åéæ©",
    freeformModelIdsTitle: "èªå®ä¹æ¨¡å ID",
    defaultModelTitle: "é»è®¤æ¨¡å",
    catalogModelListTitle: "ç®å½æ¨¡ååè¡¨",
    catalogModelListEmpty: "æ²¡æå¯ç¨çç®å½æ¨¡å",
    dynamicModelProbeTitle: "å¨ææ¨¡åæ¢æµ",
    dynamicModelProbeAuto: "èªå¨",
    dynamicModelProbeStaticOnly: "ä»éæ",
    nonAcpApplyScopeTitle: "é ACP æ¨¡ååºç¨èå´",
    nonAcpApplyScopeSpawnOnly: "å¨ä¼è¯å¼å§æ¶åºç¨",
    nonAcpApplyScopeNextPrompt: "å¨ä¸ä¸æ¡æ¶æ¯æ¶åºç¨",
    acpApplyBehaviorTitle: "ACP æ¨¡ååºç¨è¡ä¸º",
    acpApplyBehaviorSetModel: "å®æ¶è®¾ç½®æ¨¡å",
    acpApplyBehaviorRestartSession: "éå¯ä¼è¯",
    acpConfigOptionTitle: "ACP æ¨¡åéç½®éé¡¹ ID",
    cliConnectionTitle: "CLI ä¸è¿æ¥",
    targetMachineTitle: "ç®æ æºå¨",
    detectedCliTitle: "æ£æµå°ç CLI",
    installSetupTitle: "å®è£ / è®¾ç½®",
    installInfoSeeSetupGuide: "æ¥çè®¾ç½®æå",
    installInfoUseProviderCliInstaller: "ä½¿ç¨æä¾åç CLI å®è£å¨",
    setup: {
        selectionFooter: 'éæ©ä¸ä¸ªæå¤ä¸ªæä¾åï¼ç¶åå¨æéæºå¨ä¸éä¸ªå®æè®¾ç½®ã',
        startTitle: 'è®¾ç½®æä¾å',
        startDescription: 'å°æéæä¾åå å¥éåï¼å¹¶éè¿åä¸çæ åæµç¨å®æå®è£ä¸ç»å½ã',
        queueTitle: 'æä¾åè®¾ç½®éå',
        queueDescription: ({ provider }: { provider: string }) => `Finish ${provider}, then continue to the next provider in the queue.`,
        activeDescription: 'è®¾ç½®éåä¸­çå½åæä¾å',
        activeStatus: 'è¿è¡ä¸­',
        completedStatus: 'å·²å®æ',
        skippedStatus: 'å·²è·³è¿',
        skipAction: 'è·³è¿æ­¤æä¾å',
        completedTitle: 'æä¾åè®¾ç½®å®æ',
        completedDescription: 'ä½ å·²å°è¾¾æéæä¾åéåçæ«å°¾ã',
    },
    cliSourcePreference: {
      title: "CLI æ¥æºåå¥½",
      subtitle: "å½ç³»ç» CLI å Happier ç®¡çå®è£åæ¶å­å¨æ¶ï¼éæ©ä¼åä½¿ç¨åªä¸ä¸ªã",
      options: {
        systemFirst: {
          title: "ä¼åç³»ç»å®è£",
          subtitle: "ä¼åä½¿ç¨è¿å°æºå¨ä¸å·²å®è£ç CLIã",
        },
        managedFirst: {
          title: "ä¼åæç®¡å®è£",
          subtitle: "ä¼åä½¿ç¨ Happier ä¸ºæ­¤æä¾åå®è£ç CLIã",
        },
      },
    },
    cliInstaller: {
      installTitle: ({ provider }: { provider: string }) => `å®è£ ${provider} CLI`,
      reinstallTitle: ({ provider }: { provider: string }) =>
        `éæ°å®è£ ${provider} CLI`,
      autoInstallUnavailable: "æ­¤æºå¨ä¸æ¯æèªå¨å®è£ã",
      installSubtitle: "å¨æéæºå¨ä¸å®è£æä¾å CLIï¼å°½åèä¸ºï¼ã",
      reinstallSubtitle: "å³ä½¿å·²å®è£ CLI ä¹ä¼éæ°è¿è¡å®è£å¨ã",
      confirmInstallTitle: ({ provider }: { provider: string }) => `å®è£ ${provider} CLIï¼`,
      confirmReinstallTitle: ({ provider }: { provider: string }) =>
        `éæ°å®è£ ${provider} CLIï¼`,
      confirmBody: ({ provider }: { provider: string }) =>
        `è¿ä¼å¨æéæºå¨ä¸è¿è¡ ${provider} çå®è£å½ä»¤ãä»å¨ä½ ä¿¡ä»»è¯¥æä¾åæ¶ç»§ç»­ã`,
      confirmInstallConfirm: "å®è£",
      confirmReinstallConfirm: "éæ°å®è£",
      noMachineSelected: "æªéæ©æºå¨ã",
      installNotSupported: "æ­¤æºå¨ä¸æ¯æå®è£ã",
      installFailed: "å®è£å¤±è´¥ã",
      installed: "å·²å®è£ã",
      logPath: ({ logPath }: { logPath: string }) => `æ¥å¿ï¼${logPath}`,
    },
    setupGuideUrlTitle: "è®¾ç½®æå URL",
    authentication: {
      title: "è®¤è¯",
      footer: "æ¥çæ¬å° CLI è®¤è¯ç¶æï¼å¹¶å¨æ¯ææ¶å¯å¨ç»å½ã",
      terminalTitle: "æä¾åç»å½ç»ç«¯",
      logInTitle: "ç»å½",
      logInSubtitle: "æå¼ç»ç«¯å¹¶å¨æ­¤æºå¨ä¸è¿è¡æä¾åç»å½æµç¨ã",
      reauthenticateTitle: "éæ°è®¤è¯",
      reauthenticateSubtitle: "æå¼ç»ç«¯å¹¶å¨æ­¤æºå¨ä¸å·æ°æä¾åç»å½ã",
      deviceCodeTitle: "ä½¿ç¨è®¾å¤ä»£ç ",
      deviceCodeSubtitle: "å¨æ çé¢æè¿ç¨æºå¨ä¸ä½¿ç¨è®¾å¤ä»£ç è¿è¡èº«ä»½éªè¯ã",
      checkNowTitle: "ç«å³æ£æ¥",
      checkNowSubtitle: "å·æ°æ£æµå°çæ¬å°è®¤è¯ç¶æã",
      statusTitle: "ç¶æ",
      loggedInAsTitle: "ç»å½è´¦å·",
      methodTitle: "è®¤è¯æ¹å¼",
      sourceTitle: "å­æ®æ¥æº",
      reasonTitle: "é®é¢",
      lastCheckedTitle: "ä¸æ¬¡æ£æ¥",
      stateUnknown: "æªç¥",
      stateLoggedIn: "å·²ç»å½",
      stateLoggedOut: "å·²ç»åº",
      methods: {
        apiKeyEnv: "API å¯é¥ç¯å¢åé",
        authTokenEnv: "è®¤è¯ä»¤çç¯å¢åé",
        credentialsFile: "å­æ®æä»¶",
        oauthCli: "CLI OAuth ç»å½",
        configFile: "éç½®æä»¶",
        gcloudAdc: "Google Cloud åºç¨é»è®¤å­æ®",
        unknown: "æªç¥",
      },
      reasons: {
        missingCredentials: "ç¼ºå°å­æ®",
        expired: "å­æ®å·²è¿æ",
        cliMissing: "æªå®è£ CLI",
        probeFailed: "ç¶ææ£æ¥å¤±è´¥",
        timeout: "ç¶ææ£æ¥è¶æ¶",
        unsupported: "ä¸æ¯ææ¬å°è®¤è¯",
        interactiveBlocked: "äº¤äºå¼ç»å½è¢«é»æ­¢",
        notConfigured: "æªéç½®",
      },
      sources: {
        environment: "ç¯å¢",
        file: "æä»¶",
        command: "å½ä»¤",
        mixed: "æ··å",
      },
    },
    connectedServiceTitle: "å·²è¿æ¥æå¡",
    notFoundTitle: "æªæ¾å°æä¾å",
    notFoundSubtitle: "è¯¥æä¾åæ²¡æè®¾ç½®é¡µé¢ã",
    noOptionsAvailable: "æ²¡æå¯ç¨éé¡¹",
    invalidNumber: "æ ææ°å­",
    invalidJson: "æ æ JSON",
    plugins: {
            claude: {
                title: "Claude Code",
                responseLocationOptions: {
                    app_and_terminal: { title: "åºç¨åç»ç«¯", subtitle: "å¨ Happier åºç¨æ Claude Code ç»ç«¯ä¸­ååºã" },
                    app_only: { title: "åºç¨åè¯·æ±", subtitle: "ä½¿ç¨ç°æçåºç¨è¯·æ±æµç¨ãClaude ä»å¯è½å¨å¶ç»ç«¯ä¸­æ¥åååºã" },
                    terminal_only: { title: "ä»ç»ç«¯", subtitle: "å¨ Claude Code ç»ç«¯ä¸­ååºã" },
                },
                sections: {
                    claudeModelDiscovery: {
                        title: "æ¨¡ååç°",
                        footer: "æ§å¶ Happier æ¯å¦å Anthropic æ¥è¯¢æé Claude è´¦æ·å¯ç¨çæ¨¡åã"
                    },
                    claudeUnifiedTerminal: {
                        title: "ç»ä¸ç»ç«¯è¿è¡æ¶",
                        footer: "å¯ç¨åï¼Happier ä¼ææç¤ºåéå°åä¸ä¸ª Claude Code ç»ç«¯ä¼è¯ï¼èä¸æ¯å¯å¨åç¬ç Agent SDK runnerã"
                    },
                    claudeCodeExperiments: {
                        title: "Claude Code å®éªåè½",
                        footer: "è¿äºè®¾ç½®åæ¶éç¨äºç± Happier å¯å¨ç Claude æ¬å°ä¼è¯ï¼ç»ç«¯ï¼åè¿ç¨ä¼è¯ï¼Agent SDKï¼ã"
                    },
                    claudeIdleReclaim: {
                        title: "ç©ºé²ä¼è¯",
                        footer: "ä¸ä¸æ¡æç¤ºä¼æ¢å¤åä¸ä¸ª Claude ä¼è¯ï¼å¯è½éè¦ç¨é¿ä¸ç¹æ¶é´ãåå­ä¸­çç¶æå°è¢«éæ¾ãåå°ä»»å¡ãè®¡åå·¥ä½åæä»¶æ£æ¥ç¹ä¼ä½¿è¿ç¨ç»§ç»­è¿è¡ãç»ä¸ç»ç«¯ä¼è¯ä¼ä¿æè¿è¡ã"
                    },
                    claudeRemoteSdk: {
                        title: "ç»å¸è¿è¡æ¶ï¼Agent SDK åéï¼",
                        footer: "å½ç»ä¸ç»ç«¯è¿è¡æ¶å³é­æä¸å¯ç¨æ¶ï¼ä½¿ç¨ Agent SDK è·¯å¾ã"
                    }
                },
                fields: {
                    claudeDynamicModelProbeEnabled: {
                        title: "åç°å¯ç¨æ¨¡å",
                        subtitle: "åè®¸ Happier ä½¿ç¨æé Claude è´¦æ·æ¥è¯¢ Anthropicãå³é­åå°ä½¿ç¨ Happier åç½®æ¨¡åç®å½ï¼ä¸ä¸ä¼è¯»å Claude Code åçå­æ®ã"
                    },
                    claudeUnifiedTerminalEnabled: {
                        title: "ä½¿ç¨ç»ä¸ç»ç«¯è¿è¡æ¶",
                        subtitle: "éè¿ç»ç«¯ä¼è¯é©±å¨ Claudeï¼è®© UI åç»ç«¯å±äº«åä¸æ¬¡ Claude Code è¿è¡ã"
                    },
                    claudeUnifiedTerminalHost: {
                        title: "ç»ç«¯ä¸»æº",
                        subtitle: "éæ© Happier å¦ä½æç®¡å±äº«ç Claude ç»ç«¯ä¼è¯ã",
                        options: {
                            auto: {
                                title: "èªå¨",
                                subtitle: "å¯ç¨æ¶ä½¿ç¨ tmuxï¼å¦åä½¿ç¨åç½® zellijã"
                            },
                            tmux: {
                                title: "tmux",
                                subtitle: "ä½¿ç¨ç³»ç» tmux å®è£ã"
                            },
                            zellij: {
                                title: "zellij",
                                subtitle: "ä½¿ç¨ Happier åç½®ç zellij ä¸»æºã"
                            }
                        }
                    },
                    claudeUnifiedTerminalQuestionResponseLocation: {
                        title: "åç­é®é¢",
                        subtitle: "éæ©å¨ç»ä¸ç»ç«¯ä¼è¯ä¸­åç­é®é¢çä½ç½®ã"
                    },
                    claudeUnifiedTerminalPermissionResponseLocation: {
                        title: "æ¹åæéè¯·æ±",
                        subtitle: "éæ©å¨ç»ä¸ç»ç«¯ä¼è¯ä¸­æ¹åæéè¯·æ±çä½ç½®ã"
                    },
                    claudeUnifiedTerminalResumeChoice: {
                        title: "å¤§åä¼è¯æ¢å¤",
                        subtitle: "éæ©å½ Claude è¯¢é®å¦ä½æ¢å¤å¤§åä¼è¯æ¶ Happier çååºæ¹å¼ã",
                        options: {
                            ask_every_time: {
                                title: "æ¯æ¬¡è¯¢é®",
                                subtitle: "æ¯å½ Claude è¯¢é®æ¶ï¼å¨ä¼è¯ä¸­æ¾ç¤ºç¨æ·æä½ã"
                            },
                            resume_from_summary: {
                                title: "ä»æè¦æ¢å¤",
                                subtitle: "ä½¿ç¨ Claude çæè¦ï¼è®©å¤§åä¼è¯æ´å¿«æ¢å¤ã"
                            },
                            resume_full_session: {
                                title: "æ¢å¤å®æ´ä¼è¯",
                                subtitle: "å½ Claude æä¾éæ©æ¶ï¼å è½½å®æ´çä¼è¯ä¸ä¸æã"
                            }
                        }
                    },
                    claudeUnifiedTerminalWorkspaceTrust: {
                        title: "å·¥ä½åºä¿¡ä»»",
                        subtitle: "éæ©å½ Claude è¯¢é®æ¯å¦ä¿¡ä»»å·¥ä½åºæ¶ Happier çååºæ¹å¼ã",
                        options: {
                            ask_every_time: {
                                title: "æ¯æ¬¡è¯¢é®",
                                subtitle: "å¨ä¼è¯ä¸­æ¾ç¤ºç¡®åçå·¥ä½åºä¿¡ä»»é®é¢ã"
                            },
                            always_trust_happier_workspaces: {
                                title: "å§ç»ä¿¡ä»» Happier å·¥ä½åº",
                                subtitle: "ä¿¡ä»» Happier æå¼çå·¥ä½åºä¸­å½åéæ°æè·ç Claude æç¤ºã"
                            },
                            always_reject_happier_workspaces: {
                                title: "å§ç»æç» Happier å·¥ä½åº",
                                subtitle: "æç» Happier æå¼çå·¥ä½åºä¸­å½åéæ°æè·ç Claude æç¤ºã"
                            }
                        }
                    },
                    claudeCodeIncludeInNativeHistory: {
                        title: "å¨ Claude Code ä¸­æ¾ç¤ºä¼è¯",
                        subtitle: "å°æ°ç Claude ä¼è¯æ è®°ä¸º Happier æ¥æºï¼åæ¬ Agent SDK ä¼è¯ãå³é­æ¶ä¿çè¿è¡æ¶é»è®¤å¼ã"
                    },
                    claudeCodeExperimentalAgentTeamsEnabled: {
                        title: "å¼ºå¶å¯ç¨ Agent Teams",
                        subtitle: "å¨ææç± Happier å¯å¨ç Claude ä¼è¯ä¸­å¯ç¨ Claude Code çå®éªæ§ Agent Teamsï¼ä»£çç¾¤ï¼åè½ã"
                    },
                    claudeRemoteIdleReclaimEnabled: {
                        title: "éæ¾ç©ºé²ç Claude è¿ç¨",
                        subtitle: "å¨ä¸æ®µç©ºé²æ¶é´åéæ¾åå­ãé»è®¤å³é­ã"
                    },
                    claudeRemoteIdleReclaimTimeoutMinutes: {
                        title: "ç©ºé²æ¶é¿ï¼åéï¼",
                        subtitle: "éæ©å¯ç¨æ­¤éé¡¹åï¼è¿ç¨ Claude ä¼è¯ä¿æå°±ç»ªçæ¶é´ã"
                    },
                    claudeRemoteAgentSdkEnabled: {
                        title: "ä½¿ç¨ Agent SDK åé",
                        subtitle: "å½ç»ä¸ç»ç«¯è¿è¡æ¶å³é­æ¶ï¼éè¿ Agent SDK è¿è¡ç± Happier æ§å¶ç Claude ä¼è¯ã"
                    },
                    claudeRemoteDebugEnabled: {
                        title: "è°è¯æ¨¡å¼",
                        subtitle: "å¯ç¨ Claude Code è°è¯æ¥å¿ï¼ç­åäº --debugï¼ã"
                    },
                    claudeRemoteVerboseEnabled: {
                        title: "è¯¦ç»",
                        subtitle: "å¯ç¨è¯¦ç»æ¥å¿ï¼ç­åäº --verboseï¼ã"
                    },
                    claudeRemoteDebugCategories: {
                        title: "è°è¯ç±»å«",
                        subtitle: "å¯éçç±»å«è¿æ»¤å¨ãä¸ºç©ºæ¶ï¼Claude ä¼è¾åºææè°è¯ç±»å«ã",
                        options: {
                            api: {
                                title: "API",
                                subtitle: "HTTP/API è¯·æ±ä¸ååºã"
                            },
                            mcp: {
                                title: "MCP",
                                subtitle: "MCP æå¡å¨è¿æ¥ä¸å·¥å·æµéã"
                            },
                            hooks: {
                                title: "Hooks",
                                subtitle: "Hook çå½å¨æä¸å½ä»¤æ§è¡ã"
                            },
                            file: {
                                title: "æä»¶",
                                subtitle: "æä»¶ç³»ç»æä½ä¸æä»¶è¾å©é»è¾ã"
                            },
                            '1p': {
                                title: "1p",
                                subtitle: "ç¬¬ä¸æ¹åé¨ç±»å«ã"
                            }
                        }
                    },
                    claudeRemoteSettingSourcesV2: {
                        title: "è®¾ç½®æ¥æº",
                        subtitle: "æ§å¶å è½½åªäº Claude è®¾ç½®ã",
                        options: {
                            user: {
                                title: "ç¨æ·",
                                subtitle: "å è½½ Claude çç¨æ·å¨å±éç½®ã"
                            },
                            project: {
                                title: "é¡¹ç®",
                                subtitle: "å è½½ä»åºè®¾ç½®ï¼åæ¬ CLAUDE.mdï¼ã"
                            },
                            local: {
                                title: "æ¬å°",
                                subtitle: "å è½½ä»æ¬å°çè¦çé¡¹ã"
                            }
                        }
                    },
                    claudeLocalPermissionBridgeEnabled: {
                        title: "å®éªæ§ï¼æ¬å°æéæ¡¥æ¥",
                        subtitle: "å°ä¼ ç»æ¬å° Claude ä¼è¯çæéè¯·æ±è½¬åå° Happierãç»ä¸ç»ç«¯ä¼è¯ä½¿ç¨ä¸æ¹çååºéé¡¹ã"
                    },
                    claudeLocalPermissionBridgeWaitIndefinitely: {
                        title: "ä¿æè¯·æ±æå¼ç´å°ååº",
                        subtitle: "å¯ç¨åï¼Happier ä¼ä¸ç´ä¿æ Claude æ¬å°æéè¯·æ±å¤äºå¾å¤çç¶æï¼ç´å°ä½ å¨çé¢ä¸­æ¹åææç»ã"
                    },
                    claudeLocalPermissionBridgeTimeoutSeconds: {
                        title: "å¯éæéè¶æ¶ï¼ç§ï¼",
                        subtitle: "ä»å¨å³é­æ éç­å¾æ¶ä½¿ç¨ãè¶è¿è¯¥æ¶é´åï¼Happier ä¼åéå° Claude çç»ç«¯æç¤ºã"
                    },
                    claudeRemoteEnableFileCheckpointing: {
                        title: "æä»¶æ£æ¥ç¹ + /rewind",
                        subtitle: "å¯ç¨æä»¶æ£æ¥ç¹å /rewindï¼ä»æä»¶ï¼ä¸åéå¯¹è¯ï¼ãä½¿ç¨ /checkpoints æ¥çåè¡¨ï¼ä½¿ç¨ /rewind --confirm åºç¨ï¼å¼éæ´é«ï¼ã"
                    },
                    claudeRemoteMaxThinkingTokens: {
                        title: "æå¤§æèä»¤çæ°",
                        subtitle: "éå¶ Claude çåé¨æèé¢ç®ï¼null = é»è®¤ï¼ã"
                    },
                    claudeRemoteDisableTodos: {
                        title: "ç¦ç¨ TODO",
                        subtitle: "é»æ­¢ Claude å¨è¿ç¨æ¨¡å¼ä¸åå»º TODO é¡¹ã"
                    },
                    claudeRemoteStrictMcpServerConfig: {
                        title: "ä¸¥æ ¼ MCP æå¡å¨éç½®",
                        subtitle: "å¦æä»»ä½ MCP æå¡å¨éç½®æ æåå¤±è´¥ã"
                    },
                    claudeRemoteAdvancedOptionsJson: {
                        title: "é«çº§éé¡¹ï¼JSONï¼",
                        subtitle: "ä¸ºé«çº§ç¨æ·æä¾ç Agent SDK è¦çé¡¹ï¼å®¢æ·ç«¯æ ¡éªï¼ã"
                    }
                }
            },
            opencode: {
                title: "OpenCode",
                sections: {
                    cliGeneration: {
                        title: "OpenCode çæ¬",
                        footer: "èªå¨æ¨¡å¼ä¼åä½¿ç¨ opencodeï¼ä¸å¯ç¨æ¶æ¹ç¨ opencode2ï¼å¹¶å¨å¯å¨åæ£æµæå¡å¨ APIãç¨³å®çå§ç»éæ© opencodeï¼ä½ä»ä¼æ£æµ V1 æ V2ãV2 ä¼åä½¿ç¨ opencode2ï¼å¦åä»¥å·²éæ© V2 çæ¹å¼ä½¿ç¨ opencodeãHappier MCP å·¥å·å¯éè¿ V2 ç ACP æ¨¡å¼ä½¿ç¨ï¼å¶æå¡å¨ API æä¸æ¯æå¨æ MCP æ³¨åã"
                    },
                    backendMode: {
                        title: "åç«¯æ¨¡å¼",
                        footer: "æå¡å¨æ¨¡å¼å¯å¯ç¨æé®ååçååãACP æ¨¡å¼æ¯æ§çååºæ¹æ¡ã"
                    },
                    server: {
                        title: "æå¡å¨è¿æ¥",
                        footer: "çç©ºå³å¯ä½¿ç¨ Happier ç®¡çç OpenCode æå¡å¨çå½å¨æãè®¾ç½®ç»å¯¹ http(s) URL ä»¥è¿æ¥å°ç°æ OpenCode æå¡å¨ã"
                    }
                },
                fields: {
                    opencodeCliGeneration: {
                        title: "CLI çæ¬",
                        subtitle: "éæ© Happier è¦å¯å¨çå·²å®è£ OpenCode å½ä»¤ã",
                        options: {
                            auto: { title: "èªå¨ï¼æ¨èï¼", subtitle: "ä¼åä½¿ç¨ opencodeï¼ä¸å¯ç¨æ¶æ¹ç¨ opencode2ã" },
                            stable: { title: "ç¨³å®ç", subtitle: "å§ç»å¯å¨ opencodeï¼å¹¶å¨å¯å¨åæ£æµæå¡å¨ APIã" },
                            v2: { title: "V2", subtitle: "ä¼åä½¿ç¨ opencode2ï¼å¦åä»¥å·²éæ© V2 çæ¹å¼å¯å¨ opencodeã" }
                        }
                    },
                    opencodeBackendMode: {
                        title: "OpenCode åç«¯æ¨¡å¼",
                        subtitle: "éæ©éæåç«¯ã",
                        options: {
                            server: {
                                title: "æå¡å¨ï¼æ¨èï¼",
                                subtitle: "ä½¿ç¨ OpenCode æå¡å¨ APIï¼è·å¾æ´ä¸°å¯çåè½åæ´é«çå¯é æ§ã"
                            },
                            acp: {
                                title: "ACPï¼æ§çï¼",
                                subtitle: "éè¿ ACP è·¯ç± OpenCodeï¼åè½æ´å°ã"
                            }
                        }
                    },
                    opencodeServerBaseUrl: {
                        title: "ç°æ OpenCode æå¡å¨ URL",
                        subtitle: "ç¨æ·èªç®¡ OpenCode æå¡å¨çå¯éè¦çå°åã"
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
                        title: "Cursor å½ä»¤è¡",
                        footer: "å½èªå¨æ£æµä¸è¶³æ¶ï¼ä½¿ç¨æå®ç Cursor äºè¿å¶æä»¶ãHappier ä¼åä½¿ç¨ cursor-agentï¼å¹¶å¯å¨å¯ç¨æ¶åéå° agentã"
                    }
                },
                fields: {
                    cursorBinaryPath: {
                        title: "Cursor äºè¿å¶è·¯å¾",
                        subtitle: "å¯éç cursor-agent æ agent ç»å¯¹è·¯å¾ã"
                    },
                    cursorApiEndpoint: {
                        title: "Cursor API ç«¯ç¹",
                        subtitle: "å¯éç Cursor Agent API ç«¯ç¹è¦çã"
                    },
                    cursorAgentFallbackEnabled: {
                        title: "åè®¸ agent åé",
                        subtitle: "å½ cursor-agent ä¸å¯ç¨æ¶ä½¿ç¨ agent å½ä»¤ã"
                    }
                }
            },
            customAcp: {
                title: "èªå®ä¹ ACP"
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
            title: "è·¯ç±æ¨¡å¼",
            footer:
              "éæ© Codex çè·¯ç±æ¹å¼ãApp Server æ¯æ¨èçé»è®¤éé¡¹ãæ¬å°/è¿ç¨åæ¢åæ¢å¤é½å¯ä½¿ç¨ App Serverï¼ACP ä»å¯ä½ä¸ºæ§çåéæ¹æ¡ã",
          },
          installOverrides: {
            title: "å®è£æºè¦ç",
            footer: "å¯éãçç©ºä»¥ä½¿ç¨é»è®¤å®è£æºã",
          },
        },
        fields: {
          codexReasoningSummaries: {
              title: "æ¨çæè¦",
              footer: "æ§å¶ Codex æ¯å¦çææè¦ï¼ä¸å¯¹è¯ä¸­çæ¾ç¤ºæ¹å¼æ å³ãå¨å¯å¨ææ¢å¤ä¼è¯æ¶çæãå¯ç¨æ§åå³äºæ¨¡åã",
              generation: "çæ",
              options: {
                  default: "ä½¿ç¨ Codex éç½®ææ¨¡åé»è®¤å¼ã",
                  enabled: "å¨æ¨¡åæ¯ææ¶è¯·æ±æè¦ã",
                  disabled: "ä¸çææ¨çæè¦ã",
              },
          },
          codexBackendMode: {
            title: "Codex è·¯ç±æ¨¡å¼",
            subtitle: "éæ© App ServerãACP æ MCPã",
            options: {
              appServer: {
                title: "åºç¨æå¡å¨",
                subtitle: "æ¨èçå®æ¹ Codex app-server æ¨¡å¼",
              },
              acp: {
                title: "ACP",
                subtitle: "éè¿ ACP è·¯ç± Codexï¼codex-acpï¼",
              },
              mcp: {
                title: "MCP",
                subtitle: "é»è®¤ Codex MCP æ¨¡å¼",
              },
            },
          },
        },
      },
    },
  },

  workspaceCockpit: {
    openCockpit: 'æå¼é©¾é©¶è±',
    openClassicView: 'æå¼ç»å¸è§å¾',
    tabs: 'æ ç­¾é¡µ',
    previousSession: 'ä¸ä¸ä¸ªä¼è¯',
    nextSession: 'ä¸ä¸ä¸ªä¼è¯',
    sessionPosition: ({ position, total }: { position: number; total: number }) => 'ç¬¬ ' + position + ' ä¸ªï¼å± ' + total + ' ä¸ª',
    switchedToSession: ({ name, position, total }: { name: string; position: number; total: number }) => 'å·²åæ¢å° ' + name + 'ï¼ç¬¬ ' + position + ' ä¸ªï¼å± ' + total + ' ä¸ª',
  },

  settingsAppearance: {
    tabBarAppearance: {
      sideRailTitle: "å¨ä¾§è¾¹æ ä¸­æ¾ç¤ºæ ç­¾é¡µ",
      sideRailSubtitle: "å³é­åä½¿ç¨ Happier çæ ç­¾æ åå¶æ»å¨æå¿ã",
      title: 'æ ç­¾æ ',
      footer: 'èªå®ä¹åºé¨æ ç­¾æ ã',
      showLabels: 'æ¾ç¤ºæ ç­¾æ æå­',
      size: 'æ ç­¾æ å¤§å°',
      sizeCompact: 'ç´§å',
      sizeRegular: 'æ å',
      sizeLarge: 'å¤§',
    },
    glass: {
      title: 'ç»çè¡¨é¢',
      footer: 'ä¸ºæ¬æµ®çç»çè¡¨é¢ï¼æ ç­¾æ ãè·³è³åºé¨æé®ç­ï¼ä½¿ç¨åéææ¨¡ç³æè´¨ã',
      enable: 'ç»çæ¨¡ç³',
      intensity: 'æ¨¡ç³å¼ºåº¦',
      intensityLight: 'è½»',
      intensityRegular: 'æ å',
      intensityStrong: 'å¼º',
      composer: 'ç»çè¾å¥æ ',
      composerHint: 'ä¸æ ç­¾æ ä¿æä¸è´ â ä¸ºæ¶æ¯è¾å¥æ ä½¿ç¨å¶è¡¨é¢é¢è²å¹¶æå°é´å½±ã',
    },
    tabBarBadges: {
      title: 'æ ç­¾æ è§æ ',
      footer: 'éæ©å¨åºé¨æ ç­¾æ ä¸æ¾ç¤ºåªäºè§æ ã',
      gitTitle: 'Git æ ç­¾è§æ ',
      gitChangedFiles: 'æ´æ¹çæä»¶',
      gitDiffLines: 'æ°å¢åå é¤çè¡',
      gitOff: 'å³é­',
    },
    ...settingsAppearanceTranslationExtension,
    // Appearance settings screen
    theme: "ä¸»é¢",
    themeDescription: "éæ©æ¨åæ¬¢çéè²æ¹æ¡",
    themeOptions: {
      adaptive: "èªéåº",
      light: "æµè²",
      dark: "æ·±è²",
    },
    themeDescriptions: {
      adaptive: "è·éç³»ç»è®¾ç½®",
      light: "å§ç»ä½¿ç¨æµè²ä¸»é¢",
      dark: "å§ç»ä½¿ç¨æ·±è²ä¸»é¢",
    },
    display: "æ¾ç¤º",
    displayDescription: "æ§å¶å¸å±åé´è·",
    contentWidth: "åå®¹å®½åº¦",
    contentWidthDescription: "éæ©ä¸»åå®¹å¯æ©å±å°çæå¤§å®½åº¦",
    contentWidthOptions: {
      compact: "ç´§å",
      compactDescription: "å°ä¸»åå®¹éå¶å¨ 850 px",
      medium: "ä¸­ç­",
      mediumDescription: "åè®¸ä¸»åå®¹æ©å±å° 960 px",
      full: "å¨å®½",
      fullDescription: "ä½¿ç¨å¯ç¨çªå£å®½åº¦",
    },
    feedback: "åé¦",
    haptics: "è§¦æåé¦",
    hapticsDescription: "å¨æ­¤è®¾å¤ä¸ä¸ºæä½åéæ°æåºæä¾è§¦æåé¦ã",
    backdropBlur: "èæ¯æ¨¡ç³",
    backdropBlurDescription: "å¨å¼¹çªåèååä½¿ç¨èæ¯æ¨¡ç³ãå³é­åå¯æåæµè§å¨æ§è½ã",
    multiPanePanels: "å³ä¾§é¢æ¿",
    multiPanePanelsDescription: "æ¾ç¤ºå¯è°æ´å¤§å°çå³ä¾§æä»¶/æºä»£ç æ§å¶é¢æ¿ï¼Web/å¹³æ¿ï¼",
    sessionsRightPaneDefaultOpen: "å¨ä¼è¯ä¸­å§ç»æ¾ç¤ºå³ä¾§è¾¹æ ",
    sessionsRightPaneDefaultOpenDescription: "è¿å¥ä¼è¯æ¶èªå¨æå¼å³ä¾§è¾¹æ ï¼Web/å¹³æ¿ï¼",
    detailsPaneTabsBehavior: "ç¼è¾å¨æ ç­¾é¡µ",
    detailsPaneTabsBehaviorDescription: "éæ©ç¼è¾å¨é¢æ¿ä¸­çæä»¶æ ç­¾é¡µè¡ä¸º",
    detailsPaneTabsBehaviorOptions: {
      preview: "é¢è§æ ç­¾é¡µ",
      persistent: "åºå®æ ç­¾é¡µ",
    },
    inlineToolCalls: "åèå·¥å·è°ç¨",
    inlineToolCallsDescription: "å¨èå¤©æ¶æ¯ä¸­ç´æ¥æ¾ç¤ºå·¥å·è°ç¨",
    expandTodoLists: "å±å¼å¾ååè¡¨",
    expandTodoListsDescription: "æ¾ç¤ºææå¾åäºé¡¹èä¸ä»ä»æ¯åæ´",
    showLineNumbersInDiffs: "å¨å·®å¼ä¸­æ¾ç¤ºè¡å·",
    showLineNumbersInDiffsDescription: "å¨ä»£ç å·®å¼ä¸­æ¾ç¤ºè¡å·",
    showLineNumbersInToolViews: "å¨å·¥å·è§å¾ä¸­æ¾ç¤ºè¡å·",
    showLineNumbersInToolViewsDescription: "å¨å·¥å·è§å¾å·®å¼ä¸­æ¾ç¤ºè¡å·",
    chatCodeBlocks: {
        title: 'èå¤©ä»£ç å',
        showWrapControls: 'æ¾ç¤ºæ¢è¡å¼å³',
        showWrapControlsDescription: 'å¨æ¯ä¸ªèå¤©ä»£ç åä¸æ¾ç¤ºèªå¨æ¢è¡å¼å³',
        wrapByDefault: 'é»è®¤èªå¨æ¢è¡',
        wrapByDefaultDescription: 'èªå¨æ¢è¡èå¤©ä»£ç åä¸­çé¿è¡ï¼é¤éåç¬æ´æ¹è¯¥ä»£ç åçè®¾ç½®',
    },
    wrapLinesInDiffs: "å¨ä»£ç è§å¾ä¸­èªå¨æ¢è¡",
    wrapLinesInDiffsDescription: "å¨ä»£ç é¢è§åç¼è¾å¨ä¸­èªå¨æ¢è¡æ¾ç¤ºé¿è¡ï¼èä¸æ¯æ°´å¹³æ»å¨",
    alwaysShowContextSize: "å§ç»æ¾ç¤ºä¸ä¸æå¤§å°",
    alwaysShowContextSizeDescription: "å³ä½¿æªæ¥è¿éå¶æ¶ä¹æ¾ç¤ºä¸ä¸æä½¿ç¨æåµ",
    agentInputActionBarLayout: "è¾å¥æä½æ ",
    agentInputActionBarLayoutDescription: "éæ©å¨è¾å¥æ¡ä¸æ¹å¦ä½æ¾ç¤ºæä½æ ç­¾",
    agentInputActionBarLayoutOptions: {
      auto: "èªå¨",
      wrap: "æ¢è¡",
      scroll: "å¯æ»å¨",
      collapsed: "æå ",
    },
    agentInputChipDensity: "æä½æ ç­¾å¯åº¦",
    agentInputChipDensityDescription: "éæ©æä½æ ç­¾æ¾ç¤ºæå­è¿æ¯å¾æ ",
    agentInputChipDensityOptions: {
      auto: "èªå¨",
      labels: "æå­",
      icons: "ä»å¾æ ",
    },
    loadingIndicator: "å è½½æç¤ºå¨",
    loadingIndicatorStyle: "æ ·å¼",
    loadingIndicatorDescription: "å·¥ä½è¿è¡æ¶æç¤ºå¨çæ ·å­",
    loadingIndicatorFooter: "å¼å¯âåå¼±å¨æææâåï¼ç¹ç¶æ ·å¼ä¿æéæ­¢å¹¶è½»æå°æ·¡å¥æ·¡åºï¼ç»å¸åç¯ååæ­¢æè½¬ã",
    loadingIndicatorOptions: {
      wave: "æ³¢æµª",
      handwritten: "æå",
      buildAndRelease: "æå»ºä¸éæ¾",
      relay: "æ¥å",
      twinStems: "åè",
      slowBreath: "ç¼æ¢å¼å¸",
      starfield: "æç©º",
      sweep: "æ«æ ",
      radar: "é·è¾¾",
      ripple: "æ¶æ¼ª",
      aurora: "æå",
      hWave: "H Â· æ³¢æµª",
      hHandwritten: "H Â· æå",
      hBuildAndRelease: "H Â· æå»ºä¸éæ¾",
      hRelay: "H Â· æ¥å",
      hTwinStems: "H Â· åè",
      hSlowBreath: "H Â· ç¼æ¢å¼å¸",
      hStarfield: "H Â· æç©º",
      hSweep: "H Â· æ«æ ",
      hRadar: "H Â· é·è¾¾",
      hRipple: "H Â· æ¶æ¼ª",
      hAurora: "H Â· æå",
      classicRing: "ç»å¸åç¯",
    },
    loadingIndicatorSpeed: "éåº¦",
    loadingIndicatorSpeedDescription: "åç¹å¨åç¹é´ç§»å¨çå¿«æ¢",
    loadingIndicatorSpeedOptions: {
      slow: "æ¢",
      normal: "æ­£å¸¸",
      fast: "å¿«",
    },
    loadingIndicatorPause: "åé¡¿",
    loadingIndicatorPauseDescription: "æ¯è½®å¾ªç¯ååç¹åæ­çæ¶é¿",
    loadingIndicatorPauseOptions: {
      none: "æ ",
      short: "ç­",
      long: "é¿",
    },
    loadingIndicatorPauseUnavailable: "æ­¤æ ·å¼è¿ç»­å¾ªç¯ï¼ä¸ä¼åé¡¿ã",
    loadingIndicatorSpeedUnavailable: "ç»å¸åç¯ä»¥åºå®çèå¥è½¬å¨ã",
    avatarStyle: "å¤´åé£æ ¼",
    avatarStyleDescription: "éæ©ä¼è¯å¤´åå¤è§",
    avatarOptions: {
      pixelated: "åç´ å",
      gradient: "æ¸å",
      brutalist: "ç²ç³é£æ ¼",
      meshGradient: "ç½æ ¼æ¸å",
      meshGradientOrganic: "ç½æ ¼æ¸åï¼ææº",
      meshGradientRows: "ç½æ ¼æ¸åï¼è¡",
      meshGradientColumns: "ç½æ ¼æ¸åï¼å",
      meshGradientDiagonal: "ç½æ ¼æ¸åï¼å¯¹è§çº¿",
      meshGradientOval: "ç½æ ¼æ¸åï¼æ¤­å",
      meshGradientWaves: "ç½æ ¼æ¸åï¼æ³¢çº¹",
      meshGradientSoftNoise: "ç½æ ¼æ¸åï¼æååªå£°",
      photoGradient: "å±å æ¸å",
      photoGradientRows: "å±å æ¸åï¼è¡",
      photoGradientColumns: "å±å æ¸åï¼å",
      photoGradientDiagonal: "å±å æ¸åï¼å¯¹è§çº¿",
      photoGradientWaves: "å±å æ¸åï¼æ³¢çº¹",
      photoGradientOval: "å±å æ¸åï¼æ¤­å",
      photoGradientValueNoise: "å±å æ¸åï¼æååªå£°",
      photoGradientVoronoi: "å±å æ¸åï¼åå",
      photoGradientMeshGrid: "å±å æ¸åï¼ç½æ ¼",
    },
    showFlavorIcons: "æ¾ç¤º AI æä¾åå¾æ ",
    showFlavorIconsDescription: "å¨ä¼è¯å¤´åä¸æ¾ç¤º AI æä¾åå¾æ ",
    compactSessionView: "ç´§åä¼è¯è§å¾",
    compactSessionViewDescription: "ä»¥æ´ç´§åçå¸å±æ¾ç¤ºæ´»è·ä¼è¯",
    compactSessionViewMinimal: "æç®ç´§åè§å¾",
    compactSessionViewMinimalDescription: "ä½¿ç¨æçªçä¼è¯è¡å¸å±",
    text: "ææ¬",
    textDescription: "è°æ´åºç¨åæå­å¤§å°",
    textSize: "æå­å¤§å°",
    textSizeDescription: "è®©æå­æ´å¤§ææ´å°",
    textSizeOptions: {
      xxsmall: "è¶ç¹å°",
      xsmall: "ç¹å°",
      small: "å°",
      default: "é»è®¤",
      large: "å¤§",
      xlarge: "ç¹å¤§",
      xxlarge: "è¶ç¹å¤§",
    },
    itemDensity: "é¡¹ç®å¯åº¦",
    itemDensityDescription: "éæ©åºç¨ååè¡¨è¡åè®¾ç½®é¡¹çæ¾ç¤ºå¤§å°",
    itemDensityOptions: {
      comfortable: "é»è®¤",
      comfortableDescription: "ä½¿ç¨æ åè¡é«åé´è·",
      cozy: "ä¸­ç­",
      cozyDescription: "å¨ä¸åæ¢å°ç´§åå¸å±çæåµä¸ï¼ä½¿ç¨ç¨å¾®æ´ç´§åçè¡é´è·",
      compact: "ç´§å",
      compactDescription: "ä½¿ç¨æ´ç´§åçé´è·ä»¥å¨å±å¹ä¸æ¾ç¤ºæ´å¤è¡",
    },
  },

  settingsChannelBridges: {
    unsupported: "æ­¤ç¯å¢ä¸æ¯æé¢éæ¡¥æ¥ã",
    enableInFeatures: "å¯ç¨é¢éæ¡¥æ¥",
    enableInFeaturesSubtitle: "é¢éæ¡¥æ¥ä¸ºå®éªåè½ï¼é»è®¤å³é­ã",
    description: "é¢éæ¡¥æ¥å¯å°å¤é¨èå¤©ï¼Telegramï¼éå å°ä¼è¯ï¼å¹¶å°æ¶æ¯è½¬åç»ä»£çã",
    telegramTitle: "Telegram",
    telegramFooter: "è¯·éè¿ CLI éç½® Telegramï¼ç¶åå¨ Telegram ä¸­ä½¿ç¨ /sessionsã/attachã/detachã/help ç®¡çç»å®ã",
  },

  settingsFeatures: {
    // Features settings screen
    experiments: "å®éªåè½",
    experimentsDescription:
      "å¯ç¨ä»å¨å¼åä¸­çå®éªåè½ãè¿äºåè½å¯è½ä¸ç¨³å®æä¼å¨æ²¡æéç¥çæåµä¸æ¹åã",
    experimentalFeatures: "å®éªåè½",
    experimentalFeaturesEnabled: "å®éªåè½å·²å¯ç¨",
    experimentalFeaturesDisabled: "ä»ä½¿ç¨ç¨³å®åè½",
    experimentalOptions: "å®éªéé¡¹",
    experimentalOptionsDescription: "éæ©å¯ç¨åªäºå®éªåè½ã",
    localTogglesTitle: "åè½",
    localTogglesFooter: "æ¯ä¸ªåè½çæ¬å°å¼å³ï¼ä¸æå¡å¨æ¯ææ å³ï¼ã",
    featureDiagnostics: {
      title: "åè½è¯æ­",
      footer:
        "è§£æåçåè½å³ç­ï¼æå»ºç­ç¥ãæ¬å°ç­ç¥ãå®æ¤è¿ç¨/æå¡å¨æ¢æµä¸ä½ç¨åï¼ã",
      decisionUnknown: "æªç¥",
      decisionEnabled: "å·²å¯ç¨",
      decisionBlocked: ({
        state,
        blockedBy,
        code,
      }: {
        state: string;
        blockedBy: string | null;
        code: string;
      }) => `${state}ï¼blockedBy=${blockedBy ?? "null"}, code=${code}ï¼`,
    },
    expAutomations: "èªå¨å",
    expAutomationsSubtitle: "å¯ç¨èªå¨åçé¢ä¸å®æ¶è°åº¦",
    expExecutionRuns: "æ§è¡è¿è¡",
    expExecutionRunsSubtitle:
      "å¯ç¨æ§è¡è¿è¡ï¼å­ä»£ç/å®¡æ¥ï¼æ§å¶å¹³é¢çé¢",
    expAttachmentsUploads: "éä»¶ä¸ä¼ ",
    expAttachmentsUploadsSubtitle:
      "å¯ç¨æä»¶/å¾çä¸ä¼ ï¼è®©ä»£çå¯ä»¥ä»ç£çè¯»å",
    expUsageReporting: "ç¨éæ¥å",
    expUsageReportingSubtitle: "å¯ç¨ç¨éä¸ token æ¥åé¡µé¢",
    expScmOperations: "çæ¬æ§å¶æä½",
    expScmOperationsSubtitle:
      "å¯ç¨å®éªæ§ççæ¬æ§å¶åå¥æä½ï¼stage/commit/push/pullï¼",
    expFilesReviewComments: "æä»¶å®¡æ¥è¯è®º",
    expFilesReviewCommentsSubtitle:
      "å¨æä»¶ä¸å·®å¼è§å¾æ·»å éè¡å®¡æ¥è¯è®ºï¼å¹¶ä½ä¸ºç»æåæ¶æ¯åé",
    expFilesDiffSyntaxHighlighting: "å·®å¼è¯­æ³é«äº®",
    expFilesDiffSyntaxHighlightingSubtitle:
      "å¨å·®å¼ä¸ä»£ç è§å¾å¯ç¨è¯­æ³é«äº®ï¼ææ§è½éå¶ï¼",
    expFilesAdvancedSyntaxHighlighting: "é«çº§è¯­æ³é«äº®",
    expFilesAdvancedSyntaxHighlightingSubtitle:
      "ä½¿ç¨æ´éãæ´é«ä¿ççè¯­æ³é«äº®ï¼ä» Webï¼å¯è½æ´æ¢ï¼",
    expFilesEditor: "ååµæä»¶ç¼è¾å¨",
    expFilesEditorSubtitle:
      "åè®¸ä»æä»¶æµè§å¨ç´æ¥ç¼è¾æä»¶ï¼Web/æ¡é¢ç¨ Monacoï¼åçç¨ CodeMirrorï¼",
    expMarkdownRichEditor: "å¯ææ¬ Markdown ç¼è¾å¨",
    expMarkdownRichEditorSubtitle:
      "å¨æä»¶ç¼è¾å¨ä¸­ä¸º Markdown æä»¶å¯ç¨å¯ææ¬ (WYSIWYG) ç¼è¾å¨ï¼å¿è¦æ¶åéå°æºç ææ¬",
    expEmbeddedTerminal: "ååµç»ç«¯",
    expEmbeddedTerminalSubtitle:
      "å¨ä¼è¯ä¸­æå¼çå®ç»ç«¯ã",
    expSessionType: "ä¼è¯ç±»åéæ©å¨",
    expSessionTypeSubtitle:
      "æ¾ç¤ºä¼è¯ç±»åéæ©å¨ï¼ç®å vs worktreeï¼",
    expZen: "Zen",
    expZenSubtitle: "å¯ç¨ Zen å¯¼èªå¥å£",
    expVoiceAuthFlow: "è¯­é³è®¤è¯æµç¨",
    expVoiceAuthFlowSubtitle:
      "ä½¿ç¨å¸¦è®¤è¯çè¯­é³ token æµç¨ï¼æ¯æä»è´¹å¢ï¼",
    voice: "è¯­é³",
    voiceSubtitle: "å¯ç¨è¯­é³åè½",
    expVoiceAgent: "è¯­é³ä»£ç",
    expVoiceAgentSubtitle: "å¯ç¨åºäºå®æ¤è¿ç¨çè¯­é³ä»£ççé¢ï¼éè¦æ§è¡è¿è¡ï¼",
    expConnectedServices: "å·²è¿æ¥çæå¡",
    expConnectedServicesSubtitle: "å¯ç¨å·²è¿æ¥æå¡è®¾ç½®ä¸ä¼è¯ç»å®",
    expConnectedServicesQuotas: "å·²è¿æ¥æå¡éé¢",
    expConnectedServicesQuotasSubtitle: "æ¾ç¤ºå·²è¿æ¥æå¡çéé¢å¾½æ ä¸ç¨éä»ªè¡¨",
    expChannelBridges: "é¢éæ¡¥æ¥",
    expChannelBridgesSubtitle: "å° Telegram ç­èå¤©æ¸ éè¿æ¥å° Happier ä¼è¯ï¼å®éªæ§ï¼",
    expMemorySearch: "è®°å¿æç´¢",
    expMemorySearchSubtitle: "å¯ç¨æ¬å°è®°å¿æç´¢é¡µé¢ä¸è®¾ç½®",
    expSessionsDirect: "ç´è¿ä¼è¯",
    expSessionsDirectSubtitle: "å¨ä¾§è¾¹æ ä¸­ååºå¹¶æå¼ç±æä¾æ¹æ¯æçç´è¿ä¼è¯",
    expSessionsFolders: "ä¼è¯æä»¶å¤¹",
    expSessionsFoldersSubtitle: "ç¨å·¥ä½åºæä»¶å¤¹æ´ç Happier ä¾§è¾¹æ ä¼è¯",
    expPetsCompanion: "å® ç©",
    expPetsCompanionSubtitle: "å¯ç¨ Blink ä¼ä¼´çé¢åæ¬å°å® ç©éæ©",
    expFriends: "å¥½å",
    expFriendsSubtitle: "å¯ç¨å¥½ååè½ï¼æ¶ä»¶ç®±æ ç­¾é¡µä¸ä¼è¯åäº«ï¼",
    webFeatures: "Web åè½",
    webFeaturesDescription: "ä»å¨åºç¨ç Web çæ¬ä¸­å¯ç¨çåè½ã",
    enterToSend: "åè½¦åé",
    enterToSendEnabled: "æåè½¦åéï¼Shift+åè½¦æ¢è¡ï¼",
    enterToSendDisabled: "åè½¦æ¢è¡",
    historyScope: "æ¶æ¯åå²",
    historyScopePerSession: "ä»å¨å½åä¼è¯å¾ªç¯åå²",
    historyScopeGlobal: "å¨ææä¼è¯å¾ªç¯åå²",
    historyScopeModalTitle: "æ¶æ¯åå²",
    historyScopeModalMessage:
      "éæ©æ¹åé®ä¸/ä¸æ¯ä»å¨æ­¤ä¼è¯åéçæ¶æ¯é´å¾ªç¯ï¼è¿æ¯å¨ææä¼è¯é´å¾ªç¯ã",
    historyScopePerSessionOption: "æä¼è¯",
    historyScopeGlobalOption: "å¨å±",
      commandPalette: "å½ä»¤é¢æ¿",
      commandPaletteEnabled: "ä½¿ç¨å¿«æ·é®æå¼",
      commandPaletteDisabled: "å¿«éå½ä»¤è®¿é®å·²ç¦ç¨",
      hideInactiveSessions: "éèéæ´»è·ä¼è¯",
      hideInactiveSessionsSubtitle: "ä»å¨åè¡¨ä¸­æ¾ç¤ºæ´»è·çèå¤©",
      hiddenInactiveSessionsEmptyStateTitle: "å½åæ²¡ææ´»è·ä¼è¯",
      hiddenInactiveSessionsEmptyStateSubtitle: "éæ´»è·ä¼è¯å¨æ­¤åè¡¨ä¸­å·²éè",
      hiddenInactiveSessionsSectionTitle: "éæ´»è·ä¼è¯",
      hiddenInactiveSessionsSectionSubtitle: "å®ä»¬å¨ä¸»åè¡¨ä¸­è¢«éèï¼å ä¸ºé£éåªæ¾ç¤ºæ´»è·èå¤©",
    sessionListGroupGitWorktrees: "æä»åºåç» Git å·¥ä½æ ",
    sessionListGroupGitWorktreesSubtitle: "å°åä¸ä»åºçä¼è¯æ¾å¨ä¸èµ·ãå³é­åæç®å½åç»ã",
    sessionListActiveGrouping: "æ´»è·ä¼è¯åç»",
    sessionListActiveGroupingSubtitle: "éæ©ä¾§è¾¹æ ä¸­æ´»è·ä¼è¯çåç»æ¹å¼",
    sessionListInactiveGrouping: "éæ´»è·ä¼è¯åç»",
    sessionListInactiveGroupingSubtitle: "éæ©ä¾§è¾¹æ ä¸­éæ´»è·ä¼è¯çåç»æ¹å¼",
    sessionListGrouping: {
      projectTitle: "é¡¹ç®",
      projectSubtitle: "ææºå¨ + è·¯å¾åç»ä¼è¯",
      dateTitle: "æ¥æ",
      dateSubtitle: "ææè¿æ´»å¨æ¥æåç»ä¼è¯",
    },
    groupInactiveSessionsByProject: "æé¡¹ç®åç»éæ´»è·ä¼è¯",
    groupInactiveSessionsByProjectSubtitle: "æé¡¹ç®æ´çéæ´»è·èå¤©",
    environmentBadge: "ç¯å¢å¾½æ ",
    environmentBadgeSubtitle:
      "å¨ Happier æ é¢ææ¾ç¤ºå°å¾½æ ï¼æç¤ºå½ååºç¨ç¯å¢",
    enhancedSessionWizard: "å¢å¼ºä¼è¯åå¯¼",
    enhancedSessionWizardEnabled: "éç½®æä»¶ä¼åå¯å¨å¨å·²æ¿æ´»",
    enhancedSessionWizardDisabled: "ä½¿ç¨æ åä¼è¯å¯å¨å¨",
    profiles: "AI éç½®æä»¶",
    profilesEnabled: "å·²å¯ç¨éç½®æä»¶éæ©",
    profilesDisabled: "å·²ç¦ç¨éç½®æä»¶éæ©",
    pickerSearch: "éæ©å¨æç´¢",
    pickerSearchSubtitle: "å¨è®¾å¤åè·¯å¾éæ©å¨ä¸­æ¾ç¤ºæç´¢æ¡",
    machinePickerSearch: "è®¾å¤æç´¢",
    machinePickerSearchSubtitle: "å¨è®¾å¤éæ©å¨ä¸­æ¾ç¤ºæç´¢æ¡",
    pathPickerSearch: "è·¯å¾æç´¢",
    pathPickerSearchSubtitle: "å¨è·¯å¾éæ©å¨ä¸­æ¾ç¤ºæç´¢æ¡",
  },

  errors: {
    quotaRefreshFailed: "æ æ³å·æ°ç¨éãè¯·éè¯ã",
    quotaRefreshRetryAt: ({ time }: { time: string }) => `æ æ³å·æ°ç¨éãè¯·å¨ ${time} åéè¯ã`,
    machineRpcDecryptionFailed: "æ æ³è§£å¯æ­¤æºå¨çæ°æ®ãè¯·ä½¿ç¨å¹éçè´¦æ·å¯é¥ç»å½åéè¯ã",
    machineRpcContextUnavailable: "æ­¤æºå¨çè¿æ¥ä¸å¯ç¨ãè¯·å·æ°æºå¨åè¡¨åéè¯ã",
    networkError: "åçç½ç»éè¯¯",
    serverError: "åçæå¡å¨éè¯¯",
    unknownError: "åçæªç¥éè¯¯",
    connectionTimeout: "è¿æ¥è¶æ¶",
    authenticationFailed: "è®¤è¯å¤±è´¥",
    permissionDenied: "æéè¢«æç»",
    permissionDeniedReadOnlyMode: "è¢«åªè¯»æ¨¡å¼æç»ï¼åå¥æä½è¢«æç»ï¼ã",
    permissionCanceled: "æéå·²åæ¶",
    permissionCanceledSessionInactive: "ä¼è¯å¤äºéæ´»å¨ç¶æ â æ æ³æ¹åæ­¤æéè¯·æ±ã",
      fileNotFound: "æä»¶æªæ¾å°",
      invalidFormat: "æ ¼å¼æ æ",
      operationFailed: "æä½å¤±è´¥",
      signupDisabled: "è¯¥æå¡å¨å·²ç¦ç¨æ°è´¦æ·æ³¨åãè¯·ä½¿ç¨ç°æè´¦æ·ç»å½ï¼æèç³»æå¡å¨ç®¡çåå¼å¯æ³¨åã",
      failedToForkSession: "ååä¼è¯å¤±è´¥",
      daemonUnavailableTitle: "å®æ¤è¿ç¨ä¸å¯ç¨",
      daemonUnavailableBody:
        "Happier æ æ³è¿æ¥å°æ­¤è®¾å¤ä¸çå®æ¤è¿ç¨ãå®å¯è½ç¦»çº¿ãä»å¨å¯å¨ï¼æä¸æå¡å¨æ­å¼è¿æ¥ã",
      tryAgain: "è¯·éè¯",
      contactSupport: "å¦æé®é¢æç»­å­å¨ï¼è¯·èç³»æ¯æ",
      sessionNotFound: "ä¼è¯æªæ¾å°",
      voiceSessionFailed: "å¯å¨è¯­é³ä¼è¯å¤±è´¥",
      voiceServiceUnavailable: "è¯­é³æå¡ææ¶ä¸å¯ç¨",
      voiceSessionLimitStarted: ({ duration }: { duration: string }) =>
      `è¯­é³ä¼è¯æ¶é¿ä¸éï¼çº¦ ${duration}ã`,
      voiceSessionLimitExpiring: ({ duration }: { duration: string }) =>
      `è¯­é³ä¼è¯å°äºçº¦ ${duration} åç»æã`,
      voiceSessionLimitExpired:
      "è¯­é³ä¼è¯å·²è¾¾å°å½åæ¶é¿ä¸éå¹¶ç»æã",
    voiceAlreadyStarting: "è¯­é³å·²å¨å¦ä¸ä¸ªä¼è¯ä¸­å¯å¨",
    oauthInitializationFailed: "åå§å OAuth æµç¨å¤±è´¥",
    tokenStorageFailed: "å­å¨è®¤è¯ä»¤çå¤±è´¥",
    oauthStateMismatch: "å®å¨éªè¯å¤±è´¥ãè¯·éè¯",
    providerAlreadyLinked: ({ provider }: { provider: string }) =>
      `${provider} å·²å³èå°ç°æç Happier è´¦å·ãè¦å¨æ­¤è®¾å¤ä¸ç»å½ï¼è¯·ä»å·²ç»å½çè®¾å¤ä¸­å°æ­¤è®¾å¤è¿è¡å³èã`,
    tokenExchangeFailed: "äº¤æ¢ææç å¤±è´¥",
    oauthAuthorizationDenied: "ææè¢«æç»",
    webViewLoadFailed: "å è½½è®¤è¯é¡µé¢å¤±è´¥",
    failedToLoadProfile: "æ æ³å è½½ç¨æ·èµæ",
    userNotFound: "æªæ¾å°ç¨æ·",
    sessionDeleted: "ä¼è¯ä¸å¯ç¨",
    sessionDeletedDescription: "å®å¯è½å·²è¢«å é¤ï¼ææ¨å¯è½ä¸åæ¥æè®¿é®æéã",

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
    }) => `${field} å¿é¡»å¨ ${min} å ${max} ä¹é´`,
    retryIn: ({ seconds }: { seconds: number }) => `${seconds} ç§åéè¯`,
    errorWithCode: ({
      message,
      code,
    }: {
      message: string;
      code: number | string;
    }) => `${message} (éè¯¯ ${code})`,
    disconnectServiceFailed: ({ service }: { service: string }) =>
      `æ­å¼è¿æ¥ ${service} å¤±è´¥`,
    connectServiceFailed: ({ service }: { service: string }) =>
      `è¿æ¥ ${service} å¤±è´¥ãè¯·éè¯ã`,
    failedToLoadFriends: "å è½½å¥½ååè¡¨å¤±è´¥",
    failedToAcceptRequest: "æ¥åå¥½åè¯·æ±å¤±è´¥",
    failedToRejectRequest: "æç»å¥½åè¯·æ±å¤±è´¥",
    failedToRemoveFriend: "å é¤å¥½åå¤±è´¥",
    searchFailed: "æç´¢å¤±è´¥ãè¯·éè¯ã",
    failedToSendRequest: "åéå¥½åè¯·æ±å¤±è´¥",
    failedToResumeSession: "æ¢å¤ä¼è¯å¤±è´¥",
    failedToSendMessage: "åéæ¶æ¯å¤±è´¥",
    failedToSwitchControl: "åæ¢æ§å¶æ¨¡å¼å¤±è´¥",
    cannotShareWithSelf: "ä¸è½ä¸èªå·±åäº«",
    canOnlyShareWithFriends: "åªè½ä¸å¥½ååäº«",
    shareNotFound: "æªæ¾å°åäº«",
    publicShareNotFound: "å¬å¼åäº«æªæ¾å°æå·²è¿æ",
    consentRequired: "éè¦åææè½è®¿é®",
    maxUsesReached: "å·²è¾¾å°æå¤§ä½¿ç¨æ¬¡æ°",
    invalidShareLink: "æ ææå·²è¿æçå±äº«é¾æ¥",
    missingPermissionId: "ç¼ºå°æéè¯·æ± ID",
    codexResumeNotInstalledTitle: "æ­¤æºå¨æªå®è£ Codex æ¢å¤æå¡å¨",
    codexResumeNotInstalledMessage:
      "è¦æ¢å¤ Codex å¯¹è¯ï¼è¯·å¨ç®æ æºå¨ä¸å®è£ Codex resume æå¡å¨ï¼æºå¨è¯¦æ â Installablesï¼ã",
    codexAcpNotInstalledTitle: "æ­¤æºå¨æªå®è£ Codex ACP",
    codexAcpNotInstalledMessage:
      "è¦ä½¿ç¨ Codex ACP å®éªåè½ï¼è¯·å¨ç®æ æºå¨ä¸å®è£ codex-acpï¼æºå¨è¯¦æ â Installablesï¼ï¼æå³é­å®éªå¼å³ã",
  },

  deps: {
    installNotSupported: "è¯·æ´æ° Happier CLI ä»¥å®è£æ­¤ä¾èµé¡¹ã",
    installFailed: "å®è£å¤±è´¥",
    installed: "å·²å®è£",
    installLog: ({ path }: { path: string }) => `å®è£æ¥å¿ï¼${path}`,
    installable: {
        downloading: "æ­£å¨ä¸è½½â¦ ç¹å»å·æ°ã",
        install: "å®è£",
        update: "æ´æ°",
        reinstall: "éæ°å®è£",
        localEmbeddings: {
            title: "æ¬å°åµå¥è¿è¡æ¶",
            description: "ä»å®è£è¿è¡æ¶ãè¦ç¦»çº¿ä½¿ç¨è¯­ä¹æç´¢ï¼è¿éå¨èç½æ¶å è½½æéçæ¬å°æ¨¡åã",
        },
        difftastic: {
            title: "Difftastic",
            description: "å¨ç¦»çº¿åå®è£ Difftasticï¼ä»¥æ¥çåºäºè¯­æ³çä»£ç å·®å¼ã",
        },
      codexResume: {
        title: "Codex æ¢å¤æå¡å¨",
      },
      codexAcp: {
        title: "Codex ACP ééå¨",
      },
      agyAcpServer: {
          title: "Agy ACP æå¡å¨",
      },
      githubCli: {
        title: "GitHub å½ä»¤è¡å·¥å·",
      },
    },
    ui: {
      notAvailable: "ä¸å¯ç¨",
      notAvailableUpdateCli: "ä¸å¯ç¨ï¼è¯·æ´æ° CLIï¼",
      errorRefresh: "éè¯¯ï¼å·æ°ï¼",
      installed: "å·²å®è£",
      installedWithVersion: ({ version }: { version: string }) =>
        `å·²å®è£ï¼v${version}ï¼`,
      installedUpdateAvailable: ({
        installedVersion,
        latestVersion,
      }: {
        installedVersion: string;
        latestVersion: string;
      }) => `å·²å®è£ï¼v${installedVersion}ï¼â ææ´æ°ï¼v${latestVersion}ï¼`,
      notInstalled: "æªå®è£",
      latest: "ææ°",
      latestSubtitle: ({ version, tag }: { version: string; tag: string }) =>
        `${version}ï¼æ ç­¾ï¼${tag}ï¼`,
      registryCheck: "æ³¨åè¡¨æ£æ¥",
      registryCheckFailed: ({ error }: { error: string }) => `å¤±è´¥ï¼${error}`,
      installSource: "å®è£æ¥æº",
      installSourceDefault: "ï¼é»è®¤ï¼",
      lastInstallLog: "ä¸æ¬¡å®è£æ¥å¿",
      installLogTitle: "å®è£æ¥å¿",
    },
  },

  newSession: {
    terminalHostUnavailableTitle: "ç»ç«¯å®¿ä¸»ä¸å¯ç¨",
    terminalHostUnavailableBody: ({ host }: { host: string }) => `è¯·å¨æ­¤è®¾å¤ä¸å®è£ææ´æ° ${host} å¹¶éå¯å¶æå¡å¨ï¼æéæ©å¶ä»ç»ç«¯å®¿ä¸»ãèç¨¿å·²ä¿çã`,
    ...newSessionMcpTranslationExtension,
    ...acpCatalogTranslationExtension.newSession,
    // Used by new-session screen and launch flows
    title: "å¯å¨æ°ä¼è¯",
    selectAiProfileTitle: "éæ© AI éç½®",
    selectAiProfileDescription:
      "éæ©ä¸ä¸ª AI éç½®ï¼ä»¥å°ç¯å¢åéåé»è®¤å¼åºç¨å°ä¼è¯ã",
    changeProfile: "æ´æ¹éç½®",
    aiBackendSelectedByProfile:
      "AI åç«¯ç±æééç½®å³å®ãå¦éæ´æ¹ï¼è¯·éæ©å¶ä»éç½®ã",
    selectAiBackendTitle: "éæ© AI åç«¯",
    aiBackendLimitedByProfileAndMachineClis:
      "åæééç½®åæ­¤è®¾å¤ä¸å¯ç¨ç CLI éå¶ã",
    aiBackendSelectWhichAiRuns: "éæ©ç±åªä¸ª AI è¿è¡ä¼è¯ã",
    aiBackendNotCompatibleWithSelectedProfile: "ä¸æééç½®ä¸å¼å®¹ã",
    aiBackendCliNotDetectedOnMachine: ({ cli }: { cli: string }) =>
      `æ­¤è®¾å¤æªæ£æµå° ${cli} CLIã`,
    selectMachineTitle: "éæ©è®¾å¤",
    selectMachineDescription: "éæ©æ­¤ä¼è¯è¿è¡çä½ç½®ã",
    selectPathTitle: "éæ©è·¯å¾",
    selectWorkingDirectoryTitle: "éæ©å·¥ä½ç®å½",
    selectWorkingDirectoryDescription: "éæ©ç¨äºå½ä»¤åä¸ä¸æçæä»¶å¤¹ã",
    selectPermissionModeTitle: "éæ©æéæ¨¡å¼",
    selectPermissionModeDescription: "æ§å¶æä½éè¦æ¹åçä¸¥æ ¼ç¨åº¦ã",
    selectModelTitle: "éæ© AI æ¨¡å",
    selectModelDescription: "éæ©æ­¤ä¼è¯ä½¿ç¨çæ¨¡åã",
    checkout: {
      selectTitle: "éæ©æ£åº",
      noWorktree: "å½åæä»¶å¤¹",
      noWorktreeSubtitle: "ä½¿ç¨å·²éæ©çæä»¶å¤¹ï¼èä¸é¾æ¥ä»»ä½ workspace checkoutã",
      noWorktreeSectionTitle: "å½åæä»¶å¤¹",
      existingWorktreesSectionTitle: "å·²é¾æ¥ checkouts",
      actionsSectionTitle: "æä½",
      newWorktree: "æ°å»º worktree",
      newWorktreeSubtitle: "ä¸ºæ­¤ä¼è¯åå»ºå¹¶ä½¿ç¨ä¸ä¸ªæ°ç Git worktreeã",
      pendingWorktreeSubtitle: ({ branch, path }: { branch: string; path: string }) => `æ¥èª ${branch} Â· ${path}`,
      existingWorktree: "ç°æ worktree",
      existingWorktreeSubtitle: "ä¸ºæ­¤ä¼è¯éæ©ä¸ä¸ªç°æç Git worktreeã",
      existingWorktreeEmptyTitle: "æ²¡æç°æ worktree",
      existingWorktreeEmptySubtitle: "è¯·ååå»ºä¸ä¸ª Git worktreeï¼æéæ©æ°å»º worktreeã",
      newWorktreeDetailWorkspace: "å¨æ­¤ workspace ä¸­åå»ºä¸ä¸ªæ°çå·²é¾æ¥ checkoutã",
      newWorktreeDetailBranch: "ä»å½åä»åºç¶æå¼å§ï¼å¹¶éæ©æ°ç branch/worktree åç§°ã",
      branchPickerTitle: "ä»è¿éå¼å§",
      branchPickerCurrentHead: "å½ååæ¯",
      branchPickerCurrentHeadDescription: "ä»å½åå¨æ­¤ä»åºä¸­æ£åºçåæ¯å¼å§ã",
      branchPickerEmpty: "æ­¤ä»åºæ²¡æå¯ç¨åæ¯ã",
      branchPickerSearchPlaceholder: "æç´¢åæ¯â¦",
      branchPickerRefreshA11y: "å·æ°åæ¯",
      branchPickerLoadingA11y: "æ­£å¨å è½½åæ¯",
      branchPickerRefreshingA11y: "æ­£å¨å·æ°åæ¯",
      primaryDetailDescription: "å¨æéè®¾å¤ä¸ä½¿ç¨æ­¤ workspace çä¸»å·²é¾æ¥ checkoutã",
      gitWorktreeDetailDescription: "ä¸ºæ­¤ä¼è¯ä½¿ç¨ä¸ä¸ªç°æçå·²é¾æ¥ Git worktree checkoutã",
      existingBranchWorktreeDescription: "æ­¤åæ¯å·²ç»æä¸ä¸ª worktreeãä½ å¯ä»¥ç´æ¥å¤ç¨å®ï¼æåºäºå®åå»ºä¸ä¸ªæ°åæ¯ã",
      existingBranchDescription: "æ­¤åæ¯å¯ç´æ¥ç¨äºæ°ç worktreeï¼æèä½ ä¹å¯ä»¥åºäºå®åå»ºä¸ä¸ªæ°åæ¯ã",
      createNewBranchFromBranchHint: "ä½¿ç¨âåºç¨âå³å¯åºäºæ­¤åæ¯åå»ºæ°åæ¯å worktreeã",
      useExistingBranchAction: "ä½¿ç¨ç°æåæ¯",
      useExistingWorktreeAction: "ä½¿ç¨ç°æ worktree",
      detailBranch: ({ branch }: { branch: string }) => `åæ¯ï¼${branch}`,
      detailPath: ({ path }: { path: string }) => `è·¯å¾ï¼${path}`,
      detailLinkedWorkspace: "å·²é¾æ¥å°å½åå·¥ä½åºã",
    },
    selectSessionTypeTitle: "éæ©ä¼è¯ç±»å",
    selectSessionTypeDescription: "éæ©ç®åä¼è¯æä¸ Git worktree å³èçä¼è¯ã",
    searchPathsPlaceholder: "æç´¢è·¯å¾...",
    noMachinesFound: "æªæ¾å°è®¾å¤ãè¯·åå¨æ¨çè®¡ç®æºä¸å¯å¨ Happier ä¼è¯ã",
    allMachinesOffline: "ææè®¾å¤ä¼¼ä¹é½å·²ç¦»çº¿",
    machineOfflineInlineTitle: "æºå¨ç¦»çº¿",
    machineOfflineInlineBody:
      "è¯·å¨æ­¤æºå¨ä¸å¯å¨å®æ¤è¿ç¨ï¼æå¨åå»ºä¼è¯åéæ©å¦ä¸å°æºå¨ã",
    machineOfflineCannotStartStatus: "ç¦»çº¿ï¼æ æ³å¯å¨ä¼è¯ï¼",
    automationChip: {
      default: "èªå¨å",
      interval: ({ minutes }: { minutes: number }) => `æ¯ ${minutes} åé`,
      cron: "Cron è®¡å",
    },
    machineDetails: "æ¥çè®¾å¤è¯¦æ â",
    directoryDoesNotExist: "ç®å½ä¸å­å¨",
    createDirectoryConfirm: ({ directory }: { directory: string }) =>
      `ç®å½ ${directory} ä¸å­å¨ãæ¨è¦åå»ºå®åï¼`,
    sessionStarted: "ä¼è¯å·²å¯å¨",
    sessionStartedMessage: "ä¼è¯å·²æåå¯å¨ã",
    sessionSpawningFailed: "ä¼è¯çæå¤±è´¥ - æªè¿åä¼è¯ IDã",
    startingSession: "æ­£å¨å¯å¨ä¼è¯...",
    startNewSessionInFolder: "å¨æ­¤æä»¶å¤¹ä¸­å¯å¨æ°ä¼è¯",
    failedToStart: "å¯å¨ä¼è¯å¤±è´¥ãç¡®ä¿å®æ¤è¿ç¨å¨ç®æ è®¾å¤ä¸è¿è¡ã",
    sessionTimeout: "ä¼è¯å¯å¨è¶æ¶ãè®¾å¤å¯è½è¿è¡ç¼æ¢æå®æ¤è¿ç¨å¯è½æ ååºã",
    notConnectedToServer: "æªè¿æ¥å°æå¡å¨ãè¯·æ£æ¥æ¨çç½ç»è¿æ¥ã",
    daemonRpcUnavailableTitle: "å®æ¤è¿ç¨ä¸å¯ç¨",
    daemonRpcUnavailableBody:
      "Happier æ æ³è¿æ¥å°æ­¤è®¾å¤ä¸çå®æ¤è¿ç¨ãå®å¯è½ç¦»çº¿ãä»å¨å¯å¨ï¼æä¸æå¡å¨æ­å¼è¿æ¥ã",
    launchStillPendingTitle: "ä¼è¯ä»å¨å¯å¨",
    createdWithSetupIssueTitle: "ä¼è¯å·²åå»º",
    createdWithSetupIssueBody: "ä¼è¯å·²åå»ºï¼ä½åå§è®¾ç½®æªå®æãä½ å¯ä»¥å¨æ­¤å±å¹éè¯ï¼èä¸ä¼åå»ºå¦ä¸ä¸ªä¼è¯ã",
    launchStillPendingBody:
      "Happier å°æªç¡®è®¤æ°ä¼è¯ãå¯å¨è¯·æ±ä»å·²ä¿å­ãè¯·éè¯ä»¥ç»§ç»­åä¸æ¬¡å¯å¨ï¼ä¸ä¼åå»ºéå¤ä¼è¯ã",
    connectedServiceSwitchUnavailable: {
      title: "æ æ³åæ¢",
      body: ({ reason, agentId }: { reason: string; agentId: string }) =>
        `æ­¤ä¼è¯æ æ³å¨æ°è´¦æ·ä¸ç»§ç»­ï¼å ä¸ºä¹åç ${agentId} å¯¹è¯æ æ³è¿ç§» (${reason})ã\n\næ¨å¯ä»¥æ¹ä¸ºå¨æ°è´¦æ·ä¸éæ°å¼å§ â è¿ä¼å¼å§ä¸ä¸ªä¸å«ä¹ååå²çæ°å¯¹è¯ã`,
      startFreshAction: "å¨æ°è´¦æ·ä¸éæ°å¼å§",
    },
    noMachineSelected: "è¯·éæ©ä¸å°è®¾å¤ä»¥å¯å¨ä¼è¯",
    noPathSelected: "è¯·éæ©ä¸ä¸ªç®å½ä»¥å¯å¨ä¼è¯",
    machinePicker: {
      searchPlaceholder: "æç´¢è®¾å¤...",
      recentTitle: "æè¿",
      favoritesTitle: "æ¶è",
      allTitle: "å¨é¨",
      emptyMessage: "æ²¡æå¯ç¨è®¾å¤",
    },
    pathPicker: {
      enterPathTitle: "è¾å¥è·¯å¾",
      enterPathPlaceholder: "è¾å¥è·¯å¾...",
      customPathTitle: "èªå®ä¹è·¯å¾",
      truncatedDirectoryInfo: ({ count }: { count: number }) => `æ¾ç¤ºå ${count} é¡¹`,
      recentTitle: "æè¿",
      favoritesTitle: "æ¶è",
      suggestedTitle: "æ¨è",
      allTitle: "å¨é¨",
      emptyRecent: "æ²¡ææè¿çè·¯å¾",
      emptyFavorites: "æ²¡ææ¶èçè·¯å¾",
      emptySuggested: "æ²¡ææ¨èçè·¯å¾",
      emptyAll: "æ²¡æè·¯å¾",
      inThisFolderTitle: "æ­¤æä»¶å¤¹å",
      openInTreeBrowserLabel: "å¨æ æµè§å¨ä¸­æå¼",
      openFolderLabel: "æ¾ç¤ºæä»¶å¤¹åå®¹",
      emptyInThisFolder: "æ­¤æä»¶å¤¹åæ å¹éé¡¹",
      favoriteAdd: "æ·»å å°æ¶è",
      favoriteRemove: "ä»æ¶èä¸­ç§»é¤",
      hints: {
        navigate: "å¯¼èª",
        commit: "ç¡®è®¤è·¯å¾",
        autocomplete: "èªå¨è¡¥å¨",
        walkUp: "ä¸ä¸çº§",
      },
    },
    sessionType: {
      title: "ä¼è¯ç±»å",
      simple: "ç®å",
      worktree: "Worktreeï¼Gitï¼",
      comingSoon: "å³å°æ¨åº",
    },
    profileAvailability: {
      requiresAgent: ({ agent }: { agent: string }) => `éè¦ ${agent}`,
      cliNotDetected: ({ cli }: { cli: string }) => `æªæ£æµå° ${cli} CLI`,
    },
    profileSelection: {
      workspaceDefault: "å·¥ä½åºé»è®¤",
    },
    cliBanners: {
      cliNotDetectedTitle: ({ cli }: { cli: string }) => `${cli} CLI æªæ£æµå°`,
      dontShowFor: "ä¸åæ¾ç¤ºæ­¤æç¤ºï¼",
      thisMachine: "æ­¤è®¾å¤",
      anyMachine: "ææè®¾å¤",
      installCommand: ({ command }: { command: string }) =>
        `å®è£ï¼${command} â¢`,
      installCliIfAvailable: ({ cli }: { cli: string }) =>
        `å¦å¯ç¨è¯·å®è£ ${cli} CLI â¢`,
      viewInstallationGuide: "æ¥çå®è£æå â",
      viewGeminiDocs: "æ¥ç Gemini ææ¡£ â",
    },
    worktree: {
      creating: ({ name }: { name: string }) =>
        `æ­£å¨åå»º worktree '${name}'...`,
      notGitRepo: "Worktree éè¦ git ä»åº",
      failed: ({ error }: { error: string }) => `åå»º worktree å¤±è´¥ï¼${error}`,
      success: "Worktree åå»ºæå",
      createTitle: "ä»åæ¯æ°å»º worktree",
      backToRoot: "Worktrees",
      searchPlaceholder: "æç´¢ worktrees",
      searchBranchPlaceholder: "æç´¢åæ¯",
      sections: {
        localBranches: "æ¬å°åæ¯",
        remoteBranches: "è¿ç¨åæ¯",
      },
      statusPill: {
        clean: "å¹²å",
        idle: "é²ç½®",
        // FR4-10: StatusPill renders the count separately; suffix-only.
        changesSuffix: (_params: { count: number }) => "å¤æ´æ¹",
      },
      branchRow: {
        reuseLabel: "æ worktree",
        reuseSubtitle: ({ path }: { path: string }) => path,
      },
      nameStep: {
        title: "å½åä½ ç worktree",
        backLabel: "åæ¯",
        placeholder: "ä¸ºæ­¤ worktree å½å",
        emptyHint: "è¿å°æä¸ºæ°åæ¯å worktree çåç§°ã",
        suggestedSectionTitle: "å»ºè®®",
        suggestedSubtitle: "ä½¿ç¨çæçåç§°",
        useSuggested: ({ name }: { name: string }) => `ä½¿ç¨å»ºè®®çåç§°ï¼${name}`,
        createNamed: ({ name }: { name: string }) => `åå»º worktreeï¼${name}`,
        customHint: "æå¨ä¸æ¹è¾å¥åç§°ä»¥èªå®ä¹ worktree",
        hints: {
          create: "åå»º",
          back: "è¿å",
        },
      },
      reuseOrCreate: {
        title: "åæ¯å·²æ worktree",
        useExisting: "ä½¿ç¨ç°æ worktree",
        createNew: "ä»æ­¤åæ¯åå»ºæ° worktree",
        createNewSubtitle: "ååä¸ºä¸ä¸ªå½åçæ° worktree",
      },
      hints: {
        navigate: "å¯¼èª",
        select: "éæ©",
        back: "è¿å",
      },
    },
    resume: {
      title: "æ¢å¤ä¼è¯",
      optional: "æ¢å¤ï¼å¯é",
      chipOptional: ({ agent }: { agent: string }) => `æ¢å¤ ${agent} ä¼è¯`,
      pickerTitle: "æ¢å¤ä¼è¯",
      subtitle: ({ agent }: { agent: string }) =>
        `ç²è´´ ${agent} ä¼è¯ ID ä»¥æ¢å¤`,
      placeholder: ({ agent }: { agent: string }) => `ç²è´´ ${agent} ä¼è¯ IDâ¦`,
      browse: "æµè§ä¼è¯",
      paste: "ç²è´´",
      save: "ä¿å­",
      clearAndRemove: "æ¸é¤",
      helpText: "ä½ å¯ä»¥å¨âä¼è¯ä¿¡æ¯âé¡µé¢æ¾å°ä¼è¯ IDã",
      cannotApplyBody: "æ­¤æ¢å¤ ID å½åæ æ³åºç¨ãHappier å°æ¹ä¸ºå¯å¨ä¸ä¸ªæ°ä¼è¯ã",
    },
    codexResumeBanner: {
      title: "Codex æ¢å¤æå¡å¨",
      updateAvailable: "æå¯ç¨æ´æ°",
      systemCodexVersion: ({ version }: { version: string }) =>
        `ç³»ç» codexï¼${version}`,
      resumeServerVersion: ({ version }: { version: string }) =>
        `Codex resume æå¡å¨ï¼${version}`,
      notInstalled: "æªå®è£",
      latestVersion: ({ version }: { version: string }) => `(ææ° ${version})`,
      registryCheckFailed: ({ error }: { error: string }) =>
        `æ³¨åè¡¨æ£æ¥å¤±è´¥ï¼${error}`,
      install: "å®è£",
      update: "æ´æ°",
      reinstall: "éæ°å®è£",
    },
    codexResumeInstallModal: {
      installTitle: "å®è£ Codex æ¢å¤æå¡å¨ï¼",
      updateTitle: "æ´æ° Codex æ¢å¤æå¡å¨ï¼",
      reinstallTitle: "éæ°å®è£ Codex æ¢å¤æå¡å¨ï¼",
      description: "è¿å°å®è£ä¸ä¸ªä»ç¨äºæ¢å¤æä½çå®éªæ§ Codex MCP æå¡å¨å°è£ã",
    },
    codexAcpBanner: {
      title: "Codex ACP",
      install: "å®è£",
      update: "æ´æ°",
      reinstall: "éæ°å®è£",
    },
    codexAcpInstallModal: {
      installTitle: "å®è£ Codex ACPï¼",
      updateTitle: "æ´æ° Codex ACPï¼",
      reinstallTitle: "éæ°å®è£ Codex ACPï¼",
      description:
        "è¿å°å®è£ä¸ä¸ªå´ç» Codex çå®éªæ§ ACP ééå¨ï¼ç¨äºå è½½/æ¢å¤çº¿ç¨ã",
    },
    agyAcpBanner: {
        title: "Agy ACP æå¡å¨",
        install: "å®è£",
        update: "æ´æ°",
        reinstall: "éæ°å®è£",
    },
    agyAcpInstallModal: {
        installTitle: "å®è£ Agy ACP æå¡å¨ï¼",
        updateTitle: "æ´æ° Agy ACP æå¡å¨ï¼",
        reinstallTitle: "éæ°å®è£ Agy ACP æå¡å¨ï¼",
        description: "è¿å°å®è£ç¨äº Agy ä¼è¯çå®æ¹åºå®ç Agy ACP æå¡å¨ãäº¤äºå¼ agy å½ä»¤è¡ä»éåç¬å®è£ã",
    },
        githubCliBanner: {
            title: 'GitHub CLI',
            install: 'å®è£',
            update: 'æ´æ°',
            reinstall: 'éæ°å®è£',
        },
    githubCliInstallModal: {
      installTitle: "å®è£ GitHub CLIï¼",
      updateTitle: "æ´æ° GitHub CLIï¼",
      reinstallTitle: "éæ°å®è£ GitHub CLIï¼",
      description:
        "è¿ä¼å®è£ GitHub CLIï¼ä»¥ä¾¿ Happier å¨ pull request æµç¨ä¸­ä½¿ç¨ä½ çæ¬å° GitHub èº«ä»½éªè¯ã",
    },
  },

  sessionHistory: {
    // Used by session history screen
    title: "ä¼è¯åå²",
    empty: "æªæ¾å°ä¼è¯",
    today: "ä»å¤©",
    yesterday: "æ¨å¤©",
    daysAgo: ({ count }: { count: number }) => `${count} å¤©å`,
    viewAll: "æ¥çææä¼è¯",
  },

  sessionHandoff: sessionHandoffTranslationExtensions['zh-Hans'],

  session: {
    inputPlaceholder: "è¾å¥æ¶æ¯...",
    transcriptNavigation: {
      title: "å¯¼èª",
      modeAll: "å¨é¨",
      modePinned: "å·²åºå®",
      entryCount: ({ count }: { count: number }) => `${count} æ¡`,
      pinnedCount: ({ count }: { count: number }) => `${count} æ¡å·²åºå®`,
      emptyPinnedTitle: "æ²¡æåºå®æ¶æ¯",
      emptyPinnedBody: "åºå®æ¶æ¯åï¼éè¦ååä¼ä¿çå¨è¿éã",
      emptyAllTitle: "æ²¡æå¯¼èªæ¡ç®",
      emptyAllBody: "ç¨æ·ååååºå®æ¶æ¯ä¼æ¾ç¤ºå¨è¿éã",
      entryA11y: ({ label }: { label: string }) => `è·³è½¬å° ${label}`,
      entryPinnedA11y: ({ label }: { label: string }) => `è·³è½¬å°åºå®æ¶æ¯ï¼${label}`,
      fallbackPinnedAssistant: "å·²åºå®çå©ææ¶æ¯",
      fallbackPinnedTool: "å·²åºå®çå·¥å·æ¶æ¯",
      fallbackPinnedMessage: "å·²åºå®æ¶æ¯",
      pinMessageA11y: "åºå®æ¶æ¯",
      unpinMessageA11y: "åæ¶åºå®æ¶æ¯",
      pinToolCallA11y: "åºå®å·¥å·è°ç¨",
      unpinToolCallA11y: "åæ¶åºå®å·¥å·è°ç¨",
      jumpFailed: "æ æ³è·³è½¬å°æ­¤æ¶æ¯ã",
      emptyPinnedHint: "å°åæ æ¬åå¨æ¶æ¯ä¸å¹¶éæ©åºå®å¾æ å³å¯åºå®ã",
      emptyPinnedPrivacy: "åºå®åå®¹ä»ä¿å­å¨æ­¤è®¾å¤ä¸ã",
      awaitingReply: "æ­£å¨ç­å¾åå¤",
      replyNotLoaded: "åå¤å°æªå è½½",
      loadingBody: "æ­£å¨æå»ºæ­¤ä¼è¯çæ¶é´çº¿",
      railScrollUpA11y: "åä¸æ»å¨å¯¼èª",
      railScrollDownA11y: "åä¸æ»å¨å¯¼èª",
    },
    usageLimitRecovery: {
        overloadTitle: "æ¨¡åè¿è½½",
        overloadWaiting: "ç­å¾éè¯ã",
        overloadDispatching: "æ­£å¨éè¯ã",
        overloadAwaiting: "æ­£å¨ç­å¾æ¨¡åååºã",
        overloadStopped: "èªå¨éè¯å·²åæ­¢ãåå¤å¥½åå¯éè¯ã",
        overloadExhausted: "èªå¨éè¯æ¬¡æ°å·²ç¨å°½ãåå¤å¥½åå¯éè¯ã",
        overloadOffline: "è¯·éæ°è¿æ¥ä¼è¯æå¨æºå¨ä»¥æ¥çéè¯ç¶æã",
        stopRetrying: "åæ­¢éè¯",
        overloadCountdown: ({ seconds, attempt }: { seconds: number; attempt: number }) => `æ¨¡åè¿è½½ â ${seconds}ç§åéè¯ Â· ç¬¬${attempt}æ¬¡`,
        overloadAttempt: ({ attempt }: { attempt: number }) => `ç¬¬${attempt}æ¬¡`,
      title: "å·²è¾¾å°ä½¿ç¨éå¶",
      readyTitle: "ä½¿ç¨éå¶å·²éç½®",
      resetBody: ({ time, duration }: { time: string; duration?: string }) =>
        `æ­¤æä¾æ¹è¦æ±ä¼è¯ç­å° ${time}${duration ? ` (${duration})` : ''} ååç»§ç»­ã`,
      genericBody: "æ­¤æä¾æ¹è¦æ±ä¼è¯ç­å¾ååç»§ç»­ã",
      stoppedBody: "èªå¨æ¢å¤å·²åæ­¢ï¼ä¸ä¼èªè¡éè¯ãè¯·å¨ä¸æ¹éè¯ã",
      resetCreditBody: ({ count }: { count: number }) =>
        `${count} æ¬¡ä½¿ç¨éç½®å¯ç¨ã`,
      resetCreditExpiresBody: ({ count, time }: { count: number; time: string }) =>
        `${count} æ¬¡ä½¿ç¨éç½®å¯ç¨ï¼ä¸ä¸ä¸ªå°äº ${time} è¿æã`,
      readyBody: "ä½ ç°å¨å¯ä»¥æ¢å¤æ­¤ä¼è¯ã",
      enableAction: "éå¶éç½®åæ¢å¤",
      cancelAction: "åæ­¢ç­å¾",
      checkNowAction: "ç«å³æ£æ¥éå¶",
      consumeResetCreditAction: "åºç¨éç½®",
      resumeNowAction: "ç«å³æ¢å¤",
      switchFallbackNowAction: "ç«å³åæ¢å°å¤ç¨è´¦å·",
      switchAccountNowAction: "ç«å³åæ¢è´¦å·",
      retryTemporaryThrottleAction: "ç«å³éè¯",
      rememberAction: "å§ç»ç­å¾å¹¶æ¢å¤",
      forgetAction: "æ¯æ¬¡è¯¢é®",
      hideBannerAction: "éèä½¿ç¨éå¶æ¨ªå¹",
      showBannerAction: "æ¾ç¤ºä½¿ç¨éå¶æ¨ªå¹",
      statusLimitReached: "å·²è¾¾å°éå¶",
      statusTemporaryThrottle: "ææ¶åé",
      statusReady: "å¯æ¢å¤",
      statusWaiting: "ç­å¾éå¶éç½®",
      statusWaitingUntil: ({ time }: { time: string }) => `ç­å¾å° ${time}`,
      statusWaitingResetUntil: ({ time }: { time: string }) => `ç­å¾éé¢éç½®ï¼éç½®æ¶é´ ${time}ï¼`,
      statusAccountRotationPending: "è´¦å·è½®æ¢å¾å¤ç",
      statusChecking: "æ­£å¨æ£æ¥éå¶",
      statusPaused: "ç­å¾å·²æå",
      statusExhausted: "ç»å·²èå°½",
    },
    workState: {
      commandDescription: "è®¾ç½®ææ¥çä¼è¯ç®æ ",
      unsupportedTitle: "ç®æ ä¸å¯ç¨",
      unsupportedMessage: "æ­¤åç«¯å°ä¸æ¯æå¯ç¼è¾çä¼è¯ç®æ ã",
      notReadyTitle: "ç®æ æ§ä»¶å°æªå°±ç»ª",
      notReadyMessage: "æ­¤ä¼è¯ä»å¨å¯å¨ä¸­ãè¯·ç¨ååå°è¯è®¾ç½®ç®æ ã",
      noCurrentGoalTitle: "æ²¡æå¯æ´æ°çç®æ ",
      noCurrentGoalMessage: "è¯·åè®¾ç½®ç®æ ï¼åæåæç»§ç»­ã",
      dirtyCloseTitle: "æ¾å¼ç®æ ç¼è¾ï¼",
      dirtyCloseBody: "æªä¿å­çç®æ æ´æ¹å°ä¼ä¸¢å¤±ã",
      emptyPlaceholder: "è¿éè¿æ²¡æåå®¹",
      badge: {
        goal: ({ title }: { title: string }) => `ç®æ ï¼${title}`,
        goalPaused: "ç®æ å·²æå",
        goalBlocked: "ç®æ å·²é»å¡",
        goalBudgetLimited: "ç®æ åé¢ç®éå¶",
        goalComplete: "ç®æ å·²å®æ",
        item: ({ title }: { title: string }) => title,
      },
      group: {
        active: "è¿è¡ä¸­",
        pending: "å¾å¤ç",
        blockedPaused: "å·²é»å¡æå·²æå",
        done: "å·²å®ææå·²åæ¶",
      },
    activity: {
        sectionTitle: "æ­£å¨è¿è¡",
        openFullRoster: "æå¼ææä»£ç",
    },
    workflow: {
        join: ({ left, right }: { left: string; right: string }) => `${left} Â· ${right}`,
    },
      goal: {
        title: "ç®æ ",
        placeholder: "æ­¤ä¼è¯åºä¸æ³¨äºä»ä¹ï¼",
        set: "è®¾ç½®ç®æ ",
        setTitle: "è®¾å®ç®æ ",
        setSubtitle: "ä¸ºè¯¥ä¼è¯è®¾å®ä¸ä¸ªéç¹ï¼è®©æºè½ä½ä¿æä¸æ³¨ã",
        addBudget: "+ æ·»å é¢ç®ä¸éï¼å¯éï¼",
        removeBudget: "ç§»é¤é¢ç®",
        noUsageYet: "ææ ä½¿ç¨",
        tokensSuffix: ({ count }: { count: string }) => `${count} ä»¤ç`,
        pause: "æå",
        resume: "ç»§ç»­",
        clear: "æ¸é¤",
        clearTitle: "æ¸é¤ç®æ ï¼",
        clearBody: "è¿ä¼ä»æ­¤ä¼è¯ä¸­ç§»é¤å¯ç¼è¾ç®æ ã",
        statusActive: "è¿è¡ä¸­",
        statusPaused: "å·²æå",
        statusComplete: "å·²å®æ",
        statusBudgetLimited: "åé¢ç®éå¶",
        budgetReachedBody: "æ­¤ç®æ å·²è¾¾å° Token é¢ç®ãç§»é¤é¢ç®åå³å¯ç»§ç»­ã",
        removeBudgetAndResume: "ç§»é¤é¢ç®å¹¶ç»§ç»­",
        statusInterrupted: "å·²ä¸­æ­",
        tokenBudget: "Token é¢ç®",
        budgetProgress: ({ used, budget }: { used: string; budget: string }) => `${used} / ${budget}`,
        budgetCaption: ({ budget }: { budget: string }) => `é¢ç®å± ${budget}`,
        budgetPlaceholder: "Token éå¶",
        invalidBudget: "è¯·è¾å¥æ­£æ° token é¢ç®ã",
        pending: "æ­£å¨è®¾ç½®ç®æ â¦",
        stillWaiting: "ä»å¨ç­å¾ç¡®è®¤â¦",
        accessibilityCurrent: ({ objective }: { objective: string }) => `å½åç®æ ï¼${objective}`,
        errorUnsupportedResponse: "ä¼è¯ RPC è¿åäºä¸åæ¯æçååº",
        errorUnknown: "æªç¥éè¯¯",
        errorCannotResume: "æ æ³æ¢å¤ä¼è¯ä»¥æ´æ°åçç®æ ",
      },
    },
    rightPanel: {
      tabs: {
        git: "Git",
      },
    },
    toolCalls: "å·¥å·è°ç¨",
    toolCallsCollapsedPreviewMore: ({ count }: { count: number }) => `+${count} æ´å¤â¦`,
    agentContinuation: {
      currentAgentAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãæ­£å¨è¿è¡æ­¤ä¼è¯ã`,
      currentAgentLastUsedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãæ­¤ä¼è¯ä¸æ¬¡ä½¿ç¨ã`,
      currentAgentLastReportedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãæ­¤ä¼è¯ä¸æ¬¡æ¥åã`,
      armedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãå·²éæ©ç¨äºä½ çä¸ä¸æ¡æ¶æ¯ã`,
      detailTitle: ({ agent }: { agent: string }) => `ç»§ç»­ä½¿ç¨ ${agent}`,
      sendLabel: ({ agent }: { agent: string }) => `ç»§ç»­ä½¿ç¨ ${agent}`,
      detailDescription: 'æè¿çå¯¹è¯ä¼ä»¥ææ¬å½¢å¼ä¿çï¼å¾çåæä»¶ä¸ä¼ãå¨ä½ åéä¸ä¸æ¡æ¶æ¯åä¸ä¼åéä»»ä½åå®¹ã',
      detailDescriptionEmpty: 'ç®åè¿æ²¡æå¯ä¿ççå¯¹è¯ãå¨ä½ åéä¸ä¸æ¡æ¶æ¯åä¸ä¼åéä»»ä½åå®¹ã',
      announcement: ({ agent }: { agent: string }) => `å·²éæ© ${agent} ç¨äºä¸ä¸æ¡æ¶æ¯ï¼å°æªåéä»»ä½åå®¹ã`,
      dividerTitle: ({ from: from_, to }: { from: string; to: string }) => `æ­¤ä¼è¯å·²ä» ${from_} è½¬ç± ${to} ç»§ç»­`,
      handedOver: {
          open: "æ¥çå¨æ­¤å¤ç§»äº¤çä¸ä¸æ",
          title: "ç§»äº¤çä¸ä¸æ",
          reconstructed: "è¿æ¯ç°å¨æ ¹æ®æ¬ä¼è¯çè½¬å½éæ°æå»ºçï¼å¹¶éå½æ¶ä¿å­çåå®¹ï¼å æ­¤å¯è½ä¸å®éåéçåå®¹ä¸åãä¸ä¸ä¸ªä»£çæ­£å¨è·è¸ªçå·¥ä½åå¶èªèº«æ¥å¿æ æ³éå»ºï¼å æ­¤æªåå«å¨åã",
          loading: "æ­£å¨éå»ºâ¦",
          empty: "æ²¡æç§»äº¤ä»»ä½åå®¹ãå½æ¶æ²¡æå¯éæ¾çæ©æå¯¹è¯ã",
          unavailableOperation: "è¯·æ´æ°æéæ°è¿æ¥è¿å°æºå¨ä¸ç CLI ä»¥éå»ºæ­¤åå®¹ã",
          notRebuildable: "æ­¤å¤ç¡®å®ç§»äº¤äºä¸ä¸æï¼ä½æ¬ä¼è¯çè½¬å½å·²ä¸ååå«å®ï¼å æ­¤æ æ³éå»ºã",
          unavailableSource: "Happier æ æ³è¯»åæ¬ä¼è¯çè½¬å½ï¼å æ­¤æ æ³éå»ºæ­¤åå®¹ã",
          unreachable: "Happier æ æ³è¿æ¥å°æç®¡æ¬ä¼è¯çæºå¨ã",
          retryAction: "éè¯",
          jumpAction: "è·³å°åå«çæåä¸æ¡æ¶æ¯",
      },
      checking: "æ­£å¨æ£æ¥å¯ç¨æ§â¦",
      unavailable: {
        unsupportedSession: ({ agent }: { agent: string }) => `æ­¤ä¼è¯æ æ³ç± ${agent} ç»§ç»­ã`,
        updateCli: "è¯·æ´æ°è¿å°æºå¨ä¸ç CLI ä»¥åæ¢ä»£çã",
        updateOrReconnect: "è¯·æ´æ°æéæ°è¿æ¥ CLI ä»¥åæ¢ä»£çã",
        targetNotProven: ({ agent }: { agent: string }) => `å°ä¸æ¯æåæ¢å° ${agent}ã`,
        targetUnavailable: ({ agent }: { agent: string }) => `${agent} å¨è¿å°æºå¨ä¸ä¸å¯ç¨ã`,
      },
      transition: {
        rejected: {
          unsupportedOperation: 'æ­¤ä¼è¯ä¸æ¯æåæ¢ä»£çãå°æªåéä»»ä½åå®¹ã',
          forbidden: 'ä½ æ²¡ææéåæ¢æ­¤ä¼è¯çä»£çãå°æªåéä»»ä½åå®¹ã',
          sameTarget: ({ agent }: { agent: string }) => `æ­¤ä¼è¯å·²ç»å¨è¿è¡ ${agent}ãå°æªåéä»»ä½åå®¹ã`,
          staleSelection: 'ä½ éæ©æ¶æ­¤ä¼è¯åçäºååãå°æªåéä»»ä½åå®¹ï¼è¯·éè¯ã',
          targetUnavailable: ({ agent }: { agent: string }) => `${agent} å¨è¿å°æºå¨ä¸ä¸å¯ç¨ãå°æªåéä»»ä½åå®¹ã`,
          sourceNotIdle: ({ agent }: { agent: string }) => `${agent} ä»å¨å·¥ä½ãå°æªåéä»»ä½åå®¹ï¼è¯·å¨å®å®æåéè¯ã`,
          sourceStopFailed: ({ agent }: { agent: string }) => `æ æ³åæ­¢ ${agent}ï¼å æ­¤æ²¡æä»»ä½ååãå°æªåéä»»ä½åå®¹ã`,
        },
        conflictingDestination: ({ agent }: { agent: string }) => `å°æªåéä»»ä½åå®¹ãè¿æ¡æ¶æ¯å·²ç»æå¦ä¸ä¸ªç®æ ï¼å æ­¤ä¸è½åæ¶ææ­¤ä¼è¯åæ¢å° ${agent}ãè¯·å»æå¶ä¸­ä¹ä¸åéæ°åéã`,
        sourceStopped: ({ source, agent }: { source: string; agent: string }) => `${source} å·²åæ­¢ï¼ä½åæ¢å° ${agent} æªå®æãä½ çæ¶æ¯æªåéã`,
        switched: ({ agent }: { agent: string }) => `æ­¤ä¼è¯ç°å¨æ¯ ${agent}ï¼ä½ä½ çæ¶æ¯æªåéãè¯·éæ°åéã`,
        /** Compact status for the collapsed composer banner badge. */
        badgeLabel: 'åæ¢ Agent',
        /** Delegates to the Sessionâs existing resume owner; never a second start path. */
        resumeAction: 'æ¢å¤ä¼è¯',
        unknown: 'Happier æ æ³ç¡®è®¤åçäºä»ä¹ãè¯·åæ£æ¥æ­¤ä¼è¯åéæ°åéã',
      },
    },
    sourceContext: {
        chipLabel: ({ session }: { session: string }) => `æ¥èª${session}`,
        unknownSession: "å¦ä¸ä¸ªä¼è¯",
        detailTitle: "ä»å¦ä¸ä¸ªä¼è¯ç»§ç»­",
        detailBodyLatest: ({ session }: { session: string }) => `${session}ä¸­çå¯¹è¯å°ä½ä¸ºè¿ä¸ªæ°ä¼è¯çä¸ä¸æå¸¦è¿æ¥ã`,
        detailBodyAtMessage: ({ session }: { session: string }) => `${session}ä¸­æªè³ä½ æéæ¶æ¯çå¯¹è¯ï¼å°ä½ä¸ºè¿ä¸ªæ°ä¼è¯çä¸ä¸æå¸¦è¿æ¥ã`,
        carriedOver: "å¯¹è¯å°è¢«å¸¦è¿æ¥",
        removeAction: "ç§»é¤",
        removeA11y: "ç§»é¤æ¥æºå¯¹è¯",
        keepAction: "ä¿ç",
        serverMismatch: "è¯¥å¯¹è¯ä½äºå¦ä¸å° Happier æå¡å¨ä¸ãè¯·åæ¢åé£å°æå¡å¨ï¼æç§»é¤æ¥æºå¯¹è¯ä»¥éæ°å¼å§ã",
    },
    forking: {
      dividerTitle: "ä»è¾æ©çä¸ä¸æåå",
      dividerTitleWithParent: ({ parent }: { parent: string }) => `ä»${parent}åå`,
      dividerSubtitle: "è¾æ©ä¸ä¸æï¼åªè¯»ï¼",
      openParent: "æå¼",
      openParentA11y: "æå¼ç¶ä¼è¯",
      forkFromMessageA11y: "ä»æ­¤æ¶æ¯åå",
      strategy: {
          title: "ååæ­¤ä¼è¯",
          subtitleLatest: "ä»è¿æ®µå¯¹è¯å½åçä½ç½®ååã",
          subtitleFromMessage: "ä»å¯¹è¯çè¿ä¸ªä½ç½®ååã",
          recommended: "æ¨è",
          native: {
              title: "åçåå",
              subtitle: "ç±ä»£çååå®èªå·±çå¯¹è¯ï¼ææ¥è¿åå§ç¶æã",
          },
          replay: {
              title: "Replay åå",
              subtitle: "Happier ä¼éæ¾ç®åçå¯¹è¯ï¼ä½ä¸ºæ°ä¼è¯çä¸ä¸æã",
          },
          configure: {
              title: "éç½®æ°ä¼è¯",
              subtitle: "éæ©å¶ä»ä»£çãæ¨¡åãæºå¨ææä»¶å¤¹ï¼å¹¶æè¿æ®µå¯¹è¯å¸¦è¿å»ã",
          },
          unavailable: {
              nativeAgent: "æ­¤ä»£çæ æ³ååèªå·±çå¯¹è¯ã",
              nativeFromMessage: "æ­¤ä»£çå¯ä»¥ååæ´æ®µå¯¹è¯ï¼ä½æ æ³ä»è¾æ©çæ¶æ¯ååã",
              replayOff: "Replay å·²å¨è®¾ç½®ä¸­å³é­ã",
              replaySettingsAction: "Replay è®¾ç½®",
          },
          progress: {
              creatingNative: "æ­£å¨åå»ºåçååâ¦",
              creatingReplay: "æ­£å¨åå»º Replay ååâ¦",
              opening: "æ­£å¨æå¼ååâ¦",
              stalledTitle: "ååå·²åå»º",
              stalledBody: "å®è¿æ²¡æåºç°å¨è¿éãè¯·åè¯çæå¼ä¸æ¬¡ã",
              openAction: "æå¼åå",
          },
          unknown: {
              title: "Happier æ æ³ç¡®è®¤ååæ¯å¦åå»º",
              body: "è¯·æ±å·²ç»ååºï¼å æ­¤ååå¯è½å·²ç»å­å¨ãè¯·åæ¥æ¾å®ï¼èä¸æ¯åååä¸æ¬¡ï¼å ä¸ºç¬¬äºæ¬¡å°è¯å¯è½ä¼åå»ºéå¤é¡¹ã",
              checkAction: "æ¥æ¾åå",
              checking: "æ­£å¨æ¥æ¾ä½ çååâ¦",
              noneFound: "è¿æ²¡æå¹éçååãå®å¯è½ä»å¨å¯å¨ï¼ä½ å¯ä»¥åæ¥ä¸æ¬¡ã",
              ambiguous: "åºç°äºå¤ä¸ªå¹éçååãè¯·æå¼ä¼è¯åè¡¨éæ©æ­£ç¡®çé£ä¸ªã",
          },
          failure: {
              updateRequired: "è¯·æ´æ°æéæ°è¿æ¥è¿å°æºå¨ä¸ç CLIï¼æè½ååæ­¤ä¼è¯ã",
              generic: "Happier æ æ³åå»ºååã",
          },
      },
	    },
	    transcriptGap: {
	      earlierMessages: "æ´æ©çæ¶æ¯",
	      laterMessages: "æ´æçæ¶æ¯",
	    },
	    rollback: {
	      latestTurnA11y: 'åéææ°ä¸è½®',
	      beforeUserMessageA11y: 'åéå°è¿æ¡æ¶æ¯ä¹å',
	    },
	    resuming: "æ­£å¨æ¢å¤...",
	    resumeFailed: "æ¢å¤ä¼è¯å¤±è´¥",
        pendingActivation: {
            waiting_offline: { title: 'æ¶æ¯å·²å å¥æ­¤æºå¨çéå', body: 'è¿å°æºå¨åå¶å®æ¤è¿ç¨æ¢å¤å¨çº¿åï¼æ¶æ¯å°è¢«å¤çã' },
            waiting: { title: 'ç­å¾æ¢å¤', body: 'å®æ¤è¿ç¨æ¢å¤æ­¤ä¼è¯æ¶ï¼ä½ çæ¶æ¯ä¼å®å¨å°ä¿çå¨éåä¸­ã' },
            failed: { title: 'æ æ³æ¢å¤ä¼è¯', body: 'ä½ çæ¶æ¯ä»å®å¨å°ä¿çå¨éåä¸­ãåå¤å¥½åè¯·éè¯ã' },
            queued: { title: 'æ¶æ¯å·²å å¥éå', body: 'æ­¤éæ´»å¨ä¼è¯æä¸æ¡æéæ¶æ¯ãåå¤å¥½åè¯·æ¢å¤ä¼è¯ã' },
            queued_offline: { title: 'æ¶æ¯ç­å¾æå¨æ¢å¤', body: 'å¨ä½ æ¢å¤æ­¤ä¼è¯ä¹åï¼æ¶æ¯ä¼ä¸ç´çå¨éåä¸­ã' },
            actions: { retry: 'éè¯', resume: 'æ¢å¤', process_when_online: 'å¨çº¿åå¤ç', keepQueued: 'ä¿çå¨éåä¸­', autoResumeOptions: 'èªå¨æ¢å¤éé¡¹' },
        },
        composerBanners: {
            showBannerAction: 'æ¾ç¤ºæ¨ªå¹',
            hideBannerAction: 'éèæ¨ªå¹',
	    },
	    runnerRestartBackgroundWork: {
	        title: 'åå°ä»»å¡æ­£å¨è¿è¡',
	        body: ({ count }: { count: number }) => `${count} ä¸ªåå°ä»»å¡æ­£å¨è¿è¡ãéå¯å°åæ­¢å®ä»¬ã`,
	        confirmAction: 'åæ­¢å¹¶éå¯',
	    },
	    staleRunner: {
	      title: "ä¼è¯ä»å¨æ§ç CLI ä¸è¿è¡",
	      body: "éå¯æ­¤ä¼è¯è¿è¡å¨ï¼ä»¥ç»§ç»­ä½¿ç¨å·²æ´æ°çå®æ¤è¿ç¨ CLIãHappier ä¼è¯æ¬èº«ä¿æä¸åã",
	      busyBody: "ä¼è¯è¿è¡å¨æ­£å¿ãè¯·å¨å½åæ´»å¨ç»æåéè¯ã",
	      failureBody: "Happier æ æ³éå¯æ­¤ä¼è¯è¿è¡å¨ãè¯·å¨ä¼è¯å·æ°åéè¯ã",
	      identityChangedBody: "è¯·æ±éå¯æ¶ä¼è¯è¿è¡å¨å·²åçååãè¯·å·æ°ä¼è¯åéè¯ã",
	      ineligibleBody: "æ­¤ä¼è¯è¿è¡å¨ä¸åç¬¦åè®¡åéå¯æ¡ä»¶ã",
	      unsupportedBody: "æ­¤å®æ¤è¿ç¨å°æªå¬å¼ä¼è¯è¿è¡å¨éå¯æä½ã",
	      versionUnknownBody: "Happier è¿æ æ³ç¡®è®¤æ­¤è¿è¡å¨æ­£å¨ä½¿ç¨åªä¸ª CLI çæ¬ã",
	      restartAction: "éå¯è¿è¡å¨",
	      restartPendingAction: "æ­£å¨éå¯...",
	      statusBadge: "æ§ç CLI",
	      showBannerAction: "æ¾ç¤ºæ§ç CLI éç¥",
	      hideBannerAction: "éèæ§ç CLI éç¥",
	      errorTitle: "è¿è¡å¨éå¯ä¸å¯ç¨",
	      errorBody: "å®æ¤è¿ç¨æ æ³éå¯æ­¤ä¼è¯è¿è¡å¨ãæ­¤ä¼è¯ä»å¯ä½¿ç¨ã",
	    },
	    mcpRestartRequired: {
	        title: "éå¯ä»¥åºç¨ MCP æå¡å¨æ´æ¹",
	        body: "MCP æå¡å¨ä¼å¨ä¼è¯å¯å¨æ¶åºç¨ãè¯·éå¯æ­¤è¿è¡å¨ä»¥ä½¿ç¨æ´æ°åçéæ©ã",
	        failureBody: "Happier æ æ³éå¯æ­¤è¿è¡å¨ãä½ ç MCP éæ©å·²ä¿å­ï¼å¹¶ä¼å¨ä¸æ¬¡å¯å¨æ¶åºç¨ã",
	        restartAction: "éå¯ä¼è¯",
	        restartPendingAction: "æ­£å¨éå¯â¦",
	        badgeLabel: "MCP æ´æ¹",
	        showBannerAction: "æ¾ç¤º MCP éå¯æç¤º",
	        hideBannerAction: "éè MCP éå¯æç¤º",
	        errorTitle: "æ æ³éå¯ä¼è¯",
	        errorBody: "æ æ³éå¯è¿è¡å¨ãä½ ç MCP éæ©å·²ä¿å­ï¼å¹¶ä¼å¨ä¸æ¬¡ä¼è¯å¯å¨æ¶åºç¨ã",
	    },
	    invalidLinkTitle: "æ æçä¼è¯é¾æ¥",
	    invalidLinkDescription: "ä¼è¯é¾æ¥ç¼ºå¤±ææ æãè¯·æ£æ¥ URL å¹¶éè¯ã",
	    resumeSupportNoteChecking:
	      "æ³¨æï¼Happier ä»å¨æ£æ¥æ­¤æºå¨æ¯å¦å¯ä»¥æ¢å¤æä¾æ¹ä¼è¯ã",
	    resumeSupportNoteUnverified: "æ³¨æï¼Happier æ æ³éªè¯æ­¤æºå¨çæ¢å¤æ¯ææåµã",
	    resumeSupportDetails: {
      cliNotDetected: "æªå¨æºå¨ä¸æ£æµå° CLIã",
      capabilityProbeFailed: "è½åæ£æ¥å¤±è´¥ã",
      acpProbeFailed: "ACP æ£æ¥å¤±è´¥ã",
      loadSessionFalse: "ä»£çä¸æ¯æå è½½ä¼è¯ã",
    },
    inactiveResumable: "æªæ¿æ´»ï¼å¯æ¢å¤ï¼",
    inactiveMachineOffline: "æªæ¿æ´»ï¼æºå¨ç¦»çº¿ï¼",
    inactiveNotResumable: "æªæ¿æ´»",
    inactiveNotResumableNoticeTitle: "æ­¤ä¼è¯æ æ³æ¢å¤",
    inactiveNotResumableNoticeBody: ({ provider }: { provider: string }) =>
      `æ­¤ä¼è¯å·²ç»æï¼ä¸ç±äº ${provider} ä¸æ¯æå¨æ­¤å¤æ¢å¤å¶ä¸ä¸æï¼å æ­¤æ æ³æ¢å¤ãè¯·å¼å§æ°ä¼è¯ä»¥ç»§ç»­ã`,
    machineOfflineNoticeTitle: "æºå¨ç¦»çº¿",
      machineOfflineNoticeBody: ({ machine }: { machine: string }) =>
        `â${machine}â å¤äºç¦»çº¿ç¶æãä½ ç°å¨å¯ä»¥å°æ¶æ¯å å¥éåï¼æºå¨æ¢å¤å¨çº¿åï¼Happier å°ç»§ç»­å¤çã`,
    machineOfflineCannotResume: "æºå¨ç¦»çº¿ãè¯·å°å¶æ¢å¤å¨çº¿ååæ¢å¤æ­¤ä¼è¯ã",
      openRuns: "æå¼ä¼è¯è¿è¡",
      openAutomations: "æå¼ä¼è¯èªå¨å",
      openSubagents: ({ count }: { count: number }) => (count > 0 ? `æå¼ä»£ç (${count})` : 'æå¼ä»£ç'),
      openTranscriptNavigation: "æå¼è½¬å½å¯¼èª",
      participants: {
        to: 'åéç»',
        lead: 'ä¸»å©æ',
        sendToTitle: 'åéç»',
        broadcast: ({ teamId }: { teamId: string }) => `å¹¿æ­ï¼${teamId}`,
        executionRun: ({ runId }: { runId: string }) => `è¿è¡ ${runId}`,
        cardTo: ({ label }: { label: string }) => `åéç»ï¼${label}`,
        unsupportedAttachmentsOrReviewComments: 'åéç»æå®å¯¹è±¡ç®åä¸æ¯æéä»¶æè¯å®¡è¯è®ºã',
      },
      // Agent-activity row vocabulary. Status is rendered as a translated word, never as a raw
      // enum, so colour is never the only carrier of an abnormal state.
      agentActivity: {
          composer: {
              workflowsWithAgents: ({ workflows, agents }: { workflows: number; agents: number }) =>
                `${workflows} ä¸ªå·¥ä½æµï¼${agents} ä¸ªä»£ç`,
              workflowsRunning: ({ count }: { count: number }) => `${count} ä¸ªå·¥ä½æµæ­£å¨è¿è¡`,
              subagentsWorking: ({ count }: { count: number }) => `${count} ä¸ªå­ä»£çæ­£å¨å·¥ä½`,
              backgroundTasksRunning: ({ count }: { count: number }) => `${count} ä¸ªåå°å½ä»¤æ­£å¨è¿è¡`,
          },
        untitled: "æªå½åä»£ç",
        screenTitle: "ä»£ç",
        transcriptScreenTitle: "ä»£çè®°å½",
        menuTitle: "ä»£çæä½",
        row: {
          a11yLabel: ({ title, status }: { title: string; status: string }) => `${title}ï¼${status}`,
            expand: ({ title }: { title: string }) => `æ¾ç¤º ${title} çæè¿æ´»å¨`,
            collapse: ({ title }: { title: string }) => `éè ${title} çæè¿æ´»å¨`,
        },
        staleness: {
          quiet: "è¿ææ æ´æ°",
          stale: ({ minutes }: { minutes: number }) => `è¶è¿ ${minutes} åéæ æ´æ°`,
        },
        sessionNotice: {
          stopped: "æ­¤ä¼è¯å·²åæ­¢ï¼æ¾ç¤ºçåå®¹å¯è½å·²ä¸åè¿è¡ã",
          stoppedAuth: "ç»å½å·²è¿æï¼æ­¤ä¼è¯å·²åæ­¢ï¼æ¾ç¤ºçåå®¹å¯è½å·²ä¸åè¿è¡ã",
          unobserved: "æ­¤ä¼è¯å·²æ äººè§å¯ï¼æ¾ç¤ºçåå®¹å¯è½å·²ä¸åè¿è¡ã",
        },
        backgroundTask: {
            title: "åå°å½ä»¤",
            statusWithDuration: ({ status, duration }: { status: string; duration: string }) => `${status} Â· ${duration}`,
            openCommand: "å¨è®°å½ä¸­æå¼è¯¥å½ä»¤",
        },
        preview: {
            openDetails: 'æå¼è¯¦æ',
            empty: 'è¿æ²¡æä»»ä½è®°å½',
        },
        status: {
          queued: "æéä¸­",
          starting: "å¯å¨ä¸­",
          running: "è¿è¡ä¸­",
          waiting: "ç­å¾æ¹å",
          blocked: "å·²é»å¡",
          succeeded: "å·²å®æ",
          failed: "å·²å¤±è´¥",
          timedOut: "å·²è¶æ¶",
          cancelled: "å·²åæ¶",
          unknown: "æªç¥",
        },
        time: {
          staleA11y: ({ duration }: { duration: string }) => `å·²ç¨æ¶ ${duration}ï¼è¿ææ æ´æ°`,
          hoursMinutes: ({ hours, minutes }: { hours: number; minutes: string }) => `${hours} å°æ¶ ${minutes} å`,
          elapsedA11y: ({ duration }: { duration: string }) => `å·²è¿è¡ ${duration}`,
          totalA11y: ({ duration }: { duration: string }) => `ç¨æ¶ ${duration}`,
        },
        action: {
          openFull: "æå¼å®æ´è§å¾",
          openAdvanced: "é«çº§è¯¦æ",
          send: "åéæ¶æ¯",
          stop: "åæ­¢",
          delete: "å é¤",
          deleteConfirmTitle: "è¦å é¤æ­¤ä»£çåï¼",
          deleteConfirmMessage: ({ title }: { title: string }) => `${title} å°ä»æ­¤ä¼è¯ä¸­ç§»é¤ã`,
          deleteConfirmAction: "å é¤",
          deleteTeam: "å é¤å¢é",
          deleteTeamConfirmTitle: "è¦å é¤æ­¤å¢éåï¼",
          deleteTeamConfirmMessage: "æ­¤å¢éçæææåé½å°åæ­¢ãæ­¤æä½æ æ³æ¤éã",
          deleteTeamConfirmAction: "å é¤å¢é",
        },
        section: {
          working: "è¿è¡ä¸­",
          finished: "å·²å®æ",
        },
        list: {
          showAllFinished: ({ count }: { count: number }) => `æ¥çå¨é¨ï¼${count}ï¼`,
        },
        empty: {
          firstUseTitle: "ä½ çä»£çä¼æ¾ç¤ºå¨è¿é",
          firstUseSubtitle: "å¯å¨ä¸ä¸ªï¼å°±è½çå°å®å¨åä»ä¹ãç¨äºå¤ä¹ï¼ä»¥åä»ä¹æ¶åéè¦ä½ ã",
        },
      },
      subagents: {
        messages: {
          teamLabel: ({ teamId }: { teamId: string }) => `Team: ${teamId}`,
          memberLabel: ({ memberLabel, teamId }: { memberLabel: string; teamId: string }) =>
            `${memberLabel} Â· ${teamId}`,
          launch: {
            createTeamTitle: "åå»ºå¢é",
            createMemberTitle: "å¯å¨éå",
          },
          command: {
            deleteTeamTitle: "å é¤å¢é",
            deleteMemberTitle: "åæ­¢éå",
          },
        },
                panel: {
          title: "ä»£ç",
          active: "æ´»è·",
          recent: "æè¿",
          emptyActive: "æ²¡ææ´»è·ä»£çã",
          emptyRecent: "è¿æ²¡ææè¿çä»£çã",
          tabWithRunningCount: ({ count }: { count: number }) => `ä»£çï¼${count} ä¸ªè¿è¡ä¸­`,
          openFull: "æå¼å®æ´è§å¾",
          openAdvancedRun: "è¿è¡è¯¦æ",
          send: "åéæ¶æ¯",
          delete: "å é¤",
          launchSectionTitle: "å¯å¨",
          launchSectionSubtitle: "ä»è¿ä¸ªä¼è¯å¯å¨æ°çä»£çåæ§è¡è¿è¡ã",
          sectionCount: ({ count }: { count: number }) => `${count}`,
          groupCount: ({ count }: { count: number }) => `${count} ä¸ªä»£ç`,
          launchExecutionRunsTitle: "å¯å¨æ§è¡è¿è¡",
          launchExecutionRunsSubtitle: "ä»¥å®¡æ¥ãè®¡åæå§æ´¾é¢è®¾æå¼è¿è¡å¯å¨å¨ã",
          launchExecutionRunsAdvanced: "é«çº§â¦",
          launchClaudeTeamsTitle: "å¯å¨ Claude å¢é",
          launchClaudeTeamsSubtitle: "ä½¿ç¨ç»æåç Claude å¢éå½ä»¤åå»ºå¢éæå¯å¨éåã",
          teamIdLabel: "å¢é ID",
          teamIdPlaceholder: "å¢é-id",
          teamDescriptionPlaceholder: "è¿ä¸ªå¢éè´è´£ä»ä¹ï¼",
          launchClaudeTeamA11y: "åå»º Claude å¢é",
          launchClaudeTeamAction: "åå»ºå¢é",
          teammateTeamIdLabel: "éåæå±å¢é",
          teammateLabelPlaceholder: "éåæ ç­¾",
          teammateInstructionsPlaceholder: "è¿ä¸ªéååºè¯¥åä»ä¹ï¼",
          launchTeammateA11y: "å¯å¨éå",
          launchTeammateAction: "å¯å¨éå",
          typeFact: ({ value }: { value: string }) => `ç±»åï¼${value}`,
          nativeTypeFact: ({ value }: { value: string }) => `åçç±»åï¼${value}`,
          modelFact: ({ value }: { value: string }) => `æ¨¡åï¼${value}`,
          agentIdFact: ({ value }: { value: string }) => `ä»£ç IDï¼${value}`,
          durationFact: ({ value }: { value: string }) => `æ¶é¿ï¼${value}`,
          providerFact: ({ value }: { value: string }) => `æä¾åï¼${value}`,
          backendFact: ({ value }: { value: string }) => `åç«¯ï¼${value}`,
          intentFact: ({ value }: { value: string }) => `æå¾ï¼${value}`,
          errors: {
            teamIdRequired: "è¯·åè¾å¥å¢é IDã",
            memberTeamIdRequired: "è¯·åè¾å¥éåæå±å¢éç IDã",
            memberLabelRequired: "è¯·åè¾å¥éåæ ç­¾ã",
            memberInstructionsRequired: "è¯·åè¾å¥éåè¯´æã",
          },
        },
        details: {
          unavailable: "æ­¤ä»£çè½¬å½åå®¹å·²ä¸å¯ç¨ã",
        },
        kind: {
          execution_run: "æ§è¡",
          agent_team_member: "å¢éä»£ç",
          subagent_sidechain: "å­ä»£ç",
        },
        intent: {
          review: "å®¡æ¥",
          plan: "è§å",
          delegate: "å§æ´¾",
        },
      },
      actionMenu: {
        openA11y: "æå¼ä¼è¯æä½",
      },
    detailsPanel: {
      emptyHint: "ä»å³ä¾§é¢æ¿æå¼æä»¶æå·®å¼ã",
      unsupportedTab: "ä¸æ¯æçè¯¦ææ ç­¾é¡µã",
      transcriptFromOtherSession: "æ­¤å¯¹è¯è®°å½å±äºå¶ä»ä¼è¯ã",
      closeA11y: "å³é­è¯¦æ",
      openRightSidebarA11y: "æå¼å³ä¾§è¾¹æ ",
      closeRightSidebarA11y: "å³é­å³ä¾§è¾¹æ ",
      openTabA11y: ({ title }: { title: string }) => `æå¼æ ç­¾é¡µ ${title}`,
      pinTabA11y: "åºå®æ ç­¾é¡µ",
      unpinTabA11y: "åæ¶åºå®æ ç­¾é¡µ",
      pinnedTabA11y: "å·²åºå®æ ç­¾é¡µ",
      closeTabA11y: "å³é­æ ç­¾é¡µ",
      enterFocusModeA11y: "è¿å¥é¢æ¿ä¸æ³¨æ¨¡å¼",
      exitFocusModeA11y: "éåºé¢æ¿ä¸æ³¨æ¨¡å¼",
    },

    actionsDraft: {
      noInputHints: "æ­¤æä½æ²¡æè¾å¥æç¤ºã",
      validation: {
        requiredField: ({ field }: { field: string }) => `å¿é¡»å¡«å${field}ã`,
      },
    },

    planOutput: {
      title: "è®¡å",
      recommendedBackend: "æ¨èåç«¯",
      risks: "é£é©",
      milestones: "éç¨ç¢",
      adoptPlan: "éç¨è®¡å",
      sending: "æ­£å¨åéâ¦",
      failedToAdopt: "éç¨è®¡åå¤±è´¥",
      a11y: {
        adoptPlan: "éç¨è®¡å",
      },
    },

    reviewFindings: {
      title: ({ count }: { count: number }) => `å®¡æ¥åç° (${count})`,
      questionsTitle: "å®¡æ¥èé®é¢",
      assumptionsTitle: "åè®¾",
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
        untriaged: "å¾å¤ç",
        accept: "å®ç°ä¿®å¤",
        reject: "å¿½ç¥",
        defer: "ç¨åå³å®",
        needsRefinement: "è¯·æ±æ¾æ¸",
      },
      refinementPlaceholder: "éè¦æ¾æ¸ä»ä¹ï¼",
      actions: {
        applyTriage: "åºç¨å®¡æ¥æä½",
        applying: "æ­£å¨åºç¨â¦",
        askReviewer: "è¯¢é®å®¡æ¥è",
        answerQuestion: "åå¤å®¡æ¥è",
        applyAcceptedFindings: "å®ç°æéä¿®å¤",
        sendFollowUp: "åéè·è¿",
        sending: "æ­£å¨åéâ¦",
      },
      errors: {
        applyTriageFailed: "åºç¨å®¡æ¥æä½å¤±è´¥ã",
        followUpFailed: "åéå®¡æ¥è·è¿å¤±è´¥ã",
        applyAcceptedFailed: "åéæéä¿®å¤å¤±è´¥ã",
      },
    },

      pendingMessages: {
        title: "å¾åéæ¶æ¯",
        indicator: ({ count }: { count: number }) => `å¾åé (${count})`,
        badgeLabel: ({ count }: { count: number }) =>
          count > 0 ? `å¾åé (+${count})` : "å¾åé",
        deliveryStatus: {
          blocked: "å·²é»æ­¢",
          deliveryUncertain: 'æéç¶æä¸ç¡®å®',
          delivering: "æéä¸­",
          queuedInClaude: "å·²å¨ Claude ä¸­æé",
          queued: 'å·²æé',
          sending: 'æ­£å¨åéâ¦',
          sendFailed: 'æªåé',
          waitingForTurn: 'ç­å¾ä¸­',
        },
        deliveryBlockedReasons: {
          terminalComposerDraft: "ç»ç«¯è¾å¥æ¡ä¸­çèç¨¿é»æ­¢äºæé",
          runtimeConfigBlocked: "è¿è¡æ¶è®¾ç½®é»æ­¢äºæé",
          unsupportedAction: "æ­¤æ¶æ¯ä½¿ç¨äºä¸åæ¯æçæéæä½",
          providerUnavailableBeforeAcceptance: "æä¾åææ¶ä¸å¯ç¨",
          ambiguousTerminalDelivery: "æéç¶æä¸æç¡®",
          terminalHostUnreachable: "æ æ³è¿æ¥å°ç»ç«¯ä¸»æº",
          runtimeDisposedBeforeDelivery: "è¿è¡æ¶å¨æéåå·²å³é­",
          invalidPromptText: "æ¶æ¯ææ¬æ æ³æé",
          manualUserHandled: "å·²æ è®°ä¸ºå·²å¤ç",
          attemptExpiredBeforeWrite: "æéå°è¯å¨åå¥åå·²è¿æ",
          providerRejectedBeforeAcceptance: "æä¾åæç»äºè¯¥æ¶æ¯",
          steeringUnavailable: "æ æ³å¼å¯¼å½åè½®æ¬¡",
          payloadTooLarge: "æ¶æ¯è¿å¤§",
          unknown: "éè¦æ£æ¥æéç¶æ",
        },
	        empty: "æ²¡æå¾åéæ¶æ¯ã",
	        decryptFailed: "æ æ³è§£å¯è¿æ¡å¾åéæ¶æ¯ã",
	        sendFailedNotice: 'æ¶æ¯æªåéãè¯·æ£æ¥ç½ç»è¿æ¥åéè¯ã',
	        waitingForTurnNotice: ({ minutes }: { minutes: number }) =>
	            minutes > 0
	                ? `ç­å¾å½åä»»å¡å®æ Â· å·²è¿è¡ ${minutes} åé`
	                : 'ç­å¾å½åä»»å¡å®æ',
	        waitingForPredecessorNotice: 'æ­£å¨ç­å¾åä¸æ¡å¾åéæ¶æ¯',
	        waitingForRuntimeActivityNotice: 'æ­£å¨ç­å¾è¿è¡æ¶æ´»å¨ç»æ',
	        runtimeActivityUnknownNotice: 'æ­£å¨ç­å¾è¿è¡æ¶æ´»å¨ç¶æ',
	        waitingForRuntimeNotice: 'æ­£å¨ç­å¾è¿è¡æ¶éæ°è¿æ¥',
	        steerUnavailableWaitingForTurnNotice: 'ææ¶æ æ³æå¥æ¬è½® Â· ç»æååé',
	        nonSteerableNotice: "å½åè½®æ¬¡å¨æ­¤æ¬¡æ¨¡å¼åæ¢åä¸è½åæ¥åæå¥ãå®ä¼å¨ä¸ä¸è½®è¿è¡ï¼æä½¿ç¨ç«å³åéæ¥ä¸­æ­ã",
	        steerBlockedTerminalDraftNotice: 'ç­å¾ä¸­ï¼ç»ç«¯è¾å¥æ¡ä¸­çèç¨¿é»æ­¢äºæ¶æ¯éè¾¾ãè¯·å¨ç»ç«¯ä¸­æ¸é¤èç¨¿æä¸­æ­æ¬è½®ã',
	        clearTerminalComposer: {
	          action: "æ¸ç©ºè¾å¥æ¡",
	          confirmTitle: "æ¸ç©ºç»ç«¯è¾å¥æ¡ï¼",
	          confirmBody: "è¿ä¼ä¸¢å¼å½åå¨ç»ç«¯ä¸­è¾å¥ä½å°æªåéçææ¬ãä¹åéåä¸­çæ¶æ¯å¯ä»¥ç»§ç»­åéã",
	          confirmButton: "æ¸ç©ºè¾å¥æ¡",
	        },
	        actions: {
          up: "ä¸ç§»",
          down: "ä¸ç§»",
          edit: "ç¼è¾",
            viewMore: "æ¥çæ´å¤",
            viewLess: "æ¶èµ·",
          steerNow: "ç«å³æå¥",
          sendNow: "ç«å³åé",
          sendToAgentNow: "ç«å³åéç»æºè½ä½",
          sendNowInterrupt: "ç«å³åéï¼ä¸­æ­ï¼",
          interruptAndRunNow: "ä¸­æ­å¹¶ç«å³è¿è¡",
          continueWaiting: "ç»§ç»­ç­å¾",
          dismiss: "å¿½ç¥",
          sendAsNew: "ä½ä¸ºæ°æ¶æ¯åé",
          retryDelivery: "éè¯",
          retrySend: 'éè¯åé',
          markHandled: "æ è®°ä¸ºå·²å¤ç",
          requeue: "éæ°å¥é",
        },
        editPrompt: {
          title: "ç¼è¾å¾åéæ¶æ¯",
        },
        removeConfirm: {
          title: "ç§»é¤å¾åéæ¶æ¯ï¼",
          body: "è¿å°å é¤å¾åéæ¶æ¯ã",
        },
        discardConfirm: {
          title: "ä¸¢å¼å¾åéæ¶æ¯ï¼",
          body: "è¿ä¼ä¿çä¸ä»½å·²ä¸¢å¼å¯æ¬ï¼å¹¶é»æ­¢ Happier æéè¿æ¡å¾åéæ¶æ¯ã",
        },
        markHandledConfirm: {
          title: "å°å¾åéæ¶æ¯æ è®°ä¸ºå·²å¤çï¼",
          body: "ä»å½æä¾åå·²å¤çè¯¥æ¶æ¯ï¼æä½ ä¸åå¸æ Happier æéå®æ¶ä½¿ç¨ã",
        },
        dismissDeliveryConfirm: {
          title: "å¿½ç¥ç»æä¸ç¡®å®çæéï¼",
          body: "è¿ä¼å½æ¡£åæ¶æ¯ï¼ä¸ä¼åæ¬¡åéãå¦ææä¾åä¹åç¡®è®¤å·²æéï¼Happier ä»å¯å°åæ¶æ¯å å¥å¯¹è¯è®°å½ã",
        },
        sendAsNewConfirm: {
          title: "å°æ­¤æ¶æ¯ä½ä¸ºæ°æ¶æ¯åéï¼",
          body: "è¿ä¼å½æ¡£ç»æä¸ç¡®å®çæéï¼å¹¶å°æ°å¯æ¬å å¥éåãæä¾åå¯è½å·²ç»æ¶å°åæ¶æ¯ï¼å æ­¤æ¶æ¯å¯è½ä¼è¢«å¤çä¸¤æ¬¡ã",
        },
        sendConfirm: {
          title: "ç«å³åéï¼",
          interruptTitle: "ç«å³åéï¼ä¸­æ­ï¼ï¼",
          backgroundTitle: "ç«å³åéç»æºè½ä½ï¼",
          body: "è¿ä¼åæ­¢å½åè½®æ¬¡å¹¶ç«å³åéæ­¤æ¶æ¯ã",
          backgroundBody: "æºè½ä½å°ç«å³æ¶å°æ­¤æ¶æ¯ãåå°å·¥ä½å°ç»§ç»­ã",
          resumeBody: "è¿å°æ¢å¤ä¼è¯å¹¶ç«å³åéæ­¤æ¶æ¯ã",
        },
        discarded: {
          title: "å·²ä¸¢å¼æ¶æ¯",
          subtitle: "è¿äºæ¶æ¯å·²ä¸å¨éåä¸­ãæéç»æå¯è½ä¸ç¡®å®ï¼éæ°åéåè¯·æ£æ¥å¯¹è¯è®°å½ã",
          label: "å·²ä¸¢å¼",
          removeConfirm: {
            title: "ç§»é¤å·²ä¸¢å¼æ¶æ¯ï¼",
            body: "è¿å°å é¤å·²ä¸¢å¼æ¶æ¯ã",
          },
        },
        errors: {
          updateFailed: "æ´æ°å¾åéæ¶æ¯å¤±è´¥",
          deleteFailed: "å é¤å¾åéæ¶æ¯å¤±è´¥",
          discardFailed: "ä¸¢å¼å¾åéæ¶æ¯å¤±è´¥",
          sendFailed: "åéå¾åéæ¶æ¯å¤±è´¥",
          restoreFailed: "æ¢å¤å·²ä¸¢å¼æ¶æ¯å¤±è´¥",
          deleteDiscardedFailed: "å é¤å·²ä¸¢å¼æ¶æ¯å¤±è´¥",
          sendDiscardedFailed: "åéå·²ä¸¢å¼æ¶æ¯å¤±è´¥",
          reorderFailed: "éæ°æåºå¾åéæ¶æ¯å¤±è´¥",
          retryDeliveryFailed: "éè¯å¾æéæ¶æ¯å¤±è´¥",
          actionConflict: "åºç¨æä½æ¶ï¼è¿æ¡å¾å¤çæ¶æ¯çç¶æå·²åçååãè¯·æ£æ¥å¶å½åç¶æåéè¯ã",
          retrySendFailed: 'éè¯åéæ¶æ¯å¤±è´¥',
          markHandledFailed: "å°å¾æéæ¶æ¯æ è®°ä¸ºå·²å¤çå¤±è´¥",
          clearTerminalComposerFailed: "æ¸ç©ºç»ç«¯è¾å¥æ¡å¤±è´¥",
          clearTerminalComposerUnsupported: "æ­¤ä¼è¯ä¸æ¯æä» Happier æ¸ç©ºç»ç«¯è¾å¥æ¡ã",
          clearTerminalComposerUnsafe: "ç°å¨æ æ³å®å¨å°æ¸ç©ºç»ç«¯è¾å¥æ¡ã",
        },
      },
      sharing: {
        title: "å±äº«",
        directSharing: "ç´æ¥å±äº«",
        addShare: "ä¸å¥½åå±äº«",
      accessLevel: "è®¿é®çº§å«",
      shareWith: "å±äº«ç»",
      sharedWith: "å·²å±äº«ç»",
      noShares: "æªå±äº«",
      viewOnly: "ä»æ¥ç",
      viewOnlyDescription: "å¯æ¥çä¼è¯ï¼ä½æ æ³åéæ¶æ¯ã",
      viewOnlyMode: "ä»æ¥çï¼å±äº«ä¼è¯ï¼",
      noEditPermission: "æ¨å¯¹æ­¤ä¼è¯åªæåªè¯»è®¿é®æéã",
      canEdit: "å¯ç¼è¾",
      canEditDescription: "å¯åéæ¶æ¯ã",
      canManage: "å¯ç®¡ç",
      canManageDescription: "å¯ç®¡çå±äº«è®¾ç½®ã",
      manageSharingDenied: "æ¨æ²¡ææéç®¡çæ­¤ä¼è¯çå±äº«è®¾ç½®ã",
      stopSharing: "åæ­¢åäº«",
      stopSharingDescription: "æ¤éæ­¤äººçç´æ¥è®¿é®æéã",
      recipientMissingKeys: "æ­¤ç¨æ·å°æªæ³¨åå å¯å¯é¥ã",
      permissionApprovals: "æéå®¡æ¹",
      allowPermissionApprovals: "åè®¸å®¡æ¹æé",
      allowPermissionApprovalsDescription:
        "åè®¸æ­¤ç¨æ·æ¹åæéè¯·æ±ï¼å¯è½ä¼æäºå¯¹æ¨çæºå¨çè®¿é®ï¼ã",
      permissionApprovalsDisabledTitle: "æéå®¡æ¹ä¸å¯ç¨",
      permissionApprovalsDisabledPublic: "å¬å¼åäº«ä¸ºåªè¯»ï¼æ æ³æ¹åæéè¯·æ±ã",
      permissionApprovalsDisabledReadOnly: "åªè¯»è®¿é®æ æ³æ¹åæéè¯·æ±ã",
      permissionApprovalsDisabledInactive: "è¯¥ä¼è¯å¤äºéæ´»å¨ç¶æï¼æ æ³æ¹åæéè¯·æ±ã",
      permissionApprovalsDisabledNotGranted:
        "æ¥æèæªæäºæ¨æ¹åæéè¯·æ±çæéã",
      publicReadOnlyTitle: "åªè¯»ï¼å¬å¼åäº«ï¼",
      publicReadOnlyBody:
        "æ­¤ä¼è¯éè¿å¬å¼é¾æ¥å±äº«ãæ¨å¯ä»¥æ¥çåå®¹ï¼ä½æ æ³åéæ¶æ¯ææ¹åæéã",

      publicLink: "å¬å¼é¾æ¥",
      publicLinkActive: "å¬å¼é¾æ¥å·²å¯ç¨",
      publicLinkDescription: "ä»»ä½æ¥ææ­¤é¾æ¥çäººé½å¯ä»¥å¿åæ¥çä¼è¯ãå é¤æéæ°çæé¾æ¥å¯æ¤éææäººçè®¿é®æéã",
      createPublicLink: "åå»ºå¬å¼é¾æ¥",
      regeneratePublicLink: "éæ°çæå¬å¼é¾æ¥",
      deletePublicLink: "å é¤å¬å¼é¾æ¥",
      linkToken: "é¾æ¥ä»¤ç",
      tokenNotRecoverable: "ä»¤çä¸å¯ç¨",
      tokenNotRecoverableDescription:
        "åºäºå®å¨åå ï¼å¬å¼é¾æ¥ä»¤çä»¥åå¸å½¢å¼å­å¨ï¼æ æ³æ¢å¤ãè¯·éæ°çæé¾æ¥ä»¥åå»ºæ°ä»¤çã",

      expiresIn: "æææ",
      expiresOn: "å°ææ¥æ",
      days7: "7 å¤©",
      days30: "30 å¤©",
      never: "æ°¸ä¸è¿æ",

      maxUsesLabel: "æå¤§ä½¿ç¨æ¬¡æ°",
      unlimited: "æ éå¶",
      uses10: "10 æ¬¡ä½¿ç¨",
      uses50: "50 æ¬¡ä½¿ç¨",
      usageCount: "ä½¿ç¨æ¬¡æ°",
      usageCountWithMax: ({ used, max }: { used: number; max: number }) =>
        `${used}/${max} æ¬¡ä½¿ç¨`,
      usageCountUnlimited: ({ used }: { used: number }) => `${used} æ¬¡ä½¿ç¨`,

      requireConsent: "éè¦åæ",
      requireConsentDescription: "å¨è®°å½è®¿é®åè¯·æ±åæã",
      consentRequired: "éè¦åæ",
      consentDescription: "æ­¤é¾æ¥éè¦æ¨åæè®°å½æ¨ç IP å°ååç¨æ·ä»£çã",
      acceptAndView: "åæå¹¶æ¥ç",
      sharedBy: ({ name }: { name: string }) => `ç± ${name} åäº«`,

      shareNotFound: "å±äº«é¾æ¥ä¸å­å¨æå·²è¿æ",
      failedToDecrypt: "æ æ³è§£å¯ä¼è¯",
      noMessages: "ææ æ¶æ¯",
      session: "ä¼è¯",
    },
  },

  commandPalette: {
    placeholder: "è¾å¥å½ä»¤ææç´¢...",
    noCommandsFound: "æªæ¾å°å½ä»¤",
        shortcutsHelpTitle: 'é®çå¿«æ·é®',
        shortcutsHelpBody: ({ shortcuts }: { shortcuts: string }) => `å¯ç¨å¿«æ·é®:\n${shortcuts}`,
        shortcutsHelpEmpty: 'æ­¤è®¾å¤ä¸æ²¡æå¯ç¨çå¿«æ·é®ã',
        shortcutsHelpCommandPalette: 'æå¼å½ä»¤é¢æ¿',
        shortcutsHelpHelp: 'æå¼é®çå¿«æ·é®',
        shortcutsHelpNewSession: 'æ°å»ºä¼è¯',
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
      category: "å® ç©",
      wakeTitle: "å¤éå® ç©",
      wakeSubtitle: "å¨æ­¤çé¢æ¾ç¤ºä¼ä¼´ã",
      tuckTitle: "æ¶èµ·å® ç©",
      tuckSubtitle: "å¨æ­¤çé¢éèä¼ä¼´ã",
      resetPositionTitle: "éç½®å® ç©ä½ç½®",
      resetPositionSubtitle: "å°ä¼ä¼´ç§»åé»è®¤ä½ç½®ã",
      chooseTitle: "éæ©å® ç©",
      chooseSubtitle: "æå¼å® ç©è®¾ç½®ã",
      refreshCodexTitle: "å·æ° Codex å® ç©",
      refreshCodexSubtitle: "æå¼è®¾ç½®å¹¶æ£æµæ¬å° Codex å® ç©ã",
    },
  },

  commandView: {
    completedWithNoOutput: "[å½ä»¤å®æä¸æ è¾åº]",
  },

  delegation: {
    output: {
      title: "å§æ´¾",
      deliverablesTitle: "äº¤ä»ç©",
    },
  },

  modelPickerOverlay: {
    refreshModelsA11y: "å·æ°æ¨¡å",
    loadingModelsA11y: "æ­£å¨å è½½æ¨¡åâ¦",
    refreshingModelsA11y: "æ­£å¨å·æ°æ¨¡åâ¦",
    searchPlaceholder: "æç´¢æ¨¡åâ¦",
    customTitle: "èªå®ä¹â¦",
    effectiveLabel: ({ label }: { label: string }) => `çæï¼${label}`,
  },

  voiceAssistant: {
    connecting: "è¿æ¥ä¸­...",
    active: "è¯­é³å©æå·²å¯ç¨",
    connectionError: "è¿æ¥éè¯¯",
    label: "è¯­é³å©æ",
    tapToEnd: "ç¹å»ç»æ",
  },

  voiceSurface: {
    start: "å¼å§",
    stop: "åæ­¢",
    selectSessionToStart: "è¯·éæ©ä¸ä¸ªä¼è¯ä»¥å¼å§è¯­é³",
    targetSession: "ç®æ ä¼è¯",
    noTarget: "æªéæ©ä¼è¯",
    clearTarget: "æ¸é¤ç®æ ",
    errors: {
        sendFailed: "æ æ³å°ä½ çæ¶æ¯åéå°ä¼è¯ã",
        sttFailed: "æ æ³è½¬åä½ è¯´çåå®¹ãè¯·éè¯ã",
        sttTimeout: "è¯­é³è¯å«è¶æ¶ãè¯·æ£æ¥ç½ç»è¿æ¥åéè¯ã",
        sttAuthFailed: "è¯­é³è¯å«æç»äº API å¯é¥ãè¯·å¨ è®¾ç½® â è¯­é³ ä¸­æ£æ¥å¯é¥åå¶éå¶ã",
        sttRateLimited: "è¯­é³è¯å«å·²è¾¾å°éçéå¶ãè¯·ç¨ç­çå»åéè¯ã",
        missingSttBaseUrl: "è¯·å¨ è®¾ç½® â è¯­é³ ä¸­è®¾ç½®è¯­é³è¯å«æå¡å¨ URLã",
        missingSttApiKey: "è¯·å¨ è®¾ç½® â è¯­é³ ä¸­æ·»å è¯­é³è¯å« API å¯é¥ã",
        recordingStartFailed: "æ æ³å¯å¨éº¦åé£ãè¯·ç¡®è®¤æ²¡æå¶ä»åºç¨æ­£å¨ä½¿ç¨å®ã",
        recordingStopFailed: "æ æ³å®æå½é³ãè¯·éè¯ã",
        deviceSttUnavailable: "æ­¤è®¾å¤ä¸æ¯æè¯­é³è¯å«ãè¯·å¨ è®¾ç½® â è¯­é³ ä¸­éæ©å¶ä»è¯­é³è¯å«æä¾æ¹ã",
        speechPermissionDenied: "éº¦åé£æè¯­é³è¯å«æéè¢«æç»ãè¯·å¨è®¾å¤è®¾ç½®ä¸­åè®¸ã",
        deviceSttStartFailed: "æ æ³å¯å¨è¯­é³è¯å«ãè¯·éè¯ã",
        localNeuralSttUnavailable: "æ­¤çæ¬ä¸æ¯æè®¾å¤ç«¯è¯­é³è¯å«ãè¯·å¨ è®¾ç½® â è¯­é³ ä¸­éæ©å¶ä»è¯­é³è¯å«æä¾æ¹ã",
        localNeuralPackNotInstalled: "è¯·å¨ è®¾ç½® â è¯­é³ ä¸­ä¸è½½è¯­é³æ¨¡åã",
        localNeuralSttStartFailed: "æ æ³å¯å¨è®¾å¤ç«¯è¯­é³è¯å«ãè¯·éè¯ã",
        localNeuralAudioCaptureFailed: "éº¦åé£æå¤åæ­¢ãè¯·éè¯ã",
        ttsFailed: "æ æ³æ­æ¾è¯­é³åå¤ãè¯·å¨ è®¾ç½® â è¯­é³ ä¸­æ£æ¥è¯­é³åæã",
        voiceAgentRequiresFeature: ({ feature }: { feature: string }) => `æºè½ä½æ¨¡å¼éè¦å¨ è®¾ç½® â åè½ ä¸­å¼å¯â${feature}âã`,
        voiceAgentUnavailable: "æ­¤æå¡å¨ä¸æ¯æè¯­é³æºè½ä½ã",
        generic: "è¯­é³åºç°é®é¢ã",
    },
    a11y: {
      teleport: "ä¼ éè¯­é³ä»£ç",
      toggleActivity: "åæ¢è¯­é³æ´»å¨",
      clearActivity: "æ¸é¤è¯­é³æ´»å¨",
      bargeIn: "ææ­",
      cancelTurn: "åæ¶åå¤",
    },
  },

  voiceActivity: {
    title: "è¯­é³æ´»å¨",
    empty: "ææ è¯­é³æ´»å¨ã",
    clear: "æ¸é¤",
    format: {
      voiceAgent: "è¯­é³ä»£ç",
      you: "ä½ ",
      assistant: "å©æ",
      assistantStreaming: "å©æâ¦",
      action: "æä½",
      error: "éè¯¯",
      status: "ç¶æ",
      started: "å·²å¼å§",
      stopped: "å·²åæ­¢",
      errorFallback: "éè¯¯",
      eventFallback: "äºä»¶",
    },
  },

  devVoiceQa: {
    menuTitle: "è¯­é³ QA æµè¯å°",
    menuSubtitle: "ä½¿ç¨ææ¬æç¤ºé©±å¨çå®è¯­é³ä»£ç",
    title: "è¯­é³ QA æµè¯å°",
    subtitle: "å¯å¨å·²éç½®çè¯­é³è¿è¡æ¶ï¼å¹¶å¨ä¸ä½¿ç¨éº¦åé£çæåµä¸åéæç¤ºã",
    instructions: "ä½¿ç¨æ­¤çé¢éè¿ç¡®å®æ§çææ¬æç¤ºæ¥æµè¯çå®çæ¬å°è¯­é³ä»£çæ ElevenLabs ä¼è¯ãå°ä¼è¯ ID çç©ºå³å¯ä½¿ç¨å½åè¯­é³ç®æ æå¨å±è¯­é³ä»£çä¼è¯ã",
    configurationTitle: "éç½®",
    configuredProvider: "å·²éç½®çæä¾æ¹",
    qaProvider: "å½å QA æä¾æ¹",
    qaStatus: "QA ç¶æ",
    targetSession: "å½åç®æ ä¼è¯",
    runtimeSession: "å½åè¿è¡æ¶ä¼è¯",
    inputsTitle: "è¾å¥",
    sessionIdLabel: "ä¼è¯ ID è¦ç",
    sessionIdPlaceholder: "çç©ºä»¥ä½¿ç¨å½åè¯­é³ç®æ ",
    initialContextLabel: "åå§ä¸ä¸æ",
    initialContextPlaceholder: "QA ä¼è¯å¯å¨æ¶åéçå¯éä¸ä¸æ",
    promptLabel: "æç¤º",
    promptPlaceholder: "è¾å¥ä½ æ³åéç»è¯­é³ä»£ççææ¬",
    contextUpdateLabel: "ä¸ä¸ææ´æ°",
    contextUpdatePlaceholder: "å¯éçåç»­ä¸ä¸ææ´æ°",
    actionsTitle: "æä½",
    sendContext: "åéä¸ä¸æ",
    usesCurrentProvider: "æ­¤æµè¯å°å§ç»ä½¿ç¨ä½ å½åçè¯­é³è®¾ç½®åçå®çè¿è¡æ¶éæã",
    localModeHint: "æ¬å° QA éè¦å° Local voice çå¯¹è¯æ¨¡å¼è®¾ç½®ä¸º Agentã",
    elevenLabsHint: "ElevenLabs QA éè¦åéç½® ElevenLabs æä¾æ¹ï¼å¹¶ä¸å®æ¶ä¼è¯è½å¤æåè¿æ¥ã",
    transcriptTitle: "QA è½¬å½",
    transcriptEmpty: "ææ  QA è½¬å½ã",
    activityTitle: "è¯­é³æ´»å¨",
    activityEmpty: "å½å QA ä¼è¯å°æªæè·å°è¯­é³æ´»å¨ã",
  },

  server: {
    // Used by Server Configuration screen (app/(app)/server.tsx)
    serverConfiguration: "Relay è®¾ç½®",
    enterServerUrl: "è¯·è¾å¥ Relay URL",
    notValidHappyServer: "ä¸æ¯ææç Happier Relay",
    changeServer: "æ´æ¹ Relay",
    continueWithServer: "ç»§ç»­ä½¿ç¨æ­¤ Relayï¼",
    resetToDefault: "éç½®ä¸ºé»è®¤",
    resetServerDefault: "éç½® Relay ä¸ºé»è®¤å¼ï¼",
    validating: "éªè¯ä¸­...",
    validatingServer: "æ­£å¨éªè¯ Relay...",
    serverReturnedError: "Relay è¿åéè¯¯",
    failedToConnectToServer: "è¿æ¥ Relay å¤±è´¥",
    currentlyUsingCustomServer: "å½åä½¿ç¨èªå®ä¹ Relay",
    customServerUrlLabel: "èªå®ä¹ Relay URL",
    advancedFeatureFooter:
      "è¿æ¯ä¸ä¸ªé«çº§åè½ãåªæå¨æ¨ç¥éèªå·±å¨åä»ä¹æ¶ææ´æ¹ Relayãæ´æ¹ Relay åæ¨éè¦éæ°ç»å½ã",
    useThisServer: "ä½¿ç¨æ­¤ Relay",
    autoConfigHint:
      "å¦ææ¨èªè¡æç®¡ï¼è¯·åéç½® Relayï¼ç¶åç»å½ï¼æåå»ºè´¦æ·ï¼ï¼åè¿æ¥æ¨çç»ç«¯ã",
    renameServer: "éå½å Relay",
    renameServerPrompt: "è¯·è¾å¥æ­¤ Relay çæ°åç§°ã",
    renameServerGroup: "éå½å Relay ç»",
    renameServerGroupPrompt: "è¯·è¾å¥æ­¤ Relay ç»çæ°åç§°ã",
    serverNamePlaceholder: "Relay åç§°",
    cannotRenameCloud: "æ æ³éå½åäº Relayã",
    removeServer: "ç§»é¤ Relay",
    removeServerConfirm: ({ name }: { name: string }) =>
      `ä»å·²ä¿å­ç Relay ä¸­ç§»é¤â${name}âï¼`,
    removeServerDisconnectsThisComputer: ({ name }: { name: string }) => `è¿å°çµèä¹ä¼ä¸â${name}âæ­å¼è¿æ¥ï¼è¿éä¸ºå®è¿è¡çæºè½ä½ä¼è¯é½ä¼åæ­¢ã`,
    removeServerMayDisconnectThisComputer: ({ name }: { name: string }) => `å¦æè¿å°çµèè¿æ¥çâ${name}âï¼å®ä¹ä¼æ­å¼è¿æ¥ï¼è¿éä¸ºå®è¿è¡çæºè½ä½ä¼è¯é½ä¼åæ­¢ã`,
    removeServerEndsSessions: ({ count }: { count: number }) => `è¿éç°å¨æ ${count} ä¸ªæºè½ä½ä¼è¯æ­£å¨è¿è¡ã`,
    removeServerKeepsUserService: ({ name }: { name: string }) => `è¿å°çµèä¸ºâ${name}âè®¾ç½®çåå°æå¡æ¯å¨ Happier ä¹å¤è®¾ç½®çï¼æä»¥ä¿æä¸åã`,
    removeServerDisconnectFailed: 'è¿å°çµèæ æ³ä¸è¿ä¸ªä¸­ç»§æ­å¼è¿æ¥ï¼æä»¥ä¿çäºè¿ä¸ªä¸­ç»§ãè¯·åè¯ä¸æ¬¡ã',
    removeServerAnywayTitle: 'ä»è¦ç§»é¤åï¼',
    removeServerAnywayBody: ({ name }: { name: string }) => `æ æ³æ£æ¥è¿å°çµèçåå°æå¡ï¼æä»¥ç§»é¤åï¼â${name}âçæå¡å¯è½ä»ä¼å¨è¿éè¿è¡ãä½ ä¹åå¯ä»¥ç¨ Happier CLI ç§»é¤å®ã`,
    removeServerAnywayConfirm: 'ä»è¦ç§»é¤',
    removeServerGroup: "ç§»é¤ Relay ç»",
    removeServerGroupConfirm: ({ name }: { name: string }) =>
      `ä»å·²ä¿å­ç Relay ç»ä¸­ç§»é¤â${name}âï¼`,
    cannotRemoveCloud: "æ æ³ç§»é¤äº Relayã",
    signOutThisServer: "åæ¶ä»æ­¤ Relay éåºç»å½ï¼",
    signOutThisServerPrompt:
      "å¨æ­¤è®¾å¤ä¸æ¾å°äºæ­¤ Relay çå·²ä¿å­å­æ®ã",
    savedServersTitle: "å·²ä¿å­ç Relay",
    signedIn: "å·²ç»å½",
    signedOut: "æªç»å½",
    authStatusUnknown: "è®¤è¯ç¶ææªç¥",
    switchToServer: "åæ¢å°æ­¤ Relay",
    active: "å½å",
    default: "é»è®¤",
    addServerTitle: "æ·»å  Relay",
    switchForThisTab: "ä»ä¸ºæ­¤æ ç­¾é¡µåæ¢",
    makeDefaultOnDevice: "è®¾ä¸ºæ­¤è®¾å¤é»è®¤",
    serverNameLabel: "Relay åç§°",
    addAndUse: "æ·»å å¹¶ä½¿ç¨",
    addTargetsTitle: "æ·»å ",
    addServerSubtitle: "æ·»å æ° Relay å¹¶åæ¢å°å®",
    notificationAddServerHint: "æ­¤ Relay å°æªå¨æ­¤è®¾å¤ä¸ä¿å­ãè¯·å¨ä¸æ¹æ·»å ä»¥ç»§ç»­ã",
    serverCount: ({ count }: { count: number }) => `${count} ä¸ª Relay`,
    useCanonicalServerUrlTitle: "ä½¿ç¨ Relay çè§è URLï¼",
    useCanonicalServerUrlBody:
      "è¯¥ Relay æä¾äºä¸ä¸ªåºå¯å¨å¶ä»è®¾å¤ä¸ä½¿ç¨çè§è URLãè¦ç¨å®æ¿ä»£ä½ è¾å¥çé£ä¸ªåï¼",
    insecureHttpUrlTitle: "ä¸å®å¨ç Relay URL",
    insecureHttpUrlBody:
      "æ­¤ URL ä½¿ç¨ http://ï¼å¯è½æ æ³å¨ææºæå±åç½å¤æ­£å¸¸å·¥ä½ãå»ºè®®å°½éä½¿ç¨ HTTPSãä»è¦ç»§ç»­åï¼",
    signedOutSwitchConfirmTitle: "æªè¿æ¥",
    signedOutSwitchConfirmBody:
      "åæ¢å°æ­¤ Relay å¹¶è¿åä¸»é¡µï¼ä»¥ä¾¿ç»å½æåå»ºè´¦æ·ï¼",
    addServerGroupTitle: "æ·»å  Relay ç»",
    addServerGroupSubtitle: "åå»ºå¯å¤ç¨ç Relay ç»",
    serverGroupNameLabel: "ç»åç§°",
    serverGroupNamePlaceholder: "æç Relay ç»",
    serverGroupServersLabel: "Relay",
    saveServerGroup: "ä¿å­ç»",
    serverGroupMustHaveServer: "Relay ç»è³å°éè¦åå«ä¸ä¸ª Relayã",
    relayDrift: {
        bannerDifferentRelayTitle: 'ä½ çåå°æå¡å·²è¿æ¥å°å¶ä» Relay',
        bannerNeedsAuthTitle: 'ä½ çåå°æå¡éè¦ç»å½å°æ­¤ Relay',
        bannerNeedsAuthDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `The app is using ${activeRelayUrl}, but the background service still needs approval or sign-in.`,
        bannerAccountMismatchTitle: 'ä½ çåå°æå¡ç»å½çæ¯å¦ä¸ä¸ªè´¦å·',
        bannerAccountMismatchDescription: ({ relay, account, appAccount }: { relay: string; account: string; appAccount: string }) => `è¿å°çµèä»¥ ${account} èé ${appAccount} çèº«ä»½è¿æ¥å° ${relay}ã`,
        bannerNotConfiguredTitle: 'ä½ çåå°æå¡å°æªè¿æ¥å°æ­¤ Relay',
        bannerNotConfiguredDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `The app is using ${activeRelayUrl}, but this computer has not finished connecting the background service.`,
        bannerNotInstalledTitle: 'ä½ çåå°æå¡å°æªä¸ºæ­¤ Relay å®è£',
        bannerNotInstalledDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `The app is using ${activeRelayUrl}, but this computer still needs to install the background service for it.`,
        bannerNotRunningTitle: 'ä½ çåå°æå¡å·²å®è£ä½æªè¿è¡',
        bannerNotRunningDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `The app is using ${activeRelayUrl}, but the background service is stopped and needs to be started again.`,
        repairAction: 'å°åå°æå¡è¿æ¥å°æ­¤ Relay',
        connectHereAction: 'å°è¿å°çµèè¿æ¥å°è¿é',
        connectedElsewhere: ({ relay }: { relay: string }) => `è¿å°çµèå·²è¿æ¥å° ${relay}ã`,
        connectedElsewhereAs: ({ relay, account }: { relay: string; account: string }) => `è¿å°çµèä»¥ ${account} çèº«ä»½è¿æ¥å° ${relay}ã`,
        serviceConnectedElsewhere: ({ relay }: { relay: string }) => `åå°æå¡å·²è¿æ¥å° ${relay}ã`,
        progressTitle: 'æ­£å¨å°åå°æå¡è¿æ¥å°æ­¤ Relay',
        progressStepPrepare: 'åå¤åå°æå¡',
        progressStepAuthenticate: 'å®æç»å½åææ',
        statusUnknown: 'æªç¥',
    },
    retention: {
        title: "æ°æ®ä¿çç­ç¥",
        summary: "æè¦",
        keepForever: "ä¸èªå¨å é¤",
        automaticDeletionEnabled: "å·²å¯ç¨èªå¨å é¤",
        detailsUnavailable: "å·²å¯ç¨èªå¨å é¤ï¼ä½æ­¤å®¢æ·ç«¯æ æ³æ¾ç¤ºææçæçä¿çç­ç¥",
        singlePolicySummary: ({ domain, policy }: { domain: string; policy: string }) => `${domain}ï¼${policy}`,
        relayCleanupSummary: ({ policies }: { policies: string }) => `æ­¤ Relay ä¼æ¸ç${policies}ã`,
        relayCleanupAfterDays: ({ domain, count }: { domain: string; count: number }) => `${domain}ï¼${count} å¤©åï¼`,
        relayCleanupInactiveSessionsAfterDays: ({ count }: { count: number }) => `éæ´»è·ä¼è¯ï¼${count} å¤©åï¼`,
        deleteInactiveSessionsDays: ({ count }: { count: number }) => `å¨ ${count} ${plural({ count, singular: 'å¤©', plural: 'å¤©' })}åå é¤éæ´»è·ä¼è¯ã`,
        deleteOlderThanDays: ({ count }: { count: number }) => `å¨ ${count} ${plural({ count, singular: 'å¤©', plural: 'å¤©' })}åå é¤æ°æ®ã`,
        sessionNotice: ({ count }: { count: number }) => `æ­¤ Relay ä¼å¨ä¼è¯éæ´»è· ${count} ${plural({ count, singular: 'å¤©', plural: 'å¤©' })}åèªå¨å é¤ã`,
        sessions: "ä¼è¯",
        sessionMessages: "ä¼è¯è®°å½",
        sidechainMessages: "å­ä»£çè®°å½",
        accountChanges: "è´¦æ·åæ´",
        voiceSessionLeases: "è¯­é³ä¼è¯ç§çº¦",
        feedItems: "å¨ææ¡ç®",
        sessionShareAccessLogs: "ä¼è¯å±äº«è®¿é®æ¥å¿",
        publicShareAccessLogs: "å¬å¼å±äº«è®¿é®æ¥å¿",
        terminalAuthRequests: "ç»ç«¯è®¤è¯è¯·æ±",
        accountAuthRequests: "è´¦æ·è®¤è¯è¯·æ±",
        authPairingSessions: "è®¤è¯éå¯¹ä¼è¯",
        repeatKeys: "éå¤é®",
        globalLocks: "å¨å±é",
        automationRuns: "èªå¨åè¿è¡",
        automationRunEvents: "èªå¨åè¿è¡äºä»¶",
    },
    multiServerView: {
      title: "å¤ Relay å¹¶è¡è§å¾",
      footer: "éæ©æ¯å¦å°å¤ä¸ª Relay åå¹¶å°ä¸ä¸ªä¼è¯åè¡¨ä¸­æ¾ç¤ºã",
      enableTitle: "å¯ç¨å¹¶è¡è§å¾",
      enableSubtitle: "å°æé Relay çä¼è¯åå¹¶æ¾ç¤º",
      presentationTitle: "å±ç¤ºæ¨¡å¼",
      presentation: {
        flatWithBadges: "æå¹³åè¡¨ï¼å¸¦ Relay å¾½æ ï¼",
        groupedByServer: "æ Relay åç»",
      },
    },
  },

  sessionTags: {
    searchOrAddPlaceholder: "æç´¢ææ·»å æ ç­¾",
    editTagsLabel: "ç¼è¾æ ç­¾",
    noTagsFound: "æªæ¾å°æ ç­¾",
    newTagItem: "æ°å»ºæ ç­¾â¦",
    newTagTitle: "æ°å»ºæ ç­¾",
    newTagMessage: "è¯·è¾å¥æ°æ ç­¾åç§°ã",
    newTagConfirm: "æ·»å ",
  },

  sessionDrafts: {
    sectionTitle: 'èç¨¿', badge: 'èç¨¿', untitled: 'æªå½åèç¨¿', continueEditing: 'ç»§ç»­ç¼è¾', startAnother: 'å¼å§å¦ä¸ä»½', startedOpen: "ä¼è¯å·²å¯å¨ Â· æå¼",
    status: { offline: 'ç¦»çº¿', syncing: 'åæ­¥ä¸­', conflict: 'å²çª', machineUnavailable: 'æºå¨ä¸å¯ç¨', attachmentNeedsAttention: 'éä»¶éè¦å¤ç', starting: 'æ­£å¨å¯å¨', startFailed: 'æ æ³å¯å¨' },
    error: { title: 'èç¨¿éè¯¯', storageDescription: 'æ æ³å¨æ­¤è®¾å¤ä¸ä¿å­æ­¤èç¨¿ãç¦»å¼åè¯·å°ææ¬å¤å¶å°å®å¨çä½ç½®ï¼ä¸æ¬¡ç¼è¾æ¶ä¼éæ°å°è¯ä¿å­ã', encryptionDescription: "æ­¤è®¾å¤æ æ³åæ­¥èç¨¿ã", showDetailsHint: 'æ¾ç¤ºæ­¤èç¨¿åºéçåå ' },
    new: { action: 'æ°å»ºèç¨¿' }, delete: { action: 'å é¤èç¨¿', confirmTitle: 'å é¤èç¨¿ï¼', confirmDescription: 'æ­¤èç¨¿å°ä»ä½ çè®¾å¤ä¸­ç§»é¤ã' },
    conflict: { title: 'èç¨¿å²çª', description: 'æ­¤å­æ®µå·²å¨å¦ä¸å°è®¾å¤ä¸æ´æ¹ã', mine: 'æ­¤è®¾å¤', synced: 'å·²åæ­¥', useSynced: 'ä½¿ç¨åæ­¥çæ¬', keepDevice: 'ä¿çè®¾å¤çæ¬', copyMine: 'å¤å¶æççæ¬', copied: 'å·²å¤å¶', copyFailed: 'æ æ³å¤å¶', field: { text: 'ææ¬', mentions: 'æå', attachments: 'éä»¶', recipient: 'æ¥æ¶è', agentContinuation: 'ä»£çå»¶ç»­', executionRunDelivery: 'è¿è¡äº¤ä»' } },
  },
  sessionsList: {
    serverHeader: ({ server }: { server: string }) => `æå¡å¨ï¼${server}`,
    storagePersistedTab: "Happier",
    storageDirectTab: "ç´è¿",
    renameWorkspace: 'éå½åå·¥ä½åº',
    renameWorkspacePromptTitle: 'éå½åå·¥ä½åº',
    renameWorkspacePromptPlaceholder: 'è¾å¥åç§°...',
    resetWorkspaceName: 'éç½®åç§°',
    viewOptions: 'è§å¾éé¡¹',
    searchSessions: 'æç´¢ä¼è¯',
    searchSessionsPlaceholder: 'æç´¢ä¼è¯...',
    filterByTags: 'ææ ç­¾ç­é',
    folders: 'æä»¶å¤¹',
    addFolder: 'æ·»å æä»¶å¤¹',
    addFolderPromptTitle: 'æ·»å æä»¶å¤¹',
    addSubfolder: 'æ·»å å­æä»¶å¤¹',
    addSubfolderPromptTitle: 'æ·»å å­æä»¶å¤¹',
    folderNamePlaceholder: 'æä»¶å¤¹åç§°',
    renameFolder: 'éå½åæä»¶å¤¹',
    renameFolderPromptTitle: 'éå½åæä»¶å¤¹',
    moveFolder: 'ç§»å¨æä»¶å¤¹',
    deleteFolder: 'å é¤æä»¶å¤¹',
    deleteFolderPromptTitle: 'å é¤æä»¶å¤¹',
    deleteFolderPromptDescription: 'æ­¤æä»¶å¤¹ä¸­çä¼è¯å°ä¿çå¨å·¥ä½åºä¸­ã',
    newSessionInFolder: 'å¨æä»¶å¤¹ä¸­æ°å»ºä¼è¯',
    clearFolderFocus: 'æ¸é¤æä»¶å¤¹ç¦ç¹',
    folderVisibility: 'æä»¶å¤¹å¯è§æ§',
    folderViewTree: 'æä»¶å¤¹è§å¾',
    folderViewOff: 'éèæä»¶å¤¹',
    folderSortMode: 'æä»¶å¤¹é¡ºåº',
    folderSortFoldersFirst: 'æä»¶å¤¹ä¼å',
    folderSortFoldersFirstDescription: 'å¨æ¯ä¸ªåç»ä¸­åæ¾ç¤ºæä»¶å¤¹ï¼åæ¾ç¤ºä¼è¯ã',
    folderSortMixed: 'ä¸ä¼è¯æ··æ',
    folderSortMixedDescription: 'ä¿çæä»¶å¤¹åä¼è¯çèªå®ä¹é¡ºåºã',
    folderSortMixedDisabledInDateMode: 'æ··åæä»¶å¤¹é¡ºåºä»å¨èªå®ä¹é¡ºåºä¸­å¯ç¨ã',
    filters: 'ç­éå¨',
    moveToFolder: 'ç§»å¨å°æä»¶å¤¹',
    moveToWorkspaceRoot: 'å·¥ä½åºæ ¹ç®å½',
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
        dragA11yBlockedDateOrderingMode: 'ä¼è¯é¡ºåºç±å½åæ¥ææåºæ§å¶ã',
        selectionSelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionA11ySelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionCheckboxA11yLabel: 'éæ©ä¼è¯',
        selectionSelectAction: 'éæ©',
        selectionSelectAllVisible: 'å¨é',
        selectionSelectAllVisibleA11yLabel: 'éæ©ææå¯è§ä¼è¯',
        selectionAddTags: 'æ·»å æ ç­¾',
        selectionRemoveTags: 'ç§»é¤æ ç­¾',
        selectionSetTags: 'è®¾ç½®æ ç­¾',
        selectionKeepInAttention: 'ä¿çå¨éè¦æ³¨æ',
        selectionRemoveFromAttention: 'ä»éè¦æ³¨æä¸­ç§»é¤',
        selectionAddTagsPromptTitle: 'æ·»å æ ç­¾',
        selectionRemoveTagsPromptTitle: 'ç§»é¤æ ç­¾',
        selectionSetTagsPromptTitle: 'è®¾ç½®æ ç­¾',
        selectionTagsPromptMessage: 'ç¨éå·åéæ ç­¾ã',
        selectionTagsPlaceholder: 'æ ç­¾ä¸, æ ç­¾äº',
        selectionCancelA11yLabel: 'åæ¶ä¼è¯éæ©',
        selectionProgress: ({ completed, total }: { completed: number; total: number }) => `${completed} of ${total} complete`,
        selectionCancelRunningA11yLabel: 'åæ¶æéä¼è¯æä½',
        selectionResult: ({ succeeded, failed, skipped }: { succeeded: number; failed: number; skipped: number }) => `${succeeded} succeeded, ${failed} failed, ${skipped} skipped`,
        selectionDismissResultA11yLabel: 'å³é­æéä¼è¯æä½ç»æ',
        selectionConfirm: ({ action, count }: { action: string; count: number }) => `${action} ${count} selected ${count === 1 ? 'session' : 'sessions'}?`,
        selectionConfirmA11yLabel: ({ action }: { action: string }) => `Confirm ${action}`,
        selectionMoveSheetSourceLabel: ({ count }: { count: number }) => `${count} selected ${count === 1 ? 'session' : 'sessions'}`,
        orderingMode: {
            title: 'ä¼è¯é¡ºåº',
            description: 'éæ©æå¨é¡ºåºæç¨³å®çåºäºæ¥æçæåºã',
            custom: 'Custom order',
            created: 'Sort by created date',
            updated: 'Sort by last activity',
        },
    attentionSectionTitle: 'éè¦æ³¨æ',
    reminders: {
      due: 'æéæ¶é´å·²å°',
      title: 'æéæ', inOneHour: '1 å°æ¶å', inThreeHours: '3 å°æ¶å',
      tomorrowMorning: 'æå¤©æ©ä¸', nextWeek: 'ä¸å¨', custom: 'éæ©æ¥æåæ¶é´â¦',
      customTitle: 'éæ©æ¥æåæ¶é´', customMessage: 'è¾å¥æ¬å°æ¥æåæ¶é´',
      customPlaceholder: '2026-09-08 09:00', futureTimeRequired: 'è¯·éæ©æªæ¥çæ¶é´ã',
      dateLabel: 'æ¥æ', timeLabel: 'æ¶é´', addToPresets: 'æ·»å å°é¢è®¾',
      datePlaceholder: 'å¹´-æ-æ¥', hourLabel: 'æ¶', minuteLabel: 'å',
      setReminder: 'è®¾ç½®æé',
      remove: 'ç§»é¤æé',
      presetPreviewUnavailable: 'è¯·éæ©ææçæªæ¥æ¶é´ä»¥é¢è§é¢è®¾ã',
      managePresets: 'ç®¡çé¢è®¾', managePresetsMessage: 'éå½åãæåºæç§»é¤å·²ä¿å­çæééé¡¹ã',
      presetName: 'é¢è®¾åç§°', movePresetUp: 'ä¸ç§»é¢è®¾', movePresetDown: 'ä¸ç§»é¢è®¾',
      noPresets: 'æ²¡æå·²ä¿å­çé¢è®¾', noPresetsMessage: 'ä¸æ¬¡éæ©èªå®ä¹æéæ¶å³å¯ä¿å­ã',
    },
    appearance: {
      setColor: 'è®¾ç½®é¢è²',
      customColor: 'èªå®ä¹é¢è²â¦',
      customColorTitle: 'èªå®ä¹é¢è²',
      customColorMessage: 'éæ©ä¸ä¸ªè²è°ï¼æè¾å¥åå­è¿å¶å¼ã',
      invalidColor: 'è¯·ä½¿ç¨åå­è¿å¶å¼ï¼ä¾å¦ #3A7BD5ã',
      removeColor: 'ç§»é¤é¢è²',
      inheritedFromProject: 'æ¥èªé¡¹ç®',
      customColorLabel: ({ hex }: { hex: string }) => `èªå®ä¹é¢è² ${hex}`,
      colors: { blue: 'èè²', green: 'ç»¿è²', orange: 'æ©è²', yellow: 'é»è²', red: 'çº¢è²', indigo: 'éè', purple: 'ç´«è²' },
    },
    workingSectionTitle: 'æ­£å¨å·¥ä½',
    hideInactiveSessions: 'éèéæ´»å¨ä¼è¯',
    showInactiveSessions: 'æ¾ç¤ºéæ´»å¨ä¼è¯',
  },

  directSessions: {
    browseTitle: "æµè§æä¾æ¹ä¼è¯",
    browseOpenExisting: "æµè§æä¾æ¹ä¼è¯",
    browseActionSubtitle: "éæ©ä¸å°æºå¨ãä¸ä¸ªæä¾æ¹åä¸ä¸ªä¼è¯ï¼ä»¥ä¾¿å¨è¿éæå¼ã",
    browseFiltersTitle: "éæ©æ¥æº",
    browseMachines: "æºå¨",
    browseProviders: "æä¾æ¹",
    browseSources: "æ¥æº",
    browseSourceCodexUserHome: "æç Codex ä¸»ç®å½",
    browseSourceCodexConnectedServices: ({ service }: { service: string }) => `${service} connected services`,
    browseSourceClaudeDefault: "é»è®¤ Claude éç½®",
    browseSourceOpenCodeDefault: "é»è®¤ OpenCode æå¡å¨",
    browseSourceAcpAgentSessions: 'ä»£çä¼è¯',
    browseSourcePiDefault: "é»è®¤ Pi ä»£çç®å½",
    browseCandidates: "å¯ç¨ä¼è¯",
    browseNoMachines: "å°æ å¯ç¨äºç´è¿ä¼è¯çæºå¨ã",
    browseNoCandidates: "æªæ¾å°æ­¤æºå¨åæä¾æ¹å¯¹åºçä¼è¯ã",
    browseActivityRunning: "è¿è¡ä¸­",
        browseActivityRunningNow: "æ­£å¨è¿è¡",
    browseActivityRecent: "æè¿æ´»è·",
    browseActivityIdle: "ç©ºé²",
    browseActivityUnknown: "æªç¥",
        browseSearchPlaceholder: "æç´¢ä¼è¯â¦",
        browseNoSearchResults: "å½åæ²¡æä¼è¯å¹éæ­¤æç´¢ã",
    browseLoadMore: "å è½½æ´å¤ä¼è¯",
    browseFailedToLoad: "å è½½æä¾æ¹ä¼è¯å¤±è´¥ã",
    browseLinkFailed: "å³èæéæä¾æ¹ä¼è¯å¤±è´¥ã",
    deleteCandidateActionsAccessibilityLabel: ({ title }: { title: string }) => `${title} çæ´å¤æä½`,
    deleteCandidateConfirmTitle: "å é¤æä¾æ¹ä¼è¯ï¼",
    deleteCandidateConfirmMessage: ({ title, provider }: { title: string; provider: string }) => `è¦ä» ${provider} å é¤â${title}âåï¼æ­¤æä½æ æ³æ¤éã`,
    deleteCandidateFailed: "æ æ³å é¤æä¾æ¹ä¼è¯ã",
  },

    workspacePresentation: {
        checkoutKinds: {
            primary: 'ä¸» checkout',
            git_worktree: 'Git å·¥ä½æ ',
        },
    },
    sourceControlWorkspace: {
        createTitle: 'åå»ºå·²é¾æ¥å·¥ä½åº',
        createSubtitle: 'å°æ­¤ checkout æ·»å å°å·²é¾æ¥å·¥ä½åºå¹¶æå¼å¶è®¾ç½®ã',
        otherCheckoutsTitle: 'å¶ä»æ£åº',
        unlinkedWorktreesTitle: 'æªé¾æ¥ç worktree',
        createSessionInWorktreeTitle: 'å¨æ­¤åå»ºä¼è¯',
        adoptWorktreeTitle: 'å° worktree æ·»å å°å·¥ä½åº',
    },

	  sessionInfo: {
	    // Used by Session Info screen (app/(app)/session/[id]/info.tsx)
	    title: "ä¼è¯ä¿¡æ¯",
	    killSession: "ç»æ­¢ä¼è¯",
    killSessionConfirm: "æ¨ç¡®å®è¦ç»æ­¢æ­¤ä¼è¯åï¼",
    stopSession: "åæ­¢ä¼è¯",
    stopSessionConfirm: "æ¨ç¡®å®è¦åæ­¢æ­¤ä¼è¯åï¼",
    stopSessionControlUnavailable: "Happier æ æ³è¿æ¥ä¼è¯æ§å¶ãè¯·ç¡®è®¤ä¼è¯æå¨æºå¨åå®æ¤è¿ç¨å¨çº¿ï¼ç¶åéè¯ã",
    archiveSession: "å½æ¡£ä¼è¯",
    archiveSessionConfirm: "æ¨ç¡®å®è¦å½æ¡£æ­¤ä¼è¯åï¼",
    workspaceTitle: "å·¥ä½åº",
    workspaceLabel: "å·¥ä½åº",
    linkWorkspaceTitle: "é¾æ¥æ­¤å·¥ä½åº",
    linkWorkspaceSubtitle: "æ ¹æ®æ­¤ä¼è¯è·¯å¾åå»ºä¸ä¸ªå·²é¾æ¥å·¥ä½åºå¹¶æå¼å¶è®¾ç½®ã",
    openWorkspaceTitle: "æå¼å·¥ä½åº",
    openWorkspaceSubtitle: "æå¼å·²é¾æ¥å·¥ä½åºçè¯¦ç»ä¿¡æ¯åè®¾ç½®ã",
    createWorktreeTitle: "åå»º worktree",
    createWorktreeSubtitle: "å¯å¨ä¸ä¸ªæ°ä¼è¯ï¼å¨æ­¤å·²é¾æ¥å·¥ä½åºä¸­åå»º Git worktreeã",
    locationLabel: "ä½ç½®",
    checkoutLabel: "æ£åº",
    happySessionIdCopied: "Happier ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    failedToCopySessionId: "å¤å¶ Happier ä¼è¯ ID å¤±è´¥",
    happySessionId: "Happier ä¼è¯ ID",
    claudeCodeSessionId: "Claude Code ä¼è¯ ID",
    claudeCodeSessionIdCopied: "Claude Code ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    aiProfile: "AI éç½®æä»¶",
    aiProvider: "AI æä¾å",
    failedToCopyClaudeCodeSessionId: "å¤å¶ Claude Code ä¼è¯ ID å¤±è´¥",
    codexSessionId: "Codex ä¼è¯ ID",
    codexSessionIdCopied: "Codex ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    failedToCopyCodexSessionId: "å¤å¶ Codex ä¼è¯ ID å¤±è´¥",
    opencodeSessionId: "OpenCode ä¼è¯ ID",
    opencodeSessionIdCopied: "OpenCode ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    geminiSessionId: "Gemini ä¼è¯ ID",
    geminiSessionIdCopied: "Gemini ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    auggieSessionId: "Auggie ä¼è¯ ID",
    auggieSessionIdCopied: "Auggie ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    qwenSessionId: "Qwen Code ä¼è¯ ID",
    qwenSessionIdCopied: "Qwen Code ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    kimiSessionId: "Kimi ä¼è¯ ID",
    kimiSessionIdCopied: "Kimi ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    kiloSessionId: "Kilo ä¼è¯ ID",
    kiloSessionIdCopied: "Kilo ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    kiroSessionId: "Kiro ä¼è¯ ID",
    kiroSessionIdCopied: "Kiro ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    devinSessionId: "Devin ä¼è¯ ID",
    devinSessionIdCopied: "Devin ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    agySessionId: "Agy ä¼è¯ ID",
    agySessionIdCopied: "Agy ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    fxSessionId: "FX ä¼è¯ ID",
    fxSessionIdCopied: "FX ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    droidSessionId: "Factory Droid ä¼è¯ ID",
    codebuddySessionId: "CodeBuddy ä¼è¯ ID",
    droidSessionIdCopied: "Factory Droid ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    codebuddySessionIdCopied: "CodeBuddy ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    customAcpSessionId: "èªå®ä¹ ACP ä¼è¯ ID",
    grokSessionId: "Grok ä¼è¯ ID",
    grokSessionIdCopied: "Grok ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    customAcpSessionIdCopied: "èªå®ä¹ ACP ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    piSessionId: "Pi ä¼è¯ ID",
    piSessionIdCopied: "Pi ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    copilotSessionId: "Copilot ä¼è¯ ID",
    copilotSessionIdCopied: "Copilot ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    cursorSessionId: "Cursor ä¼è¯ ID",
    cursorSessionIdCopied: "Cursor ä¼è¯ ID å·²å¤å¶å°åªè´´æ¿",
    metadataCopied: "åæ°æ®å·²å¤å¶å°åªè´´æ¿",
    failedToCopyMetadata: "å¤å¶åæ°æ®å¤±è´¥",
    failedToKillSession: "ç»æ­¢ä¼è¯å¤±è´¥",
    failedToStopSession: "åæ­¢ä¼è¯å¤±è´¥",
    failedToArchiveSession: "å½æ¡£ä¼è¯å¤±è´¥",
    connectionStatus: "è¿æ¥ç¶æ",
    created: "åå»ºæ¶é´",
    lastUpdated: "æåæ´æ°",
    sequence: "åºå",
    quickActions: "å¿«éæä½",
    markSessionRead: "æ ä¸ºå·²è¯»",
    markSessionReadSubtitle: "æ¸é¤æ­¤ä¼è¯çæªè¯»æé",
    markSessionUnread: "æ ä¸ºæªè¯»",
    markSessionUnreadSubtitle: "å°æ­¤ä¼è¯ä¿çå¨æªè¯»åè¡¨ä¸­",
    keepInAttention: "ä¿çå¨éè¦æ³¨æ",
    keepInAttentionSubtitle: "å³ä½¿å·²è¯»ï¼ä¹ä¼çå¨è¿é",
    removeFromAttention: "ä»éè¦æ³¨æä¸­ç§»é¤",
    removeFromAttentionSubtitle: "å·²è¯»åå¯ä»¥éæ°æååè¡¨ä¸æ¹",
    executionRunsSubtitle: "æ¥çæ­¤ä¼è¯çè¿è¡",
    automationsTitle: "èªå¨å",
    automationsSubtitle: "ç®¡çæ­¤ä¼è¯çè®¡åæ¶æ¯",
    viewSessionLogTitle: "æ¥çä¼è¯æ¥å¿",
    viewSessionLogSubtitle: "æå¼æ­¤ä¼è¯çå®æ¶æ¥å¿å°¾é¨",
    pinSession: "ç½®é¡¶ä¼è¯",
        unpinSession: "åæ¶ç½®é¡¶",
        pinLimitExceeded: ({ count }: { count: number }) => `æå¤å¯ç½®é¡¶ ${count.toLocaleString()} ä¸ªä¼è¯ãè¯·åæ¶ç½®é¡¶å¦ä¸ä¸ªä¼è¯åéè¯ã`,
    copyResumeCommand: "å¤å¶æ¢å¤å½ä»¤",
    resumeCommand: ({ sessionId }: { sessionId: string }) => `happier resume ${sessionId}`,
    viewMachine: "æ¥çè®¾å¤",
    viewMachineSubtitle: "æ¥çè®¾å¤è¯¦æåä¼è¯",
    killSessionSubtitle: "ç«å³ç»æ­¢ä¼è¯",
    stopSessionSubtitle: "åæ­¢ä¼è¯è¿ç¨",
    archiveSessionSubtitle: "å°æ­¤ä¼è¯ç§»è³å·²å½æ¡£",
    archivedSessions: "å·²å½æ¡£ä¼è¯",
    inactiveAndArchivedSessions: "éæ´»è·åå·²å½æ¡£ä¼è¯",
    unarchiveSession: "åæ¶å½æ¡£ä¼è¯",
    unarchiveSessionConfirm: "æ¨ç¡®å®è¦åæ¶å½æ¡£æ­¤ä¼è¯åï¼",
    unarchiveSessionSubtitle: "å°æ­¤ä¼è¯ç§»åå°éæ´»å¨",
    failedToUnarchiveSession: "åæ¶å½æ¡£ä¼è¯å¤±è´¥",
    metadata: "åæ°æ®",
    host: "ä¸»æº",
    path: "è·¯å¾",
    operatingSystem: "æä½ç³»ç»",
    processId: "è¿ç¨ ID",
    happyHome: "Happier ä¸»ç®å½",
    attachFromTerminal: "ä»ç»ç«¯éå ",
    tmuxTarget: "tmux ç®æ ",
    tmuxFallback: "tmux åé",
    copyMetadata: "å¤å¶åæ°æ®",
    copyDebugInformation: "å¤å¶ä¿¡æ¯",
    sessionInformation: "ä¼è¯ä¿¡æ¯",
    happierSessionId: "Happier ä¼è¯ ID",
    providerSessionId: ({ provider }: { provider: string }) => `${provider} ä¼è¯ ID`,
    debugInformationCopyLabel: "ä¿¡æ¯",
    providerSessionLogs: ({ provider }: { provider: string }) => `${provider} ä¼è¯æ¥å¿`,
    agentState: "Agent ç¶æ",
    rawJsonDevMode: "åå§ JSONï¼å¼åèæ¨¡å¼ï¼",
    sessionStatus: "ä¼è¯ç¶æ",
    fullSessionObject: "å®æ´ä¼è¯å¯¹è±¡",
    controlledByUser: "ç¨æ·æ§å¶",
    pendingRequests: "å¾å¤çè¯·æ±",
    activity: "æ´»å¨",
    thinking: "æèä¸­",
    thinkingSince: "æèå¼å§æ¶é´",
    thinkingLevel: "æèçº§å«",
    peerReportFrom: ({ name }: { name: string }) => `æ¥èª${name}çæ¥å`,
    peerMessageFrom: ({ name }: { name: string }) => `æ¥èª${name}çæ¶æ¯`,
    peerUnnamedSender: "å¦ä¸ä¸ªä»£ç",
    cliVersion: "CLI çæ¬",
    cliVersionOutdated: "éè¦æ´æ° CLI",
    cliVersionOutdatedMessage: ({
      currentVersion,
      requiredVersion,
    }: {
      currentVersion: string;
      requiredVersion: string;
    }) =>
      `å·²å®è£çæ¬ ${currentVersion}ãè¯·æ´æ°å° ${requiredVersion} ææ´é«çæ¬`,
    updateCliInstructions: "è¯·è¿è¡ happier self update",
    deleteSession: "å é¤ä¼è¯",
    deleteSessionSubtitle: "æ°¸ä¹å é¤æ­¤ä¼è¯",
    deleteSessionConfirm: "æ°¸ä¹å é¤ä¼è¯ï¼",
    deleteSessionWarning:
      "æ­¤æä½æ æ³æ¤éãä¸æ­¤ä¼è¯ç¸å³çæææ¶æ¯åæ°æ®å°è¢«æ°¸ä¹å é¤ã",
    stopAndDeleteSession: "åæ­¢å¹¶å é¤",
    stopAndDeleteSessionWarning: "è¿å°åæ­¢ä¼è¯ï¼å¹¶æ°¸ä¹å é¤å¶æææ¶æ¯åæ°æ®ãæ­¤æä½æ æ³æ¤éã",
    failedToDeleteSession: "å é¤ä¼è¯å¤±è´¥",
    sessionDeleted: "ä¼è¯å é¤æå",
    manageSharing: "ç®¡çå±äº«",
    manageSharingSubtitle: "ä¸å¥½åå±äº«æ­¤ä¼è¯æåå»ºå¬å¼é¾æ¥",
    renameSession: "éå½åä¼è¯",
    renameSessionSubtitle: "æ´æ¹æ­¤ä¼è¯çæ¾ç¤ºåç§°",
    renameSessionPlaceholder: "è¾å¥ä¼è¯åç§°...",
    forkSession: "ååä¼è¯",
    forkSessionSubtitle: "ä»ææ°ä¸ä¸æåå»ºæ°ä¼è¯",
    newSessionSameSetup: "ä½¿ç¨ç¸åè®¾ç½®æ°å»ºä¼è¯",
    newSessionSameSetupSubtitle: "å¤ç¨æ­¤ä¼è¯çæºå¨ãæä»¶å¤¹ãå¼æãæ¨¡ååä¼è¯éé¡¹ã",
    failedToRenameSession: "éå½åä¼è¯å¤±è´¥",
    failedToMarkSessionRead: "å°ä¼è¯æ ä¸ºå·²è¯»å¤±è´¥",
    failedToMarkSessionUnread: "å°ä¼è¯æ ä¸ºæªè¯»å¤±è´¥",
    sessionRenamed: "ä¼è¯éå½åæå",
  },

  components: {
    emptyMainScreen: {
      // Used by SessionGettingStartedGuidance component
      readyToCode: "åå¤å¼å§ç¼ç¨ï¼",
      installCli: "å®è£ Happier CLI",
      runIt: "è¿è¡å®",
      scanQrCode: "æ«æäºç»´ç ",
      openCamera: "æå¼ç¸æº",
      runCommand: "$ happier",
    },
    emptyMessages: {
      noMessagesYet: "ææ æ¶æ¯",
      created: ({ time }: { time: string }) => `åå»ºäº ${time}`,
    },
    emptySessionsTablet: {
      noActiveSessions: "æ²¡ææ´»å¨ä¼è¯",
      startNewSessionDescription: "å¨ä»»æå·²è¿æ¥è®¾å¤ä¸å¼å§æ°çä¼è¯ã",
      startNewSessionButton: "å¼å§æ°ä¼è¯",
      openTerminalToStart: "å¨çµèä¸æå¼æ°çç»ç«¯ä»¥å¼å§ä¼è¯ã",
    },
  },

  zen: {
    title: "Zen",
    add: {
      placeholder: "éè¦åä»ä¹ï¼",
    },
    home: {
      noTasksYet: "è¿æ²¡æä»»å¡ãç¹æ + æ·»å ä¸ä¸ªã",
    },
    view: {
      workOnTask: "å¤çä»»å¡",
      clarify: "æ¾æ¸",
      delete: "å é¤",
      linkedSessions: "å·²å³èçä¼è¯",
      tapTaskTextToEdit: "ç¹å»ä»»å¡ææ¬ä»¥ç¼è¾",
    },
  },

  agentInput: {
      keepKeyboard: { label: "åéåä¿æé®çæå¼" },
      historyPosition: ({ index, total }: { index: number; total: number }) => `${index} / ${total}`,
      sendOptions: {
          title: "åééé¡¹",
          sendAndStartAnother: "åéå¹¶å¼å§å¦ä¸ä¸ª",
          sendAndOpen: "åéå¹¶æå¼ä¼è¯",
          queue: "å å¥éå",
          hint: "é¿æéæ©åéæ¹å¼",
      },
      chipPicker: {
          selectedOptionAccessibilityLabel: ({ option }: { option: string }) => `${option}ãå·²éæ©ã`,
      },
    suggestionGroups: {
      files: 'æä»¶',
      plugins: 'æä»¶',
      sessions: 'ä¼è¯',
      skills: 'æè½',
      commands: 'å½ä»¤',
    },
    nonSteerableSend: {
      title: 'æºè½ä½æ­£å¿',
      modeChangeMessage: 'æéæ¨¡å¼æ´æ¹æ æ³åºç¨å°æ­£å¨è¿è¡çååã',
      providerConfigMessage: 'æ­¤æä¾åè®¾ç½®æ´æ¹æ æ³åºç¨å°æ­£å¨è¿è¡çååã',
      specialCommandMessage: 'æ­¤å½ä»¤æ æ³å¨æ´»å¨ååä¸­æ§è¡ã',
      interruptAndSend: 'ä¸­æ­å¹¶ç«å³åé',
      applySettingAndSteer: 'åºç¨è®¾ç½®å¹¶ç«å³æå¥',
      applyNamedSettingAndSteer: ({ setting, value }: { setting: string; value: string }) => `åºç¨ ${setting} â ${value} å¹¶ç«å³æå¥`,
      steerWithoutApplying: 'ç«å³æå¥ä½ä¸åºç¨ï¼å°å¨ä¸ä¸æ¡æ¶æ¯æ¶åºç¨ï¼',
      queueForAfterTurn: 'æéç­ååç»æ',
    },
    dropToAttach: "ææ¾ä»¥éå æä»¶",
    providerUsage: {
      title: "æä¾åä½¿ç¨é",
      titleForProvider: ({ provider }: { provider: string }) => `${provider} ä½¿ç¨é`,
      activeAccount: ({ account }: { account: string }) => `è´¦å·ï¼${account}`,
      accessibilityLabel: ({ value }: { value: string }) =>
        `æä¾åä½¿ç¨éï¼${value}`,
      remaining: ({ percent }: { percent: string }) => `å©ä½ ${percent}`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `å©ä½ ${percent} Â· ${reset} åéç½®`,
      usedCount: ({ used, limit }: { used: string; limit: string }) =>
        `å·²ç¨ ${used}/${limit}`,
      duration: {
        now: "ç°å¨",
        outdated: "å·²è¿æ",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}å¤© ${hours}å°æ¶`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}å°æ¶ ${minutes}åé`,
        hours: ({ hours }: { hours: number }) => `${hours}å°æ¶`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}åé`,
      },
    },
    usageOverflow: {
      accessibilityLabel: "æ¾ç¤ºéèçä½¿ç¨éè¯¦æ",
    },
    envVars: {
      title: "ç¯å¢åé",
      titleWithCount: ({ count }: { count: number }) => `ç¯å¢åé (${count})`,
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
      title: "æéæ¨¡å¼",
      effectiveLabel: ({ label }: { label: string }) => `çæï¼${label}`,
      nativeModeOverrides: ({ mode }: { mode: string }) => `æºè½ä½æ¨¡å¼ ${mode} ä¼åäºæ­¤æéè®¾ç½®ãæ¸é¤æ¨¡å¼è¦çåå³å¯ä½¿ç¨æéè®¾ç½®ã`,
            usePermissionSetting: 'ä½¿ç¨æéè®¾ç½®',
      default: "é»è®¤",
      readOnly: "åªè¯»",
      acceptEdits: "æ¥åç¼è¾",
      safeYolo: "èªå¨",
      yolo: "YOLO",
      plan: "è®¡åæ¨¡å¼",
      bypassPermissions: "Yolo æ¨¡å¼",
      badgeAccept: "æ¥å",
      badgePlan: "è®¡å",
      badgeReadOnly: "åªè¯»",
      badgeSafeYolo: "èªå¨",
      badgeYolo: "YOLO",
      badgeAcceptAllEdits: "æ¥åææç¼è¾",
      badgeBypassAllPermissions: "ç»è¿æææé",
      badgePlanMode: "è®¡åæ¨¡å¼",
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
      customAcp: "Custom ACP",
      pi: "Pi",
      copilot: "Copilot",
      cursor: "Cursor",
      grok: "Grok",
    },
    auggieIndexingChip: {
      on: "å·²å¼å¯ç´¢å¼",
      off: "å·²å³é­ç´¢å¼",
    },
    model: {
      title: "æ¨¡å",
      useCliSettings: "ä½¿ç¨ CLI è®¾ç½®",
      configureInCli: "å¨ CLI è®¾ç½®ä¸­éç½®æ¨¡å",
      running: ({ model }: { model: string }) => `æ­£å¨è¿è¡ï¼${model}`,
      lastUsed: ({ model }: { model: string }) => `ä¸æ¬¡ä½¿ç¨ï¼${model}`,
      lastReported: ({ model }: { model: string }) => `ä¸æ¬¡æ¥åï¼${model}`,
      applyTimingNextMessage: "ä»ä½ çä¸ä¸æ¡æ¶æ¯èµ·çæ",
      applyTimingNewSession: "å¨ä½ å¼å§æ°ä¼è¯æ¶çæ",
      selectedForResume: "æ¢å¤æ­¤ä¼è¯æ¶å°ä½¿ç¨æéæ¨¡åã",
      extendedContextToggleLabel: '1M ä¸ä¸æ',
      extendedContextToggleDescription: 'ä¸ºæ­¤æ¨¡åä½¿ç¨æ©å±ç 100 ä¸ token ä¸ä¸æçªå£ã',
      extendedContextLabel: ({ model }: { model: string }) => `${model} (1M)`,
      customDescription: "ä½¿ç¨åè¡¨ä¸­æªæ¾ç¤ºçæ¨¡å idã",
      customPromptBody: "è¾å¥æ¨¡å id",
      customPlaceholder: "ä¾å¦ claude-3.5-sonnet",
    },
    codexPermissionMode: {
      title: "æéæ¨¡å¼",
      default: "CLI è®¾ç½®",
      plan: "è®¡åæ¨¡å¼",
      readOnly: "åªè¯»æ¨¡å¼",
      safeYolo: "èªå¨",
      yolo: "YOLO",
      badgePlan: "è®¡å",
      badgeReadOnly: "åªè¯»",
      badgeSafeYolo: "èªå¨",
      badgeYolo: "YOLO",
    },
    codexModel: {
      title: "CODEX æ¨¡å",
      gpt5CodexLow: "gpt-5-codex ä½",
      gpt5CodexMedium: "gpt-5-codex ä¸­",
      gpt5CodexHigh: "gpt-5-codex é«",
      gpt5Minimal: "GPT-5 æå°",
      gpt5Low: "GPT-5 ä½",
      gpt5Medium: "GPT-5 ä¸­",
      gpt5High: "GPT-5 é«",
    },
    geminiPermissionMode: {
      title: "GEMINI æéæ¨¡å¼",
      default: "é»è®¤",
      readOnly: "åªè¯»",
      safeYolo: "å®å¨ YOLO",
      yolo: "YOLO",
      badgeReadOnly: "åªè¯»",
      badgeSafeYolo: "å®å¨ YOLO",
      badgeYolo: "YOLO",
    },
    geminiModel: {
      title: "GEMINI æ¨¡å",
      gemini25Pro: {
        label: "Gemini 2.5 Pro",
        description: "æå¼ºè½å",
      },
      gemini25Flash: {
        label: "Gemini 2.5 Flash",
        description: "å¿«éä¸é«æ",
      },
      gemini25FlashLite: {
        label: "Gemini 2.5 Flash Lite",
        description: "æå¿«",
      },
    },
    context: {
      remaining: ({ percent }: { percent: number }) => `å©ä½ ${percent}%`,
      badgeLabel: "ä¸ä¸æ",
      windowTitle: "ä¸ä¸æçªå£",
      usedDetail: ({
        percent,
        used,
        total,
      }: {
        percent: string;
        used: string;
        total: string;
      }) => `${percent} â¢ å·²ä½¿ç¨ ${used}/${total} ä¸ä¸æ`,
      description: "ä¼å¨éè¦æ¶èªå¨åç¼©å¶ä¸ä¸æã",
    },
    suggestion: {
      fileLabel: "æä»¶",
      folderLabel: "æä»¶å¤¹",
    },
    mode: {
      sectionTitle: "æ¨¡å¼",
      badge: ({ name }: { name: string }) => `æ¨¡å¼ï¼${name}`,
      badgePending: ({ name }: { name: string }) => `æ¨¡å¼ï¼${name}ï¼å¾å¤çï¼`,
      refreshModesA11y: "å·æ°æ¨¡å¼",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `å¾å¤çï¼ä» ${from} åæ¢å° ${to}`,
      currentMode: ({ name }: { name: string }) => `å½åï¼${name}`,
      loadingModes: "æ­£å¨å è½½æ¨¡å¼â¦",
      refreshingModes: "æ­£å¨å·æ°æ¨¡å¼â¦",
      useDefaultModeHint: "ä½¿ç¨æ­¤ä»£ççé»è®¤æ¨¡å¼ã",
      startIn: ({ name }: { name: string }) => `å¼å§äºï¼${name}`,
      build: "æå»º",
      buildDescription: "é»è®¤è¡ä¸º",
      plan: "è®¡å",
      planDescription: "åæè",
    },
    acp: {
      modeSectionTitle: "æ¨¡å¼",
      refreshModesA11y: "å·æ°æ¨¡å¼",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `å¾å¤çï¼ä» ${from} åæ¢å° ${to}`,
      currentMode: ({ name }: { name: string }) => `å½åï¼${name}`,
      loadingModes: "æ­£å¨å è½½æ¨¡å¼â¦",
      refreshingModes: "æ­£å¨å·æ°æ¨¡å¼â¦",
      useDefaultModeHint: "ä½¿ç¨æ­¤ä»£ççé»è®¤æ¨¡å¼ã",
      startIn: ({ name }: { name: string }) => `å¼å§äºï¼${name}`,
      optionsSectionTitle: "éé¡¹",
      currentValue: ({ value }: { value: string }) => `å½åï¼${value}`,
      optionOverriddenBy: ({ name }: { name: string }) => `å·²è¢« ${name} è¦ç`,
      pendingValue: ({
        current,
        requested,
      }: {
        current: string;
        requested: string;
      }) => `å¾å¤çï¼${current} â ${requested}`,
    },
    actionMenu: {
      title: "æä½",
      files: "æä»¶",
      stop: "åæ­¢",
    },
    noMachinesAvailable: "æ è®¾å¤",
  },

  machineLauncher: {
    showLess: "æ¾ç¤ºæ´å°",
    showAll: ({ count }: { count: number }) => `æ¾ç¤ºå¨é¨ (${count} ä¸ªè·¯å¾)`,
    enterCustomPath: "è¾å¥èªå®ä¹è·¯å¾",
    offlineUnableToSpawn: "æ æ³çææ°ä¼è¯ï¼å·²ç¦»çº¿",
  },

  sidebar: {
    sessionsTitle: "Happier",
  },

  toolView: {
    open: "æå¼è¯¦æ",
    expand: "å±å¼/æå ",
    input: "è¾å¥",
    output: "è¾åº",
    payloadTruncated: "ä¸ºä¿è¯æ§è½ï¼å·²æªæ­å¤§åè´è½½ã",
    showFullPayload: "æ¾ç¤ºå®æ´è´è½½",
    showLessPayload: "æ¾ç¤ºè¾å°",
  },

  tools: {
    common: {
      more: ({ count }: { count: number }) => `+${count} æ´å¤`,
      elapsedSeconds: ({ seconds }: { seconds: string }) => `${seconds}s`,
      unknownToolTitle: "å·¥å·",
    },
    taskOutputView: {
      waitingForTask: "æ­£å¨ç­å¾åå°ä»»å¡å®æã",
    },
    taskStopView: {
      stoppedCommandLabel: "å·²åæ­¢çå½ä»¤",
    },
    bashView: {
      backgroundNotice: "å·²è½¬å¥åå°è¿è¡ââæ­¤æ­¥éª¤ä¸ä¼ç­å¾å¶å®æã",
      commandDiffTitle: "åå§å½ä»¤",
      commandDiffHint:
        "å½ä»¤é¢è§ä¼éèä¸å°æ®µç¨äºæ¸çç¯å¢çåç¼ï¼ä»¥ä¾¿æ´æéè¯»ãå®æ´çåå§å½ä»¤å¦ä¸æç¤ºã",
    },
    webFetch: {
      httpStatus: ({ status }: { status: number }) => `HTTP ${status}`,
    },
    codeSearch: {
      aggregateMatchUnavailable: '1 ä¸ªå¹éé¡¹ï¼æªæä¾è¯¦æã',
      aggregateMatchesUnavailable: ({ count }: { count: number }) => `${count} ä¸ªå¹éé¡¹ï¼æªæä¾è¯¦æã`,
      aggregateFilesUnavailable: ({ count }: { count: number }) => `${count} ä¸ªæä»¶ï¼æªæä¾è¯¦æã`,
      detailsUnavailable: "æç´¢å·²å®æï¼æªæä¾è¯¦æã",
      truncated: "ç»æå¯è½å·²æªæ­ã",
    },
    fullView: {
      description: "æè¿°",
      inputParams: "è¾å¥åæ°",
      output: "è¾åº",
      error: "éè¯¯",
      completed: "å·¥å·å·²æåå®æ",
      noOutput: "æªäº§çè¾åº",
      running: "å·¥å·æ­£å¨è¿è¡...",
      debug: "è°è¯",
      show: "æ¾ç¤º",
      hide: "éè",
      rawJsonDevMode: "åå§ JSONï¼å¼åæ¨¡å¼ï¼",
    },
    agentTeamView: {
      team: "å¢é",
      member: "æå",
      type: "ç±»å",
      content: "åå®¹",
      status: "ç¶æ",
      description: "æè¿°",
    },
    subAgentRunView: {
      planTitle: "è®¡å",
      delegateTitle: "å§æ´¾",
      reviewDigestTitle: "å®¡æ¥æè¦",
    },
  workflowActivityView: {
      untitled: "å·¥ä½æµ",
      loading: "å è½½ä¸­â¦",
      unavailable: "è¯¦æä¸å¯ç¨",
      noDetail: "ææ æ´å¤è¯¦æ",
      statusActive: "è¿è¡ä¸­",
      statusComplete: "å·²å®æ",
      statusFailed: "å¤±è´¥",
      statusStopped: "å·²åæ­¢",
      statusInterrupted: "å·²ä¸­æ­",
      statusBlocked: "å·²é»å¡",
      statusCancelled: "å·²åæ¶",
      statusUnknown: "æªç¥",
      phaseUntitled: "é¶æ®µ",
      phaseActivity: "æ´»å¨",
      phaseComplete: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} å·²å®æ`,
      phaseActive: ({ count }: { count: number }) => `${count} è¿è¡ä¸­`,
      phaseFailed: ({ count }: { count: number }) => `${count} å¤±è´¥`,
      phaseBlocked: ({ count }: { count: number }) => `${count} é»å¡`,
      phasePending: ({ count }: { count: number }) => `${count} å¾å¤ç`,
      phaseSummary: ({ index, total, complete, agents }: { index: number; total: number; complete: number; agents: number }) => `é¶æ®µ ${index} / ${total} Â· ${complete}/${agents} ä¸ªæºè½ä½`,
      agentFraction: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} ä¸ªæºè½ä½`,
      agentsCount: ({ count }: { count: number }) => `${count} ä¸ªæºè½ä½`,
      tokens: ({ tokens }: { tokens: string }) => `${tokens} ä¸ªä»¤ç`,
      toolCalls: ({ count }: { count: number }) => `${count} ä¸ªå·¥å·`,
      showMore: ({ count }: { count: number }) => `æ¾ç¤º ${count}`,
      detailShowMore: 'å±å¼æ´å¤',
      detailShowLess: 'æ¶èµ·',
  },
    changeTitleView: {
      titleLabel: "æ é¢",
    },
    enterPlanMode: {
      title: "å·²è¿å¥è®¡åæ¨¡å¼",
      body:
        "ä»£çç°å¨ä¼å¨éåè¡å¨åæä¾ç»æåè®¡åãåå¤å¥½åï¼ä½ å¯ä»¥éåºè®¡åæ¨¡å¼æè¯·æ±ä¿®æ¹ã",
    },
    structuredResult: {
      exit: "éåºç ",
      stdout: "æ åè¾åº",
      stderr: "æ åéè¯¯",
      diff: "å·®å¼",
      result: "ç»æ",
      items: "æ¡ç®",
      more: ({ count }: { count: number }) => `+${count} æ´å¤`,
    },
    taskLikeSummary: {
      createTaskWithSubject: ({ subject }: { subject: string }) => `åå»ºå­ä»£çï¼${subject}`,
      createTask: "åå»ºå­ä»£ç",
      listTasks: "ååºå­ä»£ç",
      updateTaskWithIdStatus: ({ id, status }: { id: string; status: string }) => `æ´æ°å­ä»£ç ${id} â ${status}`,
      updateTaskWithId: ({ id }: { id: string }) => `æ´æ°å­ä»£ç ${id}`,
      updateTask: "æ´æ°å­ä»£ç",
    },
    taskView: {
      moreTools: ({ count }: { count: number }) => `+${count} ä¸ªæ´å¤å·¥å·`,
    },
    workspaceIndexingPermission: {
      defaultTitle: "å·¥ä½åºç´¢å¼",
      description:
        "ç´¢å¼å¯å¸®å©ä»£çæ´å¿«å°æç´¢ä½ çä»£ç åºå¹¶æä¾æ´åç¡®çç­æ¡ãè¿å¯è½ä¼æ«æå·¥ä½åºä¸­çæä»¶ã",
      optionFallback: "éé¡¹",
      chooseOptionHint: "è¯·éæ©ä¸é¢çéé¡¹ä»¥ç»§ç»­ã",
    },
    acpHistoryImport: {
      title: "å¯¼å¥ä¼è¯åå²è®°å½ï¼",
      defaultNote:
        "æ­¤ä¼è¯åå²è®°å½ä¸ Happier ä¸­å·²æåå®¹ä¸åãå¯¼å¥å¯è½ä¼äº§çéå¤é¡¹ã",
      counts: {
        local: ({ count }: { count: number }) => `æ¬å°ï¼${count}`,
        remote: ({ count }: { count: number }) => `è¿ç¨ï¼${count}`,
      },
      preview: {
        localTail: "æ¬å°ï¼æ«å°¾ï¼",
        remoteTail: "è¿ç¨ï¼æ«å°¾ï¼",
        unknownRole: "æªç¥",
      },
      actions: {
        import: "å¯¼å¥",
        skip: "è·³è¿",
      },
    },
    multiEdit: {
      editNumber: ({ index, total }: { index: number; total: number }) =>
        `ç¼è¾ ${index}/${total}`,
      replaceAll: "å¨é¨æ¿æ¢",
      summaryEdits: ({ count }: { count: number }) => `${count} æ¬¡ç¼è¾`,
    },
    subAgentTitle: ({ label }: { label: string }) => `${label}æºè½ä½`,
    names: {
      task: "ä»»å¡",
      subAgent: "å­ä»£ç",
      terminal: "ç»ç«¯",
      searchFiles: "æç´¢æä»¶",
      search: "æç´¢",
      searchContent: "æç´¢åå®¹",
      listFiles: "ååºæä»¶",
      planProposal: "è®¡åå»ºè®®",
      readFile: "è¯»åæä»¶",
      editFile: "ç¼è¾æä»¶",
      writeFile: "åå¥æä»¶",
      fetchUrl: "è·å URL",
      readNotebook: "è¯»å Notebook",
      editNotebook: "ç¼è¾ Notebook",
      todoList: "å¾ååè¡¨",
      webSearch: "Web æç´¢",
      reasoning: "æ¨ç",
      applyChanges: "æ´æ°æä»¶",
      viewDiff: "å·®å¼",
      turnDiff: "ååå·®å¼",
      question: "é®é¢",
      changeTitle: "æ´æ¹æ é¢",
      switchMode: "åæ¢æ¨¡å¼",
      taskOutput: "ä»»å¡è¾åº",
      taskStop: "åæ­¢ä»»å¡",
    },
    geminiExecute: {
      cwd: ({ cwd }: { cwd: string }) => `ð ${cwd}`,
    },
    desc: {
      terminalCmd: ({ cmd }: { cmd: string }) => `ç»ç«¯(å½ä»¤: ${cmd})`,
      searchPattern: ({ pattern }: { pattern: string }) =>
        `æç´¢(æ¨¡å¼: ${pattern})`,
      searchPath: ({ basename }: { basename: string }) =>
        `æç´¢(è·¯å¾: ${basename})`,
      fetchUrlHost: ({ host }: { host: string }) => `è·å URL(ç½å: ${host})`,
      editNotebookMode: ({ path, mode }: { path: string; mode: string }) =>
        `ç¼è¾ Notebook(æä»¶: ${path}, æ¨¡å¼: ${mode})`,
      todoListCount: ({ count }: { count: number }) =>
        `å¾ååè¡¨(æ°é: ${count})`,
      webSearchQuery: ({ query }: { query: string }) =>
        `Web æç´¢(æ¥è¯¢: ${query})`,
      grepPattern: ({ pattern }: { pattern: string }) =>
        `grep(æ¨¡å¼: ${pattern})`,
      multiEditEdits: ({ path, count }: { path: string; count: number }) =>
        `${path} (${count} å¤ç¼è¾)`,
      readingFile: ({ file }: { file: string }) => `æ­£å¨è¯»å ${file}`,
      writingFile: ({ file }: { file: string }) => `æ­£å¨åå¥ ${file}`,
      modifyingFile: ({ file }: { file: string }) => `æ­£å¨ä¿®æ¹ ${file}`,
      modifyingFiles: ({ count }: { count: number }) =>
        `æ­£å¨ä¿®æ¹ ${count} ä¸ªæä»¶`,
      modifyingMultipleFiles: ({
        file,
        count,
      }: {
        file: string;
        count: number;
      }) => `${file} åå¶ä» ${count} ä¸ª`,
      showingDiff: "æ¾ç¤ºæ´æ¹",
      turnDiffRecap: "æ¬è½®æ´æ¹æè¦",
    },
    askUserQuestion: {
        submit: "æäº¤ç­æ¡",
        dismiss: 'å³é­é®é¢',
        dismissed: 'é®é¢å·²å³é­',
        submissionFailures: {
            unconfirmed: "Happier æ æ³ç¡®è®¤ä½ çåç­ãè¯·éè¯ï¼ææå¼ Claude ç»ç«¯æ¥çã",
            update: "è¯·æ´æ° Happier CLIï¼ç¶åéè¯ã",
            reconnect: "è¯·éæ°è¿æ¥æ­¤ä¼è¯ï¼ç¶åéè¯ã",
            retry: "æ æ³æ¥åè¯¥ç­æ¡ãè¯·æ£æ¥åéè¯ã",
        },
      claudeDialogNotice: {
        header: "Claude å¯¹è¯æ¡",
        question: "Claude æ­£å¨æ¾ç¤ºå¯¹è¯æ¡ãè¯·æå¼ç»ç«¯æ¥çå¹¶éæ©å¦ä½ç»§ç»­ã",
        openTerminal: "æå¼ç»ç«¯",
        description: "å¨ Claude ç»ç«¯ä¸­æ¥çå¹¶åç­è¯¥å¯¹è¯æ¡ã",
      },
      multipleQuestions: ({ count }: { count: number }) => `${count} ä¸ªé®é¢`,
      other: "å¶ä»",
      otherDescription: "è¾å¥æ¨èªå·±çç­æ¡",
      otherPlaceholder: "è¾å¥æ¨çç­æ¡...",
    },
    exitPlanMode: {
    selectionLimit: ({ count }: { count: number }) => `æå¤å¯éæ© ${count} ä¸ªç­æ¡ãåæ¶éæ©ä¸ä¸ªç­æ¡åå¯éæ©å¶ä»ç­æ¡ã`,
      approve: "æ¹åè®¡å",
      reject: "æç»",
      requestChanges: "è¯·æ±ä¿®æ¹",
      planMissing:
        "æªæä¾è®¡åææ¬ãè¯·æ¥çä¸æ¹æ¶æ¯ä¸­çè®¡åï¼æè¯·ä»£çå¨å®¡æ¹è¯·æ±ä¸­åå«è®¡åææ¬ã",
      requestChangesPlaceholder: "åè¯ Claude ä½ å¸æå¦ä½ä¿®æ¹è¿ä¸ªè®¡åâ¦",
      requestChangesSend: "åéåé¦",
      requestChangesEmpty: "è¯·å¡«åä½ å¸æä¿®æ¹çåå®¹ã",
      requestChangesFailed: "è¯·æ±ä¿®æ¹å¤±è´¥ï¼è¯·éè¯ã",
      responded: "å·²åéåå¤",
      approvalMessage: "ææ¹åè¿ä¸ªè®¡åãè¯·ç»§ç»­å®ç°ã",
      rejectionMessage: "æä¸æ¹åè¿ä¸ªè®¡åãè¯·ä¿®æ¹å®ï¼æé®æå¸æååªäºæ´æ¹ã",
    },
  },

  files: {
            revealInFiles: "å¨æä»¶ä¸­æ¾ç¤º",
            openChanges: "æå¼æ´æ¹",
    searchPlaceholder: "æç´¢æä»¶...",
    clearSearchA11y: "æ¸é¤æç´¢",
    createFileA11y: "åå»ºæä»¶",
    createFolderA11y: "åå»ºæä»¶å¤¹",
    createFilePromptTitle: "åå»ºæä»¶",
    createFilePromptBody: "è¯·è¾å¥ç¸å¯¹äºé¡¹ç®æ ¹ç®å½çè·¯å¾ã",
    createFileInvalidPath:
      "æä»¶è·¯å¾æ æãè¯·ä½¿ç¨å·¥ä½åºåçç¸å¯¹è·¯å¾ï¼ä¾å¦ src/new-file.tsã",
    createFileFailed: "åå»ºæä»¶å¤±è´¥ã",
	    createFolderPromptTitle: "åå»ºæä»¶å¤¹",
	    createFolderPromptBody: "è¯·è¾å¥ç¸å¯¹äºé¡¹ç®æ ¹ç®å½çæä»¶å¤¹è·¯å¾ã",
	    createFolderInvalidPath:
	      "æä»¶å¤¹è·¯å¾æ æãè¯·ä½¿ç¨å·¥ä½åºåçç¸å¯¹è·¯å¾ï¼ä¾å¦ src/new-folderã",
	    createFolderFailed: "åå»ºæä»¶å¤¹å¤±è´¥ã",
	    repositoryTree: {
	      actions: {
	        copyPath: "å¤å¶è·¯å¾",
	        download: "ä¸è½½",
	        downloadAsZip: "ä»¥ ZIP ä¸è½½",
	        openWith: 'æå¼æ¹å¼',
	        share: 'åäº«',
	      },
	      dropToUpload: "ææ¾æä»¶ä»¥ä¸ä¼ ",
	      rename: {
	        title: "éå½å",
	        body: "è¯·è¾å¥ç¸å¯¹äºé¡¹ç®æ ¹ç®å½çæ°è·¯å¾ã",
	        invalidPath:
	          "è·¯å¾æ æãè¯·ä½¿ç¨å·¥ä½åºåçç¸å¯¹è·¯å¾ï¼ä¾å¦ src/new-file.tsã",
	        failed: "éå½åå¤±è´¥ã",
	        conflicts: {
	          title: "ç®æ å·²å­å¨",
	          body: ({ path }: { path: string }) => `â${path}âå·²å­å¨ãä½ æ³æä¹å¤çï¼`,
	        },
	      },
	      deleteFolder: {
	        title: "å é¤æä»¶å¤¹ï¼",
	        body: ({ path }: { path: string }) => `å é¤æä»¶å¤¹ ${path} åå¶ææåå®¹ï¼`,
	        confirm: "å é¤æä»¶å¤¹",
	      },
	      deleteFile: {
	        title: "å é¤æä»¶ï¼",
	        body: ({ path }: { path: string }) => `å é¤æä»¶ ${path}ï¼`,
	      },
	      delete: {
	        failed: "å é¤å¤±è´¥ã",
	      },
	      download: {
	        notReady: "ä¸è½½æä¸å¯ç¨ã",
	      },
	    },
	    changeRow: {
	      viewDiffA11y: ({ file }: { file: string }) => `æ¥ç ${file} çå·®å¼`,
	      status: {
	        untracked: "æªè·è¸ªæä»¶",
        added: "æ°æä»¶",
        deleted: "å·²å é¤æä»¶",
        renamed: "å·²éå½åæä»¶",
        copied: "å·²å¤å¶æä»¶",
        conflicted: "å²çªæä»¶",
        modified: "å·²ä¿®æ¹æä»¶",
      },
    },
    projectLinkPicker: {
      title: "é¾æ¥é¡¹ç®æä»¶",
      searchFailed: "æç´¢å¤±è´¥ãè¯·éè¯ã",
    },
    detachedHead: "æ¸¸ç¦» HEAD",
    branchSwitchDialog: {
      title: "åæ¢åæ¯",
      body: "ä½ ææªæäº¤çæ´æ¹ãä½ æ³å¦ä½å¤çï¼",
      leaveTitle: ({ branch }: { branch: string }) => `å°æçæ´æ¹çå¨ ${branch}`,
      leaveSubtitle: "å¨å½ååæ¯åå»º stash å¹¶åæ¢ã",
      bringTitle: ({ branch }: { branch: string }) => `å°æçæ´æ¹å¸¦å° ${branch}`,
      bringSubtitle: "å°è¯åæ¢å¹¶å°æ´æ¹å¸¦å°æ°åæ¯ã",
    },
    branchMenu: {
      openA11y: "æå¼åæ¯èå",
      failedToLoad: "å è½½åæ¯å¤±è´¥ã",
      unavailable: "åæ¯åè¡¨ä¸å¯ç¨",
      empty: "æªæ¾å°åæ¯",
      searchPlaceholder: "æç´¢åæ¯...",
      category: {
        actions: "æä½",
        branches: "åæ¯",
        worktrees: "å·¥ä½æ ",
        remote: "è¿ç¨",
        local: "æ¬å°",
        options: "éé¡¹",
      },
      publish: {
        title: "åå¸åæ¯",
        subtitle: "å°å½ååæ¯æ¨éå°ä¸æ¸¸è¿ç¨åæ¯",
        short: "åå¸",
        failed: "åå¸åæ¯å¤±è´¥ã",
      },
      create: {
        title: "åå»ºåæ¯",
        subtitle: ({ name }: { name: string }) => `åå»º \"${name}\"`,
        failed: "åå»ºåæ¯å¤±è´¥ã",
      },
      switch: {
        failed: "åæ¢åæ¯å¤±è´¥ã",
      },
      branch: {
        upstream: ({ upstream }: { upstream: string }) => `ä¸æ¸¸ï¼${upstream}`,
      },
      remotes: {
        show: "æ¾ç¤ºè¿ç¨åæ¯",
        hide: "éèè¿ç¨åæ¯",
        subtitle: "å¨åè¡¨ä¸­åå«è¿ç¨åæ¯",
      },
      worktrees: {
        createFromCurrentBranchTitle: "ä»å½ååæ¯åå»ºæ°å·¥ä½æ ",
        createFromCurrentBranchSubtitle: ({ branch }: { branch: string }) => `ä» ${branch} åå»ºä¸ä¸ªæ°çå·¥ä½æ ï¼å¹¶å¨å¶ä¸­å¯å¨ä¼è¯ã`,
        createFromCurrentBranchDetachedSubtitle: "å¨ä»å½ååæ¯åå»ºå·¥ä½æ ä¹åï¼è¯·ååæ¢å°ä¸ä¸ªåæ¯ã",
        createFromAnotherBranchTitle: "ä»å¶ä»åæ¯åå»ºæ°å·¥ä½æ ",
        createFromAnotherBranchSubtitle: "æå¼æ°ä¼è¯æµç¨ä»¥éæ©å¶ä»åæ¯æå¤ç¨ç°æå·¥ä½æ ã",
        removeTitle: "ç§»é¤å·¥ä½æ ",
        removeSubtitle: ({ target }: { target: string }) => `ä»æ­¤ä»åºä¸­ç§»é¤ ${target}ã`,
        removeConfirmTitle: "ç§»é¤å·¥ä½æ ï¼",
        removeConfirmBody: ({ path }: { path: string }) => `ç§»é¤ ${path} å¤çå·¥ä½æ ï¼æ­¤æä½æ æ³æ¤éã`,
        removeConfirmButton: "ç§»é¤å·¥ä½æ ",
        pruneTitle: "æ¸çè¿æå·¥ä½æ ",
        pruneSubtitle: "æ¸çæ­¤ä»åºä¸­è¿æçå·¥ä½æ åæ°æ®ã",
        createFailed: "åå»ºå·¥ä½æ å¤±è´¥ã",
        removeFailed: "ç§»é¤å·¥ä½æ å¤±è´¥ã",
        pruneFailed: "æ¸çå·¥ä½æ å¤±è´¥ã",
      },
      pullRequests: {
        checkoutLocalTitle: "æ£åº pull request",
        checkoutLocalSubtitle: "ç²è´´ PR æ merge request URLãç¼å·æ checkout å½ä»¤ã",
        openWorktreeTitle: "å¨å·¥ä½æ ä¸­æå¼ pull request",
        openWorktreeSubtitle: "å¨åç¬çå·¥ä½æ ä¸­åå¤ pull requestï¼å¹¶å¨é£éå¯å¨ä¼è¯ã",
        promptTitle: "Pull request å¼ç¨",
        promptBody: "ç²è´´ pull request æ merge request URLãç¼å·æ checkout å½ä»¤ã",
        promptPlaceholder: "https://github.com/owner/repo/pull/123",
        invalidReferenceBody: "è¯·è¾å¥ææç pull request æ merge request å¼ç¨ã",
        checkoutFailed: "æ£åº pull request å¤±è´¥ã",
        worktreeFailed: "åå¤ pull request å·¥ä½æ å¤±è´¥ã",
      },
      indexLock: {
        title: "ç§»é¤è¿æç Git éï¼",
        body: "Git æ¥åå­å¨ç´¢å¼éãå¦ææ²¡æå¶ä» Git å½ä»¤æ­£å¨è¿è¡ï¼Happier å¯ä»¥ç§»é¤è¿ä¸ªè¿æéå¹¶éè¯ã",
        confirm: "ç§»é¤éå¹¶éè¯",
        recoveryFailed: "ç§»é¤ Git ç´¢å¼éå¤±è´¥ã",
      },
      stashOverwrite: {
        title: "è¦çè¯¥åæ¯çå¨èï¼",
        body: ({ branch }: { branch: string }) =>
          `å·²å­å¨ ${branch} çå¨èãè¦è¦çåï¼`,
        confirm: "è¦çå¨è",
      },
    },
    stash: {
      summaryA11y: "æå¼å¨èè¯¦æ",
      summaryTitle: "ç®¡ççå¨è",
      detailsTitle: "ç®¡ççå¨è",
      empty: "æ²¡ææç®¡ç stashã",
      failedToLoad: "æ æ³å è½½ stashã",
      failedToLoadDiff: "æ æ³å è½½ stash diffã",
      diffTruncated: "diff å·²æªæ­ï¼è¾åºéå¶ï¼ã",
      writeDisabled: "æºä»£ç æ§å¶åå¥æä½å·²ç¦ç¨ã",
      noSelection: "è¯·éæ©ä¸ä¸ª stash ä»¥ç»§ç»­ã",
      selectA11y: ({ stash }: { stash: string }) => `éæ© stash ${stash}`,
      restore: "æ¢å¤",
      discard: "ä¸¢å¼",
      restoreFailed: "æ æ³æ¢å¤ stashã",
      discardFailed: "æ æ³ä¸¢å¼ stashã",
      restoreConfirm: {
        title: "æ¢å¤å·²æå­çæ´æ¹ï¼",
        body: "å°æ stash ä¸­çæ´æ¹åºç¨å°ä½ çå·¥ä½åºãå²çªå¯è½éè¦æå¨è§£å³ã",
        confirm: "æ¢å¤",
      },
      discardConfirm: {
        title: "ä¸¢å¼å·²æå­çæ´æ¹ï¼",
        body: "è¿å°æ°¸ä¹å é¤æ­¤ stashã",
        confirm: "ä¸¢å¼",
      },
    },
    summary: ({ staged, unstaged }: { staged: number; unstaged: number }) =>
      `${staged} å·²æå­ â¢ ${unstaged} æªæå­`,
    branchSummary: {
      ahead: "é¢å",
      behind: "è½å",
      included: "å·²åå«",
      staged: "å·²æå­",
      pending: "å¾å¤ç",
      unstaged: "æªæå­",
      upstreamLabel: ({ upstream }: { upstream: string }) => `ä¸æ¸¸ ${upstream}`,
      noUpstream: "æ ä¸æ¸¸",
    },
    stageActions: {
      selectPendingDiffMode: "éæ©âå¾å¤çâå·®å¼æ¨¡å¼ä»¥éæ©è¦æäº¤çè¡ã",
      unableToBuildPatchFromSelection: "æ æ³æ ¹æ®æéè¡æå»ºè¡¥ä¸ã",
      diffChangedRefreshAndReselect: "å·®å¼å·²ååï¼è¯·å·æ°å¹¶éæ°éæ©è¡ã",
    },
    discardChangesFor: ({ path }: { path: string }) => `æ¾å¼ ${path} çæ´æ¹`,
    commitSelection: {
      addToCommit: "å å¥æäº¤",
      removeFromCommit: "ä»æäº¤ä¸­ç§»é¤",
    },
    sourceControlStatus: {
      changedFilesLabel: ({ count }: { count: number }) => `${count} ä¸ªæä»¶`,
    },
    repositoryChangedFiles: ({ count }: { count: number }) =>
      `ä»åºåæ´æä»¶ï¼${count}ï¼`,
    sessionAttributedChanges: ({ count }: { count: number }) =>
      `ä¼è¯å½å çåæ´ï¼${count}ï¼`,
    latestTurnChanges: ({ count }: { count: number }) =>
      `æè¿ä¸è½®åæ´ï¼${count}ï¼`,
    selectedForCommitChanges: ({ count }: { count: number }) =>
      `å·²éæ©æäº¤ï¼${count}ï¼`,
    latestTurnDescription:
      'æ¥èªæè¿ä¸æ¬¡å·²å®æè½®æ¬¡çæä¾æ¹åæ´ã',
    otherRepositoryChanges: ({ count }: { count: number }) =>
      `å¶ä»ä»åºåæ´ï¼${count}ï¼`,
    attributionReliabilityHigh:
      "å½å å°½åèä¸ºãä»åºè§å¾ä»æ¯æç»ä¾æ®ã",
    attributionReliabilityLimited:
      "å¯é æ§æéï¼æ­¤ä»åºæå¤ä¸ªä¼è¯å¤äºæ´»å¨ç¶æãä»æ¾ç¤ºç´æ¥å½å ã",
    attributionLegendFull:
      "direct = æ¥èªæ¬ä¼è¯æä½ï¼inferred = åºäºå¿«ç§çå½å ",
    attributionLegendDirectOnly: "direct = æ¥èªæ¬ä¼è¯æä½",
    inferredSuppressed: ({ count }: { count: number }) =>
      `å·²æ ${count} ä¸ªæ¨æ­æä»¶ä¿çå¨ä»ä»åºåæ´ä¸­ã`,
    noSessionAttributedChanges:
      "å½åæªæ£æµå°ä¼è¯å½å çåæ´ã",
    noLatestTurnChanges:
      "å½åæªæ£æµå°æè¿ä¸è½®çåæ´ã",
    notRepo: "ä¸æ¯çæ¬æ§å¶ä»åº",
    notUnderSourceControl: "æ­¤ç®å½ä¸å¨çæ¬æ§å¶ä¸",
    repositoryInit: {
      initialize: "åå§åä»åº",
      initializing: "æ­£å¨åå§åâ¦",
      confirmTitle: "åå§åä»åºï¼",
      confirmBody: "å¨æ­¤æä»¶å¤¹ä¸­åå»º Git ä»åºãç°ææä»¶ä¸ä¼è¢«æå­ææäº¤ã",
      errors: {
        failed: "åå§åä»åºå¤±è´¥ã",
      },
    },
    searching: "æ­£å¨æç´¢æä»¶...",
      noFilesFound: "æªæ¾å°æä»¶",
      noFilesInProject: "é¡¹ç®ä¸­æ²¡ææä»¶",
      repositoryFolderLoadFailed: "æ æ³å è½½æä»¶å¤¹",
      repositoryCollapseAll: "å¨é¨æå ",
    commitCreated: "æäº¤å·²åå»º",
    commitRefreshFailed: ({ sha }: { sha: string }) => `æäº¤ ${sha} å·²åå»ºï¼ä½ä»åºå·æ°å¤±è´¥ãè¯·éè¯å·æ°ä»¥æ´æ°çæ¬æ§å¶ç¶æã`,
    refreshingRepository: "æ­£å¨å·æ°ä»åºç¶æâ¦",
    retryRefresh: "éè¯å·æ°",
    sourceControlOperationsLog: {
      title: "æè¿ççæ¬æ§å¶æä½",
      allSessions: "ææä¼è¯",
      thisSession: "æ­¤ä¼è¯",
      emptyThisSession: "æ­¤ä¼è¯æ²¡ææè¿çæä½ã",
    },
    operationsHistory: {
      recentCommits: "æè¿æäº¤",
      noCommitsAvailable: "ææ å¯ç¨æäº¤ã",
      loadMore: "å è½½æ´å¤æäº¤",
    },
      reviewFilterPlaceholder: "ç­éæä»¶...",
      reviewNoMatches: "æ å¹éé¡¹",
      reviewLargeDiffOneAtATime: "æ£æµå°è¾å¤§ç diffï¼å°éæ»å¨å è½½å·®å¼åå®¹ã",
      reviewDiffRequestFailed: "æ æ³å è½½ diff",
      reviewPreviousHunk: "ä¸ä¸ä¸ªå·®å¼å",
      reviewNextHunk: "ä¸ä¸ä¸ªå·®å¼å",
      reviewUnableToLoadDiff: "æ æ³å è½½ diff",
      tryDifferentTerm: "å°è¯ä¸åçæç´¢è¯",
      previousSearchResults: "ä¸ä¸æ¬¡æç´¢çç»æ",
      searchResults: ({ count }: { count: number }) => `æç´¢ç»æ (${count})`,
      projectRoot: "é¡¹ç®æ ¹ç®å½",
    stagedChanges: ({ count }: { count: number }) => `å·²æå­çæ´æ¹ (${count})`,
      unstagedChanges: ({ count }: { count: number }) =>
        `æªæå­çæ´æ¹ (${count})`,
      // File viewer strings
      fileReadFailed: "è¯»åæä»¶å¤±è´¥",
      androidFileActionsUnavailable: "æ­¤åºç¨çæ¬ä¸æ¯æ Android æä»¶æä½ãè¯·æ´æ° Happier åéè¯ã",
      fileSharingUnavailable: "æ­¤è®¾å¤ä¸æ¯ææä»¶åäº«ã",
      fileCleanupFailed: "æ æ³å é¤ä¸´æ¶æä»¶",
      fileTooLargeToPreview: "æä»¶è¿å¤§ï¼æ æ³é¢è§",
      fileWriteFailed: "åå¥æä»¶å¤±è´¥",
      fileEditor: {
        experimentalHint:
          "ç¼è¾åè½ä¸ºå®éªæ§ãä¿å­ä»¥å°æ´æ¹ååä¼è¯ worktreeã",
        frontmatterReadOnly: "Frontmatter (åªè¯»)",
      },
      fileEditingUnsupported:
        "è¿æ¥çå®æ¤è¿ç¨ä¸æ¯ææä»¶ç¼è¾ãè¯·å¨è¯¥æºå¨ä¸æ´æ° Happier ä»¥å¯ç¨åå¥æä½ã",
      fileChangedExternally:
        "ä½ ç¼è¾æ¶ï¼æ­¤æä»¶å·²å¨ç£çä¸æ´æ¹ãèç¨¿å·²ä¿æä¸åï¼ä¿å­åè¯·æ¥çææ°æä»¶ã",
      selectionFailed: "æ´æ°éæ©å¤±è´¥",
      openReviewCommentsFailed: "æå¼å®¡éè¯è®ºå¤±è´¥",
        reviewPreviousFile: "ä¸ä¸ä¸ªæä»¶",
                  reviewNextFile: "ä¸ä¸ä¸ªæä»¶",
                  reviewComments: {
          title: ({ count }: { count: number }) => `å®¡éè¯è®ºï¼${count}ï¼`,
          placeholder: "æ·»å å®¡æ¥è¯è®ºâ¦",
          jump: "è·³è½¬",
          addCommentA11y: "æ·»å è¯è®º",
          closeCommentA11y: "å³é­è¯è®º",
          draftsChipLabel: ({ count }: { count: number }) => `å®¡éï¼${count}ï¼`,
          modalSubtitle: "æ¥çåªäºè¯è®ºä¼éä¸ä¸æ¡æ¶æ¯åéã",
          modalSummary: ({ included, count }: { included: number; count: number }) =>
            `å·²ä¸ºä¸ä¸æ¬¡æç¤ºéæ© ${included}/${count} æ¡`,
          goToComposer: 'åå¾æ¶æ¯è¾å¥æ¡',
          detachOrDiscardTitle: "ç§»é¤å®¡éè¯è®ºï¼",
          detachOrDiscardBody:
            "åç¦»ä¼ä¿çè¯è®ºï¼ä½ä¸éä¸ä¸æ¬¡æç¤ºåéãä¸¢å¼ä¼å é¤è¿äºè¯è®ºã",
          detachFromPrompt: "ä»æç¤ºä¸­åç¦»",
          errors: {
            empty: "è¯è®ºä¸è½ä¸ºç©º",
            couldNotMapSelection: "æ æ³å°éæ©æ å°å°å·®å¼è¡",
          },
        },
        commitDetails: {
          missingContext: "ç¼ºå°æäº¤ä¸ä¸æ",
          failedToLoadDiff: "å è½½æäº¤å·®å¼å¤±è´¥",
          diffUnavailableTitle: "æäº¤å·®å¼ä¸å¯ç¨",
          diffUnavailableHint: "è¯·ä»âæä»¶âé¡µé¢éæ°æå¼è¯¥æäº¤ã",
          commitLabel: "æäº¤",
          running: ({ operation }: { operation: string }) => `è¿è¡ä¸­ï¼${operation}`,
          revert: {
            title: "åéæäº¤",
            button: "åéæäº¤",
            confirm: "åé",
            success: "æäº¤å·²æååé",
            failed: "åéæäº¤å¤±è´¥",
          },
        },
        commitRevertUnavailable: "æ­¤æäº¤æ æ³åæ»ã",
	        commitMessageEditor: {
	          placeholder: "æäº¤ä¿¡æ¯",
	          generate: "çæ",
	          generating: "æ­£å¨çæâ¦",
	          applySuggestion: "åºç¨å»ºè®®",
	          suggestionReady: "å»ºè®®å·²åå¤å¥½ãè¦åºç¨åï¼",
	          commit: "æäº¤",
	          generateFailed: "çææäº¤ä¿¡æ¯å¤±è´¥",
	          generatorDisabled: "æäº¤ä¿¡æ¯çæå¨å·²ç¦ç¨",
	        },
      commitAdjacentPush: {
        accessibilityLabel: ({ target }: { target: string }) => `Push å° ${target}`,
        confirm: {
          title: "æ¨éæ¬å°æäº¤ï¼",
          body: ({ target }: { target: string }) =>
            `å°ä½ çæ¬å°æäº¤æ¨éå° ${target}ã`,
          push: "æ¯",
          notNow: "å¦",
          pushAndDontAskAgain: "Push ä¸ä¸åè¯¢é®",
        },
      },
      loadingFile: ({ fileName }: { fileName: string }) =>
        `æ­£å¨å è½½ ${fileName}...`,
        binaryFile: "äºè¿å¶æä»¶",
        videoPreview: 'è§é¢é¢è§',
        imagePreviewTooLarge: "å¾çé¢è§è¿å¤§ï¼æ æ³æ¾ç¤º",
        sessionMedia: {
          generatedImageA11y: ({ name }: { name: string }) => `æå¼çæçå¾ç ${name}`,
          attachmentImageA11y: ({ name }: { name: string }) => `æå¼éä»¶å¾ç ${name}`,
          toolArtifactImageA11y: ({ name }: { name: string }) => `æå¼å·¥å·äº§ç©å¾ç ${name}`,
          imageUnavailable: 'å¾åä¸å¯ç¨',
        },
        cannotDisplayBinary: "æ æ³æ¾ç¤ºäºè¿å¶æä»¶åå®¹",
        diff: "å·®å¼",
      file: "æä»¶",
      markdown: "Markdown",
    diffModes: {
      pending: "å¾å¤ç",
      included: "å·²åå«",
      combined: "åå¹¶",
    },
    fileActions: {
      selectEntireFileForCommit: 'éæ©æ´ä¸ªæä»¶è¿è¡æäº¤',
      selectLines: 'éæ©è¡',
      selectForCommit: "éæ©ç¨äºæäº¤",
      selectFilesToCommit: "éæ©è¦æäº¤çæä»¶",
      stageFile: "æå­æä»¶",
      removeFromSelection: "ä»éæ©ä¸­ç§»é¤",
      removeFromCommitSelection: "ä»æäº¤éæ©ä¸­ç§»é¤",
      unstageFile: "åæ¶æå­",
      selectionHint: "éæ©âå·²åå«âæâå¾å¤çâä»¥å¯ç¨è¡éæ©ã",
      selectedLines: {
        selectLinesForCommit: "éæ©è¡ç¨äºæäº¤",
        stageSelectedLines: "æå­æéè¡",
        unstageSelectedLines: "åæ¶æå­æéè¡",
      },
      clearSelection: "æ¸é¤éæ©",
    },
	    toolbar: {
	      changedFiles: "æ´æ¹çæä»¶",
	      projectFiles: "é¡¹ç®",
	      allFiles: "æææä»¶",
	      projectFilesUnavailable: "æ­¤å¤æ æ³ä½¿ç¨é¡¹ç®ç­éãæ­£å¨æ¾ç¤ºæææä»¶ã",
	      hiddenFiles: "æ¾ç¤ºéèæä»¶",
	      details: "è¯¦æ",
	      upload: "ä¸ä¼ ",
	      uploadFiles: "ä¸ä¼ æä»¶",
	      uploadFolder: "ä¸ä¼ æä»¶å¤¹",
      allRepositoryFiles: "ä»åºä¸­çæææä»¶",
      repositoryView: "ä»åºè§å¾",
      selectedForCommitView: "å·²éæ©æäº¤",
      turnView: "è½®æ¬¡è§å¾",
      sessionView: "ä¼è¯è§å¾",
      view: "è§å¾",
      review: "å®¡é",
      list: "åè¡¨",
      scm: "Git",
    },
    transfers: {
      preparingUpload: ({ count }: { count: number }) =>
        `æ­£å¨åå¤ä¸ä¼ ï¼${count} ä¸ªæä»¶ï¼â¦`,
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
      }) => `æ­£å¨ä¸ä¼  ${completed}/${total} Â· ${uploaded} / ${totalBytes}`,
      downloading: ({
        name,
        downloaded,
        totalBytes,
      }: {
        name: string;
        downloaded: string;
        totalBytes: string;
      }) => `æ­£å¨ä¸è½½ ${name} Â· ${downloaded} / ${totalBytes}`,
    },
    upload: {
      conflicts: {
        title: "ä¸ä¼ å²çª",
        body: ({
          conflictCount,
          totalCount,
        }: {
          conflictCount: number;
          totalCount: number;
        }) => `${conflictCount}/${totalCount} ä¸ªæä»¶å·²å­å¨ãä½ æ³æä¹å¤çï¼`,
        keepBoth: {
          title: "ä¿çä¸¤è",
          subtitle: "å¨å²çªåç§°åæ·»å â (1)âãâ (2)ââ¦",
        },
        replace: {
          title: "æ¿æ¢",
          subtitle: "è¦çç°ææä»¶ã",
        },
        skip: {
          title: "è·³è¿",
          subtitle: "ä»ä¸ä¼ ä¸å­å¨çæä»¶ã",
        },
      },
    },
    fileEmpty: "æä»¶ä¸ºç©º",
    noChanges: "æ²¡æè¦æ¾ç¤ºçæ´æ¹",
    sourceControlOperations: {
      title: "çæ¬æ§å¶",
      actorThisSession: "æ¬ä¼è¯",
      actorSession: ({ sessionIdPrefix }: { sessionIdPrefix: string }) =>
        `ä¼è¯ ${sessionIdPrefix}`,
      running: ({ operation, actor }: { operation: string; actor: string }) =>
        `è¿è¡ä¸­ï¼${operation} Â· ${actor}`,
      lockedBy: ({ actor }: { actor: string }) =>
        `çæ¬æ§å¶æä½å·²è¢« ${actor} éå®ã`,
      globalLock: "æä½ææ¶è¢«éå®ï¼å ä¸ºå¦ä¸ä¸ªä¼è¯æ­£å¨è¿è¡çæ¬æ§å¶å½ä»¤ã",
      selection: ({ count }: { count: number }) =>
        count === 1
          ? "å·²éæ© 1 ä¸ªæä»¶ç¨äºä¸ä¸æ¬¡æäº¤ã"
          : `å·²éæ© ${count} ä¸ªæä»¶ç¨äºä¸ä¸æ¬¡æäº¤ã`,
      clear: "æ¸é¤",
      conflictsDetected:
        "æ£æµå°å²çªãå¨å²çªè§£å³ä¹åï¼æäº¤ãæååæ¨éå°è¢«é»æ­¢ã",
      actions: {
        fetch: "è·å",
        pull: "æå",
        push: "æ¨é",
      },
      blockedHints: {
        lock: "éå®",
        commitBlocked: "æäº¤è¢«é»æ­¢",
        pullBlocked: "æåè¢«é»æ­¢",
        pushBlocked: "æ¨éè¢«é»æ­¢",
      },
      update: {
        remotes: {
          title: "è¿ç¨",
          empty: "æ­¤ä»åºå°æªéç½®è¿ç¨ã",
          addTitle: "æ·»å è¿ç¨",
          editTitle: ({ name }: { name: string }) => `ç¼è¾ ${name}`,
          add: "æ·»å è¿ç¨",
          remove: "ç§»é¤",
          nameLabel: "è¿ç¨åç§°",
          fetchUrlLabel: "æå URL",
          pushUrlLabel: "æ¨é URL",
          namePlaceholder: "origin",
          fetchUrlPlaceholder: "æå URL",
          pushUrlPlaceholder: "Push URLï¼å¯éï¼",
          noFetchUrl: "æ  Fetch URL",
          removeConfirmTitle: "ç§»é¤è¿ç¨ï¼",
          removeConfirmBody: ({ name }: { name: string }) =>
            `ä»æ­¤ä»åºç§»é¤ ${name}ï¼`,
          errors: {
            nameRequired: "è¯·è¾å¥è¿ç¨åç§°ã",
            fetchUrlRequired: "è¯·è¾å¥ Fetch URLã",
            addFailed: "æ·»å è¿ç¨å¤±è´¥ã",
            saveFailed: "æ´æ°è¿ç¨å¤±è´¥ã",
            removeFailed: "ç§»é¤è¿ç¨å¤±è´¥ã",
          },
        },
        publishRepository: {
          title: "åå¸å° GitHub",
          body: "åå»º GitHub ä»åºå¹¶å°å¶æ·»å ä¸º originã",
          ownerLabel: "ææè",
          repositoryNameLabel: "ä»åºåç§°",
          repositoryNamePlaceholder: "ä»åºåç§°",
          visibilityLabel: "å¯è§æ§",
          private: "ç§æ",
          public: "å¬å¼",
          internal: "åé¨",
          remoteKindLabel: "è¿ç¨ URL",
          httpsRemote: "HTTPS è¿ç¨",
          sshRemote: "SSH è¿ç¨",
          originConflictLabel: "ç°æ origin",
          keepOrigin: "ä¸æ¿æ¢",
          setOriginUrl: "è®¾ç½® origin URL",
          pushCurrentBranch: "æ¨éå½ååæ¯",
          publish: "åå¸ä»åº",
          publishing: "æ­£å¨åå¸â¦",
          noTargets: "è¿æ¥ GitHub æä½¿ç¨ gh CLI ç»å½ä»¥åå¸æ­¤ä»åºã",
          errors: {
            targetRequired: "è¯·éæ© GitHub å¸æ·æç»ç»ã",
            nameRequired: "è¯·è¾å¥ä»åºåç§°ã",
            loadTargetsFailed: "å è½½ GitHub åå¸ç®æ å¤±è´¥ã",
            publishFailed: "åå¸ä»åºå¤±è´¥ã",
          },
        },
        branchIntegration: {
          title: "åå¹¶åååº",
          sourceLabel: "æºåæ¯",
          sourcePlaceholder: "åæ¯æè¿ç¨å¼ç¨",
          merge: "åå¹¶",
          rebase: "ååº",
          continue: "ç»§ç»­",
          abort: "ä¸­æ­¢",
          operationInProgress: ({ operation, source }: { operation: string; source: string }) =>
            `æ­£å¨ä» ${source} æ§è¡ ${operation}`,
          errors: {
            sourceRequired: "è¯·è¾å¥æºåæ¯æå¼ç¨ã",
            mergeFailed: "åå¹¶åæ¯å¤±è´¥ã",
            rebaseFailed: "ååºåæ¯å¤±è´¥ã",
            continueFailed: "ç»§ç»­æä½å¤±è´¥ã",
            abortFailed: "ä¸­æ­¢æä½å¤±è´¥ã",
          },
        },
        pullRequests: {
          title: "æåè¯·æ±",
          readyTitle: "å¯ä»¥æå¼æåè¯·æ±",
          view: "æ¥ç PR",
          openOrReuse: "æå¼æå¤ç¨ PR",
          pushAndOpen: "æ¨éå¹¶æå¼ PR",
          createFeatureBranch: "åå»ºåè½åæ¯",
          createFeatureBranchAndOpen: "åå»ºåæ¯å¹¶æå¼ PR",
          featureBranchPromptTitle: "åè½åæ¯åç§°",
          featureBranchPromptBody: "Happier ä¼åæ£åºæ­¤åæ¯åç»§ç»­ã",
          defaultBranchRequiresFeature: "ä»é»è®¤åæ¯æå¼æåè¯·æ±åï¼è¯·ååå»ºåè½åæ¯ã",
          defaultBranchDenied: "ä¸è½ç´æ¥ä»é»è®¤åæ¯æå¼æåè¯·æ±ã",
          states: {
            ready: "å°±ç»ª",
            open: "å·²æå¼",
            closed: "å·²å³é­",
            merged: "å·²åå¹¶",
          },
          status: {
            creating: "æ­£å¨æå¼æåè¯·æ±â¦",
            creatingFeatureBranch: "æ­£å¨åå»ºåè½åæ¯â¦",
            creatingFeatureBranchPullRequest: "æ­£å¨åå»ºåè½åæ¯å¹¶æå¼æåè¯·æ±â¦",
            pushingAndCreating: "æ­£å¨æ¨éåæ¯å¹¶æå¼æåè¯·æ±â¦",
          },
          unavailable: {
            notRepositoryTitle: "æªæ£æµå°ä»åº",
            notRepositoryBody: "å½æ­¤ä¼è¯è¿æ¥å°æºä»£ç ç®¡çä»åºæ¶ï¼ä¼æ¾ç¤ºæåè¯·æ±æä½ã",
            unknownProviderTitle: "æªæ£æµå°æç®¡æä¾å",
            unknownProviderBody: "æ·»å  GitHubãGitLab æ Bitbucket è¿ç¨ä»¥å¯ç¨æåè¯·æ±æä½ã",
            noBranchTitle: "æªéæ©åæ¯",
            noBranchBody: "æå¼æåè¯·æ±åè¯·åæ£åºä¸ä¸ªåæ¯ã",
            detachedHeadTitle: "åç¦»ç HEAD",
            detachedHeadBody: "æå¼æåè¯·æ±åè¯·åæ£åºä¸ä¸ªåæ¯ã",
          },
          errors: {
            featureBranchRequired: "æå¼æåè¯·æ±åè¯·ååå»ºåè½åæ¯ã",
            openFailed: "æå¼æåè¯·æ±å¤±è´¥ã",
            branchNameRequired: "è¯·è¾å¥åè½åæ¯åç§°ã",
            createBranchFailed: "åå»ºåè½åæ¯å¤±è´¥ã",
            stackedFailed: "æ æ³å®ææåè¯·æ±æµç¨ã",
          },
        },
      },
    },
  },

  executionRuns: {
    newRun: {
      headerTitle: "å¼å§è¿è¡",
      sections: {
        intent: "æå¾",
        permissions: "æé",
        backends: "åç«¯",
        instructions: "æä»¤",
      },
      intents: {
        review: "å®¡é",
        plan: "è®¡å",
        delegate: "å§æ´¾",
      },
      permissionModes: {
        readOnly: "åªè¯»",
        default: "é»è®¤",
      },
      instructionsPlaceholder: "å­ä»£çåºè¯¥åä»ä¹ï¼",
      actions: {
        start: "å¼å§",
      },
      guidancePreview: "æå¯¼é¢è§",
      a11y: {
        startRun: "å¼å§è¿è¡",
        cancel: "åæ¶",
        selectIntent: ({ intent }: { intent: string }) => `éæ©æå¾ ${intent}`,
        selectPermissionMode: ({ mode }: { mode: string }) => `éæ©æé ${mode}`,
        toggleBackend: ({ backendId }: { backendId: string }) => `åæ¢åç«¯ ${backendId}`,
      },
    },
    details: {
      titles: {
        executionRun: "æ§è¡",
        executionRunWithIntent: ({ intent }: { intent: string }) => `${intent} Â· æ§è¡`,
      },
      labels: {
        status: "ç¶æ",
        statusValue: ({ value }: { value: string }) => `Status: ${value}`,
        runId: ({ value }: { value: string }) => `Run ID: ${value}`,
        backend: ({ value }: { value: string }) => `Backend: ${value}`,
        permissions: ({ value }: { value: string }) => `Permissions: ${value}`,
        mode: ({ value }: { value: string }) => `Mode: ${value}`,
        intent: "æå¾",
        backendId: "åç«¯ ID",
        permissionMode: "æéæ¨¡å¼",
        retentionPolicy: "ä¿çç­ç¥",
        runClass: "è¿è¡ç±»å«",
        ioMode: "I/O æ¨¡å¼",
      },
      launchOrigin: {
        crossSession: ({ sessionId }: { sessionId: string }) => `ç±ä¼è¯ ${sessionId} å¯å¨`,
        externalCli: "ç± CLI ä»å¤é¨å¯å¨",
        externalMcp: "éè¿ MCP ä»å¤é¨å¯å¨",
        externalAction: "éè¿ Happier æä½ä»å¤é¨å¯å¨",
        externalUnknown: "ä»å¤é¨å¯å¨ï¼æ¥æºæªç¥ï¼",
        legacyUnknown: "å¯å¨æ¥æºæªç¥",
      },
      timestamps: {
        started: "å¼å§",
        finished: "å®æ",
      },
    },
  },

      settingsActions: {
        aboutSubtitle: "éæ©æ¯ä¸ªæä½å¨åºç¨ãè¯­é³åéæä¸­çæ¾ç¤ºä½ç½®ãä¸å¯ç¨å¡çä¼ä¿æå¯è§ï¼ä»¥ä¾¿ä½ äºè§£åªäºåå®¹è¢«åè½ãéç§æè¿è¡æ¶æ¯ææé»æ­¢ã",
        aboutFooter: "è¿äºè®¾ç½®ä¼å¨å±åºç¨å°ä½ çè´¦å·é»è®¤å¼ãä¸å¯ç¨å¡çä¼è§£éç®æ å½åä¸ºä½è¢«é»æ­¢ã",
        searchPlaceholder: "æç´¢æä½",
        detailSearchPlaceholder: "æç´¢çé¢",
        noResults: "æ²¡ææä½å¹éä½ å½åçæç´¢ã",
        noTargetsMatch: "æ²¡æçé¢ä¸å½åæç´¢å¹éã",
        noDescription: "ææ¶æ²¡æå¯ç¨è¯´æã",
        requireApproval: "éè¦æ¹å",
        invalidActionTitle: "æªæ¾å°æä½",
        invalidActionSubtitle: "æ­¤æä½å¨æ­¤çæ¬ä¸­ä¸åå¯ç¨ã",
        configureActionAccessibilityLabel: "éç½®æä½",
        approvalHelpTitle: "æ¹åæ¨¡å¼",
        approvalHelpBody: "âåè¯¢é®âè¦æ±å¨æ­¤æä½ä»è¯¥çé¢è¿è¡åè·å¾æ¹åãåºç¨åæ§ä»¶å¯è½æ¾ç¤ºç¡®è®¤å¯¹è¯æ¡ãå¯¹äº AI ä¼è¯ï¼æ¹åè¯·æ±ä¼æå¥ç°ææ¹åçé¢ï¼èä¸ä¼å¨æ¨¡æçªå£ä¸­ç­å¾ãâåè®¸âåè®©æ­¤æä½æ éæ¹åè¯·æ±å³å¯è¿è¡ã",
        toolExposure: {
            title: "å·¥å·å¬å¼",
            footer: "æ§å¶ç¬¦åæ¡ä»¶çæä½æ¯æ¾ç¤ºä¸ºç´æ¥å·¥å·ï¼è¿æ¯ä»å¯éè¿æä½åç°ä½¿ç¨ã",
            subtitle: "æ§å¶æ­¤çé¢çç´æ¥å·¥å·æ³¨åã",
            disabledSubtitle: "è¯·åå¼å¯æ­¤çé¢ï¼åæ´æ¹å·¥å·å¬å¼æ¹å¼ã",
            options: {
                default: {
                    subtitle: "éµå¾ªæ­¤çé¢çäº§åé»è®¤å¼ã",
                },
                defaultDiscoverableOnly: {
                    title: "ä½¿ç¨é»è®¤å¼ï¼ä»å¯åç°ï¼",
                },
                defaultDirect: {
                    title: "ä½¿ç¨é»è®¤å¼ï¼ç´æ¥å·¥å·ï¼",
                },
                discoverableOnly: {
                    title: "ä»å¯åç°",
                    subtitle: "å¯éè¿æä½åç°ä½¿ç¨ï¼èä¸ä¼æ·»å ç´æ¥å·¥å·ã",
                },
                direct: {
                    title: "ç´æ¥å·¥å·",
                    subtitle: "å°æ­¤æä½æ³¨åä¸ºå¯ç´æ¥è°ç¨çå·¥å·ã",
                },
            },
        },
        spawnPolicy: {
            title: "AI ä¼è¯åå»ºç­ç¥",
            footer: "è¿äºæ§å¶é¡¹ä»å¨ Happier ä¼è¯åçå©æåå»ºå¦ä¸ä¸ªä¼è¯æ¶çæãç»§æ¿èªç¶ä¼è¯çè®¾ç½®ä»ä¼è¢«åè®¸ï¼è¢«æç»çé¡¹ç®ä¼ç¨æ¸æ°éè¯¯æç»æ¾å¼è¦çã",
            toggles: {
                allowCustomDirectory: { title: "èªå®ä¹ç®å½", subtitle: "åè®¸å©æéæ©ä¸åçå·¥ä½ç®å½ã" },
                allowCrossMachine: { title: "è·¨æºå¨ç®æ ", subtitle: "åè®¸å¨å¦ä¸å°å¯ç¨æºå¨ä¸åå»ºä¼è¯ã" },
                allowBackendTargetOverride: { title: "åç«¯ç®æ ", subtitle: "åè®¸éæ©ä¸åçä»£çæåç«¯ç®æ ã" },
                allowModelOverride: { title: "æ¨¡å", subtitle: "åè®¸éæ©æ¨¡åï¼èä¸æ¯ç»§æ¿ç¶ä¼è¯æ¨¡åã" },
                allowPermissionModeOverride: { title: "æéæ¨¡å¼", subtitle: "åè®¸ç¸åææ´ä½æéçè¦çãæéæåä»ä¼è¢«æç»ã" },
                allowAgentModeOverride: { title: "ä»£çæ¨¡å¼", subtitle: "åè®¸éæ©ä»£çæä¼è¯æ¨¡å¼ã" },
                allowConfigOptionOverrides: { title: "éç½®éé¡¹", subtitle: "åè®¸æèå¼ºåº¦å workflow ç­æä¾æ¹éé¡¹ã" },
                allowProfileOverride: { title: "éç½®æ¡£", subtitle: "åè®¸æ id éæ©éç½®æ¡£ï¼ä¸ä¸æ´é²ç§å¯ã" },
                allowEnvironmentVariables: { title: "ç¯å¢åé", subtitle: "åè®¸å¨æ°ä¼è¯ä¸­æ¾å¼è®¾ç½®ç¯å¢åéã" },
                allowConnectedServicesOverride: { title: "å·²è¿æ¥æå¡", subtitle: "åè®¸æå¼ç¨éæ©å·²è¿æ¥æå¡ç»å®ã" },
                allowMcpSelectionOverride: { title: "MCP éæ©", subtitle: "åè®¸è¦çç»§æ¿ç MCP æå¡å¨éæ©ã" },
                allowTranscriptStorageOverride: { title: "è½¬å½å­å¨", subtitle: "åè®¸éæ©å¼å®¹çè½¬å½å­å¨æ¨¡å¼ã" },
            },
            permissionCeiling: {
                title: "æéä¸é",
                subtitle: "è°ç¨æ¹æéä»¥ä¸çå¯éé¢å¤ä¸éã",
                options: {
                    inherit: { title: "æ é¢å¤ä¸é", subtitle: "ä»ä½¿ç¨è°ç¨æ¹æéä½ä¸ºä¸éã" },
                    default: { title: "é»è®¤", subtitle: "è¦æ±æ­£å¸¸å®¡æ¹è¡ä¸ºææ´ä½æéã" },
                    acceptEdits: { title: "æ¥åç¼è¾", subtitle: "åè®¸èªå¨ç¼è¾ï¼ä½ä¸åè®¸å®å¨ç»è¿ã" },
                    bypassPermissions: { title: "ç»è¿æé", subtitle: "ä»å½è°ç¨æ¹ä¹å·å¤æ¶ï¼æåè®¸æé«å°å®å¨ç»è¿ã" },
                    plan: { title: "è®¡å", subtitle: "å°åå»ºçä¼è¯éå¶ä¸ºè®¡åæåªè¯»è¡ä¸ºã" },
                    "read-only": { title: "åªè¯»", subtitle: "å°åå»ºçä¼è¯éå¶ä¸ºåªè¯»è¡ä¸ºã" },
                    "safe-yolo": { title: "å®å¨ yolo", subtitle: "åè®¸å¯¹å·¥ä½åºè¿è¡å®å¨çèªå¨åå¥ã" },
                    yolo: { title: "Yolo æ¨¡å¼", subtitle: "ä»å½è°ç¨æ¹ä¹å·å¤æ¶ï¼æåè®¸æé«å° yoloã" },
                },
            },
        },
        status: {
            allowed: ({ count }: { count: number }) => `${count} ä¸ªåè®¸`,
            askFirst: ({ count }: { count: number }) => `${count} ä¸ªåè¯¢é®`,
            off: ({ count }: { count: number }) => `${count} ä¸ªå³é­`,
            unavailable: ({ count }: { count: number }) => `${count} ä¸ªä¸å¯ç¨`,
        },
        modes: {
            off: "å³é­",
            askFirst: "åè¯¢é®",
            allowed: "åè®¸",
        },
        sections: {
            app: 'åºç¨å',
            voice: 'è¯­é³',
            integrations: 'éæ',
        },
        badges: {
            unavailable: 'ä¸å¯ç¨',
        },
        reasons: {
            voiceFeature: 'å¯ç¨è¯­é³å©æè®¾ç½®åæè½ä½¿ç¨æ­¤ç®æ ã',
            voiceInventoryPrivacy: 'å¨è¯­é³å©æéç§è®¾ç½®ä¸­å¼å¯âå±äº«è®¾å¤æ¸åâåæè½ä½¿ç¨æ­¤ç®æ ã',
            mcpFeature: 'å¯ç¨ MCP æå¡å¨åæè½éè¿ MCP å±ç¤ºæ­¤æä½ã',
            executionRunsFeature: 'å¯ç¨æ§è¡è¿è¡åæè½ä½¿ç¨æ­¤æä½æç®æ ã',
            memorySearchFeature: 'å¯ç¨æ¬å°è®°å¿æç´¢åæè½ä½¿ç¨æ­¤æä½ã',
            sessionHandoffFeature: 'å¯ç¨ä¼è¯æ¥åæ¯æåæè½ä½¿ç¨æ­¤æä½ã',
            notAvailableInThisApp: 'æ­¤ç®æ ç®åå°æªå¨æ­¤å®¢æ·ç«¯ä¸­æ¾ç¤ºã',
        },
        targets: {
            session_header: {
                title: 'ä¼è¯æ é¢æ ',
                subtitle: 'æ¾ç¤ºå¨ä¼è¯æ é¢æ å·¥å·æ ä¸­ã',
            },
            session_action_menu: {
                title: 'ä¼è¯èå',
                subtitle: 'æ¾ç¤ºå¨ä¼è¯æä½èåä¸­ã',
            },
            session_info: {
                title: 'ä¼è¯è¯¦æ',
                subtitle: 'æ¾ç¤ºå¨ä¼è¯ä¿¡æ¯é¡µé¢ä¸­ã',
            },
            command_palette: {
                title: 'å½ä»¤é¢æ¿',
                subtitle: 'æ¾ç¤ºå¨å¨å±å½ä»¤é¢æ¿ä¸­ã',
            },
            slash_command: {
                title: 'ææ å½ä»¤',
                subtitle: 'å¯å¨ææ å½ä»¤æ ·å¼çæä½éæ©å¨ä¸­ä½¿ç¨ã',
            },
            agent_input_chips: {
                title: 'è¾å¥æ å¿«æ·çæ®µ',
                subtitle: 'æ¾ç¤ºå¨ä»£çè¾å¥æ¡éè¿çå¿«æ·çæ®µã',
            },
            voice_panel: {
                title: 'è¯­é³é¢æ¿',
                subtitle: 'æ¾ç¤ºå¨è¯­é³å©æé¢æ¿ä¸­ã',
            },
            run_list: {
                title: 'è¿è¡åè¡¨',
                subtitle: 'æ¾ç¤ºå¨æ§è¡è¿è¡åè¡¨ä¸­ã',
            },
            run_card: {
                title: 'è¿è¡å¡ç',
                subtitle: 'æ¾ç¤ºå¨æ§è¡è¿è¡å¡çä¸ã',
            },
            voice_tool: {
                title: 'è¯­é³å·¥å·',
                subtitle: 'å¯ä¾è¯­é³ä»£çä½ä¸ºå¯è°ç¨å·¥å·ä½¿ç¨ã',
            },
            voice_action_block: {
                title: 'è¯­é³æä½å',
                subtitle: 'æ¾ç¤ºå¨è¯­é³æä½ååäº¤äºæ§ä»¶ä¸­ã',
            },
            session_agent: {
                title: 'AI ä¼è¯',
                subtitle: 'æ§å¶å¨ Happier ä¼è¯åè¿è¡çå©æå¯ç¨çå·¥å·ã',
            },
            mcp: {
                title: 'MCP',
                subtitle: 'æ§å¶ä½¿ç¨ Happier MCP æä½ç®å½çå¤é¨ MCP å®¢æ·ç«¯ã',
            },
            cli: {
                title: 'ä¼è¯æ§å¶ CLI',
                subtitle: 'å¯éè¿ä¼è¯æ§å¶ CLI çé¢ä½¿ç¨ã',
            },
            contextual_ui: {
                title: 'ä¸ä¸æ UI',
                subtitle: 'æ¾ç¤ºå¨æ²¡æä¸å±ä½ç½®çä¸ä¸æ UI åºåä¸­ã',
            },
        },
    },

settingsSession: {
    terminalHostTitle: 'æ°ä¼è¯çç»ç«¯å®¿ä¸»',
    terminalHostNone: 'ä¸ä½¿ç¨ç»ç«¯å®¿ä¸»',
    newSessionAfterSend: { title: "åéå", footer: "éæ©ä»æ°ä¼è¯ç¼è¾å¨åéæ¶çè¡ä¸ºãé¿æåéå¯ä¸ºåæ¡æ¶æ¯éæ©å¦ä¸ç§æ¹å¼ã", openTitle: "æå¼ä¼è¯", openSubtitle: "ä¼è¯å¯å¨åç«å³åå¾ã", startAnotherTitle: "çä¸å¹¶å¼å§å¦ä¸ä¸ª", startAnotherSubtitle: "å¨åå°ç»§ç»­å¯å¨ï¼å¹¶æå¼æ°çèç¨¿ã" },
    newSessionDraftEntry: {
        title: 'æ°ä¼è¯èç¨¿',
        footer: 'éæ©âæ°ä¼è¯âæ¯ç»§ç»­æ­¤è®¾å¤ä¸çèç¨¿ï¼è¿æ¯æå¼æ°èç¨¿ã',
        resumeTitle: 'ç»§ç»­ä¸ä¸ä¸ªèç¨¿',
        resumeSubtitle: 'ç»§ç»­å¨æ­¤è®¾å¤ä¸éè¿âæ°ä¼è¯âå¼å§çèç¨¿ã',
        freshTitle: 'å§ç»éæ°å¼å§',
        freshSubtitle: 'æ¯æ¬¡éæ©âæ°ä¼è¯âæ¶é½æå¼ä¸ä¸ªæ°èç¨¿ã',
    },
	    sessionList: {
	        title: 'ä¼è¯åè¡¨',
	        footer: 'èªå®ä¹ä¼è¯åè¡¨æ¯è¡æ¾ç¤ºçåå®¹ã',
	        tagsTitle: 'ä¼è¯æ ç­¾',
	        tagsEnabledSubtitle: 'å¨ä¼è¯åè¡¨ä¸­æ¾ç¤ºæ ç­¾æ§ä»¶',
	        tagsDisabledSubtitle: 'éèæ ç­¾æ§ä»¶',
         agentActivityCountTitle: 'åè¡¨è¡ä¸­çä»£çæ°é',
         agentActivityCountEnabledSubtitle: 'æ¾ç¤ºæ¯ä¸ªä¼è¯æå¤å°ä»£çå¨å·¥ä½',
         agentActivityCountDisabledSubtitle: 'åè¡¨è¡ä¸­ä¸æ¾ç¤ºä»£çæ°é',
	        workingStatusAnimatedTextTitle: 'å¨æå·¥ä½ææ¬',
	        workingStatusAnimatedTextEnabledSubtitle: 'ä¼è¯è¿è¡æ¶è½®æ¢å·¥ä½å¨è¯',
	        workingStatusAnimatedTextDisabledSubtitle: 'ä¼è¯è¿è¡æ¶æ¾ç¤ºåºå®çâæ­£å¨å·¥ä½...âæ ç­¾',
	        backgroundWorkAttentionModeTitle: "åå°å·¥ä½æé´çæªè¯»åå¤",
	        backgroundWorkAttentionModeSubtitle: "éæ©åå°å·¥ä½ç»§ç»­è¿è¡æ¶æªè¯»åå¤çæ¾ç¤ºä½ç½®ãéè¦ä½ å¤ççè¯·æ±ä»ä¼æ è®°ä¸ºéè¦æ³¨æã",
	        backgroundWorkAttentionKeepWorkingTitle: "ä¿çå·¥ä½ç¶æ",
	        backgroundWorkAttentionKeepWorkingSubtitle: "ä¿æå·¥ä½ç¶æï¼å¹¶å¨ææªè¯»åå¤æ¶æ¾ç¤ºèè²ä¸­å¿åç¹",
	        backgroundWorkAttentionKeepWorkingUnreadTitle: "å¨âæ­£å¨å·¥ä½âä¸­æ¾ç¤ºæªè¯»ç¶æ",
	        backgroundWorkAttentionKeepWorkingUnreadSubtitle: "å°ä¼è¯ä¿çå¨âæ­£å¨å·¥ä½âï¼å¨ä½ éè¯»åå¤åæ¾ç¤ºæªè¯»ç¶æ",
	        backgroundWorkAttentionShowUnreadTitle: "å°æªè¯»ä¼è¯ç§»è³âéè¦æ³¨æâ",
	        backgroundWorkAttentionShowUnreadSubtitle: "åå°å·¥ä½ç»§ç»­è¿è¡æ¶ï¼å°ææªè¯»åå¤çä¼è¯ç§»è³âéè¦æ³¨æâ",
	        attentionPromotionModeTitle: 'éè¦æ³¨æçä¼è¯',
	        attentionPromotionModeSubtitle: 'éæ©ç­å¾ä½ å¤çæå¯ä¾æ¥ççä¼è¯åºç°çä½ç½®',
	        attentionPromotionModeOffTitle: 'ä¿çå¨å¸¸è§ä½ç½®',
	        attentionPromotionModeOffSubtitle: 'ä¿æåè¡¨ç°æçåç»åæåº',
	        attentionPromotionModeGlobalTitle: 'å¨é¡¶é¨ç½®é¡¶åç»',
	        attentionPromotionModeGlobalSubtitle: 'å¨å¶ä»ä¼è¯ä¸æ¹æ¾ç¤ºä¸ä¸ªæ³¨æäºé¡¹åç»',
	        attentionPromotionModeWithinGroupsTitle: 'ç§»å°å½ååç»é¡¶é¨',
	        attentionPromotionModeWithinGroupsSubtitle: 'å°ä¼è¯ä¿çå¨å¶æä»¶å¤¹æå·¥ä½åºå',
	        reminderAutoClearOnOpenTitle: "æå¼æ¶æ¸é¤æé",
	        reminderAutoClearOnOpenSubtitle: "å³é­åéæå¨ç§»é¤å·²å°æçæéãæªæ¥çæéä»æè®¡åä¿çã",
	        attentionStandingDefaultTitle: 'å°ä¼è¯ä¿çå¨éè¦æ³¨æ',
	        attentionStandingDefaultEnabledSubtitle: 'æ¯ä¸ªä¼è¯é½ä¼ä¸ç´ä¿çï¼ç´å°ä½ ç§»é¤å®',
	        attentionStandingDefaultDisabledSubtitle: 'éä¸ªä¿çä¼è¯',
	        attentionStandingDefaultUnavailableSubtitle: 'è¯·åå¨âéè¦æ³¨æçä¼è¯âä¸­éæ©æ¾ç¤ºä½ç½®',
	        workingPlacementModeTitle: 'æ­£å¨å·¥ä½çä¼è¯',
	        workingPlacementModeSubtitle: 'éæ©å½åæ­£å¨å·¥ä½çä¼è¯æ¾ç¤ºå¨åªé',
	        workingPlacementModeOffTitle: 'ä¿çå¨æ­£å¸¸ä½ç½®',
	        workingPlacementModeOffSubtitle: 'æå½ååç»åæåºä¿çæ­£å¨å·¥ä½çä¼è¯',
	        workingPlacementModeGlobalTitle: 'åç»å°é¡¶é¨',
	        workingPlacementModeGlobalSubtitle: 'å¨éè¦æ³¨æçä¼è¯ä¸æ¹æ¾ç¤ºä¸ä¸ªå·¥ä½ä¸­åç»',
	        workingPlacementModeWithinGroupsTitle: 'ç§»å°å½ååç»é¡¶é¨',
	        workingPlacementModeWithinGroupsSubtitle: 'å°æ­£å¨å·¥ä½çä¼è¯ä¿çå¨å¶æä»¶å¤¹æå·¥ä½åºå',
	        narrowWorkingIndicatorTitle: 'çªåè¡¨å·¥ä½æç¤ºå¨',
	        narrowWorkingIndicatorSpinnerSelectedSubtitle: 'å¨çªè¡ä¸­æ¾ç¤ºå°åä¸­æ§å è½½æç¤ºå¨',
	        narrowWorkingIndicatorPulseSelectedSubtitle: 'å¨çªè¡ä¸­æ¾ç¤ºèå²åç¹',
	        narrowWorkingIndicatorSpinnerTitle: 'å è½½æç¤ºå¨',
	        narrowWorkingIndicatorSpinnerSubtitle: 'ä¼è¯å·¥ä½æ¶æ¾ç¤ºç´§åçä¸­æ§å è½½æç¤ºå¨ã',
	        narrowWorkingIndicatorPulseTitle: 'èå²åç¹',
	        narrowWorkingIndicatorPulseSubtitle: 'ä¼è¯å·¥ä½æ¶æ¾ç¤ºç´§åçå¨ç»åç¹ã',
	        workingIndicatorTitle: 'å·¥ä½æç¤ºå¨',
	        workingIndicatorSpinnerSelectedSubtitle: 'ä¼è¯å·¥ä½æ¶æ¾ç¤ºå°åä¸­æ§å è½½æç¤ºå¨',
	        workingIndicatorPulseSelectedSubtitle: 'ä¼è¯å·¥ä½æ¶æ¾ç¤ºèå²åç¹',
	        workingIndicatorSpinnerTitle: 'å è½½æç¤ºå¨',
	        workingIndicatorSpinnerSubtitle: 'ä¼è¯å·¥ä½æ¶æ¾ç¤ºç´§åçä¸­æ§å è½½æç¤ºå¨ã',
	        workingIndicatorPulseTitle: 'èå²åç¹',
	        workingIndicatorPulseSubtitle: 'ä¼è¯å·¥ä½æ¶æ¾ç¤ºç´§åçå¨ç»åç¹ã',
	        identityDisplayTitle: 'ä¼è¯æ è¯',
	        identityDisplaySubtitle: 'éæ©åè¡¨ä¸­ä¼è¯åç§°åæ¾ç¤ºçåå®¹ã',
	        identityDisplayAvatarTitle: 'å¤´å',
	        identityDisplayAvatarSubtitle: 'æ¾ç¤ºæ¯ä¸ªä¼è¯çæçå¤´åã',
	        identityDisplayAgentLogoTitle: 'ä»£çæ å¿',
	        identityDisplayAgentLogoSubtitle: 'æ¾ç¤ºæ¯ä¸ªä¼è¯çä»£çæ å¿ã',
	        identityDisplayNoneTitle: 'æ ',
	        identityDisplayNoneSubtitle: 'éèä¼è¯è¡ä¸­çæ è¯æ è®°ã',
	        headerIdentityDisplayTitle: 'ä¼è¯é¡µçæ è¯',
	        headerIdentityDisplaySubtitle: 'éæ©å¨ä¼è¯åæ é¢åæ¾ç¤ºçåå®¹ã',
	        headerIdentityDisplayAvatarTitle: 'å¤´å',
	        headerIdentityDisplayAvatarSubtitle: 'æ¾ç¤ºä¼è¯çæçå¤´åã',
	        headerIdentityDisplayAgentLogoTitle: 'æºè½ä½å¾½æ ',
	        headerIdentityDisplayAgentLogoSubtitle: 'æ¾ç¤ºè¿è¡è¯¥ä¼è¯çæºè½ä½å¾½æ ã',
	        headerIdentityDisplayNoneTitle: 'æ ',
	        headerIdentityDisplayNoneSubtitle: 'é¡µçç´æ¥ä»ä¼è¯æ é¢å¼å§ã',
	        activeColorTitle: 'æ´»è·æ é¢é¢è²',
	        activeColorSubtitle: 'éæ©åªäºä¼è¯ä½¿ç¨æ´»è·æ é¢é¢è²ã',
	        activeColorActivityAndAttentionTitle: 'æ´»å¨åéæ³¨æ',
	        activeColorActivityAndAttentionSubtitle: 'ä¸ºæ­£å¨å·¥ä½çä¼è¯åéè¦æ³¨æçä¼è¯ä½¿ç¨æ´»è·é¢è²ã',
	        activeColorAttentionOnlyTitle: 'ä»éæ³¨æ',
	        activeColorAttentionOnlySubtitle: 'ä»ä¸ºéè¦ä½ æ³¨æçä¼è¯ä½¿ç¨æ´»è·é¢è²ã',
	        activeColorAllActiveTitle: 'æææ´»è·ä¼è¯',
	        activeColorAllActiveSubtitle: 'ä¸ºæ¯ä¸ªæ´»è·ä¸å·²è¿æ¥çä¼è¯ä½¿ç¨æ´»è·é¢è²ã',
	        folderSortModeTitle: 'æä»¶å¤¹é¡ºåº',
	        folderSortModeSubtitle: 'éæ©æä»¶å¤¹åä¼è¯å¦ä½å±ç¨åè¡¨ã',
	        folderSortModeFoldersFirstTitle: 'æä»¶å¤¹ä¼å',
	        folderSortModeFoldersFirstSubtitle: 'å¨æ¯ä¸ªå·¥ä½åºææä»¶å¤¹ä¸­ï¼å°æä»¶å¤¹åç»æ¾ç¤ºå¨ä¼è¯ä¸æ¹ã',
	        folderSortModeMixedTitle: 'ä¸ä¼è¯æ··å',
	        folderSortModeMixedSubtitle: 'åè®¸æä»¶å¤¹åä¼è¯ä¿æç²¾ç¡®çå±äº«é¡ºåºã',
	        sectionModeTitle: 'ä¼è¯ååº',
	        sectionModeActivitySelectedSubtitle: 'åå¼æ´»è·åéæ´»è·ä¼è¯',
	        sectionModeSingleSelectedSubtitle: 'æ¾ç¤ºä¸ä¸ªæå·¥ä½åºåç»çä¼è¯ååº',
	        sectionModeActivityTitle: 'æ´»è·åéæ´»è·',
	        sectionModeActivitySubtitle: 'åææ´»å¨ç¶æåå¼ä¼è¯ï¼åæå·¥ä½åºåç»ã',
	        sectionModeSingleTitle: 'ææä¼è¯å¨ä¸èµ·',
	        sectionModeSingleSubtitle: 'ä½¿ç¨ä¸ä¸ªä¼è¯ååºï¼å¹¶ä¸ºæ¯ä¸ªä¼è¯ä¿çå·¥ä½åºåç»ã',
	        workspacePathDisplayTitle: 'å·¥ä½åºåç§°',
	        workspacePathDisplayNameSelectedSubtitle: 'é»è®¤æ¾ç¤ºæåä¸çº§æä»¶å¤¹åç§°',
	        workspacePathDisplayPathSelectedSubtitle: 'æ¾ç¤ºå®æ´å·¥ä½åºè·¯å¾',
	        workspacePathDisplayName: 'æä»¶å¤¹åç§°',
	        workspacePathDisplayNameDescription: 'é¤éä½ éå½åäºå·¥ä½åºï¼å¦åä½¿ç¨è·¯å¾çæåä¸æ®µã',
	        workspacePathDisplayPath: 'å®æ´è·¯å¾',
	        workspacePathDisplayPathDescription: 'é¤éä½ éå½åäºå·¥ä½åºï¼å¦åä½¿ç¨æ ¼å¼ååçå·¥ä½åºè·¯å¾ã',
	        workspaceFaviconsTitle: 'å·¥ä½åºå¾æ ',
	        workspaceFaviconsEnabledSubtitle: 'å¨å·¥ä½åºåç§°ææ¾ç¤ºæ£æµå°çé¡¹ç®å¾æ ',
	        workspaceFaviconsDisabledSubtitle: 'å¨å·¥ä½åºæ é¢ä¸­éèé¡¹ç®å¾æ ',
	        workspaceMachineSubtitlesTitle: 'æºå¨åç§°',
	        workspaceMachineSubtitlesEnabledSubtitle: 'éè¦æ¶å¨å·¥ä½åºåç§°ä¸æ¹æ¾ç¤ºæºå¨åç§°',
	        workspaceMachineSubtitlesDisabledSubtitle: 'å¨å·¥ä½åºæ é¢ä¸­éèæºå¨åç§°',
	      },
	    mobileWorkspaceExperience: {
	        groupTitle: 'ç§»å¨ç«¯å·¥ä½åº',
	        groupFooter: 'æ§å¶ææºå°ºå¯¸çä¼è¯å±å¹å¦ä½ç»ç»ã',
	        title: 'é©¾é©¶è±æ¨¡å¼',
	        subtitle: 'éæ©ä¼è¯åä½¿ç¨çææºå¸å±ã',
	        options: {
	            cockpitTitle: 'é©¾é©¶è±',
	            cockpitSubtitle: 'ä½¿ç¨åºé¨æ ç­¾åæ¢èå¤©ãæä»¶ãGitãæ ç­¾é¡µåç»ç«¯ã',
	            classicTitle: 'ç»å¸',
	            classicSubtitle: 'ä½¿ç¨æ§çä¼è¯å±å¹å¸å±ã',
	        },
	    },
	    cockpitSwipeNavigation: {
	        title: 'æ»å¨åæ¢ä¼è¯',
	        enabledSubtitle: 'å¨åºé¨æ å·¦å³æ»å¨å³å¯åæ¢ä¼è¯',
	        disabledSubtitle: 'å¨åºé¨æ æ»å¨ä¸ä¼åæ¢ä¼è¯',
	    },
	    input: {
	        title: 'è¾å¥å¤è§',
	        footer: 'è®¾ç½®æºè½ä½è¾å¥æ çå¤è§ã',
	    },
        detailedBehavior: {
            title: 'è¯¦ç»ä¼è¯è¡ä¸º',
            footer: 'æå¼è¾å¥ãæä¾åéå¶ãæ¢å¤åç»ç«¯çä¸é¨è®¾ç½®é¡µã',
        },
        rootGroups: {
            launchDefaults: {
                title: 'æ°ä¼è¯é»è®¤è®¾ç½®',
                footer: 'éæ©æ°ä¼è¯å¦ä½å¼å§ï¼ä»¥åè¦è®°ä½åªäºéæ©ã',
            },
            listOrganization: {
                title: 'ä¼è¯åè¡¨ç»ç»',
                footer: 'æ§å¶æåºãåç»ãååºãéæ´»è·ä¼è¯ä»¥åæ¡é¢é¢æ¿é»è®¤å¼ã',
            },
            rowDetails: {
                title: 'ä¼è¯è¡è¯¦æ',
                footer: 'éæ©æ¯ä¸ªä¼è¯è¡æ¾ç¤ºåªäºæ ç­¾åè§è§è¯¦æã',
            },
            activitySignals: {
                title: 'æ´»å¨ä¸ç¶æä¿¡å·',
                footer: 'æ§å¶å¦ä½çªåºæ¾ç¤ºæ´»è·ãæ­£å¨å·¥ä½åéè¦æ³¨æçä¼è¯ã',
            },
            mobileLayout: {
                title: 'ç§»å¨ç«¯ä¼è¯å¸å±',
                footer: 'éæ©ä¼è¯åä½¿ç¨çææºå¸å±ãå¨é©¾é©¶è±æ¨¡å¼ä¸ï¼å¨åºé¨æ å·¦å³æ»å¨ä¼æä½ æåçå°çåè¡¨é¡ºåºåæ¢å°ä¸ä¸ä¸ªæä¸ä¸ä¸ªä¼è¯ã',
            },
            agentPersonalization: {
                title: 'æºè½ä½æç¤ºè¯æä»¤',
                footer: 'æ§å¶è¦æ±æºè½ä½å½åä¼è¯å¹¶å»ºè®®åå¤çæç¤ºè¯æä»¤ã',
            },
        },
        composer: {
            title: 'è¾å¥ä¸åé',
            entrySubtitle: 'Enter åéãåå²è®°å½ãè¾å¥æ å¤è§ï¼ä»¥åæºè½ä½å¿ç¢æ¶çåéè¡ä¸ºã',
        },
        providerLimits: {
            title: 'æä¾åéå¶åç¨é',
            entrySubtitle: 'ç¨ééå¶æ¢å¤åè¾å¥æ æè¾¹çæä¾åç¨éæç¤ºå¨ã',
        },
        resume: {
            title: 'æ¢å¤åäº¤æ¥',
            entrySubtitle: 'éè¿ transcript éæ¾æ¢å¤ï¼ä»¥åå¨æºå¨ä¹é´ç§»å¨ä¼è¯çé»è®¤è®¾ç½®ã',
        },
        runtime: {
            title: 'è¿è¡æ¶åç»ç«¯',
            entrySubtitle: 'TmuxãWindows Terminal çªå£å Terminal Connect å¼å®¹æ§ã',
        },
    banners: {
        title: 'æ¨ªå¹',
        footer: 'è¾å¥æ¡ä¸æ¹çæ¨ªå¹å¯ä»¥æå ä¸ºç¶æå¾½æ ãéæ©æ¯å¦è®°ä½è¯¥ç¶æã',
        rememberVisibilityTitle: 'è®°ä½æ¨ªå¹æ¾ç¤ºç¶æ',
        rememberVisibilitySubtitle: 'ä½ å³é­çæ¨ªå¹å°å¨æ¬è®¾å¤çææä¼è¯ä¸­ä¿æéèã',
        resetHiddenTitle: 'æ¾ç¤ºææéèçæ¨ªå¹',
        resetHiddenSubtitle: 'æ¸é¤æ¬è®¾å¤ä¸å·²éèçæ¨ªå¹ã',
    },
    inputBehavior: {
        keepFocusTitle: "åéåä¿æç¼è¾å¨ç¦ç¹",
        keepFocusSubtitle: "çå¨æ¶æ¯æ¡ä¸­ï¼ä»¥ä¾¿ç«å³ç¼åä¸ä¸æ¡æ¶æ¯ã",
        typeToFocusTitle: "éå¤è¾å¥",
        typeToFocusSubtitle: "å¨ææ¬æ¡å¤ç´æ¥è¾å¥å³å¯è·³å°æ¶æ¯æ¡ã",
        title: 'è¾å¥è¡ä¸º',
        footer: 'è®¾ç½®æ Enter åéä»¥åæ¶æ¯åå²è¡ä¸ºã',
        enterToSendEnabledNativeSubtitle: 'æ Enter åé',
    },
      windows: {
        title: 'Windows',
        defaultModeTitle: 'é»è®¤ Windows è¿ç¨ä¼è¯æ¨¡å¼',
        windowNameTitle: 'Windows Terminal çªå£åç§°',
        windowNamePlaceholder: 'happier',
        windowNameHint: 'å¨ Windows Terminal ä¸­æå¼çä¼è¯ä¼ä½¿ç¨è¿ä¸ªå½åçªå£ï¼å æ­¤æ°ä¼è¯å¯ä»¥æ¾ç¤ºä¸ºæ ç­¾é¡µã',
      },
    advanced: {
        title: 'é«çº§',
    },
    messageSending: {
      inactiveResumePolicyTitle: "åéåèªå¨æ¢å¤",
      inactiveResumePolicySubtitle: "éæ©åéæ´»å¨ä¼è¯åéæ¶æ¯å Happier åºæ§è¡çæä½ã",
      inactiveResumePolicy: {
        whenAvailableTitle: "ç«å³ææºå¨æ¢å¤æ¶",
        whenAvailableSubtitle: "å¯è¿æ¥æ¶ç«å³æ¢å¤ï¼å¦åå¨å®æ¤è¿ç¨éæ°è¿æ¥åå¤çã",
        onlineOnlyTitle: "ä»å½æºå¨å¨çº¿æ¶",
        onlineOnlySubtitle: "åéæ¶åªå°è¯ä¸æ¬¡ãè¥ä¸å¯ç¨ï¼åå°æ¶æ¯ä¿çå¨éåä¸­ã",
        manualTitle: "æ°¸ä¸èªå¨æ¢å¤",
        manualSubtitle: "å§ç»å°æ¶æ¯ä¿çå¨éåä¸­ï¼ç´å°ä½ æ¢å¤ä¼è¯ã",
      },
      title: "æ¶æ¯åé",
      footer: 'éæ©å¨ä»£çå·¥ä½æ¶åéæ¶æ¯ä¼åçä»ä¹ã',
      busySend: {
        addToTurnTitle: 'æå¥å½åè½®æ¬¡',
        addToTurnSubtitle: 'ä»£çä¼ç«å³è¯»åå¹¶ç»§ç»­å·¥ä½ï¼å°±åå¨å®èªå·±çç»ç«¯éè¾å¥ä¸æ ·ãå¦æå®æ æ³å¨è½®æ¬¡ä¸­éæ¥æ¶ï¼æ¶æ¯ä¼å¨å¾åéä¸­ç­å°æ¬è½®ç»æã',
        waitForTurnTitle: 'å å¥éåï¼ç­æ¬è½®ç»æ',
        waitForTurnSubtitle: 'å°æ¶æ¯çå¨å¾åéä¸­ï¼ä½ å¯ä»¥ç¼è¾æè°æ´é¡ºåºï¼æ¬è½®ç»æåååéã',
        interruptTitle: 'ä¸­æ­å¹¶åé',
        interruptSubtitle: 'åæ­¢ä»£çå½åçå·¥ä½å¹¶ç«å³åéæ¶æ¯ã',
      },
      inactiveSessionsTitle: 'éæ´»å¨ä¼è¯',
      inactiveSessionsFooter: 'å¨åä»£çå·²åæ­¢ææºå¨ç¦»çº¿çä¼è¯åéæ¶æ¯æ¶éç¨ã',
      pendingDrainModeTitle: "å¾åééåå¤ç",
      pendingDrainModeFooter:
        "éæ©ä»£çæ¯æ¬¡å°±ç»ªæ¶åªå¤çä¸æ¡æ¶æ¯ï¼è¿æ¯ä¸æ¬¡å¤çæ´ä¸ªå¾åééåã",
      pendingDrainMode: {
        oneAtATimeTitle: "ä¸æ¬¡ä¸æ¡æ¶æ¯",
        oneAtATimeSubtitle:
          "ä»£çæ¯æ¬¡å°±ç»ªæ¶ï¼åªå¤çä¸ä¸æ¡å¾åéæ¶æ¯ã",
        drainAllTitle: "å¤çææå¾åéæ¶æ¯",
        drainAllSubtitle:
          "å¨ä¸ä¸æ¬¡å°±ç»ªæ¶ä¸èµ·å¤çéåä¸­çæææ¶æ¯ï¼æ§è¡ä¸ºï¼ã",
      },
      pendingDeliveryTimingTitle: "å¾åééåæ¶æº",
      pendingDeliveryTimingFooter:
        "éæ©å¾åéæ¶æ¯æ¯å¨ä¸»åå¤å°±ç»ªååéï¼è¿æ¯ç­ææå·²è·è¸ªè¿è¡æ¶æ´»å¨ç©ºé²åååéã",
      pendingDeliveryTiming: {
        afterForegroundReadyTitle: "ä¸»åå¤ä¹å",
        afterForegroundReadySubtitle:
          "ä»£çå¯ä»¥æ¥åä¸ä¸è½®æ¶ç«å³åéå¾åéæ¶æ¯ã",
        afterRuntimeIdleTitle: "è¿è¡æ¶ç©ºé²å",
        afterRuntimeIdleSubtitle:
          "å½å·²è·è¸ªè¿è¡æ¶æ´»å¨ä»å¨è¿è¡æ¶ï¼ç»§ç»­ä¿çå¾åéæ¶æ¯ã",
      },
      nonSteerablePromptTitle: 'å½æ¶æ¯æ æ³å¼å¯¼å½åååæ¶',
      nonSteerablePromptFooter: 'æéæ¨¡å¼æ´æ¹ä»¥å /clear æ /compact æ æ³å¨ååä¸­éçæãéæ©æºè½ä½å¿ç¢æ¶ Happier å¦ä½å¤çæ­¤ç±»æ¶æ¯ã',
      nonSteerablePrompt: {
        askTitle: 'æ¯æ¬¡è¯¢é®',
        askSubtitle: 'æä¾âä¸­æ­å¹¶ç«å³åéâæâæéç­ååç»æâã',
        queueSilentlyTitle: 'éé»æé',
        queueSilentlySubtitle: 'ä¸è¯¢é®ï¼ç´æ¥å°æ¶æ¯æ¾å¥å¾å¤çéåã',
        offTitle: 'å³é­ï¼æ§è¡ä¸ºï¼',
        offSubtitle: 'ç§å¸¸åéï¼å³ä½¿æ´æ¹æ æ³å¨ååä¸­éçæã',
      },
    },
    usageLimitRecovery: {
      title: "ä½¿ç¨éå¶æ¢å¤",
      footer:
        "éæ©å½æä¾æ¹è¦æ±ç­å¾åæè½ç»§ç»­æ¶ Happier çå¤çæ¹å¼ã",
      modeTitle: "è¾¾å°ä½¿ç¨éå¶æ¶",
      askTitle: "æ¯æ¬¡è¯¢é®",
      askSubtitle: "ç­å¾æéè¯åæ¾ç¤ºä¼è¯æä½ã",
      askSelectedSubtitle: "ç­å¾æéè¯åè¯¢é®ã",
      autoWaitTitle: "èªå¨ç»§ç»­",
      autoWaitSubtitle:
        "å¨æä¾æ¹æ¥åå¯åæ¬¡ä½¿ç¨æ¶ç­å¾å¹¶æ¢å¤ã",
      autoWaitSelectedSubtitle: "èªå¨ç­å¾å¹¶æ¢å¤ã",
      resumePromptTitle: "ç»§ç»­æç¤º",
      resumePromptStandardTitle: "åéç»§ç»­æç¤º",
      resumePromptStandardSubtitle:
        "æ¢å¤åï¼è¯·æä¾æ¹ä»ä¸­æ­çä¸ä¸æç»§ç»­ã",
      resumePromptStandardSelectedSubtitle:
        "æ¢å¤ååéç»§ç»­æç¤ºã",
      resumePromptOffTitle: "ä¸è¦èªå¨åé",
      resumePromptOffSubtitle:
        "æ¢å¤åè®©ä¼è¯ç­å¾æå¨è¾å¥ã",
      resumePromptOffSelectedSubtitle: "æ¢å¤åç­å¾æå¨è¾å¥ã",
      resumePromptCustomTitle: "åéèªå®ä¹æç¤º",
      resumePromptCustomSubtitle: "æ¢å¤ååéä½ èªå·±çç»§ç»­æç¤ºã",
      resumePromptCustomSelectedSubtitle: "æ¢å¤ååéèªå®ä¹ç»§ç»­æç¤ºã",
      customResumePromptTitle: "èªå®ä¹ç»§ç»­æç¤º",
      customResumePromptPlaceholder: "ä»ä½ ä¸æ¬¡åä¸çå°æ¹ç»§ç»­ã",
    },
    providerUsageGauge: {
        numberTitle: "åç¯ä¸­å¿æ°å¼",
        numberSubtitle: "éæ©åç¯ä¸­æ°å¼å¯¹åºçéé¢ãè¥ä¸å¯ç¨ï¼åä½¿ç¨å©ä½é¢åº¦æå°çéé¢ã",
      title: "æä¾æ¹ä½¿ç¨é",
      footer:
        "ä¸ºææè´¦æ·éæ©è¾å¥æ¡ä¸æ¹çç¨éä»ªè¡¨ãä»ªè¡¨éµå¾ªæ¯ä¸ªæ± æéçç¨ééå¶ãæ¶èçéé¢ä¼ä¸ºå½åè´¦æ·æ·»å é¢å¤ä»ªè¡¨ã",
      visibilityTitle: "æ¾ç¤ºæä¾æ¹ä½¿ç¨éä»ªè¡¨",
      visibilityEnabledSubtitle:
        "å¯ç¨æ¶å¨è¾å¥æ¡ææ¾ç¤ºæä¾æ¹å©ä½éé¢ã",
      visibilityHiddenSubtitle: "å¨è¾å¥æ¡æéèæä¾æ¹éé¢ã",
      windowTitle: "ä»ªè¡¨æ¶é´çªå£",
      labelsTitle: 'æ¾ç¤ºç¨éæ ç­¾',
      labelsSubtitle: 'ä¸ºä¸ä¸æåæä¾åç¨éä»ªè¡¨æ¾ç¤ºæ ç­¾ã',
      windowMostConstrainedTitle: "æåéå¶",
      windowMostConstrainedSubtitle:
        "æ¾ç¤ºå¯é éé¢çªå£ä¸­å©ä½æå°ççªå£ã",
      windowDailyTitle: "æ¯æ¥",
      windowDailySubtitle: "ä¼åä½¿ç¨æ¯æ¥éé¢çªå£ã",
      windowWeeklyTitle: "æ¯å¨",
      windowWeeklySubtitle: "ä¼åä½¿ç¨æ¯å¨éé¢çªå£ã",
      windowSessionTitle: "ç­æçªå£",
      windowSessionSubtitle: "æ¾ç¤ºç­æéé¢çªå£ï¼ä¾å¦äºå°æ¶éé¢ã",
      windowPrimaryTitle: "ä¸»è¦",
      windowPrimarySubtitle: "ä¼åä½¿ç¨æä¾æ¹ä¸»è¦éé¢çªå£ã",
      windowSecondaryTitle: "æ¬¡è¦",
      windowSecondarySubtitle: "ä¼åä½¿ç¨æä¾æ¹æ¬¡è¦éé¢çªå£ã",
    },
    thinking: {
      title: "æè",
      footer:
        "æ§å¶ä»£ççæèæ¶æ¯å¦ä½æ¾ç¤ºå¨ä¼è¯è®°å½ä¸­ã",
      displayModeTitle: "æèæ¾ç¤º",
      displayMode: {
        inlineSummaryTitle: "åèï¼æè¦ï¼",
        inlineSummarySubtitle: "æ¾ç¤ºä¸è¡æè¦ï¼ç¹å»å±å¼ã",
        inlineTitle: "åèï¼å®æ´ï¼",
        inlineSubtitle: "å¨ä¼è¯è®°å½ä¸­ç´æ¥æ¾ç¤ºå®æ´æèåå®¹ã",
        toolTitle: "å·¥å·å¡ç",
        toolSubtitle: "å°æèæ¶æ¯æ¾ç¤ºä¸ºâæ¨çâå·¥å·å¡çã",
        hiddenTitle: "éè",
        hiddenSubtitle: "ä»ä¼è¯è®°å½ä¸­éèæèæ¶æ¯ã",
      },
      inlineChromeTitle: "æèå¡ç",
      inlineChromeSubtitle: "ä¸ºåèæèè¡æ¾ç¤ºä¸ä¸ªè½»å¾®çå¡çèæ¯ã",
    },
    toolRendering: {
      title: "å·¥å·æ¸²æ",
      footer:
        "æ§å¶ä¼è¯æ¶é´çº¿ä¸­æ¾ç¤ºå¤å°å·¥å·ç»èãè¿æ¯ UI åå¥½è®¾ç½®ï¼ä¸ä¼æ¹åä»£çè¡ä¸ºã",
      defaultToolDetailLevelTitle: "é»è®¤å·¥å·ç»èçº§å«",
      expandedToolDetailLevelTitle: "å±å¼å·¥å·ç»èçº§å«",
      cardTapActionTitle: "ç¹å»å¨ä½",
      timelineChrome: {
        title: "æ¶é´çº¿å·¥å·æ ·å¼",
        cardsTitle: "å¡ç",
        cardsSubtitle: "å¸¦åèåå®¹çå·¥å·å¡çï¼åå³äºç»èçº§å«ï¼ã",
        activityFeedTitle: "å·¥å·å¨æ",
        activityFeedSubtitle: "ä¸ºé«å·¥å·å¯åº¦ä¼åçç´§åè¡ã",
      },
      cardDensity: {
        title: "å¡çå¯åº¦",
        comfortableTitle: "èé",
        comfortableSubtitle: "æ´å¤§çé´è·ä¸æ´æ¸æ°çåéã",
        compactTitle: "ç´§å",
        compactSubtitle: "æ´ç´§åçæ é¢ä¸æ´å°çåè¾¹è·ã",
      },
      activityFeed: {
        defaultDetailTitle: "å·¥å·å¨æé»è®¤ç»è",
        expandedDetailTitle: "å·¥å·å¨æå±å¼ç»è",
        tapActionTitle: "ç¹å»å¨ä½ï¼å·¥å·å¨æï¼",
        tapAction: {
          expandTitle: "å±å¼",
          expandSubtitle: "ç¹å»å±å¼ææå åèç»èã",
          openTitle: "æå¼",
          openSubtitle: "ç¹å»æå¼å®æ´å·¥å·è§å¾å±å¹ã",
        },
        defaultExpandedTitle: "é»è®¤å±å¼",
        defaultExpandedSubtitle: "å¨å·¥å·å¨æä¸­é»è®¤å±å¼å·¥å·è¡ã",
      },
      localControlDefaultTitle: "æ¬å°æ§å¶é»è®¤å¼",
      showDebugByDefaultTitle: "é»è®¤æ¾ç¤ºè°è¯ä¿¡æ¯",
      showDebugByDefaultSubtitle:
        "å¨å®æ´å·¥å·è§å¾ä¸­èªå¨å±å¼åå§å·¥å·è´è½½ã",
    },
    transcript: {
      title: "ä¼è¯è®°å½",
      entrySubtitle: "æå¼ä¼è¯è®°å½è®¾ç½®",
      footer: "èªå®ä¹èå¤©æ¾ç¤ºæ¹å¼ä¸ä¼è¯è®°å½è¡ä¸ºã",
        codeDiffs: 'ä»£ç ä¸ diff',
        codeDiffsFooter: 'éç½®å¨ä¼è¯è®°å½ä¸­å¦ä½æ¾ç¤ºä»£ç å diff åå®¹ã',
      layoutTitle: "å¸å±",
      layoutFooter: "å¨ç®åçº¿æ§è®°å½ä¸æåååç»ä¹é´éæ©ã",
      layoutPickerTitle: "ä¼è¯è®°å½å¸å±",
      messageTimestampsTitle: "å¨æ¶æ¯ä¸æ¹æ¾ç¤ºæ¶é´åæ¥æ",
      messageTimestampsSubtitle: "å¨æ¯æ¡ç¨æ·åå©ææ¶æ¯ä¸æ¹æ¾ç¤ºæ¶é´æ³ã",
      messageTimestamps: {
        hoverWebHiddenMobileTitle: "ç½é¡µæ¬åæ¶æ¾ç¤ºï¼ç§»å¨ç«¯éè",
        hoverWebHiddenMobileSubtitle: "å¨ç½é¡µä¸éæ¶æ¯æä½æ¾ç¤ºæ¶é´æ³ï¼å¹¶å¨ç§»å¨ç«¯éèã",
        hoverWebAlwaysMobileTitle: "ç½é¡µæ¬åæ¶æ¾ç¤ºï¼ç§»å¨ç«¯å§ç»æ¾ç¤º",
        hoverWebAlwaysMobileSubtitle: "å¨ç½é¡µä¸éæ¶æ¯æä½æ¾ç¤ºæ¶é´æ³ï¼å¹¶å¨ç§»å¨ç«¯ä¿æå¯è§ã",
        alwaysTitle: "å§ç»æ¾ç¤º",
        alwaysSubtitle: "å§ç»å¨ä¼è¯è®°å½æ¶æ¯ä¸æ¹æ¾ç¤ºæ¶é´æ³ã",
        neverTitle: "ä»ä¸",
        neverSubtitle: "éèä¼è¯è®°å½æ¶æ¯ä¸æ¹çæ¶é´æ³ã",
      },
      messageActions: {
        groupTitle: 'æ¶æ¯æä½',
        groupFooter: 'éç½®è½¬å½ä¸­çæ¶æ¯éæ©åè½¬åæä½ã',
        selectionEnabled: {
          title: 'å¯ç¨æ¶æ¯éæ©',
          subtitle: 'å¨æ¶æ¯ä¸æ¹æ¾ç¤ºéæ©å¾æ ï¼ä»¥ä¾¿æ¹éå¤å¶æè½¬å',
        },
        sendToSessionEnabled: {
          title: 'å¯ç¨åéå°ä¼è¯',
          subtitle: 'æ¾ç¤ºæ¹éåéæä½ï¼å°æéæ¶æ¯è¿½å å°å¦ä¸ä¸ªä¼è¯èç¨¿',
        },
        template: {
          title: 'åéå°ä¼è¯æ¨¡æ¿',
          subtitle: 'ä½¿ç¨ {{MESSAGES}}ã{{SELECTED_COUNT}} å {{SOURCE_SESSION_NAME}} ä½ä¸ºå ä½ç¬¦',
          placeholder: '{{MESSAGES}}',
          warningMissingPlaceholder: 'æç¤ºï¼æ·»å  {{MESSAGES}} å¯æ§å¶æéæ¶æ¯åºç°çä½ç½®',
        },
        bulkCopyFormat: {
          title: 'å¤å¶æ ¼å¼',
          subtitle: 'å¦ä½æ ¼å¼åå¤å¶çæ¶æ¯',
          markdownLabeled: 'å¸¦è§è²æ ç­¾ç Markdownï¼æ¨èï¼',
          plain: 'çº¯ææ¬',
        },
      },
      layout: {
        linearTitle: "çº¿æ§",
        linearSubtitle: "ä»¥å¹³éºåè¡¨æ¾ç¤ºæ¶æ¯ã",
        turnsTitle: "åå",
        turnsSubtitle: "å°æ¶æ¯æç¨æ·/å©æåååç»ã",
      },
      toolCallsGroupTitle: "åç»å·¥å·è°ç¨",
      toolCallsGroupSubtitle: "å¨æ¯ä¸ªåååå°å·¥å·è°ç¨åç¼©ä¸ºãå·¥å·è°ç¨ãé¨åã",
      toolCallsGroupBackgroundTitle: "å·¥å·è°ç¨åç»èæ¯",
      toolCallsGroupBackgroundSubtitle: "å¨å·¥å·ä¿¡æ¯æµæ¨¡å¼ä¸ä¸ºå·¥å·è°ç¨åç»æ¾ç¤ºèæ¯ã",
      toolAppearanceTitle: "å·¥å·å¤è§",
      toolAppearanceSubtitle: "èªå®ä¹ä¼è¯è®°å½ä¸­çå·¥å·æ¾ç¤ºæ ·å¼ã",
      motionTitle: "å¨æ",
      motionFooter: "æ§å¶ä¼è¯è®°å½ä¸­çå¨ç»ã",
      motionPickerTitle: "å¨ç»",
      motion: {
        offTitle: "å³é­",
        offSubtitle: "ç¦ç¨ä¼è¯è®°å½å¨ç»ã",
        subtleTitle: "è½»å¾®ï¼é»è®¤ï¼",
        subtleSubtitle: "ä¸ºæ°æ´»å¨æä¾å¿«éãæå°çå¨æã",
        fullTitle: "å®æ´",
        fullSubtitle: "æ´å·è¡¨ç°åçå¨æä¸è¿æ¸¡ã",
      },
      advancedMotionTitle: "é«çº§å¨æâ¦",
      advancedMotionSubtitle: "å¾®è°æ°é²åº¦çªå£ä¸å¨ç»å¼å³ã",
      scrollTitle: "æ»å¨",
      scrollFooter: "æ§å¶åºé¨åºå®æ»å¨ä¸è·³å°åºé¨è¡ä¸ºã",
        scrollPinTitle: "åºå®å°åºé¨",
        scrollPinSubtitle: "å½ä½ å¨åºé¨æ¶è·éæ°æ¶æ¯ã",
        jumpToBottomTitle: "è·³å°åºé¨",
        jumpToBottomButtonLabel: "è·³å°åºé¨",
        jumpToBottomButtonNewActivityLabel: ({ count }: { count: number }) => `${count} æ¡æ°æ´»å¨ï¼è·³å°åºé¨`,
        jumpToBottomSubtitle: "å½ä½ åä¸æ»å¨ä¸ææ°æ´»å¨å°è¾¾æ¶æ¾ç¤ºæé®ã",
        advancedScrollTitle: "é«çº§æ»å¨â¦",
      advancedScrollSubtitle: "å¾®è°åºå®éå¼ä¸è®¡æ°ã",
      advancedTitle: "é«çº§â¦",
      advancedSubtitle: "æ§è½ä¸è°è¯æ§å¶ã",
      advanced: {
        turnGroupingTitle: "åååç»",
        turnGroupingFooter: "æ§å¶æ¯ä¸ªååä¸­ãå·¥å·è°ç¨ãåç»å¦ä½å½¢æã",
        performanceTitle: "æ§è½",
        performanceFooter: "æµå¼æ´æ°ä¸åè¡¨çæ§è½æ§å¶ã",
        coalesceEnabledTitle: "åå¹¶æµå¼æ´æ°",
        coalesceEnabledSubtitle: "åå¹¶ socket æ´æ°ä»¥ä¿ææ»å¨æµçã",
        coalesceWindowTitle: "åå¹¶çªå£",
        coalesceWindowSubtitle: ({ value }: { value: string }) => `å½åï¼${value}ms`,
        coalesceWindowPromptTitle: "åå¹¶çªå£ï¼msï¼",
        coalesceWindowPromptBody: "è®¾ç½®ç¼å­çæµå¼æ´æ°å¤ä¹å·æ°å° storeã",
        coalesceMaxBatchTitle: "æå¤§æ¹å¤§å°",
        coalesceMaxBatchSubtitle: ({ value }: { value: string }) => `å½åï¼${value}`,
        coalesceMaxBatchPromptTitle: "æå¤§æ¹å¤§å°",
        coalesceMaxBatchPromptBody: "è®¾ç½®åæ¬¡å·æ°ä¸­åºç¨çæ¶æ¯ä¸éã",
        streamingPartialOutputTitle: "æ¾ç¤ºæµå¼è¾åºçä¸­é´åå®¹",
        streamingPartialOutputSubtitle: "å³é­åï¼å©ææ¶æ¯ä»å¨å®æåæ¾ç¤ºã",
        thinkingPulseStaleTitle: "æèè¿æçªå£",
        thinkingPulseStaleSubtitle: ({ value }: { value: string }) => `å½åï¼${value}ms`,
        thinkingPulseStalePromptTitle: "æèè¿æçªå£ï¼msï¼",
        thinkingPulseStalePromptBody: "å¨æ²¡ææ´æ°è¶è¿è¯¥æ¶é´åéèæ´»è·æèã",
        toolCallsStrategyTitle: "å·¥å·è°ç¨åç»ç­ç¥",
        toolCallsStrategy: {
          consecutiveTitle: "è¿ç»­å·¥å·ï¼é»è®¤ï¼",
          consecutiveSubtitle: "åªå°è¿ç»­çå·¥å·è°ç¨åç»å°å·¥å·è°ç¨ä¸­ã",
          allToolsTitle: "åååææå·¥å·",
          allToolsSubtitle: "å°åååææå·¥å·è°ç¨åç»ä¸ºä¸ä¸ªå·¥å·è°ç¨é¨åã",
        },
        toolCallsCollapsedPreviewCountTitle: "æå é¢è§",
        toolCallsCollapsedPreviewCountSubtitle: ({ value }: { value: string }) => `å½å·¥å·è°ç¨æå æ¶æ¾ç¤ºæè¿ ${value} ä¸ªå·¥å·ã`,
        toolCallsCollapsedPreviewCount: {
          offTitle: "å³é­",
          offSubtitle: "ä»æ¾ç¤ºå·¥å·è°ç¨æ é¢ã",
          oneTitle: "1 ä¸ªå·¥å·",
          oneSubtitle: "æ¾ç¤ºæè¿çå·¥å·ä½ä¸ºé¢è§è¡ã",
          twoTitle: "2 ä¸ªå·¥å·",
          twoSubtitle: "æ¾ç¤ºæè¿ 2 ä¸ªå·¥å·ä½ä¸ºé¢è§è¡ã",
          threeTitle: "3 ä¸ªå·¥å·",
          threeSubtitle: "æ¾ç¤ºæè¿ 3 ä¸ªå·¥å·ä½ä¸ºé¢è§è¡ã",
          countTitle: ({ value }: { value: string }) => `${value} ä¸ªå·¥å·`,
          countSubtitle: ({ value }: { value: string }) => `æ¾ç¤ºæè¿ ${value} ä¸ªå·¥å·ä½ä¸ºé¢è§è¡ã`,
        },
        motionTitle: "å¨æï¼é«çº§ï¼",
        motionFooter: "å¨ç»åæ°é²åº¦éå¶ï¼ä»¥ä¿æåå²ç¨³å®ã",
        freshnessTitle: "æ°é²åº¦çªå£",
        freshnessSubtitle: ({ value }: { value: string }) => `å½åï¼${value}ms`,
        freshnessPromptTitle: "æ°é²åº¦çªå£ï¼msï¼",
        freshnessPromptBody: "è®¾ç½®æ°é¡¹ç®è¢«è§ä¸ºâæ°é²âçæç»­æ¶é´ã",
        animateNewItemsTitle: "ä¸ºæ°é¡¹ç®æ·»å å¨ç»",
        animateNewItemsSubtitle: "ä¸ºæµå¼æ°å¢çæ¶æ¯ä¸å·¥å·æ·»å å¨ç»ã",
        animateToolExpandCollapseTitle: "å¨ç»å±å¼/æå å·¥å·",
        animateToolExpandCollapseSubtitle: "å¨ç»ååèå±å¼/æå è¿æ¸¡ã",
        animateToolExpandCollapseFreshOnlyTitle: "ä»å¯¹æ°é²é¡¹å±å¼/æå å¨ç»",
        animateToolExpandCollapseFreshOnlySubtitle:
          "ä»å¯¹æ°é²å·¥å·çå±å¼/æå è¿è¡å¨ç»å¤çã",
        animateThinkingTitle: "å¨ç»æè",
        animateThinkingSubtitle: "å¨å¯è§æ¶ä¸ºæµå¼æèæ¶æ¯æ·»å å¨ç»ã",
        scrollTitle: "æ»å¨ï¼é«çº§ï¼",
        scrollFooter: "å¾®è°åºå®éå¼ä¸è·³è½¬è¡ä¸ºã",
        pinOffsetTitle: "åºå®åç§»éå¼",
        pinOffsetSubtitle: ({ value }: { value: string }) => `å½åï¼${value}px`,
        pinOffsetPromptTitle: "åºå®åç§»éå¼ï¼pxï¼",
        pinOffsetPromptBody: "è®¾ç½®è·ç¦»åºé¨å¤è¿ä»ç®åºå®ã",
        autoFollowTitle: "åºå®æ¶èªå¨è·é",
        autoFollowSubtitle: "åºå®æ¶èªå¨è·éæ°æ´»å¨ã",
        jumpMinNewCountTitle: "è·³è½¬æé®æå°æ°æ°é",
        jumpMinNewCountSubtitle: ({ value }: { value: string }) => `å½åï¼${value}`,
        jumpMinNewCountPromptTitle: "è·³è½¬æé®æå°æ°æ°é",
        jumpMinNewCountPromptBody: "ä»å¨è¾¾å°æ­¤æ°éçæ°é¡¹ç®åæ¾ç¤ºè·³è½¬æé®ã",
        jumpAnimateScrollTitle: "å¨ç»è·³å°åºé¨",
        jumpAnimateScrollSubtitle: "è·³å°åºé¨æ¶å¨ç»æ»å¨ã",
      },
    },
    toolDetailOverrides: {
      title: "å·¥å·ç»èè¦ç",
      entrySubtitle: "è¦çåä¸ªå·¥å·",
      footer:
        "ä¸ºç¹å®å·¥å·è¦çç»èçº§å«ãè¦çå¨æ§çå½ä¸åååºç¨äºè§èå·¥å·åï¼V2ï¼ã",
      expandedTitle: "å±å¼ç»èè¦ç",
      expandedFooter: "ä¸ºç¹å®å·¥å·è¦çå±å¼æ¶çç»èçº§å«ã",
    },
    permissions: {
      title: "æé",
      entrySubtitle: "æå¼æéè®¾ç½®",
      footer:
        "éç½®é»è®¤æéä»¥åæ´æ¹å¦ä½åºç¨å°æ­£å¨è¿è¡çä¼è¯ã",
      promptSurfaceTitle: "æéæç¤º",
      promptSurfaceFooter: "éæ©ä¼è¯ä¸­æéå®¡æ¹æç¤ºåºç°çä½ç½®ã",
      applyChangesFooter:
        "éæ©æéæ´æ¹ä½æ¶å¯¹æ­£å¨è¿è¡çä¼è¯çæã",
      backendFooter:
        "è®¾ç½®ä½¿ç¨æ­¤åç«¯å¯å¨ä¼è¯æ¶çé»è®¤æéæ¨¡å¼ã",
      defaultPermissionModeTitle: "é»è®¤æéæ¨¡å¼",
      promptSurface: {
        composerTitle: "é è¿è¾å¥æ¡ï¼æ¨èï¼",
        composerSubtitle: "å¨è¾å¥æ¡éè¿æ¾ç¤ºä¸°å¯çæéå¡çã",
        transcriptTitle: "å¨ä¼è¯è®°å½ä¸­",
        transcriptSubtitle: "å¨å·¥å·æ¶æ¯åæ¾ç¤ºæéæç¤ºã",
        bothTitle: "ä¸¤è",
        bothSubtitle: "å¨è¾å¥æ¡éè¿ä¸ä¼è¯è®°å½ä¸­åæ¶æ¾ç¤ºã",
      },
      applyTiming: {
        immediateTitle: "ç«å³åºç¨",
        nextPromptTitle: "å¨ä¸ä¸æ¡æ¶æ¯æ¶åºç¨",
      },
    },
    subAgentGuidanceEntry: {
      openSubtitle: "æå¼å­ä»£çè®¾ç½®",
    },
      handoff: settingsSessionHandoffTranslationExtensions['zh-Hans'],
    sessionCreation: {
      title: "æ°ä¼è¯å¼¹çª",
      footer: "éæ©æ°ä¼è¯å¼¹çªçæå¼æ¹å¼ï¼ä»¥åé¡¹ç®å¿«æ·æ¹å¼å¦ä½å¡«åå®ã",
      modalModeTitle: "æ°ä¼è¯å¼¹çªæ¨¡å¼",
      modalModeSimpleTitle: "ç®å",
      modalModeSimpleSubtitle: "æå¼ä»¥è¾å¥æ¡ä¸ºä¸­å¿çç´§åå¼¹çªã",
      modalModeWizardTitle: "åå¯¼",
      modalModeWizardSubtitle: "æå¼å¸¦æç¬ç«éæ©å¨çå¼å¯¼å¼è®¾ç½®ã",
      wizardModeTitle: "åå¯¼æ¨¡å¼",
      wizardModeEnabledSubtitle: "æå¼å¸¦æç¬ç«éæ©å¨çå¼å¯¼å¼è®¾ç½®ã",
      wizardModeDisabledSubtitle: "ä½¿ç¨ä»¥è¾å¥æ¡ä¸ºä¸­å¿çç´§åå¼¹çªã",
      rememberLastProjectSelectionsTitle: "è®°ä½é¡¹ç®ä¸æ¬¡ä¼è¯éæ©",
      rememberLastProjectSelectionsEnabledSubtitle:
        "é¡¹ç®å¿«æ·æ¹å¼ä¼å¤ç¨ææ°ä¼è¯çæºå¨ãæä»¶å¤¹ãå¼æãæ¨¡ååä¼è¯éé¡¹ã",
      rememberLastProjectSelectionsDisabledSubtitle:
        "é¡¹ç®å¿«æ·æ¹å¼åªé¢éé¡¹ç®æºå¨åæä»¶å¤¹ã",
      rememberLastEngineSelectionsTitle: "è®°ä½æ¯ä¸ªå¼æçä¸æ¬¡æ¨¡ååéé¡¹",
      rememberLastEngineSelectionsEnabledSubtitle:
        "æ°ä¼è¯ä¼æ¢å¤æ­¤è´¦æ·ä¸æ¬¡éæ©çæ¨¡åãæ¨¡å¼åå¼æéé¡¹ã",
      rememberLastEngineSelectionsDisabledSubtitle:
        "æ°ä¼è¯ä½¿ç¨é»è®¤å¼ï¼é¤éé¡¹ç®å¿«æ·æ¹å¼æèç¨¿æä¾è®¾ç½®ã",
      wizardSettingsTitle: "æ°ä¼è¯åå¯¼",
      wizardSettingsSubtitle: "éæ©æ¯ä¸ªåå¯¼éæ©å¨æ¾ç¤ºä¸ºåè¡¨è¿æ¯ä¸æèåã",
      wizardDispositionTitle: "åå¯¼å¸å±",
      wizardDispositionSubtitle: "éæ©åªäºåå¯¼éæ©å¨æ¾ç¤ºä¸ºåè¡¨æä¸æèåã",
      wizardLayoutTitle: "åå¯¼å¸å±",
      wizardLayoutFooter: "æ§å¶å®½å±ä¸åå¯¼åºæ®µçæåæ¹å¼ã",
      wizardColumnsTitle: "ååå¸å±",
      wizardColumnsEnabledSubtitle: "å¨å®½å±ä¸å¹¶ææ¾ç¤ºç¸å³éæ©å¨ã",
      wizardColumnsDisabledSubtitle: "å°ææåå¯¼éæ©å¨å å å¨ä¸åä¸­ã",
      defaultWorktreeTitle: "ä¸ºæ°ä¼è¯åå»º worktree",
      defaultWorktreeEnabledSubtitle: "å¨æ°ç worktree ä¸­å¯å¨æ¯ä¸ªæ°ç Git ä¼è¯ã",
      defaultWorktreeDisabledSubtitle: "å¨æéæä»¶å¤¹ä¸­å¯å¨æ°ç Git ä¼è¯ã",
      wizardPresentationTitle: "åå¯¼éæ©å¨å¸å±",
      wizardPresentationFooter:
        "Auto ä¼å°ç­åºæ®µä¿çä¸ºåè¡¨ï¼å¹¶å°é¿åºæ®µåæ¢ä¸ºå¯æç´¢ä¸æèåã",
      wizardPresentationAutoTitle: "Auto",
      wizardPresentationAutoSubtitle:
        "è®© Happier æ ¹æ®åå®¹æ°ééæ©æä½³å¸å±ã",
      wizardPresentationListTitle: "åè¡¨",
      wizardPresentationListSubtitle: "ç´æ¥å¨åå¯¼ä¸­æ¾ç¤ºææè¡ã",
      wizardPresentationDropdownTitle: "ä¸æèå",
      wizardPresentationDropdownSubtitle: "æ¾ç¤ºä¸ä¸ªå¯æå¼å®æ´éæ©å¨çç´§åè¡ã",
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
      title: "é»è®¤æé",
      footer:
        "ç¨äºå¯å¨æ°ä¼è¯ãéç½®æä»¶å¯éæ©è¦çã",
      applyPermissionChangesTitle: "åºç¨æéæ´æ¹",
      applyPermissionChangesImmediateSubtitle:
        "å¯¹æ­£å¨è¿è¡çä¼è¯ç«å³åºç¨ï¼æ´æ°ä¼è¯åæ°æ®ï¼ã",
      applyPermissionChangesNextPromptSubtitle: "ä»å¨ä¸ä¸æ¡æ¶æ¯æ¶åºç¨ã",
    },
          defaultStorage: {
              title: 'é»è®¤ä¼è¯ç±»å',
              footer: 'éæ©æ°ä¼è¯é»è®¤æ¯ä½ä¸º Happier ä¼è¯å¯å¨ï¼è¿æ¯ä½ä¸ºç´æ¥ç±æä¾æ¹æ¯æçä¼è¯å¯å¨ã',
              globalTitle: 'å¨å±é»è®¤',
              persistedSubtitle: 'é»è®¤å°æ°ä¼è¯å­å¨å¨ Happier ä¸­ï¼å¹¶å¨è®¾å¤ä¹é´åæ­¥ã',
              directSubtitle: 'å¨æä¾æ¹æ¯ææ¶å¯å¨ç»å®è®¾å¤çç´è¿ä¼è¯ã',
              globalSubtitle: ({ label }: { label: string }) => `å¨å±é»è®¤ï¼${label}`,
              useGlobalDefault: 'ä½¿ç¨å¨å±é»è®¤å¼',
              currently: ({ label }: { label: string }) => `å½åï¼${label}`,
          },
    replayResume: {
      title: "åæ¾æ¢å¤",
      footer:
        "å½ä¾åºåæ¢å¤ä¸å¯ç¨æ¶ï¼å¯éæ©å°æè¿çä¼è¯æ¶æ¯åæ¾å°æ°ä¼è¯ä½ä¸ºä¸ä¸æã",
      enabledTitle: "å¯ç¨åæ¾æ¢å¤",
      enabledSubtitleOn:
        "å½ä¾åºåæ¢å¤ä¸å¯ç¨æ¶ï¼æä¾åæ¾å¼æ¢å¤ã",
      enabledSubtitleOff: "ä¸æä¾åæ¾å¼æ¢å¤ã",
      strategyTitle: "åæ¾ç­ç¥",
      strategy: {
        recentTitle: "æè¿æ¶æ¯",
        recentSubtitle: "ä»ä½¿ç¨æè¿çä¼è¯æ¶æ¯ã",
        summaryRecentTitle: "æè¦ + æè¿ï¼å®éªï¼",
        summaryRecentSubtitle:
          "åå«ç®ç­æè¦åæè¿æ¶æ¯ï¼å°½åèä¸ºï¼ã",
      },
      summaryRunner: {
        title: "æè¦è¿è¡å¨ï¼æéï¼",
        backendTitle: "åç«¯",
        backendPlaceholder: "claudeï¼ç¤ºä¾ï¼",
        searchBackendsPlaceholder: "æç´¢åç«¯â¦",
        modelTitle: "æ¨¡åï¼LLMï¼",
        modelPlaceholder: "defaultï¼ç¤ºä¾ï¼",
        searchModelsPlaceholder: "æç´¢æ¨¡åâ¦",
        notSet: "æªè®¾ç½®",
        customTitle: "èªå®ä¹",
        customBackendIdSubtitle: "è¾å¥åç«¯ idï¼ä¾å¦ claudeï¼ã",
        customModelIdSubtitle: "è¾å¥æ¨¡å idï¼ä¾å¦ defaultï¼ã",
        requiresModelNotice: "è¯·å¨ä¸æ¹éæ©æè¦æ¨¡åãæªéæ©æ¶ï¼åæ¾å°ä»ä½¿ç¨æè¿çæ¶æ¯ã",
        requiresExecutionRunsNotice: "æè¦éè¦æ§è¡è¿è¡ï¼ä½æ­¤è´¦æ·å·²å³é­è¯¥åè½ãåæ¾å°ä»ä½¿ç¨æè¿çæ¶æ¯ã",
      },
      recentMessagesTitle: "è¦åå«çæè¿æ¶æ¯",
      recentMessagesPlaceholder: "16",
      maxSeedCharsTitle: "éæ¾ seed éå¶ï¼å­ç¬¦ï¼",
      maxSeedCharsPlaceholder: "50000",
      maxSeedCharsRange: ({ min, max }: { min: number; max: number }) => `${min} å° ${max} ä¸ªå­ç¬¦ãè¶åºæ­¤èå´çæ°å¼ä¼ä¿å­ä¸ºææ¥è¿çéå¼ã`,
    },
    toolDetailLevel: {
      titleOnlyTitle: "ä»æ é¢",
      titleOnlySubtitle: "æ¶é´çº¿ä¸­åªæ¾ç¤ºå·¥å·åç§°ï¼æ å¯æ é¢ãæ åå®¹ï¼ã",
      compactTitle: "ç´§å",
      compactSubtitle: "æ¶é´çº¿ä¸­å¨åä¸è¡æ¾ç¤ºå·¥å·åç§°ï¼ç®ç­å¯æ é¢ï¼æ åå®¹ï¼ã",
      summaryTitle: "æè¦",
      summarySubtitle: "æ¶é´çº¿ä¸­æ¾ç¤ºç²¾ç®ä¸å®å¨çæè¦ã",
      fullTitle: "å®æ´",
      fullSubtitle: "æ¶é´çº¿ä¸­åèæ¾ç¤ºå®æ´ç»èã",
      defaultTitle: "é»è®¤",
      defaultSubtitle: "ä½¿ç¨å¨å±é»è®¤å¼ã",
      styleDefaultTitle: "é»è®¤ï¼æ¨èï¼",
      styleDefaultSubtitle: "å¡çï¼æè¦ãå·¥å·å¨æï¼ç´§åã",
      expandedStyleDefaultTitle: "é»è®¤ï¼æ¨èï¼",
      expandedStyleDefaultSubtitle: "å¡çï¼å®æ´ãå·¥å·å¨æï¼æè¦ã",
    },
    terminalConnect: {
      title: "ç»ç«¯è¿æ¥",
      legacySecretExportTitle: "æ§çå¯é¥å¯¼åºï¼å¼å®¹ï¼",
      legacySecretExportEnabledSubtitle:
        "å·²å¯ç¨ï¼å°æ§çè´¦å·å¯é¥å¯¼åºå°ç»ç«¯ï¼ä»¥ä¾¿æ§çç»ç«¯å¯ä»¥è¿æ¥ãä¸æ¨èã",
      legacySecretExportDisabledSubtitle:
        "å·²ç¦ç¨ï¼æ¨èï¼ï¼åªç¨åå®¹å¯é¥ä¸ºç»ç«¯éç½®ï¼Terminal Connect V2ï¼ã",
    },
  },
  windowsRemoteSessionLaunchMode: {
    hidden: "éè",
    shortHidden: "éè",
    hiddenSubtitle: "å¨åå°å¯å¨ä¼è¯èä¸æå¼ç»ç«¯çªå£ã",
    windowsTerminal: "Windows Terminal",
    shortWindowsTerminal: "WT",
    windowsTerminalSubtitle: "å¨å±äº«ç Windows Terminal çªå£ä¸­ä»¥æ ç­¾é¡µæå¼ä¼è¯ã",
    console: "æ§å¶å°",
    shortConsole: "æ§å¶å°",
    consoleSubtitle: "å¨æ åç Windows æ§å¶å°çªå£ä¸­æå¼ä¼è¯ã",
  },
  settingsVoice: {
    // Voice settings screen
    modeTitle: "è¯­é³",
    modeDescription:
      "éç½®è¯­é³åè½ãæ¨å¯ä»¥å®å¨å³é­è¯­é³ãä½¿ç¨ Happier Voiceï¼éè¦è®¢éï¼ï¼æä½¿ç¨æ¨èªå·±ç ElevenLabs è´¦å·ã",
    mode: {
      off: "å³é­",
      offSubtitle: "å³é­ææè¯­é³åè½",
      happier: "Happier Voice",
      happierSubtitle: "ä½¿ç¨ Happier Voiceï¼éè¦è®¢éï¼",
      local: "æ¬å° OSS è¯­é³",
      localSubtitle: "ä½¿ç¨æ¬å° OpenAI å¼å®¹ç STT/TTS ç«¯ç¹",
      byo: "ä½¿ç¨æç ElevenLabs",
      byoSubtitle: "ä½¿ç¨æ¨èªå·±ç ElevenLabs API å¯é¥åä»£ç",
    },
    ui: {
      title: "è¯­é³çé¢",
      footer: "å¯éçè¯­é³äºä»¶å±å¹æ´»å¨æµï¼ä¸ä¼åå¥ä¼è¯ï¼ã",
      activityFeedEnabled: "å¯ç¨è¯­é³æ´»å¨æµ",
      activityFeedEnabledSubtitle: "ä½¿ç¨è¯­é³æ¶æ¾ç¤ºæè¿çè¯­é³äºä»¶",
      activityFeedAutoExpandOnStart: "å¼å§æ¶èªå¨å±å¼",
      activityFeedAutoExpandOnStartSubtitle: "è¯­é³å¼å§æ¶èªå¨å±å¼æ´»å¨æµ",
      scopeTitle: "é»è®¤è¯­é³èå´",
      scopeSubtitle: "éæ©é»è®¤å°è¯­é³è§ä¸ºå¨å±ï¼è´¦å·ï¼æä¼è¯èå´ã",
      scopeGlobal: "å¨å±ï¼è´¦å·ï¼",
      scopeGlobalSubtitle: "å¯¼èªæ¶ä¿æå¯è§ï¼å¹¶å¯åæ¢ç®æ ä¼è¯",
      scopeSession: "ä¼è¯",
      scopeSessionSubtitle: "å¨å¯å¨è¯­é³çä¼è¯ä¸­è¿è¡æ§å¶",
      surfaceLocationTitle: "æ¾ç¤ºä½ç½®",
      surfaceLocationSubtitle: "éæ©è¯­é³çé¢æ¾ç¤ºçä½ç½®ã",
      surfaceLocation: {
        autoTitle: "èªå¨",
        autoSubtitle: "å¨å±èå´æ¾ç¤ºå¨ä¾§è¾¹æ ï¼ä¼è¯èå´æ¾ç¤ºå¨ä¼è¯åã",
        sidebarTitle: "ä¾§è¾¹æ ",
        sidebarSubtitle: "å¨ä¾§è¾¹æ æ¾ç¤ºè¯­é³çé¢ã",
        sessionTitle: "ä¼è¯",
        sessionSubtitle: "å¨ä¼è¯è¾å¥æ¡ä¸æ¹æ¾ç¤ºè¯­é³çé¢ã",
      },
      updates: {
        title: "ä¼è¯æ´æ°",
        footer: "æ§å¶è¯­é³å©ææ¥æ¶çåå°ä¸ä¸æã",
        activeSessionTitle: "ç®æ ä¼è¯",
        activeSessionSubtitle: "å¯¹å½åç®æ ä¼è¯èªå¨åéçåå®¹ã",
        otherSessionsTitle: "å¶ä»ä¼è¯",
        otherSessionsSubtitle: "å¯¹éç®æ ä¼è¯èªå¨åéçåå®¹ã",
        level: {
          noneTitle: "æ ",
          noneSubtitle: "ä¸åéèªå¨æ´æ°ã",
          activityTitle: "ä»æ´»å¨",
          activitySubtitle: "ä»åéè®¡æ°åæ¶é´æ³ã",
          summariesTitle: "æè¦",
          summariesSubtitle: "åéç®ç­å®å¨æè¦ï¼ä¸å«åæï¼ã",
          snippetsTitle: "çæ®µ",
          snippetsSubtitle: "åéç­æ¶æ¯çæ®µï¼æéç§é£é©ï¼ã",
        },
        snippetsMaxMessagesTitle: "çæ®µæå¤§æ¶æ¯æ°",
        snippetsMaxMessagesSubtitle: "éå¶æ¯æ¬¡æ´æ°åå«çæ¶æ¯æ°éã",
        includeUserMessagesInSnippetsTitle: "åå«ä½ çæ¶æ¯",
        includeUserMessagesInSnippetsSubtitle: "å¯ç¨åï¼çæ®µå¯åå«ä½ çæ¶æ¯ã",
        otherSessionsSnippetsModeTitle: "å¶ä»ä¼è¯çæ®µ",
        otherSessionsSnippetsModeSubtitle: "æ§å¶ä½æ¶åè®¸å¶ä»ä¼è¯ççæ®µã",
        otherSessionsSnippetsMode: {
          neverTitle: "ä»ä¸",
          neverSubtitle: "ç¦ç¨å¶ä»ä¼è¯çæ®µã",
          onDemandTitle: "æé",
          onDemandSubtitle: "ä»å½ç¨æ·æç¡®è¦æ±æ¶åè®¸ã",
          autoTitle: "èªå¨",
          autoSubtitle: "åè®¸èªå¨åéå¶ä»ä¼è¯çæ®µï¼åªå£°è¾å¤§ï¼ã",
        },
      },
    },
    byo: {
      title: "ä½¿ç¨æç ElevenLabs",
	      agentReuseDialog: {
	        title: "å·²å­å¨ Happier ä»£ç",
	        messageWithId: ({ name, id }: { name: string; id: string }) =>
	          `æä»¬åç°å·²æä¸ä¸ª ElevenLabs ä»£çï¼â${name}âï¼id: ${id}ï¼ã\n\nä½ æ³æ´æ°å®è¿æ¯åå»ºä¸ä¸ªæ°çï¼`,
	        messageNoId: ({ name }: { name: string }) =>
	          `æä»¬åç°å·²æä¸ä¸ª ElevenLabs ä»£çï¼â${name}âï¼ã\n\nä½ æ³æ´æ°å®è¿æ¯åå»ºä¸ä¸ªæ°çï¼`,
	        actions: {
	          createNew: "æ°å»º",
	          updateExisting: "æ´æ°ç°æ",
	        },
	      },
      configured: "å·²éç½®ãè¯­é³ä½¿ç¨éå°è®¡å¥æ¨ç ElevenLabs è´¦å·ã",
      notConfigured:
        "è¾å¥æ¨ç ElevenLabs API å¯é¥åä»£ç IDï¼å³å¯å¨æ éè®¢éçæåµä¸ä½¿ç¨è¯­é³ã",
      createAccount: "åå»º ElevenLabs è´¦å·",
      createAccountSubtitle: "åå»º API Key ååæ³¨åï¼æç»å½ï¼",
      openApiKeys: "æå¼ ElevenLabs API å¯é¥",
      openApiKeysSubtitle: "ElevenLabs â å¼åè â API Keys â åå»º API key",
      apiKeyHelp: "å¦ä½åå»º API å¯é¥",
      apiKeyHelpSubtitle:
        "åå»ºå¹¶å¤å¶ ElevenLabs API å¯é¥çåæ­¥è¯´æ",
      apiKeyHelpDialogTitle: "åå»º ElevenLabs API å¯é¥",
      apiKeyHelpDialogBody:
        "æå¼ ElevenLabs â å¼åè â API Keys â Create API key â å¤å¶å¯é¥ã",
      autoprovCreate: "åå»º Happier ä»£ç",
      autoprovCreateSubtitle:
        "ä½¿ç¨æ¨ç API å¯é¥å¨ ElevenLabs è´¦å·ä¸­åå»ºå¹¶éç½® Happier ä»£ç",
      autoprovUpdate: "æ´æ°ä»£ç",
      autoprovUpdateSubtitle: "å°æ¨çä»£çæ´æ°å°ææ°ç Happier æ¨¡æ¿",
      autoprovCreated: ({ agentId }: { agentId: string }) =>
        `å·²åå»ºä»£çï¼${agentId}`,
      autoprovUpdated: "ä»£çå·²æ´æ°",
      autoprovFailed: "åå»º/æ´æ°ä»£çå¤±è´¥ãè¯·éè¯ã",
      agentId: "ä»£ç ID",
      agentIdSet: "å·²è®¾ç½®",
      agentIdNotSet: "æªè®¾ç½®",
      agentIdTitle: "ElevenLabs ä»£ç ID",
      agentIdDescription: "è¾å¥æ¨å¨ ElevenLabs æ§å¶å°ä¸­çä»£ç IDã",
      agentIdPlaceholder: "agent_...",
      apiKey: "API å¯é¥",
      apiKeySet: "å·²è®¾ç½®",
      apiKeyNotSet: "æªè®¾ç½®",
      apiKeyTitle: "ElevenLabs API å¯é¥",
      apiKeyDescription:
        "è¾å¥æ¨ç ElevenLabs API å¯é¥ãæ­¤ä¿¡æ¯ä¼å¨è®¾å¤ä¸å å¯å­å¨ã",
      apiKeyPlaceholder: "xi-api-key",
      voiceSearchPlaceholder: "æç´¢å£°é³",
      speakerBoostTitle: "è¯´è¯äººå¢å¼º",
      speakerBoostSubtitle: "æåæ¸æ°åº¦åå­å¨æï¼å¯éï¼ã",
      speakerBoostAuto: "èªå¨",
      speakerBoostAutoSubtitle: "ä½¿ç¨ ElevenLabs é»è®¤å¼ã",
      speakerBoostOn: "å¼å¯",
      speakerBoostOnSubtitle: "å¼ºå¶å¼å¯è¯´è¯äººå¢å¼ºã",
      speakerBoostOff: "å³é­",
      speakerBoostOffSubtitle: "å¼ºå¶å³é­è¯´è¯äººå¢å¼ºã",
      voiceGroupTitle: "å£°é³",
      voiceGroupFooter:
        "éæ© ElevenLabs ä»£ççè¯´è¯æ¹å¼ãæ´æ¹ä¼å¨æ´æ°ä»£çåçæã",
      provisioningGroupTitle: "ä»£çéç½®",
      provisioningGroupFooter:
        "å¦æä½ æ´æ¹äºå£°é³/è°æ ¡ï¼è¯·ç¹å»âæ´æ°ä»£çâä»¥å¨ ElevenLabs ä¸­åºç¨ã",
      realtime: {
        call: {
          title: "éè¯",
          welcome: {
            title: "æ¬¢è¿è¯­",
            subtitle: "éè¯å¼å§æ¶çå¯éé®åã",
            detail: {
              off: "å³é­",
              immediate: "ç«å³",
              onFirstTurn: "é¦æ¬¡åè¨",
            },
            options: {
              offSubtitle: "ä¸é®åã",
              immediateSubtitle: "éè¯è¿æ¥åç«å³é®åã",
              onFirstTurnSubtitle: "å¨ç¬¬ä¸æ¬¡åå¤å¼å§æ¶é®åã",
            },
          },
        },
        voicePicker: {
          title: "å£°é³",
          subtitle: "éæ©ç¨äºåå¤ç ElevenLabs å£°é³ã",
          missingApiKeyTitle: "æ·»å  API å¯é¥ä»¥å è½½å£°é³",
          loadingTitle: "æ­£å¨å è½½å£°é³â¦",
          errorTitle: "å è½½å£°é³å¤±è´¥",
          errorSubtitle: "æ£æ¥ API å¯é¥åéè¯ã",
        },
        modelPicker: {
          title: "æ¨¡å",
          subtitle: "å¯éï¼è¦ç ElevenLabs TTS æ¨¡å IDã",
          detailAuto: "èªå¨",
          options: {
            autoTitle: "èªå¨",
            autoSubtitle: "ä½¿ç¨ ElevenLabs é»è®¤æ¨¡åã",
            multilingualV2Subtitle: "å¸¸è§é»è®¤ï¼å¤è¯­è¨ï¼ã",
            turboV2Subtitle: "æ´ä½å»¶è¿ï¼å¦ä½ çå¥é¤æ¯æï¼ã",
            turboV25Subtitle: "Turbo 2.5ï¼å¦å¯ç¨ï¼ã",
            customTitle: "èªå®ä¹â¦",
            customSubtitle: "è¾å¥æ¨¡å IDã",
          },
          prompt: {
            title: "æ¨¡å ID",
            body: "è¾å¥ ElevenLabs æ¨¡å IDï¼æçç©ºä»¥ä½¿ç¨é»è®¤å¼ã",
          },
        },
        voiceSettings: {
          default: "é»è®¤",
          stability: {
            title: "ç¨³å®åº¦",
            subtitle: "0â1ãçç©ºä½¿ç¨é»è®¤å¼ã",
            promptTitle: "ç¨³å®åº¦ï¼0â1ï¼",
            promptBody: "è¾å¥ 0 å° 1 ä¹é´çæ°å­ãçç©ºä½¿ç¨é»è®¤å¼ã",
            invalid: "è¯·è¾å¥ 0 å° 1 ä¹é´çæ°å­ã",
          },
          similarityBoost: {
            title: "ç¸ä¼¼åº¦å¢å¼º",
            subtitle: "0â1ãçç©ºä½¿ç¨é»è®¤å¼ã",
            promptTitle: "ç¸ä¼¼åº¦å¢å¼ºï¼0â1ï¼",
            promptBody: "è¾å¥ 0 å° 1 ä¹é´çæ°å­ãçç©ºä½¿ç¨é»è®¤å¼ã",
            invalid: "è¯·è¾å¥ 0 å° 1 ä¹é´çæ°å­ã",
          },
          style: {
            title: "é£æ ¼",
            subtitle: "0â1ãçç©ºä½¿ç¨é»è®¤å¼ã",
            promptTitle: "é£æ ¼ï¼0â1ï¼",
            promptBody: "è¾å¥ 0 å° 1 ä¹é´çæ°å­ãçç©ºä½¿ç¨é»è®¤å¼ã",
            invalid: "è¯·è¾å¥ 0 å° 1 ä¹é´çæ°å­ã",
          },
          speed: {
            title: "è¯­é",
            subtitle: "0.5â2ãçç©ºä½¿ç¨é»è®¤å¼ã",
            promptTitle: "è¯­éï¼0.5â2ï¼",
            promptBody: "è¾å¥ 0.5 å° 2 ä¹é´çæ°å­ãçç©ºä½¿ç¨é»è®¤å¼ã",
            invalid: "è¯·è¾å¥ 0.5 å° 2 ä¹é´çæ°å­ã",
          },
        },
        getStartedTitle: "å¼å§ä½¿ç¨",
      },
      apiKeySaveFailed: "ä¿å­ API å¯é¥å¤±è´¥ãè¯·éè¯ã",
      disconnect: "æ­å¼è¿æ¥",
      disconnectSubtitle: "ç§»é¤æ­¤è®¾å¤ä¸ä¿å­ç ElevenLabs å­æ®",
      disconnectTitle: "æ­å¼ ElevenLabs è¿æ¥",
      disconnectDescription:
        "è¿å°ä»æ­¤è®¾å¤ç§»é¤æ¨å·²ä¿å­ç ElevenLabs API å¯é¥åä»£ç IDã",
      disconnectConfirm: "æ­å¼è¿æ¥",
    },
    local: {
      title: "æ¬å° OSS è¯­é³",
      footer: "éç½® OpenAI å¼å®¹çè¯­é³è½¬æå­ï¼STTï¼ä¸æå­è½¬è¯­é³ï¼TTSï¼ç«¯ç¹ã",
      localhostWarning:
        'æ³¨æï¼"localhost" å "127.0.0.1" éå¸¸æ æ³å¨ææºä¸ä½¿ç¨ãè¯·ä½¿ç¨çµèçå±åç½ IP æé§éã',
      notSet: "æªè®¾ç½®",
      apiKeySet: "å·²è®¾ç½®",
      apiKeyNotSet: "æªè®¾ç½®",
      baseUrlPlaceholder: "http://192.168.1.10:8000/v1",
      apiKeyPlaceholder: "å¯é",
      apiKeySaveFailed: "ä¿å­ API å¯é¥å¤±è´¥ãè¯·éè¯ã",
      googleCloudTts: {
        provider: {
          title: "Google Cloud æå­è½¬è¯­é³",
          subtitle: "ä½¿ç¨ä½ èªå·±ç Google Cloud API å¯é¥åæé³é¢ã",
          detail: "Google Cloudï¼GCPï¼",
        },
        common: {
          default: "é»è®¤",
        },
        apiKey: {
          title: "Google Cloud API å¯é¥",
          promptTitle: "Google Cloud API å¯é¥",
          promptBody:
            "åå»ºå¯ç¨ Text-to-Speech API ç API å¯é¥ãå¯éï¼å°å¯é¥éå¶å°æ­¤åºç¨ï¼iOS bundle id / Android package+SHA1ï¼ã",
        },
        androidCertSha1: {
          title: "Android è¯ä¹¦ SHA-1ï¼å¯éï¼",
          subtitle: "ä»å¨ä½ å° API å¯é¥éå¶å° Android åºç¨æ¶éè¦ã",
          promptTitle: "Android è¯ä¹¦ SHA-1",
          promptBody: "ç¤ºä¾ï¼AA:BB:CC:...ï¼æ¥èªç­¾åè¯ä¹¦ï¼ã",
        },
        language: {
          title: "è¯­è¨",
          subtitle: "è¯­é³åè¡¨çå¯éç­éã",
          searchPlaceholder: "æç´¢è¯­è¨",
          allTitle: "å¨é¨",
          allSubtitle: "æ¾ç¤ºææè¯­è¨çå£°é³ã",
        },
        speakingRate: {
          title: "è¯­é",
          subtitle: "0.25â4.0ï¼çç©ºä½¿ç¨è¯­é³é»è®¤å¼ï¼ã",
          promptTitle: "è¯­é",
          promptBody: "è®¾ç½®è¯­éï¼0.25â4.0ï¼ãçç©ºä½¿ç¨é»è®¤å¼ã",
        },
        pitch: {
          title: "é³é«",
          subtitle: "-20â20ï¼çç©ºä½¿ç¨è¯­é³é»è®¤å¼ï¼ã",
          promptTitle: "é³é«",
          promptBody: "è®¾ç½®é³é«ï¼-20â20ï¼ãçç©ºä½¿ç¨é»è®¤å¼ã",
        },
        voice: {
          title: "å£°é³",
          subtitle: "éæ©ä¸ä¸ª Google Cloud å£°é³ã",
          searchPlaceholder: "æç´¢å£°é³",
          selectPrompt: "éæ©â¦",
          setApiKeyPrompt: "è®¾ç½® API å¯é¥",
          loadingTitle: "æ­£å¨å è½½å£°é³â¦",
        },
        format: {
          title: "æ ¼å¼",
          subtitle: "MP3 æ´å°ï¼WAV ä¸ºæªåç¼©ã",
          mp3Subtitle: "ä½ç§¯æ´å°ï¼å¼å®¹æ§æ´å¹¿ã",
          wavSubtitle: "ä½ç§¯æ´å¤§ï¼æªåç¼©ã",
        },
        alerts: {
          missingApiKey: "ç¼ºå° Google Cloud API å¯é¥ã",
          missingVoice: "è¯·åéæ©ä¸ä¸ª Google Cloud å£°é³ã",
        },
      },
      googleGeminiStt: {
        provider: {
          title: "Google Geminiï¼é³é¢ï¼",
          subtitle: "ä½¿ç¨ Gemini å¤æ¨¡ææ¨¡åè½¬å½é³é¢ã",
          detail: "è°·æ­ Gemini",
        },
        apiKey: {
          title: "Gemini API å¯é¥",
          promptTitle: "Gemini API å¯é¥",
          promptBody: "å¨ Google AI Studioï¼Gemini APIï¼ä¸­åå»º API å¯é¥ã",
        },
        model: {
          title: "Gemini æ¨¡å",
          subtitle: "éæ©ç¨äºè½¬å½ç Gemini æ¨¡åã",
          searchPlaceholder: "æç´¢æ¨¡å",
          customTitle: "èªå®ä¹æ¨¡å IDâ¦",
          customSubtitle: "æå¨è¾å¥æ¨¡ååç§°ã",
          loadingModelsTitle: "æ­£å¨å è½½æ¨¡åâ¦",
          promptTitle: "Gemini æ¨¡å",
          promptBody: "ç¤ºä¾ï¼gemini-2.5-flash",
        },
        language: {
          title: "è¯­è¨",
          subtitle: "å¯éæç¤ºï¼ç¨äºæé«è½¬å½åç¡®æ§ã",
          searchPlaceholder: "æç´¢è¯­è¨",
          autoTitle: "èªå¨",
          autoSubtitle: "ä¸æä¾è¯­è¨æç¤ºã",
        },
      },
      kokoro: {
        common: {
          default: "é»è®¤",
          none: "æ ",
        },
        runtime: {
          title: "Kokoro è¿è¡æ¶",
          unsupportedSubtitle: "æ­¤è®¾å¤/è¿è¡æ¶ä¸æ¯æ Kokoroã",
          unavailableDetail: "ä¸å¯ç¨",
        },
        manifest: {
          title: "æ¨¡ååæ¸å",
          subtitle:
            "é»è®¤ä½¿ç¨ Happier æ¨¡ååï¼å¯éè¿ EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS è¦çï¼ã",
          detailResolved: "å·²è§£æ",
          detailMissing: "ç¼ºå¤±",
        },
        assetPack: {
          title: "Kokoro æ¨¡åå",
          subtitleNative: "éæ© Kokoro ä½¿ç¨çèµæºåã",
          subtitleWeb: "éæ© Kokoro ä½¿ç¨çè¿è¡æ¶éç½®ã",
        },
        model: {
          title: "Kokoro æ¨¡å",
          subtitleNative: "ä¸è½½æéæä»¶ä»¥å¯ç¨è®¾å¤ç«¯åæã",
          subtitleWeb: "æéä¸è½½ãä½¿ç¨ WebAssemblyï¼æµè¯çï¼ã",
        },
        modelStatus: {
          downloading: "ä¸è½½ä¸­â¦",
          downloadingPrefix: "ä¸è½½ä¸­",
          ready: "å°±ç»ª",
          error: "éè¯¯",
          notDownloaded: "æªä¸è½½",
        },
        removeAssets: {
          title: "ç§»é¤ Kokoro èµæº",
          subtitle: "éè¿ç§»é¤å·²ä¸è½½ç Kokoro æä»¶éæ¾å­å¨ç©ºé´ã",
          detailRemove: "ç§»é¤",
          confirmTitle: "ç§»é¤ Kokoro èµæºï¼",
          confirmBody: "è¿ä¼ä»æ¬è®¾å¤ç§»é¤å·²ä¸è½½ç Kokoro æä»¶ã",
          confirmButton: "ç§»é¤",
        },
        updates: {
          title: "æ£æ¥æ¨¡åæ´æ°",
          subtitle: "æå¨æ£æ¥æ¯å¦ææ´æ°çæ¨¡ååå¯ç¨ã",
          check: "æ£æ¥",
          upToDate: "å·²æ¯ææ°",
          updateAvailable: "æå¯ç¨æ´æ°",
        },
        alerts: {
          runtimeUnsupported: {
            body: "æ­¤è®¾å¤/è¿è¡æ¶ä¸æ¯æ Kokoroã",
          },
          missingManifest: {
            title: "æ¸å URL ç¼ºå¤±",
            body: "æ æ³è§£ææ¨¡ååæ¸å URLãè¯·æ£æ¥ EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTSï¼ææ§ç Kokoro ç¯å¢åéï¼ã",
          },
          notInstalledTitle: "æªå®è£",
          notInstalledBody: "è¯·åä¸è½½æ¨¡ååä»¥å¯ç¨æ´æ°æ£æ¥ã",
          upToDateTitle: "å·²æ¯ææ°",
          upToDateBody: "æ­¤æ¨¡ååæ²¡æå¯ç¨æ´æ°ã",
          updateAvailableTitle: "æå¯ç¨æ´æ°",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `ç°å¨ä¸è½½æ­¤æ¨¡ååçææ°çæ¬åï¼${remoteBuild ? `\n\nè¿ç¨æå»ºï¼${remoteBuild}` : ""}`,
          updatedTitle: "å·²æ´æ°",
          updatedBody: "æ¨¡ååå·²æåæ´æ°ã",
          updateFailedTitle: "æ´æ°å¤±è´¥",
          updateFailedBody: ({ message }: { message: string }) =>
            `æ æ³æ´æ°æ­¤æ¨¡ååã\n\n${message}`,
        },
        voice: {
          title: "è¯­é³",
          subtitleNative: "éæ© Kokoro è¯­é³ã",
          searchPlaceholder: "æç´¢è¯­é³",
          titleWeb: "Kokoro è¯­é³",
          subtitleWeb: "éæ©ç¨äºåå¤çè®¾å¤ç«¯è¯­é³ã",
          loadingVoicesTitle: "æ­£å¨å è½½è¯­é³â¦",
        },
        speed: {
          title: "éåº¦",
          subtitle: "è°æ´è¯­éï¼0.5â2.0ï¼ã",
        },
        web: {
          warmingUp: "é¢ç­ä¸­â¦",
          clearCache: {
            confirmTitle: "æ¸é¤ Kokoro ç¼å­ï¼",
            confirmBody:
              "è¿ä¼ä»æ¬è®¾å¤ç§»é¤å·²ä¸è½½ç Kokoro æ¨¡ååè¯­é³æä»¶ã",
            confirmButton: "æ¸é¤",
          },
          cacheDetail: {
            modelFiles: "æ¨¡åæä»¶",
            voices: "è¯­é³",
          },
          cache: {
            title: "Kokoro ç¼å­",
            subtitle: "ç®¡çæ¬è®¾å¤ä¸å·²ä¸è½½ç Kokoro æä»¶ã",
          },
        },
      },
      modelPackDownload: {
        progress: ({ loaded, total }: { loaded: string; total: string }) => `${loaded} / ${total}`,
        progressWithFiles: ({ loaded, total, filesDone, filesTotal }: { loaded: string; total: string; filesDone: number; filesTotal: number }) =>
          `${loaded} / ${total} Â· ${filesDone} / ${filesTotal} ä¸ªæä»¶`,
        progressAccessibilityLabel: "ä¸è½½è¿åº¦",
        verifyingDetail: "æ­£å¨æ ¡éª",
        verifyingProgress: ({ verified, total, filesDone, filesTotal }: { verified: string; total: string; filesDone: number; filesTotal: number }) =>
          `å·²æ ¡éª ${verified} / ${total} Â· ${filesDone} / ${filesTotal} ä¸ªæä»¶`,
        verifyingAccessibilityLabel: "æ ¡éªè¿åº¦",
        failedDetail: "å¤±è´¥",
        failedSubtitle: "æ æ³åå¤æ¨¡åãè½»ç¹ä»¥éè¯ã",
        failedResumableSubtitle: ({ size }: { size: string }) => `ä¸è½½æªå®æãå·²ä¿ç ${size}ï¼è½»ç¹å³å¯ç»§ç»­ã`,
        incompleteDetail: "æªå®æ",
        incompleteSubtitle: ({ size }: { size: string }) => `ç®åå·²ä¸è½½ ${size}ãè½»ç¹ä»¥ç»§ç»­ã`,
        discardSubtitle: "å é¤æªå®æçä¸è½½ä»¥éæ¾ç©ºé´ã",
        discardConfirmTitle: "æ¾å¼æªå®æçä¸è½½ï¼",
        discardConfirmBody: ({ size }: { size: string }) => `è¿å°å é¤ç®åå·²ä¸è½½ç ${size}ãä¹åå¯ä»¥éæ°ä¸è½½æ¨¡åã`,
        insufficientStorage: ({ required, available }: { required: string; available: string }) =>
            `å¯ç¨ç©ºé´ä¸è¶³ãæ­¤ä¸è½½éè¦ ${required}ï¼ä½ä»å© ${available} å¯ç¨ã`,
      },
      localNeuralStt: {
        modelPack: {
          title: "æ¨¡åå",
          subtitle: "æµå¼ STT æ¨¡åå IDã",
        },
        modelFiles: {
          title: "æ¨¡åæä»¶",
          subtitle: "ä¸è½½æéæä»¶ä»¥å¯ç¨è®¾å¤ç«¯æµå¼ STTã",
        },
        removeModelFiles: {
          title: "ç§»é¤æ¨¡åæä»¶",
          subtitle: "éè¿ç§»é¤å·²ä¸è½½çæ¨¡åæä»¶éæ¾å­å¨ç©ºé´ã",
          confirmTitle: "ç§»é¤æ¨¡åæä»¶ï¼",
          confirmBody: "è¿å°ä»æ­¤è®¾å¤ç§»é¤å·²ä¸è½½ç STT æ¨¡ååã",
        },
        status: {
          installed: "å·²å®è£",
          installedWithBuild: ({ build }: { build: string }) =>
            `å·²å®è£ â¢ ${build}`,
          notInstalled: "æªå®è£",
        },
        alerts: {
          downloadFailedTitle: "ä¸è½½å¤±è´¥",
          downloadFailedBody: ({ message }: { message: string }) =>
            `æ æ³ä¸è½½æ­¤æ¨¡ååã\n\n${message}`,
          notInstalledTitle: "æªå®è£",
          notInstalledBody: "è¯·åä¸è½½æ¨¡ååä»¥å¯ç¨æ´æ°æ£æ¥ã",
          upToDateBody: "æ­¤æ¨¡ååæ²¡æå¯ç¨æ´æ°ã",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `ç°å¨ä¸è½½æ­¤æ¨¡ååçææ°çæ¬åï¼${remoteBuild ? `\n\nè¿ç¨æå»ºï¼${remoteBuild}` : ""}`,
          updatedTitle: "å·²æ´æ°",
          updatedBody: "æ¨¡ååå·²æåæ´æ°ã",
          updateFailedTitle: "æ´æ°å¤±è´¥",
          updateFailedBody: ({ message }: { message: string }) =>
            `æ æ³æ´æ°æ­¤æ¨¡ååã\n\n${message}`,
        },
      },
      conversationMode: "å¯¹è¯æ¨¡å¼",
      conversationModeSubtitle: "ç´æ¥åå¥ä¼è¯ï¼æä½¿ç¨ä¸­ä»å¹¶æ¾å¼æäº¤",
      conversation: {
        mode: {
          voiceAgentSubtitle: "ä½¿ç¨è¯­é³ä»£çï¼æ¾å¼æäº¤ãå·¥å·æ§å¶ï¼ã",
          directTitle: "ç´è¿ä¼è¯",
          directSubtitle: "ç´æ¥å°è¯­é³åå¥å½åä¼è¯ã",
        },
        handsFree: {
          title: "åæ",
          enableTitle: "å¯ç¨åæ",
          silenceTitle: "éé»è¶æ¶ï¼æ¯«ç§ï¼",
          minSpeechTitle: "æç­è¯­é³ï¼æ¯«ç§ï¼",
          pushToTalkTitle: "æé®è¯´è¯",
          pushToTalkSubtitle: "æ­¤æä¾åä¼è½¬åå®æçå½é³ï¼åæ¬¡ç¹æéº¦åé£å³å¯åéãå¦éåæï¼è¯·éæ©è®¾å¤ææ¬å°ç¥ç»è¯­é³è¯å«ã",
        },
        customBackendIdSubtitle: "è¾å¥èªå®ä¹åç«¯ IDã",
        searchBackendsPlaceholder: "æç´¢åç«¯",
        searchModelsPlaceholder: "æç´¢æ¨¡å",
        machineAutoSubtitle: "æ ¹æ®æè¿ä½¿ç¨æåµèªå¨éæ©æºå¨ã",
        rootSessionPolicy: {
          title: "æ ¹ä¼è¯ç­ç¥",
          fallbackSubtitle: "è¯·éæ©ç­ç¥ã",
          singleTitle: "åæ¬¡",
          singleSubtitle: "æ¯æ¬¡é½åå»ºæ°çæ ¹ä¼è¯ã",
          keepWarmTitle: "ä¿æç­å¯å¨",
          keepWarmSubtitle: "å°½å¯è½å¤ç¨å·²æçç­å¯å¨æ ¹ä¼è¯ã",
          maxWarmRootsTitle: "æå¤§ç­æ ¹æ°",
          maxWarmRootsSubtitle: "éå¶å¯ä¿ççç­å¯å¨æ ¹ä¼è¯æ°éã",
        },
        persistence: {
          title: "è½¬åæä¹å",
          ephemeralTitle: "ä¸´æ¶",
          ephemeralSubtitle: "ä¸å¨ä¼è¯ä¹é´ä¿å­è¯­é³ä»£çç¶æã",
          persistentTitle: "æä¹",
          persistentSubtitle: "å¨ä¼è¯ä¹é´ä¿å­è¯­é³ä»£çç¶æï¼å¯ç»­æ¥ï¼ã",
        },
        resetVoiceAgent: {
          title: "éç½®è¯­é³ä»£çç¶æ",
          subtitle: "æ¸é¤è¯­é³ä»£ççæä¹ç¶æã",
          confirmBody: "è¿å°æ¸é¤å·²ä¿å­çè¯­é³ä»£çç¶æï¼æ æ³æ¤éã",
        },
        agentSettings: {
          title: "è¯­é³ä»£ç",
        },
        backend: {
          daemonSubtitle: "ä½¿ç¨ Happier åç«¯å¹¶æ¯ææä¾æ¹ç»­æ¥ã",
          openAiSubtitle: "è¿æ¥å° OpenAI å¼å®¹ç HTTP ç«¯ç¹ã",
        },
        agentMachine: {
          title: "ä»£çæºå¨",
          fallbackSubtitle: "éæ©è¯­é³ä»£çè¿è¡çä½ç½®ã",
          stayInVoiceHomeTitle: "åçå¨ voice home",
          stayInVoiceHomeEnabledSubtitle:
            "è®©ä»£çä¿æå¨ voice home æºå¨ä¸è¿è¡ã",
          stayInVoiceHomeDisabledSubtitle: "åè®¸ä»£çè·éä¼è¯æºå¨ã",
          allowTeleportTitle: "åè®¸ä¼ é",
          teleportEnabledSubtitle: "éè¦æ¶åè®¸å°ä»£çè¿ç§»å°å¶ä»æºå¨ã",
          teleportDisabledSubtitle: "å·²ç¦ç¨ä¼ éã",
        },
        machineRecovery: {
          switchTitle: "è¯­é³æºå¨ä¸å¯ç¨",
          switchBody: ({ currentMachine, nextMachine }: { currentMachine: string; nextMachine: string }) =>
            `å½åè¯­é³æºå¨ï¼${currentMachine}ï¼ä¸å¯ç¨ã\n\nè¦å°è¯­é³åæ¢å° ${nextMachine} åï¼`,
          switchAction: "åæ¢æºå¨",
          replayTitle: "å¸¦ä¸è¿æ®µå¯¹è¯åï¼",
          replayBody: ({ nextMachine }: { nextMachine: string }) =>
            `ä½ å¯ä»¥å¨ ${nextMachine} ä¸éæ°å¼å§ï¼æèåæ¢å¹¶éæ¾ä¸ä¸å°æºå¨ä¸­çæè¿è¯­é³ä¸ä¸æã`,
          replayAction: "åæ¢å¹¶éæ¾æè¿çè¯­é³ä¸ä¸æ",
          startFreshAction: "éæ°å¼å§",
        },
        agentSource: {
          followSessionTitle: "è·éä¼è¯",
          followSessionSubtitle: "ä½¿ç¨ä¼è¯åç«¯ä¸éç½®ã",
          fixedAgentTitle: "åºå®ä»£ç",
          fixedAgentSubtitle: "å§ç»ä½¿ç¨ç¹å®ä»£çåç«¯ã",
        },
        permissionPolicy: {
          readOnlySubtitle: "å¯æ¥çä¸ä¸æï¼ä½ä¸è½è¿è¡å·¥å·ã",
          noToolsSubtitle: "åºé¿åå·¥å·è¯·æ±ï¼å¹¶ä¸ç»ä¸è¿è¡å·¥å·ã",
        },
        chatModelSource: {
          sessionSubtitle: "èå¤©ä½¿ç¨ä¼è¯æ¨¡åéç½®ã",
          customSubtitle: "è¦çè¯­é³ä»£çèå¤©æ¨¡å IDã",
        },
        chatModelId: {
          title: "è¯­é³ä»£çèå¤©æ¨¡å ID",
          subtitle: "å½èå¤©æ¨¡åæ¥æºè®¾ä¸ºâèªå®ä¹æ¨¡åâæ¶ä½¿ç¨ã",
        },
        commitModelSource: {
          chatSubtitle: "æäº¤ä½¿ç¨ä»£çèå¤©æ¨¡åã",
          sessionSubtitle: "æäº¤ä½¿ç¨ä¼è¯æ¨¡åéç½®ã",
          customSubtitle: "è¦çè¯­é³ä»£çæäº¤æ¨¡å IDã",
        },
        commitModelId: {
          title: "è¯­é³ä»£çæäº¤æ¨¡å ID",
          subtitle: "å½æäº¤æ¨¡åæ¥æºè®¾ä¸ºâèªå®ä¹æ¨¡åâæ¶ä½¿ç¨ã",
        },
        commitIsolation: {
          title: "æäº¤éç¦»",
          subtitle: "ä¸ºæäº¤çæä½¿ç¨åç¬çæä¾æ¹ä¼è¯ï¼é«çº§ï¼ã",
        },
        resumability: {
          modeTitle: "ç»­æ¥",
          replayTitle: "åæ¾",
          replaySubtitle: "éè¿åæ¾æè¿æ¶æ¯æ¥ç»­æ¥ã",
          providerResumeTitle: "æä¾æ¹ç»­æ¥",
          providerResumeSubtitle: "ä½¿ç¨æä¾æ¹ä¼è¯ç¶æç»­æ¥ï¼å¦æ¯æï¼ã",
          disabledVoiceAgent: "éè¦ Happier Voice Agentã",
          disabledDaemonBackend: "éè¦ Daemon åç«¯ã",
          disabledAgentNoProviderResume: "æéä»£çä¸æ¯ææä¾æ¹ç»­æ¥ã",
        },
        providerResumeFallback: {
          title: "åéå°åæ¾",
          subtitle: "å¦ææä¾æ¹ç»­æ¥å¤±è´¥ï¼ååéå°åæ¾ã",
        },
        replayRecentMessagesPromptBody: "åå«å¤å°æ¡æè¿æ¶æ¯ï¼1â100ï¼ã",
        prewarm: {
          title: "è¿æ¥æ¶é¢ç­",
          subtitle: "è¿æ¥åç«å³å¯å¨è¯­é³ä»£çã",
        },
        welcome: {
          title: "æ¬¢è¿æ¶æ¯",
          offTitle: "å³é­",
          offSubtitle: "ä¸åéæ¬¢è¿æ¶æ¯ã",
          immediateTitle: "ç«å³",
          immediateSubtitle: "ä»£çå¯å¨åç«å³åéæ¬¢è¿æ¶æ¯ã",
          onFirstTurnTitle: "é¦æ¬¡åè¨",
          onFirstTurnSubtitle: "ä½ ç¬¬ä¸æ¬¡è¯´è¯æ¶åéæ¬¢è¿æ¶æ¯ã",
        },
        verbosity: {
          shortSubtitle: "è®©ä»£çåå¤æ´ç®ç­ã",
          balancedSubtitle: "éè¦æ¶åè®¸ç¨å¤ç»èã",
        },
        streaming: {
          title: "æµå¼ä¼ è¾",
          enableTitle: "å¯ç¨æµå¼ä¼ è¾",
          enableSubtitle:
            "å¨çæè¿ç¨ä¸­æµå¼ä¼ è¾ä»£ççé¨åææ¬ï¼ç¨äºè¯­é³æµå¼æ­æ¾ï¼ã",
          enableTtsTitle: "å¯ç¨ TTS æµå¼ä¼ è¾",
          enableTtsSubtitle:
            "å¨æµå¼ä¼ è¾æ¶æè¯»åå¤ï¼éè¦å¼å¯æµå¼ä¼ è¾ï¼ã",
          ttsChunkCharsTitle: "TTS ååå­ç¬¦æ°",
          ttsChunkCharsPromptBody:
            "å¨è¯·æ±ä¸ä¸æ®µ TTS åç¼å²å¤å°å­ç¬¦ï¼32â2000ï¼ã",
        },
        network: {
          title: "ç½ç»",
          timeoutTitle: "ç½ç»è¶æ¶ï¼æ¯«ç§ï¼",
          timeoutPromptBody: "è¯·æ±ç«¯ç¹çè¶æ¶æ¶é´ï¼1000â60000ï¼ã",
        },
      },
      mediatorBackend: "ä¸­ä»åç«¯",
      mediatorBackendSubtitle: "Daemonï¼ä½¿ç¨ Happier åç«¯ï¼æ OpenAI å¼å®¹ HTTP",
      mediatorBackendDaemon: "å®æ¤è¿ç¨",
      mediatorBackendOpenAi: "OpenAI å¼å®¹ HTTP",
      mediatorAgentSource: "ä¸­ä»ä»£çæ¥æº",
      mediatorAgentSourceSubtitle: "ä½¿ç¨ä¼è¯åç«¯ï¼æå¼ºå¶éæ©ç¹å®ä»£çåç«¯",
      mediatorAgentSourceSession: "ä¼è¯åç«¯",
      mediatorAgentSourceAgent: "ç¹å®ä»£ç",
      mediatorAgentId: "ä¸­ä»ä»£ç",
      mediatorAgentIdSubtitle: "ä¸­ä»ä½¿ç¨çä»£çåç«¯ï¼ä¸ä½¿ç¨ä¼è¯æ¶ï¼",
      mediatorPermissionPolicy: "ä¸­ä»æé",
      mediatorPermissionPolicySubtitle: "å¨ä¸­ä»å¯¹è¯ä¸­éå¶å·¥å·ä½¿ç¨",
      mediatorPermissionReadOnly: "åªè¯»",
      mediatorPermissionNoTools: "ä¸ä½¿ç¨å·¥å·",
      mediatorVerbosity: "ä¸­ä»è¯¦ç»ç¨åº¦",
      mediatorVerbositySubtitle: "ä¸­ä»åå¤çè¯¦ç»ç¨åº¦",
      mediatorVerbosityShort: "ç®ç­",
      mediatorVerbosityBalanced: "åè¡¡",
      mediatorIdleTtl: "ä¸­ä»ç©ºé² TTL",
      mediatorIdleTtlSubtitle: "ç©ºé²åèªå¨åæ­¢ï¼60â3600 ç§ï¼",
      mediatorIdleTtlTitle: "ä¸­ä»ç©ºé² TTLï¼ç§ï¼",
      mediatorIdleTtlDescription: "è¯·è¾å¥ 60 å° 3600 ä¹é´çæ°å­ã",
      mediatorIdleTtlInvalid: "è¯·è¾å¥ 60 å° 3600 ä¹é´çæ°å­ã",
      mediatorChatModelSource: "ä¸­ä»æ¨¡åæ¥æºï¼èå¤©ï¼",
      mediatorChatModelSourceSubtitle: "ä½¿ç¨ä¼è¯æ¨¡åï¼æèªå®ä¹å¿«éæ¨¡å",
      mediatorChatModelSourceSession: "ä¼è¯æ¨¡å",
      mediatorChatModelSourceCustom: "èªå®ä¹æ¨¡å",
      mediatorCommitModelSource: "ä¸­ä»æ¨¡åæ¥æºï¼æäº¤ï¼",
      mediatorCommitModelSourceSubtitle: "ä½¿ç¨èå¤©æ¨¡åãä¼è¯æ¨¡åæèªå®ä¹æ¨¡å",
      mediatorCommitModelSourceChat: "èå¤©æ¨¡å",
      mediatorCommitModelSourceSession: "ä¼è¯æ¨¡å",
      mediatorCommitModelSourceCustom: "èªå®ä¹æ¨¡å",
      chatBaseUrl: "èå¤©åºç¡ URL",
      chatBaseUrlTitle: "èå¤©åºç¡ URL",
      chatBaseUrlDescription:
        "OpenAI å¼å®¹ chat completion ç«¯ç¹ç Base URLï¼éå¸¸ä»¥ /v1 ç»å°¾ï¼ã",
      chatApiKey: "Chat API å¯é¥",
      chatApiKeyTitle: "Chat API å¯é¥",
      chatApiKeyDescription:
        "Chat æå¡å¨å¯é API å¯é¥ï¼å å¯å­å¨ï¼ãçç©ºä»¥æ¸é¤ã",
      chatModel: "Chat æ¨¡å",
      chatModelSubtitle: "ç¨äºå®æ¶è¯­é³å¯¹è¯çå¿«éæ¨¡å",
      chatModelTitle: "Chat æ¨¡å",
      chatModelDescription: "åéç» chat æå¡å¨çæ¨¡ååç§°ï¼OpenAI å¼å®¹å­æ®µï¼ã",
      modelCustomTitle: "èªå®ä¹â¦",
      modelCustomSubtitle: "è¾å¥æ¨¡å ID",
      commitModel: "Commit æ¨¡å",
      commitModelSubtitle: "ç¨äºçææç»æä»¤æ¶æ¯çæ¨¡å",
      commitModelTitle: "Commit æ¨¡å",
      commitModelDescription: "çææç» commit æ¶æ¯æ¶ä½¿ç¨çæ¨¡ååç§°ã",
      chatTemperature: "èå¤©æ¸©åº¦",
      chatTemperatureSubtitle: "æ§å¶éæºæ§ï¼0â2ï¼",
      chatTemperatureTitle: "èå¤©æ¸©åº¦",
      chatTemperatureDescription: "è¯·è¾å¥ 0 å° 2 ä¹é´çæ°å­ã",
      chatTemperatureInvalid: "è¯·è¾å¥ 0 å° 2 ä¹é´çæ°å­ã",
      chatMaxTokens: "èå¤©æå¤§ token æ°",
      chatMaxTokensSubtitle: "éå¶åå¤é¿åº¦ï¼çç©º = é»è®¤ï¼",
      chatMaxTokensTitle: "èå¤©æå¤§ token æ°",
      chatMaxTokensDescription: "è¯·è¾å¥æ­£æ´æ°ï¼æçç©ºä½¿ç¨é»è®¤å¼ã",
      chatMaxTokensPlaceholder: "çç©ºä½¿ç¨é»è®¤",
      chatMaxTokensUnlimited: "é»è®¤",
      chatMaxTokensInvalid: "è¯·è¾å¥æ­£æ°æçç©ºã",
      sttBaseUrl: "STT åºç¡ URL",
      sttBaseUrlTitle: "STT åºç¡ URL",
      sttBaseUrlDescription:
        "OpenAI å¼å®¹è½¬åç«¯ç¹ç Base URLï¼éå¸¸ä»¥ /v1 ç»å°¾ï¼ã",
      sttApiKey: "STT API å¯é¥",
      sttApiKeyTitle: "STT API å¯é¥",
      sttApiKeyDescription: "STT æå¡å¨å¯é API å¯é¥ï¼å å¯å­å¨ï¼ãçç©ºä»¥æ¸é¤ã",
      sttModel: "STT æ¨¡å",
      sttModelSubtitle: "è½¬åè¯·æ±ä¸­åéçæ¨¡ååç§°",
      sttModelTitle: "STT æ¨¡å",
      sttModelDescription: "åéç» STT æå¡å¨çæ¨¡ååç§°ï¼OpenAI å¼å®¹å­æ®µï¼ã",
      deviceStt: "è®¾å¤ STTï¼å®éªï¼",
      deviceSttSubtitle:
        "ä½¿ç¨è®¾å¤ç«¯è¯­é³è¯å«ï¼èä¸æ¯ OpenAI å¼å®¹ç«¯ç¹",
      sttProvider: "STT æä¾æ¹",
      neuralStt: {
        title: "è®¾å¤ç«¯ STT",
        webFallbackSubtitle: "ä»å¨ç§»å¨åºç¨ä¸­å¯ç¨ãå¨æµè§å¨ä¸­ï¼è¯­é³å°æ¹ç¨æµè§å¨çè¯­é³è¯å«ã",
      },
      ttsBaseUrl: "TTS åºç¡ URL",
      ttsBaseUrlTitle: "TTS åºç¡ URL",
      ttsBaseUrlDescription:
        "OpenAI å¼å®¹è¯­é³ç«¯ç¹ç Base URLï¼éå¸¸ä»¥ /v1 ç»å°¾ï¼ã",
      ttsApiKey: "TTS API å¯é¥",
      ttsApiKeyTitle: "TTS API å¯é¥",
      ttsApiKeyDescription: "TTS æå¡å¨å¯é API å¯é¥ï¼å å¯å­å¨ï¼ãçç©ºä»¥æ¸é¤ã",
      ttsModel: "TTS æ¨¡å",
      ttsModelSubtitle: "è¯­é³è¯·æ±ä¸­åéçæ¨¡ååç§°",
      ttsModelTitle: "TTS æ¨¡å",
      ttsModelDescription: "åéç» TTS æå¡å¨çæ¨¡ååç§°ï¼OpenAI å¼å®¹å­æ®µï¼ã",
      ttsVoice: "TTS å£°é³",
      ttsVoiceSubtitle: "è¯­é³è¯·æ±ä¸­åéçå£°é³åç§°/ID",
      ttsVoiceTitle: "TTS å£°é³",
      ttsVoiceDescription:
        "åéç» TTS æå¡å¨çå£°é³åç§°/IDï¼OpenAI å¼å®¹å­æ®µï¼ã",
      ttsFormat: "TTS æ ¼å¼",
      ttsFormatSubtitle: "TTS è¿åçé³é¢æ ¼å¼",
      ttsFormatOptions: {
        mp3Subtitle: "è¾åºæ´å°ï¼å¼å®¹æ§æ´å¼ºã",
        wavSubtitle: "è¾åºæ´å¤§ï¼æªåç¼©ã",
      },
      testTts: "æµè¯ TTS",
      testTtsSubtitle:
        "ä½¿ç¨å·²éç½®çæ¬å° TTSï¼è®¾å¤ TTS æç«¯ç¹ï¼æ­æ¾ä¸æ®µç­ç¤ºä¾",
      testTtsSample: "ä½ å¥½ï¼è¿éæ¯ Happierãè¿æ¯ä½ æ¬å° TTS çæµè¯ã",
      testTtsMissingBaseUrl: "è¯·åè®¾ç½® TTS åºç¡ URLã",
      testTtsFailed:
        "TTS æµè¯å¤±è´¥ãè¯·æ£æ¥ä½ çåºç¡ URLãAPI å¯é¥ãæ¨¡ååå£°é³ã",
      deviceTts: "è®¾å¤ TTSï¼å®éªï¼",
      deviceTtsSubtitle:
        "ä½¿ç¨è®¾å¤ç«¯è¯­é³åæï¼èä¸æ¯ OpenAI å¼å®¹ç«¯ç¹",
      ttsProvider: "TTS æä¾æ¹",
      ttsProviderSubtitle:
        "éæ©è®¾å¤ TTSãOpenAI å¼å®¹ç«¯ç¹æ Kokoroï¼Web/æ¡é¢ï¼",

      autoSpeak: "èªå¨æè¯»åå¤",
      autoSpeakSubtitle: "åéè¯­é³æ¶æ¯åæè¯»ä¸ä¸æ¡å©æåå¤",
      bargeIn: "ææ­",
      speaking: "æ­£å¨è¯´è¯â¦",
    },
    privacy: {
      title: "éç§",
      footer: "è¯­é³æå¡åä¼æ¥æ¶æéçä¼è¯ä¸ä¸æã",
      shareSessionSummary: "åäº«ä¼è¯æè¦",
      shareSessionSummarySubtitle: "å¨è¯­é³ä¸ä¸æä¸­åå«ä¼è¯æè¦",
      shareRecentMessages: "åäº«æè¿æ¶æ¯",
      shareRecentMessagesSubtitle: "å¨è¯­é³ä¸ä¸æä¸­åå«æè¿æ¶æ¯",
      recentMessagesCount: "æè¿æ¶æ¯æ°é",
      recentMessagesCountSubtitle: "åå«å¤å°æ¡æè¿æ¶æ¯ï¼0â50ï¼",
      recentMessagesCountTitle: "æè¿æ¶æ¯æ°é",
      recentMessagesCountDescription: "è¯·è¾å¥ 0 å° 50 ä¹é´çæ°å­ã",
      recentMessagesCountInvalid: "è¯·è¾å¥ 0 å° 50 ä¹é´çæ°å­ã",
      shareToolNames: "åäº«å·¥å·åç§°",
      shareToolNamesSubtitle: "å¨è¯­é³ä¸ä¸æä¸­åå«å·¥å·åç§°/æè¿°",
      shareDeviceInventory: "å±äº«è®¾å¤æ¸å",
      shareDeviceInventorySubtitle:
        "åè®¸è¯­é³ååºæè¿çå·¥ä½åºãæºå¨åæå¡å¨",
      shareToolArgs: "åäº«å·¥å·åæ°",
      shareToolArgsSubtitle: "åå«å·¥å·åæ°ï¼å¯è½åå«è·¯å¾æç§å¯ï¼",
      sharePermissionRequests: "åäº«æéè¯·æ±",
      sharePermissionRequestsSubtitle: "åè¯­é³è½¬åæéæç¤º",
      shareFilePaths: "åäº«æ¬å°æä»¶è·¯å¾",
      shareFilePathsSubtitle: "å¨è¯­é³ä¸ä¸æä¸­åå«æ¬å°è·¯å¾ï¼ä¸æ¨èï¼",
    },
    languageTitle: "è¯­è¨",
    languageDescription:
      "éæ©æ¨å¸æè¯­é³å©æäº¤äºä½¿ç¨çè¯­è¨ãæ­¤è®¾ç½®å°å¨æ¨çææè®¾å¤é´åæ­¥ã",
    preferredLanguage: "é¦éè¯­è¨",
    preferredLanguageSubtitle: "è¯­é³å©æååºä½¿ç¨çè¯­è¨",
    language: {
      searchPlaceholder: "æç´¢è¯­è¨...",
      title: "è¯­è¨",
      footer: ({ count }: { count: number }) => `${count} ç§å¯ç¨è¯­è¨`,
      autoDetect: "èªå¨æ£æµ",
      autoDetectSubtitle: "è®©è¯å«å¨èªè¡å³å®ï¼æ¨èï¼ã",
      customTitle: "èªå®ä¹â¦",
      customSubtitle: "è¾å¥ä¸ä¸ª BCP-47 è¯­è¨æ ç­¾ã",
      options: {
        english: "è±è¯­",
        englishUs: "è±è¯­ï¼ç¾å½ï¼",
        french: "æ³è¯­",
        spanish: "è¥¿ç­çè¯­",
      },
    },
  },

  settingsAccount: {
    // Account settings screen
    accountInformation: "è´¦æ·ä¿¡æ¯",
    status: "ç¶æ",
    statusActive: "æ´»è·",
    statusNotAuthenticated: "æªè®¤è¯",
    anonymousId: "å¿å ID",
    publicId: "å¬å± ID",
    notAvailable: "ä¸å¯ç¨",
    linkNewDevice: "æ«æäºç»´ç ä»¥é¾æ¥æ°è®¾å¤",
    linkNewDeviceSubtitle: "æ«ææ°è®¾å¤ä¸æ¾ç¤ºçäºç»´ç ",
    profile: "ä¸ªäººèµæ",
    name: "å§å",
    github: "GitHub",
    showGitHubOnProfile: "å¨ä¸ªäººèµæä¸­æ¾ç¤º",
    showProviderOnProfile: ({ provider }: { provider: string }) =>
      `å¨ä¸ªäººèµæä¸­æ¾ç¤º ${provider}`,
    tapToDisconnect: "ç¹å»æ­å¼è¿æ¥",
    server: "æå¡å¨",
    backup: "å¤ä»½",
    backupDescription:
      "æ¨çå¯é¥æ¯æ¢å¤è´¦æ·çå¯ä¸æ¹æ³ãè¯·å°å¶ä¿å­å¨å®å¨çå°æ¹ï¼æ¯å¦å¯ç ç®¡çå¨ä¸­ã",
    secretKey: "å¯é¥",
    tapToReveal: "ç¹å»æ¾ç¤º",
    tapToHide: "ç¹å»éè",
    secretKeyLabel: "å¯é¥ï¼ç¹å»å¤å¶ï¼",
    secretKeyCopied: "å¯é¥å·²å¤å¶å°åªè´´æ¿ãè¯·å°å¶ä¿å­å¨å®å¨çå°æ¹ï¼",
    secretKeyCopyFailed: "å¤å¶å¯é¥å¤±è´¥",
    privacy: "éç§",
    privacyDescription:
      "éè¿åäº«å¿åä½¿ç¨æ°æ®æ¥å¸®å©æ¹è¿åºç¨ãä¸ä¼æ¶éä¸ªäººä¿¡æ¯ã",
    analytics: "åæ",
    analyticsDisabled: "ä¸åäº«æ°æ®",
    analyticsEnabled: "åäº«å¿åä½¿ç¨æ°æ®",
    crashReports: "å´©æºæ¥å",
    crashReportsDisabled: "ä¸åäº«å´©æºæ¥å",
    crashReportsEnabled: "åäº«å´©æºæ¥å",
    dangerZone: "å±é©åºå",
    logout: "ç»åº",
    logoutSubtitle: "ç»åºå¹¶æ¸é¤æ¬å°æ°æ®",
    logoutConfirm: "æ¨ç¡®å®è¦ç»åºåï¼è¯·ç¡®ä¿æ¨å·²å¤ä»½å¯é¥ï¼",
    encryptionUpdateFailed: "æ´æ°å å¯è®¾ç½®å¤±è´¥",
    requireE2ee: "è¦æ±ç«¯å°ç«¯å å¯",
    requireE2eeDescription: "æç»å¨æ­¤è®¾å¤åå·²åæ­¥å®æ¤è¿ç¨ä¸ä½¿ç¨ææè´¦æ·è®¾ç½®åä¼è¯ã",
    requireE2eeNeedsEncryptionTitle: "è¯·åå¯ç¨å å¯",
    requireE2eeNeedsEncryptionDescription: "è¯·åä¸ºæ­¤è´¦æ·å¯ç¨ç«¯å°ç«¯å å¯ï¼ç¶ååå°å¶è®¾ä¸ºå¿éã",
    secretKeyMissing: "å¯é¥ä¸å¯ç¨ãè¯·åæ¢å¤ä½ çè´¦æ·ã",
    restoreRequiredTitle: "éè¦æ¢å¤",
    restoreRequiredBody:
      "è¯¥è´¦æ·åå«å·²å å¯çåå²è®°å½ãè¦å¨æ­¤è®¾å¤ä¸éæ°å¯ç¨å å¯ï¼è¯·åæ¢å¤ä½ çå¯é¥ãå¦æä½ ä¸¢å¤±äºå¯é¥ï¼å¯ä»¥éç½®è´¦æ·ä»¥éæ°å¼å§ï¼æ§çå å¯åå²æ æ³æ¢å¤ï¼ã",
  },

  settingsLanguage: {
    // Language settings screen
    title: "è¯­è¨",
    description: "éæ©æ¨å¸æåºç¨çé¢ä½¿ç¨çè¯­è¨ãæ­¤è®¾ç½®å°å¨æ¨çææè®¾å¤é´åæ­¥ã",
    currentLanguage: "å½åè¯­è¨",
    automatic: "èªå¨",
    automaticSubtitle: "ä»è®¾å¤è®¾ç½®ä¸­æ£æµ",
    needsRestart: "è¯­è¨å·²æ´æ¹",
    needsRestartMessage: "åºç¨éè¦éå¯ä»¥åºç¨æ°çè¯­è¨è®¾ç½®ã",
    restartNow: "ç«å³éå¯",
  },

  connectButton: {
    authenticate: "è®¤è¯ç»ç«¯",
    authenticateWithUrlPaste: "éè¿ URL ç²è´´è®¤è¯ç»ç«¯",
    pasteAuthUrl: "ç²è´´æ¥èªæ¨ç»ç«¯çè®¤è¯ URL",
  },

  updates: {
    title: "æ´æ°",
    thisAppTitle: "Happier",
    happierCliTitle: "Happier CLI",
    sections: {
      thisApp: "æ­¤åºç¨",
      thisComputer: "æ­¤çµè",
      machine: "æºå¨",
    },
    offline: "ç¦»çº¿",
    pill: {
      updates: ({ count }: { count: number }) => "æ´æ°",
      running: "æ­£å¨æ´æ°â¦",
      ready: "éå¯ä»¥æ´æ°",
      failed: "æ´æ°æªå®æ",
      required: "éè¦æ´æ°",
      completed: "å·²æ´æ°",
    },
    a11y: {
      pillAvailable: ({ count }: { count: number }) => `æ´æ°ï¼${count} ä¸ªå¯ç¨`,
      pillRunning: "æ´æ°ï¼æ­£å¨æ´æ°",
      pillReady: "æ´æ°ï¼éå¯ä»¥å®æ",
      pillFailed: "æ´æ°ï¼ææ´æ°æªå®æ",
      pillRequired: "æ´æ°ï¼éè¦æ´æ°",
      pillCompleted: "æ´æ°ï¼å·²å®æ",
      rowOn: ({ title, where }: { title: string; where: string }) => `${where} ä¸ç ${title}`,
      actionOn: ({ action, title, where }: { action: string; title: string; where: string }) => `${action} ${where} ä¸ç ${title}`,
      progress: ({ percent }: { percent: number }) => `ç¾åä¹ ${percent}`,
    },
    summary: {
      checking: "æ­£å¨æ£æ¥æ´æ°â¦",
      available: ({ count }: { count: number }) => `æ ${count} ä¸ªå¯ç¨æ´æ°`,
      updatingBatch: ({ done, total }: { done: number; total: number }) => `æ­£å¨æ´æ°ç¬¬ ${Math.min(done + 1, total)} ä¸ªï¼å± ${total} ä¸ªâ¦`,
      updating: "æ­£å¨æ´æ°â¦",
      keepWorking: "ä½ å¯ä»¥ç»§ç»­å·¥ä½ã",
      ready: "éå¯ä»¥å®æ Happier çæ´æ°",
      failedCount: ({ count }: { count: number }) => `${count} ä¸ªæ´æ°æªå®æ`,
      notCheckedYet: "å°æªæ£æ¥",
      required: "éè¦æ´æ°",
      upToDate: "å·²æ¯ææ°",
      unknown: "é¨åçæ¬æ æ³æ£æ¥",
      unchecked: "æ²¡æå·²ç¥çæ´æ°",
      uncheckedMeta: "é¨åå·¥å·å°æªæ£æ¥ã",
      offline: "é¨åæºå¨å¤äºç¦»çº¿ç¶æ",
      checkedAt: ({ time }: { time: string }) => `ä¸æ¬¡æ£æ¥ï¼${time}`,
      upToDateDescription: "Happierãå¶å½ä»¤è¡å·¥å·åä½ çä»£çé½å·²æ¯ææ°çæ¬ã",
      unknownDescription: "é¨åæ´æ°ä¿¡æ¯ä¸å¯ç¨ææ¥èªç¼å­ãè¯·æ¥çç¸å³è¡ä»¥äºè§£è¯¦æã",
      offlineDescription: "ææå¯è¿æ¥çåå®¹é½å·²æ¯ææ°ãç¦»çº¿æºå¨ä¼å¨éæ°ä¸çº¿åæ£æ¥ã",
    },
    settingsSubtitle: {
      upToDate: "å·²æ¯ææ°",
      available: ({ count }: { count: number }) => `æ ${count} ä¸ªå¯ç¨æ´æ°`,
      running: "æ­£å¨æ´æ°â¦",
      ready: "éå¯ä»¥å®ææ´æ°",
      required: "éè¦æ´æ°",
      failed: "ææ´æ°æªå®æ",
      unknown: "æ æ³æ£æ¥æææ´æ°",
      unchecked: "é¨åå·¥å·æªæ£æ¥",
      offline: "é¨åæºå¨å¤äºç¦»çº¿ç¶æ",
      checking: "æ­£å¨æ£æ¥æ´æ°â¦",
    },
    action: {
      update: "æ´æ°",
      updateAll: "å¨é¨æ´æ°",
      restart: "éå¯ä»¥æ´æ°",
      reload: "éæ°å è½½",
      storeIos: "å¨ App Store ä¸­æ´æ°",
      storeAndroid: "å¨ Google Play ä¸­æ´æ°",
      checkNow: "æ£æ¥æ´æ°",
      stopAfterThis: "å®æè¿ä¸ªååæ­¢",
      skipVersion: "è·³è¿æ­¤çæ¬",
      openUpdates: "æå¼æ´æ°",
      whatsNew: "æ°åè½",
      viewLog: "æ¥çæ¥å¿",
    },
    row: {
      versionChange: ({ from, to }: { from: string; to: string }) => `${from} â ${to}`,
      upToDateVersion: ({ version }: { version: string }) => `å·²æ¯ææ° Â· ${version}`,
      available: ({ version }: { version: string }) => `${version} å¯ç¨`,
      downloading: ({ version }: { version: string }) => `æ­£å¨ä¸è½½ ${version}`,
      downloadingUpdate: "æ­£å¨ä¸è½½æ´æ°",
      updatingTo: ({ version }: { version: string }) => `æ­£å¨æ´æ°å° ${version}â¦`,
      updating: "æ­£å¨æ´æ°â¦",
      restarting: "æ­£å¨éå¯â¦",
      restartingService: "æ­£å¨éå¯åå°æå¡â¦",
      readyVersion: ({ version }: { version: string }) => `${version} å·²åå¤å°±ç»ª`,
      ready: "æ´æ°å·²å°±ç»ª",
      webNewBuild: "Happier çæ°çæ¬å·²åå¤å°±ç»ª",
      requiredApp: "æ­¤çæ¬å·²ä¸ååæ¯æãè¯·æ´æ°ä»¥ç»§ç»­ä½¿ç¨ Happierã",
      appCheckFailed: "æ æ³æ£æ¥æ¯å¦ææ°çæ¬ã",
      appDownloadFailed: "ä¸è½½æªå®æã",
      appInstallFailed: "æ æ³å®è£æ´æ°ã",
      cachedRelease: "ç¼å­çåå¸ä¿¡æ¯ï¼æ­¤å¤ä¸ä¼å·æ°",
      cachedReleaseChannel: ({ channel }: { channel: string }) => `ç¼å­ç ${channel} åå¸ä¿¡æ¯ï¼æ­¤å¤ä¸ä¼å·æ°`,
      manualUpdateInterruptsSessions: "è¯·å¨æ­¤è®¡ç®æºä¸æ´æ°ãæå¡å¯è½åæ­¢ï¼è¿è¡ä¸­çä¼è¯å¯è½ç»æã",
      latestUnknown: "æ æ³æ£æ¥æ¯å¦ææ°çæ¬",
      rolledBack: ({ kept, target }: { kept: string; target: string }) => `${target} æªè½å¨è¿å°æºå¨ä¸å¯å¨ï¼å æ­¤ä»ä¿æ ${kept}ã`,
      installedByYou: "ç±ä½ å®è£",
      updateItYourWay: "è¯·æä½ å®è£æ¶çæ¹å¼è¿è¡æ´æ°ã",
      offline: "ç¦»çº¿æ¶æ æ³æ´æ°",
      skipped: ({ version }: { version: string }) => `å·²è·³è¿ ${version}`,
      checking: "æ­£å¨æ£æ¥â¦",
      failedGeneric: "æ´æ°æªå®æï¼è¯·éè¯ã",
      remoteUnsupported: "è¿å°æºå¨æ æ³è¿ç¨æ´æ°å¶å½ä»¤è¡å·¥å·ãè¯·å¨è¯¥æºå¨ä¸ç´æ¥æ´æ°ã",
      archiveExpandedByteLimit: "ä¸è½½çè¿è¡æ¶è¶è¿äºè§£åå¤§å°éå¶ãè¯·æ´æ° Happier åéè¯ã",
      updateNotVerified: "æ´æ°å·²è¿è¡ï¼ä½çæ¬æ²¡æååã",
      rolledBackLocal: "æ´æ°æªè½å¯å¨ï¼å æ­¤è¿å°çµèå·²æ¢å¤å°ä¹åççæ¬ã",
      smokeFailed: "æ°çæ¬æ æ³å¨è¿å°çµèä¸è¿è¡ï¼å æ­¤æ²¡æä»»ä½æ´æ¹ã",
      waitingReconnect: "å·²å®è£ï¼æ­£å¨ç­å¾è¿å°æºå¨éæ°è¿æ¥",
      couldNotStart: ({ message }: { message: string }) => `æ æ³å¼å§æ´æ°ï¼${message}`,
      restartsService: 'ä¼éå¯åå°æå¡ï¼ä¼è¯å°éæ°è¿æ¥ã',
      alreadyCurrent: 'å·²æ¯ææ°çæ¬',
      anotherUpdateRunning: 'è¿å°æºå¨ä¸æ­£å¨è¿è¡å¦ä¸ä¸ªæ´æ°ãå®æåè¯·éè¯ã',
      outcomeUnknown: 'æ æ³ç¡®è®¤æ´æ°å·²å¼å§ãè¯·éè¯ä»¥æ£æ¥ã',
      othersUpToDate: ({ count }: { count: number }) => `å¦æ ${count} é¡¹å·²æ¯ææ°`,
      waitingOffline: ({ count }: { count: number }) => `${count} ä¸ªæ´æ°æ­£å¨ç­å¾å¶éæ°ä¸çº¿`,
    },
    footer: "æ´æ°ä¼å¨æ¯å°æºå¨ä¸åå«å®è£ãå½ä»¤è¡å·¥å·æ´æ°åï¼Happier ä¼éå¯è¯¥æºå¨çåå°æå¡ã",
    tray: {
      available: ({ count }: { count: number }) => `æå¯ç¨æ´æ° (${count})â¦`,
      running: "æ­£å¨æ´æ°â¦",
      ready: "éå¯ä»¥æ´æ° Happier",
      required: "éè¦æ´æ°â¦",
      failed: "ææ´æ°æªå®æâ¦",
    },
  },

  changelog: {
    // Used by the changelog screen
    version: ({ version }: { version: number }) => `çæ¬ ${version}`,
    noEntriesAvailable: "æ²¡æå¯ç¨çæ´æ°æ¥å¿æ¡ç®ã",
  },

  releaseNotes: {
    viewFullChangelog: "æ¥çå®æ´åè¡è¯´æ",
    mediaUnavailable: "åªä½ä¸å¯ç¨",
    storyDeck: {
      dragToDismiss: "æå¨å³é­",
      letsGo: "å¼å§å§ï¼",
      slideAnnouncement: ({ title, current, total }: { title: string; current: number; total: number }) => `${title} - ${current} / ${total}`,
    },
    defaultTitle: "æ°åè½",
    onboardingShowcase: {
                "title": "æ¬¢è¿ä½¿ç¨ Happier",
                "subtitle": "ä½ ç AI ä»£çï¼è¦çæ¯ä¸ä¸ªå·¥ä½åºæ¯ã",
                "cards": {
                    "welcome": {
                        "title": "æ¬¢è¿ä½¿ç¨ Happier",
                        "everywhereTitle": "ä½ ç AI ä»£çï¼è¦çæ¯ä¸ä¸ªå·¥ä½åºæ¯",
                        "everywhereBody": "Claude CodeãCodexãOpenCodeãPiï¼ä»¥åæ´å¤ï¼ææºãå¹³æ¿ãæµè§å¨ææ¡é¢ç«¯é½è½ä½¿ç¨ã",
                        "cockpitTitle": "ä½ çç§»å¨ cockpit",
                        "cockpitBody": "èå¤©ãæä»¶ãGitãç¼è¾å¨ãç»ç«¯ãæå»ºå¹¶åå¸ä¸ä¸ä¸ªé¡¹ç®æéçä¸åï¼é½å¨æå°ã",
                        "existingTitle": "å·²æä¼è¯ï¼å·²ç»å¨é£é",
                        "existingBody": "ä»»ä½å¨ä½ æºå¨ä¸è¿è¡ç ClaudeãCodex æ OpenCode ä¼è¯ï¼é½å¯ä»¥å¨ Happier ä¸­å®æ¶æå¼ã",
                        "voiceTitle": "å¯ä»¥ä¸èµ·å¤´èé£æ´çè¯­é³å©æ",
                        "voiceBody": "è¯¢é®ä»£çæ­£å¨åä»ä¹ï¼æ¹åæéè¯·æ±ï¼å¹¶åéæ¶æ¯ãå¨ç¨åæå¨ã",
                        "reviewTitle": "å®¡æ¥ diff å¹¶çä¸è¯è®º",
                        "reviewBody": "å¨æä»¶æ diff çå·ä½è¡ä¸åæ è®°ï¼éæ©è¦åéçå¤æ³¨ï¼å¹¶ç´æ¥äº¤ç»ä»£çã",
                        "subagentsTitle": "è·¨ provider ç subagents",
                        "subagentsBody": "ä» Claude ä¼è¯å¯å¨ Codex subagentsãæå·¥ä½æç»å¤ä¸ªä»£çãè®©æ¶æ¯å¨ä¼è¯ä¹é´æµè½¬ã",
                        "tuisTitle": "ä½¿ç¨ä½ åæ¬¢ç TUI",
                        "tuisBody": "å¨åçç»ç«¯ UI ä¸­è¿è¡ Claude CodeãCodex æ OpenCodeãHappier ä¼æè·å®ï¼å¹¶åæ­¥å°æ¯å°è®¾å¤ã",
                        "inboxTitle": "ä¸ä¸ª inboxãææä¼è¯ã",
                        "inboxBody": "ææå¾æ¹åäºé¡¹ãæéè¯·æ±åå¾å®¡ä¼è¯ï¼è·¨æææºå¨éä¸­å¨ä¸ä¸ªå°æ¹ã",
                        "mcpTitle": "ä¸ä¸ª MCP éç½®ãææ providerã",
                        "mcpBody": "MCP æå¡å¨åªéå®ä¹ä¸æ¬¡ãå®ä»¬å¯ç¨äºææ backendï¼åæ¬ä¸åçæ¯æ MCP ç providerã",
                        "controlTitle": "æéãsteerãforkãrollback",
                        "controlBody": "ä»£çå¿ç¢æ¶åæéæ¶æ¯ãSteer æ­£å¨è¿è¡ç turnãä»ä»»ææ¶æ¯ forkãéè¦æ¶åæ»ã",
                        "automationsTitle": "èªå¨å",
                        "automationsBody": "å®æè°åº¦ä»£çä¼è¯ï¼ç¨äºçæ§ PRãæ£æ¥ issueï¼ææåºå®é¢çè¿è¡ä»»ä½ä»»å¡ã",
                        "accountsTitle": "å¤è´¦å·ä¸éé¢è¿½è¸ª",
                        "accountsBody": "è¿æ¥å¤ä¸ª Claude æ OpenAI è´¦å·ï¼ä¸ªäººãå·¥ä½ãå¢éãç´æ¥å¨åºç¨ä¸­çæ§æ¯ä¸ªè´¦å·çä½¿ç¨éã",
                        "promptsTitle": "Promptsãskills å profiles",
                        "promptsBody": "å¯å¤ç¨ç promptsãskill bundles å backend profilesï¼å¨æ¯ä¸ªä¼è¯ä¸è®¾å¤ä¹é´åæ­¥ã",
                        "privacyTitle": "å¼æºãç«¯å°ç«¯å å¯ãå¯èªæç®¡ã",
                        "privacyBody": "ä½ çä¼è¯ä¿æç§å¯ãæºä»£ç å¼æ¾ãä¸ä¸ªå½ä»¤å³å¯èªæç®¡ã",
                        "petsTitle": "è®¤è¯ Pets",
                        "petsBody": "é¿æ¶é´ä¼è¯éçå°ä¼ä¼´ãæç¨åï¼ä¹è®¸ãå¯ç±åï¼å½ç¶ã"
                    },
                    "anywhere": {
                        "title": "éæ¶å¼å§ãå°å¤ç»§ç»­ã",
                        "wideTitle": "éæ¶å¼å§ã\nå°å¤ç»§ç»­ã",
                        "body": "ä»ä»»ä½å°æ¹å¯å¨ä¼è¯ãéè¿ææºãæµè§å¨ææ¡é¢ç«¯å®æ¶è·è¿ãåéæ¶æ¯å¹¶æ¹åæéã",
                        "alt": "è·¨è®¾å¤ä»£çä¼è¯çæ½è±¡å ä½å¾ã"
                    },
                    "terminalTuis": {
                        "title": "ä½ åæ¬¢ç»ç«¯ï¼æä»¬ä¹æ¯ï¼",
                        "wideTitle": "ä½ åæ¬¢ç»ç«¯ï¼\næä»¬ä¹æ¯ï¼",
                        "body": "å¨åçç»ç«¯ UI ä¸­è¿è¡ Claude CodeãCodex æ OpenCodeãéè¿ææºè·è¿ãåéæ¶æ¯å¹¶æ¹åæéã",
                        "alt": "ç»ç«¯ TUI åæ­¥çæ½è±¡å ä½å¾ã"
                    },
                    "cockpit": {
                        "title": "ä½ éè¦çä¸åãä¸ç¹å³è¾¾ã",
                        "wideTitle": "ä½ éè¦çä¸åã\nä¸ç¹å³è¾¾",
                        "body": "èå¤©ãæä»¶ãGitãç¼è¾å¨ãç»ç«¯ãåä»£çäºå¨ï¼æµè§å¹¶ç¼è¾æä»¶ï¼å®¡æ¥ diffï¼ç®¡ç Git åæ¯ï¼æå¼ PRï¼å¹¶æå¼å®æ¶ç»ç«¯ã",
                        "alt": "ç§»å¨ cockpit çæ½è±¡å ä½å¾ã"
                    },
                    "existingSessions": {
                        "title": "å·²æ ClaudeãCodexãOpenCode ä¼è¯ï¼å·²ç»å¨é£éã",
                        "body": "æµè§ä»»ä½ ClaudeãCodex æ OpenCode ä¼è¯ï¼æ è®ºå½åæ¯å¦è¿è¡ã",
                        "alt": "å·²æ provider ä¼è¯çæ½è±¡å ä½å¾ã"
                    },
                    "voiceAssistant": {
                        "title": "ä¸ä¸ªå¯ä»¥äº¤è°çåäº",
                        "wideTitle": "è¯­é³å©æï¼ä¸ä¸ªå¯ä»¥äº¤è°çåäº",
                        "body": "è¯­é³å©æä¼çæ§æææ­£å¨è¿è¡çä¼è¯ãä¸èµ·å¤´èé£æ´ä¸ä¸æ­¥ä¿®æ¹ãæ¹åæéï¼è¿ææ´å¤ï¼å¨ç¨åæå¨ã",
                        "alt": "è¯­é³å©æçæ½è±¡å ä½å¾ã"
                    },
                    "reviewComments": {
                        "title": "å®¡æ¥ä»£ç å¹¶çä¸è¯è®º",
                        "body": "æµè§ä»£ççä¿®æ¹å diffãæ è®°ä½ æ³å¤ççç²¾ç¡®è¡ãæå®ä»¬åéç»å½åä¼è¯ä¸­çä»£çï¼æåéå°ä¸ä¸ªæ°ä¼è¯ã",
                        "alt": "å®¡æ¥è¯è®ºçæ½è±¡å ä½å¾ã"
                    },
                    "subagents": {
                        "title": "ä¸ä¸ªä¼è¯ï¼å¤ provider subagents",
                        "body": "å¨ä»»ä½ä¼è¯ä¸­å¯å¨ CodexãClaude æå¶ä» subagentsãå©ç¨æ¯ä¸ä¸ªçä¼å¿ï¼è®©å®ä»¬ä¸èµ·å¨åä¸ä¸ªä¼è¯ä¸­å·¥ä½ã",
                        "alt": "è·¨ provider subagents çæ½è±¡å ä½å¾ã"
                    },
                    "inbox": {
                        "title": "åä¹ä¸ä¼ä¸¢å¤±ä¸ä¸æ",
                        "body": "åæ¶è¿è¡ 10 ä¸ªä¼è¯ï¼ä¸ç¥éåªééè¦ä½ å³æ³¨ï¼Inbox ä¼æ¾ç¤ºææä¼è¯åæºå¨ä¸çå¨é¨æ´»å¨ã",
                        "alt": "å¨å± inbox çæ½è±¡å ä½å¾ã"
                    },
                    "mcp": {
                        "title": "ä¸ä¸ªéç½®ãææ providerã",
                        "wideTitle": "ä¸ä¸ªéç½®ã\nææ providerã",
                        "body": "å¨ Happier ä¸­å®ä¹ä¸æ¬¡ MCPï¼å®ä»¬å³å¯è·¨ææ backend å·¥ä½ï¼çè³åæ¬ä¸åçæ¯æ MCP ç backendãç®¡ç skillsãprompts ç­ç­ï¼",
                        "alt": "å±äº« MCP éç½®çæ½è±¡å ä½å¾ã"
                    },
                    "queue": {
                        "title": "æéãsteerãforkãrollback",
                        "body": "ä»£çå¿ç¢æ¶åæéæ¶æ¯ãSteer æ­£å¨è¿è¡çä¼è¯ãä»ä»»ææ¶æ¯ forkãæåµä¸å¯¹å°± rollbackã",
                        "alt": "ä¼è¯æ§å¶å·¥å·çæ½è±¡å ä½å¾ã"
                    },
                    "automations": {
                        "title": "ä½ çä»£çï¼æè®¡åè¿è¡",
                        "body": "è°åº¦å¨ææ§ä¼è¯æ¥çæ§ pull requestãæ£æ¥ issueï¼æå®æè¿è¡ä»»ä½ä»»å¡ã",
                        "alt": "è®¡åä»£çèªå¨åçæ½è±¡å ä½å¾ã"
                    },
                    "accounts": {
                        "title": "å¤è´¦å·ä¸éé¢è¿½è¸ª",
                        "body": "è¿æ¥å¤ä¸ª OpenAI æ Claude è´¦å·ãç´æ¥å¨åºç¨ä¸­çæ§æ¯ä¸ªè´¦å·çä½¿ç¨éåéé¢ã",
                        "alt": "å·²è¿æ¥è´¦å·ä¸éé¢çæ½è±¡å ä½å¾ã"
                    },
                    "privacy": {
                        "title": "å¼æºãç«¯å°ç«¯å å¯ã",
                        "wideTitle": "å¼æºã\nç«¯å°ç«¯å å¯ã",
                        "body": "ä½ çä»£ç ãprompts åä¼è¯åå®¹ä¼å¨è®¾å¤ä¸å å¯ï¼ç¶åæå°è¾¾ä»»ä½æå¡å¨ãPrivate by design. Open by default.",
                        "alt": "éç§ä¸èªæç®¡çæ½è±¡å ä½å¾ã"
                    },
                    "pets": {
                        "title": "å«åä¸ä¸ªäººç¬äºãè®¤è¯ Petsã",
                        "wideTitle": "å«åä¸ä¸ªäººç¬äºã\nè®¤è¯ Petsã",
                        "body": "ä¸ä¸ªå°ä¼ä¼´ï¼å¸®å©ä½ å¨å¤ä¸ªä¼è¯ä¹é´ä¿æèå¥ãæç¨åï¼ä¹è®¸ãå¯ç±åï¼å½ç¶ã",
                        "alt": "Pets çæ½è±¡å ä½å¾ã"
                    }
                }
            },
  },

  terminal: {
    // Used by terminal connection screens
    webBrowserRequired: "éè¦ Web æµè§å¨",
    webBrowserRequiredDescription:
      "åºäºå®å¨åå ï¼ç»ç«¯è¿æ¥é¾æ¥åªè½å¨ Web æµè§å¨ä¸­æå¼ãè¯·ä½¿ç¨äºç»´ç æ«æå¨æå¨è®¡ç®æºä¸æå¼æ­¤é¾æ¥ã",
    processingConnection: "æ­£å¨å¤çè¿æ¥...",
    invalidConnectionLink: "æ æçè¿æ¥é¾æ¥",
    invalidConnectionLinkDescription: "è¿æ¥é¾æ¥ç¼ºå¤±ææ æãè¯·æ£æ¥ URL å¹¶éè¯ã",
    connectTerminal: "è¿æ¥ç»ç«¯",
    terminalRequestDescription:
      "æç»ç«¯æ­£å¨è¯·æ±è¿æ¥å°æ¨ç Happier Coder è´¦æ·ãè¿å°åè®¸ç»ç«¯å®å¨å°åéåæ¥æ¶æ¶æ¯ã",
    connectionDetails: "è¿æ¥è¯¦æ",
    publicKey: "å¬é¥",
    encryption: "å å¯",
    endToEndEncrypted: "ç«¯å°ç«¯å å¯",
    acceptConnection: "æ¥åè¿æ¥",
    connecting: "è¿æ¥ä¸­...",
    reject: "æç»",
    security: "å®å¨",
    securityFooter:
      "æ­¤è¿æ¥é¾æ¥å¨æ¨çæµè§å¨ä¸­å®å¨å¤çï¼ä»æªåéå°ä»»ä½æå¡å¨ãæ¨çç§äººæ°æ®å°ä¿æå®å¨ï¼åªææ¨è½è§£å¯æ¶æ¯ã",
    securityFooterDevice:
      "æ­¤è¿æ¥å¨æ¨çè®¾å¤ä¸å®å¨å¤çï¼ä»æªåéå°ä»»ä½æå¡å¨ãæ¨çç§äººæ°æ®å°ä¿æå®å¨ï¼åªææ¨è½è§£å¯æ¶æ¯ã",
    clientSideProcessing: "å®¢æ·ç«¯å¤ç",
    linkProcessedLocally: "é¾æ¥å¨æµè§å¨ä¸­æ¬å°å¤ç",
    linkProcessedOnDevice: "é¾æ¥å¨è®¾å¤ä¸æ¬å°å¤ç",
    switchServerToConnectTerminal: ({ serverUrl }: { serverUrl: string }) =>
      `æ­¤è¿æ¥å¯¹åº ${serverUrl}ãæ¯å¦åæ¢æå¡å¨å¹¶ç»§ç»­ï¼`,
  },

  terminalEmbedded: {
    dockMenuA11y: "åé ç»ç«¯",
    settings: {
      locationTitle: "åµå¥å¼ç»ç«¯ä½ç½®",
    },
    quickKeys: {
      esc: "ESC",
      tab: "TAB",
      ctrlC: "Ctrl + C",
      ctrlD: "Ctrl + D",
      enter: "åè½¦",
    },
    location: {
      sidebar: "ä¾§è¾¹æ ",
      details: "è¯¦æé¢æ¿",
      bottom: "åºé¨é¢æ¿",
    },
    errors: {
      missingMachineTarget: "æ­¤ä¼è¯ç¼ºå°æºå¨ç®æ ã",
      rpcTargetUnavailable: "æ­¤æºå¨ç RPC ä¸å¯ç¨ã",
      machineUnreachable: "æ æ³è¿æ¥å°æºå¨ã",
      disabled: "å®æ¤è¿ç¨éç½®å·²ç¦ç¨ç»ç«¯æ¯æãè¯·å¯ç¨åéå¯å®æ¤è¿ç¨ã",
      notFound: "æªæ¾å°ç»ç«¯ä¼è¯ãè¯·å°è¯éå¯ã",
      cwdDenied: "å®æ¤è¿ç¨æ²¡ææéä½¿ç¨æ­¤å·¥ä½ç®å½ã",
      spawnFailed: "æ æ³å¯å¨ç»ç«¯è¿ç¨ã",
      invalidRequest: "æ æçç»ç«¯è¯·æ±ã",
      busy: "ç»ç«¯æ­£å¿ãè¯·éè¯ã",
    },
  },

  modals: {
    // Used across connect flows and settings
    authenticateTerminal: "è®¤è¯ç»ç«¯",
    pasteUrlFromTerminal: "ç²è´´æ¥èªæ¨ç»ç«¯çè®¤è¯ URL",
    deviceLinkedSuccessfully: "è®¾å¤é¾æ¥æå",
    terminalConnectedSuccessfully: "ç»ç«¯è¿æ¥æå",
    terminalAlreadyConnected: "è¿æ¥å·²ä½¿ç¨",
    terminalConnectionAlreadyUsedDescription: "æ­¤è¿æ¥é¾æ¥å·²è¢«å¦ä¸å°è®¾å¤ä½¿ç¨ãè¦å°å¤ä¸ªè®¾å¤è¿æ¥å°åä¸ç»ç«¯ï¼è¯·å¨ææè®¾å¤ä¸éåºç»å½å¹¶ç»å½åä¸è´¦æ·ã",
    authRequestExpired: "è¿æ¥å·²è¿æ",
    authRequestExpiredDescription: "æ­¤è¿æ¥é¾æ¥å·²è¿æãè¯·ä»æ¨çç»ç«¯çææ°é¾æ¥ã",
    pleaseSignInFirst: "è¯·åç»å½ï¼æåå»ºè´¦æ·ï¼ã",
    invalidAuthUrl: "æ æçè®¤è¯ URL",
    microphoneAccessRequiredTitle: "éè¦éº¦åé£æé",
    microphoneAccessRequiredRequestPermission:
      "Happier éè¦è®¿é®ä½ çéº¦åé£ç¨äºè¯­é³èå¤©ãåºç°æç¤ºæ¶è¯·æäºæéã",
    microphoneAccessRequiredEnableInSettings:
      "Happier éè¦è®¿é®ä½ çéº¦åé£ç¨äºè¯­é³èå¤©ãè¯·å¨è®¾å¤è®¾ç½®ä¸­å¯ç¨éº¦åé£æéã",
    microphoneAccessRequiredBrowserInstructions:
      "è¯·å¨æµè§å¨è®¾ç½®ä¸­åè®¸éº¦åé£è®¿é®ãä½ å¯è½éè¦ç¹å»å°åæ ä¸­çéå½¢å¾æ ï¼å¹¶ä¸ºæ­¤ç½ç«å¯ç¨éº¦åé£æéã",
    openSettings: "æå¼è®¾ç½®",
    developerMode: "å¼åèæ¨¡å¼",
    developerModeEnabled: "å¼åèæ¨¡å¼å·²å¯ç¨",
    developerModeDisabled: "å¼åèæ¨¡å¼å·²ç¦ç¨",
    disconnectGithub: "æ­å¼ GitHub è¿æ¥",
    disconnectGithubConfirm:
      "æ­å¼åå°åç¨å¥½ååè½ååºäºå¥½åçå±äº«ï¼ç´å°ä½ éæ°è¿æ¥ã",
    disconnectService: ({ service }: { service: string }) =>
      `æ­å¼ ${service} è¿æ¥`,
    disconnectServiceConfirm: ({ service }: { service: string }) =>
      `æ¨ç¡®å®è¦æ­å¼ ${service} ä¸æ¨è´¦æ·çè¿æ¥åï¼`,
    disconnect: "æ­å¼è¿æ¥",
    failedToConnectTerminal: "è¿æ¥ç»ç«¯å¤±è´¥",
    cameraPermissionsRequiredToConnectTerminal: "è¿æ¥ç»ç«¯éè¦ç¸æºæé",
    failedToLinkDevice: "é¾æ¥è®¾å¤å¤±è´¥",
    deviceLinkRequestNotFound: "æ­¤ä¸­ç»§ä¸æ²¡æå¾å¤ççè®¾å¤å³èè¯·æ±ãè¯·ç¡®è®¤ä¸¤å°è®¾å¤ä½¿ç¨åä¸ä¸ªä¸­ç»§ï¼ç¶åçææ°çäºç»´ç ã",
    cameraPermissionsRequiredToScanQr: "æ«æäºç»´ç éè¦ç¸æºæé",
    qrScannerUnavailable: "æ æ³æå¼äºç»´ç æ«æå¨ãè¯·éè¯ææå¨è¾å¥ URLã",
  },

  navigation: {
    // Navigation titles and screen headers
    connectTerminal: "è¿æ¥ç»ç«¯",
    linkNewDevice: "é¾æ¥æ°è®¾å¤",
    restoreWithSecretKey: "éè¿å¯é¥æ¢å¤",
    whatsNew: "æ´æ°æ¥å¿",
    friends: "å¥½å",
    automations: "èªå¨å",
    automation: "èªå¨å",
    newAutomation: "æ°å»ºèªå¨å",
    sourceControl: "çæ¬æ§å¶",
    developerTools: "å¼åèå·¥å·",
    listComponentsDemo: "åè¡¨ç»ä»¶æ¼ç¤º",
    typography: "å­ä½æç",
    colors: "é¢è²",
    toolViewsDemo: "å·¥å·è§å¾æ¼ç¤º",
    maskedProgress: "é®ç½©è¿åº¦",
    shimmerViewDemo: "å¾®åæææ¼ç¤º",
    multiTextInput: "å¤è¡ææ¬è¾å¥",
    connectClaude: "è¿æ¥ Claude",
    zenNewTask: "æ°å»ºä»»å¡",
    zenTaskDetails: "ä»»å¡è¯¦æ",
  },

  welcome: {
    // Main welcome screen for unauthenticated users
    title: "Codex å Claude Code ç§»å¨å®¢æ·ç«¯",
    subtitle: "é»è®¤å¯ç¨ç«¯å°ç«¯å å¯ï¼å¹¶å¯å¨å¶ä»è®¾å¤ä¸æ¢å¤æ¨çè´¦æ·ã",
    createAccount: "åå»ºè´¦æ·",
    chooseEncryptionTitle: "éæ©å å¯æ¹å¼",
    chooseEncryptionBody: "æ­¤æå¡å¨æ¯æå å¯ä¸ä¸å å¯è´¦æ·ãè¯·éæ©ä½ å¸æå¦ä½å­å¨è´¦æ·æ°æ®ã",
    chooseEncryptionEncrypted: "ç»§ç»­ä½¿ç¨ç«¯å°ç«¯å å¯",
    chooseEncryptionPlain: "ç»§ç»­ä¸å å¯",
    signUpWithProvider: ({ provider }: { provider: string }) =>
      `ä½¿ç¨ ${provider} ç»§ç»­`,
    signInWithCertificate: "ä½¿ç¨è¯ä¹¦ç»å½",
    linkOrRestoreAccount: "é¾æ¥ææ¢å¤è´¦æ·",
    loginWithMobileApp: "ä½¿ç¨ç§»å¨åºç¨ç»å½",
    serverUnavailableTitle: "æ æ³è¿æ¥å° Relay",
    serverUnavailableBody: ({ serverUrl }: { serverUrl: string }) =>
      `æ æ³è¿æ¥å° ${serverUrl}ãè¯·éè¯æéæ©å¶ä» Relay ä»¥ç»§ç»­ã`,
    serverIncompatibleTitle: "Relay ä¸åæ¯æ",
    serverIncompatibleBody: ({ serverUrl }: { serverUrl: string }) =>
      `${serverUrl} è¿åäºæå¤çååºãè¯·æ´æ°è¯¥ Relay æéæ©å¶ä» Relay ä»¥ç»§ç»­ã`,

    // Unified onboarding redesign â BrandPanel (left pane / mobile hero)
    brandTaglineLine1: "éå¤å¼å§ã",
    brandTaglineLine2: "å¤å¤ç»§ç»­ã",
    brandSubTagline: "ä¸ºæ¯ä¸ä½ç¼ç ä»£çæé çæ§å¶ä¸­å¿ â è¦çä½ æ¥æçæ¯ä¸å°è®¾å¤ã",
    brandTrustStrip: "ç«¯å°ç«¯å å¯ Â· å¼æº Â· å¯èªæç®¡",
    providerMarkRowAccessibilityLabel: "æ¯æç AI ç¼ç ä»£ç",

    // Unified onboarding redesign â welcome decision (right pane)
    welcomeQuestionTitle: "æ¬¢è¿ã",
    welcomeQuestionSubtitle: "ç¬¬ä¸æ¬¡ä½¿ç¨?",
    welcomeQuestionBody: "Happier æ¯ä½ ç AI ç¼ç ä»£çæ§å¶ä¸­å¿ãæ éçµå­é®ä»¶ãä½ çè´¦æ·æ¯ä¸æå¨æ¬è®¾å¤ä¸çæçç§é¥ã",

    welcomePrimaryButton: "ç¬¬ä¸æ¬¡ä½¿ç¨ â å¼å§å§",
    welcomePrimarySubtitle: "ä¸æ¬¡ç¹å»ãæ éè¡¨åãä½ çå¯é¥å°±å¨è¿éã",

    welcomeSecondaryButton: "ç»å½ â æå·²å¨ä½¿ç¨ Happier",
    welcomeSecondarySubtitle: "æ«æäºç»´ç ï¼æè¾å¥ä½ çå¯é¥",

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
    welcomeReturningTitle1: "æ¬¢è¿åæ¥ã",
    welcomeReturningTitle2: "å¾é«å´è§å°ä½ ã",
    welcomeReturningTitle3: "å¾é«å´ä½ æ¥äºã",
    welcomeReturningTitle4: "æ¬¢è¿åå®¶ã",
    welcomeReturningSubtitle1: "ç»§ç»­ä¸æ¬¡çå·¥ä½å§ã",
    welcomeReturningSubtitle2: "åå¤å¥½å¼å§äºå?",
    welcomeReturningSubtitle3: "ä»å¤©æä»¬åç¹ä»ä¹?",

    // Returning-user buttons. For returning users we invert the visual
    // hierarchy: Login becomes the filled primary action (probability of
    // intent is high), Start fresh becomes the bordered secondary action.
    // "I already use Happier" is dropped from the login button title for
    // returning users because â they obviously do already use Happier.
    welcomeReturningLoginButton: "ç»å½ â ç»§ç»­ä¸æ¬¡çå·¥ä½",
    welcomeReturningStartFreshButton: "éæ°å¼å§ â åå»ºä¸ä¸ªæ°è´¦æ·",
    welcomeReturningStartFreshSubtitle: "å¨æ¬è®¾å¤ä¸çæä¸ææ°å¯é¥ã",

    // Welcome step footer links
    welcomeFooterRelay: "èªæç®¡?",
    welcomeFooterRelayAction: "ä½¿ç¨èªå·±ç Relay",
    // Shown in place of welcomeFooterRelay when the active server is a
    // custom (non-Happier-Cloud) relay. The action below the label is the
    // relay's host (optionally with :port) followed by a small pencil
    // icon so the user can tap to edit. Long hostnames are truncated with
    // a tail-ellipsis to avoid colliding with the right-side Docs group.
    welcomeFooterRelayActiveLabel: "ä½ ç Relay:",
    welcomeFooterRelayEditAccessibility: "æ´æ¹ Relay",
    welcomeFooterDocs: "éè¦å¸®å©?",
    welcomeFooterDocsAction: "ææ¡£",
    welcomeFooterGithubLabel: "GitHub ä»åº",
    welcomeFooterDiscordLabel: "Discord ç¤¾åº",

    // Mobile brand hero CTA
    brandHeroGetStarted: "å¼å§",
  },

      sessionGettingStarted: {

          title: {

              connectMachine: 'è®¾ç½®è¿å°çµè',

              startDaemon: 'éæ°è¿æ¥è¿å°çµè',

              createSession: 'åå»ºä¼è¯',

              selectSession: 'éæ©ä¼è¯',

              loading: 'å è½½ä¸­â¦',

          },
        cliFollowUpTitle: 'ç»ç«¯å¤ç¨è·¯å¾ï¼å¯éï¼',
        manualDisclosure: {
            show: 'æ¾ç¤ºæå¨ç»ç«¯æ­¥éª¤',
            hide: 'éèæå¨ç»ç«¯æ­¥éª¤',
        },

          subtitle: {

              connectMachine: ({ targetLabel }: { targetLabel: string }) =>

                  `Use the desktop setup flow to connect this computer to ${targetLabel}. Open the manual steps only if you prefer the terminal path.`,

              startDaemon: ({ targetLabel }: { targetLabel: string }) =>

                  `Use the desktop setup flow to reconnect the background service for ${targetLabel}. Open the manual steps only if you are already on that computer.`,
              connectMachineElsewhere: ({ targetLabel }: { targetLabel: string }) => `å¨ä½ æ³è¿æ¥å° ${targetLabel} ççµèä¸æå¼ Happierï¼æå¨é£å°çµèä¸è¿è¡ä¸é¢çç»ç«¯æ­¥éª¤ã`,
              startDaemonElsewhere: ({ targetLabel }: { targetLabel: string }) => `å¨é£å°çµèä¸æå¼ Happierï¼å°å®çåå°æå¡éæ°è¿æ¥å° ${targetLabel}ï¼æå¨é£å°çµèä¸è¿è¡ä¸é¢çç»ç«¯æ­¥éª¤ã`,

              createSession: 'ä½¿ç¨ + æé®æä»ç»ç«¯å¯å¨ä¸ä¸ªæ°ä¼è¯ã',

              selectSession: 'ä»ä¾§è¾¹æ éæ©ä¸ä¸ªä¼è¯å¹¶å¨è¿éæ¥çã',

              loading: 'æ­£å¨è·åä½ çæºå¨åä¼è¯â¦',

          },

          steps: {

              openSetup: {

                  title: 'ä½¿ç¨æ¡é¢è®¾ç½®æµç¨',

                  description: 'è¿æ¯æ¨èè·¯å¾ãå®ä¼éç½® Relayãå®è£åå°æå¡ï¼å¹¶å°å¶ä½è®¾ç½®çå¨åºç¨ä¸­å®æã',

              },

              startDaemonOpenSetup: {

                  description: 'å¨éåå°ç»ç«¯å½ä»¤ä¹åï¼è¯·åä½¿ç¨æ¡é¢è®¾ç½®æµç¨éæ°è¿æ¥æä¿®å¤è¿å°çµèä¸çåå°æå¡ã',

              },

              installCli: {

                  title: 'å®è£ CLI',

                  description: 'å¨ä½ è¦è¿æ¥çæºå¨ä¸è¿è¡ä¸æ¬¡å³å¯ã',

                  copyLabel: 'å®è£å½ä»¤',

              },

              serverSetup: {

                  title: 'è®¾ç½®å½å Relay',

                  description: 'åªéæ§è¡ä¸æ¬¡ï¼è¿æ ·åç»­å½ä»¤å°±ä¼æåæ­£ç¡®ç Relayã',

                  copyLabel: 'Relay è®¾ç½®',

              },

              authLogin: {

                  title: 'ç»å½',

                  description: 'è¿ä¼è¾åºä¸ä¸ªäºç»´ç æé¾æ¥ï¼ç¨äºå°ä½ çç»ç«¯è¿æ¥å°è´¦å·ã',

                  copyLabel: 'è®¤è¯ç»å½',

              },

              daemonInstall: {

                  title: 'å®è£åå°æå¡ï¼æ¨èï¼',

                  description: 'è®© Happier å¨åå°ä¿æå°±ç»ªï¼ä»¥ä¾¿è¿ç¨å¯å¨ã',

                  copyLabel: 'å®æ¤è¿ç¨å®è£',

              },

              startDaemonInstall: {

                  description: 'å®è£ä¸ä¸ªå§ç»è¿è¡çç¨æ·æå¡å¹¶å¯å¨å®ã',

              },

              daemonStart: {

                  title: 'å¯å¨ä¸æ¬¡åå°æå¡',

                  description: 'å¦æä½ åªéè¦å®ç°å¨è¿è¡ï¼è¯·ä½¿ç¨è¿ä¸ªã',

                  copyLabel: 'å®æ¤è¿ç¨å¯å¨',

              },

              createSession: {

                  title: 'åå»ºä¼è¯',

                  description: 'ä½¿ç¨åºç¨ä¸­ç + æé®ï¼æå¨ç»ç«¯ä¸­è¿è¡ä»¥ä¸å½ä»¤ä¹ä¸ã',

                  copyLabel: 'åå»ºä¼è¯',

              },

              startSession: {

                  title: 'ä»ä½ ççµèå¯å¨ä¼è¯',

                  description: 'æèä½¿ç¨åºç¨ä¸­ç + æé®ã',

                  copyLabel: 'å¯å¨ä¼è¯',

              },

          },

      },


    setupSurface: {
        acquisitionResolvingReleaseStatus: "æ­£å¨æ¥æ¾ Happier å½ä»¤è¡çæ¬ã",
        acquisitionDownloadingStatus: "æ­£å¨ä¸è½½ Happier å½ä»¤è¡ã",
        acquisitionVerifyingStatus: "æ­£å¨éªè¯ä¸è½½åå®¹ã",
        acquisitionUnpackingStatus: "æ­£å¨è§£å Happier å½ä»¤è¡ã",
        acquisitionInstallingStatus: "æ­£å¨å®è£ Happier å½ä»¤è¡ã",
        acquisitionFinalizingStatus: "æ­£å¨å®æå½ä»¤è¡å®è£ã",
        acquisitionCheckingCliStatus: "æ­£å¨æ£æ¥ Happier å½ä»¤è¡ã",
        acquisitionCheckingDaemonStatus: "æ­£å¨æ£æ¥åå°æå¡ã",
        acquisitionReleaseFailed: "Happier æªè½æ¾å°å½ä»¤è¡çæ¬ãè¯·éè¯ã",
        acquisitionDownloadFailed: "å½ä»¤è¡ä¸è½½æªå®æãè¯·éè¯ã",
        acquisitionVerificationFailed: "Happier æªè½éªè¯ä¸è½½åå®¹ãè¯·éè¯ã",
        acquisitionInstallFailed: "å½ä»¤è¡å®è£æªå®æãè¯·éè¯ã",
        acquisitionDownloadBytes: ({ received }: { received: string }) => `å·²ä¸è½½ ${received}`,
        acquisitionDownloadBytesTotal: ({ received, total }: { received: string; total: string }) => `å·²ä¸è½½ ${received}ï¼å± ${total}`,
    checkingTitle: 'æ­£å¨æ£æ¥è¿å°çµè',
    checkingStatus: ({ relay }: { relay: string }) => `æ­£å¨æ¥çè¿å°çµèå·²ç»ä¸º ${relay} åå¤äºä»ä¹ã`,
    workingTitle: 'æ­£å¨è®¾ç½®è¿å°çµè',
    movingTitle: ({ relay }: { relay: string }) => `æ­£å¨æè¿å°çµèç§»å° ${relay}`,
    stagePrepareStatus: 'æ­£å¨è¿å°çµèä¸åå¤ Happier å½ä»¤è¡ã',
    stageConnectStatus: ({ relay }: { relay: string }) => `æ­£å¨æè¿å°çµèè¿æ¥å° ${relay}ãä½ ä¸éè¦åä»»ä½äºã`,
    stageConnectStatusAs: ({ relay, account }: { relay: string; account: string }) => `æ­£å¨ä»¥ ${account} çèº«ä»½å°è¿å°çµèè¿æ¥å° ${relay}ãä½ æ éè¿è¡ä»»ä½æä½ã`,
    stageServiceStatus: 'æ­£å¨å®è£è®©ä¼è¯ä¿æå¯è¾¾çåå°æå¡ã',
    stageServiceStartStatus: 'æ­£å¨å¯å¨è®©ä¼è¯ä¿æå¯è¾¾çåå°æå¡ã',
    stageServiceRestartStatus: 'æ­£å¨ç¨æ°è®¾ç½®éå¯åå°æå¡ã',
    stageVerifyStatus: ({ relay }: { relay: string }) => `æ­£å¨ç¡®è®¤è¿å°çµèè½å¨ ${relay} ä¸ååºã`,
    blockedTitle: 'è®¾ç½®å·²åæ­¢',
    blockedStatusFallback: 'è®¾ç½®æªè½å®æãä½ çè´¦æ·åä¼è¯æ²¡æåå°å½±åã',
    blockedServiceConflictStatus: 'éè¦åå¤çè¿å°çµèä¸çå¦ä¸ä¸ªåå°æå¡ãå®ä¿æåæ ·ââæå¼âè¯¦æâå¯ä»¥æ¥çæ¯åªä¸ä¸ªã',
    blockedServiceManagerUnavailableStatus: 'Happier æ æ³å¨è¿å°çµèä¸è®¾ç½®åå°æå¡ãæå¼âè¯¦æâæ¥çå¸®å©ï¼æç»§ç»­ä½¿ç¨å¶ä»æºå¨ã',
    blockedConsentDeclinedStatus: 'è®¾ç½®å·²åæ­¢ãè¿å°çµèä¸åæçåå°æå¡ä¿æåæ ·ã',
    blockedAccountKeptStatus: 'è®¾ç½®å·²åæ­¢ãè¿å°çµèä»è¿æ¥å°å®å½åç»å½çè´¦å·ã',
    blockedAccountChangedStatus: 'è®¾ç½®æé´è¿å°çµèç»å½äºå¦ä¸ä¸ªè´¦å·ï¼å æ­¤è®¾ç½®å¨éå¯¹åå·²åæ­¢ãè¯·éè¯ã',
    blockedPairingDeclinedStatus: 'è¿å°çµèæ²¡æè·åè¿æ¥ãä½ çè´¦æ·åä¼è¯æ²¡æåå°å½±åã',
    blockedPairingIncompleteStatus: 'è¿å°çµèæ²¡æå®æè¿æ¥ã',
    blockedCliOutdatedStatus: 'è¿å°çµèä¸ç Happier å½ä»¤è¡çæ¬ä½äºè®¾ç½®æéççæ¬ãè¯·æ´æ° Happier ååè¯ä¸æ¬¡ã',
    blockedCliChannelOutdatedStatus: ({ channel }: { channel: string }) => `è¿å°çµèä½¿ç¨çæ¯ ${channel} CLIï¼çæ¬ä½äºæ­¤åºç¨æéã`,
    blockedCliChannelOutdatedVersionStatus: ({ channel, version }: { channel: string; version: string }) => `è¿å°çµèä½¿ç¨çæ¯ ${channel} CLIãå®çææ°çæ¬ ${version} ä½äºæ­¤åºç¨æéã`,
    blockedCliUnresponsiveStatus: 'Happier å½ä»¤è¡åæ­¢ååºã',
        blockedCliUnavailableStatus: "Happier æ æ³å¨æ­¤çµèä¸å¯å¨å½ä»¤è¡ã",
    blockedCliFailedStatus: 'Happier æ²¡è½è¯»å®è¿å°çµèçè®¾ç½®ã',
    blockedStepStatus: ({ step }: { step: string }) => `æªè½å®æï¼${step}`,
    unreachableStatus: ({ relay }: { relay: string }) => `è¿å°çµèè¿æ²¡å¨ ${relay} ä¸ååºã`,
    notConvergedStatus: ({ relay }: { relay: string }) => `è¿å°çµèçåå°æå¡è¿æ²¡æä¸º ${relay} å®æå¯å¨ã`,
    canceledTitle: 'è®¾ç½®å·²åæ¶',
    canceledStatus: 'æ²¡æçä¸æªå®æçé¨åãåæ¬¡è¿è¡è®¾ç½®ä¼ä»è¿éç»§ç»­ã',
    stepOfTotal: ({ step, total }: { step: number; total: number }) => `ç¬¬ ${step} æ­¥ï¼å± ${total} æ­¥`,
    hideDetails: 'éèè¯¦æ',
    consentTitle: 'è¦æ¿æ¢è¿å°çµèä¸çåå°æå¡åï¼',
    consentBodyFallback: 'è¿å°çµèä¸å·²ç»æä¸ä¸ªä¸ç±æ¬åºç¨ç®¡çç Happier åå°æå¡ã',
    consentServicesList: ({ services }: { services: string }) => `åå½±åçæå¡ï¼${services}`,
    consentConfirm: 'æ¿æ¢',
    consentKeep: 'ä¿çç°ææå¡',
    relayMoveTitle: 'å°åå°æå¡è½¬ç§»å°æ­¤ Relayï¼',
    relayMoveBody: ({ relay }: { relay: string }) => `\u6b64\u7535\u8111\u7684\u540e\u53f0\u670d\u52a1\u6b63\u5728\u53e6\u4e00\u4e2a Relay \u4e0a\u8fd0\u884c\u3002\u8f6c\u79fb\u5230 ${relay}\uff1f`,
    relayMoveConfirm: 'äº¤ç»å®ç®¡ç',
    relayMoveKeep: 'ä¿æç°ç¶',
    relayMoveAlways: 'å§ç»è½¬ç§»',
    relayConnectToo: ({ relay }: { relay: string }) => `åæ¶è¿æ¥å° ${relay}`,
    relayMoveBodyFromTo: ({ from, to }: { from: string; to: string }) => `è¿å°çµèçåå°æå¡å·²è¿æ¥å° ${from}ãè¦è½¬ç§»å° ${to} åï¼å®å°ä¸åå¨ ${from} ä¸ååºã`,
    accountMoveTitle: ({ account }: { account: string }) => `è¦å°è¿å°çµèåæ¢å° ${account} åï¼`,
    accountMoveBody: ({ from, to, relay }: { from: string; to: string; relay: string }) => `è¿å°çµèä»¥ ${from} çèº«ä»½ç»å½äº ${relay}ãåæ¢å° ${to} åï¼${from} å°æ æ³åè®¿é®è¿å°çµèã`,
    accountMoveBodyAcrossRelays: ({ from, fromRelay, to, toRelay }: { from: string; fromRelay: string; to: string; toRelay: string }) => `è¿å°çµèä»¥ ${from} çèº«ä»½ç»å½äº ${fromRelay}ãåæ¢å° ${toRelay} ä¸ç ${to} åï¼${from} å°æ æ³åè®¿é®è¿å°çµèã`,
    accountMoveConfirm: 'åæ¢',
    consentTakeoverTitle: 'è¦è®© Happier æ¥ç®¡è¿éçåå°æå¡åï¼',
    consentTakeoverConfirm: 'æ¥ç®¡',
    continueWithoutAction: 'ä¸ä½¿ç¨è¿å°çµèç»§ç»­',
    updateCliAction: 'æ´æ°',
    cliChoiceTitle: ({ version }: { version: string }) => `å·²å®è£ Happier CLI ${version}`,
    cliChoiceTitleUnknownVersion: 'å·²å®è£ Happier CLI',
    cliChoiceBody: ({ path }: { path: string }) => `å®ä½äº ${path}ãHappier å¯ä»¥å®è£èªå·±çå¯æ¬ãä¿ææ´æ°å¹¶æ¾å¨ PATH æåé¢ï¼ä½ ä¹å¯ä»¥ç»§ç»­ä½¿ç¨è¿ä¸ªã`,
    cliChoiceBodyOutdated: ({ path }: { path: string }) => `å®ä½äº ${path}ï¼ä½çæ¬å¤ªæ§ï¼æ æ³å®æè®¾ç½®ãHappier å¯ä»¥å®è£ææ°çå¯æ¬å¹¶æ¾å¨ PATH æåé¢ï¼ä½ ä¹å¯ä»¥ä¿çèªå·±çå¹¶èªè¡æ´æ°ã`,
    cliChoiceTitleMissing: 'ä½ ç Happier CLI å·²ä¸åå®è£',
    cliChoiceBodyMissing: ({ path }: { path: string }) => `ä½ éæ©ä¿çä½äº ${path} ç CLIï¼ä½å®å·²ç»ä¸å¨é£éäºãHappier å¯ä»¥å®è£èªå·±çå¯æ¬å¹¶ä¿ææ´æ°ï¼ä½ ä¹å¯ä»¥éæ°å®è£ä½ èªå·±çå¹¶ç»§ç»­ä½¿ç¨ã`,
    cliChoiceBodyKeepBlocked: ({ path, link }: { path: string; link: string }) => `å®ä½äº ${path}ï¼ä½æ°ç»ç«¯ä¼åéè¿ ${link} è¿è¡ Happier èªå·±ç CLIï¼èè¿ä¸ªä¸æ¯ Happier æ·»å çãå¯ä»¥äº¤ç» Happier ç®¡çå½ä»¤è¡ï¼æèå é¤ ${link} åéæ°è¿è¡è®¾ç½®ä»¥ä¿çä½ èªå·±çã`,
    cliChoiceNotNow: 'æä¸',
    cliChoiceManage: 'äº¤ç» Happier ç®¡ç',
    cliChoiceKeep: 'ä¿çæèªå·±ç',
    blockedCliChoiceStatus: 'è®¾ç½®å·²å¨ååºä»»ä½æ´æ¹ååæ­¢ãè¯·éæ©ç±è°ç®¡çå½ä»¤è¡ä»¥ç»§ç»­ã',
    blockedCliOwnOutdatedStatus: ({ command }: { command: string }) => `ä½ çå½ä»¤è¡çæ¬å¤ªæ§ï¼æ æ³å®æè®¾ç½®ãè¯·è¿è¡ ${command} æ´æ°`,
    blockedCliOwnOutdatedUnknownStatus: 'ä½ çå½ä»¤è¡çæ¬å¤ªæ§ï¼æ æ³å®æè®¾ç½®ãè¯·å¨å®è£å®çå°æ¹æ´æ°ã',
    blockedCliOwnMissingStatus: 'ä½ ä¿ççå½ä»¤è¡å·²ä¸åå®è£ãè¯·éæ°å®è£ï¼æäº¤ç» Happier ç®¡çå½ä»¤è¡ã',
    cliTrustTitle: 'è¦æ¹åæ­¤å½ä»¤è¡åï¼',
    cliTrustBody: ({ command }: { command: string }) => `${command} å¤çå½ä»¤è¡ä¸æ¯ Happier å®è£çãæ¹ååå®å¯ä»¥è¯»åæ­¤è´¦æ·çä¼è¯ãè¯·ä»æ¹åä½ èªå·±æ¾å¨é£éçç¨åºã`,
    cliTrustBodyUnknownCommand: 'æ­¤å½ä»¤è¡ä¸æ¯ Happier å®è£çãæ¹ååå®å¯ä»¥è¯»åæ­¤è´¦æ·çä¼è¯ãè¯·ä»æ¹åä½ èªå·±æ¾å¨é£éçç¨åºã',
    cliTrustApprove: 'æ¹å',
  },

  setupOnboarding: {
          screenTitle: 'è®¾ç½®è¿å°çµè',
          webDesktopOnlyTitle: 'éè¦æ¡é¢åºç¨',
          webDesktopOnlyBody: 'è¯·å¨æ¡é¢åºç¨ä¸­è®¾ç½®æ­¤çµèãç½é¡µçå¯ä»¥æ¾ç¤ºç¶æï¼ä½æ æ³å®è£æéç½®åå°æå¡ã',
          preAuthTitle: 'ç»å½ååéæ©ä½ ç Relay',
          preAuthBody: 'å¨åå»ºãæ¢å¤æç»å½è´¦å·ä¹åï¼åéæ©ä½ æ³å¨è¿å°çµèä¸ä½¿ç¨ç Relayã',
          preAuthContinueHint: 'ç»§ç»­åï¼Happier ä¼å¸¦ä½ è¿åå°éå¯¹æé Relay çç»å½æµç¨ï¼ç¶åååå°è¿éå®æè®¾ç½®ã',
    currentRelayTitle: 'å·²éæ©ç Relay',
    currentRelayDescription: ({ relayUrl }: { relayUrl: string }) => `Selected Relay: ${relayUrl}`,
    savedRelaysTitle: 'å·²ä¿å­ç Relay',
    customRelayUrlLabel: 'Relay å°å',
    relayNameLabel: 'Relay åç§°',
    addAndUseRelay: 'æ·»å  Relay',
    changeRelayAction: 'ä½¿ç¨å¶ä» Relay URL',
          continueToAuth: 'ä½¿ç¨å·²éæ©ç Relay ç»§ç»­',
          continueWithLocalRelayAction: 'ç»§ç»­ä½¿ç¨è¿ä¸ªæ¬å° Relay',
    postAuthTitle: 'å®æè¿å°çµèçè®¾ç½®',
    postAuthBody: 'ä½ å·²ç»å½ãç»§ç»­æ¬å°è®¾ç½®æµç¨ï¼è®©è¿å°çµèä¸ºæé Relay åå¥½åå¤ã',
    controlPanelTitle: 'å°±ç»ªæè¦',
    activeRelaySummaryTitle: 'å½å Relay',
    resumeIntentTitle: 'ç»§ç»­è®¾ç½®è¿å°çµè',
          resumeIntentBody: 'ç»å½æåå»ºè´¦å·ï¼ä»¥ç»§ç»­ä¸ºæé Relay è®¾ç½®è¿å°çµèã',
          openSetupAction: 'è®¾ç½®è¿å°çµè',
      },

  review: {
    // Used by utils/requestReview.ts
    enjoyingApp: "åæ¬¢è¿ä¸ªåºç¨åï¼",
    feedbackPrompt: "æä»¬å¾å¸æå¬å°æ¨çåé¦ï¼",
    yesILoveIt: "æ¯çï¼æåæ¬¢ï¼",
    notReally: "ä¸å¤ªåæ¬¢",
  },

	  items: {
	    // Used by Item component for copy toast
	    copiedToClipboard: ({ label }: { label: string }) =>
	      `${label} å·²å¤å¶å°åªè´´æ¿`,
	    failedToCopyToClipboard: "å¤å¶å°åªè´´æ¿å¤±è´¥",
	  },

    machine: {
    launchNewSessionInDirectory: "å¨ç®å½ä¸­å¯å¨æ°ä¼è¯",
    offlineUnableToSpawn: "è®¾å¤ç¦»çº¿æ¶æ æ³å¯å¨",
    offlineHelp:
      "â¢ ç¡®ä¿æ¨çè®¡ç®æºå¨çº¿\nâ¢ è¿è¡ `happier daemon status` è¿è¡è¯æ­\nâ¢ æ¨æ¯å¦å¨è¿è¡ææ°ç CLI çæ¬ï¼è¯·è¿è¡ `happier self update`",
    daemon: "å®æ¤è¿ç¨",
    status: "ç¶æ",
    customPathPlaceholder: "è¾å¥èªå®ä¹è·¯å¾",
    tools: {
      title: "å·¥å·",
      installablesTitle: "å¯å®è£é¡¹",
      installablesSubtitle: "ç®¡çæ­¤è®¾å¤çå¯å®è£å·¥å·ã",
    },
    installables: {
      screenTitle: "å¯å®è£é¡¹",
      aboutGroupTitle: "å³äº",
      aboutSubtitle: "ç®¡ç Happier å¯å¨æ­¤è®¾å¤ä¸å®è£å¹¶ä¿æææ°çå·¥å·ã",
      experimentalGroupTitle: ({ title }: { title: string }) => `${title}ï¼å®éªæ§ï¼`,
      autoInstallTitle: "æéèªå¨å®è£",
      autoInstallSubtitle: "å½æéåç«¯éè¦æ¶å¨åå°å®è£ï¼å°½åèä¸ºï¼ã",
      autoUpdateTitle: "èªå¨æ´æ°",
      autoUpdatePromptTitle: "èªå¨æ´æ°",
      autoUpdatePromptBody: "éæ© Happier åºå¦ä½å¤çæ­¤å¯å®è£é¡¹çæ´æ°ã",
      autoUpdateModes: {
        off: "å³é­",
        notify: "éç¥",
        auto: "èªå¨",
      },
    },
    daemonStatus: {
      unknown: "æªç¥",
      stopped: "å·²åæ­¢",
      likelyAlive: "å¯è½æ­£å¨è¿è¡",
    },
    thisComputer: {
        notSetUp: 'è¿å°çµèå°æªè®¾ç½®ã',
        connectedAs: ({ relay, account }: { relay: string; account: string }) => `å·²ä»¥ ${account} çèº«ä»½è¿æ¥å° ${relay}ã`,
        cliTitle: 'å½ä»¤è¡',
        cliManaged: ({ version }: { version: string }) => `Happier ${version}ï¼ç±æ­¤åºç¨å®è£`,
        cliManagedOnChannel: ({ channel, version }: { channel: string; version: string }) => `${channel} CLI ${version}ï¼ç±æ­¤åºç¨å®è£`,
        cliChoiceManaged: 'ç± Happier ç®¡ç',
        cliChoiceOwn: ({ path }: { path: string }) => `ä½ èªå·±ç â ${path}`,
        cliChoiceChange: 'æ´æ¹å½ä»¤è¡çç®¡çæ¹å¼',
        cliOldCopyTitle: 'æ§çå½ä»¤è¡',
        cliOldCopyRemove: ({ path, command }: { path: string; command: string }) => `ä»å®è£å¨ ${path}ãè¿è¡ ${command} å³å¯ç§»é¤`,
        cliOldCopyPath: ({ path }: { path: string }) => `ä»å®è£å¨ ${path}ã`,
        cliChannelStable: 'ç¨³å®ç',
        cliChannelPreview: 'é¢è§ç',
        cliChannelDev: 'å¼åç',
        cliManagedUnknownVersion: 'ç±æ­¤åºç¨å®è£',
        cliFromPath: ({ version, path }: { version: string; path: string }) => `${version}ï¼æ¥èª ${path}`,
        updateCliTitle: 'æ´æ°å½ä»¤è¡',
        updateCliAvailable: ({ version }: { version: string }) => `Happier ${version} å·²å¯ç¨ã`,
        updateCliKept: ({ version, command }: { version: string; command: string }) => `Happier ${version} å·²å¯ç¨ãè¿è¡ ${command} å³å¯æ´æ°`,
        relayAccount: ({ account }: { account: string }) => `å·²ç»å½ä¸º ${account}`,
        updatingCli: 'æ­£å¨æ´æ°å½ä»¤è¡',
        cliNotManaged: 'æ­¤å½ä»¤è¡ä¸æ¯ Happier å®è£çï¼å æ­¤ Happier ä¸ä¼æ¿æ¢å®ã',
        cliUpdateFailed: 'æ´æ°æªå®æãè¯·éè¯ã',
        cliUpdateRestartNotConverged: 'å½ä»¤è¡å·²æ´æ°ï¼ä½åå°æå¡ä»å¨è¿è¡æ§çæ¬ãè¯·éè¯ã',
    },
    cliPath: {
      title: "ç»ç«¯",
      footer: "Happier Desktop åªä¿®æ¹å®åå»ºç PATH æ¡ç®ï¼Shell å®è£ç¨åºçæ¡ç®ä¼ä¿çã",
      cleanupTitle: "ç§»é¤ Desktop ç»ä»¶",
      cleanupSubtitle: "æ¸ç Desktop æ¥æçå½ä»¤è¡ååå°æå¡ï¼ç¶åéåºã",
      cleanupConfirmTitle: "ç§»é¤ Desktop ç»ä»¶å¹¶éåºï¼",
      cleanupConfirmBody: "ä»å½æ²¡æå¶ä» Desktop åºç¨éè¦æ¶ï¼æä¼ç§»é¤ Desktop æ¥æçå½ä»¤è¡æä»¶ãPATH æ¡ç®ååå°æå¡ãå±äº«ç»ä»¶ãç¨æ·èªè¡å®è£çç»ä»¶ãä¼è¯åå²åè´¦æ·æ°æ®é½ä¼ä¿çãè¢«ç§»é¤çæå¡ä¼åæ­¢ï¼å¯è½ä¸­æ­æ­£å¨è¿è¡çä¼è¯åè¿ç¨è®¿é®ã\n\næ¸çå®æå Desktop å°éåºãç¶åè¯·éè¿æä½ç³»ç»ç§»é¤åºç¨ï¼å¨ macOS æä¾¿æºç Linux ä¸ï¼è¯·å é¤åºç¨åææä»¶ãåæ¬¡æå¼ Desktop å¯è½ä¼éæ°è®¾ç½®è¿äºç»ä»¶ã",
      cleanupConfirmAction: "ç§»é¤ç»ä»¶å¹¶éåº",
      cleanupBusy: "æ­£å¨ç§»é¤ Desktop ç»ä»¶â¦",
      cleanupFailed: "æ¸çæªå®æï¼è¯·éè¯ã",
      cleanupQuitFailed: "æ¸çå·²å®æï¼ä½ Desktop æªè½éåºãè¯·åéåºåºç¨ï¼åå°å¶ç§»é¤ã",
      addTitle: "å° happier æ·»å å° PATH",
      addSubtitle: "è®© happier å½ä»¤å¨æ°ç»ç«¯ä¸­å¯ç¨ã",
      removeTitle: "ä» PATH ä¸­ç§»é¤ happier",
      removeSubtitle: "ä»ç§»é¤ Happier Desktop æ·»å ç PATH æ¡ç®ã",
      added: "å·²æ·»å ãæå¼æ°ç»ç«¯å³å¯ä½¿ç¨ happierã",
      alreadyPresent: "happier å·²å¨ä½ ç PATH ä¸­ã",
      existingCommand: ({ path }: { path: string }) => `å¦ä¸ä¸ª happierï¼${path}ï¼å·²å¨ä½ çç»ç«¯ä¸­çæï¼å æ­¤æ²¡ææ·»å ä»»ä½åå®¹ã`,
      removed: "å·²ç§»é¤ Happier Desktop æ·»å ç PATH æ¡ç®ã",
      nothingToRemove: "Happier Desktop æªæ·»å ä»»ä½ PATH æ¡ç®ã",
    },
    stopDaemon: "åæ­¢å®æ¤è¿ç¨",
    stopDaemonConfirmTitle: "åæ­¢å®æ¤è¿ç¨ï¼",
    stopDaemonConfirmBody:
      "å¨æ¨éæ°å¯å¨çµèä¸çå®æ¤è¿ç¨ä¹åï¼æ¨å°æ æ³å¨æ­¤è®¾å¤ä¸åå»ºæ°ä¼è¯ãå½åä¼è¯å°ä¿æè¿è¡ã",
    daemonStoppedTitle: "å®æ¤è¿ç¨å·²åæ­¢",
    stopDaemonFailed: "åæ­¢å®æ¤è¿ç¨å¤±è´¥ãå®å¯è½æªå¨è¿è¡ã",
    renameTitle: "éå½åè®¾å¤",
    renameDescription: "ä¸ºæ­¤è®¾å¤è®¾ç½®èªå®ä¹åç§°ãçç©ºåä½¿ç¨é»è®¤ä¸»æºåã",
      renamePlaceholder: "è¾å¥è®¾å¤åç§°",
      renamedSuccess: "è®¾å¤éå½åæå",
      renameFailed: "è®¾å¤éå½åå¤±è´¥",
      actions: {
        removeMachine: "ç§»é¤è®¾å¤",
        removeMachineSubtitle:
          "æ¤éæ­¤è®¾å¤å¹¶å°å¶ä»ä½ çè´¦å·ä¸­ç§»é¤ã",
        removeMachineConfirmBody:
          "è¿å°æ¤éæ­¤è®¾å¤çè®¿é®æéï¼åæ¬è®¿é®å¯é¥ä¸èªå¨ååéï¼ãä½ ä»¥åå¯ä»¥éè¿å¨ CLI åæ¬¡ç»å½æ¥éæ°è¿æ¥ã",
        removeMachineAlreadyRemoved:
          "æ­¤è®¾å¤å·²ä»ä½ çè´¦å·ä¸­ç§»é¤ã",
      },
      replacementRepair: {
        replaceWithMachine: "æ è®°ä¸ºå·²æ¿æ¢",
        replaceWithMachineSubtitle: ({ machine }: { machine: string }) =>
          `ä½¿ç¨ ${machine} ä½ä¸ºæ­¤è®¾å¤çæ¿æ¢è®¾å¤ã`,
        chooseReplacementSubtitle: "éæ©åªä¸ªè®¾å¤æ¿æ¢æ­¤è®¾å¤ã",
        pickerTitle: "éæ©æ¿æ¢è®¾å¤",
        pickerCandidatesTitle: "ç¬¦åæ¡ä»¶çè®¾å¤",
        confirmTitle: "å°è®¾å¤æ è®°ä¸ºå·²æ¿æ¢ï¼",
        confirmBody: ({ machine }: { machine: string }) =>
          `æ­¤è®¾å¤çæªæ¥å¯å¨åæ§ä¼è¯å°ä½¿ç¨ ${machine}ã`,
        confirmAction: "æ¿æ¢",
        undo: "æ¤éæ¿æ¢",
        undoSubtitle: ({ machine }: { machine: string }) =>
          `æ­¤è®¾å¤å½åå·²ç± ${machine} æ¿æ¢ã`,
        undoConfirmTitle: "æ¤éè®¾å¤æ¿æ¢ï¼",
        undoConfirmBody:
          "å¦ææ­¤è®¾å¤ä»å¯ç¨ï¼å®å°éæ°æ¾ç¤ºä¸ºå¯å¨ç®æ ã",
        undoAction: "æ¤é",
        error: "æ æ³æ´æ°è®¾å¤æ¿æ¢ã",
      },
      lastKnownPid: "æåå·²ç¥ PID",
      lastKnownHttpPort: "æåå·²ç¥ HTTP ç«¯å£",
      startedAt: "å¯å¨æ¶é´",
      cliVersion: "CLI çæ¬",
    daemonStateVersion: "å®æ¤è¿ç¨ç¶æçæ¬",
    activeSessions: ({ count }: { count: number }) => `æ´»è·ä¼è¯ (${count})`,
    machineGroup: "è®¾å¤",
    host: "ä¸»æº",
    machineId: "è®¾å¤ ID",
    username: "ç¨æ·å",
    homeDirectory: "ä¸»ç®å½",
    platform: "å¹³å°",
    architecture: "æ¶æ",
    lastSeen: "æåæ´»è·",
    never: "ä»æª",
    metadataVersion: "åæ°æ®çæ¬",
    detectedClis: "å·²æ£æµå°ç CLI",
    detectedCliDetected: "å·²æ£æµå°",
    detectedCliNotDetected: "æªæ£æµå°",
    detectedCliUnknown: "æªç¥",
    detectedCliNotSupported: "ä¸æ¯æï¼è¯·æ´æ° @happier-dev/cliï¼",
    untitledSession: "æ æ é¢ä¼è¯",
    back: "è¿å",
    notFound: "æªæ¾å°è®¾å¤",
    unknownMachine: "æªç¥è®¾å¤",
    unknownPath: "æªç¥è·¯å¾",
    previousSessionsTitle: "ä¹åçä¼è¯ï¼æå¤æè¿ 5 ä¸ªï¼",
    tmux: {
      overrideTitle: "è¦çè´¦æ·é»è®¤å¼",
      overrideEnabledSubtitle: "æ­¤è®¾å¤çæ°ä¼è¯ä½¿ç¨èªå·±çç»ç«¯å®¿ä¸»ã",
      overrideDisabledSubtitle: "æ°ä¼è¯ç»§æ¿è´¦æ·çç»ç«¯å®¿ä¸»ã",
      notDetectedSubtitle: "æ­¤è®¾å¤æªæ£æµå° tmuxã",
      notDetectedMessage: "æ­¤è®¾å¤æªæ£æµå° tmuxãè¯·å®è£ tmux å¹¶å·æ°æ£æµã",
    },
    windows: {
      title: "Windows",
      remoteSessionConsoleTitle: "ä¸ºè¿ç¨ä¼è¯æ¾ç¤ºæ§å¶å°",
      remoteSessionConsoleVisibleSubtitle:
        "è¿ç¨ä¼è¯ä¼å¨æ­¤è®¾å¤ä¸ä»¥å¯è§çæ§å¶å°çªå£æå¼ã",
      remoteSessionConsoleHiddenSubtitle:
        "è¿ç¨ä¼è¯ä¼ä»¥éèæ¹å¼å¯å¨ï¼ä»¥é¿åçªå£åå¤æå¼/éªçã",
      remoteSessionConsoleUpdateFailed: "æ æ³æ´æ° Windows ä¼è¯æ§å¶å°è®¾ç½®ã",
      remoteSessionModeTitle: "è¿ç¨ä¼è¯æ¨¡å¼",
      remoteSessionModeOverrideTitle: "è¦çå¨å± Windows ä¼è¯æ¨¡å¼",
      remoteSessionModeOverrideEnabledSubtitle: "æ­¤è®¾å¤ä½¿ç¨èªå·±ç Windows è¿ç¨ä¼è¯æ¨¡å¼ã",
      remoteSessionModeOverrideDisabledSubtitle: "æ­¤è®¾å¤éµå¾ªä½ çå¨å± Windows è¿ç¨ä¼è¯æ¨¡å¼ã",
      windowsTerminalUnavailableSuffix: "æ­¤è®¾å¤æªæ£æµå° Windows Terminalã",
    },
  },

  message: {
    provenanceFrom: ({ source }: { source: string }) => `æ¥èª ${source}`,
    provenanceSession: 'ä¼è¯',
    sessionReferenceUnavailable: "ä¼è¯ä¸å¯ç¨",
    sessionReferenceOpen: ({ name }: { name: string }) => `æå¼ä¼è¯ ${name}`,
    switchedToMode: ({ mode }: { mode: string }) => `å·²åæ¢å° ${mode} æ¨¡å¼`,
    discarded: "å·²ä¸¢å¼",
    readAloudA11y: "æè¯»",
    stopReadAloudA11y: "åæ­¢æè¯»",
    readAloudFailed: "æ æ³æè¯»æ­¤æ¶æ¯ãè¯·æ£æ¥è¯­é³è®¾ç½®ã",
    recoveredHistory: "å·²æ¢å¤çåå²è®°å½",
    unknownEvent: "æªç¥äºä»¶",
    contextCompactionStarted: "æ­£å¨åç¼©ä¸ä¸æ...",
    contextCompactionCompleted: "ä¸ä¸æå·²åç¼©",
    contextCompactionFailed: "ä¸ä¸æåç¼©å¤±è´¥",
    contextCompactionCancelled: "ä¸ä¸æåç¼©å·²åæ¶",
    contextCompactionPaused: "ä¸ä¸æå·²åç¼©ï¼åéæ¶æ¯ä»¥ç»§ç»­",
    usageLimitUntil: ({ time }: { time: string }) => `ä½¿ç¨éå¶å° ${time}`,
    connectedServiceDirectAccountSwitch: ({ provider, from, to }: { provider: string; from: string; to: string }) =>
      `${provider}è´¦æ·å·²ä» ${from} åæ¢å° ${to}`,
    connectedServiceGroupAccountSwitch: ({ provider, group, from, to }: { provider: string; group: string; from: string; to: string }) =>
      `${provider}ç» ${group} å·²ä» ${from} åæ¢å° ${to}`,
    providerQuotaWait: ({ time }: { time: string }) =>
      `æ­£å¨ç­å¾æä¾åéé¢å¨ ${time} éç½®`,
    providerQuotaRecovered: "æä¾åéé¢å·²æ¢å¤",
    connectedServiceSwitchDeferred: "è´¦æ·åæ¢å·²æ¨è¿è³è½®æ¬¡è¾¹ç",
    connectedServiceSwitchDeferredIdle: "è´¦æ·åæ¢å·²æ¨è¿è³ä¼è¯ç©ºé²",
    connectedServiceSwitchDeferralCompleted: "è´¦æ·åæ¢å·²å°±ç»ª",
    connectedServiceSwitchDeferralCancelled: "è´¦æ·åæ¢å·²åæ¶",
    connectedServiceSwitchDeferralSuperseded: "è´¦æ·åæ¢å·²è¢«æ´æ°çåæ¢æ¿ä»£",
    providerStateSharingDegraded: "æä¾åç¶æå±äº«å·²é¨ååºç¨",
    connectedServiceRuntimeAuthRecoveryRecovered: "æä¾åèº«ä»½éªè¯å·²æ¢å¤",
    connectedServiceRuntimeAuthRecoveryCancelled: "æä¾åèº«ä»½éªè¯æ¢å¤å·²åæ¶",
        connectedServiceRuntimeAuthRecoveryStopped: "æä¾åæ¢å¤å·²åæ­¢ï¼ä¸ä¼èªå¨éè¯",
    runtimeConfigOutcomeAppliesBeforeNextMessage: "å°å¨ä½ ä¸ä¸æ¡æ¶æ¯åçæ",
    runtimeConfigOutcomeQueuedUntilReady: "å·²æéï¼ç­å¾å°±ç»ª",
    runtimeConfigOutcomeAlreadySet: "å·²è®¾ç½®",
    runtimeConfigOutcomeSessionMode: "ä¼è¯æ¨¡å¼",
    runtimeConfigOutcomeKeyModel: "æ¨¡å",
    runtimeConfigOutcomeKeyFallbackModel: "å¤ç¨æ¨¡å",
    runtimeConfigOutcomeKeyPermissionMode: "æéæ¨¡å¼",
    runtimeConfigOutcomeKeyReasoningEffort: "æ¨çå¼ºåº¦",
    runtimeConfigOutcomeKeyMaxThinkingTokens: "æèé¢ç®",
    runtimeConfigOutcomeKeyLaunchOption: "å¯å¨éé¡¹",
    runtimeConfigOutcomeRequiresRestart: "éè¦éå¯",
    runtimeConfigOutcomeRequiresInteractiveControl: "éè¦å¨ç»ç«¯ä¸­æä½",
    runtimeConfigOutcomeUnsupported: "ä¸æ¯æ",
    runtimeConfigOutcomeFailed: "æ æ³åºç¨",
    unknownTime: "æªç¥æ¶é´",
  },

  chatFooter: {
    permissionsTerminalOnly:
      "æéä»å¨ç»ç«¯ä¸­æ¾ç¤ºãéç½®æåéæ¶æ¯å³å¯ä»åºç¨ä¸­æ§å¶ã",
    sessionRunningLocally:
      "æ­¤ä¼è¯æ­£å¨æ¬æºä¸ä»¥æ¬å°æ¨¡å¼è¿è¡ãä½ å¯ä»¥åæ¢å°è¿ç¨ä»¥å¨åºç¨ä¸­æ§å¶ã",
    sessionRunningLocallyAndRemotely:
      "æ­¤ä¼è¯å·²å¨æ¬å°è¿æ¥ï¼åæ¶ä»å¯ä»åºç¨ä¸­æ§å¶ã",
    switchingToRemote: "æ­£å¨åæ¢å°è¿ç¨æ¨¡å¼â¦",
    switchToRemote: "åæ¢å°è¿ç¨",
    detachLocalTerminal: "æ­å¼ç»ç«¯",
    directSessionTakeoverAvailable:
      "æ­¤ç´è¿ä¼è¯å¯å¨ä½ çæºå¨ä¸ä½¿ç¨ãå¯å¨ Happier ä¸­æ¥ç®¡å®å¹¶å¨è¿éæ§å¶ã",
    directSessionMachineOffline:
      "æ­¤ç´è¿ä¼è¯å½åä¸å¯ç¨ï¼å ä¸ºæºå¨å·²ç¦»çº¿ã",
    switchingToDirectTakeover: "æ­£å¨æ¥ç®¡æ­¤ç´è¿ä¼è¯â¦",
    switchingToPersistedTakeover: "æ­£å¨æ¥ç®¡å¹¶å¯¼å¥æ­¤ä¼è¯â¦",
    takeOverDirect: "æ¥ç®¡",
    takeOverPersist: "æ¥ç®¡å¹¶å¯¼å¥",
    directImportPreparing: "æ­£å¨åå¤å¯¼å¥â¦",
    directImportReading: "æ­£å¨è¯»ååå²â¦",
    directImportImporting: "æ­£å¨å¯¼å¥åå²â¦",
    directImportStarting: "æ­£å¨å¯å¨ä¼è¯â¦",
    directImportConverting: "æ­£å¨å®ææ¥ç®¡â¦",
    directImportCancelling: "æ­£å¨åæ­¢å¯¼å¥â¦",
    directImportCancelled: "å¯¼å¥å·²åæ­¢ãåå²å·²ä¿çï¼å¯ä»¥éè¯ã",
    directImportFailed: "å¯¼å¥å¤±è´¥ãåå²å·²ä¿çï¼å¯ä»¥éè¯ã",
    directImportStatusUnavailable: "æ æ³è·åå¯¼å¥è¿åº¦ãè¯·éæ°è¿æ¥æåæ¬¡æ£æ¥ã",
    directImportRequiresDaemonUpgrade: "è¯·æ´æ°æ­¤æºå¨ä¸ç Happierï¼ä»¥ä½¿ç¨å¯¼å¥è¿åº¦ååæ­¢åè½ã",
    directImportStop: "åæ­¢å¯¼å¥",
    directImportCount: ({ count }: { count: number }) => `å·²å¯¼å¥ ${count} æ¡æ¶æ¯`,
    directImportCountWithTotal: ({ count, total }: { count: number; total: number }) => `å·²å¯¼å¥ ${count} / ${total} æ¡æ¶æ¯`,
    directTakeoverDialogTitle: "è¦å¨ Happier ä¸­ç»§ç»­æ­¤ç´è¿ä¼è¯åï¼",
    directTakeoverDialogBody: "éæ© Happier åºå¦ä½æ¥ç®¡ãç´è¿å°ç»§ç»­ä½¿ç¨æä¾æ¹çä¼è¯è®°å½ãå¯¼å¥ä¼å°è®°å½å¸¦å¥ Happierã",
    directTakeoverDialogDirectTitle: "æ¥ç®¡",
    directTakeoverDialogDirectBody: "å¨ Happier ä¸­æ§å¶æ­¤ä¼è¯ï¼èä¸å°ä¼è¯è®°å½å¯¼å¥ Happierã",
    directTakeoverDialogPersistTitle: "æ¥ç®¡å¹¶å¯¼å¥",
    directTakeoverDialogPersistBody: "å°ä¼è¯è®°å½å¯¼å¥ Happierï¼å¹¶ç»§ç»­ä½¿ç¨å®æ´ç Happier ä¼è¯åè½ã",
    directTakeoverDialogForceStopTitle: "åå°è¯åæ­¢æ¬å°è¿ç¨",
    directTakeoverDialogForceStopBody: "Happier æ¾å°äºæ­¤ä¼è¯å¯¹åºçå¯ä¿¡æ¬å°è¿ç¨ãå¦æä½ å¸æ Happier å¨æ¥ç®¡åååæ­¢å®ï¼è¯·å¯ç¨æ­¤é¡¹ã",
    directTakeoverForceStopConfirmTitle: "ååæ­¢æ¬å°è¿ç¨ï¼",
    directTakeoverForceStopConfirmBody: "Happier æ¾å°äºæ­¤ç´è¿ä¼è¯å¯¹åºçå¯ä¿¡æ¬å°è¿ç¨ãè¦å¨è¿éæ¥ç®¡åååæ­¢å®åï¼",
    directTakeoverForceStopConfirmAction: "åæ­¢å¹¶æ¥ç®¡",
  },

    codex: {
      // Codex permission dialog buttons
      permissions: {
        yesAlwaysAllowCommand: "æ¯ï¼å¨å±æ°¸ä¹åè®¸",
        yesForSession: "æ¯ï¼å¹¶ä¸æ¬æ¬¡ä¼è¯ä¸åè¯¢é®",
        stop: "åæ­¢",
        stopAndExplain: "åæ­¢ï¼å¹¶è¯´æè¯¥åä»ä¹",
      },
    },

    claude: {
      // Claude permission dialog buttons
      permissions: {
        yesAllowAllEdits: "æ¯ï¼åè®¸æ¬æ¬¡ä¼è¯çææç¼è¾",
        yesForTool: "æ¯ï¼ä¸åè¯¢é®æ­¤å·¥å·",
        yesForCommandPrefix: "æ¯ï¼ä¸åè¯¢é®æ­¤å½ä»¤åç¼",
        yesForSubcommand: "æ¯ï¼ä¸åè¯¢é®æ­¤å­å½ä»¤",
        yesForCommandName: "æ¯ï¼å¨æ­¤ä¼è¯ä¸­åè®¸ææå¹éçå½ä»¤",
        stop: "åæ­¢",
        noTellClaude: "å¦ï¼æä¾åé¦",
      },
    },

  textSelection: {
    // Text selection screen
    selectText: "éæ©ææ¬èå´",
    title: "éæ©ææ¬",
    noTextProvided: "æªæä¾ææ¬",
    textNotFound: "ææ¬æªæ¾å°æå·²è¿æ",
    textCopied: "ææ¬å·²å¤å¶å°åªè´´æ¿",
    failedToCopy: "å¤å¶ææ¬å°åªè´´æ¿å¤±è´¥",
    noTextToCopy: "æ²¡æå¯å¤å¶çææ¬",
    failedToOpen: "æ æ³æå¼ææ¬éæ©ãè¯·éè¯ã",
  },

  markdown: {
    // Markdown copy functionality
    codeCopied: "ä»£ç å·²å¤å¶",
    copyFailed: "å¤å¶å¤±è´¥",
    mermaidRenderFailed: "æ¸²æ mermaid å¾è¡¨å¤±è´¥",
    table: {
        open: "æå¼è¡¨æ ¼",
        copyCsv: "å¤å¶ä¸º CSV",
        copyMarkdown: "å¤å¶ä¸º Markdown",
        csvLabel: "CSV",
        viewerTitle: "è¡¨æ ¼",
    },
    diffLabel: "å·®å¼",
    codeLabel: "ä»£ç ",

    // Slash menu commands (Lane G)
    slash: {
        heading1: { label: 'æ é¢ 1', description: 'å¤§æ é¢' },
        heading2: { label: 'æ é¢ 2', description: 'ä¸­æ é¢' },
        heading3: { label: 'æ é¢ 3', description: 'å°æ é¢' },
        bulletList: { label: 'æ åºåè¡¨', description: 'é¡¹ç®ç¬¦å·åè¡¨' },
        orderedList: { label: 'æåºåè¡¨', description: 'ç¼å·åè¡¨' },
        taskList: { label: 'ä»»å¡åè¡¨', description: 'å¸¦å¤éæ¡çåè¡¨' },
        blockquote: { label: 'å¼ç¨', description: 'å¼ç¨å' },
        codeBlock: { label: 'ä»£ç å', description: 'ä»£ç å' },
        horizontalRule: { label: 'åéçº¿', description: 'æ°´å¹³çº¿' },
        groups: { headings: 'æ é¢', lists: 'åè¡¨', blocks: 'å' },
    },

    // Link bubble (Lane H)
    linkBubble: {
        open: 'æå¼',
        edit: 'ç¼è¾',
        unlink: 'åæ¶é¾æ¥',
        cancel: 'åæ¶',
        save: 'ä¿å­',
        inputPlaceholder: 'ç²è´´æè¾å¥é¾æ¥â¦',
    },
  },

  // Accessibility labels for the rich markdown editor formatting toolbar.
  markdownEditorToolbar: {
    bold: "ç²ä½",
    italic: "æä½",
    strikethrough: "å é¤çº¿",
    code: "è¡åä»£ç ",
    heading1: "æ é¢ 1",
    heading2: "æ é¢ 2",
    heading3: "æ é¢ 3",
    bulletList: "é¡¹ç®ç¬¦å·åè¡¨",
    orderedList: "ç¼å·åè¡¨",
    taskList: "ä»»å¡åè¡¨",
    blockquote: "å¼ç¨",
    codeBlock: "ä»£ç å",
    horizontalRule: "åéçº¿",
    openLink: "æå¼é¾æ¥",
    unlink: "ç§»é¤é¾æ¥",
  },

    artifacts: {
    title: "å·¥ä»¶",
    countSingular: "1 ä¸ªå·¥ä»¶",
    countPlural: ({ count }: { count: number }) => `${count} ä¸ªå·¥ä»¶`,
    empty: "ææ å·¥ä»¶",
    emptyDescription: "åå»ºæ¨çç¬¬ä¸ä¸ªå·¥ä»¶æ¥ä¿å­åç»ç»åå®¹",
    new: "æ°å»ºå·¥ä»¶",
    edit: "ç¼è¾å·¥ä»¶",
    delete: "å é¤",
    updateError: "æ´æ°å·¥ä»¶å¤±è´¥ãè¯·éè¯ã",
    deleteError: "å é¤å·¥ä»¶å¤±è´¥ãè¯·éè¯ã",
    notFound: "æªæ¾å°å·¥ä»¶",
    discardChanges: "æ¾å¼æ´æ¹ï¼",
    discardChangesDescription: "æ¨ææªä¿å­çæ´æ¹ãç¡®å®è¦æ¾å¼å®ä»¬åï¼",
    deleteConfirm: "å é¤å·¥ä»¶ï¼",
    deleteConfirmDescription: "æ­¤å·¥ä»¶å°è¢«æ°¸ä¹å é¤ã",
    noContent: "æ åå®¹",
    untitled: "æªå½å",
    titlePlaceholder: "å·¥ä»¶æ é¢",
    bodyPlaceholder: "å¨æ­¤è¾å¥åå®¹...",
    save: "ä¿å­",
    saving: "ä¿å­ä¸­...",
    loading: "å è½½ä¸­...",
    error: "å è½½å·¥ä»¶å¤±è´¥",
    titleLabel: "æ é¢",
    bodyLabel: "åå®¹",
    emptyFieldsError: "è¯·è¾å¥æ é¢æåå®¹",
    createError: "åå»ºå·¥ä»¶å¤±è´¥ãè¯·éè¯ã",
  },

  friends: {
    // Friends feature
    title: "å¥½å",
    manageFriends: "ç®¡çæ¨çå¥½ååè¿æ¥",
    sharedSessions: "å±äº«ä¼è¯",
    noSharedSessions: "ææ å±äº«ä¼è¯",
    searchTitle: "æ¥æ¾å¥½å",
    pendingRequests: "å¥½åè¯·æ±",
    myFriends: "æçå¥½å",
    noFriendsYet: "æ¨è¿æ²¡æå¥½å",
    findFriends: "æ¥æ¾å¥½å",
    remove: "å é¤",
    pendingRequest: "å¾å¤ç",
    sentOn: ({ date }: { date: string }) => `åéäº ${date}`,
    accept: "æ¥å",
    reject: "æç»",
    addFriend: "æ·»å å¥½å",
    alreadyFriends: "å·²æ¯å¥½å",
    requestPending: "è¯·æ±å¾å¤ç",
    searchInstructions: "è¾å¥ç¨æ·åæç´¢å¥½å",
    searchPlaceholder: "è¾å¥ç¨æ·å...",
    searching: "æç´¢ä¸­...",
    userNotFound: "æªæ¾å°ç¨æ·",
    noUserFound: "æªæ¾å°è¯¥ç¨æ·åçç¨æ·",
    checkUsername: "è¯·æ£æ¥ç¨æ·ååéè¯",
    howToFind: "å¦ä½æ¥æ¾å¥½å",
    findInstructions:
      "éè¿ç¨æ·åæç´¢å¥½åãæ ¹æ®ä½ çæå¡å¨è®¾ç½®ï¼ä½ å¯è½éè¦è¿æ¥æä¾æ¹æéæ©ç¨æ·åæè½ä½¿ç¨å¥½ååè½ã",
    emptyTitle: "ææ å¥½åå¨æ",
    emptyDescription: "æ·»å å¥½åä»¥å±äº«ä¼è¯ï¼å¹¶å¨è¿éæ¥çå¨æã",
    activity: "å¨æ",
    requestSent: "å¥½åè¯·æ±å·²åéï¼",
    requestAccepted: "å¥½åè¯·æ±å·²æ¥åï¼",
    requestRejected: "å¥½åè¯·æ±å·²æç»",
    friendRemoved: "å¥½åå·²å é¤",
    confirmRemove: "å é¤å¥½å",
    confirmRemoveMessage: "ç¡®å®è¦å é¤è¿ä½å¥½ååï¼",
    cannotAddYourself: "æ¨ä¸è½åèªå·±åéå¥½åè¯·æ±",
    bothMustHaveGithub: "åæ¹é½å¿é¡»è¿æ¥æéçæä¾æ¹æè½æä¸ºå¥½å",
    status: {
      none: "æªè¿æ¥",
      requested: "è¯·æ±å·²åé",
      pending: "è¯·æ±å¾å¤ç",
      friend: "å¥½å",
      rejected: "å·²æç»",
    },
    acceptRequest: "æ¥åè¯·æ±",
    removeFriend: "ç§»é¤å¥½å",
    removeFriendConfirm: ({ name }: { name: string }) =>
      `ç¡®å®è¦å° ${name} ä»å¥½ååè¡¨ä¸­ç§»é¤åï¼`,
    requestSentDescription: ({ name }: { name: string }) =>
      `æ¨çå¥½åè¯·æ±å·²åéç» ${name}`,
    requestFriendship: "è¯·æ±å ä¸ºå¥½å",
    cancelRequest: "åæ¶å¥½åè¯·æ±",
    cancelRequestConfirm: ({ name }: { name: string }) =>
      `åæ¶åéç» ${name} çå¥½åè¯·æ±ï¼`,
    denyRequest: "æç»è¯·æ±",
    nowFriendsWith: ({ name }: { name: string }) => `æ¨ç°å¨ä¸ ${name} æ¯å¥½åäº`,
    disabled: "æ­¤æå¡å¨å·²ç¦ç¨å¥½ååè½ã",
    username: {
      required: "è¯·éæ©ä¸ä¸ªç¨æ·åä»¥ä½¿ç¨å¥½ååè½ã",
      taken: "è¯¥ç¨æ·åå·²è¢«å ç¨ã",
      invalid: "è¯¥ç¨æ·åä¸å¯ç¨ã",
      disabled: "æ­¤æå¡å¨æªå¯ç¨åºäºç¨æ·åçå¥½ååè½ã",
      preferredNotAvailable: "ä½ åå¥½çç¨æ·åå¨æ­¤æå¡å¨ä¸ä¸å¯ç¨ãè¯·éæ©å¦ä¸ä¸ªã",
      preferredNotAvailableWithLogin: ({ login }: { login: string }) =>
        `ä½ åå¥½çç¨æ·å @${login} å¨æ­¤æå¡å¨ä¸ä¸å¯ç¨ãè¯·éæ©å¦ä¸ä¸ªã`,
    },
    githubGate: {
      title: "è¿æ¥ GitHub æè½ä½¿ç¨å¥½å",
      body: "å¥½ååè½ä½¿ç¨ GitHub ç¨æ·åè¿è¡æ¥æ¾ä¸åäº«ã",
      connect: "è¿æ¥ GitHub",
      notAvailable: "ä¸å¯ç¨ï¼",
      notConfigured: "æ­¤æå¡å¨æªéç½® GitHub OAuthã",
    },
    providerGate: {
      title: ({ provider }: { provider: string }) =>
        `è¿æ¥ ${provider} æè½ä½¿ç¨å¥½å`,
      body: ({ provider }: { provider: string }) =>
        `å¥½ååè½ä½¿ç¨ ${provider} ç¨æ·åè¿è¡æ¥æ¾ä¸åäº«ã`,
      connect: ({ provider }: { provider: string }) => `è¿æ¥ ${provider}`,
      notAvailable: "ä¸å¯ç¨ï¼",
      notConfigured: ({ provider }: { provider: string }) =>
        `æ­¤æå¡å¨æªéç½® ${provider} OAuthã`,
    },
  },

  usage: {
    // Usage panel strings
    today: "ä»å¤©",
    last7Days: "è¿å» 7 å¤©",
    last30Days: "è¿å» 30 å¤©",
    totalTokens: "æ»ä»¤çæ°",
    totalCost: "æ»è´¹ç¨",
    tokens: "ä»¤ç",
    cost: "è´¹ç¨",
    usageOverTime: "ä½¿ç¨è¶å¿",
    byModel: "ææ¨¡å",
    noData: "ææ ä½¿ç¨æ°æ®",
    errors: {
      notAuthenticated: "è¯·åç»å½ä»¥æ¥çä½¿ç¨æåµã",
      failedToLoad: "æ æ³å è½½ä½¿ç¨æåµã",
    },
  },

  profiles: {
    title: "éç½®æä»¶",
    subtitle: "ç®¡çæ¨çéç½®æä»¶",
    sessionUses: ({ profile }: { profile: string }) => `æ­¤ä¼è¯ä½¿ç¨ï¼${profile}`,
    profilesFixedPerSession:
      "éç½®æä»¶å¨æ¯ä¸ªä¼è¯ä¸­æ¯åºå®çãè¦ä½¿ç¨ä¸åçéç½®æä»¶ï¼è¯·å¯å¨æ°ä¼è¯ã",
    noProfile: "æ éç½®æä»¶",
    noProfileDescription: "åå»ºéç½®æä»¶ä»¥ç®¡çæ¨çç¯å¢è®¾ç½®",
    addProfile: "æ·»å éç½®æä»¶",
    addProfileTitle: "æ·»å éç½®æä»¶æ é¢",
    editProfile: "ç¼è¾éç½®æä»¶",
    profileName: "éç½®æä»¶åç§°",
    enterName: "è¾å¥éç½®æä»¶åç§°",
    baseURL: "åºç¡ URL",
    authToken: "è®¤è¯ä»¤ç",
    enterToken: "è¾å¥è®¤è¯ä»¤ç",
    model: "æ¨¡å",
    defaultModel: "é»è®¤æ¨¡å",
    tmuxSession: "tmux ä¼è¯",
    enterTmuxSession: "è¾å¥ tmux ä¼è¯åç§°",
    tmuxTempDir: "tmux ä¸´æ¶ç®å½",
    enterTmuxTempDir: "è¾å¥ tmux ä¸´æ¶ç®å½",
    tmuxUpdateEnvironment: "æ´æ° tmux ç¯å¢",
    deleteConfirm: ({ name }: { name: string }) =>
      `ç¡®å®è¦å é¤éç½®æä»¶â${name}âåï¼`,
    nameRequired: "éç½®æä»¶åç§°ä¸ºå¿å¡«é¡¹",
    invalidProfile: 'ä¿å­åè¯·æ£æ¥éç½®åç§°ãç¯å¢åéåé»è®¤è®¾ç½®ã',
    builtIn: "åç½®",
    custom: "èªå®ä¹",
    builtInSaveAsHint: "ä¿å­åç½®éç½®æä»¶ä¼åå»ºä¸ä¸ªæ°çèªå®ä¹éç½®æä»¶ã",
    builtInNames: {
      anthropic: "Anthropicï¼é»è®¤ï¼",
      deepseek: "DeepSeekï¼æ¨çï¼",
      zai: "Z.AI (GLM-4.6)",
      minimax: "MiniMax (M3.1 Flash)",
      minimaxCn: "MiniMax (M3.1 Flash, CN)",
      codex: "Codexï¼é»è®¤ï¼",
      openai: "OpenAI (GPT-5)",
      azureOpenai: "Azure OpenAI",
      gemini: "Geminiï¼é»è®¤ï¼",
      geminiApiKey: "Geminiï¼API å¯é¥ï¼",
      geminiVertex: "Gemini (Vertex AI)",
    },
    groups: {
      favorites: "æ¶è",
      custom: "ä½ çéç½®æä»¶",
      builtIn: "åç½®éç½®æä»¶",
    },
    actions: {
      viewEnvironmentVariables: "ç¯å¢åé",
      addToFavorites: "æ·»å å°æ¶è",
      removeFromFavorites: "ä»æ¶èä¸­ç§»é¤",
      editProfile: "ç¼è¾éç½®æä»¶",
      duplicateProfile: "å¤å¶éç½®æä»¶",
      deleteProfile: "å é¤éç½®æä»¶",
    },
    copySuffix: "(å¯æ¬)",
    duplicateName: "å·²å­å¨ååéç½®æä»¶",
    setupInstructions: {
      title: "è®¾ç½®è¯´æ",
      viewCloudGuide: "æ¥çå®æ¹è®¾ç½®æå",
    },
    machineLogin: {
      title: "éè¦å¨è®¾å¤ä¸ç»å½",
      subtitle: "æ­¤éç½®æä»¶ä¾èµæéè®¾å¤ä¸ç CLI ç»å½ç¼å­ã",
      status: {
        loggedIn: "å·²ç»å½",
        notLoggedIn: "æªç»å½",
      },
      claudeCode: {
        title: "Claude Code",
        instructions: "è¿è¡ `claude`ï¼ç¶åè¾å¥ `/login` ç»å½ã",
        warning: "æ³¨æï¼è®¾ç½® `ANTHROPIC_AUTH_TOKEN` ä¼è¦ç CLI ç»å½ã",
      },
      codex: {
        title: "Codex",
        instructions: "è¿è¡ `codex login` ç»å½ã",
      },
      geminiCli: {
        title: "Gemini CLI",
        instructions: "è¿è¡ `gemini auth` ç»å½ã",
      },
    },
    requirements: {
      secretRequired: "æºå¯",
      configured: "å·²å¨è®¾å¤ä¸éç½®",
      notConfigured: "æªéç½®",
      checking: "æ£æ¥ä¸­â¦",
      missingConfigForProfile: ({ env }: { env: string }) =>
        `æ­¤éç½®æä»¶è¦æ±å¨æ¬æºéç½® ${env}ã`,
      modalTitle: "éè¦æºå¯",
      modalBody:
        "æ­¤éç½®éè¦æºå¯ã\n\næ¯æçéé¡¹ï¼\nâ¢ ä½¿ç¨è®¾å¤ç¯å¢ï¼æ¨èï¼\nâ¢ ä½¿ç¨åºç¨è®¾ç½®ä¸­ä¿å­çæºå¯\nâ¢ ä»ä¸ºæ¬æ¬¡ä¼è¯è¾å¥æºå¯",
      sectionTitle: "è¦æ±",
      sectionSubtitle: "è¿äºå­æ®µç¨äºé¢æ£æ¥å°±ç»ªç¶æï¼é¿åæå¤å¤±è´¥ã",
      secretEnvVarPromptDescription:
        "è¾å¥æéçç§å¯ç¯å¢åéåç§°ï¼ä¾å¦ OPENAI_API_KEYï¼ã",
      modalHelpWithEnv: ({ env }: { env: string }) =>
        `æ­¤éç½®éè¦ ${env}ãè¯·éæ©ä¸é¢çä¸ä¸ªéé¡¹ã`,
      modalHelpGeneric: "æ­¤éç½®éè¦æºå¯ãè¯·éæ©ä¸é¢çä¸ä¸ªéé¡¹ã",
      chooseOptionTitle: "éæ©ä¸ä¸ªéé¡¹",
      machineEnvStatus: {
        theMachine: "è®¾å¤",
        checkFor: ({ env }: { env: string }) => `æ£æ¥ ${env}`,
        checking: ({ env }: { env: string }) => `æ­£å¨æ£æ¥ ${env}â¦`,
        found: ({ env, machine }: { env: string; machine: string }) =>
          `å¨${machine}ä¸æ¾å° ${env}`,
        notFound: ({ env, machine }: { env: string; machine: string }) =>
          `å¨${machine}ä¸æªæ¾å° ${env}`,
      },
      machineEnvSubtitle: {
        checking: "æ­£å¨æ£æ¥å®æ¤è¿ç¨ç¯å¢â¦",
        found: "å·²å¨è®¾å¤çå®æ¤è¿ç¨ç¯å¢ä¸­æ¾å°ã",
        notFound: "è¯·å¨è®¾å¤çå®æ¤è¿ç¨ç¯å¢ä¸­è®¾ç½®å®å¹¶éå¯å®æ¤è¿ç¨ã",
      },
      options: {
        none: {
          title: "æ ",
          subtitle: "ä¸éè¦æºå¯æ CLI ç»å½ã",
        },
        machineLogin: {
          subtitle: "éè¦å¨ç®æ è®¾å¤ä¸éè¿ CLI ç»å½ã",
          longSubtitle: "éè¦å¨ç®æ è®¾å¤ä¸ç»å½å°æé AI åç«¯ç CLIã",
        },
        useMachineEnvironment: {
          title: "ä½¿ç¨è®¾å¤ç¯å¢",
          subtitleWithEnv: ({ env }: { env: string }) =>
            `ä»å®æ¤è¿ç¨ç¯å¢ä¸­ä½¿ç¨ ${env}ã`,
          subtitleGeneric: "ä»å®æ¤è¿ç¨ç¯å¢ä¸­ä½¿ç¨æºå¯ã",
        },
        useSavedSecret: {
          title: "ä½¿ç¨å·²ä¿å­çæºå¯",
          subtitle: "å¨åºç¨ä¸­éæ©ï¼ææ·»å ï¼ä¸ä¸ªå·²ä¿å­çæºå¯ã",
        },
        enterOnce: {
          title: "è¾å¥æºå¯",
          subtitle: "ä»ä¸ºæ¬æ¬¡ä¼è¯ç²è´´æºå¯ï¼ä¸ä¼ä¿å­ï¼ã",
        },
      },
      secretEnvVar: {
        title: "æºå¯ç¯å¢åé",
        subtitle: "è¾å¥æ­¤æä¾æ¹ææçæºå¯ç¯å¢åéåï¼ä¾å¦ OPENAI_API_KEYï¼ã",
        label: "ç¯å¢åéå",
      },
      sections: {
        machineEnvironment: "è®¾å¤ç¯å¢",
        useOnceTitle: "ä»ä½¿ç¨ä¸æ¬¡",
        useOnceLabel: "è¾å¥æºå¯",
        useOnceFooter: "ä»ä¸ºæ¬æ¬¡ä¼è¯ç²è´´æºå¯ãä¸ä¼ä¿å­ã",
      },
      actions: {
        useMachineEnvironment: {
          subtitle: "ä½¿ç¨è®¾å¤ä¸å·²å­å¨çå¯é¥å¼å§ã",
        },
        useOnceButton: "ä»ä½¿ç¨ä¸æ¬¡ï¼ä»æ¬æ¬¡ä¼è¯ï¼",
      },
    },
    defaultPermissionMode: {
      title: "é»è®¤æéæ¨¡å¼",
      descriptions: {
        default: "è¯¢é®æé",
        acceptEdits: "èªå¨æ¹åç¼è¾",
        plan: "æ§è¡ååè§å",
        bypassPermissions: "è·³è¿æææé",
      },
    },
    defaultBackend: {
        title: 'é»è®¤ AI åç«¯',
        footer: 'éæ©æ­¤éç½®æä»¶ä¸æªéæ©å¶ä»åç«¯æ¶ï¼æ°ä¼è¯å°ä½¿ç¨æ­¤åç«¯å¯å¨ã',
        noneTitle: 'æ é»è®¤å¼',
        noneSubtitle: 'Happier å°ç§å¸¸éæ©åç«¯ã',
        selectedSubtitle: 'ä½¿ç¨æ­¤éç½®æä»¶å¯å¨ä¼è¯æ¶ä½¿ç¨ã',
    },
    defaultPermissions: {
      title: "é»è®¤æé",
      footer:
        "å½éæ©æ­¤éç½®æä»¶æ¶ï¼ä¸ºæ°ä¼è¯è¦çè´¦å·çº§é»è®¤æéã",
      accountDefaultSubtitle: ({ label }: { label: string }) =>
        `è´¦å·é»è®¤ï¼${label}`,
      useAccountDefault: "ä½¿ç¨è´¦å·é»è®¤",
      currently: ({ label }: { label: string }) => `å½åï¼${label}`,
    },
    defaultStorage: {
      title: "é»è®¤ä¼è¯ç±»å",
      footer: "å½éæ©æ­¤éç½®æä»¶æ¶ï¼ä¸ºæ°ä¼è¯è¦çè´¦å·çº§é»è®¤ç Happier/ç´è¿ä¼è¯ç±»åã",
      accountDefaultSubtitle: ({ label }: { label: string }) => `è´¦å·é»è®¤ï¼${label}`,
      useAccountDefault: "ä½¿ç¨è´¦å·é»è®¤å¼",
      currently: ({ label }: { label: string }) => `å½åï¼${label}`,
    },
    aiBackend: {
      title: "AI åç«¯",
      selectAtLeastOneError: "è³å°éæ©ä¸ä¸ª AI åç«¯ã",
      claudeSubtitle: "Claude å½ä»¤è¡",
      codexSubtitle: "Codex å½ä»¤è¡",
      opencodeSubtitle: "OpenCode å½ä»¤è¡",
      geminiSubtitleExperimental: "Gemini å½ä»¤è¡ï¼å®éªï¼",
      auggieSubtitle: "Auggie å½ä»¤è¡",
      qwenSubtitleExperimental: "Qwen Code å½ä»¤è¡ï¼å®éªï¼",
      kimiSubtitleExperimental: "Kimi Code å½ä»¤è¡ï¼å®éªï¼",
      kiloSubtitleExperimental: "Kilo å½ä»¤è¡ï¼å®éªï¼",
      kiroSubtitleExperimental: "Kiro å½ä»¤è¡ï¼å®éªï¼",
      devinSubtitleExperimental: "Devin å½ä»¤è¡ï¼å®éªï¼",
      agySubtitleExperimental: "Antigravity å½ä»¤è¡ï¼å®éªï¼",
      fxSubtitleExperimental: "FX å½ä»¤è¡ï¼å®éªï¼",
      droidSubtitleExperimental: "Factory Droid å½ä»¤è¡ï¼å®éªï¼",
      codebuddySubtitleExperimental: "CodeBuddy Code å½ä»¤è¡ï¼å®éªï¼",
      customAcpSubtitleExperimental: "èªå®ä¹ ACP å½ä»¤è¡ï¼å®éªï¼",
      grokSubtitleExperimental: "Grok Build å½ä»¤è¡ï¼å®éªï¼",
      piSubtitleExperimental: "Pi å½ä»¤è¡ï¼å®éªï¼",
      copilotSubtitleExperimental: "GitHub Copilot CLIï¼å®éªï¼",
      cursorSubtitleExperimental: "Cursor Agent CLIï¼å®éªï¼",
    },
    tmux: {
      title: "tmux",
      spawnSessionsTitle: "å¨ tmux ä¸­å¯å¨ä¼è¯",
      spawnSessionsEnabledSubtitle: "ä¼è¯å°å¨æ°ç tmux çªå£ä¸­å¯å¨ã",
      spawnSessionsDisabledSubtitle:
        "ä¼è¯å°å¨æ®é shell ä¸­å¯å¨ï¼æ  tmux éæï¼",
      isolatedServerTitle: "éç¦»ç tmux æå¡å¨",
      isolatedServerEnabledSubtitle: "å¨éç¦»ç tmux æå¡å¨ä¸­å¯å¨ä¼è¯ï¼æ¨èï¼ã",
      isolatedServerDisabledSubtitle: "å¨é»è®¤ç tmux æå¡å¨ä¸­å¯å¨ä¼è¯ã",
      sessionNamePlaceholder: "çç©º = å½å/æè¿ä¼è¯",
      tempDirPlaceholder: "çç©ºä»¥èªå¨çæ",
    },
    previewMachine: {
      title: "é¢è§è®¾å¤",
      itemTitle: "ç¨äºç¯å¢åéé¢è§çè®¾å¤",
      selectMachine: "éæ©è®¾å¤",
      resolveSubtitle: "ä»ç¨äºé¢è§ä¸é¢è§£æåçå¼ï¼ä¸ä¼æ¹åå·²ä¿å­çåå®¹ï¼ã",
      selectSubtitle: "éæ©è®¾å¤ä»¥é¢è§ä¸é¢è§£æåçå¼ã",
    },
    environmentVariables: {
      title: "ç¯å¢åé",
      addVariable: "æ·»å åé",
      namePlaceholder: "åéåï¼ä¾å¦ MY_CUSTOM_VARï¼",
      valuePlaceholder: "å¼ï¼ä¾å¦ my-value æ ${MY_VAR}ï¼",
      validation: {
        nameRequired: "è¯·è¾å¥åéåã",
        invalidNameFormat:
          "åéåå¿é¡»ç±å¤§åå­æ¯ãæ°å­åä¸åçº¿ç»æï¼ä¸ä¸è½ä»¥æ°å­å¼å¤´ã",
        duplicateName: "è¯¥åéå·²å­å¨ã",
      },
      card: {
        valueLabel: "å¼ï¼",
        fallbackValueLabel: "å¤ç¨å¼ï¼",
        valueInputPlaceholder: "å¼",
        defaultValueInputPlaceholder: "é»è®¤å¼",
        fallbackDisabledForVault: "ä½¿ç¨æºå¯ä¿ç®¡åºæ¶ï¼å¤ç¨å¼ä¼è¢«ç¦ç¨ã",
        secretNotRetrieved: "ç§å¯å¼ââåºäºå®å¨åå ä¸ä¼è¯»å",
        secretToggleLabel: "å¨ UI ä¸­éèå¼",
        secretToggleSubtitle: "å¨ UI ä¸­éèè¯¥å¼ï¼å¹¶é¿åä¸ºé¢è§ä»æºå¨è·åå®ã",
        secretToggleEnforcedByDaemon: "ç±å®æ¤è¿ç¨å¼ºå¶",
        secretToggleEnforcedByVault: "ç±æºå¯ä¿ç®¡åºå¼ºå¶",
        secretToggleResetToAuto: "éç½®ä¸ºèªå¨",
        requirementRequiredLabel: "å¿é",
        requirementRequiredSubtitle: "å½åéç¼ºå¤±æ¶ï¼é»æ­¢åå»ºä¼è¯ã",
        requirementUseVaultLabel: "ä½¿ç¨æºå¯ä¿ç®¡åº",
        requirementUseVaultSubtitle: "ä½¿ç¨å·²ä¿å­çæºå¯ï¼ä¸åè®¸å¤ç¨å¼ï¼ã",
        defaultSecretLabel: "é»è®¤æºå¯",
        overridingDefault: ({ expectedValue }: { expectedValue: string }) =>
          `æ­£å¨è¦çææ¡£é»è®¤å¼ï¼${expectedValue}`,
        useMachineEnvToggle: "ä½¿ç¨è®¾å¤ç¯å¢ä¸­çå¼",
        resolvedOnSessionStart: "ä¼è¯å¨æéè®¾å¤ä¸å¯å¨æ¶è§£æã",
        sourceVariableLabel: "æ¥æºåé",
        sourceVariablePlaceholder: "æ¥æºåéåï¼ä¾å¦ Z_AI_MODELï¼",
        checkingMachine: ({ machine }: { machine: string }) =>
          `æ­£å¨æ£æ¥ ${machine}...`,
        emptyOnMachine: ({ machine }: { machine: string }) =>
          `${machine} ä¸ä¸ºç©º`,
        emptyOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `${machine} ä¸ä¸ºç©ºï¼ä½¿ç¨å¤ç¨å¼ï¼`,
        notFoundOnMachine: ({ machine }: { machine: string }) =>
          `å¨ ${machine} ä¸æªæ¾å°`,
        notFoundOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `å¨ ${machine} ä¸æªæ¾å°ï¼ä½¿ç¨å¤ç¨å¼ï¼`,
        valueFoundOnMachine: ({ machine }: { machine: string }) =>
          `å¨ ${machine} ä¸æ¾å°å¼`,
        differsFromDocumented: ({ expectedValue }: { expectedValue: string }) =>
          `ä¸ææ¡£å¼ä¸åï¼${expectedValue}`,
      },
      preview: {
        secretValueHidden: ({ value }: { value: string }) =>
          `${value} - åºäºå®å¨å·²éè`,
        hiddenValue: "***å·²éè***",
        emptyValue: "(ç©º)",
        sessionWillReceive: ({
          name,
          value,
        }: {
          name: string;
          value: string;
        }) => `ä¼è¯å°æ¶å°ï¼${name} = ${value}`,
      },
      previewModal: {
        titleWithProfile: ({ profileName }: { profileName: string }) =>
          `ç¯å¢åé Â· ${profileName}`,
        descriptionPrefix:
          "è¿äºç¯å¢åéä¼å¨å¯å¨ä¼è¯æ¶åéãå¼ä¼éè¿å®æ¤è¿ç¨è§£æäº",
        descriptionFallbackMachine: "æéè®¾å¤",
        descriptionSuffix: "ã",
        emptyMessage: "è¯¥éç½®æä»¶æªè®¾ç½®ç¯å¢åéã",
        checkingSuffix: "ï¼æ£æ¥ä¸­â¦ï¼",
        detail: {
          fixed: "åºå®",
          machine: "è®¾å¤",
          checking: "æ£æ¥ä¸­",
          fallback: "å¤ç¨",
          missing: "ç¼ºå¤±",
        },
      },
    },
    delete: {
      title: "å é¤éç½®",
      message: ({ name }: { name: string }) =>
        `ç¡®å®è¦å é¤"${name}"åï¼æ­¤æä½æ æ³æ¤éã`,
      confirm: "å é¤",
      cancel: "åæ¶",
    },
  },

  secrets: {
    addTitle: "æ°çæºå¯",
    savedTitle: "å·²ä¿å­çæºå¯",
    badgeReady: "æºå¯",
    badgeRequired: "éè¦æºå¯",
    missingForProfile: ({ env }: { env: string | null }) =>
      `ç¼ºå°æºå¯ï¼${env ?? "æºå¯"}ï¼ãè¯·å¨è®¾å¤ä¸éç½®ï¼æéæ©/è¾å¥ä¸ä¸ªæºå¯ã`,
    defaultForProfileTitle: "é»è®¤æºå¯",
    defineDefaultForProfileTitle: "ä¸ºæ­¤éç½®æä»¶è®¾ç½®é»è®¤æºå¯",
    addSubtitle: "æ·»å å·²ä¿å­çæºå¯",
    noneTitle: "æ ",
    noneSubtitle: "ä½¿ç¨è®¾å¤ç¯å¢ï¼æä¸ºæ¬æ¬¡ä¼è¯è¾å¥æºå¯",
    emptyTitle: "æ²¡æå·²ä¿å­çæºå¯",
    emptySubtitle:
      "æ·»å ä¸ä¸ªï¼ä»¥å¨ä¸è®¾ç½®è®¾å¤ç¯å¢åéçæåµä¸ä½¿ç¨éè¦æºå¯çéç½®ã",
    savedHiddenSubtitle: "å·²ä¿å­ï¼å¼å·²éèï¼",
    defaultLabel: "é»è®¤",
    fields: {
      name: "åç§°",
      value: "å¼",
    },
    placeholders: {
      nameExample: "ä¾å¦ï¼Work OpenAI",
      valueExample: "sk-...",
    },
    validation: {
      nameRequired: "åç§°ä¸ºå¿å¡«é¡¹ã",
      valueRequired: "å¼ä¸ºå¿å¡«é¡¹ã",
    },
    actions: {
      replace: "æ¿æ¢",
      replaceValue: "æ¿æ¢å¼",
      setDefault: "è®¾ä¸ºé»è®¤",
      unsetDefault: "åæ¶é»è®¤",
    },
    prompts: {
      renameTitle: "éå½åæºå¯",
      renameDescription: "æ´æ°æ­¤æºå¯çåå¥½åç§°ã",
      replaceValueTitle: "æ¿æ¢æºå¯å¼",
      replaceValueDescription: "ç²è´´æ°çæºå¯å¼ãä¿å­åå°ä¸ä¼åæ¬¡æ¾ç¤ºã",
      deleteTitle: "å é¤æºå¯",
      deleteConfirm: ({ name }: { name: string }) =>
        `å é¤â${name}âï¼æ­¤æä½æ æ³æ¤éã`,
    },
  },

  feed: {
    // Feed notifications for friend requests and acceptances
    friendRequestFrom: ({ name }: { name: string }) =>
      `${name} åæ¨åéäºå¥½åè¯·æ±`,
    friendRequestGeneric: "æ°çå¥½åè¯·æ±",
    friendAccepted: ({ name }: { name: string }) =>
      `æ¨ç°å¨ä¸ ${name} æä¸ºäºå¥½å`,
    friendAcceptedGeneric: "å¥½åè¯·æ±å·²æ¥å",
  },
} as const;
