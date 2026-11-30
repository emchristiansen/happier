/**
 * Chinese (Traditional) translations for the Happier app
 * Values can be:
 * - String constants for static text
 * - Functions with typed object parameters for dynamic text
 */

import type { TranslationStructure } from '../_types';
import { zhHans } from './zh-Hans';

const mcpServersUxTranslationExtension = {
  mcpServersConfiguredEmptySubtitle: 'å»ºç«ä¸åä¼ºæå¨ãå¯å¥ä¸»æ© JSONï¼æå®è£æ¨è¦é è¨­ã',
  mcpServersHeroSubtitle: ({ configuredCount }: { configuredCount: number }) => `Happier ä¸­å·²è¨­å® ${configuredCount} å`,
  mcpServersHeroSubtitleEmpty: 'ä¼ºæå¨åªéå»ºç«ä¸æ¬¡ï¼å°±è½é è¦½å¶é©ç¨ä½ç½®ï¼ä¸¦å¯å¥å¶ä»å·¥å·å·²å¨ä½¿ç¨çè¨­å®ã',
  mcpServersSegmentConfigured: 'å·²è¨­å®',
  mcpServersSegmentConfiguredSubtitle: 'ä½ ç Happier ç®é',
  mcpServersSegmentDetected: 'å·²åµæ¸¬å°',
  mcpServersSegmentDetectedSubtitle: 'å¨æä¾èè¨­å®æªä¸­æ¾å°',
  mcpServersSegmentPreview: 'é è¦½',
  mcpServersSegmentPreviewSubtitle: 'éåå·¥ä½éæ®µå°åå¾çå§å®¹',
  mcpServersAdvancedTitle: 'é²é',
  mcpServersAdvancedSubtitle: 'å´æ ¼æ¨¡å¼èé©è­è¡çº',
  mcpServersDetectedDirectoryTitle: 'å°æ¡ç®é',
  mcpServersDetectedDirectorySubtitle: 'ä¾å°æ¡å±¤ç´è¨­å®ä½¿ç¨çå¯é¸å·¥ä½åè·¯å¾',
  mcpServersDetectedDirectoryPlaceholder: '/å°æ¡/è·¯å¾',
  mcpServersPreviewAgentTitle: 'å¾ç«¯',
  mcpServersPreviewMachineTitle: 'æ©å¨',
  mcpServersPreviewDeliveryTitle: 'å·¥å·å³é',
  mcpServersPreviewDirectoryTitle: 'å·¥ä½åç®é',
  mcpServersPreviewDirectorySubtitle: 'é¸æä½ æç®å¨å¶ä¸­ååå·¥ä½éæ®µçè³æå¤¾',
  mcpServersPreviewDirectoryPlaceholder: '/workspace/è·¯å¾',
  mcpServersPreviewRefreshTitle: 'éæ°æ´çé è¦½',
  mcpServersPreviewRefreshSubtitle: 'çºæ­¤æå¢è§£æ Happier èæä¾èåç MCP ä¼ºæå¨',
  mcpServersPreviewEmptyTitle: 'å°ç¡é è¦½',
  mcpServersPreviewEmptySubtitle: 'é¸æä¸åå¾ç«¯ãæ©å¨åç®éï¼ç¶å¾éæ°æ´çä»¥æª¢è¦å¯¦éçæç MCP éåã',
  mcpServersPreviewDirectoryRequired: 'è«åé¸æç®éä»¥é è¦½æ­¤å·¥ä½éæ®µã',
  mcpServersBuiltInDescription: 'å¨ Happier å·¥ä½éæ®µä¸­ä¸å¾å¯ç¨ã',
  mcpServersSourceHappier: 'Happier',
  mcpServersSourceBuiltIn: 'å§å»º',
  mcpServersSourceDetected: 'å·²åµæ¸¬å°',
  mcpServersQuickInstallTitle: 'å¿«éå®è£',
  mcpServersQuickInstallSubtitle: 'ä¸æ­¥å®è£å¸¸è¦çéç¼è MCP ä¼ºæå¨ã',
  mcpServersQuickInstallAction: 'å®è£',
  mcpServersQuickInstallEmptyTitle: 'é¸æä¸åé è¨­',
  mcpServersQuickInstallEmptySubtitle: 'é¸æä¸åæ¨è¦ç MCP ä¼ºæå¨ç¹¼çºã',
  mcpServersEditAction: 'ç·¨è¼¯',
  mcpServersDeleteAction: 'ç§»é¤',
  mcpServersAddServerFlowSubtitle: 'æåè¨­å®ä¼ºæå¨ãå¯å¥ä¸»æ© JSONï¼æå¾ç²¾é¸é è¨­éå§ã',
  mcpServersAddFlowConfigureTitle: 'è¨­å®',
  mcpServersAddFlowConfigureSubtitle: 'æåè¨­å®',
  mcpServersAddFlowImportJsonTitle: 'å¯å¥ JSON',
  mcpServersAddFlowImportJsonSubtitle: 'è²¼ä¸ä¸»æ©è¨­å®',
  mcpServersAddFlowQuickInstallTitle: 'å¿«éå®è£',
  mcpServersAddFlowQuickInstallSubtitle: 'ç²¾é¸é è¨­',
  mcpServersFieldCommandLine: 'å½ä»¤å',
  mcpServersFieldCommandLinePlaceholder: 'npx -y @modelcontextprotocol/server-playwright',
  mcpServersTransportLocalTitle: 'æ¬æ©å½ä»¤',
  mcpServersTransportLocalSubtitle: 'å¨æé¸æ©å¨ä¸å·è¡',
  mcpServersTransportHttpTitle: 'é ç«¯ HTTP',
  mcpServersTransportHttpSubtitle: 'ä¾èª HTTP ç«¯é»çæ©æ¥',
  mcpServersTransportSseTitle: 'é ç«¯ SSE',
  mcpServersTransportSseSubtitle: 'ä¾èªä¼ºæå¨æ¨éäºä»¶çæ©æ¥',
  mcpServersAdvancedCommandEditorTitle: 'é²éå½ä»¤ç·¨è¼¯å¨',
  mcpServersAdvancedCommandEditorSubtitle: 'æåæåå½ä»¤èå¼æ¸',
  mcpServersCancelSubtitle: 'é¢éèä¸å²å­æ­¤èç¨¿',
  mcpServersImportJsonTitle: 'è²¼ä¸ MCP ä¸»æ© JSON',
  mcpServersImportJsonSubtitle: 'æåæ¯æ´ README èæ¡é¢ä¸»æ©ä¸­å¸¸è¦çæ ¼å¼ã',
  mcpServersImportJsonPlaceholder: '{"mcpServers":{"æ¸¬è©¦":{"command":"npx","args":["-y","@playwright/mcp@latest"]}}}',
  mcpServersImportJsonErrorTitle: 'å¯å¥é¯èª¤',
  mcpServersImportJsonWarningsTitle: 'å¯å¥è­¦å',
  mcpServersImportJsonEmptyTitle: 'å°æªè§£æåºä¼ºæå¨',
  mcpServersImportJsonEmptySubtitle: 'è²¼ä¸ä¸»æ© MCP JSONï¼ä»¥ä¾¿å¨å¯å¥åé è¦½ä¼ºæå¨ã',
  mcpServersImportJsonAction: 'å¯å¥ä¼ºæå¨',
  mcpServersImportMappingSavedSecret: 'ä½¿ç¨å·²å²å­çå¯é°',
  mcpServersImportMappingMachineEnv: 'ä½¿ç¨æ©å¨ç°å¢è®æ¸',
  mcpServersImportSecretNamePlaceholder: 'å·²å²å­çå¯é°åç¨±',
  mcpServersImportSecretValuePlaceholder: 'å·²å²å­çå¯é°å¼',
  mcpServersImportMachineEnvPlaceholder: 'ENV_VAR_NAME',
  mcpServersImportMappingMissingSecretName: ({ input }: { input: string }) => `è«è¼¸å¥ ${input} çå·²å²å­å¯é°åç¨±ã`,
  mcpServersImportMappingMissingSecretValue: ({ input }: { input: string }) => `è«è¼¸å¥ ${input} çå·²å²å­å¯é°å¼ï¼æåæçºæ©å¨ç°å¢è®æ¸ã`,
  mcpServersImportMappingMissingMachineEnvName: ({ input }: { input: string }) => `è«è¼¸å¥ ${input} çæ©å¨ç°å¢è®æ¸åç¨±ã`,
  mcpServersAuthSavedSecret: 'å·²å²å­çå¯é°',
  mcpServersAuthMachineEnv: 'æ©å¨ç°å¢è®æ¸',
  mcpServersAuthPlainText: 'ç´æå­',
  mcpServersAuthUnknown: 'æªç¥é©è­',
  mcpServersAuthNone: 'ç¡é©è­',
  mcpServersScopeAllMachines: 'æææ©å¨',
  mcpServersScopeMachine: 'æ©å¨',
  mcpServersScopeWorkspace: 'å·¥ä½å',
  mcpServersScopeProviderProject: 'æä¾èå°æ¡è¨­å®',
  mcpServersScopeProviderUser: 'æä¾èä½¿ç¨èè¨­å®',
  mcpServersScopeBuiltIn: 'å§å»º',
  mcpServersStatusActive: 'åç¨ä¸­',
  mcpServersStatusAvailable: 'å¯ç¨',
  mcpServersStatusUnavailable: 'ä¸å¯ç¨',
  mcpServersStatusDetected: ({ provider }: { provider: string }) => `å·²å¨ ${provider} ä¸­åç¨`,
  mcpServersStatusDisabledInProvider: ({ provider }: { provider: string }) => `å·²å¨ ${provider} ä¸­åç¨`,
  mcpServersEditorAppliesTo: 'é©ç¨æ¼',
  mcpServersEditorAppliesToSubtitle: 'é¸æ Happier é è¨­æå°æ­¤ä¼ºæå¨æ°å¢å°åªè£¡ã',
  mcpServersAddApplyRule: 'æ°å¢é©ç¨è¦å',
  mcpServersAddApplyRuleSubtitle: 'é¸ææ­¤ä¼ºæå¨é è¨­æé©ç¨çä½ç½®ã',
  mcpServersAddApplyRuleHelp: 'å²å­æ­¤é©ç¨è¦åï¼ä½¿å¶æçºæ­¤ä¼ºæå¨è¨­å®çä¸é¨åã',
  mcpServersAddApplyRuleSave: 'å²å­é©ç¨è¦å',
  mcpServersDeliveryNativeTitle: 'åç MCP',
  mcpServersDeliveryNativeSubtitle: 'æ­¤å¾ç«¯æå° Happier å·¥å·ä½çºåç MCP ä¼ºæå¨æ¥æ¶ã',
  mcpServersDeliveryShellBridgeTitle: 'Happier Shell æ©æ¥',
  mcpServersDeliveryShellBridgeSubtitle: 'æ­¤å¾ç«¯éé `happier tools` æ©æ¥å¼å« Happier å·¥å·ã',
  mcpServersDeliveryUnsupportedTitle: 'ä¸æ¯æ´',
  mcpServersDeliveryUnsupportedSubtitle: 'æ­¤å¾ç«¯ç®åä¸ææ¥æ¶ Happier å·¥å·ã',
} as const;

const newSessionMcpTranslationExtension = {
  mcpChipLabel: 'MCP',
  mcpChipLabelWithCount: ({ count }: { count: number }) => `MCP ${count}`,
  mcpModalTitle: 'MCP ä¼ºæå¨',
  mcpModalSubtitle: ({ machineName, directory }: { machineName: string; directory: string }) =>
    `é è¦½ ${machineName} ä¸ ${directory} å¯ç¨ç MCP ä¼ºæå¨ã`,
  mcpManagedToggleTitle: 'åç®¡ MCP ä¼ºæå¨',
  mcpManagedToggleSubtitle: 'ç¶åç®¡ MCP ä¼ºæå¨å¯ç¨æ¼æ­¤å·¥ä½éæ®µæå°å¶ç´å¥ã',
  mcpOpenSettingsTitle: 'éå MCP è¨­å®',
  mcpOpenSettingsSubtitle: 'ç®¡çå·²è¨­å®çä¼ºæå¨ãç¶å®èå¯å¥é¸é ã',
  mcpUnavailableNoContextTitle: 'è«åé¸ææ©å¨èç®é',
  mcpUnavailableNoContextSubtitle: 'MCP é è¦½éè¦åææä¾ç®æ¨æ©å¨èå·¥ä½åç®éã',
  mcpSelectedSectionTitle: 'å·²é¸å',
  mcpAvailableSectionTitle: 'å¯ç¨',
  mcpUnavailableSectionTitle: 'ä¸å¯ç¨',
  mcpDetectedSectionTitle: 'å¨ä¾æåè¨­å®ä¸­åµæ¸¬å°',
  mcpDetectedSectionTitleForAgent: ({ agentName }: { agentName: string }) => `å¨ ${agentName} è¨­å®ä¸­åµæ¸¬å°`,
  mcpDetectedEmptyTitle: 'æªåµæ¸¬å° MCP ä¼ºæå¨',
  mcpDetectedEmptySubtitle: 'æ´æ°ä»¥æææ­¤æ©å¨ä¸çä¾æåè¨­å®æªã',
  mcpDetectedUnsupportedTitle: 'åµæ¸¬å°ç MCP ä¼ºæå¨ä¸å¯ç¨',
  mcpDetectedUnsupportedSubtitle: 'æ´æ°æ­¤æ©å¨ä¸ç Happier ä»¥åç¨ä¾æåè¨­å®ææã',
  mcpHappierSectionTitle: 'Happier MCP ä¼ºæå¨',
  mcpHappierEmptyTitle: 'Happier ä¸­æªå®ç¾© MCP ä¼ºæå¨',
  mcpHappierEmptySubtitle: 'å¨è¨­å®ä¸­å®ç¾© MCP ä¼ºæå¨ä»¥å¨å·¥ä½éæ®µä¸­ä½¿ç¨ã',
  mcpReasonActiveByDefault: 'é è¨­åå«',
  mcpReasonForcedIncluded: 'ç±è¨­å®è¦æ±',
  mcpReasonForcedExcluded: 'å·²ç±è¨­å®æé¤',
  mcpReasonManagedDisabled: 'åç®¡ MCP ä¼ºæå¨å·²åç¨',
  mcpReasonBindingDisabled: 'å·²ç±ä¼ºæå¨ç¶å®åç¨',
  mcpReasonAvailablePortable: 'é©ç¨æ¼æ­¤å·¥ä½éæ®µ',
  mcpReasonNotPortable: 'ä¸é©ç¨æ¼æ­¤å·¥ä½éæ®µ',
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
    title: 'å·¥ä½éæ®µåè¡¨å¯åº¦',
    subtitle: 'é¸æå·¥ä½éæ®µå¨å´éæ¬ä¸­çé¡¯ç¤ºæ¹å¼',
    detailed: 'è©³ç´°',
    detailedDescription: 'å«é ­åèçæçå®æ´å°ºå¯¸å',
    cozy: 'ä¸­ç­',
    cozyDescription: 'æ´å°çå«é ­åå',
    narrow: 'çªç',
    narrowDescription: 'å«å¾®åé ­åççªå',
  },
} as const;

const zhHantAcpCatalogSettingsExtension = {
    acpCatalog: 'ACP å¾ç«¯',
    acpCatalogSubtitle: 'ç®¡çå§å»ºèèªè¨ ACP å¾ç«¯',
    acpCatalogBuiltIn: 'å§å»º ACP',
    acpCatalogBuiltInFooter: 'å§å»ºçéç¨ ACP ä»£çå®ç¾©å¨å±äº«ç®éä¸­ï¼ä¸¦ééå±äº« ACP å·è¡éæ®µå·è¡ã',
    acpCatalogBackends: 'èªè¨å¾ç«¯',
    acpCatalogBackendsFooter: 'æ¯åèªè¨å¾ç«¯é½æ¯ä¸åå¯é¸æçãç¸å®¹ ACP ç CLI å®ç¾©ï¼ææèªå·±çååå¨ãé è¨­å¼èé©è­è¨­å®ã',
    acpCatalogBackendsEmptyTitle: 'æ²æèªè¨ ACP å¾ç«¯',
    acpCatalogBackendsEmptySubtitle: 'æ°å¢ä¸åå¾ç«¯ä»¥å»ºç«å¯é¸æçèªè¨ ACP å¾ç«¯ã',
    acpCatalogAddBackend: 'æ°å¢ ACP å¾ç«¯',
    acpCatalogAddBackendSubtitle: 'å»ºç«èªè¨ ACP å¾ç«¯',
    acpCatalogBackendEditorTitle: 'ACP å¾ç«¯',
    acpCatalogBasics: 'åºç¤',
    acpCatalogLauncher: 'ååå¨',
    acpCatalogEnv: 'ç°å¢',
    acpCatalogAddEnv: 'æ°å¢ç°å¢è®æ¸',
    acpCatalogAddEnvSubtitle: 'å²å­å­é¢å¼æç¹«çµå·²å²å­çå¯é°',
    acpCatalogEnvEmptyTitle: 'æ²æç°å¢è®æ¸',
    acpCatalogEnvEmptySubtitle: 'çºæ­¤å¾ç«¯æ°å¢ååæè®æ¸ã',
    acpCatalogAuth: 'é©è­',
    acpCatalogAuthSupport: 'é©è­æ¯æ´',
    acpCatalogAuthParser: 'çæè§£æå¨',
    acpCatalogCapabilities: 'è½å',
    acpCatalogTransportProfile: 'å³è¼¸è¨­å®',
    acpCatalogSupportsLoadSession: 'æ¯æ´æ¢å¾©å·¥ä½éæ®µ',
    acpCatalogSupportsModes: 'æ¯æ´æ¨¡å¼',
    acpCatalogSupportsModels: 'æ¯æ´æ¨¡å',
    acpCatalogSupportsConfigOptions: 'æ¯æ´è¨­å®é¸é ',
    acpCatalogPromptImageSupport: 'æç¤ºåçæ¯æ´',
    acpCatalogFieldId: 'ID',
    acpCatalogFieldName: 'åç¨±',
    acpCatalogFieldTitle: 'æ¨é¡',
    acpCatalogFieldDescription: 'èªªæ',
    acpCatalogFieldCommand: 'å½ä»¤',
    acpCatalogFieldArgs: 'å¼æ¸ï¼æ¯è¡ä¸åï¼',
    acpCatalogMachineLoginKey: 'æ©å¨ç»å¥éé°',
    acpCatalogDocsUrl: 'æä»¶ URL',
    acpCatalogLoginCommand: 'ç»å¥å½ä»¤',
    acpCatalogLoginArgs: 'ç»å¥å¼æ¸ï¼æ¯è¡ä¸åï¼',
    acpCatalogStatusCommand: 'çæå½ä»¤æ¨è¨ï¼æ¯è¡ä¸åï¼',
    acpCatalogDefaultMode: 'é è¨­æ¨¡å¼',
    acpCatalogDefaultModel: 'é è¨­æ¨¡å',
    acpCatalogDeleteBackendTitle: 'åªé¤ ACP å¾ç«¯ï¼',
    acpCatalogDeleteBackendConfirm: ({ name }: { name: string }) => `åªé¤ã${name}ãï¼`,
    acpCatalogValidationFailed: 'ACP ç®éè¨­å®ç¡æã',
} as const;

const acpCatalogTranslationExtension = {
  settings: zhHantAcpCatalogSettingsExtension,
  newSession: {},
} as const;

const memoryEmbeddingsTranslationExtension = {
  status: {
    embeddingsTitle: 'åµå¥å·è¡ç°å¢',
    embeddingsProviderTitle: 'åµå¥æä¾è',
    embeddingsModelTitle: 'åµå¥æ¨¡å',
    embeddingsDisabled: 'åµå¥å·²åç¨',
    embeddingsReady: 'åµå¥å·²å°±ç·',
    embeddingsDownloading: 'åµå¥æ¨¡åæ­£å¨ä¸è¼',
    embeddingsFallback: 'åµå¥ä¸å¯ç¨ï¼æ¹ç¨ç´æå­åé',
    embeddingsUnavailable: 'åµå¥ä¸å¯ç¨',
    embeddingsError: 'åµå¥åå§åå¤±æ',
    embeddingsProviderLocal: 'æ¬æ©æ¨¡å',
    embeddingsProviderOpenAiCompatible: 'ç¸å®¹ OpenAI çç«¯é»',
  },
  embeddings: {
    groupTitle: 'åµå¥',
    groupFooter:
      'é¸ç¨ï¼å¯ééæ¬æ©æ¨¡åæä½ èªå·±ç OpenAI ç¸å®¹ç«¯é»ä¾æåæ·±åº¦æå°çæåºææã',
    mode: {
      title: 'åµå¥æ¨¡å¼',
      options: {
        disabledTitle: 'éé',
        disabledSubtitle: 'æ·±åº¦æå°åä½¿ç¨æå­æåº',
        balancedTitle: 'å¹³è¡¡',
        balancedSubtitle: 'å¿«éé©è­éçæ¬æ©é è¨­',
        longContextTitle: 'é·ä¸ä¸æ',
        longContextSubtitle: 'æ´é©åæ´å¤§çå°è©±çæ®µ',
        qualityTitle: 'åè³ª',
        qualitySubtitle: 'ç¨æ¼è©ä¼°çè¼é«ææ¬æ¬æ©é è¨­',
        customTitle: 'èªè¨',
        customSubtitle: 'é¸æä½ èªå·±çæä¾èèæ¨¡å',
      },
    },
    provider: {
      title: 'æä¾è',
      options: {
        localTitle: 'æ¬æ©æ¨¡å',
        localSubtitle: 'ç± Happier ç®¡çï¼ä¸¦å¨é¦æ¬¡ä½¿ç¨æä¸è¼',
        openAiCompatibleTitle: 'ç¸å®¹ OpenAI çç«¯é»',
        openAiCompatibleSubtitle: 'ä½¿ç¨ä½ èªå·±çåµå¥ä¼ºæå¨è API éé°',
      },
    },
    notSet: 'æªè¨­å®',
    secretSet: 'å·²è¨­å®',
    secretNotSet: 'æªè¨­å®',
    queryPrefixTitle: 'æ¥è©¢åç¶´',
    queryPrefixPromptBody: 'å¨åµå¥ä¹åéå å°ä½¿ç¨èæå°æ¥è©¢çé¸ç¨åç¶´ã',
    documentPrefixTitle: 'æä»¶åç¶´',
    documentPrefixPromptBody: 'å¨åµå¥ä¹åéå å°å·²ç´¢å¼è¨æ¶åå¡çé¸ç¨åç¶´ã',
    openAi: {
      baseUrlTitle: 'åºç¤ URL',
      baseUrlPromptBody: 'è¼¸å¥ç¸å®¹ OpenAI çåµå¥ç«¯é»åºç¤ URLã',
      modelTitle: 'é ç«¯æ¨¡å',
      modelPromptBody: 'è¼¸å¥è¦åé ç«¯ç«¯é»è«æ±çåµå¥æ¨¡å IDã',
      apiKeyTitle: 'API éé°',
      apiKeyPromptBody: 'è¼¸å¥é ç«¯åµå¥ç«¯é»ä½¿ç¨ç API éé°ã',
      dimensionsTitle: 'ç¶­åº¦',
      dimensionsPromptBody: 'æ¯æ´æ­¤è¨­å®çç«¯é»å¯é¸çè¼¸åºç¶­åº¦è¦å¯«ã',
    },
    advanced: {
      ftsWeightTitle: 'æå­æåæ¬é',
      ftsWeightPromptBody: 'åä½µçµææ SQLite å¨ææåçç¸å°æ¬éã',
      embeddingWeightTitle: 'åµå¥æåæ¬é',
      embeddingWeightPromptBody: 'åä½µçµææåµå¥ç¸ä¼¼åº¦çç¸å°æ¬éã',
    },
  },
} as const;

const promptLibraryUxRefinementTranslationExtension = {
  zhHant: {
    promptsSubtitle: 'å¯éç¨çæç¤ºæä»¶',
    skillsSubtitle: 'å¯éç¨çæè½å¥ä»¶',
    addPrompt: 'æ°å¢æç¤º',
    addPromptSubtitle: 'å»ºç«æ°çæç¤ºæä»¶',
    addSkill: 'æ°å¢æè½',
    addSkillSubtitle: 'å»ºç«æ°çæè½å¥ä»¶',
    newTemplateSubtitle: 'å»ºç«å¯éç¨çæç·æ¨¡æ¿',
    noPrompts: 'å°ç¡æç¤º',
    noPromptsSubtitle: 'åå»ºç«ä¸åæç¤ºï¼æè½éå§å»ºç«æ¨¡æ¿èç³»çµ±æç¤ºè£åå§å®¹ã',
    noSkills: 'å°ç¡æè½',
    noSkillsSubtitle: 'å»ºç«æè½å¥ä»¶ä»¥éç¨ SKILL.md æä»¤ã',
    imported: 'å·²å¯å¥',
    builtIn: 'å§å»º',
    general: 'ä¸è¬',
    promptNameLabel: 'æç¤ºåç¨±',
    promptContent: 'æç¤ºå§å®¹',
    skillNameLabel: 'æè½åç¨±',
    skillContent: 'SKILL.md å§å®¹',
    supportingFiles: 'æ¯æ´æªæ¡',
    supportingFilesEmptyTitle: 'å°ç¡æ¯æ´æªæ¡',
    supportingFilesEmptySubtitle: 'æ°å¢å¯éç¨æªæ¡ï¼è®å®åèæ­¤æè½ä¸èµ·å¯åºã',
    supportingFilesSaveFirstTitle: 'è«åå²å­æ­¤æè½',
    supportingFilesSaveFirstSubtitle: 'åå»ºç«æè½ï¼åå å¥æ¯æ´æªæ¡ã',
    addSupportingFile: 'æ°å¢æ¯æ´æªæ¡',
    addSupportingFileSubtitle: 'å¨æ­¤æè½å¥ä»¶ä¸­å»ºç«å¦ä¸åæªæ¡',
    editSupportingFile: 'ç·¨è¼¯æ¯æ´æªæ¡',
    newSupportingFile: 'æ°çæ¯æ´æªæ¡',
    supportingFilePathLabel: 'æªæ¡è·¯å¾',
    supportingFilePathPlaceholder: 'templates/review.md',
    supportingFileContent: 'æªæ¡å§å®¹',
    supportingFileTextSubtitle: 'æå­æª',
    supportingFileBinarySubtitle: 'äºé²ä½æªæ¡ Â· åä¾å¯åº',
    deleteSupportingFileTitle: 'åªé¤æ¯æ´æªæ¡ï¼',
    deleteSupportingFileConfirm: 'éæå¾æè½å¥ä»¶ç§»é¤æ­¤æªæ¡ã',
    linkedAssetsCount: ({ count }: { count: number }) => `${count} åå¯åº`,
    manageExternalAssets: 'ç®¡çå¤é¨è³ç¢',
    deleteLibraryItemTitle: 'åªé¤è³æåº«é ç®ï¼',
    deleteLibraryItemBody: 'éæå¾è³æåº«ç§»é¤è©²é ç®ï¼ä¸¦è§£é¤åç§å®çæ¨¡æ¿æç³»çµ±æç¤ºè£åå§å®¹ã',
    folders: 'è³æå¤¾',
    foldersSubtitle: 'ç¨å·åè³æå¤¾æ´çæç¤ºèæè½',
    addFolder: 'æ°å¢è³æå¤¾',
    addFolderSubtitle: 'çºè³æåº«é ç®å»ºç«å¯éç¨è³æå¤¾',
    foldersEmptyTitle: 'å°ç¡è³æå¤¾',
    foldersEmptySubtitle: 'å»ºç«è³æå¤¾ä¾æ´çæç¤ºèæè½ã',
    renameFolder: 'éæ°å½åè³æå¤¾',
    deleteFolderTitle: 'åªé¤è³æå¤¾ï¼',
    deleteFolderBody: 'éæç§»é¤ç®åä½¿ç¨æ­¤è³æå¤¾çæç¤ºèæè½ä¸çè³æå¤¾ææ´¾ã',
    folderUsageCount: ({ count }: { count: number }) => `${count} åé ç®`,
    folderLabel: 'è³æå¤¾',
    folderPlaceholder: 'è³æå¤¾åç¨±',
    tagsLabel: 'æ¨ç±¤',
    tagsPlaceholder: 'æ¨ç±¤ä¸, æ¨ç±¤äº',
    addToStackSubtitle: 'é¸æè¦å å¥æ­¤èçæç¤ºææè½',
    externalAssetsImportAction: 'å¯å¥',
    externalAssetsLinkedTo: ({ title }: { title: string }) => `å·²é£çµå° ${title}`,
    externalAssetsExportTarget: 'ç®æ¨',
    externalAssetsInstallMethod: 'å®è£æ¹å¼',
    externalAssetsInstallMethodCopy: 'è¤è£½æªæ¡',
    externalAssetsInstallMethodCopySubtitle: 'å°ç¨ç«å¯æ¬å¯«å¥æé¸ç®æ¨ä½ç½®',
    externalAssetsInstallMethodSymlink: 'ç¬¦èé£çµï¼å»ºè­°ï¼',
    externalAssetsInstallMethodSymlinkSubtitle: 'å°ç®æ¨é£çµå° Happier ç®¡ççå¯æ¬ï¼æ¹ä¾¿å¾çºæ´æ°',
    registriesAddGitSourceSubtitle: 'æ°å¢ Git å²å­åº«ææ¬æ©æª¢åºä½çºç»éä¾æº',
    registriesSourceTitleLabel: 'ä¾æºæ¨é¡',
    registriesSourceUrlLabel: 'å²å­åº« URL ææ¬æ©è·¯å¾',
    registriesSearchLabel: 'æå°ç»é',
    registriesSearchPlaceholder: 'æå°æè½ï¼ä¾å¦ï¼designï¼',
    registriesItemSource: 'ä¾æºå²å­åº«',
    registriesItemPath: 'ç»éè·¯å¾',
    registriesItemFiles: 'æ¯æ´æªæ¡',
    registriesItemPreview: 'SKILL.md é è¦½',
    registriesItemPreviewUnavailable: 'éåç»éé ç®æ²æå¯ç¨ç SKILL.md é è¦½ã',
    registriesItemImportSubtitle: 'å°éåæè½å¥ä»¶å¯å¥ Happier è³æåº«',
    registriesItemInstallAction: 'å®è£å°æ©å¨',
    registriesItemInstallConfirmTitle: 'è¦å®è£éåç»éé ç®åï¼',
    registriesItemInstallConfirmBody: 'éæåææè½å¯å¥ä½ çè³æåº«ï¼ç¶å¾å®è£å°æé¸æ©å¨ç®æ¨ã',
    templateTargetPromptLabel: 'æç¤º',
    templateTargetPromptPlaceholder: 'é¸ææç¤º',
    editSelectedPrompt: 'ç·¨è¼¯æé¸æç¤º',
    editSelectedPromptDisabled: 'è«åé¸ææç¤º',
    templateNameLabel: 'æ¨¡æ¿åç¨±',
    templateTokenLabel: 'æç·å½ä»¤',
    templatesEmptyTitle: 'å°ç¡æ¨¡æ¿',
    templatesEmptySubtitle: 'å»ºç«æç·æ¨¡æ¿ä»¥å¿«éæå¥æç¤ºã',
    librarySearchPlaceholder: 'æå°è³æåº«',
  },
} as const;

const sessionHandoffTranslationExtensions = {
  'zh-Hant': {
    transferSessionData: {
      title: "å³è¼¸å·¥ä½éæ®µè³æ",
      subtitle: "å°æ­¤å·¥ä½éæ®µçå°è©±è¨éè¤è£½å°å¦ä¸å°æ©å¨ãå¦æé£è£¡å·²æè¨éï¼è«ééæ­¤é¸é ã",
      checking: "æ­£å¨æª¢æ¥å©å°æ©å¨æ¯å¦æ¯æ´â¦",
      agentRequiresTransfer: "æ­¤æºæ§é«éè¦å¨æ©å¨ä¹éå³è¼¸å·¥ä½éæ®µè³æã",
      updateRequired: "è«æ´æ°å©å°æ©å¨ä¸ç Happier ä»¥ééæ­¤é¸é ã",
      sessionMissing: "ç®æ¨æ©å¨ä¸æ²ææ­¤å·¥ä½éæ®µçå°è©±è¨éãè«éåãå³è¼¸å·¥ä½éæ®µè³æãå¾éè©¦ã",
      workspaceRequiresTransfer: "è«éåãå³è¼¸å·¥ä½éæ®µè³æãä»¥è¤è£½æåæ­¥å·¥ä½åæªæ¡ã",
    },
    activeWarning: {
      title: 'æ­¤å·¥ä½éæ®µä»å¨éå°è£ç½®ä¸å·è¡',
      message: 'éå§ç§»äº¤åï¼Happier æåå¨éå°è£ç½®ä¸åæ­¢æ­¤å·¥ä½éæ®µï¼åå°å¶è½ç§»å°æé¸è£ç½®ã',
      confirm: 'å¨æ­¤åæ­¢ä¸¦ç§»äº¤',
    },
    progress: {
      title: 'æ­£å¨ç§»äº¤å·¥ä½éæ®µ',
      message: 'æ­£å¨æºåç®æ¨æ©å¨ä¸¦ç§»åå·¥ä½éæ®µçæã',
      planned: 'å·²è¦å',
      transferred: 'å·²å³è¼¸',
      remaining: 'å©é¤',
      timeline: {
        scanSource: 'ææä¾æº',
        plan: 'è¦åè®æ´',
        transferBlobs: 'å³è¼¸æªæ¡',
        stageTarget: 'æºåç®æ¨',
        apply: 'å¥ç¨è®æ´',
        importSession: 'å¯å¥å·¥ä½éæ®µ',
        finalize: 'å®æ',
      },
    },
    failure: {
      title: 'å·¥ä½éæ®µç§»äº¤å¤±æ',
      message: 'ç¡æ³å®æç§»äº¤ãä½ å¯ä»¥éæ°åè©¦éæ¬¡å³è¼¸ã',
    },
    recovery: {
      title: 'éå°è£ç½®ä¸çå·¥ä½éæ®µå¨ç§»äº¤å®æåå·²åæ­¢',
      messageAfterSourceStop:
        'Happier å·²ç¶å¨éå°è£ç½®ä¸åæ­¢äºæ­¤å·¥ä½éæ®µï¼ä½æªè½å¨ç®æ¨è£ç½®ä¸å®æååãä½ å¯ä»¥å¨æ­¤éæ°ååï¼æå¨æ¢å¾©ç®æ¨è£ç½®æéç¶­æåæ­¢çæã',
      restartOnSource: 'å¨ä¾æºç«¯éæ°åå',
      keepStopped: 'ä¿æåæ­¢',
    },
  },
} as const;

const settingsSessionHandoffTranslationExtensions = {
  'zh-Hant': {
    title: 'å·¥ä½éæ®µç§»äº¤',
    groupTitle: 'å·¥ä½éæ®µç§»äº¤',
    groupFooter: 'é¸æå¨æ©å¨ä¹éç§»åå·¥ä½éæ®µæä½¿ç¨çé è¨­é¸é ã',
    entrySubtitle: 'éåç§»äº¤é è¨­å¼',
    workspaceTransfer: {
      groupTitle: 'å·¥ä½åå³è¼¸',
      groupFooter: 'æ±ºå®ç§»äº¤ææ¯å¦è¦è¤è£½å·¥ä½åï¼ä»¥åé è¨­å¦ä½èçè¡çªã',
      title: 'å³è¼¸å·¥ä½å',
      enabledSubtitle: 'é è¨­å°å·¥ä½åè¤è£½å°ç®æ¨æ©å¨ã',
      disabledSubtitle: 'é è¨­ä¿æç®æ¨å·¥ä½åä¸è®ã',
      strategy: {
        title: 'å·¥ä½åå³è¼¸ç­ç¥',
        subtitle: 'é¸æå³è¼¸å®æ´å¿«ç§ï¼æåªåæ­¥è®æ´ã',
        transferSnapshotTitle: 'å³è¼¸å¿«ç§',
        transferSnapshotSubtitle: 'å¯åºä¸¦å³è¼¸å®æ´çå·¥ä½åå¿«ç§ã',
        syncChangesTitle: 'åæ­¥è®æ´',
        syncChangesSubtitle: 'æ¯è¼ä¾æºèç®æ¨å·¥ä½åï¼åªå¥ç¨æéçå®åè®æ´ã',
      },
    },
    conflictPolicy: {
      title: 'å·¥ä½åè¡çªç­ç¥',
      subtitle: 'é¸æç¶ç®æ¨è·¯å¾å·²å­å¨æè¦æéº¼èçã',
      createSiblingCopyTitle: 'å»ºç«åå±¤å¯æ¬',
      createSiblingCopySubtitle: 'ä¿çç¾æç®æ¨è·¯å¾ï¼ä¸¦çºéæ¬¡ç§»äº¤å»ºç«ä¸ä»½åå±¤å¯æ¬ã',
      replaceExistingTitle: 'åä»£ç¾æè·¯å¾',
      replaceExistingSubtitle: 'ç¢ºèªå¾åä»£ç¾æç®æ¨è·¯å¾ã',
    },
    includeIgnoredMode: {
      title: 'å¿½ç¥çæªæ¡',
      subtitle: 'é¸æå¨å³è¼¸å·¥ä½åæå¦ä½èçè¢« git å¿½ç¥çæªæ¡ã',
      excludeTitle: 'æé¤å¿½ç¥çæªæ¡',
      excludeSubtitle: 'é è¨­ç¥éå¿½ç¥çæªæ¡ã',
      includeSelectedTitle: 'åå«é¸åçå¿½ç¥æªæ¡',
      includeSelectedSubtitle: 'åªè¤è£½ç¬¦åå·²è¨­å® glob çå¿½ç¥è·¯å¾ã',
      globsTitle: 'å¿½ç¥æªæ¡åå« glob',
      globsPlaceholder: 'dist/**, .env.local',
    },
    directTargetMode: {
      title: 'ç´æ¥å·¥ä½éæ®µç®æ¨æ¨¡å¼',
      subtitle: 'é¸æå¨ç§»äº¤ç´æ¥å·¥ä½éæ®µææå·è¡çåä½ã',
      groupTitle: 'ç´æ¥å·¥ä½éæ®µç§»äº¤',
      groupFooter: 'åå¨ä¾æºå·¥ä½éæ®µç®åçºç´æ¥æ¨¡å¼æé©ç¨ã',
      keepDirectTitle: 'ä¿æç´æ¥æ¨¡å¼',
      keepDirectSubtitle: 'ç¶ä¾æåæ¯æ´æï¼å°ç®æ¨æ¢å¾©çºç´æ¥å·¥ä½éæ®µã',
      convertToPersistedTitle: 'è½æçº Happier',
      convertToPersistedSubtitle: 'å¯å¥éå­ç¨¿ä¸¦ä»¥ Happier å·¥ä½éæ®µç¹¼çºã',
    },
  },
} as const;

type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends (...args: infer Args) => infer Return
        ? (...args: Args) => Return
        : T[K] extends readonly unknown[]
            ? T[K]
            : T[K] extends object
                ? DeepPartial<T[K]>
                : T[K];
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function deepMerge<T>(base: T, overrides: DeepPartial<T>): T {
    if (!isPlainObject(base) || !isPlainObject(overrides)) return (overrides ?? base) as T;

    const baseRecord = base as Record<string, unknown>;
    const result: Record<string, unknown> = { ...baseRecord };
    for (const [key, value] of Object.entries(overrides as Record<string, unknown>)) {
        if (value === undefined) continue;
        const baseValue = baseRecord[key];
        result[key] = isPlainObject(baseValue) && isPlainObject(value)
            ? deepMerge(baseValue, value)
            : value;
    }
    return result as T;
}

/**
 * Chinese plural helper function
 * @param options - Object containing count, singular, and plural forms
 * @returns The appropriate form based on count
 */
function plural({ count, singular, plural }: { count: number; singular: string; plural: string }): string {
    return count === 1 ? singular : plural;
}

const zhHantOverrides: DeepPartial<TranslationStructure> = {
    attachments: {
        alerts: {
            cameraPermissionDeniedTitle: 'éè¦ç¸æ©æ¬é',
            cameraPermissionDeniedBody: 'è«å¨è£ç½®è¨­å®ä¸­åè¨±å­åç¸æ©ä»¥æç§ã',
        },
    },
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
          composerAbortConfirm: 'ç¢ºèªä¸­æ­¢',
          composerFocus: 'èç¦è¼¸å¥æ¡',
          composerSendImmediate: 'åæå³éæ¹å¼ï¼æé / å¼å°ï¼',
            composerSendInterrupt: 'ä¸­æ·ä¸¦å³é',
            composerSendAlternateAfterSend: "å³éä¸¦éå§å¦ä¸å / éå",
          composerSendPending: 'å³éå°å¾èçä½å',
          commandPaletteOpen: 'éåå½ä»¤é¢æ¿',
          modeCycle: 'åææ¨¡å¼',
          shortcutsHelpOpen: 'éåå¿«æ·éµèªªæ',
          sessionNew: 'å»ºç«æ°å·¥ä½éæ®µ',
          sessionMruNext: 'ä¸ä¸åæè¿å·¥ä½éæ®µ',
          sessionMruPrevious: 'ä¸ä¸åæè¿å·¥ä½éæ®µ',
          sessionVisibleNext: 'ä¸ä¸åå¯è¦å·¥ä½éæ®µ',
            sessionVisiblePrevious: 'ä¸ä¸åå¯è¦å·¥ä½éæ®µ',
            sessionsRowMoveUp: 'Move selected row up',
            sessionsRowMoveDown: 'Move selected row down',
            sessionsRowMoveToFolder: 'Move selected row to folder',
            sessionsRowMoveToWorkspaceRoot: 'Move selected row to workspace root',
            sessionsSelectionToggleFocused: 'é¸åç¦é»æå¨çå·¥ä½éæ®µ',
            sessionsSelectionExtendUp: 'åä¸å»¶ä¼¸å·¥ä½éæ®µé¸åç¯å',
            sessionsSelectionExtendDown: 'åä¸å»¶ä¼¸å·¥ä½éæ®µé¸åç¯å',
            sessionsSelectionSelectAll: 'é¸åææå¯è¦å·¥ä½éæ®µ',
            sessionsSelectionClear: 'æ¸é¤å·¥ä½éæ®µé¸åç¯å',
          settingsOpen: 'éåè¨­å®',
          transcriptScrollBottom: 'æ²åå°è½éåºé¨',
          transcriptScrollPageDown: 'è½éåä¸ç¿»é ',
          transcriptScrollPageUp: 'è½éåä¸ç¿»é ',
          transcriptScrollTop: 'æ²åå°è½éé é¨',
      },
  },

    automations: {
        form: {
            placeholders: {
                name: 'ç¸½çµæè¿æ´»å',
                description: 'çµ¦èªå·±çåè¨»',
            },
            schedule: {
                cronTitle: 'Cron è¡¨éå¼',
            },
            sentence: {
                run: 'å·è¡',
                every: 'æ¯é',
                onSchedule: 'ææç¨',
                runEvery: 'å·è¡éé',
                minutes: 'åé',
                presets: 'é è¨­',
                intervalUnits: {
                    minutes: 'åé',
                    hours: 'å°æ',
                    days: 'å¤©',
                },
                cronFieldGuide: {
                    minute: 'åé',
                    hour: 'å°æ',
                    dayOfMonth: 'æ¥æ',
                    month: 'æä»½',
                    weekday: 'ææ',
                },
                useCron: 'æ¹ç¨ cron è¡¨éå¼',
                useInterval: 'åæå°éé',
                addNotes: 'æ°å¢åè¨»',
                notes: 'åè¨»',
                localTimezone: 'æ¬å°æé',
                scheduleControlA11y: 'ç·¨è¼¯èªååæç¨',
                intervalValue: ({ minutes }: { minutes: number }) => {
                    if (minutes % (24 * 60) === 0) return `${minutes / (24 * 60)} å¤©`;
                    if (minutes === 60) return '1 å°æ';
                    if (minutes % 60 === 0) return `${minutes / 60} å°æ`;
                    return `${minutes} åé`;
                },
                intervalCadence: ({ minutes }: { minutes: number }) => {
                    if (minutes % (24 * 60) === 0) return `æ¯ ${minutes / (24 * 60)} å¤©`;
                    if (minutes === 60) return 'æ¯å°æ';
                    if (minutes % 60 === 0) return `æ¯ ${minutes / 60} å°æ`;
                    return `æ¯ ${minutes} åé`;
                },
                cronPresets: {
                    weekdays9am: 'å·¥ä½æ¥ 9:00',
                    hourly: 'æ¯å°æ',
                    monday9am: 'é±ä¸ 9:00',
                    dailyMidnight: 'æ¯å¤©åå¤',
                },
                cronCadences: {
                    weekdays9am: 'å·¥ä½æ¥ 9:00',
                    hourly: 'æ¯å°æ',
                    monday9am: 'æ¯é±ä¸ 9:00',
                    dailyMidnight: 'æ¯å¤©åå¤',
                },
                cronCadenceExpression: ({ expression }: { expression: string }) => `æ cron æç¨ ${expression}`,
                timezone: ({ timezone }: { timezone: string }) => `æåï¼${timezone}`,
            },
        },
        session: {
            emptyTitle: 'æ«ç¡èªåå',
            emptyBody: 'æ°å¢èªååä»¥å°æç¨è¨æ¯å å¥æ­¤å·¥ä½éæ®µä½åã',
            addAutomation: 'æ°å¢èªåå',
            failedToLoad: 'è¼å¥èªååå¤±æã',
        },
        screen: {
            emptyTitle: 'æ«ç¡èªåå',
            emptyBody: 'å¯å¾ãæ°å»ºå·¥ä½éæ®µãæµç¨å»ºç«ï¼ä»¥å¨ä½ çè£ç½®ä¸å·è¡æç¨å·¥ä½éæ®µã',
            createAutomationA11y: 'å»ºç«èªåå',
        },
    },
    tabs: {
        // Tab navigation labels
        inbox: 'æ¶ä»¶å£',
        friends: 'å¥½å',
        sessions: 'å·¥ä½éæ®µ',
        settings: 'è¨­å®',
    },

    transcript: {

      quote: {

        action: 'å¼ç¨',

        actionA11y: 'å¨è¨æ¯ä¸­å¼ç¨æé¸æå­',

      },

      selection: {

        enterA11y: 'é²å¥é¸åæ¨¡å¼',

        exitA11y: 'éåºé¸åæ¨¡å¼',

        rowA11y: ({ role, preview }: { role: string; preview: string }) => `${role}: ${preview}`,

        selectedCount: ({ count }: { count: number }) => count === 1 ? 'å·²é¸å 1 åè¨æ¯' : `å·²é¸å ${count} åè¨æ¯`,

        selectAll: 'å¨é¸',

        deselectAll: 'åæ¶å¨é¸',

        cancel: 'åæ¶',

        copy: 'è¤è£½',

        copyA11y: ({ count }: { count: number }) => count === 1 ? 'è¤è£½ 1 åè¨æ¯' : `è¤è£½ ${count} åè¨æ¯`,

        send: 'å³é',

        sendA11y: ({ count }: { count: number }) => count === 1 ? 'å° 1 åè¨æ¯å³éå°å¦ä¸åå·¥ä½éæ®µ' : `å° ${count} åè¨æ¯å³éå°å¦ä¸åå·¥ä½éæ®µ`,

        copySuccess: 'å·²è¤è£½',

        copyFailed: 'è¤è£½å¤±æ',

        sendTo: {

          modalTitle: 'å³éå°å·¥ä½éæ®µ',

          modalSubtitle: 'å°é¸åçè¨æ¯éå å°å¦ä¸åå·¥ä½éæ®µèç¨¿',

          newSession: 'æ°å·¥ä½éæ®µ',

          newSessionSubtitle: 'éå å°æ°å·¥ä½éæ®µèç¨¿',

          searchPlaceholder: 'æå°å·¥ä½éæ®µ...',

          noResults: 'æ²æç¸ç¬¦çå·¥ä½éæ®µ',

          currentExcluded: 'ç®åå·¥ä½éæ®µæªé¡¯ç¤º',

          preview: 'é è¦½',

          previewNote: 'éæé¡¯ç¤ºå¨ç®æ¨è¼¸å¥åä¸­',

          addNote: 'å å¥åè¨»ï¼é¸å¡«ï¼',

          addNotePlaceholder: 'è¼¸å¥è¦å å¨åé¢çåè¨»...',

          send: 'å³é',

          cancel: 'åæ¶',

          sendFailed: 'å³éå¤±æ',

          sendSuccessNavigating: 'å·²å³é â æ­£å¨éåå·¥ä½éæ®µ',

        },

      },

      progress: {

        catchingUp: 'æ­£å¨è¿½è¶â¦',

      },

      unsupportedContent: {
        unparsedUserMessage: 'ç¡æ³è§£æçä½¿ç¨èè¨æ¯',
        unparsedAgentMessage: 'ç¡æ³è§£æçå©æè¨æ¯',
        unsupportedAgentOutput: 'ä¸æ¯æ´çè¼¸åº',
        unsupportedTranscriptRecord: 'ä¸æ¯æ´çè¨é',
      },

    },


    inbox: {
        // Inbox screen
        emptyTitle: 'é½èçå®äº',
        emptyDescription: 'ç®åæ²æå¾èççè«æ±ææ´æ°ã',
        errors: 'é¯èª¤',
        markAllRead: 'å¨é¨æ¨ç¤ºçºå·²è®',
        openInbox: 'éåæ¶ä»¶å£',
        updates: 'åæ',
        actionOperations: {
            sections: { inProgress: 'é²è¡ä¸­', needsAttention: 'éè¦èç', recent: 'æè¿' },
            clearRecent: 'æ¸é¤æè¿è¨é',
            status: { accepted: 'å·²æ¥å', running: 'å·è¡ä¸­', succeeded: 'å·²æå', failed: 'å¤±æ', cancelled: 'å·²åæ¶', reconnecting: 'æ­£å¨éæ°é£ç·', unavailable: 'çæç¡æ³ä½¿ç¨', setupNeedsAttention: 'å·¥ä½éæ®µå·²å»ºç«ï¼è¨­å®éè¦èç' },
            empty: 'é·æéå·è¡çæä½æé¡¯ç¤ºå¨éè£¡ã',
            openHint: 'éåæä½è©³ç´°è³è¨',
            stop: 'åæ­¢',
            dismiss: 'é±è',
            stopFailed: 'ç¡æ³åæ­¢æ­¤æä½ãå®å¯è½ä»å¨å·è¡ã',
            detail: { status: 'çæ', progress: 'é²åº¦', error: 'é¯èª¤', warning: 'è­¦å', result: 'çµæ', recoveryReference: 'å¾©ååç§' },
        },
    },

    memorySearchSettings: {
        disabled: {
            title: 'è¨æ¶æå°å·²åç¨',
            openFeatureSettings: 'éååè½è¨­å®',
        },
        screen: {
            machineLabel: ({ machine }: { machine: string }) => `è£ç½®ï¼${machine}`,
            searchPlaceholder: 'æå°è¨æ¶',
            enableLocalSearch: 'åç¨æ¬æ©è¨æ¶æå°',
            emptyResults: 'å°ç¡è¨æ¶æå°çµæ',
        },
        status: {
            title: 'æ¬æ©ç´¢å¼çæ',
            diskUsageTitle: 'ç£ç¢ç¨é',
            disabled: 'æ­¤æ©å¨ä¸çæ¬æ©è¨æ¶æå°å·²åç¨',
            readyLight: 'æ­¤æ©å¨ä¸çè¼éç´¢å¼å·²å°±ç·',
            readyDeep: 'æ­¤æ©å¨ä¸çæ·±åº¦ç´¢å¼å·²å°±ç·',
            unavailableLight: 'æ­¤æ©å¨ä¸çè¼éç´¢å¼å°æªå°±ç·',
            unavailableDeep: 'æ­¤æ©å¨ä¸çæ·±åº¦ç´¢å¼å°æªå°±ç·',
            diskUsageUnavailable: 'ç¡æ³åå¾ç£ç¢ç¨é',
            embeddingsTitle: 'åµå¥å·è¡éæ®µ',
            embeddingsProviderTitle: 'åµå¥æä¾è',
            embeddingsModelTitle: 'åµå¥æ¨¡å',
            embeddingsDisabled: 'åµå¥å·²åç¨',
            embeddingsReady: 'åµå¥å·²å°±ç·',
            embeddingsDownloading: 'åµå¥æ¨¡åä¸è¼ä¸­',
            embeddingsFallback: 'åµå¥ä¸å¯ç¨ï¼æ¹ç¨åæå­å¾åæ¨¡å¼',
            embeddingsUnavailable: 'åµå¥ä¸å¯ç¨',
            embeddingsError: 'åµå¥åå§åå¤±æ',
            embeddingsProviderLocal: 'æ¬æ©æ¨¡å',
            embeddingsProviderOpenAiCompatible: 'OpenAI ç¸å®¹ç«¯é»',
        },
        embeddings: {
            modelTitle: 'åµå¥æ¨¡å',
            promptBody: 'è¼¸å¥æ¬æ© transformers æ¨¡å idã',
            ...memoryEmbeddingsTranslationExtension.embeddings,
            groupTitle: 'åµå¥',
            groupFooter: 'é¸ç¨ï¼ééæ¬æ©æ¨¡åæä½ èªå·±ç OpenAI ç¸å®¹ç«¯é»æåæ·±åº¦æå°æåºã',
            mode: {
                title: 'åµå¥æ¨¡å¼',
                options: {
                    disabledTitle: 'éé',
                    disabledSubtitle: 'æ·±åº¦æå°ä½¿ç¨åæå­æåº',
                    balancedTitle: 'å¹³è¡¡',
                    balancedSubtitle: 'å¿«éä¸ç¶é©è­çæ¬æ©é è¨­',
                    longContextTitle: 'é·ä¸ä¸æ',
                    longContextSubtitle: 'æ´é©åè¼å¤§çå°è©±çæ®µ',
                    qualityTitle: 'åè³ª',
                    qualitySubtitle: 'ç¨æ¼è©ä¼°çè¼é«ææ¬æ¬æ©é è¨­',
                    customTitle: 'èªè¨',
                    customSubtitle: 'é¸æä½ èªå·±çæä¾èèæ¨¡å',
                },
            },
            provider: {
                title: 'æä¾è',
                options: {
                    localTitle: 'æ¬æ©æ¨¡å',
                    localSubtitle: 'ç± Happier ç®¡çï¼é¦æ¬¡ä½¿ç¨æä¸è¼',
                    openAiCompatibleTitle: 'OpenAI ç¸å®¹ç«¯é»',
                    openAiCompatibleSubtitle: 'ä½¿ç¨ä½ èªå·±çåµå¥ä¼ºæå¨è API éé°',
                },
            },
            notSet: 'æªè¨­å®',
            secretSet: 'å·²è¨­å®',
            secretNotSet: 'æªè¨­å®',
            queryPrefixTitle: 'æ¥è©¢åç¶´',
            queryPrefixPromptBody: 'é¸ç¨ï¼å¨åµå¥åéå å°ä½¿ç¨èæå°æ¥è©¢åçåç¶´ã',
            documentPrefixTitle: 'æä»¶åç¶´',
            documentPrefixPromptBody: 'é¸ç¨ï¼å¨åµå¥åéå å°å·²ç´¢å¼è¨æ¶åå¡åçåç¶´ã',
            openAi: {
                baseUrlTitle: 'åºç¤ URL',
                baseUrlPromptBody: 'è¼¸å¥ OpenAI ç¸å®¹åµå¥ç«¯é»çåºç¤ URLã',
                modelTitle: 'é ç«¯æ¨¡å',
                modelPromptBody: 'è¼¸å¥è¦åé ç«¯ç«¯é»è«æ±ç embeddings æ¨¡å IDã',
                apiKeyTitle: 'API éé°',
                apiKeyPromptBody: 'è¼¸å¥é ç«¯åµå¥ç«¯é»ä½¿ç¨ç API éé°ã',
                dimensionsTitle: 'ç¶­åº¦',
                dimensionsPromptBody: 'é¸ç¨ï¼çºæ¯æ´çç«¯é»è¦å¯«è¼¸åºç¶­åº¦ã',
            },
            advanced: {
                ftsWeightTitle: 'æå­æåºæ¬é',
                ftsWeightPromptBody: 'æ··åçµææ SQLite å¨ææåºçç¸å°æ¬éã',
                embeddingWeightTitle: 'åµå¥æåºæ¬é',
                embeddingWeightPromptBody: 'æ··åçµææåµå¥ç¸ä¼¼åº¦çç¸å°æ¬éã',
            },
        },
        budgets: {
            groupTitle: 'ç£ç¢éé¡',
            groupFooter: 'éå¶æ¬å°è¨æ¶ç´¢å¼å¯ä½¿ç¨çç£ç¢ç©ºéï¼ç¡ååæ¶ï¼ã',
            lightTitle: 'è¼éç´¢å¼éé¡',
            lightPromptTitle: 'è¼éç´¢å¼éé¡',
            lightPromptBody: 'æ­¤è£ç½®ä¸è¼éï¼æè¦åçï¼ç´¢å¼çæå¤§ MBã',
            deepTitle: 'æ·±åº¦ç´¢å¼éé¡',
            deepPromptTitle: 'æ·±åº¦ç´¢å¼éé¡',
            deepPromptBody: 'æ­¤è£ç½®ä¸æ·±åº¦ï¼åå¡ï¼ç´¢å¼çæå¤§ MBã',
        },
        privacy: {
            groupTitle: 'é±ç§',
            groupFooter: 'å¨åç¨è¨æ¶æå°æåªé¤æ¬æ©è¡çç´¢å¼èæ¨¡åå¿«åã',
            deleteOnDisableTitle: 'åç¨æåªé¤',
            deleteOnDisableSubtitle: 'ééè¨æ¶æå°æç§»é¤æ¬æ©ç´¢å¼èå¿«å',
        },
        indexContents: {
            groupTitle: 'ç´¢å¼å§å®¹',
            title: 'å¯æå°å§å®¹',
            subtitle: ({ sessions, lightShards, deepChunks }: { sessions: number; lightShards: number; deepChunks: number }) =>
                `${sessions} åå·¥ä½éæ®µ Â· ${lightShards} åè¼éåç Â· ${deepChunks} åæ·±åº¦åå¡`,
        },
        queue: {
            groupTitle: 'åå¡«èä½å',
            title: 'ç´¢å¼ä½å',
            subtitle: ({ selected, queued, indexing, indexed, empty, failed, waiting }: { selected: number; queued: number; indexing: number; indexed: number; empty: number; failed: number; waiting: number }) =>
                `${selected} åå·²é¸å Â· ${queued} åä½åä¸­ Â· ${indexing} åç´¢å¼ä¸­ Â· ${indexed} åå·²ç´¢å¼ Â· ${empty} åç©ºç½ Â· ${failed} åå¤±æ Â· ${waiting} åç­å¾ä¸­`,
            workerPhase: ({ phase }: { phase: string }) => `ç®åéæ®µï¼${phase}`,
        },
        lastRun: {
            groupTitle: 'ä¸æ¬¡ç´¢å¼å·è¡',
            title: 'ä¸æ¬¡å·è¡',
            subtitle: ({ considered, processed, semanticRows, failures }: { considered: number; processed: number; semanticRows: number; failures: number }) =>
                `${considered} åå·²æª¢æ¥ Â· ${processed} åå·²èç Â· ${semanticRows} åèªæå Â· ${failures} åå¤±æ`,
        },
    },

    voiceSurface: {
        errors: {
            sendFailed: "ç¡æ³å°ä½ çè¨æ¯å³éå°å·¥ä½éæ®µã",
            sttFailed: "ç¡æ³è½å¯«ä½ èªªçå§å®¹ãè«åè©¦ä¸æ¬¡ã",
            sttTimeout: "èªé³è¾¨è­é¾æãè«æª¢æ¥ç¶²è·¯é£ç·å¾åè©¦ä¸æ¬¡ã",
            sttAuthFailed: "èªé³è¾¨è­æçµäº API éé°ãè«å¨ è¨­å® â èªé³ ä¸­æª¢æ¥éé°åå¶éå¶ã",
            sttRateLimited: "èªé³è¾¨è­å·²éå°éçéå¶ãè«ç¨ååè©¦ã",
            missingSttBaseUrl: "è«å¨ è¨­å® â èªé³ ä¸­è¨­å®èªé³è¾¨è­ä¼ºæå¨ URLã",
            missingSttApiKey: "è«å¨ è¨­å® â èªé³ ä¸­æ°å¢èªé³è¾¨è­ API éé°ã",
            recordingStartFailed: "ç¡æ³ååéº¥åé¢¨ãè«ç¢ºèªæ²æå¶ä» App æ­£å¨ä½¿ç¨ã",
            recordingStopFailed: "ç¡æ³å®æéé³ãè«åè©¦ä¸æ¬¡ã",
            deviceSttUnavailable: "æ­¤è£ç½®ä¸æ¯æ´èªé³è¾¨è­ãè«å¨ è¨­å® â èªé³ ä¸­é¸æå¶ä»èªé³è¾¨è­æä¾èã",
            speechPermissionDenied: "éº¥åé¢¨æèªé³è¾¨è­æ¬éé­æãè«å¨è£ç½®è¨­å®ä¸­åè¨±ã",
            deviceSttStartFailed: "ç¡æ³ååèªé³è¾¨è­ãè«åè©¦ä¸æ¬¡ã",
            localNeuralSttUnavailable: "æ­¤çæ¬ä¸æ¯æ´è£ç½®ç«¯èªé³è¾¨è­ãè«å¨ è¨­å® â èªé³ ä¸­é¸æå¶ä»èªé³è¾¨è­æä¾èã",
            localNeuralPackNotInstalled: "è«å¨ è¨­å® â èªé³ ä¸­ä¸è¼èªé³æ¨¡åã",
            localNeuralSttStartFailed: "ç¡æ³ååè£ç½®ç«¯èªé³è¾¨è­ãè«åè©¦ä¸æ¬¡ã",
            localNeuralAudioCaptureFailed: "éº¥åé¢¨æå¤åæ­¢ãè«åè©¦ä¸æ¬¡ã",
            ttsFailed: "ç¡æ³æ­æ¾èªé³åè¦ãè«å¨ è¨­å® â èªé³ ä¸­æª¢æ¥èªé³åæã",
            voiceAgentRequiresFeature: ({ feature }: { feature: string }) => `ä»£çæ¨¡å¼éè¦å¨ è¨­å® â åè½ ä¸­éåã${feature}ãã`,
            voiceAgentUnavailable: "æ­¤ä¼ºæå¨ä¸æ¯æ´èªé³ä»£çã",
            generic: "èªé³ç¼çåé¡ã",
        },
	        a11y: {
	            teleport: 'å³éèªé³ä»£ç',
	            toggleActivity: 'åæèªé³æ´»å',
	            clearActivity: 'æ¸é¤èªé³æ´»å',
	            bargeIn: 'æè©±',
	            cancelTurn: 'åæ¶åè¦',
	        },
	    },

    voiceActivity: {
        format: {
            voiceAgent: 'èªé³ä»£ç',
            you: 'ä½ ',
            assistant: 'å©æ',
            assistantStreaming: 'å©æâ¦',
            action: 'æä½',
            error: 'é¯èª¤',
            status: 'çæ',
            started: 'å·²éå§',
            stopped: 'å·²åæ­¢',
            errorFallback: 'é¯èª¤',
            eventFallback: 'äºä»¶',
        },
    },

    devVoiceQa: {
      menuTitle: "èªé³ QA æ¸¬è©¦å°",
      menuSubtitle: "ä½¿ç¨æå­æç¤ºé©åçå¯¦èªé³ä»£ç",
      title: "èªé³ QA æ¸¬è©¦å°",
      subtitle: "ååå·²è¨­å®çèªé³å·è¡éæ®µï¼ä¸¦å¨ä¸ä½¿ç¨éº¥åé¢¨çææ³ä¸å³éæç¤ºã",
      instructions: "ä½¿ç¨éåç«é¢ééå¯éç¾çæå­æç¤ºæ¸¬è©¦çå¯¦çæ¬å°èªé³ä»£çæ ElevenLabs å·¥ä½éæ®µãå°å·¥ä½éæ®µ ID çç©ºå³å¯ä½¿ç¨ç®åçèªé³ç®æ¨æå¨åèªé³ä»£çå·¥ä½éæ®µã",
      configurationTitle: "è¨­å®",
      configuredProvider: "å·²è¨­å®çæä¾è",
      qaProvider: "ç®å QA æä¾è",
      qaStatus: "QA çæ",
      targetSession: "ç®åç®æ¨å·¥ä½éæ®µ",
      runtimeSession: "åç¨ä¸­çå·è¡éæ®µå·¥ä½éæ®µ",
      inputsTitle: "è¼¸å¥",
      sessionIdLabel: "å·¥ä½éæ®µ ID è¦å¯«",
      sessionIdPlaceholder: "çç©ºä»¥ä½¿ç¨ç®åçèªé³ç®æ¨",
      initialContextLabel: "åå§å§å®¹",
      initialContextPlaceholder: "QA å·¥ä½éæ®µååæå³éçé¸ç¨å§å®¹",
      promptLabel: "æç¤º",
      promptPlaceholder: "è¼¸å¥ä½ æ³å³éçµ¦èªé³ä»£ççæå­",
      contextUpdateLabel: "å§å®¹æ´æ°",
      contextUpdatePlaceholder: "é¸ç¨çå¾çºå§å®¹æ´æ°",
      actionsTitle: "åä½",
      sendContext: "å³éå§å®¹",
      usesCurrentProvider: "éåæ¸¬è©¦å°ä¸å¾ä½¿ç¨ä½ ç®åçèªé³è¨­å®èçå¯¦å·è¡éæ®µæ´åã",
      localModeHint: "æ¬å° QA éè¦å° Local voice çå°è©±æ¨¡å¼è¨­çº Agentã",
      elevenLabsHint: "ElevenLabs QA éè¦åè¨­å® ElevenLabs æä¾èï¼ä¸å³æå·¥ä½éæ®µå¿é æåé£ç·ã",
      transcriptTitle: "QA è½é",
      transcriptEmpty: "å°ç¡ QA è½éã",
      activityTitle: "èªé³æ´»å",
      activityEmpty: "ç®åç QA å·¥ä½éæ®µå°æªæ·åå°èªé³æ´»åã",
    },

    runs: {
        title: 'å·è¡',
        empty: 'æ«ç¡å·è¡è¨éã',
        showFinished: 'é¡¯ç¤ºå·²å®æ',
        unknownMachine: 'æªç¥è£ç½®',
        failedToLoad: 'è¼å¥å·è¡è¨éå¤±æ',
        noMachinesAvailable: 'æ²æå¯ç¨çè£ç½®ã',
        serverTitle: ({ serverId }: { serverId: string }) => `ä¼ºæå¨ ${serverId}`,
        machinesSubtitle: 'è£ç½®',
        openMachine: 'éåè£ç½®',
        a11y: {
            toggleFinished: 'åæå·²å®æå·è¡',
            refresh: 'éæ°æ´çå·è¡',
        },
        openSession: 'éåå·¥ä½éæ®µ',
        sessionTitle: ({ sessionId }: { sessionId: string }) => `å·¥ä½éæ®µ ${sessionId}`,
        runLabel: ({ runId }: { runId: string }) => `å·è¡ ${runId}`,
        detail: {
            pid: ({ pid }: { pid: number }) => `PID ${pid}`,
            cpu: ({ percent }: { percent: string }) => `${percent}% CPU`,
            memory: ({ megabytes }: { megabytes: number }) => `${megabytes} MB`,
        },
        runDetails: {
            failedToLoad: 'è¼å¥å·è¡å¤±æ',
            latestToolResultTitle: 'ææ°å·¥å·çµæ',
            a11y: {
                refreshRun: 'éæ°æ´çå·è¡',
            },
        },
        stop: {
            stopRunA11y: 'åæ­¢å·è¡',
            stopLabel: 'åæ­¢å·è¡',
            stoppingLabel: 'æ­£å¨åæ­¢â¦',
            stopRunFailedTitle: 'åæ­¢å·è¡å¤±æ',
            stopRunFailedBody:
                'ééå·¥ä½éæ®µ RPC åæ­¢æ­¤å·è¡å¤±æãæ¯å¦æ¹çºåæ­¢æ´åå·¥ä½éæ®µç¨åºï¼æ­¤æä½å·ç ´å£æ§ï¼å°åæ­¢è©²å·¥ä½éæ®µä¸­çææå·è¡ã',
            stopSession: 'åæ­¢å·¥ä½éæ®µ',
            failedToStopRun: 'ç¡æ³åæ­¢å·è¡',
            failedToStopSession: 'ç¡æ³åæ­¢å·¥ä½éæ®µ',
        },
        send: {
            placeholder: 'å³éå°å·è¡â¦',
            a11y: {
                sendToRun: 'å³éå°å·è¡',
            },
            sendLabel: 'å³é',
            sendingLabel: 'æ­£å¨å³éâ¦',
            failedToSend: 'å³éå¤±æ',
        },
        delivery: {
            title: 'å³éæ¹å¼',
            cardDelivery: ({ label }: { label: string }) => `å³éæ¹å¼ï¼${label}`,
            steerLabel: 'å¼å°',
            steerHelp: 'å¨å·è¡å¿ç¢æå³éå¼å°è¨æ¯ï¼è¥æ¯æ´ï¼ã',
            interruptLabel: 'ä¸­æ·',
            interruptHelp: 'åæ¶ç®åååï¼ç¶å¾ä»¥æ°ååå³éä½ çè¨æ¯ã',
            promptLabel: 'æç¤º',
        },
    },

    sessionLog: {
        title: 'å·¥ä½éæ®µæ¥èª',
        devModeRequiredTitle: 'éè¦éç¼èæ¨¡å¼',
        devModeRequiredBody: 'è¥è¦æ¥çå·¥ä½éæ®µæ¥èªï¼è«å¨è¨­å®ä¸­åç¨éç¼èæ¨¡å¼ã',
        logPathTitle: 'æ¥èªè·¯å¾',
        unavailable: 'ä¸å¯ç¨',
        logPathCopyLabel: 'å·¥ä½éæ®µæ¥èªè·¯å¾',
        refreshTailTitle: 'éæ°æ´çæ¥èªå°¾ç«¯',
        refreshTailSubtitle: ({ maxBytes }: { maxBytes: string }) => `è®åæå¾ ${maxBytes} ä½åçµ`,
        copyVisibleTitle: 'è¤è£½å¯è¦æ¥èª',
        copyVisibleSubtitleLoaded: 'å°ç®åå°¾ç«¯è¤è£½å°åªè²¼ç°¿',
        copyVisibleSubtitleEmpty: 'æªè¼å¥æ¥èªå§å®¹',
        copyLogLabel: 'å·¥ä½éæ®µæ¥èª',
        statusTitle: 'æ¥èªçæ',
        readErrorTitle: 'è®åé¯èª¤',
        tailTitle: 'æ¥èªå°¾ç«¯',
        tailTitleTruncated: 'æ¥èªå°¾ç«¯ï¼å·²æªæ·ï¼',
        noOutputYet: 'ï¼å°ç¡æ¥èªè¼¸åºï¼',
        readFailed: 'è®åå·¥ä½éæ®µæ¥èªå¤±æ',
    },

    bugReports: {
        reportSession: "åå ±æ­¤å·¥ä½éæ®µçåé¡",
        sessionPickerTitle: "ç¸éå·¥ä½éæ®µ",
        sessionPickerSubtitle: "é¸ææ­¤åå ±ææ¶åçå·¥ä½éæ®µã",
        sessionPickerSearchPlaceholder: "æå°å·¥ä½éæ®µ",
        sessionPickerNoResults: "æ²æç¬¦åçå·¥ä½éæ®µ",
        noRelatedSession: "ç¡ç¸éå·¥ä½éæ®µ",
        composer: {
            scopeChanged: "é¸åçå¸³èå·²è®æ´ãè«éæ°é¸æå·¥ä½éæ®µï¼åéå è¨ºæ·è³è¨ã",
            consent: {
                title: "éåºå",
                understandTitle: "åäº«æ­¤åå ±èé¸åçè¨ºæ·è³è¨",
                understandSubtitle: "åå ±æå­æå¬éãè¨ºæ·éä»¶æä»¥éå¬éæ¹å¼å³éçµ¦ Happier ç¶­è­·èãå·¥ä½éæ®µè¨éå¯è½åå«å°è©±çæ®µã",
            },
            issueDetails: {
                subtitle: "åªéæ¨é¡åç°¡ç­æè¿°å³å¯éå§ã",
                summaryLabel: "ç¼çäºä»éº¼äºï¼ï¼å¿å¡«ï¼",
                summaryPlaceholder: "è«åè¨´æååºäºä»éº¼åé¡ã",
            },
            addMoreDetails: "æ°å¢æ´å¤è©³ç´°è³è¨ï¼é¸å¡«ï¼",
            technicalInformation: "æè¡è³è¨",
            relatedSession: "ç¸éå·¥ä½éæ®µï¼é¸å¡«ï¼",
            chooseSession: "é¸æå·¥ä½éæ®µ",
            changeSession: "è®æ´å·¥ä½éæ®µ",
            removeSession: "ç§»é¤å·¥ä½éæ®µ",
            selectedSession: "å·²é¸æå·¥ä½éæ®µ",
            logOptions: {
                daemonTitle: "æç¨ç¨å¼è daemon è¨é",
                daemonDetail: "æç¨ç¨å¼æ´»åï¼ä»¥åæé¸é»è¦èä¼ºæå¨çé£ç·è¨éã",
                sessionTitle: "Happier å·¥ä½éæ®µè¨é",
                sessionDetail: "æå©æ¼æåèª¿æ¥æ­¤åé¡çå·¥ä½éæ®µæ´»åã",
                providerTitle: "ä¾æåå°è©±è¨é",
                providerDetail: "éè¦æéä¸ä¾æåçå·¥ä½éæ®µå°è©±è¨éã",
                technicalOnly: "ååå«æè¡è³è¨",
                technicalOnlyDetail: "æ­¤åå ±ä¸åå«ä»»ä½åå§è¨éã",
            },
            collection: {
                collected: "å·²éå ",
                unavailable: "ç¡æ³ä½¿ç¨",
                disabled: "æªåå«",
                unsupported: "æ´æ° CLI ä»¥éå éäºè¨é",
                skipped: "å·²ç¥é",
                error: "ç¡æ³æ¶é",
            },
            diagnostics: {
                pasteDoctorJson: {
                    title: 'CLI doctor JSONï¼é¸ç¨ï¼',
                    subtitle: 'è¥ UI ç¡æ³é£å°ä½ çæ©å¨ï¼è«å¨é»è¦ä¸å·è¡ `happier doctor --json`ï¼ä¸¦è²¼å°éè£¡ã',
                    placeholder: '{ "capturedAt": "...", ... }',
                    invalid: ({ error }: { error: string }) => `doctor JSON ç¡æï¼${error}`,
                    valid: 'doctor JSON çèµ·ä¾ææï¼æé¨å ±åä¸èµ·æäº¤ã',
                },
                preview: {
                    title: 'è¨ºæ·é è¦½',
                    helper: 'éäºå·¥ä»¶å°é¨å ±åä¸èµ·ä¸å³ï¼å·²è«æä¸¦éå¶å¤§å°ï¼ãé»æé ç®ä»¥æ¥çå®æ´å§å®¹ã',
                    empty: 'ä¸æå³éä»»ä½è¨ºæ·å·¥ä»¶ã',
                    openArtifactA11y: ({ filename }: { filename: string }) => `éå ${filename}`,
                },
            },
            similarIssues: {
                title: 'å¯è½çéè¤åé¡',
                subtitle: 'å¦æå¶ä¸­ä¸åç¬¦åä½ çææ³ï¼ä½ å¯ä»¥æåå ±ä»¥çè¨æ¹å¼ç¼ä½ï¼èä¸æ¯éæ°ç issueã',
                searching: 'æ­£å¨æå° issuesâ¦',
                selectedTitle: ({ number }: { number: number }) => `ä½¿ç¨ issue #${number}`,
                selectedSubtitle: 'é»ä¸ä¸ä»¥åæåå»ºç«æ° issueã',
                useIssueA11y: ({ number }: { number: number }) => `ä½¿ç¨ issue #${number}`,
                issueState: {
                    open: 'æªéé',
                    closed: 'å·²éé',
                },
            },
        },
    },

    connectedServices: {
        importAccounts: {
            unknownResult: "å¯å¥çµææªç¥ãè«æ´æ°å¸³èæ¸å®ä¸¦æª¢æ¥æ­¤è¨­å®æªå¾åéè©¦ã",
            title: "å¯å¥ç¾æç»å¥",
            failed: "ç¡æ³å¯å¥ç»å¥ãè«ç¢ºèªå·²å¨æé¸æ©å¨ç»å¥ï¼ç¶å¾éè©¦ã",
            actionDescription: "å¾ä½ çæå°æ©å¨è¤è£½ç»å¥",
            description: "å°ç»å¥è¤è£½å°å å¯è¨­å®æªãå±ç¨çæ´æ°æ¬æå¯è½è¼ªæï¼æ¬æ©æç¨ç¨å¼å¯è½è¦æ±éæ°ç»å¥ã",
            unsupported: "ç¡æ³å¯å¥ãè«é¸æå¶ä»æ©å¨ææ´æ°å¶CLIã",
            credentialsUnavailable: "æ²æå¯ç¨çç»å¥ãè«å¨æ¬æ©æç¨ç¨å¼ä¸­ç»å¥å¾éè©¦ã",
            profileConflict: "è¨­å®æªå±¬æ¼å¶ä»å¸³èï¼æå¨å¯å¥æéç¼çäºè®æ´ãè«é¸ææ°åç¨±ã",
            reauthorizationRequired: "è«å¨æ¬æ©æç¨ç¨å¼ä¸­éæ°ç»å¥å¾éè©¦ã",
            imported: "ç»å¥å·²å¯å¥",
            refreshFailed: "ç»å¥å·²å¯å¥ï¼ä½å¸³èæ¸å®æªæ´æ°ãè«éæ°éåå·²é£çµæåã",
        },
        subscription: {
            title: "è¨é±",
            currentPeriod: "ç®åé±æ",
            renewal: "çºè¨",
            renewalOn: "éå",
            renewalOff: "éé",
            active: "ææ",
            renews: ({ date }: { date: string }) => `${date}çºè¨`,
            ends: ({ date }: { date: string }) => `${date}çµæ`,
            renewsInDays: ({ days }: { days: number }) => `${days}å¤©å¾çºè¨`,
            endsInDays: ({ days }: { days: number }) => `${days}å¤©å¾çµæ`,
            periodEnds: ({ date }: { date: string }) => `ç®åé±ææ¼${date}çµæ`,
            period: ({ start, end }: { start: string; end: string }) => `${start} â ${end}`,
            periodStarted: ({ date }: { date: string }) => `${date}éå§`,
            accessUntil: ({ date }: { date: string }) => `å­åæ¬éä¿çè³${date}`,
            checked: ({ time }: { time: string }) => `æª¢æ¥æéï¼${time}`,
            lastKnown: ({ summary }: { summary: string }) => `ä¸æ¬¡å·²ç¥è³è¨ï¼${summary}`,
            unavailable: "è¨é±è©³æç¡æ³ä½¿ç¨",
            refreshFailed: "ç¡æ³éæ°æ´çè¨é±è©³æãæ­£å¨é¡¯ç¤ºä¸æ¬¡åå¾çè³è¨ã",
            outdated: "è¨é±è©³æå¯è½å·²éæã",
            none: "ç¡è¨é±",
        },
        fallbackName: 'å·²é£ç·æå',
        serviceNames: {
            claudeSubscription: 'Claude è¨é±',
            openaiCodex: 'OpenAI Codexï¼OpenAIï¼',
            openai: 'OpenAI API éé°',
            anthropic: 'Anthropic API éé°',
            gemini: 'Google Geminiï¼Googleï¼',
            antigravity: 'Google Antigravity',
            github: 'GitHub',
        },
        title: 'å·²é£ç·æå',
        authChip: {
            label: 'èªè­',
            labelWithCount: ({ count }: { count: number }) => `èªè­ï¼${count}`,
            nativeLabel: 'CLI èªè­',
            connectedCountLabel: ({ count }: { count: number }) => `${count} åå·²é£ç·`,
            pendingStartLabel: ({ pool, account }: { pool: string; account: string }) => `${pool}ï¼æ­£å¨ä»¥ ${account} ååâ¦ï¼`,
        },
        authSwitch: {
            activeTurnDisabled: 'è«åå®ææåæ­¢ç®åååï¼ç¶å¾ååæèªè­ã',
            readOnlyDisabled: 'ä½ éè¦ç·¨è¼¯æ¬éæè½åæèªè­ã',
            switchFailed: 'ç¡æ³çºæ­¤å·¥ä½éæ®µåæèªè­ã',
            errors: {
                groupGenerationConflict: 'å¸³èæ± å¨åæå®æåå·²è®æ´ãè«éæ°æ´çå¸³èæ¸å®å¾åè©¦ä¸æ¬¡ã',
                providerStateSharingUnavailable: 'ç¡æ³å¨æ­¤æ©å¨ä¸æª¢æ¥ä¾æåçæåäº«è¨­å®ãè«éæ°æ´ç daemon é£ç·å¾åè©¦ä¸æ¬¡ã',
                profileDisconnected: 'é¸åçå·²é£ç·å¸³èéè¦éæ°é©è­å¾æè½ä½¿ç¨ã',
                profileMissing: 'é¸åçå·²é£ç·å¸³èå·²ç¡æ³ä½¿ç¨ãè«éæ°æ´çå¸³èæ¸å®ä¸¦é¸æå¶ä»å¸³èã',
                groupMissing: 'é¸åçå¸³èæ± å·²ç¡æ³ä½¿ç¨ãè«éæ°æ´çå¸³èæ¸å®ä¸¦é¸æå¶ä»æ± ã',
                metadataUpdateFailed: 'å·¥ä½éæ®µç¡æ³å²å­æ°çé©è­é¸æãè«å¨åæ­¥å®æå¾åè©¦ä¸æ¬¡ã',
                restartDisallowedByExecutionPolicy: 'æ­¤é©è­è®æ´éè¦éæ°ååï¼ä½å·¥ä½éæ®µå·è¡æéä¸åè¨±éæ°ååãè«ååæ­¢å·¥ä½éæ®µï¼åè®æ´å¶é©è­ã',
                restartFailed: 'ç¡æ³ä½¿ç¨æ°çé©è­é¸æéæ°ååå·¥ä½éæ®µãè«åæ­¢å·¥ä½éæ®µå¾åè©¦ä¸æ¬¡ã',
                hotApplyFailed: 'å·è¡ä¸­çå·¥ä½éæ®µæçµäºæ°çé©è­é¸æãè«éæ°ååå·¥ä½éæ®µå¾åè©¦ä¸æ¬¡ã',
                agentMismatch: 'æ­¤é©è­é¸æèå·¥ä½éæ®µå¾ç«¯ä¸ç¸ç¬¦ã',
                sessionNotFound: 'æ­¤å·¥ä½éæ®µå¨é¸åçæ©å¨ä¸å·²ç¡æ³ä½¿ç¨ã',
                unsupportedService: 'æ­¤å¾ç«¯ä¸æ¯æ´é¸åçå·²é£ç·æåã',
                accountSettingsRefreshFailed: 'daemon ç¡æ³å¨åæé©è­åéæ°æ´çå¸³èè¨­å®ãè«éæ°é£ç·å¾åè©¦ä¸æ¬¡ã',
            },
            confirmTitle: 'åæå·¥ä½éæ®µèªè­ï¼',
            confirmBody: 'å·¥ä½éæ®µæå¨ä¸ä¸åååéæ°ååææ´æ°å¶é£ç·æåæè­ã',
            confirmAction: 'åæèªè­',
            status: {
                liveApplied: 'å·²å¨å·è¡ä¸­çå·¥ä½éæ®µåæé©è­',
                credentialsRefreshed: 'é©è­å·²éæ°æ´ç',
                restarting: 'æ­£å¨éæ°ååå·¥ä½éæ®µ',
                appliesOnNextResume: 'ä¸æ¬¡æ¢å¾©æå¥ç¨',
                partialApplication: 'èº«åé©è­å·²é¨ååæ',
                partialApplicationForService: ({ service }: { service: string }) => `${service} èªè­æªå®å¨åæ`,
            },
            partialApply: {
                title: 'èªè­é¨ååæ',
                body: 'æ°å¸³æ¶å·²å²å­ï¼ä½å¥ç¨å°æ­¤å·è¡ä¸­çå·¥ä½éæ®µæªå®å¨æåãè«éè©¦ï¼æéåä»¥è®æ­¤å·¥ä½éæ®µç¶­æå¨ååçå¸³æ¶ã',
                retry: 'éè©¦å¥ç¨å°æ­¤å·¥ä½éæ®µ',
                revert: 'éåå°ååçå¸³æ¶',
            },
        },
        defaultAuth: {
            title: 'é è¨­å¾ç«¯è¨­å®',
            footer: 'é¸ææ¯åå¾ç«¯å¨æ°å·¥ä½éæ®µéå§æè¦ä½¿ç¨çå·²é£ç·å¸³æ¶ã',
            agentDetailTitle: 'é è¨­èªè­',
            agentDetailFooter: 'éæå¯«å¥èãå·²é£ç·æåãè¨­å®ä¸­ç¸åçé è¨­å¼ã',
            rowDetail: 'é è¨­',
            warning: {
                connected_profile_unavailable: 'é è¨­å·²é£ç·å¸³æ¶ç¡æ³ä½¿ç¨ï¼å°ä½¿ç¨åçèªè­ã',
                connected_group_unavailable: 'é è¨­å·²é£ç·æ± ç¡æ³ä½¿ç¨ï¼å°ä½¿ç¨åçèªè­ã',
                connected_group_disabled: 'æ­¤èå·²åç¨å·²é£ç·æ± ï¼å°ä½¿ç¨åçèªè­ã',
                connected_service_unsupported: 'æ­¤å¾ç«¯ä¸æ¯æ´è©²å·²é£ç·æåï¼å°ä½¿ç¨åçèªè­ã',
            },
            poolSuggestion: {
                body: ({ pool }: { pool: string }) => `ä½¿ç¨ ${pool} æ± ï¼è®å·¥ä½éæ®µå¨è§¸åéçéå¶æèªåè¼ªæã`,
                accept: 'ä½¿ç¨æ± ',
                dismiss: 'å¿½ç¥',
            },
        },
        providerStateSharing: {
            title: 'æä¾èçæå±äº«',
            footer: 'å·²é£ç·æåçé©è­å§çµä¿æéé¢ãå·¥ä½éæ®µçæé è¨­æå¨ä½ å·²é£ç·çå¸³æ¶ä¹éå±äº«ï¼è®æ¯æ´çæä¾èæ¢å¾©åä¸å·¥ä½éæ®µï¼ééå¾å¯è®åå¸³æ¶çå·¥ä½éæ®µä¿æåé¢ã',
            configTitle: 'å±äº«æä¾èè¨­å®',
            agentConfigTitle: ({ agent }: { agent: string }) => `${agent} è¨­å®å±äº«`,
            configLinkedTitle: 'é£çµå³æè¨­å®',
            configLinkedSubtitle: 'å¨æ¯æ´æä½¿ç¨é£çµï¼è®å·²é£ç·æåå·¥ä½éæ®µè®åç®åæä¾èè¨­å®ã',
            configCopiedTitle: 'è¤è£½è¨­å®å¿«ç§',
            configCopiedSubtitle: 'æ¯æ¬¡å·é«åé©è­æè¤è£½æä¾èè¨­å®ã',
            configIsolatedTitle: 'ä¿æè¨­å®éé¢',
            configIsolatedSubtitle: 'ä¸è¦å°åçæä¾èè¨­å®å±äº«å°å·²é£ç·æåä¸»ç®éã',
            stateTitle: 'å±äº«æä¾èå·¥ä½éæ®µèçæ',
            agentStateTitle: ({ agent }: { agent: string }) => `${agent} å·¥ä½éæ®µèçæå±äº«`,
            stateEnabledSubtitle: 'åè¨±æ¯æ´çæä¾èå¨åçé©è­èå·²é£ç·æåé©è­ä¹éæ¢å¾©åä¸å·¥ä½éæ®µã',
            stateDisabledSubtitle: 'é¤éæä¾èå°ç¨æµç¨åç¨å±äº«ï¼å¦åä¿ææä¾èå·¥ä½éæ®µåæ¬æ©çæåé¢ã',
            sharedStatePrivacyTitle: 'å±äº«æä¾èçæ',
            sharedStatePrivacyBody: ({ agent }: { agent: string }) =>
                `${agent} å¯è½æå¾å·²é£ç·æåä¸»ç®éè®åæ¬æ©æä¾èå·¥ä½éæ®µæªæ¡ãè«åªå°ä½ é¡æé£çµçå¸³æ¶åç¨ã`,
            sharedStateActiveNoteTitle: 'å·¥ä½éæ®µæå¨å·²é£ç·å¸³æ¶ä¹éå±äº«',
            sharedStateActiveNoteBody: 'æ¯æ´çæä¾èå¯ä»¥å¨ä½ é£ç·çææå¸³æ¶ä¸­è®åæ¬æ©æä¾èå·¥ä½éæ®µæªæ¡ãééãå±äº«æä¾èå·¥ä½éæ®µèçæãå¯è®åå¸³æ¶çå·¥ä½éæ®µä¿æåé¢ã',
            unavailable: {
                notImplemented: 'æ­¤æä¾èå°ä¸æ¯æ´å±äº«ã',
                dynamicDiagnosticsRequired: 'å±äº«éè¦åé²è¡å·è¡éæ®µå¯ç¨æ§æª¢æ¥ï¼ä¹å¾æè½åç¨ã',
            },
        },
        quota: {
            refreshing: 'æ­£å¨éæ°æ´çç¨éâ¦',
            loading: 'è¼å¥ä¸­â¦',
            error: ({ message }: { message: string }) => `é¯èª¤ï¼${message}`,
            lastUpdated: ({ time }: { time: string }) => `æå¾æ´æ°ï¼${time}`,
            lastUpdatedStale: ({ time }: { time: string }) => `æå¾æ´æ°ï¼${time} â¢ å·²éæ`,
            noData: 'å°ç¡éé¡è³æ',
            planLabel: ({ plan }: { plan: string }) => `æ¹æ¡ï¼${plan}`,
            recoveryCreditTitle: ({ count }: { count: number }) => count === 1 ? '1 reset available' : `${count} resets available`,
            recoveryCreditSubtitle: 'ç«å³å¥ç¨ç¨ééç½®ä»¥æ¢å¾©éé¡ã',
            recoveryCreditExpires: ({ time }: { time: string }) => `Expires: ${time}`,
            recoveryCreditApplying: 'æ­£å¨å¥ç¨éç½®â¦',
            recoveryCreditMachineUnavailable: 'æ²æå¯ç¨ä¾å¥ç¨æ­¤éç½®çä½ç¨ä¸­æ©å¨ã',
            recoveryCreditNothingToReset: 'ç®åæ²æéè¦éç½®çå·²ç¨ç¡ç¨éè¦çªã',
            recoveryCreditBadge: ({ count }: { count: number }) => count === 1 ? '1 reset' : `${count} resets`,
            remaining: ({ percent }: { percent: string }) => `å©é¤ ${percent}`,
            remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
                `å©é¤ ${percent} Â· ${reset} å¾éç½®`,
            usageCount: ({ used, limit }: { used: number; limit: number }) => `${used}/${limit} å·²ç¨`,
            duration: {
                seconds: ({ seconds }: { seconds: number }) => `${seconds}ç§`,
                now: 'ç¾å¨',
                outdated: 'å·²éæ',
                daysHours: ({ days, hours }: { days: number; hours: number }) => `${days}å¤© ${hours}å°æ`,
                hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) => `${hours}å°æ ${minutes}åé`,
                hours: ({ hours }: { hours: number }) => `${hours}å°æ`,
                minutes: ({ minutes }: { minutes: number }) => `${minutes}åé`,
            },
        },
        list: {
            addServiceTitle: 'é£æ¥æå',
            addServiceMessage: 'é¸æè¦é£æ¥å¸³èçæåã',
        },
        account: {
            refreshA11y: 'éæ°æ´çç¨éèéé¡',
            usageCaption: 'ç¨é',
            resetsCaption: 'éé¡éè¨­',
            credits: {
                title: 'é»æ¸',
                balance: ({ balance }: { balance: string }) => `${balance} é»æ¸`,
                spent: 'å·²ç¨å®',
                includedUsed: 'æ¹æ¡å§é¡åº¦å·²ç¨å® Â· å¯ä½¿ç¨é»æ¸',
            },
            usedDetail: ({ used, limit }: { used: string; limit: string }) => `å·²ç¨ ${used}/${limit}`,
            capacity: ({ percent }: { percent: number }) => `å®¹é ${percent}%`,
            memberEnabledLabel: 'å·²å¨æ± ä¸­åç¨',
            poolsLabel: 'æ± ',
            planEmailSubtitle: ({ plan, email }: { plan: string; email: string }) => `${plan} Â· ${email}`,
            poolsCount: ({ count }: { count: number }) => `${count} åæ± `,
            defaultStarA11y: 'é è¨­å¸³æ¶',
            setActiveA11y: 'è¨­çºä½¿ç¨ä¸­å¸³æ¶',
            activeMemberA11y: 'ä½¿ç¨ä¸­å¸³æ¶',
            resets: {
                use: 'ä½¿ç¨',
                available: 'å¯ç¨éè¨­',
                remainingCount: ({ count }: { count: number }) => `å·²å²å­çéè¨­ï¼${count}`,
                appliesTo: ({ limits }: { limits: string }) => `é©ç¨æ¼ï¼${limits}`,
                fiveHourLimit: "5 å°æéå¶",
                weeklyLimit: "æ¯é±éå¶",
                unavailableReasons: {
                    paused: "å·²æ«å",
                    cooldown: "ç­å¾å·å»çµæ",
                    ineligible: "ä¸ç¬¦åæ¢ä»¶",
                    not_selected: "æªé¸å",
                    provider_unavailable: "ä¾æåç¡æ³ä½¿ç¨",
                    not_started: "å°æªéå§",
                    expired: "å·²éæ",
                    consumed: "å·²ä½¿ç¨",
                    unknown: "ç®åç¡æ³ä½¿ç¨",
                },
                rowLabel: ({ date, countdown }: { date: string; countdown: string }) => `${date} å°æ Â· ${countdown}`,
                now: 'ç¾å¨',
                inDays: ({ days }: { days: number }) => `${days} å¤©å¾`,
                confirmTitle: 'ä½¿ç¨æ­¤éè¨­ï¼',
                confirmMessage: 'éæå¥ç¨ä¸æ¬¡ç¨ééè¨­ä»¥ç«å³æ¢å¾©éé¡ãæ­¤æä½ç¡æ³å¾©åã',
                confirmCta: 'ä½¿ç¨éè¨­',
            },
        },
        requestErrors: {
            unreachable: 'ç¡æ³é£ç·å° Happier ä¼ºæå¨ãè«æª¢æ¥ç¶²è·¯æ VPN é£ç·å¾åè©¦ä¸æ¬¡ã',
            timeout: 'Happier ä¼ºæå¨æªè½åæåæã',
            serverHttp: ({ status }: { status: string }) => `Happier ä¼ºæå¨åå³äºé¯èª¤ï¼${status}ï¼ãè«ç¨å¾åè©¦ã`,
        },
        oauthPaste: {
            invalidConfig: 'å·²é£ç·æåè¨­å®ç¡æã',
            connectWebGroupTitle: 'é£ç·ï¼ç¶²é ï¼',
            connectWebDescription:
                'éåææ¬ URLï¼å¨çè¦½å¨ä¸­å®æ OAuthï¼ç¶å¾å°æçµéæ°å°åç URL è¤è£½ä¸¦è²¼å Happierã',
            openAuthorizationUrl: 'éåææ¬ URL',
            opensInNewTab: 'å°å¨æ°åé ä¸­éå',
            preparing: 'æºåä¸­â¦',
            pasteRedirectUrl: 'è²¼ä¸éæ°å°å URL',
            pasteRedirectUrlPlaceholder: 'è²¼ä¸éæ°å°å URL',
            pasteRedirectUrlPromptBody:
                'å®æ OAuth å¾ï¼å¾çè¦½å¨ç¶²ååè¤è£½æçµéæ°å°åç URL ä¸¦è²¼ä¸å°éè£¡ã',
            providerOverrides: {
                antigravity: {
                    connectWebDescription: "ä¸ä¸æ­¥ï¼ä½¿ç¨ Google ç»å¥ãAntigravity æé¡¯ç¤ºå¯è¤è£½çææ¬ç¢¼ã",
                    pasteRedirectUrlPromptBody: "1) ä½¿ç¨ Google ç»å¥ã2) è¤è£½ antigravity.google é¡¯ç¤ºçææ¬ç¢¼ã3) ä¿ææ­¤ç»å¥é é¢éåï¼ä¸¦è²¼å°ä¸æ¹ã",
                    pasteRedirectUrlPlaceholder: "è²¼ä¸ Antigravity ææ¬ç¢¼",
                    pasteRedirectUrlTitle: "è²¼ä¸ææ¬ç¢¼",
                },
                claudeSubscription: {
                    connectWebDescription:
                        'ä¸ä¸æ­¥ï¼å¨éåçé é¢ç»å¥ãClaude å¯è½æé¡¯ç¤ºä¸æ®µç¨å¼ç¢¼å­ä¸²ï¼èä¸æ¯èªåéæ°å°åã',
                    pasteRedirectUrlPromptBody:
                        '1) å¨éåçé é¢ç»å¥ã2) è¤è£½æçµ URLï¼æ Claude é¡¯ç¤ºçå®æ´ãcode#stateãå¼ã3) è²¼å°ä¸æ¹è¼¸å¥æ¬ã',
                    pasteRedirectUrlPlaceholder: 'è²¼ä¸éæ°å°å URL æ code#state',
                    errors: {
                        missingState: 'ç¼ºå° OAuth stateãå¦æ Claude é¡¯ç¤ºç¨å¼ç¢¼ï¼è«è¤è£½å®æ´çãcode#stateãï¼ä¸è¦åªè¤è£½ç¨å¼ç¢¼ã',
                    },
                },
            },
            tryDeviceInstead: 'æ¹ç¨è£ç½®é©è­',
            tryEmbeddedInstead: 'æ¹ç¨æç¨ç¨å¼å§çè¦½å¨',
            working: 'èçä¸­â¦',
            alerts: {
                connectedTitle: 'å·²é£ç·',
                connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
                    `${serviceId}ï¼${profileId}ï¼å·²é£ç·ã`,
                failedToOpenUrl: 'ç¡æ³éåé£çµ',
                failedToConnect: 'é£ç·å¤±æ',
            },
            errors: {
                missingState: 'éæ°å°å URL ä¸­ç¼ºå° OAuth stateã',
                stateMismatch: 'æ­¤ææ¬åæèç®åçåè©¦ä¸ç¸ç¬¦ãè«éæ°éå§ææ¬ã',
                rejected: ({ reason }: { reason: string }) => `æä¾èæçµäºææ¬ï¼${reason}`,
                rejectedGeneric: 'æä¾èæçµäºææ¬ã',
                exchangeOutcomeUnknown: "ç¡æ³ç¢ºèªç»å¥æ¯å¦å·²å®æãè«æª¢æ¥å·²é£çµçå¸³æ¶ï¼å¦ééæ°ç»å¥ï¼è«ä½¿ç¨æ°çé©è­ç¢¼ã",
                responseKept: "è¦æ±æªå³éãè«æª¢æ¥ç¶²è·¯é£ç·ï¼ç¶å¾æãç¹¼çºãä½¿ç¨å·²è²¼ä¸çåæã",
            },
        },
        oauthEmbedded: {
            title: 'é£ç·ï¼æç¨ç¨å¼å§çè¦½å¨ï¼',
            description:
                'å¨å§åµçè¦½å¨ä¸­éå§ç»å¥ãå¦æå¤±æï¼è«ä½¿ç¨è²¼ä¸éæ°å°å URL çæ¹å¼ã',
            startButton: 'éå§ç»å¥',
        },
        deviceAuth: {
            invalidConfig: 'å·²é£çµæåè¨­å®ç¡æã',
            title: 'é£çµï¼è£ç½®ï¼',
            description:
                'éåé©è­é é¢ï¼è¼¸å¥ä»£ç¢¼ï¼ä¸¦ä¿ææ­¤ç«é¢éåç´å°é£çµå®æã',
            openVerificationUrl: 'éåé©è­é é¢',
            userCode: 'ä½¿ç¨èä»£ç¢¼',
            securityHint:
                'æç¤ºï¼é»é¸ãè¤è£½ãå³å¯è¤è£½ä»£ç¢¼ãè«åªå¨ auth.openai.com è¼¸å¥æ­¤ä»£ç¢¼ï¼åå¿èä»»ä½äººåäº«ã',
            deviceAuthDisabledHint:
                'å¦æé©è­é é¢æç¤ºè£ç½®ä»£ç¢¼ææ¬å·²åç¨ï¼è«å¨ ChatGPT è¨­å®ä¸­åç¨ãEnable device code authorization for Codexãï¼ç¶å¾éè©¦ã',
            preparing: 'æºåä¸­â¦',
            waiting: 'ç­å¾æ ¸åâ¦',
            polling: 'è¼ªè©¢æ ¸åä¸­â¦',
            usePasteInstead: 'æ¹ç¨è²¼ä¸éå®å URL',
            useBrowserInstead: 'æ¹ç¨æç¨ç¨å¼å§çè¦½å¨',
            alerts: {
                connectedTitle: 'å·²é£ç·',
                connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
                    `${serviceId}ï¼${profileId}ï¼å·²é£ç·ã`,
                failedToConnect: 'é£ç·å¤±æ',
                failedToStart: 'ç¡æ³ååè£ç½®é©è­',
            },
        },
        diagnostics: {
            title: {
                provider_session_state_unavailable_for_resume: 'åæç¡æ³ä½¿ç¨',
                connected_service_materialization_identity_missing: 'ç¼ºå°å·²é£ç·æåèº«å',
                resume_reachability_inputs_missing: 'ç¡æ³é©è­å·¥ä½éæ®µæ¢å¾©',
                metadata_update_failed: 'é©è­é¸ææªå²å­',
                no_eligible_group_member: 'æ²æå¯ç¨çåæ´å¸³è',
                recovery_retry_scheduled: 'å·²å®ææä¾èå¾©å',
                recovery_dead_lettered: 'æä¾èå¾©åéè¦èç',
                runtime_auth_recovery_superseded: 'ä¾æåå¾©åå·²è¢«åä»£',
                runtime_auth_generation_stale: 'ä¾æåå¾©åå·²éæ',
                hot_apply_unavailable: 'å³æå¸³èåæä¸å¯ç¨',
                app_server_unavailable: 'ä¾æåæç¨ç¨å¼ä¼ºæå¨ä¸å¯ç¨',
                provider_account_adoption_mismatch: 'æä¾èæªåæå¸³è',
                provider_account_identity_unverified: 'ä¾æåå¸³èèº«åæªé©è­',
                post_switch_verification_failed: 'ç¡æ³é©è­æä¾èå¸³è',
                quota_snapshot_stale: 'éé¡è³æå·²éæ',
                quota_fetch_disabled: 'éé¡æª¢æ¥å·²åç¨',
                quota_fetch_backoff: 'éé¡æª¢æ¥å·²éé¿',
                auth_surface_weakly_verified: 'é©è­éå¯«å·²é©è­',
                connected_service_restart_requested: 'å·²è¦æ±éæ°ååå·¥ä½éæ®µ',
                connected_service_credential_reconnect_required: 'å·²é£ç·çå¸³æ¶éè¦éæ°é£ç·',
                claude_subscription_missing_claude_code_scope: 'Claude Code å­åéè¦éæ°é£ç·',
                claude_subscription_native_auth_materialization_failed: 'ç¡æ³æºå Claude Code æè­',
                claude_subscription_setup_token_not_supported_for_unified: 'Claude è¨­å®æ¬æç¡æ³åå Unified æ¨¡å¼',
            },
            status: {
                providerSessionStateUnavailableForResume: 'ç¡æ³ç§»è½å·¥ä½éæ®µçæ',
                providerAccountAdoptionMismatch: 'æä¾èä»åçå¨å¦ä¸åå¸³è',
                postSwitchVerificationFailed: 'ç¡æ³é©è­æä¾èå¸³è',
                recoveryRetryScheduled: 'å·²å®ææä¾èå¾©åéè©¦',
                metadataUpdateFailed: 'ç¡æ³å²å­é©è­é¸æ',
                noEligibleGroupMember: 'æ²æå¯ç¨çåæ´å¸³è',
                provider_session_state_unavailable_for_resume: 'ç¡æ³å¸¶å¥å·¥ä½éæ®µçæ',
                connected_service_materialization_identity_missing: 'ç¼ºå°å·²é£ç·æåèº«å',
                resume_reachability_inputs_missing: 'ç¡æ³é©è­å·¥ä½éæ®µæ¢å¾©',
                metadata_update_failed: 'ç¡æ³å²å­å·¥ä½éæ®µé©è­é¸æ',
                no_eligible_group_member: 'æ²æç¬¦åæ¢ä»¶çåæ´å¸³è',
                recovery_retry_scheduled: 'å·²å®ææä¾èå¾©åéè©¦',
                recovery_dead_lettered: 'æä¾èå¾©åå·²ééè©¦ä¸é',
                runtime_auth_recovery_superseded: 'ä¾æåå¾©åå·²è¢«åä»£',
                runtime_auth_generation_stale: 'ä¾æåå¾©åä¸ä»£å·²éæ',
                hot_apply_unavailable: 'å³æå¸³èåæä¸å¯ç¨',
                app_server_unavailable: 'ä¾æåæç¨ç¨å¼ä¼ºæå¨ä¸å¯ç¨',
                provider_account_adoption_mismatch: 'æä¾èåçå¨å¶ä»å¸³è',
                provider_account_identity_unverified: 'ä¾æåå¸³èèº«åæªé©è­',
                post_switch_verification_failed: 'ç¡æ³é©è­æä¾èå¸³è',
                quota_snapshot_stale: 'éé¡è³æå·²éæ',
                quota_fetch_disabled: 'éé¡æª¢æ¥å·²åç¨',
                quota_fetch_backoff: 'éé¡æª¢æ¥æ«æéé¿',
                auth_surface_weakly_verified: 'é©è­éå¯«åå¼±é©è­',
                connected_service_restart_requested: 'å·²è¦æ±éæ°ååå·¥ä½éæ®µ',
                connected_service_credential_reconnect_required: 'å·²é£ç·çå¸³æ¶éè¦éæ°é£ç·',
                claude_subscription_missing_claude_code_scope: 'çº Claude Code éæ°é£ç· Claude è¨é±',
                claude_subscription_native_auth_materialization_failed: 'ç¡æ³æºå Claude Code åçèªè­',
                claude_subscription_setup_token_not_supported_for_unified: 'çº Unified æ¨¡å¼ä½¿ç¨ OAuth éæ°é£ç· Claude',
            },
            body: {
                default: 'æª¢æ¥å·²é£ç·å¸³èå¾åè©¦ä¸æ¬¡ã',
                provider_session_state_unavailable_for_resume: ({ reason, agentId }: { reason: string; agentId: string }) =>
                    `Review connected accounts, then start fresh under the selected account or continue with the current account. ${agentId} reported: ${reason}.`,
                connected_service_materialization_identity_missing: 'æ­¤å·¥ä½éæ®µç¼ºå°éç¨å·²çææä¾èçææéçå·²é£ç·æåèº«åãè«ä½¿ç¨æé¸å¸³èéæ°éå§ï¼æç¹¼çºä½¿ç¨ç®åå¸³èã',
                resume_reachability_inputs_missing: ({ reason, agentId }: { reason: string; agentId: string }) =>
                    `The daemon could not verify ${agentId} resume state because required resume inputs were missing. Reported reason: ${reason}. Start fresh under the selected account or continue with the current account.`,
                metadata_update_failed: 'å·¥ä½éæ®µç¡æ³å²å­æ°çé©è­é¸æãè«å¨å·¥ä½éæ®µå®æåæ­¥å¾åè©¦ä¸æ¬¡ã',
                no_eligible_group_member: 'æ­¤æ± ç®åæ²æç¬¦ååæ´æ¢ä»¶çå¸³èãè«æª¢æ¥å·²é£ç·å¸³èï¼å¿è¦æéæ°é£ç·è¨­å®æªã',
                recovery_retry_scheduled: 'Happier å·²å®ææä¾èå¾©åéè©¦ãä½ å¯ä»¥ç«å³éè©¦ææª¢æ¥å·²é£ç·å¸³èã',
                recovery_dead_lettered: 'Happier å·²ç¨ç¡èªåæä¾èå¾©åéè©¦ãè«æª¢æ¥å·²é£ç·å¸³èæéæ°é£ç·æé¸è¨­å®æªã',
                runtime_auth_recovery_superseded: 'éæ¬¡ä¾æåå¾©ååè©¦å·²è¢«è¼æ°çé£ç·æåçæåä»£ãHappier ä¸æç¹¼çºéè©¦éåéæå¸³èã',
                runtime_auth_generation_stale: 'éæ¬¡ä¾æåå¾©ååè©¦å±¬æ¼è¼èçé£ç·æåä¸ä»£ãè«ç­å¾ææ°åæå®æï¼ææª¢æ¥å·²é£ç·å¸³èã',
                hot_apply_unavailable: 'æ­¤ä¾æåç¡æ³å¨å·è¡ä¸­çå·¥ä½éæ®µå®å¨åæé©è­ãHappier æç­å¾å®å¨éæ°ååæä¸ä¸åå¯ç¨çå¾©åè·¯å¾ã',
                app_server_unavailable: 'ä¾æåæç¨ç¨å¼ä¼ºæå¨ç¡æ³ç¨æ¼é©è­æå¥ç¨é©è­åæãè«å¨å·¥ä½éæ®µæºåå¥½å¾éè©¦ã',
                provider_account_adoption_mismatch: 'åæå¾æä¾èä»åçå¨å¶ä»å¸³èãè«æª¢æ¥å·²é£ç·å¸³èæéè©¦åæã',
                provider_account_identity_unverified: 'Happier ç¡æ³è­æç®åä¾æåå¸³èèº«åãå¨åå¾æ´å¼·è­æåï¼å®æé¿ååæ´¾å°åä¸å¸³èã',
                post_switch_verification_failed: 'Happier ç¡æ³é©è­æä¾èæ¯å¦æ¡ç¨äºæé¸å¸³èãè«æª¢æ¥å·²é£ç·å¸³èæéè©¦åæã',
                quota_snapshot_stale: 'ææ°éé¡å¿«ç§å¤ªèï¼ç¡æ³æ¨åä¸»ååæãHappier æç¹¼çºä½¿ç¨è¢«åå¾©åï¼ç´å°ææ°çéé¡è³æã',
                quota_fetch_disabled: 'æ­¤ä¾æåç®åå·²åç¨éé¡æª¢æ¥ãHappier æç¹¼çºä½¿ç¨è¢«åå¾©åã',
                quota_fetch_backoff: 'æ¶å°ä¾æåæç¶²è·¯åæå¾ï¼éé¡æª¢æ¥æ«æéé¿ãHappier ç¨å¾æéè©¦éæ°æ´çéé¡ã',
                auth_surface_weakly_verified: 'Happier å·²é©è­æé¸é©è­æªæ¡å·²éå¯«ï¼ä½æ­¤ä¾æåä¸å¬éç¢ºåçç®åå¸³èèº«åã',
                connected_service_restart_requested: 'Happier å·²è¦æ±å®å¨å°éæ°ååå·¥ä½éæ®µï¼ä»¥å¥ç¨æé¸çå·²é£ç·å¸³æ¶ã',
                connected_service_credential_reconnect_required: 'æ¢å¾©æ­¤å·¥ä½éæ®µåï¼éè¦éæ°é£ç·æé¸çå·²é£ç·å¸³æ¶ãè«éæ°é£ç·è©²è¨­å®æªï¼ç¶å¾éè©¦ã',
                claude_subscription_missing_claude_code_scope: 'æ­¤ Claude è¨­å®æªæ¯å¨æäº Claude Code ç¯åä¹åé£ç·çãè«éæ°é£ç·ï¼ç¶å¾éè©¦å·¥ä½éæ®µæå¸³èæ± åæã',
                claude_subscription_native_auth_materialization_failed: 'Happier ç¡æ³çºæ­¤è¨­å®æªå»ºç« Claude Code åçæè­æªæ¡ãè«éæ°é£ç·è©²è¨­å®æªï¼æé¸æå¸³èæ± ä¸­çå¶ä»æå¡ã',
                claude_subscription_setup_token_not_supported_for_unified: 'Claude Unified æ¨¡å¼å¿é ä½¿ç¨åç OAuth æè­åå Claude CLIãè«ä½¿ç¨ OAuth éæ°é£ç·æ­¤è¨­å®æªï¼èä¸æ¯è¨­å®æ¬æã',
            },
            actions: {
                viewLatestFork: 'æ¥çææ°åæ¯',
                viewNativeFork: 'æ¥çåçåæ¯',
            },
        },
        reconnect: {
            identityMismatchTitle: 'æ¿æå·²é£ç·å¸³èï¼',
            identityMismatchBody:
                'æ°çæè­å±¬æ¼å¦ä¸åæä¾èå¸³èãç¢ºèªå¾å°ä¿çç¸åçè¨­å®æª IDï¼ä¸¦æ¿æèå¶é£çµçå¸³èã',
            identityMismatchConfirm: 'æ¿æå¸³è',
            targetMismatch: 'éæ¬¡éæ°é£ç·å³åäºå¦ä¸åå·²é£ç·è¨­å®æªçæè­ãè«å¾ç®æ¨è¨­å®æªéæ°éå§é£ç·ã',
        },
        detail: {
            actionsGroupTitle: 'æä½',
            actions: {
                setDefault: 'è¨­çºé è¨­',
                unsetDefault: 'åæ¶é è¨­',
                editLabel: 'ç·¨è¼¯æ¨ç±¤',
                reconnect: 'éæ°é£ç·',
                replaceToken: 'æ¿ææ¬æ',
                openAccount: 'éåå¸³è',
            },
            segments: {
                accounts: 'å¸³è',
                pools: 'æ± ',
            },
            setDefaultProfileTitle: 'è¨­å®é è¨­è¨­å®æª',
            setDefaultProfileSubtitleDefault: ({ profileId }: { profileId: string }) => `é è¨­ï¼${profileId}`,
            setDefaultProfileSubtitleChoose: 'é¸æé è¨­è¦ä½¿ç¨çè¨­å®æª',
            setProfileLabelTitle: 'è¨­å®è¨­å®æªæ¨ç±¤',
            setProfileLabelSubtitle: 'å¨ææ¬é¸æå¨ä¸­é¡¯ç¤ºçé¸å¡«æ¨ç±¤',
            addOauthProfileTitle: 'æ°å¢ OAuth è¨­å®æª',
            addOauthProfileSubtitle: 'é£ç·æ°çå¸³èè¨­å®æª',
            addOauthProfileDeviceTitle: 'ééè£ç½®é©è­æ°å¢',
            addOauthProfileDeviceSubtitle: 'å»ºè­°ç¨æ¼ Web/é ç«¯ç°å¢',
            addOauthProfilePasteTitle: 'ééè²¼ä¸éæ°å°åæ°å¢',
            signInWithGoogle: 'ä½¿ç¨ Google ç»å¥',
            addOauthProfilePasteSubtitle: 'æåè¤è£½/è²¼ä¸éæ°å°å URL æµç¨',
            addOauthProfileBrowserTitle: 'ééæç¨ç¨å¼å§çè¦½å¨æ°å¢',
            addOauthProfileBrowserSubtitle: 'å¨æ¯æ´çç°å¢ä¸­ä½¿ç¨å§åµçè¦½å¨',
            connectApiKeyTitle: 'éé API éé°é£ç·',
            connectApiKeySubtitle: 'è²¼ä¸ Anthropic ç API éé°',
            connectSetupTokenTitle: 'éé setup-token é£ç·',
            connectSetupTokenSubtitle: 'è²¼ä¸ Claude ç setup-tokenï¼ä¾èª claude setup-tokenï¼',
            connectAccessTokenTitle: 'ééå­åæ¬æé£ç·',
            connectAccessTokenSubtitle: 'è²¼ä¸ GitHub personal access token',
            openGithubTokenTemplateTitle: 'å»ºç« GitHub æ¬æ',
            openGithubTokenTemplateSubtitle: 'éå GitHubï¼ä¸¦é åå¡«å¥ Happier éè¦çæ¬é',
            disconnectGroupCleanupConfirmBody: ({ service, profileId, groups }: { service: string; profileId: string; groups: string }) =>
                `æ·é ${service}ï¼${profileId}ï¼ä¸¦å¾ ${groups} ä¸­ç§»é¤ï¼`,
            prompts: {
                profileIdTitle: 'è¨­å®æª ID',
                profileIdBody: 'ä½¿ç¨ workãpersonalãalt éé¡ç­æ¨ç±¤ã',
                profileIdPlaceholder: 'work-tw',
                apiKeyTitle: 'API éé°',
                apiKeyBody: 'è²¼ä¸ä½ ç Anthropic API éé°ã',
                apiKeyPlaceholder: 'ä¾å¦ sk-ant-â¦',
                setupTokenTitle: 'è¨­å®æ¬æ',
                setupTokenBody: 'è²¼ä¸ä½ ç Claude setup-tokenï¼ä¾èª claude setup-tokenï¼ã',
                setupTokenPlaceholder: 'ä¾å¦ sk-ant-oat01-â¦',
                accessTokenTitle: 'å­åæ¬æ',
                accessTokenBody: 'è²¼ä¸ä½ ç GitHub personal access tokenãè«ä½¿ç¨å° ContentsãPull requests å Administration è¨­çºè®å¯«ç fine-grained tokenï¼è® PR èå²å­åº«ç¼å¸æµç¨å¯ä»¥å·è¡ã',
                accessTokenPlaceholder: 'github_pat_â¦',
            },
            alerts: {
                failedToOpenTokenSetupUrl: 'ç¡æ³éå GitHub æ¬æè¨­å®ã',
            },
            errors: {
                credentialReferencedByGroup: 'æ­¤å¸³èä»è¢«å¸³èæ± ä½¿ç¨ãè«åå¾æ± ä¸­ç§»é¤ï¼ç¶å¾éè©¦ã',
                credentialNotFound: 'æ­¤å·²é£ç·å¸³èå·²è¢«ç§»é¤ã',
                serviceUnsupportedServer: 'æ­¤ä¸­ç¹¼ä¸æ¯æ´æ­¤é£ç·æåãè«æ´æ°ä¸­ç¹¼ä»¥é£ç·è©²æåã',
                credentialRequestFailed: 'å·²é£ç·å¸³èè«æ±å¤±æãè«éæ°æ´çå·²é£ç·æåå¾éè©¦ã',
                groupRequestFailed: 'å¸³èæ± è«æ±å¤±æãè«éæ°æ´çå·²é£ç·æåå¾éè©¦ã',
                generationConflict: 'æ­¤å¸³èæ± å¨æä½å®æåå·²è®æ´ãè«éæ°æ´çå·²é£ç·æåå¾éè©¦ã',
                groupNotFound: 'æ­¤å¸³èæ± å·²ä¸å­å¨ãè«éæ°æ´çå·²é£ç·æåå¾éè©¦ã',
                memberNotFound: 'æ­¤å¸³èå·²ä¸åæ¯è©²æ± æå¡ãè«éæ°æ´çå·²é£ç·æåå¾éè©¦ã',
                profileNotFound: 'æ­¤å·²é£ç·å¸³èå·²ä¸å­å¨ãè«éæ°æ´çå·²é£ç·æåå¾éè©¦ã',
                fallbackDisabled: 'æ­¤ä¼ºæå¨å·²åç¨æåæ± åæã',
                requestFailed: 'å·²é£ç·æåè«æ±å¤±æãè«éæ°æ´çå·²é£ç·æåå¾éè©¦ã',
                runtimeCooldown: ({ reset }: { reset: string }) =>
                    `æ­¤å¸³èæ­£å¨å·å»ï¼ç´å° ${reset}ã`,
                runtimeCooldownWithoutReset: 'æ­¤å¸³èæ«ææ­£å¨å·å»ã',
                runtimeCooldownOverrideTitle: 'åæå°æ­£å¨å·å»çå¸³èï¼',
                runtimeCooldownOverrideBody: ({ reset }: { reset: string }) =>
                    `æ­¤å¸³èæ­£å¨å·å»ï¼ç´å° ${reset}ãä»è¦åæå°å®åï¼`,
                runtimeCooldownOverrideBodyWithoutReset: 'æ­¤å¸³èæ«ææ­£å¨å·å»ãä»è¦åæå°å®åï¼',
                runtimeCooldownOverrideConfirm: 'ä»ç¶åæ',
                disconnectGroupCleanupRetryTitle: 'å¾æ± ä¸­ç§»é¤ï¼',
                disconnectGroupCleanupRetryBody: ({ service, profileId }: { service: string; profileId: string }) =>
                    `${service}ï¼${profileId}ï¼ä»è¢«å¸³èæ± ä½¿ç¨ãè¦å¾æ± ä¸­ç§»é¤ä¸¦æ·éé£ç·åï¼`,
                disconnectGroupCleanupRetryConfirm: 'ç§»é¤ä¸¦æ·é',
            },
            profiles: {
                empty: 'å°ç¡è¨­å®æªã',
                connected: 'å·²é£ç·',
                defaultBadge: 'é è¨­',
                needsReauth: 'éè¦éæ°é©è­',
                refreshing: 'æ­£å¨éæ°æ´ç',
                refreshFailedRetryable: 'éæ°æ´çå¤±æï¼å°éè©¦',
            },
            groups: {
                title: 'æ± ',
                empty: 'å°ç¡æ± ã',
                activeMember: ({ member }: { member: string }) => `ç®å ${member}`,
                memberIdentity: ({ label, id }: { label: string; id: string }) => `${label} (${id})`,
                enabledMembers: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} å·²åç¨`,
                autoFallbackEnabled: 'èªååæ´éå',
                autoFallbackDisabled: 'èªååæ´éé',
                strategyPriority: 'åªåé åº',
                strategyLeastLimited: 'æå°åéåªå',
                strategyExpiryFirst: "åªåä½¿ç¨å³å°å°æçé¡åº¦",
                strategyPerSessionSoftmax: "ä¾å·¥ä½éæ®µï¼å æ¬é¨æ©ï¼",
                strategyPerSessionUniform: "依工作階段（隨機）",
                strategyManual: 'æååæ',
                priority: ({ priority }: { priority: string }) => `åªåé åº ${priority}`,
                statusReady: 'å°±ç·',
                statusExhausted: 'å·²èç¡',
                statusNeedsMembers: 'éè¦å·²åç¨æå¡',
                cooldown: ({ time }: { time: string }) => `å·å»è³ ${time}`,
                memberActive: 'ç®åæå¡',
                memberEnabled: 'å·²åç¨',
                memberDisabled: 'å·²åç¨',
                memberPriority: ({ priority }: { priority: number }) => `åªåé åº ${priority}`,
                memberExhaustedUntil: ({ time }: { time: string }) => `èç¡è³ ${time}`,
                memberQuotaExhaustedUntil: ({ time }: { time: string }) => `ä½¿ç¨ééå¶å° ${time}`,
                memberRateLimitedUntil: ({ time }: { time: string }) => `éçéå¶å° ${time}`,
                memberCapacityLimitedUntil: ({ time }: { time: string }) => `å®¹ééå¶å° ${time}`,
                memberAuthInvalidUntil: ({ time }: { time: string }) => `é©è­ç¡æè³ ${time}`,
                memberPlanUnavailableUntil: ({ time }: { time: string }) => `æ¹æ¡ç¡æ³ä½¿ç¨è³ ${time}`,
                memberValidationBlockedUntil: ({ time }: { time: string }) => `é©è­æª¢æ¥å°éè³ ${time}`,
                memberLastFailure: ({ reason }: { reason: string }) => `ä¸æ¬¡åé¡ï¼${reason}`,
                memberAutoDisabledModelNotEntitled: "å·²èªååç¨ï¼æé¸æ¨¡åä¸å¯ç¨",
                warningNoEnabledMembers: 'æ²æå¯ç¨æ¼åæ´çå·²åç¨æå¡ã',
                warningNoFallbackMember: 'è«åæ°å¢æåç¨å¦ä¸ä½æå¡ï¼èªååæ´æè½åæå¸³èã',
            },
            groupActions: {
                title: 'æ± æä½',
                createTitle: 'å»ºç«æ± ',
                createSubtitle: 'çºæ­¤å·²é£ç·æåæ°å¢åæ´æ± ã',
                groupIdTitle: 'æ±  ID',
                groupIdBody: 'çºæ­¤å·²é£ç·æåæ± é¸æä¸åç°¡ç­ IDã',
                groupIdPlaceholder: 'team-pool-tw',
                invalidGroupIdTitle: 'æ±  ID ç¡æ',
                invalidGroupIdBody: 'è«ä½¿ç¨å­æ¯ãæ¸å­ãé»ãé£å­èæåºç·ï¼æå¤ 64 åå­åï¼ã',
                displayNameTitle: 'æ± é¡¯ç¤ºåç¨±',
                displayNameBody: 'é¸å¡«ãæé¡¯ç¤ºå¨é©è­é¸æå¨èè¨­å®ä¸­ã',
                displayNamePlaceholder: 'åéå¸³èæ± ',
                editTitle: 'ç·¨è¼¯é¡¯ç¤ºåç¨±',
                deleteTitle: 'åªé¤æ± ',
                deleteConfirmTitle: 'åªé¤æ± ',
                deleteConfirmBody: ({ group }: { group: string }) => `åªé¤ã${group}ãï¼ä½¿ç¨æ­¤æ± çå·¥ä½éæ®µå°éè¦é¸æå¦ä¸åå¸³èã`,
                enableFallback: 'åç¨èªååæ´',
                disableFallback: 'åç¨èªååæ´',
                accountFallbackDisabled: 'æ­¤ä¼ºæå¨å·²åç¨èªååæ´ã',
                runtimeFallbackUnsupported: 'æ­¤æåç¡æ³ç¨æ¼å·è¡éæ®µå¸³èåæ´ã',
                useManualStrategy: 'ä½¿ç¨æååæ',
                usePriorityStrategy: 'ä½¿ç¨åªåé åº',
                addMember: 'æ°å¢æå¡',
                addMemberSubtitle: 'å°ç¾æå·²é£ç·è¨­å®æªæ°å¢å°æ­¤æ± ã',
                noProfilesAvailable: 'ææå·²é£ç·è¨­å®æªé½å·²æ¯æå¡ã',
                memberProfileTitle: 'æå¡è¨­å®æª',
                memberProfileBody: 'è¼¸å¥è¦æ°å¢å°æ­¤æ± çè¨­å®æª IDã',
                makeActive: 'è¨­çºç®å',
                activeMember: 'ç®åæå¡',
                enableMember: 'åç¨æå¡',
                disableMember: 'åç¨æå¡',
                editPriority: 'ç·¨è¼¯åªåé åº',
                priorityTitle: 'æå¡åªåé åº',
                priorityBody: 'æ¸å­è¶å°è¶ååè©¦ã',
                invalidPriorityTitle: 'åªåé åºç¡æ',
                invalidPriorityBody: 'è«è¼¸å¥æ´æ¸ã',
                removeMember: 'ç§»é¤æå¡',
                removeMemberConfirmTitle: 'ç§»é¤æå¡',
                removeMemberConfirmBody: ({ profileId }: { profileId: string }) => `å¾æ­¤æ± ç§»é¤ã${profileId}ãï¼`,
                removeMembersConfirmBody: ({ count, members }: { count: number; members: string }) => `è¦å¾æ­¤æ± ç§»é¤${count === 1 ? "éä½æå¡" : `é ${count} ä½æå¡`}åï¼\n\n${members}`,
                manageMembersTitle: 'ç®¡çæå¡',
                manageMembersSubtitle: ({ count, total }: { count: number; total: number }) => `${total} åå¸³æ¶ä¸­ç ${count} å`,
                searchMembersPlaceholder: 'æå°è¨­å®æª',
                membersTitle: 'æå¡',
                membersSubtitle: 'å¾é¸è¦åå«å¨æ­¤æ± ä¸­çè¨­å®æªã',
            },
            groupDetail: {
                routeTitle: 'æ± ',
                nameTitle: 'æ± åç¨±',
                namePromptBody: 'é¸ææé¡¯ç¤ºå¨è¨­å®èé©è­é¸æå¨ä¸­çåç¨±ã',
                groupIdTitle: 'æ±  ID',
                membersTitle: 'æå¡',
                membersSubtitle: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} å·²åç¨`,
                optionsTitle: 'é¸é ',
                autoSwitchTitle: 'èªååæ´',
                claudeCodeAutoContinueAtUsageLimitTitle: "è®Claudeå¨éå°ç¨éä¸éæç­å¾",
                claudeCodeAutoContinueAtUsageLimitSubtitle: "å°æ¼æ°å·¥ä½éæ®µï¼è®Claudeç­å¾ç¨éä¸ééè¨­å¾èªåç¹¼çºãééå¾ç±Happierç®¡çå¾©åã",
                autoQuotaResetTitle: "èªåä½¿ç¨éé¡éè¨­",
                autoQuotaResetSubtitle: "åç¶éåä¸­æ²æå¯ç¨å¸³æ¶ä¸èç¡çéé¡å¯ä»¥éè¨­æï¼ææ¶èå·²å²å­çéè¨­æ¬¡æ¸ãé è¨­ééã",
                autoDisablePlanInvalidTitle: "åç¨ç¡æ³ä½¿ç¨æé¸æ¨¡åçå¸³æ¶",
                autoDisablePlanInvalidSubtitle: "ç¶å¸³æ¶æ¹æ¡ç¡æ³ä½¿ç¨æé¸æ¨¡åæï¼èªååç¨è©²éåå¸³æ¶ãä½ å¯ä»¥æåéæ°åç¨ãé è¨­ééã",
                autoSwitchEnabledSubtitle: 'ç¶ç®åå¸³èéè¦å¾©åæåæå°å¦ä¸ä½æå¡ã',
                autoSwitchDisabledSubtitle: 'ç¹¼çºä½¿ç¨ç®åæå¡ï¼ç´å°ä½ æååæã',
                strategyTitle: 'é¸æç­ç¥',
                strategyPriorityTitle: 'åªåé åº',
                strategyPrioritySubtitle: 'ååè©¦è¼ä½çåªåé åºæ¸å­ã',
                strategyLeastLimitedTitle: 'éå¶è¼å°åªå',
                strategyLeastLimitedSubtitle: 'åªåä½¿ç¨å¯ç¨éé¡æå¤çæå¡ã',
                strategyExpiryFirstSubtitle: "å¨ä¿çè¶³å¤ é¤éçåæä¸ï¼åªåä½¿ç¨ææ©éè¨­æå°æçå¯ç¨é¡åº¦ã",
                strategyPerSessionSoftmaxTitle: "ä¾å·¥ä½éæ®µï¼å æ¬é¨æ©ï¼",
                strategyPerSessionSoftmaxSubtitle: "æ¯åæ°å·¥ä½éæ®µé¨æ©é¸æèªå·±çå¸³èï¼åªåå©é¤éé¡è¼å¤çå¸³èã",
                strategyPerSessionUniformTitle: "依工作階段（隨機）",
                strategyPerSessionUniformSubtitle: "每個新工作階段在可用帳號中均勻隨機選擇自己的帳號，不考慮配額。",
                softmaxTemperatureTitle: "æº«åº¦ (Ï)",
                softmaxTemperatureSubtitle: ({ value }: { value: string }) => `Ï = ${value}ãè¶é«å·¥ä½éæ®µåå¸è¶å¹³åï¼è¶ä½è¶ååå©é¤éé¡æå¤çå¸³èã`,
                softmaxTemperaturePromptBody: "è¼¸å¥ 0.25 å° 10 ä¹éçæº«åº¦ãé è¨­å¼çº 1.5ï¼1 å° 3 ææè¼å¥½ã",
                softmaxOffsetTitle: "åç§» (Î´)",
                softmaxOffsetSubtitle: ({ value }: { value: string }) => `Î´ = ${value} åç¾åé»ãé¿åå¨æ°å¸³èæ¿æ¥ææå·¥ä½éæ®µã`,
                softmaxOffsetPromptBody: "è¼¸å¥ 0.1 å° 100 ä¹éçåç§»ï¼ç¾åé»ï¼ãé è¨­å¼çº 10ï¼5 å° 20 ææè¼å¥½ã",
                invalidSoftmaxValueTitle: "ç¡æçå¼",
                invalidSoftmaxTemperatureBody: "è«è¼¸å¥ 0.25 å° 10 ä¹éçæ¸å­ã",
                invalidSoftmaxOffsetBody: "è«è¼¸å¥ 0.1 å° 100 ä¹éçæ¸å­ã",
                softmaxFormulaTitle: "å¸³èå¦ä½å æ¬",
                softmaxFormulaBody: "w = (sâ² / (100 â sâ² + Î´))^(1/Ï)ï¼å¶ä¸­ sâ² = å©é¤% / (1 + é çæ¸)ã",
                strategyManualTitle: 'æååæ',
                strategyManualSubtitle: 'åªä½¿ç¨ç®åæå¡ï¼ç´å°æåè®æ´ã',
                softSwitchThresholdTitle: 'è»åæé¾å¼',
                softSwitchThresholdSubtitle: ({ percent }: { percent: string }) => `ç¶æ­¤æ± ä¸­æå¦ä¸åæå¡æææ´æ°çå¯ç¨éé¡æï¼å¨å©é¤ä½æ¼ ${percent}% æåæã`,
                softSwitchThresholdPromptTitle: 'è»åæé¾å¼',
                softSwitchThresholdPromptBody: 'è¼¸å¥å©é¤ç¾åæ¯ï¼Happier æå¨è©²å¼ä»¥ä¸åªåé¸ææ­¤å¤å¸³èæ± ä¸­æ´å®å¨çæå¡ãä½¿ç¨ 0 å¯ééé é²æ§åæã',
                invalidSoftSwitchThresholdTitle: 'é¾å¼ç¡æ',
                invalidSoftSwitchThresholdBody: 'è«è¼¸å¥ 0 å° 100 ä¹éçæ¸å­ã',
                staleProbeTitle: 'éé¡è³æéæå¾éæ°æª¢æ¥',
                staleProbeSubtitle: ({ minutes }: { minutes: string }) => `ç¶éé¡è³ææ©æ¼ ${minutes} åéæåæ¬¡æª¢æ¥ã`,
                staleProbePromptTitle: 'éé¡è³æéæå¾éæ°æª¢æ¥',
                staleProbePromptBody: 'è¼¸å¥éé¡è³æå¯éè¤ä½¿ç¨çåéæ¸ï¼è¶éå¾ Happier æéæ°æª¢æ¥ã',
                invalidStaleProbeTitle: 'æª¢æ¥ééç¡æ',
                invalidStaleProbeBody: 'è«è¼¸å¥è³å° 1 åéã',
                switchBudgetTitle: 'èªååæéå¶',
                switchBudgetSubtitle: ({ perTurn, perHour }: { perTurn: string; perHour: string }) => `æ¯è¼ªæå¤ ${perTurn} æ¬¡èªååæï¼æ¯å°æå·¥ä½éæ®µæå¤ ${perHour} æ¬¡ã`,
                recoveryModeTitle: 'æ¢å¾©æ¨¡å¼',
                recoveryModeOffSubtitle: 'ä¸èªåæ¢å¾©æ­¤æ± ã',
                recoveryModeWaitUntilResetSubtitle: 'ç­å¾éå¶éè¨­å¾ç¹¼çºã',
                recoveryModeSwitchThenResumeSubtitle: 'åæå°å¶ä»æå¡å¾ç¹¼çºã',
                recoveryModeSwitchOrWaitSubtitle: 'å¯è¡æåæå°å¶ä»æå¡ï¼å¦åç­å¾éè¨­ã',
                recoveryPromptTitle: 'æ¢å¾©æç¤º',
                recoveryPromptSubtitle: 'å°æ­¤æ± ä½¿ç¨æ¨æºæ¢å¾©åç¹¼çºæç¤ºã',
                missingTitle: 'æ¾ä¸å°æ± ',
                missingBody: ({ service, groupId }: { service: string; groupId: string }) =>
                    `${service} ä¸­ä¸å­å¨åçºã${groupId}ãçæ± ã`,
            },
        },
        pools: {
            title: 'æ± ',
            autoBadge: 'èªå',
            manualBadge: 'æå',
            capacity: ({ percent }: { percent: number }) => `å®¹é ${percent}%`,
            avatarOverflowA11y: ({ count }: { count: number }) => `å¦æ ${count} ä½æå¡`,
            memberWarningsA11y: ({ count }: { count: number }) => `${count} ä½æå¡éè¦æ³¨æ`,
            create: {
                title: 'å»ºç«æ± ',
                subtitle: 'çºæ­¤å·²é£ç·æåæ°å¢åæ´æ± ã',
            },
            empty: {
                title: 'å°ç¡æ± ',
                subtitle: 'å»ºç«æ± å³å¯å¨å¸³èä¹éèªååæ´ã',
            },
            loadError: {
                title: 'ç¡æ³è¼å¥æ± ',
                subtitle: 'å¸³èæ± è¼å¥å¤±æãè«æª¢æ¥ç¶²è·¯é£ç·å¾éè©¦ã',
                staleTitle: 'é¡¯ç¤ºæè¿ä¸æ¬¡å·²ç¥çæ± ',
                staleSubtitle: 'ç¡æ³éæ°æ´çææ°çæ± æ¸å®ãè«éè©¦ä»¥æ´æ°ã',
                retry: 'éè©¦',
            },
            detail: {
                summaryTitle: 'æ¦è¦½',
                serverActiveStatusTitle: 'å·²å²å­å°ä¼ºæå¨',
                serverActiveStatusSubtitle: 'éæ¯ä¼ºæå¨ä¸æä¹å²å­çä½¿ç¨ä¸­å¸³èãé¢ç·è£ç½®æå¨éæ°é£ç·æå¥ç¨ï¼æ­¤ç«é¢ä¸¦ä¸è¡¨ç¤ºææè£ç½®é½å·²å®æåæ­¥ã',
                summary: ({ count, strategy }: { count: number; strategy: string }) => `${count} åå¸³è Â· ${strategy}`,
                membersTitle: 'æå¡',
                moveUp: 'ä¸ç§»',
                moveDown: 'ä¸ç§»',
                activeBadge: 'ç®å',
                noMembersTitle: 'å°ç¡æå¡',
                noMembersSubtitle: 'å°å·²é£ç·å¸³èæ°å¢å°æ­¤æ± ã',
                behaviorTitle: 'è¡çº',
                quotaLimitsTitle: 'ä½¿ç¨éå¶',
                quotaLimitsAll: 'ææå·²åå ±çéå¶',
                quotaLimitsAllDescription: 'ä½¿ç¨éåä¸­å·²åç¨å¸³èåå ±çææéå¶ï¼æ°åå ±çéå¶æèªåç´å¥ã',
                quotaLimitsRefreshing: ({ count }: { count: number }) => `æ­£å¨éæ°æ´ç ${count} åå·²åç¨å¸³èï¼éå¶æ¸å®å¯è½ä»ä¸å®æ´ã`,
                quotaLimitsSelected: ({ count }: { count: number }) => `å·²é¸å ${count} é `,
                quotaLimitsUnavailable: 'éæ°æ´çå¸³æ¶è³æå¾æé¡¯ç¤ºä½¿ç¨éå¶ã',
                quotaLimitsSearch: 'æå°ä½¿ç¨éå¶',
                quotaLimitNotReportedWithId: ({ id }: { id: string }) => `ç®åæ²æå·²åç¨å¸³èåå ± Â· ä¾æå IDï¼${id}`,
                quotaLimitProviderTitle: 'ä¾æåéå¶',
                quotaLimitDetails: ({ windowCount, windowSummary, accountCount, totalAccountCount }: { windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} åè¦çª Â· ` : ''}${totalAccountCount} åå·²åç¨å¸³èä¸­æ ${accountCount} ååå ±`,
                quotaLimitModelDetails: ({ model, windowCount, windowSummary, accountCount, totalAccountCount }: { model: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${model} Â· ${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} åè¦çª Â· ` : ''}${totalAccountCount} åå·²åç¨å¸³èä¸­æ ${accountCount} ååå ±`,
                quotaLimitProviderDetails: ({ id, windowCount, windowSummary, accountCount, totalAccountCount }: { id: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} åè¦çª Â· ` : ''}${totalAccountCount} åå·²åç¨å¸³èä¸­æ ${accountCount} ååå ± Â· IDï¼${id}`,
                advancedTitle: 'é²é',
                advancedSubtitle: 'å¾®èª¿æ­¤æ± åæå¸³èçææ©èæ¹å¼ã',
                manualApplyDivergenceTitle: 'å·²å¨ä¼ºæå¨ä¸åæï¼ä½æªå¨å·è¡ä¸­çå·¥ä½éæ®µçæ',
                manualApplyDivergenceSubtitle: ({ detail }: { detail: string }) => `ä½¿ç¨ä¸­çå¸³èå·²å¨ä¼ºæå¨ä¸è®æ´ï¼ä½æªè½å¥ç¨å°å·è¡ä¸­çå·¥ä½éæ®µï¼${detail}ï¼ãè«éè©¦ï¼æéåä»¥è®ææå§å®¹ä¿æå¨ä¸ä¸åå¸³èã`,
                manualApplyRetry: 'éè©¦å¥ç¨å°å·è¡ä¸­çå·¥ä½éæ®µ',
                manualApplyRevert: 'éåå°ä¸ä¸åå¸³è',
                machineTarget: {
                    title: 'ç¡æ³å¥ç¨å°å·è¡ä¸­çå·¥ä½éæ®µ',
                    noBoundSession: 'ç®åæ²æå·è¡ä¸­çå·¥ä½éæ®µå¨ä½¿ç¨æ­¤æ± ï¼å æ­¤ç¡æ³å³æå¥ç¨åæãè«å¨æ­¤æ± ä¸ååä¸åå·¥ä½éæ®µå¾éè©¦ã',
                    offline: 'å·è¡æ­¤æ± å·¥ä½éæ®µçæ©å¨å·²é¢ç·ï¼åæç¡æ³ééãè«è®è©²æ©å¨éæ°ä¸ç·å¾éè©¦ã',
                },
            },
            behavior: {
                autoRestorePrimaryTitle: 'éè¨­ææ¢å¾©ä¸»è¦å¸³è',
                autoRestorePrimarySubtitle: 'ç¶é¦é¸æå¡çéé¡éè¨­å¾åæåå®ã',
                switchOnGroupSubtitle: 'ç¼çæ­¤ææ³æåæå°å¶ä»æå¡ã',
                switchOn: {
                    usageLimit: 'å·²éä½¿ç¨éä¸é',
                    authExpired: 'é©è­å·²éæ',
                    accountChanged: 'å¸³èå·²è®æ´',
                    refreshFailure: 'éæ°æ´çå¤±æ',
                },
            },
            delete: {
                title: 'åªé¤æ± ',
                subtitle: 'åªé¤æ­¤æ± ãæå¡å¸³èä»ä¿æé£ç·ã',
                confirmTitle: 'åªé¤æ± ',
                confirmMessage: ({ name }: { name: string }) => `åªé¤ã${name}ãï¼ä½¿ç¨æ­¤æ± çå·¥ä½éæ®µå°éè¦é¸æå¦ä¸åå¸³èã`,
            },
        },
        profile: {
            profileId: 'è¨­å®æª ID',
            status: 'çæ',
            email: 'é»å­éµä»¶',
            accountId: 'å¸³è ID',
            quotaTitle: 'éé¡',
            defaultSubtitle: 'æ­¤è¨­å®æªé è¨­é¸å',
            setDefaultSubtitle: 'é è¨­ä½¿ç¨æ­¤è¨­å®æª',
            disconnectSubtitle: 'ç§»é¤æ­¤è¨­å®æªçæè­',
            reconnectSubtitle: 'éæ°é©è­æ­¤è¨­å®æª',
            replaceTokenSubtitle: 'æ¿ææ­¤è¨­å®æªçæè­',
            connectionGroupTitle: 'é£ç·',
            connectedVia: 'é£ç·æ¹å¼',
            connectedViaToken: 'å­åæ¬æ',
            connectedViaOauth: 'OAuth',
            lastRefreshed: 'ä¸æ¬¡éæ°æ´ç',
            refreshQuotaNow: 'ç«å³éæ°æ´çéé¡',
            refreshQuotaNowSubtitle: 'åå¾æ­¤å¸³èçææ°ç¨éã',
            poolsGroupTitle: 'æ± ',
            pools: {
                emptyTitle: 'æªå å¥ä»»ä½æ± ',
                emptySubtitle: 'å°æ­¤å¸³èå å¥æ± ä»¥å¯¦ç¾èªååæ´ã',
            },
            addToPool: 'å å¥æ± ',
            addToPoolSubtitle: 'å°æ­¤å¸³èç¨ä½æ± ä¸­çåæ´å¸³èã',
            settingsGroupTitle: 'è¨­å®',
            setDefaultRowTitle: 'è¨­çºé è¨­',
            removeGroupTitle: 'ç§»é¤',
        },
        authModal: {
            nativeAuthTitle: 'å¾ç«¯åçé©è­',
            nativeAuthSubtitle: 'ä½¿ç¨æ¬æ© CLI ç»å¥ / API éé°',
            groupReadySubtitle: 'ä½¿ç¨ç®åæå¡ï¼ä¸¦å¯å¨éè¦æåæ´',
            groupExhaustedSubtitle: 'ææå·²åç¨æå¡é½å¨ç­å¾é¡åº¦æ¢å¾©',
            groupNeedsMembersSubtitle: 'ä½¿ç¨æ­¤æ± åè«æ°å¢æåç¨æå¡',
            groupSwitchingSubtitle: 'æ­£å¨åææ± æå¡',
            startOnMember: 'èµ·å§å¸³æ¶',
            groupErrorSubtitle: 'æ­¤æ± éè¦èç',
            groupUnknownSubtitle: 'æºåçæä»å¨åæ­¥',
            groupUnsupportedSubtitle: 'æ­¤å·è¡éæ®µç¡æ³åæå¸³èæ± ',
            connectedServicesTitle: 'ä½¿ç¨å·²é£ç·æå',
            connectedServicesSubtitle: 'å¾ Happier é²ç«¯åå¾ä¸¦çæ',
            notConnectedTitle: 'æ²æå·²é£ç·çæå',
            notConnectedSubtitle: 'é»æä»¥éåè¨­å®',
            profileLabel: 'è¨­å®æª',
        },
    },

    appCrash: {
        saveDiagnostics: "å²å­è¨ºæ·è³è¨",
        diagnosticsSaveFailed: "ç¡æ³å²å­è¨ºæ·è³è¨ãç¶æ©è©³ç´°è³æä»å¯ä½¿ç¨ãè«éè©¦æè¤è£½è©³ç´°è³æã",
        copyFailed: "ç¡æ³è¤è£½ç¶æ©è©³ç´°è³æãè«éè©¦ã",
        discardFailed: "ç¡æ³æ¨æ£å·²å²å­çç¶æ©ãè«éè©¦ã",
        restartWithoutReport: "ä¸å²å­ä¸¦éæ°åå",
        reportSaveFailed: "ç¡æ³å²å­ç¶æ©è©³ç´°è³æãè«å¨éæ°åååè¤è£½é¯èª¤è©³ç´°è³æï¼æéè©¦åå ±ã",
        savedReportNotice: "å·²å²å­çç¶æ©é¡¯ç¤ºæ¼ä¸æ¹ãè«å¨æäº¤åæª¢æ¥ä¸¦ç·¨è¼¯ãæäº¤ææ¨æ£åï¼è³è¨æä¿çå¨æ­¤è£ç½®ä¸ã",
        discardSavedReport: "æ¨æ£å·²å²å­çç¶æ©",
        stackTruncated: "æ­¤æ¬ä½ä¸­çå çå·²ç¸®ç­ãå®æ´ç¶æ©è³è¨ä»å²å­å¨æ­¤è£ç½®ä¸ã",
        title: 'ç¼çé¯èª¤',
        subtitle: 'Happier ç¼çäºéé æçé¯èª¤ãä½ å¯ä»¥éæ°ååæç¨ç¨å¼ä»é¢ï¼æè¤è£½è©³ç´°è³è¨ä»¥ä¾¿æ¯æ´ææ¥ã',
        detailsTitle: 'é¯èª¤è©³ç´°è³è¨',
        restart: 'éæ°ååæç¨ç¨å¼',
        restartAndReportIssue: 'éæ°ååä¸¦æäº¤åé¡åå ±',
        copyDetails: 'è¤è£½é¯èª¤è©³ç´°è³è¨',
    },

    webCryptoGate: {
        title: 'éè¦å®å¨é£ç·',
        subtitle: 'æ­¤é é¢éè¦ WebCrypto ä¾ä¿è­·ä½ çè³æãç±æ¼çè¦½å¨è¦æ±å®å¨å§å®¹ç°å¢ï¼å¦ HTTPS/localhostï¼ï¼æ­¤ä¾æºç¡æ³ä½¿ç¨ WebCryptoã',
        howToFix: 'å¦ä½ä¿®æ­£',
        fixHttps: 'è«ä½¿ç¨ HTTPS éå UIï¼å»ºè­°ï¼ã',
        fixTunnel: 'å¦éå¨ LAN å§å­åï¼è«ä½¿ç¨ HTTPS é§éæå· TLS çååä»£çã',
        fixLocalhost: 'è¥å¨åä¸å°æ©å¨ä¸å­åï¼è«ä½¿ç¨ http://localhostï¼åç°ä½åæè¢«è¦çºå®å¨ï¼ã',
        currentOrigin: 'ç®åä¾æº',
        secureContext: 'å®å¨å§å®¹ç°å¢',
        copyDetails: 'è¤è£½è©³ç´°è³è¨',
        reload: 'éæ°æ´ç',
    },

      common: {
          // Simple string constants
          cancel: 'åæ¶',
          close: 'éé',
          minimizeWindow: "æå°åè¦çª",
          maximizeWindow: "æå¤§åè¦çª",
          restoreWindow: "éåè¦çª",
          closeWindow: "ééè¦çª",
          open: 'éå',
          done: 'å®æ',
          reorder: 'éæ°æåº',
          moveUp: 'ä¸ç§»',
          moveDown: 'ä¸ç§»',
          authenticate: 'é©è­',
          moreActions: 'æ´å¤æä½',
          moreActionsHint: 'æéåå«æ´å¤æä½çé¸å®',
          dismissKeyboard: 'æ¶èµ·éµç¤',
          duplicate: 'è¤è£½',
          save: 'å²å­',
          saveAs: 'å¦å­çº',
		          error: 'é¯èª¤',
		          success: 'æå',
		          info: 'è³è¨',
		          comingSoon: 'å³å°æ¨åº',
		        ok: 'ç¢ºå®',
		        continue: 'ç¹¼çº',
		        back: 'è¿å',
                previous: 'ä¸ä¸å',
                next: 'ä¸ä¸å',
	        start: 'éå§',
	        create: 'å»ºç«',
        rename: 'éæ°å½å',
        remove: 'ç§»é¤',
        edit: 'ç·¨è¼¯',
        update: 'æ´æ°',
        commit: 'æäº¤',
        history: 'æ­·å²',
        applied: 'å·²å¥ç¨',
        signOut: 'ç»åº',
        keep: 'ä¿ç',
        reset: 'éè¨­',
        logout: 'ç»åº',
        yes: 'æ¯',
        no: 'å¦',
        on: 'éå',
        off: 'éé',
        discard: 'æ¾æ£',
        version: 'çæ¬',
        copied: 'å·²è¤è£½',
        copy: 'è¤è£½',
        paste: 'è²¼ä¸',
        expand: 'å±é',
        collapse: 'æ¶èµ·',
        scanning: 'ææä¸­...',
        urlPlaceholder: 'https://example.com',
        home: 'é¦é ',
        message: 'è¨æ¯',
        send: 'å³é',
        attach: 'éå ',
        addImage: 'æ°å¢åç',
        takePhoto: 'æç§',
        addFile: 'æ°å¢æªæ¡',
        linkFile: 'é£çµæªæ¡',
        files: 'æªæ¡',
        path: 'è·¯å¾',
        fileViewer: 'æªæ¡æª¢è¦å¨',
        loading: 'è¼å¥ä¸­...',
        retry: 'éè©¦',
        or: 'æ',
        delete: 'åªé¤',
        deleted: 'å·²åªé¤',
        optional: 'é¸å¡«',
        default: 'é è¨­',
        enabled: 'å·²åç¨',
          disabled: 'å·²åç¨',
      },

      modelPickerOverlay: {
          refreshModelsA11y: 'éæ°æ´çæ¨¡å',
          loadingModelsA11y: 'æ­£å¨è¼å¥æ¨¡åâ¦',
          refreshingModelsA11y: 'æ­£å¨éæ°æ´çæ¨¡åâ¦',
          searchPlaceholder: 'æå°æ¨¡åâ¦',
          customTitle: 'èªè¨â¦',
          effectiveLabel: ({ label }: { label: string }) => `çæï¼${label}`,
      },

      profile: {
          userProfile: 'ä½¿ç¨èè³æ',
          details: 'è©³æ',
          firstName: 'å',
        lastName: 'å§',
        username: 'ä½¿ç¨èåç¨±',
        status: 'çæ',
    },

    status: {
        connected: 'å·²é£ç·',
        connecting: 'é£ç·ä¸­',
        disconnected: 'å·²ä¸­æ·é£ç·',
        error: 'é¯èª¤',
        online: 'ç·ä¸',
        working: 'æ­£å¨å·¥ä½...',
        workingRetained: 'å·¥ä½ä¸­ï¼ç­å¾æ´æ°â¦',
        keptInAttention: 'å·²ä¿çå¨éè¦æ³¨æ',
        archiving: 'æ­£å¨å°å­â¦',
        backgroundActive: ({ count }: { count: number }) => `èæ¯å·è¡ ${count} é `,
        activityUnknown: 'æ´»åçæç¡æ³ä½¿ç¨',
        readyForReview: 'å·²å¯å¯©é±',
        offline: 'é¢ç·',
        lastSeen: ({ time }: { time: string }) => `æå¾æ´»èºæé ${time}`,
        actionRequired: 'éè¦æä½',
        waitingForYourResponse: 'ç­å¾ä½ çåè¦',
        permissionRequired: 'éè¦æ¬é',
        activeNow: 'ç®åæ´»èº',
        unknown: 'æªç¥',
    },

    connectionStatus: {
        title: 'é£ç·',
        thisComputerConnectedTo: ({ relay }: { relay: string }) => `éå°é»è¦å·²é£ç·å° ${relay}`,
        thisComputerRelayConnected: 'å·²é£ç·',
        thisComputerRelayOffline: 'é¢ç·',
        thisComputerRelayNeedsAttention: 'éè¦èç',
        thisComputerSetUpFor: ({ relay }: { relay: string }) => `å·²çº ${relay} è¨­å®`,
        labels: {
            server: 'ä¼ºæå¨',
            socket: 'å¥æ¥å­',
            authenticated: 'å·²é©è­',
            lastSync: 'ä¸æ¬¡åæ­¥',
            nextRetry: 'ä¸æ¬¡éè©¦',
            lastError: 'ä¸æ¬¡é¯èª¤',
            thisComputer: 'éå°é»è¦',
        },
    },

    time: {
        justNow: 'åå',
        minutesAgo: ({ count }: { count: number }) => `${count} åéå`,
        hoursAgo: ({ count }: { count: number }) => `${count} å°æå`,
        nowShort: 'ç¾å¨',
        minutesAgoShort: ({ count }: { count: number }) => `${count}åéå`,
        hoursAgoShort: ({ count }: { count: number }) => `${count}å°æå`,
        daysAgoShort: ({ count }: { count: number }) => `${count}å¤©å`,
    },

    commandMenu: {
        empty: 'æ²æçµæ',
    },

    selectionList: {
        emptyMatch: 'æ²æç¬¦åé ç®',
        clearInput: 'æ¸é¤',
        backTo: ({ label }: { label: string }) => `è¿å ${label}`,
        dynamicSectionError: 'ç¼çäºé¯èª¤',
        pathNotFound: 'æ¾ä¸å°è·¯å¾',
        backShortcut: 'è¿å',
    },

    connect: {
        restoreAccount: 'æ¢å¾©å¸³æ¶',
        enterSecretKey: 'è«è¼¸å¥éé°',
        invalidSecretKey: 'ç¡æçéé°ï¼è«æª¢æ¥å¾éè©¦ã',
        enterUrlManually: 'æåè¼¸å¥ URL',
        scanComputerQrUnavailableTitle: 'ç¡æ³ææé»è¦ç«¯ QR ç¢¼',
        scanComputerQrUnavailableBody: 'æ­¤ä¼ºæå¨å·²åç¨æ­¤ç»å¥æ¹å¼ãè«ä½¿ç¨ä¸æ¹å¶ä»é¸é ä¾éåå¸³èã',
        scanComputerQrInstructions: 'ææé»è¦ç«¯ Happierï¼è¨­å® â æ°å¢ææ©ï¼ä¸­é¡¯ç¤ºç QR ç¢¼ã',
        scanComputerQrButton: 'ææ QR ç¢¼ç»å¥',
        waitingForApproval: 'ç­å¾ç¢ºèªâ¦',
        showQrInstead: 'æ¹çºé¡¯ç¤º QR ç¢¼',
        addPhoneQrInstructions: 'ä½¿ç¨ Happier ææ© App æææ­¤ QR ç¢¼ï¼å¨ææ©ä¸ç»å¥ã',
        serverUrlNotEmbeddedTitle: 'å¨ææ©ä¸è¨­å®ä¼ºæå¨',
        serverUrlNotEmbeddedBody:
            'æ­¤ QR ç¢¼ç¡æ³åå«ä¼ºæå¨ä½åï¼å çºä¼ºæå¨è¢«è¨­å®çº localhostãè«å¨ææ©ä¸åå¾ è¨­å® â ä¼ºæå¨ï¼æ°å¢ä¸åææ©å¯é£ç·ç URLï¼ä¾å¦åç¶² IP æ Tailscale URLï¼ï¼ç¶å¾åææä¸æ¬¡ã',
        pairingRequestTitle: 'éå°è«æ±',
        pairingRequestBody: 'ç¢ºèªæ­¤é©è­ç¢¼èææ©ä¸é¡¯ç¤ºçä¸è´ï¼ç¶å¾æ¹åã',
        pairingAlreadyRequestedTitle: 'QR ç¢¼å·²è¢«ä½¿ç¨',
        pairingAlreadyRequestedBody: 'æ­¤ QR ç¢¼å·²å¨å¦ä¸æ¯ææ©ä¸ææãè«å¨é»è¦ä¸ç¢çæ°ç QR ç¢¼ã',
        deviceLabel: 'è£ç½®',
        confirmCodeLabel: 'ç¢ºèªç¢¼',
        approveButton: 'æ¹å',
        generateNewQrCode: 'ç¢çæ°ç QR ç¢¼',
        pairingQrExpired: 'æ­¤ QR ç¢¼å·²éæãè«ç¢çæ°ç QR ç¢¼ã',
        accountUrlPlaceholder: 'happier:///account?...',
        restoreQrInstructions: 'å¨å·²ç»å¥çè£ç½®ä¸åå¾ è¨­å® â å¸³æ¶ ä¸¦æææ­¤ QR ç¢¼ã',
        externalAuthVerifiedTitle: ({ provider }: { provider: string }) => `${provider} é©è­å®æ`,
        externalAuthVerifiedBody: ({ provider }: { provider: string }) =>
            `æåæ¾å°äºè ${provider} éè¯çæ¢æ Happier å¸³æ¶ãè¦å¨æ­¤è£ç½®ä¸å®æç»å¥ï¼è«ä½¿ç¨ QR code æä½ çå¯é°ä¾éåå¸³æ¶éé°ã`,
        linkNewDeviceTitle: 'é£çµæ°è£ç½®',
        linkNewDeviceSubtitle: 'æææ°è£ç½®ä¸é¡¯ç¤ºç QR Code ä»¥å°å¶é£çµè³æ­¤å¸³æ¶',
        pairingConnectionWarningTitle: "ä¼ºæå¨å·²ä¸­æ·é£ç·",
        pairingConnectionWarningBody: "éå°éè¦è½å¤ å­åä¼ºæå¨ãè«æª¢æ¥é£ç·ï¼æææå¶ä»ä¼ºæå¨ç QR Codeã",
        linkNewDeviceQrInstructions: 'å¨æ°è£ç½®ä¸éå Happier ä¸¦é¡¯ç¤º QR Code',
        scanQrCodeOnDevice: 'ææ QR Code',
        unsupported: {
            connectTitle: ({ name }: { name: string }) => `é£çµ ${name}`,
            runCommandInTerminal: 'å¨çµç«¯æ©ä¸­å·è¡ä»¥ä¸æä»¤ï¼',
            runCommandInTerminalWithCommand: ({ command }: { command: string }) =>
                `å¨çµç«¯æ©ä¸­å·è¡ä»¥ä¸æä»¤ï¼\n\n${command}`,
            command: ({ name }: { name: string }) => `happier connect ${name}`,
        },
    },

  subAgentGuidance: {
    ruleEditor: {
      header: {
        newRule: "æ°è¦å",
        editRule: "ç·¨è¼¯è¦å",
      },
      enabled: {
        title: "åç¨",
      },
      enabledState: {
        enabled: "å·²åç¨",
        disabled: "å·²åç¨",
      },
      common: {
        noPreference: "ç¡åå¥½",
      },
      titleField: {
        label: "æ¨é¡ï¼å¯é¸ï¼",
        placeholder: "ä¾å¦ï¼UI å·¥ä½",
      },
      descriptionField: {
        label: "ä»£çæè©²ä½æå§æ´¾ï¼",
        placeholder: "æè¿°ä½æï¼å¦ä½å§æ´¾â¦",
      },
      backendPicker: {
        title: "ç®æ¨å¾ç«¯ï¼å¯é¸ï¼",
        searchPlaceholder: "æå°å¾ç«¯",
        noPreference: {
          subtitle: "è®ä»£çèªè¡é¸æå¾ç«¯ã",
        },
      },
      modelPicker: {
        title: "ç®æ¨æ¨¡åï¼å¯é¸ï¼",
        searchPlaceholder: "æå°æ¨¡å",
        noPreference: {
          subtitle: "è®å¾ç«¯é¸æé è¨­æ¨¡åã",
        },
      },
      intent: {
        title: "å»ºè­°æåï¼å¯é¸ï¼",
        noPreference: {
          subtitle: "è®ä»£çèªè¡æ±ºå®æåã",
        },
        options: {
          review: {
            title: "å¯©æ¥",
            subtitle: "ç¨å¼ç¢¼å¯©æ¥ï¼ç¼ç¾ã",
          },
          plan: {
            title: "è¦å",
            subtitle: "è¦åï¼æ¶æ§ã",
          },
          delegate: {
            title: "å§æ´¾",
            subtitle: "å§æ´¾ï¼å·è¡ã",
          },
        },
      },
      exampleToolCalls: {
        label: "å·¥å·å¼å«ç¯ä¾ï¼å¯é¸ï¼æ¯è¡ä¸åï¼",
        placeholder: "ä¾å¦ï¼execution.run.start â¦",
      },
    },
        settings: {
      groupTitle: "å­ä»£ç",
      disabled: {
        footer:
          "Execution runs å·²åç¨ãè«å¨ è¨­å® â åè½ ä¸­åç¨ Execution Runsï¼ä»¥ä½¿ç¨å§æ´¾æå¼ã",
        enableExecutionRuns: {
          title: "åç¨ Execution Runs",
          subtitle: "éååè½è¨­å®",
        },
      },
      footer:
        "è¦åæéå å°ç³»çµ±æç¤ºè©ï¼è®ä¸»ä»£çç¥éä½ åå¥½ä½æä»¥åå¦ä½ååå­ä»£çå·è¡ã",
      overview: {
        groupTitle: "ç¸½è¦½",
        footer:
          "ä½¿ç¨æ­¤é é¢è¨­å®å­ä»£çæå¼ï¼ä¸¦å¿«éåå¾ç¸éçæä¾èãå¾ç«¯èå·¥ä½éæ®µè¨­å®ã",
        explainerTitle: "æ­¤é é¢æ§å¶çå§å®¹",
        explainerSubtitle:
          "å­ä»£ççå§æ´¾æå¼ï¼ä»¥ååå¾æä¾èå°å±¬å­ä»£çè¨­å®çé£çµã",
        happierStatusTitle: "å­ä»£ç",
        happierStatusEnabledSubtitle:
          "å·²åç¨ãä½ å¯ä»¥å¾æ¯æ´çå·¥ä½éæ®µååå­ä»£çã",
        happierStatusDisabledSubtitle:
          "å·²åç¨ãéååè½è¨­å®ä»¥åç¨å­ä»£çã",
      },
      related: {
        groupTitle: "ç¸éè¨­å®",
        footer:
          "å­ä»£ççååèæ§å¶ä¹åæ±ºæ¼å·¥ä½éæ®µè¡çºãæä¾èèå·²è¨­å®çå¾ç«¯ã",
        sessionTitle: "å·¥ä½éæ®µè¡çº",
        sessionSubtitle:
          "è¨æ¯éåºãå¿ç¢å°åèéæ­ï¼æ¢å¾©è¡çºã",
        providersTitle: "æä¾è",
        providersSubtitle:
          "æä¾èå°å±¬çé©è­ãå·è¡éæ®µèä»£çè¨­å®ã",
        backendsTitle: "ACP ç®é",
        backendsSubtitle: "å·²è¨­å®çå¾ç«¯èèªè¨ååç®æ¨ã",
      },
      enableInjection: {
        title: "Happier å·è¡æç¤º",
        subtitle: "ééå¾ï¼ç·¨ç¢¼ä»£ççç³»çµ±æç¤ºè©ä¸­å°ç§»é¤åçåªåè·¯ç±èªªæè Happier å·è¡æ©å¶ã",
      },
      notifyParentOnCompletion: { title: 'å·è¡å®ææéç¥ç¶ä»£ç', subtitle: 'åç¶ä»£çå³éçµæ§åçå®æäºä»¶ã' },
      characterBudget: {
        title: "èªè¨è¦åå­åä¸é",
        subtitle: ({ value }: { value: string }) => `${value} åå­å`,
        promptTitle: "èªè¨è¦åå­åä¸é",
        promptBody: "ç³»çµ±æç¤ºè©ä¸­èªè¨å·è¡è¦åçæå¤§å­åæ¸ã",
      },
      rules: {
        groupTitle: "æå¼è¦å",
        footerEnabled:
          "é»ä¸ä¸è¦åå³å¯ç·¨è¼¯ãä»£çææå®åç¶æå§æ´¾æç¤ºã",
        footerDisabled: "åç¨æ³¨å¥ä»¥ååè¦åã",
        emptyTitle: "å°ç¡è¦å",
        emptySubtitle: "æ°å¢è¦åä»¥å¼å°å§æ´¾ã",
        addRuleTitle: "æ°å¢è¦å",
        addRuleSubtitle: "å»ºç«æ°çæå¼è¦å",
        untitled: "æªå½åè¦å",
        descriptionFallback: "æè¿°ä½ææå§æ´¾ã",
        tapToEdit: "é»ä¸ä¸å³å¯ç·¨è¼¯",
        meta: {
          target: ({ value }: { value: string }) => `ç®æ¨ï¼${value}`,
          model: ({ value }: { value: string }) => `æ¨¡åï¼${value}`,
          intent: ({ value }: { value: string }) => `æåï¼${value}`,
        },
      },
      preview: {
        title: "é è¦½",
        footer: "éæ¯éå å°ç³»çµ±æç¤ºè©ä¸­çï¼æªæ·å¾ï¼æå­ã",
        systemPromptLabel: "ç³»çµ±æç¤ºè©ï¼å·²éå ï¼",
      },
      providers: {
        claude: {
          title: "Claude åéä»£ç",
          footer:
            "æä¾èå°å±¬çå­ä»£çè¡çºä»ç±æä¾èè¨­å®ç«é¢è² è²¬ã",
          openTitle: "Claude å­ä»£çé¸é ",
          openSubtitle:
            "ç®¡ç Agent Teams èå¶ä» Claude å°å±¬çå­ä»£çè¡çºã",
        },
      },
    },
  },

  settings: {
        title: 'è¨­å®',

        // Main settings hub category groups
        profileAndAccount: 'åäººè³æèå¸³è',
        aiAndAgents: 'AI èä»£ç',
        sessionsBehavior: 'å·¥ä½éæ®µèè¡çº',
        general: 'ä¸è¬',
        filesAndSourceControl: 'æªæ¡èåå§ç¢¼æ§å¶',
        system: 'ç³»çµ±',

        // Renamed / promoted items
        sessions: 'å·¥ä½éæ®µ',
        transcript: 'å°è©±è¨é',
        transcriptSubtitle: 'æèãå·¥å·åç¾èç¨å¼ç¢¼é¡¯ç¤º',
        permissions: 'æ¬é',
        permissionsSubtitle: 'æ¬éæ¨¡å¼èæ ¸åè¡çº',
        filesSourceControl: 'æªæ¡èåå§ç¢¼æ§å¶',
        filesSourceControlSubtitle: 'ç·¨è¼¯å¨ãå·®ç°æ¯è¼èåå§ç¢¼æ§å¶æ´å',
        workspaces: 'å·¥ä½å',
        workspacesSubtitle: 'ç®¡çå·²é£çµçå·¥ä½åãä½ç½®èç°½åº',

        connectedAccounts: 'å·²é£çµå¸³æ¶',
        connectedAccountsDisabled: 'å·²åç¨å·²é£çµçæåã',
        connectAccount: 'é£çµå¸³æ¶',
        github: 'GitHub',
        machines: 'è£ç½®',
        features: 'åè½',
        social: 'ç¤¾äº¤',
        account: 'å¸³æ¶',
        accountSubtitle: 'ç®¡çæ¨çå¸³æ¶è©³æ',
        addYourPhone: 'æ°å¢ææ©',
        addYourPhoneSubtitle: 'é¡¯ç¤º QR ç¢¼ä»¥ä¾¿å¨ææ©ä¸ç»å¥',
        addMachine: 'æ°å¢æ©å¨',
        machineSetupCurrentMachineTitle: 'éå°é»è¦',
        machineSetupCurrentMachineSubtitle: 'ç´æ¥å¨æ­¤è£ç½®ä¸åç¨ Happier',
        machineSetupAdoptExistingTitle: 'æ¡ç¨æ¢æå®è£',
        machineSetupAdoptExistingSubtitle: 'ä½¿ç¨æ­¤è£ç½®ä¸æ¢æçå®è­·è¡ç¨/æåè¨­å®',
        machineSetupAdoptExistingProgressTitle: 'æ­£å¨æª¢æ¥æ¢æå®è£',
        machineSetupAdoptExistingNotReady: 'æªæ¾å°å¯ç¨çå®è£ãè«æ¹çºå¨æ­¤è£ç½®ä¸éå§è¨­å®ã',
        machineSetupSshMachineTitle: 'éé SSH é£ç·é ç«¯æ©å¨',
        machineSetupSshMachineSubtitle: 'é£ç·éç¼ä¸»æ©ãVM æä¼ºæå¨',
        machineSetupStagesTitle: 'æ¥ä¸ä¾æç¼çä»éº¼',
        machineSetupStageConnect: 'é£ç·ä¸¦é©è­å­åæ¬',
        machineSetupStageInstall: 'å®è£ Happier ä¸¦éå°æ­¤æ©å¨',
        machineSetupStageFinish: 'å¨å§å»ºçµç«¯ä¸­å®æè¨­å®',
        machineSetupComingSoon: 'æ©å¨åç¨åè½å³å°æ¨åºã',
        machineSetupTaskWaitingForInput: 'ç­å¾è¼¸å¥',
        machineSetupRemoteSshTargetLabel: 'SSH ç®æ¨',
        machineSetupRemoteSshAgentAuthLabel: 'ä½¿ç¨ SSH ä»£çç¨å¼',
        machineSetupRemoteSshKeyFileAuthLabel: 'ä½¿ç¨èº«åéé°æª',
        machineSetupRemoteSshIdentityFileLabel: 'èº«åéé°æªè·¯å¾',
        machineSetupRemoteRelayRuntimeLabel: 'ä¹å¨é ç«¯æ©å¨ä¸å®è£ Relay å·è¡éæ®µ',
        machineSetupRemoteRelayRuntimeTitle: 'é ç«¯ Relay å·è¡éæ®µ',
        machineSetupRemoteRelayRuntimeReadyTitle: 'å·²å¨é ç«¯æ©å¨ä¸å°±ç·',
        machineSetupRemoteRelayRuntimeReadySubtitle: 'Relay å·è¡éæ®µå·²å¨ SSH è¨­å®æéå®è£å®æãä¹å¾å¨è©²æ©å¨ä¸é²è¡ç¶²è·¯è¨­å®æï¼è«ä½¿ç¨é ç«¯ Relay URLã',
        machineSetupRemoteRelayRuntimeUrlTitle: 'é ç«¯ Relay URL',
        machineSetupRemoteRelayKeepCurrentTitle: 'ä¿çç®åç Relay',
        machineSetupRemoteRelayKeepCurrentSubtitle: 'å²å­æ­¤ Relay URLï¼ä½ä¸åæã',
        machineSetupRemoteRelaySwitchTitle: 'åæå°æ­¤ Relay',
        machineSetupRemoteRelaySwitchSubtitle: 'ç«å³åæä¸¦å¨æ°ç Relay ä¸ç¹¼çºè¨­å®ã',
        machineSetupRemoteRelaySwitchConfirmTitle: 'åæ Relayï¼',
        machineSetupRemoteRelaySwitchConfirmBody: ({ relayUrl }: { relayUrl: string }) =>
            `åæ Happier å° ${relayUrl} ä¸¦ç¹¼çºè¨­å®ï¼`,
        machineSetupRemotePromptTrustAction: 'ä¿¡ä»»ä¸»æ©éé°',
        machineSetupRemotePromptReplaceAction: 'æ¿æå·²å²å­çéé°',
        machineSetupRemotePromptApproveAction: 'æ ¸åéå°',
        localRelayRuntime: {
            title: 'æ¬å° Relay å·è¡éæ®µ',
            statusTitle: 'çæ',
            statusChecking: 'æ­£å¨æª¢æ¥æ¬å° Relay å·è¡éæ®µ',
            statusNotInstalled: 'éå°é»è¦ä¸å°æªå®è£',
            statusStopped: 'å·²å®è£ï¼ä½ç®åæªå·è¡',
            statusRunningHealthy: 'æ­£å¨å·è¡ä¸åææ­£å¸¸',
            statusRunningNeedsAttention: 'æ­£å¨å·è¡ï¼ä½å¥åº·æª¢æ¥éè¦çæ',
            versionTitle: 'å·²å®è£çæ¬',
            relayUrlTitle: 'æ¬å° Relay URL',
            installOrUpdateAction: 'å®è£ææ´æ° Relay å·è¡éæ®µ',
            startAction: 'åå Relay å·è¡éæ®µ',
            stopAction: 'åæ­¢ Relay å·è¡éæ®µ',
            refreshAction: 'éæ°æ´ç Relay çæ',
            footer: 'å¨é£æ¥å¶ä»è£ç½®ä¹åï¼åç®¡çéå°é»è¦ä¸å·è¡çèªè¨ç®¡ Relayã',
            progressTitle: 'æ­£å¨æ´æ°æ¬å° Relay å·è¡éæ®µ',
            progressStepInspect: 'æª¢æ¥æ¬å° Relay å·è¡éæ®µ',
            progressStepHealth: 'æª¢æ¥ Relay å¥åº·çæ',
            progressStepInstall: 'å®è£ Relay å·è¡éæ®µ',
            progressStepStart: 'åå Relay å·è¡éæ®µ',
            progressStepStop: 'åæ­¢ Relay å·è¡éæ®µ',
        },
        localTailscale: {
            title: 'éé Tailscale çç§å¯å­å',
            statusTitle: 'çæ',
            statusUnavailable: 'è«åååæ¬å° Relay å·è¡éæ®µ',
            statusIdle: 'å°æªåç¨',
            statusWorking: 'æ­£å¨è¨­å®å®å¨çç§å¯å­å',
            statusReady: 'å·²å¯ä¾å¶ä» tailnet è£ç½®ä½¿ç¨',
            statusNeedsApproval: 'æ­£å¨ç­å¾ Tailscale æ ¸å',
            shareableUrlTitle: 'å¯åäº«çç§å¯ URL',
            approvalTitle: 'éè¦æ ¸å',
            approvalSubtitle: 'å®æ Tailscale æ ¸åæµç¨å¾ååå°éè£¡ã',
            enableAction: 'åç¨éé Tailscale çç§å¯å­å',
            refreshAction: 'éæ°æª¢æ¥ç§å¯å­å',
            openApprovalAction: 'éå Tailscale æ ¸å',
            footer: 'éæå°å­åéå¶å¨ tailnet å§ãä½ çææ©æå¶ä»é»è¦ä¹å¿é å å¥åä¸å tailnetã',
            progressTitle: 'æ­£å¨è¨­å® Tailscale å®å¨å­å',
            progressStepDetect: 'æª¢æ¥ Tailscale å¯ç¨æ§',
            progressStepInstall: 'å®è£ Tailscale',
            progressStepLogin: 'ç»å¥ Tailscale',
            progressStepServeEnable: 'åç¨ Relay ç§å¯å­å',
            progressStepVerifyUrl: 'é©è­å¯åäº« URL',
        },
        systemTaskStepPrepare: 'æºåä»»å',
        systemTaskStepInstallRuntime: 'å®è£å·è¡ç°å¢',
        systemTaskStepFinish: 'å®æè¨­å®',
        systemTaskCurrentStepLabel: 'ç®åæ­¥é©',
        systemTaskLatestUpdateLabel: 'ææ°é²åº¦',
        systemTaskBridgeUnavailable: 'æ­¤çæ¬ç®åå°æªæä¾ç³»çµ±ä»»åã',
        systemTaskStartFailed: 'ç¡æ³ååç³»çµ±ä»»åã',
        appearance: 'å¤è§',
        appearanceSubtitle: 'èªè¨æç¨ç¨å¼å¤è§',
        voiceAssistant: 'èªé³å©ç',
        voiceAssistantSubtitle: 'è¨­å®èªé³äºååå¥½',
        memorySearch: 'æ¬å°è¨æ¶æå°',
        memorySearchSubtitle: 'å¨è£ç½®æ¬å°æå°éå¾å°è©±',
        channelBridges: 'é »éæ©æ¥',
        channelBridgesSubtitle: 'å°å¤é¨èå¤©ï¼Telegramï¼æ©æ¥å°å·¥ä½éæ®µ',
        featuresTitle: 'åè½',
        featuresSubtitle: 'åç¨æåç¨æç¨ç¨å¼åè½',
        pets: 'å¯µç©',
        petsSubtitle: 'é¸æ Blink åæ­¤è£ç½®ä¸çå¯µç©å¤¥ä¼´',
        developer: 'éç¼è',
        developerTools: 'éç¼èå·¥å·',
        about: 'éæ¼',
        actionsSettingsAboutSubtitle: 'å¯å¨åãä¾ä»é¢ï¼UI/èªé³/MCPï¼ä»¥åä¾é¡¯ç¤ºä½ç½®ï¼å¨ä»é¢ä¸­åºç¾çä½ç½®ï¼åç¨æåç¨æä½ãåç¨çæä½å¨å·è¡ææä»¥å®å¨æ¹å¼ï¼fail-closedï¼è¢«é»æã',
        aboutFooter: 'Happier Coder æ¯ä¸å Codex å Claude Code è¡åç¨æ¶ç«¯ãé è¨­æ¡ç¨ç«¯å°ç«¯å å¯ï¼ä¸¦å¯å¨å¶ä»è£ç½®ä¸éåæ¨çå¸³æ¶ãè Anthropic ç¡éè¯ã',
        whatsNew: 'æ´æ°æ¥èª',
        whatsNewSubtitle: 'æ¥çææ°æ´æ°åæ¹é²',
        reportIssue: 'åå ±åé¡',
        privacyPolicy: 'é±ç§æ¬æ¿ç­',
        termsOfService: 'æåæ¢æ¬¾',
        rateUs: 'çº Happier è©å',
        rateUsSubtitle: 'å¦æä½ åæ­¡éå appï¼æ­¡è¿çµ¦æåä¸åç°¡ç­è©å',
        eula: 'çµç«¯ä½¿ç¨èææ¬åè­°',
        supportUs: 'æ¯æ´æå',
        supportUsSubtitlePro: 'æè¬æ¨çæ¯æ´ï¼',
        supportUsSubtitle: 'æ¯æ´å°æ¡éç¼',
        scanQrCodeToAuthenticate: 'ææ QR ç¢¼ä»¥é£æ¥çµç«¯æ©',
        githubConnected: ({ login }: { login: string }) => `å·²é£çµçº @${login}`,
        connectGithubAccount: 'é£çµæ¨ç GitHub å¸³æ¶',
        claudeAuthSuccess: 'æåé£çµå° Claude',
        exchangingTokens: 'æ­£å¨äº¤ææ¬æ...',
        usage: 'ä½¿ç¨ææ³',
        usageSubtitle: 'æ¥ç API ä½¿ç¨ææ³åè²»ç¨',
        profiles: 'è¨­å®æª',
        profilesSubtitle: 'ç®¡çå·¥ä½éæ®µçç°å¢è®æ¸è¨­å®æª',
        actionsSubtitle: 'é¸ææ¯åæä½å¨ appãèªé³èæ´åä¸­çé¡¯ç¤ºä½ç½®ã',
        servers: 'Relay',
	        serversSubtitle: 'å·²å²å­ç Relayãç¾¤çµèé è¨­å¼',
		        systemStatus: 'ç³»çµ±çæ',
        systemStatusSubtitle: 'Relayãå¸³æ¶ãæ©å¨ãå®è­·ç¨å¼',
		        mcpServers: 'MCP ä¼ºæå¨',
		        mcpServersSubtitle: 'ç®¡ç MCP ä¼ºæå¨èç¶å®',
		        mcpServersComingSoon: 'MCP ä¼ºæå¨è¨­å®å³å°æ¨åºã',
		        mcpServersStrictMode: 'å´æ ¼æ¨¡å¼',
		        mcpServersStrictModeSubtitle: 'ç¶ MCP ä¼ºæå¨è¨­å®ç¡æææ¡åå°éå¼å¤±æã',
		        mcpServersCatalogTitle: 'ç®é',
		        mcpServersUnnamed: 'æªå½åä¼ºæå¨',
		        mcpServersEmptyTitle: 'å°ç¡ MCP ä¼ºæå¨',
		        mcpServersEmptySubtitle: 'æ°å¢ MCP ä¼ºæå¨å³å¯å¨å·¥ä½éæ®µä¸­ä½¿ç¨ã',
		        mcpServersAddServer: 'æ°å¢ä¼ºæå¨',
		        mcpServersAddServerSubtitle: 'å»ºç«æ°ç MCP ä¼ºæå¨é ç®',
		        mcpServersEditorTitle: 'MCP ä¼ºæå¨',
		        mcpServersPickSecretTitle: 'é¸æç§å¯',
		        mcpServersPickSecretNoneSubtitle: 'å°æªé¸æç§å¯',
		        mcpServersEditorBasics: 'åºæ¬è¨­å®',
		        mcpServersEditorStdio: 'æ¨æºè¼¸å¥ï¼è¼¸åº',
		        mcpServersEditorRemote: 'é ç«¯',
		        mcpServersEditorBindings: 'ç¶å®',
		        mcpServersFieldName: 'åç¨±',
		        mcpServersFieldTitle: 'æ¨é¡',
		        mcpServersFieldTitlePlaceholder: 'é¸å¡«é¡¯ç¤ºæ¨é¡',
		        mcpServersFieldTransport: 'å³è¼¸æ¹å¼',
		        mcpServersFieldCommand: 'æä»¤',
		        mcpServersFieldArgs: 'åæ¸',
		        mcpServersFieldUrl: 'ç¶²å',
		        mcpServersBindingTitle: 'ç¶å®',
		        mcpServersBindingEnabled: 'å·²åç¨',
		        mcpServersBindingEnabledSubtitle: 'åææ­¤ç¶å®çéåæéé',
		        mcpServersBindingTarget: 'ç®æ¨',
		        mcpServersBindingTargetSubtitle: 'æ­¤ä¼ºæå¨å¯ç¨çä½ç½®',
		        mcpServersBindingMachine: 'æ©å¨',
		        mcpServersBindingMachineSubtitle: 'é¸æä¸å°æ©å¨',
		        mcpServersBindingDeleteSubtitle: 'ç§»é¤æ­¤ç¶å®',
		        mcpServersBindingTargetAllMachines: 'æææ©å¨',
		        mcpServersBindingTargetMachine: ({ machine }: { machine: string }) => `æ©å¨ï¼${machine}`,
		        mcpServersBindingTargetWorkspace: ({ machine, path }: { machine: string; path: string }) =>
		            `å·¥ä½åï¼${machine} â¢ ${path}`,
		        mcpServersBindingTargetAllMachinesSubtitle: 'å¨æ¯å°æ©å¨ä¸åç¨',
		        mcpServersBindingTargetMachineTitle: 'æ©å¨',
		        mcpServersBindingTargetMachineSubtitle: 'åªå¨å®ä¸æ©å¨ä¸åç¨',
		        mcpServersBindingTargetWorkspaceTitle: 'å·¥ä½å',
		        mcpServersBindingTargetWorkspaceSubtitle: 'åªçºç¹å®å·¥ä½åè·¯å¾åç¨',
		        mcpServersValidationFailed: 'MCP ä¼ºæå¨è¨­å®ç¡æã',
		        mcpServersServerNotFound: 'æ¾ä¸å°ä¼ºæå¨ã',
		        mcpServersBindingsEmptyTitle: 'å°ç¡ç¶å®',
		        mcpServersBindingsEmptySubtitle: 'æ°å¢ç¶å®å³å¯ä½¿ç¨æ­¤ä¼ºæå¨ã',
		        mcpServersAddBinding: 'æ°å¢ç¶å®',
		        mcpServersAddBindingSubtitle: 'çºæ©å¨æå·¥ä½ååç¨æ­¤ä¼ºæå¨',
		        mcpServersSaveDisabledSubtitle: 'æ²æå¯å²å­çè®æ´ã',
		        mcpServersDeleteTitle: 'è¦åªé¤ MCP ä¼ºæå¨åï¼',
		        mcpServersDeleteConfirm: ({ name }: { name: string }) => `è¦åªé¤ã${name}ãåï¼`,
		        mcpServersDeleteSubtitle: 'å¾ä½ çç®éç§»é¤æ­¤ä¼ºæå¨',
		        mcpServersNoMachineSelected: 'å°æªé¸ææ©å¨',
		        mcpServersDetectedTitle: 'å¾æä¾èè¨­å®åµæ¸¬å°',
		        mcpServersDetectedMachineTitle: 'æ©å¨',
		        mcpServersDetectedRefreshTitle: 'éæ°æ´çåµæ¸¬å°çä¼ºæå¨',
		        mcpServersDetectedRefreshSubtitle: 'æææ­¤æ©å¨ä¸çæä¾èè¨­å®æª',
		        mcpServersDetectedWarningsTitle: 'åµæ¸¬è­¦å',
		        mcpServersDetectedEmptyTitle: 'æªåµæ¸¬å° MCP ä¼ºæå¨',
		        mcpServersDetectedEmptySubtitle: 'é»ä¸ä¸éæ°æ´çä»¥ææ Claudeï¼Codexï¼OpenCode è¨­å®ã',
		        mcpServersImportTitle: 'è¦å¯å¥ MCP ä¼ºæå¨åï¼',
		        mcpServersImportConfirm: ({ provider, name }: { provider: string; name: string }) => `è¦å¾ ${provider} å¯å¥ã${name}ãåï¼`,
		        mcpServersImportAction: 'å¯å¥',
		        mcpServersBindingSummaryAllMachines: 'æææ©å¨',
		        mcpServersBindingSummaryMachines: ({ count }: { count: number }) => `${count} å°æ©å¨`,
		        mcpServersBindingSummaryWorkspaces: ({ count }: { count: number }) => `${count} åå·¥ä½å`,
		        mcpServersBindingSummaryNone: 'æªç¶å®',
		        mcpServersPickWorkspaceTitle: 'é¸æå·¥ä½åæ ¹ç®é',
		        mcpServersBindingWorkspaceRootTitle: 'å·¥ä½åæ ¹ç®é',
		        mcpServersBindingOverridesTitle: 'è¦å¯«',
		        mcpServersBindingOverridesNone: 'æ²æè¦å¯«',
		        mcpServersBindingOverridesCount: ({ count }: { count: number }) => `${count} åè¦å¯«`,
		        mcpServersEditorEnv: 'ç°å¢è®æ¸',
		        mcpServersEnvAdd: 'æ°å¢ç°å¢è®æ¸',
		        mcpServersEnvAddSubtitle: 'çºæ­¤ä¼ºæå¨è¨­å®ç°å¢è®æ¸',
		        mcpServersEnvEmptyTitle: 'æ²æç°å¢è®æ¸',
		        mcpServersEnvEmptySubtitle: 'æ°å¢ç°å¢è®æ¸æä½¿ç¨å·²å²å­çç§å¯ã',
		        mcpServersEditorHeaders: 'æ¨é ­',
		        mcpServersHeadersAdd: 'æ°å¢æ¨é ­',
		        mcpServersHeadersAddSubtitle: 'çºæ­¤ä¼ºæå¨è¨­å® HTTP/SSE æ¨é ­',
		        mcpServersHeadersEmptyTitle: 'æ²ææ¨é ­',
		        mcpServersHeadersEmptySubtitle: 'å¦æä½ çä¼ºæå¨éè¦é©è­ï¼è«æ°å¢æ¨é ­ã',
		        mcpServersEnvEditorTitle: 'ç·¨è¼¯ç°å¢è®æ¸',
		        mcpServersHeadersEditorTitle: 'ç·¨è¼¯æ¨é ­',
		        mcpServersEnvKeyLabel: 'ç°å¢è®æ¸åç¨±',
		        mcpServersEnvKeyPlaceholder: 'API_KEY',
		        mcpServersHeaderKeyLabel: 'æ¨é ­åç¨±',
		        mcpServersHeaderKeyPlaceholder: 'Authorization',
		        mcpServersValueSourceTitle: 'å¼ä¾æº',
		        mcpServersArgsPlaceholder: '--flag\nvalue',
		        mcpServersValueSourceLiteral: 'ç´æ¥å¼',
		        mcpServersValueSourceLiteralSubtitle: 'å²å­ä¸åå¼ï¼æ¯æ´ ${VAR} ç¯æ¬ï¼',
		        mcpServersValueSourceSavedSecret: 'å·²å²å­çç§å¯',
		        mcpServersValueSourceSavedSecretNamed: ({ name }: { name: string }) => `å·²å²å­çç§å¯ï¼${name}`,
		        mcpServersValueSourceSavedSecretSubtitle: 'åç§ä¸åå·²å²å­çç§å¯',
		        mcpServersValueLiteralLabel: 'å¼',
		        mcpServersValueLiteralPlaceholder: 'å¼æ ${ENV_VAR}',
		        mcpServersValueSecretLabel: 'å·²å²å­çç§å¯',
		        mcpServersValueSecretSelect: 'é¸æç§å¯',
		        mcpServersValueSecretSelectSubtitle: 'é¸æä¸åå·²å²å­çç§å¯',
		        mcpServersKeyInvalid: 'éµå¼ç¡æã',
		        mcpServersKeyAlreadyExists: 'éµå¼å·²å­å¨ã',
		        mcpServersOverridesStdioTitle: 'Stdio è¦å¯«',
		        mcpServersOverridesCommandTitle: 'è¦å¯«æä»¤',
		        mcpServersOverridesCommandSubtitle: 'çºæ­¤ç¶å®ä½¿ç¨ä¸åçæä»¤',
		        mcpServersOverridesArgsTitle: 'è¦å¯«åæ¸',
		        mcpServersOverridesArgsSubtitle: 'çºæ­¤ç¶å®ä½¿ç¨ä¸åçåæ¸ï¼çç©º = ç©ºåæ¸ï¼',
		        mcpServersOverridesRemoteTitle: 'é ç«¯è¦å¯«',
		        mcpServersOverridesUrlTitle: 'è¦å¯« URL',
		        mcpServersOverridesUrlSubtitle: 'çºæ­¤ç¶å®ä½¿ç¨ä¸åç URL',
		        mcpServersOverridesEnvPatchTitle: 'ç°å¢è®æ¸ä¿®è£',
		        mcpServersOverridesEnvPatchEmptyTitle: 'æ²æç°å¢è®æ¸è¦å¯«',
		        mcpServersOverridesEnvPatchEmptySubtitle: 'æ°å¢ç°å¢è®æ¸çè¦å¯«æåªé¤ã',
		        mcpServersOverridesHeadersPatchTitle: 'æ¨é ­ä¿®è£',
		        mcpServersOverridesHeadersPatchEmptyTitle: 'æ²ææ¨é ­è¦å¯«',
		        mcpServersOverridesHeadersPatchEmptySubtitle: 'æ°å¢æ¨é ­çè¦å¯«æåªé¤ã',
		        mcpServersOverridesDeleteValue: 'çºæ­¤ç¶å®åªé¤æ­¤éµå¼',
		        mcpServersOverridesEnvPatchAddTitle: 'æ°å¢ç°å¢è®æ¸è¦å¯«',
		        mcpServersOverridesEnvPatchAddSubtitle: 'çºæ­¤ç¶å®è¨­å®æè¦å¯«ä¸åç°å¢è®æ¸',
		        mcpServersOverridesEnvPatchDeleteTitle: 'åªé¤ç°å¢è®æ¸éµ',
		        mcpServersOverridesEnvPatchDeleteSubtitle: 'çºæ­¤ç¶å®ç§»é¤ä¸åç°å¢è®æ¸',
		        mcpServersOverridesHeadersPatchAddTitle: 'æ°å¢æ¨é ­è¦å¯«',
		        mcpServersOverridesHeadersPatchAddSubtitle: 'çºæ­¤ç¶å®è¨­å®æè¦å¯«ä¸åæ¨é ­',
		        mcpServersOverridesHeadersPatchDeleteTitle: 'åªé¤æ¨é ­éµ',
		        mcpServersOverridesHeadersPatchDeleteSubtitle: 'çºæ­¤ç¶å®ç§»é¤ä¸åæ¨é ­',
		        mcpServersOverridesDeleteEnvTitle: 'åªé¤ç°å¢è®æ¸éµ',
		        mcpServersOverridesDeleteEnvPrompt: 'è¼¸å¥è¦çºæ­¤ç¶å®åªé¤çç°å¢è®æ¸åç¨±ã',
		        mcpServersOverridesDeleteHeaderTitle: 'åªé¤æ¨é ­éµ',
		        mcpServersOverridesDeleteHeaderPrompt: 'è¼¸å¥è¦çºæ­¤ç¶å®åªé¤çæ¨é ­åç¨±ã',
		        mcpServersOverridesCommandRequired: 'å·²åç¨æä»¤è¦å¯«ï¼ä½å§å®¹çºç©ºã',
		        mcpServersOverridesUrlRequired: 'å·²åç¨ URL è¦å¯«ï¼ä½å§å®¹çºç©ºã',
		        mcpServersTestTitle: 'æ¸¬è©¦',
		        mcpServersTestFooter: 'å¨é¸åçæ©å¨ä¸å·è¡ãçµæä¸­ä¸æé¡¯ç¤ºä»»ä½ç§å¯ã',
		        mcpServersTestMachineTitle: 'å¨æ©å¨ä¸æ¸¬è©¦',
		        mcpServersTestBindingTitle: 'ä½¿ç¨ç¶å®',
		        mcpServersTestNoBinding: 'ä¸ä½¿ç¨ç¶å®',
		        mcpServersTestNoBindingSubtitle: 'æ¸¬è©¦æä¸å¥ç¨ç¶å®è¦å¯«',
		        mcpServersTestDirectoryTitle: 'å·¥ä½ç®é',
		        mcpServersTestDirectorySubtitle: 'é»ä¸ä¸ä»¥è¨­å®ç®é',
		        mcpServersTestDirectoryPrompt: 'è¼¸å¥è¦ç¨æ¼æ¸¬è©¦çå·¥ä½ç®éã',
		        mcpServersTestRunTitle: 'æ¸¬è©¦ä¼ºæå¨',
		        mcpServersTestRunSubtitle: 'é£ç·ä¸¦ååºå·¥å·',
		        mcpServersTestResultOkTitle: 'æ¸¬è©¦æå',
		        mcpServersTestResultOkSubtitle: ({ toolCount, durationMs }: { toolCount: number; durationMs: number }) => `${toolCount} åå·¥å· Â· ${durationMs}ms`,
		        mcpServersTestResultErrorTitle: 'æ¸¬è©¦å¤±æ',
        ...mcpServersUxTranslationExtension,
        ...acpCatalogTranslationExtension.settings,
		        mcpServersConfiguredEmptySubtitle: 'å»ºç«ä¼ºæå¨ãå¯å¥ä¸»æ© JSONï¼æå®è£å»ºè­°çé è¨­ã',
		        mcpServersHeroSubtitleEmpty: 'å»ºç«ä¼ºæå¨ä¸æ¬¡ï¼é è¦½å®åé©ç¨çä½ç½®ï¼ä¸¦å¯å¥å¶ä»å·¥å·å·²å¨ä½¿ç¨çè¨­å®ã',
		        mcpServersSegmentConfigured: 'å·²è¨­å®',
		        mcpServersSegmentConfiguredSubtitle: 'ä½ ç Happier ç®é',
		        mcpServersSegmentDetected: 'å·²åµæ¸¬',
		        mcpServersSegmentDetectedSubtitle: 'å¨æä¾èè¨­å®æªä¸­æ¾å°',
		        mcpServersSegmentPreview: 'é è¦½',
		        mcpServersSegmentPreviewSubtitle: 'æ­¤å·¥ä½éæ®µæåå¾çå§å®¹',
		        mcpServersAdvancedTitle: 'é²é',
		        mcpServersAdvancedSubtitle: 'å´æ ¼æ¨¡å¼èé©è­è¡çº',
		        mcpServersDetectedDirectoryTitle: 'å°æ¡ç®é',
		        mcpServersDetectedDirectorySubtitle: 'å°æ¡å±¤ç´è¨­å®æªçé¸å¡«å·¥ä½åè·¯å¾',
		        mcpServersPreviewAgentTitle: 'å¾ç«¯',
		        mcpServersPreviewMachineTitle: 'æ©å¨',
		        mcpServersPreviewDeliveryTitle: 'å·¥å·å³éæ¹å¼',
		        mcpServersPreviewDirectoryTitle: 'å·¥ä½åç®é',
		        mcpServersPreviewDirectorySubtitle: 'é¸æä½ æç®ååå·¥ä½éæ®µçè³æå¤¾',
		        mcpServersPreviewRefreshTitle: 'éæ°æ´çé è¦½',
		        mcpServersPreviewRefreshSubtitle: 'éå°æ­¤æå¢è§£æ Happier èæä¾èåçç MCP ä¼ºæå¨',
		        mcpServersPreviewEmptyTitle: 'å°ç¡é è¦½',
		        mcpServersPreviewEmptySubtitle: 'é¸æå¾ç«¯ãæ©å¨èç®éå¾ï¼åéæ°æ´çä»¥æª¢è¦çæä¸­ç MCP éåã',
		        mcpServersPreviewDirectoryRequired: 'è«é¸æç®éä»¥é è¦½æ­¤å·¥ä½éæ®µã',
		        mcpServersBuiltInDescription: 'å¨ Happier å·¥ä½éæ®µä¸­å§çµå¯ç¨ã',
		        mcpServersSourceBuiltIn: 'å§å»º',
		        mcpServersSourceDetected: 'å·²åµæ¸¬',
		        mcpServersQuickInstallTitle: 'å¿«éå®è£',
		        mcpServersQuickInstallSubtitle: 'ä¸æ­¥å®è£å¸¸ç¨çéç¼è MCP ä¼ºæå¨ã',
		        mcpServersQuickInstallAction: 'å®è£',
		        mcpServersQuickInstallEmptyTitle: 'é¸æä¸åé è¨­',
		        mcpServersQuickInstallEmptySubtitle: 'é¸æå¶ä¸­ä¸åå»ºè­°ç MCP ä¼ºæå¨ä»¥ç¹¼çºã',
		        mcpServersEditAction: 'ç·¨è¼¯',
		        mcpServersDeleteAction: 'ç§»é¤',
		        mcpServersAddServerFlowSubtitle: 'æåè¨­å®ä¼ºæå¨ãå¯å¥ä¸»æ© JSONï¼æå¾ç²¾é¸é è¨­éå§ã',
		        mcpServersAddFlowConfigureTitle: 'è¨­å®',
		        mcpServersAddFlowConfigureSubtitle: 'æåè¨­å®',
		        mcpServersAddFlowImportJsonTitle: 'å¯å¥ JSON',
		        mcpServersAddFlowImportJsonSubtitle: 'è²¼ä¸ä¸»æ©è¨­å®',
		        mcpServersAddFlowQuickInstallTitle: 'å¿«éå®è£',
		        mcpServersAddFlowQuickInstallSubtitle: 'ç²¾é¸é è¨­',
		        mcpServersFieldCommandLine: 'æä»¤å',
		        mcpServersTransportLocalTitle: 'æ¬æ©æä»¤',
		        mcpServersTransportLocalSubtitle: 'å¨é¸åçæ©å¨ä¸å·è¡',
		        mcpServersTransportHttpTitle: 'é ç«¯ HTTP',
		        mcpServersTransportHttpSubtitle: 'å¾ HTTP ç«¯é»æ©æ¥',
		        mcpServersTransportSseTitle: 'é ç«¯ SSE',
		        mcpServersTransportSseSubtitle: 'å¾ä¼ºæå¨å³éäºä»¶æ©æ¥',
		        mcpServersAdvancedCommandEditorTitle: 'é²éæä»¤ç·¨è¼¯å¨',
		        mcpServersAdvancedCommandEditorSubtitle: 'æåæåæä»¤èåæ¸',
		        mcpServersCancelSubtitle: 'é¢éèä¸å²å­æ­¤èç¨¿',
		        mcpServersImportJsonTitle: 'è²¼ä¸ MCP ä¸»æ© JSON',
		        mcpServersImportJsonSubtitle: 'æåæ¯æ´ README èæ¡é¢ä¸»æ©å¸¸è¦çæ ¼å¼ã',
		        mcpServersImportJsonErrorTitle: 'å¯å¥é¯èª¤',
		        mcpServersImportJsonWarningsTitle: 'å¯å¥è­¦å',
		        mcpServersImportJsonEmptyTitle: 'å°æªè§£æåºä»»ä½ä¼ºæå¨',
		        mcpServersImportJsonEmptySubtitle: 'è²¼ä¸ä¸»æ© MCP JSONï¼ä»¥å¨å¯å¥åé è¦½ä¼ºæå¨ã',
		        mcpServersImportJsonAction: 'å¯å¥ä¼ºæå¨',
		        mcpServersImportMappingSavedSecret: 'ä½¿ç¨å·²å²å­çç§å¯',
		        mcpServersImportMappingMachineEnv: 'ä½¿ç¨æ©å¨ç°å¢è®æ¸',
		        mcpServersImportSecretNamePlaceholder: 'å·²å²å­çç§å¯åç¨±',
		        mcpServersImportSecretValuePlaceholder: 'å·²å²å­çç§å¯å¼',
		        mcpServersAuthSavedSecret: 'å·²å²å­çç§å¯',
		        mcpServersAuthMachineEnv: 'æ©å¨ç°å¢è®æ¸',
		        mcpServersAuthPlainText: 'ç´æå­',
		        mcpServersAuthUnknown: 'æªç¥çé©è­æ¹å¼',
		        mcpServersAuthNone: 'ç¡é©è­',
		        mcpServersScopeAllMachines: 'æææ©å¨',
		        mcpServersScopeMachine: 'æ©å¨',
		        mcpServersScopeWorkspace: 'å·¥ä½å',
		        mcpServersScopeProviderProject: 'æä¾èå°æ¡è¨­å®',
		        mcpServersScopeProviderUser: 'æä¾èä½¿ç¨èè¨­å®',
		        mcpServersScopeBuiltIn: 'å§å»º',
		        mcpServersStatusActive: 'åç¨ä¸­',
		        mcpServersStatusAvailable: 'å¯ç¨',
		        mcpServersStatusUnavailable: 'ä¸å¯ç¨',
		        mcpServersEditorAppliesTo: 'é©ç¨æ¼',
		        mcpServersEditorAppliesToSubtitle: 'é¸æ Happier é è¨­æå°æ­¤ä¼ºæå¨å å°åªäºå°æ¹ã',
		        mcpServersAddApplyRule: 'æ°å¢é©ç¨è¦å',
		        mcpServersAddApplyRuleSubtitle: 'é¸ææ­¤ä¼ºæå¨é è¨­æå¥ç¨å°åªäºå°æ¹ã',
		        mcpServersAddApplyRuleHelp: 'å²å­éæ¢é©ç¨è¦åï¼è®å®æçºæ­¤ä¼ºæå¨è¨­å®çä¸é¨åã',
		        mcpServersAddApplyRuleSave: 'å²å­é©ç¨è¦å',
		        mcpServersDeliveryNativeTitle: 'åç MCP',
		        mcpServersDeliveryNativeSubtitle: 'æ­¤å¾ç«¯æä»¥åç MCP ä¼ºæå¨çæ¹å¼æ¥æ¶ Happier å·¥å·ã',
		        mcpServersDeliveryShellBridgeTitle: 'Happier Shell æ©æ¥',
		        mcpServersDeliveryShellBridgeSubtitle: 'æ­¤å¾ç«¯æéé `happier tools` æ©æ¥å¼å« Happier å·¥å·ã',
		        mcpServersDeliveryUnsupportedTitle: 'ä¸æ¯æ´',
		        mcpServersDeliveryUnsupportedSubtitle: 'æ­¤å¾ç«¯ç®åä¸ææ¥æ¶ Happier å·¥å·ã',

		        // Dynamic settings messages
		        accountConnected: ({ service }: { service: string }) => `å·²é£çµ ${service} å¸³æ¶`,
		        machineStatus: ({ name, status }: { name: string; status: 'online' | 'offline' }) =>
            `${name} ${status === 'online' ? 'ç·ä¸' : 'é¢ç·'}`,
        featureToggled: ({ feature, enabled }: { feature: string; enabled: boolean }) =>
            `${feature} å·²${enabled ? 'åç¨' : 'åç¨'}`,
    },

    promptLibrary: {
        sections: 'åæ®µ',
        library: 'æç¤ºåº«',
        librarySubtitle: 'ç®¡çæç¤ºèæè½',
        create: 'å»ºç«',
        newPrompt: 'æ°æç¤º',
        editPrompt: 'ç·¨è¼¯æç¤º',
        untitledPrompt: 'æªå½åæç¤º',
        newSkill: 'æ°æè½',
        editSkill: 'ç·¨è¼¯æè½',
        untitledSkill: 'æªå½åæè½',
        prompts: 'æç¤º',
        skills: 'æè½',
        origin: 'ä¾æº',
        schema: 'çµæ§',
        titlePlaceholder: 'æ¨é¡',
	        saveError: 'å²å­å¤±æã',
	        templates: 'æ¨¡æ¿',
	        templatesSubtitle: 'å»ºç«ä¸¦ç®¡ç / æç·æ¨¡æ¿',
	        newTemplate: 'æ°æ¨¡æ¿',
	        stacks: 'å ç',
	        stacksSubtitle: 'å°æç¤ºèæè½éå å°å·¥ä½éæ®µèåäººæªæ¡',
        externalAssets: "å¤é¨è³æº",
        externalAssetsSubtitle: "å¾å·²é£ç·çæ©å¨å¯å¥æè½èæç¤ºè³æº",
        externalAssetsContext: "æ¢ç´¢å§å®¹",
        externalAssetsMachine: "æ©å¨",
        externalAssetsScope: "ç¯å",
        externalAssetsProjectScope: "å°æ¡",
        externalAssetsProjectScopeSubtitle: "å¨å·¥ä½åè·¯å¾ä¸­æ¢ç´¢è³æº",
        externalAssetsUserScope: "ä½¿ç¨è",
        externalAssetsUserScopeSubtitle: "å¨ä½¿ç¨èå±¤ç´è³æå¤¾ä¸­æ¢ç´¢è³æº",
        externalAssetsProjectDirectory: "å°æ¡ç®é",
        externalAssetsProjectDirectoryRequired: "å¨å¯å¥æå¯åºå°æ¡ç¯åè³ç¢ä¹åï¼è«åé¸æå°æ¡ç®éã",
        externalAssetsRefresh: "éæ°æ´çå¤é¨è³æº",
        externalAssetsRefreshSubtitle: "çºæé¸æ©å¨èç¯åæ¢ç´¢æç¤ºè³æº",
        externalAssetsTypes: "è³æºé¡å",
        externalAssetsNoMachine: "è«é¸æä¸å°æ©å¨ä»¥ç¹¼çºã",
        externalAssetsNoTypes: "æ²æå¤é¨è³æºé¡å",
        externalAssetsNoTypesSubtitle: "éå°æ©å¨å°æªæä¾ä»»ä½æç¤ºè³æºä»é¢å¡ã",
        externalAssetsNoItems: "æ¾ä¸å°å¤é¨è³æº",
        externalAssetsNoItemsSubtitle: "é¸ææ©å¨ãç¯åæç®éå¾è«éæ°æ´çã",
        externalAssetsUnsupportedImport: "éè£¡åªè½å¯å¥ä»¥ bundle çºåºç¤çæç¤ºè³æºã",
        externalAssetsExportTitle: "å¯åºå¤é¨è³æº",
        externalAssetsExportOptions: "å¯åºé¸é ",
        externalAssetsExportType: "è³æºé¡å",
        externalAssetsExportAction: "å¯åº",
        externalAssetsExportConfirmTitle: "å¯åºå¤é¨è³æºï¼",
        externalAssetsExportConfirmBody: "éæå°æé¸æç¤ºè³æºå¯«å¥å¤é¨ä½ç½®ã",
        externalAssetsExportTargetPathPlaceholder: "ç®æ¨è·¯å¾ï¼ä¾å¦ review/code.mdï¼",
        externalAssetsExportTargetNamePlaceholder: "ç®æ¨åç¨±ï¼ä¾å¦ reviewerï¼",
        externalAssetsDeleteConfirmTitle: "åªé¤å¤é¨è³æºï¼",
        externalAssetsDeleteConfirmBody: "éæå¾ç£ç¢åªé¤å·²é£çµçå¤é¨è³æºã",
        externalAssetsLinkedTitle: "å·²é£çµçå¤é¨è³æº",
        registries: "è¨»åè¡¨",
        registriesSubtitle: "çè¦½æè½è¨»åè¡¨ä¸¦å° bundle å¯å¥è³æåº«",
        registriesContext: "è¨»åè¡¨å§å®¹",
        registriesNoMachine: "è«é¸æä¸å°æ©å¨ä»¥ç¹¼çºã",
        registriesRefresh: "éæ°æ´çè¨»åè¡¨",
        registriesRefreshSubtitle: "çºæé¸æ©å¨è¼å¥å§å»ºèå·²è¨­å®çè¨»åè¡¨ä¾æº",
        registriesAddGitSource: "æ°å¢ Git ä¾æº",
        registriesAddGitSourceAction: "å²å­ Git ä¾æº",
        registriesAddGitSourceActionSubtitle: "å°æ­¤å²å­åº«å²å­çºè¨»åè¡¨ä¾æº",
        registriesAddGitSourceError: "è«åæå¡«å¯«æ¨é¡èå²å­åº« URLã",
        registriesSourceTitlePlaceholder: "ä¾æºæ¨é¡",
        registriesSourceUrlPlaceholder: "å²å­åº« URL ææ¬æ©è·¯å¾",
        registriesSources: "ä¾æº",
        registriesNoSources: "æªè¼å¥ä»»ä½è¨»åè¡¨ä¾æº",
        registriesNoSourcesSubtitle: "æ°å¢ Git ä¾æºæéæ°æ´çä»¥è¼å¥å§å»ºä¾æºã",
        registriesItems: "è¨»åè¡¨é ç®",
        registriesNoItems: "æ²æè¨»åè¡¨é ç®",
        registriesNoItemsSubtitle: "é¸æä¸åä¾æºä»¥ææå¯ç¨æè½ã",
	        editTemplate: 'ç·¨è¼¯æ¨¡æ¿',
        tokenPlaceholder: 'æ¨è¨ï¼ä¾å¦ /dailyï¼',
        codingStack: 'ç·¨ç¢¼å ç',
        codingStackSubtitle: 'å¥ç¨å°ç·¨ç¢¼å·¥ä½éæ®µ',
        voiceStack: 'èªé³å ç',
        voiceStackSubtitle: 'å¥ç¨å° Happier Voice',
        profileStacks: 'åäººæªæ¡å ç',
        profileStacksSubtitle: ({ count }: { count: number }) => `${count} ååäººæªæ¡`,
        profileStackCount: ({ count }: { count: number }) => `${count} åé ç®`,
        noProfilesTitle: 'æ²æåäººæªæ¡',
        noProfilesSubtitle: 'å»ºç«åäººæªæ¡ä»¥ä½¿ç¨åäººæªæ¡å çã',
        stackEntries: 'å çé ç®',
        stackPlacementSkill: 'æè½æç¤º',
        stackPlacementComposer: 'æå¥å°ç·¨è¼¯å¨',
        stackPlacementSystem: 'éå å°ç³»çµ±',
        stackEmptyTitle: 'æ­¤å çæ¯ç©ºç',
        stackEmptySubtitle: 'æ°å¢æç¤ºææè½ä»¥éå§ã',
        actions: 'æä½',
        addToStack: 'æ°å¢å°å ç',
        stackAlreadyContainsPrompt: 'æ­¤å çå·²åå«è©²é ç®ã',
        stackPickerNoPrompts: 'å°ç¡æç¤ºã',
        stackPickerNoSkills: 'å°ç¡æè½ã',
        removeFromStack: 'å¾å çç§»é¤ï¼',
        removeFromStackConfirm: 'éæå¾å çç§»é¤è©²é ç®ã',
        deleteTemplate: 'åªé¤æ¨¡æ¿ï¼',
        deleteTemplateConfirm: 'éæåªé¤æ¨¡æ¿ã',
        templateTokenReserved: 'è©²æ¨è¨å·²ä¿çã',
        templateTokenConflictsWithAction: 'è©²æ¨è¨èå§å»ºæä½è¡çªã',
        templateTokenDuplicate: 'è©²æ¨è¨å·²è¢«ä½¿ç¨ã',
        templateTarget: 'ç®æ¨æç¤º',
        templateBehavior: 'è¡çº',
        templateBehaviorInsert: 'æå¥',
        templateBehaviorInsertOnSend: 'éåºææå¥',
        templateBehaviorInsertAndSend: 'æå¥ä¸¦éåº',
        templateAllowArgs: 'åè¨±åæ¸',
        templateAllowArgsSubtitle: 'åç¨å¾ï¼æ¨è¨å¾çæå­æä½çº $args å³å¥ã',
        ...promptLibraryUxRefinementTranslationExtension.zhHant,
    },

    systemStatus: {
        sections: {
            application: 'æç¨ç¨å¼',
            updates: 'æ´æ°',
            appHealth: 'æç¨ç¨å¼èåæ­¥çæ',
            currentServer: 'ç®å Relay',
            identity: 'å·²ç»å¥èº«ä»½',
            configuredServers: 'å·²è¨­å® Relay',
            machinesActiveServer: 'æ©å¨ï¼ç®å Relayï¼',
            machinesOtherServer: ({ server }: { server: string }) => `æ©å¨ï¼${server}ï¼`,
            actions: 'æä½',
        },
        application: {
            appVersion: 'æç¨ç¨å¼çæ¬',
            nativeVersion: 'åççæ¬',
            buildNumber: 'å»ºç½®èç¢¼',
            applicationId: 'æç¨ç¨å¼ ID',
            updateChannel: 'æ´æ°é »é',
            updateId: 'ç®åæ´æ° ID',
            runtimeVersion: 'å·è¡éæ®µçæ¬',
            updateCreatedAt: 'ç®åæ´æ°æé',
            launchSource: 'ååä¾æº',
            launchSourceEmbedded: 'å§å»ºåçäºé²ä½',
            launchSourceOta: 'å·²ä¸è¼ç OTA æ´æ°',
            launchSourceUnknown: 'æªç¥',
        },
        updates: {
            otaStatus: 'OTA çæ',
            lastChecked: 'ä¸æ¬¡æª¢æ¥',
            openStore: 'éåååºæ´æ°',
            available: 'å¯ç¨',
            checkNow: 'ç«å³æª¢æ¥',
            checkNowSubtitle: 'æåæª¢æ¥ç®åæ´æ°é »éæ¯å¦æè¼æ°ç OTA æ´æ°ã',
            applyNow: 'ç«å³å¥ç¨æ´æ°',
            disabled: 'å·²åç¨',
            applying: 'æ­£å¨å¥ç¨æ´æ°',
            readyToApply: 'å¯ç«å³å¥ç¨',
            downloading: 'ä¸è¼ä¸­',
            downloadingProgress: ({ progress }: { progress: string }) => `ä¸è¼ä¸­ (${progress})`,
            checking: 'æª¢æ¥ä¸­',
            error: 'é¯èª¤',
            upToDate: 'å·²æ¯ææ°',
            unknown: 'æªç¥',
        },
        ui: {
            dataReady: 'è³æå°±ç·',
            realtime: 'å³æ',
            socket: 'å¥æ¥å­',
            socketLastError: ({ error }: { error: string }) => `æè¿é¯èª¤ï¼${error}`,
            lastSync: 'æè¿åæ­¥',
        },
        server: {
            activeServer: 'ç®å Relay',
        },
        identity: {
            accountId: 'å¸³æ¶ ID',
            username: 'ä½¿ç¨èåç¨±',
        },
        servers: {
            noneConfigured: 'æªè¨­å® Relay',
            active: 'ç®å',
        },
        machines: {
            none: 'æ²ææ©å¨',
            status: ({ status }: { status: string }) => `çæï¼${status}`,
        },
        machine: {
            unknownHost: 'æªç¥æ©å¨',
            online: 'ç·ä¸',
            offline: 'é¢ç·',
            fetchDoctorSnapshot: {
                loading: 'æ­£å¨åå¾å®è­·ç¨å¼ç Relay/å¸³æ¶â¦',
                invalid: 'ç¡æ³å¾æ©å¨è®å doctor snapshot',
            },
            daemonAttributionUnknown: 'å®è­·ç¨å¼ Relay/å¸³æ¶ï¼æªç¥',
            daemonAttribution: ({ serverUrl, accountId }: { serverUrl: string; accountId: string }) =>
                `å®è­·ç¨å¼ï¼${serverUrl} â¢ ${accountId}`,
            daemonAttributionAge: ({ age }: { age: string }) => `æè¿æª¢æ¥ï¼${age}`,
            cliVersionBullet: ({ version }: { version: string }) => ` â¢ v${version}`,
        },
        mismatch: 'ä¸ä¸è´',
        time: {
            secondsAgo: ({ count }: { count: number }) => `${count} ç§å`,
            minutesAgo: ({ count }: { count: number }) => `${count} åéå`,
            hoursAgo: ({ count }: { count: number }) => `${count} å°æå`,
            daysAgo: ({ count }: { count: number }) => `${count} å¤©å`,
        },
        actions: {
            runDiagnosis: 'å·è¡è¨ºæ·',
            runDiagnosisSubtitle: 'åµæ¸¬ Relay/å¸³æ¶/å®è­·ç¨å¼ä¸ä¸è´',
            refreshMachineAttribution: 'æ´æ°å®è­·ç¨å¼æ­¸å±¬è³è¨',
            refreshMachineAttributionSubtitle: 'çºé¨åç·ä¸æ©å¨åå¾å®è­·ç¨å¼ç Relay/å¸³æ¶',
            copyJson: 'è¤è£½ç³»çµ±çæ JSON',
            copyJsonSubtitle: 'è¤è£½å·²å»è­å¥çå¿«ç§ä¾æ¯æ´ä½¿ç¨',
        },
    },

    diagnosis: {
        title: 'è¨ºæ·',
        sections: {
            overview: 'æ¦è¦½',
            actions: 'æä½',
            pasteDoctorJson: 'è²¼ä¸ CLI doctor JSON',
            machineRuns: 'æ©å¨å·è¡çæ',
            serverProbe: 'ä¼ºæå¨æ¢æ¸¬',
            findings: 'ç¼ç¾çåé¡',
        },
        overview: {
            activeServer: 'ç®å Relay',
            account: 'å¸³æ¶',
            onlineMachines: 'ç·ä¸æ©å¨ï¼ç®åä¼ºæå¨ï¼',
            cachedAttribution: ({ count }: { count: number }) => `å¯ç¨å¿«å doctor snapshotï¼${count} å`,
        },
        actions: {
            run: 'å·è¡è¨ºæ·',
            runSubtitle: 'æª¢æ¥ä¼ºæå¨ãå¸³æ¶ãæ©å¨èå®è­·ç¨å¼ç®æ¨',
            copyReport: 'è¤è£½è¨ºæ·å ±å',
            copyReportSubtitle: 'è¤è£½å·²å»è­å¥ç JSON å ±åä¾æ¯æ´ä½¿ç¨',
        },
        pasteDoctorJson: {
            footer: 'æç¤ºï¼å¨é»è¦ä¸å·è¡ `happier doctor --json`ï¼ç¶å¾è²¼å°éè£¡ã',
            placeholder: '{ "capturedAt": "...", ... }',
            parse: 'é©è­è²¼ä¸ç JSON',
            ok: 'è²¼ä¸ç doctor JSON çèµ·ä¾ææã',
            helper: 'å¯é¸ï¼ç¶æ©å¨ä¸å¯éæï¼è²¼ä¸ doctor JSON ä¾è¨ºæ·å¸³æ¶/ä¼ºæå¨ä¸ä¸è´ã',
            error: ({ error }: { error: string }) => `doctor JSON ç¡æï¼${error}`,
        },
        machine: {
            invalidDoctorSnapshot: 'æ©å¨åå³äºç¡æç doctor snapshot',
        },
        machineRuns: {
            none: 'æ²æå¯ç¨çç·ä¸æ©å¨',
            idle: 'éç½®',
            loading: 'å·è¡ä¸­â¦',
            ready: 'å®æ',
            error: 'é¯èª¤',
        },
        serverProbe: {
            title: 'ä¼ºæå¨è¨ºæ·',
            httpError: ({ status }: { status: string }) => `HTTP ${status}`,
        },
        findings: {
            notRun: 'å·è¡è¨ºæ·ä»¥æ¥ççµæ',
            notRunSubtitle: 'æ­¤èåªæå·è¡å®å¨çå»è­å¥æª¢æ¥ï¼é¤éå¨ Bug åå ±ä¸­åå«è¨ºæ·ï¼å¦åä¸æä¸å³æ¥èªï¼ã',
            none: 'æªç¼ç¾åé¡',
            noneSubtitle: 'è¥åé¡ä»å­å¨ï¼è«æäº¤åå«è¨ºæ·ç Bug åå ±ã',
            code: ({ code }: { code: string }) => `ä»£ç¢¼ï¼${code}`,
            generic: {
                subtitle: ({ code }: { code: string }) => `éæ¼ ${code} çè©³æ`,
                steps: {
                    reportIssue: 'æäº¤ Bug åå ±ä¸¦éä¸æ­¤è¨ºæ·å ±åã',
                },
            },
            serverMismatch: {
                title: 'ä¼ºæå¨ä¸ä¸è´ï¼UI vs å®è­·ç¨å¼ï¼',
                subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UIï¼${ui} â¢ å®è­·ç¨å¼ï¼${machine}`,
                steps: {
                    chooseAccount: 'ç¢ºèªä½ æ³ä½¿ç¨çä¼ºæå¨/å¸³æ¶ã',
                    switchUiServer: 'å° UI èå®è­·ç¨å¼åæå°åä¸ä¼ºæå¨ï¼æåä¹ï¼ã',
                    restartDaemon: 'è®å®è­·ç¨å¼æåæ­£ç¢ºä¼ºæå¨å¾éåï¼ä¸¦éè©¦ã',
                },
            },
            serverMismatchPasted: {
                title: 'ä¼ºæå¨ä¸ä¸è´ï¼UI vs è²¼ä¸ç doctorï¼',
                subtitle: ({ ui, pasted }: { ui: string; pasted: string }) => `UIï¼${ui} â¢ è²¼ä¸ï¼${pasted}`,
            },
            settingsMismatch: {
                title: 'CLI è¨­å®èè§£æå°çä¼ºæå¨ä¸ä¸è´',
                subtitle: ({ settings, resolved }: { settings: string; resolved: string }) => `settings.jsonï¼${settings} â¢ è§£æï¼${resolved}`,
            },
            accountMismatch: {
                title: 'å¸³æ¶ä¸ä¸è´ï¼UI vs å®è­·ç¨å¼ï¼',
                subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UIï¼${ui} â¢ å®è­·ç¨å¼ï¼${machine}`,
                steps: {
                    signInSameAccount: 'ç¢ºä¿ UI è CLI å¨åä¸ä¼ºæå¨ä¸ç»å¥åä¸å¸³æ¶ã',
                    cliReauth: 'å¨ CLI ä¸­ç»åºä¸¦å¨æ­£ç¢ºä¼ºæå¨ä¸éæ°ç»å¥ã',
                },
            },
            machineMissingAccount: {
                title: 'æ©å¨ç¼ºå°å¸³æ¶è³è¨',
            },
            noOnlineMachines: {
                title: 'æ²æç·ä¸æ©å¨',
                steps: {
                    startDaemon: 'ååå®è­·ç¨å¼ï¼ä¸¦ç¢ºä¿æçºéä½ï¼ã',
                    checkNetwork: 'æª¢æ¥ç¶²è·¯é£ç·å¾éè©¦ã',
                },
            },
            serverDiagnosticsDisabled: {
                title: 'ä¼ºæå¨è¨ºæ·å·²åç¨',
                steps: {
                    ok: 'å¦æä½ çä¼ºæå¨åç¨äºè¨ºæ·ï¼éæ¯æ­£å¸¸ç¾è±¡ã',
                },
            },
            serverAuthError: {
                title: 'ä¼ºæå¨èªè­é¯èª¤ï¼401ï¼',
            },
            serverUnreachable: {
                title: 'ç¡æ³é£ç·å°ä¼ºæå¨',
                steps: {
                    checkServerUrl: 'æª¢æ¥ä¼ºæå¨ URL èç¶²è·¯é£ç·ã',
                    tryAgain: 'ç¨å¾åè©¦ã',
                },
            },
            serverHttpError: {
                title: 'ä¼ºæå¨è¨ºæ· HTTP é¯èª¤',
                subtitle: ({ status }: { status: string }) => `ä¼ºæå¨åå³ï¼${status}`,
            },
            activeServerNotInProfiles: {
                title: 'ç®åä¼ºæå¨ä¸å¨å·²å²å­çä¼ºæå¨è¨­å®ä¸­',
            },
            multipleServers: {
                title: 'å¨å¤å°æ©å¨ä¸åµæ¸¬å°å¤åä¼ºæå¨',
            },
        },
    },

    settingsAttachments: {
        disabled: {
            title: 'éä»¶',
            footer: 'æ­¤åè½å·²è¢«ä¼ºæå¨æå»ºç½®ç­ç¥åç¨ã',
        },
        fileUploads: {
            title: 'æªæ¡ä¸å³',
        },
        uploadLocation: {
            title: 'ä¸å³ä½ç½®',
            footer: 'ä¸å³å°å·¥ä½åç®éæç¸å®¹ãä¸å³å°ç³»çµ±æ«å­ç®éå¯ç¨æ¼é¿åå¨å²å­åº«ä¸­çä¸æªæ¡ï¼ä½å¨æ´å´æ ¼çæ²çä¸­å¯è½ç¡æ³è®åã',
            options: {
                workspace: {
                    title: 'å·¥ä½åç®éï¼æ¨è¦ï¼',
                    subtitle: 'ä¸å³å§å®¹æå¯«å¥å·¥ä½åç¸å°ç®éï¼ä»¥ä¾¿ä»£çæ²çè½å¯é è®åã',
                },
                osTemp: {
                    title: 'ç³»çµ±æ«å­ç®é',
                    subtitle: 'ä¸å³å§å®¹æå¯«å¥ç³»çµ±æ«å­ç®éãå¨æ´å´æ ¼çæ²çä¸­å¯è½æåºåé¡ã',
                },
            },
        },
        workspaceDirectory: {
            title: 'å·¥ä½åç®é',
            footer: 'åå¨ä¸å³ä½ç½®è¨­çºå·¥ä½åç®éæä½¿ç¨ã',
            uploadsDirectory: {
                title: 'ä¸å³ç®é',
                promptTitle: 'ä¸å³ç®é',
                promptMessage: 'è«è¼¸å¥å·¥ä½åç¸å°ç®éï¼ä¸åè¨±çµå°è·¯å¾ï¼ä¸åè¨± ..ï¼ã',
                invalidDirectoryTitle: 'ç®éç¡æ',
                invalidDirectoryMessage: 'è«ä½¿ç¨ç¸å°è·¯å¾ï¼ä¾å¦ `.happier/uploads`ã',
            },
        },
        sourceControlIgnore: {
            title: 'çæ¬æ§å¶å¿½ç¥',
            footer: 'åæ¬æ©å¿½ç¥å¯é¿åèª¤æäº¤ãå¦æé¸æ .gitignoreï¼å¯è½æä¿®æ¹åè¿½è¹¤çæªæ¡ã',
            options: {
                gitInfoExclude: {
                    title: 'æ¬æ©å¿½ç¥ï¼.git/info/excludeï¼ï¼æ¨è¦ï¼',
                    subtitle: 'ç¡éä¿®æ¹å²å­åº«æªæ¡å³å¯é¿åèª¤æäº¤ã',
                },
                gitignore: {
                    title: 'éé .gitignore å¿½ç¥',
                    subtitle: 'æå¨å·¥ä½åç .gitignore ä¸­å¯«å¥æ¢ç®ï¼å¯è½è¢«æäº¤ï¼ã',
                },
                none: {
                    title: 'ä¸å¯«å¥å¿½ç¥è¦å',
                    subtitle: 'ä¾å²å­åº«è¨­å®ï¼ä¸å³çæªæ¡å¯è½æè¢«çæ¬æ§å¶æ¾åã',
                },
            },
            writeIgnoreRules: {
                title: 'å¯«å¥å¿½ç¥è¦å',
            },
        },
        limits: {
            title: 'éå¶',
            footer: 'éäºéå¶ç±æ¬æ© CLI ä¸å³èçå¨ç¡åå·è¡ã',
            invalidValueTitle: 'å¼ç¡æ',
            maxAttachmentSize: {
                title: 'éä»¶æå¤§å¤§å°ï¼ä½åçµï¼',
                promptTitle: 'éä»¶æå¤§å¤§å°ï¼ä½åçµï¼',
                promptMessage: 'ç¯ä¾ï¼25MB çº 26214400ã',
                invalidValueMessage: 'è«è¼¸å¥ 1024 å° 1073741824 ä¹éçæ¸å­ã',
            },
        },
    },

    settingsSourceControl: {
        title: 'æªæ¡èåå§ç¢¼æ§å¶',
        editor: 'ç·¨è¼¯å¨',
        editorFooter: 'è¨­å®æªæ¡ç·¨è¼¯å¨çè¡çºã',
        editorAutoSave: 'èªåå²å­',
        editorAutoSaveDescription: 'ç·¨è¼¯å¾èªåå²å­æªæ¡ã',
        markdownEditMode: {
            title: 'é è¨­ Markdown ç·¨è¼¯æ¨¡å¼',
            footer: 'é¸æ Markdown æªæ¡ä»¥ä½ç¨®æ¹å¼éåé²è¡ç·¨è¼¯ãè±å¯æ¨¡å¼æä¾æè¦å³æå¾ (WYSIWYG) ç·¨è¼¯å¨ï¼åå§æ¨¡å¼ç´æ¥ç·¨è¼¯ Markdown åå§ç¢¼ãç¡æ³å®å¨éåè½æçæªæ¡ä¸å¾ä»¥åå§æ¨¡å¼éåã',
            options: {
                rich: {
                    title: 'è±å¯ (WYSIWYG)',
                    subtitle: 'ééå³ææ ¼å¼åè¦è¦ºåç·¨è¼¯ Markdownã',
                },
                raw: {
                    title: 'åå§æå­',
                    subtitle: 'ç´æ¥ç·¨è¼¯ Markdown åå§ç¢¼ã',
                },
            },
            disabledReason: {
                mdx: 'ç±æ¼éæ¯ MDX æªæ¡ï¼æ­£å¨ä»¥åå§æå­ç·¨è¼¯ã',
                tooLarge: 'ç±æ¼æ­¤æªæ¡å°æ¼è±å¯ç·¨è¼¯å¨ä¾èªªéå¤§ï¼æ­£å¨ä»¥åå§æå­ç·¨è¼¯ã',
                referenceLinks: 'ç±æ¼æ­¤æªæ¡åå«åç§æ¨£å¼é£çµï¼æ­£å¨ä»¥åå§æå­ç·¨è¼¯ã',
                footnotes: 'ç±æ¼æ­¤æªæ¡åå«è¨»è³ï¼æ­£å¨ä»¥åå§æå­ç·¨è¼¯ã',
                htmlOrJsx: 'ç±æ¼æ­¤æªæ¡åå« HTML æ JSXï¼æ­£å¨ä»¥åå§æå­ç·¨è¼¯ã',
            },
        },
        commitStrategy: {
            title: 'æäº¤ç­ç¥',
            footer: 'åå­æäº¤å¯é¿åå¤ä»£çå°ç´¢å¼çå¹²æ¾ãGit æ«å­æ¯æ´äºåå¼ include/exclude å·¥ä½æµç¨ã',
            options: {
                atomic: {
                    title: 'åå­æäº¤ï¼æ¨è¦ï¼',
                    subtitle: 'ä¸æå¨å²å­åº«ç´¢å¼ä¸­é²è¡å³ææ«å­ãä¸æ¬¡ RPC æä½æäº¤ææå¾æäº¤è®æ´ã',
                },
                gitStaging: {
                    title: 'Git æ«å­å·¥ä½æµç¨',
                    subtitle: 'çº Git å²å­åº«åç¨ include/exclude èæè¡é¨åæ«å­ã',
                },
            },
        },
        gitRoutingPreference: {
            title: '.git è·¯ç±åå¥½',
            footer: 'é¸æç¶å²å­åº«æ¨¡å¼çº .git æåªåä½¿ç¨çå¾ç«¯ã',
            options: {
                git: {
                    title: '.git å²å­åº«ä½¿ç¨ Git',
                    subtitle: 'é è¨­ä¸æ¨è¦ï¼æç¸å®¹ã',
                },
                sapling: {
                    title: '.git å²å­åº«åªå Sapling',
                    subtitle: 'ç¶ Git å Sapling é½å¯ç¨æä½¿ç¨ Sapling å¾ç«¯ã',
                },
            },
        },
        remoteConfirmation: {
            title: 'é ç«¯ç¢ºèª',
            footer: 'æ§å¶ pull/push æ¯å¦éè¦ç¢ºèªã',
            pull: {
                title: 'pull åè©¢å',
                subtitle: 'æåé ç«¯è®æ´åé¡¯ç¤ºç¢ºèªã',
            },
            push: {
                title: 'push åè©¢å',
                subtitle: 'æ¨éæ¬æ©æäº¤åé¡¯ç¤ºç¢ºèªã',
            },
        },
        pushRejectionRecovery: {
            title: 'Push è¢«æçµå¾çå¾©å',
            footer: 'ç¶ push å åæ¯è½å¾æ¼ upstream èè¢«æçµæçè¡çºã',
            options: {
                promptFetch: {
                    title: 'æç¤ºå·è¡ fetch',
                    subtitle: 'ç¶ non-fast-forward push è¢«æçµæï¼å¨å·è¡ fetch åè©¢åã',
                },
                autoFetch: {
                    title: 'èªå fetch',
                    subtitle: 'non-fast-forward push è¢«æçµå¾èªåå·è¡ fetchã',
                },
                manual: {
                    title: 'æåå¾©å',
                    subtitle: 'push è¢«æçµå¾ä¸èªåå·è¡ fetchã',
                },
            },
        },
        commitMessageGenerator: {
            title: 'æäº¤è¨æ¯ç¢çå¨',
            footer: 'å¯é¸ï¼ééä¸æ¬¡æ§ LLM ä»»åç¢çæäº¤è¨æ¯å»ºè­°ãéè¦ daemon æ¯æ´ execution runsã',
            backendItemTitle: ({ backendId }: { backendId: string }) => `ç¢çå¾ç«¯ï¼${backendId}`,
            backendItemSubtitle: 'ç¨æ¼ä¸æ¬¡æ§ç¢çæäº¤è¨æ¯çå¾ç«¯ IDã',
            backendPromptTitle: 'æäº¤è¨æ¯å¾ç«¯',
            backendPromptMessage: 'è¼¸å¥å¾ç«¯ ID',
            instructionsPlaceholder: 'æäº¤è¨æ¯æä»¤',
        },
        commitAttribution: {
            title: 'æäº¤ç½²å',
            footer: 'åç¨å¾ï¼AI ç¢ççæäº¤è¨æ¯å°åå« Co-Authored-By ç½²åã',
            includeCoAuthoredBy: {
                title: 'åå« Co-Authored-By',
            },
        },
        filesDisplay: {
            title: 'æªæ¡é¡¯ç¤º',
            footer: 'èªæ³éç®æç¤ºçºå¯¦é©åè½ï¼è¶å¤§ diff å¯è½æè¢«åç¨ã',
            diffRenderer: {
                options: {
                    pierre: {
                        title: 'Diff æ¸²æå¨ï¼Pierre',
                        subtitle: 'å¨ web/desktop ä¸æä¾æä½³ diff æ¸²æãä½¿ç¨ worker ç®¡ç·ï¼è¥ä¸å¯ç¨æå®å¨éç´ã',
                    },
                    happier: {
                        title: 'Diff æ¸²æå¨ï¼Happier',
                        subtitle: 'ç¸å®¹èæéç¨çéç´æ¸²æå¨ã',
                    },
                },
            },
            diffPresentation: {
                options: {
                    unified: {
                        title: 'Diff çé¢ï¼çµ±ä¸',
                        subtitle: 'å§è¯æª¢è¦ï¼å®æ¬ï¼ãé©åçªè¢å¹èå¿«éçè¦½ã',
                    },
                    split: {
                        title: 'Diff çé¢ï¼ä¸¦æ',
                        subtitle: 'åæ¬æª¢è¦ï¼éæ¬ï¼ãé©åå¤§è¢å¹èç²¾ç¢ºæ¯å°ã',
                    },
                },
            },
            syntaxHighlighting: {
                options: {
                    off: {
                        title: 'èªæ³éç®æç¤ºï¼éé',
                        subtitle: 'å° diff èæªæ¡æ¸²æçºç´ç­å¯¬æå­ã',
                    },
                    simple: {
                        title: 'èªæ³éç®æç¤ºï¼ç°¡å®',
                        subtitle: 'çºå¸¸è¦èªè¨æä¾å¿«éçåºæ¼ token çéç®æç¤ºã',
                    },
                    advanced: {
                        title: 'èªæ³éç®æç¤ºï¼é²é',
                        subtitle: 'å¨ web/desktop ä¸æ´é«ä¿çï¼å¨åçç«¯éç´çºç°¡å®æ¨¡å¼ã',
                    },
                },
            },
            changedFilesDensity: {
                options: {
                    comfortable: {
                        title: 'è®æ´æªæ¡å¯åº¦ï¼èé©',
                        subtitle: 'æ´å¤§çè¡é«ï¼æªæ¡å¯æ¨é¡èçææ´æ¸æ°ã',
                    },
                    compact: {
                        title: 'è®æ´æªæ¡å¯åº¦ï¼ç·æ¹',
                        subtitle: 'ç¶è®æ´æªæ¡å¾å¤ææ´æçè¦½çç·æ¹è¡ã',
                    },
                },
            },
        },
        backends: {
            backendGroupTitle: ({ backendTitle }: { backendTitle: string }) => `${backendTitle} å¾ç«¯`,
            defaultDiffItemTitle: ({ backendTitle, diffModeTitle }: { backendTitle: string; diffModeTitle: string }) =>
                `${backendTitle} é è¨­ diffï¼${diffModeTitle}`,
            defaultDiffItemSubtitle: 'æ¥çå·²åå«èå¾èçå¢éæçé è¨­æ¨¡å¼ã',
        },
        diffMode: {
            pending: 'å¾èç',
            combined: 'åä½µ',
            included: 'å·²åå«',
        },
    },

		    settingsDesktop: {
		        nativeTitleBarTitle: 'ä½¿ç¨ Windows æ¨é¡å',
		        nativeTitleBarSubtitle: 'é¡¯ç¤º Windows æ¨æºè¦çªéæ¡åæ§å¶æéã',
		        nativeTitleBarChangeFailed: 'ç¡æ³è®æ´æ¨é¡åãè«åè©¦ä¸æ¬¡ã',
		        nativeTitleBarPersistenceFailed: 'ç¡æ³è¼å¥æå²å­æ¨é¡ååå¥½è¨­å®ãè«åæ¬¡è®æ´æ­¤è¨­å®ä»¥éè©¦ã',
		        title: 'æ¡é¢',
		        footer: 'æ§å¶ Happier å¨éå°é»è¦ä¸çè¡çºã',
		        backgroundServiceTitle: 'å¨èæ¯ä¿æå¯é£ç·',
		        backgroundServiceSubtitle: 'çµæ Happier å¾ï¼éå°é»è¦ä»æå¨å®é£ç·çæ¯åä¸­ç¹¼ä¸ç¹¼çºåæï¼Happier æå¨ä½ ç»å¥æååï¼ä¸¦çå¨é¸å®åæç³»çµ±å£ä¸­ãéæä¹å¾ï¼çµæ Happier æåæ­¢èæ¯æåï¼ä½ çææ©åçè¦½å¨å¨ä½ åæ¬¡éåæç¨ç¨å¼ä¹åé½ç¡æ³é£å°éå°é»è¦ã',
		        backgroundServiceUnknown: 'éå°é»è¦ä¸ç Happier å½ä»¤åæ²æåå ±èæ¯æåæ¯å¦å¨ç»å¥æååã',
        backgroundServiceNotSetUp: 'è¨­å®å¥½éå°é»è¦å¾å³å¯ä½¿ç¨ã',
        backgroundServiceChangeFailed: 'è®æ´æªçæãè«åè©¦ä¸æ¬¡ã',
        trayOpen: 'éå Happier',
        trayQuit: 'çµæ Happier',
        trayQuitKeepServices: 'çµæ Happierï¼èæ¯æåä¿æå·è¡ï¼',
        trayQuitStopServices: 'çµæ Happier ä¸¦åæ­¢èæ¯æå',
        trayOpenInHappier: 'å¨ Happier ä¸­éå',
        traySettings: 'è¨­å®â¦',
        trayStartAtLogin: 'ç»å¥æåå',
        trayStopAndQuit: 'çµæ Happierï¼åæ­¢èæ¯æåï¼',
        trayStart: 'åå',
        trayRestart: 'éæ°åå',
        trayStop: 'åæ­¢',
        trayUserOwned: 'å¨ Happier ä¹å¤è¨­å®',
        trayChecking: 'æ­£å¨æª¢æ¥èæ¯æåâ¦',
        trayReadFailed: 'ç¡æ³è®åèæ¯æå',
        trayIncomplete: 'é¨åèæ¯æåç¡æ³è®å',
        trayNoServices: 'éå°é»è¦å°æªè¨­å®',
        trayWorking: 'æ­£å¨èçâ¦',
        trayStopConfirmTitle: ({ relay }: { relay: string }) => `åæ­¢ç¨æ¼ ${relay} ç Happier èæ¯æåï¼`,
        trayStopConfirmBody: ({ relay }: { relay: string }) => `éå°é»è¦ä¸çº ${relay} å·è¡çä»£çå·¥ä½éæ®µå°çµæï¼å¨å®åæ¬¡ååä¹åï¼ä½ çææ©åçè¦½å¨é½ç¡æ³å¨é£è£¡é£å°å®ã`,
        trayStopAllConfirmTitle: 'åæ­¢ Happier èæ¯æåä¸¦çµæï¼',
        trayStopAllConfirmBody: 'éå°é»è¦ä¸å·è¡çä»£çå·¥ä½éæ®µå°çµæï¼å¨ä½ åæ¬¡éå Happier ä¹åï¼ä½ çææ©åçè¦½å¨é½ç¡æ³é£å°å®ã',
        trayStopConfirmAction: 'åæ­¢',
        trayActionFailedTitle: 'æ²ææå',
        trayQuitWaitForSystemTasks: "Happier ä»å¨è¨­å®æç§»é¤åä»¶ãè«ç­å¾å®æå¾ååè©¦çµæã",
        trayLoginItemFailed: 'ç¡æ³æ´æ° Happier çç»å¥é ç®',
        traySessions: ({ count }: { count: string }) => `å·¥ä½éæ®µï¼${count}`,
		        closeStopTitle: 'ä»£çç¨å¼å·¥ä½éæ®µä»å¨å·è¡',
		        closeStopBody: 'éé Happier æåæ­¢éå°é»è¦ä¸çèæ¯æåï¼ä¸¦çµæå¨éè£¡å·è¡çå·¥ä½éæ®µã',
        closeStopUnknownTitle: 'è¦åæ­¢èæ¯æååï¼',
        closeStopUnknownBody: 'Happier çä¸å°éå°é»è¦ä¸æ­£å¨å·è¡åªäºå·¥ä½éæ®µãééå®æåæ­¢èæ¯æåï¼ä¸¦çµææ­£å¨å·è¡çå·¥ä½éæ®µã',
		        closeStopConfirm: 'ä»è¦åæ­¢',
		        closeStopKeep: 'è®å®ç¹¼çºå·è¡',
		        closeStopFailedBody: 'Happier ç¡æ³åæ­¢èæ¯æåï¼å æ­¤æçå¨é¸å®åæç³»çµ±å£ä¸­ï¼ä½ å¯ä»¥å¨é£è£¡åè©¦ä¸æ¬¡ã',
		    },

		    settingsPets: {
		        title: 'å¯µç©',
		        previewTitle: 'Blink å¤¥ä¼´',
		        previewSubtitle: 'ç¨æ¼å·¥ä½éæ®µçæèå¯©æ¥æéçå°å¤¥ä¼´ã',
		        disabledTitle: 'å¯µç©å·²åç¨',
		        disabledSubtitle: 'å¨åè½ä¸­åç¨å¯µç©ï¼å³å¯å¨æ­¤è£ç½®ä½¿ç¨å¤¥ä¼´ã',
		        disabledByServerTitle: 'æ­¤ä¼ºæå¨å·²åç¨å¯µç©',
		        disabledByServerSubtitle: 'ç®¡çå¡å·²çºæ­¤ä¼ºæå¨ééå¯µç©å¤¥ä¼´ã',
		        accountTitle: 'å¸³æ¶é è¨­å¼',
		        enabledTitle: 'åç¨å¯µç©',
		        enabledSubtitle: 'çºæ­¤å¸³æ¶é¡¯ç¤ºå¤¥ä¼´ä»é¢ã',
		        companionSizeTitle: 'å¯µç©å¤§å°',
		        companionSizeSubtitle: 'èª¿æ´æ­¤è£ç½®ä¸çå¤¥ä¼´å¤§å°ã',
		        companionSizeValue: ({ percent }: { percent: number }) => `${percent}%`,
		        deviceOverrideTitle: 'å¨æ­¤è£ç½®ä½¿ç¨',
		        deviceOverrideSubtitle: 'å¨æ¬æ©è¦å¯«å¸³æ¶å¯µç©è¨­å®ã',
		        sourceTitle: 'å¯µç©ä¾æº',
		        builtInSubtitle: 'å§å»ºæ¼ Happierã',
		        builtInBlinkSubtitle: 'æå·¥ä½éæ®µè¨èè®æå®éçå°çæçã',
		        builtInFurySubtitle: 'å¨é²å¥ production åå£åæ¸¬è©¦æ£ææµç¨ã',
		        builtInMiloSubtitle: 'ä¿æ UI æ´æ½ï¼ä¸¦è¶´å¨å¤±ææ¸¬è©¦ä¸æç¹ã',
		        builtInOliSubtitle: 'å¨å»ºç½®å¯è¦ºåææéåºä¿®å¾©ã',
		        builtInTitiSubtitle: 'ä»¥è³æ·± staff çå°æ³¨æ´çç¼å¸èªªæã',
		        localLibraryTitle: 'æ­¤è£ç½®',
		        localLibraryFooter: 'æ¬æ©å¯µç©æçå¨æ­¤è£ç½®ï¼é¤éä½ å°å®åå¯å¥å¸³æ¶ã',
		        helpDocsTitle: 'å¯µç©èªªæ',
		        helpDocsSubtitle: 'éå Happier æä»¶ä»¥æ¥çè¨­å®åçé£æè§£ã',
		        detectCodexPetsTitle: 'åµæ¸¬ Codex å¯µç©',
		        detectCodexPetsSubtitle: 'å¨æ¬æ© Codex homes ä¸­å°æ¾ç¸å®¹å¯µç©ã',
		        detectedCodexPetsTileSubtitle: 'å·²å¨ Codex ä¸­æ¾å°ï¼æºåå å¥æ­¤è£ç½®ã',
		        detectedCodexPetsEmptyTitle: 'æ¾ä¸å° Codex å¯µç©',
		        detectedCodexPetsEmptySubtitle: 'å¨ Codex ä¸­å»ºç«ä¸åï¼ç¶å¾åæ¬¡å·è¡åµæ¸¬ã',
		        detectedCodexPetsErrorTitle: 'ç¡æ³åµæ¸¬ Codex å¯µç©',
		        detectedCodexPetsErrorSubtitle: 'è«ç¢ºèª daemon å·²é£ç·ï¼ç¶å¾åè©¦ä¸æ¬¡ã',
		        detectedCodexPetsNoTargetTitle: 'æ²æå¯ç¨ç daemon',
		        detectedCodexPetsNoTargetSubtitle: 'å¨æ­¤é»è¦ä¸åå Happierï¼ç¶å¾åæ¬¡åµæ¸¬ Codex å¯µç©ã',
		        detectedCodexPetsDaemonMismatchTitle: 'æ´æ° daemon ä»¥åµæ¸¬å¯µç©',
		        detectedCodexPetsDaemonMismatchSubtitle: 'æ­¤ daemon å°æªéæ¾å¯µç©åµæ¸¬ãéæ°æ´ç stack å¾åè©¦ä¸æ¬¡ã',
		        useOnThisDeviceTitle: 'å¨æ­¤è£ç½®ä½¿ç¨',
		        useOnThisDeviceSubtitle: 'é¸ææ¬æ©å¯µç©ä¸ä¸æ´æ¹å¸³æ¶é è¨­å¼ã',
		        importedLocalSubtitle: 'å·²å¾æ­¤è£ç½®ä¸ç Codex å¯å¥ã',
		        removeFromDeviceTitle: 'å¾è£ç½®ç§»é¤',
		        removeFromDeviceSubtitle: 'å¾æ­¤è£ç½®ç§»é¤æ­¤æ¬æ©å¯µç©ã',
		        accountLibraryTitle: 'å¸³æ¶è³æåº«',
		        accountLibraryFooter: 'å·²åæ­¥çå¯µç©å¯å¨ä½ ç»å¥çè£ç½®ä¸ä½¿ç¨ã',
		        accountPetTileSubtitle: 'å·²å¾ä½ çå¸³æ¶åæ­¥ã',
		        removeFromDeviceDaemonErrorTitle: 'å·²å¨æ¬æ©ç§»é¤ï¼daemon æ¸çå¤±æ',
		        removeFromDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `å¯µç©å·²å¾æ­¤è£ç½®æ¸å®ä¸­ç§»é¤ï¼ä½ daemon æ¸çåå³ ${code}ã`,
		        importToDeviceDaemonErrorTitle: 'ç¡æ³å¯å¥å¯µç©',
		        importToDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `daemon ç¡æ³å¯å¥æ­¤å¯µç©ãè«éæ°åµæ¸¬ Codex å¯µç©å¾åè©¦ã(${code})`,
		        importToAccountTitle: 'å¯å¥å¸³æ¶',
		        importToAccountSubtitle: 'ä¸å³ç¸å®¹çæ¬æ©å¯µç©ä»¥è·¨è£ç½®ä½¿ç¨ã',
		        desktopOverlayTitle: 'æ¡é¢æµ®å±¤',
		        overlayTrayTitle: 'å¯µç©æ´»å',
		        overlayStatusWaiting: 'ç­å¾ä¸­',
		        overlayStatusFailed: 'å¤±æ',
		        overlayStatusReview: 'å¯©æ¥',
		        overlayStatusRunning: 'å·è¡ä¸­',
		        overlayQuickReplyPlaceholder: 'å¿«éåè¦',
		        overlayReplyAction: 'åè¦',
		        overlayQuickReplyAction: 'å³éå¿«éåè¦',
		        overlayDismissAction: 'å¿½ç¥æ´»å',
		        overlayTuckAction: 'æ¶èµ·',
		        overlayClosePetAction: 'ééå¯µç©',
		        desktopOverlayEnabledTitle: 'åç¨æ¡é¢æµ®å±¤',
		        desktopOverlayEnabledSubtitle: 'å¨éææ¡é¢å¤¥ä¼´è¦çªä¸­é¡¯ç¤ºå¯µç©ã',
		        desktopOverlayDeviceOverrideTitle: 'æ­¤è£ç½®ä¸çæ¡é¢æµ®å±¤',
		        desktopOverlayVisibilityModeTitle: 'æ­¤è£ç½®ä¸çæµ®å±¤å¯è¦åº¦',
		        desktopOverlayVisibilityModeSubtitle: 'é¸ææ¡é¢å¯µç©å¨æ¬æ©ä½æé¡¯ç¤ºã',
		        desktopOverlayResetPositionTitle: 'éè¨­ä½ç½®',
		        desktopOverlayResetPositionSubtitle: 'å°æµ®å±¤ç§»åå³ä¸è§ã',
		        overrideInherit: 'å¸³æ¶å¼',
		        overrideEnabled: 'å·²åç¨',
		        overrideDisabled: 'å·²åç¨',
		        visibilityModeInherit: 'å¸³æ¶å¼',
		        visibilityModeAlwaysWhenEnabled: 'åç¨æä¸å¾é¡¯ç¤º',
		        visibilityModeAttentionOrActive: 'éè¦æ³¨æææ´»èºæ',
		        visibilityModeAttentionOnly: 'åéè¦æ³¨ææ',
		    },

		    settingsNotifications: {
        mutePhoneWhenComputerFocusedTitle: "é»è¦è¦çªåå¾ç¦é»æéé³ææ©éç¥",
        mutePhoneWhenComputerFocusedSubtitle: "ä»»ä¸é»è¦ä¸ç Happier è¦çªåå¾ç¦é»æï¼ä¸å³éå°±ç·åè«æ±æ¨æ­éç¥ãææé»è¦è¦çªé½å¤±å»ç¦é»å¾æ¢å¾©éç¥ã",
		        badges: {
		            title: 'æ­¤è£ç½®çå¾½ç« ',
		            footer: 'é¸æåªäºæ´»åæå½±é¿æ­¤è£ç½®ç App åç¤ºå¾½ç« ã',
		            enabledTitle: 'åç¨å¾½ç« ',
	            enabledSubtitle: 'ç¶æéè¦æ³¨æçæ´»åæï¼å¨ App åç¤ºä¸é¡¯ç¤ºå¾½ç« ',
	            unreadTitle: 'æªè®å·¥ä½éæ®µ',
	            unreadSubtitle: 'è¨ç®å·ææªè®éå­ç¨¿æ´»åçå·¥ä½éæ®µ',
	            permissionRequestsTitle: 'æ¬éè«æ±',
	            permissionRequestsSubtitle: 'è¨ç®ç­å¾æ¹åçå·¥ä½éæ®µ',
	            userActionsTitle: 'æä½è«æ±',
	            userActionsSubtitle: 'è¨ç®ç­å¾åç­æç¢ºèªçå·¥ä½éæ®µ',
	            queuedTitle: 'å·²æéçä½¿ç¨èè¼¸å¥',
	            queuedSubtitle: 'è¨ç®ä»ææéå·¥ä½å°æªéåºçå·¥ä½éæ®µ',
	            friendRequestsTitle: 'å¥½åè«æ±',
	            friendRequestsSubtitle: 'å°æ¶å°çå¥½åè«æ±ç´å¥æ¸å­å¾½ç« ',
	            desktopDotTitle: 'æ¡é¢ Dock é»',
	            desktopDotSubtitle: 'å¨æ¡é¢ä¸ï¼ç¶åªæéæ¸å­çæ¶ä»¶å£æ´»åæé¡¯ç¤ºä¸åé»',
	        },
        local: {
            title: 'æ­¤è£ç½®çæ¬æ©éç¥',
            footer: 'éäºæ§å¶æå½±é¿éç¥å¨æ­¤è£ç½®ä¸çé¡¯ç¤ºæ¹å¼ã',
            enabledSubtitle: 'åè¨±æ­¤è£ç½®é¡¯ç¤ºæ¬æ©éç¥',
	            readyTitle: 'å°±ç·',
	            readySubtitle: 'ç¶ä¸è¼ªå®ææé¡¯ç¤ºæ¬æ©éç¥',
	            readyPreviewTitle: 'å°±ç·è¨æ¯é è¦½',
            readyPreviewSubtitle: 'å¨æ­¤è£ç½®çå°±ç·éç¥ä¸­åå«ææ°çå©çè¨æ¯',
	            requestPreviewTitle: "è«æ±é è¦½",
	            requestPreviewSubtitle: "åå«éè¦ææ¬çå½ä»¤ãåé¡ååç­é¸é ãéäºå§å®¹å¯è½æé¡¯ç¤ºå¨éå®ç«é¢ä¸ã",
            permissionRequestsTitle: 'æ¬éè«æ±',
            permissionRequestsSubtitle: 'ç¶å·¥ä½éæ®µéè¦æ¹åæé¡¯ç¤ºæ¬æ©éç¥',
            userActionsTitle: 'æä½è«æ±',
            userActionsSubtitle: 'ç¶å·¥ä½éæ®µéè¦ä½ çè¼¸å¥æé¡¯ç¤ºæ¬æ©éç¥',
        },
        desktop: {
            title: 'æ¡é¢éç¥',
            footer: 'æª¢æ¥æ­¤æ¡é¢ App çæ¬æ©éç¥å³éã',
            permission: {
                title: 'ç³»çµ±æ¬é',
                checkingSubtitle: 'æ­£å¨æª¢æ¥ macOS éç¥æ¬é',
                grantedSubtitle: 'macOS åè¨±æ­¤ App å³ééç¥',
                notGrantedSubtitle: 'é»ä¸ä¸ä»¥è«æ± macOS éç¥æ¬é',
                errorSubtitle: 'ç¡æ³è®å macOS éç¥æ¬é',
            },
        },
        push: {
            title: 'æ¨æ­éç¥',
            footer: 'ç¶å·¥ä½éæ®µéè¦ä½ æ³¨ææï¼éäºéç¥æç±ä½ ç CLI éé Expo å³éã',
            enabledSubtitle: 'åè¨±æ­¤å¸³æ¶æ¥æ¶æ¨æ­éç¥',
            troubleshootTitle: 'çé£æè§£',
            troubleshootSubtitle: 'æ¥çæ¬éèå·²è¨»åè£ç½®',
        },
        connectedServices: {
            title: 'æä¾èå¾©å',
            footer: 'æ§å¶å¸³æ¶åæèéé¡å¾©åéç¥ã',
            accountSwitch: {
                title: 'å¸³æ¶åæ',
                subtitle: 'ç¶ Happier èªåå°æä¾èåæå°å¦ä¸åå·²é£æ¥å¸³æ¶æéç¥',
            },
            quotaBlocked: {
                title: 'éé¡åé»',
                subtitle: 'ç¶æä¾èå éé¡èç¡èç¡æ³ç¹¼çºæéç¥',
            },
            quotaRecovered: {
                title: 'éé¡å·²å¾©å',
                subtitle: 'ç¶åé»çæä¾èå¯ä»¥åæ¬¡ç¹¼çºæéç¥',
            },
        },
        pushPriming: {
            title: 'éåéç¥ï¼',
            body: 'Happier å¯ä»¥å¨ä»£çå®æå·¥ä½ãéè¦æ¬éæ±ºå®ææ­£å¨ç­å¾ä½ æéç¥ä½ ãä½ é¨æå¯ä»¥å¨è¨­å®ä¸­è®æ´ã',
            accept: 'éå',
            decline: 'æ«ä¸',
            blockedTitle: 'éç¥å·²è¢«å°é',
            blockedBody: 'æ­¤æç¨ç¨å¼çéç¥å·²å¨ç³»çµ±è¨­å®ä¸­ééãè«éåè¨­å®ä»¥åè¨±éç¥ã',
            openSettings: 'éåè¨­å®',
            openSettingsFailed: 'ç¡æ³éåç³»çµ±è¨­å®ã',
        },
        pushTroubleshooting: {
            remoteTest: {
                title: "å³éé ç«¯æ¸¬è©¦",
                subtitle: "ééé£ç·è³æ­¤ Home çæ©å¨ï¼åæ­¤ææ©å³éçå¯¦çæ¨æ­éç¥ã",
                notRegistered: "è«è¨»åæ­¤ææ©çæ¬æï¼ç¶å¾éè©¦ã",
                noMachine: "è«å°æ©å¨é£ç·è³æ­¤ Homeï¼ä»¥å³éé ç«¯æ¸¬è©¦ã",
                accepted: "æ¨æ­æåå·²æ¥åæ¸¬è©¦ãéä¸¦ä¸ç¢ºèªææ©å·²æ¶å°æé¡¯ç¤ºéç¥ãè«æª¢æ¥éç¥ã",
                rejected: "æ¨æ­æåæªç¢ºèªæ¥åãåæ¬¡åè©¦åï¼è«æª¢æ¥éç¥åè¨»åçæã",
                invalidCredentials: "æ¨æ­ä¾æåæçµäºæ­¤æç¨ç¨å¼çæè­ãè«æª¢æ¥ APNs æ FCM è¨­å®ã",
                unsupported: "è«æ´æ°æé£ç·æ©å¨ç Happier CLIï¼ä»¥å³éé ç«¯æ¸¬è©¦ã",
                unconfirmed: "ç¡æ³ç¢ºèªçµæãè«æ±ä»å¯è½å®æï¼åæ¬¡åè©¦åè«æª¢æ¥éç¥ã",
            },
            status: {
                title: 'çæ',
                footer: 'æª¢æ¥å¸³æ¶è¨­å®ãä½æ¥­ç³»çµ±æ¬éèä¼ºæå¨è¨»åçæã',
                accountSettingTitle: 'å¸³æ¶è¨­å®',
                accountSettingEnabledSubtitle: 'æ­¤å¸³æ¶å·²åç¨æ¨æ­éç¥',
                accountSettingDisabledSubtitle: 'æ­¤å¸³æ¶å·²åç¨æ¨æ­éç¥',
            },
            permission: {
                title: 'æ¬é',
                loading: 'è¼å¥ä¸­â¦',
                loadingSubtitle: 'æ­£å¨æª¢æ¥éç¥æ¬é',
                runtimeUnavailable: 'ç¡æ³ä½¿ç¨',
                runtimeUnavailableSubtitle: 'ç¡æ³å¨æ­¤è£ç½®ä¸é£ç·è³éç¥æåã',
                runtimeTimeoutSubtitle: 'éç¥æåæªåæãè«æª¢æ¥éç¼ä¼ºæå¨é£ç·å¾éè©¦ã',
                unsupported: 'ä¸æ¯æ´',
                unsupportedSubtitle: 'Web ä¸ç¡æ³ä½¿ç¨æ¨æ­æ¬éã',
                allowed: 'å·²åè¨±',
                allowedSubtitle: 'æ­¤æç¨ç¨å¼å·²åè¨±éç¥ã',
                denied: 'å·²æçµ',
                notRequested: 'å°æªè«æ±',
                canAskAgainSubtitle: 'é»æä»¥è«æ±æ¬éã',
                openSettingsSubtitle: 'é»æä»¥éåç³»çµ±è¨­å®ã',
            },
            token: {
                title: 'æ­¤è£ç½®',
                subtitle: ({ fingerprint }: { fingerprint: string }) => `ç®å Tokenï¼${fingerprint}`,
                unavailableSubtitle: 'ç¡æ³è®å Expo æ¨æ­ Tokenã',
                checkingSubtitle: 'æ­£å¨è®åæ­¤è£ç½®çæ¬æâ¦',
                runtimeUnavailableSubtitle: 'ç¡æ³å¨æ­¤è£ç½®ä¸é£ç·è³éç¥æåã',
                runtimeTimeoutSubtitle: 'éç¥æåæªå¨æéå§åæã',
                deviceUnavailableSubtitle: 'æ­¤çæ¬ç¡æ³æä¾æ¨æ­æ¬æãè«ç¢ºèªæ­¤æç¨ç¨å¼çæ¬å·²åç¨æ¨æ­éç¥ã',
                registered: 'å·²è¨»å',
            },
            actions: {
                title: 'æä½',
                footer: 'å¦ææ¨æ­éç¥æ²æééï¼è«åè©¦ä»¥ä¸æ­¥é©ã',
                requestPermissionTitle: 'è«æ±æ¬é',
                requestPermissionSubtitle: 'åä½æ¥­ç³»çµ±è«æ±éç¥æ¬éã',
                reregisterTitle: 'éæ°è¨»å Token',
                reregisterSubtitle: 'åæ¬¡å°æ­¤è£ç½®ç Token å³éå°ä¼ºæå¨ã',
                refreshTitle: 'éæ°æ´ç',
                refreshSubtitle: 'éæ°è¼å¥æ¬éãToken èä¼ºæå¨è£ç½®ã',
            },
            devices: {
                title: 'å·²è¨»åè£ç½®',
                footer: ({ count, serverUrl }: { count: string; serverUrl: string }) =>
                    `${serverUrl} ä¸æ ${count} å Token`,
                emptyTitle: 'æ²æè£ç½®',
                emptySubtitle: 'æ­¤å¸³æ¶å¨ä¼ºæå¨ä¸æ²æè¨»åä»»ä½æ¨æ­ Tokenã',
                clientServerUrl: ({ url }: { url: string }) => `ä¼ºæå¨ï¼${url}`,
                registeredAt: ({ at }: { at: string }) => `è¨»åï¼${at}`,
                lastSeenAt: ({ at }: { at: string }) => `æå¾åºç¾ï¼${at}`,
                thisDevice: 'æ­¤è£ç½®',
            },
            loadError: 'ç¡æ³è¼å¥æ¨æ­éç¥çæã',
            authRequired: 'è«åç»å¥ä»¥ç®¡çæ¨æ­éç¥ã',
            remove: {
                confirmTitle: 'ç§»é¤è£ç½®',
                confirmBody: ({ fingerprint }: { fingerprint: string }) => `è¦ç§»é¤æ¨æ­ Token ${fingerprint} åï¼`,
                error: 'ç§»é¤æ¨æ­ Token å¤±æã',
            },
        },
	        webhooks: {
	            title: 'Webhook éç¥',
	            footer: 'å°é ç«¯æ´»åéç¥å³éå°æ­¤å¸³æ¶çå¶ä» webhook ç«¯é»ã',
	            addTitle: 'æ°å¢ webhook',
	            addSubtitle: 'å°éç¥å³éå°å¦ä¸åç«¯é»',
            emptyTitle: 'æ²æ webhook ç®¡é',
            emptySubtitle: 'æ°å¢ webhookï¼å°é ç«¯æ´»åäºä»¶å³éå° Expo æ¨æ­ä¹å¤çå°æ¹ã',
            enabledTitle: 'åç¨ webhook',
            enabledSubtitle: 'Webhook éç¥å·²åç¨',
            disabledSubtitle: 'Webhook éç¥å·²åç¨',
            channelEnabledSubtitle: 'åè¨±æ­¤ç«¯é»æ¥æ¶æ´»åéç¥',
            urlPromptTitle: 'Webhook ç¶²å',
            urlPromptSubtitle: 'è¼¸å¥æ­¤éç¥ webhook çç®æ¨ URLã',
            urlPromptPlaceholder: 'https://hooks.example.test/notify',
            invalidUrlTitle: 'Webhook URL ç¡æ',
            invalidUrlSubtitle: 'è«è¼¸å¥ææç HTTP æ HTTPS URLã',
            deleteTitle: 'ç§»é¤ webhook',
            deleteConfirm: ({ url }: { url: string }) => `è¦åæ­¢å³ééç¥å° ${url} åï¼`,
            signingSecretTitle: 'ç°½ç« ç§å¯',
            signingSecretEmptySubtitle: 'æ°å¢å±äº«ç§å¯ä»¥ç°½ç½² webhook è¼è·',
            signingSecretConfiguredSubtitle: 'Webhook è¼è·æä»¥å±äº«ç§å¯ç°½ç½²',
            signingSecretPromptTitle: 'Webhook ç°½ç« ç§å¯',
            signingSecretPromptSubtitleAdd: 'è¼¸å¥å±äº«ç§å¯ä»¥ç°½ç½²æ­¤ webhook è¼è·ã',
            signingSecretPromptSubtitleReplace: 'è¼¸å¥æ°çå±äº«ç§å¯ä»¥åä»£ç¾æçç°½ç« ç§å¯ã',
            signingSecretPromptPlaceholder: 'shared-secret',
            signingSecretClearAction: 'æ¸é¤ç§å¯',
            readyTitle: 'å°±ç·',
            readySubtitle: 'ç¶ä¸è¼ªçµæä¸ä»£çæ­£å¨ç­å¾ä½ çå½ä»¤æå³é',
            readyPreviewTitle: 'å°±ç·è¨æ¯é è¦½',
            readyPreviewSubtitle: 'å¨æ­¤ webhook çå°±ç·éç¥ä¸­åå«ææ°çå©çè¨æ¯æå­',
            requestPreviewTitle: "è«æ±é è¦½",
            requestPreviewSubtitle: "å¨æ­¤ webhook çè³æä¸­åå«éè¦ææ¬çå½ä»¤ãåé¡ååç­é¸é ã",
            permissionRequestsTitle: 'æ¬éè«æ±',
            permissionRequestsSubtitle: 'ç¶å·¥ä½éæ®µå ç­å¾æ¹åèè¢«é»ææå³é',
            userActionsTitle: 'æä½è«æ±',
            userActionsSubtitle: 'ç¶å·¥ä½éæ®µéè¦åç­æç¢ºèªæå³é',
        },
        foregroundBehavior: {
            title: 'æç¨ç¨å¼å§éç¥',
            footer: 'æ§å¶æ¨ä½¿ç¨æç¨ç¨å¼æçéç¥æ¹å¼ãç®åæ­£å¨æª¢è¦çå·¥ä½éæ®µéç¥ä¸å¾æéé³ã',
            full: 'å®æ´',
            fullDescription: 'é¡¯ç¤ºæ©«å¹ä¸¦æ­æ¾é³æ',
            silent: 'éé³',
            silentDescription: 'é¡¯ç¤ºæ©«å¹ä½ä¸æ­æ¾é³æ',
            off: 'éé',
            offDescription: 'åé¡¯ç¤ºå¾½ç« ï¼ä¸é¡¯ç¤ºæ©«å¹',
        },
        types: {
            title: 'é¡å',
            footer: 'å¦æä½ åªæ³è¦æäºæéï¼å¯ä»¥åç¨åå¥é¡åã',
            ready: {
                title: 'å°±ç·',
                subtitle: 'ç¶ä¸è¼ªå®æä¸ä»£çæ­£å¨ç­å¾ä½ çå½ä»¤æéç¥',
            },
            readyPreview: {
                title: 'å°±ç·è¨æ¯é è¦½',
                subtitle: 'å¨å°±ç·ååçæ¨æ­éç¥ä¸­åå«ææ°çå©çè¨æ¯æå­',
            },
            requestPreview: {
                title: "è«æ±é è¦½",
                subtitle: "åå«éè¦ææ¬çå½ä»¤ãåé¡ååç­é¸é ãéäºå§å®¹å¯è½æé¡¯ç¤ºå¨éå®ç«é¢ä¸ã",
            },
            permissionRequests: {
                title: 'æ¬éè«æ±',
                subtitle: 'ç¶å·¥ä½éæ®µå ç­å¾æ¹åèè¢«é»å¡æéç¥',
            },
            userActions: {
                title: 'æä½è«æ±',
                subtitle: 'ç¶å·¥ä½éæ®µéè¦ä½ çåç­æç¢ºèªæéç¥',
            },
        },
    },

    notifications: {
        permissionActionNeedsReview: "ç¡æ³ç¢ºèªå¾éç¥å³éçåè¦ãè«åæª¢æ¥å¾èçè«æ±ï¼åæ¬¡åè¦ã",
        permissionActionReviewUnavailable: "ç¡æ³éåæ­¤åè¦å°æç Home åå¸³æ¶ãè«å¨è¨­å®ä¸­æª¢æ¥é£ç·èç»å¥çæï¼åæª¢æ¥å¾èçè«æ±ã",
        actions: {
            reviewPendingRequests: "æª¢æ¥å¾èçè«æ±",
            questionReply: "åè¦",
            questionPlaceholder: "ä½ çåç­",
            allow: 'åè¨±',
            deny: 'æçµ',
            answer: 'åç­',
        },
        activity: {
            defaultSessionTitle: 'å·¥ä½éæ®µ',
            readyFallbackBody: 'éä¸è¼ªå·²å®æãéåå·¥ä½éæ®µä»¥ç¹¼çºã',
            permissionFallbackBody: 'éè¦æ ¸åã',
            userActionFallbackBody: 'æ­¤å·¥ä½éæ®µéè¦ä½ çè¼¸å¥ã',
            requestLabels: {
                command: "å½ä»¤",
                file: "æªæ¡",
                selectOne: "å®é¸",
                selectMultiple: "è¤é¸",
                customAnswer: "åè¨±èªè¨åç­",
                localMessages: "æ¬æ©è¨æ¯",
                remoteMessages: "é ç«¯è¨æ¯",
            },
        },
        channels: {
            default: 'é è¨­',
            permissionRequests: 'æ¬éè«æ±',
            userActionRequests: 'æä½è«æ±',
        },
    },

    settingsProviders: {
        sessionRetention: {
            invalidSettings: "ä¿®å¾© Claude è¨­å®ä¸­ç¡æç JSONï¼ç¶å¾éæ°é£æ¥æ­¤æ©å¨ä»¥éè©¦ã",
            permissionDenied: "åè¨±å­å Claude è¨­å®æªï¼ç¶å¾éæ°é£æ¥æ­¤æ©å¨ä»¥éè©¦ã",
            writeFailed: "ç¡æ³å²å­ Claude è¨­å®ãæª¢æ¥æªæ¡å­åæ¬éï¼ç¶å¾éæ°é£æ¥æ­¤æ©å¨ä»¥éè©¦ã",
            managedUnreadable: "ç¡æ³è®åçµç¹è¨­å®ãè®æ´ä¿çæéåï¼è«æª¢æ¥ Claude ä¸­çæ¬éã",
            group: "ç¾¤çµ",
            title: "å·¥ä½éæ®µä¿çæé",
            footer: "å¨åå°æ©å¨ä¸è¨­å® Claude ä½¿ç¨èå±¤ç´çä¿çæéãå°æ¡ãçµç¹ææç¢ºçååè¨­å®å¯è½è¦å¯«æ­¤è¨­å®ã",
            policy: "ä¿çæ¬æ©æ­·å²",
            unmanaged: "ä¿çç¾æè¨­å®",
            unmanagedHint: "åæ­¢ç®¡çä¿çæéï¼ååçä¿®æ¹ä¿æä¸è®ã",
            providerDefault: "Claude é è¨­å¼",
            providerDefaultHint: "ç§»é¤ä½¿ç¨èå±¤ç´æ¸çæéï¼ä½¿ç¨ Claude é è¨­å¼ã",
            year: "1 å¹´ï¼365 å¤©ï¼",
            century: "100 å¹´ï¼36,500 å¤©ï¼",
            custom: "èªè¨å¤©æ¸",
            customDays: "å¤©æ¸",
            invalidDays: "è«è¼¸å¥æ­£æ´æ¸å¤©æ¸ã",
            machines: "æ©å¨çæ",
            noMachines: "å·²éå°çæ©å¨å°é¡¯ç¤ºæ¼æ­¤ã",
            native: "åç Claude",
            profile: "è¨­å®æª",
            applied: "å·²è¨­å®",
            unmanagedStatus: "æªç®¡ç",
            pending: "ç­å¾æ©å¨",
            unknown: "æ´æ° daemon ä»¥åå ±çæ",
            error: "ç¡æ³å¥ç¨ä¿çæé",
            managed: "çµç¹ååå¯è½è¦å¯«ä¿çæé",
            offline: "é¢ç· Â· ä¸æ¬¡ç¢ºèªççæ",
            confirmTitle: "ç¸®ç­ Claude å·¥ä½éæ®µä¿çæéï¼",
            confirmBody: "è¼ç­çæéå¯è½è® Claude åªé¤è¼èçæ¬æ©æ­·å²ãåªé¤çæ­·å²ç¡æ³å¾©åãå°æ¡æçµç¹è¨­å®å¯è½æè¦å¯«æ­¤ä½¿ç¨èè¨­å®ã",
            confirmAction: "å¥ç¨ä¿çæé",
        },
        title: 'AI ä¾æåè¨­å®',
        entrySubtitle: 'è¨­å®ä¾æåå°å±¬é¸é ',
        footer: 'è¨­å®ä¾æåå°å±¬é¸é ãéäºè¨­å®å¯è½æå½±é¿å·¥ä½éæ®µè¡çºã',
            configuration: 'è¨­å®',
            cliConnection: 'CLI é£ç·',
            capabilities: 'è½å',
            models: 'æ¨¡å',
        providerSubtitle: 'ä¾æåå°å±¬è¨­å®',
        stateEnabled: 'å·²åç¨',
        stateDisabled: 'å·²åç¨',
        channelStable: 'ç©©å®ç',
        channelExperimental: 'å¯¦é©ç',
        supported: 'æ¯æ´',
        notSupported: 'ä¸æ¯æ´',
        allowed: 'åè¨±',
        notAllowed: 'ä¸åè¨±',
        notAvailable: 'ä¸å¯ç¨',
        enabledTitle: 'å·²åç¨',
        enabledSubtitle: 'å¨é¸æå¨ãè¨­å®æªèå·¥ä½éæ®µä¸­ä½¿ç¨æ­¤å¾ç«¯',
        releaseChannelTitle: 'ç¼å¸ç®¡é',
        capabilitiesTitle: 'è½å',
        resumeSupportTitle: 'æ¢å¾©æ¯æ´',
        sessionModeSupportTitle: 'å·¥ä½éæ®µæ¨¡å¼æ¯æ´',
        runtimeModeSwitchingTitle: 'å·è¡ææ¨¡å¼åæ',
        localControlTitle: 'æ¬æ©æ§å¶',
        resumeSupportSupported: 'æ¯æ´',
        resumeSupportSupportedExperimental: 'æ¯æ´ï¼å¯¦é©ï¼',
        resumeSupportNotSupported: 'ä¸æ¯æ´',
        sessionModeNone: 'ç¡ ACP æ¨¡å¼',
        sessionModeAcpPolicyPresets: 'ACP ç­ç¥é è¨­',
        sessionModeAcpAgentModes: 'ACP ä»£çæ¨¡å¼',
        sessionModeDynamicPolicyModes: 'åæç­ç¥æ¨¡å¼',
        sessionModeDynamicAgentModes: 'åæä»£çæ¨¡å¼',
        sessionModeStaticAgentModes: 'éæä»£çæ¨¡å¼',
        runtimeSwitchNone: 'ç¡å·è¡æåæ',
        runtimeSwitchMetadataGating: 'ç±ä¸­ç¹¼è³æéæ§',
        runtimeSwitchAcpSetSessionMode: 'ACPï¼setSessionMode',
        runtimeSwitchSessionModeApi: 'å·¥ä½éæ®µæ¨¡å¼ API',
        runtimeSwitchProviderNative: 'ä¾æååç',
        modelsTitle: 'æ¨¡å',
        modelSelectionTitle: 'æ¨¡åé¸æ',
        freeformModelIdsTitle: 'èªè¨æ¨¡å ID',
        defaultModelTitle: 'é è¨­æ¨¡å',
        catalogModelListTitle: 'ç®éæ¨¡åæ¸å®',
        catalogModelListEmpty: 'æ²æå¯ç¨çç®éæ¨¡å',
        dynamicModelProbeTitle: 'åææ¨¡åæ¢æ¸¬',
        dynamicModelProbeAuto: 'èªå',
        dynamicModelProbeStaticOnly: 'åéæ',
        nonAcpApplyScopeTitle: 'é ACP æ¨¡åå¥ç¨ç¯å',
        nonAcpApplyScopeSpawnOnly: 'å¨å·¥ä½éæ®µéå§æå¥ç¨',
        nonAcpApplyScopeNextPrompt: 'å¨ä¸ä¸åè¨æ¯æå¥ç¨',
        acpApplyBehaviorTitle: 'ACP æ¨¡åå¥ç¨è¡çº',
        acpApplyBehaviorSetModel: 'å³æè¨­å®æ¨¡å',
        acpApplyBehaviorRestartSession: 'éæ°ååå·¥ä½éæ®µ',
        acpConfigOptionTitle: 'ACP æ¨¡åè¨­å®é¸é  ID',
        cliConnectionTitle: 'CLI èé£ç·',
        detectedCliTitle: 'åµæ¸¬å°ç CLI',
        installSetupTitle: 'å®è£ / è¨­å®',
        installInfoSeeSetupGuide: 'æ¥çè¨­å®æå',
        installInfoUseProviderCliInstaller: 'ä½¿ç¨ä¾æåç CLI å®è£å¨',
        setup: {
            selectionFooter: 'é¸æä¸åæå¤åä¾æåï¼ç¶å¾å¨æé¸æ©å¨ä¸éä¸å®æè¨­å®ã',
            startTitle: 'è¨­å®ä¾æå',
            startDescription: 'å°æé¸ä¾æåå å¥ä½åï¼ä¸¦ééå®ä¸çæ¨æºæµç¨å®æå®è£èç»å¥ã',
            queueTitle: 'ä¾æåè¨­å®ä½å',
            queueDescription: ({ provider }: { provider: string }) => `Finish ${provider}, then continue to the next provider in the queue.`,
            activeDescription: 'è¨­å®ä½åä¸­çç®åä¾æå',
            activeStatus: 'é²è¡ä¸­',
            completedStatus: 'å·²å®æ',
            skippedStatus: 'å·²ç¥é',
            skipAction: 'ç¥éæ­¤ä¾æå',
            completedTitle: 'ä¾æåè¨­å®å®æ',
            completedDescription: 'ä½ å·²å°éæé¸ä¾æåä½åçæ«ç«¯ã',
        },
        cliSourcePreference: {
            title: 'CLI ä¾æºåå¥½',
            subtitle: 'ç¶ç³»çµ± CLI è Happier ç®¡çå®è£åæå­å¨æï¼é¸æåªåä½¿ç¨åªä¸åã',
            options: {
                systemFirst: {
                    title: 'åªåç³»çµ±å®è£',
                    subtitle: 'åªåä½¿ç¨éå°æ©å¨ä¸å·²å®è£ç CLIã',
                },
                managedFirst: {
                    title: 'åªåç®¡çå®è£',
                    subtitle: 'åªåä½¿ç¨ Happier çºæ­¤æä¾èå®è£ç CLIã',
                },
            },
        },
        setupGuideUrlTitle: 'è¨­å®æå URL',
        authentication: {
            title: 'èªè­',
            footer: 'æª¢è¦æ¬æ© CLI çèªè­çæï¼ä¸¦å¨æ¯æ´æååç»å¥ã',
            terminalTitle: 'ä¾æåç»å¥çµç«¯æ©',
            logInTitle: 'ç»å¥',
            logInSubtitle: 'éåçµç«¯æ©ä¸¦å¨éå°æ©å¨ä¸å·è¡ä¾æåç»å¥æµç¨ã',
            reauthenticateTitle: 'éæ°èªè­',
            reauthenticateSubtitle: 'éåçµç«¯æ©ä¸¦å¨éå°æ©å¨ä¸æ´æ°ä¾æåç»å¥ã',
            deviceCodeTitle: "ä½¿ç¨è£ç½®ä»£ç¢¼",
            deviceCodeSubtitle: "å¨ç¡ä»é¢æé ç«¯æ©å¨ä¸ä½¿ç¨è£ç½®ä»£ç¢¼é²è¡èªè­ã",
            checkNowTitle: 'ç«å³æª¢æ¥',
            checkNowSubtitle: 'éæ°æ´çåµæ¸¬å°çæ¬æ©èªè­çæã',
            statusTitle: 'çæ',
            loggedInAsTitle: 'ç»å¥å¸³è',
            methodTitle: 'èªè­æ¹å¼',
            sourceTitle: 'æè­ä¾æº',
            reasonTitle: 'åé¡',
            lastCheckedTitle: 'ä¸æ¬¡æª¢æ¥',
            stateUnknown: 'æªç¥',
            stateLoggedIn: 'å·²ç»å¥',
            stateLoggedOut: 'å·²ç»åº',
            methods: {
                apiKeyEnv: 'API éé°ç°å¢è®æ¸',
                authTokenEnv: 'é©è­æ¬æç°å¢è®æ¸',
                credentialsFile: 'æè­æªæ¡',
                oauthCli: 'CLI OAuth ç»å¥',
                configFile: 'è¨­å®æª',
                gcloudAdc: 'Google Cloud æç¨ç¨å¼é è¨­æè­',
                unknown: 'æªç¥',
            },
            reasons: {
                missingCredentials: 'ç¼ºå°æè­',
                expired: 'æè­å·²éæ',
                cliMissing: 'æªå®è£ CLI',
                probeFailed: 'çææª¢æ¥å¤±æ',
                timeout: 'çææª¢æ¥é¾æ',
                unsupported: 'ä¸æ¯æ´æ¬æ©èªè­',
                interactiveBlocked: 'äºåå¼ç»å¥é­å°å°é',
                notConfigured: 'å°æªè¨­å®',
            },
            sources: {
                environment: 'ç°å¢',
                file: 'æªæ¡',
                command: 'æä»¤',
                mixed: 'æ··å',
            },
        },
        connectedServiceTitle: 'å·²é£çµæå',
        notFoundTitle: 'æ¾ä¸å°ä¾æå',
        notFoundSubtitle: 'æ­¤ä¾æåæ²æè¨­å®ç«é¢ã',
        noOptionsAvailable: 'æ²æå¯ç¨é¸é ',
        invalidNumber: 'ç¡ææ¸å­',
        invalidJson: 'ç¡æ JSON',
        plugins: {
            claude: {
                title: "Claude Code",
                responseLocationOptions: {
                    app_and_terminal: { title: "æç¨ç¨å¼åçµç«¯æ©", subtitle: "å¨ Happier æç¨ç¨å¼æ Claude Code çµç«¯æ©ä¸­åæã" },
                    app_only: { title: "æç¨ç¨å¼å§è«æ±", subtitle: "ä½¿ç¨ç¾æçæç¨ç¨å¼è«æ±æµç¨ãClaude ä»å¯è½å¨å¶çµç«¯æ©ä¸­æ¥ååæã" },
                    terminal_only: { title: "åçµç«¯æ©", subtitle: "å¨ Claude Code çµç«¯æ©ä¸­åæã" },
                },
                sections: {
                    claudeModelDiscovery: {
                        title: "æ¨¡åæ¢ç´¢",
                        footer: "æ§å¶ Happier æ¯å¦å Anthropic æ¥è©¢æé¸ Claude å¸³æ¶å¯ç¨çæ¨¡åã"
                    },
                    claudeUnifiedTerminal: {
                        title: "çµ±ä¸çµç«¯å·è¡éæ®µ",
                        footer: "åç¨å¾ï¼Happier æå°æç¤ºéå¥åä¸å Claude Code çµç«¯å·¥ä½éæ®µï¼èä¸æ¯ååç¨ç«ç Agent SDK runnerã"
                    },
                    claudeCodeExperiments: {
                        title: "Claude Code å¯¦é©åè½",
                        footer: "éäºè¨­å®åæé©ç¨æ¼ç± Happier ååç Claude æ¬æ©å·¥ä½éæ®µï¼çµç«¯ï¼èé ç«¯å·¥ä½éæ®µï¼Agent SDKï¼ã"
                    },
                    claudeIdleReclaim: {
                        title: "éç½®å·¥ä½éæ®µ",
                        footer: "ä¸ä¸åæç¤ºææ¢å¾©åä¸å Claude å·¥ä½éæ®µï¼å¯è½éè¦ç¨é·ä¸é»æéãè¨æ¶é«ä¸­ççæå°è¢«éæ¾ãèæ¯å·¥ä½ãæç¨å·¥ä½åæªæ¡æª¢æ¥é»æä½¿ç¨åºç¹¼çºå·è¡ãçµ±ä¸çµç«¯æ©å·¥ä½éæ®µæä¿æå·è¡ã"
                    },
                    claudeRemoteSdk: {
                        title: "ç¶å¸å·è¡éæ®µï¼Agent SDK å¾åï¼",
                        footer: "ç¶çµ±ä¸çµç«¯å·è¡éæ®µééæä¸å¯ç¨æï¼ä½¿ç¨ Agent SDK è·¯å¾ã"
                    }
                },
                fields: {
                    claudeDynamicModelProbeEnabled: {
                        title: "æ¢ç´¢å¯ç¨æ¨¡å",
                        subtitle: "åè¨± Happier ä½¿ç¨æé¸ Claude å¸³æ¶æ¥è©¢ Anthropicãééå¾å°ä½¿ç¨ Happier å§å»ºæ¨¡åç®éï¼ä¸ä¸æè®å Claude Code åçæè­ã"
                    },
                    claudeUnifiedTerminalEnabled: {
                        title: "ä½¿ç¨çµ±ä¸çµç«¯å·è¡éæ®µ",
                        subtitle: "ééçµç«¯å·¥ä½éæ®µé©å Claudeï¼è® UI èçµç«¯å±äº«åä¸æ¬¡ Claude Code å·è¡ã"
                    },
                    claudeUnifiedTerminalHost: {
                        title: "çµç«¯ä¸»æ©",
                        subtitle: "é¸æ Happier å¦ä½è¨ç®¡å±äº«ç Claude çµç«¯å·¥ä½éæ®µã",
                        options: {
                            auto: {
                                title: "èªå",
                                subtitle: "å¯ç¨æä½¿ç¨ tmuxï¼å¦åä½¿ç¨å§å»º zellijã"
                            },
                            tmux: {
                                title: "tmux",
                                subtitle: "ä½¿ç¨ç³»çµ± tmux å®è£ã"
                            },
                            zellij: {
                                title: "zellij",
                                subtitle: "ä½¿ç¨ Happier å§å»ºç zellij ä¸»æ©ã"
                            }
                        }
                    },
                    claudeUnifiedTerminalWorkspaceTrust: {
                        title: "å·¥ä½åä¿¡ä»»",
                        subtitle: "é¸æç¶ Claude è©¢åæ¯å¦ä¿¡ä»»å·¥ä½åæ Happier çåææ¹å¼ã",
                        options: {
                            ask_every_time: {
                                title: "æ¯æ¬¡è©¢å",
                                subtitle: "å¨å·¥ä½éæ®µä¸­é¡¯ç¤ºç¢ºåçå·¥ä½åä¿¡ä»»åé¡ã"
                            },
                            always_trust_happier_workspaces: {
                                title: "ä¸å¾ä¿¡ä»» Happier å·¥ä½å",
                                subtitle: "ä¿¡ä»» Happier éåçå·¥ä½åä¸­ç®åéæ°æ·åç Claude æç¤ºã"
                            },
                            always_reject_happier_workspaces: {
                                title: "ä¸å¾æçµ Happier å·¥ä½å",
                                subtitle: "æçµ Happier éåçå·¥ä½åä¸­ç®åéæ°æ·åç Claude æç¤ºã"
                            }
                        }
                    },
                    claudeUnifiedTerminalQuestionResponseLocation: {
                        title: "åç­åé¡",
                        subtitle: "é¸æå¨çµ±ä¸çµç«¯æ©å·¥ä½éæ®µä¸­åç­åé¡çä½ç½®ã"
                    },
                    claudeUnifiedTerminalPermissionResponseLocation: {
                        title: "æ ¸åæ¬éè«æ±",
                        subtitle: "é¸æå¨çµ±ä¸çµç«¯æ©å·¥ä½éæ®µä¸­æ ¸åæ¬éè«æ±çä½ç½®ã"
                    },
                    claudeUnifiedTerminalResumeChoice: {
                        title: "å¤§åæè©±æ¢å¾©",
                        subtitle: "é¸æç¶ Claude è©¢åå¦ä½æ¢å¾©å¤§åæè©±æ Happier çåææ¹å¼ã",
                        options: {
                            ask_every_time: {
                                title: "æ¯æ¬¡è©¢å",
                                subtitle: "æ¯ç¶ Claude è©¢åæï¼å¨æè©±ä¸­é¡¯ç¤ºä½¿ç¨èæä½ã"
                            },
                            resume_from_summary: {
                                title: "å¾æè¦æ¢å¾©",
                                subtitle: "ä½¿ç¨ Claude çæè¦ï¼è®å¤§åæè©±æ´å¿«æ¢å¾©ã"
                            },
                            resume_full_session: {
                                title: "æ¢å¾©å®æ´æè©±",
                                subtitle: "ç¶ Claude æä¾é¸ææï¼è¼å¥å®æ´çæè©±ä¸ä¸æã"
                            }
                        }
                    },
                    claudeCodeIncludeInNativeHistory: {
                        title: "å¨ Claude Code ä¸­é¡¯ç¤ºå·¥ä½éæ®µ",
                        subtitle: "å°æ°ç Claude å·¥ä½éæ®µæ¨è¨çº Happier ä¾æºï¼åæ¬ Agent SDK å·¥ä½éæ®µãééæä¿çå·è¡ç°å¢é è¨­å¼ã"
                    },
                    claudeCodeExperimentalAgentTeamsEnabled: {
                        title: "å¼·å¶åç¨ Agent Teams",
                        subtitle: "å¨ææç± Happier ååç Claude å·¥ä½éæ®µä¸­åç¨ Claude Code çå¯¦é©æ§ Agent Teamsï¼ä»£çç¾¤ï¼åè½ã"
                    },
                    claudeRemoteIdleReclaimEnabled: {
                        title: "éæ¾éç½®ç Claude ç¨åº",
                        subtitle: "å¨ä¸æ®µéç½®æéå¾éæ¾è¨æ¶é«ãé è¨­ééã"
                    },
                    claudeRemoteIdleReclaimTimeoutMinutes: {
                        title: "éç½®æéï¼åéï¼",
                        subtitle: "é¸æåç¨æ­¤é¸é å¾ï¼é ç«¯ Claude å·¥ä½éæ®µä¿æå°±ç·çæéã"
                    },
                    claudeRemoteAgentSdkEnabled: {
                        title: "ä½¿ç¨ Agent SDK å¾å",
                        subtitle: "ç¶çµ±ä¸çµç«¯å·è¡éæ®µééæï¼éé Agent SDK å·è¡ç± Happier æ§å¶ç Claude å·¥ä½éæ®µã"
                    },
                    claudeRemoteDebugEnabled: {
                        title: "é¤é¯æ¨¡å¼",
                        subtitle: "åç¨ Claude Code é¤é¯æ¥èªï¼ç­åæ¼ --debugï¼ã"
                    },
                    claudeRemoteVerboseEnabled: {
                        title: "è©³ç´°",
                        subtitle: "åç¨è©³ç´°æ¥èªï¼ç­åæ¼ --verboseï¼ã"
                    },
                    claudeRemoteDebugCategories: {
                        title: "é¤é¯é¡å¥",
                        subtitle: "å¯é¸çé¡å¥ç¯©é¸å¨ãçºç©ºæï¼Claude æè¼¸åºææé¤é¯é¡å¥ã",
                        options: {
                            api: {
                                title: "API",
                                subtitle: "HTTP/API è«æ±èåæã"
                            },
                            mcp: {
                                title: "MCP",
                                subtitle: "MCP ä¼ºæå¨é£ç·èå·¥å·æµéã"
                            },
                            hooks: {
                                title: "Hooks",
                                subtitle: "Hook çå½é±æèå½ä»¤å·è¡ã"
                            },
                            file: {
                                title: "æªæ¡",
                                subtitle: "æªæ¡ç³»çµ±æä½èæªæ¡è¼å©éè¼¯ã"
                            },
                            '1p': {
                                title: "1p",
                                subtitle: "ç¬¬ä¸æ¹å§é¨é¡å¥ã"
                            }
                        }
                    },
                    claudeRemoteSettingSourcesV2: {
                        title: "è¨­å®ä¾æº",
                        subtitle: "æ§å¶è¦è¼å¥åªäº Claude è¨­å®ã",
                        options: {
                            user: {
                                title: "ä½¿ç¨è",
                                subtitle: "è¼å¥ Claude çä½¿ç¨èå¨åè¨­å®ã"
                            },
                            project: {
                                title: "å°æ¡",
                                subtitle: "è¼å¥å²å­åº«è¨­å®ï¼åå« CLAUDE.mdï¼ã"
                            },
                            local: {
                                title: "æ¬æ©",
                                subtitle: "è¼å¥åéæ¬æ©çè¦å¯«è¨­å®ã"
                            }
                        }
                    },
                    claudeLocalPermissionBridgeEnabled: {
                        title: "å¯¦é©æ§ï¼æ¬æ©æ¬éæ©æ¥",
                        subtitle: "å°å³çµ±æ¬æ© Claude å·¥ä½éæ®µçæ¬éè«æ±è½éå° Happierãçµ±ä¸çµç«¯æ©å·¥ä½éæ®µä½¿ç¨ä¸æ¹çåæé¸é ã"
                    },
                    claudeLocalPermissionBridgeWaitIndefinitely: {
                        title: "ä¿æè«æ±éåç´å°åæ",
                        subtitle: "åç¨å¾ï¼Happier ææçºä¿ç Claude æ¬æ©æ¬éè«æ±çºå¾èççæï¼ç´å°ä½ å¨ä»é¢ä¸­æ ¸åææçµã"
                    },
                    claudeLocalPermissionBridgeTimeoutSeconds: {
                        title: "å¯é¸çæ¬éé¾æï¼ç§ï¼",
                        subtitle: "åå¨ééç¡éç­å¾æä½¿ç¨ãè¶éæ­¤æéå¾ï¼Happier æåéå° Claude ççµç«¯æç¤ºã"
                    },
                    claudeRemoteEnableFileCheckpointing: {
                        title: "æªæ¡æª¢æ¥é» + /rewind",
                        subtitle: "åç¨æªæ¡æª¢æ¥é»è /rewindï¼åéæªæ¡ï¼ä¸æåéå°è©±ï¼ãä½¿ç¨ /checkpoints ååºï¼ä½¿ç¨ /rewind --confirm å¥ç¨ï¼é¡å¤è² æè¼é«ï¼ã"
                    },
                    claudeRemoteMaxThinkingTokens: {
                        title: "æå¤§æèæ¬ææ¸",
                        subtitle: "éå¶ Claude çå§é¨æèé ç®ï¼null = é è¨­ï¼ã"
                    },
                    claudeRemoteDisableTodos: {
                        title: "åç¨ TODO",
                        subtitle: "é²æ­¢ Claude å¨é ç«¯æ¨¡å¼ä¸­å»ºç« TODO é ç®ã"
                    },
                    claudeRemoteStrictMcpServerConfig: {
                        title: "å´æ ¼ç MCP ä¼ºæå¨è¨­å®",
                        subtitle: "è¥ä»»ä½ MCP ä¼ºæå¨è¨­å®ç¡æåå¤±æã"
                    },
                    claudeRemoteAdvancedOptionsJson: {
                        title: "é²éé¸é ï¼JSONï¼",
                        subtitle: "æä¾çµ¦é²éä½¿ç¨èç Agent SDK è¦å¯«è¨­å®ï¼æ¼ç¨æ¶ç«¯é©è­ï¼ã"
                    }
                }
            },
            opencode: {
                title: "OpenCode",
                sections: {
                    cliGeneration: {
                        title: "OpenCode çæ¬",
                        footer: "èªåæ¨¡å¼åªåä½¿ç¨ opencodeï¼ç¡æ³ä½¿ç¨ææ¹ç¨ opencode2ï¼ä¸¦å¨ååå¾åµæ¸¬ä¼ºæå¨ APIãç©©å®çä¸å¾é¸æ opencodeï¼ä½ä»æåµæ¸¬ V1 æ V2ãV2 åªåä½¿ç¨ opencode2ï¼å¦åä»¥å·²é¸æ V2 çæ¹å¼ä½¿ç¨ opencodeãHappier MCP å·¥å·å¯éé V2 ç ACP æ¨¡å¼ä½¿ç¨ï¼å¶ä¼ºæå¨ API æ«ä¸æ¯æ´åæ MCP è¨»åã"
                    },
                    backendMode: {
                        title: "å¾ç«¯æ¨¡å¼",
                        footer: "ä¼ºæå¨æ¨¡å¼å¯è§£éæåèåçååãACP æ¨¡å¼æ¯èçå¾åæ¹æ¡ã"
                    },
                    server: {
                        title: "ä¼ºæå¨é£ç·",
                        footer: "çç©ºå³å¯ä½¿ç¨ Happier ç®¡çç OpenCode ä¼ºæå¨çå½é±æãè¨­å®çµå° http(s) URL ä»¥é£ç·å°ç¾æç OpenCode ä¼ºæå¨ã"
                    }
                },
                fields: {
                    opencodeCliGeneration: {
                        title: "CLI çæ¬",
                        subtitle: "é¸æ Happier è¦ååçå·²å®è£ OpenCode æä»¤ã",
                        options: {
                            auto: { title: "èªåï¼å»ºè­°ï¼", subtitle: "åªåä½¿ç¨ opencodeï¼ç¡æ³ä½¿ç¨ææ¹ç¨ opencode2ã" },
                            stable: { title: "ç©©å®ç", subtitle: "ä¸å¾åå opencodeï¼ä¸¦å¨ååå¾åµæ¸¬ä¼ºæå¨ APIã" },
                            v2: { title: "V2", subtitle: "åªåä½¿ç¨ opencode2ï¼å¦åä»¥å·²é¸æ V2 çæ¹å¼åå opencodeã" }
                        }
                    },
                    opencodeBackendMode: {
                        title: "OpenCode å¾ç«¯æ¨¡å¼",
                        subtitle: "é¸ææ´åå¾ç«¯ã",
                        options: {
                            server: {
                                title: "ä¼ºæå¨ï¼å»ºè­°ï¼",
                                subtitle: "ä½¿ç¨ OpenCode ä¼ºæå¨ APIï¼ä»¥ç²å¾æ´å®æ´çåè½èæ´é«å¯é æ§ã"
                            },
                            acp: {
                                title: "ACPï¼èçï¼",
                                subtitle: "éé ACP è·¯ç± OpenCodeï¼åè½è¼å°ã"
                            }
                        }
                    },
                    opencodeServerBaseUrl: {
                        title: "ç¾æ OpenCode ä¼ºæå¨ URL",
                        subtitle: "ä½¿ç¨èèªç®¡ OpenCode ä¼ºæå¨çå¯é¸è¦å¯«ä½åã"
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
                        title: "Cursor å½ä»¤å",
                        footer: "ç¶èªååµæ¸¬ä¸è¶³æï¼ä½¿ç¨æå®ç Cursor äºé²ä½æªãHappier åªåä½¿ç¨ cursor-agentï¼ä¸¦å¯å¨åç¨æåéå° agentã"
                    }
                },
                fields: {
                    cursorBinaryPath: {
                        title: "Cursor äºé²ä½è·¯å¾",
                        subtitle: "å¯é¸ç cursor-agent æ agent çµå°è·¯å¾ã"
                    },
                    cursorApiEndpoint: {
                        title: "Cursor API ç«¯é»",
                        subtitle: "å¯é¸ç Cursor Agent API ç«¯é»è¦å¯«ã"
                    },
                    cursorAgentFallbackEnabled: {
                        title: "åè¨± agent åé",
                        subtitle: "ç¶ cursor-agent ç¡æ³ä½¿ç¨æä½¿ç¨ agent å½ä»¤ã"
                    }
                }
            },
            customAcp: {
                title: "èªè¨ ACP"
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
                title: 'Codex',
                sections: {
                    backendMode: {
                        title: 'è·¯ç±æ¨¡å¼',
                        footer: 'é¸æ Codex çè·¯ç±æ¹å¼ãApp Server æ¯å»ºè­°çé è¨­é¸é ãæ¬æ©/é ç«¯åæèæ¢å¾©å¯æ­é App Server ä½¿ç¨ï¼ACP ä»å¯ä½çºèçåæ´ã',
                    },
                    installOverrides: {
                        title: 'å®è£ä¾æºè¦å¯«',
                        footer: 'å¯é¸ãçç©ºä»¥ä½¿ç¨é è¨­å®è£ä¾æºã',
                    },
                },
                fields: {
                    codexReasoningSummaries: {
                        title: "æ¨çæè¦",
                        footer: "æ§å¶ Codex æ¯å¦ç¢çæè¦ï¼èå°è©±ä¸­çé¡¯ç¤ºæ¹å¼ç¡éãå¨ååææ¢å¾©å·¥ä½éæ®µæçæãå¯ç¨æ§åæ±ºæ¼æ¨¡åã",
                        generation: "ç¢ç",
                        options: {
                            default: "ä½¿ç¨ Codex è¨­å®ææ¨¡åé è¨­å¼ã",
                            enabled: "å¨æ¨¡åæ¯æ´æè«æ±æè¦ã",
                            disabled: "ä¸ç¢çæ¨çæè¦ã",
                        },
                    },
                    codexBackendMode: {
                        title: 'Codex è·¯ç±æ¨¡å¼',
                        subtitle: 'é¸æ App ServerãACP æ MCPã',
                        options: {
                            appServer: {
                                title: 'æç¨ç¨å¼ä¼ºæå¨',
                                subtitle: 'å»ºè­°ä½¿ç¨çå®æ¹ Codex app-server æ¨¡å¼',
                            },
                            acp: {
                                title: 'ACP',
                                subtitle: 'éé ACP è·¯ç± Codexï¼codex-acpï¼',
                            },
                            mcp: {
                                title: 'MCP',
                                subtitle: 'é è¨­ Codex MCP æ¨¡å¼',
                            },
                        },
                    },
                },
            },
        },
    },

    workspaceCockpit: {
        openCockpit: 'éåé§é§è',
        openClassicView: 'éåå³çµ±æª¢è¦',
        tabs: 'åé ',
        previousSession: 'ä¸ä¸åå·¥ä½éæ®µ',
        nextSession: 'ä¸ä¸åå·¥ä½éæ®µ',
        sessionPosition: ({ position, total }: { position: number; total: number }) => 'ç¬¬ ' + position + ' åï¼å± ' + total + ' å',
        switchedToSession: ({ name, position, total }: { name: string; position: number; total: number }) => 'å·²åæè³ ' + name + 'ï¼ç¬¬ ' + position + ' åï¼å± ' + total + ' å',
    },

    settingsAppearance: {
      tabBarAppearance: {
        sideRailTitle: "å¨å´éæ¬é¡¯ç¤ºåé ",
        sideRailSubtitle: "ééå¾å³å¯ä½¿ç¨ Happier çåé åèæ»åæå¢ã",
        title: 'æ¨ç±¤å',
        footer: 'èªè¨åºé¨æ¨ç±¤åã',
        showLabels: 'é¡¯ç¤ºæ¨ç±¤åæå­',
        size: 'æ¨ç±¤åå¤§å°',
        sizeCompact: 'ç·æ¹',
        sizeRegular: 'æ¨æº',
        sizeLarge: 'å¤§',
      },
      glass: {
        title: 'ç»çè¡¨é¢',
        footer: 'çºæµ®åçç»çè¡¨é¢ï¼æ¨ç±¤åãè·³è³åºé¨æéç­ï¼ä½¿ç¨åéææ¨¡ç³æè³ªã',
        enable: 'ç»çæ¨¡ç³',
        intensity: 'æ¨¡ç³å¼·åº¦',
        intensityLight: 'è¼',
        intensityRegular: 'æ¨æº',
        intensityStrong: 'å¼·',
        composer: 'ç»çè¼¸å¥æ¬',
        composerHint: 'èæ¨ç±¤åä¿æä¸è´ â çºè¨æ¯è¼¸å¥æ¬ä½¿ç¨å¶è¡¨é¢é¡è²ä¸¦æå°é°å½±ã',
      },
        tabBarBadges: {
            title: 'æ¨ç±¤åå¾½ç« ',
            footer: 'é¸æè¦å¨åºé¨æ¨ç±¤åä¸é¡¯ç¤ºåªäºå¾½ç« ã',
            gitTitle: 'Git æ¨ç±¤å¾½ç« ',
            gitChangedFiles: 'è®æ´çæªæ¡',
            gitDiffLines: 'æ°å¢èåªé¤çè¡',
            gitOff: 'éé',
        },
        ...settingsAppearanceTranslationExtension,
        // Appearance settings screen
        theme: 'ç®åä¸»é¡',
        themeDescription: 'é¸ææ¨åæ­¡çéè²æ¹æ¡',
        themeOptions: {
            adaptive: 'èªé©æ',
            light: 'æ·ºè²',
            dark: 'æ·±è²',
        },
        themeDescriptions: {
            adaptive: 'è·é¨ç³»çµ±è¨­å®',
            light: 'å§çµä½¿ç¨æ·ºè²ä¸»é¡',
            dark: 'å§çµä½¿ç¨æ·±è²ä¸»é¡',
        },
        display: 'é¡¯ç¤º',
        displayDescription: 'æ§å¶çé¢éç½®åéè·',
        contentWidth: 'å§å®¹å¯¬åº¦',
        contentWidthDescription: 'é¸æä¸»å§å®¹å¯æ´å±å°çæå¤§å¯¬åº¦',
        contentWidthOptions: {
            compact: 'ç·æ¹',
            compactDescription: 'å°ä¸»å§å®¹éå¶å¨ 850 px',
            medium: 'ä¸­ç­',
            mediumDescription: 'åè¨±ä¸»å§å®¹æ´å±å° 960 px',
            full: 'å¨å¯¬',
            fullDescription: 'ä½¿ç¨å¯ç¨è¦çªå¯¬åº¦',
        },
        feedback: "åé¥",
        haptics: "è§¸è¦ºåé¥",
        hapticsDescription: "å¨æ­¤è£ç½®ä¸çºæä½åéæ°æåºæä¾è§¸è¦ºåé¥ã",
        backdropBlur: 'èæ¯æ¨¡ç³',
        backdropBlurDescription: 'å¨å½çªèé¸å®å¾æ¹ä½¿ç¨èæ¯æ¨¡ç³ãééå¾å¯æåçè¦½å¨æè½ã',
        multiPanePanels: 'å³å´é¢æ¿',
        multiPanePanelsDescription: 'é¡¯ç¤ºå¯èª¿æ´å¤§å°çå³å´æªæ¡/çæ¬æ§å¶é¢æ¿ï¼Web/å¹³æ¿ï¼',
        sessionsRightPaneDefaultOpen: 'å¨å·¥ä½éæ®µä¸­ä¸å¾é¡¯ç¤ºå³å´éæ¬',
        sessionsRightPaneDefaultOpenDescription: 'é²å¥å·¥ä½éæ®µæèªåéåå³å´éæ¬ï¼Web/å¹³æ¿ï¼',
        detailsPaneTabsBehavior: 'ç·¨è¼¯å¨åé ',
        detailsPaneTabsBehaviorDescription: 'é¸æç·¨è¼¯å¨é¢æ¿ä¸­çæªæ¡åé è¡çº',
        detailsPaneTabsBehaviorOptions: {
            preview: 'é è¦½åé ',
            persistent: 'åºå®åé ',
        },
        inlineToolCalls: 'å§åµå·¥å·å¼å«',
        inlineToolCallsDescription: 'å¨èå¤©è¨æ¯ä¸­ç´æ¥é¡¯ç¤ºå·¥å·å¼å«',
        expandTodoLists: 'å±éå¾è¾¦æ¸å®',
        expandTodoListsDescription: 'é¡¯ç¤ºææå¾è¾¦äºé èä¸ååæ¯è®æ´',
        showLineNumbersInDiffs: 'å¨å·®ç°ä¸­é¡¯ç¤ºè¡è',
        showLineNumbersInDiffsDescription: 'å¨ç¨å¼ç¢¼å·®ç°ä¸­é¡¯ç¤ºè¡è',
        showLineNumbersInToolViews: 'å¨å·¥å·æª¢è¦ä¸­é¡¯ç¤ºè¡è',
        showLineNumbersInToolViewsDescription: 'å¨å·¥å·æª¢è¦å·®ç°ä¸­é¡¯ç¤ºè¡è',
        chatCodeBlocks: {
            title: 'èå¤©ç¨å¼ç¢¼åå¡',
            showWrapControls: 'é¡¯ç¤ºæè¡éé',
            showWrapControlsDescription: 'å¨æ¯åèå¤©ç¨å¼ç¢¼åå¡ä¸é¡¯ç¤ºèªåæè¡éé',
            wrapByDefault: 'é è¨­èªåæè¡',
            wrapByDefaultDescription: 'èªåæè¡èå¤©ç¨å¼ç¢¼åå¡ä¸­çé·è¡ï¼é¤éåå¥æ´æ¹è©²åå¡çè¨­å®',
        },
        wrapLinesInDiffs: 'å¨ç¨å¼ç¢¼æª¢è¦ä¸­èªåæè¡',
        wrapLinesInDiffsDescription: 'å¨ç¨å¼ç¢¼é è¦½åç·¨è¼¯å¨ä¸­èªåæè¡é¡¯ç¤ºé·è¡ï¼èä¸æ¯æ°´å¹³æ²å',
        alwaysShowContextSize: 'å§çµé¡¯ç¤ºä¸ä¸æå¤§å°',
        alwaysShowContextSizeDescription: 'å³ä½¿æªæ¥è¿éå¶æä¹é¡¯ç¤ºä¸ä¸æä½¿ç¨ææ³',
        loadingIndicator: "è¼å¥æç¤ºå¨",
        loadingIndicatorStyle: "æ¨£å¼",
        loadingIndicatorDescription: "å·¥ä½é²è¡ææç¤ºå¨çæ¨£å­",
        loadingIndicatorFooter: "éåãæ¸å°åæææãå¾ï¼åé»æ¨£å¼ä¿æéæ­¢ä¸¦è¼æå°æ·¡å¥æ·¡åºï¼ç¶å¸åç°ååæ­¢æè½ã",
        loadingIndicatorOptions: {
            wave: "æ³¢æµª",
            handwritten: "æå¯«",
            buildAndRelease: "å»ºæ§èéæ¾",
            relay: "æ¥å",
            twinStems: "éè",
            slowBreath: "ç·©æ¢å¼å¸",
            starfield: "æç©º",
            sweep: "ææ ",
            radar: "é·é",
            ripple: "æ¼£æ¼ª",
            aurora: "æ¥µå",
            hWave: "H Â· æ³¢æµª",
            hHandwritten: "H Â· æå¯«",
            hBuildAndRelease: "H Â· å»ºæ§èéæ¾",
            hRelay: "H Â· æ¥å",
            hTwinStems: "H Â· éè",
            hSlowBreath: "H Â· ç·©æ¢å¼å¸",
            hStarfield: "H Â· æç©º",
            hSweep: "H Â· ææ ",
            hRadar: "H Â· é·é",
            hRipple: "H Â· æ¼£æ¼ª",
            hAurora: "H Â· æ¥µå",
            classicRing: "ç¶å¸åç°",
        },
        loadingIndicatorSpeed: "éåº¦",
        loadingIndicatorSpeedDescription: "åé»å¨åé»éç§»åçå¿«æ¢",
        loadingIndicatorSpeedOptions: {
            slow: "æ¢",
            normal: "æ­£å¸¸",
            fast: "å¿«",
        },
        loadingIndicatorPause: "åé ",
        loadingIndicatorPauseDescription: "æ¯è¼ªå¾ªç°ååé»åæ­çæé·",
        loadingIndicatorPauseOptions: {
            none: "ç¡",
            short: "ç­",
            long: "é·",
        },
        loadingIndicatorPauseUnavailable: "æ­¤æ¨£å¼é£çºå¾ªç°ï¼ä¸æåé ã",
        loadingIndicatorSpeedUnavailable: "ç¶å¸åç°ä»¥åºå®çç¯å¥è½åã",
        avatarStyle: 'é ­åé¢¨æ ¼',
        avatarStyleDescription: 'é¸æå·¥ä½éæ®µé ­åå¤è§',
        avatarOptions: {
            pixelated: 'åç´ å',
            gradient: 'æ¼¸å±¤',
            brutalist: 'ç²ç·é¢¨æ ¼',
            meshGradient: 'ç¶²æ ¼æ¼¸å±¤',
            meshGradientOrganic: 'ç¶²æ ¼æ¼¸å±¤ï¼ææ©',
            meshGradientRows: 'ç¶²æ ¼æ¼¸å±¤ï¼å',
            meshGradientColumns: 'ç¶²æ ¼æ¼¸å±¤ï¼æ¬',
            meshGradientDiagonal: 'ç¶²æ ¼æ¼¸å±¤ï¼å°è§ç·',
            meshGradientOval: 'ç¶²æ ¼æ¼¸å±¤ï¼æ©¢å',
            meshGradientWaves: 'ç¶²æ ¼æ¼¸å±¤ï¼æ³¢ç´',
            meshGradientSoftNoise: 'ç¶²æ ¼æ¼¸å±¤ï¼æåéè¨',
            photoGradient: 'å±¤çæ¼¸å±¤',
            photoGradientRows: 'å±¤çæ¼¸å±¤ï¼å',
            photoGradientColumns: 'å±¤çæ¼¸å±¤ï¼æ¬',
            photoGradientDiagonal: 'å±¤çæ¼¸å±¤ï¼å°è§ç·',
            photoGradientWaves: 'å±¤çæ¼¸å±¤ï¼æ³¢ç´',
            photoGradientOval: 'å±¤çæ¼¸å±¤ï¼æ©¢å',
            photoGradientValueNoise: 'å±¤çæ¼¸å±¤ï¼æåéè¨',
            photoGradientVoronoi: 'å±¤çæ¼¸å±¤ï¼å®å',
            photoGradientMeshGrid: 'å±¤çæ¼¸å±¤ï¼ç¶²æ ¼',
        },
        showFlavorIcons: 'é¡¯ç¤º AI æä¾èåç¤º',
        showFlavorIconsDescription: 'å¨å·¥ä½éæ®µé ­åä¸é¡¯ç¤º AI æä¾èåç¤º',
        compactSessionView: 'ç·æ¹å·¥ä½éæ®µæª¢è¦',
        compactSessionViewDescription: 'ä»¥æ´ç·æ¹ççé¢éç½®é¡¯ç¤ºæ´»èºå·¥ä½éæ®µ',
        compactSessionViewMinimal: 'æ¥µç°¡ç·æ¹æª¢è¦',
        compactSessionViewMinimalDescription: 'ä½¿ç¨æçªçå·¥ä½éæ®µåçé¢',
        text: 'æå­',
        textDescription: 'èª¿æ´æç¨ç¨å¼å§æå­å¤§å°',
        textSize: 'æå­å¤§å°',
        textSizeDescription: 'è®æå­æ´å¤§ææ´å°',
        textSizeOptions: {
            xxsmall: 'è¶ç¹å°',
            xsmall: 'ç¹å°',
            small: 'å°',
            default: 'é è¨­',
            large: 'å¤§',
            xlarge: 'ç¹å¤§',
            xxlarge: 'è¶ç¹å¤§',
        },
        itemDensity: 'é ç®å¯åº¦',
        itemDensityDescription: 'é¸ææ´åæç¨ç¨å¼ä¸­æ¸å®åèè¨­å®é ç®çé¡¯ç¤ºå¤§å°',
        itemDensityOptions: {
            comfortable: 'é è¨­',
            comfortableDescription: 'ä½¿ç¨æ¨æºåé«èéè·',
            cozy: 'ä¸­ç­',
            cozyDescription: 'å¨ä¸åæå°ç·æ¹çé¢çææ³ä¸ï¼ä½¿ç¨ç¨å¾®æ´ç·å¯çåéè·',
            compact: 'ç·æ¹',
            compactDescription: 'ä½¿ç¨æ´ç·å¯çéè·ï¼å¨ç«é¢ä¸é¡¯ç¤ºæ´å¤å',
        },
    },

    settingsChannelBridges: {
        unsupported: 'æ­¤ç°å¢ä¸æ¯æ´é »éæ©æ¥ã',
        enableInFeatures: 'åç¨é »éæ©æ¥',
        enableInFeaturesSubtitle: 'é »éæ©æ¥çºå¯¦é©åè½ï¼é è¨­ééã',
        description: 'é »éæ©æ¥å¯å°å¤é¨èå¤©ï¼Telegramï¼éå å°å·¥ä½éæ®µï¼ä¸¦å°è¨æ¯è½ç¼çµ¦ä»£çã',
        telegramTitle: 'Telegram',
        telegramFooter: 'è«éé CLI è¨­å® Telegramï¼ç¶å¾å¨ Telegram ä¸­ä½¿ç¨ /sessionsã/attachã/detachã/help ç®¡çç¶å®ã',
    },

    settingsFeatures: {
        // Features settings screen
        experiments: 'å¯¦é©åè½',
        experimentsDescription: 'åç¨ä»å¨éç¼ä¸­çå¯¦é©åè½ãéäºåè½å¯è½ä¸ç©©å®ææå¨æ²æéç¥çææ³ä¸æ¹è®ã',
        experimentalFeatures: 'å¯¦é©åè½',
        experimentalFeaturesEnabled: 'å¯¦é©åè½å·²åç¨',
        experimentalFeaturesDisabled: 'åä½¿ç¨ç©©å®åè½',
        voice: 'èªé³',
        voiceSubtitle: 'åç¨èªé³åè½',
        expVoiceAgent: 'èªé³ä»£ç',
        expVoiceAgentSubtitle: 'åç¨ç±å®è­·ç¨åºæ¯æ´çèªé³ä»£çä»é¢ï¼éè¦å·è¡éè¡ï¼',
        expConnectedServices: 'å·²é£çµçæå',
        expConnectedServicesSubtitle: 'åç¨å·²é£çµæåè¨­å®èå·¥ä½éæ®µç¶å®',
        expConnectedServicesQuotas: 'å·²é£çµæåéé¡',
        expConnectedServicesQuotasSubtitle: 'é¡¯ç¤ºå·²é£çµæåçéé¡å¾½ç« èç¨éåè¡¨',
        expChannelBridges: 'é »éæ©æ¥',
        expChannelBridgesSubtitle: 'å° Telegram ç­èå¤©é »éé£æ¥å° Happier å·¥ä½éæ®µï¼å¯¦é©æ§ï¼',
        expMemorySearch: 'è¨æ¶æå°',
        expMemorySearchSubtitle: 'åç¨æ¬æ©è¨æ¶æå°é é¢èè¨­å®',
        expSessionsDirect: 'ç´æ¥å·¥ä½éæ®µ',
        expSessionsDirectSubtitle: 'å¨å´éæ¬ååºä¸¦éåç±ä¾æåæ¯æ´çç´æ¥å·¥ä½éæ®µ',
        expSessionsFolders: 'å·¥ä½éæ®µè³æå¤¾',
        expSessionsFoldersSubtitle: 'ä½¿ç¨å·¥ä½åè³æå¤¾æ´ç Happier å´éæ¬å·¥ä½éæ®µ',
        expPetsCompanion: 'å¯µç©',
        expPetsCompanionSubtitle: 'åç¨ Blink å¤¥ä¼´ä»é¢èæ¬æ©å¯µç©é¸æ',
        expScmOperations: 'çæ¬æ§å¶æä½',
        expScmOperationsSubtitle: 'åç¨å¯¦é©æ§ççæ¬æ§å¶å¯«å¥æä½ï¼stage/commit/push/pullï¼',
        expFilesReviewComments: 'æªæ¡å¯©æ¥è¨»è§£',
        expFilesReviewCommentsSubtitle: 'å¨æªæ¡èå·®ç°æª¢è¦æ°å¢éè¡å¯©æ¥è¨»è§£ï¼ä¸¦ä»¥çµæ§åè¨æ¯éåº',
        expFilesDiffSyntaxHighlighting: 'å·®ç°èªæ³éç®æç¤º',
        expFilesDiffSyntaxHighlightingSubtitle: 'å¨å·®ç°èç¨å¼ç¢¼æª¢è¦åç¨èªæ³éç®æç¤ºï¼ææ§è½éå¶ï¼',
        expFilesAdvancedSyntaxHighlighting: 'é²éèªæ³éç®æç¤º',
        expFilesAdvancedSyntaxHighlightingSubtitle: 'ä½¿ç¨æ´éãæ´é«ä¿ççèªæ³éç®æç¤ºï¼å Webï¼å¯è½è¼æ¢ï¼',
        expFilesEditor: 'å§åµæªæ¡ç·¨è¼¯å¨',
        expFilesEditorSubtitle: 'åè¨±ç´æ¥å¨æªæ¡çè¦½å¨ç·¨è¼¯æªæ¡ï¼Web/æ¡é¢ä½¿ç¨ Monacoï¼åçä½¿ç¨ CodeMirrorï¼',
        expMarkdownRichEditor: 'è±å¯ Markdown ç·¨è¼¯å¨',
        expMarkdownRichEditorSubtitle: 'å¨æªæ¡ç·¨è¼¯å¨ä¸­çº Markdown æªæ¡åç¨è±å¯ (WYSIWYG) ç·¨è¼¯å¨ï¼å¿è¦æåéå°åå§æå­',
        expEmbeddedTerminal: 'å§åµçµç«¯',
        expEmbeddedTerminalSubtitle: 'å¨å·¥ä½éæ®µä¸­éåçå¯¦çµç«¯ã',
        expZen: 'Zen æ¨¡å¼',
        webFeatures: 'Web åè½',
        webFeaturesDescription: 'åå¨æç¨ç¨å¼ç Web çæ¬ä¸­å¯ç¨çåè½ã',
        enterToSend: 'Enter éµå³é',
        enterToSendEnabled: 'æ Enter å³éï¼Shift+Enter æè¡ï¼',
        enterToSendDisabled: 'Enter éµæå¥æè¡',
        historyScope: 'è¨æ¯æ­·å²',
        historyScopePerSession: 'åå¨æ­¤å·¥ä½éæ®µå¾ªç°æ­·å²',
        historyScopeGlobal: 'å¨ææå·¥ä½éæ®µå¾ªç°æ­·å²',
        historyScopeModalTitle: 'è¨æ¯æ­·å²',
        historyScopeModalMessage: 'é¸ææ¹åéµä¸/ä¸æ¯åå¨æ­¤å·¥ä½éæ®µéåºçè¨æ¯éå¾ªç°ï¼æå¨ææå·¥ä½éæ®µéå¾ªç°ã',
        historyScopePerSessionOption: 'æå·¥ä½éæ®µ',
        historyScopeGlobalOption: 'å¨å',
          commandPalette: 'å½ä»¤é¢æ¿',
          commandPaletteEnabled: 'ä½¿ç¨å¿«æ·éµéå',
          commandPaletteDisabled: 'å¿«éå½ä»¤å­åå·²åç¨',
          hideInactiveSessions: 'é±èéæ´»èºå·¥ä½éæ®µ',
          hideInactiveSessionsSubtitle: 'åå¨æ¸å®ä¸­é¡¯ç¤ºæ´»èºçèå¤©',
          hiddenInactiveSessionsEmptyStateTitle: 'ç®åæ²ææ´»èºå·¥ä½éæ®µ',
          hiddenInactiveSessionsEmptyStateSubtitle: 'éæ´»èºå·¥ä½éæ®µå·²å¨æ­¤æ¸å®ä¸­é±è',
          hiddenInactiveSessionsSectionTitle: 'éæ´»èºå·¥ä½éæ®µ',
          hiddenInactiveSessionsSectionSubtitle: 'å®åå¨ä¸»æ¸å®ä¸­è¢«é±èï¼å çºé£è£¡åªé¡¯ç¤ºæ´»èºèå¤©',
        sessionListGroupGitWorktrees: "ä¾å²å­åº«åçµ Git å·¥ä½æ¨¹",
        sessionListGroupGitWorktreesSubtitle: "å°åä¸å²å­åº«çå·¥ä½éæ®µæ¾å¨ä¸èµ·ãééå¾ä¾ç®éåçµã",
        sessionListActiveGrouping: 'æ´»èºå·¥ä½éæ®µåçµ',
        sessionListActiveGroupingSubtitle: 'é¸æå´éæ¬ä¸­æ´»èºå·¥ä½éæ®µçåçµæ¹å¼',
        sessionListInactiveGrouping: 'éæ´»èºå·¥ä½éæ®µåçµ',
        sessionListInactiveGroupingSubtitle: 'é¸æå´éæ¬ä¸­éæ´»èºå·¥ä½éæ®µçåçµæ¹å¼',
        sessionListGrouping: {
            projectTitle: 'å°æ¡',
            projectSubtitle: 'ææ©å¨ + è·¯å¾åçµå·¥ä½éæ®µ',
            dateTitle: 'æ¥æ',
            dateSubtitle: 'ææè¿æ´»åæ¥æåçµå·¥ä½éæ®µ',
        },
        enhancedSessionWizard: 'å¢å¼·å·¥ä½éæ®µç²¾é',
        enhancedSessionWizardEnabled: 'è¨­å®æªåªåçå·¥ä½éæ®µååå¨å·²åç¨',
        enhancedSessionWizardDisabled: 'ä½¿ç¨æ¨æºå·¥ä½éæ®µååå¨',
    },

    zen: {
        title: 'Zen æ¨¡å¼',
    },

    errors: {
        quotaRefreshFailed: "ç¡æ³éæ°æ´çç¨éãè«åè©¦ä¸æ¬¡ã",
        quotaRefreshRetryAt: ({ time }: { time: string }) => `ç¡æ³éæ°æ´çç¨éãè«å¨ ${time} å¾éè©¦ã`,
        machineRpcDecryptionFailed: "ç¡æ³è§£å¯æ­¤æ©å¨çè³æãè«ä½¿ç¨ç¸ç¬¦çå¸³æ¶éé°ç»å¥å¾åè©¦ã",
        machineRpcContextUnavailable: "æ­¤æ©å¨çé£ç·ç¡æ³ä½¿ç¨ãè«éæ°æ´çæ©å¨æ¸å®å¾åè©¦ã",
        networkError: 'ç¼çç¶²è·¯é¯èª¤',
        serverError: 'ç¼çä¼ºæå¨é¯èª¤',
        unknownError: 'ç¼çæªç¥é¯èª¤',
        connectionTimeout: 'é£ç·é¾æ',
        authenticationFailed: 'é©è­å¤±æ',
        permissionDenied: 'æ¬éè¢«æçµ',
        permissionDeniedReadOnlyMode: 'è¢«å¯è®æ¨¡å¼æçµï¼å¯«å¥æä½è¢«æçµï¼ã',
        permissionCanceled: 'æ¬éå·²åæ¶',
        permissionCanceledSessionInactive: 'å·¥ä½éæ®µèæ¼éä½¿ç¨ä¸­çæ â ç¡æ³æ ¸åæ­¤æ¬éè«æ±ã',
        fileNotFound: 'æªæ¡æªæ¾å°',
        invalidFormat: 'æ ¼å¼ç¡æ',
        operationFailed: 'æä½å¤±æ',
        signupDisabled: 'æ­¤ä¼ºæå¨å·²åç¨æ°å¸³èè¨»åãè«ä½¿ç¨ç¾æå¸³èç»å¥ï¼æè¯çµ¡ä¼ºæå¨ç®¡çå¡éåè¨»åã',
        failedToForkSession: 'åæ¯å·¥ä½éæ®µå¤±æ',
        daemonUnavailableTitle: 'å®è­·ç¨åºç¡æ³ä½¿ç¨',
        daemonUnavailableBody:
            'Happier ç¡æ³é£ç·å°æ­¤è£ç½®ä¸çå®è­·ç¨åºãå®å¯è½é¢ç·ãä»å¨ååï¼æèä¼ºæå¨ä¸­æ·é£ç·ã',
        tryAgain: 'è«éè©¦',
        contactSupport: 'å¦æåé¡æçºå­å¨ï¼è«è¯çµ¡æ¯æ´',
        sessionNotFound: 'å·¥ä½éæ®µæªæ¾å°',
        voiceSessionFailed: 'ååèªé³å·¥ä½éæ®µå¤±æ',
        voiceServiceUnavailable: 'èªé³æåæ«æç¡æ³ä½¿ç¨',
        voiceSessionLimitStarted: ({ duration }: { duration: string }) => `èªé³å·¥ä½éæ®µæé·ä¸éï¼ç´ ${duration}ã`,
        voiceSessionLimitExpiring: ({ duration }: { duration: string }) => `èªé³å·¥ä½éæ®µå°å¨ç´ ${duration} å¾çµæã`,
        voiceSessionLimitExpired: 'èªé³å·¥ä½éæ®µå·²éå°ç®åçæé·ä¸éä¸¦çµæã',
        voiceAlreadyStarting: 'èªé³å·²å¨å¦ä¸åå·¥ä½éæ®µä¸­åå',
        oauthInitializationFailed: 'åå§å OAuth æµç¨å¤±æ',
        tokenStorageFailed: 'å²å­é©è­æ¬æå¤±æ',
        oauthStateMismatch: 'å®å¨é©è­å¤±æãè«éè©¦',
        providerAlreadyLinked: ({ provider }: { provider: string }) =>
            `${provider} å·²é£çµå°ç¾æç Happier å¸³èãè¦å¨æ­¤è£ç½®ä¸ç»å¥ï¼è«å¾å·²ç»å¥çè£ç½®å°æ­¤è£ç½®é£çµé²ä¾ã`,
        tokenExchangeFailed: 'äº¤æææ¬ç¢¼å¤±æ',
        oauthAuthorizationDenied: 'ææ¬è¢«æçµ',
        webViewLoadFailed: 'è¼å¥é©è­é é¢å¤±æ',
        failedToLoadProfile: 'ç¡æ³è¼å¥ä½¿ç¨èè³æ',
        userNotFound: 'æªæ¾å°ä½¿ç¨è',
        sessionDeleted: 'å·¥ä½éæ®µä¸å¯ç¨',
        sessionDeletedDescription: 'å®å¯è½å·²è¢«åªé¤ï¼ææ¨å¯è½ä¸åææå­åæ¬éã',

        // Error functions with context
        fieldError: ({ field, reason }: { field: string; reason: string }) =>
            `${field}: ${reason}`,
        validationError: ({ field, min, max }: { field: string; min: number; max: number }) =>
            `${field} å¿é å¨ ${min} å ${max} ä¹é`,
        retryIn: ({ seconds }: { seconds: number }) =>
            `${seconds} ç§å¾éè©¦`,
        errorWithCode: ({ message, code }: { message: string; code: number | string }) =>
            `${message} (é¯èª¤ ${code})`,
        disconnectServiceFailed: ({ service }: { service: string }) =>
            `ä¸­æ·é£ç· ${service} å¤±æ`,
        connectServiceFailed: ({ service }: { service: string }) =>
            `é£çµ ${service} å¤±æãè«éè©¦ã`,
        failedToLoadFriends: 'è¼å¥å¥½åæ¸å®å¤±æ',
        failedToAcceptRequest: 'æ¥åå¥½åè«æ±å¤±æ',
        failedToRejectRequest: 'æçµå¥½åè«æ±å¤±æ',
        failedToRemoveFriend: 'åªé¤å¥½åå¤±æ',
        searchFailed: 'æå°å¤±æãè«éè©¦ã',
        failedToSendRequest: 'å³éå¥½åè«æ±å¤±æ',
        failedToSwitchControl: 'åææ§å¶æ¨¡å¼å¤±æ',
    },

  newSession: {
    terminalHostUnavailableTitle: 'çµç«¯å®¿ä¸»ç¡æ³ä½¿ç¨',
    terminalHostUnavailableBody: ({ host }: { host: string }) => `è«å¨æ­¤è£ç½®ä¸å®è£ææ´æ° ${host} ä¸¦éæ°ååå¶ä¼ºæå¨ï¼æé¸æå¶ä»çµç«¯å®¿ä¸»ãèç¨¿å·²ä¿çã`,
    ...newSessionMcpTranslationExtension,
    ...acpCatalogTranslationExtension.newSession,
    // Used by new-session screen and launch flows
	        title: 'ååæ°å·¥ä½éæ®µ',
	        noMachinesFound: 'æªæ¾å°è£ç½®ãè«åå¨æ¨çé»è¦ä¸åå Happier å·¥ä½éæ®µã',
	        allMachinesOffline: 'ææè£ç½®ä¼¼ä¹é½å·²é¢ç·',
	        machineOfflineInlineTitle: 'æ©å¨é¢ç·',
	        machineOfflineInlineBody: 'è«å¨æ­¤æ©å¨ä¸ååå®è­·ç¨åºï¼æå¨å»ºç«æè©±åé¸æå¦ä¸å°æ©å¨ã',
	        machineOfflineCannotStartStatus: 'é¢ç·ï¼ç¡æ³ååå·¥ä½éæ®µï¼',
            automationChip: {
                default: 'èªåå',
                interval: ({ minutes }: { minutes: number }) => `æ¯ ${minutes} åé`,
                cron: 'Cron æç¨',
            },
	        machineDetails: 'æ¥çè£ç½®è©³æ â',
	        directoryDoesNotExist: 'ç®éä¸å­å¨',
	        createDirectoryConfirm: ({ directory }: { directory: string }) => `ç®é ${directory} ä¸å­å¨ãæ¨è¦å»ºç«å®åï¼`,
	        sessionStarted: 'å·¥ä½éæ®µå·²åå',
        sessionStartedMessage: 'å·¥ä½éæ®µå·²æåååã',
        sessionSpawningFailed: 'å·¥ä½éæ®µçæå¤±æ - æªè¿åå·¥ä½éæ®µ IDã',
        startingSession: 'æ­£å¨ååå·¥ä½éæ®µ...',
        startNewSessionInFolder: 'å¨æ­¤è³æå¤¾ä¸­ååæ°å·¥ä½éæ®µ',
        failedToStart: 'ååå·¥ä½éæ®µå¤±æãç¢ºä¿å®è­·ç¨åºå¨ç®æ¨è£ç½®ä¸å·è¡ã',
        sessionTimeout: 'å·¥ä½éæ®µååé¾æãè£ç½®å¯è½å·è¡ç·©æ¢æå®è­·ç¨åºå¯è½ç¡åæã',
        notConnectedToServer: 'æªé£ç·å°ä¼ºæå¨ãè«æª¢æ¥æ¨çç¶²è·¯é£ç·ã',
        daemonRpcUnavailableTitle: 'å®è­·ç¨åºç¡æ³ä½¿ç¨',
        daemonRpcUnavailableBody:
            'Happier ç¡æ³é£ç·å°æ­¤è£ç½®ä¸çå®è­·ç¨åºãå®å¯è½é¢ç·ãä»å¨ååï¼æèä¼ºæå¨ä¸­æ·é£ç·ã',
        launchStillPendingTitle: 'å·¥ä½éæ®µä»å¨åå',
        createdWithSetupIssueTitle: 'å·¥ä½éæ®µå·²å»ºç«',
        createdWithSetupIssueBody: 'å·¥ä½éæ®µå·²å»ºç«ï¼ä½åå§è¨­å®å°æªå®æãä½ å¯ä»¥å¨æ­¤ç«é¢éè©¦ï¼èä¸æå»ºç«å¦ä¸åå·¥ä½éæ®µã',
        launchStillPendingBody:
            'Happier å°æªç¢ºèªæ°çå·¥ä½éæ®µãååè¦æ±ä»å·²å²å­ãè«éè©¦ä»¥ç¹¼çºåä¸æ¬¡ååï¼ä¸æå»ºç«éè¤çå·¥ä½éæ®µã',
        connectedServiceSwitchUnavailable: {
            title: 'ç¡æ³åæ',
            body: ({ reason, agentId }: { reason: string; agentId: string }) =>
                `æ­¤å·¥ä½éæ®µç¡æ³å¨æ°å¸³æ¶ä¸ç¹¼çºï¼å çºååç ${agentId} å°è©±ç¡æ³ç§»è½ (${reason})ã\n\næ¨å¯ä»¥æ¹çºå¨æ°å¸³æ¶ä¸éæ°éå§ â éæéå§ä¸åä¸å«ååæ­·å²çæ°å°è©±ã`,
            startFreshAction: 'å¨æ°å¸³æ¶ä¸éæ°éå§',
        },
        noMachineSelected: 'è«é¸æä¸å°è£ç½®ä»¥ååå·¥ä½éæ®µ',
        noPathSelected: 'è«é¸æä¸åç®éä»¥ååå·¥ä½éæ®µ',
        checkout: {
            selectTitle: 'é¸æ checkout',
            noWorktree: 'ç®åè³æå¤¾',
            noWorktreeSubtitle: 'ä½¿ç¨ä½ ç®åå·²é¸åçè³æå¤¾ï¼èä¸é£çµä»»ä½ workspace checkoutã',
            noWorktreeSectionTitle: 'ç®åè³æå¤¾',
            existingWorktreesSectionTitle: 'å·²é£çµ checkouts',
            actionsSectionTitle: 'åä½',
            newWorktree: 'æ°ç worktree',
            newWorktreeSubtitle: 'çºæ­¤å·¥ä½éæ®µå»ºç«ä¸¦ä½¿ç¨æ°ç Git worktreeã',
            pendingWorktreeSubtitle: ({ branch, path }: { branch: string; path: string }) => `ä¾èª ${branch} Â· ${path}`,
            existingWorktree: 'ç¾æ worktree',
            existingWorktreeSubtitle: 'çºæ­¤å·¥ä½éæ®µé¸æç¾æç Git worktreeã',
            existingWorktreeEmptyTitle: 'æ²æç¾æ worktree',
            existingWorktreeEmptySubtitle: 'è«åå»ºç« Git worktreeï¼æé¸ææ°ç worktreeã',
            newWorktreeDetailWorkspace: 'å¨æ­¤ workspace ä¸­å»ºç«æ°çå·²é£çµ checkoutã',
            newWorktreeDetailBranch: 'å¾ç®åå²å­åº«çæéå§ï¼ä¸¦é¸ææ°ç branch/worktree åç¨±ã',
            branchPickerTitle: 'åºåºåæ¯',
            branchPickerCurrentHead: 'ç®å HEAD',
            branchPickerCurrentHeadDescription: 'å¾å²å­åº«ç®åç HEAD éå§ã',
            branchPickerEmpty: 'æ­¤å²å­åº«æ²æå¯ç¨çåæ¯ã',
            primaryDetailDescription: 'å¨é¸åçè£ç½®ä¸ä½¿ç¨æ­¤ workspace çä¸»è¦å·²é£çµ checkoutã',
            gitWorktreeDetailDescription: 'çºæ­¤å·¥ä½éæ®µä½¿ç¨ç¾æçå·²é£çµ Git worktree checkoutã',
            detailBranch: ({ branch }: { branch: string }) => `åæ¯ï¼${branch}`,
            detailPath: ({ path }: { path: string }) => `è·¯å¾ï¼${path}`,
            detailLinkedWorkspace: 'å·²é£çµå°ç®åçå·¥ä½åã',
        },
        pathPicker: {
            enterPathTitle: 'è¼¸å¥è·¯å¾',
            enterPathPlaceholder: 'è¼¸å¥è·¯å¾...',
            customPathTitle: 'èªè¨è·¯å¾',
            truncatedDirectoryInfo: ({ count }: { count: number }) => `é¡¯ç¤ºå ${count} é `,
            recentTitle: 'æè¿',
            favoritesTitle: 'æçææ',
            suggestedTitle: 'å»ºè­°',
            allTitle: 'å¨é¨',
            emptyRecent: 'æ²ææè¿çè·¯å¾',
            emptyFavorites: 'æ²æææçè·¯å¾',
            emptySuggested: 'æ²æå»ºè­°çè·¯å¾',
            emptyAll: 'æ²æè·¯å¾',
            inThisFolderTitle: 'æ­¤è³æå¤¾ä¸­',
            openInTreeBrowserLabel: 'å¨æ¨¹ççè¦½å¨ä¸­éå',
            openFolderLabel: 'é¡¯ç¤ºè³æå¤¾å§å®¹',
            emptyInThisFolder: 'æ­¤è³æå¤¾ä¸­æ²æç¸ç¬¦é ç®',
            favoriteAdd: 'å å¥æçææ',
            favoriteRemove: 'å¾æçææç§»é¤',
            hints: {
                navigate: 'å°è¦½',
                commit: 'ç¢ºèªè·¯å¾',
                autocomplete: 'èªåå®æ',
                walkUp: 'ä¸ä¸å±¤',
            },
        },
        sessionType: {
            title: 'å·¥ä½éæ®µé¡å',
            simple: 'ç°¡å®',
            worktree: 'Worktreeï¼Gitï¼',
            comingSoon: 'å³å°æ¨åº',
        },
        worktree: {
            creating: ({ name }: { name: string }) => `æ­£å¨å»ºç« worktree '${name}'...`,
            notGitRepo: 'Worktree éè¦ git ååº«',
            failed: ({ error }: { error: string }) => `å»ºç« worktree å¤±æï¼${error}`,
            success: 'Worktree å»ºç«æå',
            createTitle: 'å¾åæ¯å»ºç«æ°ç worktree',
            backToRoot: 'Worktrees',
            searchPlaceholder: 'æå° worktrees',
            searchBranchPlaceholder: 'æå°åæ¯',
            sections: {
                localBranches: 'æ¬æ©åæ¯',
                remoteBranches: 'é ç«¯åæ¯',
            },
            statusPill: {
                clean: 'ä¹¾æ·¨',
                idle: 'éç½®',
                // FR4-10: StatusPill renders the count separately; suffix-only.
                changesSuffix: (_params: { count: number }) => 'é è®æ´',
            },
            branchRow: {
                reuseLabel: 'æ worktree',
                reuseSubtitle: ({ path }: { path: string }) => path,
            },
            nameStep: {
                title: 'çºä½ ç worktree å½å',
                backLabel: 'åæ¯',
                placeholder: 'çºæ­¤ worktree å½å',
                emptyHint: 'éå°æçºæ°åæ¯å worktree çåç¨±ã',
                suggestedSectionTitle: 'å»ºè­°',
                suggestedSubtitle: 'ä½¿ç¨ç¢ççåç¨±',
                useSuggested: ({ name }: { name: string }) => `ä½¿ç¨å»ºè­°çåç¨±ï¼${name}`,
                createNamed: ({ name }: { name: string }) => `å»ºç« worktreeï¼${name}`,
                customHint: 'æå¨ä¸æ¹è¼¸å¥åç¨±ä»¥èªè¨ worktree',
                hints: {
                    create: 'å»ºç«',
                    back: 'è¿å',
                },
            },
            reuseOrCreate: {
                title: 'åæ¯å·²æ worktree',
                useExisting: 'ä½¿ç¨ç¾æç worktree',
                createNew: 'å¾æ­¤åæ¯å»ºç«æ°ç worktree',
                createNewSubtitle: 'ååçºä¸åå½åçæ° worktree',
            },
            hints: {
                navigate: 'å°è¦½',
                select: 'é¸å',
                back: 'è¿å',
            },
        },
        resume: {
            title: 'æ¢å¾©å·¥ä½éæ®µ',
            optional: 'æ¢å¾©ï¼å¯é¸',
            chipOptional: ({ agent }: { agent: string }) => `æ¢å¾© ${agent} å·¥ä½éæ®µ`,
            pickerTitle: 'æ¢å¾©å·¥ä½éæ®µ',
            subtitle: ({ agent }: { agent: string }) => `è²¼ä¸ ${agent} å·¥ä½éæ®µ ID ä»¥æ¢å¾©`,
            placeholder: ({ agent }: { agent: string }) => `è²¼ä¸ ${agent} å·¥ä½éæ®µ IDâ¦`,
            browse: 'çè¦½å·¥ä½éæ®µ',
            paste: 'è²¼ä¸',
            save: 'å²å­',
            clearAndRemove: 'æ¸é¤',
            helpText: 'ä½ å¯ä»¥å¨ãå·¥ä½éæ®µè³è¨ãé é¢æ¾å°å·¥ä½éæ®µ IDã',
            cannotApplyBody: 'æ­¤æ¢å¾© ID ç®åç¡æ³å¥ç¨ãHappier å°æ¹çºååæ°çå·¥ä½éæ®µã',
        },
        githubCliBanner: {
            title: 'GitHub CLI',
            install: 'å®è£',
            update: 'æ´æ°',
            reinstall: 'éæ°å®è£',
        },
        githubCliInstallModal: {
            installTitle: 'å®è£ GitHub CLIï¼',
            updateTitle: 'æ´æ° GitHub CLIï¼',
            reinstallTitle: 'éæ°å®è£ GitHub CLIï¼',
            description: 'éæå®è£ GitHub CLIï¼ä»¥ä¾¿ Happier å¨ pull request æµç¨ä¸­ä½¿ç¨ä½ çæ¬æ© GitHub é©è­ã',
        },
    },

    deps: {
        installable: {
            downloading: "æ­£å¨ä¸è¼â¦ é»æä»¥éæ°æ´çã",
            install: "å®è£",
            update: "æ´æ°",
            reinstall: "éæ°å®è£",
            localEmbeddings: {
                title: "æ¬æ©åµå¥å·è¡ç°å¢",
                description: "åå®è£å·è¡ç°å¢ãè¥è¦é¢ç·ä½¿ç¨èªææå°ï¼ééå¨é£ç·æè¼å¥æé¸çæ¬æ©æ¨¡åã",
            },
            difftastic: {
                title: "Difftastic",
                description: "å¨é¢ç·åå®è£ Difftasticï¼ä»¥æª¢è¦åºæ¼èªæ³çç¨å¼ç¢¼å·®ç°ã",
            },
            githubCli: {
                title: 'GitHub CLI',
            },
        },
    },

    sessionHistory: {
        // Used by session history screen
        title: 'å·¥ä½éæ®µæ­·å²',
        empty: 'æªæ¾å°å·¥ä½éæ®µ',
        today: 'ä»å¤©',
        yesterday: 'æ¨å¤©',
        daysAgo: ({ count }: { count: number }) => `${count} å¤©å`,
        viewAll: 'æ¥çææå·¥ä½éæ®µ',
    },

    sessionHandoff: sessionHandoffTranslationExtensions['zh-Hant'],

      session: {
          inputPlaceholder: 'è¼¸å¥è¨æ¯...',
          transcriptNavigation: {
              title: 'å°è¦½',
              modeAll: 'å¨é¨',
              modePinned: 'å·²åºå®',
              entryCount: ({ count }: { count: number }) => `${count} ç­`,
              pinnedCount: ({ count }: { count: number }) => `${count} ç­å·²åºå®`,
              emptyPinnedTitle: 'æ²æåºå®è¨æ¯',
              emptyPinnedBody: 'åºå®è¨æ¯å¾ï¼éè¦ååæä¿çå¨éè£¡ã',
              emptyAllTitle: 'æ²æå°è¦½é ç®',
              emptyAllBody: 'ä½¿ç¨èååååºå®è¨æ¯æé¡¯ç¤ºå¨éè£¡ã',
              entryA11y: ({ label }: { label: string }) => `è·³è³ ${label}`,
              entryPinnedA11y: ({ label }: { label: string }) => `è·³è³åºå®è¨æ¯ï¼${label}`,
              fallbackPinnedAssistant: 'å·²åºå®çå©çè¨æ¯',
              fallbackPinnedTool: 'å·²åºå®çå·¥å·è¨æ¯',
              fallbackPinnedMessage: 'å·²åºå®è¨æ¯',
              pinMessageA11y: 'åºå®è¨æ¯',
              unpinMessageA11y: 'åæ¶åºå®è¨æ¯',
              pinToolCallA11y: 'åºå®å·¥å·å¼å«',
              unpinToolCallA11y: 'åæ¶åºå®å·¥å·å¼å«',
              jumpFailed: 'ç¡æ³è·³è³æ­¤è¨æ¯ã',
              emptyPinnedHint: 'å°æ¸¸æ¨ç§»å°è¨æ¯ä¸ä¸¦é¸æåºå®åç¤ºå³å¯åºå®ã',
              emptyPinnedPrivacy: 'åºå®å§å®¹åå²å­å¨æ­¤è£ç½®ä¸ã',
              awaitingReply: 'æ­£å¨ç­å¾åè¦',
              replyNotLoaded: 'åè¦å°æªè¼å¥',
              loadingBody: 'æ­£å¨å»ºç«æ­¤å·¥ä½éæ®µçæéè»¸',
              railScrollUpA11y: 'åä¸æ²åå°è¦½',
              railScrollDownA11y: 'åä¸æ²åå°è¦½',
          },
          usageLimitRecovery: {
              overloadTitle: "æ¨¡åéè¼",
              overloadWaiting: "ç­å¾éè©¦ã",
              overloadDispatching: "æ­£å¨éè©¦ã",
              overloadAwaiting: "æ­£å¨ç­å¾æ¨¡ååæã",
              overloadStopped: "èªåéè©¦å·²åæ­¢ãæºåå¥½å¾å¯éè©¦ã",
              overloadExhausted: "èªåéè©¦æ¬¡æ¸å·²ç¨ç¡ãæºåå¥½å¾å¯éè©¦ã",
              overloadOffline: "è«éæ°é£ç·è³å·¥ä½éæ®µæå¨æ©å¨ä»¥æ¥çéè©¦çæã",
              stopRetrying: "åæ­¢éè©¦",
              overloadCountdown: ({ seconds, attempt }: { seconds: number; attempt: number }) => `æ¨¡åéè¼ â ${seconds}ç§å¾éè©¦ Â· ç¬¬${attempt}æ¬¡`,
              overloadAttempt: ({ attempt }: { attempt: number }) => `ç¬¬${attempt}æ¬¡`,
            title: 'å·²éå°ä½¿ç¨éå¶',
            readyTitle: 'ä½¿ç¨éå¶å·²éè¨­',
            resetBody: ({ time, duration }: { time: string; duration?: string }) => `æ­¤æä¾èè¦æ±å·¥ä½éæ®µç­å° ${time}${duration ? ` (${duration})` : ''} å¾åç¹¼çºã`,
            genericBody: 'æ­¤æä¾èè¦æ±å·¥ä½éæ®µç­å¾å¾åç¹¼çºã',
            stoppedBody: 'èªåå¾©åå·²åæ­¢ï¼ä¸æèªè¡éè©¦ãè«å¨ä¸æ¹éè©¦ã',
            resetCreditBody: ({ count }: { count: number }) => `${count} æ¬¡ä½¿ç¨éè¨­å¯ç¨ã`,
            resetCreditExpiresBody: ({ count, time }: { count: number; time: string }) => `${count} æ¬¡ä½¿ç¨éè¨­å¯ç¨ï¼ä¸ä¸åå°æ¼ ${time} å°æã`,
            readyBody: 'ä½ ç¾å¨å¯ä»¥æ¢å¾©æ­¤å·¥ä½éæ®µã',
            enableAction: 'éå¶éç½®å¾æ¢å¾©',
            cancelAction: 'åæ­¢ç­å¾',
            checkNowAction: 'ç«å³æª¢æ¥éå¶',
            consumeResetCreditAction: 'å¥ç¨éè¨­',
            resumeNowAction: 'ç«å³æ¢å¾©',
            switchFallbackNowAction: 'ç«å³åæå°åç¨å¸³è',
            switchAccountNowAction: 'ç«å³åæå¸³è',
            retryTemporaryThrottleAction: 'ç«å³éè©¦',
            rememberAction: 'ä¸å¾ç­å¾ä¸¦æ¢å¾©',
            forgetAction: 'æ¯æ¬¡è©¢å',
            hideBannerAction: 'é±èä½¿ç¨éå¶æ©«å¹',
            showBannerAction: 'é¡¯ç¤ºä½¿ç¨éå¶æ©«å¹',
            statusLimitReached: 'å·²éå°éå¶',
            statusTemporaryThrottle: 'æ«æåé',
            statusReady: 'å¯æ¢å¾©',
            statusWaiting: 'ç­å¾éå¶éè¨­',
            statusWaitingUntil: ({ time }: { time: string }) => `ç­å¾å° ${time}`,
            statusWaitingResetUntil: ({ time }: { time: string }) => `ç­å¾éé¡éè¨­ï¼éè¨­æé ${time}ï¼`,
            statusAccountRotationPending: 'å¸³èè¼ªæå¾èç',
            statusChecking: 'æ­£å¨æª¢æ¥éå¶',
            statusPaused: 'ç­å¾å·²æ«å',
            statusExhausted: 'ç¾¤çµå·²èç¡',
          },
          workState: {
            commandDescription: 'è¨­å®ææ¥çå·¥ä½éæ®µç®æ¨',
            unsupportedTitle: 'ç®æ¨ç¡æ³ä½¿ç¨',
            unsupportedMessage: 'æ­¤å¾ç«¯å°ä¸æ¯æ´å¯ç·¨è¼¯çå·¥ä½éæ®µç®æ¨ã',
            notReadyTitle: 'ç®æ¨æ§å¶é å°æªå°±ç·',
            notReadyMessage: 'æ­¤å·¥ä½éæ®µä»å¨ååä¸­ãè«ç¨å¾ååè©¦è¨­å®ç®æ¨ã',
            noCurrentGoalTitle: 'æ²æå¯æ´æ°çç®æ¨',
            noCurrentGoalMessage: 'è«åè¨­å®ç®æ¨ï¼åæ«åæç¹¼çºã',
            dirtyCloseTitle: 'æ¾æ£ç®æ¨ç·¨è¼¯ï¼',
            dirtyCloseBody: 'æªå²å­çç®æ¨è®æ´å°æéºå¤±ã',
            emptyPlaceholder: 'éè£¡éæ²æå§å®¹',
            badge: {
              goal: ({ title }: { title: string }) => `ç®æ¨ï¼${title}`,
              goalPaused: 'ç®æ¨å·²æ«å',
              goalBlocked: 'ç®æ¨å·²é»å¡',
              goalBudgetLimited: 'ç®æ¨åé ç®éå¶',
              goalComplete: 'ç®æ¨å·²å®æ',
              item: ({ title }: { title: string }) => title,
            },
            group: {
              active: 'é²è¡ä¸­',
              pending: 'å¾èç',
              blockedPaused: 'å·²é»å¡æå·²æ«å',
              done: 'å·²å®ææå·²åæ¶',
            },
          activity: {
              sectionTitle: "æ­£å¨å·è¡",
              openFullRoster: "éåææä»£ç",
          },
          workflow: {
              join: ({ left, right }: { left: string; right: string }) => `${left} Â· ${right}`,
          },
            goal: {
              title: 'ç®æ¨',
              placeholder: 'æ­¤å·¥ä½éæ®µæå°æ³¨æ¼ä»éº¼ï¼',
              set: 'è¨­å®ç®æ¨',
              setTitle: 'è¨­å®ç®æ¨',
              setSubtitle: 'çºæ­¤å·¥ä½éæ®µè¨­å®éé»ï¼è®æºè½é«ä¿æå°æ³¨ã',
              addBudget: '+ æ°å¢é ç®ä¸éï¼é¸å¡«ï¼',
              removeBudget: 'ç§»é¤é ç®',
              noUsageYet: 'å°ç¡ä½¿ç¨',
              tokensSuffix: ({ count }: { count: string }) => `${count} å token`,
              pause: 'æ«å',
              resume: 'ç¹¼çº',
              clear: 'æ¸é¤',
              clearTitle: 'æ¸é¤ç®æ¨ï¼',
              clearBody: 'éæå¾æ­¤å·¥ä½éæ®µä¸­ç§»é¤å¯ç·¨è¼¯ç®æ¨ã',
              statusActive: 'é²è¡ä¸­',
              statusPaused: 'å·²æ«å',
              statusComplete: 'å·²å®æ',
              statusBudgetLimited: 'åé ç®éå¶',
              budgetReachedBody: 'æ­¤ç®æ¨å·²éå° Token é ç®ãç§»é¤é ç®å¾å³å¯ç¹¼çºã',
              removeBudgetAndResume: 'ç§»é¤é ç®ä¸¦ç¹¼çº',
              statusInterrupted: 'å·²ä¸­æ·',
              tokenBudget: 'Token é ç®',
              budgetProgress: ({ used, budget }: { used: string; budget: string }) => `${used} / ${budget}`,
              budgetCaption: ({ budget }: { budget: string }) => `é ç®å± ${budget}`,
              budgetPlaceholder: 'Token éå¶',
              invalidBudget: 'è«è¼¸å¥æ­£æ¸ token é ç®ã',
              pending: 'æ­£å¨è¨­å®ç®æ¨â¦',
              stillWaiting: 'ä»å¨ç­å¾ç¢ºèªâ¦',
              accessibilityCurrent: ({ objective }: { objective: string }) => `ç®åç®æ¨ï¼${objective}`,
              errorUnsupportedResponse: 'å·¥ä½éæ®µ RPC å³åäºä¸æ¯æ´çåæ',
              errorUnknown: 'æªç¥é¯èª¤',
              errorCannotResume: 'ç¡æ³æ¢å¾©å·¥ä½éæ®µä»¥æ´æ°åçç®æ¨',
            },
          },
          rightPanel: {
              tabs: {
                  git: 'Git',
              },
          },
          toolCalls: 'å·¥å·å¼å«',
          toolCallsCollapsedPreviewMore: ({ count }: { count: number }) => `+${count} æ´å¤â¦`,
            agentContinuation: {
                currentAgentAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãæ­£å¨å·è¡éåå·¥ä½éæ®µã`,
                currentAgentLastUsedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãæ­¤å·¥ä½éæ®µä¸æ¬¡ä½¿ç¨ã`,
                currentAgentLastReportedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãæ­¤å·¥ä½éæ®µä¸æ¬¡åå ±ã`,
                armedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãå·²é¸æç¨æ¼ä½ çä¸ä¸åè¨æ¯ã`,
                detailTitle: ({ agent }: { agent: string }) => `ç¹¼çºä½¿ç¨ ${agent}`,
                sendLabel: ({ agent }: { agent: string }) => `ç¹¼çºä½¿ç¨ ${agent}`,
                detailDescription: 'æè¿çå°è©±æä»¥æå­å½¢å¼ä¿çï¼åçåæªæ¡ä¸æãå¨ä½ å³éä¸ä¸åè¨æ¯åä¸æå³éä»»ä½å§å®¹ã',
                detailDescriptionEmpty: 'ç®åéæ²æå¯ä¿ççå°è©±ãå¨ä½ å³éä¸ä¸åè¨æ¯åä¸æå³éä»»ä½å§å®¹ã',
                announcement: ({ agent }: { agent: string }) => `å·²é¸æ ${agent} ç¨æ¼ä¸ä¸åè¨æ¯ï¼å°æªéåºä»»ä½å§å®¹ã`,
                dividerTitle: ({ from: from_, to }: { from: string; to: string }) => `éåå·¥ä½éæ®µå·²å¾ ${from_} è½ç± ${to} ç¹¼çº`,
                handedOver: {
                    open: "æª¢è¦å¨æ­¤èç§»äº¤çèçµ¡",
                    title: "ç§»äº¤çèçµ¡",
                    reconstructed: "éæ¯ç¾å¨ä¾ææ¬å·¥ä½éæ®µçéå­ç´ééæ°å»ºæ§çï¼ä¸¦éç¶æå²å­çå§å®¹ï¼å æ­¤å¯è½èå¯¦ééåºçå§å®¹ä¸åãä¸ä¸åä»£çæ­£å¨è¿½è¹¤çå·¥ä½åå¶èªèº«ç´éç¡æ³éå»ºï¼å æ­¤æªåå«å¨å§ã",
                    loading: "æ­£å¨éå»ºâ¦",
                    empty: "æ²æç§»äº¤ä»»ä½å§å®¹ãç¶ææ²æå¯éæ­çååå°è©±ã",
                    unavailableOperation: "è«æ´æ°æéæ°é£ç·éå°æ©å¨ä¸ç CLI ä»¥éå»ºæ­¤å§å®¹ã",
                    notRebuildable: "æ­¤èç¢ºå¯¦ç§»äº¤äºèçµ¡ï¼ä½æ¬å·¥ä½éæ®µçéå­ç´éå·²ä¸ååå«å®ï¼å æ­¤ç¡æ³éå»ºã",
                    unavailableSource: "Happier ç¡æ³è®åæ¬å·¥ä½éæ®µçéå­ç´éï¼å æ­¤ç¡æ³éå»ºæ­¤å§å®¹ã",
                    unreachable: "Happier ç¡æ³é£ç·å°ä»£ç®¡æ¬å·¥ä½éæ®µçæ©å¨ã",
                    retryAction: "éè©¦",
                    jumpAction: "åå¾åå«çæå¾ä¸åè¨æ¯",
                },
                checking: 'æ­£å¨æª¢æ¥å¯ç¨æ§â¦',
                unavailable: {
                    unsupportedSession: ({ agent }: { agent: string }) => `éåå·¥ä½éæ®µç¡æ³ç± ${agent} ç¹¼çºã`,
                    updateCli: 'è«æ´æ°éå°æ©å¨ä¸ç CLI ä»¥åæä»£çã',
                    updateOrReconnect: 'è«æ´æ°æéæ°é£ç· CLI ä»¥åæä»£çã',
                    targetNotProven: ({ agent }: { agent: string }) => `å°æªæ¯æ´åæå° ${agent}ã`,
                    targetUnavailable: ({ agent }: { agent: string }) => `${agent} å¨éå°æ©å¨ä¸ç¡æ³ä½¿ç¨ã`,
                },
                transition: {
                    rejected: {
                        unsupportedOperation: 'æ­¤å·¥ä½éæ®µä¸æ¯æ´åæä»£çãå°æªå³éä»»ä½å§å®¹ã',
                        forbidden: 'ä½ æ²ææ¬éåææ­¤å·¥ä½éæ®µçä»£çãå°æªå³éä»»ä½å§å®¹ã',
                        sameTarget: ({ agent }: { agent: string }) => `æ­¤å·¥ä½éæ®µå·²ç¶å¨å·è¡ ${agent}ãå°æªå³éä»»ä½å§å®¹ã`,
                        staleSelection: 'ä½ é¸æææ­¤å·¥ä½éæ®µç¼çäºè®åãå°æªå³éä»»ä½å§å®¹ï¼è«éè©¦ã',
                        targetUnavailable: ({ agent }: { agent: string }) => `${agent} å¨éå°æ©å¨ä¸ç¡æ³ä½¿ç¨ãå°æªå³éä»»ä½å§å®¹ã`,
                        sourceNotIdle: ({ agent }: { agent: string }) => `${agent} ä»å¨å·¥ä½ãå°æªå³éä»»ä½å§å®¹ï¼è«å¨å®å®æå¾éè©¦ã`,
                        sourceStopFailed: ({ agent }: { agent: string }) => `ç¡æ³åæ­¢ ${agent}ï¼å æ­¤æ²æä»»ä½è®åãå°æªå³éä»»ä½å§å®¹ã`,
                    },
                    conflictingDestination: ({ agent }: { agent: string }) => `å°æªå³éä»»ä½å§å®¹ãéåè¨æ¯å·²ç¶æå¦ä¸åç®æ¨ï¼å æ­¤ä¸è½åæææ­¤å·¥ä½éæ®µåæå° ${agent}ãè«å»æå¶ä¸­ä¹ä¸å¾éæ°å³éã`,
                    sourceStopped: ({ source, agent }: { source: string; agent: string }) => `${source} å·²åæ­¢ï¼ä½åæå° ${agent} æªå®æãä½ çè¨æ¯æªå³éã`,
                    switched: ({ agent }: { agent: string }) => `æ­¤å·¥ä½éæ®µç¾å¨æ¯ ${agent}ï¼ä½ä½ çè¨æ¯æªå³éãè«éæ°å³éã`,
                    /** Compact status for the collapsed composer banner badge. */
                    badgeLabel: 'åæ Agent',
                    /** Delegates to the Sessionâs existing resume owner; never a second start path. */
                    resumeAction: 'ç¹¼çºå·¥ä½éæ®µ',
                    unknown: 'Happier ç¡æ³ç¢ºèªç¼çäºä»éº¼ãè«åæª¢æ¥æ­¤å·¥ä½éæ®µåéæ°å³éã',
                },
            },
            sourceContext: {
                chipLabel: ({ session }: { session: string }) => `ä¾èª${session}`,
                unknownSession: 'å¦ä¸åå·¥ä½éæ®µ',
                detailTitle: 'å¾å¦ä¸åå·¥ä½éæ®µç¹¼çº',
                detailBodyLatest: ({ session }: { session: string }) => `${session}ä¸­çå°è©±å°ä½çºéåæ°å·¥ä½éæ®µçå§å®¹å¸¶éä¾ã`,
                detailBodyAtMessage: ({ session }: { session: string }) => `${session}ä¸­æªè³ä½ æé¸è¨æ¯çå°è©±ï¼å°ä½çºéåæ°å·¥ä½éæ®µçå§å®¹å¸¶éä¾ã`,
                carriedOver: 'å°è©±å°è¢«å¸¶éä¾',
                removeAction: 'ç§»é¤',
                removeA11y: 'ç§»é¤ä¾æºå°è©±',
                keepAction: 'ä¿ç',
                serverMismatch: 'è©²å°è©±ä½æ¼å¦ä¸å° Happier ä¼ºæå¨ä¸ãè«åæåè©²ä¼ºæå¨ï¼æç§»é¤ä¾æºå°è©±ä»¥éæ°éå§ã',
            },
            forking: {
                dividerTitle: 'å¾è¼æ©çå§å®¹åæ¯',
                dividerTitleWithParent: ({ parent }: { parent: string }) => `å¾${parent}åæ¯`,
                dividerSubtitle: 'è¼æ©å§å®¹ï¼å¯è®ï¼',
                openParent: 'éå',
                openParentA11y: 'éåç¶å·¥ä½éæ®µ',
                forkFromMessageA11y: 'å¾æ­¤è¨æ¯åæ¯',
                strategy: {
                    title: 'åæ¯æ­¤å·¥ä½éæ®µ',
                    subtitleLatest: 'å¾éæ®µå°è©±ç®åçä½ç½®å»ºç«åæ¯ã',
                    subtitleFromMessage: 'å¾å°è©±çéåä½ç½®å»ºç«åæ¯ã',
                    recommended: 'å»ºè­°',
                    native: {
                        title: 'åçåæ¯',
                        subtitle: 'ç±ä»£çåæ¯å®èªå·±çå°è©±ï¼ææ¥è¿åå§çæã',
                    },
                    replay: {
                        title: 'Replay åæ¯',
                        subtitle: 'Happier æéæ­ç®åçå°è©±ï¼ä½çºæ°å·¥ä½éæ®µçå§å®¹ã',
                    },
                    configure: {
                        title: 'è¨­å®æ°çå·¥ä½éæ®µ',
                        subtitle: 'é¸æå¶ä»ä»£çãæ¨¡åãæ©å¨æè³æå¤¾ï¼ä¸¦æéæ®µå°è©±å¸¶éå»ã',
                    },
                    unavailable: {
                        nativeAgent: 'æ­¤ä»£çç¡æ³åæ¯èªå·±çå°è©±ã',
                        nativeFromMessage: 'æ­¤ä»£çå¯ä»¥åæ¯æ´æ®µå°è©±ï¼ä½ç¡æ³å¾è¼æ©çè¨æ¯åæ¯ã',
                        replayOff: 'Replay å·²å¨è¨­å®ä¸­ééã',
                        replaySettingsAction: 'Replay è¨­å®',
                    },
                    progress: {
                        creatingNative: 'æ­£å¨å»ºç«åçåæ¯â¦',
                        creatingReplay: 'æ­£å¨å»ºç« Replay åæ¯â¦',
                        opening: 'æ­£å¨éååæ¯â¦',
                        stalledTitle: 'åæ¯å·²å»ºç«',
                        stalledBody: 'å®éæ²æåºç¾å¨éè£¡ãè«åè©¦èéåä¸æ¬¡ã',
                        openAction: 'éååæ¯',
                    },
                    unknown: {
                        title: 'Happier ç¡æ³ç¢ºèªåæ¯æ¯å¦å»ºç«',
                        body: 'è«æ±å·²ç¶éåºï¼å æ­¤åæ¯å¯è½å·²ç¶å­å¨ãè«åå°æ¾å®ï¼èä¸æ¯ååæ¯ä¸æ¬¡ï¼å çºç¬¬äºæ¬¡åè©¦å¯è½æå»ºç«éè¤é ç®ã',
                        checkAction: 'å°æ¾åæ¯',
                        checking: 'æ­£å¨å°æ¾ä½ çåæ¯â¦',
                        noneFound: 'éæ²æç¸ç¬¦çåæ¯ãå®å¯è½ä»å¨ååï¼ä½ å¯ä»¥åæ¥ä¸æ¬¡ã',
                        ambiguous: 'åºç¾äºå¤åç¸ç¬¦çåæ¯ãè«éåå·¥ä½éæ®µæ¸å®é¸ææ­£ç¢ºçé£ä¸åã',
                    },
                    failure: {
                        updateRequired: 'è«æ´æ°æéæ°é£ç·éå°æ©å¨ä¸ç CLIï¼æè½åæ¯æ­¤å·¥ä½éæ®µã',
                        generic: 'Happier ç¡æ³å»ºç«åæ¯ã',
                    },
                },
            },
            transcriptGap: {
                earlierMessages: 'è¼æ©çè¨æ¯',
                laterMessages: 'è¼æçè¨æ¯',
            },
            rollback: {
                latestTurnA11y: 'åéææ°ä¸è¼ª',
                beforeUserMessageA11y: 'åéå°éåè¨æ¯ä¹å',
            },
            resuming: 'æ­£å¨æ¢å¾©...',
            resumeFailed: 'ç¡æ³æ¢å¾©å·¥ä½éæ®µ',
        pendingActivation: {
            waiting_offline: { title: 'è¨æ¯å·²å å¥æ­¤æ©å¨çä½å', body: 'éå°æ©å¨åå¶èæ¯æåéæ°ä¸ç·å¾ï¼è¨æ¯å°è¢«èçã' },
            waiting: { title: 'ç­å¾æ¢å¾©', body: 'èæ¯æåæ¢å¾©æ­¤å·¥ä½éæ®µæï¼ä½ çè¨æ¯æå®å¨å°ä¿çå¨ä½åä¸­ã' },
            failed: { title: 'ç¡æ³æ¢å¾©å·¥ä½éæ®µ', body: 'ä½ çè¨æ¯ä»å®å¨å°ä¿çå¨ä½åä¸­ãæºåå¥½å¾è«éè©¦ã' },
            queued: { title: 'è¨æ¯å·²å å¥ä½å', body: 'æ­¤éä½ç¨ä¸­å·¥ä½éæ®µæä¸åæéè¨æ¯ãæºåå¥½å¾è«æ¢å¾©å·¥ä½éæ®µã' },
            queued_offline: { title: 'è¨æ¯ç­å¾æåæ¢å¾©', body: 'å¨ä½ æ¢å¾©æ­¤å·¥ä½éæ®µä¹åï¼è¨æ¯æä¸ç´çå¨ä½åä¸­ã' },
            actions: { retry: 'éè©¦', resume: 'æ¢å¾©', process_when_online: 'ä¸ç·å¾èç', keepQueued: 'ä¿çå¨ä½åä¸­', autoResumeOptions: 'èªåæ¢å¾©é¸é ' },
        },
        composerBanners: {
                showBannerAction: 'é¡¯ç¤ºæ©«å¹',
                hideBannerAction: 'é±èæ©«å¹',
            },
            runnerRestartBackgroundWork: {
                title: 'èæ¯å·¥ä½æ­£å¨å·è¡',
                body: ({ count }: { count: number }) => `${count} åèæ¯å·¥ä½æ­£å¨å·è¡ãéæ°ååå°åæ­¢éäºå·¥ä½ã`,
                confirmAction: 'åæ­¢ä¸¦éæ°åå',
            },
            staleRunner: {
                title: 'å·¥ä½éæ®µä»å¨èç CLI ä¸å·è¡',
                body: 'éæ°ååæ­¤å·¥ä½éæ®µ runnerï¼ä»¥ç¹¼çºä½¿ç¨å·²æ´æ°ç daemon CLIãHappier å·¥ä½éæ®µæ¬èº«æä¿æä¸è®ã',
                busyBody: 'å·¥ä½éæ®µ runner æ­£å¿ãè«å¨ç®åæ´»åçµæå¾éè©¦ã',
                failureBody: 'Happier ç¡æ³éæ°ååæ­¤å·¥ä½éæ®µ runnerãè«å¨å·¥ä½éæ®µéæ°æ´çå¾éè©¦ã',
                identityChangedBody: 'è¦æ±éæ°ååæï¼å·¥ä½éæ®µ runner å·²è®æ´ãè«éæ°æ´çå·¥ä½éæ®µå¾éè©¦ã',
                ineligibleBody: 'æ­¤å·¥ä½éæ®µ runner å·²ä¸åç¬¦åè¨ç«éæ°ååæ¢ä»¶ã',
                unsupportedBody: 'æ­¤ daemon å°æªå¬éå·¥ä½éæ®µ runner éæ°ååæä½ã',
                versionUnknownBody: 'Happier å°ç¡æ³ç¢ºèªæ­¤ runner ä½¿ç¨ç CLI çæ¬ã',
                restartAction: 'éæ°åå runner',
                restartPendingAction: 'æ­£å¨éæ°åå...',
                statusBadge: 'èç CLI',
                showBannerAction: 'é¡¯ç¤ºèç CLI éç¥',
                hideBannerAction: 'é±èèç CLI éç¥',
                errorTitle: 'Runner éæ°ååä¸å¯ç¨',
                errorBody: 'Daemon ç¡æ³éæ°ååæ­¤å·¥ä½éæ®µ runnerãæ­¤å·¥ä½éæ®µä»å¯ä½¿ç¨ã',
            },
            openRuns: 'éåå·¥ä½éæ®µå·è¡',
            openAutomations: 'éåå·¥ä½éæ®µèªåå',
            openSubagents: ({ count }: { count: number }) => (count > 0 ? `éåä»£ç (${count})` : 'éåä»£ç'),
            openTranscriptNavigation: 'éåéå­ç¨¿å°è¦½',
            participants: {
                to: 'å³éçµ¦',
                lead: 'ä¸»å©æ',
                sendToTitle: 'å³éçµ¦',
                broadcast: ({ teamId }: { teamId: string }) => `å»£æ­ï¼${teamId}`,
                executionRun: ({ runId }: { runId: string }) => `å·è¡ ${runId}`,
                cardTo: ({ label }: { label: string }) => `å³éçµ¦ï¼${label}`,
                unsupportedAttachmentsOrReviewComments: 'å³éçµ¦æå®å°è±¡ç®åä¸æ¯æ´éä»¶æå¯©æ¥è©è«ã',
            },
            // Agent-activity row vocabulary. Status is rendered as a translated word, never as a raw
            // enum, so colour is never the only carrier of an abnormal state.
            agentActivity: {
                composer: {
                    workflowsWithAgents: ({ workflows, agents }: { workflows: number; agents: number }) =>
                        `${workflows} åå·¥ä½æµç¨ï¼${agents} åä»£ç`,
                    workflowsRunning: ({ count }: { count: number }) => `${count} åå·¥ä½æµç¨æ­£å¨å·è¡`,
                    subagentsWorking: ({ count }: { count: number }) => `${count} åå­ä»£çæ­£å¨å·¥ä½`,
                    backgroundTasksRunning: ({ count }: { count: number }) => `${count} åèæ¯æä»¤æ­£å¨å·è¡`,
                },
                untitled: "æªå½åä»£ç",
                screenTitle: "ä»£ç",
                transcriptScreenTitle: "ä»£çè¨é",
                menuTitle: "ä»£çæä½",
                row: {
                    a11yLabel: ({ title, status }: { title: string; status: string }) => `${title}ï¼${status}`,
                    expand: ({ title }: { title: string }) => `é¡¯ç¤º ${title} çè¿ææ´»å`,
                    collapse: ({ title }: { title: string }) => `é±è ${title} çè¿ææ´»å`,
                },
                staleness: {
                    quiet: "è¿æç¡æ´æ°",
                    stale: ({ minutes }: { minutes: number }) => `è¶é ${minutes} åéç¡æ´æ°`,
                },
                sessionNotice: {
                    stopped: "æ­¤å·¥ä½éæ®µå·²åæ­¢ï¼é¡¯ç¤ºçå§å®¹å¯è½å·²ä¸åå·è¡ã",
                    stoppedAuth: "ç»å¥å·²éæï¼æ­¤å·¥ä½éæ®µå·²åæ­¢ï¼é¡¯ç¤ºçå§å®¹å¯è½å·²ä¸åå·è¡ã",
                    unobserved: "æ­¤å·¥ä½éæ®µå·²ç¡äººè§å¯ï¼é¡¯ç¤ºçå§å®¹å¯è½å·²ä¸åå·è¡ã",
                },
                backgroundTask: {
                    title: 'èæ¯æä»¤',
                    statusWithDuration: ({ status, duration }: { status: string; duration: string }) => `${status} Â· ${duration}`,
                    openCommand: 'å¨ç´éä¸­éåè©²æä»¤',
                },
                preview: {
                    openDetails: 'éåè©³ç´°è³æ',
                    empty: 'å°æªæä»»ä½ç´é',
                },
                status: {
                    queued: "æéä¸­",
                    starting: "ååä¸­",
                    running: "å·è¡ä¸­",
                    waiting: "ç­å¾æ ¸å",
                    blocked: "å·²é»æ",
                    succeeded: "å·²å®æ",
                    failed: "å·²å¤±æ",
                    timedOut: "å·²é¾æ",
                    cancelled: "å·²åæ¶",
                    unknown: "æªç¥",
                },
                time: {
                    staleA11y: ({ duration }: { duration: string }) => `å·²ç¨æ ${duration}ï¼è¿æç¡æ´æ°`,
                    hoursMinutes: ({ hours, minutes }: { hours: number; minutes: string }) => `${hours} å°æ ${minutes} å`,
                    elapsedA11y: ({ duration }: { duration: string }) => `å·²å·è¡ ${duration}`,
                    totalA11y: ({ duration }: { duration: string }) => `èæ ${duration}`,
                },
                action: {
                    openFull: "éåå®æ´æª¢è¦",
                    openAdvanced: "é²éè©³ç´°è³æ",
                    send: "å³éè¨æ¯",
                    stop: "åæ­¢",
                    delete: "åªé¤",
                    deleteConfirmTitle: "è¦åªé¤éåä»£çåï¼",
                    deleteConfirmMessage: ({ title }: { title: string }) => `${title} å°å¾éåå·¥ä½éæ®µä¸­ç§»é¤ã`,
                    deleteConfirmAction: "åªé¤",
                    deleteTeam: "åªé¤åé",
                    deleteTeamConfirmTitle: "è¦åªé¤éååéåï¼",
                    deleteTeamConfirmMessage: "éååéçæææå¡é½æåæ­¢ãæ­¤æä½ç¡æ³å¾©åã",
                    deleteTeamConfirmAction: "åªé¤åé",
                },
                section: {
                    working: "é²è¡ä¸­",
                    finished: "å·²å®æ",
                },
                list: {
                    showAllFinished: ({ count }: { count: number }) => `æ¥çå¨é¨ï¼${count}ï¼`,
                },
                empty: {
                    firstUseTitle: "ä½ çä»£çæé¡¯ç¤ºå¨éè£¡",
                    firstUseSubtitle: "ååä¸åï¼å°±è½çå°å®å¨åä»éº¼ãè±äºå¤ä¹ï¼ä»¥åä»éº¼æåéè¦ä½ ã",
                },
            },
            subagents: {
                messages: {
                    teamLabel: ({ teamId }: { teamId: string }) => `åéï¼${teamId}`,
                    memberLabel: ({ memberLabel, teamId }: { memberLabel: string; teamId: string }) =>
                        `${memberLabel} Â· ${teamId}`,
                    launch: {
                        createTeamTitle: "å»ºç«åé",
                        createMemberTitle: "ååéå",
                    },
                    command: {
                        deleteTeamTitle: "åªé¤åé",
                        deleteMemberTitle: "åæ­¢éå",
                    },
                },
                                panel: {
                  title: "ä»£ç",
                  active: "æ´»èº",
                  recent: "æè¿",
                  emptyActive: "æ²ææ´»èºä»£çã",
                  emptyRecent: "å°ç¡æè¿çä»£çã",
                  tabWithRunningCount: ({ count }: { count: number }) => `ä»£çï¼${count} åå·è¡ä¸­`,
                  openFull: "æéå®æ´æª¢è¦",
                  openAdvancedRun: "å·è¡è©³æ",
                  send: "ç¼éè¨æ¯",
                  delete: "åªé¤",
                  launchSectionTitle: "åå",
                  launchSectionSubtitle: "å¾éåå·¥ä½éæ®µååæ°çä»£çèå·è¡ä½æ¥­ã",
                  sectionCount: ({ count }: { count: number }) => `${count}`,
                  groupCount: ({ count }: { count: number }) => `${count} åä»£ç`,
                  launchExecutionRunsTitle: "ååå·è¡ä½æ¥­",
                  launchExecutionRunsSubtitle: "ä»¥å¯©æ¥ãè¨ç«æå§æ´¾é è¨­éåå·è¡ååå¨ã",
                  launchExecutionRunsAdvanced: "é²éâ¦",
                  launchClaudeTeamsTitle: "åå Claude åé",
                  launchClaudeTeamsSubtitle: "ä½¿ç¨çµæ§åç Claude åéæä»¤å»ºç«åéæååéåã",
                  teamIdLabel: "åé ID",
                  teamIdPlaceholder: "åé-id",
                  teamDescriptionPlaceholder: "éååéè² è²¬ä»éº¼ï¼",
                  launchClaudeTeamA11y: "å»ºç« Claude åé",
                  launchClaudeTeamAction: "å»ºç«åé",
                  teammateTeamIdLabel: "éåæå±¬åé",
                  teammateLabelPlaceholder: "éåæ¨ç±¤",
                  teammateInstructionsPlaceholder: "éä½éåæè©²åä»éº¼ï¼",
                  launchTeammateA11y: "ååéå",
                  launchTeammateAction: "ååéå",
                  typeFact: ({ value }: { value: string }) => `é¡åï¼${value}`,
                  nativeTypeFact: ({ value }: { value: string }) => `åçé¡åï¼${value}`,
                  modelFact: ({ value }: { value: string }) => `æ¨¡åï¼${value}`,
                  agentIdFact: ({ value }: { value: string }) => `ä»£ç IDï¼${value}`,
                  durationFact: ({ value }: { value: string }) => `æé·ï¼${value}`,
                  providerFact: ({ value }: { value: string }) => `ä¾æåï¼${value}`,
                  backendFact: ({ value }: { value: string }) => `å¾ç«¯ï¼${value}`,
                  intentFact: ({ value }: { value: string }) => `æåï¼${value}`,
                  errors: {
                    teamIdRequired: "è«åè¼¸å¥åé IDã",
                    memberTeamIdRequired: "è«åè¼¸å¥éåæå±¬åéç IDã",
                    memberLabelRequired: "è«åè¼¸å¥éåæ¨ç±¤ã",
                    memberInstructionsRequired: "è«åè¼¸å¥éåèªªæã",
                  },
                },
                details: {
                  unavailable: "æ­¤ä»£çéå­ç¨¿å·²ä¸å¯ç¨ã",
                },
                kind: {
                  execution_run: "å·è¡",
                  agent_team_member: "åéä»£ç",
                  subagent_sidechain: "å­ä»£ç",
                },
                intent: {
                  review: "å¯©æ¥",
                  plan: "è¦å",
                  delegate: "å§æ´¾",
                },
            },
            detailsPanel: {
                emptyHint: 'å¾å³å´é¢æ¿éåæªæ¡æå·®ç°ã',
                unsupportedTab: 'ä¸æ¯æ´çè©³ç´°åé ã',
                transcriptFromOtherSession: 'æ­¤å°è©±è¨éå±¬æ¼å¶ä»å·¥ä½éæ®µã',
                closeA11y: 'ééè©³ç´°è³æ',
                openRightSidebarA11y: 'éåå³å´éæ¬',
                closeRightSidebarA11y: 'ééå³å´éæ¬',
                openTabA11y: ({ title }: { title: string }) => `éååé  ${title}`,
                pinTabA11y: 'éé¸åé ',
                unpinTabA11y: 'åæ¶éé¸åé ',
                pinnedTabA11y: 'å·²éé¸åé ',
                closeTabA11y: 'ééåé ',
                enterFocusModeA11y: 'é²å¥é¢æ¿å°æ³¨æ¨¡å¼',
                exitFocusModeA11y: 'éåºé¢æ¿å°æ³¨æ¨¡å¼',
          },
          actionsDraft: {
              noInputHints: 'æ­¤æä½æ²æè¼¸å¥æç¤ºã',
              validation: {
                  requiredField: ({ field }: { field: string }) => `å¿é å¡«å¯«${field}ã`,
              },
          },
            pendingMessages: {
                title: 'å¾å³éè¨æ¯',
                indicator: ({ count }: { count: number }) => `å¾å³é (${count})`,
                badgeLabel: ({ count }: { count: number }) => (count > 0 ? `å¾å³é (+${count})` : 'å¾å³é'),
                deliveryStatus: {
                    blocked: 'å·²é»æ',
                    deliveryUncertain: 'ééçæä¸ç¢ºå®',
                    delivering: 'ééä¸­',
                    queuedInClaude: 'å·²å¨ Claude ä¸­æé',
                    queued: 'å·²æé',
                    sending: 'æ­£å¨å³éâ¦',
                    sendFailed: 'æªå³é',
                    waitingForTurn: 'ç­å¾ä¸­',
                },
                sendFailedNotice: 'è¨æ¯æªå³éãè«æª¢æ¥ä½ çé£ç·ï¼ç¶å¾éè©¦ã',
                waitingForTurnNotice: ({ minutes }: { minutes: number }) =>
                    minutes > 0
                        ? `ç­å¾ç®åå·¥ä½å®æ Â· å·²å·è¡ ${minutes} åé`
                        : 'ç­å¾ç®åå·¥ä½å®æ',
                steerUnavailableWaitingForTurnNotice: 'æ«æç¡æ³å¼å°æ¬è¼ª Â· çµæå¾å³é',
                deliveryBlockedReasons: {
                    terminalComposerDraft: 'çµç«¯æ©è¼¸å¥æ¡ä¸­çèç¨¿é»æäºéé',
                    runtimeConfigBlocked: 'å·è¡éæ®µè¨­å®é»æäºéé',
                    providerUnavailableBeforeAcceptance: 'æä¾èæ«æç¡æ³ä½¿ç¨',
                    ambiguousTerminalDelivery: 'ééçæä¸æç¢º',
                    terminalHostUnreachable: 'ç¡æ³é£ç·å°çµç«¯æ©ä¸»æ©',
                    runtimeDisposedBeforeDelivery: 'å·è¡éæ®µå¨ééåå·²éé',
                    invalidPromptText: 'è¨æ¯æå­ç¡æ³éé',
                    manualUserHandled: 'å·²æ¨è¨çºå·²èç',
                    attemptExpiredBeforeWrite: 'ééåè©¦å¨å¯«å¥åå·²éæ',
                    providerRejectedBeforeAcceptance: 'æä¾èæçµäºè©²è¨æ¯',
                    payloadTooLarge: 'è¨æ¯éå¤§',
                    unknown: 'éè¦æª¢æ¥ééçæ',
                },
	                empty: 'æ²æå¾å³éè¨æ¯ã',
	                decryptFailed: 'ç¡æ³è§£å¯éåå¾å³éè¨æ¯ã',
	                nonSteerableNotice: 'ç®åååå¨æ­¤æ¬¡æ¨¡å¼åæå¾ç¡æ³åæ¥åå¼å°ãå®æå¨ä¸ä¸ååå·è¡ï¼æä½¿ç¨ç«å³å³éä¾ä¸­æ·ã',
	                steerBlockedTerminalDraftNotice: 'ç­å¾ä¸­ï¼çµç«¯æ©è¼¸å¥æ¡ä¸­çèç¨¿é»æäºè¨æ¯ééãè«å¨çµç«¯æ©æ¸é¤èç¨¿æä¸­æ·æ¬ååã',
	                clearTerminalComposer: {
	                    action: 'æ¸ç©ºè¼¸å¥æ¡',
	                    confirmTitle: 'æ¸ç©ºçµç«¯æ©è¼¸å¥æ¡ï¼',
	                    confirmBody: 'éææ¨æ£ç®åå¨çµç«¯æ©ä¸­è¼¸å¥ä½å°æªå³éçæå­ãä¹å¾ä½åä¸­çè¨æ¯å¯ä»¥ç¹¼çºå³éã',
	                    confirmButton: 'æ¸ç©ºè¼¸å¥æ¡',
	                },
	                actions: {
                    up: 'ä¸ç§»',
                    down: 'ä¸ç§»',
                    edit: 'ç·¨è¼¯',
                    viewMore: 'æ¥çæ´å¤',
                    viewLess: 'æ¶èµ·',
                    steerNow: 'ç«å³å¼å°',
                    sendNow: 'ç«å³å³é',
                    sendToAgentNow: 'ç«å³å³éçµ¦ä»£ç',
                    sendNowInterrupt: 'ç«å³å³éï¼ä¸­æ·ï¼',
                    interruptAndRunNow: 'ä¸­æ·ä¸¦ç«å³å·è¡',
                    continueWaiting: 'ç¹¼çºç­å¾',
                    dismiss: 'å¿½ç¥',
                    sendAsNew: 'ä»¥æ°è¨æ¯å³é',
                    retryDelivery: 'éè©¦',
                    retrySend: 'éè©¦å³é',
                    markHandled: 'æ¨è¨çºå·²èç',
                    requeue: 'éæ°æå¥ä½å',
                },
                editPrompt: {
                    title: 'ç·¨è¼¯å¾å³éè¨æ¯',
                },
                removeConfirm: {
                    title: 'ç§»é¤å¾å³éè¨æ¯ï¼',
                    body: 'éå°åªé¤å¾å³éè¨æ¯ã',
                },
                discardConfirm: {
                    title: 'ä¸æ£å¾å³éè¨æ¯ï¼',
                    body: 'éæä¿çä¸ä»½å·²ä¸æ£å¯æ¬ï¼ä¸¦é»æ­¢ Happier éééåå¾å³éè¨æ¯ã',
                },
                markHandledConfirm: {
                    title: 'å°å¾å³éè¨æ¯æ¨è¨çºå·²èçï¼',
                    body: 'åå¨æä¾èå·²èçè©²è¨æ¯ï¼æä½ ä¸åå¸æ Happier ééå®æä½¿ç¨ã',
                },
                dismissDeliveryConfirm: {
                    title: 'å¿½ç¥çµæä¸ç¢ºå®çééï¼',
                    body: 'éæå°å­åå§è¨æ¯ï¼ä¸æåæ¬¡å³éãå¦ææä¾èä¹å¾ç¢ºèªå·²ééï¼Happier ä»å¯å°åå§è¨æ¯å å¥éå­ç¨¿ã',
                },
                sendAsNewConfirm: {
                    title: 'å°æ­¤è¨æ¯ä»¥æ°è¨æ¯å³éï¼',
                    body: 'éæå°å­çµæä¸ç¢ºå®çééï¼ä¸¦å°æ°å¯æ¬å å¥ä½åãæä¾èå¯è½å·²æ¶å°åå§è¨æ¯ï¼å æ­¤è¨æ¯å¯è½æè¢«èçå©æ¬¡ã',
                },
                sendConfirm: {
                    title: 'ç«å³å³éï¼',
                    interruptTitle: 'ç«å³å³éï¼ä¸­æ·ï¼ï¼',
                    backgroundTitle: 'ç«å³å³éçµ¦ä»£çï¼',
                    body: 'éæåæ­¢ç®åååï¼ä¸¦ç«å³å³éæ­¤è¨æ¯ã',
                    backgroundBody: 'ä»£çæç«å³æ¶å°æ­¤è¨æ¯ãèæ¯å·¥ä½å°ç¹¼çºã',
                    resumeBody: 'éå°æ¢å¾©å·¥ä½éæ®µä¸¦ç«å³å³éæ­¤è¨æ¯ã',
                },
                discarded: {
                    title: 'å·²ä¸æ£è¨æ¯',
                    subtitle: 'éäºè¨æ¯å·²ä¸å¨ä½åä¸­ãå³éçµæå¯è½ä¸ç¢ºå®ï¼éæ°å³éåè«æª¢æ¥å°è©±è¨éã',
                    label: 'å·²ä¸æ£',
                    removeConfirm: {
                        title: 'ç§»é¤å·²ä¸æ£è¨æ¯ï¼',
                        body: 'éå°åªé¤å·²ä¸æ£è¨æ¯ã',
                    },
                },
                errors: {
                    updateFailed: 'æ´æ°å¾å³éè¨æ¯å¤±æ',
                    deleteFailed: 'åªé¤å¾å³éè¨æ¯å¤±æ',
                    discardFailed: 'ä¸æ£å¾å³éè¨æ¯å¤±æ',
                    sendFailed: 'å³éå¾å³éè¨æ¯å¤±æ',
                    restoreFailed: 'éåå·²ä¸æ£è¨æ¯å¤±æ',
                    deleteDiscardedFailed: 'åªé¤å·²ä¸æ£è¨æ¯å¤±æ',
                    sendDiscardedFailed: 'å³éå·²ä¸æ£è¨æ¯å¤±æ',
                    reorderFailed: 'éæ°æåºå¾å³éè¨æ¯å¤±æ',
                    retrySendFailed: 'éè©¦å³éè¨æ¯å¤±æ',
                    retryDeliveryFailed: 'éè©¦å¾ééè¨æ¯å¤±æ',
                    actionConflict: 'å¥ç¨æä½æï¼éåå¾èçè¨æ¯ççæå·²è®æ´ãè«æª¢æ¥ç®åçæå¾åè©¦ä¸æ¬¡ã',
                    markHandledFailed: 'å°å¾ééè¨æ¯æ¨è¨çºå·²èçå¤±æ',
                    clearTerminalComposerFailed: 'æ¸ç©ºçµç«¯æ©è¼¸å¥æ¡å¤±æ',
                    clearTerminalComposerUnsupported: 'æ­¤å·¥ä½éæ®µä¸æ¯æ´å¾ Happier æ¸ç©ºçµç«¯æ©è¼¸å¥æ¡ã',
                    clearTerminalComposerUnsafe: 'ç®åç¡æ³å®å¨å°æ¸ç©ºçµç«¯æ©è¼¸å¥æ¡ã',
                },
            },
          planOutput: {
            title: 'è¨ç«',
            recommendedBackend: 'å»ºè­°å¾ç«¯',
            risks: 'é¢¨éª',
            milestones: 'éç¨ç¢',
            adoptPlan: 'æ¡ç¨è¨ç«',
            sending: 'æ­£å¨å³éâ¦',
            failedToAdopt: 'æ¡ç¨è¨ç«å¤±æ',
            a11y: {
                adoptPlan: 'æ¡ç¨è¨ç«',
            },
        },
        reviewFindings: {
            title: ({ count }: { count: number }) => `å¯©æ¥ç¼ç¾ (${count})`,
            questionsTitle: 'å¯©æ¥èåé¡',
            assumptionsTitle: 'åè¨­',
            status: {
                untriaged: 'å¾èç',
                accept: 'å¯¦ä½ä¿®æ­£',
                reject: 'å¿½ç¥',
                defer: 'ç¨å¾æ±ºå®',
                needsRefinement: 'è¦æ±éæ¸',
            },
            refinementPlaceholder: 'éè¦éæ¸ä»éº¼ï¼',
            actions: {
                applyTriage: 'å¥ç¨å¯©æ¥åä½',
                applying: 'æ­£å¨å¥ç¨â¦',
                askReviewer: 'è©¢åå¯©æ¥è',
                answerQuestion: 'åè¦å¯©æ¥è',
                applyAcceptedFindings: 'å¯¦ä½æé¸ä¿®æ­£',
                sendFollowUp: 'å³éå¾çºè¿½å',
                sending: 'æ­£å¨å³éâ¦',
            },
            errors: {
                applyTriageFailed: 'å¥ç¨å¯©æ¥åä½å¤±æã',
                followUpFailed: 'å³éå¯©æ¥å¾çºè¿½åå¤±æã',
                applyAcceptedFailed: 'å³éæé¸ä¿®æ­£å¤±æã',
            },
        },
    },

    commandPalette: {
        placeholder: 'è¼¸å¥å½ä»¤ææå°...',
        noCommandsFound: 'æ¾ä¸å°å½ä»¤',
        shortcutsHelpTitle: 'éµç¤å¿«ééµ',
        shortcutsHelpBody: ({ shortcuts }: { shortcuts: string }) => `å¯ç¨å¿«ééµ:\n${shortcuts}`,
        shortcutsHelpEmpty: 'æ­¤è£ç½®ä¸æ²æåç¨çå¿«ééµã',
        shortcutsHelpCommandPalette: 'éåå½ä»¤é¢æ¿',
        shortcutsHelpHelp: 'éåéµç¤å¿«ééµ',
        shortcutsHelpNewSession: 'æ°å¢å·¥ä½éæ®µ',
        pets: {
            category: 'å¯µç©',
            wakeTitle: 'åéå¯µç©',
            wakeSubtitle: 'å¨æ­¤ä»é¢é¡¯ç¤ºå¤¥ä¼´ã',
            tuckTitle: 'æ¶èµ·å¯µç©',
            tuckSubtitle: 'å¨æ­¤ä»é¢é±èå¤¥ä¼´ã',
            resetPositionTitle: 'éè¨­å¯µç©ä½ç½®',
            resetPositionSubtitle: 'å°å¤¥ä¼´ç§»åé è¨­ä½ç½®ã',
            chooseTitle: 'é¸æå¯µç©',
            chooseSubtitle: 'éåå¯µç©è¨­å®ã',
            refreshCodexTitle: 'éæ°æ´ç Codex å¯µç©',
            refreshCodexSubtitle: 'éåè¨­å®ä¸¦åµæ¸¬æ¬æ© Codex å¯µç©ã',
        },
    },

    server: {
        // Used by Server Configuration screen (app/(app)/server.tsx)
        serverConfiguration: 'Relay è¨­å®',
        enterServerUrl: 'è«è¼¸å¥ Relay URL',
        notValidHappyServer: 'ä¸æ¯ææç Happier Relay',
        changeServer: 'æ´æ¹ Relay',
        continueWithServer: 'ç¹¼çºä½¿ç¨æ­¤ Relayï¼',
        resetToDefault: 'éè¨­çºé è¨­',
        resetServerDefault: 'éè¨­ Relay çºé è¨­å¼ï¼',
        validating: 'é©è­ä¸­...',
        validatingServer: 'æ­£å¨é©è­ Relay...',
        serverReturnedError: 'Relay è¿åé¯èª¤',
        failedToConnectToServer: 'é£ç· Relay å¤±æ',
        currentlyUsingCustomServer: 'ç®åä½¿ç¨èªè¨ Relay',
        customServerUrlLabel: 'èªè¨ Relay URL',
        advancedFeatureFooter: "éæ¯ä¸åé²éåè½ãåªæå¨æ¨ç¥éèªå·±å¨åä»éº¼æææ´æ¹ Relayãæ´æ¹ Relay å¾æ¨éè¦éæ°ç»å¥ã",
        useThisServer: 'ä½¿ç¨æ­¤ Relay',
        autoConfigHint: 'å¦æä½ æ¯èªæ¶ï¼åè¨­å® Relayï¼æ¥èç»å¥ï¼æå»ºç«å¸³èï¼ï¼æå¾é£æ¥ä½ ççµç«¯ã',
        renameServer: 'éæ°å½å Relay',
        renameServerPrompt: 'è¼¸å¥æ­¤ Relay çæ°åç¨±ã',
        renameServerGroup: 'éæ°å½å Relay ç¾¤çµ',
        renameServerGroupPrompt: 'è¼¸å¥æ­¤ Relay ç¾¤çµçæ°åç¨±ã',
        serverNamePlaceholder: 'Relay åç¨±',
        cannotRenameCloud: 'ç¡æ³éæ°å½åé²ç«¯ Relayã',
        removeServer: 'ç§»é¤ Relay',
        removeServerConfirm: ({ name }: { name: string }) => `å¾å·²å²å­ç Relay ä¸­ç§»é¤ã${name}ãï¼`,
        removeServerDisconnectsThisComputer: ({ name }: { name: string }) => `éå°é»è¦ä¹æèã${name}ãä¸­æ·é£ç·ï¼éè£¡çºå®å·è¡çä»£çå·¥ä½éæ®µé½æåæ­¢ã`,
        removeServerMayDisconnectThisComputer: ({ name }: { name: string }) => `å¦æéå°é»è¦é£ç·èã${name}ãï¼å®ä¹æä¸­æ·é£ç·ï¼éè£¡çºå®å·è¡çä»£çå·¥ä½éæ®µé½æåæ­¢ã`,
        removeServerEndsSessions: ({ count }: { count: number }) => `éè£¡ç¾å¨æ ${count} åä»£çå·¥ä½éæ®µæ­£å¨å·è¡ã`,
        removeServerKeepsUserService: ({ name }: { name: string }) => `éå°é»è¦çºã${name}ãè¨­å®çèæ¯æåæ¯å¨ Happier ä¹å¤è¨­å®çï¼æä»¥ä¿æä¸è®ã`,
        removeServerDisconnectFailed: 'éå°é»è¦ç¡æ³èéåä¸­ç¹¼ä¸­æ·é£ç·ï¼æä»¥ä¿çäºéåä¸­ç¹¼ãè«åè©¦ä¸æ¬¡ã',
        removeServerAnywayTitle: 'ä»è¦ç§»é¤åï¼',
        removeServerAnywayBody: ({ name }: { name: string }) => `ç¡æ³æª¢æ¥éå°é»è¦çèæ¯æåï¼æä»¥ç§»é¤å¾ï¼ã${name}ãçæåå¯è½ä»æå¨éè£¡å·è¡ãä½ ä¹å¾å¯ä»¥ç¨ Happier CLI ç§»é¤å®ã`,
        removeServerAnywayConfirm: 'ä»è¦ç§»é¤',
        removeServerGroup: 'ç§»é¤ Relay ç¾¤çµ',
        removeServerGroupConfirm: ({ name }: { name: string }) => `å¾å·²å²å­ç Relay ç¾¤çµä¸­ç§»é¤ã${name}ãï¼`,
        cannotRemoveCloud: 'ç¡æ³ç§»é¤é²ç«¯ Relayã',
        signOutThisServer: 'ä¹è¦å¾æ­¤ Relay ç»åºåï¼',
        signOutThisServerPrompt: 'æ­¤è£ç½®ä¸æ¾å°æ­¤ Relay çå·²å²å­æè­ã',
        savedServersTitle: 'å·²å²å­ç Relay',
        signedIn: 'å·²ç»å¥',
        signedOut: 'æªç»å¥',
        authStatusUnknown: 'é©è­çææªç¥',
        switchToServer: 'åæå°æ­¤ Relay',
        active: 'ç®å',
        default: 'é è¨­',
        addServerTitle: 'æ°å¢ Relay',
        switchForThisTab: 'åçºæ­¤åé åæ',
        makeDefaultOnDevice: 'è¨­çºæ­¤è£ç½®é è¨­',
        serverNameLabel: 'Relay åç¨±',
        addAndUse: 'æ°å¢ä¸¦ä½¿ç¨',
        addTargetsTitle: 'æ°å¢',
        addServerSubtitle: 'æ°å¢ Relay ä¸¦åæ',
        notificationAddServerHint: 'æ­¤ Relay å°æªå¨æ­¤è£ç½®ä¸å²å­ãè«å¨ä¸æ¹æ°å¢ä»¥ç¹¼çºã',
        useCanonicalServerUrlTitle: 'ä½¿ç¨ Relay çæ¨æº URLï¼',
        useCanonicalServerUrlBody: 'æ­¤ Relay æä¾äºä¸åå¯å¨å¶ä»è£ç½®ä¸ä½¿ç¨çæ¨æº URLãè¦æ¹ç¨å®åä»£ä½ è¼¸å¥ç URL åï¼',
        insecureHttpUrlTitle: 'ä¸å®å¨ç Relay URL',
        insecureHttpUrlBody: 'æ­¤ URL ä½¿ç¨ http://ï¼å¯è½ç¡æ³å¨ææ©æååç¶²è·¯å¤æ­£å¸¸éä½ãå»ºè­°ç¡éä½¿ç¨ HTTPSãä»è¦ç¹¼çºåï¼',
        addServerGroupTitle: 'æ°å¢ Relay ç¾¤çµ',
        addServerGroupSubtitle: 'å»ºç«å¯éè¤ä½¿ç¨ç Relay ç¾¤çµ',
        serverGroupNameLabel: 'ç¾¤çµåç¨±',
        serverGroupNamePlaceholder: 'æç Relay ç¾¤çµ',
        serverGroupServersLabel: 'Relay',
        saveServerGroup: 'å²å­ç¾¤çµ',
        serverGroupMustHaveServer: 'Relay ç¾¤çµè³å°éè¦åå«ä¸å Relayã',
        relayDrift: {
            bannerDifferentRelayTitle: 'ä½ çèæ¯æåå·²é£ç·å°å¶ä» Relay',
            bannerNeedsAuthTitle: 'ä½ çèæ¯æåéè¦ç»å¥å°æ­¤ Relay',
            bannerNeedsAuthDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `The app is using ${activeRelayUrl}, but the background service still needs approval or sign-in.`,
            bannerAccountMismatchTitle: 'ä½ çèæ¯æåç»å¥çæ¯å¦ä¸åå¸³è',
            bannerAccountMismatchDescription: ({ relay, account, appAccount }: { relay: string; account: string; appAccount: string }) => `éå°é»è¦ä»¥ ${account} èé ${appAccount} çèº«åé£ç·å° ${relay}ã`,
            bannerNotConfiguredTitle: 'ä½ çèæ¯æåå°æªé£ç·å°æ­¤ Relay',
            bannerNotConfiguredDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `The app is using ${activeRelayUrl}, but this computer has not finished connecting the background service.`,
            bannerNotInstalledTitle: 'ä½ çèæ¯æåå°æªçºæ­¤ Relay å®è£',
            bannerNotInstalledDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
                `The app is using ${activeRelayUrl}, but this computer still needs to install the background service for it.`,
            bannerNotRunningTitle: 'ä½ çèæ¯æåå·²å®è£ä½æªå·è¡',
            bannerNotRunningDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
                `The app is using ${activeRelayUrl}, but the background service is stopped and needs to be started again.`,
            repairAction: 'å°èæ¯æåé£ç·å°æ­¤ Relay',
            connectHereAction: 'å°éå°é»è¦é£ç·å°éè£¡',
            connectedElsewhere: ({ relay }: { relay: string }) => `éå°é»è¦å·²é£ç·å° ${relay}ã`,
            connectedElsewhereAs: ({ relay, account }: { relay: string; account: string }) => `éå°é»è¦ä»¥ ${account} çèº«åé£ç·å° ${relay}ã`,
            serviceConnectedElsewhere: ({ relay }: { relay: string }) => `èæ¯æåå·²é£ç·å° ${relay}ã`,
            progressTitle: 'æ­£å¨å°èæ¯æåé£ç·å°æ­¤ Relay',
            progressStepPrepare: 'æºåèæ¯æå',
            progressStepAuthenticate: 'å®æç»å¥èææ¬',
            statusUnknown: 'æªç¥',
        },
        retention: {
            title: 'è³æä¿çæ¿ç­',
            summary: 'æè¦',
            keepForever: 'ä¸èªååªé¤',
            automaticDeletionEnabled: 'å·²åç¨èªååªé¤',
            detailsUnavailable: 'å·²åç¨èªååªé¤ï¼ä½æ­¤ç¨æ¶ç«¯ç¡æ³é¡¯ç¤ºææçæçä¿çæ¿ç­',
            singlePolicySummary: ({ domain, policy }: { domain: string; policy: string }) => `${domain}ï¼${policy}`,
            relayCleanupSummary: ({ policies }: { policies: string }) => `æ­¤ Relay ææ¸ç${policies}ã`,
            relayCleanupAfterDays: ({ domain, count }: { domain: string; count: number }) => `${domain}ï¼${count} å¤©å¾ï¼`,
            relayCleanupInactiveSessionsAfterDays: ({ count }: { count: number }) => `éæ´»èºå·¥ä½éæ®µï¼${count} å¤©å¾ï¼`,
            deleteInactiveSessionsDays: ({ count }: { count: number }) => `å¨ ${count} ${plural({ count, singular: 'å¤©', plural: 'å¤©' })}å¾åªé¤éæ´»èºå·¥ä½éæ®µã`,
            deleteOlderThanDays: ({ count }: { count: number }) => `å¨ ${count} ${plural({ count, singular: 'å¤©', plural: 'å¤©' })}å¾åªé¤è³æã`,
            sessionNotice: ({ count }: { count: number }) => `æ­¤ Relay æå¨å·¥ä½éæ®µéæ´»èº ${count} ${plural({ count, singular: 'å¤©', plural: 'å¤©' })}å¾èªååªé¤ã`,
            sessions: 'å·¥ä½éæ®µ',
            sessionMessages: 'å·¥ä½éæ®µè¨é',
            sidechainMessages: 'å­ä»£çè¨é',
            accountChanges: 'å¸³æ¶è®æ´',
            voiceSessionLeases: 'èªé³å·¥ä½éæ®µç§ç´',
            feedItems: 'åæé ç®',
            sessionShareAccessLogs: 'å·¥ä½éæ®µåäº«å­åç´é',
            publicShareAccessLogs: 'å¬éåäº«å­åç´é',
            terminalAuthRequests: 'çµç«¯æ©é©è­è«æ±',
            accountAuthRequests: 'å¸³æ¶é©è­è«æ±',
            authPairingSessions: 'é©è­éå°å·¥ä½éæ®µ',
            repeatKeys: 'éè¤éé°',
            globalLocks: 'å¨åé',
            automationRuns: 'èªååå·è¡',
            automationRunEvents: 'èªååå·è¡äºä»¶',
        },
        multiServerView: {
            title: 'å¤ Relay ä¸¦è¡æª¢è¦',
            footer: 'é¸ææ¯å¦å°å¤å Relay åä½µå¨åä¸åå·¥ä½éæ®µæ¸å®ä¸­é¡¯ç¤ºã',
            enableTitle: 'åç¨ä¸¦è¡æª¢è¦',
            enableSubtitle: 'å°æé¸ Relay çå·¥ä½éæ®µåä½µé¡¯ç¤º',
            presentationTitle: 'åç¾æ¨¡å¼',
            presentation: {
                flatWithBadges: 'æå¹³æ¸å®ï¼å« Relay å¾½ç« ï¼',
                groupedByServer: 'ä¾ Relay åçµ',
            },
        },
    },

    sessionTags: {
        searchOrAddPlaceholder: 'æå°ææ°å¢æ¨ç±¤',
        editTagsLabel: 'ç·¨è¼¯æ¨ç±¤',
        noTagsFound: 'æ¾ä¸å°æ¨ç±¤',
        newTagItem: 'æ°å¢æ¨ç±¤â¦',
        newTagTitle: 'æ°å¢æ¨ç±¤',
        newTagMessage: 'è¼¸å¥æ°æ¨ç±¤åç¨±ã',
        newTagConfirm: 'æ°å¢',
    },

    sessionDrafts: {
        sectionTitle: 'èç¨¿', badge: 'èç¨¿', untitled: 'æªå½åèç¨¿', continueEditing: 'ç¹¼çºç·¨è¼¯', startAnother: 'éå§å¦ä¸ä»½', startedOpen: "å·¥ä½éæ®µå·²åå Â· éå",
        status: { offline: 'é¢ç·', syncing: 'åæ­¥ä¸­', conflict: 'è¡çª', machineUnavailable: 'æ©å¨ç¡æ³ä½¿ç¨', attachmentNeedsAttention: 'éä»¶éè¦èç', starting: 'æ­£å¨åå', startFailed: 'ç¡æ³åå' },
        error: { title: 'èç¨¿é¯èª¤', storageDescription: 'ç¡æ³å¨æ­¤è£ç½®ä¸å²å­æ­¤èç¨¿ãé¢éåè«å°æå­è¤è£½å°å®å¨çä½ç½®ï¼ä¸æ¬¡ç·¨è¼¯ææéæ°åè©¦å²å­ã', encryptionDescription: "æ­¤è£ç½®ç¡æ³åæ­¥èç¨¿ã", showDetailsHint: 'é¡¯ç¤ºæ­¤èç¨¿åºé¯çåå ' },
        new: { action: 'æ°å¢èç¨¿' }, delete: { action: 'åªé¤èç¨¿', confirmTitle: 'åªé¤èç¨¿ï¼', confirmDescription: 'æ­¤èç¨¿å°å¾ä½ çè£ç½®ç§»é¤ã' },
        conflict: { title: 'èç¨¿è¡çª', description: 'æ­¤æ¬ä½å·²å¨å¶ä»è£ç½®ä¸è®æ´ã', mine: 'æ­¤è£ç½®', synced: 'å·²åæ­¥', useSynced: 'ä½¿ç¨åæ­¥çæ¬', keepDevice: 'ä¿çè£ç½®çæ¬', copyMine: 'è¤è£½æççæ¬', copied: 'å·²è¤è£½', copyFailed: 'ç¡æ³è¤è£½', field: { text: 'æå­', mentions: 'æå', attachments: 'éä»¶', recipient: 'æ¶ä»¶è', agentContinuation: 'ä»£çå»¶çº', executionRunDelivery: 'å·è¡å³é' } },
    },
    sessionsList: {
        serverHeader: ({ server }: { server: string }) => `ä¼ºæå¨ï¼${server}`,
        storagePersistedTab: 'Happier',
        storageDirectTab: 'ç´æ¥',
        renameWorkspace: 'éæ°å½åå·¥ä½å',
        renameWorkspacePromptTitle: 'éæ°å½åå·¥ä½å',
        renameWorkspacePromptPlaceholder: 'è¼¸å¥åç¨±...',
        resetWorkspaceName: 'éè¨­åç¨±',
        viewOptions: 'æª¢è¦é¸é ',
        searchSessions: 'æå°å·¥ä½éæ®µ',
        searchSessionsPlaceholder: 'æå°å·¥ä½éæ®µ...',
        filterByTags: 'ä¾æ¨ç±¤ç¯©é¸',
        folders: 'è³æå¤¾',
        addFolder: 'æ°å¢è³æå¤¾',
        addFolderPromptTitle: 'æ°å¢è³æå¤¾',
        addSubfolder: 'æ°å¢å­è³æå¤¾',
        addSubfolderPromptTitle: 'æ°å¢å­è³æå¤¾',
        folderNamePlaceholder: 'è³æå¤¾åç¨±',
        renameFolder: 'éæ°å½åè³æå¤¾',
        renameFolderPromptTitle: 'éæ°å½åè³æå¤¾',
        moveFolder: 'ç§»åè³æå¤¾',
        deleteFolder: 'åªé¤è³æå¤¾',
        deleteFolderPromptTitle: 'åªé¤è³æå¤¾',
        deleteFolderPromptDescription: 'æ­¤è³æå¤¾ä¸­çå·¥ä½éæ®µæä¿çå¨å·¥ä½åä¸­ã',
        newSessionInFolder: 'å¨è³æå¤¾ä¸­æ°å»ºå·¥ä½éæ®µ',
        clearFolderFocus: 'æ¸é¤è³æå¤¾ç¦é»',
        folderVisibility: 'è³æå¤¾å¯è¦æ§',
        folderViewTree: 'è³æå¤¾æª¢è¦',
        folderViewOff: 'é±èè³æå¤¾',
        folderSortMode: 'è³æå¤¾é åº',
        folderSortFoldersFirst: 'è³æå¤¾åªå',
        folderSortFoldersFirstDescription: 'å¨æ¯åç¾¤çµä¸­åé¡¯ç¤ºè³æå¤¾ï¼åé¡¯ç¤ºå·¥ä½éæ®µã',
        folderSortMixed: 'èå·¥ä½éæ®µæ··æ',
        folderSortMixedDescription: 'ä¿çè³æå¤¾åå·¥ä½éæ®µçèªè¨é åºã',
        folderSortMixedDisabledInDateMode: 'æ··åè³æå¤¾é åºåå¨èªè¨é åºä¸­å¯ç¨ã',
        filters: 'ç¯©é¸å¨',
        moveToFolder: 'ç§»åå°è³æå¤¾',
        moveToWorkspaceRoot: 'å·¥ä½åæ ¹ç®é',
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
        dragA11yBlockedDateOrderingMode: 'å·¥ä½éæ®µé åºç±ç®åçæ¥ææåºæ§å¶ã',
        selectionSelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionA11ySelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionCheckboxA11yLabel: 'é¸åå·¥ä½éæ®µ',
        selectionSelectAction: 'é¸å',
        selectionSelectAllVisible: 'å¨é¸',
        selectionSelectAllVisibleA11yLabel: 'é¸åææå¯è¦å·¥ä½éæ®µ',
        selectionAddTags: 'æ°å¢æ¨ç±¤',
        selectionRemoveTags: 'ç§»é¤æ¨ç±¤',
        selectionSetTags: 'è¨­å®æ¨ç±¤',
        selectionKeepInAttention: 'ä¿çå¨éè¦æ³¨æ',
        selectionRemoveFromAttention: 'å¾éè¦æ³¨æä¸­ç§»é¤',
        selectionAddTagsPromptTitle: 'æ°å¢æ¨ç±¤',
        selectionRemoveTagsPromptTitle: 'ç§»é¤æ¨ç±¤',
        selectionSetTagsPromptTitle: 'è¨­å®æ¨ç±¤',
        selectionTagsPromptMessage: 'ç¨éèåéæ¨ç±¤ã',
        selectionTagsPlaceholder: 'æ¨ç±¤ä¸, æ¨ç±¤äº',
        selectionCancelA11yLabel: 'åæ¶å·¥ä½éæ®µé¸å',
        selectionProgress: ({ completed, total }: { completed: number; total: number }) => `${completed} of ${total} complete`,
        selectionCancelRunningA11yLabel: 'åæ¶æé¸å·¥ä½éæ®µæä½',
        selectionResult: ({ succeeded, failed, skipped }: { succeeded: number; failed: number; skipped: number }) => `${succeeded} succeeded, ${failed} failed, ${skipped} skipped`,
        selectionDismissResultA11yLabel: 'ééæé¸å·¥ä½éæ®µæä½çµæ',
        selectionConfirm: ({ action, count }: { action: string; count: number }) => `${action} ${count} selected ${count === 1 ? 'session' : 'sessions'}?`,
        selectionConfirmA11yLabel: ({ action }: { action: string }) => `Confirm ${action}`,
        selectionMoveSheetSourceLabel: ({ count }: { count: number }) => `${count} selected ${count === 1 ? 'session' : 'sessions'}`,
        orderingMode: {
            title: 'å·¥ä½éæ®µé åº',
            description: 'é¸ææåé åºæç©©å®çæ¥ææåºã',
            custom: 'Custom order',
            created: 'Sort by created date',
            updated: 'Sort by last activity',
        },
        attentionSectionTitle: 'éè¦æ³¨æ',
        reminders: {
            due: 'æéæéå·²å°',
            title: 'æéæ', inOneHour: '1 å°æå¾', inThreeHours: '3 å°æå¾',
            tomorrowMorning: 'æå¤©æ©ä¸', nextWeek: 'ä¸é±', custom: 'é¸ææ¥æåæéâ¦',
            customTitle: 'é¸ææ¥æåæé', customMessage: 'è¼¸å¥æ¬å°æ¥æåæé',
            customPlaceholder: '2026-09-08 09:00', futureTimeRequired: 'è«é¸ææªä¾çæéã',
            dateLabel: 'æ¥æ', timeLabel: 'æé', addToPresets: 'å å¥é è¨­',
            datePlaceholder: 'å¹´-æ-æ¥', hourLabel: 'æ', minuteLabel: 'å',
            setReminder: 'è¨­å®æé',
            remove: 'ç§»é¤æé',
            presetPreviewUnavailable: 'è«é¸æææçæªä¾æéä»¥é è¦½é è¨­ã',
            managePresets: 'ç®¡çé è¨­', managePresetsMessage: 'éæ°å½åãæåºæç§»é¤å·²å²å­çæéé¸é ã',
            presetName: 'é è¨­åç¨±', movePresetUp: 'ä¸ç§»é è¨­', movePresetDown: 'ä¸ç§»é è¨­',
            noPresets: 'æ²æå·²å²å­çé è¨­', noPresetsMessage: 'ä¸æ¬¡é¸æèªè¨æéæå³å¯å²å­ã',
        },
        appearance: {
            setColor: 'è¨­å®é¡è²',
            customColor: 'èªè¨é¡è²â¦',
            customColorTitle: 'èªè¨é¡è²',
            customColorMessage: 'é¸æä¸åè²èª¿ï¼æè¼¸å¥åå­é²ä½å¼ã',
            invalidColor: 'è«ä½¿ç¨åå­é²ä½å¼ï¼ä¾å¦ #3A7BD5ã',
            removeColor: 'ç§»é¤é¡è²',
            inheritedFromProject: 'ä¾èªå°æ¡',
            customColorLabel: ({ hex }: { hex: string }) => `èªè¨é¡è² ${hex}`,
            colors: { blue: 'èè²', green: 'ç¶ è²', orange: 'æ©è²', yellow: 'é»è²', red: 'ç´è²', indigo: 'éè', purple: 'ç´«è²' },
        },
        workingSectionTitle: 'æ­£å¨å·¥ä½',
        hideInactiveSessions: 'é±èéä½¿ç¨ä¸­å·¥ä½éæ®µ',
        showInactiveSessions: 'é¡¯ç¤ºéä½¿ç¨ä¸­å·¥ä½éæ®µ',
    },

    directSessions: {
        browseTitle: "çè¦½æä¾èå·¥ä½éæ®µ",
        browseOpenExisting: "çè¦½æä¾èå·¥ä½éæ®µ",
        browseActionSubtitle: "é¸ææ©å¨ãæä¾èèå·¥ä½éæ®µï¼ä»¥ä¾¿å¨éè£¡éåã",
        browseFiltersTitle: "é¸æä¾æº",
        browseMachines: "æ©å¨",
        browseProviders: "æä¾è",
        browseSources: "ä¾æº",
        browseSourceCodexUserHome: "æç Codex ä¸»ç®é",
        browseSourceCodexConnectedServices: ({ service }: { service: string }) => `${service} connected services`,
        browseSourceClaudeDefault: "é è¨­ Claude è¨­å®",
        browseSourceOpenCodeDefault: "é è¨­ OpenCode ä¼ºæå¨",
        browseSourceAcpAgentSessions: 'ä»£çå·¥ä½éæ®µ',
        browseSourcePiDefault: "é è¨­ Pi ä»£çç®é",
        browseCandidates: "å¯ç¨å·¥ä½éæ®µ",
        browseNoMachines: "ç®åå°ç¡å¯ç¨æ¼ç´æ¥å·¥ä½éæ®µçæ©å¨ã",
        browseNoCandidates: "æ¾ä¸å°éå°æ©å¨èæä¾èå°æçå·¥ä½éæ®µã",
        browseActivityRunning: "å·è¡ä¸­",
        browseActivityRunningNow: "æ­£å¨å·è¡",
        browseActivityRecent: "æè¿æ´»èº",
        browseActivityIdle: "éç½®",
        browseActivityUnknown: "æªç¥",
        browseSearchPlaceholder: "æå°å·¥ä½éæ®µâ¦",
        browseNoSearchResults: "ç®åæ²æå·¥ä½éæ®µç¬¦åæ­¤æå°ã",
        browseLoadMore: "è¼å¥æ´å¤å·¥ä½éæ®µ",
        browseFailedToLoad: "è¼å¥æä¾èå·¥ä½éæ®µå¤±æã",
        browseLinkFailed: "é£çµæé¸æä¾èå·¥ä½éæ®µå¤±æã",
        deleteCandidateActionsAccessibilityLabel: ({ title }: { title: string }) => `${title} çæ´å¤æä½`,
        deleteCandidateConfirmTitle: "åªé¤æä¾èå·¥ä½éæ®µï¼",
        deleteCandidateConfirmMessage: ({ title, provider }: { title: string; provider: string }) => `è¦å¾ ${provider} åªé¤ã${title}ãåï¼æ­¤æä½ç¡æ³å¾©åã`,
        deleteCandidateFailed: "ç¡æ³åªé¤æä¾èå·¥ä½éæ®µã",
    },

    workspacePresentation: {
        checkoutKinds: {
            primary: 'ä¸»è¦ checkout',
            git_worktree: 'Git å·¥ä½æ¨¹',
        },
    },
    sourceControlWorkspace: {
        createTitle: 'å»ºç«å·²é£çµå·¥ä½å',
        createSubtitle: 'å°æ­¤ checkout å å¥å·²é£çµå·¥ä½åä¸¦éåå¶è¨­å®ã',
        otherCheckoutsTitle: 'å¶ä»ç°½åº',
        unlinkedWorktreesTitle: 'æªé£çµç worktree',
        createSessionInWorktreeTitle: 'å¨æ­¤å»ºç«å·¥ä½éæ®µ',
        adoptWorktreeTitle: 'å° worktree å å¥å·¥ä½å',
    },

	    sessionInfo: {
	        // Used by Session Info screen (app/(app)/session/[id]/info.tsx)
	        title: 'å·¥ä½éæ®µè³è¨',
	        killSession: 'çµæ­¢å·¥ä½éæ®µ',
        killSessionConfirm: 'æ¨ç¢ºå®è¦çµæ­¢æ­¤å·¥ä½éæ®µåï¼',
        stopSession: 'åæ­¢å·¥ä½éæ®µ',
        stopSessionConfirm: 'æ¨ç¢ºå®è¦åæ­¢æ­¤å·¥ä½éæ®µåï¼',
        stopSessionControlUnavailable: 'Happier ç¡æ³é£ç·å·¥ä½éæ®µæ§å¶ãè«ç¢ºèªå·¥ä½éæ®µæå¨æ©å¨åå®è­·ç¨åºå¨ç·ä¸ï¼ç¶å¾éè©¦ã',
        archiveSession: 'å°å­å·¥ä½éæ®µ',
        archiveSessionConfirm: 'æ¨ç¢ºå®è¦å°å­æ­¤å·¥ä½éæ®µåï¼',
        workspaceTitle: 'å·¥ä½å',
        workspaceLabel: 'å·¥ä½å',
        linkWorkspaceTitle: 'é£çµæ­¤å·¥ä½å',
        linkWorkspaceSubtitle: 'å¾éåå·¥ä½éæ®µè·¯å¾å»ºç«å·²é£çµçå·¥ä½åä¸¦éåå¶è¨­å®ã',
        openWorkspaceTitle: 'éåå·¥ä½å',
        openWorkspaceSubtitle: 'éåå·²é£çµå·¥ä½åçè©³ç´°è³è¨èè¨­å®ã',
        createWorktreeTitle: 'å»ºç« worktree',
        createWorktreeSubtitle: 'ååæ°çå·¥ä½éæ®µï¼å¨éåå·²é£çµå·¥ä½åä¸­å»ºç« Git worktreeã',
        locationLabel: 'ä½ç½®',
        checkoutLabel: 'ç°½åº',
        happySessionIdCopied: 'Happier å·¥ä½éæ®µ ID å·²è¤è£½å°åªè²¼ç°¿',
        failedToCopySessionId: 'è¤è£½ Happier å·¥ä½éæ®µ ID å¤±æ',
        happySessionId: 'Happier å·¥ä½éæ®µ ID',
        claudeCodeSessionId: 'Claude Code å·¥ä½éæ®µ ID',
        claudeCodeSessionIdCopied: 'Claude Code å·¥ä½éæ®µ ID å·²è¤è£½å°åªè²¼ç°¿',
        aiProvider: 'AI æä¾è',
        failedToCopyClaudeCodeSessionId: 'è¤è£½ Claude Code å·¥ä½éæ®µ ID å¤±æ',
        copilotSessionId: 'Copilot å·¥ä½éæ®µ ID',
        copilotSessionIdCopied: 'Copilot å·¥ä½éæ®µ ID å·²è¤è£½å°åªè²¼ç°¿',
        cursorSessionId: 'Cursor å·¥ä½éæ®µ ID',
        cursorSessionIdCopied: 'Cursor å·¥ä½éæ®µ ID å·²è¤è£½å°åªè²¼ç°¿',
        grokSessionId: "Grok å·¥ä½éæ®µ ID",
        grokSessionIdCopied: "Grok å·¥ä½éæ®µ ID å·²è¤è£½å°åªè²¼ç°¿",
        metadataCopied: 'ä¸­ç¹¼è³æå·²è¤è£½å°åªè²¼ç°¿',
        failedToCopyMetadata: 'è¤è£½ä¸­ç¹¼è³æå¤±æ',
        failedToKillSession: 'çµæ­¢å·¥ä½éæ®µå¤±æ',
        failedToStopSession: 'åæ­¢å·¥ä½éæ®µå¤±æ',
        failedToArchiveSession: 'å°å­å·¥ä½éæ®µå¤±æ',
        connectionStatus: 'é£ç·çæ',
        created: 'å»ºç«æé',
        lastUpdated: 'æå¾æ´æ°',
        sequence: 'åºå',
        quickActions: 'å¿«éæä½',
        markSessionRead: 'æ¨çºå·²è®',
        markSessionReadSubtitle: 'æ¸é¤æ­¤å·¥ä½éæ®µçæªè®æé',
        markSessionUnread: 'æ¨çºæªè®',
        markSessionUnreadSubtitle: 'å°æ­¤å·¥ä½éæ®µä¿çå¨æªè®æ¸å®ä¸­',
        keepInAttention: 'ä¿çå¨éè¦æ³¨æ',
        keepInAttentionSubtitle: 'å³ä½¿å·²è®ï¼ä¹æçå¨éè£¡',
        removeFromAttention: 'å¾éè¦æ³¨æä¸­ç§»é¤',
        removeFromAttentionSubtitle: 'å·²è®å¾å¯ä»¥éæ°æåæ¸å®ä¸æ¹',
        executionRunsSubtitle: 'æ¥çæ­¤å·¥ä½éæ®µçå·è¡',
        automationsTitle: 'èªåå',
        automationsSubtitle: 'ç®¡çæ­¤å·¥ä½éæ®µçæç¨è¨æ¯',
        viewSessionLogTitle: 'æ¥çå·¥ä½éæ®µæ¥èª',
        viewSessionLogSubtitle: 'éåæ­¤å·¥ä½éæ®µçå³ææ¥èªå°¾ç«¯',
        pinSession: 'éé¸å·¥ä½éæ®µ',
        unpinSession: 'åæ¶éé¸',
        pinLimitExceeded: ({ count }: { count: number }) => `æå¤å¯éé¸ ${count.toLocaleString()} åå·¥ä½éæ®µãè«åæ¶éé¸å¦ä¸åå·¥ä½éæ®µå¾åè©¦ä¸æ¬¡ã`,
        viewMachine: 'æ¥çè£ç½®',
        viewMachineSubtitle: 'æ¥çè£ç½®è©³æåå·¥ä½éæ®µ',
        killSessionSubtitle: 'ç«å³çµæ­¢å·¥ä½éæ®µ',
        stopSessionSubtitle: 'åæ­¢å·¥ä½éæ®µç¨åº',
        archiveSessionSubtitle: 'å°æ­¤å·¥ä½éæ®µç§»è³å°å­',
        archivedSessions: 'å·²å°å­å·¥ä½éæ®µ',
        inactiveAndArchivedSessions: 'éæ´»èºèå·²å°å­å·¥ä½éæ®µ',
        unarchiveSession: 'åæ¶å°å­å·¥ä½éæ®µ',
        unarchiveSessionConfirm: 'æ¨ç¢ºå®è¦åæ¶å°å­æ­¤å·¥ä½éæ®µåï¼',
        unarchiveSessionSubtitle: 'å°æ­¤å·¥ä½éæ®µç§»åå°éä½¿ç¨ä¸­',
        failedToUnarchiveSession: 'åæ¶å°å­å·¥ä½éæ®µå¤±æ',
        metadata: 'ä¸­ç¹¼è³æ',
        host: 'ä¸»æ©',
        path: 'è·¯å¾',
        operatingSystem: 'ä½æ¥­ç³»çµ±',
        processId: 'èçç¨åº ID',
        happyHome: 'Happier ä¸»ç®é',
        copyMetadata: 'è¤è£½ä¸­ç¹¼è³æ',
        copyDebugInformation: 'è¤è£½è³è¨',
        sessionInformation: "å·¥ä½éæ®µè³è¨",
        happierSessionId: "Happier å·¥ä½éæ®µ ID",
        providerSessionId: ({ provider }: { provider: string }) => `${provider} å·¥ä½éæ®µ ID`,
        debugInformationCopyLabel: 'è³è¨',
        providerSessionLogs: ({ provider }: { provider: string }) => `${provider} å·¥ä½éæ®µæ¥èª`,
        agentState: 'Agent çæ',
        controlledByUser: 'ä½¿ç¨èæ§å¶',
        pendingRequests: 'å¾èçè«æ±',
        activity: 'æ´»å',
        thinking: 'æèä¸­',
        thinkingSince: 'æèéå§æé',
        thinkingLevel: 'æèç­ç´',
        peerReportFrom: ({ name }: { name: string }) => `ä¾èª${name}çå ±å`,
        peerMessageFrom: ({ name }: { name: string }) => `ä¾èª${name}çè¨æ¯`,
        peerUnnamedSender: 'å¦ä¸åä»£ç',
        cliVersion: 'CLI çæ¬',
        cliVersionOutdated: 'éè¦æ´æ° CLI',
        cliVersionOutdatedMessage: ({ currentVersion, requiredVersion }: { currentVersion: string; requiredVersion: string }) =>
            `å·²å®è£çæ¬ ${currentVersion}ãè«æ´æ°å° ${requiredVersion} ææ´é«çæ¬`,
        updateCliInstructions: 'è«å·è¡ happier self update',
        deleteSession: 'åªé¤å·¥ä½éæ®µ',
        deleteSessionSubtitle: 'æ°¸ä¹åªé¤æ­¤å·¥ä½éæ®µ',
        deleteSessionConfirm: 'æ°¸ä¹åªé¤å·¥ä½éæ®µï¼',
        deleteSessionWarning: 'æ­¤æä½ç¡æ³å¾©åãèæ­¤å·¥ä½éæ®µç¸éçææè¨æ¯åè³æå°è¢«æ°¸ä¹åªé¤ã',
        stopAndDeleteSession: "åæ­¢ä¸¦åªé¤",
        stopAndDeleteSessionWarning: "éå°åæ­¢å·¥ä½éæ®µï¼ä¸¦æ°¸ä¹åªé¤å¶ææè¨æ¯åè³æãæ­¤æä½ç¡æ³å¾©åã",
        failedToDeleteSession: 'åªé¤å·¥ä½éæ®µå¤±æ',
        sessionDeleted: 'å·¥ä½éæ®µåªé¤æå',
        forkSession: 'åæ¯å·¥ä½éæ®µ',
        forkSessionSubtitle: 'å¾ææ°å§å®¹å»ºç«æ°çå·¥ä½éæ®µ',
        newSessionSameSetup: 'ä½¿ç¨ç¸åè¨­å®å»ºç«æ°å·¥ä½éæ®µ',
        newSessionSameSetupSubtitle: 'éç¨æ­¤å·¥ä½éæ®µçæ©å¨ãè³æå¤¾ãå¼æãæ¨¡åèå·¥ä½éæ®µé¸é ã',
        failedToMarkSessionRead: 'å°å·¥ä½éæ®µæ¨çºå·²è®å¤±æ',
        failedToMarkSessionUnread: 'å°å·¥ä½éæ®µæ¨çºæªè®å¤±æ',

    },

    components: {
        emptyMainScreen: {
            // Used by SessionGettingStartedGuidance component
            readyToCode: 'æºåéå§å¯«ç¨å¼ï¼',
            installCli: 'å®è£ Happier CLI',
            runIt: 'å·è¡å®',
            scanQrCode: 'ææ QR Code',
            openCamera: 'éåç¸æ©',
        },
    },

    agentInput: {
        keepKeyboard: { label: "å³éå¾ä¿æéµç¤éå" },
        historyPosition: ({ index, total }: { index: number; total: number }) => `${index} / ${total}`,
        sendOptions: {
            title: "å³éé¸é ",
            sendAndStartAnother: "å³éä¸¦éå§å¦ä¸å",
            sendAndOpen: "å³éä¸¦éåå·¥ä½éæ®µ",
            queue: "å å¥ä½å",
            hint: "é·æé¸æå³éæ¹å¼",
        },
        chipPicker: {
            selectedOptionAccessibilityLabel: ({ option }: { option: string }) => `${option}ãå·²é¸æã`,
        },
        suggestionGroups: {
            files: 'æªæ¡',
            plugins: 'å¤æ',
            sessions: 'å·¥ä½éæ®µ',
            skills: 'æè½',
            commands: 'å½ä»¤',
        },
        nonSteerableSend: {
            title: 'ä»£çç¨å¼å¿ç¢ä¸­',
            modeChangeMessage: 'æ¬éæ¨¡å¼è®æ´ç¡æ³å¥ç¨å°é²è¡ä¸­çååã',
            providerConfigMessage: 'æ­¤æä¾èè¨­å®è®æ´ç¡æ³å¥ç¨å°é²è¡ä¸­çååã',
            specialCommandMessage: 'æ­¤æä»¤ç¡æ³å¨é²è¡ä¸­çååå·è¡ã',
            interruptAndSend: 'ä¸­æ·ä¸¦ç«å³å³é',
            applySettingAndSteer: 'å¥ç¨è¨­å®ä¸¦ç«å³æå¥',
            applyNamedSettingAndSteer: ({ setting, value }: { setting: string; value: string }) => `å¥ç¨ ${setting} â ${value} ä¸¦ç«å³æå¥`,
            steerWithoutApplying: 'ç«å³æå¥ä½ä¸å¥ç¨ï¼å°å¨ä¸ä¸åè¨æ¯æå¥ç¨ï¼',
            queueForAfterTurn: 'æå¥ä½åç­ååçµæ',
        },
        dropToAttach: 'ææ¾ä»¥éå æªæ¡',
        providerUsage: {
            title: 'æä¾èä½¿ç¨é',
            titleForProvider: ({ provider }: { provider: string }) => `${provider} ä½¿ç¨é`,
            activeAccount: ({ account }: { account: string }) => `å¸³èï¼${account}`,
            accessibilityLabel: ({ value }: { value: string }) => `æä¾èä½¿ç¨éï¼${value}`,
            remaining: ({ percent }: { percent: string }) => `å©é¤ ${percent}`,
            remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) => `å©é¤ ${percent} Â· ${reset} å¾éè¨­`,
            usedCount: ({ used, limit }: { used: string; limit: string }) => `å·²ç¨ ${used}/${limit}`,
            duration: {
                now: 'ç¾å¨',
                outdated: 'å·²éæ',
                daysHours: ({ days, hours }: { days: number; hours: number }) => `${days}å¤© ${hours}å°æ`,
                hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) => `${hours}å°æ ${minutes}åé`,
                hours: ({ hours }: { hours: number }) => `${hours}å°æ`,
                minutes: ({ minutes }: { minutes: number }) => `${minutes}åé`,
            },
        },
        usageOverflow: {
            accessibilityLabel: 'é¡¯ç¤ºé±èçä½¿ç¨éè©³ç´°è³è¨',
        },
        permissionMode: {
            nativeModeOverrides: ({ mode }: { mode: string }) => `ä»£çç¨å¼æ¨¡å¼ ${mode} åªåæ¼æ­¤æ¬éè¨­å®ãæ¸é¤æ¨¡å¼è¦å¯«å¾å³å¯ä½¿ç¨æ¬éè¨­å®ã`,
            usePermissionSetting: 'ä½¿ç¨æ¬éè¨­å®',
            title: 'æ¬éæ¨¡å¼',
            default: 'é è¨­',
            acceptEdits: 'æ¥åç·¨è¼¯',
            safeYolo: 'èªå',
            plan: 'è¨ç«æ¨¡å¼',
            bypassPermissions: 'Yolo æ¨¡å¼',
            badgeSafeYolo: 'èªå',
            badgeAcceptAllEdits: 'æ¥åææç·¨è¼¯',
            badgeBypassAllPermissions: 'ç¹éæææ¬é',
            badgePlanMode: 'è¨ç«æ¨¡å¼',
        },
        agent: {
            claude: 'Claude',
            codex: 'Codex',
            customAcp: 'èªè¨ ACP',
            gemini: 'Gemini',
            copilot: 'Copilot',
            cursor: 'Cursor',
            grok: 'Grok',
        },
          model: {
              title: 'æ¨¡å',
              useCliSettings: 'ä½¿ç¨ CLI è¨­å®',
              configureInCli: 'å¨ CLI è¨­å®ä¸­éç½®æ¨¡å',
              running: ({ model }: { model: string }) => `å·è¡ä¸­ï¼${model}`,
              lastUsed: ({ model }: { model: string }) => `ä¸æ¬¡ä½¿ç¨ï¼${model}`,
              lastReported: ({ model }: { model: string }) => `ä¸æ¬¡åå ±ï¼${model}`,
              applyTimingNextMessage: 'å¾ä½ çä¸ä¸åè¨æ¯èµ·çæ',
              applyTimingNewSession: 'å¨ä½ éå§æ°çå·¥ä½éæ®µæçæ',
              selectedForResume: 'æ¢å¾©æ­¤å·¥ä½éæ®µæå°ä½¿ç¨æé¸æ¨¡åã',
              extendedContextToggleLabel: '1M ä¸ä¸æ',
              extendedContextToggleDescription: 'çºæ­¤æ¨¡åä½¿ç¨æ´åç 100 è¬ token ä¸ä¸æè¦çªã',
              extendedContextLabel: ({ model }: { model: string }) => `${model} (1M)`,
          },
        codexPermissionMode: {
            title: 'æ¬éæ¨¡å¼',
            default: 'CLI è¨­å®',
            readOnly: 'å¯è®æ¨¡å¼',
            safeYolo: 'èªå',
            yolo: 'YOLO',
            badgeReadOnly: 'å¯è®æ¨¡å¼',
            badgeSafeYolo: 'èªå',
            badgeYolo: 'YOLO',
        },
        codexModel: {
            title: 'CODEX æ¨¡å',
            gpt5CodexLow: 'gpt-5-codex low',
            gpt5CodexMedium: 'gpt-5-codex medium',
            gpt5CodexHigh: 'gpt-5-codex high',
            gpt5Minimal: 'GPT-5 æ¥µç°¡',
            gpt5Low: 'GPT-5 ä½',
            gpt5Medium: 'GPT-5 ä¸­',
            gpt5High: 'GPT-5 é«',
        },
        geminiPermissionMode: {
            title: 'GEMINI æ¬éæ¨¡å¼',
            default: 'é è¨­',
            readOnly: 'å¯è®',
            safeYolo: 'å®å¨ YOLO',
            yolo: 'YOLO',
            badgeReadOnly: 'å¯è®',
            badgeSafeYolo: 'å®å¨ YOLO',
            badgeYolo: 'YOLO',
        },
        context: {
            remaining: ({ percent }: { percent: number }) => `å©é¤ ${percent}%`,
            badgeLabel: 'ä¸ä¸æ',
            windowTitle: 'ä¸ä¸æè¦çª',
            usedDetail: ({ percent, used, total }: { percent: string; used: string; total: string }) =>
                `${percent} â¢ å·²ä½¿ç¨ ${used}/${total} ä¸ä¸æ`,
            description: 'æå¨éè¦æèªåå£ç¸®å¶ä¸ä¸æã',
        },
        suggestion: {
            fileLabel: 'æªæ¡',
            folderLabel: 'è³æå¤¾',
        },
        mode: {
            sectionTitle: 'æ¨¡å¼',
            badge: ({ name }: { name: string }) => `æ¨¡å¼ï¼${name}`,
            badgePending: ({ name }: { name: string }) => `æ¨¡å¼ï¼${name}ï¼å¾èçï¼`,
            refreshModesA11y: 'éæ°æ´çæ¨¡å¼',
            pendingSwitching: ({ from, to }: { from: string; to: string }) => `å¾èçï¼å¾ ${from} åæå° ${to}`,
            currentMode: ({ name }: { name: string }) => `ç®åï¼${name}`,
            loadingModes: 'æ­£å¨è¼å¥æ¨¡å¼â¦',
            refreshingModes: 'æ­£å¨éæ°æ´çæ¨¡å¼â¦',
            useDefaultModeHint: 'ä½¿ç¨æ­¤ä»£ççé è¨­æ¨¡å¼ã',
            startIn: ({ name }: { name: string }) => `éå§æ¼ï¼${name}`,
            build: 'æ§å»º',
            buildDescription: 'é è¨­è¡çº',
            plan: 'è¨ç«',
            planDescription: 'åæè',
        },
        acp: {
            modeSectionTitle: 'æ¨¡å¼',
            refreshModesA11y: 'éæ°æ´çæ¨¡å¼',
            pendingSwitching: ({ from, to }: { from: string; to: string }) => `å¾èçï¼å¾ ${from} åæå° ${to}`,
            currentMode: ({ name }: { name: string }) => `ç®åï¼${name}`,
            loadingModes: 'æ­£å¨è¼å¥æ¨¡å¼â¦',
            refreshingModes: 'æ­£å¨éæ°æ´çæ¨¡å¼â¦',
            useDefaultModeHint: 'ä½¿ç¨æ­¤ä»£ççé è¨­æ¨¡å¼ã',
            startIn: ({ name }: { name: string }) => `éå§æ¼ï¼${name}`,
            optionsSectionTitle: 'é¸é ',
            currentValue: ({ value }: { value: string }) => `ç®åï¼${value}`,
            pendingValue: ({ current, requested }: { current: string; requested: string }) => `å¾èçï¼${current} â ${requested}`,
            optionOverriddenBy: ({ name }: { name: string }) => `å·²è¢« ${name} è¦å¯«`,
        },
        noMachinesAvailable: 'ç¡è£ç½®',
    },

    machineLauncher: {
        showLess: 'é¡¯ç¤ºæ´å°',
        showAll: ({ count }: { count: number }) => `é¡¯ç¤ºå¨é¨ (${count} åè·¯å¾)`,
        enterCustomPath: 'è¼¸å¥èªè¨è·¯å¾',
        offlineUnableToSpawn: 'ç¡æ³çææ°å·¥ä½éæ®µï¼å·²é¢ç·',
    },

    sidebar: {
        sessionsTitle: 'Happier',
    },

    toolView: {
        open: 'éåè©³ç´°è³æ',
        expand: 'å±é/æºç',
        input: 'è¼¸å¥',
        output: 'è¼¸åº',
        payloadTruncated: 'çºäºæè½ï¼å·²æªæ·å¤§åè² è¼ã',
        showFullPayload: 'é¡¯ç¤ºå®æ´è² è¼',
        showLessPayload: 'é¡¯ç¤ºè¼å°',
    },

    tools: {
        common: {
            more: ({ count }: { count: number }) => `+${count} æ´å¤`,
            elapsedSeconds: ({ seconds }: { seconds: string }) => `${seconds}s`,
            unknownToolTitle: 'å·¥å·',
        },
        taskOutputView: {
            waitingForTask: 'æ­£å¨ç­å¾èæ¯å·¥ä½å®æã',
        },
        taskStopView: {
            stoppedCommandLabel: 'å·²åæ­¢çå½ä»¤',
        },
        bashView: {
            backgroundNotice: 'å·²è½å¥èæ¯å·è¡ââæ­¤æ­¥é©ä¸æç­å¾å¶å®æã',
            commandDiffTitle: 'åå§å½ä»¤',
            commandDiffHint: 'å½ä»¤é è¦½æé±èä¸å°æ®µç¨æ¼æ¸çç°å¢çåç¶´ï¼ä»¥ä¾¿æ´æé±è®ãå®æ´çåå§å½ä»¤å¦ä¸æç¤ºã',
        },
        webFetch: {
            httpStatus: ({ status }: { status: number }) => `HTTP ${status}`,
        },
        codeSearch: {
            aggregateMatchUnavailable: '1 åç¸ç¬¦é ç®ï¼æªæä¾è©³ç´°è³æã',
            aggregateMatchesUnavailable: ({ count }: { count: number }) => `${count} åç¸ç¬¦é ç®ï¼æªæä¾è©³ç´°è³æã`,
            aggregateFilesUnavailable: ({ count }: { count: number }) => `${count} åæªæ¡ï¼æªæä¾è©³ç´°è³æã`,
            detailsUnavailable: 'æå°å·²å®æï¼æªæä¾è©³ç´°è³æã',
            truncated: 'çµæå¯è½å·²æªæ·ã',
        },
        fullView: {
            description: 'æè¿°',
            inputParams: 'è¼¸å¥åæ¸',
            output: 'è¼¸åº',
            error: 'é¯èª¤',
            completed: 'å·¥å·å·²æåå®æ',
            noOutput: 'æªç¢çè¼¸åº',
            running: 'å·¥å·æ­£å¨å·è¡...',
            debug: 'åµé¯',
            show: 'é¡¯ç¤º',
            hide: 'é±è',
            rawJsonDevMode: 'åå§ JSONï¼éç¼æ¨¡å¼ï¼',
        },
        agentTeamView: {
            team: 'åé',
            member: 'æå¡',
            type: 'é¡å',
            content: 'å§å®¹',
            status: 'çæ',
            description: 'æè¿°',
        },
        subAgentRunView: {
            planTitle: 'è¨ç«',
            delegateTitle: 'å§æ´¾',
            reviewDigestTitle: 'å¯©æ¥æè¦',
        },
        workflowActivityView: {
            untitled: 'å·¥ä½æµç¨',
            loading: 'è¼å¥ä¸­â¦',
            unavailable: 'è©³æä¸å¯ç¨',
            noDetail: 'æ«ç¡æ´å¤è©³æ',
            statusActive: 'å·è¡ä¸­',
            statusComplete: 'å·²å®æ',
            statusFailed: 'å¤±æ',
            statusStopped: 'å·²åæ­¢',
            statusInterrupted: 'å·²ä¸­æ·',
            statusBlocked: 'å·²é»å¡',
            statusCancelled: 'å·²åæ¶',
            statusUnknown: 'æªç¥',
            phaseUntitled: 'éæ®µ',
            phaseActivity: 'æ´»å',
            phaseComplete: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} å·²å®æ`,
            phaseActive: ({ count }: { count: number }) => `${count} é²è¡ä¸­`,
            phaseFailed: ({ count }: { count: number }) => `${count} å¤±æ`,
            phaseBlocked: ({ count }: { count: number }) => `${count} é»å¡`,
            phasePending: ({ count }: { count: number }) => `${count} å¾èç`,
            phaseSummary: ({ index, total, complete, agents }: { index: number; total: number; complete: number; agents: number }) => `éæ®µ ${index} / ${total} Â· ${complete}/${agents} åä»£ç`,
            agentFraction: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} åä»£ç`,
            agentsCount: ({ count }: { count: number }) => `${count} åä»£ç`,
            tokens: ({ tokens }: { tokens: string }) => `${tokens} åæ¬æ`,
            toolCalls: ({ count }: { count: number }) => `${count} åå·¥å·`,
            showMore: ({ count }: { count: number }) => `é¡¯ç¤º ${count}`,
            detailShowMore: 'é¡¯ç¤ºæ´å¤',
            detailShowLess: 'æ¶å',
        },
        changeTitleView: {
            titleLabel: 'æ¨é¡',
        },
        enterPlanMode: {
            title: 'å·²é²å¥è¨ç«æ¨¡å¼',
            body: 'ä»£çç¾å¨æå¨æ¡åè¡ååæä¾çµæ§åè¨ç«ãæºåå¥½å¾ï¼ä½ å¯ä»¥é¢éè¨ç«æ¨¡å¼æè«æ±ä¿®æ¹ã',
        },
        structuredResult: {
            exit: 'çµæç¢¼',
            stdout: 'æ¨æºè¼¸åº',
            stderr: 'æ¨æºé¯èª¤',
            diff: 'å·®ç°',
            result: 'çµæ',
            items: 'é ç®',
            more: ({ count }: { count: number }) => `+${count} æ´å¤`,
        },
        taskLikeSummary: {
            createTaskWithSubject: ({ subject }: { subject: string }) => `å»ºç«å­ä»£çï¼${subject}`,
            createTask: 'å»ºç«å­ä»£ç',
            listTasks: 'ååºå­ä»£ç',
            updateTaskWithIdStatus: ({ id, status }: { id: string; status: string }) => `æ´æ°å­ä»£ç ${id} â ${status}`,
            updateTaskWithId: ({ id }: { id: string }) => `æ´æ°å­ä»£ç ${id}`,
            updateTask: 'æ´æ°å­ä»£ç',
        },
        taskView: {
            moreTools: ({ count }: { count: number }) => `+${count} åæ´å¤å·¥å·`,
        },
        workspaceIndexingPermission: {
            defaultTitle: 'å·¥ä½åç´¢å¼',
            description: 'ç´¢å¼å¯å¹«å©ä»£çæ´å¿«æå°ä½ çç¨å¼ç¢¼åº«ä¸¦æä¾æ´æºç¢ºçç­æ¡ãéå¯è½æææå·¥ä½åä¸­çæªæ¡ã',
            optionFallback: 'é¸é ',
            chooseOptionHint: 'è«é¸æä¸æ¹çé¸é ä»¥ç¹¼çºã',
        },
        acpHistoryImport: {
            title: 'å¯å¥å·¥ä½éæ®µæ­·å²è¨éï¼',
            defaultNote: 'æ­¤å·¥ä½éæ®µæ­·å²è¨éè Happier ä¸­æ¢æå§å®¹ä¸åãå¯å¥å¯è½æç¢çéè¤é ã',
            counts: {
                local: ({ count }: { count: number }) => `æ¬æ©ï¼${count}`,
                remote: ({ count }: { count: number }) => `é ç«¯ï¼${count}`,
            },
            preview: {
                localTail: 'æ¬æ©ï¼å°¾ç«¯ï¼',
                remoteTail: 'é ç«¯ï¼å°¾ç«¯ï¼',
                unknownRole: 'æªç¥',
            },
            actions: {
                import: 'å¯å¥',
                skip: 'è·³é',
            },
        },
        multiEdit: {
            editNumber: ({ index, total }: { index: number; total: number }) => `ç·¨è¼¯ ${index}/${total}`,
            replaceAll: 'å¨é¨åä»£',
            summaryEdits: ({ count }: { count: number }) => `${count} æ¬¡ç·¨è¼¯`,
        },
        subAgentTitle: ({ label }: { label: string }) => `${label}ä»£ç`,
        names: {
            task: 'ä»»å',
            subAgent: 'å­ä»£ç',
            terminal: 'çµç«¯æ©',
            searchFiles: 'æå°æªæ¡',
            search: 'æå°',
            searchContent: 'æå°å§å®¹',
            listFiles: 'ååºæªæ¡',
            planProposal: 'è¨ç«ææ¡',
            readFile: 'è®åæªæ¡',
            editFile: 'ç·¨è¼¯æªæ¡',
            writeFile: 'å¯«å¥æªæ¡',
            fetchUrl: 'åå¾ URL',
            readNotebook: 'è®å Notebook',
            editNotebook: 'ç·¨è¼¯ Notebook',
            todoList: 'å¾è¾¦æ¸å®',
            webSearch: 'ç¶²é æå°',
            reasoning: 'æ¨ç',
            applyChanges: 'æ´æ°æªæ¡',
            viewDiff: 'å·®ç°',
            turnDiff: 'ååå·®ç°',
            question: 'åé¡',
            changeTitle: 'è®æ´æ¨é¡',
            switchMode: 'åææ¨¡å¼',
            taskOutput: 'ä»»åè¼¸åº',
            taskStop: 'åæ­¢ä»»å',
        },
        geminiExecute: {
            cwd: ({ cwd }: { cwd: string }) => `ð ${cwd}`,
        },
        desc: {
            terminalCmd: ({ cmd }: { cmd: string }) => `çµç«¯æ©ï¼å½ä»¤ï¼${cmd}ï¼`,
            searchPattern: ({ pattern }: { pattern: string }) => `æå°ï¼æ¨¡å¼ï¼${pattern}ï¼`,
            searchPath: ({ basename }: { basename: string }) => `æå°ï¼è·¯å¾ï¼${basename}ï¼`,
            fetchUrlHost: ({ host }: { host: string }) => `åå¾ URLï¼ä¸»æ©ï¼${host}ï¼`,
            editNotebookMode: ({ path, mode }: { path: string; mode: string }) => `ç·¨è¼¯ Notebookï¼æªæ¡ï¼${path}ï¼æ¨¡å¼ï¼${mode}ï¼`,
            todoListCount: ({ count }: { count: number }) => `å¾è¾¦æ¸å®ï¼æ¸éï¼${count}ï¼`,
            webSearchQuery: ({ query }: { query: string }) => `ç¶²é æå°ï¼æ¥è©¢ï¼${query}ï¼`,
            grepPattern: ({ pattern }: { pattern: string }) => `grepï¼æ¨¡å¼ï¼${pattern}ï¼`,
            multiEditEdits: ({ path, count }: { path: string; count: number }) => `${path}ï¼${count} èç·¨è¼¯ï¼`,
            readingFile: ({ file }: { file: string }) => `æ­£å¨è®å ${file}`,
            writingFile: ({ file }: { file: string }) => `æ­£å¨å¯«å¥ ${file}`,
            modifyingFile: ({ file }: { file: string }) => `æ­£å¨ä¿®æ¹ ${file}`,
            modifyingFiles: ({ count }: { count: number }) => `æ­£å¨ä¿®æ¹ ${count} åæªæ¡`,
            modifyingMultipleFiles: ({ file, count }: { file: string; count: number }) => `${file} èå¦å¤ ${count} å`,
            showingDiff: 'é¡¯ç¤ºè®æ´',
            turnDiffRecap: 'æ¬ååè®æ´æè¦',
        },
        askUserQuestion: {
            submit: 'æäº¤ç­æ¡',
            dismiss: 'ééåé¡',
            dismissed: 'åé¡å·²éé',
            submissionFailures: {
                unconfirmed: 'Happier ç¡æ³ç¢ºèªä½ çåç­ãè«éè©¦ï¼æéå Claude çµç«¯æ¥çã',
            },
            claudeDialogNotice: {
                header: 'Claude å°è©±æ¡',
                question: 'Claude æ­£å¨é¡¯ç¤ºå°è©±æ¡ãè«éåçµç«¯æ©æ¥çä¸¦é¸æå¦ä½ç¹¼çºã',
                openTerminal: 'éåçµç«¯æ©',
                description: 'å¨ Claude çµç«¯æ©ä¸­æ¥çä¸¦åç­è©²å°è©±æ¡ã',
            },
            multipleQuestions: ({ count }: { count: number }) => `${count} ååé¡`,
            other: 'å¶ä»',
            otherDescription: 'è¼¸å¥ä½ èªå·±çç­æ¡',
            otherPlaceholder: 'è¼¸å¥ä½ çç­æ¡...',
        },
        exitPlanMode: {
        selectionLimit: ({ count }: { count: number }) => `æå¤å¯é¸æ ${count} åç­æ¡ãåæ¶é¸æä¸åç­æ¡å¾å¯é¸æå¶ä»ç­æ¡ã`,
            approve: 'æ¹åè¨ç«',
            reject: 'æçµ',
            requestChanges: 'è¦æ±ä¿®æ¹',
            planMissing: 'æªæä¾è¨ç«æå­ãè«æ¥çä¸æ¹è¨æ¯ä¸­çè¨ç«ï¼æè«ä»£çå¨å¯©æ¹è«æ±ä¸­åå«è¨ç«æå­ã',
            requestChangesPlaceholder: 'åè¨´ Claude ä½ å¸æå¦ä½ä¿®æ¹éåè¨ç«â¦',
            requestChangesSend: 'éåºåé¥',
            requestChangesEmpty: 'è«å¡«å¯«ä½ å¸æä¿®æ¹çå§å®¹ã',
            requestChangesFailed: 'è¦æ±ä¿®æ¹å¤±æï¼è«éè©¦ã',
            responded: 'å·²éåºåè¦',
            approvalMessage: 'ææ¹åéåè¨ç«ãè«ç¹¼çºå¯¦ä½ã',
            rejectionMessage: 'æä¸æ¹åéåè¨ç«ãè«ä¿®æ¹å®ï¼æè©¢åæå¸æååªäºæ´æ¹ã',
        },
    },

    files: {
            revealInFiles: "å¨æªæ¡ä¸­é¡¯ç¤º",
            openChanges: "éåè®æ´",
        searchPlaceholder: 'æå°æªæ¡...',
        clearSearchA11y: 'æ¸é¤æå°',
        createFileA11y: 'å»ºç«æªæ¡',
        createFolderA11y: 'å»ºç«è³æå¤¾',
        createFilePromptTitle: 'å»ºç«æªæ¡',
        createFilePromptBody: 'è«è¼¸å¥ç¸å°æ¼å°æ¡æ ¹ç®éçè·¯å¾ã',
        createFileInvalidPath: 'æªæ¡è·¯å¾ç¡æãè«ä½¿ç¨å·¥ä½åå§çç¸å°è·¯å¾ï¼ä¾å¦ src/new-file.tsã',
        createFileFailed: 'å»ºç«æªæ¡å¤±æã',
        createFolderPromptTitle: 'å»ºç«è³æå¤¾',
        createFolderPromptBody: 'è«è¼¸å¥ç¸å°æ¼å°æ¡æ ¹ç®éçè³æå¤¾è·¯å¾ã',
        createFolderInvalidPath: 'è³æå¤¾è·¯å¾ç¡æãè«ä½¿ç¨å·¥ä½åå§çç¸å°è·¯å¾ï¼ä¾å¦ src/new-folderã',
        createFolderFailed: 'å»ºç«è³æå¤¾å¤±æã',
        repositoryTree: {
            actions: {
                copyPath: 'è¤è£½è·¯å¾',
                download: 'ä¸è¼',
                downloadAsZip: 'ä»¥ ZIP ä¸è¼',
                openWith: 'éåæ¹å¼',
                share: 'åäº«',
            },
            dropToUpload: 'ææ¾æªæ¡ä»¥ä¸å³',
            rename: {
                title: 'éæ°å½å',
                body: 'è«è¼¸å¥ç¸å°æ¼å°æ¡æ ¹ç®éçæ°è·¯å¾ã',
                invalidPath: 'è·¯å¾ç¡æãè«ä½¿ç¨å·¥ä½åå§çç¸å°è·¯å¾ï¼ä¾å¦ src/new-file.tsã',
                failed: 'éæ°å½åå¤±æã',
                conflicts: {
                    title: 'ç®æ¨å·²å­å¨',
                    body: ({ path }: { path: string }) => `ã${path}ãå·²å­å¨ãä½ æ³æéº¼èçï¼`,
                },
            },
            deleteFolder: {
                title: 'åªé¤è³æå¤¾ï¼',
                body: ({ path }: { path: string }) => `åªé¤è³æå¤¾ ${path} åå¶ææå§å®¹ï¼`,
                confirm: 'åªé¤è³æå¤¾',
            },
            deleteFile: {
                title: 'åªé¤æªæ¡ï¼',
                body: ({ path }: { path: string }) => `åªé¤æªæ¡ ${path}ï¼`,
            },
            delete: {
                failed: 'åªé¤å¤±æã',
            },
            download: {
                notReady: 'ä¸è¼æ«ä¸å¯ç¨ã',
            },
        },
        changeRow: {
            viewDiffA11y: ({ file }: { file: string }) => `æ¥ç ${file} çå·®ç°`,
            status: {
                untracked: 'æªè¿½è¹¤æªæ¡',
                added: 'æ°æªæ¡',
                deleted: 'å·²åªé¤æªæ¡',
                renamed: 'å·²éæ°å½åæªæ¡',
                copied: 'å·²è¤è£½æªæ¡',
                conflicted: 'è¡çªæªæ¡',
                modified: 'å·²ä¿®æ¹æªæ¡',
            },
        },
        projectLinkPicker: {
            title: 'é£çµå°æ¡æªæ¡',
            searchFailed: 'æå°å¤±æãè«åè©¦ä¸æ¬¡ã',
        },
        detachedHead: 'æ¸¸é¢ HEAD',
        branchSwitchDialog: {
            title: 'åæåæ¯',
            body: 'ä½ ææªæäº¤çè®æ´ãä½ æ³å¦ä½èçï¼',
            leaveTitle: ({ branch }: { branch: string }) => `å°æçè®æ´çå¨ ${branch}`,
            leaveSubtitle: 'å¨ç®ååæ¯å»ºç« stash ä¸¦åæã',
            bringTitle: ({ branch }: { branch: string }) => `å°æçè®æ´å¸¶å° ${branch}`,
            bringSubtitle: 'åè©¦åæä¸¦æè®æ´å¸¶å°æ°åæ¯ã',
        },
        branchMenu: {
            openA11y: 'éååæ¯é¸å®',
            failedToLoad: 'è¼å¥åæ¯å¤±æã',
            unavailable: 'åæ¯æ¸å®ä¸å¯ç¨',
            empty: 'æ¾ä¸å°åæ¯',
            searchPlaceholder: 'æå°åæ¯...',
            category: {
                actions: 'æä½',
                branches: 'åæ¯',
                worktrees: 'å·¥ä½æ¨¹',
                remote: 'é ç«¯',
                local: 'æ¬å°',
                options: 'é¸é ',
            },
            publish: {
                title: 'ç¼ä½åæ¯',
                subtitle: 'å°ç®ååæ¯æ¨éå°ä¸æ¸¸é ç«¯åæ¯',
                short: 'ç¼ä½',
                failed: 'ç¼ä½åæ¯å¤±æã',
            },
            create: {
                title: 'å»ºç«åæ¯',
                subtitle: ({ name }: { name: string }) => `å»ºç« "${name}"`,
                failed: 'å»ºç«åæ¯å¤±æã',
            },
            switch: {
                failed: 'åæåæ¯å¤±æã',
            },
            branch: {
                upstream: ({ upstream }: { upstream: string }) => `ä¸æ¸¸ï¼${upstream}`,
            },
            remotes: {
                show: 'é¡¯ç¤ºé ç«¯åæ¯',
                hide: 'é±èé ç«¯åæ¯',
                subtitle: 'å¨æ¸å®ä¸­åå«é ç«¯åæ¯',
            },
            pullRequests: {
                checkoutLocalTitle: 'ç°½åº pull request',
                checkoutLocalSubtitle: 'è²¼ä¸ PR æ merge request URLãç·¨èæ checkout æä»¤ã',
                openWorktreeTitle: 'å¨å·¥ä½æ¨¹ä¸­éå pull request',
                openWorktreeSubtitle: 'å¨ç¨ç«çå·¥ä½æ¨¹ä¸­æºå pull requestï¼ä¸¦å¨é£è£¡éå§å·¥ä½éæ®µã',
                promptTitle: 'Pull request åç§',
                promptBody: 'è²¼ä¸ pull request æ merge request URLãç·¨èæ checkout æä»¤ã',
                promptPlaceholder: 'https://github.com/owner/repo/pull/123',
                invalidReferenceBody: 'è«è¼¸å¥ææç pull request æ merge request åç§ã',
                checkoutFailed: 'ç°½åº pull request å¤±æã',
                worktreeFailed: 'æºå pull request å·¥ä½æ¨¹å¤±æã',
            },
            indexLock: {
                title: 'ç§»é¤éæç Git éå®ï¼',
                body: 'Git åå ±å­å¨ç´¢å¼éå®ãå¦ææ²æå¶ä» Git æä»¤æ­£å¨å·è¡ï¼Happier å¯ä»¥ç§»é¤éæéå®ä¸¦éè©¦ã',
                confirm: 'ç§»é¤éå®ä¸¦éè©¦',
                recoveryFailed: 'ç§»é¤ Git ç´¢å¼éå®å¤±æã',
            },
            stashOverwrite: {
                title: 'è¦å¯«åæ¯çå²èï¼',
                body: ({ branch }: { branch: string }) => `å·²å­å¨ ${branch} çå²èãè¦è¦å¯«åï¼`,
                confirm: 'è¦å¯«å²è',
            },
        },
        stash: {
            summaryA11y: 'éåå²èè©³æ',
            summaryTitle: 'ç®¡ççå²è',
            detailsTitle: 'ç®¡ççå²è',
            empty: 'æ²æåç®¡çç stashã',
            failedToLoad: 'ç¡æ³è¼å¥ stashã',
            failedToLoadDiff: 'ç¡æ³è¼å¥ stash diffã',
            diffTruncated: 'diff å·²æªæ·ï¼è¼¸åºéå¶ï¼ã',
            writeDisabled: 'åå§ç¢¼æ§å¶å¯«å¥æä½å·²åç¨ã',
            noSelection: 'è«é¸æä¸å stash ä»¥ç¹¼çºã',
            selectA11y: ({ stash }: { stash: string }) => `é¸æ stash ${stash}`,
            restore: 'éå',
            discard: 'ä¸æ£',
            restoreFailed: 'ç¡æ³éå stashã',
            discardFailed: 'ç¡æ³ä¸æ£ stashã',
            restoreConfirm: {
                title: 'éåå·²æ«å­çè®æ´ï¼',
                body: 'å°æ stash ä¸­çè®æ´å¥ç¨å°ä½ çå·¥ä½ç®éãè¡çªå¯è½éè¦æåè§£æ±ºã',
                confirm: 'éå',
            },
            discardConfirm: {
                title: 'ä¸æ£å·²æ«å­çè®æ´ï¼',
                body: 'éå°æ°¸ä¹åªé¤æ­¤ stashã',
                confirm: 'ä¸æ£',
            },
        },
        summary: ({ staged, unstaged }: { staged: number; unstaged: number }) => `${staged} å·²æ«å­ â¢ ${unstaged} æªæ«å­`,
        branchSummary: {
            ahead: 'é å',
            behind: 'è½å¾',
            included: 'å·²åå«',
            staged: 'å·²æ«å­',
            pending: 'å¾èç',
            unstaged: 'æªæ«å­',
            upstreamLabel: ({ upstream }: { upstream: string }) => `ä¸æ¸¸ ${upstream}`,
            noUpstream: 'ç¡ä¸æ¸¸',
        },
        stageActions: {
            selectPendingDiffMode: 'é¸æãå¾èçãå·®ç°æ¨¡å¼ä»¥é¸åè¦æäº¤çè¡ã',
            unableToBuildPatchFromSelection: 'ç¡æ³æ ¹ææé¸è¡å»ºç«è£ä¸ã',
            diffChangedRefreshAndReselect: 'å·®ç°å·²è®åï¼è«éæ°æ´çä¸¦éæ°é¸åè¡ã',
        },
        discardChangesFor: ({ path }: { path: string }) => `æ¾æ£ ${path} çè®æ´`,
        commitSelection: {
            addToCommit: 'å å¥æäº¤',
            removeFromCommit: 'å¾æäº¤ä¸­ç§»é¤',
        },
        sourceControlStatus: {
            changedFilesLabel: ({ count }: { count: number }) => `${count} åæªæ¡`,
        },
        repositoryChangedFiles: ({ count }: { count: number }) => `å²å­åº«è®æ´æªæ¡ï¼${count}ï¼`,
        sessionAttributedChanges: ({ count }: { count: number }) => `å·¥ä½éæ®µæ­¸å çè®æ´ï¼${count}ï¼`,
        latestTurnChanges: ({ count }: { count: number }) => `æè¿ä¸è¼ªè®æ´ï¼${count}ï¼`,
        selectedForCommitChanges: ({ count }: { count: number }) => `å·²é¸åæäº¤ï¼${count}ï¼`,
        latestTurnDescription: 'ä¾èªæè¿ä¸æ¬¡å·²å®æè¼ªæ¬¡çæä¾èè®æ´ã',
        otherRepositoryChanges: ({ count }: { count: number }) => `å¶ä»å²å­åº«è®æ´ï¼${count}ï¼`,
        attributionReliabilityHigh: 'æ­¸å ç¡åèçºãå²å­åº«æª¢è¦ä»çºæçµä¾æã',
        attributionReliabilityLimited: 'å¯é æ§æéï¼æ­¤å²å­åº«æå¤åå·¥ä½éæ®µèæ¼æ´»åçæãåé¡¯ç¤ºç´æ¥æ­¸å ã',
        attributionLegendFull: 'direct = ä¾èªæ¬å·¥ä½éæ®µæä½ï¼inferred = åºæ¼å¿«ç§çæ­¸å ',
        attributionLegendDirectOnly: 'direct = ä¾èªæ¬å·¥ä½éæ®µæä½',
        inferredSuppressed: ({ count }: { count: number }) => `å·²æ ${count} åæ¨æ·æªæ¡ä¿çå¨åå²å­åº«è®æ´ä¸­ã`,
        noSessionAttributedChanges: 'ç®åæªåµæ¸¬å°å·¥ä½éæ®µæ­¸å çè®æ´ã',
        noLatestTurnChanges: 'ç®åæªåµæ¸¬å°æè¿ä¸è¼ªçè®æ´ã',
        notRepo: 'ä¸æ¯çæ¬æ§å¶ååº«',
        notUnderSourceControl: 'æ­¤ç®éä¸å¨çæ¬æ§å¶ä¸',
        repositoryInit: {
            initialize: 'åå§åå²å­åº«',
            initializing: 'æ­£å¨åå§åâ¦',
            confirmTitle: 'åå§åå²å­åº«ï¼',
            confirmBody: 'å¨æ­¤è³æå¤¾ä¸­å»ºç« Git å²å­åº«ãç¾ææªæ¡ä¸æè¢«æ«å­ææäº¤ã',
            errors: {
                failed: 'åå§åå²å­åº«å¤±æã',
            },
        },
        searching: 'æ­£å¨æå°æªæ¡...',
        noFilesFound: 'æªæ¾å°æªæ¡',
        noFilesInProject: 'å°æ¡ä¸­æ²ææªæ¡',
        repositoryFolderLoadFailed: 'ç¡æ³è¼å¥è³æå¤¾',
        repositoryCollapseAll: 'å¨é¨æºç',
        commitCreated: "æäº¤å·²å»ºç«",
        commitRefreshFailed: ({ sha }: { sha: string }) => `æäº¤ ${sha} å·²å»ºç«ï¼ä½å²å­åº«éæ°æ´çå¤±æãè«éè©¦éæ°æ´çä»¥æ´æ°çæ¬æ§å¶çæã`,
        refreshingRepository: "æ­£å¨éæ°æ´çå²å­åº«çæâ¦",
        retryRefresh: "éè©¦éæ°æ´ç",
        sourceControlOperationsLog: {
            title: 'æè¿ççæ¬æ§å¶æä½',
            allSessions: 'ææå·¥ä½éæ®µ',
            thisSession: 'æ­¤å·¥ä½éæ®µ',
            emptyThisSession: 'æ­¤å·¥ä½éæ®µæ²ææè¿çæä½ã',
        },
        operationsHistory: {
            recentCommits: 'æè¿æäº¤',
            noCommitsAvailable: 'ç®åæ²æå¯ç¨çæäº¤ã',
            loadMore: 'è¼å¥æ´å¤æäº¤',
        },
        reviewFilterPlaceholder: 'ç¯©é¸æªæ¡...',
        reviewNoMatches: 'æ²æç¬¦åé ç®',
        reviewLargeDiffOneAtATime: 'åµæ¸¬å°è¼å¤§ç diffï¼å°é¨æ²åè¼å¥å·®ç°å§å®¹ã',
        reviewDiffRequestFailed: 'ç¡æ³è¼å¥ diff',
        reviewPreviousHunk: "ä¸ä¸åå·®ç°åå¡",
        reviewNextHunk: "ä¸ä¸åå·®ç°åå¡",
        reviewUnableToLoadDiff: 'ç¡æ³è¼å¥ diff',
        tryDifferentTerm: 'åè©¦ä¸åçæå°è©',
        previousSearchResults: "ä¸ä¸æ¬¡æå°ççµæ",
        searchResults: ({ count }: { count: number }) => `æå°çµæ (${count})`,
        projectRoot: 'å°æ¡æ ¹ç®é',
        stagedChanges: ({ count }: { count: number }) => `å·²æ«å­çæ´æ¹ (${count})`,
        unstagedChanges: ({ count }: { count: number }) => `æªæ«å­çæ´æ¹ (${count})`,
        fileReadFailed: 'è®åæªæ¡å¤±æ',
        androidFileActionsUnavailable: "æ­¤æç¨çæ¬ä¸æ¯æ´ Android æªæ¡æä½ãè«æ´æ° Happier å¾éè©¦ã",
        fileSharingUnavailable: "æ­¤è£ç½®ä¸æ¯æ´æªæ¡åäº«ã",
        fileCleanupFailed: "ç¡æ³åªé¤æ«å­æªæ¡",
        fileTooLargeToPreview: 'æªæ¡éå¤§ï¼ç¡æ³é è¦½',
        fileWriteFailed: 'å¯«å¥æªæ¡å¤±æ',
        fileEditor: {
            experimentalHint: 'ç·¨è¼¯åè½çºå¯¦é©æ§ãå²å­ä»¥å°è®æ´å¯«åå·¥ä½éæ®µ worktreeã',
            frontmatterReadOnly: 'Frontmatter (å¯è®)',
        },
        fileEditingUnsupported: 'é£ç·çå®è­·ç¨å¼ä¸æ¯æ´æªæ¡ç·¨è¼¯ãè«å¨è©²æ©å¨ä¸æ´æ° Happier ä»¥åç¨å¯«å¥æä½ã',
        fileChangedExternally: 'ä½ ç·¨è¼¯æï¼æ­¤æªæ¡å·²å¨ç£ç¢ä¸è®æ´ãèç¨¿å·²ä¿æä¸è®ï¼å²å­åè«æ¥çææ°æªæ¡ã',
        selectionFailed: 'æ´æ°é¸åå¤±æ',
        openReviewCommentsFailed: 'ç¡æ³éåå¯©é±è©è«',
        reviewPreviousFile: "ä¸ä¸åæªæ¡",
                  reviewNextFile: "ä¸ä¸åæªæ¡",
                  reviewComments: {
            title: ({ count }: { count: number }) => `å¯©é±è©è«ï¼${count}ï¼`,
            placeholder: 'æ°å¢å¯©æ¥è©è«â¦',
            jump: 'è·³è½',
            addCommentA11y: 'æ°å¢è©è«',
            closeCommentA11y: 'ééè©è«',
            draftsChipLabel: ({ count }: { count: number }) => `å¯©é±ï¼${count}ï¼`,
            modalSubtitle: 'æ¥çåªäºè©è«æé¨ä¸ä¸åè¨æ¯å³éã',
            modalSummary: ({ included, count }: { included: number; count: number }) => `å·²çºä¸ä¸æ¬¡æç¤ºé¸å ${included}/${count} å`,
            goToComposer: 'åå¾è¨æ¯è¼¸å¥æ¡',
            detachOrDiscardTitle: 'ç§»é¤å¯©é±è©è«ï¼',
            detachOrDiscardBody: 'åé¢æä¿çè©è«ï¼ä½ä¸é¨ä¸ä¸æ¬¡æç¤ºå³éãä¸æ£æåªé¤éäºè©è«ã',
            detachFromPrompt: 'å¾æç¤ºä¸­åé¢',
            errors: {
                empty: 'è©è«ä¸è½çºç©º',
                couldNotMapSelection: 'ç¡æ³å°é¸åå°æå°å·®ç°è¡',
            },
        },
        commitDetails: {
            missingContext: 'ç¼ºå°æäº¤å§å®¹',
            failedToLoadDiff: 'è¼å¥æäº¤å·®ç°å¤±æ',
            diffUnavailableTitle: 'æäº¤å·®ç°ä¸å¯ç¨',
            diffUnavailableHint: 'è«å¾ãæªæ¡ãç«é¢éæ°éåè©²æäº¤ã',
            commitLabel: 'æäº¤',
            running: ({ operation }: { operation: string }) => `å·è¡ä¸­ï¼${operation}`,
            revert: {
                title: 'åéæäº¤',
                button: 'åéæäº¤',
                confirm: 'åé',
                success: 'æäº¤å·²æååé',
                failed: 'åéæäº¤å¤±æ',
            },
        },
        commitRevertUnavailable: 'æ­¤æäº¤ç¡æ³åéã',
	        commitMessageEditor: {
	            placeholder: 'æäº¤è¨æ¯',
	            generate: 'ç¢ç',
	            generating: 'æ­£å¨ç¢çâ¦',
	            applySuggestion: 'å¥ç¨å»ºè­°',
	            suggestionReady: 'å»ºè­°å·²æºåå¥½ãè¦å¥ç¨åï¼',
	            commit: 'æäº¤',
	            generateFailed: 'ç¢çæäº¤è¨æ¯å¤±æ',
	            generatorDisabled: 'æäº¤è¨æ¯ç¢çå¨å·²åç¨',
	        },
        commitAdjacentPush: {
            accessibilityLabel: ({ target }: { target: string }) => `Push å° ${target}`,
            confirm: {
                title: 'æ¨éæ¬æ©æäº¤ï¼',
                body: ({ target }: { target: string }) => `å°ä½ çæ¬æ©æäº¤æ¨éå° ${target}ã`,
                push: 'æ¯',
                notNow: 'å¦',
                pushAndDontAskAgain: 'Push ä¸ä¸åè©¢å',
            },
        },
        loadingFile: ({ fileName }: { fileName: string }) => `æ­£å¨è¼å¥ ${fileName}...`,
        binaryFile: 'äºé²ä½æªæ¡',
        videoPreview: 'å½±çé è¦½',
        imagePreviewTooLarge: 'åçé è¦½å¤ªå¤§ï¼ç¡æ³é¡¯ç¤º',
        sessionMedia: {
          generatedImageA11y: ({ name }: { name: string }) => `éåçæçåç ${name}`,
          attachmentImageA11y: ({ name }: { name: string }) => `éåéä»¶åç ${name}`,
          toolArtifactImageA11y: ({ name }: { name: string }) => `éåå·¥å·ç¢ç©åç ${name}`,
          imageUnavailable: 'åçç¡æ³ä½¿ç¨',
        },
        cannotDisplayBinary: 'ç¡æ³é¡¯ç¤ºäºé²ä½æªæ¡å§å®¹',
        diff: 'å·®ç°',
        file: 'æªæ¡',
        markdown: 'Markdown',
        diffModes: {
            pending: 'å¾èç',
            included: 'å·²åå«',
            combined: 'åä½µ',
        },
        fileActions: {
            selectEntireFileForCommit: 'é¸åæ´åæªæ¡é²è¡æäº¤',
            selectLines: 'é¸åè¡',
            selectForCommit: 'é¸æç¨æ¼æäº¤',
            selectFilesToCommit: 'é¸æè¦æäº¤çæªæ¡',
            stageFile: 'æ«å­æªæ¡',
            removeFromSelection: 'å¾é¸æä¸­ç§»é¤',
            removeFromCommitSelection: 'å¾æäº¤é¸æä¸­ç§»é¤',
            unstageFile: 'åæ¶æ«å­',
            selectionHint: 'é¸æãå·²åå«ãæãå¾èçãä»¥åç¨è¡é¸æã',
            selectedLines: {
                selectLinesForCommit: 'é¸æè¡ç¨æ¼æäº¤',
                stageSelectedLines: 'æ«å­æé¸è¡',
                unstageSelectedLines: 'åæ¶æ«å­æé¸è¡',
            },
            clearSelection: 'æ¸é¤é¸æ',
        },
	        toolbar: {
	            changedFiles: 'è®æ´çæªæ¡',
	            projectFiles: "å°æ¡",
	            allFiles: "æææªæ¡",
	            projectFilesUnavailable: "æ­¤èç¡æ³ä½¿ç¨å°æ¡ç¯©é¸ãæ­£å¨é¡¯ç¤ºæææªæ¡ã",
	            hiddenFiles: 'é¡¯ç¤ºé±èæªæ¡',
	            details: 'è©³ç´°è³æ',
	            upload: 'ä¸å³',
	            uploadFiles: 'ä¸å³æªæ¡',
	            uploadFolder: 'ä¸å³è³æå¤¾',
            allRepositoryFiles: 'å²å­åº«ä¸­çæææªæ¡',
            repositoryView: 'å²å­åº«æª¢è¦',
            selectedForCommitView: 'å·²é¸åæäº¤',
            turnView: 'è¼ªæ¬¡æª¢è¦',
            sessionView: 'å·¥ä½éæ®µæª¢è¦',
            view: 'æª¢è¦',
            review: 'å¯©é±',
            list: 'æ¸å®',
            scm: 'Git',
        },
        transfers: {
            preparingUpload: ({ count }: { count: number }) => `æ­£å¨æºåä¸å³ï¼${count} åæªæ¡ï¼â¦`,
            uploading: ({ completed, total, uploaded, totalBytes }: { completed: number; total: number; uploaded: string; totalBytes: string }) =>
                `æ­£å¨ä¸å³ ${completed}/${total} Â· ${uploaded} / ${totalBytes}`,
            downloading: ({ name, downloaded, totalBytes }: { name: string; downloaded: string; totalBytes: string }) =>
                `æ­£å¨ä¸è¼ ${name} Â· ${downloaded} / ${totalBytes}`,
        },
        upload: {
            conflicts: {
                title: 'ä¸å³è¡çª',
                body: ({ conflictCount, totalCount }: { conflictCount: number; totalCount: number }) =>
                    `${conflictCount}/${totalCount} åæªæ¡å·²å­å¨ãè¦å¦ä½èçï¼`,
                keepBoth: {
                    title: 'ä¿çå©è',
                    subtitle: 'å¨è¡çªåç¨±å¾å ä¸ã (1)ããã (2)ãâ¦',
                },
                replace: {
                    title: 'åä»£',
                    subtitle: 'è¦å¯«æ¢ææªæ¡ã',
                },
                skip: {
                    title: 'è·³é',
                    subtitle: 'åªä¸å³ä¸å­å¨çæªæ¡ã',
                },
            },
        },
        fileEmpty: 'æªæ¡çºç©º',
        noChanges: 'æ²æè¦é¡¯ç¤ºçæ´æ¹',
        sourceControlOperations: {
            title: 'çæ¬æ§å¶',
            actorThisSession: 'æ­¤å·¥ä½éæ®µ',
            actorSession: ({ sessionIdPrefix }: { sessionIdPrefix: string }) => `å·¥ä½éæ®µ ${sessionIdPrefix}`,
            running: ({ operation, actor }: { operation: string; actor: string }) => `å·è¡ä¸­ï¼${operation} Â· ${actor}`,
            lockedBy: ({ actor }: { actor: string }) => `çæ¬æ§å¶æä½å·²ç± ${actor} éå®ã`,
            globalLock: 'æä½æ«æè¢«éå®ï¼å çºå¦ä¸åå·¥ä½éæ®µæ­£å¨å·è¡çæ¬æ§å¶å½ä»¤ã',
            selection: ({ count }: { count: number }) =>
                count === 1
                    ? 'å·²é¸å 1 åæªæ¡ä»¥ä¾ä¸ä¸æ¬¡æäº¤ã'
                    : `å·²é¸å ${count} åæªæ¡ä»¥ä¾ä¸ä¸æ¬¡æäº¤ã`,
            clear: 'æ¸é¤',
            conflictsDetected: 'åµæ¸¬å°è¡çªãå¨è¡çªè§£æ±ºä¹åï¼æäº¤ãæåèæ¨éå°è¢«é»æ­¢ã',
            actions: {
                fetch: 'åå¾',
                pull: 'æå',
                push: 'æ¨é',
            },
            blockedHints: {
                lock: 'éå®',
                commitBlocked: 'æäº¤è¢«é»æ­¢',
                pullBlocked: 'æåè¢«é»æ­¢',
                pushBlocked: 'æ¨éè¢«é»æ­¢',
            },
            update: {
                remotes: {
                    title: 'é ç«¯',
                    empty: 'æ­¤å²å­åº«å°æªè¨­å®é ç«¯ã',
                    addTitle: 'æ°å¢é ç«¯',
                    editTitle: ({ name }: { name: string }) => `ç·¨è¼¯ ${name}`,
                    add: 'æ°å¢é ç«¯',
                    remove: 'ç§»é¤',
                    nameLabel: 'é ç«¯åç¨±',
                    fetchUrlLabel: 'æå URL',
                    pushUrlLabel: 'æ¨é URL',
                    namePlaceholder: 'origin',
                    fetchUrlPlaceholder: 'æå URL',
                    pushUrlPlaceholder: 'Push URLï¼é¸å¡«ï¼',
                    noFetchUrl: 'ç¡ Fetch URL',
                    removeConfirmTitle: 'ç§»é¤é ç«¯ï¼',
                    removeConfirmBody: ({ name }: { name: string }) =>
                        `å¾æ­¤å²å­åº«ç§»é¤ ${name}ï¼`,
                    errors: {
                        nameRequired: 'è«è¼¸å¥é ç«¯åç¨±ã',
                        fetchUrlRequired: 'è«è¼¸å¥ Fetch URLã',
                        addFailed: 'æ°å¢é ç«¯å¤±æã',
                        saveFailed: 'æ´æ°é ç«¯å¤±æã',
                        removeFailed: 'ç§»é¤é ç«¯å¤±æã',
                    },
                },
                publishRepository: {
                    title: 'ç¼ä½å° GitHub',
                    body: 'å»ºç« GitHub å²å­åº«ä¸¦å°å¶æ°å¢çº originã',
                    ownerLabel: 'ææè',
                    repositoryNameLabel: 'å²å­åº«åç¨±',
                    repositoryNamePlaceholder: 'å²å­åº«åç¨±',
                    visibilityLabel: 'å¯è¦åº¦',
                    private: 'ç§æ',
                    public: 'å¬é',
                    internal: 'å§é¨',
                    remoteKindLabel: 'é ç«¯ URL',
                    httpsRemote: 'HTTPS é ç«¯',
                    sshRemote: 'SSH é ç«¯',
                    originConflictLabel: 'ç¾æ origin',
                    keepOrigin: 'ä¸åä»£',
                    setOriginUrl: 'è¨­å® origin URL',
                    pushCurrentBranch: 'æ¨éç®ååæ¯',
                    publish: 'ç¼ä½å²å­åº«',
                    publishing: 'æ­£å¨ç¼ä½â¦',
                    noTargets: 'é£æ¥ GitHub æä½¿ç¨ gh CLI ç»å¥ä»¥ç¼ä½æ­¤å²å­åº«ã',
                    errors: {
                        targetRequired: 'è«é¸æ GitHub å¸³æ¶æçµç¹ã',
                        nameRequired: 'è«è¼¸å¥å²å­åº«åç¨±ã',
                        loadTargetsFailed: 'è¼å¥ GitHub ç¼ä½ç®æ¨å¤±æã',
                        publishFailed: 'ç¼ä½å²å­åº«å¤±æã',
                    },
                },
                branchIntegration: {
                    title: 'åä½µåè®åº',
                    sourceLabel: 'ä¾æºåæ¯',
                    sourcePlaceholder: 'åæ¯æé ç«¯åç§',
                    merge: 'åä½µ',
                    rebase: 'è®åº',
                    continue: 'ç¹¼çº',
                    abort: 'ä¸­æ­¢',
                    operationInProgress: ({ operation, source }: { operation: string; source: string }) =>
                        `æ­£å¨å¾ ${source} å·è¡ ${operation}`,
                    errors: {
                        sourceRequired: 'è«è¼¸å¥ä¾æºåæ¯æåç§ã',
                        mergeFailed: 'åä½µåæ¯å¤±æã',
                        rebaseFailed: 'è®åºåæ¯å¤±æã',
                        continueFailed: 'ç¹¼çºæä½å¤±æã',
                        abortFailed: 'ä¸­æ­¢æä½å¤±æã',
                    },
                },
                pullRequests: {
                    title: 'æåè«æ±',
                    readyTitle: 'å¯ä»¥éåæåè«æ±',
                    view: 'æ¥ç PR',
                    openOrReuse: 'éåæéç¨ PR',
                    pushAndOpen: 'æ¨éä¸¦éå PR',
                    createFeatureBranch: 'å»ºç«åè½åæ¯',
                    createFeatureBranchAndOpen: 'å»ºç«åæ¯ä¸¦éå PR',
                    featureBranchPromptTitle: 'åè½åæ¯åç¨±',
                    featureBranchPromptBody: 'Happier æåç°½åºæ­¤åæ¯åç¹¼çºã',
                    defaultBranchRequiresFeature: 'å¾é è¨­åæ¯éåæåè«æ±åï¼è«åå»ºç«åè½åæ¯ã',
                    defaultBranchDenied: 'ä¸è½ç´æ¥å¾é è¨­åæ¯éåæåè«æ±ã',
                    states: {
                        ready: 'å°±ç·',
                        open: 'å·²éå',
                        closed: 'å·²éé',
                        merged: 'å·²åä½µ',
                    },
                    status: {
                        creating: 'æ­£å¨éåæåè«æ±â¦',
                        creatingFeatureBranch: 'æ­£å¨å»ºç«åè½åæ¯â¦',
                        creatingFeatureBranchPullRequest: 'æ­£å¨å»ºç«åè½åæ¯ä¸¦éåæåè«æ±â¦',
                        pushingAndCreating: 'æ­£å¨æ¨éåæ¯ä¸¦éåæåè«æ±â¦',
                    },
                    unavailable: {
                        notRepositoryTitle: 'æªåµæ¸¬å°å²å­åº«',
                        notRepositoryBody: 'ç¶æ­¤å·¥ä½éæ®µé£æ¥å°åå§ç¢¼æ§å¶å²å­åº«æï¼æé¡¯ç¤ºæåè«æ±æä½ã',
                        unknownProviderTitle: 'æªåµæ¸¬å°è¨ç®¡æä¾è',
                        unknownProviderBody: 'æ°å¢ GitHubãGitLab æ Bitbucket é ç«¯ä»¥åç¨æåè«æ±æä½ã',
                        noBranchTitle: 'æªé¸æåæ¯',
                        noBranchBody: 'éåæåè«æ±åè«åç°½åºä¸ååæ¯ã',
                        detachedHeadTitle: 'åé¢ç HEAD',
                        detachedHeadBody: 'éåæåè«æ±åè«åç°½åºä¸ååæ¯ã',
                    },
                    errors: {
                        featureBranchRequired: 'éåæåè«æ±åè«åå»ºç«åè½åæ¯ã',
                        openFailed: 'éåæåè«æ±å¤±æã',
                        branchNameRequired: 'è«è¼¸å¥åè½åæ¯åç¨±ã',
                        createBranchFailed: 'å»ºç«åè½åæ¯å¤±æã',
                        stackedFailed: 'ç¡æ³å®ææåè«æ±æµç¨ã',
                    },
                },
            },
        },
    },

    executionRuns: {
        newRun: {
            headerTitle: 'éå§å·è¡',
            sections: {
                intent: 'æå',
                permissions: 'æ¬é',
                backends: 'å¾ç«¯',
                instructions: 'æä»¤',
            },
            intents: {
                review: 'å¯©é±',
                plan: 'è¨ç«',
                delegate: 'å§æ´¾',
            },
            permissionModes: {
                readOnly: 'å¯è®',
                default: 'é è¨­',
            },
            instructionsPlaceholder: 'å­ä»£çæè©²åä»éº¼ï¼',
            actions: {
                start: 'éå§',
            },
            guidancePreview: 'æå¼é è¦½',
            a11y: {
                startRun: 'éå§å·è¡',
                cancel: 'åæ¶',
                selectIntent: ({ intent }: { intent: string }) => `é¸ææå ${intent}`,
                selectPermissionMode: ({ mode }: { mode: string }) => `é¸ææ¬é ${mode}`,
                toggleBackend: ({ backendId }: { backendId: string }) => `åæå¾ç«¯ ${backendId}`,
            },
        },
        details: {
            titles: {
                executionRun: 'å·è¡',
                executionRunWithIntent: ({ intent }: { intent: string }) => `${intent} Â· å·è¡`,
            },
            labels: {
                status: 'çæ',
                statusValue: ({ value }: { value: string }) => `Status: ${value}`,
                runId: ({ value }: { value: string }) => `Run ID: ${value}`,
                backend: ({ value }: { value: string }) => `Backend: ${value}`,
                permissions: ({ value }: { value: string }) => `Permissions: ${value}`,
                mode: ({ value }: { value: string }) => `Mode: ${value}`,
                intent: 'æå',
                backendId: 'å¾ç«¯ ID',
                permissionMode: 'æ¬éæ¨¡å¼',
                retentionPolicy: 'ä¿çç­ç¥',
                runClass: 'å·è¡é¡å¥',
                ioMode: 'I/O æ¨¡å¼',
            },
            launchOrigin: {
                crossSession: ({ sessionId }: { sessionId: string }) => `ç±å·¥ä½éæ®µ ${sessionId} åå`,
                externalCli: 'ç± CLI å¾å¤é¨åå',
                externalMcp: 'éé MCP å¾å¤é¨åå',
                externalAction: 'éé Happier åä½å¾å¤é¨åå',
                externalUnknown: 'å¾å¤é¨ååï¼ä¾æºä¸æï¼',
                legacyUnknown: 'ååä¾æºä¸æ',
            },
            timestamps: {
                started: 'éå§',
                finished: 'å®æ',
            },
	        },
	    },
	          settingsActions: {
        aboutSubtitle: 'é¸ææ¯åæä½å¨ appãèªé³èæ´åä¸­çåç¾ä½ç½®ãä¸å¯ç¨çå¡çä»æé¡¯ç¤ºï¼è®ä½ äºè§£æåªäºå§å®¹å åè½ãé±ç§æå·è¡éæ®µæ¯æ´èè¢«é»æã',
        aboutFooter: 'éäºè¨­å®æå¨åå¥ç¨å°ä½ çå¸³æ¶é è¨­ãä¸å¯ç¨çå¡çæèªªæç®æ¨ç®åçºä½è¢«é»æã',
        searchPlaceholder: 'æå°æä½',
        detailSearchPlaceholder: 'æå°ä»é¢',
        noResults: 'æ²ææä½ç¬¦åç®åçæå°ã',
        noTargetsMatch: 'æ²æä»é¢èç®åæå°ç¸ç¬¦ã',
        noDescription: 'å°ç¡æè¿°ã',
        requireApproval: 'éè¦æ ¸å',
        invalidActionTitle: 'æ¾ä¸å°åä½',
        invalidActionSubtitle: 'æ­¤åä½å¨æ­¤çæ¬ä¸­ä¸åå¯ç¨ã',
        configureActionAccessibilityLabel: 'è¨­å®æä½',
        approvalHelpTitle: 'æ ¸åæ¨¡å¼',
        approvalHelpBody: "ãåè©¢åãè¦æ±å¨æ­¤æä½å¾è©²ä»é¢å·è¡ååå¾æ ¸åãæç¨ç¨å¼å§çæ§å¶é å¯è½é¡¯ç¤ºç¢ºèªå°è©±æ¡ãå°æ¼ AI å·¥ä½éæ®µï¼æ ¸åè«æ±ææå¥ç¾ææ ¸åä»é¢ï¼èä¸æå¨å¼·å¶åæè¦çªä¸­ç­å¾ããåè¨±ãåè®æ­¤æä½ä¸éæ ¸åè«æ±å³å¯å·è¡ã",
        toolExposure: {
            title: 'å·¥å·å¬é',
            footer: 'æ§å¶ç¬¦åæ¢ä»¶çåä½æ¯é¡¯ç¤ºçºç´æ¥å·¥å·ï¼éæ¯åªå¯ééåä½æ¢ç´¢ä½¿ç¨ã',
            subtitle: 'æ§å¶æ­¤ä»é¢çç´æ¥å·¥å·è¨»åã',
            disabledSubtitle: 'è«åéåæ­¤ä»é¢ï¼åè®æ´å·¥å·å¬éæ¹å¼ã',
            options: {
                default: {
                    subtitle: 'éµå¾ªæ­¤ä»é¢çç¢åé è¨­å¼ã',
                },
                defaultDiscoverableOnly: {
                    title: 'ä½¿ç¨é è¨­å¼ï¼åå¯æ¢ç´¢ï¼',
                },
                defaultDirect: {
                    title: 'ä½¿ç¨é è¨­å¼ï¼ç´æ¥å·¥å·ï¼',
                },
                discoverableOnly: {
                    title: 'åå¯æ¢ç´¢',
                    subtitle: 'å¯ééåä½æ¢ç´¢ä½¿ç¨ï¼èä¸ææ°å¢ç´æ¥å·¥å·ã',
                },
                direct: {
                    title: 'ç´æ¥å·¥å·',
                    subtitle: 'å°æ­¤åä½è¨»åçºå¯ç´æ¥å¼å«çå·¥å·ã',
                },
            },
        },
        spawnPolicy: {
            title: 'AI å·¥ä½éæ®µå»ºç«ç­ç¥',
            footer: 'éäºæ§å¶é åªæå¨ Happier å·¥ä½éæ®µå§çå©çå»ºç«å¦ä¸åå·¥ä½éæ®µæå¥ç¨ãå¾ç¶å·¥ä½éæ®µç¹¼æ¿çè¨­å®ä»æè¢«åè¨±ï¼è¢«æçµçé ç®æç¨æ¸æ¥é¯èª¤æçµæç¢ºè¦å¯«ã',
            toggles: {
                allowCustomDirectory: { title: 'èªè¨ç®é', subtitle: 'åè¨±å©çé¸æä¸åçå·¥ä½ç®éã' },
                allowCrossMachine: { title: 'è·¨æ©å¨ç®æ¨', subtitle: 'åè¨±å¨å¦ä¸å°å¯ç¨æ©å¨ä¸å»ºç«å·¥ä½éæ®µã' },
                allowBackendTargetOverride: { title: 'å¾ç«¯ç®æ¨', subtitle: 'åè¨±é¸æä¸åçä»£çæå¾ç«¯ç®æ¨ã' },
                allowModelOverride: { title: 'æ¨¡å', subtitle: 'åè¨±é¸ææ¨¡åï¼èä¸æ¯ç¹¼æ¿ç¶å·¥ä½éæ®µæ¨¡åã' },
                allowPermissionModeOverride: { title: 'æ¬éæ¨¡å¼', subtitle: 'åè¨±ç¸åæè¼ä½æ¬éçè¦å¯«ãæ¬éæåä»æè¢«æçµã' },
                allowAgentModeOverride: { title: 'ä»£çæ¨¡å¼', subtitle: 'åè¨±é¸æä»£çæå·¥ä½éæ®µæ¨¡å¼ã' },
                allowConfigOptionOverrides: { title: 'è¨­å®é¸é ', subtitle: 'åè¨±æèå¼·åº¦å workflow ç­æä¾èé¸é ã' },
                allowProfileOverride: { title: 'è¨­å®æª', subtitle: 'åè¨±ä¾ id é¸æè¨­å®æªï¼ä¸ä¸æ´é²ç§å¯ã' },
                allowEnvironmentVariables: { title: 'ç°å¢è®æ¸', subtitle: 'åè¨±å¨æ°å·¥ä½éæ®µä¸­æç¢ºè¨­å®ç°å¢è®æ¸ã' },
                allowConnectedServicesOverride: { title: 'å·²é£æ¥æå', subtitle: 'åè¨±ä¾åç§é¸æå·²é£æ¥æåç¶å®ã' },
                allowMcpSelectionOverride: { title: 'MCP é¸æ', subtitle: 'åè¨±è¦å¯«ç¹¼æ¿ç MCP ä¼ºæå¨é¸æã' },
                allowTranscriptStorageOverride: { title: 'è½éå²å­', subtitle: 'åè¨±é¸æç¸å®¹çè½éå²å­æ¨¡å¼ã' },
            },
            permissionCeiling: {
                title: 'æ¬éä¸é',
                subtitle: 'å¼å«ç«¯æ¬éä»¥ä¸çé¸ç¨é¡å¤ä¸éã',
                options: {
                    inherit: { title: 'ç¡é¡å¤ä¸é', subtitle: 'åªä½¿ç¨å¼å«ç«¯æ¬éä½çºä¸éã' },
                    default: { title: 'é è¨­', subtitle: 'è¦æ±ä¸è¬æ ¸åè¡çºæè¼ä½æ¬éã' },
                    acceptEdits: { title: 'æ¥åç·¨è¼¯', subtitle: 'åè¨±èªåç·¨è¼¯ï¼ä½ä¸åè¨±å®æ´ç¹éã' },
                    bypassPermissions: { title: 'ç¹éæ¬é', subtitle: 'åªæå¼å«ç«¯ä¹å·åæï¼æåè¨±æé«å°å®æ´ç¹éã' },
                    plan: { title: 'è¨ç«', subtitle: 'å°å»ºç«çå·¥ä½éæ®µéå¶çºè¨ç«æå¯è®è¡çºã' },
                    'read-only': { title: 'å¯è®', subtitle: 'å°å»ºç«çå·¥ä½éæ®µéå¶çºå¯è®è¡çºã' },
                    'safe-yolo': { title: 'å®å¨ yolo', subtitle: 'åè¨±å°å·¥ä½åé²è¡å®å¨çèªåå¯«å¥ã' },
                    yolo: { title: 'Yolo æ¨¡å¼', subtitle: 'åªæå¼å«ç«¯ä¹å·åæï¼æåè¨±æé«å° yoloã' },
                },
            },
        },
        status: {
            allowed: ({ count }: { count: number }) => `${count} ååè¨±`,
            askFirst: ({ count }: { count: number }) => `${count} ååè©¢å`,
            off: ({ count }: { count: number }) => `${count} åéé`,
            unavailable: ({ count }: { count: number }) => `${count} åä¸å¯ç¨`,
        },
        modes: {
            off: 'éé',
            askFirst: 'åè©¢å',
            allowed: 'åè¨±',
        },
        sections: {
            app: 'å¨ app ä¸­',
            voice: 'èªé³',
            integrations: 'æ´å',
        },
        badges: {
            unavailable: 'ä¸å¯ç¨',
        },
        reasons: {
            voiceFeature: 'åç¨èªé³å©çè¨­å®å¾æè½ä½¿ç¨æ­¤ç®æ¨ã',
            voiceInventoryPrivacy: 'å¨èªé³å©çé±ç§è¨­å®ä¸­éåãåäº«è£ç½®æ¸å®ãå¾æè½ä½¿ç¨æ­¤ç®æ¨ã',
            mcpFeature: 'åç¨ MCP ä¼ºæå¨å¾ï¼æè½éé MCP é¡¯ç¤ºæ­¤æä½ã',
            executionRunsFeature: 'åç¨ execution runs å¾æè½ä½¿ç¨æ­¤æä½æç®æ¨ã',
            memorySearchFeature: 'åç¨æ¬æ©è¨æ¶æå°å¾æè½ä½¿ç¨æ­¤æä½ã',
            sessionHandoffFeature: 'åç¨å·¥ä½éæ®µäº¤æ¥æ¯æ´å¾æè½ä½¿ç¨æ­¤æä½ã',
            notAvailableInThisApp: 'æ­¤ç®æ¨ç®åå°æªå¨æ­¤ç¨æ¶ç«¯ä¸­é¡¯ç¤ºã',
        },
        targets: {
            session_header: {
                title: 'å·¥ä½éæ®µé é¦',
                subtitle: 'é¡¯ç¤ºå¨å·¥ä½éæ®µé é¦å·¥å·åä¸­ã',
            },
            session_action_menu: {
                title: 'å·¥ä½éæ®µé¸å®',
                subtitle: 'é¡¯ç¤ºå¨å·¥ä½éæ®µæä½é¸å®ä¸­ã',
            },
            session_info: {
                title: 'å·¥ä½éæ®µè©³ç´°è³è¨',
                subtitle: 'é¡¯ç¤ºå¨å·¥ä½éæ®µè³è¨ç«é¢ä¸­ã',
            },
            command_palette: {
                title: 'æä»¤é¢æ¿',
                subtitle: 'é¡¯ç¤ºå¨å¨åæä»¤é¢æ¿ä¸­ã',
            },
            slash_command: {
                title: 'æç·æä»¤',
                subtitle: 'å¯å¾æç·æä»¤æ¨£å¼çæä½æé¸å¨ä¸­ä½¿ç¨ã',
            },
            agent_input_chips: {
                title: 'ç·¨è¼¯å¨æ¶ç',
                subtitle: 'ä»¥å¿«éæ¶çå½¢å¼é¡¯ç¤ºå¨ä»£çè¼¸å¥åéè¿ã',
            },
            voice_panel: {
                title: 'èªé³é¢æ¿',
                subtitle: 'é¡¯ç¤ºå¨èªé³å©çé¢æ¿ä¸­ã',
            },
            run_list: {
                title: 'å·è¡åè¡¨',
                subtitle: 'é¡¯ç¤ºæ¼ execution run åè¡¨ä¸­ã',
            },
            run_card: {
                title: 'å·è¡å¡ç',
                subtitle: 'é¡¯ç¤ºå¨ execution run å¡çä¸ã',
            },
            voice_tool: {
                title: 'èªé³å·¥å·',
                subtitle: 'å¯ä½çºå¯å¼å«å·¥å·æä¾çµ¦èªé³ä»£çä½¿ç¨ã',
            },
            voice_action_block: {
                title: 'èªé³æä½åå¡',
                subtitle: 'é¡¯ç¤ºå¨èªé³æä½åå¡èç¸éæä½åä»¶ä¸­ã',
            },
            session_agent: {
                title: 'AI å·¥ä½éæ®µ',
                subtitle: 'æ§å¶å¨ Happier å·¥ä½éæ®µå§å·è¡çå©çå¯ç¨çå·¥å·ã',
            },
            mcp: {
                title: 'MCP',
                subtitle: 'æ§å¶ä½¿ç¨ Happier MCP æä½ç®éçå¤é¨ MCP ç¨æ¶ç«¯ã',
            },
            cli: {
                title: 'å·¥ä½éæ®µæ§å¶ CLI',
                subtitle: 'å¯ééå·¥ä½éæ®µæ§å¶ CLI ä»é¢ä½¿ç¨ã',
            },
            contextual_ui: {
                title: 'æå¢å¼ UI',
                subtitle: 'é¡¯ç¤ºå¨æ²æå°ç¨ä½ç½®çæå¢å¼ UI ä»é¢ä¸­ã',
            },
        },
    },

settingsSession: {
    terminalHostTitle: 'æ°å·¥ä½éæ®µççµç«¯æ©ä¸»æ©',
    terminalHostNone: 'ä¸ä½¿ç¨çµç«¯æ©ä¸»æ©',
    newSessionAfterSend: { title: "å³éå¾", footer: "é¸æå¾æ°å·¥ä½éæ®µç·¨è¼¯å¨å³éæçè¡çºãé·æå³éå¯çºå®åè¨æ¯é¸æå¦ä¸ç¨®æ¹å¼ã", openTitle: "éåå·¥ä½éæ®µ", openSubtitle: "å·¥ä½éæ®µååå¾ç«å³åå¾ã", startAnotherTitle: "çä¸ä¸¦éå§å¦ä¸å", startAnotherSubtitle: "å¨èæ¯ç¹¼çºååï¼ä¸¦éåæ°çèç¨¿ã" },
    newSessionDraftEntry: {
        title: 'æ°å·¥ä½éæ®µèç¨¿',
        footer: 'é¸æãæ°å·¥ä½éæ®µãè¦ç¹¼çºæ­¤è£ç½®ä¸çèç¨¿ï¼éæ¯éåæ°èç¨¿ã',
        resumeTitle: 'ç¹¼çºä¸ä¸åèç¨¿',
        resumeSubtitle: 'ç¹¼çºå¨æ­¤è£ç½®ä¸ééãæ°å·¥ä½éæ®µãéå§çèç¨¿ã',
        freshTitle: 'ä¸å¾éæ°éå§',
        freshSubtitle: 'æ¯æ¬¡é¸æãæ°å·¥ä½éæ®µãæé½éåæ°èç¨¿ã',
    },
	          sessionList: {
	              title: 'å·¥ä½éæ®µåè¡¨',
	              footer: 'å·¥ä½éæ®µå´éæ¬åè¡¨çå¤è§èè¡çºã',
	              tagsTitle: 'å·¥ä½éæ®µæ¨ç±¤',
	              tagsEnabledSubtitle: 'å¨å·¥ä½éæ®µåè¡¨ä¸­é¡¯ç¤ºæ¨ç±¤æ§å¶é ',
	              tagsDisabledSubtitle: 'é±èæ¨ç±¤æ§å¶é ',
               agentActivityCountTitle: 'æ¸å®åä¸­çä»£çæ¸é',
               agentActivityCountEnabledSubtitle: 'é¡¯ç¤ºæ¯åå·¥ä½éæ®µæå¤å°ä»£çå¨å·¥ä½',
               agentActivityCountDisabledSubtitle: 'æ¸å®åä¸­ä¸é¡¯ç¤ºä»£çæ¸é',
	              workingStatusAnimatedTextTitle: 'åæå·¥ä½æå­',
	              workingStatusAnimatedTextEnabledSubtitle: 'å·¥ä½éæ®µå·è¡æè¼ªæå·¥ä½åè©',
	              workingStatusAnimatedTextDisabledSubtitle: 'å·¥ä½éæ®µå·è¡æé¡¯ç¤ºåºå®çãæ­£å¨å·¥ä½...ãæ¨ç±¤',
	              backgroundWorkAttentionModeTitle: "èæ¯å·¥ä½æéçæªè®åè¦",
	              backgroundWorkAttentionModeSubtitle: "é¸æèæ¯å·¥ä½æçºé²è¡ææªè®åè¦çé¡¯ç¤ºä½ç½®ãéè¦ä½ èççè«æ±ä»ææ¨è¨çºéè¦æ³¨æã",
	              backgroundWorkAttentionKeepWorkingTitle: "ä¿çå·¥ä½çæ",
	              backgroundWorkAttentionKeepWorkingSubtitle: "ä¿çå·¥ä½çæï¼ä¸¦å¨ææªè®åè¦æé¡¯ç¤ºèè²ä¸­å¿åé»",
	              backgroundWorkAttentionKeepWorkingUnreadTitle: "å¨ãæ­£å¨å·¥ä½ãä¸­é¡¯ç¤ºæªè®çæ",
	              backgroundWorkAttentionKeepWorkingUnreadSubtitle: "å°å·¥ä½éæ®µä¿çå¨ãæ­£å¨å·¥ä½ãï¼å¨ä½ é±è®åè¦åé¡¯ç¤ºæªè®çæ",
	              backgroundWorkAttentionShowUnreadTitle: "å°æªè®å·¥ä½éæ®µç§»è³ãéè¦æ³¨æã",
	              backgroundWorkAttentionShowUnreadSubtitle: "èæ¯å·¥ä½æçºé²è¡æï¼å°ææªè®åè¦çå·¥ä½éæ®µç§»è³ãéè¦æ³¨æã",
	              attentionPromotionModeTitle: 'éè¦æ³¨æçå·¥ä½éæ®µ',
	              attentionPromotionModeSubtitle: 'é¸æç­å¾ä½ èçæå¯ä¾æª¢è¦çå·¥ä½éæ®µé¡¯ç¤ºä½ç½®',
	              attentionPromotionModeOffTitle: 'ä¿çå¨ä¸è¬ä½ç½®',
	              attentionPromotionModeOffSubtitle: 'ä¿ææ¸å®æ¢æçåçµèæåº',
	              attentionPromotionModeGlobalTitle: 'å¨é é¨ç½®é åçµ',
	              attentionPromotionModeGlobalSubtitle: 'å¨å¶ä»å·¥ä½éæ®µä¸æ¹é¡¯ç¤ºä¸åæ³¨æäºé åçµ',
	              attentionPromotionModeWithinGroupsTitle: 'ç§»å°ç®ååçµé é¨',
	              attentionPromotionModeWithinGroupsSubtitle: 'å°å·¥ä½éæ®µä¿çå¨å¶è³æå¤¾æå·¥ä½åå§',
	              reminderAutoClearOnOpenTitle: "éåææ¸é¤æé",
	              reminderAutoClearOnOpenSubtitle: "ééå¾éæåç§»é¤å·²å°æçæéãæªä¾çæéä»æè¨ç«ä¿çã",
	              attentionStandingDefaultTitle: 'å°å·¥ä½éæ®µä¿çå¨éè¦æ³¨æ',
	              attentionStandingDefaultEnabledSubtitle: 'æ¯åå·¥ä½éæ®µé½æä¸ç´ä¿çï¼ç´å°ä½ ç§»é¤å®',
	              attentionStandingDefaultDisabledSubtitle: 'éåä¿çå·¥ä½éæ®µ',
	              attentionStandingDefaultUnavailableSubtitle: 'è«åå¨ãéè¦æ³¨æçå·¥ä½éæ®µãä¸­é¸æé¡¯ç¤ºä½ç½®',
	              workingPlacementModeTitle: 'æ­£å¨å·¥ä½çå·¥ä½éæ®µ',
	              workingPlacementModeSubtitle: 'é¸æç®åæ­£å¨å·¥ä½çå·¥ä½éæ®µé¡¯ç¤ºä½ç½®',
	              workingPlacementModeOffTitle: 'ä¿çå¨æ­£å¸¸ä½ç½®',
	              workingPlacementModeOffSubtitle: 'æç®ååçµåæåºä¿çæ­£å¨å·¥ä½çå·¥ä½éæ®µ',
	              workingPlacementModeGlobalTitle: 'åçµå°é é¨',
	              workingPlacementModeGlobalSubtitle: 'å¨éè¦æ³¨æçå·¥ä½éæ®µä¸æ¹é¡¯ç¤ºå·¥ä½ä¸­åæ®µ',
	              workingPlacementModeWithinGroupsTitle: 'ç§»å°ç®ååçµé é¨',
	              workingPlacementModeWithinGroupsSubtitle: 'å°æ­£å¨å·¥ä½çå·¥ä½éæ®µä¿çå¨å¶è³æå¤¾æå·¥ä½åå§',
	              narrowWorkingIndicatorTitle: 'çªåè¡¨å·¥ä½æç¤ºå¨',
	              narrowWorkingIndicatorSpinnerSelectedSubtitle: 'å¨çªåä¸­é¡¯ç¤ºå°åä¸­æ§è¼å¥æç¤ºå¨',
	              narrowWorkingIndicatorPulseSelectedSubtitle: 'å¨çªåä¸­é¡¯ç¤ºèè¡åé»',
	              narrowWorkingIndicatorSpinnerTitle: 'è¼å¥æç¤ºå¨',
	              narrowWorkingIndicatorSpinnerSubtitle: 'å·¥ä½éæ®µå·¥ä½æé¡¯ç¤ºç²¾ç°¡çä¸­æ§è¼å¥æç¤ºå¨ã',
	              narrowWorkingIndicatorPulseTitle: 'èè¡åé»',
	              narrowWorkingIndicatorPulseSubtitle: 'å·¥ä½éæ®µå·¥ä½æé¡¯ç¤ºç²¾ç°¡çåç«åé»ã',
	              workingIndicatorTitle: 'å·¥ä½æç¤ºå¨',
	              workingIndicatorSpinnerSelectedSubtitle: 'å·¥ä½éæ®µå·¥ä½æé¡¯ç¤ºå°åä¸­æ§è¼å¥æç¤ºå¨',
	              workingIndicatorPulseSelectedSubtitle: 'å·¥ä½éæ®µå·¥ä½æé¡¯ç¤ºèè¡åé»',
	              workingIndicatorSpinnerTitle: 'è¼å¥æç¤ºå¨',
	              workingIndicatorSpinnerSubtitle: 'å·¥ä½éæ®µå·¥ä½æé¡¯ç¤ºç²¾ç°¡çä¸­æ§è¼å¥æç¤ºå¨ã',
	              workingIndicatorPulseTitle: 'èè¡åé»',
	              workingIndicatorPulseSubtitle: 'å·¥ä½éæ®µå·¥ä½æé¡¯ç¤ºç²¾ç°¡çåç«åé»ã',
	              identityDisplayTitle: 'å·¥ä½éæ®µè­å¥',
	              identityDisplaySubtitle: 'é¸ææ¸å®ä¸­å·¥ä½éæ®µåç¨±åé¡¯ç¤ºçå§å®¹ã',
	              identityDisplayAvatarTitle: 'é ­å',
	              identityDisplayAvatarSubtitle: 'é¡¯ç¤ºæ¯åå·¥ä½éæ®µç¢ççé ­åã',
	              identityDisplayAgentLogoTitle: 'ä»£çæ¨èª',
	              identityDisplayAgentLogoSubtitle: 'é¡¯ç¤ºæ¯åå·¥ä½éæ®µçä»£çæ¨èªã',
	              identityDisplayNoneTitle: 'ç¡',
	              identityDisplayNoneSubtitle: 'é±èå·¥ä½éæ®µåä¸­çè­å¥æ¨è¨ã',
	              headerIdentityDisplayTitle: 'å·¥ä½éæ®µæ¨é ­è­å¥',
	              headerIdentityDisplaySubtitle: 'é¸æå¨å·¥ä½éæ®µå§æ¨é¡åé¡¯ç¤ºçå§å®¹ã',
	              headerIdentityDisplayAvatarTitle: 'é ­å',
	              headerIdentityDisplayAvatarSubtitle: 'é¡¯ç¤ºå·¥ä½éæ®µç¢ççé ­åã',
	              headerIdentityDisplayAgentLogoTitle: 'ä»£çæ¨èª',
	              headerIdentityDisplayAgentLogoSubtitle: 'é¡¯ç¤ºå·è¡è©²å·¥ä½éæ®µçä»£çæ¨èªã',
	              headerIdentityDisplayNoneTitle: 'ç¡',
	              headerIdentityDisplayNoneSubtitle: 'æ¨é ­ç´æ¥å¾å·¥ä½éæ®µæ¨é¡éå§ã',
	              activeColorTitle: 'ä½ç¨ä¸­æ¨é¡è²å½©',
	              activeColorSubtitle: 'é¸æåªäºå·¥ä½éæ®µä½¿ç¨ä½ç¨ä¸­çæ¨é¡è²å½©ã',
	              activeColorActivityAndAttentionTitle: 'æ´»åèéæ³¨æ',
	              activeColorActivityAndAttentionSubtitle: 'å°æ­£å¨å·¥ä½çå·¥ä½éæ®µåéè¦æ³¨æçå·¥ä½éæ®µä½¿ç¨ä½ç¨ä¸­è²å½©ã',
	              activeColorAttentionOnlyTitle: 'åéæ³¨æ',
	              activeColorAttentionOnlySubtitle: 'åå°éè¦ä½ æ³¨æçå·¥ä½éæ®µä½¿ç¨ä½ç¨ä¸­è²å½©ã',
	              activeColorAllActiveTitle: 'ææä½ç¨ä¸­å·¥ä½éæ®µ',
	              activeColorAllActiveSubtitle: 'å°æ¯åä½ç¨ä¸­ä¸å·²é£ç·çå·¥ä½éæ®µä½¿ç¨ä½ç¨ä¸­è²å½©ã',
	              folderSortModeTitle: 'è³æå¤¾é åº',
	              folderSortModeSubtitle: 'é¸æè³æå¤¾èå·¥ä½éæ®µå¦ä½å±ç¨åè¡¨ã',
	              folderSortModeFoldersFirstTitle: 'è³æå¤¾åªå',
	              folderSortModeFoldersFirstSubtitle: 'å¨æ¯åå·¥ä½åæè³æå¤¾ä¸­ï¼å°è³æå¤¾åçµé¡¯ç¤ºå¨å·¥ä½éæ®µä¸æ¹ã',
	              folderSortModeMixedTitle: 'èå·¥ä½éæ®µæ··å',
	              folderSortModeMixedSubtitle: 'åè¨±è³æå¤¾èå·¥ä½éæ®µä¿çç²¾ç¢ºçå±äº«é åºã',
	              sectionModeTitle: 'å·¥ä½éæ®µåæ®µ',
	              sectionModeActivitySelectedSubtitle: 'åéæ´»èºèéæ´»èºå·¥ä½éæ®µ',
	              sectionModeSingleSelectedSubtitle: 'é¡¯ç¤ºä¸åä¾å·¥ä½ååçµçå·¥ä½éæ®µåæ®µ',
	              sectionModeActivityTitle: 'æ´»èºèéæ´»èº',
	              sectionModeActivitySubtitle: 'åä¾æ´»åçæåéå·¥ä½éæ®µï¼åä¾å·¥ä½ååçµã',
	              sectionModeSingleTitle: 'ææå·¥ä½éæ®µåä½µ',
	              sectionModeSingleSubtitle: 'ä½¿ç¨ä¸åå·¥ä½éæ®µåæ®µï¼ä¸¦ä¿çæ¯åå·¥ä½éæ®µçå·¥ä½ååçµã',
	              workspacePathDisplayTitle: 'å·¥ä½ååç¨±',
	              workspacePathDisplayNameSelectedSubtitle: 'é è¨­é¡¯ç¤ºæå¾ä¸å±¤è³æå¤¾åç¨±',
	              workspacePathDisplayPathSelectedSubtitle: 'é¡¯ç¤ºå®æ´å·¥ä½åè·¯å¾',
	              workspacePathDisplayName: 'è³æå¤¾åç¨±',
	              workspacePathDisplayNameDescription: 'é¤éä½ éæ°å½åäºå·¥ä½åï¼å¦åä½¿ç¨è·¯å¾çæå¾ä¸æ®µã',
	              workspacePathDisplayPath: 'å®æ´è·¯å¾',
	              workspacePathDisplayPathDescription: 'é¤éä½ éæ°å½åäºå·¥ä½åï¼å¦åä½¿ç¨æ ¼å¼åå¾çå·¥ä½åè·¯å¾ã',
	              workspaceFaviconsTitle: 'å·¥ä½ååç¤º',
	              workspaceFaviconsEnabledSubtitle: 'å¨å·¥ä½ååç¨±æé¡¯ç¤ºåµæ¸¬å°çå°æ¡åç¤º',
	              workspaceFaviconsDisabledSubtitle: 'å¨å·¥ä½åæ¨é¡ä¸­é±èå°æ¡åç¤º',
	              workspaceMachineSubtitlesTitle: 'æ©å¨åç¨±',
	              workspaceMachineSubtitlesEnabledSubtitle: 'éè¦æå¨å·¥ä½ååç¨±ä¸æ¹é¡¯ç¤ºæ©å¨åç¨±',
	              workspaceMachineSubtitlesDisabledSubtitle: 'å¨å·¥ä½åæ¨é¡ä¸­é±èæ©å¨åç¨±',
	          },
	        mobileWorkspaceExperience: {
	            groupTitle: 'è¡åå·¥ä½å',
	            groupFooter: 'æ§å¶ææ©å°ºå¯¸çå·¥ä½éæ®µç«é¢å¦ä½çµç¹ã',
	            title: 'é§é§èæ¨¡å¼',
	            subtitle: 'é¸æå·¥ä½éæ®µå§ä½¿ç¨çææ©çé¢ã',
	            options: {
	                cockpitTitle: 'é§é§è',
	                cockpitSubtitle: 'ä½¿ç¨åºé¨åé åæèå¤©ãæªæ¡ãGitãåé åçµç«¯æ©ã',
	                classicTitle: 'å³çµ±',
	                classicSubtitle: 'ä½¿ç¨èçå·¥ä½éæ®µç«é¢çé¢ã',
	            },
	        },
	        cockpitSwipeNavigation: {
	            title: 'æ»ååæå·¥ä½éæ®µ',
	            enabledSubtitle: 'å¨åºé¨åå·¦å³æ»åå³å¯åæå·¥ä½éæ®µ',
	            disabledSubtitle: 'å¨åºé¨åæ»åä¸æåæå·¥ä½éæ®µ',
	        },
	        input: {
	            title: 'è¼¸å¥å¤è§',
	            footer: 'è¨­å®ä»£çè¼¸å¥åçå¤è§ã',
	        },
        detailedBehavior: {
            title: 'è©³ç´°å·¥ä½éæ®µè¡çº',
            footer: 'éåè¼¸å¥ãæä¾èéå¶ãæ¢å¾©èçµç«¯æ©çå°éè¨­å®é ã',
        },
        rootGroups: {
            launchDefaults: { title: 'æ°å·¥ä½éæ®µé è¨­å¼', footer: 'é¸ææ°å·¥ä½éæ®µå¦ä½éå§ï¼ä»¥åè¦è¨ä½åªäºé¸æã' },
            listOrganization: { title: 'å·¥ä½éæ®µåè¡¨çµç¹', footer: 'æ§å¶æåºãåçµãåæ®µãéæ´»èºå·¥ä½éæ®µåæ¡é¢çªæ ¼é è¨­å¼ã' },
            rowDetails: { title: 'å·¥ä½éæ®µåè©³ç´°è³æ', footer: 'é¸ææ¯åå·¥ä½éæ®µåé¡¯ç¤ºåªäºæ¨ç±¤åè¦è¦ºè©³ç´°è³æã' },
            activitySignals: { title: 'æ´»åèçæè¨è', footer: 'æ§å¶å¦ä½çªåºé¡¯ç¤ºæ´»èºãå·è¡ä¸­åéè¦æ³¨æçå·¥ä½éæ®µã' },
            mobileLayout: { title: 'è¡åçå·¥ä½éæ®µçé¢', footer: 'é¸æå·¥ä½éæ®µå§ä½¿ç¨çææ©çé¢ãå¨é§é§èæ¨¡å¼ä¸ï¼å¨åºé¨åå·¦å³æ»åæä¾ä½ æå¾çå°çæ¸å®é åºåæå°ä¸ä¸åæä¸ä¸åå·¥ä½éæ®µã' },
            agentPersonalization: { title: 'ä»£çæç¤ºè©æç¤º', footer: 'æ§å¶è¦æ±ä»£çå½åå·¥ä½éæ®µä¸¦å»ºè­°åè¦çæç¤ºè©æç¤ºã' },
        },
        composer: {
            title: 'è¼¸å¥èå³é',
            entrySubtitle: 'Enter å³éãæ­·å²è¨éãè¼¸å¥åå¤è§ï¼ä»¥åä»£çå¿ç¢æçå³éè¡çºã',
        },
        providerLimits: {
            title: 'æä¾èéå¶åç¨é',
            entrySubtitle: 'ç¨ééå¶æ¢å¾©åè¼¸å¥åæçæä¾èç¨éæç¤ºå¨ã',
        },
        resume: {
            title: 'æ¢å¾©åäº¤æ¥',
            entrySubtitle: 'éé transcript éæ¾æ¢å¾©ï¼ä»¥åå¨æ©å¨ä¹éç§»åå·¥ä½éæ®µçé è¨­å¼ã',
        },
        runtime: {
            title: 'å·è¡ç°å¢åçµç«¯æ©',
            entrySubtitle: 'TmuxãWindows Terminal è¦çªå Terminal Connect ç¸å®¹æ§ã',
        },
        banners: {
            title: 'æ©«å¹',
            footer: 'è¼¸å¥æ¡ä¸æ¹çæ©«å¹å¯ä»¥æºççºçæå¾½ç« ãé¸ææ¯å¦è¨ä½è©²çæã',
            rememberVisibilityTitle: 'è¨ä½æ©«å¹é¡¯ç¤ºçæ',
            rememberVisibilitySubtitle: 'ä½ ééçæ©«å¹å°å¨æ¬è£ç½®çææå·¥ä½éæ®µä¸­ä¿æé±èã',
            resetHiddenTitle: 'é¡¯ç¤ºææé±èçæ©«å¹',
            resetHiddenSubtitle: 'æ¸é¤æ¬è£ç½®ä¸å·²é±èçæ©«å¹ã',
        },
        inputBehavior: {
            keepFocusTitle: "å³éå¾ä¿æç·¨è¼¯å¨ç¦é»",
            keepFocusSubtitle: "çå¨è¨æ¯æ¬ä½ï¼ä»¥ä¾¿ç«å³æ°å¯«ä¸ä¸åè¨æ¯ã",
            typeToFocusTitle: "é¨èè¼¸å¥",
            typeToFocusSubtitle: "å¨æå­æ¬ä½å¤ç´æ¥è¼¸å¥å³å¯è·³å°è¨æ¯æ¬ä½ã",
            title: 'è¼¸å¥è¡çº',
            footer: 'è¨­å®æ Enter å³éèè¨æ¯æ­·å²è¡çºã',
            enterToSendEnabledNativeSubtitle: 'æ Enter å³é',
        },
        advanced: {
            title: 'é²é',
        },
        messageSending: {
            inactiveResumePolicyTitle: 'å³éå¾èªåæ¢å¾©',
            inactiveResumePolicySubtitle: 'é¸æåéä½ç¨ä¸­å·¥ä½éæ®µå³éè¨æ¯å¾ Happier æå·è¡çæä½ã',
            inactiveResumePolicy: {
                whenAvailableTitle: 'ç«å³ææ©å¨æ¢å¾©æ',
                whenAvailableSubtitle: 'å¯é£ç·æç«å³æ¢å¾©ï¼å¦åå¨èæ¯æåéæ°é£ç·å¾èçã',
                onlineOnlyTitle: 'åç¶æ©å¨å¨ç·ä¸æ',
                onlineOnlySubtitle: 'å³éæåªåè©¦ä¸æ¬¡ãè¥ç¡æ³ä½¿ç¨ï¼åå°è¨æ¯ä¿çå¨ä½åä¸­ã',
                manualTitle: 'æ°¸ä¸èªåæ¢å¾©',
                manualSubtitle: 'å§çµå°è¨æ¯ä¿çå¨ä½åä¸­ï¼ç´å°ä½ æ¢å¾©å·¥ä½éæ®µã',
            },
            title: 'è¨æ¯éåº',
            footer: 'é¸æå¨ä»£çå·¥ä½æå³éè¨æ¯æç¼çä»éº¼ã',
            busySend: {
              addToTurnTitle: 'å¼å°ç®åè¼ªæ¬¡',
              addToTurnSubtitle: 'ä»£çæç«å³è®åä¸¦ç¹¼çºå·¥ä½ï¼å°±åå¨å®èªå·±ççµç«¯æ©è£¡è¼¸å¥ä¸æ¨£ãå¦æå®ç¡æ³å¨è¼ªæ¬¡ä¸­éæ¥æ¶ï¼è¨æ¯æå¨å¾å³éä¸­ç­å°æ¬è¼ªçµæã',
              waitForTurnTitle: 'å å¥ä½åï¼ç­æ¬è¼ªçµæ',
              waitForTurnSubtitle: 'å°è¨æ¯çå¨å¾å³éä¸­ï¼ä½ å¯ä»¥ç·¨è¼¯æèª¿æ´é åºï¼æ¬è¼ªçµæå¾åå³éã',
              interruptTitle: 'ä¸­æ·ä¸¦å³é',
              interruptSubtitle: 'åæ­¢ä»£çç®åçå·¥ä½ä¸¦ç«å³å³éè¨æ¯ã',
            },
            inactiveSessionsTitle: 'éä½¿ç¨ä¸­çå·¥ä½éæ®µ',
            inactiveSessionsFooter: 'å¨å³éçµ¦ä»£çå·²åæ­¢ææ©å¨é¢ç·çå·¥ä½éæ®µæé©ç¨ã',
            pendingDrainModeTitle: 'å¾èçä½åèç',
            pendingDrainModeFooter: 'é¸æä»£çæ¯æ¬¡å°±ç·æåªèçä¸åè¨æ¯ï¼æä¸æ¬¡èçæ´åå¾èçä½åã',
            pendingDrainMode: {
                oneAtATimeTitle: 'ä¸æ¬¡ä¸åè¨æ¯',
                oneAtATimeSubtitle: 'ä»£çæ¯æ¬¡å°±ç·æï¼åªèçä¸ä¸åå¾èçè¨æ¯ã',
                drainAllTitle: 'èçææå¾èçè¨æ¯',
                drainAllSubtitle: 'å¨ä¸ä¸æ¬¡å°±ç·æä¸èµ·èçä½åä¸­çææè¨æ¯ï¼èè¡çºï¼ã',
            },
            pendingDeliveryTimingTitle: 'å¾èçä½åææ©',
            pendingDeliveryTimingFooter: 'é¸æå¾èçè¨æ¯æ¯å¨ä¸»è¦åè¦å°±ç·å¾éåºï¼æç­ææå·²è¿½è¹¤çå·è¡éæ®µæ´»åéç½®å¾åéåºã',
            pendingDeliveryTiming: {
                afterForegroundReadyTitle: 'ä¸»è¦åè¦ä¹å¾',
                afterForegroundReadySubtitle: 'ä»£çå¯ä»¥æ¥åä¸ä¸ååæç«å³éåºå¾èçè¨æ¯ã',
                afterRuntimeIdleTitle: 'å·è¡éæ®µéç½®å¾',
                afterRuntimeIdleSubtitle: 'ç¶å·²è¿½è¹¤çå·è¡éæ®µæ´»åä»å¨é²è¡æï¼ç¹¼çºä¿çå¾èçè¨æ¯ã',
            },
            nonSteerablePromptTitle: 'ç¶è¨æ¯ç¡æ³å¼å°ç®åååæ',
            nonSteerablePromptFooter: 'æ¬éæ¨¡å¼è®æ´ä»¥å /clear æ /compact ç¡æ³å¨ååé²è¡ä¸­å¥ç¨ãé¸æä»£çç¨å¼å¿ç¢æ Happier å¦ä½èçæ­¤é¡è¨æ¯ã',
            nonSteerablePrompt: {
                askTitle: 'æ¯æ¬¡è©¢å',
                askSubtitle: 'æä¾ãä¸­æ·ä¸¦ç«å³å³éãæãæå¥ä½åç­ååçµæãã',
                queueSilentlyTitle: 'éé»æå¥ä½å',
                queueSilentlySubtitle: 'ä¸è©¢åï¼ç´æ¥å°è¨æ¯æ¾å¥å¾èçä½åã',
                offTitle: 'ééï¼èè¡çºï¼',
                offSubtitle: 'ç§å¸¸å³éï¼å³ä½¿è®æ´ç¡æ³å¨ååé²è¡ä¸­å¥ç¨ã',
            },
        },
        usageLimitRecovery: {
            title: 'ä½¿ç¨éå¶æ¢å¾©',
            footer: 'é¸æç¶æä¾èè¦æ±ç­å¾å¾æè½ç¹¼çºæ Happier çèçæ¹å¼ã',
            modeTitle: 'éå°ä½¿ç¨éå¶æ',
            askTitle: 'æ¯æ¬¡è©¢å',
            askSubtitle: 'ç­å¾æéè©¦åé¡¯ç¤ºå·¥ä½éæ®µåä½ã',
            askSelectedSubtitle: 'ç­å¾æéè©¦åè©¢åã',
            autoWaitTitle: 'èªåç¹¼çº',
            autoWaitSubtitle: 'å¨æä¾èåå ±å¯åæ¬¡ä½¿ç¨æç­å¾ä¸¦æ¢å¾©ã',
            autoWaitSelectedSubtitle: 'èªåç­å¾ä¸¦æ¢å¾©ã',
            resumePromptTitle: 'ç¹¼çºæç¤º',
            resumePromptStandardTitle: 'å³éç¹¼çºæç¤º',
            resumePromptStandardSubtitle: 'æ¢å¾©å¾ï¼è«æä¾èå¾ä¸­æ·çä¸ä¸æç¹¼çºã',
            resumePromptStandardSelectedSubtitle: 'æ¢å¾©å¾å³éç¹¼çºæç¤ºã',
            resumePromptOffTitle: 'ä¸è¦èªåå³é',
            resumePromptOffSubtitle: 'æ¢å¾©å¾è®å·¥ä½éæ®µç­å¾æåè¼¸å¥ã',
            resumePromptOffSelectedSubtitle: 'æ¢å¾©å¾ç­å¾æåè¼¸å¥ã',
            resumePromptCustomTitle: 'å³éèªè¨æç¤º',
            resumePromptCustomSubtitle: 'æ¢å¾©å¾å³éä½ èªå·±çç¹¼çºæç¤ºã',
            resumePromptCustomSelectedSubtitle: 'æ¢å¾©å¾å³éèªè¨ç¹¼çºæç¤ºã',
            customResumePromptTitle: 'èªè¨ç¹¼çºæç¤º',
            customResumePromptPlaceholder: 'å¾ä½ ä¸æ¬¡åä¸çå°æ¹ç¹¼çºã',
        },
        providerUsageGauge: {
            numberTitle: "åç°ä¸­å¿æ¸å¼",
            numberSubtitle: "é¸æåç°ä¸­æ¸å¼å°æçéé¡ãè¥ç¡æ³ä½¿ç¨ï¼åä½¿ç¨å©é¤é¡åº¦æå°çéé¡ã",
            title: 'æä¾èä½¿ç¨é',
            footer: "çºææå¸³æ¶é¸æè¼¸å¥æ¡ä¸æ¹çç¨éåè¡¨ãåè¡¨éµå¾ªæ¯åæ± æé¸çç¨ééå¶ãæ¶èçéé¡æçºç®åå¸³æ¶æ°å¢é¡å¤åè¡¨ã",
            visibilityTitle: 'é¡¯ç¤ºæä¾èä½¿ç¨éåè¡¨',
            visibilityEnabledSubtitle: 'å¯ç¨æå¨è¼¸å¥æ¡æé¡¯ç¤ºæä¾èå©é¤éé¡ã',
            visibilityHiddenSubtitle: 'å¨è¼¸å¥æ¡æé±èæä¾èéé¡ã',
            windowTitle: "åè¡¨æéè¦çª",
            labelsTitle: 'é¡¯ç¤ºç¨éæ¨ç±¤',
            labelsSubtitle: 'çºä¸ä¸æåæä¾èç¨éåè¡¨é¡¯ç¤ºæ¨ç±¤ã',
            windowMostConstrainedTitle: 'æåéå¶',
            windowMostConstrainedSubtitle: 'é¡¯ç¤ºå¯é éé¡è¦çªä¸­å©é¤æå°çè¦çªã',
            windowDailyTitle: 'æ¯æ¥',
            windowDailySubtitle: 'åªåä½¿ç¨æ¯æ¥éé¡è¦çªã',
            windowWeeklyTitle: 'æ¯é±',
            windowWeeklySubtitle: 'åªåä½¿ç¨æ¯é±éé¡è¦çªã',
            windowSessionTitle: "ç­æè¦çª",
            windowSessionSubtitle: "é¡¯ç¤ºç­æéé¡è¦çªï¼ä¾å¦äºå°æéé¡ã",
            windowPrimaryTitle: 'ä¸»è¦',
            windowPrimarySubtitle: 'åªåä½¿ç¨æä¾èä¸»è¦éé¡è¦çªã',
            windowSecondaryTitle: 'æ¬¡è¦',
            windowSecondarySubtitle: 'åªåä½¿ç¨æä¾èæ¬¡è¦éé¡è¦çªã',
        },
        thinking: {
            title: 'æè',
            footer: 'æ§å¶ä»£çæèè¨æ¯å¨å·¥ä½éæ®µéå­ç¨¿ä¸­çé¡¯ç¤ºæ¹å¼ã',
            displayModeTitle: 'æèé¡¯ç¤ºæ¹å¼',
            displayMode: {
                inlineSummaryTitle: 'è¡å§ï¼æè¦ï¼',
                inlineSummarySubtitle: 'é¡¯ç¤ºå®è¡æè¦ï¼é»ä¸ä¸å¯å±éã',
                inlineTitle: 'è¡å§ï¼å®æ´ï¼',
                inlineSubtitle: 'ç´æ¥å¨éå­ç¨¿ä¸­é¡¯ç¤ºå®æ´çæèè¨æ¯ã',
                toolTitle: 'å·¥å·å¡ç',
                toolSubtitle: 'å°æèè¨æ¯é¡¯ç¤ºçº Reasoning å·¥å·å¡çã',
                hiddenTitle: 'é±è',
                hiddenSubtitle: 'å¨éå­ç¨¿ä¸­é±èæèè¨æ¯ã',
            },
                    inlineChromeTitle: 'æèå¡ç',
                    inlineChromeSubtitle: 'ä»¥ç´°ç·»çå¡çèæ¯é¡¯ç¤ºè¡å§æèåã',
            },
          toolRendering: {
              title: 'å·¥å·åç¾',
              footer: 'æ§å¶å·¥ä½éæ®µæéè»¸ä¸­é¡¯ç¤ºå¤å°å·¥å·ç´°ç¯ãéæ¯ UI åå¥½ï¼ä¸ææ¹è®ä»£çè¡çºã',
              defaultToolDetailLevelTitle: 'é è¨­å·¥å·ç´°ç¯å±¤ç´',
              expandedToolDetailLevelTitle: 'å±éå¾çå·¥å·ç´°ç¯å±¤ç´',
                cardTapActionTitle: 'é»æå·¥å·å¡ççåä½',
              timelineChrome: {
                  title: 'æéè»¸å·¥å·æ¨£å¼',
                  cardsTitle: 'å¡ç',
                  cardsSubtitle: 'å¸¶æè¡å§å§å®¹çå·¥å·å¡çï¼ä¾ç´°ç¯å±¤ç´èå®ï¼ã',
                  activityFeedTitle: 'å·¥å·æµ',
                activityFeedSubtitle: 'çºé«å¯åº¦å·¥å·ä½¿ç¨æå¢æä½³åçç²¾ç°¡åã',
            },
              cardDensity: {
                  title: 'å·¥å·å¯åº¦',
                  comfortableTitle: 'èé©',
                  comfortableSubtitle: 'è¼å¤éè·èæ´æ¸æ¥çåéï¼å¡çèå·¥å·æµï¼ã',
                  compactTitle: 'ç²¾ç°¡',
                  compactSubtitle: 'æ´ç·å¯çåèæ´å°çå§è·ï¼å¡çèå·¥å·æµï¼ã',
              },
            activityFeed: {
                defaultDetailTitle: 'å·¥å·æµé è¨­ç´°ç¯',
                expandedDetailTitle: 'å·¥å·æµå±éç´°ç¯',
                tapActionTitle: 'é»æå·¥å·æµçåä½',
                tapAction: {
                    expandTitle: 'å±é',
                    expandSubtitle: 'é»ä¸ä¸å¯å±éææ¶åè¡å§ç´°ç¯ã',
                    openTitle: 'éå',
                    openSubtitle: 'é»ä¸ä¸å¯éåå®æ´å·¥å·æª¢è¦ç«é¢ã',
                },
                defaultExpandedTitle: 'é è¨­å±é',
                defaultExpandedSubtitle: 'å¨å·¥å·æµä¸­é è¨­å±éå·¥å·åã',
            },
            localControlDefaultTitle: 'æ¬æ©æ§å¶é è¨­',
            showDebugByDefaultTitle: 'é è¨­é¡¯ç¤ºé¤é¯è³è¨',
            showDebugByDefaultSubtitle: 'å¨å®æ´å·¥å·æª¢è¦ä¸­èªåå±éåå§å·¥å·è¼è·ã',
        },
        transcript: {
            title: 'éå­ç¨¿',
            entrySubtitle: 'éåéå­ç¨¿è¨­å®',
            footer: 'èªè¨èå¤©çé¡¯ç¤ºæ¹å¼èéå­ç¨¿è¡çºã',
            codeDiffs: 'ç¨å¼ç¢¼èå·®ç°',
            codeDiffsFooter: 'è¨­å®éå­ç¨¿ä¸­ç¨å¼ç¢¼èå·®ç°å§å®¹çé¡¯ç¤ºæ¹å¼ã',
            layoutTitle: 'çé¢',
            layoutFooter: 'å¨ç°¡å®ç·æ§éå­ç¨¿èåååçµä¹éé¸æã',
            layoutPickerTitle: 'éå­ç¨¿çé¢',
            messageTimestampsTitle: 'å¨è¨æ¯ä¸æ¹é¡¯ç¤ºæéåæ¥æ',
            messageTimestampsSubtitle: 'å¨æ¯åä½¿ç¨èèå©çè¨æ¯ä¸æ¹é¡¯ç¤ºæéæ³è¨ã',
            messageTimestamps: {
                hoverWebHiddenMobileTitle: 'ç¶²é æ¸åæé¡¯ç¤ºï¼è¡åè£ç½®é±è',
                hoverWebHiddenMobileSubtitle: 'å¨ç¶²é èè¨æ¯åä½ä¸èµ·é¡¯ç¤ºæéæ³è¨ï¼ä¸¦å¨è¡åè£ç½®é±èã',
                hoverWebAlwaysMobileTitle: 'ç¶²é æ¸åæé¡¯ç¤ºï¼è¡åè£ç½®æ°¸é é¡¯ç¤º',
                hoverWebAlwaysMobileSubtitle: 'å¨ç¶²é èè¨æ¯åä½ä¸èµ·é¡¯ç¤ºæéæ³è¨ï¼ä¸¦å¨è¡åè£ç½®ä¿æå¯è¦ã',
                alwaysTitle: 'æ°¸é é¡¯ç¤º',
                alwaysSubtitle: 'æ°¸é å¨éå­ç¨¿è¨æ¯ä¸æ¹é¡¯ç¤ºæéæ³è¨ã',
                neverTitle: 'æ°¸ä¸',
                neverSubtitle: 'é±èéå­ç¨¿è¨æ¯ä¸æ¹çæéæ³è¨ã',
            },
            messageActions: {
              groupTitle: 'è¨æ¯æä½',
              groupFooter: 'è¨­å®éå­ç¨¿ä¸­çè¨æ¯é¸åèè½éæä½ã',
              selectionEnabled: {
                title: 'åç¨è¨æ¯é¸å',
                subtitle: 'å¨è¨æ¯ä¸æ¹é¡¯ç¤ºé¸ååç¤ºï¼ä»¥ä¾¿æ¹æ¬¡è¤è£½æè½é',
              },
              sendToSessionEnabled: {
                title: 'åç¨å³éå°å·¥ä½éæ®µ',
                subtitle: 'é¡¯ç¤ºæ¹æ¬¡å³éæä½ï¼å°é¸åçè¨æ¯éå å°å¦ä¸åå·¥ä½éæ®µèç¨¿',
              },
              template: {
                title: 'å³éå°å·¥ä½éæ®µç¯æ¬',
                subtitle: 'ä½¿ç¨ {{MESSAGES}}ã{{SELECTED_COUNT}} å {{SOURCE_SESSION_NAME}} ä½çºä½ä½ç¬¦',
                placeholder: '{{MESSAGES}}',
                warningMissingPlaceholder: 'æç¤ºï¼å å¥ {{MESSAGES}} å¯æ§å¶é¸åè¨æ¯åºç¾çä½ç½®',
              },
              bulkCopyFormat: {
                title: 'è¤è£½æ ¼å¼',
                subtitle: 'å¦ä½æ ¼å¼åè¤è£½çè¨æ¯',
                markdownLabeled: 'å«è§è²æ¨ç±¤ç Markdownï¼å»ºè­°ï¼',
                plain: 'ç´æå­',
              },
            },
            layout: {
                linearTitle: 'ç·æ§',
                linearSubtitle: 'ä»¥å¹³é¢åè¡¨é¡¯ç¤ºè¨æ¯ã',
                turnsTitle: 'åå',
                turnsSubtitle: 'å°è¨æ¯åçµçºä½¿ç¨èï¼å©çååã',
            },
            toolCallsGroupTitle: 'åçµå·¥å·å¼å«',
            toolCallsGroupSubtitle: 'å°å·¥å·å¼å«å£ç¸®çºæ¯åååä¸­çãå·¥å·å¼å«ãåæ®µã',
            toolCallsGroupBackgroundTitle: 'å·¥å·å¼å«ç¾¤çµèæ¯',
            toolCallsGroupBackgroundSubtitle: 'å¨å·¥å·æµæ¨¡å¼ä¸çºå·¥å·å¼å«ç¾¤çµé¡¯ç¤ºèæ¯ã',
            toolAppearanceTitle: 'å·¥å·å¤è§',
            toolAppearanceSubtitle: 'èªè¨å·¥å·å¨éå­ç¨¿ä¸­çå¤è§ã',
            motionTitle: 'åç«',
            motionFooter: 'æ§å¶éå­ç¨¿ä¸­çåç«ã',
            motionPickerTitle: 'åç«ææ',
            motion: {
                offTitle: 'éé',
                offSubtitle: 'åç¨éå­ç¨¿åç«ã',
                subtleTitle: 'ç´°ç·»ï¼é è¨­ï¼',
                subtleSubtitle: 'çºæ°æ´»åæä¾å¿«éãè¼éçåç«ã',
                fullTitle: 'å®æ´',
                fullSubtitle: 'æä¾æ´è±å¯çåç«èè½å ´ã',
            },
            advancedMotionTitle: 'é²éåç«â¦',
            advancedMotionSubtitle: 'å¾®èª¿æ°é®®åº¦èåç«åæã',
            scrollTitle: 'æ²å',
            scrollFooter: 'æ§å¶åºå®å°åºé¨çæ²åèè·³å°åºé¨è¡çºã',
            scrollPinTitle: 'åºå®å°åºé¨',
            scrollPinSubtitle: 'ç¶ä½ ä½æ¼åºé¨æè·é¨æ°è¨æ¯ã',
            jumpToBottomTitle: 'è·³å°åºé¨',
            jumpToBottomButtonLabel: 'è·³å°åºé¨',
            jumpToBottomButtonNewActivityLabel: ({ count }: { count: number }) => `${count} åæ°æ´»åï¼è·³å°åºé¨`,
            jumpToBottomSubtitle: 'ç¶ä½ åä¸æ²åä¸ææ°æ´»åæé¡¯ç¤ºæéã',
              advancedScrollTitle: 'é²éæ²åâ¦',
              advancedScrollSubtitle: 'å¾®èª¿åºå®é¾å¼èè¨æ¸å¨ã',
                advancedTitle: 'é²éâ¦',
                advancedSubtitle: 'æè½èé¤é¯æ§å¶ã',
              advanced: {
                  turnGroupingTitle: 'åååçµ',
                  turnGroupingFooter: 'æ§å¶æ¯åååä¸­å·¥å·å¼å«ç¾¤çµçå½¢ææ¹å¼ã',
                    performanceTitle: 'æè½',
                    performanceFooter: 'ä¸²æµèåè¡¨æè½æ§å¶ã',
                    coalesceEnabledTitle: 'åä½µä¸²æµæ´æ°',
                    coalesceEnabledSubtitle: 'æ¹æ¬¡èç socket æ´æ°ä»¥ä¿æå¹³æ»æ²åã',
                    coalesceWindowTitle: 'åä½µè¦çª',
                    coalesceWindowSubtitle: ({ value }: { value: string }) => `ç®åï¼${value}ms`,
                    coalesceWindowPromptTitle: 'åä½µè¦çªï¼æ¯«ç§ï¼',
                    coalesceWindowPromptBody: 'è¨­å®ç·©è¡ä¸²æµæ´æ°å¯«å¥ store çé »çã',
                    coalesceMaxBatchTitle: 'åä½µæå¤§æ¹æ¬¡å¤§å°',
                    coalesceMaxBatchSubtitle: ({ value }: { value: string }) => `ç®åï¼${value}`,
                    coalesceMaxBatchPromptTitle: 'åä½µæå¤§æ¹æ¬¡å¤§å°',
                    coalesceMaxBatchPromptBody: 'è¨­å®å®æ¬¡å¯«å¥å¯å¥ç¨è¨æ¯æ¸çä¸éã',
                    streamingPartialOutputTitle: 'é¡¯ç¤ºä¸²æµè¼¸åºçä¸­éå§å®¹',
                    streamingPartialOutputSubtitle: 'ééå¾ï¼å©çè¨æ¯åå¨å®æå¾é¡¯ç¤ºã',
                    thinkingPulseStaleTitle: 'æèéæè¦çª',
                    thinkingPulseStaleSubtitle: ({ value }: { value: string }) => `ç®åï¼${value}ms`,
                    thinkingPulseStalePromptTitle: 'æèéæè¦çªï¼æ¯«ç§ï¼',
                    thinkingPulseStalePromptBody: 'è¥éæ®µæéå§æ²ææ´æ°ï¼å°±é±èé²è¡ä¸­çæèã',
                  toolCallsStrategyTitle: 'å·¥å·å¼å«åçµç­ç¥',
                toolCallsStrategy: {
                    consecutiveTitle: 'é£çºå·¥å·ï¼é è¨­ï¼',
                    consecutiveSubtitle: 'åå°é£çºçå·¥å·å¼å«åçµçºãå·¥å·å¼å«ãã',
                    allToolsTitle: 'ååä¸­çææå·¥å·',
                    allToolsSubtitle: 'å°å®ä¸ååä¸­çææå·¥å·å¼å«åçµçºä¸åãå·¥å·å¼å«ãåæ®µã',
                },
                toolCallsCollapsedPreviewCountTitle: 'æ¶åé è¦½',
                toolCallsCollapsedPreviewCountSubtitle: ({ value }: { value: string }) => `ç¶ãå·¥å·å¼å«ãæ¶åæï¼é¡¯ç¤ºæå¾ ${value} åå·¥å·ã`,
                toolCallsCollapsedPreviewCount: {
                    offTitle: 'éé',
                    offSubtitle: 'åªé¡¯ç¤ºãå·¥å·å¼å«ãæ¨é¡ã',
                    oneTitle: '1 åå·¥å·',
                    oneSubtitle: 'å°æè¿çå·¥å·é¡¯ç¤ºçºé è¦½åã',
                    twoTitle: '2 åå·¥å·',
                    twoSubtitle: 'å°æè¿ 2 åå·¥å·é¡¯ç¤ºçºé è¦½åã',
                    threeTitle: '3 åå·¥å·',
                    threeSubtitle: 'å°æè¿ 3 åå·¥å·é¡¯ç¤ºçºé è¦½åã',
                    countTitle: ({ value }: { value: string }) => `${value} åå·¥å·`,
                    countSubtitle: ({ value }: { value: string }) => `å°æè¿ç ${value} åå·¥å·é¡¯ç¤ºçºé è¦½åã`,
                },
                motionTitle: 'åç«ï¼é²éï¼',
                motionFooter: 'åç«æä¾æ°é®®åº¦éæª»æ§å¶ï¼ä»¥ä¿ææ­·å²å§å®¹ç©©å®ã',
                freshnessTitle: 'æ°é®®åº¦è¦çª',
                freshnessSubtitle: ({ value }: { value: string }) => `ç®åï¼${value}ms`,
                freshnessPromptTitle: 'æ°é®®åº¦è¦çªï¼æ¯«ç§ï¼',
                freshnessPromptBody: 'è¨­å®æ°é ç®ç¶­æãæ°é®®ãçæä»¥å¥ç¨åç«çæéã',
                animateNewItemsTitle: 'çºæ°é ç®å å¥åç«',
                animateNewItemsSubtitle: 'çºæ°ä¸²æµé²ä¾çè¨æ¯èå·¥å·å å¥åç«ã',
                animateToolExpandCollapseTitle: 'çºå·¥å·å±éï¼æ¶åå å¥åç«',
                animateToolExpandCollapseSubtitle: 'çºè¡å§å·¥å·å±éï¼æ¶åè½å ´å å¥åç«ã',
                animateToolExpandCollapseFreshOnlyTitle: 'åå°æ°é®®å·¥å·å±éï¼æ¶åå åç«',
                animateToolExpandCollapseFreshOnlySubtitle: 'åªå°æ°é®®å·¥å·çå±éï¼æ¶åå å¥åç«ã',
                animateThinkingTitle: 'æèåç«',
                animateThinkingSubtitle: 'å¨å¯è¦æçºä¸²æµæèè¨æ¯å å¥åç«ã',
                scrollTitle: 'æ²åï¼é²éï¼',
                scrollFooter: 'å¾®èª¿åºå®é¾å¼èè·³è½è¡çºã',
                pinOffsetTitle: 'åºå®åç§»é¾å¼',
                pinOffsetSubtitle: ({ value }: { value: string }) => `ç®åï¼${value}px`,
                pinOffsetPromptTitle: 'åºå®åç§»é¾å¼ï¼åç´ ï¼',
                pinOffsetPromptBody: 'è¨­å®è·é¢åºé¨å¤é ä»ç®ä½å·²åºå®ã',
                autoFollowTitle: 'åºå®æèªåè·é¨',
                autoFollowSubtitle: 'ç¶å·²åºå®æï¼èªåè·é¨æ°æ´»åã',
                jumpMinNewCountTitle: 'è·³è½æéæå°æ¸é',
                jumpMinNewCountSubtitle: ({ value }: { value: string }) => `ç®åï¼${value}`,
                jumpMinNewCountPromptTitle: 'è·³è½æéæå°æ¸é',
                jumpMinNewCountPromptBody: 'åªæå¨æééº¼å¤æ°é ç®å°éå¾æé¡¯ç¤ºè·³è½æéã',
                jumpAnimateScrollTitle: 'è·³å°åºé¨æä½¿ç¨åç«',
                jumpAnimateScrollSubtitle: 'è·³å°åºé¨æä»¥åç«æ¹å¼æ²åã',
            },
        },
          toolDetailOverrides: {
              title: 'å·¥å·ç´°ç¯è¦å¯«',
                entrySubtitle: 'è¦å¯«åå¥å·¥å·',
              footer: 'çºç¹å®å·¥å·è¦å¯«ç´°ç¯å±¤ç´ãè¦å¯«æå¨èçæ­£è¦åå¾å¥ç¨å°æ¨æºå·¥å·åç¨±ï¼V2ï¼ã',
                expandedTitle: 'å±éç´°ç¯è¦å¯«',
                expandedFooter: 'è¦å¯«ç¹å®å·¥å·çå±éç´°ç¯å±¤ç´ã',
          },
        permissions: {
            title: 'æ¬é',
            entrySubtitle: 'éåæ¬éè¨­å®',
            footer: 'è¨­å®é è¨­æ¬éï¼ä»¥åè®æ´å¦ä½å¥ç¨å°å·è¡ä¸­çå·¥ä½éæ®µã',
            promptSurfaceTitle: 'æ¬éæç¤º',
            promptSurfaceFooter: 'é¸æå·¥ä½éæ®µæéæ¬éæ ¸åæç¤ºé¡¯ç¤ºçä½ç½®ã',
            applyChangesFooter: 'é¸ææ¬éè®æ´ä½æå°å·è¡ä¸­çå·¥ä½éæ®µçæã',
            backendFooter: 'è¨­å®ä½¿ç¨æ­¤å¾ç«¯ååå·¥ä½éæ®µæçé è¨­æ¬éæ¨¡å¼ã',
            defaultPermissionModeTitle: 'é è¨­æ¬éæ¨¡å¼',
            promptSurface: {
                composerTitle: 'ç·¨è¼¯å¨éè¿ï¼å»ºè­°ï¼',
                composerSubtitle: 'å¨è¼¸å¥æ¡éè¿é¡¯ç¤ºå®æ´çæ¬éå¡çã',
                transcriptTitle: 'å¨éå­ç¨¿ä¸­',
                transcriptSubtitle: 'å¨å·¥å·è¨æ¯å§é¡¯ç¤ºæ¬éæç¤ºã',
                bothTitle: 'å©èçé¡¯ç¤º',
                bothSubtitle: 'åæå¨ç·¨è¼¯å¨éè¿èéå­ç¨¿ä¸­é¡¯ç¤ºæç¤ºã',
            },
            applyTiming: {
                immediateTitle: 'ç«å³å¥ç¨',
                nextPromptTitle: 'æ¼ä¸ä¸åè¨æ¯å¥ç¨',
            },
        },
        subAgentGuidanceEntry: {
            openSubtitle: 'éåå­ä»£çè¨­å®',
        },
          handoff: settingsSessionHandoffTranslationExtensions['zh-Hant'],
          sessionCreation: {
              title: 'æ°å·¥ä½éæ®µå½çª',
              footer: 'é¸ææ°å·¥ä½éæ®µå½çªçéåæ¹å¼ï¼ä»¥åå°æ¡æ·å¾å¦ä½å¡«å¥å®ã',
              modalModeTitle: 'æ°å·¥ä½éæ®µå½çªæ¨¡å¼',
              modalModeSimpleTitle: 'ç°¡å®',
              modalModeSimpleSubtitle: 'éåä»¥è¼¸å¥æ¡çºä¸­å¿çç²¾ç°¡å½çªã',
              modalModeWizardTitle: 'ç²¾é',
              modalModeWizardSubtitle: 'éååå«ç¨ç«é¸æå¨çå¼å°å¼è¨­å®ã',
              wizardModeTitle: 'ç²¾éæ¨¡å¼',
              wizardModeEnabledSubtitle: 'éååå«ç¨ç«é¸æå¨çå¼å°å¼è¨­å®ã',
              wizardModeDisabledSubtitle: 'ä½¿ç¨ä»¥è¼¸å¥æ¡çºä¸­å¿çç²¾ç°¡å½çªã',
              rememberLastProjectSelectionsTitle: 'è¨ä½å°æ¡ä¸æ¬¡å·¥ä½éæ®µé¸æ',
              rememberLastProjectSelectionsEnabledSubtitle: 'å°æ¡æ·å¾æéç¨ææ°å·¥ä½éæ®µçæ©å¨ãè³æå¤¾ãå¼æãæ¨¡åèå·¥ä½éæ®µé¸é ã',
              rememberLastProjectSelectionsDisabledSubtitle: 'å°æ¡æ·å¾åªæé é¸å°æ¡æ©å¨èè³æå¤¾ã',
              rememberLastEngineSelectionsTitle: 'è¨ä½æ¯åå¼æçä¸æ¬¡æ¨¡åèé¸é ',
              rememberLastEngineSelectionsEnabledSubtitle: 'æ°å·¥ä½éæ®µæéåæ­¤å¸³æ¶ä¸æ¬¡é¸æçæ¨¡åãæ¨¡å¼èå¼æé¸é ã',
              rememberLastEngineSelectionsDisabledSubtitle: 'æ°å·¥ä½éæ®µæä½¿ç¨é è¨­å¼ï¼é¤éå°æ¡æ·å¾æèç¨¿æä¾è¨­å®ã',
              wizardSettingsTitle: 'æ°å·¥ä½éæ®µç²¾é',
              wizardSettingsSubtitle: 'é¸ææ¯åç²¾éé¸æå¨è¦é¡¯ç¤ºçºæ¸å®æä¸æé¸å®ã',
              wizardDispositionTitle: 'ç²¾éçé¢',
              wizardDispositionSubtitle: 'é¸æåªäºç²¾éé¸æå¨é¡¯ç¤ºçºæ¸å®æä¸æé¸å®ã',
              wizardLayoutTitle: 'ç²¾éçé¢',
              wizardLayoutFooter: 'æ§å¶å¯¬è¢å¹ä¸ç²¾éåæ®µçæåæ¹å¼ã',
              wizardColumnsTitle: 'éæ¬çé¢',
              wizardColumnsEnabledSubtitle: 'å¨å¯¬è¢å¹ä¸ä¸¦æé¡¯ç¤ºç¸éé¸æå¨ã',
              wizardColumnsDisabledSubtitle: 'å°ææç²¾éé¸æå¨å çå¨å®æ¬ä¸­ã',
              defaultWorktreeTitle: 'çºæ°å·¥ä½éæ®µå»ºç« worktree',
              defaultWorktreeEnabledSubtitle: 'å¨æ°ç worktree ä¸­ååæ¯åæ°ç Git å·¥ä½éæ®µã',
              defaultWorktreeDisabledSubtitle: 'å¨æé¸è³æå¤¾ä¸­ååæ°ç Git å·¥ä½éæ®µã',
              wizardPresentationTitle: 'ç²¾éé¸æå¨çé¢',
              wizardPresentationFooter: 'Auto æå°ç­åæ®µä¿ççºæ¸å®ï¼ä¸¦å°é·åæ®µåæçºå¯æå°ä¸æé¸å®ã',
              wizardPresentationAutoTitle: 'Auto',
              wizardPresentationAutoSubtitle: 'è® Happier ä¾å§å®¹æ¸éé¸ææä½³çé¢ã',
              wizardPresentationListTitle: 'æ¸å®',
              wizardPresentationListSubtitle: 'ç´æ¥å¨ç²¾éä¸­é¡¯ç¤ºææåã',
              wizardPresentationDropdownTitle: 'ä¸æé¸å®',
              wizardPresentationDropdownSubtitle: 'é¡¯ç¤ºä¸åå¯éåå®æ´é¸æå¨çç²¾ç°¡åã',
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
              title: 'é è¨­æ¬é',
              footer: 'ååæ°å·¥ä½éæ®µæå¥ç¨ãè¨­å®æªå¯é¸æè¦å¯«æ­¤å¼ã',
              applyPermissionChangesTitle: 'å¥ç¨æ¬éè®æ´',
              applyPermissionChangesImmediateSubtitle: 'ç«å³å¥ç¨å°å·è¡ä¸­çå·¥ä½éæ®µï¼ææ´æ°å·¥ä½éæ®µä¸­ç¹¼è³æï¼ã',
              applyPermissionChangesNextPromptSubtitle: 'åæ¼ä¸ä¸åè¨æ¯æå¥ç¨ã',
          },
          defaultStorage: {
              title: 'é è¨­å·¥ä½éæ®µé¡å',
              footer: 'é¸ææ°å·¥ä½éæ®µè¦ä»¥ Happier å·¥ä½éæ®µï¼æç´æ¥ç±æä¾èæ¯æ´çå·¥ä½éæ®µååã',
              globalTitle: 'å¨åé è¨­',
              persistedSubtitle: 'é è¨­å°æ°å·¥ä½éæ®µå²å­å¨ Happier ä¸­ï¼ä¸¦å¨è£ç½®éåæ­¥ã',
              directSubtitle: 'å¨æä¾èæ¯æ´æï¼ååç¶å®æ©å¨çç´æ¥å·¥ä½éæ®µã',
              globalSubtitle: ({ label }: { label: string }) => `å¨åé è¨­ï¼${label}`,
              useGlobalDefault: 'ä½¿ç¨å¨åé è¨­',
              currently: ({ label }: { label: string }) => `ç®åï¼${label}`,
          },
          replayResume: {
              title: 'éæ­æ¢å¾©',
              footer: 'ç¶ä¾æåæ¢å¾©åè½ä¸å¯ç¨æï¼å¯é¸æææè¿çéå­ç¨¿è¨æ¯éæ­å°æ°å·¥ä½éæ®µä½çºå§å®¹ã',
              enabledTitle: 'åç¨éæ­æ¢å¾©',
              enabledSubtitleOn: 'ç¶ä¾æåæ¢å¾©åè½ä¸å¯ç¨æï¼æä¾ä»¥éæ­æ¹å¼æ¢å¾©ã',
              enabledSubtitleOff: 'ä¸è¦æä¾ä»¥éæ­æ¹å¼æ¢å¾©ã',
              strategyTitle: 'éæ­ç­ç¥',
              strategy: {
                  recentTitle: 'æè¿è¨æ¯',
                  recentSubtitle: 'åªä½¿ç¨æè¿çéå­ç¨¿è¨æ¯ã',
                  summaryRecentTitle: 'æè¦ + æè¿è¨æ¯ï¼å¯¦é©ï¼',
                  summaryRecentSubtitle: 'åå«ç°¡ç­æè¦èæè¿è¨æ¯ï¼ç¡åèçºï¼ã',
              },
              summaryRunner: {
                  title: 'æè¦å·è¡å¨ï¼æéï¼',
                  backendTitle: 'å¾ç«¯',
                  backendPlaceholder: 'claude',
                  searchBackendsPlaceholder: 'æå°å¾ç«¯â¦',
                  modelTitle: 'æ¨¡å',
                  modelPlaceholder: 'default',
                  searchModelsPlaceholder: 'æå°æ¨¡åâ¦',
                  notSet: 'æªè¨­å®',
                  customTitle: 'èªè¨',
                  customBackendIdSubtitle: 'è¼¸å¥å¾ç«¯ IDï¼ä¾å¦ claudeï¼ã',
                  customModelIdSubtitle: 'è¼¸å¥æ¨¡å IDï¼ä¾å¦ defaultï¼ã',
                  requiresModelNotice: 'è«å¨ä¸æ¹é¸ææè¦æ¨¡åãæªé¸ææï¼éæ­å°åä½¿ç¨æè¿çè¨æ¯ã',
                  requiresExecutionRunsNotice: 'æè¦éè¦å·è¡éè¡ï¼ä½æ­¤å¸³æ¶å·²ééè©²åè½ãéæ­å°åä½¿ç¨æè¿çè¨æ¯ã',
              },
              recentMessagesTitle: 'è¦åå«çæè¿è¨æ¯',
              recentMessagesPlaceholder: '16',
              maxSeedCharsTitle: 'éæ­ç¨®å­å¤§å°ä¸éï¼å­åï¼',
              maxSeedCharsPlaceholder: '50000',
              maxSeedCharsRange: ({ min, max }: { min: number; max: number }) => `${min} å° ${max} åå­åãè¶åºæ­¤ç¯åçæ¸å¼æå²å­çºææ¥è¿çéå¼ã`,
          },
          toolDetailLevel: {
              titleOnlyTitle: 'åæ¨é¡',
              titleOnlySubtitle: 'å¨æéè»¸ä¸­åªé¡¯ç¤ºå·¥å·åç¨±ï¼é±èå¯æ¨é¡ãçæèå§å®¹ï¼ã',
                compactTitle: 'ç²¾ç°¡',
                compactSubtitle: 'å®è¡é¡¯ç¤ºå·¥å·åç¨± + è¡å§å¯æ¨é¡ + çæï¼é±èå§å®¹ï¼ã',
              summaryTitle: 'æè¦',
              summarySubtitle: 'å¨æéè»¸ä¸­é¡¯ç¤ºç²¾ç°¡ä¸å®å¨çæè¦ã',
              fullTitle: 'å®æ´',
              fullSubtitle: 'å¨æéè»¸ä¸­è¡å§é¡¯ç¤ºå®æ´ç´°ç¯ã',
            defaultTitle: 'é è¨­',
            defaultSubtitle: 'ä½¿ç¨å¨åé è¨­ã',
            styleDefaultTitle: 'é è¨­ï¼å»ºè­°ï¼',
            styleDefaultSubtitle: 'å¡çï¼æè¦ãå·¥å·æµï¼ç²¾ç°¡ã',
            expandedStyleDefaultTitle: 'é è¨­ï¼å»ºè­°ï¼',
            expandedStyleDefaultSubtitle: 'å¡çï¼å®æ´ãå·¥å·æµï¼æè¦ã',
        },
        terminalConnect: {
            title: 'çµç«¯é£ç·',
            legacySecretExportTitle: 'èçç§å¯å¯åºï¼ç¸å®¹æ§ï¼',
            legacySecretExportEnabledSubtitle:
                'å·²åç¨ï¼å°ä½ çèçå¸³æ¶ç§å¯å¯åºå°çµç«¯ï¼è®è¼èççµç«¯ä»å¯é£ç·ãä¸å»ºè­°ä½¿ç¨ã',
            legacySecretExportDisabledSubtitle:
                'å·²åç¨ï¼å»ºè­°ï¼ï¼åªç¨å§å®¹éé°ä½å»ºçµç«¯ï¼Terminal Connect V2ï¼ã',
        },
        windows: {
            title: 'Windows',
            defaultModeTitle: 'é è¨­ Windows é ç«¯å·¥ä½éæ®µæ¨¡å¼',
            windowNameTitle: 'Windows Terminal è¦çªåç¨±',
            windowNamePlaceholder: 'happier',
            windowNameHint: 'å¨ Windows Terminal éåçå·¥ä½éæ®µæä½¿ç¨éåå½åè¦çªï¼è®æ°çå·¥ä½éæ®µå¯ä»¥é¡¯ç¤ºçºåé ã',
        },
    },
    windowsRemoteSessionLaunchMode: {
        hidden: 'é±è',
        shortHidden: 'é±è',
        hiddenSubtitle: 'å¨èæ¯ååå·¥ä½éæ®µèä¸éåçµç«¯æ©è¦çªã',
        windowsTerminal: 'Windows Terminal',
        shortWindowsTerminal: 'WT',
        windowsTerminalSubtitle: 'å¨å±äº«ç Windows Terminal è¦çªä¸­ä»¥åé éåå·¥ä½éæ®µã',
        console: 'ä¸»æ§å°',
        shortConsole: 'ä¸»æ§å°',
        consoleSubtitle: 'å¨æ¨æºç Windows ä¸»æ§å°è¦çªä¸­éåå·¥ä½éæ®µã',
      },
    settingsVoice: {
        // Voice settings screen
        modeTitle: 'èªé³',
        modeDescription: 'è¨­å®èªé³åè½ãæ¨å¯ä»¥å®å¨ééèªé³ãä½¿ç¨ Happier Voiceï¼éè¦è¨é±ï¼ï¼æä½¿ç¨æ¨èªå·±ç ElevenLabs å¸³æ¶ã',
        mode: {
            off: 'éé',
            offSubtitle: 'ééææèªé³åè½',
            happier: 'Happier Voice',
            happierSubtitle: 'ä½¿ç¨ Happier Voiceï¼éè¦è¨é±ï¼',
            local: 'æ¬æ© OSS èªé³',
            localSubtitle: 'ä½¿ç¨æ¬æ© OpenAI ç¸å®¹ç STT/TTS ç«¯é»',
            byo: 'ä½¿ç¨æç ElevenLabs',
            byoSubtitle: 'ä½¿ç¨æ¨èªå·±ç ElevenLabs API éé°èä»£ç',
        },
        ui: {
            title: 'èªé³ä»é¢',
            footer: 'å¯é¸çèªé³äºä»¶è¢å¹æ´»åæµï¼ä¸æå¯«å¥æè©±ï¼ã',
            activityFeedEnabled: 'åç¨èªé³æ´»åæµ',
            activityFeedEnabledSubtitle: 'ä½¿ç¨èªé³æé¡¯ç¤ºæè¿çèªé³äºä»¶',
            activityFeedAutoExpandOnStart: 'éå§æèªåå±é',
            activityFeedAutoExpandOnStartSubtitle: 'èªé³éå§æèªåå±éæ´»åæµ',
            scopeTitle: 'é è¨­èªé³ç¯å',
            scopeSubtitle: 'é¸æé è¨­å°èªé³è¦çºå¨åï¼å¸³èï¼ææè©±ç¯åã',
            scopeGlobal: 'å¨åï¼å¸³èï¼',
            scopeGlobalSubtitle: 'å°è¦½æä¿æå¯è¦ï¼ä¸¦å¯åæç®æ¨æè©±',
            scopeSession: 'æè©±',
            scopeSessionSubtitle: 'å¨ååèªé³çæè©±ä¸­é²è¡æ§å¶',
        },
	            byo: {
	                title: 'ä½¿ç¨æç ElevenLabs',
	                agentReuseDialog: {
	                    title: 'Happier ä»£çå·²å­å¨',
	                    messageWithId: ({ name, id }: { name: string; id: string }) =>
	                        `æåæ¾å°ä¸åæ¢æç ElevenLabs ä»£çï¼ã${name}ãï¼idï¼${id}ï¼ã\n\nè¦æ´æ°å®éæ¯å»ºç«æ°çï¼`,
	                    messageNoId: ({ name }: { name: string }) =>
	                        `æåæ¾å°ä¸åæ¢æç ElevenLabs ä»£çï¼ã${name}ãï¼ã\n\nè¦æ´æ°å®éæ¯å»ºç«æ°çï¼`,
	                    actions: {
	                        createNew: 'æ°å¢',
	                        updateExisting: 'æ´æ°æ¢æ',
	                    },
	                },
	                configured: 'å·²è¨­å®ãèªé³ä½¿ç¨éå°è¨å¥æ¨ç ElevenLabs å¸³æ¶ã',
	                notConfigured: 'è¼¸å¥æ¨ç ElevenLabs API éé°èä»£ç IDï¼å³å¯å¨ç¡è¨é±çææ³ä¸ä½¿ç¨èªé³ã',
                createAccount: 'å»ºç« ElevenLabs å¸³è',
                createAccountSubtitle: 'å»ºç« API Key åè«åè¨»åï¼æç»å¥ï¼',
                openApiKeys: 'éå ElevenLabs API éé°',
                openApiKeysSubtitle: 'ElevenLabs â Developers â API Keys â Create API key',
                    apiKeyHelp: 'å¦ä½å»ºç« API éé°',
                    apiKeyHelpSubtitle: 'å»ºç«ä¸¦è¤è£½ ElevenLabs API éé°çéæ­¥èªªæ',
                    apiKeyHelpDialogTitle: 'å»ºç« ElevenLabs API éé°',
                    apiKeyHelpDialogBody: 'éå ElevenLabs â Developers â API Keys â Create API key â è¤è£½éé°ã',
                autoprovCreate: 'å»ºç« Happier ä»£ç',
                autoprovCreateSubtitle: 'ä½¿ç¨æ¨ç API éé°å¨ ElevenLabs å¸³æ¶ä¸­å»ºç«ä¸¦è¨­å® Happier ä»£ç',
                autoprovUpdate: 'æ´æ°ä»£ç',
                autoprovUpdateSubtitle: 'å°æ¨çä»£çæ´æ°å°ææ°ç Happier ç¯æ¬',
              autoprovCreated: ({ agentId }: { agentId: string }) => `å·²å»ºç«ä»£çï¼${agentId}`,
            autoprovUpdated: 'ä»£çå·²æ´æ°',
            autoprovFailed: 'å»ºç«/æ´æ°ä»£çå¤±æãè«åè©¦ä¸æ¬¡ã',
            agentId: 'ä»£ç ID',
            agentIdSet: 'å·²è¨­å®',
            agentIdNotSet: 'æªè¨­å®',
            agentIdTitle: 'ElevenLabs ä»£ç ID',
            agentIdDescription: 'è¼¸å¥æ¨å¨ ElevenLabs åè¡¨æ¿ä¸­çä»£ç IDã',
            agentIdPlaceholder: 'agent_...',
            apiKey: 'API éé°',
            apiKeySet: 'å·²è¨­å®',
            apiKeyNotSet: 'æªè¨­å®',
            apiKeyTitle: 'ElevenLabs API éé°',
            apiKeyDescription: 'è¼¸å¥æ¨ç ElevenLabs API éé°ãæ­¤è³ææå¨è£ç½®ä¸å å¯å²å­ã',
            apiKeyPlaceholder: 'xi-api-key',
            voiceSearchPlaceholder: 'æå°è²é³',
            speakerBoostTitle: 'èªªè©±èå¢å¼·',
            speakerBoostSubtitle: 'æåæ¸æ°åº¦èè¨å ´æï¼é¸å¡«ï¼ã',
            speakerBoostAuto: 'èªå',
            speakerBoostAutoSubtitle: 'ä½¿ç¨ ElevenLabs é è¨­å¼ã',
            speakerBoostOn: 'éå',
            speakerBoostOnSubtitle: 'å¼·å¶éåèªªè©±èå¢å¼·ã',
            speakerBoostOff: 'éé',
            speakerBoostOffSubtitle: 'å¼·å¶ééèªªè©±èå¢å¼·ã',
            voiceGroupTitle: 'è²é³',
            voiceGroupFooter: 'é¸æ ElevenLabs ä»£ççèªªè©±æ¹å¼ãè®æ´æå¨æ´æ°ä»£çå¾çæã',
            provisioningGroupTitle: 'ä»£çéç½®',
            provisioningGroupFooter: 'å¦æä½ æ´æ¹äºè²é³/èª¿æ ¡ï¼è«é»æãæ´æ°ä»£çãä»¥å¨ ElevenLabs ä¸­å¥ç¨ã',
            apiKeySaveFailed: 'ç¡æ³å²å­ API éé°ãè«åè©¦ä¸æ¬¡ã',
            disconnect: 'ä¸­æ·é£ç·',
            disconnectSubtitle: 'ç§»é¤æ­¤è£ç½®ä¸å²å­ç ElevenLabs æè­',
            disconnectTitle: 'ä¸­æ· ElevenLabs é£ç·',
            disconnectDescription: 'éå°å¾æ­¤è£ç½®ç§»é¤æ¨å·²å²å­ç ElevenLabs API éé°èä»£ç IDã',
            disconnectConfirm: 'ä¸­æ·é£ç·',
        },
        local: {
            title: 'æ¬æ© OSS èªé³',
            footer: 'è¨­å® speech-to-text (STT) è text-to-speech (TTS) ç OpenAI ç¸å®¹ç«¯é»ã',
            localhostWarning: 'æ³¨æï¼"localhost" è "127.0.0.1" éå¸¸ç¡æ³å¨ææ©ä¸ä½¿ç¨ãè«ä½¿ç¨é»è¦ç LAN IP æé§éã',
            notSet: 'æªè¨­å®',
            apiKeySet: 'å·²è¨­å®',
            apiKeyNotSet: 'æªè¨­å®',
            baseUrlPlaceholder: 'http://192.168.1.10:8000/v1',
            apiKeyPlaceholder: 'é¸å¡«',
            apiKeySaveFailed: 'ç¡æ³å²å­ API éé°ãè«åè©¦ä¸æ¬¡ã',
            googleGeminiStt: {
                provider: {
                    title: 'Google Geminiï¼é³è¨ï¼',
                    subtitle: 'ä½¿ç¨ Gemini å¤æ¨¡ææ¨¡åè½éé³è¨ã',
                    detail: 'è°·æ­ Gemini',
                },
                apiKey: {
                    title: 'Gemini API éé°',
                    promptTitle: 'Gemini API éé°',
                    promptBody: 'å¨ Google AI Studioï¼Gemini APIï¼ä¸­å»ºç« API éé°ã',
                },
                model: {
                    title: 'Gemini æ¨¡å',
                    subtitle: 'é¸æç¨æ¼è½éç Gemini æ¨¡åã',
                    searchPlaceholder: 'æå°æ¨¡å',
                    customTitle: 'èªè¨æ¨¡å IDâ¦',
                    customSubtitle: 'æåè¼¸å¥æ¨¡ååç¨±ã',
                    loadingModelsTitle: 'æ­£å¨è¼å¥æ¨¡åâ¦',
                    promptTitle: 'Gemini æ¨¡å',
                    promptBody: 'ç¯ä¾ï¼gemini-2.5-flash',
                },
                language: {
                    title: 'èªè¨',
                    subtitle: 'å¯é¸æç¤ºï¼ç¨æ¼æé«è½éæºç¢ºæ§ã',
                    searchPlaceholder: 'æå°èªè¨',
                    autoTitle: 'èªå',
                    autoSubtitle: 'ä¸æä¾èªè¨æç¤ºã',
                },
            },
            modelPackDownload: {
                progress: ({ loaded, total }: { loaded: string; total: string }) => `${loaded} / ${total}`,
                progressWithFiles: ({ loaded, total, filesDone, filesTotal }: { loaded: string; total: string; filesDone: number; filesTotal: number }) =>
                    `${loaded} / ${total} Â· ${filesDone} / ${filesTotal} åæªæ¡`,
                progressAccessibilityLabel: "ä¸è¼é²åº¦",
                verifyingDetail: "æ­£å¨é©è­",
                verifyingProgress: ({ verified, total, filesDone, filesTotal }: { verified: string; total: string; filesDone: number; filesTotal: number }) =>
                    `å·²é©è­ ${verified} / ${total} Â· ${filesDone} / ${filesTotal} åæªæ¡`,
                verifyingAccessibilityLabel: "é©è­é²åº¦",
                failedDetail: "å¤±æ",
                failedSubtitle: "ç¡æ³æºåæ¨¡åãè¼é»ä»¥éè©¦ã",
                failedResumableSubtitle: ({ size }: { size: string }) => `ä¸è¼æªå®æãå·²ä¿ç ${size}ï¼è¼é»å³å¯ç¹¼çºã`,
                incompleteDetail: "æªå®æ",
                incompleteSubtitle: ({ size }: { size: string }) => `ç®åå·²ä¸è¼ ${size}ãè¼é»ä»¥ç¹¼çºã`,
                discardSubtitle: "åªé¤æªå®æçä¸è¼ä»¥éæ¾ç©ºéã",
                discardConfirmTitle: "è¦æ¾æ£æªå®æçä¸è¼åï¼",
                discardConfirmBody: ({ size }: { size: string }) => `éæåªé¤ç®åå·²ä¸è¼ç ${size}ãä¹å¾å¯ä»¥éæ°ä¸è¼æ¨¡åã`,
                insufficientStorage: ({ required, available }: { required: string; available: string }) =>
                    `å¯ç¨ç©ºéä¸è¶³ãæ­¤ä¸è¼éè¦ ${required}ï¼ä½åå© ${available} å¯ç¨ã`,
            },
            localNeuralStt: {
                modelPack: {
                    title: 'æ¨¡åå',
                    subtitle: 'ä¸²æµ STT æ¨¡åå IDã',
                },
                modelFiles: {
                    title: 'æ¨¡åæªæ¡',
                    subtitle: 'ä¸è¼æéæªæ¡ä»¥åç¨è£ç½®ç«¯ä¸²æµ STTã',
                },
                removeModelFiles: {
                    title: 'ç§»é¤æ¨¡åæªæ¡',
                    subtitle: 'ééç§»é¤å·²ä¸è¼çæ¨¡åæªæ¡éæ¾å²å­ç©ºéã',
                    confirmTitle: 'ç§»é¤æ¨¡åæªæ¡ï¼',
                    confirmBody: 'éæå¾æ­¤è£ç½®ç§»é¤å·²ä¸è¼ç STT æ¨¡ååã',
                },
                status: {
                    installed: 'å·²å®è£',
                    installedWithBuild: ({ build }: { build: string }) => `å·²å®è£ â¢ ${build}`,
                    notInstalled: 'æªå®è£',
                },
                alerts: {
                    downloadFailedTitle: 'ä¸è¼å¤±æ',
                    downloadFailedBody: ({ message }: { message: string }) => `ç¡æ³ä¸è¼æ­¤æ¨¡ååã\n\n${message}`,
                    notInstalledTitle: 'æªå®è£',
                    notInstalledBody: 'è«åä¸è¼æ¨¡ååä»¥åç¨æ´æ°æª¢æ¥ã',
                    upToDateBody: 'æ­¤æ¨¡ååæ²æå¯ç¨æ´æ°ã',
                    updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) => (
                        'ç¾å¨ä¸è¼æ­¤æ¨¡ååçææ°çæ¬åï¼'
                        + (remoteBuild ? `\n\né ç«¯æ§å»ºï¼${remoteBuild}` : '')
                    ),
                    updatedTitle: 'å·²æ´æ°',
                    updatedBody: 'æ¨¡ååå·²æåæ´æ°ã',
                    updateFailedTitle: 'æ´æ°å¤±æ',
                    updateFailedBody: ({ message }: { message: string }) => `ç¡æ³æ´æ°æ­¤æ¨¡ååã\n\n${message}`,
                },
            },
            conversationMode: 'å°è©±æ¨¡å¼',
            conversationModeSubtitle: 'ç´æ¥å¯«å¥å·¥ä½éæ®µï¼æä½¿ç¨ä¸­ä»ä¸¦é¡¯å¼æäº¤',
            conversation: {
                handsFree: {
                    pushToTalkTitle: 'æéµèªªè©±',
                    pushToTalkSubtitle: 'æ­¤æä¾åæè½å¯«å®æçéé³ï¼åæ¬¡é»æéº¥åé¢¨å³å¯å³éãå¦éåææä½ï¼è«é¸æè£ç½®ææ¬æ©ç¥ç¶èªé³è¾¨è­ã',
                },
            },
            neuralStt: {
                webFallbackSubtitle: 'åå¨è¡åæç¨ç¨å¼ä¸­å¯ç¨ãå¨çè¦½å¨ä¸­ï¼èªé³å°æ¹ç¨çè¦½å¨çèªé³è¾¨è­ã',
            },
            mediatorBackend: 'ä¸­ä»å¾ç«¯',
            mediatorBackendSubtitle: 'Daemonï¼ä½¿ç¨ Happier å¾ç«¯ï¼æ OpenAI ç¸å®¹ HTTP',
            mediatorBackendDaemon: 'å®è­·ç¨åº',
            mediatorBackendOpenAi: 'OpenAI ç¸å®¹ HTTP',
            mediatorPermissionPolicy: 'ä¸­ä»æ¬é',
            mediatorPermissionPolicySubtitle: 'å¨ä¸­ä»å°è©±ä¸­éå¶å·¥å·ä½¿ç¨',
            mediatorPermissionReadOnly: 'å¯è®',
            mediatorPermissionNoTools: 'ä¸ä½¿ç¨å·¥å·',
            mediatorIdleTtl: 'ä¸­ä»éç½® TTL',
            mediatorIdleTtlSubtitle: 'éç½®å¾èªååæ­¢ï¼60â3600 ç§ï¼',
            mediatorIdleTtlTitle: 'ä¸­ä»éç½® TTLï¼ç§ï¼',
            mediatorIdleTtlDescription: 'è«è¼¸å¥ 60 å° 3600 ä¹éçæ¸å­ã',
            mediatorIdleTtlInvalid: 'è«è¼¸å¥ 60 å° 3600 ä¹éçæ¸å­ã',
            chatBaseUrl: 'èå¤©åºç¤ URL',
            chatBaseUrlTitle: 'èå¤©åºç¤ URL',
            chatBaseUrlDescription: 'OpenAI ç¸å®¹ chat completion ç«¯é»ç Base URLï¼éå¸¸ä»¥ /v1 çµå°¾ï¼ã',
            chatApiKey: 'Chat API éé°',
            chatApiKeyTitle: 'Chat API éé°',
            chatApiKeyDescription: 'Chat ä¼ºæå¨çé¸å¡« API éé°ï¼å å¯å²å­ï¼ãçç©ºä»¥æ¸é¤ã',
            chatModel: 'Chat æ¨¡å',
            chatModelSubtitle: 'ç¨æ¼å³æèªé³å°è©±çå¿«éæ¨¡å',
            chatModelTitle: 'Chat æ¨¡å',
            chatModelDescription: 'éå° chat ä¼ºæå¨çæ¨¡ååç¨±ï¼OpenAI ç¸å®¹æ¬ä½ï¼ã',
            commitModel: 'Commit æ¨¡å',
            commitModelSubtitle: 'ç¨æ¼ç¢çæçµæä»¤è¨æ¯çæ¨¡å',
            commitModelTitle: 'Commit æ¨¡å',
            commitModelDescription: 'ç¢çæçµ commit è¨æ¯æä½¿ç¨çæ¨¡ååç¨±ã',
            chatTemperature: 'èå¤©æº«åº¦',
            chatTemperatureSubtitle: 'æ§å¶é¨æ©æ§ï¼0â2ï¼',
            chatTemperatureTitle: 'èå¤©æº«åº¦',
            chatTemperatureDescription: 'è«è¼¸å¥ 0 å° 2 ä¹éçæ¸å­ã',
            chatTemperatureInvalid: 'è«è¼¸å¥ 0 å° 2 ä¹éçæ¸å­ã',
            chatMaxTokens: 'èå¤©æå¤§ token æ¸',
            chatMaxTokensSubtitle: 'éå¶åè¦é·åº¦ï¼çç©º = é è¨­ï¼',
            chatMaxTokensTitle: 'èå¤©æå¤§ token æ¸',
            chatMaxTokensDescription: 'è«è¼¸å¥æ­£æ´æ¸ï¼æçç©ºä½¿ç¨é è¨­å¼ã',
            chatMaxTokensPlaceholder: 'çç©ºä½¿ç¨é è¨­',
            chatMaxTokensUnlimited: 'é è¨­',
            chatMaxTokensInvalid: 'è«è¼¸å¥æ­£æ¸æçç©ºã',
            sttBaseUrl: 'STT åºç¤ URL',
            sttBaseUrlTitle: 'STT åºç¤ URL',
            sttBaseUrlDescription: 'OpenAI ç¸å®¹è½å¯«ç«¯é»ç Base URLï¼éå¸¸ä»¥ /v1 çµå°¾ï¼ã',
            sttApiKey: 'STT API éé°',
            sttApiKeyTitle: 'STT API éé°',
            sttApiKeyDescription: 'STT ä¼ºæå¨çé¸å¡« API éé°ï¼å å¯å²å­ï¼ãçç©ºä»¥æ¸é¤ã',
            sttModel: 'STT æ¨¡å',
            sttModelSubtitle: 'è½å¯«è«æ±ä¸­éåºçæ¨¡ååç¨±',
            sttModelTitle: 'STT æ¨¡å',
            sttModelDescription: 'éå° STT ä¼ºæå¨çæ¨¡ååç¨±ï¼OpenAI ç¸å®¹æ¬ä½ï¼ã',
            ttsBaseUrl: 'TTS åºç¤ URL',
            ttsBaseUrlTitle: 'TTS åºç¤ URL',
            ttsBaseUrlDescription: 'OpenAI ç¸å®¹èªé³ç«¯é»ç Base URLï¼éå¸¸ä»¥ /v1 çµå°¾ï¼ã',
            ttsApiKey: 'TTS API éé°',
            ttsApiKeyTitle: 'TTS API éé°',
            ttsApiKeyDescription: 'TTS ä¼ºæå¨çé¸å¡« API éé°ï¼å å¯å²å­ï¼ãçç©ºä»¥æ¸é¤ã',
            ttsModel: 'TTS æ¨¡å',
            ttsModelSubtitle: 'èªé³è«æ±ä¸­éåºçæ¨¡ååç¨±',
            ttsModelTitle: 'TTS æ¨¡å',
            ttsModelDescription: 'éå° TTS ä¼ºæå¨çæ¨¡ååç¨±ï¼OpenAI ç¸å®¹æ¬ä½ï¼ã',
            ttsVoice: 'TTS è²é³',
            ttsVoiceSubtitle: 'èªé³è«æ±ä¸­éåºçè²é³åç¨±/ID',
            ttsVoiceTitle: 'TTS è²é³',
            ttsVoiceDescription: 'éå° TTS ä¼ºæå¨çè²é³åç¨±/IDï¼OpenAI ç¸å®¹æ¬ä½ï¼ã',
            ttsFormat: 'TTS æ ¼å¼',
            ttsFormatSubtitle: 'TTS åå³çé³è¨æ ¼å¼',
            ttsFormatOptions: {
                mp3Subtitle: 'è¼¸åºè¼å°ï¼ç¸å®¹æ§æ´é«ã',
                wavSubtitle: 'è¼¸åºè¼å¤§ï¼æªå£ç¸®ã',
            },
            testTts: 'æ¸¬è©¦ TTS',
            testTtsSubtitle: 'ä½¿ç¨å·²è¨­å®çæ¬æ© TTSï¼è£ç½® TTS æç«¯é»ï¼æ­æ¾ä¸æ®µç­ç¤ºä¾',
            testTtsSample: 'ä½ å¥½ï¼éè£¡æ¯ Happierãéæ¯ä½ æ¬æ© TTS çæ¸¬è©¦ã',
            testTtsMissingBaseUrl: 'è«åè¨­å® TTS åºç¤ URLã',
            testTtsFailed: 'TTS æ¸¬è©¦å¤±æãè«æª¢æ¥ä½ çåºç¤ URLãAPI éé°ãæ¨¡åèè²é³ã',
            autoSpeak: 'èªåæè®åè¦',
            autoSpeakSubtitle: 'éåºèªé³è¨æ¯å¾æè®ä¸ä¸åå©çåè¦',
        },
        privacy: {
            title: 'é±ç§',
            footer: 'èªé³ä¾æåææ¥æ¶æé¸çå·¥ä½éæ®µå§å®¹ã',
            shareSessionSummary: 'åäº«å·¥ä½éæ®µæè¦',
            shareSessionSummarySubtitle: 'å¨èªé³å§å®¹ä¸­åå«å·¥ä½éæ®µæè¦',
            shareRecentMessages: 'åäº«æè¿è¨æ¯',
            shareRecentMessagesSubtitle: 'å¨èªé³å§å®¹ä¸­åå«æè¿è¨æ¯',
            recentMessagesCount: 'æè¿è¨æ¯æ¸é',
            recentMessagesCountSubtitle: 'åå«å¤å°åæè¿è¨æ¯ï¼0â50ï¼',
            recentMessagesCountTitle: 'æè¿è¨æ¯æ¸é',
            recentMessagesCountDescription: 'è«è¼¸å¥ 0 å° 50 ä¹éçæ¸å­ã',
            recentMessagesCountInvalid: 'è«è¼¸å¥ 0 å° 50 ä¹éçæ¸å­ã',
            shareToolNames: 'åäº«å·¥å·åç¨±',
            shareToolNamesSubtitle: 'å¨èªé³å§å®¹ä¸­åå«å·¥å·åç¨±/æè¿°',
            shareDeviceInventory: 'åäº«è£ç½®æ¸å®',
            shareDeviceInventorySubtitle: 'åè¨±èªé³ååºæè¿çå·¥ä½åãè£ç½®èä¼ºæå¨',
            shareToolArgs: 'åäº«å·¥å·åæ¸',
            shareToolArgsSubtitle: 'åå«å·¥å·åæ¸ï¼å¯è½åå«è·¯å¾æç§å¯ï¼',
            sharePermissionRequests: 'åäº«æ¬éè«æ±',
            sharePermissionRequestsSubtitle: 'è½éæ¬éæç¤ºå°èªé³',
            shareFilePaths: 'åäº«æ¬æ©æªæ¡è·¯å¾',
            shareFilePathsSubtitle: 'å¨èªé³å§å®¹ä¸­åå«æ¬æ©è·¯å¾ï¼ä¸å»ºè­°ï¼',
        },
        languageTitle: 'èªè¨',
        languageDescription: 'é¸ææ¨å¸æèªé³å©çäºåä½¿ç¨çèªè¨ãæ­¤è¨­å®å°å¨æ¨çææè£ç½®éåæ­¥ã',
        preferredLanguage: 'åå¥½èªè¨',
        preferredLanguageSubtitle: 'èªé³å©çåæä½¿ç¨çèªè¨',
        language: {
            searchPlaceholder: 'æå°èªè¨...',
            title: 'èªè¨',
            footer: ({ count }: { count: number }) => `${count} ç¨®å¯ç¨èªè¨`,
            autoDetect: 'èªååµæ¸¬',
            autoDetectSubtitle: 'è®è¾¨è­å¨èªè¡æ±ºå®ï¼å»ºè­°ï¼ã',
            customTitle: 'èªè¨â¦',
            customSubtitle: 'è¼¸å¥ BCP-47 èªè¨æ¨ç±¤ã',
            options: {
                english: 'è±èª',
                englishUs: 'è±èªï¼ç¾åï¼',
                french: 'æ³èª',
                spanish: 'è¥¿ç­çèª',
            },
        },
    },

    settingsAccount: {
        // Account settings screen
        accountInformation: 'å¸³æ¶è³è¨',
        status: 'çæ',
        statusActive: 'æ´»èº',
        statusNotAuthenticated: 'æªé©è­',
        anonymousId: 'å¿å ID',
        publicId: 'å¬å± ID',
        notAvailable: 'ä¸å¯ç¨',
        linkNewDevice: 'ææ QR ç¢¼ä»¥é£çµæ°è£ç½®',
        linkNewDeviceSubtitle: 'æææ°è£ç½®ä¸é¡¯ç¤ºç QR ç¢¼',
        profile: 'åäººè³æ',
        name: 'å§å',
        github: 'GitHub',
        showGitHubOnProfile: 'å¨åäººè³æä¸­é¡¯ç¤º',
        showProviderOnProfile: ({ provider }: { provider: string }) => `å¨åäººè³æä¸­é¡¯ç¤º ${provider}`,
        tapToDisconnect: 'é»æä¸­æ·é£ç·',
        server: 'ä¼ºæå¨',
        backup: 'åä»½',
        backupDescription: 'æ¨çéé°æ¯æ¢å¾©å¸³æ¶çå¯ä¸æ¹æ³ãè«å°å¶ä¿å­å¨å®å¨çå°æ¹ï¼æ¯å¦å¯ç¢¼ç®¡çå¨ä¸­ã',
        secretKey: 'éé°',
        tapToReveal: 'é»æé¡¯ç¤º',
        tapToHide: 'é»æé±è',
        secretKeyLabel: 'éé°ï¼é»æè¤è£½ï¼',
        secretKeyCopied: 'éé°å·²è¤è£½å°åªè²¼ç°¿ãè«å°å¶ä¿å­å¨å®å¨çå°æ¹ï¼',
        secretKeyCopyFailed: 'è¤è£½éé°å¤±æ',
        privacy: 'é±ç§',
        privacyDescription: 'ééåäº«å¿åä½¿ç¨è³æä¾å¹«å©æ¹é²æç¨ç¨å¼ãä¸ææ¶éåäººè³è¨ã',
        analytics: 'åæ',
        analyticsDisabled: 'ä¸åäº«è³æ',
        analyticsEnabled: 'åäº«å¿åä½¿ç¨è³æ',
        crashReports: 'ç¶æ©åå ±',
        crashReportsDisabled: 'ä¸åäº«ç¶æ©åå ±',
        crashReportsEnabled: 'åäº«ç¶æ©åå ±',
        dangerZone: 'å±éªåå',
        logout: 'ç»åº',
        logoutSubtitle: 'ç»åºä¸¦æ¸é¤æ¬æ©è³æ',
        logoutConfirm: 'æ¨ç¢ºå®è¦ç»åºåï¼è«ç¢ºä¿æ¨å·²åä»½éé°ï¼',
        encryptionUpdateFailed: 'ç¡æ³æ´æ°å å¯è¨­å®',
        requireE2ee: 'è¦æ±ç«¯å°ç«¯å å¯',
        requireE2eeDescription: 'æçµå¨æ­¤è£ç½®åå·²åæ­¥çå®è­·ç¨åºä¸ä½¿ç¨ææå¸³æ¶è¨­å®èå·¥ä½éæ®µã',
        requireE2eeNeedsEncryptionTitle: 'è«ååç¨å å¯',
        requireE2eeNeedsEncryptionDescription: 'è«åçºæ­¤å¸³æ¶åç¨ç«¯å°ç«¯å å¯ï¼åå°å¶è¨­çºå¿è¦ã',
        secretKeyMissing: 'å¯é°ä¸å¯ç¨ãè«åå¾©åä½ çå¸³æ¶ã',
        restoreRequiredTitle: 'éè¦å¾©å',
        restoreRequiredBody:
            'æ­¤å¸³æ¶åå«å·²å å¯çæ­·å²è¨éãè¦å¨æ­¤è£ç½®ä¸éæ°åç¨å å¯ï¼è«åå¾©åä½ çå¯é°ãå¦æä½ éºå¤±äºå¯é°ï¼å¯ä»¥éè¨­å¸³æ¶ä»¥éæ°éå§ï¼èçå å¯æ­·å²ç¡æ³å¾©åï¼ã',
    },

    settingsLanguage: {
        // Language settings screen
        title: 'èªè¨',
        description: 'é¸ææ¨å¸ææç¨ç¨å¼ä»é¢ä½¿ç¨çèªè¨ãæ­¤è¨­å®å°å¨æ¨çææè£ç½®éåæ­¥ã',
        currentLanguage: 'ç®åèªè¨',
        automatic: 'èªå',
        automaticSubtitle: 'å¾è£ç½®è¨­å®ä¸­åµæ¸¬',
        needsRestart: 'èªè¨å·²æ´æ¹',
        needsRestartMessage: 'æç¨ç¨å¼éè¦éæ°ååä»¥å¥ç¨æ°çèªè¨è¨­å®ã',
        restartNow: 'ç«å³éæ°åå',
    },

    connectButton: {
        authenticate: 'é©è­çµç«¯',
        authenticateWithUrlPaste: 'éé URL è²¼ä¸é©è­çµç«¯',
        pasteAuthUrl: 'è²¼ä¸ä¾èªæ¨çµç«¯çé©è­ URL',
    },

    updates: {
        title: 'æ´æ°',
        thisAppTitle: 'Happier',
        happierCliTitle: 'Happier CLI',
        sections: {
            thisApp: 'æ­¤æç¨ç¨å¼',
            thisComputer: 'æ­¤é»è¦',
            machine: 'æ©å¨',
        },
        offline: 'é¢ç·',
        pill: {
            updates: ({ count }: { count: number }) => 'æ´æ°',
            running: 'æ­£å¨æ´æ°â¦',
            ready: 'éæ°ååä»¥æ´æ°',
            failed: 'æ´æ°æªå®æ',
            required: 'éè¦æ´æ°',
            completed: 'å·²æ´æ°',
        },
        a11y: {
            pillAvailable: ({ count }: { count: number }) => `æ´æ°ï¼${count} åå¯ç¨`,
            pillRunning: 'æ´æ°ï¼æ­£å¨æ´æ°',
            pillReady: 'æ´æ°ï¼éæ°ååä»¥å®æ',
            pillFailed: 'æ´æ°ï¼ææ´æ°æªå®æ',
            pillRequired: 'æ´æ°ï¼éè¦æ´æ°',
            pillCompleted: 'æ´æ°ï¼å·²å®æ',
            rowOn: ({ title, where }: { title: string; where: string }) => `${where} ä¸ç ${title}`,
            actionOn: ({ action, title, where }: { action: string; title: string; where: string }) => `${action} ${where} ä¸ç ${title}`,
            progress: ({ percent }: { percent: number }) => `ç¾åä¹ ${percent}`,
        },
        summary: {
            checking: 'æ­£å¨æª¢æ¥æ´æ°â¦',
            available: ({ count }: { count: number }) => `æ ${count} åå¯ç¨æ´æ°`,
            updatingBatch: ({ done, total }: { done: number; total: number }) => `æ­£å¨æ´æ°ç¬¬ ${Math.min(done + 1, total)} åï¼å± ${total} åâ¦`,
            updating: 'æ­£å¨æ´æ°â¦',
            keepWorking: 'ä½ å¯ä»¥ç¹¼çºå·¥ä½ã',
            ready: 'éæ°ååä»¥å®æ Happier çæ´æ°',
            failedCount: ({ count }: { count: number }) => `${count} åæ´æ°æªå®æ`,
            notCheckedYet: 'å°æªæª¢æ¥',
            required: 'éè¦æ´æ°',
            upToDate: 'å·²æ¯ææ°çæ¬',
            unknown: 'é¨åçæ¬ç¡æ³æª¢æ¥',
            unchecked: 'æ²æå·²ç¥çæ´æ°',
            uncheckedMeta: 'é¨åå·¥å·å°æªæª¢æ¥ã',
            offline: 'é¨åæ©å¨ç®åé¢ç·',
            checkedAt: ({ time }: { time: string }) => `ä¸æ¬¡æª¢æ¥ï¼${time}`,
            upToDateDescription: 'Happierãå¶å½ä»¤åå·¥å·åä½ çä»£çé½å·²æ¯ææ°çæ¬ã',
            unknownDescription: "é¨åæ´æ°è³è¨ç¡æ³åå¾æä¾èªå¿«åãè«æ¥çç¸éåä»¥ç­è§£è©³æã",
            offlineDescription: 'ææå¯é£ç·çé ç®é½å·²æ¯ææ°çæ¬ãé¢ç·çæ©å¨æå¨éæ°ä¸ç·å¾æª¢æ¥ã',
        },
        settingsSubtitle: {
            upToDate: 'å·²æ¯ææ°çæ¬',
            available: ({ count }: { count: number }) => `æ ${count} åå¯ç¨æ´æ°`,
            running: 'æ­£å¨æ´æ°â¦',
            ready: 'éæ°ååä»¥å®ææ´æ°',
            required: 'éè¦æ´æ°',
            failed: 'ææ´æ°æªå®æ',
            unknown: 'ç¡æ³æª¢æ¥æææ´æ°',
            unchecked: 'é¨åå·¥å·æªæª¢æ¥',
            offline: 'é¨åæ©å¨ç®åé¢ç·',
            checking: 'æ­£å¨æª¢æ¥æ´æ°â¦',
        },
        action: {
            update: 'æ´æ°',
            updateAll: 'å¨é¨æ´æ°',
            restart: 'éæ°ååä»¥æ´æ°',
            reload: 'éæ°è¼å¥',
            storeIos: 'å¨ App Store ä¸­æ´æ°',
            storeAndroid: 'å¨ Google Play ä¸­æ´æ°',
            checkNow: 'æª¢æ¥æ´æ°',
            stopAfterThis: 'å®æéåå¾åæ­¢',
            skipVersion: 'ç¥éæ­¤çæ¬',
            openUpdates: 'éåæ´æ°',
            whatsNew: 'æ°åè½',
            viewLog: 'æª¢è¦è¨é',
        },
        row: {
            versionChange: ({ from, to }: { from: string; to: string }) => `${from} â ${to}`,
            upToDateVersion: ({ version }: { version: string }) => `å·²æ¯ææ°çæ¬ Â· ${version}`,
            available: ({ version }: { version: string }) => `${version} å¯ç¨`,
            downloading: ({ version }: { version: string }) => `æ­£å¨ä¸è¼ ${version}`,
            downloadingUpdate: 'æ­£å¨ä¸è¼æ´æ°',
            updatingTo: ({ version }: { version: string }) => `æ­£å¨æ´æ°è³ ${version}â¦`,
            updating: 'æ­£å¨æ´æ°â¦',
            restarting: 'æ­£å¨éæ°ååâ¦',
            restartingService: 'æ­£å¨éæ°ååèæ¯æåâ¦',
            readyVersion: ({ version }: { version: string }) => `${version} å·²æºåå°±ç·`,
            ready: 'æ´æ°å·²å°±ç·',
            webNewBuild: 'Happier çæ°çæ¬å·²æºåå°±ç·',
            requiredApp: 'æ­¤çæ¬å·²ä¸åæ¯æ´ãè«æ´æ°ä»¥ç¹¼çºä½¿ç¨ Happierã',
            appCheckFailed: 'ç¡æ³æª¢æ¥æ¯å¦ææ°çæ¬ã',
            appDownloadFailed: 'ä¸è¼æªå®æã',
            appInstallFailed: 'ç¡æ³å®è£æ´æ°ã',
            cachedRelease: "å¿«åçç¼è¡è³è¨ï¼æ­¤èä¸æéæ°æ´ç",
            cachedReleaseChannel: ({ channel }: { channel: string }) => `å¿«åç ${channel} ç¼è¡è³è¨ï¼æ­¤èä¸æéæ°æ´ç`,
            manualUpdateInterruptsSessions: "è«å¨æ­¤é»è¦ä¸æ´æ°ãæåå¯è½åæ­¢ï¼å·è¡ä¸­çå·¥ä½éæ®µå¯è½çµæã",
            latestUnknown: 'ç¡æ³æª¢æ¥æ¯å¦ææ°çæ¬',
            rolledBack: ({ kept, target }: { kept: string; target: string }) => `${target} æªè½å¨éå°æ©å¨ä¸ååï¼å æ­¤ä»ç¶­æ ${kept}ã`,
            installedByYou: 'ç±ä½ å®è£',
            updateItYourWay: 'è«ä¾ç§ä½ å®è£æçæ¹å¼æ´æ°ã',
            offline: 'é¢ç·æç¡æ³æ´æ°',
            skipped: ({ version }: { version: string }) => `å·²ç¥é ${version}`,
            checking: 'æ­£å¨æª¢æ¥â¦',
            failedGeneric: 'æ´æ°æªå®æï¼è«åè©¦ä¸æ¬¡ã',
            remoteUnsupported: 'éå°æ©å¨ç¡æ³é ç«¯æ´æ°å¶å½ä»¤åå·¥å·ãè«ç´æ¥å¨è©²æ©å¨ä¸æ´æ°ã',
            archiveExpandedByteLimit: "ä¸è¼çå·è¡ç°å¢è¶éäºè§£å£ç¸®å¤§å°éå¶ãè«æ´æ° Happier å¾éè©¦ã",
            updateNotVerified: 'æ´æ°å·²å·è¡ï¼ä½çæ¬æ²æè®æ´ã',
            rolledBackLocal: 'æ´æ°æªè½ååï¼å æ­¤éå°é»è¦å·²åå¾©å°ååççæ¬ã',
            smokeFailed: 'æ°çæ¬ç¡æ³å¨éå°é»è¦ä¸å·è¡ï¼å æ­¤æ²æä»»ä½è®æ´ã',
            waitingReconnect: 'å·²å®è£ï¼æ­£å¨ç­å¾éå°æ©å¨éæ°é£ç·',
            couldNotStart: ({ message }: { message: string }) => `ç¡æ³éå§æ´æ°ï¼${message}`,
            restartsService: 'æéæ°ååèæ¯æåï¼å·¥ä½éæ®µå°éæ°é£ç·ã',
            alreadyCurrent: 'å·²æ¯ææ°çæ¬',
            anotherUpdateRunning: 'éå°æ©å¨ä¸æ­£å¨é²è¡å¦ä¸åæ´æ°ãå®æå¾è«åè©¦ä¸æ¬¡ã',
            outcomeUnknown: 'ç¡æ³ç¢ºèªæ´æ°å·²éå§ãè«åè©¦ä¸æ¬¡ä»¥æª¢æ¥ã',
            othersUpToDate: ({ count }: { count: number }) => `å¦æ ${count} é å·²æ¯ææ°çæ¬`,
            waitingOffline: ({ count }: { count: number }) => `${count} åæ´æ°æ­£å¨ç­å¾å¶éæ°ä¸ç·`,
        },
        footer: 'æ´æ°æå¨æ¯å°æ©å¨ä¸åå¥å®è£ãå½ä»¤åå·¥å·æ´æ°å¾ï¼Happier æéæ°ååè©²æ©å¨çèæ¯æåã',
        tray: {
            available: ({ count }: { count: number }) => `æå¯ç¨æ´æ° (${count})â¦`,
            running: 'æ­£å¨æ´æ°â¦',
            ready: 'éæ°ååä»¥æ´æ° Happier',
            required: 'éè¦æ´æ°â¦',
            failed: 'ææ´æ°æªå®æâ¦',
        },
    },

    changelog: {
        // Used by the changelog screen
        version: ({ version }: { version: number }) => `çæ¬ ${version}`,
        noEntriesAvailable: 'æ²æå¯ç¨çæ´æ°æ¥èªæ¢ç®ã',
    },

    releaseNotes: {
        viewFullChangelog: 'æ¥çå®æ´çæ¬èªªæ',
        mediaUnavailable: 'åªé«ä¸å¯ç¨',
        storyDeck: {
          dragToDismiss: 'æåéé',
          letsGo: 'éå§å§ï¼',
          slideAnnouncement: ({ title, current, total }: { title: string; current: number; total: number }) => `${title} - ${current} / ${total}`,
        },
        defaultTitle: 'æ°åè½',
        onboardingShowcase: {
                "title": "æ­¡è¿ä½¿ç¨ Happier",
                "subtitle": "ä½ ç AI ä»£çï¼åºç¾å¨æ¯åå·¥ä½å ´æ¯ã",
                "cards": {
                    "welcome": {
                        "title": "æ­¡è¿ä½¿ç¨ Happier",
                        "everywhereTitle": "ä½ ç AI ä»£çï¼åºç¾å¨æ¯åå·¥ä½å ´æ¯",
                        "everywhereBody": "Claude CodeãCodexãOpenCodeãPiï¼ä»¥åæ´å¤ï¼ææ©ãå¹³æ¿ãçè¦½å¨ææ¡é¢ç«¯é½è½ä½¿ç¨ã",
                        "cockpitTitle": "ä½ çè¡å cockpit",
                        "cockpitBody": "èå¤©ãæªæ¡ãGitãç·¨è¼¯å¨ãçµç«¯æ©ãæé ä¸¦ç¼å¸ä¸ä¸åå°æ¡æéçä¸åï¼é½å¨æå°ã",
                        "existingTitle": "æ¢æå·¥ä½éæ®µï¼å·²ç¶å¨é£è£¡",
                        "existingBody": "ä»»ä½å¨ä½ æ©å¨ä¸å·è¡ç ClaudeãCodex æ OpenCode å·¥ä½éæ®µï¼é½å¯ä»¥å¨ Happier ä¸­å³æéåã",
                        "voiceTitle": "å¯ä»¥ä¸èµ·è¦åæ¿çªçèªé³å©ç",
                        "voiceBody": "è©¢åä»£çæ­£å¨åä»éº¼ï¼æ ¸åæ¬éè«æ±ï¼ä¸¦å³éè¨æ¯ãå¨ç¨åæåã",
                        "reviewTitle": "æª¢è¦ diff ä¸¦çä¸è©è«",
                        "reviewBody": "å¨æªæ¡æ diff çç¹å®è¡åæ¨è¨ï¼é¸æè¦å³éçåè¨»ï¼ä¸¦ç´æ¥äº¤çµ¦ä»£çã",
                        "subagentsTitle": "è·¨ provider ç subagents",
                        "subagentsBody": "å¾ Claude å·¥ä½éæ®µåå Codex subagentsãæå·¥ä½æçµ¦å¤åä»£çãè®è¨æ¯å¨å·¥ä½éæ®µä¹éæµè½ã",
                        "tuisTitle": "ä½¿ç¨ä½ åæ­¡ç TUI",
                        "tuisBody": "å¨åççµç«¯æ© UI ä¸­å·è¡ Claude CodeãCodex æ OpenCodeãHappier ææ·åå®ï¼ä¸¦åæ­¥å°æ¯å°è£ç½®ã",
                        "inboxTitle": "ä¸å inboxãææå·¥ä½éæ®µã",
                        "inboxBody": "ææå¾æ ¸åäºé ãæ¬éè«æ±èå¾æª¢é±å·¥ä½éæ®µï¼è·¨æææ©å¨éä¸­å¨ä¸åå°æ¹ã",
                        "mcpTitle": "ä¸å MCP è¨­å®ãææ providerã",
                        "mcpBody": "MCP ä¼ºæå¨åªéå®ç¾©ä¸æ¬¡ãå®åå¯ç¨æ¼ææ backendï¼åæ¬ä¸åçæ¯æ´ MCP ç providerã",
                        "controlTitle": "æéãsteerãforkãrollback",
                        "controlBody": "ä»£çå¿ç¢æåæéè¨æ¯ãSteer æ­£å¨å·è¡ç turnãå¾ä»»æè¨æ¯ forkãéè¦æåæ»¾ã",
                        "automationsTitle": "èªåå",
                        "automationsBody": "å®ææç¨ä»£çå·¥ä½éæ®µï¼ç¨æ¼ç£æ§ PRãæª¢æ¥ issueï¼ææåºå®é »çå·è¡ä»»ä½ä»»åã",
                        "accountsTitle": "å¤å¸³èèéé¡è¿½è¹¤",
                        "accountsBody": "é£çµå¤å Claude æ OpenAI å¸³èï¼åäººãå·¥ä½ãåéãç´æ¥å¨æç¨ç¨å¼ä¸­ç£æ§æ¯åå¸³èçä½¿ç¨éã",
                        "promptsTitle": "Promptsãskills å profiles",
                        "promptsBody": "å¯éè¤ä½¿ç¨ç promptsãskill bundles å backend profilesï¼å¨æ¯åå·¥ä½éæ®µèè£ç½®ä¹éåæ­¥ã",
                        "privacyTitle": "éæºãç«¯å°ç«¯å å¯ãå¯èªè¡è¨ç®¡ã",
                        "privacyBody": "ä½ çå·¥ä½éæ®µä¿æç§å¯ãåå§ç¢¼éæ¾ãä¸åæä»¤å³å¯èªè¡è¨ç®¡ã",
                        "petsTitle": "èªè­ Pets",
                        "petsBody": "é·æéå·¥ä½éæ®µè£¡çå°å¤¥ä¼´ãæç¨åï¼ä¹è¨±ãè¿·äººåï¼ç¶ç¶ã"
                    },
                    "anywhere": {
                        "title": "é¨æéå§ãå°èç¹¼çºã",
                        "wideTitle": "é¨æéå§ã\nå°èç¹¼çºã",
                        "body": "å¾ä»»ä½å°æ¹ååå·¥ä½éæ®µãééææ©ãçè¦½å¨ææ¡é¢ç«¯å³æè·é²ãå³éè¨æ¯ä¸¦æ ¸åæ¬éã",
                        "alt": "è·¨è£ç½®ä»£çå·¥ä½éæ®µçæ½è±¡ä½ä½åã"
                    },
                    "terminalTuis": {
                        "title": "ä½ åæ­¡çµç«¯æ©ï¼æåä¹æ¯ï¼",
                        "wideTitle": "ä½ åæ­¡çµç«¯æ©ï¼\næåä¹æ¯ï¼",
                        "body": "å¨åççµç«¯æ© UI ä¸­å·è¡ Claude CodeãCodex æ OpenCodeãééææ©è·é²ãå³éè¨æ¯ä¸¦æ ¸åæ¬éã",
                        "alt": "çµç«¯æ© TUI åæ­¥çæ½è±¡ä½ä½åã"
                    },
                    "cockpit": {
                        "title": "ä½ éè¦çä¸åãä¸é»å³éã",
                        "wideTitle": "ä½ éè¦çä¸åã\nä¸é»å³é",
                        "body": "èå¤©ãæªæ¡ãGitãç·¨è¼¯å¨ãçµç«¯æ©ãåä»£çäºåï¼çè¦½ä¸¦ç·¨è¼¯æªæ¡ï¼æª¢è¦ diffï¼ç®¡ç Git åæ¯ï¼éå PRï¼ä¸¦éåå³æçµç«¯æ©ã",
                        "alt": "è¡å cockpit çæ½è±¡ä½ä½åã"
                    },
                    "existingSessions": {
                        "title": "æ¢æ ClaudeãCodexãOpenCode å·¥ä½éæ®µï¼å·²ç¶å¨é£è£¡ã",
                        "body": "çè¦½ä»»ä½ ClaudeãCodex æ OpenCode å·¥ä½éæ®µï¼ç¡è«ç®åæ¯å¦å·è¡ã",
                        "alt": "æ¢æ provider å·¥ä½éæ®µçæ½è±¡ä½ä½åã"
                    },
                    "voiceAssistant": {
                        "title": "ä¸ä½å¯ä»¥äº¤è«çåäº",
                        "wideTitle": "èªé³å©æï¼ä¸ä½å¯ä»¥äº¤è«çåäº",
                        "body": "èªé³å©çæç£æ§æææ­£å¨å·è¡çå·¥ä½éæ®µãä¸èµ·è¦åæ¿çªä¸ä¸æ­¥ä¿®æ¹ãæ ¸åæ¬éï¼éææ´å¤ï¼å¨ç¨åæåã",
                        "alt": "èªé³å©ççæ½è±¡ä½ä½åã"
                    },
                    "reviewComments": {
                        "title": "æª¢è¦ç¨å¼ç¢¼ä¸¦çä¸è©è«",
                        "body": "çè¦½ä»£ççä¿®æ¹å diffãæ¨è¨ä½ æ³èççç²¾ç¢ºè¡ãæå®åå³éçµ¦ç®åå·¥ä½éæ®µä¸­çä»£çï¼æå³éå°ä¸åæ°å·¥ä½éæ®µã",
                        "alt": "æª¢è¦è©è«çæ½è±¡ä½ä½åã"
                    },
                    "subagents": {
                        "title": "ä¸åå·¥ä½éæ®µï¼å¤ provider subagents",
                        "body": "å¨ä»»ä½å·¥ä½éæ®µä¸­åå CodexãClaude æå¶ä» subagentsãéç¨æ¯ä¸åçåªå¢ï¼è®å®åä¸èµ·å¨åä¸åå·¥ä½éæ®µä¸­å·¥ä½ã",
                        "alt": "è·¨ provider subagents çæ½è±¡ä½ä½åã"
                    },
                    "inbox": {
                        "title": "åä¹ä¸æå¤±å»èçµ¡",
                        "body": "åæå·è¡ 10 åå·¥ä½éæ®µï¼ä¸ç¥éåªè£¡éè¦ä½ éæ³¨ï¼Inbox æé¡¯ç¤ºææå·¥ä½éæ®µåæ©å¨ä¸çå¨é¨æ´»åã",
                        "alt": "å¨å inbox çæ½è±¡ä½ä½åã"
                    },
                    "mcp": {
                        "title": "ä¸åè¨­å®ãææ providerã",
                        "wideTitle": "ä¸åè¨­å®ã\nææ providerã",
                        "body": "å¨ Happier ä¸­å®ç¾©ä¸æ¬¡ MCPï¼å®åå³å¯è·¨ææ backend å·¥ä½ï¼çè³åæ¬ä¸åçæ¯æ´ MCP ç backendãç®¡ç skillsãprompts ç­ç­ï¼",
                        "alt": "å±äº« MCP è¨­å®çæ½è±¡ä½ä½åã"
                    },
                    "queue": {
                        "title": "æéãsteerãforkãrollback",
                        "body": "ä»£çå¿ç¢æåæéè¨æ¯ãSteer æ­£å¨å·è¡çå·¥ä½éæ®µãå¾ä»»æè¨æ¯ forkãææ³ä¸å°å°± rollbackã",
                        "alt": "å·¥ä½éæ®µæ§å¶å·¥å·çæ½è±¡ä½ä½åã"
                    },
                    "automations": {
                        "title": "ä½ çä»£çï¼ææç¨å·è¡",
                        "body": "æç¨é±ææ§å·¥ä½éæ®µä¾ç£æ§ pull requestãæª¢æ¥ issueï¼æå®æå·è¡ä»»ä½ä»»åã",
                        "alt": "æç¨ä»£çèªååçæ½è±¡ä½ä½åã"
                    },
                    "accounts": {
                        "title": "å¤å¸³èèéé¡è¿½è¹¤",
                        "body": "é£çµå¤å OpenAI æ Claude å¸³èãç´æ¥å¨æç¨ç¨å¼ä¸­ç£æ§æ¯åå¸³èçä½¿ç¨éåéé¡ã",
                        "alt": "å·²é£çµå¸³èèéé¡çæ½è±¡ä½ä½åã"
                    },
                    "privacy": {
                        "title": "éæºãç«¯å°ç«¯å å¯ã",
                        "wideTitle": "éæºã\nç«¯å°ç«¯å å¯ã",
                        "body": "ä½ çç¨å¼ç¢¼ãprompts åå·¥ä½éæ®µå§å®¹æåå¨è£ç½®ä¸å å¯ï¼ææå°éä»»ä½ä¼ºæå¨ãPrivate by design. Open by default.",
                        "alt": "é±ç§èèªè¡è¨ç®¡çæ½è±¡ä½ä½åã"
                    },
                    "pets": {
                        "title": "å¥åä¸åäººæèãèªè­ Petsã",
                        "wideTitle": "å¥åä¸åäººæèã\nèªè­ Petsã",
                        "body": "ä¸åå°å¤¥ä¼´ï¼å¹«å©ä½ å¨å¤åå·¥ä½éæ®µä¹éä¿æç¯å¥ãæç¨åï¼ä¹è¨±ãè¿·äººåï¼ç¶ç¶ã",
                        "alt": "Pets çæ½è±¡ä½ä½åã"
                    }
                }
            },
    },

    terminal: {
        // Used by terminal connection screens
        webBrowserRequired: 'éè¦ Web çè¦½å¨',
        webBrowserRequiredDescription: 'åºæ¼å®å¨åå ï¼çµç«¯é£ç·é£çµåªè½å¨ Web çè¦½å¨ä¸­éåãè«ä½¿ç¨ QR Code ææå¨æå¨é»è¦ä¸éåæ­¤é£çµã',
        processingConnection: 'æ­£å¨èçé£ç·...',
        invalidConnectionLink: 'ç¡æçé£ç·é£çµ',
        invalidConnectionLinkDescription: 'é£ç·é£çµç¼ºå¤±æç¡æãè«æª¢æ¥ URL ä¸¦éè©¦ã',
        connectTerminal: 'é£ç·çµç«¯',
        terminalRequestDescription: 'æçµç«¯æ­£å¨è«æ±é£ç·å°æ¨ç Happier Coder å¸³æ¶ãéå°åè¨±çµç«¯å®å¨å°å³éåæ¥æ¶è¨æ¯ã',
        connectionDetails: 'é£ç·è©³æ',
        publicKey: 'å¬é°',
        encryption: 'å å¯',
        endToEndEncrypted: 'ç«¯å°ç«¯å å¯',
        acceptConnection: 'æ¥åé£ç·',
        connecting: 'é£ç·ä¸­...',
        reject: 'æçµ',
        security: 'å®å¨',
        securityFooter: 'æ­¤é£ç·é£çµå¨æ¨ççè¦½å¨ä¸­å®å¨èçï¼å¾æªå³éå°ä»»ä½ä¼ºæå¨ãæ¨çç§äººè³æå°ä¿æå®å¨ï¼åªææ¨è½è§£å¯è¨æ¯ã',
        securityFooterDevice: 'æ­¤é£ç·å¨æ¨çè£ç½®ä¸å®å¨èçï¼å¾æªå³éå°ä»»ä½ä¼ºæå¨ãæ¨çç§äººè³æå°ä¿æå®å¨ï¼åªææ¨è½è§£å¯è¨æ¯ã',
        clientSideProcessing: 'ç¨æ¶ç«¯èç',
        linkProcessedLocally: 'é£çµå¨çè¦½å¨ä¸­æ¬æ©èç',
        linkProcessedOnDevice: 'é£çµå¨è£ç½®ä¸æ¬æ©èç',
        switchServerToConnectTerminal: ({ serverUrl }: { serverUrl: string }) =>
            `æ­¤é£ç·å±¬æ¼ ${serverUrl}ãè¦åæä¼ºæå¨ä¸¦ç¹¼çºåï¼`,
    },

    terminalEmbedded: {
        dockMenuA11y: 'åé çµç«¯',
        settings: {
            locationTitle: 'åµå¥å¼çµç«¯ä½ç½®',
        },
        quickKeys: {
            esc: 'ESC',
            tab: 'TAB',
            ctrlC: 'Ctrl + C',
            ctrlD: 'Ctrl + D',
            enter: 'åè»',
        },
        location: {
            sidebar: 'å´éæ¬',
            details: 'è©³ç´°é¢æ¿',
            bottom: 'åºé¨é¢æ¿',
        },
        errors: {
            missingMachineTarget: 'æ­¤å·¥ä½éæ®µç¼ºå°æ©å¨ç®æ¨ã',
            rpcTargetUnavailable: 'æ­¤æ©å¨ç RPC ä¸å¯ç¨ã',
            machineUnreachable: 'ç¡æ³é£ç·å°æ©å¨ã',
            disabled: 'å®è­·ç¨åºè¨­å®å·²åç¨çµç«¯æ¯æ´ãè«åç¨å¾éæ°ååå®è­·ç¨åºã',
            notFound: 'æ¾ä¸å°çµç«¯å·¥ä½éæ®µãè«åè©¦éæ°ååã',
            cwdDenied: 'å®è­·ç¨åºæ²ææ¬éä½¿ç¨æ­¤å·¥ä½ç®éã',
            spawnFailed: 'ç¡æ³ååçµç«¯ç¨åºã',
            invalidRequest: 'ç¡æççµç«¯è«æ±ã',
            busy: 'çµç«¯å¿ç¢ä¸­ãè«åè©¦ä¸æ¬¡ã',
        },
    },

    modals: {
        // Used across connect flows and settings
        authenticateTerminal: 'é©è­çµç«¯',
        pasteUrlFromTerminal: 'è²¼ä¸ä¾èªæ¨çµç«¯çé©è­ URL',
        deviceLinkedSuccessfully: 'è£ç½®é£çµæå',
        terminalConnectedSuccessfully: 'çµç«¯é£ç·æå',
        terminalAlreadyConnected: 'é£ç·å·²ä½¿ç¨',
        terminalConnectionAlreadyUsedDescription: 'æ­¤é£ç·é£çµå·²è¢«å¶ä»è£ç½®ä½¿ç¨ãè¥è¦å°å¤åè£ç½®é£ç·å°åä¸çµç«¯ï¼è«å¨ææè£ç½®ä¸ç»åºä¸¦ç»å¥åä¸åå¸³æ¶ã',
        authRequestExpired: 'é£ç·å·²éæ',
        authRequestExpiredDescription: 'æ­¤é£ç·é£çµå·²éæãè«å¾æ¨ççµç«¯ç¢çæ°é£çµã',
        pleaseSignInFirst: 'è«åç»å¥ï¼æå»ºç«å¸³æ¶ï¼ã',
        invalidAuthUrl: 'ç¡æçé©è­ URL',
        developerMode: 'éç¼èæ¨¡å¼',
        developerModeEnabled: 'éç¼èæ¨¡å¼å·²åç¨',
        developerModeDisabled: 'éç¼èæ¨¡å¼å·²åç¨',
        disconnectGithub: 'ä¸­æ· GitHub é£ç·',
        disconnectGithubConfirm: 'ä¸­æ·å¾å°åç¨å¥½ååè½èåºæ¼å¥½åçå±äº«ï¼ç´å°æ¨éæ°é£çµã',
        disconnectService: ({ service }: { service: string }) =>
            `ä¸­æ· ${service} é£ç·`,
        disconnectServiceConfirm: ({ service }: { service: string }) =>
            `æ¨ç¢ºå®è¦ä¸­æ· ${service} èæ¨å¸³æ¶çé£ç·åï¼`,
        disconnect: 'ä¸­æ·é£ç·',
        failedToConnectTerminal: 'é£ç·çµç«¯å¤±æ',
        cameraPermissionsRequiredToConnectTerminal: 'é£ç·çµç«¯éè¦ç¸æ©æ¬é',
        failedToLinkDevice: 'é£çµè£ç½®å¤±æ',
        deviceLinkRequestNotFound: "æ­¤ä¸­ç¹¼ä¸æ²æå¾èççè£ç½®é£çµè«æ±ãè«ç¢ºèªå©å°è£ç½®ä½¿ç¨ç¸åçä¸­ç¹¼ï¼ç¶å¾ç¢çæ°ç QR ç¢¼ã",
        cameraPermissionsRequiredToScanQr: 'ææ QR Code éè¦ç¸æ©æ¬é',
        qrScannerUnavailable: 'ç¡æ³éå QR ææå¨ãè«åè©¦ä¸æ¬¡ææåè¼¸å¥ URLã'
    },

    navigation: {
        // Navigation titles and screen headers
        connectTerminal: 'é£ç·çµç«¯',
        linkNewDevice: 'é£çµæ°è£ç½®',
        restoreWithSecretKey: 'éééé°æ¢å¾©',
        whatsNew: "æ´æ°æ¥èª",
        friends: 'å¥½å',
    },

    welcome: {
        // Main welcome screen for unauthenticated users
        title: 'Codex å Claude Code è¡åç¨æ¶ç«¯',
        subtitle: 'é è¨­æ¡ç¨ç«¯å°ç«¯å å¯ï¼ä¸¦å¯å¨å¶ä»è£ç½®ä¸éåæ¨çå¸³æ¶ã',
        createAccount: 'å»ºç«å¸³æ¶',
        chooseEncryptionTitle: 'é¸æå å¯æ¹å¼',
        chooseEncryptionBody: 'æ­¤ä¼ºæå¨æ¯æ´å å¯èä¸å å¯å¸³æ¶ãè«é¸æä½ å¸æå¦ä½å²å­å¸³æ¶è³æã',
        chooseEncryptionEncrypted: 'ç¹¼çºä½¿ç¨ç«¯å°ç«¯å å¯',
        chooseEncryptionPlain: 'ç¹¼çºä¸å å¯',
        signUpWithProvider: ({ provider }: { provider: string }) => `ä½¿ç¨ ${provider} ç¹¼çº`,
        signInWithCertificate: 'ä½¿ç¨æè­ç»å¥',
        linkOrRestoreAccount: 'é£çµææ¢å¾©å¸³æ¶',
        loginWithMobileApp: 'ä½¿ç¨è¡åæç¨ç¨å¼ç»å¥',
        serverUnavailableTitle: 'ç¡æ³é£ç·å° Relay',
        serverUnavailableBody: ({ serverUrl }: { serverUrl: string }) =>
            `ç¡æ³é£ç·å° ${serverUrl}ãè«éè©¦æé¸æå¶ä» Relay ä»¥ç¹¼çºã`,
        serverIncompatibleTitle: 'Relay ä¸åæ¯æ´',
        serverIncompatibleBody: ({ serverUrl }: { serverUrl: string }) =>
            `${serverUrl} åå³äºæå¤çåæãè«æ´æ°è©² Relay æé¸æå¶ä» Relay ä»¥ç¹¼çºã`,

        // Unified onboarding redesign â BrandPanel (left pane / mobile hero)
        brandTaglineLine1: 'é¨èéå§ã',
        brandTaglineLine2: 'èèç¹¼çºã',
        brandSubTagline: 'çºæ¯ä¸ä½ç·¨ç¢¼ä»£çæé çæ§å¶ä¸­å¿ â æ¶µèä½ ææçæ¯ä¸å°è£ç½®ã',
        brandTrustStrip: 'ç«¯å°ç«¯å å¯ Â· éæº Â· å¯èªæ¶',
        providerMarkRowAccessibilityLabel: 'æ¯æ´ç AI ç·¨ç¢¼ä»£ç',

        // Unified onboarding redesign â welcome decision (right pane)
        welcomeQuestionTitle: 'æ­¡è¿ã',
        welcomeQuestionSubtitle: 'ç¬¬ä¸æ¬¡ä½¿ç¨?',
        welcomeQuestionBody: 'Happier æ¯ä½  AI ç·¨ç¢¼ä»£ççæ§å¶ä¸­å¿ãç¡éé»å­éµä»¶ãä½ çå¸³æ¶æ¯ä¸æå¨æ¬è£ç½®ä¸ç¢ççç§é°ã',

        welcomePrimaryButton: 'ç¬¬ä¸æ¬¡ä½¿ç¨ â éå§å§',
        welcomePrimarySubtitle: 'ä¸æ¬¡é»æãç¡éè¡¨å®ãä½ çéé°å°±å¨éè£¡ã',

        welcomeSecondaryButton: 'ç»å¥ â æå·²å¨ä½¿ç¨ Happier',
        welcomeSecondarySubtitle: 'ææ QR ç¢¼ï¼æè¼¸å¥ä½ çå¯é°',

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
        welcomeReturningTitle1: 'æ­¡è¿åä¾ã',
        welcomeReturningTitle2: 'å¾é«èè¦å°ä½ ã',
        welcomeReturningTitle3: 'å¾é«èä½ ä¾äºã',
        welcomeReturningTitle4: 'æ­¡è¿åå®¶ã',
        welcomeReturningSubtitle1: 'ç¹¼çºä¸æ¬¡çå·¥ä½å§ã',
        welcomeReturningSubtitle2: 'æºåå¥½éå§äºå?',
        welcomeReturningSubtitle3: 'ä»å¤©æååé»ä»éº¼?',

        // Returning-user buttons. For returning users we invert the visual
        // hierarchy: Login becomes the filled primary action (probability of
        // intent is high), Start fresh becomes the bordered secondary action.
        // "I already use Happier" is dropped from the login button title for
        // returning users because â they obviously do already use Happier.
        welcomeReturningLoginButton: 'ç»å¥ â ç¹¼çºä¸æ¬¡çå·¥ä½',
        welcomeReturningStartFreshButton: 'éæ°éå§ â å»ºç«æ°å¸³æ¶',
        welcomeReturningStartFreshSubtitle: 'å¨æ¬è£ç½®ä¸ç¢çä¸ææ°éé°ã',

        // Welcome step footer links
        welcomeFooterRelay: 'èªæ¶?',
        welcomeFooterRelayAction: 'ä½¿ç¨èªå·±ç Relay',
        // Shown in place of welcomeFooterRelay when the active server is a
        // custom (non-Happier-Cloud) relay. The action below the label is the
        // relay's host (optionally with :port) followed by a small pencil
        // icon so the user can tap to edit. Long hostnames are truncated with
        // a tail-ellipsis to avoid colliding with the right-side Docs group.
        welcomeFooterRelayActiveLabel: 'ä½ ç Relay:',
        welcomeFooterRelayEditAccessibility: 'è®æ´ Relay',
        welcomeFooterDocs: 'éè¦åå©?',
        welcomeFooterDocsAction: 'æä»¶',
        welcomeFooterGithubLabel: 'GitHub å²å­åº«',
        welcomeFooterDiscordLabel: 'Discord ç¤¾ç¾¤',

        // Mobile brand hero CTA
        brandHeroGetStarted: 'éå§',
    },

        sessionGettingStarted: {

            title: {

                connectMachine: 'è¨­å®éå°é»è¦',

                startDaemon: 'éæ°é£ç·éå°é»è¦',

                createSession: 'å»ºç«å·¥ä½éæ®µ',

                selectSession: 'é¸æå·¥ä½éæ®µ',

                loading: 'è¼å¥ä¸­â¦',

            },
        cliFollowUpTitle: 'çµç«¯åç¨è·¯å¾ï¼å¯é¸ï¼',
        manualDisclosure: {
            show: 'é¡¯ç¤ºæåçµç«¯æ©æ­¥é©',
            hide: 'é±èæåçµç«¯æ©æ­¥é©',
        },

            subtitle: {

                connectMachine: ({ targetLabel }: { targetLabel: string }) =>

                    `Use the desktop setup flow to connect this computer to ${targetLabel}. Open the manual steps only if you prefer the terminal path.`,

                startDaemon: ({ targetLabel }: { targetLabel: string }) =>

                    `Use the desktop setup flow to reconnect the background service for ${targetLabel}. Open the manual steps only if you are already on that computer.`,
                connectMachineElsewhere: ({ targetLabel }: { targetLabel: string }) => `å¨ä½ æ³é£ç·å° ${targetLabel} çé»è¦ä¸éå Happierï¼æå¨é£å°é»è¦ä¸å·è¡ä¸æ¹ççµç«¯æ©æ­¥é©ã`,
                startDaemonElsewhere: ({ targetLabel }: { targetLabel: string }) => `å¨é£å°é»è¦ä¸éå Happierï¼å°å®çèæ¯æåéæ°é£ç·å° ${targetLabel}ï¼æå¨é£å°é»è¦ä¸å·è¡ä¸æ¹ççµç«¯æ©æ­¥é©ã`,

                createSession: 'ä½¿ç¨ + æéæå¾çµç«¯æ©ååæ°çå·¥ä½éæ®µã',

                selectSession: 'å¾å´éæ¬é¸æä¸åå·¥ä½éæ®µä¸¦å¨éè£¡æ¥çã',

                loading: 'æ­£å¨åå¾ä½ çæ©å¨èå·¥ä½éæ®µâ¦',

            },

            steps: {

                openSetup: {

                    title: 'ä½¿ç¨æ¡é¢è¨­å®æµç¨',

                    description: 'éæ¯å»ºè­°è·¯å¾ãå®æè¨­å® Relayãå®è£èæ¯æåï¼ä¸¦å°å¶é¤è¨­å®ä¿çå¨ App ä¸­å®æã',

                },

                startDaemonOpenSetup: {

                    description: 'å¨éåå°çµç«¯æ©å½ä»¤ä¹åï¼è«åä½¿ç¨æ¡é¢è¨­å®æµç¨éæ°é£ç·æä¿®å¾©éå°é»è¦ä¸çèæ¯æåã',

                },

                installCli: {

                    title: 'å®è£ CLI',

                    description: 'å¨ä½ æ³è¦é£ç·çæ©å¨ä¸å·è¡ä¸æ¬¡å³å¯ã',

                    copyLabel: 'å®è£å½ä»¤',

                },

                serverSetup: {

                    title: 'è¨­å®ç®å Relay',

                    description: 'åªéå·è¡ä¸æ¬¡ï¼å¾çºå½ä»¤å°±ææåæ­£ç¢ºç Relayã',

                    copyLabel: 'Relay è¨­å®',

                },

                authLogin: {

                    title: 'ç»å¥',

                    description: 'éæè¼¸åº QR ç¢¼æé£çµï¼å°ä½ ççµç«¯æ©é£æ¥å°å¸³æ¶ã',

                    copyLabel: 'é©è­ç»å¥',

                },

                daemonInstall: {

                    title: 'å®è£èæ¯æåï¼å»ºè­°ï¼',

                    description: 'è® Happier å¨èæ¯ä¸­ä¿æå°±ç·ï¼ä»¥ä¾¿é ç«¯ååã',

                    copyLabel: 'å®è­·ç¨å¼å®è£',

                },

                startDaemonInstall: {

                    description: 'å®è£ä¸åå§çµå·è¡çä½¿ç¨èæåä¸¦ååå®ã',

                },

                daemonStart: {

                    title: 'ååä¸æ¬¡èæ¯æå',

                    description: 'å¦æä½ åªéè¦å®ç¾å¨å·è¡ï¼è«ä½¿ç¨éåã',

                    copyLabel: 'å®è­·ç¨å¼åå',

                },

                createSession: {

                    title: 'å»ºç«å·¥ä½éæ®µ',

                    description: 'ä½¿ç¨ App ä¸­ç + æéï¼æå¨çµç«¯æ©ä¸­å·è¡ä»¥ä¸å¶ä¸­ä¸åå½ä»¤ã',

                    copyLabel: 'å»ºç«å·¥ä½éæ®µ',

                },

                startSession: {

                    title: 'å¾ä½ çé»è¦ååå·¥ä½éæ®µ',

                    description: 'æä½¿ç¨ App ä¸­ç + æéã',

                    copyLabel: 'ååå·¥ä½éæ®µ',

                },

            },

        },


    setupSurface: {
        acquisitionResolvingReleaseStatus: "æ­£å¨å°æ¾ Happier å½ä»¤åçæ¬ã",
        acquisitionDownloadingStatus: "æ­£å¨ä¸è¼ Happier å½ä»¤åã",
        acquisitionVerifyingStatus: "æ­£å¨é©è­ä¸è¼å§å®¹ã",
        acquisitionUnpackingStatus: "æ­£å¨è§£å£ç¸® Happier å½ä»¤åã",
        acquisitionInstallingStatus: "æ­£å¨å®è£ Happier å½ä»¤åã",
        acquisitionFinalizingStatus: "æ­£å¨å®æå½ä»¤åå®è£ã",
        acquisitionCheckingCliStatus: "æ­£å¨æª¢æ¥ Happier å½ä»¤åã",
        acquisitionCheckingDaemonStatus: "æ­£å¨æª¢æ¥èæ¯æåã",
        acquisitionReleaseFailed: "Happier æ¾ä¸å°å½ä»¤åçæ¬ãè«éè©¦ã",
        acquisitionDownloadFailed: "å½ä»¤åä¸è¼æªå®æãè«éè©¦ã",
        acquisitionVerificationFailed: "Happier ç¡æ³é©è­ä¸è¼å§å®¹ãè«éè©¦ã",
        acquisitionInstallFailed: "å½ä»¤åå®è£æªå®æãè«éè©¦ã",
        acquisitionDownloadBytes: ({ received }: { received: string }) => `å·²ä¸è¼ ${received}`,
        acquisitionDownloadBytesTotal: ({ received, total }: { received: string; total: string }) => `å·²ä¸è¼ ${received}ï¼å± ${total}`,
        checkingTitle: 'æ­£å¨æª¢æ¥éå°é»è¦',
        checkingStatus: ({ relay }: { relay: string }) => `æ­£å¨æ¥çéå°é»è¦å·²ç¶çº ${relay} æºåäºä»éº¼ã`,
        workingTitle: 'æ­£å¨è¨­å®éå°é»è¦',
        movingTitle: ({ relay }: { relay: string }) => `æ­£å¨æéå°é»è¦ç§»å° ${relay}`,
        stagePrepareStatus: 'æ­£å¨éå°é»è¦ä¸æºå Happier å½ä»¤åã',
        stageConnectStatus: ({ relay }: { relay: string }) => `æ­£å¨æéå°é»è¦é£ç·å° ${relay}ãä½ ä¸éè¦åä»»ä½äºã`,
        stageConnectStatusAs: ({ relay, account }: { relay: string; account: string }) => `æ­£å¨ä»¥ ${account} çèº«åå°éå°é»è¦é£ç·å° ${relay}ãä½ ç¡éé²è¡ä»»ä½æä½ã`,
        stageServiceStatus: 'æ­£å¨å®è£è®å·¥ä½éæ®µä¿æå¯éçèæ¯æåã',
        stageServiceStartStatus: 'æ­£å¨ååè®å·¥ä½éæ®µä¿æå¯éçèæ¯æåã',
        stageServiceRestartStatus: 'æ­£å¨ç¨æ°è¨­å®éæ°ååèæ¯æåã',
        stageVerifyStatus: ({ relay }: { relay: string }) => `æ­£å¨ç¢ºèªéå°é»è¦è½å¨ ${relay} ä¸åæã`,
        blockedTitle: 'è¨­å®å·²åæ­¢',
        blockedStatusFallback: 'è¨­å®æªè½å®æãä½ çå¸³èèå·¥ä½éæ®µæ²æåå°å½±é¿ã',
        blockedServiceConflictStatus: 'éè¦åèçéå°é»è¦ä¸çå¦ä¸åèæ¯æåãå®ç¶­æåçââæéãè©³ç´°è³æãå¯ä»¥çå°æ¯åªä¸åã',
        blockedServiceManagerUnavailableStatus: 'Happier ç¡æ³å¨éå°é»è¦ä¸è¨­å®èæ¯æåãæéãè©³ç´°è³æãæ¥çåå©ï¼æç¹¼çºä½¿ç¨å¶ä»æ©å¨ã',
        blockedConsentDeclinedStatus: 'è¨­å®å·²åæ­¢ãéå°é»è¦ä¸åæçèæ¯æåç¶­æåçã',
        blockedAccountKeptStatus: 'è¨­å®å·²åæ­¢ãéå°é»è¦ä»é£ç·å°å®ç®åç»å¥çå¸³èã',
        blockedAccountChangedStatus: 'è¨­å®æééå°é»è¦ç»å¥äºå¦ä¸åå¸³èï¼å æ­¤è¨­å®å¨éå°åå·²åæ­¢ãè«åè©¦ä¸æ¬¡ã',
        blockedPairingDeclinedStatus: 'éå°é»è¦æ²æç²åé£ç·ãä½ çå¸³èèå·¥ä½éæ®µæ²æåå°å½±é¿ã',
        blockedPairingIncompleteStatus: 'éå°é»è¦æ²æå®æé£ç·ã',
        blockedCliOutdatedStatus: 'éå°é»è¦ä¸ç Happier å½ä»¤åçæ¬ä½æ¼è¨­å®æéççæ¬ãè«æ´æ° Happier å¾åè©¦ä¸æ¬¡ã',
        blockedCliChannelOutdatedStatus: ({ channel }: { channel: string }) => `éå°é»è¦ä½¿ç¨çæ¯ ${channel} CLIï¼çæ¬ä½æ¼æ­¤æç¨ç¨å¼æéã`,
        blockedCliChannelOutdatedVersionStatus: ({ channel, version }: { channel: string; version: string }) => `éå°é»è¦ä½¿ç¨çæ¯ ${channel} CLIãå®çææ°çæ¬ ${version} ä½æ¼æ­¤æç¨ç¨å¼æéã`,
        blockedCliUnresponsiveStatus: 'Happier å½ä»¤ååæ­¢åæã',
        blockedCliUnavailableStatus: "Happier ç¡æ³å¨æ­¤é»è¦ä¸ååå½ä»¤åã",
        blockedCliFailedStatus: 'Happier æ²è½è®å®éå°é»è¦çè¨­å®ã',
        blockedStepStatus: ({ step }: { step: string }) => `æªè½å®æï¼${step}`,
        unreachableStatus: ({ relay }: { relay: string }) => `éå°é»è¦éæ²å¨ ${relay} ä¸åæã`,
        notConvergedStatus: ({ relay }: { relay: string }) => `éå°é»è¦çèæ¯æåéæ²çº ${relay} å®æååã`,
        canceledTitle: 'è¨­å®å·²åæ¶',
        canceledStatus: 'æ²æçä¸æªå®æçé¨åãåæ¬¡å·è¡è¨­å®æå¾éè£¡ç¹¼çºã',
        stepOfTotal: ({ step, total }: { step: number; total: number }) => `ç¬¬ ${step} æ­¥ï¼å± ${total} æ­¥`,
        hideDetails: 'é±èè©³ç´°è³æ',
        consentTitle: 'è¦åä»£éå°é»è¦ä¸çèæ¯æååï¼',
        consentBodyFallback: 'éå°é»è¦ä¸å·²ç¶æä¸åä¸ç±æ¬æç¨ç¨å¼ç®¡çç Happier èæ¯æåã',
        consentServicesList: ({ services }: { services: string }) => `åå½±é¿çæåï¼${services}`,
        consentConfirm: 'åä»£',
        consentKeep: 'ä¿çç¾ææå',
        relayMoveTitle: 'å°èæ¯æåè½ç§»è³æ­¤ Relayï¼',
        relayMoveBody: ({ relay }: { relay: string }) => `\u6b64\u96fb\u8166\u7684\u80cc\u666f\u670d\u52d9\u6b63\u5728\u53e6\u4e00\u500b Relay \u4e0a\u57f7\u884c\u3002\u8f49\u79fb\u81f3 ${relay}\uff1f`,
        relayMoveConfirm: 'äº¤çµ¦å®ç®¡ç',
        relayMoveKeep: 'ç¶­æç¾ç',
        relayMoveAlways: 'å§çµè½ç§»',
        relayConnectToo: ({ relay }: { relay: string }) => `åæé£ç·å° ${relay}`,
        relayMoveBodyFromTo: ({ from, to }: { from: string; to: string }) => `éå°é»è¦çèæ¯æåå·²é£ç·å° ${from}ãè¦è½ç§»å° ${to} åï¼å®å°ä¸åå¨ ${from} ä¸åæã`,
        accountMoveTitle: ({ account }: { account: string }) => `è¦å°éå°é»è¦åæå° ${account} åï¼`,
        accountMoveBody: ({ from, to, relay }: { from: string; to: string; relay: string }) => `éå°é»è¦ä»¥ ${from} çèº«åç»å¥äº ${relay}ãåæå° ${to} å¾ï¼${from} å°ç¡æ³åå­åéå°é»è¦ã`,
        accountMoveBodyAcrossRelays: ({ from, fromRelay, to, toRelay }: { from: string; fromRelay: string; to: string; toRelay: string }) => `éå°é»è¦ä»¥ ${from} çèº«åç»å¥äº ${fromRelay}ãåæå° ${toRelay} ä¸ç ${to} å¾ï¼${from} å°ç¡æ³åå­åéå°é»è¦ã`,
        accountMoveConfirm: 'åæ',
        consentTakeoverTitle: 'è¦è® Happier æ¥ç®¡éè£¡çèæ¯æååï¼',
        consentTakeoverConfirm: 'æ¥ç®¡',
        continueWithoutAction: 'ä¸ä½¿ç¨éå°é»è¦ç¹¼çº',
        updateCliAction: 'æ´æ°',
        cliChoiceTitle: ({ version }: { version: string }) => `å·²å®è£ Happier CLI ${version}`,
        cliChoiceTitleUnknownVersion: 'å·²å®è£ Happier CLI',
        cliChoiceBody: ({ path }: { path: string }) => `å®ä½æ¼ ${path}ãHappier å¯ä»¥å®è£èªå·±çå¯æ¬ãä¿ææ´æ°ä¸¦æ¾å¨ PATH æåé¢ï¼ä½ ä¹å¯ä»¥ç¹¼çºä½¿ç¨éåã`,
        cliChoiceBodyOutdated: ({ path }: { path: string }) => `å®ä½æ¼ ${path}ï¼ä½çæ¬å¤ªèï¼ç¡æ³å®æè¨­å®ãHappier å¯ä»¥å®è£ææ°çå¯æ¬ä¸¦æ¾å¨ PATH æåé¢ï¼ä½ ä¹å¯ä»¥ä¿çèªå·±çä¸¦èªè¡æ´æ°ã`,
        cliChoiceTitleMissing: 'ä½ ç Happier CLI å·²ä¸åå®è£',
        cliChoiceBodyMissing: ({ path }: { path: string }) => `ä½ é¸æä¿çä½æ¼ ${path} ç CLIï¼ä½å®å·²ç¶ä¸å¨é£è£¡äºãHappier å¯ä»¥å®è£èªå·±çå¯æ¬ä¸¦ä¿ææ´æ°ï¼ä½ ä¹å¯ä»¥éæ°å®è£ä½ èªå·±çä¸¦ç¹¼çºä½¿ç¨ã`,
        cliChoiceBodyKeepBlocked: ({ path, link }: { path: string; link: string }) => `å®ä½æ¼ ${path}ï¼ä½æ°çµç«¯æ©æåéé ${link} å·è¡ Happier èªå·±ç CLIï¼èéåä¸æ¯ Happier æ°å¢çãå¯ä»¥äº¤çµ¦ Happier ç®¡çå½ä»¤åï¼æèåªé¤ ${link} å¾éæ°å·è¡è¨­å®ä»¥ä¿çä½ èªå·±çã`,
        cliChoiceNotNow: 'æ«ä¸',
        cliChoiceManage: 'äº¤çµ¦ Happier ç®¡ç',
        cliChoiceKeep: 'ä¿çæèªå·±ç',
        blockedCliChoiceStatus: 'è¨­å®å·²å¨ååºä»»ä½è®æ´ååæ­¢ãè«é¸æç±èª°ç®¡çå½ä»¤åä»¥ç¹¼çºã',
        blockedCliOwnOutdatedStatus: ({ command }: { command: string }) => `ä½ çå½ä»¤åçæ¬å¤ªèï¼ç¡æ³å®æè¨­å®ãè«å·è¡ ${command} æ´æ°`,
        blockedCliOwnOutdatedUnknownStatus: 'ä½ çå½ä»¤åçæ¬å¤ªèï¼ç¡æ³å®æè¨­å®ãè«å¨å®è£å®çå°æ¹æ´æ°ã',
        blockedCliOwnMissingStatus: 'ä½ ä¿ççå½ä»¤åå·²ä¸åå®è£ãè«éæ°å®è£ï¼æäº¤çµ¦ Happier ç®¡çå½ä»¤åã',
        cliTrustTitle: 'è¦æ ¸åæ­¤å½ä»¤ååï¼',
        cliTrustBody: ({ command }: { command: string }) => `${command} èçå½ä»¤åä¸æ¯ Happier å®è£çãæ ¸åå¾å®å¯ä»¥è®å¯«æ­¤å¸³æ¶çå°è©±ãè«åæ ¸åä½ èªå·±æ¾å¨é£è£¡çç¨å¼ã`,
        cliTrustBodyUnknownCommand: 'æ­¤å½ä»¤åä¸æ¯ Happier å®è£çãæ ¸åå¾å®å¯ä»¥è®å¯«æ­¤å¸³æ¶çå°è©±ãè«åæ ¸åä½ èªå·±æ¾å¨é£è£¡çç¨å¼ã',
        cliTrustApprove: 'æ ¸å',
    },

    setupOnboarding: {
        screenTitle: 'è¨­å®éå°é»è¦',
        webDesktopOnlyTitle: 'éè¦æ¡é¢æç¨ç¨å¼',
        webDesktopOnlyBody: 'è«å¨æ¡é¢æç¨ç¨å¼ä¸­è¨­å®æ­¤é»è¦ãç¶²é çå¯ä»¥é¡¯ç¤ºçæï¼ä½ç¡æ³å®è£æè¨­å®èæ¯æåã',
        preAuthTitle: 'ç»å¥ååé¸æä½ ç Relay',
        preAuthBody: 'å¨å»ºç«ãéåæç»å¥å¸³æ¶ä¹åï¼åé¸æä½ æ³å¨éå°é»è¦ä¸ä½¿ç¨ç Relayã',
        preAuthContinueHint: 'ç¹¼çºå¾ï¼Happier æå¸¶ä½ è¿åå°éå°æé¸ Relay çç»å¥æµç¨ï¼ç¶å¾ååå°éè£¡å®æè¨­å®ã',
        currentRelayTitle: 'å·²é¸æç Relay',
        currentRelayDescription: ({ relayUrl }: { relayUrl: string }) => `Selected Relay: ${relayUrl}`,
        savedRelaysTitle: 'å·²å²å­ç Relay',
        customRelayUrlLabel: 'Relay ä½å',
        relayNameLabel: 'Relay åç¨±',
        addAndUseRelay: 'æ°å¢ Relay',
        changeRelayAction: 'ä½¿ç¨å¶ä» Relay URL',
        continueToAuth: 'ä½¿ç¨å·²é¸æç Relay ç¹¼çº',
        continueWithLocalRelayAction: 'ç¹¼çºä½¿ç¨éåæ¬å° Relay',
        postAuthTitle: 'å®æéå°é»è¦çè¨­å®',
        postAuthBody: 'ä½ å·²ç»å¥ãç¹¼çºæ¬å°è¨­å®æµç¨ï¼è®éå°é»è¦çºæé¸ Relay åå¥½æºåã',
        controlPanelTitle: 'å°±ç·æè¦',
        activeRelaySummaryTitle: 'ç®å Relay',
        resumeIntentTitle: 'ç¹¼çºè¨­å®éå°é»è¦',
        resumeIntentBody: 'ç»å¥æå»ºç«å¸³æ¶ï¼ä»¥ç¹¼çºçºæé¸ Relay è¨­å®éå°é»è¦ã',
        openSetupAction: 'è¨­å®éå°é»è¦',
    },

    review: {
        // Used by utils/requestReview.ts
        enjoyingApp: 'åæ­¡éåæç¨ç¨å¼åï¼',
        feedbackPrompt: "æåå¾å¸æè½å°æ¨çåé¥ï¼",
        yesILoveIt: 'æ¯çï¼æåæ­¡ï¼',
        notReally: 'ä¸å¤ªåæ­¡'
    },

	    items: {
	        // Used by Item component for copy toast
	        copiedToClipboard: ({ label }: { label: string }) => `${label} å·²è¤è£½å°åªè²¼ç°¿`,
	        failedToCopyToClipboard: 'è¤è£½å°åªè²¼ç°¿å¤±æ',
	    },

    machine: {
        tmux: {
            overrideTitle: 'è¦èå¸³æ¶é è¨­å¼',
            overrideEnabledSubtitle: 'æ­¤è£ç½®çæ°å·¥ä½éæ®µä½¿ç¨èªå·±ççµç«¯å®¿ä¸»ã',
            overrideDisabledSubtitle: 'æ°å·¥ä½éæ®µç¹¼æ¿å¸³æ¶ççµç«¯å®¿ä¸»ã',
        },
        launchNewSessionInDirectory: 'å¨ç®éä¸­ååæ°å·¥ä½éæ®µ',
        offlineUnableToSpawn: 'è£ç½®é¢ç·æç¡æ³åå',
        offlineHelp: 'â¢ ç¢ºä¿æ¨çé»è¦å¨ç·ä¸\nâ¢ å·è¡ `happier daemon status` é²è¡è¨ºæ·\nâ¢ æ¨æ¯å¦å¨å·è¡ææ°ç CLI çæ¬ï¼è«å·è¡ `happier self update`',
        customPathPlaceholder: 'è¼¸å¥èªè¨è·¯å¾',
        tools: {
            title: 'å·¥å·',
            installablesTitle: 'å¯å®è£é ç®',
            installablesSubtitle: 'ç®¡çæ­¤è£ç½®çå¯å®è£å·¥å·ã',
        },
        installables: {
            screenTitle: 'å¯å®è£é ç®',
            aboutGroupTitle: 'éæ¼',
            aboutSubtitle: 'ç®¡ç Happier å¯å¨æ­¤è£ç½®ä¸å®è£ä¸¦ä¿æææ°çå·¥å·ã',
            experimentalGroupTitle: ({ title }: { title: string }) => `${title}ï¼å¯¦é©æ§ï¼`,
            autoInstallTitle: 'æéèªåå®è£',
            autoInstallSubtitle: 'ç¶æé¸å¾ç«¯éè¦æå¨èæ¯å®è£ï¼ç¡åèçºï¼ã',
            autoUpdateTitle: 'èªåæ´æ°',
            autoUpdatePromptTitle: 'èªåæ´æ°',
            autoUpdatePromptBody: 'é¸æ Happier æå¦ä½èçæ­¤å¯å®è£é ç®çæ´æ°ã',
            autoUpdateModes: {
                off: 'éé',
                notify: 'éç¥',
                auto: 'èªå',
            },
        },
        daemon: 'å®è­·ç¨åº',
        status: 'çæ',
        daemonStatus: {
            unknown: 'æªç¥',
            stopped: 'å·²åæ­¢',
            likelyAlive: 'å¯è½æ­£å¨å·è¡',
        },
        thisComputer: {
            notSetUp: 'éå°é»è¦å°æªè¨­å®ã',
            connectedAs: ({ relay, account }: { relay: string; account: string }) => `å·²ä»¥ ${account} çèº«åé£ç·å° ${relay}ã`,
            cliTitle: 'å½ä»¤å',
            cliManaged: ({ version }: { version: string }) => `Happier ${version}ï¼ç±æ­¤æç¨ç¨å¼å®è£`,
            cliManagedOnChannel: ({ channel, version }: { channel: string; version: string }) => `${channel} CLI ${version}ï¼ç±æ­¤æç¨ç¨å¼å®è£`,
            cliChoiceManaged: 'ç± Happier ç®¡ç',
            cliChoiceOwn: ({ path }: { path: string }) => `ä½ èªå·±ç â ${path}`,
            cliChoiceChange: 'è®æ´å½ä»¤åçç®¡çæ¹å¼',
            cliOldCopyTitle: 'èçå½ä»¤å',
            cliOldCopyRemove: ({ path, command }: { path: string; command: string }) => `ä»å®è£å¨ ${path}ãå·è¡ ${command} å³å¯ç§»é¤`,
            cliOldCopyPath: ({ path }: { path: string }) => `ä»å®è£å¨ ${path}ã`,
            cliChannelStable: 'ç©©å®ç',
            cliChannelPreview: 'é è¦½ç',
            cliChannelDev: 'éç¼ç',
            cliManagedUnknownVersion: 'ç±æ­¤æç¨ç¨å¼å®è£',
            cliFromPath: ({ version, path }: { version: string; path: string }) => `${version}ï¼ä¾èª ${path}`,
            updateCliTitle: 'æ´æ°å½ä»¤å',
            updateCliAvailable: ({ version }: { version: string }) => `Happier ${version} å·²å¯ä½¿ç¨ã`,
            updateCliKept: ({ version, command }: { version: string; command: string }) => `Happier ${version} å·²å¯ä½¿ç¨ãå·è¡ ${command} å³å¯æ´æ°`,
            relayAccount: ({ account }: { account: string }) => `å·²ç»å¥çº ${account}`,
            updatingCli: 'æ­£å¨æ´æ°å½ä»¤å',
            cliNotManaged: 'æ­¤å½ä»¤åä¸æ¯ Happier å®è£çï¼å æ­¤ Happier ä¸æåä»£å®ã',
            cliUpdateFailed: 'æ´æ°æªå®æãè«åè©¦ä¸æ¬¡ã',
            cliUpdateRestartNotConverged: 'å½ä»¤åå·²æ´æ°ï¼ä½èæ¯æåä»å¨å·è¡èçæ¬ãè«åè©¦ä¸æ¬¡ã',
        },
        cliPath: {
            title: 'çµç«¯æ©',
            footer: "Happier Desktop åªä¿®æ¹å®å»ºç«ç PATH é ç®ï¼Shell å®è£ç¨å¼çé ç®æä¿çã",
            cleanupTitle: "ç§»é¤ Desktop åä»¶",
            cleanupSubtitle: "æ¸ç Desktop ææçå½ä»¤ååèæ¯æåï¼ç¶å¾çµæã",
            cleanupConfirmTitle: "ç§»é¤ Desktop åä»¶ä¸¦çµæï¼",
            cleanupConfirmBody: "åç¶æ²æå¶ä» Desktop æç¨ç¨å¼éè¦æï¼ææç§»é¤ Desktop ææçå½ä»¤åæªæ¡ãPATH é ç®åèæ¯æåãå±ç¨åä»¶ãä½¿ç¨èèªè¡å®è£çåä»¶ãå·¥ä½éæ®µæ­·ç¨åå¸³æ¶è³æé½æä¿çãè¢«ç§»é¤çæåæåæ­¢ï¼å¯è½ä¸­æ·å·è¡ä¸­çå·¥ä½éæ®µåé ç«¯å­åã\n\næ¸çå®æå¾ Desktop å°çµæãç¶å¾è«ééä½æ¥­ç³»çµ±ç§»é¤æç¨ç¨å¼ï¼å¨ macOS æå¯æç Linux ä¸ï¼è«åªé¤æç¨ç¨å¼å¥ä»¶ææªæ¡ãåæ¬¡éå Desktop å¯è½æéæ°è¨­å®éäºåä»¶ã",
            cleanupConfirmAction: "ç§»é¤åä»¶ä¸¦çµæ",
            cleanupBusy: "æ­£å¨ç§»é¤ Desktop åä»¶â¦",
            cleanupFailed: "æ¸çæªå®æï¼è«éè©¦ã",
            cleanupQuitFailed: "æ¸çå·²å®æï¼ä½ Desktop ç¡æ³çµæãè«åçµææç¨ç¨å¼ï¼åå°å¶ç§»é¤ã",
            addTitle: 'å° happier å å¥ PATH',
            addSubtitle: 'è® happier æä»¤å¯å¨æ°ççµç«¯æ©ä¸­ä½¿ç¨ã',
            removeTitle: 'å¾ PATH ç§»é¤ happier',
            removeSubtitle: 'åç§»é¤ Happier Desktop æ°å¢ç PATH é ç®ã',
            added: 'å·²å å¥ãéåæ°ççµç«¯æ©å³å¯ä½¿ç¨ happierã',
            alreadyPresent: 'happier å·²å¨ä½ ç PATH ä¸­ã',
            existingCommand: ({ path }: { path: string }) => `å¦ä¸å happierï¼${path}ï¼å·²å¨ä½ ççµç«¯æ©ä¸­çæï¼å æ­¤æ²ææ°å¢ä»»ä½å§å®¹ã`,
            removed: 'å·²ç§»é¤ Happier Desktop æ°å¢ç PATH é ç®ã',
            nothingToRemove: 'Happier Desktop æªæ°å¢ä»»ä½ PATH é ç®ã',
        },
        stopDaemon: 'åæ­¢å®è­·ç¨åº',
        replacementRepair: {
            replaceWithMachine: 'æ¨è¨çºå·²åä»£',
            replaceWithMachineSubtitle: ({ machine }: { machine: string }) => `ä½¿ç¨ ${machine} ä½çºæ­¤è£ç½®çåä»£è£ç½®ã`,
            chooseReplacementSubtitle: 'é¸æåªåè£ç½®åä»£æ­¤è£ç½®ã',
            pickerTitle: 'é¸æåä»£è£ç½®',
            pickerCandidatesTitle: 'ç¬¦åæ¢ä»¶çè£ç½®',
            confirmTitle: 'å°è£ç½®æ¨è¨çºå·²åä»£ï¼',
            confirmBody: ({ machine }: { machine: string }) => `æ­¤è£ç½®çæªä¾åååèå·¥ä½éæ®µå°ä½¿ç¨ ${machine}ã`,
            confirmAction: 'åä»£',
            undo: 'å¾©ååä»£',
            undoSubtitle: ({ machine }: { machine: string }) => `æ­¤è£ç½®ç®åå·²ç± ${machine} åä»£ã`,
            undoConfirmTitle: 'å¾©åè£ç½®åä»£ï¼',
            undoConfirmBody: 'å¦ææ­¤è£ç½®ä»å¯ç¨ï¼å®æéæ°é¡¯ç¤ºçºååç®æ¨ã',
            undoAction: 'å¾©å',
            error: 'ç¡æ³æ´æ°è£ç½®åä»£ã',
        },
        lastKnownPid: 'æå¾å·²ç¥ PID',
        lastKnownHttpPort: 'æå¾å·²ç¥ HTTP é£æ¥å ',
        startedAt: 'ååæé',
        cliVersion: 'CLI çæ¬',
        daemonStateVersion: 'å®è­·ç¨åºçæçæ¬',
        activeSessions: ({ count }: { count: number }) => `æ´»èºå·¥ä½éæ®µ (${count})`,
        machineGroup: 'è£ç½®',
        host: 'ä¸»æ©',
        machineId: 'è£ç½® ID',
        username: 'ä½¿ç¨èåç¨±',
        homeDirectory: 'ä¸»ç®é',
        platform: 'å¹³å°',
        architecture: 'æ¶æ§',
        lastSeen: 'æå¾æ´»èº',
        never: 'å¾æª',
        metadataVersion: 'ä¸­ç¹¼è³æçæ¬',
        detectedCliDetected: 'å·²åµæ¸¬å°',
        untitledSession: 'ç¡æ¨é¡å·¥ä½éæ®µ',
        back: 'è¿å',
        previousSessionsTitle: 'ååçå·¥ä½éæ®µï¼æå¤æè¿ 5 åï¼',
        windows: {
            title: 'Windows',
            remoteSessionConsoleTitle: 'çºé ç«¯å·¥ä½éæ®µé¡¯ç¤ºä¸»æ§å°',
            remoteSessionConsoleVisibleSubtitle: 'é ç«¯å·¥ä½éæ®µæå¨éå°æ©å¨ä¸çå¯è¦ä¸»æ§å°è¦çªä¸­éåã',
            remoteSessionConsoleHiddenSubtitle: 'é ç«¯å·¥ä½éæ®µæä»¥é±èæ¹å¼ååï¼ä»¥é¿åè¦çªéåæéçã',
            remoteSessionConsoleUpdateFailed: 'ç¡æ³æ´æ° Windows å·¥ä½éæ®µä¸»æ§å°è¨­å®ã',
            remoteSessionModeTitle: 'é ç«¯å·¥ä½éæ®µæ¨¡å¼',
            remoteSessionModeOverrideTitle: 'è¦å¯«å¨å Windows å·¥ä½éæ®µæ¨¡å¼',
            remoteSessionModeOverrideEnabledSubtitle: 'éå°æ©å¨ä½¿ç¨èªå·±ç Windows é ç«¯å·¥ä½éæ®µæ¨¡å¼ã',
            remoteSessionModeOverrideDisabledSubtitle: 'éå°æ©å¨æéµå¾ªä½ çå¨å Windows é ç«¯å·¥ä½éæ®µæ¨¡å¼ã',
            windowsTerminalUnavailableSuffix: 'éå°æ©å¨æªåµæ¸¬å° Windows Terminalã',
        },
    },

    message: {
        provenanceFrom: ({ source }: { source: string }) => `ä¾èª ${source}`,
        provenanceSession: 'å·¥ä½éæ®µ',
        sessionReferenceUnavailable: 'ç¡æ³ä½¿ç¨çå·¥ä½éæ®µ',
        sessionReferenceOpen: ({ name }: { name: string }) => `éåå·¥ä½éæ®µ ${name}`,
        switchedToMode: ({ mode }: { mode: string }) => `å·²åæå° ${mode} æ¨¡å¼`,
        readAloudA11y: 'æè®',
        stopReadAloudA11y: 'åæ­¢æè®',
        readAloudFailed: 'ç¡æ³æè®æ­¤è¨æ¯ãè«æª¢æ¥èªé³è¨­å®ã',
        recoveredHistory: 'å·²å¾©åçæ­·å²è¨é',
        unknownEvent: 'æªç¥äºä»¶',
        contextCompactionStarted: 'æ­£å¨å£ç¸®ä¸ä¸æ...',
        contextCompactionCompleted: 'ä¸ä¸æå·²å£ç¸®',
        contextCompactionFailed: 'ä¸ä¸æå£ç¸®å¤±æ',
        contextCompactionCancelled: 'ä¸ä¸æå£ç¸®å·²åæ¶',
        contextCompactionPaused: 'ä¸ä¸æå·²å£ç¸®ï¼å³éè¨æ¯ä»¥ç¹¼çº',
        usageLimitUntil: ({ time }: { time: string }) => `ä½¿ç¨éå¶å° ${time}`,
        connectedServiceDirectAccountSwitch: ({ provider, from, to }: { provider: string; from: string; to: string }) =>
            `${provider}å¸³æ¶å·²å¾ ${from} åæå° ${to}`,
        connectedServiceGroupAccountSwitch: ({ provider, group, from, to }: { provider: string; group: string; from: string; to: string }) =>
            `${provider}ç¾¤çµ ${group} å·²å¾ ${from} åæå° ${to}`,
        providerQuotaWait: ({ time }: { time: string }) => `æ­£å¨ç­å¾æä¾èéé¡æ¼ ${time} éè¨­`,
        providerQuotaRecovered: 'æä¾èéé¡å·²å¾©å',
        connectedServiceSwitchDeferred: 'å¸³æ¶åæå·²æ¨é²è³ååéç',
        connectedServiceSwitchDeferredIdle: 'å¸³æ¶åæå·²æ¨é²è³å·¥ä½éæ®µéç½®',
        connectedServiceSwitchDeferralCompleted: 'å¸³æ¶åæå·²å°±ç·',
        connectedServiceSwitchDeferralCancelled: 'å¸³æ¶åæå·²åæ¶',
        connectedServiceSwitchDeferralSuperseded: 'å¸³æ¶åæå·²è¢«æ´æ°çåæåä»£',
        providerStateSharingDegraded: 'æä¾èçæå±ç¨å·²é¨åå¥ç¨',
        connectedServiceRuntimeAuthRecoveryRecovered: 'ä¾æåé©è­å·²å¾©å',
        connectedServiceRuntimeAuthRecoveryCancelled: 'ä¾æåé©è­å¾©åå·²åæ¶',
        connectedServiceRuntimeAuthRecoveryStopped: "ä¾æåå¾©åå·²åæ­¢ï¼ä¸æèªåéè©¦",
        runtimeConfigOutcomeAppliesBeforeNextMessage: 'å°å¨ä½ ä¸ä¸åè¨æ¯åçæ',
        runtimeConfigOutcomeQueuedUntilReady: 'å·²æéï¼ç­å¾å°±ç·',
        runtimeConfigOutcomeAlreadySet: 'å·²è¨­å®',
        runtimeConfigOutcomeSessionMode: 'å·¥ä½éæ®µæ¨¡å¼',
        runtimeConfigOutcomeKeyModel: 'æ¨¡å',
        runtimeConfigOutcomeKeyFallbackModel: 'åç¨æ¨¡å',
        runtimeConfigOutcomeKeyPermissionMode: 'æ¬éæ¨¡å¼',
        runtimeConfigOutcomeKeyReasoningEffort: 'æ¨çå¼·åº¦',
        runtimeConfigOutcomeKeyMaxThinkingTokens: 'æèé ç®',
        runtimeConfigOutcomeKeyLaunchOption: 'ååé¸é ',
        runtimeConfigOutcomeRequiresRestart: 'éè¦éæ°åå',
        runtimeConfigOutcomeRequiresInteractiveControl: 'éè¦å¨çµç«¯æ©ä¸­æä½',
        runtimeConfigOutcomeUnsupported: 'ä¸æ¯æ´',
        runtimeConfigOutcomeFailed: 'ç¡æ³å¥ç¨',
        unknownTime: 'æªç¥æé',
    },

    chatFooter: {
        permissionsTerminalOnly: 'æ¬éåªæé¡¯ç¤ºå¨çµç«¯æ©ä¸­ãéè¨­æå³éè¨æ¯å³å¯å¾ app æ§å¶ã',
        sessionRunningLocally: 'æ­¤å·¥ä½éæ®µæ­£å¨éå°é»è¦ä¸ä»¥æ¬æ©æ¨¡å¼å·è¡ãä½ å¯ä»¥åæå°é ç«¯ï¼å¾ app æ§å¶å®ã',
        sessionRunningLocallyAndRemotely: 'æ­¤å·¥ä½éæ®µå·²å¨æ¬æ©é£æ¥ï¼ä¸ä»å¯å¾ app æ§å¶ã',
        switchingToRemote: 'æ­£å¨åæå°é ç«¯æ¨¡å¼â¦',
        switchToRemote: 'åæå°é ç«¯',
        detachLocalTerminal: 'ä¸­æ·çµç«¯æ©é£ç·',
        directSessionTakeoverAvailable: "æ­¤ç´æ¥å·¥ä½éæ®µå¯å¨ä½ çæ©å¨ä¸ä½¿ç¨ãå¯å¨ Happier ä¸­æ¥ç®¡å®ä¸¦å¨æ­¤æ§å¶ã",
        directSessionMachineOffline: "æ­¤ç´æ¥å·¥ä½éæ®µç®åç¡æ³ä½¿ç¨ï¼å çºæ©å¨å·²é¢ç·ã",
        switchingToDirectTakeover: "æ­£å¨æ¥ç®¡æ­¤ç´æ¥å·¥ä½éæ®µâ¦",
        switchingToPersistedTakeover: "æ­£å¨æ¥ç®¡ä¸¦å¯å¥æ­¤å·¥ä½éæ®µâ¦",
        takeOverDirect: "æ¥ç®¡",
        takeOverPersist: "æ¥ç®¡ä¸¦å¯å¥",
        directImportPreparing: "æ­£å¨æºåå¯å¥â¦",
        directImportReading: "æ­£å¨è®åæ­·å²â¦",
        directImportImporting: "æ­£å¨å¯å¥æ­·å²â¦",
        directImportStarting: "æ­£å¨ååå·¥ä½éæ®µâ¦",
        directImportConverting: "æ­£å¨å®ææ¥ç®¡â¦",
        directImportCancelling: "æ­£å¨åæ­¢å¯å¥â¦",
        directImportCancelled: "å¯å¥å·²åæ­¢ãæ­·å²å·²ä¿çï¼å¯ä»¥éè©¦ã",
        directImportFailed: "å¯å¥å¤±æãæ­·å²å·²ä¿çï¼å¯ä»¥éè©¦ã",
        directImportStatusUnavailable: "ç¡æ³åå¾å¯å¥é²åº¦ãè«éæ°é£ç·æåæ¬¡æª¢æ¥ã",
        directImportRequiresDaemonUpgrade: "è«æ´æ°æ­¤æ©å¨ä¸ç Happierï¼ä»¥ä½¿ç¨å¯å¥é²åº¦ååæ­¢åè½ã",
        directImportStop: "åæ­¢å¯å¥",
        directImportCount: ({ count }: { count: number }) => `å·²å¯å¥ ${count} åè¨æ¯`,
        directImportCountWithTotal: ({ count, total }: { count: number; total: number }) => `å·²å¯å¥ ${count} / ${total} åè¨æ¯`,
        directTakeoverDialogTitle: "è¦å¨ Happier ä¸­ç¹¼çºæ­¤ç´æ¥å·¥ä½éæ®µåï¼",
        directTakeoverDialogBody: "é¸æ Happier æå¦ä½æ¥ç®¡ãç´æ¥æ¨¡å¼æç¹¼çºä½¿ç¨æä¾èçéå­ç¨¿ãå¯å¥æå°éå­ç¨¿å¸¶å¥ Happierã",
        directTakeoverDialogDirectTitle: "æ¥ç®¡",
        directTakeoverDialogDirectBody: "å¨ Happier ä¸­æ§å¶æ­¤å·¥ä½éæ®µï¼èä¸å°éå­ç¨¿å¯å¥ Happierã",
        directTakeoverDialogPersistTitle: "æ¥ç®¡ä¸¦å¯å¥",
        directTakeoverDialogPersistBody: "å°éå­ç¨¿å¯å¥ Happierï¼ä¸¦ç¹¼çºä½¿ç¨å®æ´ç Happier å·¥ä½éæ®µåè½ã",
        directTakeoverDialogForceStopTitle: "ååè©¦åæ­¢æ¬æ©ç¨åº",
        directTakeoverDialogForceStopBody: "Happier æ¾å°äºæ­¤å·¥ä½éæ®µå°æçå¯ä¿¡æ¬æ©ç¨åºãå¦æä½ å¸æ Happier å¨æ¥ç®¡åååæ­¢å®ï¼è«åç¨æ­¤é¸é ã",
        directTakeoverForceStopConfirmTitle: "ååæ­¢æ¬æ©ç¨åºï¼",
        directTakeoverForceStopConfirmBody: "Happier æ¾å°äºæ­¤ç´æ¥å·¥ä½éæ®µå°æçå¯ä¿¡æ¬æ©ç¨åºãè¦å¨éè£¡æ¥ç®¡åååæ­¢å®åï¼",
        directTakeoverForceStopConfirmAction: "åæ­¢ä¸¦æ¥ç®¡",
    },

      codex: {
          // Codex permission dialog buttons
          permissions: {
              yesForSession: 'æ¯ï¼ä¸¦ä¸æ¬æ¬¡å·¥ä½éæ®µä¸åè©¢å',
              stop: 'åæ­¢',
              stopAndExplain: 'åæ­¢ï¼ä¸¦èªªæè©²åä»éº¼',
          }
      },

      claude: {
          // Claude permission dialog buttons
          permissions: {
              yesAllowAllEdits: 'æ¯ï¼åè¨±æ¬æ¬¡å·¥ä½éæ®µçææç·¨è¼¯',
              yesForTool: 'æ¯ï¼ä¸åè©¢åæ­¤å·¥å·',
              stop: 'åæ­¢',
              noTellClaude: 'å¦ï¼ä¸¦åè¨´ Claude è©²å¦ä½ä¸åå°æä½',
          }
      },

    textSelection: {
        // Text selection screen
        selectText: 'é¸ææå­ç¯å',
        title: 'é¸ææå­',
        noTextProvided: 'æªæä¾æå­',
        textNotFound: 'æå­æªæ¾å°æå·²éæ',
        textCopied: 'æå­å·²è¤è£½å°åªè²¼ç°¿',
        failedToCopy: 'è¤è£½æå­å°åªè²¼ç°¿å¤±æ',
        noTextToCopy: 'æ²æå¯è¤è£½çæå­',
    },

    markdown: {
        // Markdown copy functionality
        codeCopied: 'ç¨å¼ç¢¼å·²è¤è£½',
        copyFailed: 'è¤è£½å¤±æ',
        mermaidRenderFailed: 'æ¸²æ mermaid åè¡¨å¤±æ',
        table: {
            open: 'éåè¡¨æ ¼',
            copyCsv: 'è¤è£½çº CSV',
            copyMarkdown: 'è¤è£½çº Markdown',
            csvLabel: 'CSV',
            viewerTitle: 'è¡¨æ ¼',
        },
        diffLabel: 'å·®ç°',
        codeLabel: 'ç¨å¼ç¢¼',

        // Slash menu commands (Lane G)
        slash: {
            heading1: { label: 'æ¨é¡ 1', description: 'å¤§æ¨é¡' },
            heading2: { label: 'æ¨é¡ 2', description: 'ä¸­æ¨é¡' },
            heading3: { label: 'æ¨é¡ 3', description: 'å°æ¨é¡' },
            bulletList: { label: 'ç¡åºæ¸å®', description: 'é ç®ç¬¦èæ¸å®' },
            orderedList: { label: 'æåºæ¸å®', description: 'ç·¨èæ¸å®' },
            taskList: { label: 'ä»»åæ¸å®', description: 'å¸¶æ ¸åæ¹å¡çæ¸å®' },
            blockquote: { label: 'å¼ç¨', description: 'å¼ç¨åå¡' },
            codeBlock: { label: 'ç¨å¼ç¢¼åå¡', description: 'ç¨å¼ç¢¼åå¡' },
            horizontalRule: { label: 'åéç·', description: 'æ°´å¹³ç·' },
            groups: { headings: 'æ¨é¡', lists: 'æ¸å®', blocks: 'åå¡' },
        },

        // Link bubble (Lane H)
        linkBubble: {
            open: 'éå',
            edit: 'ç·¨è¼¯',
            unlink: 'åæ¶é£çµ',
            cancel: 'åæ¶',
            save: 'å²å­',
            inputPlaceholder: 'è²¼ä¸æè¼¸å¥é£çµâ¦',
        },
    },

    // Accessibility labels for the rich markdown editor formatting toolbar.
    markdownEditorToolbar: {
        bold: 'ç²é«',
        italic: 'æé«',
        strikethrough: 'åªé¤ç·',
        code: 'è¡å§ç¨å¼ç¢¼',
        heading1: 'æ¨é¡ 1',
        heading2: 'æ¨é¡ 2',
        heading3: 'æ¨é¡ 3',
        bulletList: 'é ç®ç¬¦èæ¸å®',
        orderedList: 'ç·¨èæ¸å®',
        taskList: 'å·¥ä½æ¸å®',
        blockquote: 'å¼ç¨',
        codeBlock: 'ç¨å¼ç¢¼åå¡',
        horizontalRule: 'åéç·',
        openLink: 'éåé£çµ',
        unlink: 'ç§»é¤é£çµ',
    },

    artifacts: {
        title: 'å·¥ä»¶',
        countSingular: '1 åå·¥ä»¶',
        countPlural: ({ count }: { count: number }) => `${count} åå·¥ä»¶`,
        empty: 'æ«ç¡å·¥ä»¶',
        emptyDescription: 'å»ºç«æ¨çç¬¬ä¸åå·¥ä»¶ä¾å²å­åçµç¹å§å®¹',
        new: 'æ°å»ºå·¥ä»¶',
        edit: 'ç·¨è¼¯å·¥ä»¶',
        delete: 'åªé¤',
        updateError: 'æ´æ°å·¥ä»¶å¤±æãè«éè©¦ã',
        notFound: 'æªæ¾å°å·¥ä»¶',
        discardChanges: 'æ¾æ£æ´æ¹ï¼',
        discardChangesDescription: 'æ¨ææªå²å­çæ´æ¹ãç¢ºå®è¦æ¾æ£å®ååï¼',
        deleteConfirm: 'åªé¤å·¥ä»¶ï¼',
        deleteConfirmDescription: 'æ­¤å·¥ä»¶å°è¢«æ°¸ä¹åªé¤ã',
        titlePlaceholder: 'å·¥ä»¶æ¨é¡',
        bodyPlaceholder: 'å¨æ­¤è¼¸å¥å§å®¹...',
        save: 'å²å­',
        saving: 'å²å­ä¸­...',
        loading: 'è¼å¥ä¸­...',
        error: 'è¼å¥å·¥ä»¶å¤±æ',
        titleLabel: 'æ¨é¡',
        bodyLabel: 'å§å®¹',
        emptyFieldsError: 'è¯·è¾å¥æ¨é¡æå§å®¹',
        createError: 'å»ºç«å·¥ä»¶å¤±æãè«éè©¦ã',
    },

    friends: {
        // Friends feature
        title: 'å¥½å',
        manageFriends: 'ç®¡çæ¨çå¥½ååé£çµ',
        disabled: 'æ­¤ä¼ºæå¨å·²åç¨å¥½ååè½ã',
        username: {
            required: 'è«é¸æä¸åä½¿ç¨èåç¨±ä»¥ä½¿ç¨å¥½ååè½ã',
            taken: 'è©²ä½¿ç¨èåç¨±å·²è¢«ä½¿ç¨ã',
            invalid: 'è©²ä½¿ç¨èåç¨±ä¸å¯ç¨ã',
            disabled: 'æ­¤ä¼ºæå¨æªåç¨ä»¥ä½¿ç¨èåç¨±çºåºç¤çå¥½ååè½ã',
            preferredNotAvailable: 'æ¨åå¥½çä½¿ç¨èåç¨±å¨æ­¤ä¼ºæå¨ä¸ä¸å¯ç¨ãè«é¸æå¦ä¸åã',
            preferredNotAvailableWithLogin: ({ login }: { login: string }) =>
                `æ¨åå¥½çä½¿ç¨èåç¨± @${login} å¨æ­¤ä¼ºæå¨ä¸ä¸å¯ç¨ãè«é¸æå¦ä¸åã`,
        },
        githubGate: {
            title: 'é£çµ GitHub æè½ä½¿ç¨å¥½å',
            body: 'å¥½ååè½ä½¿ç¨ GitHub ä½¿ç¨èåç¨±ä¾æå°èåäº«ã',
            connect: 'é£çµ GitHub',
            notAvailable: 'ç¡æ³ä½¿ç¨ï¼',
            notConfigured: 'æ­¤ä¼ºæå¨æªè¨­å® GitHub OAuthã',
        },
        searchTitle: 'å°æ¾å¥½å',
        pendingRequests: 'å¥½åè«æ±',
        myFriends: 'æçå¥½å',
        noFriendsYet: 'æ¨éæ²æå¥½å',
        findFriends: 'å°æ¾å¥½å',
        remove: 'åªé¤',
        pendingRequest: 'å¾èç',
        sentOn: ({ date }: { date: string }) => `å³éæ¼ ${date}`,
        accept: 'æ¥å',
        reject: 'æçµ',
        addFriend: 'æ°å¢å¥½å',
        alreadyFriends: 'å·²æ¯å¥½å',
        requestPending: 'è«æ±å¾èç',
        searchInstructions: 'è¼¸å¥ä½¿ç¨èåç¨±æå°å¥½å',
        searchPlaceholder: 'è¼¸å¥ä½¿ç¨èåç¨±...',
        searching: 'æå°ä¸­...',
        userNotFound: 'æªæ¾å°ä½¿ç¨è',
        noUserFound: 'æªæ¾å°è©²ä½¿ç¨èåç¨±çä½¿ç¨è',
        checkUsername: 'è«æª¢æ¥ä½¿ç¨èåç¨±å¾éè©¦',
        howToFind: 'å¦ä½å°æ¾å¥½å',
        findInstructions: 'ééä½¿ç¨èåç¨±æå°å¥½åãè¦ä½ çä¼ºæå¨è¨­å®ï¼ä½ å¯è½éè¦é£çµæä¾æ¹æè¨­å®ä½¿ç¨èåç¨±æè½ä½¿ç¨å¥½ååè½ã',
        emptyTitle: 'æ«ç¡å¥½ååæ',
        emptyDescription: 'æ°å¢å¥½åä»¥å±äº«å·¥ä½éæ®µï¼ä¸¦å¨éè£¡æ¥çåæã',
        activity: 'åæ',
        requestSent: 'å¥½åè«æ±å·²å³éï¼',
        requestAccepted: 'å¥½åè«æ±å·²æ¥åï¼',
        requestRejected: 'å¥½åè«æ±å·²æçµ',
        friendRemoved: 'å¥½åå·²åªé¤',
        confirmRemove: 'åªé¤å¥½å',
        confirmRemoveMessage: 'ç¢ºå®è¦åªé¤éä½å¥½ååï¼',
        cannotAddYourself: 'æ¨ä¸è½åèªå·±å³éå¥½åè«æ±',
        bothMustHaveGithub: 'éæ¹é½å¿é é£çµæéçæä¾æ¹æè½æçºå¥½å',
        status: {
            none: 'æªé£çµ',
            requested: 'è«æ±å·²å³é',
            pending: 'è«æ±å¾èç',
            friend: 'å¥½å',
            rejected: 'å·²æçµ',
        },
        acceptRequest: 'æ¥åè«æ±',
        removeFriend: 'ç§»é¤å¥½å',
        removeFriendConfirm: ({ name }: { name: string }) => `ç¢ºå®è¦å° ${name} å¾å¥½åæ¸å®ä¸­ç§»é¤åï¼`,
        requestSentDescription: ({ name }: { name: string }) => `æ¨çå¥½åè«æ±å·²å³éçµ¦ ${name}`,
        requestFriendship: 'è«æ±å çºå¥½å',
        cancelRequest: 'åæ¶å¥½åè«æ±',
        cancelRequestConfirm: ({ name }: { name: string }) => `åæ¶å³éçµ¦ ${name} çå¥½åè«æ±ï¼`,
        denyRequest: 'æçµè«æ±',
        nowFriendsWith: ({ name }: { name: string }) => `æ¨ç¾å¨è ${name} æ¯å¥½åäº`,
    },

    usage: {
        // Usage panel strings
        today: 'ä»å¤©',
        last7Days: 'éå» 7 å¤©',
        last30Days: 'éå» 30 å¤©',
        totalTokens: 'ç¸½æ¬ææ¸',
        totalCost: 'ç¸½è²»ç¨',
        tokens: 'æ¬æ',
        cost: 'è²»ç¨',
        usageOverTime: 'ä½¿ç¨è¶¨å¢',
        byModel: 'ææ¨¡å',
        noData: 'æ«ç¡ä½¿ç¨è³æ',
        errors: {
            notAuthenticated: 'è«åç»å¥ä»¥æ¥çä½¿ç¨ææ³ã',
            failedToLoad: 'ç¡æ³è¼å¥ä½¿ç¨ææ³ã',
        },
    },

    feed: {
        // Feed notifications for friend requests and acceptances
        friendRequestFrom: ({ name }: { name: string }) => `${name} åæ¨å³éäºå¥½åè«æ±`,
        friendRequestGeneric: 'æ°çå¥½åè«æ±',
        friendAccepted: ({ name }: { name: string }) => `æ¨ç¾å¨è ${name} æçºäºå¥½å`,
        friendAcceptedGeneric: 'å¥½åè«æ±å·²æ¥å',
    },

    profiles: {
        // Profile management feature
        title: 'è¨­å®æª',
        subtitle: 'ç®¡çå·¥ä½éæ®µçç°å¢è®æ¸è¨­å®æª',
        noProfile: 'ç¡è¨­å®æª',
        noProfileDescription: 'ä½¿ç¨é è¨­ç°å¢è¨­å®',
        defaultModel: 'é è¨­æ¨¡å',
        addProfile: 'æ°å¢è¨­å®æª',
        profileName: 'è¨­å®æªåç¨±',
        enterName: 'è¼¸å¥è¨­å®æªåç¨±',
        baseURL: 'åºç¤ URL',
        authToken: 'èªè­æ¬æ',
        enterToken: 'è¼¸å¥èªè­æ¬æ',
        model: 'æ¨¡å',
        tmuxSession: 'Tmux å·¥ä½éæ®µ',
        enterTmuxSession: 'è¼¸å¥ tmux å·¥ä½éæ®µåç¨±',
        tmuxTempDir: 'Tmux æ«å­ç®é',
        enterTmuxTempDir: 'è¼¸å¥æ«å­ç®éè·¯å¾',
        tmuxUpdateEnvironment: 'èªåæ´æ°ç°å¢',
        nameRequired: 'è¨­å®æªåç¨±çºå¿å¡«',
        invalidProfile: 'å²å­åè«æª¢æ¥è¨­å®æªåç¨±ãç°å¢è®æ¸åé è¨­è¨­å®ã',
        deleteConfirm: ({ name }: { name: string }) => `ç¢ºå®è¦åªé¤è¨­å®æªã${name}ãåï¼`,
        editProfile: 'ç·¨è¼¯è¨­å®æª',
        addProfileTitle: 'æ°å¢è¨­å®æª',
        delete: {
            title: 'åªé¤è¨­å®æª',
            message: ({ name }: { name: string }) => `ç¢ºå®è¦åªé¤ã${name}ãåï¼æ­¤æä½ç¡æ³å¾©åã`,
            confirm: 'åªé¤',
            cancel: 'åæ¶',
        },
        defaultBackend: {
            title: 'é è¨­ AI å¾ç«¯',
            footer: 'é¸åæ­¤è¨­å®æªä¸æªé¸æå¶ä»å¾ç«¯æï¼æ°å·¥ä½éæ®µå°ä½¿ç¨æ­¤å¾ç«¯ååã',
            noneTitle: 'ç¡é è¨­å¼',
            noneSubtitle: 'Happier æå¦å¸¸é¸æå¾ç«¯ã',
            selectedSubtitle: 'ä½¿ç¨æ­¤è¨­å®æªååå·¥ä½éæ®µæå¥ç¨ã',
        },
        aiBackend: {
            copilotSubtitleExperimental: 'GitHub Copilot CLIï¼å¯¦é©ï¼',
            cursorSubtitleExperimental: 'Cursor Agent CLIï¼å¯¦é©ï¼',
            grokSubtitleExperimental: "Grok Build CLIï¼å¯¦é©ï¼",
        },
    },
};

export const zhHant: TranslationStructure = deepMerge(zhHans, zhHantOverrides);
