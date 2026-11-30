/**
 * Japanese translations for the Happier app
 * Values can be:
 * - String constants for static text
 * - Functions with typed object parameters for dynamic text
 */

import type { TranslationStructure } from "../_types";

const mcpServersUxTranslationExtension = {
  mcpServersConfiguredEmptySubtitle: 'ãµã¼ãã¼ãä½æãããã¹ã JSON ãã¤ã³ãã¼ãããããæ¨å¥¨ããªã»ãããã¤ã³ã¹ãã¼ã«ãã¦ãã ããã',
  mcpServersHeroSubtitle: ({ configuredCount }: { configuredCount: number }) => `Happier ã§ ${configuredCount} ä»¶ãè¨­å®æ¸ã¿`,
  mcpServersHeroSubtitleEmpty: 'ãµã¼ãã¼ã¯ä¸åº¦ä½æããã°ãé©ç¨åããã¬ãã¥ã¼ã§ããä»ã®ãã¼ã«ã§æ¢ã«ä½¿ã£ã¦ãããã®ãåãè¾¼ãã¾ãã',
  mcpServersSegmentConfigured: 'è¨­å®æ¸ã¿',
  mcpServersSegmentConfiguredSubtitle: 'Happier ã®ã«ã¿ã­ã°',
  mcpServersSegmentDetected: 'æ¤åºæ¸ã¿',
  mcpServersSegmentDetectedSubtitle: 'ãã­ãã¤ãã¼è¨­å®ãã¡ã¤ã«ã§è¦ã¤ããã¾ãã',
  mcpServersSegmentPreview: 'ãã¬ãã¥ã¼',
  mcpServersSegmentPreviewSubtitle: 'ãã®ã»ãã·ã§ã³ã§å©ç¨ãããåå®¹',
  mcpServersAdvancedTitle: 'è©³ç´°',
  mcpServersAdvancedSubtitle: 'å³æ ¼ã¢ã¼ãã¨æ¤è¨¼åä½',
  mcpServersDetectedDirectoryTitle: 'ãã­ã¸ã§ã¯ããã£ã¬ã¯ããª',
  mcpServersDetectedDirectorySubtitle: 'ãã­ã¸ã§ã¯ãã¬ãã«è¨­å®ç¨ã®ä»»æã®ã¯ã¼ã¯ã¹ãã¼ã¹ãã¹',
  mcpServersDetectedDirectoryPlaceholder: '/ãã­ã¸ã§ã¯ã/ãã¹',
  mcpServersPreviewAgentTitle: 'ããã¯ã¨ã³ã',
  mcpServersPreviewMachineTitle: 'ãã·ã³',
  mcpServersPreviewDeliveryTitle: 'ãã¼ã«éä¿¡',
  mcpServersPreviewDirectoryTitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹ãã£ã¬ã¯ããª',
  mcpServersPreviewDirectorySubtitle: 'ã»ãã·ã§ã³ãéå§ããäºå®ã®ãã©ã«ãã¼ãé¸æãã¦ãã ãã',
  mcpServersPreviewDirectoryPlaceholder: '/workspace/ãã¹',
  mcpServersPreviewRefreshTitle: 'ãã¬ãã¥ã¼ãæ´æ°',
  mcpServersPreviewRefreshSubtitle: 'ãã®ã³ã³ãã­ã¹ãåãã® Happier ã¨ãã­ãã¤ãã¼åºæã® MCP ãµã¼ãã¼ãè§£æ±ºãã¾ã',
  mcpServersPreviewEmptyTitle: 'ã¾ã ãã¬ãã¥ã¼ãããã¾ãã',
  mcpServersPreviewEmptySubtitle: 'ããã¯ã¨ã³ãããã·ã³ããã£ã¬ã¯ããªãé¸ãã§ããæ´æ°ããã¨ãå®éã«æå¹ã«ãªã MCP ã»ãããç¢ºèªã§ãã¾ãã',
  mcpServersPreviewDirectoryRequired: 'ãã®ã»ãã·ã§ã³ããã¬ãã¥ã¼ããã«ã¯ãã£ã¬ã¯ããªãé¸æãã¦ãã ããã',
  mcpServersBuiltInDescription: 'Happier ã»ãã·ã§ã³ã§ã¯å¸¸ã«å©ç¨ã§ãã¾ãã',
  mcpServersSourceHappier: 'Happier',
  mcpServersSourceBuiltIn: 'çµã¿è¾¼ã¿',
  mcpServersSourceDetected: 'æ¤åºæ¸ã¿',
  mcpServersQuickInstallTitle: 'ã¯ã¤ãã¯ã¤ã³ã¹ãã¼ã«',
  mcpServersQuickInstallSubtitle: 'ä¸è¬çãªéçºèåã MCP ãµã¼ãã¼ãä¸åº¦ã§ã¤ã³ã¹ãã¼ã«ãã¾ãã',
  mcpServersQuickInstallAction: 'ã¤ã³ã¹ãã¼ã«',
  mcpServersQuickInstallEmptyTitle: 'ããªã»ãããé¸æ',
  mcpServersQuickInstallEmptySubtitle: 'ç¶è¡ããã«ã¯æ¨å¥¨ MCP ãµã¼ãã¼ã®ãããããé¸æãã¦ãã ããã',
  mcpServersEditAction: 'ç·¨é',
  mcpServersDeleteAction: 'åé¤',
  mcpServersAddServerFlowSubtitle: 'ãµã¼ãã¼ãæåã§è¨­å®ããããã¹ã JSON ãã¤ã³ãã¼ããããã¾ãã¯å³é¸ããªã»ããããå§ãã¾ãã',
  mcpServersAddFlowConfigureTitle: 'è¨­å®',
  mcpServersAddFlowConfigureSubtitle: 'æåè¨­å®',
  mcpServersAddFlowImportJsonTitle: 'JSON ãã¤ã³ãã¼ã',
  mcpServersAddFlowImportJsonSubtitle: 'ãã¹ãè¨­å®ãè²¼ãä»ãã¾ã',
  mcpServersAddFlowQuickInstallTitle: 'ã¯ã¤ãã¯ã¤ã³ã¹ãã¼ã«',
  mcpServersAddFlowQuickInstallSubtitle: 'å³é¸ããªã»ãã',
  mcpServersFieldCommandLine: 'ã³ãã³ãã©ã¤ã³',
  mcpServersFieldCommandLinePlaceholder: 'npx -y @modelcontextprotocol/server-playwright',
  mcpServersTransportLocalTitle: 'ã­ã¼ã«ã«ã³ãã³ã',
  mcpServersTransportLocalSubtitle: 'é¸æãããã·ã³ã§å®è¡ããã¾ã',
  mcpServersTransportHttpTitle: 'ãªã¢ã¼ã HTTP',
  mcpServersTransportHttpSubtitle: 'HTTP ã¨ã³ããã¤ã³ãããã®ããªãã¸',
  mcpServersTransportSseTitle: 'ãªã¢ã¼ã SSE',
  mcpServersTransportSseSubtitle: 'ãµã¼ãã¼éä¿¡ã¤ãã³ãããã®ããªãã¸',
  mcpServersAdvancedCommandEditorTitle: 'é«åº¦ãªã³ãã³ãã¨ãã£ã¿',
  mcpServersAdvancedCommandEditorSubtitle: 'ã³ãã³ãã¨å¼æ°ãæåã§åå²ãã¾ã',
  mcpServersCancelSubtitle: 'ãã®ä¸æ¸ããä¿å­ããã«çµäºãã¾ã',
  mcpServersImportJsonTitle: 'MCP ãã¹ã JSON ãè²¼ãä»ã',
  mcpServersImportJsonSubtitle: 'README ããã¹ã¯ããããã¹ãã§ä½¿ãããä¸è¬çãªå½¢å¼ããµãã¼ããã¦ãã¾ãã',
  mcpServersImportJsonPlaceholder: '{"mcpServers":{"ãã¹ã":{"command":"npx","args":["-y","@playwright/mcp@latest"]}}}',
  mcpServersImportJsonErrorTitle: 'ã¤ã³ãã¼ãã¨ã©ã¼',
  mcpServersImportJsonWarningsTitle: 'ã¤ã³ãã¼ãè­¦å',
  mcpServersImportJsonEmptyTitle: 'ã¾ã ãµã¼ãã¼ãè§£æããã¦ãã¾ãã',
  mcpServersImportJsonEmptySubtitle: 'ã¤ã³ãã¼ãåã«ãµã¼ãã¼ããã¬ãã¥ã¼ããããããã¹ã MCP JSON ãè²¼ãä»ãã¦ãã ããã',
  mcpServersImportJsonAction: 'ãµã¼ãã¼ãã¤ã³ãã¼ã',
  mcpServersImportMappingSavedSecret: 'ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããä½¿ç¨',
  mcpServersImportMappingMachineEnv: 'ãã·ã³ç°å¢å¤æ°ãä½¿ç¨',
  mcpServersImportSecretNamePlaceholder: 'ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ããå',
  mcpServersImportSecretValuePlaceholder: 'ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ããå¤',
  mcpServersImportMachineEnvPlaceholder: 'ENV_VAR_NAME',
  mcpServersImportMappingMissingSecretName: ({ input }: { input: string }) => `${input} ã®ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ããåãå¥åãã¦ãã ããã`,
  mcpServersImportMappingMissingSecretValue: ({ input }: { input: string }) => `${input} ã®ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ããå¤ãå¥åãããããã·ã³ç°å¢å¤æ°ã«åãæ¿ãã¦ãã ããã`,
  mcpServersImportMappingMissingMachineEnvName: ({ input }: { input: string }) => `${input} ã®ãã·ã³ç°å¢å¤æ°åãå¥åãã¦ãã ããã`,
  mcpServersAuthSavedSecret: 'ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãã',
  mcpServersAuthMachineEnv: 'ãã·ã³ç°å¢å¤æ°',
  mcpServersAuthPlainText: 'ãã¬ã¼ã³ãã­ã¹ã',
  mcpServersAuthUnknown: 'ä¸æãªèªè¨¼',
  mcpServersAuthNone: 'èªè¨¼ãªã',
  mcpServersScopeAllMachines: 'ãã¹ã¦ã®ãã·ã³',
  mcpServersScopeMachine: 'ãã·ã³',
  mcpServersScopeWorkspace: 'ã¯ã¼ã¯ã¹ãã¼ã¹',
  mcpServersScopeProviderProject: 'ãã­ãã¤ãã¼ã®ãã­ã¸ã§ã¯ãè¨­å®',
  mcpServersScopeProviderUser: 'ãã­ãã¤ãã¼ã®ã¦ã¼ã¶ã¼è¨­å®',
  mcpServersScopeBuiltIn: 'çµã¿è¾¼ã¿',
  mcpServersStatusActive: 'æå¹',
  mcpServersStatusAvailable: 'å©ç¨å¯è½',
  mcpServersStatusUnavailable: 'å©ç¨ä¸å¯',
  mcpServersStatusDetected: ({ provider }: { provider: string }) => `${provider} ã§æå¹`,
  mcpServersStatusDisabledInProvider: ({ provider }: { provider: string }) => `${provider} ã§ç¡å¹`,
  mcpServersEditorAppliesTo: 'é©ç¨å',
  mcpServersEditorAppliesToSubtitle: 'Happier ããã®ãµã¼ãã¼ãæ¢å®ã§è¿½å ããå ´æãé¸ãã§ãã ããã',
  mcpServersAddApplyRule: 'é©ç¨åã«ã¼ã«ãè¿½å ',
  mcpServersAddApplyRuleSubtitle: 'ãã®ãµã¼ãã¼ãæ¢å®ã§é©ç¨ããå ´æãé¸ãã§ãã ããã',
  mcpServersAddApplyRuleHelp: 'ãã®é©ç¨åã«ã¼ã«ãä¿å­ãã¦ããã®ãµã¼ãã¼è¨­å®ã®ä¸é¨ã«ãã¦ãã ããã',
  mcpServersAddApplyRuleSave: 'é©ç¨åã«ã¼ã«ãä¿å­',
  mcpServersDeliveryNativeTitle: 'ãã¤ãã£ã MCP',
  mcpServersDeliveryNativeSubtitle: 'ãã®ããã¯ã¨ã³ãã¯ Happier ã®ãã¼ã«ããã¤ãã£ã MCP ãµã¼ãã¼ã¨ãã¦åãåãã¾ãã',
  mcpServersDeliveryShellBridgeTitle: 'Happier ã·ã§ã«ããªãã¸',
  mcpServersDeliveryShellBridgeSubtitle: 'ãã®ããã¯ã¨ã³ãã¯ `happier tools` ããªãã¸çµç±ã§ Happier ã®ãã¼ã«ãå¼ã³åºãã¾ãã',
  mcpServersDeliveryUnsupportedTitle: 'éå¯¾å¿',
  mcpServersDeliveryUnsupportedSubtitle: 'ãã®ããã¯ã¨ã³ãã¯ç¾å¨ Happier ã®ãã¼ã«ãåãåãã¾ããã',
} as const;

const newSessionMcpTranslationExtension = {
  mcpChipLabel: 'MCP',
  mcpChipLabelWithCount: ({ count }: { count: number }) => `MCP ${count}`,
  mcpModalTitle: 'MCPãµã¼ãã¼',
  mcpModalSubtitle: ({ machineName, directory }: { machineName: string; directory: string }) =>
    `${machineName} ã® ${directory} ã§å©ç¨ã§ãã MCP ãµã¼ãã¼ããã¬ãã¥ã¼ãã¾ãã`,
  mcpManagedToggleTitle: 'ç®¡çå¯¾è±¡ã®MCPãµã¼ãã¼',
  mcpManagedToggleSubtitle: 'ãã®ã»ãã·ã§ã³ã§å©ç¨ã§ããå ´åã¯ãç®¡çå¯¾è±¡ã®MCPãµã¼ãã¼ãå«ãã¾ãã',
  mcpOpenSettingsTitle: 'MCPè¨­å®ãéã',
  mcpOpenSettingsSubtitle: 'è¨­å®æ¸ã¿ãµã¼ãã¼ããã¤ã³ãã£ã³ã°ãã¤ã³ãã¼ããªãã·ã§ã³ãç®¡çãã¾ãã',
  mcpUnavailableNoContextTitle: 'åã«ãã·ã³ã¨ãã£ã¬ã¯ããªãé¸æãã¦ãã ãã',
  mcpUnavailableNoContextSubtitle: 'MCP ãã¬ãã¥ã¼ã«ã¯å¯¾è±¡ãã·ã³ã¨ã¯ã¼ã¯ã¹ãã¼ã¹ãã£ã¬ã¯ããªã®ä¸¡æ¹ãå¿è¦ã§ãã',
  mcpSelectedSectionTitle: 'é¸ææ¸ã¿',
  mcpAvailableSectionTitle: 'å©ç¨å¯è½',
  mcpUnavailableSectionTitle: 'å©ç¨ä¸å¯',
  mcpDetectedSectionTitle: 'ãã­ãã¤ãã¼è¨­å®ã§æ¤åº',
  mcpDetectedSectionTitleForAgent: ({ agentName }: { agentName: string }) => `${agentName} ã®è¨­å®ã§æ¤åº`,
  mcpDetectedEmptyTitle: 'æ¤åºããã MCP ãµã¼ãã¼ã¯ããã¾ãã',
  mcpDetectedEmptySubtitle: 'æ´æ°ãã¦ããã®ãã·ã³ä¸ã®ãã­ãã¤ãã¼è¨­å®ãã¡ã¤ã«ãã¹ã­ã£ã³ãã¦ãã ããã',
  mcpDetectedUnsupportedTitle: 'æ¤åºããã MCP ãµã¼ãã¼ã¯å©ç¨ã§ãã¾ãã',
  mcpDetectedUnsupportedSubtitle: 'ãã®ãã·ã³ã§ Happier ãæ´æ°ãã¦ããã­ãã¤ãã¼è¨­å®ã®ã¹ã­ã£ã³ãæå¹ã«ãã¦ãã ããã',
  mcpHappierSectionTitle: 'Happier MCP ãµã¼ãã¼',
  mcpHappierEmptyTitle: 'Happier ã« MCP ãµã¼ãã¼ãå®ç¾©ããã¦ãã¾ãã',
  mcpHappierEmptySubtitle: 'è¨­å®ã§ MCP ãµã¼ãã¼ãå®ç¾©ãã¦ã»ãã·ã§ã³ã§å©ç¨ã§ãã¾ãã',
  mcpReasonActiveByDefault: 'æ¢å®ã§å«ã¾ãã',
  mcpReasonForcedIncluded: 'è¨­å®ã«ããå¿é ',
  mcpReasonForcedExcluded: 'è¨­å®ã«ããé¤å¤',
  mcpReasonManagedDisabled: 'ç®¡çå¯¾è±¡ã®MCPãµã¼ãã¼ã¯ç¡å¹ã§ã',
  mcpReasonBindingDisabled: 'ãµã¼ãã¼ãã¤ã³ãã£ã³ã°ã«ããç¡å¹',
  mcpReasonAvailablePortable: 'ãã®ã»ãã·ã§ã³ã§å©ç¨å¯è½',
  mcpReasonNotPortable: 'ãã®ã»ãã·ã§ã³ã§ã¯å©ç¨ä¸å¯',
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
    title: 'ã»ãã·ã§ã³ä¸è¦§ã®å¯åº¦',
    subtitle: 'ãµã¤ããã¼ã§ã®ã»ãã·ã§ã³ã®è¡¨ç¤ºæ¹æ³ãé¸æ',
    detailed: 'è©³ç´°',
    detailedDescription: 'ã¢ãã¿ã¼ã¨ã¹ãã¼ã¿ã¹ãå«ãæ¨æºãµã¤ãºã®è¡',
    cozy: 'ä¸­é',
    cozyDescription: 'ã¢ãã¿ã¼ä»ãã®å°ããã®è¡',
    narrow: 'ç­ã',
    narrowDescription: 'ãã¤ã¯ã­ã¢ãã¿ã¼ä»ãã®ç´°ãè¡',
  },
} as const;

const jaAcpCatalogSettingsExtension = {
    acpCatalog: 'ACP ããã¯ã¨ã³ã',
    acpCatalogSubtitle: 'çµã¿è¾¼ã¿ã¨ã«ã¹ã¿ã ã® ACP ããã¯ã¨ã³ããç®¡ç',
    acpCatalogBuiltIn: 'çµã¿è¾¼ã¿ ACP',
    acpCatalogBuiltInFooter:
        'çµã¿è¾¼ã¿ã®æ±ç¨ ACP ã¨ã¼ã¸ã§ã³ãã¯å±æã«ã¿ã­ã°ã§å®ç¾©ãããå±æ ACP ã©ã³ã¿ã¤ã ã§å®è¡ããã¾ãã',
    acpCatalogBackends: 'ã«ã¹ã¿ã ããã¯ã¨ã³ã',
    acpCatalogBackendsFooter:
        'åã«ã¹ã¿ã ããã¯ã¨ã³ãã¯ãç¬èªã®èµ·åæ¹æ³ã»æ¢å®å¤ã»èªè¨¼è¨­å®ãæã¤ãé¸æå¯è½ãª ACP äºæ CLI å®ç¾©ã§ãã',
    acpCatalogBackendsEmptyTitle: 'ã«ã¹ã¿ã  ACP ããã¯ã¨ã³ãã¯ããã¾ãã',
    acpCatalogBackendsEmptySubtitle: 'ããã¯ã¨ã³ããè¿½å ãã¦ãé¸æå¯è½ãªã«ã¹ã¿ã  ACP ããã¯ã¨ã³ããä½æãã¾ãã',
    acpCatalogAddBackend: 'ACP ããã¯ã¨ã³ããè¿½å ',
    acpCatalogAddBackendSubtitle: 'ã«ã¹ã¿ã  ACP ããã¯ã¨ã³ããä½æ',
    acpCatalogBackendEditorTitle: 'ACP ããã¯ã¨ã³ã',
    acpCatalogBasics: 'åºæ¬',
    acpCatalogLauncher: 'èµ·åæ¹æ³',
    acpCatalogEnv: 'ç°å¢',
    acpCatalogAddEnv: 'ç°å¢å¤æ°ãè¿½å ',
    acpCatalogAddEnvSubtitle: 'ãªãã©ã«å¤ãä¿å­ããããä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããç´ä»ãã¾ã',
    acpCatalogEnvEmptyTitle: 'ç°å¢å¤æ°ã¯ããã¾ãã',
    acpCatalogEnvEmptySubtitle: 'ãã®ããã¯ã¨ã³ãã®èµ·åæå¤æ°ãè¿½å ãã¾ãã',
    acpCatalogAuth: 'èªè¨¼',
    acpCatalogAuthSupport: 'èªè¨¼ãµãã¼ã',
    acpCatalogAuthParser: 'ç¶æãã¼ãµã¼',
    acpCatalogCapabilities: 'æ©è½',
    acpCatalogTransportProfile: 'è»¢éãã­ãã¡ã¤ã«',
    acpCatalogSupportsLoadSession: 'ã»ãã·ã§ã³ã®åéããµãã¼ã',
    acpCatalogSupportsModes: 'ã¢ã¼ãããµãã¼ã',
    acpCatalogSupportsModels: 'ã¢ãã«ããµãã¼ã',
    acpCatalogSupportsConfigOptions: 'è¨­å®ãªãã·ã§ã³ããµãã¼ã',
    acpCatalogPromptImageSupport: 'ãã­ã³ããç»åãµãã¼ã',
    acpCatalogFieldId: 'ID',
    acpCatalogFieldName: 'åå',
    acpCatalogFieldTitle: 'ã¿ã¤ãã«',
    acpCatalogFieldDescription: 'èª¬æ',
    acpCatalogFieldCommand: 'ã³ãã³ã',
    acpCatalogFieldArgs: 'å¼æ°ï¼1 è¡ã« 1 ã¤ï¼',
    acpCatalogMachineLoginKey: 'ãã·ã³ã®ã­ã°ã¤ã³ã­ã¼',
    acpCatalogDocsUrl: 'ãã­ã¥ã¡ã³ã URL',
    acpCatalogLoginCommand: 'ã­ã°ã¤ã³ã³ãã³ã',
    acpCatalogLoginArgs: 'ã­ã°ã¤ã³å¼æ°ï¼1 è¡ã« 1 ã¤ï¼',
    acpCatalogStatusCommand: 'ç¶æã³ãã³ãã®ãã¼ã¯ã³ï¼1 è¡ã« 1 ã¤ï¼',
    acpCatalogDefaultMode: 'æ¢å®ã¢ã¼ã',
    acpCatalogDefaultModel: 'æ¢å®ã¢ãã«',
    acpCatalogDeleteBackendTitle: 'ACP ããã¯ã¨ã³ããåé¤ãã¾ããï¼',
    acpCatalogDeleteBackendConfirm: ({ name }: { name: string }) => `ã${name}ããåé¤ãã¾ããï¼`,
    acpCatalogValidationFailed: 'ACP ã«ã¿ã­ã°è¨­å®ãç¡å¹ã§ãã',
} as const;

const acpCatalogTranslationExtension = {
  settings: jaAcpCatalogSettingsExtension,
  newSession: {},
} as const;

const memoryEmbeddingsTranslationExtension = {
  status: {
    embeddingsTitle: 'åãè¾¼ã¿ã©ã³ã¿ã¤ã ',
    embeddingsProviderTitle: 'åãè¾¼ã¿ãã­ãã¤ã',
    embeddingsModelTitle: 'åãè¾¼ã¿ã¢ãã«',
    embeddingsDisabled: 'åãè¾¼ã¿ã¯ç¡å¹ã§ã',
    embeddingsReady: 'åãè¾¼ã¿ã¯æºåå®äºã§ã',
    embeddingsDownloading: 'åãè¾¼ã¿ã¢ãã«ããã¦ã³ã­ã¼ãä¸­ã§ã',
    embeddingsFallback: 'åãè¾¼ã¿ãå©ç¨ã§ããªãããããã­ã¹ãã®ã¿ã®ãã©ã¼ã«ããã¯ãä½¿ç¨ãã¦ãã¾ã',
    embeddingsUnavailable: 'åãè¾¼ã¿ã¯å©ç¨ã§ãã¾ãã',
    embeddingsError: 'åãè¾¼ã¿ã®åæåã«å¤±æãã¾ãã',
    embeddingsProviderLocal: 'ã­ã¼ã«ã«ã¢ãã«',
    embeddingsProviderOpenAiCompatible: 'OpenAI äºæã¨ã³ããã¤ã³ã',
  },
  embeddings: {
    groupTitle: 'åãè¾¼ã¿',
    groupFooter:
      'ä»»æ: ã­ã¼ã«ã«ã¢ãã«ã¾ãã¯ç¬èªã® OpenAI äºæã¨ã³ããã¤ã³ãã§ãã£ã¼ãæ¤ç´¢ã®ã©ã³ã­ã³ã°ç²¾åº¦ãåä¸ã§ãã¾ãã',
    mode: {
      title: 'åãè¾¼ã¿ã¢ã¼ã',
      options: {
        disabledTitle: 'ãªã',
        disabledSubtitle: 'ãã£ã¼ãæ¤ç´¢ã§ã¯ãã­ã¹ãã®ã¿ã®ã©ã³ã­ã³ã°ãä½¿ç¨',
        balancedTitle: 'ãã©ã³ã¹',
        balancedSubtitle: 'é«éã§æ¤è¨¼æ¸ã¿ã®ã­ã¼ã«ã«ããªã»ãã',
        longContextTitle: 'é·æã³ã³ãã­ã¹ã',
        longContextSubtitle: 'ããå¤§ããªä¼è©±ãã£ã³ã¯ã«é©ãã¦ãã¾ã',
        qualityTitle: 'åè³ª',
        qualitySubtitle: 'è©ä¾¡åãã®é«ã³ã¹ããªã­ã¼ã«ã«ããªã»ãã',
        customTitle: 'ã«ã¹ã¿ã ',
        customSubtitle: 'ç¬èªã®ãã­ãã¤ãã¨ã¢ãã«ãé¸æ',
      },
    },
    provider: {
      title: 'ãã­ãã¤ã',
      options: {
        localTitle: 'ã­ã¼ã«ã«ã¢ãã«',
        localSubtitle: 'Happier ã«ãã£ã¦ç®¡çãããååä½¿ç¨æã«ãã¦ã³ã­ã¼ãããã¾ã',
        openAiCompatibleTitle: 'OpenAI äºæã¨ã³ããã¤ã³ã',
        openAiCompatibleSubtitle: 'ç¬èªã®åãè¾¼ã¿ãµã¼ãã¼ã¨ API ã­ã¼ãä½¿ç¨ãã¾ã',
      },
    },
    notSet: 'æªè¨­å®',
    secretSet: 'è¨­å®æ¸ã¿',
    secretNotSet: 'æªè¨­å®',
    queryPrefixTitle: 'ã¯ã¨ãªæ¥é ­è¾',
    queryPrefixPromptBody: 'åãè¾¼ã¿åã«ã¦ã¼ã¶ã¼æ¤ç´¢ã¯ã¨ãªã¸ä»ä¸ããä»»æã®æ¥é ­è¾ã§ãã',
    documentPrefixTitle: 'ãã­ã¥ã¡ã³ãæ¥é ­è¾',
    documentPrefixPromptBody: 'åãè¾¼ã¿åã«ã¤ã³ããã¯ã¹åæ¸ã¿ã¡ã¢ãªãã£ã³ã¯ã¸ä»ä¸ããä»»æã®æ¥é ­è¾ã§ãã',
    openAi: {
      baseUrlTitle: 'ãã¼ã¹ URL',
      baseUrlPromptBody: 'OpenAI äºæã®åãè¾¼ã¿ã¨ã³ããã¤ã³ãã®ãã¼ã¹ URL ãå¥åãã¦ãã ããã',
      modelTitle: 'ãªã¢ã¼ãã¢ãã«',
      modelPromptBody: 'ãªã¢ã¼ãã¨ã³ããã¤ã³ãã¸è¦æ±ããåãè¾¼ã¿ã¢ãã« ID ãå¥åãã¦ãã ããã',
      apiKeyTitle: 'API ã­ã¼',
      apiKeyPromptBody: 'ãªã¢ã¼ãåãè¾¼ã¿ã¨ã³ããã¤ã³ãã§ä½¿ã API ã­ã¼ãå¥åãã¦ãã ããã',
      dimensionsTitle: 'æ¬¡å',
      dimensionsPromptBody: 'å¯¾å¿ã¨ã³ããã¤ã³ãåãã®åºåæ¬¡åã®ä»»æä¸æ¸ãã§ãã',
    },
    advanced: {
      ftsWeightTitle: 'ãã­ã¹ãã©ã³ã­ã³ã°ã®éã¿',
      ftsWeightPromptBody: 'çµæãçµ±åããéã® SQLite å¨æã©ã³ã­ã³ã°ã®ç¸å¯¾çãªéã¿ã§ãã',
      embeddingWeightTitle: 'åãè¾¼ã¿ã©ã³ã­ã³ã°ã®éã¿',
      embeddingWeightPromptBody: 'çµæãçµ±åããéã®åãè¾¼ã¿é¡ä¼¼åº¦ã®ç¸å¯¾çãªéã¿ã§ãã',
    },
  },
} as const;

const promptLibraryUxRefinementTranslationExtension = {
  ja: {
    promptsSubtitle: 'åå©ç¨ã§ãããã­ã³ããææ¸',
    skillsSubtitle: 'åå©ç¨ã§ããã¹ã­ã«ãã³ãã«',
    addPrompt: 'æ°ãããã­ã³ãããè¿½å ',
    addPromptSubtitle: 'æ°ãããã­ã³ããææ¸ãä½æ',
    addSkill: 'æ°ããã¹ã­ã«ãè¿½å ',
    addSkillSubtitle: 'æ°ããã¹ã­ã«ãã³ãã«ãä½æ',
    newTemplateSubtitle: 'åå©ç¨ã§ããã¹ã©ãã·ã¥ãã³ãã¬ã¼ããä½æ',
    noPrompts: 'ãã­ã³ããã¯ã¾ã ããã¾ãã',
    noPromptsSubtitle: 'ãã³ãã¬ã¼ããã·ã¹ãã ãã­ã³ããè¿½å ãå§ããã«ã¯ãã¾ããã­ã³ãããä½æãã¦ãã ããã',
    noSkills: 'ã¹ã­ã«ã¯ã¾ã ããã¾ãã',
    noSkillsSubtitle: 'SKILL.md ã®æç¤ºãåå©ç¨ããã«ã¯ãã¹ã­ã«ãã³ãã«ãä½æãã¦ãã ããã',
    imported: 'ã¤ã³ãã¼ãæ¸ã¿',
    builtIn: 'çµã¿è¾¼ã¿',
    general: 'ä¸è¬',
    promptNameLabel: 'ãã­ã³ããå',
    promptContent: 'ãã­ã³ããåå®¹',
    skillNameLabel: 'ã¹ã­ã«å',
    skillContent: 'SKILL.md ã®åå®¹',
    supportingFiles: 'è£å©ãã¡ã¤ã«',
    supportingFilesEmptyTitle: 'è£å©ãã¡ã¤ã«ã¯ã¾ã ããã¾ãã',
    supportingFilesEmptySubtitle: 'ãã®ã¹ã­ã«ã¨ä¸ç·ã«æ¸ãåºãåå©ç¨ãã¡ã¤ã«ãè¿½å ãã¾ãã',
    supportingFilesSaveFirstTitle: 'åã«ãã®ã¹ã­ã«ãä¿å­ãã¦ãã ãã',
    supportingFilesSaveFirstSubtitle: 'è£å©ãã¡ã¤ã«ãè¿½å ããåã«ã¹ã­ã«ãä½æãã¦ãã ããã',
    addSupportingFile: 'è£å©ãã¡ã¤ã«ãè¿½å ',
    addSupportingFileSubtitle: 'ãã®ã¹ã­ã«ãã³ãã«ã«å¥ã®ãã¡ã¤ã«ãä½æ',
    editSupportingFile: 'è£å©ãã¡ã¤ã«ãç·¨é',
    newSupportingFile: 'æ°ããè£å©ãã¡ã¤ã«',
    supportingFilePathLabel: 'ãã¡ã¤ã«ãã¹',
    supportingFilePathPlaceholder: 'templates/review.md',
    supportingFileContent: 'ãã¡ã¤ã«åå®¹',
    supportingFileTextSubtitle: 'ãã­ã¹ããã¡ã¤ã«',
    supportingFileBinarySubtitle: 'ãã¤ããªãã¡ã¤ã« Â· æ¸ãåºãå°ç¨',
    deleteSupportingFileTitle: 'è£å©ãã¡ã¤ã«ãåé¤ãã¾ããï¼',
    deleteSupportingFileConfirm: 'ãã®ãã¡ã¤ã«ãã¹ã­ã«ãã³ãã«ããåé¤ãã¾ãã',
    linkedAssetsCount: ({ count }: { count: number }) => `${count} ä»¶ã®ã¨ã¯ã¹ãã¼ã`,
    manageExternalAssets: 'å¤é¨ã¢ã»ãããç®¡ç',
    deleteLibraryItemTitle: 'ã©ã¤ãã©ãªé ç®ãåé¤ãã¾ããï¼',
    deleteLibraryItemBody: 'ããã«ãããã©ã¤ãã©ãªããé ç®ãåé¤ããããããåç§ãããã³ãã¬ã¼ããã·ã¹ãã ãã­ã³ããè¿½å ãè§£é¤ããã¾ãã',
    folders: 'ãã©ã«ãã¼',
    foldersSubtitle: 'ãã­ã³ããã¨ã¹ã­ã«ãååä»ããã©ã«ãã¼ã§æ´çãã¾ã',
    addFolder: 'ãã©ã«ãã¼ãè¿½å ',
    addFolderSubtitle: 'ã©ã¤ãã©ãªé ç®ç¨ã®åå©ç¨ãã©ã«ãã¼ãä½æãã¾ã',
    foldersEmptyTitle: 'ãã©ã«ãã¼ã¯ã¾ã ããã¾ãã',
    foldersEmptySubtitle: 'ãã­ã³ããã¨ã¹ã­ã«ãæ´çããã«ã¯ãã©ã«ãã¼ãä½æãã¦ãã ããã',
    renameFolder: 'ãã©ã«ãã¼åãå¤æ´',
    deleteFolderTitle: 'ãã©ã«ãã¼ãåé¤ãã¾ããï¼',
    deleteFolderBody: 'ãã®ãã©ã«ãã¼ãä½¿ã£ã¦ãããã­ã³ããã¨ã¹ã­ã«ãããã©ã«ãã¼å²ãå½ã¦ãå¤ãã¾ãã',
    folderUsageCount: ({ count }: { count: number }) => `${count} ä»¶ã®é ç®`,
    folderLabel: 'ãã©ã«ãã¼',
    folderPlaceholder: 'ãã©ã«ãã¼å',
    tagsLabel: 'ã¿ã°',
    tagsPlaceholder: 'tag-ichi, tag-ni',
    addToStackSubtitle: 'ããã«è¿½å ãããã­ã³ããã¾ãã¯ã¹ã­ã«ãé¸æ',
    externalAssetsImportAction: 'ã¤ã³ãã¼ã',
    externalAssetsLinkedTo: ({ title }: { title: string }) => `${title} ã«ãªã³ã¯æ¸ã¿`,
    externalAssetsExportTarget: 'ä¿å­å',
    externalAssetsInstallMethod: 'ã¤ã³ã¹ãã¼ã«æ¹æ³',
    externalAssetsInstallMethodCopy: 'ãã¡ã¤ã«ãã³ãã¼',
    externalAssetsInstallMethodCopySubtitle: 'é¸æããä¿å­åã«ç¬ç«ããã³ãã¼ãæ¸ãè¾¼ã¿ã¾ã',
    externalAssetsInstallMethodSymlink: 'ã·ã³ããªãã¯ãªã³ã¯ï¼æ¨å¥¨ï¼',
    externalAssetsInstallMethodSymlinkSubtitle: 'æ´æ°ããããããã«ä¿å­åã Happier ç®¡çã®ã³ãã¼ã¸ãªã³ã¯ãã¾ã',
    registriesAddGitSourceSubtitle: 'Git ãªãã¸ããªã¾ãã¯ã­ã¼ã«ã«ãã§ãã¯ã¢ã¦ããã¬ã¸ã¹ããªã½ã¼ã¹ã¨ãã¦è¿½å ',
    registriesSourceTitleLabel: 'ã½ã¼ã¹å',
    registriesSourceUrlLabel: 'ãªãã¸ããª URL ã¾ãã¯ã­ã¼ã«ã«ãã¹',
    registriesSearchLabel: 'ã¬ã¸ã¹ããªãæ¤ç´¢',
    registriesSearchPlaceholder: 'ã¹ã­ã«ãæ¤ç´¢ (ä¾: design)',
    registriesItemSource: 'ã½ã¼ã¹ãªãã¸ããª',
    registriesItemPath: 'ã¬ã¸ã¹ããªãã¹',
    registriesItemFiles: 'è£å©ãã¡ã¤ã«',
    registriesItemPreview: 'SKILL.md ãã¬ãã¥ã¼',
    registriesItemPreviewUnavailable: 'ãã®ã¬ã¸ã¹ããªã¢ã¤ãã ã§ã¯ SKILL.md ã®ãã¬ãã¥ã¼ãå©ç¨ã§ãã¾ããã',
    registriesItemImportSubtitle: 'ãã®ã¹ã­ã«ãã³ãã«ã Happier ã©ã¤ãã©ãªã«åãè¾¼ã',
    registriesItemInstallAction: 'ãã·ã³ã«ã¤ã³ã¹ãã¼ã«',
    registriesItemInstallConfirmTitle: 'ã¬ã¸ã¹ããªã¢ã¤ãã ãã¤ã³ã¹ãã¼ã«ãã¾ããï¼',
    registriesItemInstallConfirmBody: 'ãã®ã¹ã­ã«ãã©ã¤ãã©ãªã«åãè¾¼ã¿ãé¸æãããã·ã³ã®ä¿å­åã¸ã¤ã³ã¹ãã¼ã«ãã¾ãã',
    templateTargetPromptLabel: 'ãã­ã³ãã',
    templateTargetPromptPlaceholder: 'ãã­ã³ãããé¸æ',
    editSelectedPrompt: 'é¸æãããã­ã³ãããç·¨é',
    editSelectedPromptDisabled: 'åã«ãã­ã³ãããé¸æãã¦ãã ãã',
    templateNameLabel: 'ãã³ãã¬ã¼ãå',
    templateTokenLabel: 'ã¹ã©ãã·ã¥ã³ãã³ã',
    templatesEmptyTitle: 'ãã³ãã¬ã¼ãã¯ã¾ã ããã¾ãã',
    templatesEmptySubtitle: 'ãã­ã³ãããç´ æ©ãæ¿å¥ããã«ã¯ãã¹ã©ãã·ã¥ãã³ãã¬ã¼ããä½æãã¦ãã ããã',
    librarySearchPlaceholder: 'ã©ã¤ãã©ãªãæ¤ç´¢',
  },
} as const;

const sessionHandoffTranslationExtensions = {
  ja: {
    transferSessionData: {
      title: "ã»ãã·ã§ã³ãã¼ã¿ãè»¢é",
      subtitle: "ãã®ã»ãã·ã§ã³ã®ä¼è©±å±¥æ­´ãå¥ã®ãã·ã³ã«ã³ãã¼ãã¾ãããã§ã«ããå ´åã¯ãªãã«ãã¦ãã ããã",
      checking: "ä¸¡æ¹ã®ãã·ã³ã§å¯¾å¿ç¶æ³ãç¢ºèªä¸­â¦",
      agentRequiresTransfer: "ãã®ã¨ã¼ã¸ã§ã³ãã§ã¯ããã·ã³éã§ã»ãã·ã§ã³ãã¼ã¿ãè»¢éããå¿è¦ãããã¾ãã",
      updateRequired: "ãªãã«ããã«ã¯ä¸¡æ¹ã®ãã·ã³ã®Happierãæ´æ°ãã¦ãã ããã",
      sessionMissing: "è»¢éåã®ãã·ã³ã«ãã®ã»ãã·ã§ã³ã®ä¼è©±å±¥æ­´ãããã¾ããããã»ãã·ã§ã³ãã¼ã¿ãè»¢éãããªã³ã«ãã¦åè©¦è¡ãã¦ãã ããã",
      workspaceRequiresTransfer: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã¡ã¤ã«ãã³ãã¼ã¾ãã¯åæããã«ã¯ãã»ãã·ã§ã³ãã¼ã¿ãè»¢éãããªã³ã«ãã¦ãã ããã",
    },
    activeWarning: {
      title: 'ãã®ã»ãã·ã§ã³ã¯ãã®ãã·ã³ã§ã¾ã å®è¡ä¸­ã§ã',
      message: 'ãã³ããªããéå§ããã¨ãé¸æãããã·ã³ã¸è»¢éããåã«ãã®ãã·ã³ä¸ã®ã»ãã·ã§ã³ãåæ­¢ãã¾ãã',
      confirm: 'ããã§åæ­¢ãã¦ãã³ããªã',
    },
    progress: {
      title: 'ã»ãã·ã§ã³ãå¼ãç¶ãä¸­',
      message: 'å¯¾è±¡ã®ãã·ã³ãæºåããã»ãã·ã§ã³ã®ç¶æãç§»åãã¦ãã¾ãã',
      planned: 'è¨ç»æ¸ã¿',
      transferred: 'è»¢éæ¸ã¿',
      remaining: 'æ®ã',
      timeline: {
        scanSource: 'ã½ã¼ã¹ãã¹ã­ã£ã³',
        plan: 'å¤æ´ãè¨ç»',
        transferBlobs: 'ãã¡ã¤ã«ãè»¢é',
        stageTarget: 'ã¿ã¼ã²ãããæºå',
        apply: 'å¤æ´ãé©ç¨',
        importSession: 'ã»ãã·ã§ã³ãã¤ã³ãã¼ã',
        finalize: 'å®äº',
      },
    },
    failure: {
      title: 'ã»ãã·ã§ã³ã®å¼ãç¶ãã«å¤±æãã¾ãã',
      message: 'å¼ãç¶ããå®äºã§ãã¾ããã§ãããããä¸åº¦è»¢éãè©¦ãã¾ãã',
    },
    recovery: {
      title: 'ãã³ããªãå®äºåã«ãã®ãã·ã³ã§ã»ãã·ã§ã³ãåæ­¢ããã¾ãã',
      messageAfterSourceStop:
        'Happier ã¯ãã®ãã·ã³ä¸ã®ã»ãã·ã§ã³ããã§ã«åæ­¢ãã¾ããããè»¢éåãã·ã³ã§ã®èµ·åãå®äºã§ãã¾ããã§ãããããã§åèµ·åããããè»¢éåãã·ã³ã®å¾©æ§ä¸­ã¯åæ­¢ããã¾ã¾ã«ãã¦ãã ããã',
      restartOnSource: 'åã®ç°å¢ã§åé',
      keepStopped: 'åæ­¢ããã¾ã¾ã«ãã',
    },
  },
} as const;

const settingsSessionHandoffTranslationExtensions = {
  ja: {
    title: 'ã»ãã·ã§ã³ã®å¼ãç¶ã',
    groupTitle: 'ã»ãã·ã§ã³ã®å¼ãç¶ã',
    groupFooter: 'ã»ãã·ã§ã³ãå¥ã®ãã·ã³ã¸ç§»ãã¨ãã®æ¢å®å¤ãé¸ã³ã¾ãã',
    entrySubtitle: 'å¼ãç¶ãã®æ¢å®å¤ãéã',
    workspaceTransfer: {
      groupTitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹è»¢é',
      groupFooter: 'å¼ãç¶ãæã«ã¯ã¼ã¯ã¹ãã¼ã¹ãã³ãã¼ããããç«¶åãã©ãæ±ãããæ¢å®ã§æ±ºãã¾ãã',
      title: 'ã¯ã¼ã¯ã¹ãã¼ã¹ãè»¢é',
      enabledSubtitle: 'æ¢å®ã§ã¯ã¼ã¯ã¹ãã¼ã¹ãå¯¾è±¡ãã·ã³ã¸ã³ãã¼ãã¾ãã',
      disabledSubtitle: 'æ¢å®ã§å¯¾è±¡å´ã®ã¯ã¼ã¯ã¹ãã¼ã¹ãå¤æ´ãã¾ããã',
      strategy: {
        title: 'ã¯ã¼ã¯ã¹ãã¼ã¹è»¢éæ¹å¼',
        subtitle: 'å®å¨ãªã¹ãããã·ã§ãããè»¢éããããå¤æ´ã ããåæããããé¸ã³ã¾ãã',
        transferSnapshotTitle: 'ã¹ãããã·ã§ãããè»¢é',
        transferSnapshotSubtitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹å¨ä½ã®ã¹ãããã·ã§ãããã¨ã¯ã¹ãã¼ããã¦è»¢éãã¾ãã',
        syncChangesTitle: 'å¤æ´ãåæ',
        syncChangesSubtitle: 'åã¨åã®ã¯ã¼ã¯ã¹ãã¼ã¹ãæ¯è¼ããå¿è¦ãªçæ¹åã®å¤æ´ã ããé©ç¨ãã¾ãã',
      },
    },
    conflictPolicy: {
      title: 'ã¯ã¼ã¯ã¹ãã¼ã¹ç«¶åããªã·ã¼',
      subtitle: 'å¯¾è±¡ãã¹ãæ¢ã«å­å¨ããå ´åã®åä½ãé¸ã³ã¾ãã',
      createSiblingCopyTitle: 'é£æ¥ã³ãã¼ãä½æ',
      createSiblingCopySubtitle: 'æ¢å­ã®å¯¾è±¡ãã¹ãä¿æããå¼ãç¶ãç¨ã«é£æ¥ã³ãã¼ãä½æãã¾ãã',
      replaceExistingTitle: 'æ¢å­ãã¹ãç½®ãæã',
      replaceExistingSubtitle: 'ç¢ºèªå¾ã«æ¢å­ã®å¯¾è±¡ãã¹ãç½®ãæãã¾ãã',
    },
    includeIgnoredMode: {
      title: 'ç¡è¦ããããã¡ã¤ã«',
      subtitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹è»¢éæã« git ignore ã®ãã¡ã¤ã«ãã©ãæ±ãããé¸ã³ã¾ãã',
      excludeTitle: 'ç¡è¦ããããã¡ã¤ã«ãé¤å¤',
      excludeSubtitle: 'æ¢å®ã§ç¡è¦ããããã¡ã¤ã«ãã¹ã­ãããã¾ãã',
      includeSelectedTitle: 'é¸æããç¡è¦ãã¡ã¤ã«ãå«ãã',
      includeSelectedSubtitle: 'è¨­å®ãã glob ã«ä¸è´ããç¡è¦ãã¹ã ããã³ãã¼ãã¾ãã',
      globsTitle: 'ç¡è¦ãã¡ã¤ã«ã® include glob',
      globsPlaceholder: 'dist/**, .env.local',
    },
    directTargetMode: {
      title: 'ãã¤ã¬ã¯ãã»ãã·ã§ã³ã®ç§»è¡åã¢ã¼ã',
      subtitle: 'ãã¤ã¬ã¯ãã»ãã·ã§ã³ãå¼ãç¶ãã¨ãã®åä½ãé¸ã³ã¾ãã',
      groupTitle: 'ãã¤ã¬ã¯ãã»ãã·ã§ã³ã®å¼ãç¶ã',
      groupFooter: 'åã®ã»ãã·ã§ã³ãç¾å¨ãã¤ã¬ã¯ãã®ã¨ãã ãé©ç¨ããã¾ãã',
      keepDirectTitle: 'ãã¤ã¬ã¯ãã®ã¾ã¾',
      keepDirectSubtitle: 'ãã­ãã¤ãã¼ãå¯¾å¿ãã¦ããã°ãç§»è¡åããã¤ã¬ã¯ãã»ãã·ã§ã³ã¨ãã¦åéãã¾ãã',
      convertToPersistedTitle: 'Happier ã«å¤æ',
      convertToPersistedSubtitle: 'ãã©ã³ã¹ã¯ãªãããåãè¾¼ã¿ãHappier ã»ãã·ã§ã³ã¨ãã¦ç¶ãã¾ãã',
    },
  },
} as const;

export const ja: TranslationStructure = {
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
            composerAbortConfirm: 'ä¸­æ­ãç¢ºèª',
            composerFocus: 'ã³ã³ãã¼ã¶ã¼ã«ãã©ã¼ã«ã¹',
            composerSendImmediate: 'å¥ã®æ¹æ³ã§éä¿¡ï¼ã­ã¥ã¼ / æ¹åä¿®æ­£ï¼',
            composerSendInterrupt: 'ä¸­æ­ãã¦éä¿¡',
            composerSendAlternateAfterSend: "éä¿¡ãã¦æ¬¡ãéå§ / éã",
            composerSendPending: 'ä¿çã­ã¥ã¼ã«éä¿¡',
            commandPaletteOpen: 'ã³ãã³ããã¬ãããéã',
            modeCycle: 'ã¢ã¼ããåãæ¿ã',
            shortcutsHelpOpen: 'ã·ã§ã¼ãã«ãããã«ããéã',
            sessionNew: 'æ°ããã»ãã·ã§ã³ãä½æ',
            sessionMruNext: 'æ¬¡ã®æè¿ä½¿ã£ãã»ãã·ã§ã³',
            sessionMruPrevious: 'åã®æè¿ä½¿ã£ãã»ãã·ã§ã³',
            sessionVisibleNext: 'æ¬¡ã®è¡¨ç¤ºä¸­ã»ãã·ã§ã³',
            sessionVisiblePrevious: 'åã®è¡¨ç¤ºä¸­ã»ãã·ã§ã³',
            sessionsRowMoveUp: 'Move selected row up',
            sessionsRowMoveDown: 'Move selected row down',
            sessionsRowMoveToFolder: 'Move selected row to folder',
            sessionsRowMoveToWorkspaceRoot: 'Move selected row to workspace root',
            sessionsSelectionToggleFocused: 'ãã©ã¼ã«ã¹ä¸­ã®ã»ãã·ã§ã³ãé¸æ',
            sessionsSelectionExtendUp: 'ã»ãã·ã§ã³é¸æãä¸ã¸æ¡å¼µ',
            sessionsSelectionExtendDown: 'ã»ãã·ã§ã³é¸æãä¸ã¸æ¡å¼µ',
            sessionsSelectionSelectAll: 'è¡¨ç¤ºä¸­ã®ãã¹ã¦ã®ã»ãã·ã§ã³ãé¸æ',
            sessionsSelectionClear: 'ã»ãã·ã§ã³é¸æãè§£é¤',
            settingsOpen: 'è¨­å®ãéã',
            transcriptScrollBottom: 'ãã©ã³ã¹ã¯ãªããã®æ«å°¾ã¸ç§»å',
            transcriptScrollPageDown: 'ãã©ã³ã¹ã¯ãªããã1ãã¼ã¸ä¸ã¸',
            transcriptScrollPageUp: 'ãã©ã³ã¹ã¯ãªããã1ãã¼ã¸ä¸ã¸',
            transcriptScrollTop: 'ãã©ã³ã¹ã¯ãªããã®åé ­ã¸ç§»å',
        },
    },

  tabs: {
    // Tab navigation labels
    inbox: "åä¿¡ç®±",
    friends: "åé",
    sessions: "ã»ãã·ã§ã³",
    settings: "è¨­å®",
  },

  transcript: {

    quote: {

      action: 'å¼ç¨',

      actionA11y: 'é¸æãããã­ã¹ããã¡ãã»ã¼ã¸ã«å¼ç¨',

    },

    selection: {

      enterA11y: 'é¸æã¢ã¼ãã«å¥ã',

      exitA11y: 'é¸æã¢ã¼ããçµäº',

      rowA11y: ({ role, preview }: { role: string; preview: string }) => `${role}: ${preview}`,

      selectedCount: ({ count }: { count: number }) => count === 1 ? '1ä»¶ã®ã¡ãã»ã¼ã¸ãé¸æä¸­' : `${count}ä»¶ã®ã¡ãã»ã¼ã¸ãé¸æä¸­`,

      selectAll: 'ãã¹ã¦é¸æ',

      deselectAll: 'é¸æãè§£é¤',

      cancel: 'ã­ã£ã³ã»ã«',

      copy: 'ã³ãã¼',

      copyA11y: ({ count }: { count: number }) => count === 1 ? '1ä»¶ã®ã¡ãã»ã¼ã¸ãã³ãã¼' : `${count}ä»¶ã®ã¡ãã»ã¼ã¸ãã³ãã¼`,

      send: 'éä¿¡',

      sendA11y: ({ count }: { count: number }) => count === 1 ? '1ä»¶ã®ã¡ãã»ã¼ã¸ãå¥ã®ã»ãã·ã§ã³ã«éä¿¡' : `${count}ä»¶ã®ã¡ãã»ã¼ã¸ãå¥ã®ã»ãã·ã§ã³ã«éä¿¡`,

      copySuccess: 'ã³ãã¼ãã¾ãã',

      copyFailed: 'ã³ãã¼ã«å¤±æãã¾ãã',

      sendTo: {

        modalTitle: 'ã»ãã·ã§ã³ã«éä¿¡',

        modalSubtitle: 'é¸æããã¡ãã»ã¼ã¸ãå¥ã®ã»ãã·ã§ã³ä¸æ¸ãã«è¿½å ',

        newSession: 'æ°è¦ã»ãã·ã§ã³',

        newSessionSubtitle: 'æ°è¦ã»ãã·ã§ã³ã®ä¸æ¸ãã«è¿½å ',

        searchPlaceholder: 'ã»ãã·ã§ã³ãæ¤ç´¢...',

        noResults: 'ä¸è´ããã»ãã·ã§ã³ã¯ããã¾ãã',

        currentExcluded: 'ç¾å¨ã®ã»ãã·ã§ã³ã¯è¡¨ç¤ºããã¾ãã',

        preview: 'ãã¬ãã¥ã¼',

        previewNote: 'ããã¯éä¿¡åã®å¥åæ¬ã«è¡¨ç¤ºããã¾ã',

        addNote: 'ã¡ã¢ãè¿½å ï¼ä»»æï¼',

        addNotePlaceholder: 'åé ­ã«è¿½å ããã¡ã¢ãå¥å...',

        send: 'éä¿¡',

        cancel: 'ã­ã£ã³ã»ã«',

        sendFailed: 'éä¿¡ã«å¤±æãã¾ãã',

        sendSuccessNavigating: 'éä¿¡ãã¾ãã â ã»ãã·ã§ã³ãéãã¦ãã¾ã',

      },

    },

    progress: {

      catchingUp: 'è¿½ãã¤ãã¦ãã¾ãâ¦',

    },

    unsupportedContent: {
      unparsedUserMessage: 'è§£æã§ããªãã¦ã¼ã¶ã¼ã¡ãã»ã¼ã¸',
      unparsedAgentMessage: 'è§£æã§ããªãã¢ã·ã¹ã¿ã³ãã¡ãã»ã¼ã¸',
      unsupportedAgentOutput: 'ãµãã¼ãããã¦ããªãåºå',
      unsupportedTranscriptRecord: 'ãµãã¼ãããã¦ããªãè¨é²',
    },

  },


  inbox: {
    // Inbox screen
    emptyTitle: "ãã¹ã¦å®äºã§ã",
    emptyDescription: "ç¾å¨ãä¿çä¸­ã®ãªã¯ã¨ã¹ããæ´æ°ã¯ããã¾ããã",
    approvals: "æ¿èª",
    permissions: "æ¨©é",
    errors: "ã¨ã©ã¼",
    markAllRead: "ãã¹ã¦æ¢èª­ã«ãã",
    openInbox: "åä¿¡ãã¬ã¤ãéã",
    updates: "ã¢ã¯ãã£ããã£",
    actionOperations: {
      sections: { inProgress: "é²è¡ä¸­", needsAttention: "ç¢ºèªãå¿è¦", recent: "æè¿" },
      clearRecent: "æè¿ã®é ç®ãæ¶å»",
      status: { accepted: "åãä»ãæ¸ã¿", running: "å®è¡ä¸­", succeeded: "å®äº", failed: "å¤±æ", cancelled: "ã­ã£ã³ã»ã«æ¸ã¿", reconnecting: "åæ¥ç¶ä¸­", unavailable: "ç¶æãç¢ºèªã§ãã¾ãã", setupNeedsAttention: "ã»ãã·ã§ã³ã¯ä½æããã¾ãããè¨­å®ãç¢ºèªãã¦ãã ãã" },
      empty: "æéã®ãããã¢ã¯ã·ã§ã³ã¯ããã«è¡¨ç¤ºããã¾ãã",
      openHint: "ã¢ã¯ã·ã§ã³ã®è©³ç´°ãéãã¾ã",
      stop: "åæ­¢",
      dismiss: "éè¡¨ç¤º",
      stopFailed: "ãã®æä½ãåæ­¢ã§ãã¾ããã§ãããã¾ã å®è¡ä¸­ã®å¯è½æ§ãããã¾ãã",
      detail: { status: "ç¶æ", progress: "é²æ", error: "ã¨ã©ã¼", warning: "è­¦å", result: "çµæ", recoveryReference: "å¾©æ§åç§" },
    },
  },

  approvals: {
    title: "æ¿èª",
    untitled: "ç¡é¡ã®æ¿èª",
    details: "è©³ç´°",
    fieldStatus: "ã¹ãã¼ã¿ã¹",
    fieldAction: "ã¢ã¯ã·ã§ã³",
    fieldFailureReason: "å¤±æããçç±",
    approve: "æ¿èª",
    reject: "æå¦",
    loadError: "æ¿èªãèª­ã¿è¾¼ãã¾ããã§ããã",
    decisionError: "æ¿èªãæ´æ°ã§ãã¾ããã§ããã",
    confirmApproveTitle: "æ¿èªãã¾ããï¼",
    confirmApproveBody: "è¦æ±ãããã¢ã¯ã·ã§ã³ãå®è¡ãã¾ãã",
    confirmRejectTitle: "æå¦ãã¾ããï¼",
    confirmRejectBody: "è¦æ±ãæå¦ãã¾ãã",
    status: {
      open: "ä¿çä¸­",
      approved: "æ¿èªæ¸ã¿",
      rejected: "æå¦æ¸ã¿",
      executed: "å®è¡æ¸ã¿",
      failed: "å¤±æ",
      canceled: "ã­ã£ã³ã»ã«",
    },
  },

  promptLibrary: {
    sections: "ã»ã¯ã·ã§ã³",
    library: "ã©ã¤ãã©ãª",
    librarySubtitle: "ãã­ã³ããã¨ã¹ã­ã«ãç®¡ç",
    create: "ä½æ",
    newPrompt: "æ°ãããã­ã³ãã",
    newSkill: "æ°ããã¹ã­ã«",
    prompts: "ãã­ã³ãã",
    skills: "ã¹ã­ã«",
    untitledPrompt: "ç¡é¡ã®ãã­ã³ãã",
    untitledSkill: "ç¡é¡ã®ã¹ã­ã«",
    origin: "ç±æ¥",
    schema: "ã¹ã­ã¼ã",
    editPrompt: "ãã­ã³ãããç·¨é",
    editSkill: "ã¹ã­ã«ãç·¨é",
    titlePlaceholder: "ã¿ã¤ãã«",
	    saveError: "ä¿å­ã§ãã¾ããã§ããã",
	    templates: "ãã³ãã¬ã¼ã",
	    templatesSubtitle: "/ã¹ã©ãã·ã¥ ãã³ãã¬ã¼ããä½æã»ç®¡ç",
	    newTemplate: "æ°ãããã³ãã¬ã¼ã",
	    stacks: "ã¹ã¿ãã¯",
	    stacksSubtitle: "ãã­ã³ããã¨ã¹ã­ã«ãã»ãã·ã§ã³ã¨ãã­ãã£ã¼ã«ã«è¿½å ",
        externalAssets: "å¤é¨ã¢ã»ãã",
        externalAssetsSubtitle: "æ¥ç¶æ¸ã¿ãã·ã³ããã¹ã­ã«ã¨ãã­ã³ããã¢ã»ãããã¤ã³ãã¼ã",
        externalAssetsContext: "æ¤åºã³ã³ãã­ã¹ã",
        externalAssetsMachine: "ãã·ã³",
        externalAssetsScope: "ã¹ã³ã¼ã",
        externalAssetsProjectScope: "ãã­ã¸ã§ã¯ã",
        externalAssetsProjectScopeSubtitle: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã¹åã«ããã¢ã»ãããæ¤åº",
        externalAssetsUserScope: "ã¦ã¼ã¶ã¼",
        externalAssetsUserScopeSubtitle: "ã¦ã¼ã¶ã¼ ã¬ãã«ã®ãã©ã«ãã¼ã«ããã¢ã»ãããæ¤åº",
        externalAssetsProjectDirectory: "ãã­ã¸ã§ã¯ã ãã£ã¬ã¯ããª",
        externalAssetsProjectDirectoryRequired: "ãã­ã¸ã§ã¯ãç¯å²ã®ã¢ã»ãããã¤ã³ãã¼ãã¾ãã¯ã¨ã¯ã¹ãã¼ãããåã«ããã­ã¸ã§ã¯ã ãã£ã¬ã¯ããªãé¸æãã¦ãã ããã",
        externalAssetsRefresh: "å¤é¨ã¢ã»ãããæ´æ°",
        externalAssetsRefreshSubtitle: "é¸æãããã·ã³ã¨ã¹ã³ã¼ãã®ãã­ã³ããã¢ã»ãããæ¤åº",
        externalAssetsTypes: "ã¢ã»ããã®ç¨®é¡",
        externalAssetsNoMachine: "ç¶è¡ããã«ã¯ãã·ã³ãé¸æãã¦ãã ããã",
        externalAssetsNoTypes: "å¤é¨ã¢ã»ããã®ç¨®é¡ãããã¾ãã",
        externalAssetsNoTypesSubtitle: "ãã®ãã·ã³ã¯ã¾ã ãã­ã³ããã¢ã»ãã ã¢ããã¿ã¼ãå¬éãã¦ãã¾ããã",
        externalAssetsNoItems: "å¤é¨ã¢ã»ãããè¦ã¤ããã¾ãã",
        externalAssetsNoItemsSubtitle: "ãã·ã³ãã¹ã³ã¼ããã¾ãã¯ãã£ã¬ã¯ããªãé¸æãã¦ããæ´æ°ãã¦ãã ããã",
        externalAssetsUnsupportedImport: "ããã§ã¯ bundle ãã¼ã¹ã®ãã­ã³ããã¢ã»ããã®ã¿ã¤ã³ãã¼ãã§ãã¾ãã",
        externalAssetsExportTitle: "å¤é¨ã¢ã»ãããã¨ã¯ã¹ãã¼ã",
        externalAssetsExportOptions: "ã¨ã¯ã¹ãã¼ãè¨­å®",
        externalAssetsExportType: "ã¢ã»ããã®ç¨®é¡",
        externalAssetsExportAction: "ã¨ã¯ã¹ãã¼ã",
        externalAssetsExportConfirmTitle: "å¤é¨ã¢ã»ãããã¨ã¯ã¹ãã¼ããã¾ããï¼",
        externalAssetsExportConfirmBody: "é¸æãããã­ã³ããè³ç£ãå¤é¨ã®å ´æã«æ¸ãåºãã¾ãã",
        externalAssetsExportTargetPathPlaceholder: "ä¿å­åãã¹ï¼ä¾: review/code.mdï¼",
        externalAssetsExportTargetNamePlaceholder: "ä¿å­ååï¼ä¾: reviewerï¼",
        externalAssetsDeleteConfirmTitle: "å¤é¨ã¢ã»ãããåé¤ãã¾ããï¼",
        externalAssetsDeleteConfirmBody: "ãªã³ã¯ãããå¤é¨ã¢ã»ããããã£ã¹ã¯ããåé¤ãã¾ãã",
        externalAssetsLinkedTitle: "ãªã³ã¯ãããå¤é¨ã¢ã»ãã",
        registries: "ã¬ã¸ã¹ããª",
        registriesSubtitle: "ã¹ã­ã« ã¬ã¸ã¹ããªãåç§ããbundle ãã©ã¤ãã©ãªã«ã¤ã³ãã¼ã",
        registriesContext: "ã¬ã¸ã¹ããª ã³ã³ãã­ã¹ã",
        registriesNoMachine: "ç¶è¡ããã«ã¯ãã·ã³ãé¸æãã¦ãã ããã",
        registriesRefresh: "ã¬ã¸ã¹ããªãæ´æ°",
        registriesRefreshSubtitle: "é¸æãããã·ã³ã®çµã¿è¾¼ã¿ããã³è¨­å®æ¸ã¿ã¬ã¸ã¹ããª ã½ã¼ã¹ãèª­ã¿è¾¼ã",
        registriesAddGitSource: "Git ã½ã¼ã¹ãè¿½å ",
        registriesAddGitSourceAction: "Git ã½ã¼ã¹ãä¿å­",
        registriesAddGitSourceActionSubtitle: "ãã®ãªãã¸ããªãã¬ã¸ã¹ããª ã½ã¼ã¹ã¨ãã¦ä¿å­",
        registriesAddGitSourceError: "ã¿ã¤ãã«ã¨ãªãã¸ããª URL ã®ä¸¡æ¹ãè¿½å ãã¦ãã ããã",
        registriesSourceTitlePlaceholder: "ã½ã¼ã¹ ã¿ã¤ãã«",
        registriesSourceUrlPlaceholder: "ãªãã¸ããª URL ã¾ãã¯ã­ã¼ã«ã« ãã¹",
        registriesSources: "ã½ã¼ã¹",
        registriesNoSources: "ã¬ã¸ã¹ããª ã½ã¼ã¹ãèª­ã¿è¾¼ã¾ãã¦ãã¾ãã",
        registriesNoSourcesSubtitle: "Git ã½ã¼ã¹ãè¿½å ããããæ´æ°ãã¦çµã¿è¾¼ã¿ã½ã¼ã¹ãèª­ã¿è¾¼ãã§ãã ããã",
        registriesItems: "ã¬ã¸ã¹ããªé ç®",
        registriesNoItems: "ã¬ã¸ã¹ããªé ç®ãããã¾ãã",
        registriesNoItemsSubtitle: "å©ç¨å¯è½ãªã¹ã­ã«ãã¹ã­ã£ã³ããã½ã¼ã¹ãé¸æãã¦ãã ããã",
	    editTemplate: "ãã³ãã¬ã¼ããç·¨é",
    tokenPlaceholder: "ãã¼ã¯ã³ï¼ä¾: /dailyï¼",
    codingStack: "ã³ã¼ãã£ã³ã°ã¹ã¿ãã¯",
    codingStackSubtitle: "ã³ã¼ãã£ã³ã°ã»ãã·ã§ã³ã«é©ç¨",
    voiceStack: "é³å£°ã¹ã¿ãã¯",
    voiceStackSubtitle: "Happier Voice ã«é©ç¨",
    profileStacks: "ãã­ãã£ã¼ã«ã¹ã¿ãã¯",
    profileStacksSubtitle: ({ count }: { count: number }) => `${count}ä»¶ã®ãã­ãã£ã¼ã«`,
    profileStackCount: ({ count }: { count: number }) => `${count}ä»¶`,
    noProfilesTitle: "ãã­ãã£ã¼ã«ãããã¾ãã",
    noProfilesSubtitle: "ãã­ãã£ã¼ã«ã¹ã¿ãã¯ãä½¿ãã«ã¯ãã­ãã£ã¼ã«ãä½æãã¦ãã ããã",
    stackEntries: "ã¹ã¿ãã¯é ç®",
    stackPlacementSkill: "ã¹ã­ã«æç¤º",
    stackPlacementComposer: "ã³ã³ãã¼ã¶ã¼ã«æ¿å¥",
    stackPlacementSystem: "ã·ã¹ãã ã«è¿½å ",
    stackEmptyTitle: "ãã®ã¹ã¿ãã¯ã¯ç©ºã§ã",
    stackEmptySubtitle: "ãã­ã³ãããã¹ã­ã«ãè¿½å ãã¦éå§ãã¾ãã",
    actions: "æä½",
    addToStack: "ã¹ã¿ãã¯ã«è¿½å ",
    stackAlreadyContainsPrompt: "ãã®ã¹ã¿ãã¯ã«ã¯æ¢ã«ãã®é ç®ãããã¾ãã",
    stackPickerNoPrompts: "ãã­ã³ãããããã¾ããã",
    stackPickerNoSkills: "ã¹ã­ã«ãããã¾ããã",
    removeFromStack: "ã¹ã¿ãã¯ããåé¤ãã¾ããï¼",
    removeFromStackConfirm: "ãã®é ç®ãã¹ã¿ãã¯ããåé¤ãã¾ãã",
    deleteTemplate: "ãã³ãã¬ã¼ããåé¤ãã¾ããï¼",
    deleteTemplateConfirm: "ãã³ãã¬ã¼ããåé¤ãã¾ãã",
    templateTokenReserved: "ãã®ãã¼ã¯ã³ã¯äºç´ããã¦ãã¾ãã",
    templateTokenConflictsWithAction: "ãã®ãã¼ã¯ã³ã¯çµã¿è¾¼ã¿ã¢ã¯ã·ã§ã³ã¨ç«¶åãã¾ãã",
    templateTokenDuplicate: "ãã®ãã¼ã¯ã³ã¯æ¢ã«ä½¿ç¨ããã¦ãã¾ãã",
    templateTarget: "å¯¾è±¡ãã­ã³ãã",
    templateBehavior: "åä½",
    templateBehaviorInsert: "æ¿å¥",
    templateBehaviorInsertOnSend: "éä¿¡æã«æ¿å¥",
    templateBehaviorInsertAndSend: "æ¿å¥ãã¦éä¿¡",
    templateAllowArgs: "å¼æ°ãè¨±å¯",
    templateAllowArgsSubtitle: "æå¹ã«ããã¨ããã¼ã¯ã³å¾ã®ãã­ã¹ãã $args ã¨ãã¦æ¸¡ããã¾ãã",
        ...promptLibraryUxRefinementTranslationExtension.ja,
  },

  runs: {
    title: "å®è¡",
    empty: "å®è¡ã¯ã¾ã ããã¾ããã",
    showFinished: "å®äºããå®è¡ãè¡¨ç¤º",
    unknownMachine: "ä¸æãªãã·ã³",
    failedToLoad: "å®è¡ã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ãã",
    noMachinesAvailable: "å©ç¨å¯è½ãªãã·ã³ãããã¾ããã",
    groupLabel: ({ groupId }: { groupId: string }) => `ã°ã«ã¼ã ${groupId}`,
    serverTitle: ({ serverId }: { serverId: string }) => `ãµã¼ãã¼ ${serverId}`,
    machinesSubtitle: "ãã·ã³",
    openMachine: "ãã·ã³ãéã",
    a11y: {
      toggleFinished: "å®äºããå®è¡ã®è¡¨ç¤ºãåãæ¿ã",
      refresh: "å®è¡ãæ´æ°",
    },
    openSession: "ã»ãã·ã§ã³ãéã",
    sessionTitle: ({ sessionId }: { sessionId: string }) => `ã»ãã·ã§ã³ ${sessionId}`,
    runLabel: ({ runId }: { runId: string }) => `å®è¡ ${runId}`,
    detail: {
      pid: ({ pid }: { pid: number }) => `PID ${pid}`,
      cpu: ({ percent }: { percent: string }) => `${percent}% CPU`,
      memory: ({ megabytes }: { megabytes: number }) => `${megabytes} MB`,
    },
    runDetails: {
      failedToLoad: "å®è¡ãèª­ã¿è¾¼ãã¾ããã§ãã",
      latestToolResultTitle: "ææ°ã®ãã¼ã«çµæ",
      a11y: {
        refreshRun: "å®è¡ãæ´æ°",
      },
    },
    stop: {
      stopRunA11y: "å®è¡ãåæ­¢",
      stopLabel: "å®è¡ãåæ­¢",
      stoppingLabel: "åæ­¢ä¸­â¦",
      stopRunFailedTitle: "å®è¡ã®åæ­¢ã«å¤±æãã¾ãã",
      stopRunFailedBody:
        "ã»ãã·ã§ã³RPCã§ãã®å®è¡ãåæ­¢ã§ãã¾ããã§ãããä»£ããã«ã»ãã·ã§ã³å¨ä½ã®ãã­ã»ã¹ãåæ­¢ãã¾ããï¼ããã¯ç ´å£çã§ããã®ã»ãã·ã§ã³åã®ãã¹ã¦ã®å®è¡ãåæ­¢ãã¾ãã",
      stopSession: "ã»ãã·ã§ã³ãåæ­¢",
      failedToStopRun: "å®è¡ãåæ­¢ã§ãã¾ããã§ãã",
      failedToStopSession: "ã»ãã·ã§ã³ãåæ­¢ã§ãã¾ããã§ãã",
    },
    send: {
      placeholder: "å®è¡ã«éä¿¡â¦",
      a11y: {
        sendToRun: "å®è¡ã«éä¿¡",
      },
      sendLabel: "éä¿¡",
      sendingLabel: "éä¿¡ä¸­â¦",
      failedToSend: "éä¿¡ã«å¤±æãã¾ãã",
    },
    delivery: {
      title: "éä¿¡æ¹æ³",
      cardDelivery: ({ label }: { label: string }) => `éä¿¡æ¹æ³: ${label}`,
      steerLabel: "èªå°",
      steerHelp:
        "å®è¡ããã¸ã¼ã®éã«èªå°ã¡ãã»ã¼ã¸ãéä¿¡ãã¾ãï¼å¯¾å¿ãã¦ããå ´åï¼ã",
      interruptLabel: "å²ãè¾¼ã¿",
      interruptHelp:
        "ç¾å¨ã®ã¿ã¼ã³ãã­ã£ã³ã»ã«ãã¦ãããæ°ããã¿ã¼ã³ã¨ãã¦ã¡ãã»ã¼ã¸ãéä¿¡ãã¾ãã",
      promptLabel: "ãã­ã³ãã",
    },
  },

  sessionLog: {
    title: "ã»ãã·ã§ã³ã­ã°",
    devModeRequiredTitle: "éçºèã¢ã¼ããå¿è¦ã§ã",
    devModeRequiredBody:
      "ã»ãã·ã§ã³ã­ã°ãè¡¨ç¤ºããã«ã¯ãè¨­å®ã§éçºèã¢ã¼ããæå¹ã«ãã¦ãã ããã",
    logPathTitle: "ã­ã°ãã¹",
    unavailable: "å©ç¨ã§ãã¾ãã",
    logPathCopyLabel: "ã»ãã·ã§ã³ã­ã°ã®ãã¹",
    refreshTailTitle: "ã­ã°æ«å°¾ãæ´æ°",
    refreshTailSubtitle: ({ maxBytes }: { maxBytes: string }) =>
      `æ«å°¾ã®${maxBytes}ãã¤ããèª­ã¿è¾¼ã¿`,
    copyVisibleTitle: "è¡¨ç¤ºä¸­ã®ã­ã°ãã³ãã¼",
    copyVisibleSubtitleLoaded:
      "ç¾å¨ã®æ«å°¾ãã¯ãªãããã¼ãã«ã³ãã¼",
    copyVisibleSubtitleEmpty: "ã­ã°ãèª­ã¿è¾¼ã¾ãã¦ãã¾ãã",
    copyLogLabel: "ã»ãã·ã§ã³ã­ã°",
    statusTitle: "ã­ã°ã®ç¶æ",
    readErrorTitle: "èª­ã¿åãã¨ã©ã¼",
    tailTitle: "ã­ã°æ«å°¾",
    tailTitleTruncated: "ã­ã°æ«å°¾ï¼åãè©°ãï¼",
    noOutputYet: "ï¼ã¾ã ã­ã°åºåãããã¾ããï¼",
    readFailed: "ã»ãã·ã§ã³ã­ã°ã®èª­ã¿åãã«å¤±æãã¾ãã",
  },

  automations: {
    openA11y: "ãªã¼ãã¡ã¼ã·ã§ã³ãéã",
    gate: {
      disabledTitle: "ãªã¼ãã¡ã¼ã·ã§ã³ã¯ç¡å¹ã§ã",
      disabledBody:
        "è¨­å®ããæå¹ã«ããæ¬¡ã«ãå®é¨ãã¨ããªã¼ãã¡ã¼ã·ã§ã³ãããªã³ã«ãã¦ãã ããã",
    },
    edit: {
      title: "ãªã¼ãã¡ã¼ã·ã§ã³ãç·¨é",
      saveAutomationLabel: "ãªã¼ãã¡ã¼ã·ã§ã³ãä¿å­",
      messageLabel: "ã¡ãã»ã¼ã¸",
      messagePlaceholder: "éä¿¡ããã¡ãã»ã¼ã¸",
      messageHelpText:
        "ãã®ã¡ãã»ã¼ã¸ã¯ãä¿çä¸­ã®ã¦ã¼ã¶ã¼ã¡ãã»ã¼ã¸ã¨ãã¦ã»ãã·ã§ã³ã«ã­ã¥ã¼ããã¾ãã",
      updateFailed: "ãªã¼ãã¡ã¼ã·ã§ã³ã®æ´æ°ã«å¤±æãã¾ããã",
      loadTemplateFailed: "ãªã¼ãã¡ã¼ã·ã§ã³ãã³ãã¬ã¼ãã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ããã",
    },
    form: {
      groupAutomationTitle: "ãªã¼ãã¡ã¼ã·ã§ã³",
      groupScheduleTitle: "ã¹ã±ã¸ã¥ã¼ã«",
      toggleEnableTitle: "ãªã¼ãã¡ã¼ã·ã§ã³ãæå¹å",
      toggleEnableSubtitle:
        "ãã®æ°ããã»ãã·ã§ã³ãã³ãã¬ã¼ãããããã«éå§ããä»£ããã«ã¹ã±ã¸ã¥ã¼ã«ããããªã¼ãã¡ã¼ã·ã§ã³ã¨ãã¦ä½æãã¾ãã",
      toggleEnabledTitle: "æå¹",
      toggleEnabledSubtitle:
        "ç¡å¹ã«ããã¨ãã¹ã±ã¸ã¥ã¼ã«ãããå®è¡ã¯è¡ããã¾ããã",
      labels: {
        name: "åå",
        descriptionOptional: "èª¬æï¼ä»»æï¼",
        everyMinutes: "ééï¼åï¼",
        cronExpression: "CRON å¼",
        timezoneOptional: "ã¿ã¤ã ã¾ã¼ã³ï¼ä»»æï¼",
      },
      placeholders: {
        name: "æè¿ã®ã¢ã¯ãã£ããã£ãè¦ç´",
        description: "èªåç¨ã®ã¡ã¢",
        everyMinutes: "60",
        cronExpression: "*/5 * * * *",
        timezone: "UTC ã¾ãã¯ America/New_York",
      },
      schedule: {
        intervalTitle: "éé",
        intervalSubtitle: "N åãã¨ã«å®è¡ãã¾ãã",
        cronTitle: "Cron å¼",
        cronSubtitle: "é«åº¦ãªã¹ã±ã¸ã¥ã¼ã«å¼ã",
        manualTitle: "æå",
        manualSubtitle: "ã¢ããªãAPIãã¾ãã¯ CLI ããããªã¬ã¼ãããå ´åã«ã®ã¿å®è¡ãã¾ãã",
        cronHelpText: "æ¨æºã® 5 ãã£ã¼ã«ã cron: å æ æ¥ æ ææ¥ã",
      },
      sentence: {
        run: "å®è¡",
        every: "éé",
        onSchedule: "ã¹ã±ã¸ã¥ã¼ã«",
        runEvery: "å®è¡éé",
        minutes: "å",
        presets: "ããªã»ãã",
        intervalUnits: {
          minutes: "å",
          hours: "æé",
          days: "æ¥",
        },
        cronFieldGuide: {
          minute: "å",
          hour: "æ",
          dayOfMonth: "æ¥",
          month: "æ",
          weekday: "ææ¥",
        },
        useCron: "Cron å¼ãä½¿ç¨",
        useInterval: "ééã«åãæ¿ã",
        addNotes: "ã¡ã¢ãè¿½å ",
        notes: "ã¡ã¢",
        localTimezone: "ã­ã¼ã«ã«æå»",
        scheduleControlA11y: "ãªã¼ãã¡ã¼ã·ã§ã³ã®ã¹ã±ã¸ã¥ã¼ã«ãç·¨é",
        intervalValue: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `${minutes / (24 * 60)} æ¥`;
          if (minutes === 60) return "1 æé";
          if (minutes % 60 === 0) return `${minutes / 60} æé`;
          return `${minutes} å`;
        },
        intervalCadence: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `${minutes / (24 * 60)} æ¥ãã¨`;
          if (minutes === 60) return "1 æéãã¨";
          if (minutes % 60 === 0) return `${minutes / 60} æéãã¨`;
          return `${minutes} åãã¨`;
        },
        cronPresets: {
          weekdays9am: "å¹³æ¥ 9:00",
          hourly: "æ¯æ",
          monday9am: "ææ 9:00",
          dailyMidnight: "æ¯æ¥ 0:00",
        },
        cronCadences: {
          weekdays9am: "å¹³æ¥ 9:00",
          hourly: "æ¯æ",
          monday9am: "ææ 9:00",
          dailyMidnight: "æ¯æ¥ 0:00",
        },
        cronCadenceExpression: ({ expression }: { expression: string }) => `cron ã¹ã±ã¸ã¥ã¼ã« ${expression}`,
        timezone: ({ timezone }: { timezone: string }) => `ã¿ã¤ã ã¾ã¼ã³: ${timezone}`,
      },
    },
    session: {
      emptyTitle: "ãªã¼ãã¡ã¼ã·ã§ã³ã¯ããã¾ãã",
      emptyBody:
        "ãã®ã»ãã·ã§ã³ã«ã¹ã±ã¸ã¥ã¼ã«ãããã¡ãã»ã¼ã¸ãã­ã¥ã¼ããã«ã¯ããªã¼ãã¡ã¼ã·ã§ã³ãè¿½å ãã¦ãã ããã",
      addAutomation: "ãªã¼ãã¡ã¼ã·ã§ã³ãè¿½å ",
      failedToLoad: "ãªã¼ãã¡ã¼ã·ã§ã³ã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ããã",
    },
    screen: {
      emptyTitle: "ã¾ã ãªã¼ãã¡ã¼ã·ã§ã³ã¯ããã¾ãã",
      emptyBody:
        "ãæ°ããã»ãã·ã§ã³ããã­ã¼ããä½æãã¦ããã·ã³ä¸ã§ã¹ã±ã¸ã¥ã¼ã«ãããã»ãã·ã§ã³ãå®è¡ã§ãã¾ãã",
      createAutomationA11y: "ãªã¼ãã¡ã¼ã·ã§ã³ãä½æ",
    },
    detail: {
      invalidId: "ç¡å¹ãªãªã¼ãã¡ã¼ã·ã§ã³IDã§ãã",
      notFound: "ãªã¼ãã¡ã¼ã·ã§ã³ãè¦ã¤ããã¾ããã",
      unknownDate: "ä¸æ",
      notScheduled: "æªã¹ã±ã¸ã¥ã¼ã«",
      overviewGroupTitle: "æ¦è¦",
      overview: {
        nameTitle: "åå",
        scheduleTitle: "ã¹ã±ã¸ã¥ã¼ã«",
        statusTitle: "ç¶æ",
        nextRunTitle: "æ¬¡ã®å®è¡",
      },
      status: {
        active: "æå¹",
        paused: "ä¸æåæ­¢",
      },
      actionsGroupTitle: "æä½",
      runNowTitle: "ä»ããå®è¡",
      runNowQueuedBadge: "ã­ã¥ã¼æ¸ã¿",
      runNowQueuedLine: "ã­ã¥ã¼ã«è¿½å ãã¾ããã",
      runNowQueuedSubtitle:
        "ã­ã¥ã¼æ¸ã¿ãå²ãå½ã¦ããããã¼ã¢ã³ãå©ç¨å¯è½ã«ãªãæ¬¡ç¬¬å¦çãã¾ãã",
      pauseAutomation: "ãªã¼ãã¡ã¼ã·ã§ã³ãä¸æåæ­¢",
      resumeAutomation: "ãªã¼ãã¡ã¼ã·ã§ã³ãåé",
      editAutomation: "ãªã¼ãã¡ã¼ã·ã§ã³ãç·¨é",
      deleteAutomation: "ãªã¼ãã¡ã¼ã·ã§ã³ãåé¤",
      deleteConfirmTitle: "ãªã¼ãã¡ã¼ã·ã§ã³ãåé¤",
      deleteConfirmMessage:
        "ãã®ãªã¼ãã¡ã¼ã·ã§ã³ã¨ã¹ã±ã¸ã¥ã¼ã«ã¯åé¤ããã¾ãã",
      deleteConfirmButton: "åé¤",
      machineAssignmentsTitle: "ãã·ã³å²ãå½ã¦",
      machineAssignmentsFooter:
        "ãã®ãªã¼ãã¡ã¼ã·ã§ã³ãå®è¡ããã«ã¯ãå°ãªãã¨ã1å°ã®ãã·ã³ãæå¹ã«ãã¦ãã ããã",
      refreshFailed: "ãªã¼ãã¡ã¼ã·ã§ã³ã®æ´æ°ã«å¤±æãã¾ããã",
      runFailed: "ãªã¼ãã¡ã¼ã·ã§ã³ã®å®è¡ã«å¤±æãã¾ããã",
      deleteFailed: "ãªã¼ãã¡ã¼ã·ã§ã³ã®åé¤ã«å¤±æãã¾ããã",
      assignmentsUpdateFailed: "ãã·ã³å²ãå½ã¦ã®æ´æ°ã«å¤±æãã¾ããã",
      recentRunsTitle: "æè¿ã®å®è¡",
      runMeta: {
        scheduled: ({ time }: { time: string }) => `ã¹ã±ã¸ã¥ã¼ã«: ${time}`,
        updated: ({ time }: { time: string }) => `æ´æ°: ${time}`,
        error: ({ message }: { message: string }) => `ã¨ã©ã¼: ${message}`,
      },
    },
    create: {
      defaultName: "ã¹ã±ã¸ã¥ã¼ã«æ¸ã¿ã¡ãã»ã¼ã¸",
      createFailed: "ãªã¼ãã¡ã¼ã·ã§ã³ã®ä½æã«å¤±æãã¾ããã",
      unavailableGroupTitle: "å©ç¨ã§ãã¾ãã",
      cannotCreateForSession: "ãã®ã»ãã·ã§ã³ã§ã¯ãªã¼ãã¡ã¼ã·ã§ã³ãä½æã§ãã¾ãã",
      sessionNotFound: "ã»ãã·ã§ã³ãè¦ã¤ããã¾ããã",
      missingMachineId: "ãã®ã»ãã·ã§ã³ã«ã¯ãã·ã³IDãããã¾ããã",
      missingResumeKey:
        "ãã®ã»ãã·ã§ã³ã§ã¯åéç¨ã®æå·åã­ã¼ãã¾ã èª­ã¿è¾¼ã¾ãã¦ãã¾ããã",
      createButtonTitle: "ãªã¼ãã¡ã¼ã·ã§ã³ãä½æ",
    },
  },

  appCrash: {
      saveDiagnostics: "è¨ºæ­æå ±ãä¿å­",
      diagnosticsSaveFailed: "è¨ºæ­æå ±ãä¿å­ã§ãã¾ããã§ãããã¨ã©ã¼ã®è©³ç´°ã¯å¼ãç¶ãå©ç¨ã§ãã¾ããããä¸åº¦è©¦ãããã³ãã¼ãã¦ãã ããã",
    copyFailed: "ã¯ã©ãã·ã¥ã®è©³ç´°ãã³ãã¼ã§ãã¾ããã§ãããåè©¦è¡ãã¦ãã ããã",
    discardFailed: "ä¿å­ãããã¯ã©ãã·ã¥ãç ´æ£ã§ãã¾ããã§ãããåè©¦è¡ãã¦ãã ããã",
    restartWithoutReport: "ä¿å­ããã«åèµ·å",
    reportSaveFailed: "ã¯ã©ãã·ã¥ã®è©³ç´°ãä¿å­ã§ãã¾ããã§ãããåèµ·åããåã«ã¨ã©ã¼ã®è©³ç´°ãã³ãã¼ããããå ±åãåè©¦è¡ãã¦ãã ããã",
    savedReportNotice: "ä¿å­ãããã¯ã©ãã·ã¥ãä»¥ä¸ã«è¡¨ç¤ºãã¦ãã¾ããéä¿¡åã«ç¢ºèªã»ç·¨éãã¦ãã ãããéä¿¡ã¾ãã¯ç ´æ£ããã¾ã§ããã®ç«¯æ«ã«ä¿æããã¾ãã",
    discardSavedReport: "ä¿å­ãããã¯ã©ãã·ã¥ãç ´æ£",
    stackTruncated: "ãã®æ¬ã§ã¯ã¹ã¿ãã¯ãç­ç¸®ãã¦ãã¾ããå®å¨ãªã¯ã©ãã·ã¥æå ±ã¯ãã®ç«¯æ«ã«ä¿å­ããã¦ãã¾ãã",
    title: "åé¡ãçºçãã¾ãã",
    subtitle:
      "Happierã§äºæããªãã¨ã©ã¼ãçºçãã¾ãããã¢ããªUIãåèµ·åãããããµãã¼ãç¨ã«è©³ç´°ãã³ãã¼ã§ãã¾ãã",
    detailsTitle: "ã¨ã©ã¼ã®è©³ç´°",
    restart: "ã¢ããªãåèµ·å",
    restartAndReportIssue: "åèµ·åãã¦ä¸å·åãå ±å",
    copyDetails: "ã¨ã©ã¼è©³ç´°ãã³ãã¼",
  },

  webCryptoGate: {
    title: "å®å¨ãªæ¥ç¶ãå¿è¦ã§ã",
    subtitle:
      "ãã®ãã¼ã¸ã¯ãã¼ã¿ãå®å¨ã«ä¿ã¤ããã«WebCryptoãå¿è¦ã§ãããã©ã¦ã¶ã¯ã»ã­ã¥ã¢ã³ã³ãã­ã¹ãï¼HTTPS/localhostï¼ä»¥å¤ã§ã¯WebCryptoãå©ç¨ã§ãã¾ããã",
    howToFix: "è§£æ±ºæ¹æ³",
    fixHttps: "HTTPSã§UIãéãã¦ãã ããï¼æ¨å¥¨ï¼ã",
    fixTunnel: "LANããã¢ã¯ã»ã¹ããå ´åã¯ãHTTPSãã³ãã«ã¾ãã¯TLSä»ãã®ãªãã¼ã¹ãã­ã­ã·ãä½¿ç¨ãã¦ãã ããã",
    fixLocalhost:
      "åããã·ã³ã§éãã¦ããå ´åã¯ http://localhost ãä½¿ç¨ãã¦ãã ããï¼ã«ã¼ãããã¯ã¯ã»ã­ã¥ã¢ã¨ãã¦æ±ããã¾ãï¼ã",
    currentOrigin: "ç¾å¨ã®ãªãªã¸ã³",
    secureContext: "ã»ã­ã¥ã¢ã³ã³ãã­ã¹ã",
    copyDetails: "è©³ç´°ãã³ãã¼",
    reload: "åèª­ã¿è¾¼ã¿",
  },

  common: {
    // Simple string constants
    add: "è¿½å ",
    edit: "ç·¨é",
    duplicate: "è¤è£½",
    actions: "æä½",
    moreActions: "ãã®ä»ã®æä½",
    moreActionsHint: "è¿½å ã®æä½ã¡ãã¥ã¼ãéãã¾ã",
    cancel: "ã­ã£ã³ã»ã«",
    close: "éãã",
    minimizeWindow: "ã¦ã£ã³ãã¦ãæå°å",
    maximizeWindow: "ã¦ã£ã³ãã¦ãæå¤§å",
    restoreWindow: "ã¦ã£ã³ãã¦ãåã«æ»ã",
    closeWindow: "ã¦ã£ã³ãã¦ãéãã",
    dismissKeyboard: 'ã­ã¼ãã¼ããéãã',
      open: "éã",
      done: "å®äº",
      reorder: "ä¸¦ã¹æ¿ã",
      moveUp: "ä¸ã«ç§»å",
      moveDown: "ä¸ã«ç§»å",
      authenticate: "èªè¨¼",
      save: "ä¿å­",
		    error: "ã¨ã©ã¼",
		    success: "æå",
		    info: "æå ±",
		    comingSoon: "è¿æ¥å¬é",
    ok: "äºè§£",
		    continue: "ç¶è¡",
		    back: "æ»ã",
        previous: "åã¸",
        next: "æ¬¡ã¸",
	    start: "éå§",
	    create: "ä½æ",
    rename: "ååãå¤æ´",
    remove: "åé¤",
    update: "æ´æ°",
    commit: "ã³ããã",
    history: "å±¥æ­´",
    applied: "é©ç¨æ¸ã¿",
    signOut: "ãµã¤ã³ã¢ã¦ã",
    keep: "ä¿æ",
    use: "ä½¿ç¨ãã",
    reset: "ãªã»ãã",
    logout: "ã­ã°ã¢ã¦ã",
    yes: "ã¯ã",
    no: "ããã",
    on: "ãªã³",
    off: "ãªã",
    discard: "ç ´æ£",
    discardChanges: "å¤æ´ãç ´æ£",
    unsavedChangesWarning: "æªä¿å­ã®å¤æ´ãããã¾ãã",
    keepEditing: "ç·¨éãç¶ãã",
    version: "ãã¼ã¸ã§ã³",
    details: "è©³ç´°",
    copied: "ã³ãã¼ãã¾ãã",
    copy: "ã³ãã¼",
    copyWithLabel: ({ label }: { label: string }) => `${label} ãã³ãã¼`,
    paste: "è²¼ãä»ã",
    pasteImage: "ç»åãè²¼ãä»ã",
    expand: "å±é",
    collapse: "æãããã",
    command: "ã³ãã³ã",
    scanning: "ã¹ã­ã£ã³ä¸­...",
    urlPlaceholder: "https://example.com",
    home: "ãã¼ã ",
    message: "ã¡ãã»ã¼ã¸",
    send: "éä¿¡",
    attach: "æ·»ä»",
    addImage: "ç»åãè¿½å ",
    takePhoto: "åçãæ®ã",
    addFile: "ãã¡ã¤ã«ãè¿½å ",
    linkFile: "ãã¡ã¤ã«ããªã³ã¯",
    files: "ãã¡ã¤ã«",
    path: "ãã¹",
    fileViewer: "ãã¡ã¤ã«ãã¥ã¼ã¢ã¼",
    loading: "èª­ã¿è¾¼ã¿ä¸­...",
    none: "ãªã",
    unavailable: "å©ç¨ä¸å¯",
    dialog: "ãã¤ã¢ã­ã°",
    retry: "åè©¦è¡",
    or: "ã¾ãã¯",
    delete: "åé¤",
    deleted: "åé¤æ¸ã¿",
    optional: "ä»»æ",
    noMatches: "ä¸è´ãããã®ãããã¾ãã",
    all: "ãã¹ã¦",
    machine: "ãã·ã³",
    clearSearch: "æ¤ç´¢ãã¯ãªã¢",
    refresh: "æ´æ°",
    default: "æ¢å®",
    enabled: "æå¹",
    disabled: "ç¡å¹",
    requestFailed: "ãªã¯ã¨ã¹ãã«å¤±æãã¾ããã",
    saveAs: "ååãä»ãã¦ä¿å­",
  },

  ui: {
    resizableDockedPane: {
      resizeA11y: "ããã«ã®ãµã¤ãºãå¤æ´",
      resizeHint: "å·¦å³ã®ç¢å°ã­ã¼ã§ãµã¤ãºãå¤æ´ã§ãã¾ã",
    },
  },

  dropdown: {
    category: {
      general: "ä¸è¬",
      results: "çµæ",
    },
    createItem: {
      prefix: "è¿½å ",
    },
  },

  profile: {
    userProfile: "ã¦ã¼ã¶ã¼ãã­ãã£ã¼ã«",
    details: "è©³ç´°",
    firstName: "å",
    lastName: "å§",
    username: "ã¦ã¼ã¶ã¼å",
    status: "ã¹ãã¼ã¿ã¹",
  },

  profiles: {
    title: "ãã­ãã¡ã¤ã«",
    subtitle: "ã»ãã·ã§ã³ç¨ã®ç°å¢å¤æ°ãã­ãã¡ã¤ã«ãç®¡ç",
    sessionUses: ({ profile }: { profile: string }) =>
      `ãã®ã»ãã·ã§ã³ã¯æ¬¡ãä½¿ç¨ãã¦ãã¾ã: ${profile}`,
    profilesFixedPerSession:
      "ãã­ãã¡ã¤ã«ã¯ã»ãã·ã§ã³ãã¨ã«åºå®ã§ããå¥ã®ãã­ãã¡ã¤ã«ãä½¿ãã«ã¯æ°ããã»ãã·ã§ã³ãéå§ãã¦ãã ããã",
    noProfile: "ãã­ãã¡ã¤ã«ãªã",
    noProfileDescription: "ããã©ã«ãã®ç°å¢è¨­å®ãä½¿ç¨",
    defaultModel: "ããã©ã«ãã¢ãã«",
    addProfile: "ãã­ãã¡ã¤ã«ãè¿½å ",
    profileName: "ãã­ãã¡ã¤ã«å",
    enterName: "ãã­ãã¡ã¤ã«åãå¥å",
    baseURL: "ãã¼ã¹URL",
    authToken: "èªè¨¼ãã¼ã¯ã³",
    enterToken: "èªè¨¼ãã¼ã¯ã³ãå¥å",
    model: "ã¢ãã«",
    tmuxSession: "Tmuxã»ãã·ã§ã³",
    enterTmuxSession: "tmuxã»ãã·ã§ã³åãå¥å",
    tmuxTempDir: "Tmuxä¸æãã£ã¬ã¯ããª",
    enterTmuxTempDir: "ä¸æãã£ã¬ã¯ããªã®ãã¹ãå¥å",
    tmuxUpdateEnvironment: "ç°å¢ãèªåæ´æ°",
    nameRequired: "ãã­ãã¡ã¤ã«åã¯å¿é ã§ã",
    invalidProfile: 'ä¿å­ããåã«ããã­ãã£ã¼ã«åãç°å¢å¤æ°ãããã©ã«ãè¨­å®ãç¢ºèªãã¦ãã ããã',
    deleteConfirm: ({ name }: { name: string }) =>
      `ãã­ãã¡ã¤ã«ã${name}ããåé¤ãã¦ãããããã§ããï¼`,
    editProfile: "ãã­ãã¡ã¤ã«ãç·¨é",
    addProfileTitle: "æ°ãããã­ãã¡ã¤ã«ãè¿½å ",
    builtIn: "çµã¿è¾¼ã¿",
    custom: "ã«ã¹ã¿ã ",
    builtInSaveAsHint:
      "çµã¿è¾¼ã¿ãã­ãã¡ã¤ã«ãä¿å­ããã¨ãæ°ããã«ã¹ã¿ã ãã­ãã¡ã¤ã«ãä½æããã¾ãã",
    builtInNames: {
      anthropic: "Anthropicï¼ããã©ã«ãï¼",
      deepseek: "DeepSeekï¼æ¨è«ï¼",
      zai: "Z.AI (GLM-4.6)",
      minimax: "MiniMax (M3.1 Flash)",
      minimaxCn: "MiniMax (M3.1 Flash, CN)",
      codex: "Codex (Default)",
      openai: "OpenAI (GPT-5)",
      azureOpenai: "Azure OpenAI",
      gemini: "Gemini (Default)",
      geminiApiKey: "Gemini (API key)",
      geminiVertex: "Gemini (Vertex AI)",
    },
    groups: {
      favorites: "ãæ°ã«å¥ã",
      custom: "ããªãã®ãã­ãã¡ã¤ã«",
      builtIn: "çµã¿è¾¼ã¿ãã­ãã¡ã¤ã«",
    },
    actions: {
      viewEnvironmentVariables: "ç°å¢å¤æ°",
      addToFavorites: "ãæ°ã«å¥ãã«è¿½å ",
      removeFromFavorites: "ãæ°ã«å¥ãããåé¤",
      editProfile: "ãã­ãã¡ã¤ã«ãç·¨é",
      duplicateProfile: "ãã­ãã¡ã¤ã«ãè¤è£½",
      deleteProfile: "ãã­ãã¡ã¤ã«ãåé¤",
    },
    copySuffix: "(ã³ãã¼)",
    duplicateName: "åãååã®ãã­ãã¡ã¤ã«ãæ¢ã«å­å¨ãã¾ã",
    setupInstructions: {
      title: "ã»ããã¢ããæé ",
      viewCloudGuide: "å¬å¼ã»ããã¢ããã¬ã¤ããè¡¨ç¤º",
    },
    machineLogin: {
      title: "ãã·ã³ã§ã®ã­ã°ã¤ã³ãå¿è¦",
      subtitle:
        "ãã®ãã­ãã¡ã¤ã«ã¯ãé¸æãããã·ã³ä¸ã® CLI ã­ã°ã¤ã³ã­ã£ãã·ã¥ã«ä¾å­ãã¾ãã",
      status: {
        loggedIn: "ã­ã°ã¤ã³æ¸ã¿",
        notLoggedIn: "æªã­ã°ã¤ã³",
      },
      claudeCode: {
        title: "Claude Code",
        instructions:
          "`claude` ãå®è¡ãã`/login` ã¨å¥åãã¦ã­ã°ã¤ã³ãã¦ãã ããã",
        warning:
          "æ³¨æ: `ANTHROPIC_AUTH_TOKEN` ãè¨­å®ããã¨ CLI ã­ã°ã¤ã³ãä¸æ¸ããã¾ãã",
      },
      codex: {
        title: "Codex",
        instructions: "`codex login` ãå®è¡ãã¦ã­ã°ã¤ã³ãã¦ãã ããã",
      },
      geminiCli: {
        title: "Gemini CLI",
        instructions: "`gemini auth` ãå®è¡ãã¦ã­ã°ã¤ã³ãã¦ãã ããã",
      },
    },
    requirements: {
      secretRequired: "ã·ã¼ã¯ã¬ãã",
      configured: "ãã·ã³ã§è¨­å®æ¸ã¿",
      notConfigured: "æªè¨­å®",
      checking: "ç¢ºèªä¸­â¦",
      missingConfigForProfile: ({ env }: { env: string }) =>
        `ãã®ãã­ãã¡ã¤ã«ãä½¿ç¨ããã«ã¯ããã·ã³ã§ ${env} ãè¨­å®ããå¿è¦ãããã¾ãã`,
      modalTitle: "ã·ã¼ã¯ã¬ãããå¿è¦ã§ã",
      modalBody:
        "ãã®ãã­ãã¡ã¤ã«ã«ã¯ã·ã¼ã¯ã¬ãããå¿è¦ã§ãã\n\nå©ç¨å¯è½ãªé¸æè¢:\nâ¢ ãã·ã³ç°å¢ãä½¿ç¨ï¼æ¨å¥¨ï¼\nâ¢ ã¢ããªè¨­å®ã®ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããä½¿ç¨\nâ¢ ãã®ã»ãã·ã§ã³ã®ã¿ã·ã¼ã¯ã¬ãããå¥å",
      sectionTitle: "è¦ä»¶",
      sectionSubtitle:
        "ãããã®é ç®ã¯äºåãã§ãã¯ã®ããã«ä½¿ç¨ãããäºæããªãå¤±æãé¿ãã¾ãã",
      secretEnvVarPromptDescription:
        "å¿è¦ãªç§å¯ç°å¢å¤æ°åãå¥åãã¦ãã ããï¼ä¾: OPENAI_API_KEYï¼ã",
      modalHelpWithEnv: ({ env }: { env: string }) =>
        `ãã®ãã­ãã¡ã¤ã«ã«ã¯${env}ãå¿è¦ã§ããä»¥ä¸ãã1ã¤é¸æãã¦ãã ããã`,
      modalHelpGeneric:
        "ãã®ãã­ãã¡ã¤ã«ã«ã¯ã·ã¼ã¯ã¬ãããå¿è¦ã§ããä»¥ä¸ãã1ã¤é¸æãã¦ãã ããã",
      chooseOptionTitle: "é¸æãã¦ãã ãã",
      machineEnvStatus: {
        theMachine: "ãã·ã³",
        checkFor: ({ env }: { env: string }) => `${env} ãç¢ºèª`,
        checking: ({ env }: { env: string }) => `${env} ãç¢ºèªä¸­â¦`,
        found: ({ env, machine }: { env: string; machine: string }) =>
          `${machine}ã§${env}ãè¦ã¤ããã¾ãã`,
        notFound: ({ env, machine }: { env: string; machine: string }) =>
          `${machine}ã§${env}ãè¦ã¤ããã¾ãã`,
      },
      machineEnvSubtitle: {
        checking: "ãã¼ã¢ã³ç°å¢ãç¢ºèªä¸­â¦",
        found: "ãã·ã³ä¸ã®ãã¼ã¢ã³ç°å¢ã§è¦ã¤ããã¾ããã",
        notFound:
          "ãã·ã³ä¸ã®ãã¼ã¢ã³ç°å¢ã«è¨­å®ãã¦ããã¼ã¢ã³ãåèµ·åãã¦ãã ããã",
      },
      options: {
        none: {
          title: "ãªã",
          subtitle: "ã·ã¼ã¯ã¬ãããCLIã­ã°ã¤ã³ãä¸è¦ã§ãã",
        },
        machineLogin: {
          subtitle: "ã¿ã¼ã²ãããã·ã³ã§CLIããã­ã°ã¤ã³ãã¦ããå¿è¦ãããã¾ãã",
          longSubtitle:
            "ã¿ã¼ã²ãããã·ã³ã§é¸æããAIããã¯ã¨ã³ãã®CLIã«ã­ã°ã¤ã³ãã¦ããå¿è¦ãããã¾ãã",
        },
        useMachineEnvironment: {
          title: "ãã·ã³ç°å¢ãä½¿ç¨",
          subtitleWithEnv: ({ env }: { env: string }) =>
            `ãã¼ã¢ã³ç°å¢ãã${env}ãä½¿ç¨ãã¾ãã`,
          subtitleGeneric: "ãã¼ã¢ã³ç°å¢ããã·ã¼ã¯ã¬ãããä½¿ç¨ãã¾ãã",
        },
        useSavedSecret: {
          title: "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããä½¿ç¨",
          subtitle:
            "ã¢ããªåã®ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããé¸æï¼ã¾ãã¯è¿½å ï¼ãã¾ãã",
        },
        enterOnce: {
          title: "ã·ã¼ã¯ã¬ãããå¥å",
          subtitle:
            "ãã®ã»ãã·ã§ã³ã®ã¿ã·ã¼ã¯ã¬ãããè²¼ãä»ãã¾ãï¼ä¿å­ããã¾ããï¼ã",
        },
      },
      secretEnvVar: {
        title: "ã·ã¼ã¯ã¬ããã®ç°å¢å¤æ°",
        subtitle:
          "ãã®ãã­ãã¤ããã·ã¼ã¯ã¬ããã«æå¾ããç°å¢å¤æ°åãå¥åãã¦ãã ããï¼ä¾: OPENAI_API_KEYï¼ã",
        label: "ç°å¢å¤æ°å",
      },
      sections: {
        machineEnvironment: "ãã·ã³ç°å¢",
        useOnceTitle: "ä¸åº¦ã ãä½¿ç¨",
        useOnceLabel: "ã·ã¼ã¯ã¬ãããå¥å",
        useOnceFooter:
          "ãã®ã»ãã·ã§ã³ã®ã¿ã·ã¼ã¯ã¬ãããè²¼ãä»ãã¾ããä¿å­ããã¾ããã",
      },
      actions: {
        useMachineEnvironment: {
          subtitle: "ãã·ã³ã«æ¢ã«ããã­ã¼ãä½¿ç¨ãã¦éå§ãã¾ãã",
        },
        useOnceButton: "ä¸åº¦ã ãä½¿ç¨ï¼ã»ãã·ã§ã³ã®ã¿ï¼",
      },
    },
    defaultPermissionMode: {
      title: "ããã©ã«ãã®æ¨©éã¢ã¼ã",
      descriptions: {
        default: "æ¨©éãè¦æ±ãã",
        acceptEdits: "ç·¨éãèªåæ¿èª",
        plan: "å®è¡åã«è¨ç»",
        bypassPermissions: "ãã¹ã¦ã®æ¨©éãã¹ã­ãã",
      },
    },
    defaultBackend: {
        title: 'ããã©ã«ãã®AIããã¯ã¨ã³ã',
        footer: 'ãã­ãã¡ã¤ã«ãé¸æããã¦ãã¦ä»ã®ããã¯ã¨ã³ããé¸ã°ãã¦ããªãå ´åãæ°ããã»ãã·ã§ã³ããã®ããã¯ã¨ã³ãã§éå§ãã¾ãã',
        noneTitle: 'ããã©ã«ããªã',
        noneSubtitle: 'Happierãéå¸¸ã©ããããã¯ã¨ã³ããé¸æãã¾ãã',
        selectedSubtitle: 'ãã®ãã­ãã¡ã¤ã«ã§ã»ãã·ã§ã³ãéå§ããã¨ãã«ä½¿ç¨ããã¾ãã',
    },
    defaultPermissions: {
      title: "æ¢å®ã®æ¨©é",
      footer:
        "ãã®ãã­ãã¡ã¤ã«ãé¸æããã¨ããæ°è¦ã»ãã·ã§ã³ã®ã¢ã«ã¦ã³ãæ¢å®æ¨©éãä¸æ¸ããã¾ãã",
      accountDefaultSubtitle: ({ label }: { label: string }) =>
        `ã¢ã«ã¦ã³ãã®æ¢å®: ${label}`,
      useAccountDefault: "ã¢ã«ã¦ã³ãã®æ¢å®ãä½¿ç¨",
      currently: ({ label }: { label: string }) => `ç¾å¨: ${label}`,
    },
    defaultStorage: {
      title: "æ¢å®ã®ã»ãã·ã§ã³ã¿ã¤ã",
      footer:
        "ãã®ãã­ãã£ã¼ã«ãé¸æããã¨ããæ°ããã»ãã·ã§ã³ã«å¯¾ãã¦ã¢ã«ã¦ã³ãæ¢å®ã® Happier/ç´æ¥ã»ãã·ã§ã³ã¿ã¤ããä¸æ¸ããã¾ãã",
      accountDefaultSubtitle: ({ label }: { label: string }) => `ã¢ã«ã¦ã³ãæ¢å®: ${label}`,
      useAccountDefault: "ã¢ã«ã¦ã³ãæ¢å®ãä½¿ç¨",
      currently: ({ label }: { label: string }) => `ç¾å¨: ${label}`,
    },
    aiBackend: {
      title: "AIããã¯ã¨ã³ã",
      selectAtLeastOneError:
        "å°ãªãã¨ã1ã¤ã®AIããã¯ã¨ã³ããé¸æãã¦ãã ããã",
      claudeSubtitle: "Claude ã³ãã³ãã©ã¤ã³",
      codexSubtitle: "Codex ã³ãã³ãã©ã¤ã³",
      opencodeSubtitle: "OpenCode ã³ãã³ãã©ã¤ã³",
      geminiSubtitleExperimental: "Gemini ã³ãã³ãã©ã¤ã³ï¼å®é¨ï¼",
      auggieSubtitle: "Auggie CLI",
      qwenSubtitleExperimental: "Qwen Code CLIï¼å®é¨ï¼",
      kimiSubtitleExperimental: "Kimi Code CLIï¼å®é¨ï¼",
      kiloSubtitleExperimental: "Kilo CLIï¼å®é¨ï¼",
      kiroSubtitleExperimental: "Kiro CLIï¼å®é¨ï¼",
      devinSubtitleExperimental: "Devin CLIï¼å®é¨ï¼",
      agySubtitleExperimental: "Antigravity CLIï¼å®é¨ï¼",
      fxSubtitleExperimental: "FX CLIï¼å®é¨ï¼",
      droidSubtitleExperimental: "Factory Droid CLIï¼å®é¨ï¼",
      codebuddySubtitleExperimental: "CodeBuddy Code CLIï¼å®é¨ï¼",
      customAcpSubtitleExperimental: "ã«ã¹ã¿ã  ACP CLIï¼å®é¨ï¼",
      grokSubtitleExperimental: "Grok Build CLIï¼å®é¨ï¼",
      piSubtitleExperimental: "Pi CLIï¼å®é¨ï¼",
      copilotSubtitleExperimental: "GitHub Copilot CLIï¼å®é¨çï¼",
      cursorSubtitleExperimental: "Cursor Agent CLIï¼å®é¨ï¼",
    },
    tmux: {
      title: "Tmux",
      spawnSessionsTitle: "Tmuxã§ã»ãã·ã§ã³ãèµ·å",
      spawnSessionsEnabledSubtitle:
        "ã»ãã·ã§ã³ã¯æ°ããtmuxã¦ã£ã³ãã¦ã§èµ·åãã¾ãã",
      spawnSessionsDisabledSubtitle:
        "ã»ãã·ã§ã³ã¯éå¸¸ã®ã·ã§ã«ã§èµ·åãã¾ãï¼tmuxé£æºãªãï¼",
      isolatedServerTitle: "åé¢ããã tmux ãµã¼ãã¼",
      isolatedServerEnabledSubtitle:
        "åé¢ããã tmux ãµã¼ãã¼ã§ã»ãã·ã§ã³ãéå§ãã¾ãï¼æ¨å¥¨ï¼ã",
      isolatedServerDisabledSubtitle:
        "ããã©ã«ãã® tmux ãµã¼ãã¼ã§ã»ãã·ã§ã³ãéå§ãã¾ãã",
      sessionNamePlaceholder: "ç©º = ç¾å¨/æè¿ã®ã»ãã·ã§ã³",
      tempDirPlaceholder: "ç©ºæ¬ã§èªåçæ",
    },
    previewMachine: {
      title: "ãã·ã³ããã¬ãã¥ã¼",
      itemTitle: "ç°å¢å¤æ°ã®ãã¬ãã¥ã¼ç¨ãã·ã³",
      selectMachine: "ãã·ã³ãé¸æ",
      resolveSubtitle:
        "ä¸ã®è§£æ±ºå¾ã®å¤ããã¬ãã¥ã¼ããããã ãã«ä½¿ç¨ãã¾ãï¼ä¿å­åå®¹ã¯å¤ããã¾ããï¼ã",
      selectSubtitle:
        "ä¸ã®è§£æ±ºå¾ã®å¤ããã¬ãã¥ã¼ãããã·ã³ãé¸æãã¦ãã ããã",
    },
    environmentVariables: {
      title: "ç°å¢å¤æ°",
      addVariable: "å¤æ°ãè¿½å ",
      namePlaceholder: "å¤æ°åï¼ä¾: MY_CUSTOM_VARï¼",
      valuePlaceholder: "å¤ï¼ä¾: my-value ã¾ãã¯ ${MY_VAR}ï¼",
      validation: {
        nameRequired: "å¤æ°åãå¥åãã¦ãã ããã",
        invalidNameFormat:
          "å¤æ°åã¯å¤§æå­ãæ°å­ãã¢ã³ãã¼ã¹ã³ã¢ã®ã¿ã§ãæ°å­ããå§ãããã¨ã¯ã§ãã¾ããã",
        duplicateName: "ãã®å¤æ°ã¯æ¢ã«å­å¨ãã¾ãã",
      },
      card: {
        valueLabel: "å¤:",
        fallbackValueLabel: "ãã©ã¼ã«ããã¯å¤:",
        valueInputPlaceholder: "å¤",
        defaultValueInputPlaceholder: "ããã©ã«ãå¤",
        fallbackDisabledForVault:
          "ã·ã¼ã¯ã¬ããä¿ç®¡åº«ãä½¿ç¨ãã¦ããå ´åããã©ã¼ã«ããã¯ã¯ç¡å¹ã«ãªãã¾ãã",
        secretNotRetrieved: "ã·ã¼ã¯ã¬ããå¤ â ã»ã­ã¥ãªãã£ã®ããåå¾ãã¾ãã",
        secretToggleLabel: "UIã§å¤ãé ã",
        secretToggleSubtitle:
          "UIã§å¤ãéè¡¨ç¤ºã«ãããã¬ãã¥ã¼ã®ããã«ãã·ã³ããåå¾ãã¾ããã",
        secretToggleEnforcedByDaemon: "ãã¼ã¢ã³ã§å¼·å¶",
        secretToggleEnforcedByVault: "ã·ã¼ã¯ã¬ããä¿ç®¡åº«ã§å¼·å¶",
        secretToggleResetToAuto: "èªåã«æ»ã",
        requirementRequiredLabel: "å¿é ",
        requirementRequiredSubtitle:
          "å¤æ°ãä¸è¶³ãã¦ããå ´åãã»ãã·ã§ã³ä½æããã­ãã¯ãã¾ãã",
        requirementUseVaultLabel: "ã·ã¼ã¯ã¬ããä¿ç®¡åº«ãä½¿ç¨",
        requirementUseVaultSubtitle:
          "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããä½¿ç¨ï¼ãã©ã¼ã«ããã¯ãªãï¼ã",
        defaultSecretLabel: "ããã©ã«ãã®ã·ã¼ã¯ã¬ãã",
        overridingDefault: ({ expectedValue }: { expectedValue: string }) =>
          `ãã­ã¥ã¡ã³ãã®ããã©ã«ãå¤ãä¸æ¸ã: ${expectedValue}`,
        useMachineEnvToggle: "ãã·ã³ç°å¢ããå¤ãä½¿ç¨",
        resolvedOnSessionStart:
          "é¸æãããã·ã³ã§ã»ãã·ã§ã³éå§æã«è§£æ±ºããã¾ãã",
        sourceVariableLabel: "åç§åå¤æ°",
        sourceVariablePlaceholder: "åç§åå¤æ°åï¼ä¾: Z_AI_MODELï¼",
        checkingMachine: ({ machine }: { machine: string }) =>
          `${machine} ãç¢ºèªä¸­...`,
        emptyOnMachine: ({ machine }: { machine: string }) =>
          `${machine} ã§ã¯ç©ºã§ã`,
        emptyOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `${machine} ã§ã¯ç©ºã§ãï¼ãã©ã¼ã«ããã¯ä½¿ç¨ï¼`,
        notFoundOnMachine: ({ machine }: { machine: string }) =>
          `${machine} ã§è¦ã¤ããã¾ãã`,
        notFoundOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `${machine} ã§è¦ã¤ããã¾ããï¼ãã©ã¼ã«ããã¯ä½¿ç¨ï¼`,
        valueFoundOnMachine: ({ machine }: { machine: string }) =>
          `${machine} ã§å¤ãç¢ºèª`,
        differsFromDocumented: ({ expectedValue }: { expectedValue: string }) =>
          `ãã­ã¥ã¡ã³ãå¤ã¨ç°ãªãã¾ã: ${expectedValue}`,
      },
      preview: {
        secretValueHidden: ({ value }: { value: string }) =>
          `${value} - ã»ã­ã¥ãªãã£ã®ããéè¡¨ç¤º`,
        hiddenValue: "***éè¡¨ç¤º***",
        emptyValue: "(ç©º)",
        sessionWillReceive: ({
          name,
          value,
        }: {
          name: string;
          value: string;
        }) => `ã»ãã·ã§ã³ã«æ¸¡ãããå¤: ${name} = ${value}`,
      },
      previewModal: {
        titleWithProfile: ({ profileName }: { profileName: string }) =>
          `ç°å¢å¤æ° Â· ${profileName}`,
        descriptionPrefix:
          "ãããã®ç°å¢å¤æ°ã¯ã»ãã·ã§ã³éå§æã«éä¿¡ããã¾ããå¤ã¯ãã¼ã¢ã³ã",
        descriptionFallbackMachine: "é¸æãããã·ã³",
        descriptionSuffix: "ã§è§£æ±ºãã¾ãã",
        emptyMessage: "ãã®ãã­ãã¡ã¤ã«ã«ã¯ç°å¢å¤æ°ãè¨­å®ããã¦ãã¾ããã",
        checkingSuffix: "(ç¢ºèªä¸­â¦)",
        detail: {
          fixed: "åºå®",
          machine: "ãã·ã³",
          checking: "ç¢ºèªä¸­",
          fallback: "ãã©ã¼ã«ããã¯",
          missing: "æªè¨­å®",
        },
      },
    },
    delete: {
      title: "ãã­ãã¡ã¤ã«ãåé¤",
      message: ({ name }: { name: string }) =>
        `ã${name}ããåé¤ãã¦ãããããã§ããï¼ãã®æä½ã¯åã«æ»ãã¾ããã`,
      confirm: "åé¤",
      cancel: "ã­ã£ã³ã»ã«",
    },
  },

  status: {
    connected: "æ¥ç¶æ¸ã¿",
    connecting: "æ¥ç¶ä¸­",
    disconnected: "åæ­æ¸ã¿",
    error: "ã¨ã©ã¼",
    online: "ãªã³ã©ã¤ã³",
    working: "ä½æ¥­ä¸­...",
    workingRetained: "ä½æ¥­ä¸­ãæ´æ°å¾ã¡â¦",
    keptInAttention: "ãç¢ºèªãå¿è¦ãã«ä¿æä¸­",
    archiving: "ã¢ã¼ã«ã¤ãä¸­â¦",
    backgroundActive: ({ count }: { count: number }) => `ããã¯ã°ã©ã¦ã³ãã§${count}ä»¶å®è¡ä¸­`,
    activityUnknown: "ã¢ã¯ãã£ããã£ã®ç¶æãç¢ºèªã§ãã¾ãã",
    readyForReview: "ã¬ãã¥ã¼æºåå®äº",
    offline: "ãªãã©ã¤ã³",
    lastSeen: ({ time }: { time: string }) => `æçµã¢ã¯ã»ã¹: ${time}`,
    actionRequired: "æä½ãå¿è¦",
    waitingForYourResponse: "åç­ãå¾ã£ã¦ãã¾ã",
    permissionRequired: "æ¨©éãå¿è¦ã§ã",
    activeNow: "ã¢ã¯ãã£ã",
    unknown: "ä¸æ",
  },

	  connectionStatus: {
	    title: "æ¥ç¶",
	    thisComputerConnectedTo: ({ relay }: { relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ ${relay} ã«æ¥ç¶ããã¦ãã¾ã`,
	    thisComputerRelayConnected: 'æ¥ç¶æ¸ã¿',
	    thisComputerRelayOffline: 'ãªãã©ã¤ã³',
	    thisComputerRelayNeedsAttention: 'ç¢ºèªãå¿è¦ã§ã',
	    thisComputerSetUpFor: ({ relay }: { relay: string }) => `${relay} ç¨ã«è¨­å®æ¸ã¿`,
	    labels: {
	      server: "ãµã¼ãã¼",
	      socket: "ã½ã±ãã",
	      authenticated: "èªè¨¼æ¸ã¿",
	      lastSync: "æçµåæ",
	      nextRetry: "æ¬¡ã®åè©¦è¡",
	      lastError: "ç´è¿ã®ã¨ã©ã¼",
	      thisComputer: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼',
	    },
	  },

  time: {
    justNow: "ãã£ãä»",
    minutesAgo: ({ count }: { count: number }) => `${count}åå`,
    hoursAgo: ({ count }: { count: number }) => `${count}æéå`,
    nowShort: "ä»",
    minutesAgoShort: ({ count }: { count: number }) => `${count}åå`,
    hoursAgoShort: ({ count }: { count: number }) => `${count}æéå`,
    daysAgoShort: ({ count }: { count: number }) => `${count}æ¥å`,
  },

  commandMenu: {
    empty: 'çµæãããã¾ãã',
  },

  selectionList: {
    emptyMatch: "ä¸è´ãããã®ãããã¾ãã",
    clearInput: "ã¯ãªã¢",
    backTo: ({ label }: { label: string }) => `${label}ã«æ»ã`,
    dynamicSectionError: "åé¡ãçºçãã¾ãã",
    pathNotFound: "ãã¹ãè¦ã¤ããã¾ãã",
    backShortcut: "æ»ã",
  },

  connect: {
    restoreAccount: "ã¢ã«ã¦ã³ããå¾©å",
    enterSecretKey: "ã·ã¼ã¯ã¬ããã­ã¼ãå¥åãã¦ãã ãã",
    invalidSecretKey:
      "ã·ã¼ã¯ã¬ããã­ã¼ãç¡å¹ã§ããç¢ºèªãã¦åè©¦è¡ãã¦ãã ããã",
    enterUrlManually: "URLãæåã§å¥å",
    scanComputerQrUnavailableTitle: "PCã®QRã¹ã­ã£ã³ã¯å©ç¨ã§ãã¾ãã",
    scanComputerQrUnavailableBody:
      "ãã®ãµã¼ãã¼ã§ã¯ãã®ãµã¤ã³ã¤ã³æ¹æ³ãç¡å¹ã«ãªã£ã¦ãã¾ããä¸ã®å¥ã®æ¹æ³ã§ã¢ã«ã¦ã³ããå¾©åãã¦ãã ããã",
    scanComputerQrInstructions: "ãã½ã³ã³ã® Happierï¼è¨­å® â ã¹ãããè¿½å ï¼ã«è¡¨ç¤ºãããQRã³ã¼ããã¹ã­ã£ã³ãã¾ãã",
    scanComputerQrButton: "QRãã¹ã­ã£ã³ãã¦ãµã¤ã³ã¤ã³",
    waitingForApproval: "æ¿èªå¾ã¡â¦",
    showQrInstead: "ä»£ããã«QRã³ã¼ããè¡¨ç¤º",
    addPhoneQrInstructions: "Happier ã¢ãã¤ã«ã¢ããªã§ãã®QRã³ã¼ããã¹ã­ã£ã³ãã¦ãã¹ããã§ãµã¤ã³ã¤ã³ãã¾ãã",
    serverUrlNotEmbeddedTitle: "ã¹ããã§ãµã¼ãã¼ãè¨­å®",
    serverUrlNotEmbeddedBody:
      "ãã®QRã³ã¼ãã«ã¯ãµã¼ãã¼ã®URLãå«ãããã¾ããï¼localhost ã«è¨­å®ããã¦ããããï¼ãã¹ããã§ãè¨­å® â ãµã¼ãã¼ããéããã¹ããããå°éã§ããURLï¼LANã®IPãTailscaleã®URLãªã©ï¼ãè¿½å ãã¦ãããããä¸åº¦ã¹ã­ã£ã³ãã¦ãã ããã",
    pairingRequestTitle: "ãã¢ãªã³ã°è¦æ±",
    pairingRequestBody: "ã¹ããã«è¡¨ç¤ºãããã³ã¼ãã¨ä¸è´ãããã¨ãç¢ºèªãã¦ããæ¿èªãã¦ãã ããã",
    pairingAlreadyRequestedTitle: "ã³ã¼ãã¯ä½¿ç¨æ¸ã¿ã§ã",
    pairingAlreadyRequestedBody:
      "ãã®QRã³ã¼ãã¯å¥ã®ç«¯æ«ã§æ¢ã«ã¹ã­ã£ã³ããã¦ãã¾ãããã½ã³ã³å´ã§æ°ããã³ã¼ããçæãã¦ãã ããã",
    deviceLabel: "ããã¤ã¹",
    confirmCodeLabel: "ç¢ºèªã³ã¼ã",
    approveButton: "æ¿èª",
    generateNewQrCode: "æ°ããQRã³ã¼ããçæ",
    pairingQrExpired: "ãã®QRã³ã¼ãã¯æéåãã§ããæ°ããã³ã¼ããçæãã¦ãã ããã",
    openMachine: "ãã·ã³ãéã",
    terminalUrlPlaceholder: "happier://terminal?...",
    accountUrlPlaceholder: "happier:///account?...",
    restoreQrInstructions:
      "ãã§ã«ãµã¤ã³ã¤ã³ãã¦ããç«¯æ«ã§ãè¨­å® â ã¢ã«ã¦ã³ã ã«ç§»åãã¦ãã®QRã³ã¼ããã¹ã­ã£ã³ãã¦ãã ããã",
    externalAuthVerifiedTitle: ({ provider }: { provider: string }) =>
      `${provider} ã®èªè¨¼ãå®äºãã¾ãã`,
    externalAuthVerifiedBody: ({ provider }: { provider: string }) =>
      `${provider} ã«ç´ã¥ãæ¢å­ã® Happier ã¢ã«ã¦ã³ããè¦ã¤ããã¾ããããã®ç«¯æ«ã§ãµã¤ã³ã¤ã³ãå®äºããã«ã¯ãQRã³ã¼ãã¾ãã¯ã·ã¼ã¯ã¬ããã­ã¼ã§ã¢ã«ã¦ã³ãã­ã¼ãå¾©åãã¦ãã ããã`,
    restoreWithSecretKeyInstead: "ç§å¯éµã§å¾©åãã",
    restoreWithSecretKeyDescription:
      "ã¢ã«ã¦ã³ãã¸ã®ã¢ã¯ã»ã¹ãå¾©åããã«ã¯ç§å¯éµãå¥åãã¦ãã ããã",
    lostAccessLink: "ã¢ã¯ã»ã¹ãå¤±ãã¾ãããï¼",
    lostAccessTitle: "ã¢ã«ã¦ã³ãã¸ã®ã¢ã¯ã»ã¹ãå¤±ãã¾ãããï¼",
    lostAccessBody:
      "ãã®ã¢ã«ã¦ã³ãã«ç´ã¥ããç«¯æ«ããªããã·ã¼ã¯ã¬ããã­ã¼ãå¤±ã£ãå ´åã¯ãæ¬äººç¢ºèªãã­ãã¤ãã¼ã§ã¢ã«ã¦ã³ãããªã»ããã§ãã¾ããæ°ãã Happier ã¢ã«ã¦ã³ããä½æããã¾ããä»¥åã®æå·åãããå±¥æ­´ã¯å¾©åã§ãã¾ããã",
    lostAccessContinue: ({ provider }: { provider: string }) =>
      `${provider} ã§ç¶è¡`,
    lostAccessConfirmTitle: "ã¢ã«ã¦ã³ãããªã»ãããã¾ããï¼",
    lostAccessConfirmBody:
      "æ°ããã¢ã«ã¦ã³ããä½æãããã­ãã¤ãã¼ã®IDãåãªã³ã¯ãã¾ããä»¥åã®æå·åãããå±¥æ­´ã¯å¾©åã§ãã¾ããã",
    lostAccessConfirmButton: "ãªã»ãããã¦ç¶è¡",
    secretKeyPlaceholder: "XXXXX-XXXXX-XXXXX...",
    linkNewDeviceTitle: "æ°ããããã¤ã¹ããªã³ã¯",
    linkNewDeviceSubtitle: "æ°ããããã¤ã¹ã«è¡¨ç¤ºããã¦ããQRã³ã¼ããã¹ã­ã£ã³ãã¦ãã®ã¢ã«ã¦ã³ãã«ãªã³ã¯ãã¦ãã ãã",
    pairingConnectionWarningTitle: "ãµã¼ãã¼æªæ¥ç¶",
    pairingConnectionWarningBody: "ãã¢ãªã³ã°ã«ã¯ãµã¼ãã¼ã¸ã®æ¥ç¶ãå¿è¦ã§ããæ¥ç¶ãç¢ºèªããããå¥ã®ãµã¼ãã¼ã®ã³ã¼ããã¹ã­ã£ã³ãã¦ãã ããã",
    linkNewDeviceQrInstructions: "æ°ããããã¤ã¹ã§Happierãéãã¦QRã³ã¼ããè¡¨ç¤ºãã¦ãã ãã",
    scanQrCodeOnDevice: "QRã³ã¼ããã¹ã­ã£ã³",
    unsupported: {
      connectTitle: ({ name }: { name: string }) => `${name} ãæ¥ç¶`,
      runCommandInTerminal: "ã¿ã¼ããã«ã§æ¬¡ã®ã³ãã³ããå®è¡ãã¦ãã ãã:",
      runCommandInTerminalWithCommand: ({ command }: { command: string }) =>
        `ã¿ã¼ããã«ã§æ¬¡ã®ã³ãã³ããå®è¡ãã¦ãã ãã:\n\n${command}`,
      command: ({ name }: { name: string }) => `happier connect ${name}`,
    },
  },

  bugReports: {
    reportSession: "ãã®ã»ãã·ã§ã³ã®åé¡ãå ±å",
    sessionPickerTitle: "é¢é£ããã»ãã·ã§ã³",
    sessionPickerSubtitle: "ãã®å ±åã«é¢é£ããã»ãã·ã§ã³ãé¸ãã§ãã ããã",
    sessionPickerSearchPlaceholder: "ã»ãã·ã§ã³ãæ¤ç´¢",
    sessionPickerNoResults: "ä¸è´ããã»ãã·ã§ã³ãããã¾ãã",
    noRelatedSession: "é¢é£ããã»ãã·ã§ã³ãªã",
    composer: {
      scopeChanged: "é¸æããã¢ã«ã¦ã³ããå¤æ´ããã¾ãããè¨ºæ­æå ±ãæ·»ä»ããåã«ãã»ãã·ã§ã³ãé¸ã³ç´ãã¦ãã ããã",
      addMoreDetails: "è©³ç´°ãè¿½å ï¼ä»»æï¼",
      technicalInformation: "æè¡æå ±",
      relatedSession: "é¢é£ããã»ãã·ã§ã³ï¼ä»»æï¼",
      chooseSession: "ã»ãã·ã§ã³ãé¸æ",
      changeSession: "ã»ãã·ã§ã³ãå¤æ´",
      removeSession: "ã»ãã·ã§ã³ã®é¢é£ä»ããè§£é¤",
      selectedSession: "ã»ãã·ã§ã³ãé¸ææ¸ã¿",
      logOptions: {
        daemonTitle: "ã¢ããªã¨ãã¼ã¢ã³ã®ã­ã°",
        daemonDetail: "ã¢ããªã®åä½è¨é²ã¨ãé¸æããã³ã³ãã¥ã¼ã¿ã¼ããã³ãµã¼ãã¼ã®æ¥ç¶ã­ã°ã",
        sessionTitle: "Happier ã»ãã·ã§ã³ã­ã°",
        sessionDetail: "åé¡ã®èª¿æ»ã«å½¹ç«ã¤ã»ãã·ã§ã³ã®åä½è¨é²ã",
        providerTitle: "ãã­ãã¤ãã¼ã®ä¼è©±è¨é²",
        providerDetail: "å¿è¦ã«å¿ãã¦ããã­ãã¤ãã¼ã®ã»ãã·ã§ã³ã®ä¼è©±è¨é²ãå«ãã¾ãã",
        technicalOnly: "æè¡æå ±ã®ã¿",
        technicalOnlyDetail: "ãã®å ±åã«çã®ã­ã°ãå«ãã¾ããã",
      },
      collection: {
        collected: "æ·»ä»æ¸ã¿",
        unavailable: "å©ç¨ä¸å¯",
        disabled: "å«ããªã",
        unsupported: "ãããã®ã­ã°ãæ·»ä»ããã«ã¯ CLI ãæ´æ°ãã¦ãã ãã",
        skipped: "ã¹ã­ããæ¸ã¿",
        error: "åéã§ãã¾ããã§ãã",
      },
      alerts: {
        previewUnavailableTitle: "ãã¬ãã¥ã¼ã§ãã¾ãã",
        previewUnavailableBody: "è¨ºæ­ãã¬ãã¥ã¼ãä½æã§ãã¾ããã§ããã",
        submittedTitle: "ãã°ã¬ãã¼ããéä¿¡ãã¾ãã",
        submittedExistingIssueBody: ({ issueNumber, reportId }: { issueNumber: number; reportId: string }) =>
          `Issue #${issueNumber} ã«ã³ã¡ã³ããæç¨¿ãã¾ããã\n\nã¬ãã¼ãID: ${reportId}`,
        submittedNewIssueBody: ({ issueNumber, reportId }: { issueNumber: number; reportId: string }) =>
          `Issue #${issueNumber} ãä½æãã¾ããã\n\nã¬ãã¼ãID: ${reportId}`,
        submitFailedTitle: "éä¿¡ã«å¤±æãã¾ãã",
        submitFailedFallbackMessage: "ãã®ã¬ãã¼ããéä¿¡ã§ãã¾ããã§ããã",
        submitFailedBody: ({ message }: { message: string }) =>
          `${message}\n\nä»£ããã«ãäºåå¥åæ¸ã¿ã® GitHub Issue ãéãã¾ããï¼`,
        openFallbackIssueButton: "ä»£æ¿Issueãéã",
      },
      diagnostics: {
        title: "è¨ºæ­",
        subtitle: "å«ããåå®¹ãé¸æããéä¿¡åã«ãã¬ãã¥ã¼ã§ãã¾ãã",
        includeTitle: "è¨ºæ­ãå«ãã",
        includeSubtitle:
          "è¿éãªè¨ºæ­ã®ããããµãã¿ã¤ãºæ¸ã¿ã®ãããã°è³æãæ·»ä»ãã¾ãã",
        disabledByServerSuffix: "ï¼ãµã¼ãã¼ã«ããç¡å¹ï¼",
        pasteDoctorJson: {
          title: "CLI doctor JSONï¼ä»»æï¼",
          subtitle:
            "UIãããã·ã³ã«æ¥ç¶ã§ããªãå ´åãPCã§ `happier doctor --json` ãå®è¡ãã¦ããã«è²¼ãä»ãã¦ãã ããã",
          placeholder: '{ "capturedAt": "...", ... }',
          invalid: ({ error }: { error: string }) => `ç¡å¹ãª doctor JSON: ${error}`,
          valid: "doctor JSON ã¯æå¹ã«è¦ãã¾ããã¬ãã¼ãã«æ·»ä»ããã¾ãã",
        },
        previewButton: "è¨ºæ­ããã¬ãã¥ã¼",
        preview: {
          title: "è¨ºæ­ãã¬ãã¥ã¼",
          helper:
            "ãããã®ã¢ã¼ãã£ãã¡ã¯ãã¯ã¬ãã¼ãã¨ä¸ç·ã«ã¢ããã­ã¼ãããã¾ãï¼ãµãã¿ã¤ãºæ¸ã¿ã»ãµã¤ãºå¶éããï¼ãé ç®ãã¿ãããã¦åå®¹ãå¨æè¡¨ç¤ºãã¾ãã",
          empty: "éä¿¡ãããè¨ºæ­ã¢ã¼ãã£ãã¡ã¯ãã¯ããã¾ããã",
          openArtifactA11y: ({ filename }: { filename: string }) =>
            `ã${filename}ããéã`,
        },
        kinds: {
          app: {
            title: "ã¢ããªè¨ºæ­",
            detail:
              "ã¢ããªã®ã³ã³ã½ã¼ã«ã­ã°ãæè¿ã®æä½ãã»ãã·ã§ã³è¦ç´ã",
          },
          daemon: {
            title: "ãã¼ã¢ã³è¨ºæ­",
            detail:
              "ãã¼ã¢ã³ã®è¦ç´ã¨ãé¸æãããã·ã³ããã®æè¿ã®ãã¼ã¢ã³ã­ã°ã",
          },
          stackService: {
            title: "Stack ãµã¼ãã¹è¨ºæ­",
            detail: "Stack ã®ã³ã³ãã­ã¹ãã¨æè¿ã® Stack ã­ã°ï¼å©ç¨å¯è½ãªå ´åï¼ã",
          },
          server: {
            title: "ãµã¼ãã¼è¨ºæ­",
            detail: "ç¾å¨ã¢ã¯ãã£ããªãµã¼ãã¼ã®ã¹ãããã·ã§ããã",
          },
        },
      },
      issueDetails: {
        title: "åé¡ã®èª¬æ",
        subtitle: "ã¾ãã¯ã¿ã¤ãã«ã¨ç­ãèª¬æã ãã§å¤§ä¸å¤«ã§ãã",
        titleLabel: "ã¿ã¤ãã«ï¼å¿é ï¼",
        titlePlaceholder: "ç­ãã¿ã¤ãã«",
        githubUsernameLabel: "GitHub ã¦ã¼ã¶ã¼åï¼ä»»æï¼",
        githubUsernamePlaceholder: "issue æ¬æã®é£çµ¡åã¨ãã¦ä½¿ç¨ããã¾ã",
        summaryLabel: "ä½ãèµ·ãã¾ãããï¼ï¼å¿é ï¼",
        summaryPlaceholder: "ã©ã®ãããªåé¡ãèµ·ãããæãã¦ãã ããã",
        currentBehaviorLabel: "ç¾å¨ã®æåï¼ä»»æï¼",
        currentBehaviorPlaceholder: "å®éã«ã¯ä½ãèµ·ãã¾ããï¼",
        expectedBehaviorLabel: "æå¾ããæåï¼ä»»æï¼",
        expectedBehaviorPlaceholder: "ä»£ããã«ã©ããªãã¹ãã§ããï¼",
        reproductionStepsLabel: "åç¾æé ï¼ä»»æï¼",
        reproductionStepsPlaceholder:
          "1. Happier ãéã\n2. ã»ãã·ã§ã³ãéå§\n3. ...",
        whatChangedLabel: "æè¿ã®å¤æ´ç¹ï¼ä»»æï¼",
        whatChangedPlaceholder:
          "ã¢ãããã¼ããè¨­å®å¤æ´ãæ°ããã»ããã¢ããæé â¦",
      },
      similarIssues: {
        title: "éè¤ã®å¯è½æ§",
        subtitle:
          "ä¸è´ãããã®ãããã°ãæ°ãã Issue ãéãä»£ããã«ã³ã¡ã³ãã¨ãã¦æç¨¿ã§ãã¾ãã",
        searching: "Issue ãæ¤ç´¢ä¸­â¦",
        selectedTitle: ({ number }: { number: number }) => `Issue #${number} ãä½¿ç¨ä¸­`,
        selectedSubtitle: "ã¿ãããã¦æ°ãã Issue ã®ä½æã«æ»ãã¾ãã",
        useIssueA11y: ({ number }: { number: number }) => `Issue #${number} ãä½¿ç¨`,
        issueState: {
          open: "ãªã¼ãã³ä¸­ã® Issue",
          closed: "ã¯ã­ã¼ãºæ¸ã¿ã® Issue",
        },
      },
      frequencySeverity: {
        title: "é »åº¦ã¨éå¤§åº¦",
        frequencyLabel: "é »åº¦",
        severityLabel: "éå¤§åº¦",
        frequency: {
          always: "å¸¸ã«",
          often: "ãããã",
          sometimes: "ã¨ãã©ã",
          once: "ä¸åº¦ã ã",
        },
        severity: {
          blocker: "è´å½ç",
          high: "é«",
          medium: "ä¸­",
          low: "ä½",
        },
      },
      environment: {
        title: "ç°å¢ï¼ç·¨éå¯ï¼",
        appVersionLabel: "ã¢ããªçæ¬",
        platformLabel: "ãã©ãããã©ã¼ã ",
        osVersionLabel: "OS ãã¼ã¸ã§ã³",
        deviceModelLabel: "ããã¤ã¹ã¢ãã«",
        serverUrlLabel: "ãµã¼ãã¼ URL",
        serverVersionLabel: "ãµã¼ãã¼çæ¬ï¼ä»»æï¼",
        deploymentTypeLabel: "ããã­ã¤ç¨®å¥",
        deploymentType: {
          cloud: "ã¯ã©ã¦ã",
          selfHosted: "ã»ã«ããã¹ã",
          enterprise: "ã¨ã³ã¿ã¼ãã©ã¤ãº",
        },
      },
      consent: {
        title: "éä¿¡ããåã«",
        understandTitle: "ãã®å ±åã¨é¸æããè¨ºæ­æå ±ãå±æãã",
        understandSubtitle: "å ±åã®æç« ã¯å¬éããã¾ããè¨ºæ­ã®æ·»ä»ãã¡ã¤ã«ã¯ Happier ã®ã¡ã³ããã¼ã«éå¬éã§éä¿¡ããã¾ããã»ãã·ã§ã³ã­ã°ã«ã¯ä¼è©±ã®æç²ãå«ã¾ãããã¨ãããã¾ãã",
      },
      submit: {
        requiredFieldsHint: "å¿é é ç®ãå¥åããã¨éä¿¡ã§ããããã«ãªãã¾ãã",
        submitting: "éä¿¡ä¸­â¦",
        addToIssue: ({ number }: { number: number }) => `Issue #${number} ã«è¿½å `,
        submitNew: "ãã°ã¬ãã¼ããéä¿¡",
      },
    },
  },

  memorySearchSettings: {
    disabled: {
      footer: "æ©è½ã§ã¡ã¢ãªæ¤ç´¢ãæå¹ã«ãã¦ãã­ã¼ã«ã«ã®ã¤ã³ããã¯ã¹ãè¨­å®ã§ãã¾ãã",
      title: "ã¡ã¢ãªæ¤ç´¢ã¯ç¡å¹ã§ã",
      subtitle: "è¨­å® â æ©è½ ãã memory.search ãæå¹ã«ãã¦ãã ãã",
      openFeatureSettings: "æ©è½è¨­å®ãéã",
      alertTitle: "ã¡ã¢ãªæ¤ç´¢ãç¡å¹ã§ã",
      alertBody: "è¨­å® â æ©è½ ã§ memory.search ãæå¹ã«ãã¦ãã ããã",
    },
    enabled: {
      title: "æå¹",
      subtitle: "ãã®ãã·ã³ä¸ã§ã­ã¼ã«ã«ã¤ã³ããã¯ã¹ãæ§ç¯ã»ç¶­æãã¾ã",
      footer:
        "æå¹ã«ããã¨ãHappier ã¯å¾©å·ããããã©ã³ã¹ã¯ãªããããç«¯æ«åã¤ã³ããã¯ã¹ãä½æãããã°ããæ³èµ·ã¨æ¤ç´¢ãå¯è½ã«ãã¾ãã",
    },
    budgets: {
      groupTitle: "ãã£ã¹ã¯äºç®",
      groupFooter:
        "ã­ã¼ã«ã«ã®ã¡ã¢ãªç´¢å¼ãä½¿ç¨ã§ãããã£ã¹ã¯å®¹éãå¶éãã¾ãï¼å¯è½ãªç¯å²ã§åé¤ãã¾ãï¼ã",
      mbLabel: ({ mb }: { mb: number }) => `${mb} MB`,
      lightTitle: "ã©ã¤ãç´¢å¼ã®äºç®",
      lightPromptTitle: "ã©ã¤ãç´¢å¼ã®äºç®",
      lightPromptBody:
        "ãã®ç«¯æ«ã®ã©ã¤ãï¼è¦ç´ã·ã£ã¼ãï¼ç´¢å¼ã®æå¤§MBã",
      deepTitle: "ãã£ã¼ãç´¢å¼ã®äºç®",
      deepPromptTitle: "ãã£ã¼ãç´¢å¼ã®äºç®",
      deepPromptBody: "ãã®ç«¯æ«ã®ãã£ã¼ãï¼ãã£ã³ã¯ï¼ç´¢å¼ã®æå¤§MBã",
    },
    privacy: {
      groupTitle: "ãã©ã¤ãã·ã¼",
      groupFooter:
        "ã¡ã¢ãªæ¤ç´¢ãç¡å¹ã«ããã¨ãã«ãã­ã¼ã«ã«ã®æ´¾çã¤ã³ããã¯ã¹ã¨ã¢ãã«ã­ã£ãã·ã¥ãåé¤ãã¾ãã",
      deleteOnDisableTitle: "ç¡å¹åæã«åé¤",
      deleteOnDisableSubtitle:
        "ã¡ã¢ãªæ¤ç´¢ããªãã«ããã¨ãã«ã­ã¼ã«ã«ã®ã¤ã³ããã¯ã¹ã¨ã­ã£ãã·ã¥ãåé¤ãã¾ã",
    },
    screen: {
      machineLabel: ({ machine }: { machine: string }) => `ãã·ã³: ${machine}`,
      searchPlaceholder: "ã¡ã¢ãªãæ¤ç´¢",
      enableLocalSearch: "ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢ãæå¹å",
      emptyResults: "ã¾ã ã¡ã¢ãªçµæã¯ããã¾ãã",
    },
        status: {
            title: "ã­ã¼ã«ã«ã¤ã³ããã¯ã¹ã®ç¶æ",
            diskUsageTitle: "ãã£ã¹ã¯ä½¿ç¨é",
            disabled: "ãã®ãã·ã³ã§ã¯ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢ã¯ç¡å¹ã§ã",
            empty: "ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢ã¯æå¹ã§ãããæ¤ç´¢å¯è½ãªã³ã³ãã³ãã¯ã¾ã ã¤ã³ããã¯ã¹ããã¦ãã¾ãã",
            indexing: "ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢ããã©ã³ã¹ã¯ãªããåå®¹ãã¤ã³ããã¯ã¹ãã¦ãã¾ã",
            waiting: "ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢ã¯æ¬¡ã®ã¤ã³ããã¯ã¹å®è¡ãå¾æ©ãã¦ãã¾ã",
            error: "ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢ã«å¯¾å¿ãå¿è¦ã§ã",
            readyLight: "ãã®ãã·ã³ã§ã©ã¤ãã¤ã³ããã¯ã¹ãæºåå®äº",
            readyDeep: "ãã®ãã·ã³ã§ãã£ã¼ãã¤ã³ããã¯ã¹ãæºåå®äº",
            unavailableLight: "ãã®ãã·ã³ã§ã¯ã©ã¤ãã¤ã³ããã¯ã¹ãã¾ã æºåã§ãã¦ãã¾ãã",
            unavailableDeep: "ãã®ãã·ã³ã§ã¯ãã£ã¼ãã¤ã³ããã¯ã¹ãã¾ã æºåã§ãã¦ãã¾ãã",
            diskUsage: ({ lightMb, deepMb }: { lightMb: number; deepMb: number }) => `Light ${lightMb} MB Â· Deep ${deepMb} MB`,
            diskUsageFormatted: ({ light, deep }: { light: string; deep: string }) => `Light ${light} Â· Deep ${deep}`,
            diskUsageUnavailable: "ãã£ã¹ã¯ä½¿ç¨éã¯å©ç¨ã§ãã¾ãã",
            ...memoryEmbeddingsTranslationExtension.status,
        },
    machine: {
      title: "ãã·ã³",
      changeTitle: "ãã·ã³ãå¤æ´",
      noMachine: "ãã·ã³ãªã",
    },
    indexMode: {
      title: "ã¤ã³ããã¯ã¹ã¢ã¼ã",
      footer:
        "ã©ã¤ãã¢ã¼ãã¯å°ããªè¦ç´ã·ã£ã¼ãã®ã¿ãä¿å­ãã¾ãããã£ã¼ãã¢ã¼ãã¯ããå¤ãè¦ã¤ãããã¾ããããã£ã¹ã¯ãå¤ãä½¿ç¨ãã¾ãã",
      triggerTitle: "ã¢ã¼ã",
      options: {
        lightTitle: "ã©ã¤ãï¼ããããï¼",
        lightSubtitle: "è¦ç´ã·ã£ã¼ãã®ã¿",
        deepTitle: "ãã£ã¼ã",
        deepSubtitle: "ã¡ãã»ã¼ã¸ã®ãã£ã³ã¯ãã­ã¼ã«ã«ã§ã¤ã³ããã¯ã¹å",
      },
    },
    backfill: {
      title: "ããã¯ãã£ã«",
      footer:
        "ã­ã¼ã«ã«ã¡ã¢ãªãæå¹åããã¨ãã«ãã©ãã¾ã§å±¥æ­´ãã¤ã³ããã¯ã¹åããããè¨­å®ãã¾ãã",
      triggerTitle: "ããªã·ã¼",
      options: {
        newOnlyTitle: "æ°è¦ã®ã¿ï¼ããããï¼",
        newOnlySubtitle: "æå¹åä»¥éã«ä½æãããåå®¹ã®ã¿ãã¤ã³ããã¯ã¹å",
        last30DaysTitle: "éå»30æ¥",
        last30DaysSubtitle: "æè¿ã®ã»ãã·ã§ã³ãããã¯ãã£ã«",
        allHistoryTitle: "å¨å±¥æ­´",
        allHistorySubtitle: "ãã¹ã¦ãããã¯ãã£ã«ï¼æéããããå ´åãããã¾ãï¼",
      },
    },
    indexContents: {
      groupTitle: "ã¤ã³ããã¯ã¹åå®¹",
      title: "æ¤ç´¢å¯è½ãªã³ã³ãã³ã",
      subtitle: ({ sessions, lightShards, deepChunks }: { sessions: number; lightShards: number; deepChunks: number }) =>
        `${sessions}ä»¶ã®ã»ãã·ã§ã³ Â· ${lightShards}ä»¶ã®ã©ã¤ãã·ã£ã¼ã Â· ${deepChunks}ä»¶ã®ãã£ã¼ããã£ã³ã¯`,
    },
    queue: {
      groupTitle: "ããã¯ãã£ã«ã¨ã­ã¥ã¼",
      title: "ã¤ã³ããã¯ã¹ã­ã¥ã¼",
      subtitle: ({ selected, queued, indexing, indexed, empty, failed, waiting }: { selected: number; queued: number; indexing: number; indexed: number; empty: number; failed: number; waiting: number }) =>
        `${selected}ä»¶é¸æ Â· ${queued}ä»¶ã­ã¥ã¼æ¸ã¿ Â· ${indexing}ä»¶ã¤ã³ããã¯ã¹ä¸­ Â· ${indexed}ä»¶ã¤ã³ããã¯ã¹æ¸ã¿ Â· ${empty}ä»¶ç©º Â· ${failed}ä»¶å¤±æ Â· ${waiting}ä»¶å¾æ©ä¸­`,
      workerPhase: ({ phase }: { phase: string }) => `ç¾å¨ã®ãã§ã¼ãº: ${phase}`,
    },
    lastRun: {
      groupTitle: "ååã®ã¤ã³ããã¯ã¹å®è¡",
      title: "ååã®å®è¡",
      subtitle: ({ considered, processed, semanticRows, failures }: { considered: number; processed: number; semanticRows: number; failures: number }) =>
        `${considered}ä»¶ç¢ºèª Â· ${processed}ä»¶å¦çæ¸ã¿ Â· ${semanticRows}ä»¶ã®ã»ãã³ãã£ãã¯è¡ Â· ${failures}ä»¶å¤±æ`,
    },
    coverage: {
      title: "ã³ã³ãã³ãç¯å²",
      footer: "é¸æããã»ãã·ã§ã³åã§ã©ã®æå³çãªãã©ã³ã¹ã¯ãªããåå®¹ãã¤ã³ããã¯ã¹ããããå¶å¾¡ãã¾ãã",
      triggerTitle: "ç¯å²",
      options: {
        fullTitle: "é¸æãããã¹ã¦ã®å±¥æ­´",
        fullSubtitle: "é¸æãããã¹ã¦ã®ã¦ã¼ã¶ã¼ããã³ã¢ã·ã¹ã¿ã³ãã®ã¡ãã»ã¼ã¸ãã¤ã³ããã¯ã¹ãã",
        latestMessagesTitle: "ææ°ã¡ãã»ã¼ã¸",
        latestMessagesSubtitle: "ã»ãã·ã§ã³ãã¨ã«æè¿ã®æå³çã¡ãã»ã¼ã¸ãä¸éä»ãã§ã¤ã³ããã¯ã¹ãã",
        latestDaysTitle: "æè¿ã®æ¥æ°",
        latestDaysSubtitle: "æè¿ã®æ¥æ°ç¯å²ããæå³çã¡ãã»ã¼ã¸ãã¤ã³ããã¯ã¹ãã",
        sinceEnabledTitle: "æå¹åä»¥é",
        sinceEnabledSubtitle: "ã­ã¼ã«ã«ã¡ã¢ãªãæå¹ã«ããå¾ã«ä½æãããã³ã³ãã³ããã¤ã³ããã¯ã¹ãã",
      },
    },
    contentPolicy: {
      title: "ã¤ã³ããã¯ã¹å¯¾è±¡ã³ã³ãã³ã",
      footer: "ã¦ã¼ã¶ã¼ã¨ã¢ã·ã¹ã¿ã³ãã®ã¡ãã»ã¼ã¸ã¯æ¢å®ã§ã¤ã³ããã¯ã¹ããã¾ããæ©å¯æ§ã®é«ããã­ãã¤ãã¼è©³ç´°ã¯ãæç¤ºçã«æå¹ã«ããªãéãå«ã¾ãã¾ããã",
      userMessagesTitle: "ã¦ã¼ã¶ã¼ã¡ãã»ã¼ã¸",
      userMessagesSubtitle: "ããªããæ¸ãããã­ã³ããã¨è¿ä¿¡ãå«ãã",
      assistantMessagesTitle: "ã¢ã·ã¹ã¿ã³ãã¡ãã»ã¼ã¸",
      assistantMessagesSubtitle: "ã¢ã·ã¹ã¿ã³ãã®æçµå¿ç­ãå«ãã",
      reasoningTitle: "æ¨è«",
      reasoningSubtitle: "ãã¼ã¢ã³ãå¯¾å¿ãã¦ããå ´åã®ã¿æ¨è«ãµããªã¼ãå«ãã",
      toolSummariesTitle: "ãã¼ã«ãµããªã¼",
      toolSummariesSubtitle: "ãã¼ã«æ´»åã®ãµãã¿ã¤ãºæ¸ã¿ãµããªã¼ãå«ãã",
      toolOutputsTitle: "æªå å·¥ã®ãã¼ã«åºå",
      toolOutputsSubtitle: "ã­ã¼ã«ã«ã¤ã³ããã¯ã¹ã«æªå å·¥ã®ãã¼ã«åºåãã­ã¹ããå«ãããå ´åä»¥å¤ã¯ç¡å¹ã®ã¾ã¾ã«ãã¾ã",
    },
    hints: {
      title: "ã¡ã¢ãªãã³ãçæ",
      footer:
        "ã©ã¤ãã¡ã¢ãªæ¤ç´¢ç¨ã®è¦ç´ã·ã£ã¼ããã©ã®ããã«çæããããè¨­å®ãã¾ãã",
      backend: {
        title: "è¦ç´ããã¯ã¨ã³ã",
        promptTitle: "è¦ç´ããã¯ã¨ã³ã",
        promptBody:
          "å®è¡ã©ã³ã®ããã¯ã¨ã³ãIDãå¥åãã¦ãã ããï¼ä¾: claude, codexï¼ã",
      },
      model: {
        title: "è¦ç´ã¢ãã«",
        promptTitle: "è¦ç´ã¢ãã«",
        promptBody: "ããã¯ã¨ã³ãã¸æ¸¡ãã¢ãã«IDãå¥åãã¦ãã ããã",
      },
      permissions: {
        triggerTitle: "è¦ç´æ¨©é",
        options: {
          noToolsTitle: "ãã¼ã«ãªãï¼ããããï¼",
          noToolsSubtitle: "ãã­ã¹ãã®ã¿è¦ç´",
          readOnlyTitle: "èª­ã¿åãå°ç¨",
          readOnlySubtitle: "å¯¾å¿ãã¦ããå ´åã¯ãå¤æ´ããªããã¼ã«ãè¨±å¯",
        },
      },
    },
    embeddings: {
      modelTitle: "åãè¾¼ã¿ã¢ãã«",
      promptBody: "ã­ã¼ã«ã«ã® transformers ã¢ãã« ID ãå¥åãã¦ãã ããã",
      modelPlaceholder: "Xenova/all-MiniLM-L6-v2",
      ...memoryEmbeddingsTranslationExtension.embeddings,
    },
  },

  subAgentGuidance: {
    ruleEditor: {
      header: {
        newRule: "æ°ããã«ã¼ã«",
        editRule: "ã«ã¼ã«ãç·¨é",
      },
      enabled: {
        title: "æå¹",
      },
      enabledState: {
        enabled: "æå¹",
        disabled: "ç¡å¹",
      },
      common: {
        noPreference: "æå®ãªã",
      },
      titleField: {
        label: "ã¿ã¤ãã«ï¼ä»»æï¼",
        placeholder: "ä¾: UIä½æ¥­",
      },
      descriptionField: {
        label: "ãã¤ã¨ã¼ã¸ã§ã³ããå§ä»»ãã¹ãã§ããï¼",
        placeholder: "ãã¤/ã©ã®ããã«å§ä»»ããããè¨å¥â¦",
      },
      backendPicker: {
        title: "å¯¾è±¡ããã¯ã¨ã³ãï¼ä»»æï¼",
        searchPlaceholder: "ããã¯ã¨ã³ããæ¤ç´¢",
        noPreference: {
          subtitle: "ããã¯ã¨ã³ãã¯ã¨ã¼ã¸ã§ã³ãã«ä»»ãã¾ãã",
        },
      },
      modelPicker: {
        title: "å¯¾è±¡ã¢ãã«ï¼ä»»æï¼",
        searchPlaceholder: "ã¢ãã«ãæ¤ç´¢",
        noPreference: {
          subtitle: "æ¢å®ã®ã¢ãã«ã¯ããã¯ã¨ã³ãã«ä»»ãã¾ãã",
        },
      },
      intent: {
        title: "æ¨å¥¨ã¤ã³ãã³ãï¼ä»»æï¼",
        noPreference: {
          subtitle: "ã¤ã³ãã³ãã¯ã¨ã¼ã¸ã§ã³ãã«ä»»ãã¾ãã",
        },
        options: {
          review: {
            title: "ã¬ãã¥ã¼",
            subtitle: "ã³ã¼ãã¬ãã¥ã¼ / æè¦ã",
          },
          plan: {
            title: "ãã©ã³",
            subtitle: "è¨ç» / ã¢ã¼ã­ãã¯ãã£ã",
          },
          delegate: {
            title: "å§ä»»",
            subtitle: "å§ä»» / å®è¡ã",
          },
        },
      },
      exampleToolCalls: {
        label: "ãã¼ã«å¼ã³åºãä¾ï¼ä»»æã1è¡ã«1ã¤ï¼",
        placeholder: "ä¾: execution.run.start â¦",
      },
    },
        settings: {
      groupTitle: "ãµãã¨ã¼ã¸ã§ã³ã",
      disabled: {
        footer:
          "Execution Runs ãç¡å¹ã§ããè¨­å® â æ©è½ ã§ Execution Runs ãæå¹ã«ãã¦ãå§ä»»ã¬ã¤ãã³ã¹ãå©ç¨ãã¦ãã ããã",
        enableExecutionRuns: {
          title: "Execution Runs ãæå¹å",
          subtitle: "æ©è½è¨­å®ãéã",
        },
      },
      footer:
        "ã«ã¼ã«ã¯ã·ã¹ãã ãã­ã³ããã«è¿½å ãããã¡ã¤ã³ã¨ã¼ã¸ã§ã³ãããµãã¨ã¼ã¸ã§ã³ãå®è¡ã®å¥½ã¿ï¼ãã¤ã»ã©ã®ããã«ï¼ãææ¡ã§ããããã«ãã¾ãã",
      overview: {
        groupTitle: "æ¦è¦",
        footer:
          "ãã®ãã¼ã¸ã§ã¯ãµãã¨ã¼ã¸ã§ã³ãåãã¬ã¤ãã³ã¹ãè¨­å®ããé¢é£ãããã­ãã¤ãã¼ãããã¯ã¨ã³ããã»ãã·ã§ã³è¨­å®ã¸ç§»åã§ãã¾ãã",
        explainerTitle: "ãã®ãã¼ã¸ã§å¶å¾¡ããåå®¹",
        explainerSubtitle:
          "ãµãã¨ã¼ã¸ã§ã³ãåãã®å§ä»»ã¬ã¤ãã³ã¹ã¨ããã­ãã¤ãã¼åºæã®ãµãã¨ã¼ã¸ã§ã³ãè¨­å®ã¸ã®ãªã³ã¯ã§ãã",
        happierStatusTitle: "ãµãã¨ã¼ã¸ã§ã³ã",
        happierStatusEnabledSubtitle:
          "æå¹ã§ããå¯¾å¿ã»ãã·ã§ã³ãããµãã¨ã¼ã¸ã§ã³ããèµ·åã§ãã¾ãã",
        happierStatusDisabledSubtitle:
          "ç¡å¹ã§ããæ©è½è¨­å®ãéãã¦ãµãã¨ã¼ã¸ã§ã³ããæå¹ã«ãã¦ãã ããã",
      },
      related: {
        groupTitle: "é¢é£è¨­å®",
        footer:
          "ãµãã¨ã¼ã¸ã§ã³ãã®èµ·åã¨å¶å¾¡ã¯ãã»ãã·ã§ã³åä½ããã­ãã¤ãã¼ãè¨­å®æ¸ã¿ããã¯ã¨ã³ãã«ãä¾å­ãã¾ãã",
        sessionTitle: "ã»ãã·ã§ã³åä½",
        sessionSubtitle:
          "ã¡ãã»ã¼ã¸éä¿¡ãå¿ããã¨ãã®èªå°ããªãã¬ã¤/åéã®åä½ã",
        providersTitle: "ãã­ãã¤ãã¼",
        providersSubtitle:
          "ãã­ãã¤ãã¼åºæã®èªè¨¼ãã©ã³ã¿ã¤ã ãã¨ã¼ã¸ã§ã³ãè¨­å®ã",
        backendsTitle: "ACP ã«ã¿ã­ã°",
        backendsSubtitle: "è¨­å®æ¸ã¿ããã¯ã¨ã³ãã¨ã«ã¹ã¿ã èµ·ååã",
      },
      enableInjection: {
        title: "Happier å®è¡ã®æç¤º",
        subtitle: "ãªãã«ããã¨ããã¤ãã£ãåªåã«ã¼ãã£ã³ã°ã¨ Happier å®è¡ã®ä»çµã¿ãã³ã¼ãã£ã³ã°ã¨ã¼ã¸ã§ã³ãã®ã·ã¹ãã ãã­ã³ããããåé¤ããã¾ãã",
      },
      notifyParentOnCompletion: { title: 'å®è¡å®äºæã«è¦ªã¸éç¥', subtitle: 'è¦ªã¨ã¼ã¸ã§ã³ãã«æ§é åãããå®äºã¤ãã³ããéä¿¡ãã¾ãã' },
      characterBudget: {
        title: "ã«ã¹ã¿ã ã«ã¼ã«ã®æå­æ°ä¸é",
        subtitle: ({ value }: { value: string }) => `${value} æå­`,
        promptTitle: "ã«ã¹ã¿ã ã«ã¼ã«ã®æå­æ°ä¸é",
        promptBody: "ã·ã¹ãã ãã­ã³ããåã®ã«ã¹ã¿ã å®è¡ã«ã¼ã«ã«ä½¿ç¨ããæå¤§æå­æ°ã",
      },
      rules: {
        groupTitle: "ã¬ã¤ãã³ã¹ã«ã¼ã«",
        footerEnabled:
          "ã«ã¼ã«ãã¿ãããã¦ç·¨éãã¾ããã¨ã¼ã¸ã§ã³ãã¯å§ä»»ã®ãã³ãã¨ãã¦ä½¿ç¨ãã¾ãã",
        footerDisabled: "æ³¨å¥ãæå¹ã«ãã¦ã«ã¼ã«ãæå¹åãã¾ãã",
        emptyTitle: "ã«ã¼ã«ã¯ã¾ã ããã¾ãã",
        emptySubtitle: "å§ä»»ã®ããã®ã«ã¼ã«ãè¿½å ãã¾ãã",
        addRuleTitle: "ã«ã¼ã«ãè¿½å ",
        addRuleSubtitle: "æ°ããã¬ã¤ãã³ã¹ã«ã¼ã«ãä½æ",
        untitled: "ç¡é¡ã®ã«ã¼ã«",
        descriptionFallback: "å§ä»»ããæ¡ä»¶ãè¨å¥ãã¦ãã ããã",
        tapToEdit: "ã¿ãããã¦ç·¨é",
        meta: {
          target: ({ value }: { value: string }) => `å¯¾è±¡: ${value}`,
          model: ({ value }: { value: string }) => `ã¢ãã«: ${value}`,
          intent: ({ value }: { value: string }) => `ã¤ã³ãã³ã: ${value}`,
        },
      },
      preview: {
        title: "ãã¬ãã¥ã¼",
        footer:
          "ããã¯ã·ã¹ãã ãã­ã³ããã«è¿½å ãããï¼åãè©°ããããï¼ãã­ã¹ãã§ãã",
        systemPromptLabel: "ã·ã¹ãã ãã­ã³ããï¼è¿½å ï¼",
      },
      providers: {
        claude: {
          title: "Claude ã®ãã¼ã ã¨ã¼ã¸ã§ã³ã",
          footer: "ãã­ãã¤ãã¼åºæã®ãµãã¨ã¼ã¸ã§ã³ãåä½ã¯ããã­ãã¤ãã¼è¨­å®ç»é¢ã§ç®¡çããã¾ãã",
          openTitle: "Claude ã®ãµãã¨ã¼ã¸ã§ã³ããªãã·ã§ã³",
          openSubtitle: "Agent Teams ãªã©ãClaude åºæã®ãµãã¨ã¼ã¸ã§ã³ãåä½ãç®¡çãã¾ãã",
        },
      },
    },
  },

  settings: {
    title: "è¨­å®",

    // Main settings hub category groups
    profileAndAccount: 'ãã­ãã£ã¼ã«ã¨ã¢ã«ã¦ã³ã',
    aiAndAgents: 'AI ã¨ã¨ã¼ã¸ã§ã³ã',
    sessionsBehavior: 'ã»ãã·ã§ã³ã¨åä½',
    general: 'ä¸è¬',
    filesAndSourceControl: 'ãã¡ã¤ã«ã¨ã½ã¼ã¹ç®¡ç',
    system: 'ã·ã¹ãã ',

    // Renamed / promoted items
    sessions: 'ã»ãã·ã§ã³',
    transcript: 'ãã©ã³ã¹ã¯ãªãã',
    transcriptSubtitle: 'æèããã¼ã«è¡¨ç¤ºãã³ã¼ãè¡¨ç¤º',
    permissions: 'æ¨©é',
    permissionsSubtitle: 'æ¨©éã¢ã¼ãã¨æ¿èªã®åä½',
    filesSourceControl: 'ãã¡ã¤ã«ã¨ã½ã¼ã¹ç®¡ç',
    filesSourceControlSubtitle: 'ã¨ãã£ã¿ãå·®åãã½ã¼ã¹ç®¡çé£æº',
    workspaces: 'ã¯ã¼ã¯ã¹ãã¼ã¹',
    workspacesSubtitle: 'ãªã³ã¯æ¸ã¿ã¯ã¼ã¯ã¹ãã¼ã¹ãå ´æããã§ãã¯ã¢ã¦ããç®¡ç',

    connectedAccounts: "æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ã",
    connectedAccountsDisabled: "æ¥ç¶ãµã¼ãã¹ã¯ç¡å¹ã«ãªã£ã¦ãã¾ãã",
    connectAccount: "ã¢ã«ã¦ã³ããæ¥ç¶",
    github: "GitHub",
    machines: "ãã·ã³",
    features: "æ©è½",
    social: "ã½ã¼ã·ã£ã«",
    account: "ã¢ã«ã¦ã³ã",
    accountSubtitle: "ã¢ã«ã¦ã³ãã®è©³ç´°ãç®¡ç",
    addYourPhone: "ã¹ãããè¿½å ",
    addYourPhoneSubtitle: "ã¹ããã§ãµã¤ã³ã¤ã³ããããã®QRã³ã¼ããè¡¨ç¤ºãã¾ã",
    addMachine: "ãã·ã³ãè¿½å ",
    machineSetupCurrentMachineTitle: "ãã®ã³ã³ãã¥ã¼ã¿ã¼",
    machineSetupCurrentMachineSubtitle: "ãã®ããã¤ã¹ã« Happier ãç´æ¥ã»ããã¢ãããã¾ã",
    machineSetupAdoptExistingTitle: "æ¢å­ã®ã¤ã³ã¹ãã¼ã«ãä½¿ç¨",
    machineSetupAdoptExistingSubtitle: "ãã®ã³ã³ãã¥ã¼ã¿ã¼ã®æ¢å­ã®ãã¼ã¢ã³/ãµã¼ãã¹è¨­å®ãä½¿ãã¾ã",
    machineSetupAdoptExistingProgressTitle: "æ¢å­ã®ã¤ã³ã¹ãã¼ã«ãç¢ºèªãã¦ãã¾ã",
    machineSetupAdoptExistingNotReady: "ä½¿ç¨å¯è½ãªã¤ã³ã¹ãã¼ã«ãè¦ã¤ããã¾ããã§ããããã®ã³ã³ãã¥ã¼ã¿ã¼ã®ã»ããã¢ãããéå§ãã¦ãã ããã",
    machineSetupSshMachineTitle: "SSH çµç±ã®ãªã¢ã¼ããã·ã³",
    machineSetupSshMachineSubtitle: "SSH ã§éçºç¨ããã¯ã¹ãVMãã¾ãã¯ãµã¼ãã¼ã«æ¥ç¶ãã¾ã",
    machineSetupStagesTitle: "æé ",
    machineSetupStageConnect: "æ¥ç¶ãã¦ã¢ã¯ã»ã¹ãæ¤è¨¼",
    machineSetupStageInstall: "Happier ãã¤ã³ã¹ãã¼ã«ãã¦ãã·ã³ããã¢ãªã³ã°",
    machineSetupStageFinish: "åèµã¿ã¼ããã«ã§ã»ããã¢ãããå®äº",
    machineSetupComingSoon: "ãã·ã³ã®ã»ããã¢ããã¯è¿æ¥å¯¾å¿äºå®ã§ãã",
    machineSetupTaskWaitingForInput: "å¥åå¾ã¡",
    machineSetupRemoteSshTargetLabel: "SSH æ¥ç¶å",
    machineSetupRemoteSshAgentAuthLabel: "SSH ã¨ã¼ã¸ã§ã³ããä½¿ã",
    machineSetupRemoteSshKeyFileAuthLabel: "ç§å¯éµãã¡ã¤ã«ãä½¿ã",
    machineSetupRemoteSshIdentityFileLabel: "ç§å¯éµãã¡ã¤ã«ã®ãã¹",
    machineSetupRemoteRelayRuntimeLabel: "ãªã¢ã¼ããã·ã³ã«ã Relay ã©ã³ã¿ã¤ã ãã¤ã³ã¹ãã¼ã«ãã",
    machineSetupRemoteRelayRuntimeTitle: "ãªã¢ã¼ã Relay ã©ã³ã¿ã¤ã ",
    machineSetupRemoteRelayRuntimeReadyTitle: "ãªã¢ã¼ããã·ã³ã§å©ç¨å¯è½",
    machineSetupRemoteRelayRuntimeReadySubtitle: "SSH ã»ããã¢ããä¸­ã« Relay ã©ã³ã¿ã¤ã ãã¤ã³ã¹ãã¼ã«ãã¾ãããæ¬¡ã®ãããã¯ã¼ã¯è¨­å®ã§ã¯ããã®ãã·ã³ã®ãªã¢ã¼ã Relay URL ãä½¿ã£ã¦ãã ããã",
    machineSetupRemoteRelayRuntimeUrlTitle: "ãªã¢ã¼ã Relay URL",
    machineSetupRemoteRelayKeepCurrentTitle: "ç¾å¨ã® Relay ãç¶­æ",
    machineSetupRemoteRelayKeepCurrentSubtitle: "åãæ¿ããã«ãã® Relay URL ãä¿å­ãã¾ãã",
    machineSetupRemoteRelaySwitchTitle: "ãã® Relay ã«åãæ¿ãã",
    machineSetupRemoteRelaySwitchSubtitle: "ä»ããåãæ¿ãã¦ãæ°ãã Relay ã§ã»ããã¢ãããç¶è¡ãã¾ãã",
    machineSetupRemoteRelaySwitchConfirmTitle: "Relay ãåãæ¿ãã¾ããï¼",
    machineSetupRemoteRelaySwitchConfirmBody: ({ relayUrl }: { relayUrl: string }) =>
      `Happier ã ${relayUrl} ã«åãæ¿ãã¦ã»ããã¢ãããç¶è¡ãã¾ããï¼`,
    machineSetupRemotePromptTrustAction: "ãã¹ãã­ã¼ãä¿¡é ¼ãã",
    machineSetupRemotePromptReplaceAction: "ä¿å­æ¸ã¿ã­ã¼ãç½®ãæãã",
    machineSetupRemotePromptApproveAction: "ãã¢ãªã³ã°ãæ¿èª",
    localRelayRuntime: {
      title: 'ã­ã¼ã«ã« Relay ã©ã³ã¿ã¤ã ',
      statusTitle: 'ã¹ãã¼ã¿ã¹',
      statusChecking: 'ã­ã¼ã«ã« Relay ã©ã³ã¿ã¤ã ãç¢ºèªãã¦ãã¾ã',
      statusNotInstalled: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã«ã¯ã¾ã ã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã',
      statusStopped: 'ã¤ã³ã¹ãã¼ã«æ¸ã¿ã§ãããç¾å¨ã¯å®è¡ããã¦ãã¾ãã',
      statusRunningHealthy: 'æ­£å¸¸ã«å®è¡ã»å¿ç­ãã¦ãã¾ã',
      statusRunningNeedsAttention: 'å®è¡ä¸­ã§ããããã«ã¹ãã§ãã¯ã§æ³¨æãå¿è¦ã§ã',
      versionTitle: 'ã¤ã³ã¹ãã¼ã«æ¸ã¿ãã¼ã¸ã§ã³',
      relayUrlTitle: 'ã­ã¼ã«ã« Relay URL',
      installOrUpdateAction: 'Relay ã©ã³ã¿ã¤ã ãã¤ã³ã¹ãã¼ã«ã¾ãã¯æ´æ°',
      startAction: 'Relay ã©ã³ã¿ã¤ã ãéå§',
      stopAction: 'Relay ã©ã³ã¿ã¤ã ãåæ­¢',
      refreshAction: 'Relay ã®ç¶æãæ´æ°',
      footer: 'ä»ã®ããã¤ã¹ãæ¥ç¶ããåã«ããã®ã³ã³ãã¥ã¼ã¿ã¼ã§åä½ããã»ã«ããã¹ã Relay ãç®¡çãã¾ãã',
      progressTitle: 'ã­ã¼ã«ã« Relay ã©ã³ã¿ã¤ã ãæ´æ°ãã¦ãã¾ã',
      progressStepInspect: 'ã­ã¼ã«ã« Relay ã©ã³ã¿ã¤ã ãç¢ºèª',
      progressStepHealth: 'Relay ã®ãã«ã¹ãç¢ºèª',
      progressStepInstall: 'Relay ã©ã³ã¿ã¤ã ãã¤ã³ã¹ãã¼ã«',
      progressStepStart: 'Relay ã©ã³ã¿ã¤ã ãéå§',
      progressStepStop: 'Relay ã©ã³ã¿ã¤ã ãåæ­¢',
    },
localTailscale: {
      title: 'Tailscale ã«ãããã©ã¤ãã¼ãã¢ã¯ã»ã¹',
      statusTitle: 'ã¹ãã¼ã¿ã¹',
      statusUnavailable: 'åã«ã­ã¼ã«ã« Relay ã©ã³ã¿ã¤ã ãèµ·åãã¦ãã ãã',
      statusIdle: 'ã¾ã æå¹åããã¦ãã¾ãã',
      statusWorking: 'å®å¨ãªãã©ã¤ãã¼ãã¢ã¯ã»ã¹ãè¨­å®ãã¦ãã¾ã',
      statusReady: 'ä»ã® tailnet ããã¤ã¹ããä½¿ç¨ã§ãã¾ã',
      statusInstallRequired: 'ç¶è¡ããã«ã¯ Tailscale ãã¤ã³ã¹ãã¼ã«ãã¦ãã ãã',
      statusLoginRequired: 'ç¶è¡ããã«ã¯ Tailscale ã«ãµã¤ã³ã¤ã³ãã¦ãã ãã',
      statusNeedsApproval: 'Tailscale ã®æ¿èªãå¾ã£ã¦ãã¾ã',
      shareableUrlTitle: 'å±æå¯è½ãªãã©ã¤ãã¼ã URL',
      approvalTitle: 'æ¿èªãå¿è¦ã§ã',
      approvalSubtitle: 'Tailscale ã®æ¿èªãã­ã¼ãå®äºãã¦ãããããã«æ»ã£ã¦ãã ããã',
      installTitle: 'ã¤ã³ã¹ãã¼ã«ãå¿è¦ã§ã',
      installSubtitle: 'Tailscale ãã¤ã³ã¹ãã¼ã«ãã¦ãããããã«æ»ã£ã¦ãã ããã',
      loginTitle: 'ãµã¤ã³ã¤ã³ãå¿è¦ã§ã',
      loginSubtitle: 'Tailscale ã®ãµã¤ã³ã¤ã³ãå®äºãã¦ãããããã«æ»ã£ã¦ãã ããã',
      enableAction: 'Tailscale ã§ãã©ã¤ãã¼ãã¢ã¯ã»ã¹ãæå¹å',
      refreshAction: 'ãã©ã¤ãã¼ãã¢ã¯ã»ã¹ãåç¢ºèª',
      openApprovalAction: 'Tailscale ã®æ¿èªãéã',
      openInstallAction: 'Tailscale ã®ãã¦ã³ã­ã¼ããéã',
      openLoginAction: 'Tailscale ã®ãµã¤ã³ã¤ã³ãéã',
      footer: 'ããã«ããã¢ã¯ã»ã¹ã¯ tailnet åã«éå®ããã¾ããã¹ãããå¥ã®ã³ã³ãã¥ã¼ã¿ã¼ãåã tailnet ã«åå ãã¦ããå¿è¦ãããã¾ãã',
      progressTitle: 'Tailscale ã®å®å¨ãªã¢ã¯ã»ã¹ãè¨­å®ãã¦ãã¾ã',
      progressStepDetect: 'Tailscale ã®å©ç¨å¯å¦ãç¢ºèª',
      progressStepInstall: 'Tailscale ãã¤ã³ã¹ãã¼ã«',
      progressStepLogin: 'Tailscale ã«ãµã¤ã³ã¤ã³',
      progressStepServeEnable: 'Relay ã®ãã©ã¤ãã¼ãã¢ã¯ã»ã¹ãæå¹å',
      progressStepVerifyUrl: 'å±æå¯è½ URL ãç¢ºèª',
    },
    systemTaskStepPrepare: "ã¿ã¹ã¯ãæºå",
    systemTaskStepInstallRuntime: "ã©ã³ã¿ã¤ã ãã¤ã³ã¹ãã¼ã«",
    systemTaskStepFinish: "ã»ããã¢ãããå®äº",
    systemTaskCurrentStepLabel: "ç¾å¨ã®æé ",
    systemTaskLatestUpdateLabel: "ææ°ã®æ´æ°",
    systemTaskBridgeUnavailable: "ãã®ãã«ãã§ã¯ã·ã¹ãã ã¿ã¹ã¯ãã¾ã å©ç¨ã§ãã¾ããã",
    systemTaskStartFailed: "ã·ã¹ãã ã¿ã¹ã¯ãéå§ã§ãã¾ããã§ããã",
    appearance: "å¤è¦³",
    appearanceSubtitle: "ã¢ããªã®è¦ãç®ãã«ã¹ã¿ãã¤ãº",
    voiceAssistant: "é³å£°ã¢ã·ã¹ã¿ã³ã",
    voiceAssistantSubtitle: "é³å£°æä½ã®è¨­å®",
    memorySearch: "ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢",
    memorySearchSubtitle: "éå»ã®ä¼è©±ãæ¤ç´¢ï¼ç«¯æ«åï¼",
    notifications: "éç¥",
    notificationsSubtitle: "ããã·ã¥éç¥ã®è¨­å®",
    attachments: "æ·»ä»ãã¡ã¤ã«",
    attachmentsSubtitle: "ãã¡ã¤ã«ã¢ããã­ã¼ãã®è¨­å®",
    sourceControl: "ãã¼ã¸ã§ã³ç®¡ç",
    sourceControlSubtitle: "ã³ãããæ¦ç¥ã¨ããã¯ã¨ã³ãæå",
    automations: "èªåå",
    automationsSubtitle: "ã¹ã±ã¸ã¥ã¼ã«æ¸ã¿ã»ãã·ã§ã³ã¨å®æå®è¡ãç®¡ç",
    executionRunsSubtitle: "è¤æ°ãã·ã³ã§ã®å®è¡",
    connectedServices: "æ¥ç¶æ¸ã¿ãµã¼ãã¹",
    connectedServicesSubtitle: "Claude/Codex ã®ãµãã¹ã¯ãªãã·ã§ã³ã¨ OAuth ãã­ãã¡ã¤ã«",
    channelBridges: "ãã£ã³ãã«ããªãã¸",
    channelBridgesSubtitle: "å¤é¨ãã£ããï¼Telegramï¼ãã»ãã·ã§ã³ã«æ¥ç¶",
    featuresTitle: "æ©è½",
    featuresSubtitle: "ã¢ããªæ©è½ã®æå¹/ç¡å¹ãåãæ¿ã",
    pets: "ããã",
    petsSubtitle: "Blink ã¨ãã®ããã¤ã¹ã®ãããã³ã³ãããªã³ãé¸æ",
    developer: "éçºè",
    developerTools: "éçºèãã¼ã«",
    about: "ãã®ã¢ããªã«ã¤ãã¦",
    actionsSettingsAboutSubtitle:
      "ã¢ã¯ã·ã§ã³ãã°ã­ã¼ãã«ã«ããµã¼ãã§ã¹ï¼UI/é³å£°/MCPï¼å¥ãéç½®ï¼UI åã®è¡¨ç¤ºå ´æï¼å¥ã«æå¹/ç¡å¹ã«ã§ãã¾ããç¡å¹åãããã¢ã¯ã·ã§ã³ã¯å®è¡æã«å®å¨å´ï¼ãã§ã¤ã«ã¯ã­ã¼ãºï¼ã§ãã­ãã¯ããã¾ãã",
    aboutFooter:
      "Happier Coderã¯Codexã¨Claude Codeã®ã¢ãã¤ã«ã¯ã©ã¤ã¢ã³ãã§ããããã©ã«ãã§ã¨ã³ããã¼ã¨ã³ãæå·åãããä»ã®ããã¤ã¹ã§ãã¢ã«ã¦ã³ããå¾©åã§ãã¾ããAnthropicã¨ã¯ææºãã¦ãã¾ããã",
    whatsNew: "æ°æ©è½",
    whatsNewSubtitle: "ææ°ã®ã¢ãããã¼ãã¨æ¹åãç¢ºèª",
    reportIssue: "åé¡ãå ±å",
    privacyPolicy: "ãã©ã¤ãã·ã¼ããªã·ã¼",
    termsOfService: "å©ç¨è¦ç´",
    rateUs: "Happier ãè©ä¾¡ãã",
    rateUsSubtitle: "ã¢ããªãæ°ã«å¥ã£ã¦ããã ããããç­ãè©ä¾¡ã§å¿æ´ãã¦ãã ãã",
    eula: "ä½¿ç¨è¨±è«¾å¥ç´",
    supportUs: "éçºãæ¯æ´",
    supportUsSubtitlePro: "ãæ¯æ´ãããã¨ããããã¾ãï¼",
    supportUsSubtitle: "ãã­ã¸ã§ã¯ãéçºãæ¯æ´",
    scanQrCodeToAuthenticate: "QRã³ã¼ããã¹ã­ã£ã³ãã¦ã¿ã¼ããã«ãæ¥ç¶",
    githubConnected: ({ login }: { login: string }) => `@${login}ã¨ãã¦æ¥ç¶ä¸­`,
    connectGithubAccount: "GitHubã¢ã«ã¦ã³ããæ¥ç¶",
    claudeAuthSuccess: "Claudeã¸ã®æ¥ç¶ã«æåãã¾ãã",
    exchangingTokens: "ãã¼ã¯ã³ãäº¤æä¸­...",
    usage: "ä½¿ç¨ç¶æ³",
    usageSubtitle: "APIä½¿ç¨éã¨ã³ã¹ããç¢ºèª",
    profiles: "ãã­ãã¡ã¤ã«",
    profilesSubtitle: "ã»ãã·ã§ã³ç¨ã®ç°å¢å¤æ°ãã­ãã¡ã¤ã«ãç®¡ç",
    secrets: "ã·ã¼ã¯ã¬ãã",
    secretsSubtitle: "ä¿å­ããã·ã¼ã¯ã¬ãããç®¡çï¼å¥åå¾ã¯åè¡¨ç¤ºããã¾ããï¼",
    terminal: "ã¿ã¼ããã«",
    session: "ã»ãã·ã§ã³",
    sessionSubtitleTmuxEnabled: "Tmux æå¹",
    sessionSubtitleMessageSendingAndTmux: "ã¡ãã»ã¼ã¸éä¿¡ã¨ tmux",
    actionsSubtitle: "åã¢ã¯ã·ã§ã³ãã¢ããªãé³å£°ãçµ±åã®ã©ãã«è¡¨ç¤ºããããé¸æãã¾ãã",
    prompts: "ãã­ã³ããã¨ã¹ã­ã«",
    promptsSubtitle: "ãã­ã³ããã©ã¤ãã©ãªããã³ãã¬ã¼ããã¹ã¿ãã¯",
    servers: "Relay",
    serversSubtitle: "ä¿å­æ¸ã¿ Relayãã°ã«ã¼ããæ¢å®å¤",
			    systemStatus: "ã·ã¹ãã ç¶æ",
			    systemStatusSubtitle: "Relayãã¢ã«ã¦ã³ãããã·ã³ããã¼ã¢ã³",
		    mcpServers: "MCP ãµã¼ãã¼",
		    mcpServersSubtitle: "MCP ãµã¼ãã¼ã¨ãã¤ã³ãã£ã³ã°ãç®¡çãã¾ã",
		    mcpServersComingSoon: "MCP ãµã¼ãã¼è¨­å®ã¯è¿æ¥å¯¾å¿äºå®ã§ãã",
		    mcpServersStrictMode: "å³æ ¼ã¢ã¼ã",
		    mcpServersStrictModeSubtitle: "MCP ãµã¼ãã¼è¨­å®ãç¡å¹ãªå ´åã¯ãã§ã¤ã«ã¯ã­ã¼ãºãã¾ãã",
		    mcpServersCatalogTitle: "ã«ã¿ã­ã°",
		    mcpServersUnnamed: "ç¡é¡ã®ãµã¼ãã¼",
		    mcpServersEmptyTitle: "MCP ãµã¼ãã¼ã¯ã¾ã ããã¾ãã",
		    mcpServersEmptySubtitle: "ã»ãã·ã§ã³ã§ä½¿ãã«ã¯ MCP ãµã¼ãã¼ãè¿½å ãã¦ãã ããã",
		    mcpServersAddServer: "ãµã¼ãã¼ãè¿½å ",
		    mcpServersAddServerSubtitle: "æ°ãã MCP ãµã¼ãã¼é ç®ãä½æãã¾ã",
		    mcpServersEditorTitle: "MCP ãµã¼ãã¼",
		    mcpServersPickSecretTitle: "ã·ã¼ã¯ã¬ãããé¸æ",
		    mcpServersPickSecretNoneSubtitle: "ã·ã¼ã¯ã¬ãããé¸æããã¦ãã¾ãã",
		    mcpServersEditorBasics: "åºæ¬",
		    mcpServersEditorStdio: "æ¨æºå¥åºå",
		    mcpServersEditorRemote: "ãªã¢ã¼ã",
		    mcpServersEditorBindings: "ãã¤ã³ãã£ã³ã°",
		    mcpServersFieldName: "åå",
		    mcpServersFieldTitle: "ã¿ã¤ãã«",
		    mcpServersFieldTitlePlaceholder: "è¡¨ç¤ºã¿ã¤ãã«ï¼ä»»æï¼",
		    mcpServersFieldTransport: "ãã©ã³ã¹ãã¼ã",
		    mcpServersFieldCommand: "ã³ãã³ã",
		    mcpServersFieldArgs: "å¼æ°",
		    mcpServersFieldUrl: "URL",
		    mcpServersBindingTitle: "ãã¤ã³ãã£ã³ã°",
		    mcpServersBindingEnabled: "æå¹",
		    mcpServersBindingEnabledSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ããªã³/ãªããã¾ã",
		    mcpServersBindingTarget: "å¯¾è±¡",
		    mcpServersBindingTargetSubtitle: "ãã®ãµã¼ãã¼ãå©ç¨ã§ããå ´æ",
		    mcpServersBindingMachine: "ãã·ã³",
		    mcpServersBindingMachineSubtitle: "ãã·ã³ãé¸æ",
		    mcpServersBindingDeleteSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ãåé¤ãã¾ã",
		    mcpServersBindingTargetAllMachines: "ãã¹ã¦ã®ãã·ã³",
		    mcpServersBindingTargetMachine: ({ machine }: { machine: string }) => `ãã·ã³: ${machine}`,
		    mcpServersBindingTargetWorkspace: ({ machine, path }: { machine: string; path: string }) =>
		      `ã¯ã¼ã¯ã¹ãã¼ã¹: ${machine} â¢ ${path}`,
		    mcpServersBindingTargetAllMachinesSubtitle: "ãã¹ã¦ã®ãã·ã³ã§æå¹å",
		    mcpServersBindingTargetMachineTitle: "ãã·ã³",
		    mcpServersBindingTargetMachineSubtitle: "1 å°ã®ãã·ã³ã§æå¹å",
		    mcpServersBindingTargetWorkspaceTitle: "ã¯ã¼ã¯ã¹ãã¼ã¹",
		    mcpServersBindingTargetWorkspaceSubtitle: "ç¹å®ã®ã¯ã¼ã¯ã¹ãã¼ã¹ãã¹ã§ã®ã¿æå¹å",
		    mcpServersValidationFailed: "MCP ãµã¼ãã¼è¨­å®ãç¡å¹ã§ãã",
		    mcpServersServerNotFound: "ãµã¼ãã¼ãè¦ã¤ããã¾ããã",
		    mcpServersBindingsEmptyTitle: "ãã¤ã³ãã£ã³ã°ã¯ã¾ã ããã¾ãã",
		    mcpServersBindingsEmptySubtitle: "ãã®ãµã¼ãã¼ãä½¿ãã«ã¯ãã¤ã³ãã£ã³ã°ãè¿½å ãã¦ãã ããã",
		    mcpServersAddBinding: "ãã¤ã³ãã£ã³ã°ãè¿½å ",
		    mcpServersAddBindingSubtitle: "ãã®ãµã¼ãã¼ããã·ã³ã¾ãã¯ã¯ã¼ã¯ã¹ãã¼ã¹ã§æå¹åãã¾ã",
		    mcpServersSaveDisabledSubtitle: "ä¿å­ããå¤æ´ãããã¾ããã",
			    mcpServersDeleteTitle: "MCP ãµã¼ãã¼ãåé¤ãã¾ããï¼",
			    mcpServersDeleteConfirm: ({ name }: { name: string }) => `ã${name}ããåé¤ãã¾ããï¼`,
			    mcpServersDeleteSubtitle: "ãã®ãµã¼ãã¼ãã«ã¿ã­ã°ããåé¤ãã¾ã",
			    mcpServersNoMachineSelected: "ãã·ã³ãé¸æããã¦ãã¾ãã",
			    mcpServersDetectedTitle: "ãã­ãã¤ãã¼è¨­å®ããæ¤åº",
			    mcpServersDetectedMachineTitle: "ãã·ã³",
			    mcpServersDetectedRefreshTitle: "æ¤åºæ¸ã¿ãµã¼ãã¼ãæ´æ°",
			    mcpServersDetectedRefreshSubtitle: "ãã®ãã·ã³ã®ãã­ãã¤ãã¼è¨­å®ãã¡ã¤ã«ãã¹ã­ã£ã³ãã¾ã",
			    mcpServersDetectedWarningsTitle: "æ¤åºè­¦å",
			    mcpServersDetectedEmptyTitle: "æ¤åºããã MCP ãµã¼ãã¼ã¯ããã¾ãã",
			    mcpServersDetectedEmptySubtitle: "æ´æ°ãã¦ Claude/Codex/OpenCode ã®è¨­å®ãã¹ã­ã£ã³ãã¦ãã ããã",
			    mcpServersImportTitle: "MCP ãµã¼ãã¼ãã¤ã³ãã¼ããã¾ããï¼",
			    mcpServersImportConfirm: ({ provider, name }: { provider: string; name: string }) =>
			      `${provider} ããã${name}ããã¤ã³ãã¼ããã¾ããï¼`,
			    mcpServersImportAction: "ã¤ã³ãã¼ã",
			    mcpServersBindingSummaryAllMachines: "ãã¹ã¦ã®ãã·ã³",
			    mcpServersBindingSummaryMachines: ({ count }: { count: number }) =>
			      `${count} machine${count === 1 ? "" : "s"}`,
			    mcpServersBindingSummaryWorkspaces: ({ count }: { count: number }) =>
			      `${count} workspace${count === 1 ? "" : "s"}`,
			    mcpServersBindingSummaryNone: "æªãã¤ã³ã",
			    mcpServersPickWorkspaceTitle: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®ã«ã¼ããé¸æ",
			    mcpServersBindingWorkspaceRootTitle: "ã¯ã¼ã¯ã¹ãã¼ã¹ã«ã¼ã",
			    mcpServersBindingOverridesTitle: "ä¸æ¸ã",
			    mcpServersBindingOverridesNone: "ä¸æ¸ããªã",
			    mcpServersBindingOverridesCount: ({ count }: { count: number }) =>
			      `${count} ä»¶ã®ä¸æ¸ã`,
			    mcpServersEditorEnv: "ç°å¢",
			    mcpServersEnvAdd: "ç°å¢å¤æ°ãè¿½å ",
			    mcpServersEnvAddSubtitle: "ãã®ãµã¼ãã¼ã®ç°å¢å¤æ°ãè¨­å®ãã¾ã",
			    mcpServersEnvEmptyTitle: "ç°å¢å¤æ°ãããã¾ãã",
			    mcpServersEnvEmptySubtitle: "ç°å¢å¤æ°ãè¿½å ããããä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããä½¿ç¨ãã¦ãã ããã",
			    mcpServersEditorHeaders: "ãããã¼",
			    mcpServersHeadersAdd: "ãããã¼ãè¿½å ",
			    mcpServersHeadersAddSubtitle: "ãã®ãµã¼ãã¼ã® HTTP/SSE ãããã¼ãè¨­å®ãã¾ã",
			    mcpServersHeadersEmptyTitle: "ãããã¼ãããã¾ãã",
			    mcpServersHeadersEmptySubtitle: "ãµã¼ãã¼ã§èªè¨¼ãå¿è¦ãªå ´åã¯ãããã¼ãè¿½å ãã¦ãã ããã",
			    mcpServersEnvEditorTitle: "ç°å¢å¤æ°ãç·¨é",
			    mcpServersHeadersEditorTitle: "ãããã¼ãç·¨é",
			    mcpServersEnvKeyLabel: "ç°å¢å¤æ°å",
			    mcpServersEnvKeyPlaceholder: "API_KEY",
		    mcpServersHeaderKeyLabel: "ãããã¼å",
			    mcpServersHeaderKeyPlaceholder: "Authorization",
			    mcpServersValueSourceTitle: "å¤ã®åå¾å",
			    mcpServersArgsPlaceholder: "--flag\nvalue",
			    mcpServersValueSourceLiteral: "ãªãã©ã«",
			    mcpServersValueSourceLiteralSubtitle: "å¤ãä¿å­ãã¾ãï¼${VAR} ãã³ãã¬ã¼ãã«å¯¾å¿ï¼",
			    mcpServersValueSourceSavedSecret: "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãã",
			    mcpServersValueSourceSavedSecretNamed: ({ name }: { name: string }) => `ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãã: ${name}`,
			    mcpServersValueSourceSavedSecretSubtitle: "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããåç§ãã¾ã",
			    mcpServersValueLiteralLabel: "å¤",
			    mcpServersValueLiteralPlaceholder: "å¤ ã¾ãã¯ ${ENV_VAR}",
			    mcpServersValueSecretLabel: "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãã",
			    mcpServersValueSecretSelect: "ã·ã¼ã¯ã¬ãããé¸æ",
			    mcpServersValueSecretSelectSubtitle: "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããé¸æãã¾ã",
			    mcpServersKeyInvalid: "ã­ã¼ãç¡å¹ã§ãã",
			    mcpServersKeyAlreadyExists: "ãã®ã­ã¼ã¯æ¢ã«å­å¨ãã¾ãã",
			    mcpServersOverridesStdioTitle: "Stdio ã®ä¸æ¸ã",
			    mcpServersOverridesCommandTitle: "ã³ãã³ãã®ä¸æ¸ã",
			    mcpServersOverridesCommandSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ã«ã¯å¥ã®ã³ãã³ããä½¿ãã¾ã",
			    mcpServersOverridesArgsTitle: "å¼æ°ã®ä¸æ¸ã",
			    mcpServersOverridesArgsSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ã«ã¯å¥ã®å¼æ°ãä½¿ãã¾ãï¼ç©ºæ¬ = å¼æ°ãªãï¼",
			    mcpServersOverridesRemoteTitle: "ãªã¢ã¼ãã®ä¸æ¸ã",
			    mcpServersOverridesUrlTitle: "URL ã®ä¸æ¸ã",
			    mcpServersOverridesUrlSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ã«ã¯å¥ã® URL ãä½¿ãã¾ã",
			    mcpServersOverridesEnvPatchTitle: "ç°å¢å¤æ°ããã",
			    mcpServersOverridesEnvPatchEmptyTitle: "ç°å¢å¤æ°ã®ä¸æ¸ãã¯ããã¾ãã",
			    mcpServersOverridesEnvPatchEmptySubtitle: "ç°å¢å¤æ°ã®ä¸æ¸ãã¾ãã¯åé¤ãè¿½å ãã¾ãã",
			    mcpServersOverridesHeadersPatchTitle: "ãããã¼ããã",
			    mcpServersOverridesHeadersPatchEmptyTitle: "ãããã¼ã®ä¸æ¸ãã¯ããã¾ãã",
			    mcpServersOverridesHeadersPatchEmptySubtitle: "ãããã¼ã®ä¸æ¸ãã¾ãã¯åé¤ãè¿½å ãã¾ãã",
			    mcpServersOverridesDeleteValue: "ãã®ã­ã¼ããã®ãã¤ã³ãã£ã³ã°ããåé¤ãã¾ã",
			    mcpServersOverridesEnvPatchAddTitle: "ç°å¢å¤æ°ã®ä¸æ¸ããè¿½å ",
			    mcpServersOverridesEnvPatchAddSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ã®ç°å¢å¤æ°ãè¨­å®ã¾ãã¯ä¸æ¸ããã¾ã",
			    mcpServersOverridesEnvPatchDeleteTitle: "ç°å¢å¤æ°ã­ã¼ãåé¤",
			    mcpServersOverridesEnvPatchDeleteSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ã®ç°å¢å¤æ°ãåé¤ãã¾ã",
			    mcpServersOverridesHeadersPatchAddTitle: "ãããã¼ã®ä¸æ¸ããè¿½å ",
			    mcpServersOverridesHeadersPatchAddSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ã®ãããã¼ãè¨­å®ã¾ãã¯ä¸æ¸ããã¾ã",
			    mcpServersOverridesHeadersPatchDeleteTitle: "ãããã¼ã­ã¼ãåé¤",
			    mcpServersOverridesHeadersPatchDeleteSubtitle: "ãã®ãã¤ã³ãã£ã³ã°ã®ãããã¼ãåé¤ãã¾ã",
			    mcpServersOverridesDeleteEnvTitle: "ç°å¢å¤æ°ã­ã¼ãåé¤",
			    mcpServersOverridesDeleteEnvPrompt: "ãã®ãã¤ã³ãã£ã³ã°ããåé¤ããç°å¢å¤æ°åãå¥åãã¦ãã ããã",
			    mcpServersOverridesDeleteHeaderTitle: "ãããã¼ã­ã¼ãåé¤",
			    mcpServersOverridesDeleteHeaderPrompt: "ãã®ãã¤ã³ãã£ã³ã°ããåé¤ãããããã¼åãå¥åãã¦ãã ããã",
			    mcpServersOverridesCommandRequired: "ã³ãã³ãã®ä¸æ¸ãã¯æå¹ã§ãããç©ºã§ãã",
			    mcpServersOverridesUrlRequired: "URL ã®ä¸æ¸ãã¯æå¹ã§ãããç©ºã§ãã",
			    mcpServersTestTitle: "ãã¹ã",
			    mcpServersTestFooter: "é¸æãããã·ã³ã§å®è¡ããã¾ããçµæã«ã·ã¼ã¯ã¬ããã¯è¡¨ç¤ºããã¾ããã",
			    mcpServersTestMachineTitle: "ãã·ã³ã§ãã¹ã",
			    mcpServersTestBindingTitle: "ãã¤ã³ãã£ã³ã°ãä½¿ç¨",
			    mcpServersTestNoBinding: "ãã¤ã³ãã£ã³ã°ãªã",
			    mcpServersTestNoBindingSubtitle: "ãã¤ã³ãã£ã³ã°ã®ä¸æ¸ããªãã§ãã¹ããã¾ã",
			    mcpServersTestDirectoryTitle: "ä½æ¥­ãã£ã¬ã¯ããª",
			    mcpServersTestDirectorySubtitle: "ã¿ãããã¦ãã£ã¬ã¯ããªãè¨­å®ãã¾ã",
			    mcpServersTestDirectoryPrompt: "ãã¹ãç¨ã®ä½æ¥­ãã£ã¬ã¯ããªãå¥åãã¦ãã ããã",
			    mcpServersTestRunTitle: "ãµã¼ãã¼ããã¹ã",
			    mcpServersTestRunSubtitle: "æ¥ç¶ãã¦ãã¼ã«ãä¸è¦§è¡¨ç¤ºãã¾ã",
			    mcpServersTestResultOkTitle: "ãã¹ãæå",
			    mcpServersTestResultOkSubtitle: ({
			      toolCount,
			      durationMs,
			    }: {
			      toolCount: number;
			      durationMs: number;
			    }) => `${toolCount} åã®ãã¼ã« Â· ${durationMs}ms`,
			    mcpServersTestResultErrorTitle: "ãã¹ãå¤±æ",
        ...mcpServersUxTranslationExtension,
        ...acpCatalogTranslationExtension.settings,

			    // Dynamic settings messages
			    accountConnected: ({ service }: { service: string }) =>
			      `${service}ã¢ã«ã¦ã³ããæ¥ç¶ããã¾ãã`,
    machineStatus: ({
      name,
      status,
    }: {
      name: string;
      status: "online" | "offline";
    }) => `${name}ã¯${status === "online" ? "ãªã³ã©ã¤ã³" : "ãªãã©ã¤ã³"}ã§ã`,
		  featureToggled: ({
		      feature,
		      enabled,
		    }: {
		      feature: string;
		      enabled: boolean;
		    }) => `${feature}ã${enabled ? "æå¹" : "ç¡å¹"}ã«ãã¾ãã`,
		  },

	  systemStatus: {
	    sections: {
	      application: "ã¢ããªã±ã¼ã·ã§ã³",
	      updates: "ã¢ãããã¼ã",
	      appHealth: "ã¢ããª + åæã®ç¶æ",
	      currentServer: "ç¾å¨ã® Relay",
      identity: "ãµã¤ã³ã¤ã³æå ±",
      configuredServers: "è¨­å®æ¸ã¿ Relay",
      machinesActiveServer: "ãã·ã³ï¼ã¢ã¯ãã£ã Relayï¼",
      machinesOtherServer: ({ server }: { server: string }) => `ãã·ã³ï¼${server}ï¼`,
      actions: "ã¢ã¯ã·ã§ã³",
    },
    application: {
      appVersion: "ã¢ããªã®ãã¼ã¸ã§ã³",
      nativeVersion: "ãã¤ãã£ãç",
      buildNumber: "ãã«ãçªå·",
      applicationId: "ã¢ããªã±ã¼ã·ã§ã³ ID",
      updateChannel: "æ´æ°ãã£ã³ãã«",
      updateId: "ç¾å¨ã®æ´æ° ID",
      runtimeVersion: "ã©ã³ã¿ã¤ã ãã¼ã¸ã§ã³",
      updateCreatedAt: "ç¾å¨ã®æ´æ°æ¥æ",
      launchSource: "èµ·åå",
      launchSourceEmbedded: "çµã¿è¾¼ã¿ãã¤ãã£ããã¤ããª",
      launchSourceOta: "ãã¦ã³ã­ã¼ãæ¸ã¿ OTA æ´æ°",
      launchSourceUnknown: "ä¸æ",
    },
    updates: {
      otaStatus: "OTA ç¶æ",
      lastChecked: "æçµç¢ºèª",
      openStore: "ã¹ãã¢ã®æ´æ°ãéã",
      available: "å©ç¨å¯è½",
      checkNow: "ä»ããç¢ºèª",
      checkNowSubtitle: "ç¾å¨ã®æ´æ°ãã£ã³ãã«ã§æ°ãã OTA ãæåç¢ºèªãã¾ãã",
      applyNow: "ä»ããé©ç¨",
      disabled: "ç¡å¹",
      applying: "ã¢ãããã¼ããé©ç¨ä¸­",
      readyToApply: "é©ç¨æºåå®äº",
      downloading: "ãã¦ã³ã­ã¼ãä¸­",
      downloadingProgress: ({ progress }: { progress: string }) => `ãã¦ã³ã­ã¼ãä¸­ (${progress})`,
      checking: "ç¢ºèªä¸­",
      error: "ã¨ã©ã¼",
      upToDate: "ææ°ã§ã",
      unknown: "ä¸æ",
    },
    ui: {
      dataReady: "ãã¼ã¿æºåå®äº",
      realtime: "ãªã¢ã«ã¿ã¤ã ",
      socket: "ã½ã±ãã",
      socketLastError: ({ error }: { error: string }) => `æå¾ã®ã¨ã©ã¼: ${error}`,
      lastSync: "æçµåæ",
    },
    server: {
      activeServer: "ã¢ã¯ãã£ã Relay",
    },
    identity: {
      accountId: "ã¢ã«ã¦ã³ãID",
      username: "ã¦ã¼ã¶ã¼å",
    },
    servers: {
      noneConfigured: "Relayãè¨­å®ããã¦ãã¾ãã",
      active: "ã¢ã¯ãã£ã",
    },
    machines: {
      none: "ãã·ã³ãªã",
      status: ({ status }: { status: string }) => `ç¶æ: ${status}`,
    },
    machine: {
      unknownHost: "ä¸æãªãã·ã³",
      online: "ãªã³ã©ã¤ã³",
      offline: "ãªãã©ã¤ã³",
      fetchDoctorSnapshot: {
        loading: "ãã¼ã¢ã³ã®Relay/ã¢ã«ã¦ã³ããåå¾ä¸­â¦",
        invalid: "ãã·ã³ãã doctor ã¹ãããã·ã§ãããåå¾ã§ãã¾ããã§ãã",
      },
      daemonAttributionUnknown: "ãã¼ã¢ã³ã®Relay/ã¢ã«ã¦ã³ã: ä¸æ",
      daemonAttribution: ({ serverUrl, accountId }: { serverUrl: string; accountId: string }) =>
        `ãã¼ã¢ã³: ${serverUrl} â¢ ${accountId}`,
      daemonAttributionAge: ({ age }: { age: string }) => `æçµç¢ºèª: ${age}`,
      cliVersionBullet: ({ version }: { version: string }) => ` â¢ v${version}`,
    },
    mismatch: "ä¸ä¸è´",
    time: {
      secondsAgo: ({ count }: { count: number }) => `${count}ç§å`,
      minutesAgo: ({ count }: { count: number }) => `${count}åå`,
      hoursAgo: ({ count }: { count: number }) => `${count}æéå`,
      daysAgo: ({ count }: { count: number }) => `${count}æ¥å`,
    },
    actions: {
      runDiagnosis: "è¨ºæ­ãå®è¡",
      runDiagnosisSubtitle: "Relay/ã¢ã«ã¦ã³ã/ãã¼ã¢ã³ã®ä¸ä¸è´ãæ¤åº",
      refreshMachineAttribution: "ãã·ã³ã®ãã¼ã¢ã³æå ±ãæ´æ°",
      refreshMachineAttributionSubtitle: "ãªã³ã©ã¤ã³ã®ãã·ã³ãããã¼ã¢ã³ã®Relay/ã¢ã«ã¦ã³ããåå¾",
      copyJson: "System Status JSON ãã³ãã¼",
      copyJsonSubtitle: "ãµãã¼ãåãã«å®å¨ãªã¹ãããã·ã§ãããå±æ",
    },
  },

  diagnosis: {
    title: "è¨ºæ­",
    sections: {
      overview: "æ¦è¦",
      actions: "ã¢ã¯ã·ã§ã³",
      pasteDoctorJson: "CLI doctor JSON ãè²¼ãä»ã",
      machineRuns: "ãã·ã³å®è¡",
      serverProbe: "ãµã¼ãã¼ãã­ã¼ã",
      findings: "æ¤åºçµæ",
    },
    overview: {
      activeServer: "ã¢ã¯ãã£ã Relay",
      account: "ã¢ã«ã¦ã³ã",
      onlineMachines: "ãªã³ã©ã¤ã³ã®ãã·ã³ï¼ã¢ã¯ãã£ããµã¼ãã¼ï¼",
      cachedAttribution: ({ count }: { count: number }) => `ã­ã£ãã·ã¥ããã doctor ã¹ãããã·ã§ãã: ${count} ä»¶`,
    },
    actions: {
      run: "è¨ºæ­ãå®è¡",
      runSubtitle: "ãµã¼ãã¼ãã¢ã«ã¦ã³ãããã·ã³ããã¼ã¢ã³ã®ã¿ã¼ã²ãããç¢ºèª",
      copyReport: "è¨ºæ­ã¬ãã¼ããã³ãã¼",
      copyReportSubtitle: "ãµãã¼ãåãã®å®å¨ãªJSONã¬ãã¼ããã³ãã¼",
    },
    pasteDoctorJson: {
      footer: "ãã³ã: PCã§ `happier doctor --json` ãå®è¡ãã¦è²¼ãä»ãã¦ãã ããã",
      placeholder: '{ "capturedAt": "...", ... }',
      parse: "è²¼ãä»ããJSONãæ¤è¨¼",
      ok: "è²¼ãä»ãã doctor JSON ã¯æå¹ã«è¦ãã¾ãã",
      helper: "ä»»æ: ãã·ã³ã«æ¥ç¶ã§ããªãå ´åãdoctor JSON ãè²¼ãä»ãã¦ä¸ä¸è´ãè¨ºæ­ã§ãã¾ãã",
      error: ({ error }: { error: string }) => `ç¡å¹ãª doctor JSON: ${error}`,
    },
    machine: {
      invalidDoctorSnapshot: "ãã·ã³ãç¡å¹ãª doctor ã¹ãããã·ã§ãããè¿ãã¾ãã",
    },
    machineRuns: {
      none: "ãªã³ã©ã¤ã³ã®ãã·ã³ãããã¾ãã",
      idle: "å¾æ©",
      loading: "å®è¡ä¸­â¦",
      ready: "å®äº",
      error: "ã¨ã©ã¼",
    },
    serverProbe: {
      title: "ãµã¼ãã¼è¨ºæ­",
      httpError: ({ status }: { status: string }) => `HTTP ${status}`,
    },
    findings: {
      notRun: "è¨ºæ­ãå®è¡ãã¦çµæãè¡¨ç¤º",
      notRunSubtitle: "å®å¨ãªï¼ã­ã°ãªãã®ï¼ãã§ãã¯ãå®è¡ãã¾ããã­ã°ã¯ãã°å ±åã§è¨ºæ­ãå«ããå ´åã®ã¿éä¿¡ããã¾ãã",
      none: "åé¡ã¯æ¤åºããã¾ããã§ãã",
      noneSubtitle: "åé¡ãç¶ãå ´åã¯ãè¨ºæ­ä»ãã§ãã°å ±åãéä¿¡ãã¦ãã ããã",
      code: ({ code }: { code: string }) => `ã³ã¼ã: ${code}`,
      generic: {
        subtitle: ({ code }: { code: string }) => `${code} ã®è©³ç´°`,
        steps: {
          reportIssue: "ãã°å ±åãéä¿¡ãããã®è¨ºæ­ã¬ãã¼ããå«ãã¦ãã ããã",
        },
      },
      serverMismatch: {
        title: "ãµã¼ãã¼ä¸ä¸è´ï¼UI vs ãã¼ã¢ã³ï¼",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ ãã¼ã¢ã³: ${machine}`,
        steps: {
          chooseAccount: "ä½¿ç¨ãããµã¼ãã¼/ã¢ã«ã¦ã³ããæ±ºãã¦ãã ããã",
          switchUiServer: "UI ã¨ãã¼ã¢ã³ãåããµã¼ãã¼ã«æãã¦ãã ããã",
          restartDaemon: "æ­£ãããµã¼ãã¼ãæå®ãã¦ãã¼ã¢ã³ãåèµ·åããåè©¦è¡ãã¦ãã ããã",
        },
      },
      serverMismatchPasted: {
        title: "ãµã¼ãã¼ä¸ä¸è´ï¼UI vs è²¼ãä»ãï¼",
        subtitle: ({ ui, pasted }: { ui: string; pasted: string }) => `UI: ${ui} â¢ è²¼ãä»ã: ${pasted}`,
      },
      settingsMismatch: {
        title: "CLIè¨­å®ã¨è§£æ±ºããããµã¼ãã¼ã®ä¸ä¸è´",
        subtitle: ({ settings, resolved }: { settings: string; resolved: string }) => `settings.json: ${settings} â¢ resolved: ${resolved}`,
      },
      accountMismatch: {
        title: "ã¢ã«ã¦ã³ãä¸ä¸è´ï¼UI vs ãã¼ã¢ã³ï¼",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ ãã¼ã¢ã³: ${machine}`,
        steps: {
          signInSameAccount: "UI ã¨ CLI ãåããµã¼ãã¼ã®åãã¢ã«ã¦ã³ãã§ãµã¤ã³ã¤ã³ãã¦ãã ããã",
          cliReauth: "CLIã§ã­ã°ã¢ã¦ãããæ­£ãããµã¼ãã¼ã§åèªè¨¼ãã¦ãã ããã",
        },
      },
      machineMissingAccount: {
        title: "ãã·ã³ã«ã¢ã«ã¦ã³ãæå ±ãããã¾ãã",
      },
      noOnlineMachines: {
        title: "ãªã³ã©ã¤ã³ã®ãã·ã³ãããã¾ãã",
        steps: {
          startDaemon: "ãã¼ã¢ã³ãèµ·åããåä½ãç¶ãããã¨ãç¢ºèªãã¦ãã ããã",
          checkNetwork: "ãããã¯ã¼ã¯ãç¢ºèªãã¦åè©¦è¡ãã¦ãã ããã",
        },
      },
      serverDiagnosticsDisabled: {
        title: "ãµã¼ãã¼è¨ºæ­ãç¡å¹",
        steps: {
          ok: "ãµã¼ãã¼ã§è¨ºæ­ãç¡å¹ã«ãªã£ã¦ããå ´åãããã¯æ­£å¸¸ã§ãã",
        },
      },
      serverAuthError: {
        title: "ãµã¼ãã¼èªè¨¼ã¨ã©ã¼ï¼401ï¼",
      },
      serverUnreachable: {
        title: "ãµã¼ãã¼ã«æ¥ç¶ã§ãã¾ãã",
        steps: {
          checkServerUrl: "ãµã¼ãã¼URLã¨ãããã¯ã¼ã¯ãç¢ºèªãã¦ãã ããã",
          tryAgain: "å°ãå¾ã£ã¦åè©¦è¡ãã¦ãã ããã",
        },
      },
      serverHttpError: {
        title: "ãµã¼ãã¼è¨ºæ­ã®HTTPã¨ã©ã¼",
        subtitle: ({ status }: { status: string }) => `ãµã¼ãã¼ã ${status} ãè¿ãã¾ãã`,
      },
      activeServerNotInProfiles: {
        title: "ã¢ã¯ãã£ããµã¼ãã¼ãä¿å­æ¸ã¿ãã­ãã¡ã¤ã«ã«ããã¾ãã",
      },
      multipleServers: {
        title: "ãã·ã³éã§è¤æ°ãµã¼ãã¼ãæ¤åºããã¾ãã",
      },
    },
  },

  connectedServices: {
    importAccounts: {
        unknownResult: "ã¤ã³ãã¼ãçµæãç¢ºèªã§ãã¾ãããåè©¦è¡ããåã«ã¢ã«ã¦ã³ãä¸è¦§ãæ´æ°ãããã®ãã­ãã£ã¼ã«ãç¢ºèªãã¦ãã ããã",
        title: "æ¢å­ã®ã­ã°ã¤ã³ãã¤ã³ãã¼ã",
        failed: "ã­ã°ã¤ã³ãã¤ã³ãã¼ãã§ãã¾ããã§ãããé¸æãããã·ã³ã§ã­ã°ã¤ã³æ¸ã¿ãç¢ºèªããåè©¦è¡ãã¦ãã ããã",
        actionDescription: "èªåã®ãã·ã³ããã­ã°ã¤ã³ãã³ãã¼",
        description: "ã­ã°ã¤ã³ãæå·åããããã­ãã£ã¼ã«ã«ã³ãã¼ãã¾ããå±æããæ´æ°ãã¼ã¯ã³ãå¤æ´ãããåã®ã¢ããªã§åã­ã°ã¤ã³ãå¿è¦ã«ãªãå ´åãããã¾ãã",
        unsupported: "ã¤ã³ãã¼ãã§ãã¾ãããå¥ã®ãã·ã³ãé¸ã¶ãããã®CLIãæ´æ°ãã¦ãã ããã",
        credentialsUnavailable: "ä½¿ç¨å¯è½ãªã­ã°ã¤ã³ãããã¾ãããåã®ã¢ããªã«ã­ã°ã¤ã³ãã¦åè©¦è¡ãã¦ãã ããã",
        profileConflict: "ãã­ãã£ã¼ã«ã¯å¥ã®ã¢ã«ã¦ã³ãã«å±ãã¦ããããã¤ã³ãã¼ãä¸­ã«å¤æ´ããã¾ãããæ°ããååãé¸ãã§ãã ããã",
        reauthorizationRequired: "åã®ã¢ããªã«åã­ã°ã¤ã³ãã¦åè©¦è¡ãã¦ãã ããã",
        imported: "ã­ã°ã¤ã³ãã¤ã³ãã¼ããã¾ãã",
        refreshFailed: "ã­ã°ã¤ã³ã¯ã¤ã³ãã¼ãããã¾ããããä¸è¦§ãæ´æ°ã§ãã¾ããã§ãããæ¥ç¶æ¸ã¿ãµã¼ãã¹ãéãç´ãã¦ãã ããã",
    },
      subscription: {
          title: "ãµãã¹ã¯ãªãã·ã§ã³",
          currentPeriod: "ç¾å¨ã®æé",
          renewal: "æ´æ°",
          renewalOn: "ãªã³",
          renewalOff: "ãªã",
          active: "æå¹",
          renews: ({ date }: { date: string }) => `${date}ã«æ´æ°`,
          ends: ({ date }: { date: string }) => `${date}ã«çµäº`,
          renewsInDays: ({ days }: { days: number }) => `${days}æ¥å¾ã«æ´æ°`,
          endsInDays: ({ days }: { days: number }) => `${days}æ¥å¾ã«çµäº`,
          periodEnds: ({ date }: { date: string }) => `ç¾å¨ã®æéã¯${date}ã«çµäº`,
          period: ({ start, end }: { start: string; end: string }) => `${start} â ${end}`,
          periodStarted: ({ date }: { date: string }) => `${date}ã«éå§`,
          accessUntil: ({ date }: { date: string }) => `${date}ã¾ã§ã¢ã¯ã»ã¹å¯è½`,
          checked: ({ time }: { time: string }) => `${time}ã«ç¢ºèª`,
          lastKnown: ({ summary }: { summary: string }) => `ååã®æå ±ï¼${summary}`,
          unavailable: "ãµãã¹ã¯ãªãã·ã§ã³ã®è©³ç´°ãåå¾ã§ãã¾ãã",
          refreshFailed: "ãµãã¹ã¯ãªãã·ã§ã³ã®è©³ç´°ãæ´æ°ã§ãã¾ããã§ãããåååå¾ããæå ±ãè¡¨ç¤ºãã¦ãã¾ãã",
          outdated: "ãµãã¹ã¯ãªãã·ã§ã³ã®è©³ç´°ãå¤ãå¯è½æ§ãããã¾ãã",
          none: "ãµãã¹ã¯ãªãã·ã§ã³ãªã",
      },
    fallbackName: "é£æºãµã¼ãã¹",
    serviceNames: {
      claudeSubscription: "Claude ãµãã¹ã¯ãªãã·ã§ã³",
      openaiCodex: "OpenAI Codexï¼OpenAIï¼",
      openai: "OpenAI API ã­ã¼",
      anthropic: "Anthropic API ã­ã¼",
      gemini: "Google Geminiï¼Googleï¼",
      antigravity: 'Google Antigravity',
      github: "GitHub",
    },
    title: "æ¥ç¶æ¸ã¿ãµã¼ãã¹",
    authChip: {
      label: "èªè¨¼",
      labelWithCount: ({ count }: { count: number }) => `èªè¨¼: ${count}`,
      nativeLabel: "CLIèªè¨¼",
      connectedCountLabel: ({ count }: { count: number }) => `${count} ä»¶æ¥ç¶æ¸ã¿`,
      pendingStartLabel: ({ pool, account }: { pool: string; account: string }) => `${pool}ï¼${account} ã§éå§ä¸­â¦ï¼`,
    },
    authSwitch: {
      activeTurnDisabled:
        "èªè¨¼ãåãæ¿ããåã«ãç¾å¨ã®ã¿ã¼ã³ãå®äºã¾ãã¯åæ­¢ãã¦ãã ããã",
      readOnlyDisabled: "èªè¨¼ãåãæ¿ããã«ã¯ç·¨éæ¨©éãå¿è¦ã§ãã",
      switchFailed: "ãã®ã»ãã·ã§ã³ã®èªè¨¼ãåãæ¿ãããã¾ããã§ããã",
            errors: {
                groupGenerationConflict: 'åãæ¿ããå®äºããåã«ã¢ã«ã¦ã³ããã¼ã«ãå¤æ´ããã¾ãããã¢ã«ã¦ã³ãä¸è¦§ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã',
                providerStateSharingUnavailable: 'ãã®ãã·ã³ã§ãã­ãã¤ãã¼ç¶æå±æè¨­å®ãç¢ºèªã§ãã¾ããã§ããããã¼ã¢ã³æ¥ç¶ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã',
                profileDisconnected: 'é¸æããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãã¯ãä½¿ç¨åã«åèªè¨¼ãå¿è¦ã§ãã',
                profileMissing: 'é¸æããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãã¯å©ç¨ã§ããªããªãã¾ãããã¢ã«ã¦ã³ãä¸è¦§ãæ´æ°ãã¦å¥ã®ã¢ã«ã¦ã³ããé¸æãã¦ãã ããã',
                groupMissing: 'é¸æããã¢ã«ã¦ã³ããã¼ã«ã¯å©ç¨ã§ããªããªãã¾ãããã¢ã«ã¦ã³ãä¸è¦§ãæ´æ°ãã¦å¥ã®ãã¼ã«ãé¸æãã¦ãã ããã',
                metadataUpdateFailed: 'ã»ãã·ã§ã³ã¯æ°ããèªè¨¼é¸æãä¿å­ã§ãã¾ããã§ãããã»ãã·ã§ã³ã®åæå®äºå¾ã«ããä¸åº¦ãè©¦ããã ããã',
                restartDisallowedByExecutionPolicy: 'ãã®èªè¨¼ã®å¤æ´ã«ã¯åèµ·åãå¿è¦ã§ãããã»ãã·ã§ã³ã®å®è¡ä¸­ã¯è¨±å¯ããã¦ãã¾ãããèªè¨¼ãå¤æ´ããåã«ã»ãã·ã§ã³ãåæ­¢ãã¦ãã ããã',
                restartFailed: 'æ°ããèªè¨¼é¸æã§ã»ãã·ã§ã³ãåèµ·åã§ãã¾ããã§ãããã»ãã·ã§ã³ãåæ­¢ãã¦ããä¸åº¦ãè©¦ããã ããã',
                hotApplyFailed: 'å®è¡ä¸­ã®ã»ãã·ã§ã³ãæ°ããèªè¨¼é¸æãæå¦ãã¾ãããã»ãã·ã§ã³ãåèµ·åãã¦ããä¸åº¦ãè©¦ããã ããã',
                agentMismatch: 'ãã®èªè¨¼é¸æã¯ã»ãã·ã§ã³ã®ããã¯ã¨ã³ãã¨ä¸è´ãã¾ããã',
                sessionNotFound: 'ãã®ã»ãã·ã§ã³ã¯é¸æãããã·ã³ã§ã¯å©ç¨ã§ããªããªãã¾ããã',
                unsupportedService: 'ãã®ããã¯ã¨ã³ãã¯é¸æããæ¥ç¶æ¸ã¿ãµã¼ãã¹ããµãã¼ããã¦ãã¾ããã',
                accountSettingsRefreshFailed: 'èªè¨¼ãåãæ¿ããåã«ãã¼ã¢ã³ãã¢ã«ã¦ã³ãè¨­å®ãæ´æ°ã§ãã¾ããã§ãããåæ¥ç¶ãã¦ããä¸åº¦ãè©¦ããã ããã',
            },
      confirmTitle: "ã»ãã·ã§ã³ã®èªè¨¼ãåãæ¿ãã¾ããï¼",
      confirmBody:
        "æ¬¡ã®ã¿ã¼ã³ã®åã«ãã»ãã·ã§ã³ã¯åèµ·åããããæ¥ç¶ãµã¼ãã¹ã®èªè¨¼æå ±ãæ´æ°ãã¾ãã",
      confirmAction: "èªè¨¼ãåãæ¿ãã",
      status: {
        liveApplied: "å®è¡ä¸­ã®ã»ãã·ã§ã³ã§èªè¨¼ãåãæ¿ãã¾ãã",
        credentialsRefreshed: "èªè¨¼ãæ´æ°ãã¾ãã",
        restarting: "ã»ãã·ã§ã³ãåèµ·åä¸­",
        appliesOnNextResume: "æ¬¡åã®åéæã«é©ç¨",
        partialApplication: "èªè¨¼ã®ä¸é¨ãåãæ¿ãã¾ãã",
        partialApplicationForService: ({ service }: { service: string }) => `${service} ã®èªè¨¼ã¯å®å¨ã«ã¯åãæ¿ãã£ã¦ãã¾ãã`,
      },
      partialApply: {
        title: 'èªè¨¼ã¯é¨åçã«åãæ¿ããã¾ãã',
        body: 'æ°ããã¢ã«ã¦ã³ãã¯ä¿å­ããã¾ããããå®è¡ä¸­ã®ãã®ã»ãã·ã§ã³ã¸ã®é©ç¨ã¯å®å¨ã«ã¯æåãã¾ããã§ãããåè©¦è¡ãããããã®ã»ãã·ã§ã³ãä»¥åã®ã¢ã«ã¦ã³ãã«æ»ãã¦ãã ããã',
        retry: 'ãã®ã»ãã·ã§ã³ã«åé©ç¨',
        revert: 'ä»¥åã®ã¢ã«ã¦ã³ãã«æ»ã',
      },
    },
    diagnostics: {
      title: {
        provider_session_state_unavailable_for_resume: "åãæ¿ãã§ãã¾ãã",
        connected_service_materialization_identity_missing: "æ¥ç¶ãµã¼ãã¹ã®è­å¥æå ±ãããã¾ãã",
        resume_reachability_inputs_missing: "ã»ãã·ã§ã³åéãç¢ºèªã§ãã¾ãã",
        metadata_update_failed: "èªè¨¼ã®é¸æãä¿å­ããã¾ããã§ãã",
        no_eligible_group_member: "å©ç¨ã§ãããã©ã¼ã«ããã¯ã¢ã«ã¦ã³ããããã¾ãã",
        recovery_retry_scheduled: "ãã­ãã¤ãã¼ã®å¾©æ§ãäºå®ããã¦ãã¾ã",
        recovery_dead_lettered: "ãã­ãã¤ãã¼ã®å¾©æ§ã«å¯¾å¿ãå¿è¦ã§ã",
        runtime_auth_recovery_superseded: "ãã­ãã¤ãã¼ã®å¾©æ§ã¯ç½®ãæãããã¾ãã",
        runtime_auth_generation_stale: "ãã­ãã¤ãã¼ã®å¾©æ§ã¯å¤ããªã£ã¦ãã¾ã",
        hot_apply_unavailable: "ãããã¢ã«ã¦ã³ãåãæ¿ãã¯å©ç¨ã§ãã¾ãã",
        app_server_unavailable: "ãã­ãã¤ãã¼ã®ã¢ããªãµã¼ãã¼ãå©ç¨ã§ãã¾ãã",
        provider_account_adoption_mismatch: "ãã­ãã¤ãã¼ãã¢ã«ã¦ã³ããåãæ¿ãã¾ããã§ãã",
        provider_account_identity_unverified: "ãã­ãã¤ãã¼ã¢ã«ã¦ã³ãã®æ¬äººæ§ã¯æªç¢ºèªã§ã",
        post_switch_verification_failed: "ãã­ãã¤ãã¼ã¢ã«ã¦ã³ããç¢ºèªã§ãã¾ããã§ãã",
        quota_snapshot_stale: "ã¯ã©ã¼ã¿ãã¼ã¿ã¯å¤ããªã£ã¦ãã¾ã",
        quota_fetch_disabled: "ã¯ã©ã¼ã¿ç¢ºèªã¯ç¡å¹ã§ã",
        quota_fetch_backoff: "ã¯ã©ã¼ã¿ç¢ºèªã¯ããã¯ãªãä¸­ã§ã",
        auth_surface_weakly_verified: "èªè¨¼ã®æ¸ãæããç¢ºèªãã¾ãã",
        connected_service_restart_requested: "ã»ãã·ã§ã³ã®åèµ·åãè¦æ±ããã¾ãã",
        connected_service_credential_reconnect_required: "æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãã®åæ¥ç¶ãå¿è¦ã§ã",
        claude_subscription_missing_claude_code_scope: "Claude Code ã®ã¢ã¯ã»ã¹ã«ã¯åæ¥ç¶ãå¿è¦ã§ã",
        claude_subscription_native_auth_materialization_failed: "Claude Code ã®èªè¨¼æå ±ãæºåã§ãã¾ããã§ãã",
        claude_subscription_setup_token_not_supported_for_unified: "Claude ã®ã»ããã¢ãããã¼ã¯ã³ã§ã¯ Unified ã¢ã¼ããéå§ã§ãã¾ãã",
      },
      status: {
        providerSessionStateUnavailableForResume: "ã»ãã·ã§ã³ç¶æãå¼ãç¶ãã¾ããã§ãã",
        providerAccountAdoptionMismatch: "ãã­ãã¤ãã¼ãå¥ã®ã¢ã«ã¦ã³ãã®ã¾ã¾ã§ã",
        postSwitchVerificationFailed: "ãã­ãã¤ãã¼ã¢ã«ã¦ã³ããç¢ºèªã§ãã¾ããã§ãã",
        recoveryRetryScheduled: "ãã­ãã¤ãã¼å¾©æ§ã®åè©¦è¡ãäºç´ãã¾ãã",
        metadataUpdateFailed: "èªè¨¼é¸æãä¿å­ã§ãã¾ããã§ãã",
        noEligibleGroupMember: "å©ç¨å¯è½ãªãã©ã¼ã«ããã¯ã¢ã«ã¦ã³ããããã¾ãã",
        provider_session_state_unavailable_for_resume: "ã»ãã·ã§ã³ç¶æãå¼ãç¶ãã¾ããã§ãã",
        connected_service_materialization_identity_missing: "æ¥ç¶ãµã¼ãã¹ã®è­å¥æå ±ãããã¾ãã",
        resume_reachability_inputs_missing: "ã»ãã·ã§ã³åéãç¢ºèªã§ãã¾ãã",
        metadata_update_failed: "ã»ãã·ã§ã³ã®èªè¨¼é¸æãä¿å­ã§ãã¾ããã§ãã",
        no_eligible_group_member: "ãã©ã¼ã«ããã¯å¯¾è±¡ã®ã¢ã«ã¦ã³ããããã¾ãã",
        recovery_retry_scheduled: "ãã­ãã¤ãã¼å¾©æ§ã®åè©¦è¡ãäºå®ããã¦ãã¾ã",
        recovery_dead_lettered: "ãã­ãã¤ãã¼å¾©æ§ãåè©¦è¡ä¸éã«éãã¾ãã",
        runtime_auth_recovery_superseded: "ãã­ãã¤ãã¼ã®å¾©æ§ã¯ç½®ãæãããã¾ãã",
        runtime_auth_generation_stale: "ãã­ãã¤ãã¼å¾©æ§ã®ä¸ä»£ã¯å¤ããªã£ã¦ãã¾ã",
        hot_apply_unavailable: "ãããã¢ã«ã¦ã³ãåãæ¿ãã¯å©ç¨ã§ãã¾ãã",
        app_server_unavailable: "ãã­ãã¤ãã¼ã®ã¢ããªãµã¼ãã¼ãå©ç¨ã§ãã¾ãã",
        provider_account_adoption_mismatch: "ãã­ãã¤ãã¼ã¯å¥ã®ã¢ã«ã¦ã³ãã®ã¾ã¾ã§ã",
        provider_account_identity_unverified: "ãã­ãã¤ãã¼ã¢ã«ã¦ã³ãã®æ¬äººæ§ã¯æªç¢ºèªã§ã",
        post_switch_verification_failed: "ãã­ãã¤ãã¼ã¢ã«ã¦ã³ããç¢ºèªã§ãã¾ããã§ãã",
        quota_snapshot_stale: "ã¯ã©ã¼ã¿ãã¼ã¿ã¯å¤ããªã£ã¦ãã¾ã",
        quota_fetch_disabled: "ã¯ã©ã¼ã¿ç¢ºèªã¯ç¡å¹ã§ã",
        quota_fetch_backoff: "ã¯ã©ã¼ã¿ç¢ºèªã¯ä¸æçã«ããã¯ãªãä¸­ã§ã",
        auth_surface_weakly_verified: "èªè¨¼ã®æ¸ãæãã¯å¼±ãç¢ºèªããã¾ãã",
        connected_service_restart_requested: "ã»ãã·ã§ã³ã®åèµ·åãè¦æ±ããã¾ãã",
        connected_service_credential_reconnect_required: "æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãã®åæ¥ç¶ãå¿è¦ã§ã",
        claude_subscription_missing_claude_code_scope: "Claude Code ç¨ã« Claude ãµãã¹ã¯ãªãã·ã§ã³ãåæ¥ç¶ãã¦ãã ãã",
        claude_subscription_native_auth_materialization_failed: "Claude Code ã®ãã¤ãã£ãèªè¨¼ãæºåã§ãã¾ããã§ãã",
        claude_subscription_setup_token_not_supported_for_unified: "Unified ã¢ã¼ãç¨ã« OAuth ã§ Claude ãåæ¥ç¶ãã¦ãã ãã",
      },
      body: {
        default: "æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããç¢ºèªãã¦ããåè©¦è¡ãã¦ãã ããã",
        provider_session_state_unavailable_for_resume: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `Review connected accounts, then start fresh under the selected account or continue with the current account. ${agentId} reported: ${reason}.`,
        connected_service_materialization_identity_missing: "ãã®ã»ãã·ã§ã³ã«ã¯ããããªã¢ã©ã¤ãºæ¸ã¿ã®ãã­ãã¤ãã¼ç¶æãåå©ç¨ããããã«å¿è¦ãªæ¥ç¶ãµã¼ãã¹ã®è­å¥æå ±ãããã¾ãããé¸æããã¢ã«ã¦ã³ãã§æ°ããéå§ããããç¾å¨ã®ã¢ã«ã¦ã³ãã§ç¶è¡ãã¦ãã ããã",
        resume_reachability_inputs_missing: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `The daemon could not verify ${agentId} resume state because required resume inputs were missing. Reported reason: ${reason}. Start fresh under the selected account or continue with the current account.`,
        metadata_update_failed: "ã»ãã·ã§ã³ã¯æ°ããèªè¨¼é¸æãä¿å­ã§ãã¾ããã§ãããã»ãã·ã§ã³ã®åæãå®äºãã¦ããããä¸åº¦ãè©¦ããã ããã",
        no_eligible_group_member: "ãã®ãã¼ã«ã«ã¯ç¾å¨ãã©ã¼ã«ããã¯å¯¾è±¡ã®ã¢ã«ã¦ã³ããããã¾ãããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããç¢ºèªããå¿è¦ã«å¿ãã¦ãã­ãã¡ã¤ã«ãåæ¥ç¶ãã¦ãã ããã",
        recovery_retry_scheduled: "Happier ã¯ãã­ãã¤ãã¼å¾©æ§ã®åè©¦è¡ãäºå®ãã¾ãããä»ããåè©¦è¡ããããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããç¢ºèªã§ãã¾ãã",
        recovery_dead_lettered: "Happier ã¯ãã­ãã¤ãã¼å¾©æ§ã®èªååè©¦è¡ãä½¿ãåãã¾ãããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããç¢ºèªããããé¸æãããã­ãã¡ã¤ã«ãåæ¥ç¶ãã¦ãã ããã",
        runtime_auth_recovery_superseded: "ãã®ãã­ãã¤ãã¼å¾©æ§ã®è©¦è¡ã¯ãããæ°ããæ¥ç¶ãµã¼ãã¹ç¶æã«ç½®ãæãããã¾ãããHappier ã¯å¤ãã¢ã«ã¦ã³ããåè©¦è¡ãç¶ãã¾ããã",
        runtime_auth_generation_stale: "ãã®ãã­ãã¤ãã¼å¾©æ§ã®è©¦è¡ã¯ãå¤ãæ¥ç¶ãµã¼ãã¹ä¸ä»£ã«å±ãã¦ãã¾ããææ°ã®åãæ¿ããå¾ã¤ããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããç¢ºèªãã¦ãã ããã",
        hot_apply_unavailable: "ãã®ãã­ãã¤ãã¼ã¯å®è¡ä¸­ã®ã»ãã·ã§ã³ã§å®å¨ã«èªè¨¼ãåãæ¿ãããã¾ãããHappier ã¯å®å¨ãªåèµ·åã¾ãã¯æ¬¡ã®å©ç¨å¯è½ãªå¾©æ§çµè·¯ãå¾ã¡ã¾ãã",
        app_server_unavailable: "ãã­ãã¤ãã¼ã®ã¢ããªãµã¼ãã¼ã¯ãèªè¨¼åãæ¿ãã®ç¢ºèªã¾ãã¯é©ç¨ã«å©ç¨ã§ãã¾ããã§ãããã»ãã·ã§ã³ã®æºåãã§ãããåè©¦è¡ãã¦ãã ããã",
        provider_account_adoption_mismatch: "åãæ¿ãå¾ããã­ãã¤ãã¼ã¯å¥ã®ã¢ã«ã¦ã³ãã®ã¾ã¾ã§ãããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããç¢ºèªããããåãæ¿ããåè©¦è¡ãã¦ãã ããã",
        provider_account_identity_unverified: "Happier ã¯ç¾å¨ã®ãã­ãã¤ãã¼ã¢ã«ã¦ã³ãã®æ¬äººæ§ãè¨¼æã§ãã¾ããã§ãããããå¼·ãè¨¼æãå¾ãããã¾ã§ãåä¸ã¢ã«ã¦ã³ãã¸ã®åå²ãé¿ãã¾ãã",
        post_switch_verification_failed: "Happier ã¯ããã­ãã¤ãã¼ãé¸æããã¢ã«ã¦ã³ããæ¡ç¨ãããã¨ãç¢ºèªã§ãã¾ããã§ãããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããç¢ºèªããããåãæ¿ããåè©¦è¡ãã¦ãã ããã",
        quota_snapshot_stale: "ææ°ã®ã¯ã©ã¼ã¿ã¹ãããã·ã§ãããå¤ããããããäºé²çãªåãæ¿ãã«ã¯ä½¿ãã¾ãããæ°ããã¯ã©ã¼ã¿ãå©ç¨å¯è½ã«ãªãã¾ã§ãHappier ã¯ãªã¢ã¯ãã£ãå¾©æ§ãä½¿ãç¶ãã¾ãã",
        quota_fetch_disabled: "ãã®ãã­ãã¤ãã¼ã§ã¯ç¾å¨ã¯ã©ã¼ã¿ç¢ºèªãç¡å¹ã§ããHappier ã¯ãªã¢ã¯ãã£ãå¾©æ§ãä½¿ãç¶ãã¾ãã",
        quota_fetch_backoff: "ãã­ãã¤ãã¼ã¾ãã¯ãããã¯ã¼ã¯ã®å¿ç­å¾ãã¯ã©ã¼ã¿ç¢ºèªã¯ä¸æçã«ããã¯ãªãä¸­ã§ããHappier ã¯å¾ã§ã¯ã©ã¼ã¿æ´æ°ãåè©¦è¡ãã¾ãã",
        auth_surface_weakly_verified: "Happier ã¯é¸æãããèªè¨¼ãã¡ã¤ã«ãæ¸ãæãããããã¨ãç¢ºèªãã¾ãããããã®ãã­ãã¤ãã¼ã¯ç¾å¨ã®æ­£ç¢ºãªã¢ã«ã¦ã³ãæ¬äººæ§ãå¬éãã¦ãã¾ããã",
        connected_service_restart_requested: "é¸æããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããåæ ãããããHappier ãå®å¨ãªã»ãã·ã§ã³åèµ·åãè¦æ±ãã¾ããã",
        connected_service_credential_reconnect_required: "ãã®ã»ãã·ã§ã³ãåéããã«ã¯ãé¸æããæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããåæ¥ç¶ããå¿è¦ãããã¾ãããã­ãã¡ã¤ã«ãåæ¥ç¶ãã¦ããåè©¦è¡ãã¦ãã ããã",
        claude_subscription_missing_claude_code_scope: "ãã® Claude ãã­ãã¡ã¤ã«ã¯ Claude Code ã®ã¹ã³ã¼ããä»ä¸ãããåã«æ¥ç¶ããã¾ãããåæ¥ç¶ãã¦ãããã»ãã·ã§ã³ã¾ãã¯ãã¼ã«åãæ¿ããåè©¦è¡ãã¦ãã ããã",
        claude_subscription_native_auth_materialization_failed: "Happier ã¯ãã®ãã­ãã¡ã¤ã«ç¨ã® Claude Code ãã¤ãã£ãèªè¨¼æå ±ãã¡ã¤ã«ãä½æã§ãã¾ããã§ããããã­ãã¡ã¤ã«ãåæ¥ç¶ããããå¥ã®ãã¼ã«ã¡ã³ãã¼ãé¸æãã¦ãã ããã",
        claude_subscription_setup_token_not_supported_for_unified: "Claude Unified ã¢ã¼ãã§ã¯ããã¤ãã£ã OAuth èªè¨¼æå ±ã§ Claude CLI ãèµ·åããå¿è¦ãããã¾ããã»ããã¢ãããã¼ã¯ã³ã§ã¯ãªã OAuth ã§ãã®ãã­ãã¡ã¤ã«ãåæ¥ç¶ãã¦ãã ããã",
      },
      actions: {
        viewLatestFork: "ææ°ã®ãã©ã¼ã¯ãè¡¨ç¤º",
        viewNativeFork: "ãã¤ãã£ããã©ã¼ã¯ãè¡¨ç¤º",
      },
    },
    reconnect: {
      identityMismatchTitle: "æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããç½®ãæãã¾ããï¼",
      identityMismatchBody: "æ°ããèªè¨¼æå ±ã¯å¥ã®ãã­ãã¤ãã¼ã¢ã«ã¦ã³ãã«å±ãã¦ãã¾ããåããã­ãã¡ã¤ã«IDãç¶­æãããªã³ã¯ãããã¢ã«ã¦ã³ããç½®ãæããã«ã¯ç¢ºèªãã¦ãã ããã",
      identityMismatchConfirm: "ã¢ã«ã¦ã³ããç½®ãæãã",
      targetMismatch: "ãã®åæ¥ç¶ã¯å¥ã®æ¥ç¶æ¸ã¿ãã­ãã¡ã¤ã«ã®èªè¨¼æå ±ãè¿ãã¾ãããå¯¾è±¡ã®ãã­ãã¡ã¤ã«ããåæ¥ç¶ãããç´ãã¦ãã ããã",
    },
    defaultAuth: {
      title: "ããã©ã«ãã®ããã¯ã¨ã³ãè¨­å®",
      footer:
        "æ°ããã»ãã·ã§ã³éå§æã«åããã¯ã¨ã³ããä½¿ãæ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããé¸ã³ã¾ãã",
      agentDetailTitle: "ããã©ã«ãèªè¨¼",
      agentDetailFooter:
        "æ¥ç¶ãµã¼ãã¹è¨­å®ã§ä½¿ããããã®ã¨åãããã©ã«ãå¤ãæ¸ãè¾¼ã¿ã¾ãã",
      rowDetail: "ããã©ã«ã",
      warning: {
        connected_profile_unavailable:
          "ããã©ã«ãã®æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ããä½¿ç¨ã§ããªãããããã¤ãã£ãèªè¨¼ãä½¿ãã¾ãã",
        connected_group_unavailable:
          "ããã©ã«ãã®æ¥ç¶æ¸ã¿ãã¼ã«ãä½¿ç¨ã§ããªãããããã¤ãã£ãèªè¨¼ãä½¿ãã¾ãã",
        connected_group_disabled:
          "ããã§ã¯æ¥ç¶æ¸ã¿ãã¼ã«ãç¡å¹ãªããããã¤ãã£ãèªè¨¼ãä½¿ãã¾ãã",
        connected_service_unsupported:
          "ãã®ããã¯ã¨ã³ãã¯ãã®æ¥ç¶ãµã¼ãã¹ã«å¯¾å¿ãã¦ããªãããããã¤ãã£ãèªè¨¼ãä½¿ãã¾ãã",
      },
      poolSuggestion: {
        body: ({ pool }: { pool: string }) => `${pool} ãã¼ã«ãä½¿ãã¨ãã»ãã·ã§ã³ãã¬ã¼ãå¶éãåé¿ãã¦ã­ã¼ãã¼ã·ã§ã³ãã¾ãã`,
        accept: "ãã¼ã«ãä½¿ã",
        dismiss: "éãã",
      },
    },
    list: {
      empty: "æ¥ç¶æ¸ã¿ãµã¼ãã¹ã¯ã¾ã ããã¾ããã",
      connectedCount: ({ count }: { count: number }) => `${count} ä»¶æ¥ç¶æ¸ã¿`,
      needsReauth: "åèªè¨¼ãå¿è¦",
      notConnected: "æªæ¥ç¶",
      addServiceTitle: "ãµã¼ãã¹ãæ¥ç¶",
      addServiceMessage: "ã¢ã«ã¦ã³ããæ¥ç¶ãããµã¼ãã¹ãé¸æãã¦ãã ããã",
    },
    providerStateSharing: {
      title: "ãã­ãã¤ãã¼ç¶æã®å±æ",
      footer: "æ¥ç¶æ¸ã¿ãµã¼ãã¹ã®èªè¨¼ã¯å¸¸ã«åé¢ãããã¾ã¾ã§ããã»ãã·ã§ã³ç¶æã¯æ¢å®ã§æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãéã§å±æãããå¯¾å¿ãã­ãã¤ãã¼ãåãã»ãã·ã§ã³ãåéã§ãã¾ããã»ãã·ã§ã³ãåãããå ´åã¯ãªãã«ãã¦ãã ããã",
      configTitle: "ãã­ãã¤ãã¼è¨­å®ãå±æ",
      agentConfigTitle: ({ agent }: { agent: string }) => `${agent} ã®è¨­å®å±æ`,
      configLinkedTitle: "ç¾å¨ã®è¨­å®ããªã³ã¯",
      configLinkedSubtitle: "å¯¾å¿ãã¦ããå ´åã¯ãªã³ã¯ãä½¿ããæ¥ç¶æ¸ã¿ãµã¼ãã¹ã®ã»ãã·ã§ã³ãç¾å¨ã®ãã­ãã¤ãã¼è¨­å®ãèª­ãããã«ãã¾ãã",
      configCopiedTitle: "è¨­å®ã¹ãããã·ã§ãããã³ãã¼",
      configCopiedSubtitle: "èªè¨¼ã materialize ãããã³ã«ãã­ãã¤ãã¼è¨­å®ãã³ãã¼ãã¾ãã",
      configIsolatedTitle: "è¨­å®ãåé¢",
      configIsolatedSubtitle: "ãã¤ãã£ãã®ãã­ãã¤ãã¼è¨­å®ãæ¥ç¶æ¸ã¿ãµã¼ãã¹ã®ãã¼ã ã¨å±æãã¾ããã",
      stateTitle: "ãã­ãã¤ãã¼ã®ã»ãã·ã§ã³ã¨ç¶æãå±æ",
      agentStateTitle: ({ agent }: { agent: string }) => `${agent} ã®ã»ãã·ã§ã³ã¨ç¶æå±æ`,
      stateEnabledSubtitle: "å¯¾å¿ãã­ãã¤ãã¼ã§ããã¤ãã£ãèªè¨¼ã¨æ¥ç¶æ¸ã¿ãµã¼ãã¹èªè¨¼ã®éã§åãã»ãã·ã§ã³ãåéã§ããããã«ãã¾ãã",
      stateDisabledSubtitle: "ãã­ãã¤ãã¼åºæã®å±æãã­ã¼ãæå¹ã§ãªãéãããã­ãã¤ãã¼ã®ã»ãã·ã§ã³ã¨ã­ã¼ã«ã«ç¶æãåé¢ãã¾ãã",
      sharedStatePrivacyTitle: "ãã­ãã¤ãã¼ç¶æãå±æ",
      sharedStatePrivacyBody: ({ agent }: { agent: string }) =>
        `${agent} ã¯æ¥ç¶æ¸ã¿ãµã¼ãã¹ã®ãã¼ã ããã­ã¼ã«ã«ã®ãã­ãã¤ãã¼ã»ãã·ã§ã³ãã¡ã¤ã«ãèª­ãå¯è½æ§ãããã¾ããé¢é£ä»ãã¦ãããã¢ã«ã¦ã³ãã§ã®ã¿æå¹ã«ãã¦ãã ããã`,
      sharedStateActiveNoteTitle: "ã»ãã·ã§ã³ã¯æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãéã§å±æããã¾ã",
      sharedStateActiveNoteBody: "å¯¾å¿ãã­ãã¤ãã¼ã¯ãæ¥ç¶ãããã¹ã¦ã®ã¢ã«ã¦ã³ãã§ã­ã¼ã«ã«ã®ãã­ãã¤ãã¼ã»ãã·ã§ã³ãã¡ã¤ã«ãèª­ã¿åãã¾ããåã¢ã«ã¦ã³ãã®ã»ãã·ã§ã³ãåããã«ã¯ããã­ãã¤ãã¼ã®ã»ãã·ã§ã³ã¨ç¶æãå±æãããªãã«ãã¦ãã ããã",
      unavailable: {
        notImplemented: "ãã®ãã­ãã¤ãã¼ã§ã¯å±æãã¾ã å©ç¨ã§ãã¾ããã",
        dynamicDiagnosticsRequired: "å±æãæå¹ã«ããåã«ãå®è¡æã®å©ç¨å¯å¦ãã§ãã¯ãå¿è¦ã§ãã",
      },
    },
    quota: {
      refreshing: "ä½¿ç¨éãæ´æ°ä¸­â¦",
      loading: "èª­ã¿è¾¼ã¿ä¸­â¦",
      error: ({ message }: { message: string }) => `ã¨ã©ã¼: ${message}`,
      lastUpdated: ({ time }: { time: string }) => `æçµæ´æ°: ${time}`,
      lastUpdatedStale: ({ time }: { time: string }) => `æçµæ´æ°: ${time} â¢ å¤ã`,
      noData: "ã¯ã©ã¼ã¿ãã¼ã¿ã¯ã¾ã ããã¾ãã",
      planLabel: ({ plan }: { plan: string }) => `ãã©ã³: ${plan}`,
      recoveryCreditTitle: ({ count }: { count: number }) => count === 1 ? "1 reset available" : `${count} resets available`,
      recoveryCreditSubtitle: "ä»ããä½¿ç¨éãªã»ãããé©ç¨ãã¦ã¯ã©ã¼ã¿ãåå¾©ãã¾ãã",
      recoveryCreditExpires: ({ time }: { time: string }) => `Expires: ${time}`,
      recoveryCreditApplying: "ãªã»ãããé©ç¨ä¸­â¦",
      recoveryCreditMachineUnavailable: "ãã®ãªã»ãããé©ç¨ã§ããã¢ã¯ãã£ããªãã·ã³ãããã¾ããã",
      recoveryCreditNothingToReset: "ç¾å¨ããªã»ãããå¿è¦ãªä½¿ç¨éä¸éã®æ ã¯ããã¾ããã",
      recoveryCreditBadge: ({ count }: { count: number }) => count === 1 ? "1 reset" : `${count} resets`,
      remaining: ({ percent }: { percent: string }) => `æ®ã${percent}`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `æ®ã${percent} Â· ${reset}å¾ã«ãªã»ãã`,
      usageCount: ({ used, limit }: { used: number; limit: number }) =>
        `${used}/${limit} ä½¿ç¨æ¸ã¿`,
      duration: {
        seconds: ({ seconds }: { seconds: number }) => `${seconds}ç§`,
        now: "ä»",
        outdated: "å¤ã",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}æ¥ ${hours}æé`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}æé ${minutes}å`,
        hours: ({ hours }: { hours: number }) => `${hours}æé`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}å`,
      },
    },
    account: {
      refreshA11y: "ä½¿ç¨ç¶æ³ã¨å¶éãæ´æ°",
      usageCaption: "ä½¿ç¨ç¶æ³",
      resetsCaption: "ã¯ã©ã¼ã¿ã®ãªã»ãã",
      credits: {
        title: "ã¯ã¬ã¸ãã",
        balance: ({ balance }: { balance: string }) => `${balance} ã¯ã¬ã¸ãã`,
        spent: "æ®ããªã",
        includedUsed: "å«ã¾ããä¸éãä½¿ãåãã¾ãã Â· ã¯ã¬ã¸ããå©ç¨å¯è½",
      },
      usedDetail: ({ used, limit }: { used: string; limit: string }) => `${used}/${limit} ä½¿ç¨`,
      capacity: ({ percent }: { percent: number }) => `å®¹é ${percent}%`,
      memberEnabledLabel: "ãã¼ã«ã§æå¹",
      poolsLabel: "ãã¼ã«",
      planEmailSubtitle: ({ plan, email }: { plan: string; email: string }) => `${plan} Â· ${email}`,
      poolsCount: ({ count }: { count: number }) => `${count} ä»¶ã®ãã¼ã«`,
      defaultStarA11y: "ããã©ã«ãã®ã¢ã«ã¦ã³ã",
      setActiveA11y: "ã¢ã¯ãã£ããªã¢ã«ã¦ã³ãã«è¨­å®",
      activeMemberA11y: "ã¢ã¯ãã£ããªã¢ã«ã¦ã³ã",
      resets: {
        use: "ä½¿ç¨",
        available: "ãªã»ããå©ç¨å¯è½",
        remainingCount: ({ count }: { count: number }) => `ä¿å­æ¸ã¿ãªã»ããï¼${count}`,
        appliesTo: ({ limits }: { limits: string }) => `å¯¾è±¡ï¼${limits}`,
        fiveHourLimit: "5æéã®å¶é",
        weeklyLimit: "é±éã®å¶é",
        unavailableReasons: {
          paused: "ä¸æåæ­¢ä¸­",
          cooldown: "ã¯ã¼ã«ãã¦ã³å¾ã¡",
          ineligible: "å¯¾è±¡å¤",
          not_selected: "æªé¸æ",
          provider_unavailable: "ãã­ãã¤ãã¼å©ç¨ä¸å¯",
          not_started: "ã¾ã éå§ããã¦ãã¾ãã",
          expired: "æéåã",
          consumed: "ä½¿ç¨æ¸ã¿",
          unknown: "ç¾å¨å©ç¨ã§ãã¾ãã",
        },
        rowLabel: ({ date, countdown }: { date: string; countdown: string }) => `${date} ã«æéåã Â· ${countdown}`,
        now: "ä»",
        inDays: ({ days }: { days: number }) => `${days}æ¥å¾`,
        confirmTitle: "ãã®ãªã»ãããä½¿ç¨ãã¾ããï¼",
        confirmMessage: "ä½¿ç¨éã®ãªã»ãããé©ç¨ãã¦ã¯ã©ã¼ã¿ãä»ããåå¾©ãã¾ããåã«æ»ãã¾ããã",
        confirmCta: "ãªã»ãããä½¿ç¨",
      },
    },
    requestErrors: {
      unreachable: "Happier ãµã¼ãã¼ã«æ¥ç¶ã§ãã¾ããããããã¯ã¼ã¯ã¾ãã¯ VPN æ¥ç¶ãç¢ºèªãã¦ãããä¸åº¦ãè©¦ããã ããã",
      timeout: "Happier ãµã¼ãã¼ãæéåã«å¿ç­ãã¾ããã§ããã",
      serverHttp: ({ status }: { status: string }) => `Happier ãµã¼ãã¼ãã¨ã©ã¼ (${status}) ãè¿ãã¾ããããã°ãããã¦ããããä¸åº¦ãè©¦ããã ããã`,
    },
    oauthPaste: {
      invalidConfig: "æ¥ç¶æ¸ã¿ãµã¼ãã¹ã®è¨­å®ãç¡å¹ã§ãã",
      connectWebGroupTitle: "æ¥ç¶ï¼Webï¼",
      connectWebDescription:
        "èªå¯URLãéãããã©ã¦ã¶ã§OAuthãå®äºããããæçµçã«ãªãã¤ã¬ã¯ããããURLãã³ãã¼ãã¦Happierã«è²¼ãä»ãã¦ãã ããã",
      openAuthorizationUrl: "èªå¯ URL ãéã",
      opensInNewTab: "æ°ããã¿ãã§éãã¾ã",
      preparing: "æºåä¸­â¦",
      pasteRedirectUrl: "ãªãã¤ã¬ã¯ã URL ãè²¼ãä»ã",
      pasteRedirectUrlPlaceholder: "ãªãã¤ã¬ã¯ã URL ãè²¼ãä»ã",
      pasteRedirectUrlPromptBody:
        "OAuth ãå®äºãããããã©ã¦ã¶ã®ã¢ãã¬ã¹ãã¼ã«è¡¨ç¤ºããã¦ããæçµçãªãªãã¤ã¬ã¯ã URL ãã³ãã¼ãã¦ãããã«è²¼ãä»ãã¦ãã ããã",
      providerOverrides: {
        antigravity: {
          connectWebDescription: "æ¬¡ã®æé ï¼Google ã§ã­ã°ã¤ã³ãã¾ããAntigravity ã«ã³ãã¼ç¨ã®èªè¨¼ã³ã¼ããè¡¨ç¤ºããã¾ãã",
          pasteRedirectUrlPromptBody: "1) Google ã§ã­ã°ã¤ã³ãã¾ãã2) antigravity.google ã«è¡¨ç¤ºãããèªè¨¼ã³ã¼ããã³ãã¼ãã¾ãã3) ãã®ã­ã°ã¤ã³ç»é¢ãéããã¾ã¾ãä¸ã«è²¼ãä»ãã¾ãã",
          pasteRedirectUrlPlaceholder: "Antigravity ã®èªè¨¼ã³ã¼ããè²¼ãä»ã",
          pasteRedirectUrlTitle: "èªè¨¼ã³ã¼ããè²¼ãä»ã",
        },
        claudeSubscription: {
          connectWebDescription:
            "æ¬¡ã®æé : éãããã¼ã¸ã§ãµã¤ã³ã¤ã³ãã¦ãã ãããClaude ã¯èªåãªãã¤ã¬ã¯ãã§ã¯ãªãã³ã¼ãæå­åãè¡¨ç¤ºããå ´åãããã¾ãã",
          pasteRedirectUrlPromptBody:
            "1) éãããã¼ã¸ã§ãµã¤ã³ã¤ã³ãã¾ãã2) æçµURL ã¾ãã¯ Claude ã«è¡¨ç¤ºãããå®å¨ãª \"code#state\" ãã³ãã¼ãã¾ãã3) ä¸ã®å¥åæ¬ã«è²¼ãä»ãã¾ãã",
          pasteRedirectUrlPlaceholder: "ãªãã¤ã¬ã¯ã URL ã¾ãã¯ code#state ãè²¼ãä»ã",
          errors: {
            missingState:
              "OAuth state ãããã¾ãããClaude ãã³ã¼ããè¡¨ç¤ºããå ´åã¯ãã³ã¼ãã ãã§ãªãå®å¨ãª \"code#state\" ãã³ãã¼ãã¦ãã ããã",
          },
        },
      },
      tryDeviceInstead: "ããã¤ã¹èªè¨¼ãè©¦ã",
      tryEmbeddedInstead: "ã¢ããªåãã©ã¦ã¶ãè©¦ã",
      working: "å¦çä¸­â¦",
      alerts: {
        connectedTitle: "æ¥ç¶æ¸ã¿",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId}ï¼${profileId}ï¼ãæ¥ç¶ãã¾ããã`,
        failedToOpenUrl: "URL ãéãã¾ããã§ãã",
        failedToConnect: "æ¥ç¶ã«å¤±æãã¾ãã",
      },
      errors: {
        missingState: "ãªãã¤ã¬ã¯ã URL ã« OAuth state ãããã¾ããã",
        stateMismatch: "ãã®èªå¯ã¬ã¹ãã³ã¹ã¯ç¾å¨ã®è©¦è¡ã¨ä¸è´ãã¾ãããæ°ããèªå¯ãéå§ãã¦ãã ããã",
        rejected: ({ reason }: { reason: string }) => `ãã­ãã¤ãã¼ãèªå¯ãæå¦ãã¾ãã: ${reason}`,
        rejectedGeneric: "ãã­ãã¤ãã¼ãèªå¯ãæå¦ãã¾ããã",
        exchangeOutcomeUnknown: "ãµã¤ã³ã¤ã³ãå®äºãããç¢ºèªã§ãã¾ããã§ãããæ¥ç¶æ¸ã¿ã®ã¢ã«ã¦ã³ããç¢ºèªããå¿è¦ã§ããã°æ°ããã³ã¼ãã§ãµã¤ã³ã¤ã³ãç´ãã¦ãã ããã",
        responseKept: "ãªã¯ã¨ã¹ãã¯éä¿¡ããã¾ããã§ãããæ¥ç¶ãç¢ºèªãããç¶ããããæ¼ãã¦è²¼ãä»ãæ¸ã¿ã®å¿ç­ãä½¿ç¨ãã¦ãã ããã",
      },
    },
    oauthEmbedded: {
      title: "æ¥ç¶ï¼ã¢ããªåãã©ã¦ã¶ï¼",
      description:
        "åãè¾¼ã¿ãã©ã¦ã¶ã§ãµã¤ã³ã¤ã³ãéå§ãã¾ãããã¾ããããªãå ´åã¯ããªãã¤ã¬ã¯ãURLè²¼ãä»ãæ¹å¼ãä½¿ã£ã¦ãã ããã",
      startButton: "ãµã¤ã³ã¤ã³ãéå§",
    },
    deviceAuth: {
      invalidConfig: "æ¥ç¶æ¸ã¿ãµã¼ãã¹ã®è¨­å®ãç¡å¹ã§ãã",
      title: "æ¥ç¶ï¼ããã¤ã¹ï¼",
      description:
        "æ¤è¨¼ãã¼ã¸ãéããã³ã¼ããå¥åãã¦ãæ¥ç¶ãå®äºããã¾ã§ãã®ç»é¢ãéããã¾ã¾ã«ãã¦ãã ããã",
      openVerificationUrl: "æ¤è¨¼ãã¼ã¸ãéã",
      userCode: "ã¦ã¼ã¶ã¼ã³ã¼ã",
      securityHint:
        "ãã³ã:ãã³ãã¼ããã¿ãããã¦ã³ã¼ããã³ãã¼ã§ãã¾ããå¥åããã®ã¯ auth.openai.com ã®ã¿ã§ãèª°ã¨ãå±æããªãã§ãã ããã",
      deviceAuthDisabledHint:
        "æ¤è¨¼ãã¼ã¸ã§ããã¤ã¹ã³ã¼ãèªå¯ãç¡å¹ã¨è¡¨ç¤ºãããå ´åã¯ãChatGPT ã®è¨­å®ã§ãEnable device code authorization for Codexããæå¹ã«ãã¦åè©¦è¡ãã¦ãã ããã",
      preparing: "æºåä¸­â¦",
      waiting: "æ¿èªå¾ã¡â¦",
      polling: "æ¿èªãç¢ºèªä¸­â¦",
      usePasteInstead: "ä»£ããã«ãªãã¤ã¬ã¯ãURLãè²¼ãä»ãã",
      useBrowserInstead: "ä»£ããã«ã¢ããªåãã©ã¦ã¶ãä½¿ç¨ãã",
      alerts: {
        connectedTitle: "æ¥ç¶æ¸ã¿",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId}ï¼${profileId}ï¼ãæ¥ç¶ãã¾ããã`,
        failedToConnect: "æ¥ç¶ã«å¤±æãã¾ãã",
        failedToStart: "ããã¤ã¹èªè¨¼ã®éå§ã«å¤±æãã¾ãã",
      },
    },
    detail: {
      unknownService: "ä¸æãªæ¥ç¶æ¸ã¿ãµã¼ãã¹ã§ãã",
      actionsGroupTitle: "æä½",
      actions: {
        setDefault: "æ¢å®ã«è¨­å®",
        unsetDefault: "æ¢å®ãè§£é¤",
        editLabel: "ã©ãã«ãç·¨é",
        reconnect: "åæ¥ç¶",
        replaceToken: "ãã¼ã¯ã³ãç½®ãæãã",
        openAccount: "ã¢ã«ã¦ã³ããéã",
      },
      segments: {
        accounts: "ã¢ã«ã¦ã³ã",
        pools: "ãã¼ã«",
      },
      setDefaultProfileTitle: "æ¢å®ã®ãã­ãã¡ã¤ã«ãè¨­å®",
      setDefaultProfileSubtitleDefault: ({ profileId }: { profileId: string }) =>
        `æ¢å®: ${profileId}`,
      setDefaultProfileSubtitleChoose:
        "æ¢å®ã§é¸æããããã­ãã¡ã¤ã«ãé¸æãã¾ã",
      setProfileLabelTitle: "ãã­ãã¡ã¤ã«ã©ãã«ãè¨­å®",
      setProfileLabelSubtitle: "èªè¨¼ããã«ã¼ã«è¡¨ç¤ºãããä»»æã®ã©ãã«",
      addOauthProfileTitle: "OAuthãã­ãã¡ã¤ã«ãè¿½å ",
      addOauthProfileSubtitle: "æ°ããã¢ã«ã¦ã³ããã­ãã¡ã¤ã«ãæ¥ç¶",
      addOauthProfileDeviceTitle: "ããã¤ã¹èªè¨¼ã§è¿½å ",
      addOauthProfileDeviceSubtitle: "Web/ãªã¢ã¼ãç°å¢ã«æ¨å¥¨",
      addOauthProfilePasteTitle: "ãªãã¤ã¬ã¯ãè²¼ãä»ãã§è¿½å ",
      signInWithGoogle: 'Google ã§ã­ã°ã¤ã³',
      addOauthProfilePasteSubtitle: "URL ãã³ãã¼/è²¼ãä»ãããæåãã­ã¼",
      addOauthProfileBrowserTitle: "ã¢ããªåãã©ã¦ã¶ã§è¿½å ",
      addOauthProfileBrowserSubtitle: "å¯¾å¿ç°å¢ã§ã¯çµã¿è¾¼ã¿ãã©ã¦ã¶ãä½¿ç¨",
      connectApiKeyTitle: "APIã­ã¼ã§æ¥ç¶",
      connectApiKeySubtitle: "Anthropic ã® API ã­ã¼ãè²¼ãä»ã",
      connectSetupTokenTitle: "setup-token ã§æ¥ç¶",
      connectSetupTokenSubtitle: "Claude ã® setup-tokenï¼claude setup-tokenï¼ãè²¼ãä»ã",
      connectAccessTokenTitle: "ã¢ã¯ã»ã¹ãã¼ã¯ã³ã§æ¥ç¶",
      connectAccessTokenSubtitle: "GitHub personal access token ãè²¼ãä»ã",
      openGithubTokenTemplateTitle: "GitHub ãã¼ã¯ã³ãä½æ",
      openGithubTokenTemplateSubtitle: "Happier ã«å¿è¦ãªæ¨©éãäºåå¥åãã¦ GitHub ãéã",
      disconnectConfirmBody: ({ service, profileId }: { service: string; profileId: string }) =>
        `ã${service}ï¼${profileId}ï¼ããåæ­ãã¾ããï¼`,
      disconnectGroupCleanupConfirmBody: ({ service, profileId, groups }: { service: string; profileId: string; groups: string }) =>
        `ã${service}ï¼${profileId}ï¼ããåæ­ãã${groups} ããåé¤ãã¾ããï¼`,
      prompts: {
        profileIdTitle: "ãã­ãã¡ã¤ã«ID",
        profileIdBody: "work / personal / alt ã®ãããªç­ãã©ãã«ãä½¿ã£ã¦ãã ããã",
        profileIdPlaceholder: "work-ja",
        apiKeyTitle: "API ã­ã¼",
        apiKeyBody: "Anthropic ã® API ã­ã¼ãè²¼ãä»ãã¦ãã ããã",
        apiKeyPlaceholder: "ä¾: sk-ant-â¦",
        setupTokenTitle: "ã»ããã¢ãããã¼ã¯ã³",
        setupTokenBody: "Claude ã® setup-tokenï¼claude setup-tokenï¼ãè²¼ãä»ãã¦ãã ããã",
        setupTokenPlaceholder: "ä¾: sk-ant-oat01-â¦",
        accessTokenTitle: "ã¢ã¯ã»ã¹ãã¼ã¯ã³",
        accessTokenBody: "GitHub personal access token ãè²¼ãä»ãã¦ãã ãããPR ã¨ãªãã¸ããªå¬éãã­ã¼ãå®è¡ã§ããããã«ãContentsãPull requestsãAdministration ãèª­ã¿åã/æ¸ãè¾¼ã¿ã«ãã fine-grained token ãä½¿ç¨ãã¦ãã ããã",
        accessTokenPlaceholder: "github_pat_â¦",
        profileLabelTitle: "ãã­ãã¡ã¤ã«ã©ãã«",
        profileLabelBody: "ä»»æãèªè¨¼ããã«ã¼ã«è¡¨ç¤ºããã¾ãã",
        profileLabelPlaceholder: "ä»äºç¨ã¢ã«ã¦ã³ã",
      },
      alerts: {
        invalidProfileIdTitle: "ç¡å¹ãªãã­ãã¡ã¤ã«ID",
        invalidProfileIdBody:
          "è±æ°å­ããã¤ãã³ãã¢ã³ãã¼ã¹ã³ã¢ï¼æå¤§64ï¼ãä½¿ç¨ãã¦ãã ããã",
        unknownProfileTitle: "ä¸æãªãã­ãã¡ã¤ã«",
        unknownProfileBody: ({ profileId, service }: { profileId: string; service: string }) =>
          `ã${profileId}ãã¨ãããã­ãã¡ã¤ã«ã¯ ${service} ã«å­å¨ãã¾ããã`,
        failedToOpenTokenSetupUrl: "GitHub ãã¼ã¯ã³è¨­å®ãéãã¾ããã§ããã",
      },
      errors: {
        credentialReferencedByGroup: "ãã®ã¢ã«ã¦ã³ãã¯ã¾ã ã¢ã«ã¦ã³ããã¼ã«ã§ä½¿ç¨ããã¦ãã¾ãããã¼ã«ããåé¤ãã¦ããããä¸åº¦ãè©¦ããã ããã",
        credentialNotFound: "ãã®æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãã¯ãã§ã«åé¤ããã¦ãã¾ãã",
        serviceUnsupportedServer: 'ãã®ãªã¬ã¼ã¯ãã®æ¥ç¶ãµã¼ãã¹ããµãã¼ããã¦ãã¾ãããæ¥ç¶ããã«ã¯ãªã¬ã¼ãæ´æ°ãã¦ãã ããã',
        credentialRequestFailed: "æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãã®ãªã¯ã¨ã¹ãã«å¤±æãã¾ãããæ¥ç¶æ¸ã¿ãµã¼ãã¹ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã",
        groupRequestFailed: "ã¢ã«ã¦ã³ããã¼ã«ã®ãªã¯ã¨ã¹ãã«å¤±æãã¾ãããæ¥ç¶æ¸ã¿ãµã¼ãã¹ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã",
        generationConflict: "æä½ã®å®äºåã«ãã®ã¢ã«ã¦ã³ããã¼ã«ãå¤æ´ããã¾ãããæ¥ç¶æ¸ã¿ãµã¼ãã¹ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã",
        groupNotFound: "ãã®ã¢ã«ã¦ã³ããã¼ã«ã¯ããå­å¨ãã¾ãããæ¥ç¶æ¸ã¿ãµã¼ãã¹ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã",
        memberNotFound: "ãã®ã¢ã«ã¦ã³ãã¯ãããã¼ã«ã®ã¡ã³ãã¼ã§ã¯ããã¾ãããæ¥ç¶æ¸ã¿ãµã¼ãã¹ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã",
        profileNotFound: "ãã®æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãã¯ããå­å¨ãã¾ãããæ¥ç¶æ¸ã¿ãµã¼ãã¹ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã",
        fallbackDisabled: "ãã®ãµã¼ãã¼ã§ã¯æåãã¼ã«åãæ¿ããç¡å¹ã§ãã",
        requestFailed: "æ¥ç¶æ¸ã¿ãµã¼ãã¹ã®ãªã¯ã¨ã¹ãã«å¤±æãã¾ãããæ¥ç¶æ¸ã¿ãµã¼ãã¹ãæ´æ°ãã¦ããä¸åº¦ãè©¦ããã ããã",
        runtimeCooldown: ({ reset }: { reset: string }) =>
          `ãã®ã¢ã«ã¦ã³ãã¯ ${reset} ã¾ã§ã¯ã¼ã«ãã¦ã³ä¸­ã§ãã`,
        runtimeCooldownWithoutReset: "ãã®ã¢ã«ã¦ã³ãã¯ä¸æçã«ã¯ã¼ã«ãã¦ã³ä¸­ã§ãã",
        runtimeCooldownOverrideTitle: "ã¯ã¼ã«ãã¦ã³ä¸­ã®ã¢ã«ã¦ã³ãã«åãæ¿ãã¾ããï¼",
        runtimeCooldownOverrideBody: ({ reset }: { reset: string }) =>
          `ãã®ã¢ã«ã¦ã³ãã¯ ${reset} ã¾ã§ã¯ã¼ã«ãã¦ã³ä¸­ã§ããããã§ãåãæ¿ãã¾ããï¼`,
        runtimeCooldownOverrideBodyWithoutReset: "ãã®ã¢ã«ã¦ã³ãã¯ä¸æçã«ã¯ã¼ã«ãã¦ã³ä¸­ã§ããããã§ãåãæ¿ãã¾ããï¼",
        runtimeCooldownOverrideConfirm: "ããã§ãåãæ¿ãã",
        disconnectGroupCleanupRetryTitle: "ãã¼ã«ããåé¤ãã¾ããï¼",
        disconnectGroupCleanupRetryBody: ({ service, profileId }: { service: string; profileId: string }) =>
          `${service}ï¼${profileId}ï¼ã¯ã¾ã ã¢ã«ã¦ã³ããã¼ã«ã§ä½¿ç¨ããã¦ãã¾ãããã¼ã«ããåé¤ãã¦åæ­ãã¾ããï¼`,
        disconnectGroupCleanupRetryConfirm: "åé¤ãã¦åæ­",
      },
      profiles: {
        empty: "ãã­ãã¡ã¤ã«ã¯ã¾ã ããã¾ããã",
        connected: "æ¥ç¶æ¸ã¿",
        defaultBadge: "æ¢å®",
        needsReauth: "åèªè¨¼ãå¿è¦",
        refreshing: "æ´æ°ä¸­",
        refreshFailedRetryable: "æ´æ°ã«å¤±æãã¾ãããåè©¦è¡ããã¾ã",
      },
      groups: {
        title: "ãã¼ã«",
        empty: "ãã¼ã«ã¯ã¾ã ããã¾ããã",
        activeMember: ({ member }: { member: string }) => `ã¢ã¯ãã£ã ${member}`,
        memberIdentity: ({ label, id }: { label: string; id: string }) => `${label} (${id})`,
        enabledMembers: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} æå¹`,
        autoFallbackEnabled: "èªåãã©ã¼ã«ããã¯ãªã³",
        autoFallbackDisabled: "èªåãã©ã¼ã«ããã¯ãªã",
        strategyPriority: "åªåé ",
        strategyLeastLimited: "å¶éãå°ãªããã®ãåªå",
        strategyExpiryFirst: "æéã®è¿ãå©ç¨æ ãåªå",
        strategyPerSessionSoftmax: "ã»ãã·ã§ã³ãã¨ï¼éã¿ä»ãã©ã³ãã ï¼",
        strategyPerSessionUniform: "セッションごと（ランダム）",
        strategyManual: "æååãæ¿ã",
        priority: ({ priority }: { priority: string }) => `åªååº¦ ${priority}`,
        statusReady: "æºåå®äº",
        statusExhausted: "ä½¿ç¨æ ãªã",
        statusNeedsMembers: "æå¹ãªã¡ã³ãã¼ãå¿è¦",
        cooldown: ({ time }: { time: string }) => `${time} ã¾ã§ã¯ã¼ã«ãã¦ã³`,
        memberActive: "ã¢ã¯ãã£ãã¡ã³ãã¼",
        memberEnabled: "æå¹",
        memberDisabled: "ç¡å¹",
        memberPriority: ({ priority }: { priority: number }) => `åªååº¦ ${priority}`,
        memberExhaustedUntil: ({ time }: { time: string }) => `${time} ã¾ã§ä½¿ç¨æ ãªã`,
        memberQuotaExhaustedUntil: ({ time }: { time: string }) => `${time} ã¾ã§ä½¿ç¨å¶éä¸­`,
        memberRateLimitedUntil: ({ time }: { time: string }) => `${time} ã¾ã§ã¬ã¼ãå¶éä¸­`,
        memberCapacityLimitedUntil: ({ time }: { time: string }) => `${time} ã¾ã§å®¹éå¶éä¸­`,
        memberAuthInvalidUntil: ({ time }: { time: string }) => `${time} ã¾ã§èªè¨¼ãç¡å¹`,
        memberPlanUnavailableUntil: ({ time }: { time: string }) => `${time} ã¾ã§ãã©ã³ãå©ç¨ã§ãã¾ãã`,
        memberValidationBlockedUntil: ({ time }: { time: string }) => `${time} ã¾ã§æ¤è¨¼ããã­ãã¯ããã¦ãã¾ã`,
        memberLastFailure: ({ reason }: { reason: string }) => `ååã®åé¡: ${reason}`,
        memberAutoDisabledModelNotEntitled: "èªåçã«ç¡å¹åï¼é¸æããã¢ãã«ã¯å©ç¨ã§ãã¾ãã",
        warningNoEnabledMembers: "ãã©ã¼ã«ããã¯ã«ä½¿ããæå¹ãªã¡ã³ãã¼ãããã¾ããã",
        warningNoFallbackMember: "èªåãã©ã¼ã«ããã¯ã§ã¢ã«ã¦ã³ããåãæ¿ããã«ã¯ãå¥ã®ã¡ã³ãã¼ãè¿½å ã¾ãã¯æå¹åãã¦ãã ããã",
      },
      groupActions: {
        title: "ãã¼ã«æä½",
        createTitle: "ãã¼ã«ãä½æ",
        createSubtitle: "ãã®æ¥ç¶æ¸ã¿ãµã¼ãã¹ã®ãã©ã¼ã«ããã¯ãã¼ã«ãè¿½å ãã¾ãã",
        groupIdTitle: "ãã¼ã«ID",
        groupIdBody: "ãã®æ¥ç¶æ¸ã¿ãµã¼ãã¹ãã¼ã«ã®ç­ãIDãé¸ãã§ãã ããã",
        groupIdPlaceholder: "team-pool-ja",
        invalidGroupIdTitle: "ç¡å¹ãªãã¼ã«ID",
        invalidGroupIdBody: "è±å­ãæ°å­ããããããã¤ãã³ãã¢ã³ãã¼ã¹ã³ã¢ãä½¿ç¨ãã¦ãã ããï¼æå¤§64æå­ï¼ã",
        displayNameTitle: "ãã¼ã«è¡¨ç¤ºå",
        displayNameBody: "ä»»æãèªè¨¼ããã«ã¼ã¨è¨­å®ã«è¡¨ç¤ºããã¾ãã",
        displayNamePlaceholder: "ãã¼ã ãã¼ã«",
        editTitle: "è¡¨ç¤ºåãç·¨é",
        deleteTitle: "ãã¼ã«ãåé¤",
        deleteConfirmTitle: "ãã¼ã«ãåé¤",
        deleteConfirmBody: ({ group }: { group: string }) => `ã${group}ããåé¤ãã¾ããï¼ãã®ãã¼ã«ãä½¿ãã»ãã·ã§ã³ã§ã¯å¥ã®ã¢ã«ã¦ã³ãé¸æãå¿è¦ã«ãªãã¾ãã`,
        enableFallback: "èªåãã©ã¼ã«ããã¯ãæå¹å",
        disableFallback: "èªåãã©ã¼ã«ããã¯ãç¡å¹å",
        accountFallbackDisabled: "ãã®ãµã¼ãã¼ã§ã¯èªåãã©ã¼ã«ããã¯ãç¡å¹ã§ãã",
        runtimeFallbackUnsupported: "ãã®ãµã¼ãã¹ã¯å®è¡æã®ã¢ã«ã¦ã³ããã©ã¼ã«ããã¯ã«ã¯ä½¿ç¨ã§ãã¾ããã",
        useManualStrategy: "æååãæ¿ããä½¿ã",
        usePriorityStrategy: "åªåé ãä½¿ã",
        addMember: "ã¡ã³ãã¼ãè¿½å ",
        addMemberSubtitle: "æ¢å­ã®æ¥ç¶æ¸ã¿ãã­ãã¡ã¤ã«ããã®ãã¼ã«ã«è¿½å ãã¾ãã",
        noProfilesAvailable: "ãã¹ã¦ã®æ¥ç¶æ¸ã¿ãã­ãã¡ã¤ã«ã¯ãã§ã«ã¡ã³ãã¼ã§ãã",
        memberProfileTitle: "ã¡ã³ãã¼ãã­ãã¡ã¤ã«",
        memberProfileBody: "ãã®ãã¼ã«ã«è¿½å ãããã­ãã¡ã¤ã«IDãå¥åãã¦ãã ããã",
        makeActive: "ã¢ã¯ãã£ãã«ãã",
        activeMember: "ã¢ã¯ãã£ãã¡ã³ãã¼",
        enableMember: "ã¡ã³ãã¼ãæå¹å",
        disableMember: "ã¡ã³ãã¼ãç¡å¹å",
        editPriority: "åªååº¦ãç·¨é",
        priorityTitle: "ã¡ã³ãã¼åªååº¦",
        priorityBody: "å°ããæ°å­ããåã«è©¦ããã¾ãã",
        invalidPriorityTitle: "ç¡å¹ãªåªååº¦",
        invalidPriorityBody: "æ´æ°ãå¥åãã¦ãã ããã",
        removeMember: "ã¡ã³ãã¼ãåé¤",
        removeMemberConfirmTitle: "ã¡ã³ãã¼ãåé¤",
        removeMemberConfirmBody: ({ profileId }: { profileId: string }) => `ãã®ãã¼ã«ããã${profileId}ããåé¤ãã¾ããï¼`,
        removeMembersConfirmBody: ({ count, members }: { count: number; members: string }) => `ãã®ãã¼ã«ãã${count === 1 ? "ãã®ã¡ã³ãã¼" : `${count} äººã®ã¡ã³ãã¼`}ãåé¤ãã¾ããï¼\n\n${members}`,
        manageMembersTitle: 'ã¡ã³ãã¼ãç®¡ç',
        manageMembersSubtitle: ({ count, total }: { count: number; total: number }) => `${total} ä»¶ä¸­ ${count} ä»¶ã®ã¢ã«ã¦ã³ã`,
        searchMembersPlaceholder: "ãã­ãã¡ã¤ã«ãæ¤ç´¢",
        membersTitle: "ã¡ã³ãã¼",
        membersSubtitle: "ãã®ãã¼ã«ã«å«ãããã­ãã¡ã¤ã«ãé¸æãã¾ãã",
      },
      groupDetail: {
        routeTitle: "ãã¼ã«",
        nameTitle: "ãã¼ã«å",
        namePromptBody: "è¨­å®ã¨èªè¨¼ããã«ã¼ã«è¡¨ç¤ºããååãé¸ãã§ãã ããã",
        groupIdTitle: "ãã¼ã«ID",
        membersTitle: "ã¡ã³ãã¼",
        membersSubtitle: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} æå¹`,
        optionsTitle: "ãªãã·ã§ã³",
        autoSwitchTitle: "èªåãã©ã¼ã«ããã¯",
        claudeCodeAutoContinueAtUsageLimitTitle: "ä½¿ç¨ä¸éã«éãããClaudeã«å¾æ©ããã",
        claudeCodeAutoContinueAtUsageLimitSubtitle: "æ°ããã»ãã·ã§ã³ã§ã¯ãClaudeãä¸éã®ãªã»ãããå¾ã¡ãèªåçã«ç¶è¡ãã¾ãããªãã«ããã¨ãHappierãå¾©æ§ãç®¡çãã¾ãã",
        autoQuotaResetTitle: "ã¯ã©ã¼ã¿ãªã»ãããèªåçã«ä½¿ç¨",
        autoQuotaResetSubtitle: "ãã¼ã«åã«å©ç¨å¯è½ãªã¢ã«ã¦ã³ãããªããä½¿ãåã£ãã¯ã©ã¼ã¿ããªã»ããã§ããå ´åã«ã®ã¿ãä¿å­ããããªã»ãããæ¶è²»ãã¾ããåæè¨­å®ã¯ãªãã§ãã",
        autoDisablePlanInvalidTitle: "é¸æããã¢ãã«ãå©ç¨ã§ããªãã¢ã«ã¦ã³ããç¡å¹å",
        autoDisablePlanInvalidSubtitle: "ãã©ã³ã§é¸æããã¢ãã«ãå©ç¨ã§ããªãå ´åããã®ãã¼ã«ã¢ã«ã¦ã³ããèªåçã«ç¡å¹åãã¾ããæåã§åã³æå¹ã«ã§ãã¾ããåæè¨­å®ã¯ãªãã§ãã",
        autoSwitchEnabledSubtitle: "ã¢ã¯ãã£ããªã¢ã«ã¦ã³ãã«åå¾©ãå¿è¦ãªã¨ããå¥ã®ã¡ã³ãã¼ã¸åãæ¿ãã¾ãã",
        autoSwitchDisabledSubtitle: "æåã§åãæ¿ããã¾ã§ã¢ã¯ãã£ããªã¡ã³ãã¼ãä½¿ãç¶ãã¾ãã",
        strategyTitle: "é¸ææ¦ç¥",
        strategyPriorityTitle: "åªåé ",
        strategyPrioritySubtitle: "åªååº¦ã®å°ããçªå·ããåã«è©¦ãã¾ãã",
        strategyLeastLimitedTitle: "å¶éãå°ãªãé ",
        strategyLeastLimitedSubtitle: "ä½¿ç¨å¯è½ãªã¯ã©ã¼ã¿ãæãå¤ãã¡ã³ãã¼ãåªåãã¾ãã",
        strategyExpiryFirstSubtitle: "ååãªæ®éãç¢ºä¿ãããªã»ããã¾ãã¯æéãæãè¿ãå©ç¨å¯è½ãªæ ãåªåãã¾ãã",
        strategyPerSessionSoftmaxTitle: "ã»ãã·ã§ã³ãã¨ï¼éã¿ä»ãã©ã³ãã ï¼",
        strategyPerSessionSoftmaxSubtitle: "æ°ããã»ãã·ã§ã³ãã¨ã«ã¢ã«ã¦ã³ããã©ã³ãã ã«é¸ã³ãæ®ãå©ç¨æ ã®å¤ãã¢ã«ã¦ã³ããåªåãã¾ãã",
        strategyPerSessionUniformTitle: "セッションごと（ランダム）",
        strategyPerSessionUniformSubtitle: "新しいセッションごとに、利用可能なアカウントから利用枠に関係なく均等にランダムでアカウントを選びます。",
        softmaxTemperatureTitle: "æ¸©åº¦ (Ï)",
        softmaxTemperatureSubtitle: ({ value }: { value: string }) => `Ï = ${value}ãé«ãã»ã©ã»ãã·ã§ã³ãåç­ã«åæ£ããä½ãã»ã©æ®ãå©ç¨æ ãæãå¤ãã¢ã«ã¦ã³ããåªåãã¾ãã`,
        softmaxTemperaturePromptBody: "0.25ã10 ã®æ¸©åº¦ãå¥åãã¦ãã ãããæ¢å®å¤ã¯ 1.5 ã§ã1ã3 ãé©ãã¦ãã¾ãã",
        softmaxOffsetTitle: "ãªãã»ãã (Î´)",
        softmaxOffsetSubtitle: ({ value }: { value: string }) => `Î´ = ${value} ãã¼ã»ã³ããã¤ã³ããæ°ããã¢ã«ã¦ã³ãããã¹ã¦ã®ã»ãã·ã§ã³ãåãã®ãé²ãã¾ãã`,
        softmaxOffsetPromptBody: "0.1ã100 ã®ãªãã»ããï¼ãã¼ã»ã³ããã¤ã³ãï¼ãå¥åãã¦ãã ãããæ¢å®å¤ã¯ 10 ã§ã5ã20 ãé©ãã¦ãã¾ãã",
        invalidSoftmaxValueTitle: "ç¡å¹ãªå¤",
        invalidSoftmaxTemperatureBody: "0.25ã10 ã®æ°å¤ãå¥åãã¦ãã ããã",
        invalidSoftmaxOffsetBody: "0.1ã100 ã®æ°å¤ãå¥åãã¦ãã ããã",
        softmaxFormulaTitle: "ã¢ã«ã¦ã³ãã®éã¿ä»ã",
        softmaxFormulaBody: "w = (sâ² / (100 â sâ² + Î´))^(1/Ï)ãsâ² = æ®ã% / (1 + äºç´æ°)ã",
        strategyManualTitle: "æååãæ¿ã",
        strategyManualSubtitle: "æåã§å¤æ´ãããã¾ã§ã¢ã¯ãã£ããªã¡ã³ãã¼ã ããä½¿ãã¾ãã",
        softSwitchThresholdTitle: "ã½ããåãæ¿ããããå¤",
        softSwitchThresholdSubtitle: ({ percent }: { percent: string }) => `ãã®ãã¼ã«ã«ããæ°ããå©ç¨å¯è½ãªã¯ã©ã¼ã¿ãæã¤å¥ã®ã¡ã³ãã¼ãããå ´åãæ®ã ${percent}% æªæºã§åãæ¿ãã¾ãã`,
        softSwitchThresholdPromptTitle: "ã½ããåãæ¿ããããå¤",
        softSwitchThresholdPromptBody: "ãã®è¤æ°ã¢ã«ã¦ã³ããã¼ã«ã§ãããå®å¨ãªã¡ã³ãã¼ãåªåããæ®ãå²åãå¥åãã¦ãã ããã0 ã§äºé²çãªåãæ¿ããç¡å¹ã«ãã¾ãã",
        invalidSoftSwitchThresholdTitle: "ãããå¤ãç¡å¹ã§ã",
        invalidSoftSwitchThresholdBody: "0 ãã 100 ã®æ°å¤ãå¥åãã¦ãã ããã",
        staleProbeTitle: "å¤ãã¯ã©ã¼ã¿ãåç¢ºèª",
        staleProbeSubtitle: ({ minutes }: { minutes: string }) => `ã¯ã©ã¼ã¿ãã¼ã¿ã ${minutes} åããå¤ãå ´åã«åç¢ºèªãã¾ãã`,
        staleProbePromptTitle: "å¤ãã¯ã©ã¼ã¿ãåç¢ºèª",
        staleProbePromptBody: "Happier ãåç¢ºèªããã¾ã§ã¯ã©ã¼ã¿ãã¼ã¿ãåå©ç¨ã§ããåæ°ãå¥åãã¦ãã ããã",
        invalidStaleProbeTitle: "ç¢ºèªééãç¡å¹ã§ã",
        invalidStaleProbeBody: "1 åä»¥ä¸ãå¥åãã¦ãã ããã",
        switchBudgetTitle: "èªååãæ¿ãã®ä¸é",
        switchBudgetSubtitle: ({ perTurn, perHour }: { perTurn: string; perHour: string }) => `1 ã¿ã¼ã³ãããæå¤§ ${perTurn} åãã»ãã·ã§ã³ 1 æéãããæå¤§ ${perHour} åã®èªååãæ¿ãã`,
        recoveryModeTitle: "å¾©æ§ã¢ã¼ã",
        recoveryModeOffSubtitle: "ãã®ãã¼ã«ãèªåçã«å¾©æ§ãã¾ããã",
        recoveryModeWaitUntilResetSubtitle: "å¶éã®ãªã»ãããå¾ã£ã¦ããåéãã¾ãã",
        recoveryModeSwitchThenResumeSubtitle: "å¥ã®ã¡ã³ãã¼ã«åãæ¿ãã¦ããåéãã¾ãã",
        recoveryModeSwitchOrWaitSubtitle: "å¯è½ãªãå¥ã®ã¡ã³ãã¼ã«åãæ¿ããã§ããªãå ´åã¯ãªã»ãããå¾ã¡ã¾ãã",
        recoveryPromptTitle: "å¾©æ§ãã­ã³ãã",
        recoveryPromptSubtitle: "ãã®ãã¼ã«ã«ã¯æ¨æºã®å¾©æ§ããã³åéãã­ã³ãããä½¿ç¨ãã¾ãã",
        missingTitle: "ãã¼ã«ãè¦ã¤ããã¾ãã",
        missingBody: ({ service, groupId }: { service: string; groupId: string }) =>
          `${service} ã«ã${groupId}ãã¨ãããã¼ã«ã¯ããã¾ããã`,
      },
    },
    pools: {
      title: "ãã¼ã«",
      autoBadge: "èªå",
      manualBadge: "æå",
      capacity: ({ percent }: { percent: number }) => `å®¹é ${percent}%`,
      avatarOverflowA11y: ({ count }: { count: number }) => `ä» ${count} äººã®ã¡ã³ãã¼`,
      memberWarningsA11y: ({ count }: { count: number }) => `${count} äººã®ã¡ã³ãã¼ã«æ³¨æãå¿è¦`,
      create: {
        title: "ãã¼ã«ãä½æ",
        subtitle: "ãã®æ¥ç¶æ¸ã¿ãµã¼ãã¹ã®ãã©ã¼ã«ããã¯ãã¼ã«ãè¿½å ãã¾ãã",
      },
      empty: {
        title: "ãã¼ã«ã¯ã¾ã ããã¾ãã",
        subtitle: "ãã¼ã«ãä½æããã¨ãã¢ã«ã¦ã³ãéã§èªåçã«ãã©ã¼ã«ããã¯ã§ãã¾ãã",
      },
      loadError: {
        title: "ãã¼ã«ãèª­ã¿è¾¼ãã¾ããã§ãã",
        subtitle: "ã¢ã«ã¦ã³ãã®ãã¼ã«ãèª­ã¿è¾¼ãã¾ããã§ãããæ¥ç¶ãç¢ºèªãã¦ãããä¸åº¦ãè©¦ããã ããã",
        staleTitle: "æå¾ã«åå¾ãããã¼ã«ãè¡¨ç¤ºãã¦ãã¾ã",
        staleSubtitle: "ææ°ã®ãã¼ã«ä¸è¦§ãæ´æ°ã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        retry: "åè©¦è¡",
      },
      detail: {
        summaryTitle: "æ¦è¦",
        serverActiveStatusTitle: "ãµã¼ãã¼ã«ä¿å­æ¸ã¿",
        serverActiveStatusSubtitle: "ããã¯ãµã¼ãã¼ä¸ã®æ°¸ç¶çãªã¢ã¯ãã£ãã¢ã«ã¦ã³ãã§ãããªãã©ã¤ã³ã®ãã·ã³ã¯åæ¥ç¶æã«é©ç¨ãã¾ãããã®ç»é¢ã¯ããã¹ã¦ã®ãã·ã³ã¸ã®åæ å®äºãç¤ºããã®ã§ã¯ããã¾ããã",
        summary: ({ count, strategy }: { count: number; strategy: string }) => `${count} ã¢ã«ã¦ã³ã Â· ${strategy}`,
        membersTitle: "ã¡ã³ãã¼",
        moveUp: "ä¸ã¸ç§»å",
        moveDown: "ä¸ã¸ç§»å",
        activeBadge: "ã¢ã¯ãã£ã",
        noMembersTitle: "ã¡ã³ãã¼ã¯ã¾ã ãã¾ãã",
        noMembersSubtitle: "æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãããã®ãã¼ã«ã«è¿½å ãã¾ãã",
        behaviorTitle: "åä½",
        quotaLimitsTitle: "ä½¿ç¨éä¸é",
        quotaLimitsAll: "å ±åããããã¹ã¦ã®ä¸é",
        quotaLimitsAllDescription: "ãã¼ã«ã®æå¹ãªã¢ã«ã¦ã³ãããå ±åããããã¹ã¦ã®ä¸éãä½¿ç¨ããæ°ããä¸éãèªåçã«è¿½å ãã¾ãã",
        quotaLimitsRefreshing: ({ count }: { count: number }) => `${count}ä»¶ã®æå¹ãªã¢ã«ã¦ã³ããæ´æ°ä¸­ã§ããä¸éä¸è¦§ã¯ã¾ã ä¸å®å¨ãªå ´åãããã¾ãã`,
        quotaLimitsSelected: ({ count }: { count: number }) => `${count}ä»¶ãé¸æ`,
        quotaLimitsUnavailable: "ã¢ã«ã¦ã³ãæå ±ã®æ´æ°å¾ã«ä½¿ç¨éä¸éãè¡¨ç¤ºããã¾ãã",
        quotaLimitsSearch: "ä½¿ç¨éä¸éãæ¤ç´¢",
        quotaLimitNotReportedWithId: ({ id }: { id: string }) => `æå¹ãªã¢ã«ã¦ã³ãããç¾å¨å ±åããã¦ãã¾ãã Â· ãã­ãã¤ãã¼ID: ${id}`,
        quotaLimitProviderTitle: "ãã­ãã¤ãã¼ä¸é",
        quotaLimitDetails: ({ windowCount, windowSummary, accountCount, totalAccountCount }: { windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount}ã¦ã£ã³ãã¦ Â· ` : ''}${totalAccountCount}ä»¶ã®æå¹ãªã¢ã«ã¦ã³ãä¸­${accountCount}ä»¶`,
        quotaLimitModelDetails: ({ model, windowCount, windowSummary, accountCount, totalAccountCount }: { model: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${model} Â· ${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount}ã¦ã£ã³ãã¦ Â· ` : ''}${totalAccountCount}ä»¶ã®æå¹ãªã¢ã«ã¦ã³ãä¸­${accountCount}ä»¶`,
        quotaLimitProviderDetails: ({ id, windowCount, windowSummary, accountCount, totalAccountCount }: { id: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount}ã¦ã£ã³ãã¦ Â· ` : ''}${totalAccountCount}ä»¶ã®æå¹ãªã¢ã«ã¦ã³ãä¸­${accountCount}ä»¶ Â· ID: ${id}`,
        advancedTitle: "è©³ç´°è¨­å®",
        advancedSubtitle: "ãã®ãã¼ã«ããã¤ã©ã®ããã«ã¢ã«ã¦ã³ããåãæ¿ããããèª¿æ´ãã¾ãã",
                manualApplyDivergenceTitle: "ãµã¼ãã¼ã§ã¯åãæ¿ããã¾ããããå®è¡ä¸­ã®ã»ãã·ã§ã³ã«ã¯æªé©ç¨ã§ã",
                manualApplyDivergenceSubtitle: ({ detail }: { detail: string }) => `ã¢ã¯ãã£ããªã¢ã«ã¦ã³ãã¯ãµã¼ãã¼ã§å¤æ´ããã¾ããããå®è¡ä¸­ã®ã»ãã·ã§ã³ã¸ã®é©ç¨ã«å¤±æãã¾ããï¼${detail}ï¼ãåè©¦è¡ããããåã«æ»ãã¦ãã¹ã¦ãåã®ã¢ã«ã¦ã³ãã«ä¿ã£ã¦ãã ããã`,
                manualApplyRetry: "å®è¡ä¸­ã®ã»ãã·ã§ã³ã¸ã®é©ç¨ãåè©¦è¡",
                manualApplyRevert: "åã®ã¢ã«ã¦ã³ãã«æ»ã",
                machineTarget: {
                  title: "å®è¡ä¸­ã®ã»ãã·ã§ã³ã«é©ç¨ã§ãã¾ãã",
                  noBoundSession: "ç¾å¨ãã®ãã¼ã«ãä½¿ç¨ãã¦ããå®è¡ä¸­ã®ã»ãã·ã§ã³ããªããããåãæ¿ããã©ã¤ãã§é©ç¨ã§ãã¾ããããã®ãã¼ã«ã§ã»ãã·ã§ã³ãéå§ãã¦ãããããä¸åº¦ãè©¦ããã ããã",
                  offline: "ãã®ãã¼ã«ã®ã»ãã·ã§ã³ãå®è¡ãã¦ãããã·ã³ããªãã©ã¤ã³ã®ãããåãæ¿ããåæ ã§ãã¾ããããã·ã³ããªã³ã©ã¤ã³ã«æ»ãã¦ãããããä¸åº¦ãè©¦ããã ããã",
                },
      },
      behavior: {
        autoRestorePrimaryTitle: "ãªã»ããæã«ãã©ã¤ããªãå¾©å",
        autoRestorePrimarySubtitle: "ä¸ä½ã¡ã³ãã¼ã®ã¯ã©ã¼ã¿ããªã»ããããããæ»ãã¾ãã",
        switchOnGroupSubtitle: "ãããçºçãããå¥ã®ã¡ã³ãã¼ã«åãæ¿ãã¾ãã",
        switchOn: {
          usageLimit: "ä½¿ç¨ä¸éã«å°é",
          authExpired: "èªè¨¼ã®æå¹æéåã",
          accountChanged: "ã¢ã«ã¦ã³ããå¤æ´ããã",
          refreshFailure: "æ´æ°ã«å¤±æ",
        },
      },
      delete: {
        title: "ãã¼ã«ãåé¤",
        subtitle: "ãã®ãã¼ã«ãåé¤ãã¾ããã¡ã³ãã¼ã¢ã«ã¦ã³ãã¯æ¥ç¶ãããã¾ã¾ã§ãã",
        confirmTitle: "ãã¼ã«ãåé¤",
        confirmMessage: ({ name }: { name: string }) => `ã${name}ããåé¤ãã¾ããï¼ãã®ãã¼ã«ãä½¿ãã»ãã·ã§ã³ã§ã¯å¥ã®ã¢ã«ã¦ã³ãé¸æãå¿è¦ã«ãªãã¾ãã`,
      },
    },
    profile: {
      profileId: "ãã­ãã¡ã¤ã«ID",
      status: "ç¶æ",
      email: "ã¡ã¼ã«",
      accountId: "ã¢ã«ã¦ã³ãID",
      quotaTitle: "ã¯ã©ã¼ã¿",
      defaultSubtitle: "ãã®ãã­ãã¡ã¤ã«ã¯æ¢å®ã§é¸æããã¦ãã¾ã",
      setDefaultSubtitle: "ãã®ãã­ãã¡ã¤ã«ãæ¢å®ã§ä½¿ç¨ãã¾ã",
      disconnectSubtitle: "ãã®ãã­ãã¡ã¤ã«ã®è³æ ¼æå ±ãåé¤ãã¾ã",
      reconnectSubtitle: "ãã®ãã­ãã¡ã¤ã«ãåèªè¨¼ãã¾ã",
      replaceTokenSubtitle: "ãã®ãã­ãã¡ã¤ã«ã®èªè¨¼æå ±ãç½®ãæãã¾ã",
      connectionGroupTitle: "æ¥ç¶",
      connectedVia: "æ¥ç¶æ¹æ³",
      connectedViaToken: "ã¢ã¯ã»ã¹ãã¼ã¯ã³",
      connectedViaOauth: "OAuth",
      lastRefreshed: "æçµæ´æ°",
      refreshQuotaNow: "ã¯ã©ã¼ã¿ãä»ããæ´æ°",
      refreshQuotaNowSubtitle: "ãã®ã¢ã«ã¦ã³ãã®ææ°ã®ä½¿ç¨ç¶æ³ãåå¾ãã¾ãã",
      poolsGroupTitle: "ãã¼ã«",
      pools: {
        emptyTitle: "ã©ã®ãã¼ã«ã«ãæªæå±",
        emptySubtitle: "ãã®ã¢ã«ã¦ã³ãããã¼ã«ã«è¿½å ããã¨èªåãã©ã¼ã«ããã¯ã§ãã¾ãã",
      },
      addToPool: "ãã¼ã«ã«è¿½å ",
      addToPoolSubtitle: "ãã®ã¢ã«ã¦ã³ãããã¼ã«ã®ãã©ã¼ã«ããã¯ã¨ãã¦ä½¿ãã¾ãã",
      settingsGroupTitle: "è¨­å®",
      setDefaultRowTitle: "æ¢å®ã«è¨­å®",
      removeGroupTitle: "åé¤",
    },
    authModal: {
      nativeAuthTitle: "ããã¯ã¨ã³ãã®ãã¤ãã£ãèªè¨¼",
      nativeAuthSubtitle: "ã­ã¼ã«ã«CLIã­ã°ã¤ã³ / APIã­ã¼ãä½¿ç¨",
      groupReadySubtitle: "æå¹ãªã¡ã³ãã¼ãä½¿ãããã©ã¼ã«ããã¯ãå©ç¨ã§ãã¾ã",
      groupExhaustedSubtitle: "æå¹ãªã¡ã³ãã¼ã¯å¨å¡ãå©ç¨æ ã®åå¾©å¾ã¡ã§ã",
      groupNeedsMembersSubtitle: "ãã®ãã¼ã«ãä½¿ãåã«ã¡ã³ãã¼ãè¿½å ã¾ãã¯æå¹åãã¦ãã ãã",
      groupSwitchingSubtitle: "ãã¼ã«ã¡ã³ãã¼ãåãæ¿ãä¸­",
      startOnMember: "éå§ã¢ã«ã¦ã³ã",
      groupErrorSubtitle: "ãã®ãã¼ã«ã«ã¯å¯¾å¿ãå¿è¦ã§ã",
      groupUnknownSubtitle: "æºåç¶æ³ãã¾ã åæä¸­ã§ã",
      groupUnsupportedSubtitle: "ãã®ã©ã³ã¿ã¤ã ã§ã¯ã¢ã«ã¦ã³ããã¼ã«ãåãæ¿ãããã¾ãã",
      connectedServicesTitle: "æ¥ç¶æ¸ã¿ãµã¼ãã¹ãä½¿ç¨",
      connectedServicesSubtitle: "Happierã¯ã©ã¦ãããåå¾ãã¦åæ ",
      notConnectedTitle: "æ¥ç¶æ¸ã¿ãµã¼ãã¹ãªã",
      notConnectedSubtitle: "ã¿ãããã¦è¨­å®ãéã",
      profileLabel: "ãã­ãã¡ã¤ã«",
    },
  },

  attachments: {
    alerts: {
      fileTooLargeTitle: "ãã¡ã¤ã«ãå¤§ãããã¾ã",
      fileTooLargeBody: ({ count }: { count: number }) =>
        `æå¤§æ·»ä»ãµã¤ãºãè¶ããããã${count} ä»¶ã®ãã¡ã¤ã«ãã¹ã­ãããã¾ããã`,
      noClipboardImageTitle: "ã¯ãªãããã¼ãã«ç»åãããã¾ãã",
      noClipboardImageBody: "ç»åãã³ãã¼ãã¦ãããæ·»ä»ãã¡ã¤ã«ã¨ãã¦è²¼ãä»ãã¦ãã ããã",
      cameraPermissionDeniedTitle: "ã«ã¡ã©ã¸ã®ã¢ã¯ã»ã¹ãå¿è¦ã§ã",
      cameraPermissionDeniedBody: "åçãæ®ãã«ã¯ãããã¤ã¹ã®è¨­å®ã§ã«ã¡ã©ã¸ã®ã¢ã¯ã»ã¹ãè¨±å¯ãã¦ãã ããã",
    },
  },

  settingsAttachments: {
    disabled: {
      title: "æ·»ä»ãã¡ã¤ã«",
      footer: "ãã®æ©è½ã¯ãµã¼ãã¼ã¾ãã¯ãã«ãããªã·ã¼ã«ãã£ã¦ç¡å¹åããã¦ãã¾ãã",
    },
    fileUploads: {
      title: "ãã¡ã¤ã«ã¢ããã­ã¼ã",
    },
    uploadLocation: {
      title: "ã¢ããã­ã¼ãå",
      footer:
        "ã¯ã¼ã¯ã¹ãã¼ã¹ã¸ã®ã¢ããã­ã¼ããæãäºææ§ãããã¾ããOS ã®ä¸æãã£ã¬ã¯ããªã¸ã®ã¢ããã­ã¼ãã¯ãªãã¸ããªã¢ã¼ãã£ãã¡ã¯ããé¿ããã®ã«å½¹ç«ã¡ã¾ãããããå³ãããµã³ãããã¯ã¹ã§ã¯èª­ã¿åããªãå ´åãããã¾ãã",
      options: {
        workspace: {
          title: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã£ã¬ã¯ããªï¼æ¨å¥¨ï¼",
          subtitle:
            "ã¢ããã­ã¼ãã¯ã¯ã¼ã¯ã¹ãã¼ã¹ç¸å¯¾ãã£ã¬ã¯ããªã«æ¸ãè¾¼ã¾ãããããã¨ã¼ã¸ã§ã³ãã®ãµã³ãããã¯ã¹ãç¢ºå®ã«èª­ã¿åãã¾ãã",
        },
        osTemp: {
          title: "OS ã®ä¸æãã£ã¬ã¯ããª",
          subtitle:
            "ã¢ããã­ã¼ãã¯ OS ã®ä¸æãã£ã¬ã¯ããªã«æ¸ãè¾¼ã¾ãã¾ããããå³ãããµã³ãããã¯ã¹ã§ã¯åé¡ã«ãªãå ´åãããã¾ãã",
        },
      },
    },
    workspaceDirectory: {
      title: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã£ã¬ã¯ããª",
      footer:
        "ã¢ããã­ã¼ãåãã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã£ã¬ã¯ããªã«è¨­å®ããã¦ããå ´åã®ã¿ä½¿ç¨ããã¾ãã",
      uploadsDirectory: {
        title: "ã¢ããã­ã¼ãç¨ãã£ã¬ã¯ããª",
        promptTitle: "ã¢ããã­ã¼ãç¨ãã£ã¬ã¯ããª",
        promptMessage:
          "ã¯ã¼ã¯ã¹ãã¼ã¹ç¸å¯¾ã®ãã£ã¬ã¯ããªãå¥åãã¦ãã ããï¼çµ¶å¯¾ãã¹ä¸å¯ã.. ä¸å¯ï¼ã",
        invalidDirectoryTitle: "ç¡å¹ãªãã£ã¬ã¯ããª",
        invalidDirectoryMessage:
          "`.happier/uploads` ã®ãããªç¸å¯¾ãã¹ãä½¿ç¨ãã¦ãã ããã",
      },
    },
    sourceControlIgnore: {
      title: "ãã¼ã¸ã§ã³ç®¡çã®ç¡è¦è¨­å®",
      footer:
        "ã­ã¼ã«ã«ã®ã¿ã®ç¡è¦è¨­å®ã¯èª¤ã£ã¦ã³ãããããã®ãé²ãã¾ãã.gitignore ãé¸ã¶ã¨è¿½è·¡ãã¡ã¤ã«ãå¤æ´ãããå¯è½æ§ãããã¾ãã",
      options: {
        gitInfoExclude: {
          title: "ã­ã¼ã«ã«ã§ç¡è¦ï¼.git/info/excludeï¼ï¼æ¨å¥¨ï¼",
          subtitle:
            "ãªãã¸ããªã®ãã¡ã¤ã«ãå¤æ´ããã«èª¤ã³ããããé²ãã¾ãã",
        },
        gitignore: {
          title: ".gitignore ã§ç¡è¦",
          subtitle:
            "ã¯ã¼ã¯ã¹ãã¼ã¹ã® .gitignore ã«ã¨ã³ããªãæ¸ãè¾¼ã¿ã¾ãï¼ã³ããããããå¯è½æ§ãããã¾ãï¼ã",
        },
        none: {
          title: "ç¡è¦ã«ã¼ã«ãæ¸ãè¾¼ã¾ãªã",
          subtitle:
            "ãªãã¸ããªè¨­å®ã«ãã£ã¦ã¯ã¢ããã­ã¼ãããã¼ã¸ã§ã³ç®¡çã«æ¾ãããå ´åãããã¾ãã",
        },
      },
      writeIgnoreRules: {
        title: "ç¡è¦ã«ã¼ã«ãæ¸ãè¾¼ã",
      },
    },
    limits: {
      title: "å¶é",
      footer:
        "ãããã®å¶éã¯ã­ã¼ã«ã«ã® CLI ã¢ããã­ã¼ããã³ãã©ã§ï¼ãã¹ãã¨ãã©ã¼ãã§ï¼é©ç¨ããã¾ãã",
      invalidValueTitle: "ç¡å¹ãªå¤",
      maxAttachmentSize: {
        title: "æ·»ä»ã®æå¤§ãµã¤ãºï¼ãã¤ãï¼",
        promptTitle: "æ·»ä»ã®æå¤§ãµã¤ãºï¼ãã¤ãï¼",
        promptMessage: "ä¾: 25MB ã®å ´åã¯ 26214400ã",
        invalidValueMessage: "1024 ãã 1073741824 ã®éã®æ°å¤ãå¥åãã¦ãã ããã",
      },
    },
  },

  settingsSourceControl: {
  title: 'ãã¡ã¤ã«ã¨ã½ã¼ã¹ç®¡ç',
  editor: 'ã¨ãã£ã¿',
  editorFooter: 'ãã¡ã¤ã«ã¨ãã£ã¿ã®åä½ãè¨­å®ãã¾ãã',
  editorAutoSave: 'èªåä¿å­',
  editorAutoSaveDescription: 'ç·¨éå¾ã«ãã¡ã¤ã«ãèªåçã«ä¿å­ãã¾ãã',
  markdownEditMode: {
    title: 'ããã©ã«ãã® Markdown ç·¨éã¢ã¼ã',
    footer: 'Markdown ãã¡ã¤ã«ãç·¨éç¨ã«éãæ¹æ³ãé¸æãã¾ãããªããã¯ WYSIWYG ã¨ãã£ã¿ãæä¾ããã­ã¼ã¯ Markdown ã½ã¼ã¹ãç´æ¥ç·¨éãã¾ããå®å¨ã«å¾å¾©å¤æã§ããªããã¡ã¤ã«ã¯å¸¸ã«ã­ã¼ã§éãã¾ãã',
    options: {
      rich: {
        title: 'ãªãã (WYSIWYG)',
        subtitle: 'ã©ã¤ãæ¸å¼è¨­å®ã§ Markdown ãè¦è¦çã«ç·¨éãã¾ãã',
      },
      raw: {
        title: 'ã­ã¼ãã­ã¹ã',
        subtitle: 'Markdown ã½ã¼ã¹ãç´æ¥ç·¨éãã¾ãã',
      },
    },
    disabledReason: {
      mdx: 'ããã¯ MDX ãã¡ã¤ã«ã®ãããã­ã¼ãã­ã¹ãã¨ãã¦ç·¨éãã¦ãã¾ãã',
      tooLarge: 'ãã®ãã¡ã¤ã«ã¯ãªããã¨ãã£ã¿ã«ã¯å¤§ãããããããã­ã¼ãã­ã¹ãã¨ãã¦ç·¨éãã¦ãã¾ãã',
      referenceLinks: 'ãã®ãã¡ã¤ã«ã«ã¯åç§ã¹ã¿ã¤ã«ã®ãªã³ã¯ãå«ã¾ãã¦ãããããã­ã¼ãã­ã¹ãã¨ãã¦ç·¨éãã¦ãã¾ãã',
      footnotes: 'ãã®ãã¡ã¤ã«ã«ã¯èæ³¨ãå«ã¾ãã¦ãããããã­ã¼ãã­ã¹ãã¨ãã¦ç·¨éãã¦ãã¾ãã',
      htmlOrJsx: 'ãã®ãã¡ã¤ã«ã«ã¯ HTML ã¾ãã¯ JSX ãå«ã¾ãã¦ãããããã­ã¼ãã­ã¹ãã¨ãã¦ç·¨éãã¦ãã¾ãã',
    },
  },
    commitStrategy: {
      title: "ã³ãããæ¦ç¥",
      footer:
        "ã¢ãããã¯ã³ãããã¯è¤æ°ã¨ã¼ã¸ã§ã³ãã«ããã¤ã³ããã¯ã¹å¹²æ¸ãé¿ãã¾ããGit ã®ã¹ãã¼ã¸ã³ã°ã¯ include/exclude ã®å¯¾è©±çã¯ã¼ã¯ãã­ã¼ãæå¹ã«ãã¾ãã",
      options: {
        atomic: {
          title: "ã¢ãããã¯ã³ãããï¼æ¨å¥¨ï¼",
          subtitle:
            "ãªãã¸ããªã¤ã³ããã¯ã¹ã§ã®ã©ã¤ãã¹ãã¼ã¸ã³ã°ã¯ããã¾ãããä¿çä¸­ã®å¤æ´ã 1 åã® RPC æä½ã§ã¾ã¨ãã¦ã³ããããã¾ãã",
        },
        gitStaging: {
          title: "Git ã¹ãã¼ã¸ã³ã°ã¯ã¼ã¯ãã­ã¼",
          subtitle:
            "Git ãªãã¸ããªã§ include/exclude ã¨è¡åä½ã®é¨åã¹ãã¼ã¸ã³ã°ãæå¹ã«ãã¾ãã",
        },
      },
    },
    gitRoutingPreference: {
      title: ".git ã«ã¼ãã£ã³ã°ã®åªåè¨­å®",
      footer:
        "ãªãã¸ããªã¢ã¼ãã .git ã®ã¨ãã«åªåããããã¯ã¨ã³ããé¸æãã¾ãã",
      options: {
        git: {
          title: ".git ãªãã¸ããªã¯ Git ãä½¿ç¨",
          subtitle: "äºææ§ã®ããã®æ¢å®ãã¤æ¨å¥¨ã§ãã",
        },
        sapling: {
          title: ".git ãªãã¸ããªã¯ Sapling ãåªå",
          subtitle: "Git ã¨ Sapling ã®ä¸¡æ¹ãå©ç¨å¯è½ãªå ´åã« Sapling ãä½¿ç¨ãã¾ãã",
        },
      },
    },
    remoteConfirmation: {
      title: "ãªã¢ã¼ãæä½ã®ç¢ºèª",
      footer:
        "pull/push æä½ã«ç¢ºèªãå¿è¦ãã©ãããå¶å¾¡ãã¾ãã",
      pull: {
        title: "pull ã®åã«ç¢ºèª",
        subtitle: "ãªã¢ã¼ãå¤æ´ãåãè¾¼ãåã«ç¢ºèªãè¡¨ç¤ºãã¾ãã",
      },
      push: {
        title: "push ã®åã«ç¢ºèª",
        subtitle: "ã­ã¼ã«ã«ã³ããããéä¿¡ããåã«ç¢ºèªãè¡¨ç¤ºãã¾ãã",
      },
    },
    pushRejectionRecovery: {
      title: "push æå¦æã®å¾©æ§",
      footer:
        "ãã©ã³ãã upstream ããéãã¦ãããã push ãæå¦ãããã¨ãã®æåã§ãã",
      options: {
        promptFetch: {
          title: "fetch ãç¢ºèªãã",
          subtitle:
            "non-fast-forward ã§ push ãæå¦ãããå ´åãfetch å®è¡åã«ç¢ºèªãã¾ãã",
        },
        autoFetch: {
          title: "èªå fetch",
          subtitle:
            "non-fast-forward ã® push æå¦å¾ã«èªåã§ fetch ãå®è¡ãã¾ãã",
        },
        manual: {
          title: "æåå¾©æ§",
          subtitle: "push ã®æå¦å¾ã« fetch ãèªåå®è¡ãã¾ããã",
        },
      },
    },
    commitMessageGenerator: {
      title: "ã³ãããã¡ãã»ã¼ã¸çæ",
      footer:
        "ä»»æ: 1 åéãã® LLM ã¿ã¹ã¯ã§ã³ãããã¡ãã»ã¼ã¸åè£ãçæãã¾ãããã¼ã¢ã³ã§ execution runs ã®ãµãã¼ããå¿è¦ã§ãã",
      backendItemTitle: ({ backendId }: { backendId: string }) =>
        `çæããã¯ã¨ã³ã: ${backendId}`,
      backendItemSubtitle:
        "1 åéãã®ã³ãããã¡ãã»ã¼ã¸çæã«ä½¿ç¨ããããã¯ã¨ã³ã IDã",
      backendPromptTitle: "ã³ãããã¡ãã»ã¼ã¸ã®ããã¯ã¨ã³ã",
      backendPromptMessage: "ããã¯ã¨ã³ã ID ãå¥å",
      instructionsPlaceholder: "ã³ãããã¡ãã»ã¼ã¸ã®æç¤º",
    },
    commitAttribution: {
      title: "ã³ãããã®ã¯ã¬ã¸ãã",
      footer:
        "æå¹ã«ããã¨ãAI ãçæããã³ãããã¡ãã»ã¼ã¸ã« Co-Authored-By ã¯ã¬ã¸ãããè¿½å ããã¾ãã",
      includeCoAuthoredBy: {
        title: "Co-Authored-By ãå«ãã",
      },
    },
    filesDisplay: {
      title: "ãã¡ã¤ã«è¡¨ç¤º",
      footer:
        "æ§æãã¤ã©ã¤ãã¯å®é¨çã§ãéå¸¸ã«å¤§ãã diff ã§ã¯ç¡å¹ã«ãªãå ´åãããã¾ãã",
      diffRenderer: {
        options: {
          pierre: {
            title: "Diff ã¬ã³ãã©ã¼: Pierre",
            subtitle:
              "web/desktop ã§æé«ã® diff è¡¨ç¤ºãworker ãã¤ãã©ã¤ã³ãä½¿ç¨ããå©ç¨ã§ããªãå ´åã¯å®å¨ã«ãã©ã¼ã«ããã¯ãã¾ãã",
          },
          happier: {
            title: "Diff ã¬ã³ãã©ã¼: Happier",
            subtitle: "äºææ§ã¨ãã©ãã«ã·ã¥ã¼ãã£ã³ã°åãã®ãã©ã¼ã«ããã¯è¡¨ç¤ºã§ãã",
          },
        },
      },
      diffPresentation: {
        options: {
          unified: {
            title: "å·®åã¬ã¤ã¢ã¦ã: çµ±å",
            subtitle: "ã¤ã³ã©ã¤ã³è¡¨ç¤ºï¼1åï¼ãç­ãç»é¢ãç´ æ©ãç¢ºèªã«æé©ã§ãã",
          },
          split: {
            title: "å·®åã¬ã¤ã¢ã¦ã: å·¦å³",
            subtitle: "å·¦å³åå²è¡¨ç¤ºï¼2åï¼ãå¤§ããç»é¢ã§ã®ç²¾å¯ãªæ¯è¼ã«æé©ã§ãã",
          },
        },
      },
      syntaxHighlighting: {
        options: {
          off: {
            title: "æ§æãã¤ã©ã¤ã: ãªã",
            subtitle: "diff ã¨ãã¡ã¤ã«ããã¬ã¼ã³ãªç­å¹ãã­ã¹ãã§è¡¨ç¤ºãã¾ãã",
          },
          simple: {
            title: "æ§æãã¤ã©ã¤ã: ã·ã³ãã«",
            subtitle: "ä¸è¬çãªè¨èªåãã®é«éãªãã¼ã¯ã³ãã¼ã¹ã®ãã¤ã©ã¤ãã§ãã",
          },
          advanced: {
            title: "æ§æãã¤ã©ã¤ã: é«åº¦",
            subtitle:
              "web/desktop ã§ããé«ç²¾åº¦ãnative ã§ã¯ã·ã³ãã«ã«ãã©ã¼ã«ããã¯ãã¾ãã",
          },
        },
      },
      changedFilesDensity: {
        options: {
          comfortable: {
            title: "å¤æ´ãã¡ã¤ã«å¯åº¦: å¿«é©",
            subtitle: "è¡ãå¤§ããããã¡ã¤ã«ã®ãµãã¿ã¤ãã«ã¨ã¹ãã¼ã¿ã¹ãè¦ããããªãã¾ãã",
          },
          compact: {
            title: "å¤æ´ãã¡ã¤ã«å¯åº¦: ã³ã³ãã¯ã",
            subtitle: "å¤æ´ãå¤ãã¨ãã«ã¹ã­ã£ã³ããããå°ããã®è¡ã§ãã",
          },
        },
      },
    },
    backends: {
      backendGroupTitle: ({ backendTitle }: { backendTitle: string }) =>
        `${backendTitle} ããã¯ã¨ã³ã`,
      defaultDiffItemTitle: ({
        backendTitle,
        diffModeTitle,
      }: {
        backendTitle: string;
        diffModeTitle: string;
      }) => `${backendTitle} ã®æ¢å® diff: ${diffModeTitle}`,
      defaultDiffItemSubtitle:
        "å«ã¾ããå·®åã¨ä¿çä¸­ã®å·®åãè¡¨ç¤ºããã¨ãã®æ¢å®ã¢ã¼ãã§ãã",
    },
    diffMode: {
      pending: "ä¿çä¸­",
      combined: "çµå",
      included: "å«ãã",
    },
  },

  settingsDesktop: {
    nativeTitleBarTitle: 'Windows ã®ã¿ã¤ãã«ãã¼ãä½¿ç¨',
    nativeTitleBarSubtitle: 'Windows æ¨æºã®ã¦ã£ã³ãã¦æ ã¨æä½ãã¿ã³ãè¡¨ç¤ºãã¾ãã',
    nativeTitleBarChangeFailed: 'ã¿ã¤ãã«ãã¼ãå¤æ´ã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã',
    nativeTitleBarPersistenceFailed: 'ã¿ã¤ãã«ãã¼ã®è¨­å®ãèª­ã¿è¾¼ããä¿å­ãããã¨ãã§ãã¾ããã§ãããè¨­å®ãããä¸åº¦å¤æ´ãã¦åè©¦è¡ãã¦ãã ããã',
    title: 'ãã¹ã¯ããã',
    footer: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã§ã® Happier ã®åä½ãè¨­å®ãã¾ãã',
    backgroundServiceTitle: 'ããã¯ã°ã©ã¦ã³ãã§æ¥ç¶ãç¶­æ',
    backgroundServiceSubtitle: 'Happier ãçµäºãããã¨ããæ¥ç¶ãã¦ãããã¹ã¦ã®ãªã¬ã¼ã§ãã®ã³ã³ãã¥ã¼ã¿ã¼ãå¿ç­ãç¶ãã¾ããHappier ã¯ãµã¤ã³ã¤ã³æã«èµ·åããã¡ãã¥ã¼ãã¼ã¾ãã¯ã·ã¹ãã ãã¬ã¤ã«å¸¸é§ãã¾ãããªãã«ããã¨ãHappier ãçµäºããã¨ãã«ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢ããã¢ããªãåã³éãã¾ã§ã¹ãã¼ããã©ã³ããã©ã¦ã¶ã¼ãããã®ã³ã³ãã¥ã¼ã¿ã¼ã«æ¥ç¶ã§ãã¾ããã',
    backgroundServiceUnknown: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã® Happier ã³ãã³ãã©ã¤ã³ã¯ãããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãã­ã°ã¤ã³æã«èµ·åãããã©ãããå ±åãã¾ããã',
    backgroundServiceNotSetUp: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã®ã»ããã¢ããå¾ã«å©ç¨ã§ãã¾ãã',
    backgroundServiceChangeFailed: 'å¤æ´ãé©ç¨ã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã',
    trayOpen: 'Happier ãéã',
    trayQuit: 'Happier ãçµäº',
    trayQuitKeepServices: 'Happier ãçµäºï¼ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯å®è¡ããã¾ã¾ï¼',
    trayQuitStopServices: 'Happier ãçµäºãã¦ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢',
    trayOpenInHappier: 'Happier ã§éã',
    traySettings: 'è¨­å®â¦',
    trayStartAtLogin: 'ã­ã°ã¤ã³æã«èµ·å',
    trayStopAndQuit: 'Happier ãçµäºï¼ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢ï¼',
    trayStart: 'éå§',
    trayRestart: 'åèµ·å',
    trayStop: 'åæ­¢',
    trayUserOwned: 'Happier ã®å¤é¨ã§è¨­å®æ¸ã¿',
    trayChecking: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãç¢ºèªä¸­â¦',
    trayReadFailed: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãèª­ã¿åãã¾ããã§ãã',
    trayIncomplete: 'ä¸é¨ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãèª­ã¿åãã¾ããã§ãã',
    trayNoServices: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ã¾ã è¨­å®ããã¦ãã¾ãã',
    trayWorking: 'å¦çä¸­â¦',
    trayStopConfirmTitle: ({ relay }: { relay: string }) => `${relay} ç¨ã® Happier ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢ãã¾ããï¼`,
    trayStopConfirmBody: ({ relay }: { relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã§ ${relay} åãã«å®è¡ä¸­ã®ã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ã¯çµäºããåã³èµ·åããã¾ã§ã¹ãã¼ããã©ã³ããã©ã¦ã¶ã¼ããããã«ã¯æ¥ç¶ã§ãã¾ããã`,
    trayStopAllConfirmTitle: 'Happier ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢ãã¦çµäºãã¾ããï¼',
    trayStopAllConfirmBody: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã§å®è¡ä¸­ã®ã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ã¯çµäºããHappier ãåã³éãã¾ã§ã¹ãã¼ããã©ã³ããã©ã¦ã¶ã¼ããæ¥ç¶ã§ãã¾ããã',
    trayStopConfirmAction: 'åæ­¢',
    trayActionFailedTitle: 'ãã¾ãããã¾ããã§ãã',
    trayQuitWaitForSystemTasks: "Happier ã¯ã³ã³ãã¼ãã³ãã®è¨­å®ã¾ãã¯åé¤ãå®è¡ä¸­ã§ããå®äºãã¦ãããããä¸åº¦çµäºãã¦ãã ããã",
    trayLoginItemFailed: 'Happier ã®ã­ã°ã¤ã³é ç®ãæ´æ°ã§ãã¾ããã§ãã',
    traySessions: ({ count }: { count: string }) => `ã»ãã·ã§ã³: ${count}`,
    closeStopTitle: 'ã¨ã¼ã¸ã§ã³ãã®ã»ãã·ã§ã³ãã¾ã å®è¡ä¸­ã§ã',
    closeStopBody: 'Happier ãéããã¨ãã®ã³ã³ãã¥ã¼ã¿ã¼ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢ããããã§å®è¡ä¸­ã®ã»ãã·ã§ã³ãçµäºãã¾ãã',
    closeStopUnknownTitle: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢ãã¾ããï¼',
    closeStopUnknownBody: 'Happier ã¯ãã®ã³ã³ãã¥ã¼ã¿ã¼ã§å®è¡ä¸­ã®ã»ãã·ã§ã³ãç¢ºèªã§ãã¾ãããéããã¨ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢ããå®è¡ä¸­ã®ã»ãã·ã§ã³ãããã°çµäºãã¾ãã',
    closeStopConfirm: 'ããã§ãåæ­¢',
    closeStopKeep: 'å®è¡ããã¾ã¾ã«ãã',
    closeStopFailedBody: 'Happier ã¯ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ­¢ã§ããªãã£ããããã¡ãã¥ã¼ãã¼ã¾ãã¯ã·ã¹ãã ãã¬ã¤ã«æ®ãã¾ããããããããä¸åº¦ãè©¦ããã ããã',
  },

  settingsPets: {
    title: 'ããã',
    previewTitle: 'Blink ã³ã³ãããªã³',
    previewSubtitle: 'ã»ãã·ã§ã³ç¶æã¨ã¬ãã¥ã¼ã®æ³¨æäºé ãç¥ãããå°ããªã³ã³ãããªã³ã§ãã',
    disabledTitle: 'ãããã¯ç¡å¹ã§ã',
    disabledSubtitle: 'ãã®ããã¤ã¹ã§ã³ã³ãããªã³ãä½¿ãã«ã¯ãæ©è½ã§ããããæå¹ã«ãã¦ãã ããã',
    disabledByServerTitle: 'ãã®ãµã¼ãã¼ã§ã¯ããããç¡å¹ã§ã',
    disabledByServerSubtitle: 'ç®¡çèããã®ãµã¼ãã¼ã®ãããã³ã³ãããªã³ãç¡å¹ã«ãã¦ãã¾ãã',
    accountTitle: 'ã¢ã«ã¦ã³ãã®æ¢å®å¤',
    enabledTitle: 'ããããæå¹å',
    enabledSubtitle: 'ãã®ã¢ã«ã¦ã³ãã§ã³ã³ãããªã³ç»é¢ãè¡¨ç¤ºãã¾ãã',
    companionSizeTitle: 'ãããã®ãµã¤ãº',
    companionSizeSubtitle: 'ãã®ããã¤ã¹ã§ã®ã³ã³ãããªã³ã®ãµã¤ãºãèª¿æ´ãã¾ãã',
    companionSizeValue: ({ percent }: { percent: number }) => `${percent}%`,
    deviceOverrideTitle: 'ãã®ããã¤ã¹ã§ä½¿ç¨',
    deviceOverrideSubtitle: 'ã¢ã«ã¦ã³ãã®ãããè¨­å®ãã­ã¼ã«ã«ã§ä¸æ¸ããã¾ãã',
    sourceTitle: 'ãããã®ã½ã¼ã¹',
    builtInSubtitle: 'Happier ã«çµã¿è¾¼ã¾ãã¦ãã¾ãã',
    builtInBlinkSubtitle: 'ã»ãã·ã§ã³ã®åå³ãè½ã¡çããå°ããªã¹ãã¼ã¿ã¹ã©ã¤ãã«å¤ãã¾ãã',
    builtInFurySubtitle: 'æ¬çªã«å±ãåã«é£ããã¯ã¼ã¯ãã­ã¼ãã¹ãã¬ã¹ãã¹ããã¾ãã',
    builtInMiloSubtitle: 'UI ãæ´ããå¤±æãããã¹ãã®ä¸ã§æ¼å¯ãã¾ãã',
    builtInOliSubtitle: 'ãã«ããæ°ã¥ãåã«ãã£ããä¿®æ­£ãåºè·ãã¾ãã',
    builtInTitiSubtitle: 'ã·ãã¢ã¹ã¿ããä¸¦ã¿ã®éä¸­åã§ãªãªã¼ã¹ãã¼ããä»åãã¾ãã',
    localLibraryTitle: 'ãã®ããã¤ã¹',
    localLibraryFooter: 'ã­ã¼ã«ã«ã®ãããã¯ãã¢ã«ã¦ã³ãã«ã¤ã³ãã¼ãããªãéããã®ããã¤ã¹ã«çã¾ãã¾ãã',
    helpDocsTitle: 'ãããã®ãã«ã',
    helpDocsSubtitle: 'ã»ããã¢ããã¨ãã©ãã«ã·ã¥ã¼ãã£ã³ã°ç¨ã® Happier ãã­ã¥ã¡ã³ããéãã¾ãã',
    detectCodexPetsTitle: 'Codex ããããæ¤åº',
    detectCodexPetsSubtitle: 'ã­ã¼ã«ã«ã® Codex homes ããäºæããããæ¢ãã¾ãã',
    detectedCodexPetsTileSubtitle: 'Codex ã§è¦ã¤ããããã®ããã¤ã¹ã«åå ããæºåãã§ãã¦ãã¾ãã',
    detectedCodexPetsEmptyTitle: 'Codex ããããè¦ã¤ããã¾ãã',
    detectedCodexPetsEmptySubtitle: 'Codex ã§ä½æãã¦ãããããä¸åº¦æ¤åºãã¦ãã ããã',
    detectedCodexPetsErrorTitle: 'Codex ããããæ¤åºã§ãã¾ããã§ãã',
    detectedCodexPetsErrorSubtitle: 'daemon ãæ¥ç¶ããã¦ãããã¨ãç¢ºèªãã¦ãããããä¸åº¦ãè©¦ããã ããã',
    detectedCodexPetsNoTargetTitle: 'å©ç¨ã§ãã daemon ãããã¾ãã',
    detectedCodexPetsNoTargetSubtitle: 'ãã®ã³ã³ãã¥ã¼ã¿ã§ Happier ãèµ·åãã¦ãããCodex ããããããä¸åº¦æ¤åºãã¦ãã ããã',
    detectedCodexPetsDaemonMismatchTitle: 'ãããæ¤åºã®ãã daemon ãæ´æ°ãã¦ãã ãã',
    detectedCodexPetsDaemonMismatchSubtitle: 'ãã® daemon ã¯ã¾ã ãããæ¤åºãå¬éãã¦ãã¾ãããã¹ã¿ãã¯ãæ´æ°ãã¦ããããä¸åº¦ãè©¦ããã ããã',
    useOnThisDeviceTitle: 'ãã®ããã¤ã¹ã§ä½¿ç¨',
    useOnThisDeviceSubtitle: 'ã¢ã«ã¦ã³ãæ¢å®å¤ãå¤ããã«ã­ã¼ã«ã«ããããé¸æãã¾ãã',
    importedLocalSubtitle: 'ãã®ããã¤ã¹ã® Codex ããã¤ã³ãã¼ãæ¸ã¿ã',
    removeFromDeviceTitle: 'ããã¤ã¹ããåé¤',
    removeFromDeviceSubtitle: 'ãã®ã­ã¼ã«ã«ãããããã®ããã¤ã¹ããåé¤ãã¾ãã',
    accountLibraryTitle: 'ã¢ã«ã¦ã³ãã©ã¤ãã©ãª',
    accountLibraryFooter: 'åææ¸ã¿ãããã¯ãµã¤ã³ã¤ã³æ¸ã¿ããã¤ã¹ã§å©ç¨ã§ãã¾ãã',
    accountPetTileSubtitle: 'ã¢ã«ã¦ã³ãããåææ¸ã¿ã§ãã',
    removeFromDeviceDaemonErrorTitle: 'ã­ã¼ã«ã«ã§ã¯åé¤æ¸ã¿ã§ããããã¼ã¢ã³ã®ã¯ãªã¼ã³ã¢ããã«å¤±æãã¾ãã',
    removeFromDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `ãã®ããã¤ã¹ã®ä¸è¦§ããããããåé¤ãã¾ãããããã¼ã¢ã³ã®ã¯ãªã¼ã³ã¢ããã§ ${code} ãè¿ããã¾ããã`,
    importToDeviceDaemonErrorTitle: 'ããããã¤ã³ãã¼ãã§ãã¾ããã§ãã',
    importToDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `ãã¼ã¢ã³ããã®ããããã¤ã³ãã¼ãã§ãã¾ããã§ãããCodex ããããåæ¤åºãã¦ããããä¸åº¦ãè©¦ããã ããã(${code})`,
    importToAccountTitle: 'ã¢ã«ã¦ã³ãã¸ã¤ã³ãã¼ã',
    importToAccountSubtitle: 'äºææ§ã®ããã­ã¼ã«ã«ããããã¢ããã­ã¼ããã¦è¤æ°ããã¤ã¹ã§ä½¿ãã¾ãã',
    desktopOverlayTitle: 'ãã¹ã¯ããããªã¼ãã¼ã¬ã¤',
    overlayTrayTitle: 'ãããã®ã¢ã¯ãã£ããã£',
    overlayStatusWaiting: 'å¾æ©ä¸­',
    overlayStatusFailed: 'å¤±æ',
    overlayStatusReview: 'ã¬ãã¥ã¼',
    overlayStatusRunning: 'å®è¡ä¸­',
    overlayQuickReplyPlaceholder: 'ã¯ã¤ãã¯è¿ä¿¡',
    overlayReplyAction: 'è¿ä¿¡',
    overlayQuickReplyAction: 'ã¯ã¤ãã¯è¿ä¿¡ãéä¿¡',
    overlayDismissAction: 'ã¢ã¯ãã£ããã£ãéãã',
    overlayTuckAction: 'ãã¾ã',
    overlayClosePetAction: 'ããããéãã',
    desktopOverlayEnabledTitle: 'ãã¹ã¯ããããªã¼ãã¼ã¬ã¤ãæå¹å',
    desktopOverlayEnabledSubtitle: 'éæãªãã¹ã¯ãããã³ã³ãããªã³ã¦ã£ã³ãã¦ã«ããããè¡¨ç¤ºãã¾ãã',
    desktopOverlayDeviceOverrideTitle: 'ãã®ããã¤ã¹ã®ãã¹ã¯ããããªã¼ãã¼ã¬ã¤',
    desktopOverlayVisibilityModeTitle: 'ãã®ããã¤ã¹ã®ãªã¼ãã¼ã¬ã¤è¡¨ç¤º',
    desktopOverlayVisibilityModeSubtitle: 'ãã¹ã¯ãããããããã­ã¼ã«ã«ã§è¡¨ç¤ºããã¿ã¤ãã³ã°ãé¸ã³ã¾ãã',
    desktopOverlayResetPositionTitle: 'ä½ç½®ããªã»ãã',
    desktopOverlayResetPositionSubtitle: 'ãªã¼ãã¼ã¬ã¤ãå³ä¸éã«æ»ãã¾ãã',
    overrideInherit: 'ã¢ã«ã¦ã³ãå¤',
    overrideEnabled: 'æå¹',
    overrideDisabled: 'ç¡å¹',
    visibilityModeInherit: 'ã¢ã«ã¦ã³ãå¤',
    visibilityModeAlwaysWhenEnabled: 'æå¹æã¯å¸¸ã«è¡¨ç¤º',
    visibilityModeAttentionOrActive: 'æ³¨æã¾ãã¯ã¢ã¯ãã£ãæ',
    visibilityModeAttentionOnly: 'æ³¨ææã®ã¿',
  },

  settingsNotifications: {
        mutePhoneWhenComputerFocusedTitle: "ã³ã³ãã¥ã¼ã¿ã¼æä½ä¸­ã¯ã¹ãã¼ããã©ã³ã®éç¥ããã¥ã¼ã",
        mutePhoneWhenComputerFocusedSubtitle: "ã³ã³ãã¥ã¼ã¿ã¼ä¸ã® Happier ã¦ã£ã³ãã¦ã«ãã©ã¼ã«ã¹ãããéãå®äºã¨ãªã¯ã¨ã¹ãã®ããã·ã¥éç¥ããã¥ã¼ããã¾ããHappier ã®ã³ã³ãã¥ã¼ã¿ã¼ã¦ã£ã³ãã¦ãã©ãããã©ã¼ã«ã¹ããã¦ããªãã¨ãéç¥ãåéãã¾ãã",
    badges: {
      title: "ãã®ããã¤ã¹ã®ããã¸",
      footer: "ãã®ããã¤ã¹ã®ã¢ããªã¢ã¤ã³ã³ããã¸ã«ã©ã®ã¢ã¯ãã£ããã£ãåæ ããããé¸æãã¾ãã",
      enabledTitle: "ããã¸ãæå¹å",
      enabledSubtitle: "æ³¨æãå¿è¦ãªã¢ã¯ãã£ããã£ãããã¨ãã«ã¢ããªã¢ã¤ã³ã³ã®ããã¸ãè¡¨ç¤ºãã¾ã",
      unreadTitle: "æªèª­ã»ãã·ã§ã³",
      unreadSubtitle: "æªèª­ã®ãã©ã³ã¹ã¯ãªããã¢ã¯ãã£ããã£ãããã»ãã·ã§ã³ãæ°ãã¾ã",
      permissionRequestsTitle: "æ¨©éãªã¯ã¨ã¹ã",
      permissionRequestsSubtitle: "æ¿èªå¾ã¡ã®ã»ãã·ã§ã³ãæ°ãã¾ã",
      userActionsTitle: "æä½ãªã¯ã¨ã¹ã",
      userActionsSubtitle: "åç­ã¾ãã¯ç¢ºèªãå¾ã£ã¦ããã»ãã·ã§ã³ãæ°ãã¾ã",
      queuedTitle: "ã­ã¥ã¼æ¸ã¿ã®ã¦ã¼ã¶ã¼å¥å",
      queuedSubtitle: "ã¾ã éä¿¡ãã¦ããªãã­ã¥ã¼æ¸ã¿ä½æ¥­ãããã»ãã·ã§ã³ãæ°ãã¾ã",
      friendRequestsTitle: "åéãªã¯ã¨ã¹ã",
      friendRequestsSubtitle: "åä¿¡ããåéãªã¯ã¨ã¹ããæ°å¤ããã¸ã«è¿½å ãã¾ã",
      desktopDotTitle: "ãã¹ã¯ãããããã¯ã®ããã",
      desktopDotSubtitle: "ãã¹ã¯ãããã§ã¯ãæ°å¤ä»¥å¤ã®åä¿¡ç®±ã¢ã¯ãã£ããã£ãããªãã¨ãã«ããããè¡¨ç¤ºãã¾ã",
    },
    local: {
      title: "ãã®ããã¤ã¹ã®ã­ã¼ã«ã«éç¥",
      footer: "ãããã®è¨­å®ã¯ããã®ç¹å®ã®ããã¤ã¹ã§éç¥ãã©ã®ããã«è¡¨ç¤ºããããã«å½±é¿ãã¾ãã",
      enabledSubtitle: "ãã®ããã¤ã¹ã§ã­ã¼ã«ã«éç¥ãè¡¨ç¤ºãããã¨ãè¨±å¯ãã¾ã",
      readyTitle: "æºåå®äº",
      readySubtitle: "ã¿ã¼ã³ãçµäºããã¨ãã«ã­ã¼ã«ã«éç¥ãè¡¨ç¤ºãã¾ã",
      readyPreviewTitle: "æºåå®äºã¡ãã»ã¼ã¸ã®ãã¬ãã¥ã¼",
      readyPreviewSubtitle: "ãã®ããã¤ã¹ã®æºåå®äºéç¥ã«ææ°ã®ã¢ã·ã¹ã¿ã³ãã¡ãã»ã¼ã¸ãå«ãã¾ã",
      requestPreviewTitle: "ãªã¯ã¨ã¹ãã®ãã¬ãã¥ã¼",
      requestPreviewSubtitle: "è¨±å¯ãå¿è¦ãªã³ãã³ããè³ªåãåç­ã®é¸æè¢ãå«ãã¾ããã­ãã¯ç»é¢ã«è¡¨ç¤ºãããå ´åãããã¾ãã",
      permissionRequestsTitle: "æ¨©éãªã¯ã¨ã¹ã",
      permissionRequestsSubtitle: "ã»ãã·ã§ã³ãæ¿èªãå¿è¦ã¨ããã¨ãã«ã­ã¼ã«ã«éç¥ãè¡¨ç¤ºãã¾ã",
      userActionsTitle: "æä½ãªã¯ã¨ã¹ã",
      userActionsSubtitle: "ã»ãã·ã§ã³ãå¥åãå¿è¦ã¨ããã¨ãã«ã­ã¼ã«ã«éç¥ãè¡¨ç¤ºãã¾ã",
    },
    desktop: {
      title: "ãã¹ã¯ãããéç¥",
      footer: "ãã®ãã¹ã¯ãããã¢ããªã®ã­ã¼ã«ã«éç¥éä¿¡ãç¢ºèªãã¾ãã",
      permission: {
        title: "ã·ã¹ãã æ¨©é",
        checkingSubtitle: "macOS éç¥æ¨©éãç¢ºèªãã¦ãã¾ã",
        grantedSubtitle: "macOS ã¯ãã®ã¢ããªããã®éç¥éä¿¡ãè¨±å¯ãã¦ãã¾ã",
        notGrantedSubtitle: "ã¿ãããã¦ macOS éç¥æ¨©éããªã¯ã¨ã¹ã",
        errorSubtitle: "macOS éç¥æ¨©éãèª­ã¿åãã¾ããã§ãã",
      },
    },
    push: {
      title: "ããã·ã¥éç¥",
      footer:
        "ãããã®éç¥ã¯ãã»ãã·ã§ã³ã«æ³¨æãå¿è¦ãªã¨ãã« CLI ãã Expo çµç±ã§éä¿¡ããã¾ãã",
      enabledSubtitle: "ãã®ã¢ã«ã¦ã³ãã§ããã·ã¥éç¥ãè¨±å¯ãã¾ã",
      troubleshootTitle: "ãã©ãã«ã·ã¥ã¼ãã£ã³ã°",
      troubleshootSubtitle: "æ¨©éã¨ç»é²æ¸ã¿ããã¤ã¹ãç¢ºèª",
    },
    connectedServices: {
      title: "ãã­ãã¤ãã¼å¾©æ§",
      footer: "ã¢ã«ã¦ã³ãåãæ¿ãã¨ã¯ã©ã¼ã¿å¾©æ§ã®éç¥ãå¶å¾¡ãã¾ãã",
      accountSwitch: {
        title: "ã¢ã«ã¦ã³ãåãæ¿ã",
        subtitle: "Happier ããã­ãã¤ãã¼ãå¥ã®æ¥ç¶æ¸ã¿ã¢ã«ã¦ã³ãã¸èªåçã«åãæ¿ããã¨ãã«éç¥ãã¾ã",
      },
      quotaBlocked: {
        title: "ã¯ã©ã¼ã¿ã§ãã­ãã¯",
        subtitle: "ã¯ã©ã¼ã¿ä¸è¶³ã§ãã­ãã¤ãã¼ãç¶è¡ã§ããªãã¨ãã«éç¥ãã¾ã",
      },
      quotaRecovered: {
        title: "ã¯ã©ã¼ã¿å¾©æ§",
        subtitle: "ãã­ãã¯ããããã­ãã¤ãã¼ãåéå¯è½ã«ãªã£ãã¨ãã«éç¥ãã¾ã",
      },
    },
    pushPriming: {
        title: 'éç¥ããªã³ã«ãã¾ããï¼',
        body: 'ã¨ã¼ã¸ã§ã³ãã®ä½æ¥­å®äºãæ¨©éã®ç¢ºèªãå¿è¦ãªã¨ããå¿ç­å¾ã¡ã®ã¨ãã« Happier ããç¥ãããã¾ããè¨­å®ã§ãã¤ã§ãå¤æ´ã§ãã¾ãã',
        accept: 'ãªã³ã«ãã',
        decline: 'å¾ã§',
        blockedTitle: 'éç¥ããã­ãã¯ããã¦ãã¾ã',
        blockedBody: 'ãã®ã¢ããªã®éç¥ã¯ã·ã¹ãã è¨­å®ã§ãªãã«ãªã£ã¦ãã¾ããè¨­å®ãéãã¦è¨±å¯ãã¦ãã ããã',
        openSettings: 'è¨­å®ãéã',
        openSettingsFailed: 'ã·ã¹ãã è¨­å®ãéãã¾ããã§ããã',
    },
    pushTroubleshooting: {
            remoteTest: {
                title: "ãªã¢ã¼ããã¹ããéä¿¡",
                subtitle: "ãã® Home ã«æ¥ç¶ããããã·ã³ããããã®é»è©±ã«å®éã®ããã·ã¥éç¥ãéä¿¡ãã¾ãã",
                notRegistered: "ãã®é»è©±ã®ãã¼ã¯ã³ãç»é²ãã¦ãããåè©¦è¡ãã¦ãã ããã",
                noMachine: "ãªã¢ã¼ããã¹ããéä¿¡ããã«ã¯ããã® Home ã«ãã·ã³ãæ¥ç¶ãã¦ãã ããã",
                accepted: "ããã·ã¥ãµã¼ãã¹ããã¹ããåãä»ãã¾ãããé»è©±ã§ã®åä¿¡ãè¡¨ç¤ºãç¢ºèªããããã§ã¯ããã¾ãããéç¥ãç¢ºèªãã¦ãã ããã",
                rejected: "ããã·ã¥ãµã¼ãã¹ã«ããåä»ãç¢ºèªã§ãã¾ããã§ãããåè©¦è¡ããåã«éç¥ã¨ç»é²ç¶æãç¢ºèªãã¦ãã ããã",
                invalidCredentials: "ããã·ã¥ãã­ãã¤ãã¼ããã®ã¢ããªã®èªè¨¼æå ±ãæå¦ãã¾ãããAPNs ã¾ãã¯ FCM ã®è¨­å®ãç¢ºèªãã¦ãã ããã",
                unsupported: "ãªã¢ã¼ããã¹ããéä¿¡ããã«ã¯ãæ¥ç¶ããããã·ã³ã® Happier CLI ãæ´æ°ãã¦ãã ããã",
                unconfirmed: "çµæãç¢ºèªã§ãã¾ããã§ããããªã¯ã¨ã¹ãã¯ã¾ã å®äºããå¯è½æ§ãããã¾ããåè©¦è¡ããåã«éç¥ãç¢ºèªãã¦ãã ããã",
            },
      status: {
        title: "ç¶æ",
        footer: "ã¢ã«ã¦ã³ãè¨­å®ãOS æ¨©éããµã¼ãã¼ç»é²ç¶æãç¢ºèªãã¾ãã",
        accountSettingTitle: "ã¢ã«ã¦ã³ãè¨­å®",
        accountSettingEnabledSubtitle: "ãã®ã¢ã«ã¦ã³ãã§ããã·ã¥éç¥ã¯æå¹ã§ã",
        accountSettingDisabledSubtitle: "ãã®ã¢ã«ã¦ã³ãã§ããã·ã¥éç¥ã¯ç¡å¹ã§ã",
      },
      permission: {
        title: "æ¨©é",
        loading: "èª­ã¿è¾¼ã¿ä¸­â¦",
        loadingSubtitle: "éç¥æ¨©éãç¢ºèªãã¦ãã¾ã",
        runtimeUnavailable: 'å©ç¨ä¸å¯',
        runtimeUnavailableSubtitle: 'ãã®ç«¯æ«ã§éç¥ãµã¼ãã¹ã«æ¥ç¶ã§ãã¾ããã§ããã',
        runtimeTimeoutSubtitle: 'éç¥ãµã¼ãã¹ãå¿ç­ãã¾ããã§ãããéçºãµã¼ãã¼ã¸ã®æ¥ç¶ãç¢ºèªãã¦åè©¦è¡ãã¦ãã ããã',
        unsupported: "æªå¯¾å¿",
        unsupportedSubtitle: "Web ã§ã¯ããã·ã¥æ¨©éãå©ç¨ã§ãã¾ããã",
        allowed: "è¨±å¯",
        allowedSubtitle: "ãã®ã¢ããªã®éç¥ãè¨±å¯ããã¦ãã¾ãã",
        denied: "æå¦",
        notRequested: "æªãªã¯ã¨ã¹ã",
        canAskAgainSubtitle: "ã¿ãããã¦æ¨©éããªã¯ã¨ã¹ããã¾ãã",
        openSettingsSubtitle: "ã¿ãããã¦ã·ã¹ãã è¨­å®ãéãã¾ãã",
      },
      token: {
        title: "ãã®ããã¤ã¹",
        subtitle: ({ fingerprint }: { fingerprint: string }) =>
          `ç¾å¨ã®ãã¼ã¯ã³: ${fingerprint}`,
        unavailableSubtitle: "Expo ã®ããã·ã¥ãã¼ã¯ã³ãåå¾ã§ãã¾ããã",
        checkingSubtitle: 'ãã®ç«¯æ«ã®ãã¼ã¯ã³ãèª­ã¿åã£ã¦ãã¾ãâ¦',
        runtimeUnavailableSubtitle: 'ãã®ç«¯æ«ã§éç¥ãµã¼ãã¹ã«æ¥ç¶ã§ãã¾ããã§ããã',
        runtimeTimeoutSubtitle: 'éç¥ãµã¼ãã¹ãæéåã«å¿ç­ãã¾ããã§ããã',
        deviceUnavailableSubtitle: 'ãã®ãã«ãã§ã¯ããã·ã¥ãã¼ã¯ã³ãåå¾ã§ãã¾ããããã®ãã«ãã§ããã·ã¥éç¥ãæå¹ãç¢ºèªãã¦ãã ããã',
        registered: "ç»é²æ¸ã¿",
      },
      actions: {
        title: "æä½",
        footer: "ããã·ã¥éç¥ãå±ããªãå ´åã¯ãæ¬¡ã®æé ãè©¦ãã¦ãã ããã",
        requestPermissionTitle: "æ¨©éããªã¯ã¨ã¹ã",
        requestPermissionSubtitle: "OS ã«éç¥æ¨©éããªã¯ã¨ã¹ããã¾ãã",
        reregisterTitle: "ãã¼ã¯ã³ãåç»é²",
        reregisterSubtitle: "ãã®ããã¤ã¹ã®ãã¼ã¯ã³ããµã¼ãã¼ã¸åéä¿¡ãã¾ãã",
        refreshTitle: "æ´æ°",
        refreshSubtitle:
          "æ¨©éããã¼ã¯ã³ããµã¼ãã¼ã®ããã¤ã¹ä¸è¦§ãåèª­ã¿è¾¼ã¿ãã¾ãã",
      },
      devices: {
        title: "ç»é²æ¸ã¿ããã¤ã¹",
        footer: ({ count, serverUrl }: { count: string; serverUrl: string }) =>
          `${serverUrl} ã« ${count} ä»¶ã®ãã¼ã¯ã³`,
        emptyTitle: "ããã¤ã¹ãããã¾ãã",
        emptySubtitle:
          "ãã®ã¢ã«ã¦ã³ãã§ãµã¼ãã¼ã«ç»é²ãããããã·ã¥ãã¼ã¯ã³ã¯ããã¾ããã",
        clientServerUrl: ({ url }: { url: string }) => `ãµã¼ãã¼: ${url}`,
        registeredAt: ({ at }: { at: string }) => `ç»é²: ${at}`,
        lastSeenAt: ({ at }: { at: string }) => `æçµç¢ºèª: ${at}`,
        thisDevice: "ãã®ããã¤ã¹",
      },
      loadError: "ããã·ã¥éç¥ã®ç¶æãèª­ã¿è¾¼ãã¾ããã§ããã",
      authRequired: "ããã·ã¥éç¥ãç®¡çããã«ã¯ãµã¤ã³ã¤ã³ãã¦ãã ããã",
      remove: {
        confirmTitle: "ããã¤ã¹ãåé¤",
        confirmBody: ({ fingerprint }: { fingerprint: string }) =>
          `ããã·ã¥ãã¼ã¯ã³ ${fingerprint} ãåé¤ãã¾ããï¼`,
        error: "ããã·ã¥ãã¼ã¯ã³ãåé¤ã§ãã¾ããã§ããã",
      },
    },
    webhooks: {
      title: "Webhook éç¥",
      footer: "ãã®ã¢ã«ã¦ã³ãã®è¿½å  webhook ã¨ã³ããã¤ã³ãã¸ãªã¢ã¼ãã¢ã¯ãã£ããã£éç¥ãéä¿¡ãã¾ãã",
      addTitle: "Webhook ãè¿½å ",
      addSubtitle: "å¥ã®ã¨ã³ããã¤ã³ãã¸éç¥ãéä¿¡ãã¾ã",
      emptyTitle: "Webhook ãã£ã³ãã«ãããã¾ãã",
      emptySubtitle: "Expo push ä»¥å¤ã®ãªã¢ã¼ãã¢ã¯ãã£ããã£ã¤ãã³ããéä¿¡ããã«ã¯ webhook ãè¿½å ãã¦ãã ããã",
      enabledTitle: "Webhook ãæå¹å",
      enabledSubtitle: "Webhook éç¥ãæå¹ã§ã",
      disabledSubtitle: "Webhook éç¥ãç¡å¹ã§ã",
      channelEnabledSubtitle: "ãã®ã¨ã³ããã¤ã³ããã¢ã¯ãã£ããã£éç¥ãåä¿¡ã§ããããã«ãã¾ã",
      urlPromptTitle: "Webhook ã® URL",
      urlPromptSubtitle: "ãã®éç¥ webhook ã®éä¿¡å URL ãå¥åãã¦ãã ããã",
      urlPromptPlaceholder: "https://hooks.example.test/notify",
      invalidUrlTitle: "ç¡å¹ãª webhook URL",
            invalidUrlSubtitle: "æå¹ãª HTTP ã¾ãã¯ HTTPS URL ãå¥åãã¦ãã ããã",
            deleteTitle: "Webhook ãåé¤",
            deleteConfirm: ({ url }: { url: string }) => `${url} ã¸ã®éç¥éä¿¡ãåæ­¢ãã¾ããï¼`,
            signingSecretTitle: "ç½²åã·ã¼ã¯ã¬ãã",
            signingSecretEmptySubtitle: "Webhook ãã¤ã­ã¼ãã«ç½²åããå±æã·ã¼ã¯ã¬ãããè¿½å ãã¾ã",
            signingSecretConfiguredSubtitle: "Webhook ãã¤ã­ã¼ãã¯å±æã·ã¼ã¯ã¬ããã§ç½²åããã¾ã",
            signingSecretPromptTitle: "Webhook ç½²åã·ã¼ã¯ã¬ãã",
            signingSecretPromptSubtitleAdd: "ãã® webhook ãã¤ã­ã¼ãã«ç½²åããå±æã·ã¼ã¯ã¬ãããå¥åãã¦ãã ããã",
            signingSecretPromptSubtitleReplace: "æ¢å­ã®ç½²åã·ã¼ã¯ã¬ãããç½®ãæããæ°ããå±æã·ã¼ã¯ã¬ãããå¥åãã¦ãã ããã",
            signingSecretPromptPlaceholder: "shared-secret",
            signingSecretClearAction: "ã·ã¼ã¯ã¬ãããæ¶å»",
            readyTitle: "æºåå®äº",
      readySubtitle: "ã¿ã¼ã³ãçµäºããã¨ã¼ã¸ã§ã³ããã³ãã³ããå¾ã£ã¦ããã¨ãã«éä¿¡ãã¾ã",
      readyPreviewTitle: "æºåå®äºã¡ãã»ã¼ã¸ã®ãã¬ãã¥ã¼",
      readyPreviewSubtitle: "ãã® webhook ã®æºåå®äºéç¥ã«ææ°ã®ã¢ã·ã¹ã¿ã³ãã¡ãã»ã¼ã¸ãå«ãã¾ã",
      requestPreviewTitle: "ãªã¯ã¨ã¹ãã®ãã¬ãã¥ã¼",
      requestPreviewSubtitle: "ãã® Webhook ã®ãã¼ã¿ã«ãè¨±å¯ãå¿è¦ãªã³ãã³ããè³ªåãåç­ã®é¸æè¢ãå«ãã¾ãã",
      permissionRequestsTitle: "æ¨©éãªã¯ã¨ã¹ã",
      permissionRequestsSubtitle: "ã»ãã·ã§ã³ãæ¿èªå¾ã¡ã§ãã­ãã¯ããã¦ããã¨ãã«éä¿¡ãã¾ã",
      userActionsTitle: "æä½ãªã¯ã¨ã¹ã",
      userActionsSubtitle: "ã»ãã·ã§ã³ãåç­ã¾ãã¯ç¢ºèªãå¿è¦ã¨ããã¨ãã«éä¿¡ãã¾ã",
    },
    foregroundBehavior: {
      title: "ã¢ããªåéç¥",
      footer:
        "ã¢ããªä½¿ç¨ä¸­ã®éç¥ãå¶å¾¡ãã¾ããç¾å¨è¡¨ç¤ºä¸­ã®ã»ãã·ã§ã³ã®éç¥ã¯å¸¸ã«ãã¥ã¼ãããã¾ãã",
      full: "ãã«",
      fullDescription: "ããã¼ãè¡¨ç¤ºãã¦ãµã¦ã³ããåç",
      silent: "ãµã¤ã¬ã³ã",
      silentDescription: "ãµã¦ã³ããªãã§ããã¼ãè¡¨ç¤º",
      off: "ãªã",
      offDescription: "ããã¸ã®ã¿ãããã¼ãªã",
    },
    types: {
      title: "ç¨®é¡",
      footer: "å¿è¦ãªéç¥ã ãåãåãããå ´åã¯ç¨®é¡ãã¨ã«ç¡å¹åã§ãã¾ãã",
      ready: {
        title: "æºåå®äº",
        subtitle:
          "ã¿ã¼ã³ãå®äºããã¨ã¼ã¸ã§ã³ããããªãã®ã³ãã³ããå¾ã£ã¦ããã¨ãã«éç¥ãã¾ã",
      },
      readyPreview: {
        title: "æºåå®äºã¡ãã»ã¼ã¸ã®ãã¬ãã¥ã¼",
        subtitle: "æºåå®äºã¿ã¼ã³ã®ããã·ã¥éç¥ã«ææ°ã®ã¢ã·ã¹ã¿ã³ãã¡ãã»ã¼ã¸æ¬æãå«ãã¾ã",
      },
      requestPreview: {
          title: "ãªã¯ã¨ã¹ãã®ãã¬ãã¥ã¼",
          subtitle: "è¨±å¯ãå¿è¦ãªã³ãã³ããè³ªåãåç­ã®é¸æè¢ãå«ãã¾ããã­ãã¯ç»é¢ã«è¡¨ç¤ºãããå ´åãããã¾ãã",
      },
      permissionRequests: {
        title: "æ¨©éãªã¯ã¨ã¹ã",
        subtitle:
          "ã»ãã·ã§ã³ãæ¿èªå¾ã¡ã§ãã­ãã¯ããã¦ããã¨ãã«éç¥ãã¾ã",
      },
      userActions: {
        title: "æä½ãªã¯ã¨ã¹ã",
        subtitle:
          "ã»ãã·ã§ã³ãåç­ãç¢ºèªãå¿è¦ã¨ããã¨ãã«éç¥ãã¾ã",
      },
    },
  },

  notifications: {
      permissionActionNeedsReview: "éç¥ããéä¿¡ããå¿ç­ãç¢ºèªã§ãã¾ããã§ãããååº¦å¿ç­ããåã«ãä¿çä¸­ã®ãªã¯ã¨ã¹ããç¢ºèªãã¦ãã ããã",
      permissionActionReviewUnavailable: "ãã®å¿ç­ã®Homeã¨ã¢ã«ã¦ã³ããéãã¾ããã§ãããè¨­å®ã§æ¥ç¶ã¨ãµã¤ã³ã¤ã³ãç¢ºèªãã¦ãããä¿çä¸­ã®ãªã¯ã¨ã¹ããç¢ºèªãã¦ãã ããã",
    actions: {
          reviewPendingRequests: "ä¿çä¸­ã®ãªã¯ã¨ã¹ããç¢ºèª",
          questionReply: "è¿ä¿¡",
          questionPlaceholder: "åç­",
      allow: "è¨±å¯",
      deny: "æå¦",
      answer: "åç­",
    },
    activity: {
      defaultSessionTitle: "ã»ãã·ã§ã³",
      readyFallbackBody: "ã¿ã¼ã³ãçµäºãã¾ãããç¶è¡ããã«ã¯ã»ãã·ã§ã³ãéãã¦ãã ããã",
      permissionFallbackBody: "æ¿èªãå¿è¦ã§ãã",
      userActionFallbackBody: "ãã®ã»ãã·ã§ã³ã«ã¯å¥åãå¿è¦ã§ãã",
      requestLabels: {
          command: "ã³ãã³ã",
          file: "ãã¡ã¤ã«",
          selectOne: "1 ã¤é¸æ",
          selectMultiple: "è¤æ°é¸æ",
          customAnswer: "èªç±åç­ãå¯è½",
          localMessages: "ã­ã¼ã«ã«ã¡ãã»ã¼ã¸",
          remoteMessages: "ãªã¢ã¼ãã¡ãã»ã¼ã¸",
      },
    },
    channels: {
      default: "ããã©ã«ã",
      permissionRequests: "æ¨©éãªã¯ã¨ã¹ã",
      userActionRequests: "æä½ãªã¯ã¨ã¹ã",
    },
  },

  settingsProviders: {
        sessionRetention: {
            invalidSettings: "Claudeè¨­å®ã®ç¡å¹ãªJSONãä¿®æ­£ãããã·ã³ãåæ¥ç¶ãã¦åè©¦è¡ãã¦ãã ããã",
            permissionDenied: "Claudeè¨­å®ãã¡ã¤ã«ã¸ã®ã¢ã¯ã»ã¹ãè¨±å¯ãããã·ã³ãåæ¥ç¶ãã¦ãã ããã",
            writeFailed: "Claudeè¨­å®ãä¿å­ã§ãã¾ããã§ããããã¡ã¤ã«ã¸ã®ã¢ã¯ã»ã¹ãç¢ºèªãããã·ã³ãåæ¥ç¶ãã¦ãã ããã",
            managedUnreadable: "çµç¹è¨­å®ãèª­ã¿åãã¾ããã§ãããä¿ææéãå¤æ´ããåã«Claudeã®æ¨©éãç¢ºèªãã¦ãã ããã",
            group: "ã°ã«ã¼ã",
            title: "ã»ãã·ã§ã³ã®ä¿æ",
            footer: "åãã·ã³ã®ã¦ã¼ã¶ã¼ã¬ãã«ã®Claudeä¿ææéãè¨­å®ãã¾ãããã­ã¸ã§ã¯ããçµç¹ãæç¤ºçãªèµ·åè¨­å®ã«ãã£ã¦ä¸æ¸ããããå ´åãããã¾ãã",
            policy: "ã­ã¼ã«ã«å±¥æ­´ã®ä¿æ",
            unmanaged: "æ¢å­ã®è¨­å®ãç¶­æ",
            unmanagedHint: "ä¿ææéã®ç®¡çãåæ­¢ãã¾ããä»¥åã®å¤æ´ã¯æ®ãã¾ãã",
            providerDefault: "Claudeã®æ¢å®å¤",
            providerDefaultHint: "ã¦ã¼ã¶ã¼è¨­å®ã®ä¿ææéãåé¤ããClaudeã®æ¢å®å¤ãä½¿ãã¾ãã",
            year: "1å¹´ï¼365æ¥ï¼",
            century: "100å¹´ï¼36,500æ¥ï¼",
            custom: "æ¥æ°ãæå®",
            customDays: "æ¥æ°",
            invalidDays: "æ­£ã®æ´æ°ã§æ¥æ°ãå¥åãã¦ãã ããã",
            machines: "ãã·ã³ã®ç¶æ",
            noMachines: "ãã¢ãªã³ã°ãããã·ã³ãããã«è¡¨ç¤ºããã¾ãã",
            native: "ãã¤ãã£ãClaude",
            profile: "ãã­ãã¡ã¤ã«",
            applied: "è¨­å®æ¸ã¿",
            unmanagedStatus: "ç®¡çå¯¾è±¡å¤",
            pending: "ãã·ã³ãå¾æ©ä¸­",
            unknown: "ç¶æãè¡¨ç¤ºããã«ã¯daemonãæ´æ°ãã¦ãã ãã",
            error: "ä¿ææéãé©ç¨ã§ãã¾ããã§ãã",
            managed: "çµç¹ããªã·ã¼ãä¿ææéã«åªåããå ´åãããã¾ã",
            offline: "ãªãã©ã¤ã³ã»æå¾ã«ç¢ºèªããç¶æ",
            confirmTitle: "Claudeã®ä¿ææéãç­ããã¾ããï¼",
            confirmBody: "ä¿ææéãç­ãããã¨ãClaudeãå¤ãã­ã¼ã«ã«å±¥æ­´ãåé¤ããå¯è½æ§ãããã¾ããåé¤ãããå±¥æ­´ã¯å¾©åã§ãã¾ããããã­ã¸ã§ã¯ããçµç¹ã®è¨­å®ãåªåãããå ´åãããã¾ãã",
            confirmAction: "ä¿ææéãé©ç¨",
        },
      title: "AIãã­ãã¤ãã¼è¨­å®",
      entrySubtitle: "ãã­ãã¤ãã¼åºæã®ãªãã·ã§ã³ãè¨­å®ãã¾ã",
      footer:
      "ãã­ãã¤ãã¼åºæã®ãªãã·ã§ã³ãè¨­å®ãã¾ãããããã®è¨­å®ã¯ã»ãã·ã§ã³ã®åä½ã«å½±é¿ããå ´åãããã¾ãã",
      configuration: 'è¨­å®',
      cliConnection: 'CLI æ¥ç¶',
      capabilities: 'æ©è½',
      models: 'ã¢ãã«',
      providerSubtitle: "ãã­ãã¤ãã¼åºæã®è¨­å®",
      stateEnabled: "æå¹",
      stateDisabled: "ç¡å¹",
      channelStable: "å®å®ç",
      channelExperimental: "å®é¨ç",
      supported: "å¯¾å¿",
      notSupported: "æªå¯¾å¿",
      allowed: "è¨±å¯",
      notAllowed: "ä¸è¨±å¯",
      notAvailable: "å©ç¨ä¸å¯",
      enabledTitle: "æå¹",
      enabledSubtitle: "ããã«ã¼ããã­ãã¡ã¤ã«ãã»ãã·ã§ã³ã§ãã®ããã¯ã¨ã³ããä½¿ç¨",
      releaseChannelTitle: "ãªãªã¼ã¹ãã£ãã«",
      capabilitiesTitle: "æ©è½",
      resumeSupportTitle: "åéãµãã¼ã",
      sessionModeSupportTitle: "ã»ãã·ã§ã³ã¢ã¼ãå¯¾å¿",
      runtimeModeSwitchingTitle: "å®è¡æã¢ã¼ãåãæ¿ã",
      localControlTitle: "ã­ã¼ã«ã«å¶å¾¡",
      resumeSupportSupported: "å¯¾å¿",
      resumeSupportSupportedExperimental: "å¯¾å¿ï¼å®é¨ï¼",
      resumeSupportNotSupported: "æªå¯¾å¿",
      sessionModeNone: "ACP ã¢ã¼ããªã",
      sessionModeAcpPolicyPresets: "ACP ããªã·ã¼ããªã»ãã",
      sessionModeAcpAgentModes: "ACP ã¨ã¼ã¸ã§ã³ãã¢ã¼ã",
      sessionModeDynamicPolicyModes: "åçããªã·ã¼ã¢ã¼ã",
      sessionModeDynamicAgentModes: "åçã¨ã¼ã¸ã§ã³ãã¢ã¼ã",
      sessionModeStaticAgentModes: "éçã¨ã¼ã¸ã§ã³ãã¢ã¼ã",
      runtimeSwitchNone: "å®è¡æåãæ¿ããªã",
      runtimeSwitchMetadataGating: "ã¡ã¿ãã¼ã¿ã«ããã²ã¼ã",
      runtimeSwitchAcpSetSessionMode: "ACP: setSessionMode",
      runtimeSwitchSessionModeApi: "ã»ãã·ã§ã³ã¢ã¼ã API",
      runtimeSwitchProviderNative: "ãã­ãã¤ãã¼åºæ",
      modelsTitle: "ã¢ãã«",
      modelSelectionTitle: "ã¢ãã«é¸æ",
      freeformModelIdsTitle: "èªç±å¥åã¢ãã« ID",
      defaultModelTitle: "æ¢å®ã¢ãã«",
      catalogModelListTitle: "ã«ã¿ã­ã°ã¢ãã«ä¸è¦§",
      catalogModelListEmpty: "å©ç¨å¯è½ãªã«ã¿ã­ã°ã¢ãã«ãããã¾ãã",
      dynamicModelProbeTitle: "åçã¢ãã«ãã­ã¼ã",
      dynamicModelProbeAuto: "èªå",
      dynamicModelProbeStaticOnly: "éçã®ã¿",
      nonAcpApplyScopeTitle: "é ACP ã¢ãã«é©ç¨ç¯å²",
      nonAcpApplyScopeSpawnOnly: "ã»ãã·ã§ã³éå§æã«é©ç¨",
      nonAcpApplyScopeNextPrompt: "æ¬¡ã®ã¡ãã»ã¼ã¸ã§é©ç¨",
      acpApplyBehaviorTitle: "ACP ã¢ãã«é©ç¨åä½",
      acpApplyBehaviorSetModel: "ã©ã¤ãã§ã¢ãã«ãè¨­å®",
      acpApplyBehaviorRestartSession: "ã»ãã·ã§ã³ãåèµ·å",
      acpConfigOptionTitle: "ACP ã¢ãã«è¨­å®ãªãã·ã§ã³ID",
      cliConnectionTitle: "CLI ã¨æ¥ç¶",
      targetMachineTitle: "å¯¾è±¡ãã·ã³",
      detectedCliTitle: "æ¤åºããã CLI",
      installSetupTitle: "ã¤ã³ã¹ãã¼ã« / ã»ããã¢ãã",
      installInfoSeeSetupGuide: "ã»ããã¢ããã¬ã¤ããè¡¨ç¤º",
      installInfoUseProviderCliInstaller: "ãã­ãã¤ãã¼ã® CLI ã¤ã³ã¹ãã¼ã©ã¼ãä½¿ç¨",
      setup: {
        selectionFooter: "1 ã¤ä»¥ä¸ã®ãã­ãã¤ãã¼ãé¸ã³ãé¸æãããã·ã³ã§ 1 ã¤ãã¤å®äºãã¦ãã ããã",
        startTitle: "ãã­ãã¤ãã¼ãã»ããã¢ãã",
        startDescription: "é¸æãããã­ãã¤ãã¼ãã­ã¥ã¼ã«å¥ããã¤ã³ã¹ãã¼ã«ã¨ãµã¤ã³ã¤ã³ã 1 ã¤ã®æ¨æºãã­ã¼ã§å®äºãã¾ãã",
        queueTitle: "ãã­ãã¤ãã¼è¨­å®ã­ã¥ã¼",
        queueDescription: ({ provider }: { provider: string }) => `${provider} ãå®äºãã¦ãããã­ã¥ã¼åã®æ¬¡ã®ãã­ãã¤ãã¼ã«é²ã¿ã¾ãã`,
        activeDescription: "è¨­å®ã­ã¥ã¼åã®ç¾å¨ã®ãã­ãã¤ãã¼",
        activeStatus: "é²è¡ä¸­",
        completedStatus: "å®äº",
        skippedStatus: "ã¹ã­ãã",
        skipAction: "ãã®ãã­ãã¤ãã¼ãã¹ã­ãã",
        completedTitle: "ãã­ãã¤ãã¼è¨­å®ãå®äºãã¾ãã",
        completedDescription: "é¸æãããã­ãã¤ãã¼ã®ã­ã¥ã¼ã®æå¾ã¾ã§å®äºãã¾ããã",
      },
      cliSourcePreference: {
        title: "CLI ã½ã¼ã¹ã®åªåé ä½",
        subtitle:
          "ä¸¡æ¹ãå­å¨ããå ´åã«ãã·ã¹ãã ã® CLI ã¨ Happier ç®¡çã¤ã³ã¹ãã¼ã«ã®ã©ã¡ããåªåããããé¸æãã¾ãã",
        options: {
          systemFirst: {
            title: "ã·ã¹ãã ã®ã¤ã³ã¹ãã¼ã«ãåªå",
            subtitle: "ãã®ãã·ã³ã«ãã§ã«ã¤ã³ã¹ãã¼ã«ããã¦ãã CLI ãåªåãã¾ãã",
          },
          managedFirst: {
            title: "ç®¡çã¤ã³ã¹ãã¼ã«ãåªå",
            subtitle: "ãã®ãã­ãã¤ãã¼ç¨ã« Happier ãã¤ã³ã¹ãã¼ã«ãã CLI ãåªåãã¾ãã",
          },
        },
      },
      cliInstaller: {
        installTitle: ({ provider }: { provider: string }) => `${provider} CLI ãã¤ã³ã¹ãã¼ã«`,
        reinstallTitle: ({ provider }: { provider: string }) => `${provider} CLI ãåã¤ã³ã¹ãã¼ã«`,
        autoInstallUnavailable: "ãã®ãã·ã³ã§ã¯èªåã¤ã³ã¹ãã¼ã«ãå©ç¨ã§ãã¾ããã",
        installSubtitle:
          "é¸æãããã·ã³ã«ãã­ãã¤ãã¼ CLI ãã¤ã³ã¹ãã¼ã«ãã¾ãï¼ãã¹ãã¨ãã©ã¼ãï¼ã",
        reinstallSubtitle:
          "CLI ãæ¢ã«å­å¨ããå ´åã§ãããã­ãã¤ãã¼ã®ã¤ã³ã¹ãã¼ã©ã¼ãåå®è¡ãã¾ãã",
        confirmInstallTitle: ({ provider }: { provider: string }) => `${provider} CLI ãã¤ã³ã¹ãã¼ã«ãã¾ããï¼`,
        confirmReinstallTitle: ({ provider }: { provider: string }) => `${provider} CLI ãåã¤ã³ã¹ãã¼ã«ãã¾ããï¼`,
        confirmBody: ({ provider }: { provider: string }) =>
          `é¸æãããã·ã³ã§ ${provider} ã®ã¤ã³ã¹ãã¼ã©ã¼ ã³ãã³ããå®è¡ãã¾ãããã­ãã¤ãã¼ãä¿¡é ¼ã§ããå ´åã®ã¿ç¶è¡ãã¦ãã ããã`,
        confirmInstallConfirm: "ã¤ã³ã¹ãã¼ã«",
        confirmReinstallConfirm: "åã¤ã³ã¹ãã¼ã«",
        noMachineSelected: "ãã·ã³ãé¸æããã¦ãã¾ããã",
        installNotSupported: "ãã®ãã·ã³ã§ã¯ã¤ã³ã¹ãã¼ã«ã«å¯¾å¿ãã¦ãã¾ããã",
        installFailed: "ã¤ã³ã¹ãã¼ã«ã«å¤±æãã¾ããã",
        installed: "ã¤ã³ã¹ãã¼ã«æ¸ã¿ã",
        logPath: ({ logPath }: { logPath: string }) => `ã­ã°: ${logPath}`,
      },
      setupGuideUrlTitle: "ã»ããã¢ããã¬ã¤ã URL",
      authentication: {
        title: "èªè¨¼",
        footer: "ã­ã¼ã«ã« CLI ã®èªè¨¼ç¶æãç¢ºèªããå¯¾å¿ãã¦ããå ´åã¯ãµã¤ã³ã¤ã³ãéå§ãã¾ãã",
        terminalTitle: "ãã­ãã¤ãã¼ ã­ã°ã¤ã³ç«¯æ«",
        logInTitle: "ã­ã°ã¤ã³",
        logInSubtitle: "ãã®ãã·ã³ã§ã¿ã¼ããã«ãéãããã­ãã¤ãã¼ã®ãµã¤ã³ã¤ã³ãå®è¡ãã¾ãã",
        reauthenticateTitle: "åèªè¨¼",
        reauthenticateSubtitle: "ãã®ãã·ã³ã§ã¿ã¼ããã«ãéãããã­ãã¤ãã¼ã®ãµã¤ã³ã¤ã³ãæ´æ°ãã¾ãã",
        deviceCodeTitle: "ããã¤ã¹ã³ã¼ããä½¿ç¨",
        deviceCodeSubtitle: "ãããã¬ã¹ã¾ãã¯ãªã¢ã¼ããã·ã³ã§ããã¤ã¹ã³ã¼ããä½¿ã£ã¦èªè¨¼ãã¾ãã",
        checkNowTitle: "ä»ããç¢ºèª",
        checkNowSubtitle: "æ¤åºãããã­ã¼ã«ã«èªè¨¼ç¶æãæ´æ°ãã¾ãã",
        statusTitle: "ç¶æ",
        loggedInAsTitle: "ã­ã°ã¤ã³ä¸­ã®ã¢ã«ã¦ã³ã",
        methodTitle: "èªè¨¼æ¹æ³",
        sourceTitle: "èªè¨¼æå ±ã®åå¾å",
        reasonTitle: "åé¡",
        lastCheckedTitle: "æçµç¢ºèª",
        stateUnknown: "ä¸æ",
        stateLoggedIn: "ã­ã°ã¤ã³æ¸ã¿",
        stateLoggedOut: "ã­ã°ã¢ã¦ãæ¸ã¿",
        methods: {
          apiKeyEnv: "API ã­ã¼ç°å¢å¤æ°",
          authTokenEnv: "èªè¨¼ãã¼ã¯ã³ç°å¢å¤æ°",
          credentialsFile: "èªè¨¼æå ±ãã¡ã¤ã«",
          oauthCli: "CLI OAuth ã­ã°ã¤ã³",
          configFile: "è¨­å®ãã¡ã¤ã«",
          gcloudAdc: "Google Cloud ã¢ããªã±ã¼ã·ã§ã³ã®ããã©ã«ãèªè¨¼æå ±",
          unknown: "ä¸æ",
        },
        reasons: {
          missingCredentials: "èªè¨¼æå ±ãããã¾ãã",
          expired: "èªè¨¼æå ±ã®æå¹æéãåãã¦ãã¾ã",
          cliMissing: "CLI ãã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã",
          probeFailed: "ç¶æç¢ºèªã«å¤±æãã¾ãã",
          timeout: "ç¶æç¢ºèªãã¿ã¤ã ã¢ã¦ããã¾ãã",
          unsupported: "ã­ã¼ã«ã«èªè¨¼ã¯ãµãã¼ãããã¦ãã¾ãã",
          interactiveBlocked: "å¯¾è©±åã­ã°ã¤ã³ã¯ãã­ãã¯ããã¦ãã¾ã",
          notConfigured: "æªè¨­å®",
        },
        sources: {
          environment: "ç°å¢",
          file: "ãã¡ã¤ã«",
          command: "ã³ãã³ã",
          mixed: "æ··å¨",
        },
      },
      connectedServiceTitle: "æ¥ç¶æ¸ã¿ãµã¼ãã¹",
      notFoundTitle: "ãã­ãã¤ãã¼ãè¦ã¤ããã¾ãã",
    notFoundSubtitle: "ãã®ãã­ãã¤ãã¼ã«ã¯è¨­å®ç»é¢ãããã¾ããã",
    noOptionsAvailable: "å©ç¨å¯è½ãªãªãã·ã§ã³ã¯ããã¾ãã",
    invalidNumber: "ç¡å¹ãªæ°å¤ã§ã",
    invalidJson: "ç¡å¹ãªJSONã§ã",
    plugins: {
            claude: {
                title: "Claude Code",
                responseLocationOptions: {
                    app_and_terminal: { title: "ã¢ããªã¨ã¿ã¼ããã«", subtitle: "Happierã¢ããªã¾ãã¯Claude Codeã¿ã¼ããã«ã§åç­ãã¾ãã" },
                    app_only: { title: "ã¢ããªã§ç¢ºèª", subtitle: "æ¢å­ã®ã¢ããªåãªã¯ã¨ã¹ããã­ã¼ãä½¿ç¨ãã¾ããClaude ã¯å¼ãç¶ãã¿ã¼ããã«ã§ã®åç­ãåãä»ããå ´åãããã¾ãã" },
                    terminal_only: { title: "ã¿ã¼ããã«ã®ã¿", subtitle: "Claude Codeã¿ã¼ããã«ã§åç­ãã¾ãã" },
                },
                sections: {
                    claudeModelDiscovery: {
                        title: "ã¢ãã«ã®æ¤åº",
                        footer: "é¸æãã Claude ã¢ã«ã¦ã³ãã§å©ç¨ã§ããã¢ãã«ã Happier ã Anthropic ã«åãåããããã©ãããè¨­å®ãã¾ãã"
                    },
                    claudeUnifiedTerminal: {
                        title: "çµ±åã¿ã¼ããã«ã©ã³ã¿ã¤ã ",
                        footer: "æå¹ã«ããã¨ãHappier ã¯å¥ã® Agent SDK ã©ã³ãã¼ãèµ·åãããåã Claude Code ã¿ã¼ããã«ã»ãã·ã§ã³ã«ãã­ã³ãããéä¿¡ãã¾ãã"
                    },
                    claudeCodeExperiments: {
                        title: "Claude Code ã®å®é¨æ©è½",
                        footer: "ãããã®è¨­å®ã¯ãHappier ããéå§ãã Claude ã®ã­ã¼ã«ã«ï¼ã¿ã¼ããã«ï¼ããã³ãªã¢ã¼ãï¼Agent SDKï¼ã»ãã·ã§ã³ã®ä¸¡æ¹ã«é©ç¨ããã¾ãã"
                    },
                    claudeIdleReclaim: {
                        title: "å¾æ©ä¸­ã®ã»ãã·ã§ã³",
                        footer: "æ¬¡ã®ãã­ã³ããã§åã Claude ã»ãã·ã§ã³ãåéãã¾ããåéã«ã¯å°ãæéããããå ´åãããã¾ããã¡ã¢ãªåã®ç¶æã¯è§£æ¾ããã¾ããããã¯ã°ã©ã¦ã³ãã¿ã¹ã¯ãäºå®ãããå¦çããã¡ã¤ã«ãã§ãã¯ãã¤ã³ããããéã¯å®è¡ãç¶ãã¾ããçµ±åã¿ã¼ããã«ã®ã»ãã·ã§ã³ã¯åæ­¢ãã¾ããã"
                    },
                    claudeRemoteSdk: {
                        title: "ã¯ã©ã·ãã¯ã©ã³ã¿ã¤ã ï¼Agent SDK ãã©ã¼ã«ããã¯ï¼",
                        footer: "çµ±åã¿ã¼ããã«ã©ã³ã¿ã¤ã ããªãã¾ãã¯å©ç¨ã§ããªãå ´åã« Agent SDK ãã¹ãä½¿ç¨ãã¾ãã"
                    }
                },
                fields: {
                    claudeDynamicModelProbeEnabled: {
                        title: "å©ç¨å¯è½ãªã¢ãã«ãæ¤åº",
                        subtitle: "é¸æãã Claude ã¢ã«ã¦ã³ããä½¿ã£ã¦ Happier ã Anthropic ã«åãåããããã¨ãè¨±å¯ãã¾ãããªãã«ããã¨ãClaude Code ã®ãã¤ãã£ãèªè¨¼æå ±ãèª­ã¿åããã« Happier ã®çµã¿è¾¼ã¿ã¢ãã«ã«ã¿ã­ã°ãä½¿ç¨ãã¾ãã"
                    },
                    claudeUnifiedTerminalEnabled: {
                        title: "çµ±åã¿ã¼ããã«ã©ã³ã¿ã¤ã ãä½¿ç¨",
                        subtitle: "UI ã¨ã¿ã¼ããã«ãåã Claude Code å®è¡ãå±æã§ãããããã¿ã¼ããã«ã»ãã·ã§ã³çµç±ã§ Claude ãæä½ãã¾ãã"
                    },
                    claudeUnifiedTerminalHost: {
                        title: "ã¿ã¼ããã«ãã¹ã",
                        subtitle: "å±æ Claude ã¿ã¼ããã«ã»ãã·ã§ã³ã Happier ãã©ã®ããã«ãã¹ãããããé¸æãã¾ãã",
                        options: {
                            auto: {
                                title: "èªå",
                                subtitle: "å©ç¨å¯è½ãªã tmux ãä½¿ããããä»¥å¤ã¯åæ¢±ã® zellij ãä½¿ãã¾ãã"
                            },
                            tmux: {
                                title: "tmux",
                                subtitle: "ã·ã¹ãã ã® tmux ã¤ã³ã¹ãã¼ã«ãä½¿ç¨ãã¾ãã"
                            },
                            zellij: {
                                title: "zellij",
                                subtitle: "Happier ã«åæ¢±ããã zellij ãã¹ããä½¿ç¨ãã¾ãã"
                            }
                        }
                    },
                    claudeUnifiedTerminalQuestionResponseLocation: {
                        title: "è³ªåã«åç­",
                        subtitle: "çµ±åã¿ã¼ããã«ã»ãã·ã§ã³ã§è³ªåã«åç­ããå ´æãé¸ã³ã¾ãã"
                    },
                    claudeUnifiedTerminalPermissionResponseLocation: {
                        title: "æ¨©éãªã¯ã¨ã¹ããæ¿èª",
                        subtitle: "çµ±åã¿ã¼ããã«ã»ãã·ã§ã³ã§æ¨©éãªã¯ã¨ã¹ããæ¿èªããå ´æãé¸ã³ã¾ãã"
                    },
                    claudeUnifiedTerminalResumeChoice: {
                        title: "å¤§è¦æ¨¡ã»ãã·ã§ã³ã®åé",
                        subtitle: "å¤§ããªã»ãã·ã§ã³ã®åéæ¹æ³ã Claude ãå°ã­ãã¨ãã® Happier ã®å¿ç­ãé¸æãã¾ãã",
                        options: {
                            ask_every_time: {
                                title: "æ¯åç¢ºèª",
                                subtitle: "Claude ãå°ã­ããã³ã«ã»ãã·ã§ã³åã«ã¦ã¼ã¶ã¼ã¢ã¯ã·ã§ã³ãè¡¨ç¤ºãã¾ãã"
                            },
                            resume_from_summary: {
                                title: "è¦ç´ããåé",
                                subtitle: "Claude ã®è¦ç´ãä½¿ã£ã¦å¤§ããªã»ãã·ã§ã³ãããéãåéãã¾ãã"
                            },
                            resume_full_session: {
                                title: "ã»ãã·ã§ã³å¨ä½ãåé",
                                subtitle: "Claude ãé¸æè¢ãæç¤ºããã¨ãã«ã»ãã·ã§ã³å¨ä½ã®ã³ã³ãã­ã¹ããèª­ã¿è¾¼ã¿ã¾ãã"
                            }
                        }
                    },
                    claudeUnifiedTerminalWorkspaceTrust: {
                        title: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®ä¿¡é ¼",
                        subtitle: "Claude ãã¯ã¼ã¯ã¹ãã¼ã¹ãä¿¡é ¼ãããå°ã­ãã¨ãã® Happier ã®å¿ç­æ¹æ³ãé¸æãã¾ãã",
                        options: {
                            ask_every_time: {
                                title: "æ¯åç¢ºèªãã",
                                subtitle: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®ä¿¡é ¼ã«é¢ããè³ªåããã®ã¾ã¾ã»ãã·ã§ã³ã«è¡¨ç¤ºãã¾ãã"
                            },
                            always_trust_happier_workspaces: {
                                title: "Happier ã®ã¯ã¼ã¯ã¹ãã¼ã¹ãå¸¸ã«ä¿¡é ¼ãã",
                                subtitle: "Happier ãéããã¯ã¼ã¯ã¹ãã¼ã¹ã§ã¯ãååå¾ãããç¾å¨ã® Claude ãã­ã³ãããä¿¡é ¼ãã¾ãã"
                            },
                            always_reject_happier_workspaces: {
                                title: "Happier ã®ã¯ã¼ã¯ã¹ãã¼ã¹ãå¸¸ã«æå¦ãã",
                                subtitle: "Happier ãéããã¯ã¼ã¯ã¹ãã¼ã¹ã§ã¯ãååå¾ãããç¾å¨ã® Claude ãã­ã³ãããæå¦ãã¾ãã"
                            }
                        }
                    },
                    claudeCodeIncludeInNativeHistory: {
                        title: "Claude Code ã«ã»ãã·ã§ã³ãè¡¨ç¤º",
                        subtitle: "Agent SDK ãå«ãæ°ãã Claude ã»ãã·ã§ã³ã Happier ã¨ãã¦è­å¥ãã¾ãããªãã§ã¯å®è¡ç°å¢ã®æ¢å®å¤ãç¶­æãã¾ãã"
                    },
                    claudeCodeExperimentalAgentTeamsEnabled: {
                        title: "Agent Teams ãå¼·å¶çã«æå¹å",
                        subtitle: "Happier ããéå§ãããã¹ã¦ã® Claude ã»ãã·ã§ã³ã§ãClaude Code ã®å®é¨ç Agent Teamsï¼ã¨ã¼ã¸ã§ã³ãç¾¤ï¼ãæå¹ã«ãã¾ãã"
                    },
                    claudeRemoteIdleReclaimEnabled: {
                        title: "å¾æ©ä¸­ã® Claude ãã­ã»ã¹ãè§£æ¾",
                        subtitle: "ä¸å®æéæä½ããªãã¨ã¡ã¢ãªãè§£æ¾ãã¾ããåæè¨­å®ã¯ãªãã§ãã"
                    },
                    claudeRemoteIdleReclaimTimeoutMinutes: {
                        title: "å¾æ©æéï¼åï¼",
                        subtitle: "æå¹ã«ãããªã¢ã¼ã Claude ã»ãã·ã§ã³ãå¾æ©ç¶æã«ä¿ã¤æéãé¸ã³ã¾ãã"
                    },
                    claudeRemoteAgentSdkEnabled: {
                        title: "Agent SDK ãã©ã¼ã«ããã¯ãä½¿ç¨",
                        subtitle: "çµ±åã¿ã¼ããã«ã©ã³ã¿ã¤ã ããªãã®å ´åãHappier ãå¶å¾¡ãã Claude ã»ãã·ã§ã³ã Agent SDK çµç±ã§å®è¡ãã¾ãã"
                    },
                    claudeRemoteDebugEnabled: {
                        title: "ãããã°ã¢ã¼ã",
                        subtitle: "Claude Code ã®ãããã°ã­ã°ãæå¹ã«ãã¾ãï¼--debug ã¨åç­ï¼ã"
                    },
                    claudeRemoteVerboseEnabled: {
                        title: "è©³ç´°",
                        subtitle: "è©³ç´°ã­ã°ãæå¹ã«ãã¾ãï¼--verbose ã¨åç­ï¼ã"
                    },
                    claudeRemoteDebugCategories: {
                        title: "ãããã°ã«ãã´ãª",
                        subtitle: "ä»»æã®ã«ãã´ãªãã£ã«ã¿ãç©ºã®å ´åã¯ãã¹ã¦ã®ãããã°ã«ãã´ãªãåºåãã¾ãã",
                        options: {
                            api: {
                                title: "API",
                                subtitle: "HTTP/API ãªã¯ã¨ã¹ãã¨ã¬ã¹ãã³ã¹ã"
                            },
                            mcp: {
                                title: "MCP",
                                subtitle: "MCP ãµã¼ãã¼æ¥ç¶ã¨ãã¼ã«éä¿¡ã"
                            },
                            hooks: {
                                title: "Hooks",
                                subtitle: "ããã¯ã®ã©ã¤ããµã¤ã¯ã«ã¨ã³ãã³ãå®è¡ã"
                            },
                            file: {
                                title: "ãã¡ã¤ã«",
                                subtitle: "ãã¡ã¤ã«æä½ã¨ãã¡ã¤ã«é¢é£ãã«ãã¼ã"
                            },
                            '1p': {
                                title: "1p",
                                subtitle: "ãã¡ã¼ã¹ããã¼ãã£åé¨ã«ãã´ãªã"
                            }
                        }
                    },
                    claudeRemoteSettingSourcesV2: {
                        title: "è¨­å®ã½ã¼ã¹",
                        subtitle: "ã©ã® Claude è¨­å®ãèª­ã¿è¾¼ãããå¶å¾¡ãã¾ãã",
                        options: {
                            user: {
                                title: "ã¦ã¼ã¶ã¼",
                                subtitle: "Claude ã®ã¦ã¼ã¶ã¼å¨ä½è¨­å®ãèª­ã¿è¾¼ã¿ã¾ãã"
                            },
                            project: {
                                title: "ãã­ã¸ã§ã¯ã",
                                subtitle: "ãªãã¸ããªè¨­å®ï¼CLAUDE.md ãå«ãï¼ãèª­ã¿è¾¼ã¿ã¾ãã"
                            },
                            local: {
                                title: "ã­ã¼ã«ã«",
                                subtitle: "ã­ã¼ã«ã«å°ç¨ã®ä¸æ¸ããèª­ã¿è¾¼ã¿ã¾ãã"
                            }
                        }
                    },
                    claudeLocalPermissionBridgeEnabled: {
                        title: "å®é¨ç: ã­ã¼ã«ã«æ¨©éããªãã¸",
                        subtitle: "å¾æ¥ã®ã­ã¼ã«ã«Claudeã»ãã·ã§ã³ã®æ¨©éãªã¯ã¨ã¹ããHappierã«è»¢éãã¾ããçµ±åã¿ã¼ããã«ã»ãã·ã§ã³ã§ã¯ä¸è¨ã®åç­è¨­å®ãä½¿ç¨ãã¾ãã"
                    },
                    claudeLocalPermissionBridgeWaitIndefinitely: {
                        title: "å¿ç­ãããã¾ã§è¦æ±ãéããã¾ã¾ã«ãã",
                        subtitle: "æå¹ã«ããã¨ãHappier ã¯ UI ããæ¿èªã¾ãã¯æå¦ããã¾ã§ Claude ã®ã­ã¼ã«ã«æ¨©éè¦æ±ãä¿çã®ã¾ã¾ç¶­æãã¾ãã"
                    },
                    claudeLocalPermissionBridgeTimeoutSeconds: {
                        title: "ä»»æã®æ¨©éã¿ã¤ã ã¢ã¦ãï¼ç§ï¼",
                        subtitle: "ç¡æéå¾æ©ããªãã«ããå ´åã«ã®ã¿ä½¿ç¨ããã¾ãããã®æéãéããã¨ãHappier ã¯ Claude ã®ã¿ã¼ããã«ãã­ã³ããã«ãã©ã¼ã«ããã¯ãã¾ãã"
                    },
                    claudeRemoteEnableFileCheckpointing: {
                        title: "ãã¡ã¤ã«ãã§ãã¯ãã¤ã³ã + /rewind",
                        subtitle: "ãã¡ã¤ã«ãã§ãã¯ãã¤ã³ãã¨ /rewind ãæå¹ã«ãã¾ãï¼ãã¡ã¤ã«ã®ã¿ãä¼è©±ã¯å·»ãæ»ãã¾ããï¼ãä¸è¦§ã¯ /checkpointsãé©ç¨ã¯ /rewind --confirm ãä½¿ãã¾ãï¼ãªã¼ãã¼ãããå¢ï¼ã"
                    },
                    claudeRemoteMaxThinkingTokens: {
                        title: "æèãã¼ã¯ã³ä¸é",
                        subtitle: "Claude ã®åé¨æèäºç®ãå¶éãã¾ãï¼null = æ¢å®ï¼ã"
                    },
                    claudeRemoteDisableTodos: {
                        title: "TODO ãç¡å¹å",
                        subtitle: "ãªã¢ã¼ãã¢ã¼ãã§ Claude ã TODO é ç®ãä½æããªãããã«ãã¾ãã"
                    },
                    claudeRemoteStrictMcpServerConfig: {
                        title: "å³æ ¼ãª MCP ãµã¼ãã¼è¨­å®",
                        subtitle: "ããããã® MCP ãµã¼ãã¼è¨­å®ãç¡å¹ãªå ´åã¯å¤±æãã¾ãã"
                    },
                    claudeRemoteAdvancedOptionsJson: {
                        title: "é«åº¦ãªãªãã·ã§ã³ï¼JSONï¼",
                        subtitle: "ä¸ç´èåãã® Agent SDK ä¸æ¸ãè¨­å®ã§ãï¼ã¯ã©ã¤ã¢ã³ãå´ã§æ¤è¨¼ï¼ã"
                    }
                }
            },
            opencode: {
                title: "OpenCode",
                sections: {
                    cliGeneration: {
                        title: "OpenCode ã®ãã¼ã¸ã§ã³",
                        footer: "èªåã§ã¯ opencode ãåªåãããªããã° opencode2 ãä½¿ããèµ·åå¾ã«ãµã¼ãã¼ API ãæ¤åºãã¾ããå®å®çã¯å¸¸ã« opencode ãé¸ã³ã¾ãããV1 ã¾ãã¯ V2 ã®æ¤åºã¯å¼ãç¶ãè¡ãã¾ããV2 ã¯ opencode2 ãåªåãããªããã° V2 ãé¸æãã¦ opencode ãä½¿ãã¾ããHappier ã® MCP ãã¼ã«ã¯ V2 ã® ACP ã¢ã¼ãã§å©ç¨ã§ãã¾ããããµã¼ãã¼ API ã¯åç MCP ç»é²ã«ã¾ã å¯¾å¿ãã¦ãã¾ããã"
                    },
                    backendMode: {
                        title: "ããã¯ã¨ã³ãã¢ã¼ã",
                        footer: "ãµã¼ãã¼ã¢ã¼ãã§ã¯è³ªåæ©è½ã¨ãã¤ãã£ããã©ã¼ã¯ãä½¿ãã¾ããACP ã¢ã¼ãã¯ã¬ã¬ã·ã¼ãªãã©ã¼ã«ããã¯ã§ãã"
                    },
                    server: {
                        title: "ãµã¼ãã¼æ¥ç¶",
                        footer: "ç©ºã®ã¾ã¾ã«ããã¨ãHappier ç®¡çã® OpenCode ãµã¼ãã¼ã©ã¤ããµã¤ã¯ã«ãä½¿ãã¾ããæ¢å­ã® OpenCode ãµã¼ãã¼ã«æ¥ç¶ããã«ã¯çµ¶å¯¾ http(s) URL ãè¨­å®ãã¾ãã"
                    }
                },
                fields: {
                    opencodeCliGeneration: {
                        title: "CLI ä¸ä»£",
                        subtitle: "Happier ãèµ·åããã¤ã³ã¹ãã¼ã«æ¸ã¿ OpenCode ã³ãã³ããé¸æãã¾ãã",
                        options: {
                            auto: { title: "èªåï¼æ¨å¥¨ï¼", subtitle: "opencode ãåªåãããªããã° opencode2 ãä½¿ãã¾ãã" },
                            stable: { title: "å®å®ç", subtitle: "å¸¸ã« opencode ãèµ·åããèµ·åå¾ã«ãµã¼ãã¼ API ãæ¤åºãã¾ãã" },
                            v2: { title: "V2", subtitle: "opencode2 ãåªåãããªããã° V2 ãé¸æãã¦ opencode ãèµ·åãã¾ãã" }
                        }
                    },
                    opencodeBackendMode: {
                        title: "OpenCode ããã¯ã¨ã³ãã¢ã¼ã",
                        subtitle: "çµ±åããã¯ã¨ã³ããé¸æãã¾ãã",
                        options: {
                            server: {
                                title: "ãµã¼ãã¼ï¼æ¨å¥¨ï¼",
                                subtitle: "OpenCode ãµã¼ãã¼ API ãä½¿ç¨ããããè±å¯ãªæ©è½ã¨é«ãä¿¡é ¼æ§ãæä¾ãã¾ãã"
                            },
                            acp: {
                                title: "ACPï¼ã¬ã¬ã·ã¼ï¼",
                                subtitle: "OpenCode ã ACP çµç±ã§å©ç¨ãã¾ããæ©è½ã¯å°ãªãã§ãã"
                            }
                        }
                    },
                    opencodeServerBaseUrl: {
                        title: "æ¢å­ã® OpenCode ãµã¼ãã¼ URL",
                        subtitle: "ã¦ã¼ã¶ã¼ç®¡çã® OpenCode ãµã¼ãã¼åãã®ä»»æã®ä¸æ¸ãã§ãã"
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
                        title: "Cursor CLI ãã¼ã«",
                        footer: "èªåæ¤åºã ãã§ã¯ä¸ååãªå ´åã«ç¹å®ã® Cursor ãã¤ããªãä½¿ç¨ãã¾ããHappier ã¯ cursor-agent ãåªåããæå¹ãªå ´åã¯ agent ã«ãã©ã¼ã«ããã¯ã§ãã¾ãã"
                    }
                },
                fields: {
                    cursorBinaryPath: {
                        title: "Cursor ãã¤ããªã®ãã¹",
                        subtitle: "cursor-agent ã¾ãã¯ agent ã¸ã®ä»»æã®çµ¶å¯¾ãã¹ã"
                    },
                    cursorApiEndpoint: {
                        title: "Cursor API ã¨ã³ããã¤ã³ã",
                        subtitle: "Cursor Agent API ã¨ã³ããã¤ã³ãã®ä»»æã®ä¸æ¸ãã"
                    },
                    cursorAgentFallbackEnabled: {
                        title: "agent ãã©ã¼ã«ããã¯ãè¨±å¯",
                        subtitle: "cursor-agent ãå©ç¨ã§ããªãå ´åã« agent ã³ãã³ããä½¿ç¨ãã¾ãã"
                    }
                }
            },
            customAcp: {
                title: "ã«ã¹ã¿ã  ACP"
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
            title: "ã«ã¼ãã£ã³ã°ã¢ã¼ã",
            footer:
              "Codex ã®ã«ã¼ãã£ã³ã°æ¹æ³ãé¸æãã¾ããæ¨å¥¨ãããæ¢å®ã¯ã¢ããªãµã¼ãã¼ã§ããã­ã¼ã«ã«/ãªã¢ã¼ãåãæ¿ãã¨åéã¯ã¢ããªãµã¼ãã¼ã§å©ç¨ã§ããACP ã¯å¼ãç¶ãã¬ã¬ã·ã¼ãªãã©ã¼ã«ããã¯ã¨ãã¦ä½¿ãã¾ãã",
          },
          installOverrides: {
            title: "ã¤ã³ã¹ãã¼ã«åã®ä¸æ¸ã",
            footer: "ä»»æãç©ºæ¬ã®ã¾ã¾ã«ããã¨æ¢å®ã®ã¤ã³ã¹ãã¼ã«åãä½¿ç¨ãã¾ãã",
          },
        },
        fields: {
          codexReasoningSummaries: {
              title: "æ¨è«ã®è¦ç´",
              footer: "ä¼è©±åã®è¡¨ç¤ºã¨ã¯åå¥ã«ãCodex ãè¦ç´ãçæããããè¨­å®ãã¾ããã»ãã·ã§ã³ã®éå§æã¾ãã¯åéæã«é©ç¨ããã¾ããå©ç¨ã§ãããã©ããã¯ã¢ãã«ã«ãã£ã¦ç°ãªãã¾ãã",
              generation: "çæ",
              options: {
                  default: "Codex ã®è¨­å®ã¾ãã¯ã¢ãã«ã®æ¢å®å¤ãä½¿ç¨ãã¾ãã",
                  enabled: "ã¢ãã«ãå¯¾å¿ãã¦ããå ´åã«è¦ç´ãè¦æ±ãã¾ãã",
                  disabled: "æ¨è«ã®è¦ç´ãçæãã¾ããã",
              },
          },
          codexBackendMode: {
            title: "Codex ã«ã¼ãã£ã³ã°ã¢ã¼ã",
            subtitle: "ã¢ããªãµã¼ãã¼ãACPãã¾ãã¯ MCP ãé¸æãã¾ãã",
            options: {
              appServer: {
                title: "ã¢ããªãµã¼ãã¼",
                subtitle: "æ¨å¥¨ãããå¬å¼ Codex ã¢ããªãµã¼ãã¼ã¢ã¼ã",
              },
              acp: {
                title: "ACP",
                subtitle: "ACP çµç±ã§ Codex ãã«ã¼ãã£ã³ã° (codex-acp)",
              },
              mcp: {
                title: "MCP",
                subtitle: "æ¢å®ã® Codex MCP ã¢ã¼ã",
              },
            },
          },
        },
      },
    },
  },

  workspaceCockpit: {
    openCockpit: 'ã³ãã¯ããããéã',
    openClassicView: 'ã¯ã©ã·ãã¯è¡¨ç¤ºãéã',
    tabs: 'ã¿ã',
    previousSession: 'åã®ã»ãã·ã§ã³',
    nextSession: 'æ¬¡ã®ã»ãã·ã§ã³',
    sessionPosition: ({ position, total }: { position: number; total: number }) => total + ' ä»¶ä¸­ ' + position + ' ä»¶ç®',
    switchedToSession: ({ name, position, total }: { name: string; position: number; total: number }) => name + ' ã«åãæ¿ãã¾ããï¼' + total + ' ä»¶ä¸­ ' + position + ' ä»¶ç®ï¼',
  },

  settingsAppearance: {
    tabBarAppearance: {
      sideRailTitle: "ãµã¤ãã¬ã¼ã«ã«ã¿ããè¡¨ç¤º",
      sideRailSubtitle: "ãªãã«ããã¨ãHappier ã®ã¿ããã¼ã¨ã¹ã¯ã¤ãæä½ãä½¿ç¨ã§ãã¾ãã",
      title: 'ã¿ããã¼',
      footer: 'ä¸é¨ã®ã¿ããã¼ãã«ã¹ã¿ãã¤ãºãã¾ãã',
      showLabels: 'ã¿ãã®ã©ãã«ãè¡¨ç¤º',
      size: 'ã¿ããã¼ã®ãµã¤ãº',
      sizeCompact: 'ã³ã³ãã¯ã',
      sizeRegular: 'æ¨æº',
      sizeLarge: 'å¤§',
    },
    glass: {
      title: 'ã¬ã©ã¹ãµã¼ãã§ã¹',
      footer: 'ãã­ã¼ãã£ã³ã°ã®ã¬ã©ã¹ãµã¼ãã§ã¹ï¼ã¿ããã¼ãæä¸é¨ã¸ç§»åãã¿ã³ãªã©ï¼ã«åéæã®ã¼ãããããªã¢ã«ãä½¿ç¨ãã¾ãã',
      enable: 'ã¬ã©ã¹ã®ã¼ãã',
      intensity: 'ã¼ããã®å¼·ã',
      intensityLight: 'å¼±',
      intensityRegular: 'æ¨æº',
      intensityStrong: 'å¼·',
      composer: 'ã¬ã©ã¹å¥åæ¬',
      composerHint: 'ã¿ããã¼ã«åããã â ã¡ãã»ã¼ã¸å¥åæ¬ã«ã¿ããã¼ã®ãµã¼ãã§ã¹ã«ã©ã¼ã¨å½±ãé©ç¨ãã¾ãã',
    },
    tabBarBadges: {
      title: 'ã¿ããã¼ã®ããã¸',
      footer: 'ä¸é¨ã®ã¿ããã¼ã«è¡¨ç¤ºããããã¸ãé¸æãã¾ãã',
      gitTitle: 'Git ã¿ãã®ããã¸',
      gitChangedFiles: 'å¤æ´ããããã¡ã¤ã«',
      gitDiffLines: 'è¿½å ã»åé¤ãããè¡',
      gitOff: 'ãªã',
    },
    ...settingsAppearanceTranslationExtension,
    // Appearance settings screen
    theme: "ãã¼ã",
    themeDescription: "ãå¥½ã¿ã®éè²ãé¸æ",
    themeOptions: {
      adaptive: "èªå",
      light: "ã©ã¤ã",
      dark: "ãã¼ã¯",
    },
    themeDescriptions: {
      adaptive: "ã·ã¹ãã è¨­å®ã«åããã",
      light: "å¸¸ã«ã©ã¤ããã¼ããä½¿ç¨",
      dark: "å¸¸ã«ãã¼ã¯ãã¼ããä½¿ç¨",
    },
    display: "è¡¨ç¤º",
    displayDescription: "ã¬ã¤ã¢ã¦ãã¨ééãèª¿æ´",
    contentWidth: "ã³ã³ãã³ãå¹",
    contentWidthDescription: "ã¡ã¤ã³ã³ã³ãã³ãã®æå¤§å¹ãé¸æãã¾ã",
    contentWidthOptions: {
      compact: "ã³ã³ãã¯ã",
      compactDescription: "ã¡ã¤ã³ã³ã³ãã³ãã850 pxã¾ã§ã«å¶éãã¾ã",
      medium: "ä¸­",
      mediumDescription: "ã¡ã¤ã³ã³ã³ãã³ãã960 pxã¾ã§è¨±å¯ãã¾ã",
      full: "å¨å¹",
      fullDescription: "å©ç¨å¯è½ãªã¦ã£ã³ãã¦å¹ãä½¿ç¨ãã¾ã",
    },
    feedback: "ãã£ã¼ãããã¯",
    haptics: "è§¦è¦ãã£ã¼ãããã¯",
    hapticsDescription: "ãã®ããã¤ã¹ã§æä½ãä¸¦ã¹æ¿ãæã«è§¦è¦ãã£ã¼ãããã¯ãä½¿ç¨ãã¾ãã",
    backdropBlur: "èæ¯ã¼ãã",
    backdropBlurDescription:
      "ã¢ã¼ãã«ãã¡ãã¥ã¼ã®èå¾ã«èæ¯ã¼ãããé©ç¨ãã¾ãããã©ã¦ã¶ã¼æ§è½ãåªåããå ´åã¯ç¡å¹ã«ãã¦ãã ããã",
    multiPanePanels: "å³ããã«",
    multiPanePanelsDescription:
      "ãã¡ã¤ã«ã¨ã½ã¼ã¹ç®¡çã®ããã®å³å´ããã«ãè¡¨ç¤ºï¼Web/ã¿ãã¬ããï¼",
    sessionsRightPaneDefaultOpen: "ã»ãã·ã§ã³ã§å³ãµã¤ããã¼ãå¸¸ã«è¡¨ç¤º",
    sessionsRightPaneDefaultOpenDescription:
      "ã»ãã·ã§ã³ãéãã¨å³ãµã¤ããã¼ãèªåçã«éãã¾ãï¼Web/ã¿ãã¬ããï¼",
    detailsPaneTabsBehavior: "ã¨ãã£ã¿ã®ã¿ã",
    detailsPaneTabsBehaviorDescription:
      "ã¨ãã£ã¿ããã«åã®ãã¡ã¤ã«ã¿ãã®æåãé¸æãã¾ã",
    detailsPaneTabsBehaviorOptions: {
      preview: "ãã¬ãã¥ã¼ã¿ã",
      persistent: "åºå®ã¿ã",
    },
    inlineToolCalls: "ãã¼ã«å¼ã³åºããã¤ã³ã©ã¤ã³è¡¨ç¤º",
    inlineToolCallsDescription:
      "ãã£ããã¡ãã»ã¼ã¸åã«ãã¼ã«å¼ã³åºããç´æ¥è¡¨ç¤º",
    expandTodoLists: "Todoãªã¹ããå±é",
    expandTodoListsDescription: "å¤æ´ç¹ã ãã§ãªããã¹ã¦ã®Todoãè¡¨ç¤º",
    showLineNumbersInDiffs: "å·®åã«è¡çªå·ãè¡¨ç¤º",
    showLineNumbersInDiffsDescription: "ã³ã¼ãå·®åã«è¡çªå·ãè¡¨ç¤º",
    showLineNumbersInToolViews: "ãã¼ã«ãã¥ã¼ã«è¡çªå·ãè¡¨ç¤º",
    showLineNumbersInToolViewsDescription: "ãã¼ã«ãã¥ã¼ã®å·®åã«è¡çªå·ãè¡¨ç¤º",
    chatCodeBlocks: {
        title: 'ãã£ããã®ã³ã¼ããã­ãã¯',
        showWrapControls: 'æãè¿ããã¿ã³ãè¡¨ç¤º',
        showWrapControlsDescription: 'ãã£ããã®åã³ã¼ããã­ãã¯ã«æãè¿ããã¿ã³ãè¡¨ç¤ºãã¾ã',
        wrapByDefault: 'ã³ã¼ããæ¢å®ã§æãè¿ã',
        wrapByDefaultDescription: 'åå¥ã«å¤æ´ããªãéãããã£ããã®ã³ã¼ããã­ãã¯ã®é·ãè¡ãæãè¿ãã¾ã',
    },
    wrapLinesInDiffs: "ã³ã¼ããã¥ã¼ã§è¡ãæãè¿ã",
    wrapLinesInDiffsDescription:
      "ã³ã¼ãã®ãã¬ãã¥ã¼ãã¨ãã£ã¿ã¼ã§ãæ°´å¹³ã¹ã¯ã­ã¼ã«ã®ä»£ããã«é·ãè¡ãæãè¿ã",
    alwaysShowContextSize: "å¸¸ã«ã³ã³ãã­ã¹ããµã¤ãºãè¡¨ç¤º",
    alwaysShowContextSizeDescription:
      "ä¸éã«è¿ã¥ãã¦ããªãã¦ãã³ã³ãã­ã¹ãä½¿ç¨éãè¡¨ç¤º",
    agentInputActionBarLayout: "å¥åã¢ã¯ã·ã§ã³ãã¼",
    agentInputActionBarLayoutDescription:
      "å¥åæ¬ã®ä¸ã«è¡¨ç¤ºããã¢ã¯ã·ã§ã³ãããã®è¡¨ç¤ºæ¹æ³ãé¸æãã¾ã",
    agentInputActionBarLayoutOptions: {
      auto: "èªå",
      wrap: "æãè¿ã",
      scroll: "ã¹ã¯ã­ã¼ã«",
      collapsed: "æãããã¿",
    },
    agentInputChipDensity: "ã¢ã¯ã·ã§ã³ãããå¯åº¦",
    agentInputChipDensityDescription:
      "ã¢ã¯ã·ã§ã³ããããã©ãã«è¡¨ç¤ºã«ãããã¢ã¤ã³ã³è¡¨ç¤ºã«ãããé¸æãã¾ã",
    agentInputChipDensityOptions: {
      auto: "èªå",
      labels: "ã©ãã«",
      icons: "ã¢ã¤ã³ã³ã®ã¿",
    },
    loadingIndicator: "èª­ã¿è¾¼ã¿ã¤ã³ã¸ã±ã¼ã¿ã¼",
    loadingIndicatorStyle: "ã¹ã¿ã¤ã«",
    loadingIndicatorDescription: "å¦çä¸­ã«è¡¨ç¤ºãããã¤ã³ã¸ã±ã¼ã¿ã¼ã®è¦ãç®",
    loadingIndicatorFooter: "ãè¦å·®å¹æãæ¸ãããããªã³ã®ã¨ãã¯ããããã®ã¹ã¿ã¤ã«ã¯åããã«ãã£ãããã§ã¼ãããã¯ã©ã·ãã¯ãªã³ã°ã¯åè»¢ãæ­¢ãã¾ãã",
    loadingIndicatorOptions: {
      wave: "ã¦ã§ã¼ã",
      handwritten: "ææ¸ã",
      buildAndRelease: "ãã«ãï¼ãªãªã¼ã¹",
      relay: "ãªã¬ã¼",
      twinStems: "ãã¤ã³ã¹ãã ",
      slowBreath: "ã¹ã­ã¼ãã¬ã¹",
      starfield: "ã¹ã¿ã¼ãã£ã¼ã«ã",
      sweep: "ã¹ã¤ã¼ã",
      radar: "ã¬ã¼ãã¼",
      ripple: "ãªããã«",
      aurora: "ãªã¼ã­ã©",
      hWave: "H Â· ã¦ã§ã¼ã",
      hHandwritten: "H Â· ææ¸ã",
      hBuildAndRelease: "H Â· ãã«ãï¼ãªãªã¼ã¹",
      hRelay: "H Â· ãªã¬ã¼",
      hTwinStems: "H Â· ãã¤ã³ã¹ãã ",
      hSlowBreath: "H Â· ã¹ã­ã¼ãã¬ã¹",
      hStarfield: "H Â· ã¹ã¿ã¼ãã£ã¼ã«ã",
      hSweep: "H Â· ã¹ã¤ã¼ã",
      hRadar: "H Â· ã¬ã¼ãã¼",
      hRipple: "H Â· ãªããã«",
      hAurora: "H Â· ãªã¼ã­ã©",
      classicRing: "ã¯ã©ã·ãã¯ãªã³ã°",
    },
    loadingIndicatorSpeed: "éåº¦",
    loadingIndicatorSpeedDescription: "åãããããéãæããéã",
    loadingIndicatorSpeedOptions: {
      slow: "éã",
      normal: "æ¨æº",
      fast: "éã",
    },
    loadingIndicatorPause: "éé",
    loadingIndicatorPauseDescription: "åã«ã¼ãã®åã«ããããä¼ãé·ã",
    loadingIndicatorPauseOptions: {
      none: "ãªã",
      short: "ç­ã",
      long: "é·ã",
    },
    loadingIndicatorPauseUnavailable: "ãã®ã¹ã¿ã¤ã«ã¯ä¼ã¾ãã«ã«ã¼ããã¾ãã",
    loadingIndicatorSpeedUnavailable: "ã¯ã©ã·ãã¯ãªã³ã°ã¯ç¬èªã®ä¸å®ã®éãã§åè»¢ãã¾ãã",
    avatarStyle: "ã¢ãã¿ã¼ã¹ã¿ã¤ã«",
    avatarStyleDescription: "ã»ãã·ã§ã³ã¢ãã¿ã¼ã®å¤è¦³ãé¸æ",
    avatarOptions: {
      pixelated: "ãã¯ã»ã«",
      gradient: "ã°ã©ãã¼ã·ã§ã³",
      brutalist: "ãã«ã¼ã¿ãªã¹ã",
      meshGradient: "ã¡ãã·ã¥ã°ã©ãã¼ã·ã§ã³",
      meshGradientOrganic: "ã¡ãã·ã¥ã°ã©ãã¼ã·ã§ã³: ãªã¼ã¬ããã¯",
      meshGradientRows: "ã¡ãã·ã¥ã°ã©ãã¼ã·ã§ã³: è¡",
      meshGradientColumns: "ã¡ãã·ã¥ã°ã©ãã¼ã·ã§ã³: å",
      meshGradientDiagonal: "ã¡ãã·ã¥ã°ã©ãã¼ã·ã§ã³: æã",
      meshGradientOval: "ã¡ãã·ã¥ã°ã©ãã¼ã·ã§ã³: æ¥å",
      meshGradientWaves: "ã¡ãã·ã¥ã°ã©ãã¼ã·ã§ã³: æ³¢",
      meshGradientSoftNoise: "ã¡ãã·ã¥ã°ã©ãã¼ã·ã§ã³: ã½ãããã¤ãº",
      photoGradient: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³",
      photoGradientRows: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³: è¡",
      photoGradientColumns: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³: å",
      photoGradientDiagonal: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³: æã",
      photoGradientWaves: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³: æ³¢",
      photoGradientOval: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³: æ¥å",
      photoGradientValueNoise: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³: ã½ãããã¤ãº",
      photoGradientVoronoi: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³: ã»ã«",
      photoGradientMeshGrid: "ã¬ã¤ã¤ã¼ã°ã©ãã¼ã·ã§ã³: ã°ãªãã",
    },
    showFlavorIcons: "AIãã­ãã¤ãã¼ã¢ã¤ã³ã³ãè¡¨ç¤º",
    showFlavorIconsDescription:
      "ã»ãã·ã§ã³ã¢ãã¿ã¼ã«AIãã­ãã¤ãã¼ã¢ã¤ã³ã³ãè¡¨ç¤º",
    compactSessionView: "ã³ã³ãã¯ãã»ãã·ã§ã³è¡¨ç¤º",
    compactSessionViewDescription:
      "ã¢ã¯ãã£ããªã»ãã·ã§ã³ãã³ã³ãã¯ããªã¬ã¤ã¢ã¦ãã§è¡¨ç¤º",
    compactSessionViewMinimal: "æå°ã³ã³ãã¯ãè¡¨ç¤º",
    compactSessionViewMinimalDescription:
      "æãç´°ãã»ãã·ã§ã³è¡ã¬ã¤ã¢ã¦ããä½¿ç¨",
    text: "ãã­ã¹ã",
    textDescription: "ã¢ããªå¨ä½ã®æå­ãµã¤ãºãèª¿æ´ãã¾ã",
    textSize: "æå­ãµã¤ãº",
    textSizeDescription: "æå­ãå¤§ãããããå°ããããããã¾ã",
    textSizeOptions: {
      xxsmall: "è¶æ¥µå°",
      xsmall: "æ¥µå°",
      small: "å°",
      default: "æ¨æº",
      large: "å¤§",
      xlarge: "ç¹å¤§",
      xxlarge: "è¶ç¹å¤§",
    },
    itemDensity: "é ç®å¯åº¦",
    itemDensityDescription: "ã¢ããªå¨ä½ã§ãªã¹ãè¡ãè¨­å®é ç®ã®å¤§ãããé¸æãã¾ã",
    itemDensityOptions: {
      comfortable: "æ¨æº",
      comfortableDescription: "æ¨æºã®è¡ãµã¤ãºã¨ä½ç½ãä½¿ãã¾ã",
      cozy: "ä¸­é",
      cozyDescription: "ã³ã³ãã¯ãè¡¨ç¤ºã»ã©è©°ããã«ãå°ãã ãå¯åº¦ãä¸ãã¾ã",
      compact: "ã³ã³ãã¯ã",
      compactDescription: "ä½ç½ãè©°ãã¦ç»é¢ã«ããå¤ãã®è¡ãè¡¨ç¤ºãã¾ã",
    },
  },

  settingsChannelBridges: {
    unsupported: "ãã®ç°å¢ã§ã¯ãã£ã³ãã«ããªãã¸ã¯ãµãã¼ãããã¦ãã¾ããã",
    enableInFeatures: "ãã£ã³ãã«ããªãã¸ãæå¹ã«ãã",
    enableInFeaturesSubtitle: "ãã£ã³ãã«ããªãã¸ã¯å®é¨çæ©è½ã§ãããã©ã«ãã§ã¯ç¡å¹ã§ãã",
    description: "ãã£ã³ãã«ããªãã¸ã«ãããå¤é¨ãã£ããï¼Telegramï¼ãã»ãã·ã§ã³ã«ç´ä»ããã¡ãã»ã¼ã¸ãã¨ã¼ã¸ã§ã³ãã¸è»¢éã§ãã¾ãã",
    telegramTitle: "Telegram",
    telegramFooter: "CLI ã§ Telegram ãè¨­å®ãããã®å¾ Telegram ä¸ã§ /sessionsã/attachã/detachã/help ãä½¿ã£ã¦ç´ä»ããç®¡çãã¦ãã ããã",
  },

  settingsFeatures: {
    // Features settings screen
    experiments: "å®é¨çæ©è½",
    experimentsDescription:
      "éçºä¸­ã®å®é¨çæ©è½ãæå¹ã«ãã¾ãããããã®æ©è½ã¯ä¸å®å®ã§ãã£ãããäºåãªãå¤æ´ãããå ´åãããã¾ãã",
    experimentalFeatures: "å®é¨çæ©è½",
    experimentalFeaturesEnabled: "å®é¨çæ©è½ãæå¹ã§ã",
    experimentalFeaturesDisabled: "å®å®çæ©è½ã®ã¿ãä½¿ç¨",
    experimentalOptions: "å®é¨ãªãã·ã§ã³",
    experimentalOptionsDescription: "æå¹ã«ããå®é¨çæ©è½ãé¸æãã¾ãã",
    localTogglesTitle: "æ©è½",
    localTogglesFooter: "æ©è½ãã¨ã®ã­ã¼ã«ã«ãã°ã«ï¼ãµã¼ãã¼å¯¾å¿ã¨ã¯ç¬ç«ï¼ã",
    featureDiagnostics: {
      title: "æ©è½è¨ºæ­",
      footer:
        "è§£æ±ºæ¸ã¿ã®æ©è½å¤å®ï¼ãã«ãããªã·ã¼ãã­ã¼ã«ã«ããªã·ã¼ããã¼ã¢ã³/ãµã¼ãã¼ã®ãã­ã¼ããã¹ã³ã¼ãï¼ã",
      decisionUnknown: "ä¸æ",
      decisionEnabled: "æå¹",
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
    expAutomations: "ãªã¼ãã¡ã¼ã·ã§ã³",
    expAutomationsSubtitle: "ãªã¼ãã¡ã¼ã·ã§ã³ã®UIã¨ã¹ã±ã¸ã¥ã¼ã«æ©è½ãæå¹å",
    expExecutionRuns: "å®è¡ã©ã³",
    expExecutionRunsSubtitle:
      "å®è¡ã©ã³ï¼ãµãã¨ã¼ã¸ã§ã³ã/ã¬ãã¥ã¼ï¼ã®å¶å¾¡ãã¬ã¼ã³UIãæå¹å",
    expAttachmentsUploads: "æ·»ä»ãã¡ã¤ã«ã®ã¢ããã­ã¼ã",
    expAttachmentsUploadsSubtitle:
      "ãã¡ã¤ã«/ç»åã®ã¢ããã­ã¼ããæå¹ã«ããã¨ã¼ã¸ã§ã³ãããã£ã¹ã¯ããèª­ããããã«ãã¾ã",
    expUsageReporting: "ä½¿ç¨ç¶æ³ã¬ãã¼ã",
    expUsageReportingSubtitle: "ä½¿ç¨éã¨ãã¼ã¯ã³ã®ã¬ãã¼ãç»é¢ãæå¹å",
    expScmOperations: "ãã¼ã¸ã§ã³ç®¡çæä½",
    expScmOperationsSubtitle:
      "å®é¨çãªãã¼ã¸ã§ã³ç®¡çã®æ¸ãè¾¼ã¿æä½ï¼stage/commit/push/pullï¼ãæå¹ã«ãã¾ã",
    expFilesReviewComments: "ãã¡ã¤ã«ã¬ãã¥ã¼ã³ã¡ã³ã",
    expFilesReviewCommentsSubtitle:
      "ãã¡ã¤ã«/å·®åãã¥ã¼ããè¡åä½ã®ã¬ãã¥ã¼ã³ã¡ã³ããè¿½å ããæ§é åã¡ãã»ã¼ã¸ã¨ãã¦éä¿¡ãã¾ã",
    expFilesDiffSyntaxHighlighting: "å·®åã®æ§æãã¤ã©ã¤ã",
    expFilesDiffSyntaxHighlightingSubtitle:
      "å·®å/ã³ã¼ããã¥ã¼ã§æ§æãã¤ã©ã¤ããæå¹åï¼æ§è½å¶éããï¼",
    expFilesAdvancedSyntaxHighlighting: "é«åº¦ãªæ§æãã¤ã©ã¤ã",
    expFilesAdvancedSyntaxHighlightingSubtitle:
      "ããéãé«ç²¾åº¦ãªæ§æãã¤ã©ã¤ããä½¿ç¨ï¼Webã®ã¿ãéããªãå ´åããï¼",
    expFilesEditor: "åãè¾¼ã¿ãã¡ã¤ã«ã¨ãã£ã¿",
    expFilesEditorSubtitle:
      "ãã¡ã¤ã«ãã©ã¦ã¶ããç´æ¥ç·¨éãæå¹åï¼Web/ãã¹ã¯ãããã¯Monacoããã¤ãã£ãã¯CodeMirrorï¼",
    expMarkdownRichEditor: "ãªãã Markdown ã¨ãã£ã¿",
    expMarkdownRichEditorSubtitle:
      "ãã¡ã¤ã«ã¨ãã£ã¿ã§ Markdown ãã¡ã¤ã«ç¨ã®ãªãã (WYSIWYG) ã¨ãã£ã¿ãæå¹åããå¿è¦ã«å¿ãã¦ã­ã¼ã«ãã©ã¼ã«ããã¯ãã¾ã",
    expEmbeddedTerminal: "åãè¾¼ã¿ã¿ã¼ããã«",
    expEmbeddedTerminalSubtitle:
      "ã»ãã·ã§ã³åã§æ¬ç©ã®ã¿ã¼ããã«ãéãã¾ãã",
    expSessionType: "ã»ãã·ã§ã³ã¿ã¤ãé¸æ",
    expSessionTypeSubtitle:
      "ã»ãã·ã§ã³ã¿ã¤ãé¸æãè¡¨ç¤ºï¼ã·ã³ãã«/ã¯ã¼ã¯ããªã¼ï¼",
    expZen: "Zen",
    expZenSubtitle: "Zen ã®ããã²ã¼ã·ã§ã³é ç®ãæå¹å",
    expVoiceAuthFlow: "é³å£°èªè¨¼ãã­ã¼",
    expVoiceAuthFlowSubtitle:
      "èªè¨¼ä»ãã®é³å£°ãã¼ã¯ã³ãã­ã¼ãä½¿ç¨ï¼èª²é/å¶éå¯¾å¿ï¼",
    voice: "é³å£°",
    voiceSubtitle: "é³å£°æ©è½ãæå¹å",
    expVoiceAgent: "é³å£°ã¨ã¼ã¸ã§ã³ã",
    expVoiceAgentSubtitle:
      "ãã¼ã¢ã³é£æºã®é³å£°ã¨ã¼ã¸ã§ã³ãUIãæå¹åï¼å®è¡ã©ã³ãå¿è¦ï¼",
    expConnectedServices: "é£æºãµã¼ãã¹",
    expConnectedServicesSubtitle: "é£æºãµã¼ãã¹ã®è¨­å®ã¨ã»ãã·ã§ã³é£æºãæå¹å",
    expConnectedServicesQuotas: "é£æºãµã¼ãã¹ã®ã¯ã©ã¼ã¿",
    expConnectedServicesQuotasSubtitle:
      "é£æºãµã¼ãã¹ã®ã¯ã©ã¼ã¿ããã¸ã¨ä½¿ç¨éã¡ã¼ã¿ã¼ãè¡¨ç¤º",
    expChannelBridges: "ãã£ã³ãã«ããªãã¸",
    expChannelBridgesSubtitle: "Telegram ãªã©ã®ãã£ãããã£ã³ãã«ã Happier ã»ãã·ã§ã³ã«æ¥ç¶ï¼å®é¨çï¼",
    expMemorySearch: "ã¡ã¢ãªæ¤ç´¢",
    expMemorySearchSubtitle: "ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢ã®ç»é¢ã¨è¨­å®ãæå¹å",
    expSessionsDirect: "ãã¤ã¬ã¯ãã»ãã·ã§ã³",
    expSessionsDirectSubtitle: "ãµã¤ããã¼ã§ãã­ãã¤ãã¼ç´çµã®ãã¤ã¬ã¯ãã»ãã·ã§ã³ãä¸è¦§è¡¨ç¤ºãã¦éã",
    expSessionsFolders: "ã»ãã·ã§ã³ãã©ã«ãã¼",
    expSessionsFoldersSubtitle: "Happier ãµã¤ããã¼ã»ãã·ã§ã³ãã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã©ã«ãã¼ã§æ´ç",
    expPetsCompanion: "ããã",
    expPetsCompanionSubtitle: "Blink ã³ã³ãããªã³ç»é¢ã¨ã­ã¼ã«ã«ãããé¸æãæå¹å",
    expFriends: "åã ã¡",
    expFriendsSubtitle: "åã ã¡æ©è½ï¼åä¿¡ç®±ã¿ãã¨ã»ãã·ã§ã³å±æï¼ãæå¹å",
    webFeatures: "Webæ©è½",
    webFeaturesDescription: "Webãã¼ã¸ã§ã³ã§ã®ã¿å©ç¨å¯è½ãªæ©è½ã",
    enterToSend: "Enterã§éä¿¡",
    enterToSendEnabled: "Enterã§éä¿¡ï¼Shift+Enterã§æ¹è¡ï¼",
    enterToSendDisabled: "Enterã§æ¹è¡",
    historyScope: "ã¡ãã»ã¼ã¸å±¥æ­´",
    historyScopePerSession: "å±¥æ­´ãã»ãã·ã§ã³ãã¨ã«åæ¿",
    historyScopeGlobal: "å±¥æ­´ãå¨ã»ãã·ã§ã³ã§å±æ",
    historyScopeModalTitle: "ã¡ãã»ã¼ã¸å±¥æ­´",
    historyScopeModalMessage:
      "ArrowUp/ArrowDown ã§ããã®ã»ãã·ã§ã³åã®ã¿ã®éä¿¡å±¥æ­´ãå·¡åããããå¨ã»ãã·ã§ã³ã®å±¥æ­´ãå·¡åããããé¸æãã¾ãã",
    historyScopePerSessionOption: "ã»ãã·ã§ã³ãã¨",
    historyScopeGlobalOption: "ã°ã­ã¼ãã«",
      commandPalette: "ã³ãã³ããã¬ãã",
      commandPaletteEnabled: "ã·ã§ã¼ãã«ããã§éã",
      commandPaletteDisabled: "ã¯ã¤ãã¯ã³ãã³ãã¢ã¯ã»ã¹ã¯ç¡å¹",
      hideInactiveSessions: "éã¢ã¯ãã£ãã»ãã·ã§ã³ãéè¡¨ç¤º",
      hideInactiveSessionsSubtitle: "ã¢ã¯ãã£ããªãã£ããã®ã¿ããªã¹ãã«è¡¨ç¤º",
      hiddenInactiveSessionsEmptyStateTitle: "ç¾å¨ã¢ã¯ãã£ããªã»ãã·ã§ã³ã¯ããã¾ãã",
      hiddenInactiveSessionsEmptyStateSubtitle: "éã¢ã¯ãã£ããªã»ãã·ã§ã³ã¯ãã®ãªã¹ãã§éè¡¨ç¤ºã«ãªã£ã¦ãã¾ã",
      hiddenInactiveSessionsSectionTitle: "éã¢ã¯ãã£ããªã»ãã·ã§ã³",
      hiddenInactiveSessionsSectionSubtitle: "ã¡ã¤ã³ã®ä¸è¦§ã§ã¯ã¢ã¯ãã£ããªãã£ããã ããè¡¨ç¤ºããããããããã§ã¯éè¡¨ç¤ºã«ãªã£ã¦ãã¾ã",
    sessionListGroupGitWorktrees: "Gitã¯ã¼ã¯ããªã¼ããªãã¸ããªãã¨ã«ã¾ã¨ãã",
    sessionListGroupGitWorktreesSubtitle: "åããªãã¸ããªã®ã»ãã·ã§ã³ãã¾ã¨ãã¾ãããªãã«ããã¨ãã£ã¬ã¯ããªãã¨ã«ã¾ã¨ãã¾ãã",
    sessionListActiveGrouping: "ã¢ã¯ãã£ãã»ãã·ã§ã³ã®ã°ã«ã¼ãå",
    sessionListActiveGroupingSubtitle:
      "ãµã¤ããã¼ã§ã¢ã¯ãã£ãã»ãã·ã§ã³ãã©ã®ããã«ã°ã«ã¼ãåãããé¸æãã¾ã",
    sessionListInactiveGrouping: "éã¢ã¯ãã£ãã»ãã·ã§ã³ã®ã°ã«ã¼ãå",
    sessionListInactiveGroupingSubtitle:
      "ãµã¤ããã¼ã§éã¢ã¯ãã£ãã»ãã·ã§ã³ãã©ã®ããã«ã°ã«ã¼ãåãããé¸æãã¾ã",
    sessionListGrouping: {
      projectTitle: "ãã­ã¸ã§ã¯ã",
      projectSubtitle: "ãã·ã³ + ãã¹ã§ã»ãã·ã§ã³ãã°ã«ã¼ãå",
      dateTitle: "æ¥ä»",
      dateSubtitle: "æçµã¢ã¯ãã£ããã£ã®æ¥ä»ã§ã»ãã·ã§ã³ãã°ã«ã¼ãå",
    },
    groupInactiveSessionsByProject:
      "éã¢ã¯ãã£ãã»ãã·ã§ã³ããã­ã¸ã§ã¯ãå¥ã«ã°ã«ã¼ãå",
    groupInactiveSessionsByProjectSubtitle:
      "éã¢ã¯ãã£ããªãã£ããããã­ã¸ã§ã¯ããã¨ã«æ´ç",
    environmentBadge: "ç°å¢ããã¸",
    environmentBadgeSubtitle:
      "Happier ã®ã¿ã¤ãã«æ¨ªã«ç¾å¨ã®ã¢ããªç°å¢ãç¤ºãå°ããªããã¸ãè¡¨ç¤º",
    enhancedSessionWizard: "æ¡å¼µã»ãã·ã§ã³ã¦ã£ã¶ã¼ã",
    enhancedSessionWizardEnabled: "ãã­ãã¡ã¤ã«åªåã»ãã·ã§ã³ã©ã³ãã£ã¼ãæå¹",
    enhancedSessionWizardDisabled: "æ¨æºã»ãã·ã§ã³ã©ã³ãã£ã¼ãä½¿ç¨",
    profiles: "AIãã­ãã¡ã¤ã«",
    profilesEnabled: "ãã­ãã¡ã¤ã«é¸æãæå¹å",
    profilesDisabled: "ãã­ãã¡ã¤ã«é¸æãç¡å¹å",
    pickerSearch: "ããã«ã¼æ¤ç´¢",
    pickerSearchSubtitle: "ãã·ã³ã¨ãã¹ã®ããã«ã¼ã«æ¤ç´¢æ¬ãè¡¨ç¤º",
    machinePickerSearch: "ãã·ã³æ¤ç´¢",
    machinePickerSearchSubtitle: "ãã·ã³ããã«ã¼ã«æ¤ç´¢æ¬ãè¡¨ç¤º",
    pathPickerSearch: "ãã¹æ¤ç´¢",
    pathPickerSearchSubtitle: "ãã¹ããã«ã¼ã«æ¤ç´¢æ¬ãè¡¨ç¤º",
  },

  errors: {
    quotaRefreshFailed: "ä½¿ç¨ç¶æ³ãæ´æ°ã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
    quotaRefreshRetryAt: ({ time }: { time: string }) => `ä½¿ç¨ç¶æ³ãæ´æ°ã§ãã¾ããã§ããã${time}ä»¥éã«åè©¦è¡ãã¦ãã ããã`,
    machineRpcDecryptionFailed: "ãã®ãã·ã³ã®ãã¼ã¿ãå¾©å·ã§ãã¾ãããå¯¾å¿ããã¢ã«ã¦ã³ãã­ã¼ã§ãµã¤ã³ã¤ã³ãã¦ãããä¸åº¦ãè©¦ããã ããã",
    machineRpcContextUnavailable: "ãã®ãã·ã³ã«æ¥ç¶ã§ãã¾ããããã·ã³ä¸è¦§ãæ´æ°ãã¦ãããä¸åº¦ãè©¦ããã ããã",
    networkError: "ãããã¯ã¼ã¯ã¨ã©ã¼ãçºçãã¾ãã",
    serverError: "ãµã¼ãã¼ã¨ã©ã¼ãçºçãã¾ãã",
    unknownError: "ä¸æãªã¨ã©ã¼ãçºçãã¾ãã",
    connectionTimeout: "æ¥ç¶ãã¿ã¤ã ã¢ã¦ããã¾ãã",
    authenticationFailed: "èªè¨¼ã«å¤±æãã¾ãã",
    permissionDenied: "æ¨©éãããã¾ãã",
    permissionDeniedReadOnlyMode: "èª­ã¿åãå°ç¨ã¢ã¼ãã«ããæå¦ããã¾ããï¼æ¸ãè¾¼ã¿æä½ã¯æå¦ããã¾ãï¼ã",
    permissionCanceled: "æ¨©éãã­ã£ã³ã»ã«ããã¾ãã",
    permissionCanceledSessionInactive: "ã»ãã·ã§ã³ãéã¢ã¯ãã£ãã®ããããã®æ¨©éãªã¯ã¨ã¹ãã¯æ¿èªã§ãã¾ããã",
      fileNotFound: "ãã¡ã¤ã«ãè¦ã¤ããã¾ãã",
      invalidFormat: "ãã©ã¼ããããç¡å¹ã§ã",
      operationFailed: "æä½ã«å¤±æãã¾ãã",
      signupDisabled: "ãã®ãµã¼ãã¼ã§ã¯æ°è¦ã¢ã«ã¦ã³ãã®ä½æãç¡å¹ã«ãªã£ã¦ãã¾ããæ¢å­ã®ã¢ã«ã¦ã³ãã§ãµã¤ã³ã¤ã³ãããããµã¼ãã¼ç®¡çèã«ç»é²ã®æå¹åãä¾é ¼ãã¦ãã ããã",
      failedToForkSession: "ã»ãã·ã§ã³ã®åå²ã«å¤±æãã¾ãã",
      daemonUnavailableTitle: "ãã¼ã¢ã³ãå©ç¨ã§ãã¾ãã",
      daemonUnavailableBody:
        "ãã®ãã·ã³ä¸ã®ãã¼ã¢ã³ã«æ¥ç¶ã§ãã¾ããããªãã©ã¤ã³ãèµ·åä¸­ãã¾ãã¯ãµã¼ãã¼ããåæ­ããã¦ããå¯è½æ§ãããã¾ãã",
      tryAgain: "åè©¦è¡ãã¦ãã ãã",
      contactSupport: "åé¡ãç¶ãå ´åã¯ãµãã¼ãã«ãåãåãããã ãã",
      sessionNotFound: "ã»ãã·ã§ã³ãè¦ã¤ããã¾ãã",
      voiceSessionFailed: "é³å£°ã»ãã·ã§ã³ã®éå§ã«å¤±æãã¾ãã",
      voiceServiceUnavailable: "é³å£°ãµã¼ãã¹ã¯ä¸æçã«å©ç¨ã§ãã¾ãã",
      voiceSessionLimitStarted: ({ duration }: { duration: string }) =>
      `é³å£°ã»ãã·ã§ã³ã®ä¸é: ç´${duration}ã§ãã`,
      voiceSessionLimitExpiring: ({ duration }: { duration: string }) =>
      `é³å£°ã»ãã·ã§ã³ã¯ç´${duration}å¾ã«çµäºãã¾ãã`,
      voiceSessionLimitExpired:
      "é³å£°ã»ãã·ã§ã³ãç¾å¨ã®æéä¸éã«éãã¦çµäºãã¾ããã",
    voiceAlreadyStarting: "é³å£°ã¯å¥ã®ã»ãã·ã§ã³ã§èµ·åä¸­ã§ã",
    oauthInitializationFailed: "OAuth ãã­ã¼ã®åæåã«å¤±æãã¾ãã",
    tokenStorageFailed: "èªè¨¼ãã¼ã¯ã³ã®ä¿å­ã«å¤±æãã¾ãã",
    oauthStateMismatch: "ã»ã­ã¥ãªãã£æ¤è¨¼ã«å¤±æãã¾ãããåè©¦è¡ãã¦ãã ãã",
    providerAlreadyLinked: ({ provider }: { provider: string }) =>
      `${provider} ã¯æ¢å­ã® Happier ã¢ã«ã¦ã³ãã«ãã§ã«ãªã³ã¯ããã¦ãã¾ãããã®ç«¯æ«ã§ãµã¤ã³ã¤ã³ããã«ã¯ããã§ã«ãµã¤ã³ã¤ã³æ¸ã¿ã®ç«¯æ«ãããã®ç«¯æ«ããªã³ã¯ãã¦ãã ããã`,
    tokenExchangeFailed: "èªå¯ã³ã¼ãã®äº¤æã«å¤±æãã¾ãã",
    oauthAuthorizationDenied: "èªå¯ãæå¦ããã¾ãã",
    webViewLoadFailed: "èªè¨¼ãã¼ã¸ã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ãã",
    failedToLoadProfile: "ã¦ã¼ã¶ã¼ãã­ãã£ã¼ã«ã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ãã",
    userNotFound: "ã¦ã¼ã¶ã¼ãè¦ã¤ããã¾ãã",
    sessionDeleted: "ã»ãã·ã§ã³ãå©ç¨ã§ãã¾ãã",
    sessionDeletedDescription:
      "åé¤ãããããã¢ã¯ã»ã¹æ¨©ããªããªã£ãå¯è½æ§ãããã¾ãã",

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
    }) => `${field}ã¯${min}ãã${max}ã®éã§ããå¿è¦ãããã¾ã`,
    retryIn: ({ seconds }: { seconds: number }) => `${seconds}ç§å¾ã«åè©¦è¡`,
    errorWithCode: ({
      message,
      code,
    }: {
      message: string;
      code: number | string;
    }) => `${message} (ã¨ã©ã¼ ${code})`,
    disconnectServiceFailed: ({ service }: { service: string }) =>
      `${service}ã®åæ­ã«å¤±æãã¾ãã`,
    connectServiceFailed: ({ service }: { service: string }) =>
      `${service}ã®æ¥ç¶ã«å¤±æãã¾ãããåè©¦è¡ãã¦ãã ããã`,
    failedToLoadFriends: "åéãªã¹ãã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ãã",
    failedToAcceptRequest: "åéãªã¯ã¨ã¹ãã®æ¿èªã«å¤±æãã¾ãã",
    failedToRejectRequest: "åéãªã¯ã¨ã¹ãã®æå¦ã«å¤±æãã¾ãã",
    failedToRemoveFriend: "åéã®åé¤ã«å¤±æãã¾ãã",
    searchFailed: "æ¤ç´¢ã«å¤±æãã¾ãããåè©¦è¡ãã¦ãã ããã",
    failedToSendRequest: "åéãªã¯ã¨ã¹ãã®éä¿¡ã«å¤±æãã¾ãã",
    failedToResumeSession: "ã»ãã·ã§ã³ã®åéã«å¤±æãã¾ãã",
    failedToSendMessage: "ã¡ãã»ã¼ã¸ã®éä¿¡ã«å¤±æãã¾ãã",
    failedToSwitchControl: "å¶å¾¡ã¢ã¼ãã®åãæ¿ãã«å¤±æãã¾ãã",
    cannotShareWithSelf: "èªåèªèº«ã¨ã¯å±æã§ãã¾ãã",
    canOnlyShareWithFriends: "åéã¨ã®ã¿å±æã§ãã¾ã",
    shareNotFound: "å±æãè¦ã¤ããã¾ãã",
    publicShareNotFound: "å¬éå±æãè¦ã¤ãããªããæéåãã§ã",
    consentRequired: "ã¢ã¯ã»ã¹ã«ã¯åæãå¿è¦ã§ã",
    maxUsesReached: "æå¤§ä½¿ç¨åæ°ã«éãã¾ãã",
    invalidShareLink: "ç¡å¹ã¾ãã¯æéåãã®å±æãªã³ã¯",
    missingPermissionId: "æ¨©éãªã¯ã¨ã¹ãIDãããã¾ãã",
    codexResumeNotInstalledTitle:
      "ãã®ãã·ã³ã«ã¯ Codex åéãµã¼ãã¼ãã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã",
    codexResumeNotInstalledMessage:
      "Codex ã®ä¼è©±ãåéããã«ã¯ãå¯¾è±¡ã®ãã·ã³ã« Codex resume ãµã¼ãã¼ãã¤ã³ã¹ãã¼ã«ãã¦ãã ããï¼ãã·ã³è©³ç´° â Installablesï¼ã",
    codexAcpNotInstalledTitle:
      "ãã®ãã·ã³ã«ã¯ Codex ACP ãã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã",
    codexAcpNotInstalledMessage:
      "Codex ACP ã®å®é¨æ©è½ãä½¿ãã«ã¯ãå¯¾è±¡ã®ãã·ã³ã« codex-acp ãã¤ã³ã¹ãã¼ã«ãã¦ãã ããï¼ãã·ã³è©³ç´° â Installablesï¼ãã¾ãã¯å®é¨æ©è½ãç¡å¹ã«ãã¦ãã ããã",
  },

  deps: {
    installNotSupported:
      "ãã®ä¾å­é¢ä¿ãã¤ã³ã¹ãã¼ã«ããã«ã¯ Happier CLI ãæ´æ°ãã¦ãã ããã",
    installFailed: "ã¤ã³ã¹ãã¼ã«ã«å¤±æãã¾ãã",
    installed: "ã¤ã³ã¹ãã¼ã«ãã¾ãã",
    installLog: ({ path }: { path: string }) => `ã¤ã³ã¹ãã¼ã«ã­ã°: ${path}`,
    installable: {
        downloading: "ãã¦ã³ã­ã¼ãä¸­â¦ ã¿ãããã¦æ´æ°ã",
        install: "ã¤ã³ã¹ãã¼ã«",
        update: "æ´æ°",
        reinstall: "åã¤ã³ã¹ãã¼ã«",
        localEmbeddings: {
            title: "ã­ã¼ã«ã«åãè¾¼ã¿ã©ã³ã¿ã¤ã ",
            description: "ã©ã³ã¿ã¤ã ã®ã¿ãã¤ã³ã¹ãã¼ã«ãã¾ãããªãã©ã¤ã³ã§æå³æ¤ç´¢ãä½¿ãã«ã¯ããªã³ã©ã¤ã³ä¸­ã«é¸æããã­ã¼ã«ã«ã¢ãã«ãèª­ã¿è¾¼ãã§ãã ããã",
        },
        difftastic: {
            title: "Difftastic",
            description: "ãªãã©ã¤ã³ã«ãªãåã«ãæ§æãèæ®ããå·®åè¡¨ç¤ºç¨ã® Difftastic ãã¤ã³ã¹ãã¼ã«ãã¦ãã ããã",
        },
      codexResume: {
        title: "Codex åéãµã¼ãã¼",
      },
      codexAcp: {
        title: "Codex ACP ã¢ããã¿ã¼",
      },
      agyAcpServer: {
          title: "Agy ACP ãµã¼ãã¼",
      },
      githubCli: {
        title: "GitHub ã³ãã³ãã©ã¤ã³",
      },
    },
    ui: {
      notAvailable: "å©ç¨ã§ãã¾ãã",
      notAvailableUpdateCli: "å©ç¨ã§ãã¾ããï¼CLI ãæ´æ°ãã¦ãã ããï¼",
      errorRefresh: "ã¨ã©ã¼ï¼æ´æ°ï¼",
      installed: "ã¤ã³ã¹ãã¼ã«æ¸ã¿",
      installedWithVersion: ({ version }: { version: string }) =>
        `ã¤ã³ã¹ãã¼ã«æ¸ã¿ï¼v${version}ï¼`,
      installedUpdateAvailable: ({
        installedVersion,
        latestVersion,
      }: {
        installedVersion: string;
        latestVersion: string;
      }) =>
        `ã¤ã³ã¹ãã¼ã«æ¸ã¿ï¼v${installedVersion}ï¼â æ´æ°ããï¼v${latestVersion}ï¼`,
      notInstalled: "æªã¤ã³ã¹ãã¼ã«",
      latest: "ææ°",
      latestSubtitle: ({ version, tag }: { version: string; tag: string }) =>
        `${version}ï¼ã¿ã°: ${tag}ï¼`,
      registryCheck: "ã¬ã¸ã¹ããªç¢ºèª",
      registryCheckFailed: ({ error }: { error: string }) => `å¤±æ: ${error}`,
      installSource: "ã¤ã³ã¹ãã¼ã«å",
      installSourceDefault: "ï¼æ¢å®ï¼",
      lastInstallLog: "ååã®ã¤ã³ã¹ãã¼ã«ã­ã°",
      installLogTitle: "ã¤ã³ã¹ãã¼ã«ã­ã°",
    },
  },

  newSession: {
    terminalHostUnavailableTitle: "ã¿ã¼ããã«ãã¹ããå©ç¨ã§ãã¾ãã",
    terminalHostUnavailableBody: ({ host }: { host: string }) => `ãã®ãã·ã³ã§ ${host} ãã¤ã³ã¹ãã¼ã«ã¾ãã¯æ´æ°ãã¦ãµã¼ãã¼ãåèµ·åããããå¥ã®ã¿ã¼ããã«ãã¹ããé¸æãã¦ãã ãããä¸æ¸ãã¯ä¿æããã¾ãã`,
    ...newSessionMcpTranslationExtension,
    ...acpCatalogTranslationExtension.newSession,
    // Used by new-session screen and launch flows
    title: "æ°ããã»ãã·ã§ã³ãéå§",
    selectAiProfileTitle: "AIãã­ãã¡ã¤ã«ãé¸æ",
    selectAiProfileDescription:
      "ç°å¢å¤æ°ã¨ããã©ã«ãè¨­å®ãã»ãã·ã§ã³ã«é©ç¨ãããããAIãã­ãã¡ã¤ã«ãé¸æãã¦ãã ããã",
    changeProfile: "ãã­ãã¡ã¤ã«ãå¤æ´",
    aiBackendSelectedByProfile:
      "AIããã¯ã¨ã³ãã¯ãã­ãã¡ã¤ã«ã§é¸æããã¦ãã¾ããå¤æ´ããã«ã¯å¥ã®ãã­ãã¡ã¤ã«ãé¸æãã¦ãã ããã",
    selectAiBackendTitle: "AIããã¯ã¨ã³ããé¸æ",
    aiBackendLimitedByProfileAndMachineClis:
      "é¸æãããã­ãã¡ã¤ã«ã¨ããã®ãã·ã³ã§å©ç¨å¯è½ãªCLIã«ãã£ã¦å¶éããã¾ãã",
    aiBackendSelectWhichAiRuns: "ã»ãã·ã§ã³ã§å®è¡ããAIãé¸æãã¦ãã ããã",
    aiBackendNotCompatibleWithSelectedProfile:
      "é¸æãããã­ãã¡ã¤ã«ã¨äºææ§ãããã¾ããã",
    aiBackendCliNotDetectedOnMachine: ({ cli }: { cli: string }) =>
      `ãã®ãã·ã³ã§${cli} CLIãæ¤åºããã¾ããã§ããã`,
    selectMachineTitle: "ãã·ã³ãé¸æ",
    selectMachineDescription: "ãã®ã»ãã·ã§ã³ãå®è¡ããå ´æãé¸æãã¾ãã",
    selectPathTitle: "ãã¹ãé¸æ",
    selectWorkingDirectoryTitle: "ä½æ¥­ãã£ã¬ã¯ããªãé¸æ",
    selectWorkingDirectoryDescription:
      "ã³ãã³ãã¨ã³ã³ãã­ã¹ãã«ä½¿ç¨ãããã©ã«ããé¸æãã¦ãã ããã",
    selectPermissionModeTitle: "æ¨©éã¢ã¼ããé¸æ",
    selectPermissionModeDescription: "æä½ã«ã©ã®ç¨åº¦æ¿èªãå¿è¦ããè¨­å®ãã¾ãã",
    selectModelTitle: "AIã¢ãã«ãé¸æ",
    selectModelDescription:
      "ãã®ã»ãã·ã§ã³ã§ä½¿ç¨ããã¢ãã«ãé¸æãã¦ãã ããã",
      checkout: {
        selectTitle: "ãã§ãã¯ã¢ã¦ããé¸æ",
        noWorktree: "ç¾å¨ã®ãã©ã«ãã¼",
        noWorktreeSubtitle:
        "ãã§ã«é¸æãããã©ã«ãã¼ãä½¿ããã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã§ãã¯ã¢ã¦ãã¯ãªã³ã¯ãã¾ããã",
        noWorktreeSectionTitle: "ç¾å¨ã®ãã©ã«ãã¼",
        existingWorktreesSectionTitle: "ãªã³ã¯æ¸ã¿ãã§ãã¯ã¢ã¦ã",
        actionsSectionTitle: "ã¢ã¯ã·ã§ã³",
        newWorktree: "æ°ããã¯ã¼ã¯ããªã¼",
        newWorktreeSubtitle: "ãã®ã»ãã·ã§ã³ç¨ã«æ°ãã Git ã¯ã¼ã¯ããªã¼ãä½æãã¦ä½¿ç¨ãã¾ãã",
        pendingWorktreeSubtitle: ({ branch, path }: { branch: string; path: string }) => `${branch} ãã Â· ${path}`,
        existingWorktree: "æ¢å­ã®ã¯ã¼ã¯ããªã¼",
        existingWorktreeSubtitle: "ãã®ã»ãã·ã§ã³ã§æ¢å­ã® Git ã¯ã¼ã¯ããªã¼ãé¸æãã¾ãã",
        existingWorktreeEmptyTitle: "æ¢å­ã®ã¯ã¼ã¯ããªã¼ã¯ããã¾ãã",
        existingWorktreeEmptySubtitle:
        "åã« Git ã¯ã¼ã¯ããªã¼ãä½æããããæ°ããã¯ã¼ã¯ããªã¼ãé¸æãã¦ãã ããã",
        newWorktreeDetailWorkspace:
        "ãã®ã¯ã¼ã¯ã¹ãã¼ã¹ã«æ°ãããªã³ã¯æ¸ã¿ãã§ãã¯ã¢ã¦ããä½æãã¾ãã",
        newWorktreeDetailBranch:
        "ç¾å¨ã®ãªãã¸ããªç¶æããéå§ããæ°ãããã©ã³ã/ã¯ã¼ã¯ããªã¼åãé¸ã³ã¾ãã",
      branchPickerTitle: "éå§å",
      branchPickerCurrentHead: "ç¾å¨ã®ãã©ã³ã",
      branchPickerCurrentHeadDescription: "ãã®ãªãã¸ããªã§ç¾å¨ãã§ãã¯ã¢ã¦ãä¸­ã®ãã©ã³ãããéå§ãã¾ãã",
      branchPickerEmpty: "ãã®ãªãã¸ããªã§å©ç¨ã§ãããã©ã³ãã¯ããã¾ããã",
      branchPickerSearchPlaceholder: "ãã©ã³ããæ¤ç´¢â¦",
      branchPickerRefreshA11y: "ãã©ã³ããæ´æ°",
      branchPickerLoadingA11y: "ãã©ã³ããèª­ã¿è¾¼ã¿ä¸­",
      branchPickerRefreshingA11y: "ãã©ã³ããæ´æ°ä¸­",
        primaryDetailDescription:
        "é¸æãããã·ã³ä¸ã§ããã®ã¯ã¼ã¯ã¹ãã¼ã¹ã®ã¡ã¤ã³ã®ãªã³ã¯æ¸ã¿ãã§ãã¯ã¢ã¦ããä½¿ãã¾ãã",
        gitWorktreeDetailDescription:
        "ãã®ã»ãã·ã§ã³ã«æ¢å­ã®ãªã³ã¯æ¸ã¿ Git ã¯ã¼ã¯ããªã¼ãã§ãã¯ã¢ã¦ããä½¿ãã¾ãã",
        existingBranchWorktreeDescription:
        "ãã®ãã©ã³ãã«ã¯æ¢ã«ã¯ã¼ã¯ããªã¼ãããã¾ããç´æ¥åå©ç¨ããããããããæ°ãããã©ã³ããä½æã§ãã¾ãã",
        existingBranchDescription:
        "ãã®ãã©ã³ãã¯æ°ããã¯ã¼ã¯ããªã¼ã§ç´æ¥ä½¿ããã¨ããããããæ°ãããã©ã³ããä½æãããã¨ãã§ãã¾ãã",
        createNewBranchFromBranchHint:
        "ãã®ãã©ã³ãããæ°ãããã©ã³ãã¨ã¯ã¼ã¯ããªã¼ãä½æããã«ã¯ãApply ãä½¿ã£ã¦ãã ããã",
      useExistingBranchAction: "æ¢å­ã®ãã©ã³ããä½¿ç¨",
      useExistingWorktreeAction: "æ¢å­ã®ã¯ã¼ã¯ããªã¼ãä½¿ç¨",
      detailBranch: ({ branch }: { branch: string }) => `ãã©ã³ã: ${branch}`,
      detailPath: ({ path }: { path: string }) => `ãã¹: ${path}`,
      detailLinkedWorkspace: "ç¾å¨ã®ã¯ã¼ã¯ã¹ãã¼ã¹ã«ãªã³ã¯ããã¦ãã¾ãã",
    },
    selectSessionTypeTitle: "ã»ãã·ã§ã³ã¿ã¤ããé¸æ",
    selectSessionTypeDescription:
      "ã·ã³ãã«ãªã»ãã·ã§ã³ãã¾ãã¯Gitã®ã¯ã¼ã¯ããªã¼ã«ç´ã¥ãã»ãã·ã§ã³ãé¸æãã¦ãã ããã",
    searchPathsPlaceholder: "ãã¹ãæ¤ç´¢â¦",
    noMachinesFound:
      "ãã·ã³ãè¦ã¤ããã¾ãããã¾ãã³ã³ãã¥ã¼ã¿ã¼ã§Happierã»ãã·ã§ã³ãèµ·åãã¦ãã ããã",
    allMachinesOffline: "ãã¹ã¦ã®ãã·ã³ããªãã©ã¤ã³ã§ã",
    machineOfflineInlineTitle: "ãã·ã³ããªãã©ã¤ã³ã§ã",
    machineOfflineInlineBody:
      "ãã®ãã·ã³ã§ãã¼ã¢ã³ãèµ·åããããå¥ã®ãã·ã³ãé¸ãã§ããã»ãã·ã§ã³ãä½æãã¦ãã ããã",
    machineOfflineCannotStartStatus: "ãªãã©ã¤ã³ï¼ã»ãã·ã§ã³ãéå§ã§ãã¾ããï¼",
    automationChip: {
      default: "èªåå",
      interval: ({ minutes }: { minutes: number }) => `${minutes}åãã¨`,
      cron: "Cron ã¹ã±ã¸ã¥ã¼ã«",
    },
    machineDetails: "ãã·ã³ã®è©³ç´°ãè¡¨ç¤º â",
    directoryDoesNotExist: "ãã£ã¬ã¯ããªãè¦ã¤ããã¾ãã",
    createDirectoryConfirm: ({ directory }: { directory: string }) =>
      `ãã£ã¬ã¯ããª ${directory} ã¯å­å¨ãã¾ãããä½æãã¾ããï¼`,
    sessionStarted: "ã»ãã·ã§ã³ãéå§ããã¾ãã",
    sessionStartedMessage: "ã»ãã·ã§ã³ãæ­£å¸¸ã«éå§ããã¾ããã",
    sessionSpawningFailed:
      "ã»ãã·ã§ã³ã®çæã«å¤±æãã¾ãã - ã»ãã·ã§ã³IDãè¿ããã¾ããã§ããã",
    startingSession: "ã»ãã·ã§ã³ãéå§ä¸­...",
    startNewSessionInFolder: "ãã®ãã©ã«ãã§æ°ããã»ãã·ã§ã³",
    failedToStart:
      "ã»ãã·ã§ã³ã®éå§ã«å¤±æãã¾ãããã¿ã¼ã²ãããã·ã³ã§ãã¼ã¢ã³ãå®è¡ä¸­ãç¢ºèªãã¦ãã ããã",
    sessionTimeout:
      "ã»ãã·ã§ã³ã®éå§ãã¿ã¤ã ã¢ã¦ããã¾ããããã·ã³ãéããããã¼ã¢ã³ãå¿ç­ãã¦ããªãå¯è½æ§ãããã¾ãã",
    notConnectedToServer:
      "ãµã¼ãã¼ã«æ¥ç¶ããã¦ãã¾ãããã¤ã³ã¿ã¼ãããæ¥ç¶ãç¢ºèªãã¦ãã ããã",
    daemonRpcUnavailableTitle: "ãã¼ã¢ã³ãå©ç¨ã§ãã¾ãã",
    daemonRpcUnavailableBody:
      "ãã®ãã·ã³ä¸ã®ãã¼ã¢ã³ã«æ¥ç¶ã§ãã¾ããããªãã©ã¤ã³ãèµ·åä¸­ãã¾ãã¯ãµã¼ãã¼ããåæ­ããã¦ããå¯è½æ§ãããã¾ãã",
    launchStillPendingTitle: "èµ·åå¦çã¯ã¾ã é²è¡ä¸­ã§ã",
    createdWithSetupIssueTitle: "ã»ãã·ã§ã³ãä½æãã¾ãã",
    createdWithSetupIssueBody: "ã»ãã·ã§ã³ã¯ä½æããã¾ããããåæè¨­å®ãå®äºãã¾ããã§ããããã®ç»é¢ããåè©¦è¡ãã¦ããæ°ããã»ãã·ã§ã³ã¯ä½æããã¾ããã",
    launchStillPendingBody:
      "Happier ã¯ã¾ã æ°ããã»ãã·ã§ã³ãç¢ºèªã§ãã¦ãã¾ãããèµ·åãªã¯ã¨ã¹ãã¯ä¿å­ããã¦ãã¾ããéè¤ããã»ãã·ã§ã³ãä½æããã«åãèµ·åãç¶ããã«ã¯ãåè©¦è¡ãã¦ãã ããã",
    connectedServiceSwitchUnavailable: {
      title: "åãæ¿ãã§ãã¾ãã",
      body: ({ reason, agentId }: { reason: string; agentId: string }) =>
        `ä»¥åã® ${agentId} ã®ä¼è©±ãå¼ãç¶ããªãã£ããã (${reason})ããã®ã»ãã·ã§ã³ãæ°ããã¢ã«ã¦ã³ãã§ç¶è¡ã§ãã¾ããã\n\nä»£ããã«æ°ããã¢ã«ã¦ã³ãã§æåããå§ãããã¨ãã§ãã¾ããããã¯ä»¥åã®å±¥æ­´ãªãã§æ°ããä¼è©±ãéå§ãã¾ãã`,
      startFreshAction: "æ°ããã¢ã«ã¦ã³ãã§æåããå§ãã",
    },
    noMachineSelected: "ã»ãã·ã§ã³ãéå§ãããã·ã³ãé¸æãã¦ãã ãã",
    noPathSelected: "ã»ãã·ã§ã³ãéå§ãããã£ã¬ã¯ããªãé¸æãã¦ãã ãã",
    machinePicker: {
      searchPlaceholder: "ãã·ã³ãæ¤ç´¢...",
      recentTitle: "æè¿",
      favoritesTitle: "ãæ°ã«å¥ã",
      allTitle: "ãã¹ã¦",
      emptyMessage: "å©ç¨å¯è½ãªãã·ã³ãããã¾ãã",
    },
    pathPicker: {
      enterPathTitle: "ãã¹ãå¥å",
      enterPathPlaceholder: "ãã¹ãå¥å...",
      customPathTitle: "ã«ã¹ã¿ã ãã¹",
      truncatedDirectoryInfo: ({ count }: { count: number }) => `æåã®${count}ä»¶ãè¡¨ç¤º`,
      recentTitle: "æè¿",
      favoritesTitle: "ãæ°ã«å¥ã",
      suggestedTitle: "ãããã",
      allTitle: "ãã¹ã¦",
      emptyRecent: "æè¿ã®ãã¹ã¯ããã¾ãã",
      emptyFavorites: "ãæ°ã«å¥ãã®ãã¹ã¯ããã¾ãã",
      emptySuggested: "ããããã®ãã¹ã¯ããã¾ãã",
      emptyAll: "ãã¹ãããã¾ãã",
      inThisFolderTitle: "ãã®ãã©ã«ãã¼å",
      openInTreeBrowserLabel: "ããªã¼ãã©ã¦ã¶ã¼ã§éã",
      openFolderLabel: "ãã©ã«ãã¼ã®åå®¹ãè¡¨ç¤º",
      emptyInThisFolder: "ãã®ãã©ã«ãã¼ã«ä¸è´ãããã®ã¯ããã¾ãã",
      favoriteAdd: "ãæ°ã«å¥ãã«è¿½å ",
      favoriteRemove: "ãæ°ã«å¥ãããåé¤",
      hints: {
        navigate: "ç§»å",
        commit: "ãã¹ãç¢ºå®",
        autocomplete: "èªåè£å®",
        walkUp: "1ã¤ä¸ã®éå±¤ã¸",
      },
    },
    sessionType: {
      title: "ã»ãã·ã§ã³ã¿ã¤ã",
      simple: "ã·ã³ãã«",
      worktree: "ã¯ã¼ã¯ããªã¼",
      comingSoon: "è¿æ¥å¬é",
    },
    profileAvailability: {
      requiresAgent: ({ agent }: { agent: string }) => `${agent} ãå¿è¦`,
      cliNotDetected: ({ cli }: { cli: string }) =>
        `${cli} CLI ãæ¤åºããã¾ãã`,
    },
    profileSelection: {
      workspaceDefault: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®æ¢å®",
    },
    cliBanners: {
      cliNotDetectedTitle: ({ cli }: { cli: string }) =>
        `${cli} CLI ãæ¤åºããã¾ãã`,
      dontShowFor: "ãã®ãããã¢ãããè¡¨ç¤ºããªã:",
      thisMachine: "ãã®ãã·ã³",
      anyMachine: "ãã¹ã¦ã®ãã·ã³",
      installCommand: ({ command }: { command: string }) =>
        `ã¤ã³ã¹ãã¼ã«: ${command} â¢`,
      installCliIfAvailable: ({ cli }: { cli: string }) =>
        `${cli} CLI ãå©ç¨å¯è½ãªãã¤ã³ã¹ãã¼ã« â¢`,
      viewInstallationGuide: "ã¤ã³ã¹ãã¼ã«ã¬ã¤ããè¦ã â",
      viewGeminiDocs: "Geminiãã­ã¥ã¡ã³ããè¦ã â",
    },
    worktree: {
      creating: ({ name }: { name: string }) =>
        `ã¯ã¼ã¯ããªã¼ '${name}' ãä½æä¸­...`,
      notGitRepo: "ã¯ã¼ã¯ããªã¼ã«ã¯Gitãªãã¸ããªãå¿è¦ã§ã",
      failed: ({ error }: { error: string }) =>
        `ã¯ã¼ã¯ããªã¼ã®ä½æã«å¤±æãã¾ãã: ${error}`,
      success: "ã¯ã¼ã¯ããªã¼ãæ­£å¸¸ã«ä½æããã¾ãã",
      createTitle: "ãã©ã³ãããæ°ããã¯ã¼ã¯ããªã¼",
      backToRoot: "ã¯ã¼ã¯ããªã¼",
      searchPlaceholder: "ã¯ã¼ã¯ããªã¼ãæ¤ç´¢",
      searchBranchPlaceholder: "ãã©ã³ããæ¤ç´¢",
      sections: {
        localBranches: "ã­ã¼ã«ã«ãã©ã³ã",
        remoteBranches: "ãªã¢ã¼ããã©ã³ã",
      },
      statusPill: {
        clean: "ã¯ãªã¼ã³",
        idle: "ã¢ã¤ãã«",
        // FR4-10: StatusPill renders the count separately; suffix-only. Japanese
        // does not pluralize nouns, so both singular and plural return the same word.
        changesSuffix: (_params: { count: number }) => "å¤æ´",
      },
      branchRow: {
        reuseLabel: "ã¯ã¼ã¯ããªã¼ãã",
        reuseSubtitle: ({ path }: { path: string }) => path,
      },
      nameStep: {
        title: "ã¯ã¼ã¯ããªã¼ã«ååãä»ãã",
        backLabel: "ãã©ã³ã",
        placeholder: "ãã®ã¯ã¼ã¯ããªã¼ã«ååãä»ãã",
        emptyHint: "ãããæ°ãããã©ã³ãã¨ã¯ã¼ã¯ããªã¼ã®ååã«ãªãã¾ãã",
        suggestedSectionTitle: "åè£",
        suggestedSubtitle: "çæãããååãä½¿ã",
        useSuggested: ({ name }: { name: string }) => `ææ¡ãããååãä½¿ã: ${name}`,
        createNamed: ({ name }: { name: string }) => `ã¯ã¼ã¯ããªã¼ãä½æ: ${name}`,
        customHint: "ã¾ãã¯ä¸ã«ååãå¥åãã¦ã«ã¹ã¿ã ã¯ã¼ã¯ããªã¼ãä½æ",
        hints: {
          create: "ä½æ",
          back: "æ»ã",
        },
      },
      reuseOrCreate: {
        title: "ãã©ã³ãã«ã¯æ¢ã«ã¯ã¼ã¯ããªã¼ãããã¾ã",
        useExisting: "æ¢å­ã®ã¯ã¼ã¯ããªã¼ãä½¿ã",
        createNew: "ãã®ãã©ã³ãããæ°ããã¯ã¼ã¯ããªã¼ãä½æ",
        createNewSubtitle: "åå²ãã¦ååä»ãã®æ°ããã¯ã¼ã¯ããªã¼ã«ãã",
      },
      hints: {
        navigate: "ç§»å",
        select: "é¸æ",
        back: "æ»ã",
      },
    },
    resume: {
      title: "ã»ãã·ã§ã³ãåé",
      optional: "åé: ä»»æ",
      chipOptional: ({ agent }: { agent: string }) => `${agent}ã»ãã·ã§ã³ãåé`,
      pickerTitle: "ã»ãã·ã§ã³ãåé",
      subtitle: ({ agent }: { agent: string }) =>
        `åéãã${agent}ã»ãã·ã§ã³IDãè²¼ãä»ãã¦ãã ãã`,
      placeholder: ({ agent }: { agent: string }) =>
        `${agent}ã»ãã·ã§ã³IDãè²¼ãä»ãâ¦`,
      browse: "ã»ãã·ã§ã³ãé²è¦§",
      paste: "è²¼ãä»ã",
      save: "ä¿å­",
      clearAndRemove: "ã¯ãªã¢",
      helpText: "ã»ãã·ã§ã³IDã¯ãã»ãã·ã§ã³æå ±ãç»é¢ã§ç¢ºèªã§ãã¾ãã",
      cannotApplyBody:
        "ãã®åéIDã¯ç¾å¨é©ç¨ã§ãã¾ãããä»£ããã«æ°ããã»ãã·ã§ã³ãéå§ãã¾ãã",
    },
    codexResumeBanner: {
      title: "Codex åéãµã¼ãã¼",
      updateAvailable: "æ´æ°ãããã¾ã",
      systemCodexVersion: ({ version }: { version: string }) =>
        `ã·ã¹ãã  Codex: ${version}`,
      resumeServerVersion: ({ version }: { version: string }) =>
        `Codex resume ãµã¼ãã¼: ${version}`,
      notInstalled: "æªã¤ã³ã¹ãã¼ã«",
      latestVersion: ({ version }: { version: string }) => `(ææ° ${version})`,
      registryCheckFailed: ({ error }: { error: string }) =>
        `ã¬ã¸ã¹ããªã®ç¢ºèªã«å¤±æãã¾ãã: ${error}`,
      install: "ã¤ã³ã¹ãã¼ã«",
      update: "æ´æ°",
      reinstall: "åã¤ã³ã¹ãã¼ã«",
    },
    codexResumeInstallModal: {
      installTitle: "Codex åéãµã¼ãã¼ãã¤ã³ã¹ãã¼ã«ãã¾ããï¼",
      updateTitle: "Codex åéãµã¼ãã¼ãæ´æ°ãã¾ããï¼",
      reinstallTitle: "Codex åéãµã¼ãã¼ãåã¤ã³ã¹ãã¼ã«ãã¾ããï¼",
      description:
        "ããã¯åéæä½ã«ã®ã¿ä½¿ç¨ãããå®é¨çãª Codex MCP ãµã¼ãã¼ã©ããã¼ãã¤ã³ã¹ãã¼ã«ãã¾ãã",
    },
    codexAcpBanner: {
      title: "Codex ACP",
      install: "ã¤ã³ã¹ãã¼ã«",
      update: "æ´æ°",
      reinstall: "åã¤ã³ã¹ãã¼ã«",
    },
    codexAcpInstallModal: {
      installTitle: "Codex ACP ãã¤ã³ã¹ãã¼ã«ãã¾ããï¼",
      updateTitle: "Codex ACP ãæ´æ°ãã¾ããï¼",
      reinstallTitle: "Codex ACP ãåã¤ã³ã¹ãã¼ã«ãã¾ããï¼",
      description:
        "ããã¯ã¹ã¬ããã®èª­ã¿è¾¼ã¿/åéã«å¯¾å¿ãããCodex åãã®å®é¨çãª ACP ã¢ããã¿ã¼ãã¤ã³ã¹ãã¼ã«ãã¾ãã",
    },
    agyAcpBanner: {
        title: "Agy ACP ãµã¼ãã¼",
        install: "ã¤ã³ã¹ãã¼ã«",
        update: "æ´æ°",
        reinstall: "åã¤ã³ã¹ãã¼ã«",
    },
    agyAcpInstallModal: {
        installTitle: "Agy ACP ãµã¼ãã¼ãã¤ã³ã¹ãã¼ã«ãã¾ããï¼",
        updateTitle: "Agy ACP ãµã¼ãã¼ãæ´æ°ãã¾ããï¼",
        reinstallTitle: "Agy ACP ãµã¼ãã¼ãåã¤ã³ã¹ãã¼ã«ãã¾ããï¼",
        description: "Agy ã»ãã·ã§ã³ã§ä½¿ç¨ããå¬å¼ã®åºå®ç Agy ACP ãµã¼ãã¼ãã¤ã³ã¹ãã¼ã«ãã¾ããå¯¾è©±åã® agy CLI ã¯åå¥ã«ã¤ã³ã¹ãã¼ã«ããã¾ã¾ã§ãã",
    },
        githubCliBanner: {
            title: 'GitHub CLI',
            install: 'ã¤ã³ã¹ãã¼ã«',
            update: 'æ´æ°',
            reinstall: 'åã¤ã³ã¹ãã¼ã«',
        },
    githubCliInstallModal: {
      installTitle: "GitHub CLI ãã¤ã³ã¹ãã¼ã«ãã¾ããï¼",
      updateTitle: "GitHub CLI ãæ´æ°ãã¾ããï¼",
      reinstallTitle: "GitHub CLI ãåã¤ã³ã¹ãã¼ã«ãã¾ããï¼",
      description:
        "Happier ã pull request ã¯ã¼ã¯ãã­ã¼ã§ã­ã¼ã«ã«ã® GitHub èªè¨¼ãä½¿ç¨ã§ããããã« GitHub CLI ãã¤ã³ã¹ãã¼ã«ãã¾ãã",
    },
  },

  sessionHistory: {
    // Used by session history screen
    title: "ã»ãã·ã§ã³å±¥æ­´",
    empty: "ã»ãã·ã§ã³ãè¦ã¤ããã¾ãã",
    today: "ä»æ¥",
    yesterday: "æ¨æ¥",
    daysAgo: ({ count }: { count: number }) => `${count}æ¥å`,
    viewAll: "ãã¹ã¦ã®ã»ãã·ã§ã³ãè¡¨ç¤º",
  },

  sessionHandoff: sessionHandoffTranslationExtensions.ja,

  session: {
    inputPlaceholder: "ã¡ãã»ã¼ã¸ãå¥å...",
    transcriptNavigation: {
      title: "ããã²ã¼ã",
      modeAll: "ãã¹ã¦",
      modePinned: "ãã³çã",
      entryCount: ({ count }: { count: number }) => `${count} ä»¶`,
      pinnedCount: ({ count }: { count: number }) => `${count} ä»¶ã®ãã³çã`,
      emptyPinnedTitle: "ãã³çããããã¡ãã»ã¼ã¸ã¯ããã¾ãã",
      emptyPinnedBody: "éè¦ãªã¿ã¼ã³ãããã«æ®ãã«ã¯ã¡ãã»ã¼ã¸ããã³çããã¾ãã",
      emptyAllTitle: "ããã²ã¼ã·ã§ã³é ç®ã¯ããã¾ãã",
      emptyAllBody: "ã¦ã¼ã¶ã¼ã®ã¿ã¼ã³ã¨ãã³çãã¡ãã»ã¼ã¸ãããã«è¡¨ç¤ºããã¾ãã",
      entryA11y: ({ label }: { label: string }) => `${label} ã«ç§»å`,
      entryPinnedA11y: ({ label }: { label: string }) => `ãã³çãã¡ãã»ã¼ã¸ã«ç§»å: ${label}`,
      fallbackPinnedAssistant: "ãã³çããããã¢ã·ã¹ã¿ã³ãã¡ãã»ã¼ã¸",
      fallbackPinnedTool: "ãã³çãããããã¼ã«ã¡ãã»ã¼ã¸",
      fallbackPinnedMessage: "ãã³çããããã¡ãã»ã¼ã¸",
      pinMessageA11y: "ã¡ãã»ã¼ã¸ããã³çã",
      unpinMessageA11y: "ã¡ãã»ã¼ã¸ã®ãã³çããè§£é¤",
      pinToolCallA11y: "ãã¼ã«å¼ã³åºãããã³çã",
      unpinToolCallA11y: "ãã¼ã«å¼ã³åºãã®ãã³çããè§£é¤",
      jumpFailed: "ãã®ã¡ãã»ã¼ã¸ã«ç§»åã§ãã¾ããã§ããã",
      emptyPinnedHint: "ã¡ãã»ã¼ã¸ã«ã«ã¼ã½ã«ãåããã¦ãã³ã¢ã¤ã³ã³ãé¸ã¶ã¨åºå®ã§ãã¾ãã",
      emptyPinnedPrivacy: "ãã³çãã¯ãã®ããã¤ã¹ã«ã®ã¿ä¿å­ããã¾ãã",
      awaitingReply: "å¿ç­ãå¾ã£ã¦ãã¾ã",
      replyNotLoaded: "å¿ç­ã¯ã¾ã èª­ã¿è¾¼ã¾ãã¦ãã¾ãã",
      loadingBody: "ãã®ã»ãã·ã§ã³ã®ã¿ã¤ã ã©ã¤ã³ãä½æä¸­",
      railScrollUpA11y: "ããã²ã¼ã·ã§ã³ãä¸ã«ã¹ã¯ã­ã¼ã«",
      railScrollDownA11y: "ããã²ã¼ã·ã§ã³ãä¸ã«ã¹ã¯ã­ã¼ã«",
    },
    usageLimitRecovery: {
        overloadTitle: "ã¢ãã«ãéè² è·ã§ã",
        overloadWaiting: "åè©¦è¡ãå¾æ©ä¸­ã",
        overloadDispatching: "åè©¦è¡ä¸­ã",
        overloadAwaiting: "ã¢ãã«ã®å¿ç­ãå¾ã£ã¦ãã¾ãã",
        overloadStopped: "èªååè©¦è¡ãåæ­¢ãã¾ãããæºåãã§ãããåè©¦è¡ã§ãã¾ãã",
        overloadExhausted: "èªååè©¦è¡ã®ä¸éã«éãã¾ãããæåã§åè©¦è¡ã§ãã¾ãã",
        overloadOffline: "åè©¦è¡ã®ç¶æãç¢ºèªããã«ã¯ã»ãã·ã§ã³ã®ãã·ã³ã«åæ¥ç¶ãã¦ãã ããã",
        stopRetrying: "åè©¦è¡ãåæ­¢",
        overloadCountdown: ({ seconds, attempt }: { seconds: number; attempt: number }) => `ã¢ãã«ãéè² è·ã§ã â ${seconds}ç§å¾ã«åè©¦è¡ Â· ${attempt}åç®`,
        overloadAttempt: ({ attempt }: { attempt: number }) => `${attempt}åç®`,
      title: "ä½¿ç¨å¶éã«éãã¾ãã",
      readyTitle: "ä½¿ç¨å¶éããªã»ããããã¾ãã",
      resetBody: ({ time, duration }: { time: string; duration?: string }) =>
        `ãã®ãã­ãã¤ãã¼ã¯ãç¶è¡ããåã« ${time}${duration ? ` (${duration})` : ''} ã¾ã§å¾æ©ããããæ±ãã¦ãã¾ãã`,
      genericBody: "ãã®ãã­ãã¤ãã¼ã¯ãç¶è¡ããåã«å¾æ©ããããæ±ãã¦ãã¾ãã",
      stoppedBody: "èªåãªã«ããªã¼ã¯åæ­¢ããèªåã§ã¯åè©¦è¡ãã¾ãããä¸ããåè©¦è¡ãã¦ãã ããã",
      resetCreditBody: ({ count }: { count: number }) =>
        `${count} ä»¶ã®ä½¿ç¨ãªã»ãããå©ç¨ã§ãã¾ãã`,
      resetCreditExpiresBody: ({ count, time }: { count: number; time: string }) =>
        `${count} ä»¶ã®ä½¿ç¨ãªã»ãããå©ç¨ã§ãã¾ããæ¬¡ã¯ ${time} ã«æéåãã«ãªãã¾ãã`,
      readyBody: "ãã®ã»ãã·ã§ã³ãä»ããåéã§ãã¾ãã",
      enableAction: "ä¸éããªã»ããããããåé",
      cancelAction: "å¾æ©ãåæ­¢",
      checkNowAction: "ä¸éãä»ããç¢ºèª",
      consumeResetCreditAction: "ãªã»ãããé©ç¨",
      resumeNowAction: "ä»ããåé",
      switchFallbackNowAction: "ä»£æ¿ã¢ã«ã¦ã³ãã«ä»ããåãæ¿ã",
      switchAccountNowAction: "ã¢ã«ã¦ã³ããä»ããåãæ¿ã",
      retryTemporaryThrottleAction: "ä»ããåè©¦è¡",
      rememberAction: "å¸¸ã«å¾æ©ãã¦åé",
      forgetAction: "æ¯åç¢ºèª",
      hideBannerAction: "ä½¿ç¨å¶éããã¼ãéè¡¨ç¤º",
      showBannerAction: "ä½¿ç¨å¶éããã¼ãè¡¨ç¤º",
      statusLimitReached: "å¶éã«éãã¾ãã",
      statusTemporaryThrottle: "ä¸æçã«å¶éä¸­",
      statusReady: "åéã§ãã¾ã",
      statusWaiting: "å¶éã®ãªã»ããå¾ã¡",
      statusWaitingUntil: ({ time }: { time: string }) => `${time} ã¾ã§å¾æ©ä¸­`,
      statusWaitingResetUntil: ({ time }: { time: string }) => `${time} ã«ã¯ã©ã¼ã¿ããªã»ãããããã®ãå¾æ©ä¸­`,
      statusAccountRotationPending: "ã¢ã«ã¦ã³ãåãæ¿ãå¾æ©ä¸­",
      statusChecking: "å¶éãç¢ºèªä¸­",
      statusPaused: "å¾æ©ãä¸æåæ­¢ä¸­",
      statusExhausted: "ã°ã«ã¼ããæ¯æ¸",
    },
    workState: {
      commandDescription: "ã»ãã·ã§ã³ã®ç®æ¨ãè¨­å®ã¾ãã¯ç¢ºèª",
      unsupportedTitle: "ç®æ¨ãä½¿ç¨ã§ãã¾ãã",
      unsupportedMessage:
        "ãã®ããã¯ã¨ã³ãã¯ç·¨éå¯è½ãªã»ãã·ã§ã³ç®æ¨ãã¾ã ãµãã¼ããã¦ãã¾ããã",
      notReadyTitle: "ç®æ¨ã³ã³ãã­ã¼ã«ã¯ã¾ã æºåã§ãã¦ãã¾ãã",
      notReadyMessage:
        "ãã®ã»ãã·ã§ã³ã¯ã¾ã èµ·åä¸­ã§ããå°ãå¾ã£ã¦ããç®æ¨ãããä¸åº¦è¨­å®ãã¦ãã ããã",
      noCurrentGoalTitle: "æ´æ°ããç®æ¨ãããã¾ãã",
      noCurrentGoalMessage:
        "ä¸æåæ­¢ã¾ãã¯åéããåã«ç®æ¨ãè¨­å®ãã¦ãã ããã",
      dirtyCloseTitle: "ç®æ¨ã®ç·¨éãç ´æ£ãã¾ããï¼",
      dirtyCloseBody: "ä¿å­ããã¦ããªãç®æ¨ã®å¤æ´ã¯å¤±ããã¾ãã",
      emptyPlaceholder: "ã¾ã ä½ãããã¾ãã",
      badge: {
        goal: ({ title }: { title: string }) => `ç®æ¨: ${title}`,
        goalPaused: "ç®æ¨ã¯ä¸æåæ­¢ä¸­",
        goalBlocked: "ç®æ¨ã¯ãã­ãã¯ä¸­",
        goalBudgetLimited: "ç®æ¨ã¯äºç®å¶éä¸­",
        goalComplete: "ç®æ¨ã¯å®äº",
        item: ({ title }: { title: string }) => title,
      },
      group: {
        active: "é²è¡ä¸­",
        pending: "ä¿çä¸­",
        blockedPaused: "ãã­ãã¯ä¸­ã¾ãã¯ä¸æåæ­¢ä¸­",
        done: "å®äºã¾ãã¯ã­ã£ã³ã»ã«",
      },
    activity: {
        sectionTitle: "å®è¡ä¸­",
        openFullRoster: "ãã¹ã¦ã®ã¨ã¼ã¸ã§ã³ããéã",
    },
    workflow: {
        join: ({ left, right }: { left: string; right: string }) => `${left} Â· ${right}`,
    },
      goal: {
        title: "ç®æ¨",
        placeholder: "ãã®ã»ãã·ã§ã³ã§ã¯ä½ã«éä¸­ãã¾ããï¼",
        set: "ç®æ¨ãè¨­å®",
        setTitle: "ç®æ¨ãè¨­å®",
        setSubtitle: "ã»ãã·ã§ã³ã«ç¦ç¹ãå®ãã¦ãã¨ã¼ã¸ã§ã³ããè»éãå¤ããªãããã«ãã¾ãã",
        addBudget: "+ äºç®ã®ä¸éãè¿½å ï¼ä»»æï¼",
        removeBudget: "äºç®ãåé¤",
        noUsageYet: "ã¾ã ä½¿ç¨ãªã",
        tokensSuffix: ({ count }: { count: string }) => `${count} ãã¼ã¯ã³`,
        pause: "ä¸æåæ­¢",
        resume: "åé",
        clear: "ã¯ãªã¢",
        clearTitle: "ç®æ¨ãã¯ãªã¢ãã¾ããï¼",
        clearBody: "ãã®ã»ãã·ã§ã³ããç·¨éå¯è½ãªç®æ¨ãåé¤ãã¾ãã",
        statusActive: "é²è¡ä¸­",
        statusPaused: "ä¸æåæ­¢ä¸­",
        statusComplete: "å®äº",
        statusBudgetLimited: "äºç®å¶éä¸­",
        budgetReachedBody: "ãã®ã´ã¼ã«ã¯ãã¼ã¯ã³äºç®ã«éãã¾ãããç¶è¡ããã«ã¯äºç®ãåé¤ãã¦ãã ããã",
        removeBudgetAndResume: "äºç®ãåé¤ãã¦ç¶è¡",
        statusInterrupted: "ä¸­æ­",
        tokenBudget: "ãã¼ã¯ã³äºç®",
        budgetProgress: ({ used, budget }: { used: string; budget: string }) => `${used} / ${budget}`,
        budgetCaption: ({ budget }: { budget: string }) => `äºç® ${budget} ä¸­`,
        budgetPlaceholder: "ãã¼ã¯ã³ä¸é",
        invalidBudget: "æ­£ã®ãã¼ã¯ã³äºç®ãå¥åãã¦ãã ããã",
        pending: "ç®æ¨ãè¨­å®ä¸­â¦",
        stillWaiting: "ç¢ºèªãå¾ã£ã¦ãã¾ãâ¦",
        accessibilityCurrent: ({ objective }: { objective: string }) => `ç¾å¨ã®ç®æ¨: ${objective}`,
        errorUnsupportedResponse: "ã»ãã·ã§ã³ RPC ãããµãã¼ãããã¦ããªãå¿ç­ãè¿ããã¾ãã",
        errorUnknown: "ä¸æãªã¨ã©ã¼",
        errorCannotResume: "ãã¤ãã£ãç®æ¨ã®æ´æ°ã®ããã«ã»ãã·ã§ã³ãåéã§ãã¾ãã",
      },
    },
    rightPanel: {
      tabs: {
        git: "Git",
      },
    },
    toolCalls: "ãã¼ã«å¼ã³åºã",
    toolCallsCollapsedPreviewMore: ({ count }: { count: number }) => `+${count} ä»¶â¦`,
    agentContinuation: {
      currentAgentAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ããã®ã»ãã·ã§ã³ãå®è¡ä¸­ã§ãã`,
      currentAgentLastUsedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ããã®ã»ãã·ã§ã³ã§æå¾ã«ä½¿ç¨ããã¾ããã`,
      currentAgentLastReportedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ããã®ã»ãã·ã§ã³ã§æå¾ã«å ±åããã¾ããã`,
      armedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}ãæ¬¡ã®ã¡ãã»ã¼ã¸ç¨ã«é¸ææ¸ã¿ã§ãã`,
      detailTitle: ({ agent }: { agent: string }) => `${agent} ã§ç¶ãã`,
      sendLabel: ({ agent }: { agent: string }) => `${agent} ã§ç¶ãã`,
      detailDescription: 'æè¿ã®ä¼è©±ã¯ãã­ã¹ãã¨ãã¦å¼ãç¶ããã¾ããç»åããã¡ã¤ã«ã¯å¼ãç¶ããã¾ãããæ¬¡ã®ã¡ãã»ã¼ã¸ãéãã¾ã§ä½ãéä¿¡ããã¾ããã',
      detailDescriptionEmpty: 'å¼ãç¶ãä¼è©±ã¯ã¾ã ããã¾ãããæ¬¡ã®ã¡ãã»ã¼ã¸ãéãã¾ã§ä½ãéä¿¡ããã¾ããã',
      announcement: ({ agent }: { agent: string }) => `æ¬¡ã®ã¡ãã»ã¼ã¸ç¨ã« ${agent} ãé¸æãã¾ãããã¾ã ä½ãéä¿¡ããã¦ãã¾ããã`,
      dividerTitle: ({ from: from_, to }: { from: string; to: string }) => `ãã®ã»ãã·ã§ã³ã¯ ${from_} ãã ${to} ã«å¼ãç¶ããã¾ãã`,
      handedOver: {
          open: "ããã§å¼ãç¶ãããã³ã³ãã­ã¹ããè¡¨ç¤º",
          title: "å¼ãç¶ãããã³ã³ãã­ã¹ã",
          reconstructed: "å½æä¿å­ãããã®ã§ã¯ãªãããã®ã»ãã·ã§ã³ã®ãã©ã³ã¹ã¯ãªããããä»ãã®å ´ã§åæ§ç¯ãã¦ãã¾ããå®éã«éä¿¡ãããåå®¹ã¨ç°ãªãå ´åãããã¾ããåã®ã¨ã¼ã¸ã§ã³ããè¿½è·¡ãã¦ããä½æ¥­ã¨ãã®ã­ã°ã¯åæ§ç¯ã§ããªããããããã«ã¯å«ã¾ãã¦ãã¾ããã",
          loading: "åæ§ç¯ä¸­â¦",
          empty: "å¼ãç¶ãããåå®¹ã¯ããã¾ãããåçã§ããä»¥åã®ä¼è©±ãããã¾ããã§ããã",
          unavailableOperation: "ãããåæ§ç¯ããã«ã¯ããã®ãã·ã³ã® CLI ãæ´æ°ãããæ¥ç¶ãç´ãã¦ãã ããã",
          notRebuildable: "ããã§ã¯ã³ã³ãã­ã¹ããå¼ãç¶ããã¾ãããããã®ã»ãã·ã§ã³ã®ãã©ã³ã¹ã¯ãªããã«ã¯ããæ®ã£ã¦ããªããããåæ§ç¯ã§ãã¾ããã",
          unavailableSource: "Happier ã¯ãã®ã»ãã·ã§ã³ã®ãã©ã³ã¹ã¯ãªãããèª­ã¿åããªãã£ãããããããåæ§ç¯ã§ãã¾ããã",
          unreachable: "Happier ã¯ãã®ã»ãã·ã§ã³ããã¹ããã¦ãããã·ã³ã«æ¥ç¶ã§ãã¾ããã§ããã",
          retryAction: "åè©¦è¡",
          jumpAction: "å«ã¾ãã¦ããæå¾ã®ã¡ãã»ã¼ã¸ã¸ç§»å",
      },
      checking: "å©ç¨å¯å¦ãç¢ºèªãã¦ãã¾ãâ¦",
      unavailable: {
        unsupportedSession: ({ agent }: { agent: string }) => `ãã®ã»ãã·ã§ã³ã ${agent} ã§ç¶ãããã¨ã¯ã§ãã¾ããã`,
        updateCli: "ã¨ã¼ã¸ã§ã³ããåãæ¿ããã«ã¯ããã®ãã·ã³ã® CLI ãæ´æ°ãã¦ãã ããã",
        updateOrReconnect: "ã¨ã¼ã¸ã§ã³ããåãæ¿ããã«ã¯ CLI ãæ´æ°ãããåæ¥ç¶ãã¦ãã ããã",
        targetNotProven: ({ agent }: { agent: string }) => `${agent} ã¸ã®åãæ¿ãã¯ã¾ã å©ç¨ã§ãã¾ããã`,
        targetUnavailable: ({ agent }: { agent: string }) => `${agent} ã¯ãã®ãã·ã³ã§ã¯å©ç¨ã§ãã¾ããã`,
      },
      transition: {
        rejected: {
          unsupportedOperation: 'ãã®ã»ãã·ã§ã³ã§ã¯ã¨ã¼ã¸ã§ã³ãã®åãæ¿ãã«å¯¾å¿ãã¦ãã¾ãããä½ãéä¿¡ããã¦ãã¾ããã',
          forbidden: 'ãã®ã»ãã·ã§ã³ã®ã¨ã¼ã¸ã§ã³ããåãæ¿ããæ¨©éãããã¾ãããä½ãéä¿¡ããã¦ãã¾ããã',
          sameTarget: ({ agent }: { agent: string }) => `ãã®ã»ãã·ã§ã³ã¯ãã§ã« ${agent} ã§å®è¡ä¸­ã§ããä½ãéä¿¡ããã¦ãã¾ããã`,
          staleSelection: 'é¸æä¸­ã«ã»ãã·ã§ã³ãå¤ããã¾ãããä½ãéä¿¡ããã¦ãã¾ãããããä¸åº¦ãè©¦ããã ããã',
          targetUnavailable: ({ agent }: { agent: string }) => `${agent} ã¯ãã®ãã·ã³ã§ã¯å©ç¨ã§ãã¾ãããä½ãéä¿¡ããã¦ãã¾ããã`,
          sourceNotIdle: ({ agent }: { agent: string }) => `${agent} ã¯ã¾ã ä½æ¥­ä¸­ã§ããä½ãéä¿¡ããã¦ãã¾ãããå®äºãã¦ããããä¸åº¦ãè©¦ããã ããã`,
          sourceStopFailed: ({ agent }: { agent: string }) => `${agent} ãåæ­¢ã§ããªãã£ããããä½ãå¤ãã£ã¦ãã¾ãããä½ãéä¿¡ããã¦ãã¾ããã`,
        },
        conflictingDestination: ({ agent }: { agent: string }) => `ä½ãéä¿¡ããã¦ãã¾ããããã®ã¡ãã»ã¼ã¸ã«ã¯å¥ã®å®åããã§ã«ãããããåæã«ãã®ã»ãã·ã§ã³ã ${agent} ã«åãæ¿ãããã¨ã¯ã§ãã¾ãããã©ã¡ãããè§£é¤ãã¦ãããããä¸åº¦éä¿¡ãã¦ãã ããã`,
        sourceStopped: ({ source, agent }: { source: string; agent: string }) => `${source} ã¯åæ­¢ãã¾ãããã${agent} ã¸ã®åãæ¿ãã¯å®äºãã¾ããã§ãããã¡ãã»ã¼ã¸ã¯éä¿¡ããã¦ãã¾ããã`,
        switched: ({ agent }: { agent: string }) => `ãã®ã»ãã·ã§ã³ã¯ ${agent} ã«ãªãã¾ããããã¡ãã»ã¼ã¸ã¯éä¿¡ããã¦ãã¾ãããããä¸åº¦éä¿¡ãã¦ãã ããã`,
        /** Compact status for the collapsed composer banner badge. */
        badgeLabel: 'ã¨ã¼ã¸ã§ã³ãã®åãæ¿ã',
        /** Delegates to the Sessionâs existing resume owner; never a second start path. */
        resumeAction: 'ã»ãã·ã§ã³ãåé',
        unknown: 'Happier ã¯çµæãç¢ºèªã§ãã¾ããã§ãããããä¸åº¦éä¿¡ããåã«ãã®ã»ãã·ã§ã³ãç¢ºèªãã¦ãã ããã',
      },
    },
    sourceContext: {
        chipLabel: ({ session }: { session: string }) => `${session} ãã`,
        unknownSession: "å¥ã®ã»ãã·ã§ã³",
        detailTitle: "å¥ã®ã»ãã·ã§ã³ããã®ç¶ç¶",
        detailBodyLatest: ({ session }: { session: string }) => `${session} ã®ä¼è©±ãããã®æ°ããã»ãã·ã§ã³ã®ã³ã³ãã­ã¹ãã¨ãã¦å¼ãç¶ããã¾ãã`,
        detailBodyAtMessage: ({ session }: { session: string }) => `${session} ã®ä¼è©±ããé¸ãã ã¡ãã»ã¼ã¸ã¾ã§ããã®æ°ããã»ãã·ã§ã³ã®ã³ã³ãã­ã¹ãã¨ãã¦å¼ãç¶ããã¾ãã`,
        carriedOver: "ä¼è©±ãå¼ãç¶ããã¾ã",
        removeAction: "åé¤",
        removeA11y: "åã®ä¼è©±ãåé¤",
        keepAction: "ãã®ã¾ã¾ã«ãã",
        serverMismatch: "ãã®ä¼è©±ã¯å¥ã® Happier ãµã¼ãã¼ã«ããã¾ãããã®ãµã¼ãã¼ã«åãæ¿ããããåã®ä¼è©±ãåé¤ãã¦æ°è¦ã«éå§ãã¦ãã ããã",
    },
    forking: {
      dividerTitle: "ä»¥åã®ã³ã³ãã­ã¹ãããåå²ãã¾ãã",
      dividerTitleWithParent: ({ parent }: { parent: string }) => `${parent} ããåå²ãã¾ãã`,
      dividerSubtitle: "ä»¥åã®ã³ã³ãã­ã¹ãï¼èª­ã¿åãå°ç¨ï¼",
      openParent: "éã",
      openParentA11y: "è¦ªã»ãã·ã§ã³ãéã",
      forkFromMessageA11y: "ãã®ã¡ãã»ã¼ã¸ããåå²",
      strategy: {
          title: "ãã®ã»ãã·ã§ã³ãåå²",
          subtitleLatest: "ãã®ä¼è©±ã®ç¾å¨å°ç¹ããåå²ãã¾ãã",
          subtitleFromMessage: "ä¼è©±ã®ãã®å°ç¹ããåå²ãã¾ãã",
          recommended: "ãããã",
          native: {
              title: "ãã¤ãã£ãåå²",
              subtitle: "ã¨ã¼ã¸ã§ã³ãèªèº«ã®ä¼è©±ãåå²ãã¾ããåã®ç¶æã«æãè¿ãæ¹æ³ã§ãã",
          },
          replay: {
              title: "Replay åå²",
              subtitle: "Happier ãããã¾ã§ã®ä¼è©±ãåçããæ°ããã»ãã·ã§ã³ã®ã³ã³ãã­ã¹ãã«ãã¾ãã",
          },
          configure: {
              title: "æ°ããã»ãã·ã§ã³ãè¨­å®",
              subtitle: "å¥ã®ã¨ã¼ã¸ã§ã³ããã¢ãã«ããã·ã³ããã©ã«ãã¼ãé¸ã³ããã®ä¼è©±ãå¼ãç¶ãã¾ãã",
          },
          unavailable: {
              nativeAgent: "ãã®ã¨ã¼ã¸ã§ã³ãã¯èªåã®ä¼è©±ãåå²ã§ãã¾ããã",
              nativeFromMessage: "ãã®ã¨ã¼ã¸ã§ã³ãã¯ä¼è©±å¨ä½ãåå²ã§ãã¾ãããéä¸­ã®ã¡ãã»ã¼ã¸ããã¯åå²ã§ãã¾ããã",
              replayOff: "Replay ã¯è¨­å®ã§ãªãã«ãªã£ã¦ãã¾ãã",
              replaySettingsAction: "Replay ã®è¨­å®",
          },
          progress: {
              creatingNative: "ãã¤ãã£ãåå²ãä½æä¸­â¦",
              creatingReplay: "Replay åå²ãä½æä¸­â¦",
              opening: "åå²ãéãã¦ãã¾ãâ¦",
              stalledTitle: "åå²ã¯ä½æããã¾ãã",
              stalledBody: "ã¾ã ããã«è¡¨ç¤ºããã¦ãã¾ãããããä¸åº¦éãã¦ã¿ã¦ãã ããã",
              openAction: "åå²ãéã",
          },
          unknown: {
              title: "Happier ã¯åå²ãç¢ºèªã§ãã¾ããã§ãã",
              body: "ãªã¯ã¨ã¹ãã¯éä¿¡æ¸ã¿ãªã®ã§ãåå²ããã§ã«å­å¨ããå¯è½æ§ãããã¾ããããä¸åº¦åå²ããã«ç¢ºèªãã¦ãã ãããäºåº¦ç®ã®è©¦è¡ã¯éè¤ãä½ãããããããã¾ãã",
              checkAction: "åå²ãç¢ºèª",
              checking: "åå²ãæ¢ãã¦ãã¾ãâ¦",
              noneFound: "ä¸è´ããåå²ã¯ã¾ã ããã¾ãããèµ·åä¸­ã®å¯è½æ§ããããããããä¸åº¦ç¢ºèªã§ãã¾ãã",
              ambiguous: "ä¸è´ããåå²ãè¤æ°è¦ã¤ããã¾ãããã»ãã·ã§ã³ä¸è¦§ãéãã¦æ­£ãããã®ãé¸ãã§ãã ããã",
          },
          failure: {
              updateRequired: "ãã®ã»ãã·ã§ã³ãåå²ããã«ã¯ããã®ãã·ã³ã® CLI ãæ´æ°ãããåæ¥ç¶ãã¦ãã ããã",
              generic: "Happier ã¯åå²ãä½æã§ãã¾ããã§ããã",
          },
      },
	    },
	    transcriptGap: {
	      earlierMessages: "åã®ã¡ãã»ã¼ã¸",
	      laterMessages: "å¾ã®ã¡ãã»ã¼ã¸",
	    },
	    rollback: {
	      latestTurnA11y: 'ææ°ã®ã¿ã¼ã³ãã­ã¼ã«ããã¯',
	      beforeUserMessageA11y: 'ãã®ã¡ãã»ã¼ã¸ã®åã¾ã§ã­ã¼ã«ããã¯',
	    },
	    resuming: "åéä¸­...",
	    resumeFailed: "ã»ãã·ã§ã³ã®åéã«å¤±æãã¾ãã",
        pendingActivation: {
            waiting_offline: { title: 'ãã®ãã·ã³ç¨ã«ã¡ãã»ã¼ã¸ãã­ã¥ã¼ã¸ä¿å­ãã¾ãã', body: 'ãã®ãã·ã³ã¨ãã¼ã¢ã³ããªã³ã©ã¤ã³ã«æ»ãã¨å¦çããã¾ãã' },
            waiting: { title: 'åéãå¾ã£ã¦ãã¾ã', body: 'ãã¼ã¢ã³ããã®ã»ãã·ã§ã³ãåéããéãã¡ãã»ã¼ã¸ã¯å®å¨ã«ã­ã¥ã¼ã¸ä¿å­ããã¦ãã¾ãã' },
            failed: { title: 'ã»ãã·ã§ã³ãåéã§ãã¾ããã§ãã', body: 'ã¡ãã»ã¼ã¸ã¯å¼ãç¶ãå®å¨ã«ã­ã¥ã¼ã¸ä¿å­ããã¦ãã¾ããæºåãã§ãããåè©¦è¡ãã¦ãã ããã' },
            queued: { title: 'ã¡ãã»ã¼ã¸ãã­ã¥ã¼ã¸ä¿å­ãã¾ãã', body: 'ãã®éã¢ã¯ãã£ããªã»ãã·ã§ã³ã«ã¯ã­ã¥ã¼åã®ã¡ãã»ã¼ã¸ãããã¾ããæºåãã§ãããåéãã¦ãã ããã' },
            queued_offline: { title: 'æååéå¾ã¡ã®ã¡ãã»ã¼ã¸', body: 'ãã®ã»ãã·ã§ã³ãåéããã¾ã§ã­ã¥ã¼ã«æ®ãã¾ãã' },
            actions: { retry: 'åè©¦è¡', resume: 'åé', process_when_online: 'ãªã³ã©ã¤ã³æã«å¦ç', keepQueued: 'ã­ã¥ã¼ã«æ®ã', autoResumeOptions: 'èªååéãªãã·ã§ã³' },
        },
        composerBanners: {
            showBannerAction: 'ããã¼ãè¡¨ç¤º',
            hideBannerAction: 'ããã¼ãéè¡¨ç¤º',
	    },
	    runnerRestartBackgroundWork: {
	        title: 'ããã¯ã°ã©ã¦ã³ãã§å¦çãå®è¡ä¸­ã§ã',
	        body: ({ count }: { count: number }) => `ããã¯ã°ã©ã¦ã³ãã®å¦çã${count}ä»¶å®è¡ä¸­ã§ããåèµ·åããã¨åæ­¢ãã¾ãã`,
	        confirmAction: 'åæ­¢ãã¦åèµ·å',
	    },
	    staleRunner: {
	      title: "ã»ãã·ã§ã³ã¯å¤ã CLI ã§å®è¡ä¸­ã§ã",
	      body: "æ´æ°ããã daemon CLI ã§ç¶è¡ããã«ã¯ããã®ã»ãã·ã§ã³ã©ã³ãã¼ãåèµ·åãã¾ããHappier ã®ã»ãã·ã§ã³ã¯å¤ããã¾ããã",
	      busyBody: "ã»ãã·ã§ã³ã©ã³ãã¼ã¯å¦çä¸­ã§ããç¾å¨ã®ã¢ã¯ãã£ããã£ãçµãã£ã¦ããåè©¦è¡ãã¦ãã ããã",
	      failureBody: "Happier ã¯ãã®ã»ãã·ã§ã³ã©ã³ãã¼ãåèµ·åã§ãã¾ããã§ãããã»ãã·ã§ã³ã®æ´æ°å¾ã«åè©¦è¡ãã¦ãã ããã",
	      identityChangedBody: "åèµ·åã®è¦æ±ä¸­ã«ã»ãã·ã§ã³ã©ã³ãã¼ãå¤æ´ããã¾ãããã»ãã·ã§ã³ãæ´æ°ãã¦åè©¦è¡ãã¦ãã ããã",
	      ineligibleBody: "ãã®ã»ãã·ã§ã³ã©ã³ãã¼ã¯è¨ç»çãªåèµ·åã®å¯¾è±¡å¤ã«ãªãã¾ããã",
	      unsupportedBody: "ãã® daemon ã¯ã¾ã ã»ãã·ã§ã³ã©ã³ãã¼åèµ·åæä½ãå¬éãã¦ãã¾ããã",
	      versionUnknownBody: "Happier ã¯ãã®ã©ã³ãã¼ãä½¿ã£ã¦ãã CLI ãã¼ã¸ã§ã³ãã¾ã ç¢ºèªã§ãã¾ããã",
	      restartAction: "ã©ã³ãã¼ãåèµ·å",
	      restartPendingAction: "åèµ·åä¸­...",
	      statusBadge: "å¤ã CLI",
	      showBannerAction: "å¤ã CLI ã®éç¥ãè¡¨ç¤º",
	      hideBannerAction: "å¤ã CLI ã®éç¥ãéè¡¨ç¤º",
	      errorTitle: "ã©ã³ãã¼ã®åèµ·åã¯å©ç¨ã§ãã¾ãã",
	      errorBody: "daemon ã¯ãã®ã»ãã·ã§ã³ã©ã³ãã¼ãåèµ·åã§ãã¾ããã§ãããã»ãã·ã§ã³ã¯å¼ãç¶ãå©ç¨ã§ãã¾ãã",
	    },
	    mcpRestartRequired: {
	        title: "MCP ãµã¼ãã¼ã®å¤æ´ãé©ç¨ããã«ã¯åèµ·åãã¦ãã ãã",
	        body: "MCP ãµã¼ãã¼ã¯ã»ãã·ã§ã³éå§æã«é©ç¨ããã¾ããæ´æ°ããé¸æãä½¿ãã«ã¯ããã®ã©ã³ãã¼ãåèµ·åãã¦ãã ããã",
	        failureBody: "Happier ã¯ãã®ã©ã³ãã¼ãåèµ·åã§ãã¾ããã§ãããMCP ã®é¸æã¯ä¿å­ãããæ¬¡åã®éå§æã«é©ç¨ããã¾ãã",
	        restartAction: "ã»ãã·ã§ã³ãåèµ·å",
	        restartPendingAction: "åèµ·åä¸­â¦",
	        badgeLabel: "MCP ã®å¤æ´",
	        showBannerAction: "MCP åèµ·åã®ãç¥ãããè¡¨ç¤º",
	        hideBannerAction: "MCP åèµ·åã®ãç¥ãããéè¡¨ç¤º",
	        errorTitle: "ã»ãã·ã§ã³ãåèµ·åã§ãã¾ãã",
	        errorBody: "ã©ã³ãã¼ãåèµ·åã§ãã¾ããã§ãããMCP ã®é¸æã¯ä¿å­ãããæ¬¡åã®ã»ãã·ã§ã³éå§æã«é©ç¨ããã¾ãã",
	    },
	    invalidLinkTitle: "ç¡å¹ãªã»ãã·ã§ã³ãªã³ã¯",
	    invalidLinkDescription: "ã»ãã·ã§ã³ãªã³ã¯ãè¦ã¤ãããªããç¡å¹ã§ããURL ãç¢ºèªãã¦ããä¸åº¦ãè©¦ããã ããã",
	    resumeSupportNoteChecking:
	      "æ³¨: Happier ã¯ãã®ãã·ã³ã§ãã­ãã¤ãã¼ã®ã»ãã·ã§ã³ãåéã§ãããç¢ºèªä¸­ã§ãã",
	    resumeSupportNoteUnverified:
	      "æ³¨: Happier ã¯ãã®ãã·ã³ã§ã®åéãµãã¼ããç¢ºèªã§ãã¾ããã§ããã",
    resumeSupportDetails: {
      cliNotDetected: "ãã®ãã·ã³ã§ CLI ãæ¤åºããã¾ããã§ããã",
      capabilityProbeFailed: "æ©è½ã®ç¢ºèªã«å¤±æãã¾ããã",
      acpProbeFailed: "ACP ã®ç¢ºèªã«å¤±æãã¾ããã",
      loadSessionFalse:
        "ã¨ã¼ã¸ã§ã³ãã¯ã»ãã·ã§ã³ã®èª­ã¿è¾¼ã¿ããµãã¼ããã¦ãã¾ããã",
    },
    inactiveResumable: "éã¢ã¯ãã£ãï¼åéå¯è½ï¼",
    inactiveMachineOffline: "éã¢ã¯ãã£ãï¼ãã·ã³ããªãã©ã¤ã³ï¼",
    inactiveNotResumable: "éã¢ã¯ãã£ã",
    inactiveNotResumableNoticeTitle: "ãã®ã»ãã·ã§ã³ã¯åéã§ãã¾ãã",
    inactiveNotResumableNoticeBody: ({ provider }: { provider: string }) =>
      `ãã®ã»ãã·ã§ã³ã¯çµäºãã¦ããã${provider} ãããã§ã³ã³ãã­ã¹ãã®å¾©åããµãã¼ããã¦ããªãããåéã§ãã¾ãããç¶ããã«ã¯æ°ããã»ãã·ã§ã³ãéå§ãã¦ãã ããã`,
    machineOfflineNoticeTitle: "ãã·ã³ããªãã©ã¤ã³ã§ã",
    machineOfflineNoticeBody: ({ machine }: { machine: string }) =>
      `â${machine}â ã¯ãªãã©ã¤ã³ã§ããä»ããã¡ãã»ã¼ã¸ãã­ã¥ã¼ã«è¿½å ã§ãããã·ã³ããªã³ã©ã¤ã³ã«æ»ãã¨ Happier ãç¶è¡ãã¾ãã`,
      machineOfflineCannotResume:
        "ãã·ã³ããªãã©ã¤ã³ã§ãããªã³ã©ã¤ã³ã«æ»ãã¦ãã®ã»ãã·ã§ã³ãåéãã¦ãã ããã",
        openRuns: "ã»ãã·ã§ã³ã®å®è¡ãéã",
        openAutomations: "ã»ãã·ã§ã³ã®èªååãéã",
        openSubagents: ({ count }: { count: number }) => (count > 0 ? `ã¨ã¼ã¸ã§ã³ããéã (${count})` : 'ã¨ã¼ã¸ã§ã³ããéã'),
        openTranscriptNavigation: "ãã©ã³ã¹ã¯ãªããããã²ã¼ã·ã§ã³ãéã",
        participants: {
          to: 'å®å',
          lead: 'ã¡ã¤ã³',
          sendToTitle: 'éä¿¡å',
          broadcast: ({ teamId }: { teamId: string }) => `ãã­ã¼ãã­ã£ã¹ã: ${teamId}`,
          executionRun: ({ runId }: { runId: string }) => `å®è¡ ${runId}`,
          cardTo: ({ label }: { label: string }) => `å®å: ${label}`,
          unsupportedAttachmentsOrReviewComments: 'å®åæå®ã§ã®éä¿¡ã¯ç¾å¨ãæ·»ä»ãã¡ã¤ã«ãã¬ãã¥ã¼ã³ã¡ã³ãã«å¯¾å¿ãã¦ãã¾ããã',
        },
        // Agent-activity row vocabulary. Status is rendered as a translated word, never as a raw
        // enum, so colour is never the only carrier of an abnormal state.
        agentActivity: {
            composer: {
                workflowsWithAgents: ({ workflows, agents }: { workflows: number; agents: number }) =>
                    `ã¯ã¼ã¯ãã­ã¼ ${workflows} ä»¶ãã¨ã¼ã¸ã§ã³ã ${agents} ä»¶`,
                workflowsRunning: ({ count }: { count: number }) => `ã¯ã¼ã¯ãã­ã¼ ${count} ä»¶ãå®è¡ä¸­`,
                subagentsWorking: ({ count }: { count: number }) => `ãµãã¨ã¼ã¸ã§ã³ã ${count} ä»¶ãä½æ¥­ä¸­`,
                backgroundTasksRunning: ({ count }: { count: number }) => `ããã¯ã°ã©ã¦ã³ãã³ãã³ã ${count} ä»¶ãå®è¡ä¸­`,
            },
          untitled: "åç§°æªè¨­å®ã®ã¨ã¼ã¸ã§ã³ã",
          screenTitle: "ã¨ã¼ã¸ã§ã³ã",
          transcriptScreenTitle: "ã¨ã¼ã¸ã§ã³ãã®è¨é²",
          menuTitle: "ã¨ã¼ã¸ã§ã³ãã®æä½",
          row: {
            a11yLabel: ({ title, status }: { title: string; status: string }) => `${title}ã${status}`,
              expand: ({ title }: { title: string }) => `${title} ã®æè¿ã®ã¢ã¯ãã£ããã£ãè¡¨ç¤º`,
              collapse: ({ title }: { title: string }) => `${title} ã®æè¿ã®ã¢ã¯ãã£ããã£ãéè¡¨ç¤º`,
          },
          staleness: {
            quiet: "æè¿ã®æ´æ°ãªã",
            stale: ({ minutes }: { minutes: number }) => `${minutes}åä»¥ä¸æ´æ°ãªã`,
          },
          sessionNotice: {
            stopped: "ãã®ã»ãã·ã§ã³ã¯åæ­¢ãã¾ãããè¡¨ç¤ºä¸­ã®é ç®ã¯ãã§ã«å®è¡ããã¦ããªãå¯è½æ§ãããã¾ãã",
            stoppedAuth: "ãµã¤ã³ã¤ã³ã®æéåãã«ãããã®ã»ãã·ã§ã³ã¯åæ­¢ãã¾ãããè¡¨ç¤ºä¸­ã®é ç®ã¯ãã§ã«å®è¡ããã¦ããªãå¯è½æ§ãããã¾ãã",
            unobserved: "ãã®ã»ãã·ã§ã³ã¯ç£è¦ããã¦ãã¾ãããè¡¨ç¤ºä¸­ã®é ç®ã¯ãã§ã«å®è¡ããã¦ããªãå¯è½æ§ãããã¾ãã",
          },
          backgroundTask: {
              title: "ããã¯ã°ã©ã¦ã³ãã³ãã³ã",
              statusWithDuration: ({ status, duration }: { status: string; duration: string }) => `${status} Â· ${duration}`,
              openCommand: "ãã©ã³ã¹ã¯ãªããã§ã³ãã³ããéã",
          },
          preview: {
              openDetails: 'è©³ç´°ãéã',
              empty: 'ã¾ã è¨é²ãããã¾ãã',
          },
          status: {
            queued: "ã­ã¥ã¼å¾ã¡",
            starting: "èµ·åä¸­",
            running: "å®è¡ä¸­",
            waiting: "æ¿èªå¾ã¡",
            blocked: "ãã­ãã¯ä¸­",
            succeeded: "å®äº",
            failed: "å¤±æ",
            timedOut: "ã¿ã¤ã ã¢ã¦ã",
            cancelled: "ã­ã£ã³ã»ã«æ¸ã¿",
            unknown: "ä¸æ",
          },
          time: {
            staleA11y: ({ duration }: { duration: string }) => `çµé ${duration}ãæè¿ã®æ´æ°ãªã`,
            hoursMinutes: ({ hours, minutes }: { hours: number; minutes: string }) => `${hours}æé${minutes}å`,
            elapsedA11y: ({ duration }: { duration: string }) => `${duration} å®è¡ä¸­`,
            totalA11y: ({ duration }: { duration: string }) => `æè¦æé ${duration}`,
          },
          action: {
            openFull: "å¨ä½ãã¥ã¼ãéã",
            openAdvanced: "è©³ç´°æå ±",
            send: "ã¡ãã»ã¼ã¸ãéä¿¡",
            stop: "åæ­¢",
            delete: "åé¤",
            deleteConfirmTitle: "ãã®ã¨ã¼ã¸ã§ã³ããåé¤ãã¾ããï¼",
            deleteConfirmMessage: ({ title }: { title: string }) => `${title} ããã®ã»ãã·ã§ã³ããåé¤ãã¾ãã`,
            deleteConfirmAction: "åé¤",
            deleteTeam: "ãã¼ã ãåé¤",
            deleteTeamConfirmTitle: "ãã®ãã¼ã ãåé¤ãã¾ããï¼",
            deleteTeamConfirmMessage: "ãã®ãã¼ã ã®ã¡ã³ãã¼ã¯ãã¹ã¦åæ­¢ãã¾ãããã®æä½ã¯åãæ¶ãã¾ããã",
            deleteTeamConfirmAction: "ãã¼ã ãåé¤",
          },
          section: {
            working: "å®è¡ä¸­",
            finished: "å®äº",
          },
          list: {
            showAllFinished: ({ count }: { count: number }) => `ãã¹ã¦è¡¨ç¤ºï¼${count}ï¼`,
          },
          empty: {
            firstUseTitle: "ã¨ã¼ã¸ã§ã³ãã¯ããã«è¡¨ç¤ºããã¾ã",
            firstUseSubtitle: "èµ·åããã¨ãä½ããã¦ããããã©ããããããã£ã¦ãããããã¤å¯¾å¿ãå¿è¦ããè¿½ãã¾ãã",
          },
        },
        subagents: {
          messages: {
            teamLabel: ({ teamId }: { teamId: string }) => `Team: ${teamId}`,
            memberLabel: ({ memberLabel, teamId }: { memberLabel: string; teamId: string }) =>
              `${memberLabel} Â· ${teamId}`,
            launch: {
              createTeamTitle: "ãã¼ã ãä½æ",
              createMemberTitle: "ãã¼ã ã¡ã¤ããèµ·å",
            },
            command: {
              deleteTeamTitle: "ãã¼ã ãåé¤",
              deleteMemberTitle: "ãã¼ã ã¡ã¤ããåæ­¢",
            },
          },
                    panel: {
            title: "ã¨ã¼ã¸ã§ã³ã",
            active: "ç¨¼åä¸­",
            recent: "æè¿",
            emptyActive: "ç¨¼åä¸­ã®ã¨ã¼ã¸ã§ã³ãã¯ããã¾ããã",
            emptyRecent: "æè¿ã®ã¨ã¼ã¸ã§ã³ãã¯ã¾ã ããã¾ããã",
            tabWithRunningCount: ({ count }: { count: number }) => `ã¨ã¼ã¸ã§ã³ãã${count} ä»¶ç¨¼åä¸­`,
            openFull: "å¨ç»é¢è¡¨ç¤ºãéã",
            openAdvancedRun: "ã©ã³ã®è©³ç´°",
            send: "ã¡ãã»ã¼ã¸ãéä¿¡",
            delete: "åé¤",
            launchSectionTitle: "èµ·å",
            launchSectionSubtitle: "ãã®ã»ãã·ã§ã³ããæ°ããã¨ã¼ã¸ã§ã³ãã¨å®è¡ã©ã³ãéå§ãã¾ãã",
            sectionCount: ({ count }: { count: number }) => `${count}`,
            groupCount: ({ count }: { count: number }) => `${count} ã¨ã¼ã¸ã§ã³ã`,
            launchExecutionRunsTitle: "å®è¡ã©ã³ãéå§",
            launchExecutionRunsSubtitle: "ã¬ãã¥ã¼ã»è¨ç»ã»å§ä»»ã®ããªã»ããã§å®è¡ã©ã³ãã£ã¼ãéãã¾ãã",
            launchExecutionRunsAdvanced: "è©³ç´°â¦",
            launchClaudeTeamsTitle: "Claude ãã¼ã ãèµ·å",
            launchClaudeTeamsSubtitle: "æ§é åããã Claude ãã¼ã ã³ãã³ãã§ãã¼ã ãä½æãããããã¼ã ã¡ã¤ããèµ·åãã¾ãã",
            teamIdLabel: "ãã¼ã  ID",
            teamIdPlaceholder: "ãã¼ã -id",
            teamDescriptionPlaceholder: "ãã®ãã¼ã ã®æå½ã¯ä½ã§ããï¼",
            launchClaudeTeamA11y: "Claude ãã¼ã ãä½æ",
            launchClaudeTeamAction: "ãã¼ã ãä½æ",
            teammateTeamIdLabel: "ãã¼ã ã¡ã¤ãã®ãã¼ã ",
            teammateLabelPlaceholder: "ãã¼ã ã¡ã¤ãã®ã©ãã«",
            teammateInstructionsPlaceholder: "ãã®ãã¼ã ã¡ã¤ãã¯ä½ãããã¹ãã§ããï¼",
            launchTeammateA11y: "ãã¼ã ã¡ã¤ããèµ·å",
            launchTeammateAction: "ãã¼ã ã¡ã¤ããèµ·å",
            typeFact: ({ value }: { value: string }) => `ç¨®é¡: ${value}`,
            nativeTypeFact: ({ value }: { value: string }) => `ãã¤ãã£ãã¿ã¤ã: ${value}`,
            modelFact: ({ value }: { value: string }) => `ã¢ãã«: ${value}`,
            agentIdFact: ({ value }: { value: string }) => `ã¨ã¼ã¸ã§ã³ãID: ${value}`,
            durationFact: ({ value }: { value: string }) => `æè¦æé: ${value}`,
            providerFact: ({ value }: { value: string }) => `ãã­ãã¤ãã¼: ${value}`,
            backendFact: ({ value }: { value: string }) => `ããã¯ã¨ã³ã: ${value}`,
            intentFact: ({ value }: { value: string }) => `ã¤ã³ãã³ã: ${value}`,
            errors: {
              teamIdRequired: "åã«ãã¼ã  ID ãå¥åãã¦ãã ããã",
              memberTeamIdRequired: "åã«ãã¼ã ã¡ã¤ãã®ãã¼ã  ID ãå¥åãã¦ãã ããã",
              memberLabelRequired: "åã«ãã¼ã ã¡ã¤ãã®ã©ãã«ãå¥åãã¦ãã ããã",
              memberInstructionsRequired: "åã«ãã¼ã ã¡ã¤ãã¸ã®æç¤ºãå¥åãã¦ãã ããã",
            },
          },
          details: {
            unavailable: "ãã®ã¨ã¼ã¸ã§ã³ãã®æå­èµ·ããã¯ããå©ç¨ã§ãã¾ããã",
          },
          kind: {
            execution_run: "å®è¡",
            agent_team_member: "ãã¼ã ã¨ã¼ã¸ã§ã³ã",
            subagent_sidechain: "ãµãã¨ã¼ã¸ã§ã³ã",
          },
          intent: {
            review: "ã¬ãã¥ã¼",
            plan: "è¨ç»",
            delegate: "å§ä»»",
          },
        },
        actionMenu: {
          openA11y: "ã»ãã·ã§ã³ã®æä½ãéã",
        },
      detailsPanel: {
        emptyHint: "å³å´ããã«ãããã¡ã¤ã«ã¾ãã¯å·®åãéãã¦ãã ããã",
        unsupportedTab: "æªå¯¾å¿ã®è©³ç´°ã¿ãã§ãã",
        transcriptFromOtherSession: "ãã®ãã©ã³ã¹ã¯ãªããã¯å¥ã®ã»ãã·ã§ã³ã®ãã®ã§ãã",
        closeA11y: "è©³ç´°ãéãã",
          openRightSidebarA11y: "å³ãµã¤ããã¼ãéã",
          closeRightSidebarA11y: "å³ãµã¤ããã¼ãéãã",
          openTabA11y: ({ title }: { title: string }) => `${title} ãéã`,
          pinTabA11y: "ã¿ããåºå®",
          unpinTabA11y: "ã¿ãã®åºå®ãè§£é¤",
          pinnedTabA11y: "åºå®ãããã¿ã",
          closeTabA11y: "ã¿ããéãã",
          enterFocusModeA11y: "ãã¤ã³éä¸­ã¢ã¼ãã«å¥ã",
          exitFocusModeA11y: "ãã¤ã³éä¸­ã¢ã¼ããçµäº",
      },
  
      actionsDraft: {
        noInputHints: "ãã®ã¢ã¯ã·ã§ã³ã«ã¯å¥åãã³ããããã¾ããã",
        validation: {
          requiredField: ({ field }: { field: string }) =>
            `${field} ã¯å¿é ã§ãã`,
        },
      },

    planOutput: {
      title: "ãã©ã³",
      recommendedBackend: "æ¨å¥¨ããã¯ã¨ã³ã",
      risks: "ãªã¹ã¯",
      milestones: "ãã¤ã«ã¹ãã¼ã³",
      adoptPlan: "ãã©ã³ãæ¡ç¨",
      sending: "éä¿¡ä¸­â¦",
      failedToAdopt: "ãã©ã³ã®æ¡ç¨ã«å¤±æãã¾ãã",
      a11y: {
        adoptPlan: "ãã©ã³ãæ¡ç¨",
      },
    },

    reviewFindings: {
      title: ({ count }: { count: number }) => `ã¬ãã¥ã¼çµæï¼${count}ä»¶ï¼`,
      questionsTitle: "ã¬ãã¥ã¢ã¼ããã®è³ªå",
      assumptionsTitle: "åæ",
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
        untriaged: "æªæ±ºå®",
        accept: "ä¿®æ­£ãå®è£",
        reject: "ç¡è¦",
        defer: "å¾ã§æ±ºãã",
        needsRefinement: "èª¬æãæ±ãã",
      },
      refinementPlaceholder: "ä½ãç¢ºèªãããã§ããï¼",
      actions: {
        applyTriage: "ã¬ãã¥ã¼å¯¾å¿ãé©ç¨",
        applying: "é©ç¨ä¸­â¦",
        askReviewer: "ã¬ãã¥ã¢ã¼ã«è³ªå",
        answerQuestion: "ã¬ãã¥ã¢ã¼ã«åç­",
        applyAcceptedFindings: "é¸æããä¿®æ­£ãå®è£",
        sendFollowUp: "ãã©ã­ã¼ã¢ãããéä¿¡",
        sending: "éä¿¡ä¸­â¦",
      },
      errors: {
        applyTriageFailed: "ã¬ãã¥ã¼å¯¾å¿ãé©ç¨ã§ãã¾ããã§ããã",
        followUpFailed: "ã¬ãã¥ã¼ã®ãã©ã­ã¼ã¢ãããéä¿¡ã§ãã¾ããã§ããã",
        applyAcceptedFailed: "é¸æããä¿®æ­£ãéä¿¡ã§ãã¾ããã§ããã",
      },
    },

      pendingMessages: {
        title: "ä¿çä¸­ã¡ãã»ã¼ã¸",
        indicator: ({ count }: { count: number }) => `ä¿çä¸­ (${count})`,
        badgeLabel: ({ count }: { count: number }) =>
          count > 0 ? `ä¿çä¸­ (+${count})` : "ä¿çä¸­",
        deliveryStatus: {
          blocked: "ãã­ãã¯ä¸­",
          deliveryUncertain: 'éä¿¡ç¶æãä¸æã§ã',
          delivering: "éä¿¡ä¸­",
          queuedInClaude: "Claude ã§ã­ã¥ã¼å¾ã¡",
          queued: 'ã­ã¥ã¼æ¸ã¿',
          sending: 'éä¿¡ä¸­â¦',
          sendFailed: 'æªéä¿¡',
          waitingForTurn: 'å¾æ©ä¸­',
        },
        deliveryBlockedReasons: {
          terminalComposerDraft: "ã¿ã¼ããã«ã®ä¸æ¸ããéä¿¡ããã­ãã¯ãã¦ãã¾ã",
          runtimeConfigBlocked: "ã©ã³ã¿ã¤ã è¨­å®ãéä¿¡ããã­ãã¯ãã¦ãã¾ã",
          unsupportedAction: "ãã®ã¡ãã»ã¼ã¸ã¯ãµãã¼ãããã¦ããªãéä¿¡ã¢ã¯ã·ã§ã³ãä½¿ç¨ãã¦ãã¾ã",
          providerUnavailableBeforeAcceptance: "ãã­ãã¤ãã¼ã¯ä¸æçã«å©ç¨ã§ãã¾ãã",
          ambiguousTerminalDelivery: "éä¿¡ç¶æãããã¾ãã§ã",
          terminalHostUnreachable: "ã¿ã¼ããã«ãã¹ãã«å°éã§ãã¾ãã",
          runtimeDisposedBeforeDelivery: "éä¿¡åã«ã©ã³ã¿ã¤ã ãçµäºãã¾ãã",
          invalidPromptText: "ã¡ãã»ã¼ã¸æ¬æãéä¿¡ã§ãã¾ãã",
          manualUserHandled: "å¦çæ¸ã¿ã«ãã¾ãã",
          attemptExpiredBeforeWrite: "æ¸ãè¾¼ã¿åã«éä¿¡è©¦è¡ãæéåãã«ãªãã¾ãã",
          providerRejectedBeforeAcceptance: "ãã­ãã¤ãã¼ãã¡ãã»ã¼ã¸ãæå¦ãã¾ãã",
          steeringUnavailable: "ã¢ã¯ãã£ããªã¿ã¼ã³ãæ¹åä»ãã§ãã¾ãã",
          payloadTooLarge: "ã¡ãã»ã¼ã¸ãå¤§ãããã¾ã",
          unknown: "éä¿¡ç¶æã®ç¢ºèªãå¿è¦ã§ã",
        },
	        empty: "ä¿çä¸­ã®ã¡ãã»ã¼ã¸ã¯ããã¾ããã",
	        decryptFailed: "ãã®ä¿çã¡ãã»ã¼ã¸ãå¾©å·ã§ãã¾ããã§ããã",
	        sendFailedNotice: 'ã¡ãã»ã¼ã¸ãéä¿¡ã§ãã¾ããã§ãããæ¥ç¶ãç¢ºèªãã¦åè©¦è¡ãã¦ãã ããã',
	        waitingForTurnNotice: ({ minutes }: { minutes: number }) =>
	            minutes > 0
	                ? `ç¾å¨ã®ã¿ã¹ã¯ã®å®äºãå¾ã£ã¦ãã¾ã Â· å®è¡æé ${minutes} å`
	                : 'ç¾å¨ã®ã¿ã¹ã¯ã®å®äºãå¾ã£ã¦ãã¾ã',
	        waitingForPredecessorNotice: 'åã®ä¿çä¸­ã¡ãã»ã¼ã¸ãå¾ã£ã¦ãã¾ã',
	        waitingForRuntimeActivityNotice: 'ã©ã³ã¿ã¤ã ã®å¦çå®äºãå¾ã£ã¦ãã¾ã',
	        runtimeActivityUnknownNotice: 'ã©ã³ã¿ã¤ã ã®ã¢ã¯ãã£ããã£ç¶æãå¾ã£ã¦ãã¾ã',
	        waitingForRuntimeNotice: 'ã©ã³ã¿ã¤ã ã®åæ¥ç¶ãå¾ã£ã¦ãã¾ã',
	        steerUnavailableWaitingForTurnNotice: 'ä»ã¯ãã®ã¿ã¼ã³ã«æ¿å¥ã§ãã¾ãã Â· çµäºå¾ã«éä¿¡ããã¾ã',
	        nonSteerableNotice: "ãã®ã¢ã¼ãå¤æ´å¾ãç¾å¨ã®ã¿ã¼ã³ã«ã¯æ¿å¥ã§ãã¾ãããæ¬¡ã«å®è¡ããã¾ããããã«å¦çããã«ã¯ãä»ããéä¿¡ããä½¿ã£ã¦ä¸­æ­ãã¦ãã ããã",
	        steerBlockedTerminalDraftNotice: 'å¾æ©ä¸­: ã¿ã¼ããã«ã®å¥åæ¬ã«æªéä¿¡ã®ä¸æ¸ããããéä¿¡ã§ãã¾ãããã¿ã¼ããã«ã§æ¶å»ããããã¿ã¼ã³ãä¸­æ­ãã¦ãã ããã',
	        clearTerminalComposer: {
	          action: "å¥åæ¬ãæ¶å»",
	          confirmTitle: "ã¿ã¼ããã«ã®å¥åæ¬ãæ¶å»ãã¾ããï¼",
	          confirmBody: "ã¿ã¼ããã«ã«å¥åä¸­ã®æªéä¿¡ãã­ã¹ããç ´æ£ãã¾ãããã®å¾ãã­ã¥ã¼åã®ã¡ãã»ã¼ã¸ãç¶è¡ã§ãã¾ãã",
	          confirmButton: "å¥åæ¬ãæ¶å»",
	        },
	        actions: {
          up: "ä¸ã¸",
          down: "ä¸ã¸",
          edit: "ç·¨é",
            viewMore: "ãã£ã¨è¦ã",
            viewLess: "æãããã",
          steerNow: "ä»ããæ¿å¥",
          sendNow: "ä»ããéä¿¡",
          sendToAgentNow: "ä»ããã¨ã¼ã¸ã§ã³ãã«éä¿¡",
          sendNowInterrupt: "ä»ããéä¿¡ï¼ä¸­æ­ï¼",
          interruptAndRunNow: "ä¸­æ­ãã¦ä»ããå®è¡",
          continueWaiting: "ãã®ã¾ã¾å¾ã¤",
          dismiss: "ç ´æ£",
          sendAsNew: "æ°è¦ã¨ãã¦éä¿¡",
          retryDelivery: "åè©¦è¡",
          retrySend: 'éä¿¡ãåè©¦è¡',
          markHandled: "å¦çæ¸ã¿ã«ãã",
          requeue: "ã­ã¥ã¼ã«æ»ã",
        },
        editPrompt: {
          title: "ä¿çä¸­ã¡ãã»ã¼ã¸ãç·¨é",
        },
        removeConfirm: {
          title: "ä¿çä¸­ã¡ãã»ã¼ã¸ãåé¤ãã¾ããï¼",
          body: "ä¿çä¸­ã¡ãã»ã¼ã¸ãåé¤ãã¾ãã",
        },
        discardConfirm: {
          title: "ä¿çä¸­ã¡ãã»ã¼ã¸ãç ´æ£ãã¾ããï¼",
          body: "ç ´æ£æ¸ã¿ã®ã³ãã¼ãæ®ããHappier ããã®ä¿çä¸­ã¡ãã»ã¼ã¸ãéä¿¡ããªãããã«ãã¾ãã",
        },
        markHandledConfirm: {
          title: "ä¿çä¸­ã¡ãã»ã¼ã¸ãå¦çæ¸ã¿ã«ãã¾ããï¼",
          body: "ãã­ãã¤ãã¼ããã§ã«å¦çããå ´åãã¾ãã¯ Happier ã«éä¿¡ãããå¿è¦ããªããªã£ãå ´åã«ã®ã¿ä½¿ç¨ãã¦ãã ããã",
        },
        dismissDeliveryConfirm: {
          title: "ä¸ç¢ºããªéä¿¡ãç ´æ£ãã¾ããï¼",
          body: "åã®ã¡ãã»ã¼ã¸ãåéããã«ã¢ã¼ã«ã¤ããã¾ããå¾ã§ãã­ãã¤ãã¼ãéä¿¡ãç¢ºèªããå ´åãHappier ã¯åã®ã¡ãã»ã¼ã¸ããã©ã³ã¹ã¯ãªããã«è¿½å ã§ãã¾ãã",
        },
        sendAsNewConfirm: {
          title: "ãã®ã¡ãã»ã¼ã¸ãæ°è¦ã¨ãã¦éä¿¡ãã¾ããï¼",
          body: "ä¸ç¢ºããªéä¿¡ãã¢ã¼ã«ã¤ãããæ°ããã³ãã¼ãã­ã¥ã¼ã«è¿½å ãã¾ãããã­ãã¤ãã¼ãåã®ã¡ãã»ã¼ã¸ããã§ã«åä¿¡ãã¦ããå¯è½æ§ãããããã2 åå¦çããããã¨ãããã¾ãã",
        },
        sendConfirm: {
          title: "ä»ããéä¿¡ãã¾ããï¼",
          interruptTitle: "ä»ããéä¿¡ï¼ä¸­æ­ï¼ãã¾ããï¼",
          backgroundTitle: "ä»ããã¨ã¼ã¸ã§ã³ãã«éä¿¡ãã¾ããï¼",
          body: "ç¾å¨ã®ã¿ã¼ã³ãåæ­¢ãããã®ã¡ãã»ã¼ã¸ãããã«éä¿¡ãã¾ãã",
          backgroundBody: "ã¨ã¼ã¸ã§ã³ãã¯ãã®ã¡ãã»ã¼ã¸ãä»ããåä¿¡ãã¾ããããã¯ã°ã©ã¦ã³ãä½æ¥­ã¯ç¶è¡ããã¾ãã",
          resumeBody: "ã»ãã·ã§ã³ãåéãããã®ã¡ãã»ã¼ã¸ãããã«éä¿¡ãã¾ãã",
        },
        discarded: {
          title: "ç ´æ£ãããã¡ãã»ã¼ã¸",
          subtitle:
            "ãããã®ã¡ãã»ã¼ã¸ã¯ã­ã¥ã¼ããåé¤ããã¾ãããéä¿¡çµæãä¸æãªå ´åãããã¾ããåéããåã«ä¼è©±å±¥æ­´ãç¢ºèªãã¦ãã ããã",
          label: "ç ´æ£æ¸ã¿",
          removeConfirm: {
            title: "ç ´æ£ãããã¡ãã»ã¼ã¸ãåé¤ãã¾ããï¼",
            body: "ç ´æ£ãããã¡ãã»ã¼ã¸ãåé¤ãã¾ãã",
          },
        },
        errors: {
          updateFailed: "ä¿çä¸­ã¡ãã»ã¼ã¸ã®æ´æ°ã«å¤±æãã¾ãã",
          deleteFailed: "ä¿çä¸­ã¡ãã»ã¼ã¸ã®åé¤ã«å¤±æãã¾ãã",
          discardFailed: "ä¿çä¸­ã¡ãã»ã¼ã¸ã®ç ´æ£ã«å¤±æãã¾ãã",
          sendFailed: "ä¿çä¸­ã¡ãã»ã¼ã¸ã®éä¿¡ã«å¤±æãã¾ãã",
          restoreFailed: "ç ´æ£ãããã¡ãã»ã¼ã¸ã®å¾©åã«å¤±æãã¾ãã",
          deleteDiscardedFailed: "ç ´æ£ãããã¡ãã»ã¼ã¸ã®åé¤ã«å¤±æãã¾ãã",
          sendDiscardedFailed: "ç ´æ£ãããã¡ãã»ã¼ã¸ã®éä¿¡ã«å¤±æãã¾ãã",
          reorderFailed: "ä¿çä¸­ã¡ãã»ã¼ã¸ã®ä¸¦ã³æ¿ãã«å¤±æãã¾ãã",
          retryDeliveryFailed: "ä¿çä¸­ã®éä¿¡ã®åè©¦è¡ã«å¤±æãã¾ãã",
          actionConflict: "æä½ã®é©ç¨ä¸­ã«ä¿çä¸­ã®ã¡ãã»ã¼ã¸ã®ç¶æãå¤ããã¾ãããç¾å¨ã®ç¶æãç¢ºèªãã¦ãããä¸åº¦ãè©¦ããã ããã",
          retrySendFailed: 'ã¡ãã»ã¼ã¸ã®åéä¿¡ã«å¤±æãã¾ãã',
          markHandledFailed: "ä¿çä¸­ã®éä¿¡ãå¦çæ¸ã¿ã«ã§ãã¾ããã§ãã",
          clearTerminalComposerFailed: "ã¿ã¼ããã«ã®å¥åæ¬ãæ¶å»ã§ãã¾ããã§ãã",
          clearTerminalComposerUnsupported: "ãã®ã»ãã·ã§ã³ã§ã¯ Happier ããã¿ã¼ããã«å¥åæ¬ãæ¶å»ã§ãã¾ããã",
          clearTerminalComposerUnsafe: "ç¾å¨ãã¿ã¼ããã«ã®å¥åæ¬ãå®å¨ã«æ¶å»ã§ãã¾ããã",
        },
      },
      sharing: {
        title: "å±æ",
        directSharing: "ç´æ¥å±æ",
        addShare: "åéã¨å±æ",
      accessLevel: "ã¢ã¯ã»ã¹ã¬ãã«",
      shareWith: "å±æå",
      sharedWith: "å±æä¸­",
      noShares: "æªå±æ",
      viewOnly: "é²è¦§ã®ã¿",
      viewOnlyDescription: "é²è¦§ã§ãã¾ãããã¡ãã»ã¼ã¸ã¯éä¿¡ã§ãã¾ããã",
      viewOnlyMode: "é²è¦§ã®ã¿ï¼å±æã»ãã·ã§ã³ï¼",
      noEditPermission: "ãã®ã»ãã·ã§ã³ã¯é²è¦§å°ç¨ã§ãã",
      canEdit: "ç·¨éå¯è½",
      canEditDescription: "ã¡ãã»ã¼ã¸ãéä¿¡ã§ãã¾ãã",
      canManage: "ç®¡çå¯è½",
      canManageDescription: "å±æè¨­å®ãç®¡çã§ãã¾ãã",
      manageSharingDenied:
        "ãã®ã»ãã·ã§ã³ã®å±æè¨­å®ãç®¡çããæ¨©éãããã¾ããã",
      stopSharing: "å±æãåæ­¢",
      stopSharingDescription: "ãã®ã¦ã¼ã¶ã¼ã®ç´æ¥ã¢ã¯ã»ã¹ãåãæ¶ãã¾ãã",
      recipientMissingKeys: "ãã®ã¦ã¼ã¶ã¼ã¯ã¾ã æå·åã­ã¼ãç»é²ãã¦ãã¾ããã",
      permissionApprovals: "æ¨©éãæ¿èªã§ãã",
      allowPermissionApprovals: "æ¨©éæ¿èªãè¨±å¯",
      allowPermissionApprovalsDescription:
        "ãã®ã¦ã¼ã¶ã¼ãæ¨©éãªã¯ã¨ã¹ããæ¿èªããããªãã®ãã·ã³ã§ãã¼ã«ãå®è¡ã§ããããã«ãã¾ãã",
      permissionApprovalsDisabledTitle: "æ¨©éæ¿èªã¯ç¡å¹ã§ã",
      permissionApprovalsDisabledPublic:
        "å¬éãªã³ã¯ã¯é²è¦§å°ç¨ã§ããæ¨©éæ¿èªã¯å©ç¨ã§ãã¾ããã",
      permissionApprovalsDisabledReadOnly: "ãã®ã»ãã·ã§ã³ã¯é²è¦§å°ç¨ã§ãã",
      permissionApprovalsDisabledInactive:
        "ãã®ã»ãã·ã§ã³ã¯éã¢ã¯ãã£ãã§ããæ¨©éæ¿èªã¯å©ç¨ã§ãã¾ããã",
      permissionApprovalsDisabledNotGranted:
        "ãªã¼ãã¼ã¯ãã®ã»ãã·ã§ã³ã§ã®æ¨©éæ¿èªãè¨±å¯ãã¦ãã¾ããã",
      publicReadOnlyTitle: "å¬éãªã³ã¯ï¼é²è¦§å°ç¨ï¼",
      publicReadOnlyBody:
        "ãã®ã»ãã·ã§ã³ã¯å¬éãªã³ã¯ã§å±æããã¦ãã¾ããã¡ãã»ã¼ã¸ã¨ãã¼ã«åºåã¯é²è¦§ã§ãã¾ãããæä½ãæ¨©éæ¿èªã¯ã§ãã¾ããã",

      publicLink: "å¬éãªã³ã¯",
      publicLinkActive: "å¬éãªã³ã¯ãæå¹ã§ã",
      publicLinkDescription:
        "ãã®ãªã³ã¯ãç¥ã£ã¦ããäººã¯å¿åã§ã»ãã·ã§ã³ãé²è¦§ã§ãã¾ããå¨å¡ã®ã¢ã¯ã»ã¹ãåãæ¶ãã«ã¯ããªã³ã¯ãåé¤ã¾ãã¯åçæãã¦ãã ããã",
      createPublicLink: "å¬éãªã³ã¯ãä½æ",
      regeneratePublicLink: "å¬éãªã³ã¯ãåçæ",
      deletePublicLink: "å¬éãªã³ã¯ãåé¤",
      linkToken: "ãªã³ã¯ãã¼ã¯ã³",
      tokenNotRecoverable: "ãã¼ã¯ã³ã¯å©ç¨ã§ãã¾ãã",
      tokenNotRecoverableDescription:
        "ã»ã­ã¥ãªãã£ä¸ã®çç±ã«ãããå¬éãªã³ã¯ã®ãã¼ã¯ã³ã¯ããã·ã¥åãã¦ä¿å­ããå¾©åã§ãã¾ãããæ°ãããã¼ã¯ã³ãå¿è¦ãªå ´åã¯ãªã³ã¯ãåçæãã¦ãã ããã",

      expiresIn: "æå¹æé",
      expiresOn: "æå¹æé",
      days7: "7æ¥é",
      days30: "30æ¥é",
      never: "ç¡æé",

      maxUsesLabel: "æå¤§ä½¿ç¨åæ°",
      unlimited: "ç¡å¶é",
      uses10: "10åä½¿ç¨",
      uses50: "50åä½¿ç¨",
      usageCount: "ä½¿ç¨åæ°",
      usageCountWithMax: ({ used, max }: { used: number; max: number }) =>
        `${used}/${max} åä½¿ç¨`,
      usageCountUnlimited: ({ used }: { used: number }) => `${used} åä½¿ç¨`,

      requireConsent: "åæãè¦æ±",
      requireConsentDescription: "ã¢ã¯ã»ã¹ãè¨é²ããåã«åæãæ±ãã¾ãã",
      consentRequired: "åæãå¿è¦ã§ã",
      consentDescription:
        "ãã®ãªã³ã¯ã§ã¯ãIP ã¢ãã¬ã¹ã¨ã¦ã¼ã¶ã¼ã¨ã¼ã¸ã§ã³ããè¨é²ããããã«åæãå¿è¦ã§ãã",
      acceptAndView: "åæãã¦è¡¨ç¤º",
      sharedBy: ({ name }: { name: string }) => `${name}ãããå±æ`,

      shareNotFound: "å±æãªã³ã¯ãè¦ã¤ãããªãããæéåãã§ã",
      failedToDecrypt: "ã»ãã·ã§ã³ã®å¾©å·ã«å¤±æãã¾ãã",
      noMessages: "ã¾ã ã¡ãã»ã¼ã¸ãããã¾ãã",
      session: "ã»ãã·ã§ã³",
    },
  },

  commandPalette: {
    placeholder: "ã³ãã³ããå¥åã¾ãã¯æ¤ç´¢...",
    noCommandsFound: "ã³ãã³ããè¦ã¤ããã¾ãã",
        shortcutsHelpTitle: 'ã­ã¼ãã¼ãã·ã§ã¼ãã«ãã',
        shortcutsHelpBody: ({ shortcuts }: { shortcuts: string }) => `æå¹ãªã·ã§ã¼ãã«ãã:\n${shortcuts}`,
        shortcutsHelpEmpty: 'ãã®ããã¤ã¹ã§æå¹ãªã·ã§ã¼ãã«ããã¯ããã¾ããã',
        shortcutsHelpCommandPalette: 'ã³ãã³ããã¬ãããéã',
        shortcutsHelpHelp: 'ã­ã¼ãã¼ãã·ã§ã¼ãã«ãããéã',
        shortcutsHelpNewSession: 'æ°è¦ã»ãã·ã§ã³',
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
      category: "ããã",
      wakeTitle: "ããããèµ·ãã",
      wakeSubtitle: "ãã®ãµã¼ãã§ã¹ã«ã³ã³ãããªã³ãè¡¨ç¤ºãã¾ãã",
      tuckTitle: "ãããããã¾ã",
      tuckSubtitle: "ãã®ãµã¼ãã§ã¹ã§ã³ã³ãããªã³ãéè¡¨ç¤ºã«ãã¾ãã",
      resetPositionTitle: "ãããã®ä½ç½®ããªã»ãã",
      resetPositionSubtitle: "ã³ã³ãããªã³ãæ¢å®ã®å ´æã¸æ»ãã¾ãã",
      chooseTitle: "ããããé¸æ",
      chooseSubtitle: "ãããè¨­å®ãéãã¾ãã",
      refreshCodexTitle: "Codex ããããæ´æ°",
      refreshCodexSubtitle: "è¨­å®ãéããã­ã¼ã«ã«ã® Codex ããããæ¤åºãã¾ãã",
    },
  },

  commandView: {
    completedWithNoOutput: "[åºåãªãã§ã³ãã³ããå®äºãã¾ãã]",
  },

  delegation: {
    output: {
      title: "å§ä»»",
      deliverablesTitle: "ææç©",
    },
  },

  modelPickerOverlay: {
    refreshModelsA11y: "ã¢ãã«ãæ´æ°",
    loadingModelsA11y: "ã¢ãã«ãèª­ã¿è¾¼ã¿ä¸­â¦",
    refreshingModelsA11y: "ã¢ãã«ãæ´æ°ä¸­â¦",
    searchPlaceholder: "ã¢ãã«ãæ¤ç´¢â¦",
    customTitle: "ã«ã¹ã¿ã â¦",
    effectiveLabel: ({ label }: { label: string }) => `é©ç¨ä¸­: ${label}`,
  },

  voiceAssistant: {
    connecting: "æ¥ç¶ä¸­...",
    active: "é³å£°ã¢ã·ã¹ã¿ã³ããæå¹ã§ã",
    connectionError: "æ¥ç¶ã¨ã©ã¼",
    label: "é³å£°ã¢ã·ã¹ã¿ã³ã",
    tapToEnd: "ã¿ãããã¦çµäº",
  },

  voiceSurface: {
    start: "éå§",
    stop: "åæ­¢",
    selectSessionToStart: "é³å£°ãéå§ããã»ãã·ã§ã³ãé¸æãã¦ãã ãã",
    targetSession: "ã¿ã¼ã²ããã»ãã·ã§ã³",
    noTarget: "ã»ãã·ã§ã³ãé¸æããã¦ãã¾ãã",
    clearTarget: "ã¿ã¼ã²ãããã¯ãªã¢",
    errors: {
        sendFailed: "ã»ãã·ã§ã³ã«ã¡ãã»ã¼ã¸ãéä¿¡ã§ãã¾ããã§ããã",
        sttFailed: "çºè©±ãæå­èµ·ããã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        sttTimeout: "é³å£°èªè­ãã¿ã¤ã ã¢ã¦ããã¾ãããæ¥ç¶ãç¢ºèªãã¦ãããä¸åº¦ãè©¦ããã ããã",
        sttAuthFailed: "é³å£°èªè­ã§ API ã­ã¼ãæå¦ããã¾ãããè¨­å® â é³å£° ã§ã­ã¼ã¨å¶éãç¢ºèªãã¦ãã ããã",
        sttRateLimited: "é³å£°èªè­ã®ã¬ã¼ãå¶éã«éãã¾ããããã°ããå¾ã£ã¦ãããããä¸åº¦ãè©¦ããã ããã",
        missingSttBaseUrl: "è¨­å® â é³å£° ã§é³å£°èªè­ãµã¼ãã¼ã® URL ãè¨­å®ãã¦ãã ããã",
        missingSttApiKey: "è¨­å® â é³å£° ã§é³å£°èªè­ã® API ã­ã¼ãè¿½å ãã¦ãã ããã",
        recordingStartFailed: "ãã¤ã¯ãèµ·åã§ãã¾ããã§ãããä»ã®ã¢ããªãä½¿ç¨ãã¦ããªããç¢ºèªãã¦ãã ããã",
        recordingStopFailed: "é²é³ãå®äºã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        deviceSttUnavailable: "ãã®ããã¤ã¹ã§ã¯é³å£°èªè­ãå©ç¨ã§ãã¾ãããè¨­å® â é³å£° ã§å¥ã®é³å£°èªè­ãã­ãã¤ãã¼ãé¸æãã¦ãã ããã",
        speechPermissionDenied: "ãã¤ã¯ã¾ãã¯é³å£°èªè­ã¸ã®ã¢ã¯ã»ã¹ãæå¦ããã¾ãããããã¤ã¹ã®è¨­å®ã§è¨±å¯ãã¦ãã ããã",
        deviceSttStartFailed: "é³å£°èªè­ãéå§ã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        localNeuralSttUnavailable: "ãã®ãã«ãã§ã¯ãªã³ããã¤ã¹é³å£°èªè­ãå©ç¨ã§ãã¾ãããè¨­å® â é³å£° ã§å¥ã®é³å£°èªè­ãã­ãã¤ãã¼ãé¸æãã¦ãã ããã",
        localNeuralPackNotInstalled: "è¨­å® â é³å£° ã§é³å£°ã¢ãã«ããã¦ã³ã­ã¼ããã¦ãã ããã",
        localNeuralSttStartFailed: "ãªã³ããã¤ã¹é³å£°èªè­ãéå§ã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        localNeuralAudioCaptureFailed: "ãã¤ã¯ãäºæããåæ­¢ãã¾ãããããä¸åº¦ãè©¦ããã ããã",
        ttsFailed: "é³å£°ã®è¿ç­ãåçã§ãã¾ããã§ãããè¨­å® â é³å£° ã§èª­ã¿ä¸ãè¨­å®ãç¢ºèªãã¦ãã ããã",
        voiceAgentRequiresFeature: ({ feature }: { feature: string }) => `ã¨ã¼ã¸ã§ã³ãã¢ã¼ããä½¿ãã«ã¯ãè¨­å® â æ©è½ ã§ã${feature}ãããªã³ã«ãã¦ãã ããã`,
        voiceAgentUnavailable: "ãã®ãµã¼ãã¼ã§ã¯é³å£°ã¨ã¼ã¸ã§ã³ããå©ç¨ã§ãã¾ããã",
        generic: "é³å£°ã§åé¡ãçºçãã¾ããã",
    },
    a11y: {
      teleport: "é³å£°ã¨ã¼ã¸ã§ã³ãããã¬ãã¼ã",
      toggleActivity: "é³å£°ã¢ã¯ãã£ããã£ãåãæ¿ã",
      clearActivity: "é³å£°ã¢ã¯ãã£ããã£ãã¯ãªã¢",
      bargeIn: "å²ãè¾¼ã¿",
      cancelTurn: "å¿ç­ãã­ã£ã³ã»ã«",
    },
  },

  voiceActivity: {
    title: "é³å£°ã¢ã¯ãã£ããã£",
    empty: "é³å£°ã¢ã¯ãã£ããã£ã¯ã¾ã ããã¾ããã",
    clear: "ã¯ãªã¢",
    format: {
      voiceAgent: "é³å£°ã¨ã¼ã¸ã§ã³ã",
      you: "ããªã",
      assistant: "ã¢ã·ã¹ã¿ã³ã",
      assistantStreaming: "ã¢ã·ã¹ã¿ã³ãâ¦",
      action: "ã¢ã¯ã·ã§ã³",
      error: "ã¨ã©ã¼",
      status: "ç¶æ",
      started: "éå§",
      stopped: "åæ­¢",
      errorFallback: "ã¨ã©ã¼",
      eventFallback: "ã¤ãã³ã",
    },
  },

  devVoiceQa: {
    menuTitle: "é³å£°QAãã¼ãã¹",
    menuSubtitle: "ãã­ã¹ããã­ã³ããã§å®éã®é³å£°ã¨ã¼ã¸ã§ã³ããæä½",
    title: "é³å£°QAãã¼ãã¹",
    subtitle: "è¨­å®æ¸ã¿ã®é³å£°ã©ã³ã¿ã¤ã ãèµ·åãããã¤ã¯ãä½¿ããã«ãã­ã³ãããéä¿¡ãã¾ãã",
    instructions: "ãã®ç»é¢ã§ã¯ãå®éã®ã­ã¼ã«ã«é³å£°ã¨ã¼ã¸ã§ã³ãã ElevenLabs ã»ãã·ã§ã³ããåç¾å¯è½ãªãã­ã¹ããã­ã³ããã§æ¤è¨¼ã§ãã¾ããã»ãã·ã§ã³ ID ãç©ºã®ã¾ã¾ã«ããã¨ãç¾å¨ã®é³å£°ã¿ã¼ã²ããã¾ãã¯ã°ã­ã¼ãã«é³å£°ã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ãä½¿ããã¾ãã",
    configurationTitle: "è¨­å®",
    configuredProvider: "è¨­å®æ¸ã¿ãã­ãã¤ãã¼",
    qaProvider: "ã¢ã¯ãã£ããªQAãã­ãã¤ãã¼",
    qaStatus: "QAã¹ãã¼ã¿ã¹",
    targetSession: "ç¾å¨ã®å¯¾è±¡ã»ãã·ã§ã³",
    runtimeSession: "ã¢ã¯ãã£ããªã©ã³ã¿ã¤ã ã»ãã·ã§ã³",
    inputsTitle: "å¥å",
    sessionIdLabel: "ã»ãã·ã§ã³IDä¸æ¸ã",
    sessionIdPlaceholder: "ç©ºã®ã¾ã¾ã«ããã¨ç¾å¨ã®é³å£°ã¿ã¼ã²ãããä½¿ç¨ãã¾ã",
    initialContextLabel: "åæã³ã³ãã­ã¹ã",
    initialContextPlaceholder: "QA ã»ãã·ã§ã³éå§æã«éä¿¡ããä»»æã®ã³ã³ãã­ã¹ã",
    promptLabel: "ãã­ã³ãã",
    promptPlaceholder: "é³å£°ã¨ã¼ã¸ã§ã³ãã«éä¿¡ãããã­ã¹ããå¥å",
    contextUpdateLabel: "ã³ã³ãã­ã¹ãæ´æ°",
    contextUpdatePlaceholder: "ä»»æã®è¿½å å¥åã³ã³ãã­ã¹ã",
    actionsTitle: "ã¢ã¯ã·ã§ã³",
    sendContext: "ã³ã³ãã­ã¹ããéä¿¡",
    usesCurrentProvider: "ãã®ãã¼ãã¹ã¯å¸¸ã«ç¾å¨ã®é³å£°è¨­å®ã¨å®éã®ã©ã³ã¿ã¤ã çµ±åãä½¿ç¨ãã¾ãã",
    localModeHint: "ã­ã¼ã«ã« QA ã«ã¯ãä¼è©±ã¢ã¼ãã Agent ã«è¨­å®ãã Local voice ãå¿è¦ã§ãã",
    elevenLabsHint: "ElevenLabs QA ã«ã¯ãElevenLabs ãã­ãã¤ãã¼ãè¨­å®æ¸ã¿ã§ããªã¢ã«ã¿ã¤ã ã»ãã·ã§ã³ãæ­£å¸¸ã«æ¥ç¶ã§ãããã¨ãå¿è¦ã§ãã",
    transcriptTitle: "QA æå­èµ·ãã",
    transcriptEmpty: "QA æå­èµ·ããã¯ã¾ã ããã¾ããã",
    activityTitle: "é³å£°ã¢ã¯ãã£ããã£",
    activityEmpty: "ç¾å¨ã® QA ã»ãã·ã§ã³ã§ã¯ãã¾ã é³å£°ã¢ã¯ãã£ããã£ãè¨é²ããã¦ãã¾ããã",
  },

  server: {
    // Used by Server Configuration screen (app/(app)/server.tsx)
    serverConfiguration: "Relay è¨­å®",
    enterServerUrl: "Relay URLãå¥åãã¦ãã ãã",
    notValidHappyServer: "æå¹ãªHappier Relayã§ã¯ããã¾ãã",
    changeServer: "Relayãå¤æ´",
    continueWithServer: "ãã®Relayã§ç¶è¡ãã¾ããï¼",
    resetToDefault: "ããã©ã«ãã«ãªã»ãã",
    resetServerDefault: "Relayãããã©ã«ãã«ãªã»ãããã¾ããï¼",
    validating: "æ¤è¨¼ä¸­...",
    validatingServer: "Relayãæ¤è¨¼ä¸­...",
    serverReturnedError: "Relayãã¨ã©ã¼ãè¿ãã¾ãã",
    failedToConnectToServer: "Relayã¸ã®æ¥ç¶ã«å¤±æãã¾ãã",
    currentlyUsingCustomServer: "ç¾å¨ã«ã¹ã¿ã Relayãä½¿ç¨ä¸­",
    customServerUrlLabel: "ã«ã¹ã¿ã Relay URL",
    advancedFeatureFooter:
      "ããã¯é«åº¦ãªæ©è½ã§ããä½ããã¦ãããçè§£ãã¦ããå ´åã®ã¿Relayãå¤æ´ãã¦ãã ãããRelayå¤æ´å¾ã¯ååº¦ã­ã°ã¤ã³ãå¿è¦ã§ãã",
    useThisServer: "ãã®Relayãä½¿ç¨",
    autoConfigHint:
      "ã»ã«ããã¹ãã®å ´å: ã¾ãRelayãè¨­å®ãããµã¤ã³ã¤ã³ï¼ã¾ãã¯ã¢ã«ã¦ã³ãä½æï¼ãã¦ãããã¿ã¼ããã«ãæ¥ç¶ãã¦ãã ããã",
    renameServer: "Relayåãå¤æ´",
    renameServerPrompt: "ãã®Relayã®æ°ããååãå¥åãã¦ãã ããã",
    renameServerGroup: "Relayã°ã«ã¼ãåãå¤æ´",
    renameServerGroupPrompt:
      "ãã®Relayã°ã«ã¼ãã®æ°ããååãå¥åãã¦ãã ããã",
    serverNamePlaceholder: "Relayå",
    cannotRenameCloud: "ã¯ã©ã¦ãRelayã®ååã¯å¤æ´ã§ãã¾ããã",
    removeServer: "Relayãåé¤",
    removeServerConfirm: ({ name }: { name: string }) =>
      `ä¿å­æ¸ã¿Relayããã${name}ããåé¤ãã¾ããï¼`,
    removeServerDisconnectsThisComputer: ({ name }: { name: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ã${name}ããããåæ­ãããããã§å®è¡ä¸­ã®ãã®ã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ã¯åæ­¢ãã¾ãã`,
    removeServerMayDisconnectThisComputer: ({ name }: { name: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ãã${name}ãã«æ¥ç¶ããã¦ããå ´åã¯ããããåæ­ãããããã§å®è¡ä¸­ã®ãã®ã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ã¯åæ­¢ãã¾ãã`,
    removeServerEndsSessions: ({ count }: { count: number }) => count === 1 ? 'ç¾å¨ããã§ 1 ä»¶ã®ã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ãå®è¡ä¸­ã§ãã' : `ç¾å¨ããã§ ${count} ä»¶ã®ã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ãå®è¡ä¸­ã§ãã`,
    removeServerKeepsUserService: ({ name }: { name: string }) => `ã${name}ãç¨ã®ãã®ã³ã³ãã¥ã¼ã¿ã¼ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯ Happier ã®å¤ã§è¨­å®ãããããããã®ã¾ã¾ã«ãã¾ãã`,
    removeServerDisconnectFailed: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ããã®ãªã¬ã¼ããåæ­ã§ããªãã£ãããããªã¬ã¼ã¯æ®ãã¾ãããããä¸åº¦ãè©¦ããã ããã',
    removeServerAnywayTitle: 'ãã®ã¾ã¾åé¤ãã¾ããï¼',
    removeServerAnywayBody: ({ name }: { name: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãç¢ºèªã§ããªãã£ããããåé¤å¾ãã${name}ãç¨ã®ãµã¼ãã¹ãããã§åãç¶ããå¯è½æ§ãããã¾ãããã¨ã§ Happier CLI ããåé¤ã§ãã¾ãã`,
    removeServerAnywayConfirm: 'ãã®ã¾ã¾åé¤',
    removeServerGroup: "Relayã°ã«ã¼ããåé¤",
    removeServerGroupConfirm: ({ name }: { name: string }) =>
      `ä¿å­æ¸ã¿Relayã°ã«ã¼ãããã${name}ããåé¤ãã¾ããï¼`,
    cannotRemoveCloud: "ã¯ã©ã¦ãRelayã¯åé¤ã§ãã¾ããã",
    signOutThisServer: "ãã®Relayããããµã¤ã³ã¢ã¦ããã¾ããï¼",
    signOutThisServerPrompt:
      "ãã®ç«¯æ«ã«ããã®Relayã®ä¿å­æ¸ã¿èªè¨¼æå ±ãè¦ã¤ããã¾ããã",
    savedServersTitle: "ä¿å­æ¸ã¿ Relay",
    signedIn: "ãµã¤ã³ã¤ã³æ¸ã¿",
    signedOut: "ãµã¤ã³ã¢ã¦ãæ¸ã¿",
    authStatusUnknown: "èªè¨¼ç¶æãä¸æ",
    switchToServer: "ãã® Relay ã«åãæ¿ã",
    active: "ã¢ã¯ãã£ã",
    default: "ããã©ã«ã",
    addServerTitle: "Relayãè¿½å ",
    switchForThisTab: "ãã®ã¿ãã®ã¿åãæ¿ã",
    makeDefaultOnDevice: "ãã®ç«¯æ«ã®ããã©ã«ãã«ãã",
    serverNameLabel: "Relayå",
    addAndUse: "è¿½å ãã¦ä½¿ç¨",
      addTargetsTitle: "è¿½å ",
      addServerSubtitle: "æ°ããRelayãè¿½å ãã¦åãæ¿ã",
      notificationAddServerHint: "ãã®Relayã¯ã¾ã ãã®ç«¯æ«ã«ä¿å­ããã¦ãã¾ãããç¶è¡ããã«ã¯ä¸ã§è¿½å ãã¦ãã ããã",
      serverCount: ({ count }: { count: number }) => `${count} Relay`,
      useCanonicalServerUrlTitle: "æ­£è¦ã®Relay URLãä½¿ç¨ãã¾ããï¼",
    useCanonicalServerUrlBody:
      "ãã®Relayã¯ä»ã®ç«¯æ«ãããä½¿ããæ­£è¦ã®URLãæ¡åãã¦ãã¾ããå¥åããURLã®ä»£ããã«ãã¡ããä½¿ç¨ãã¾ããï¼",
    insecureHttpUrlTitle: "å®å¨ã§ãªãRelay URL",
    insecureHttpUrlBody:
      "ãã®URLã¯ http:// ãä½¿ç¨ãã¦ãããã¹ãããLANå¤ããã¯åä½ããªãå¯è½æ§ãããã¾ããå¯è½ã§ããã°HTTPSãä½¿ç¨ãã¦ãã ãããããã§ãç¶è¡ãã¾ããï¼",
    signedOutSwitchConfirmTitle: "æ¥ç¶ããã¦ãã¾ãã",
    signedOutSwitchConfirmBody:
      "ãã®Relayã«åãæ¿ãã¦ãã¼ã ç»é¢ã¸é²ã¿ããµã¤ã³ã¤ã³ã¾ãã¯ã¢ã«ã¦ã³ãä½æãè¡ãã¾ããï¼",
    addServerGroupTitle: "Relayã°ã«ã¼ããè¿½å ",
    addServerGroupSubtitle: "åå©ç¨å¯è½ãªRelayã®ã°ã«ã¼ããä½æ",
    serverGroupNameLabel: "ã°ã«ã¼ãå",
    serverGroupNamePlaceholder: "èªåã®Relayã°ã«ã¼ã",
    serverGroupServersLabel: "Relay",
    saveServerGroup: "ã°ã«ã¼ããä¿å­",
    serverGroupMustHaveServer:
      "Relayã°ã«ã¼ãã«ã¯å°ãªãã¨ã1ã¤ã®Relayãå¿è¦ã§ãã",
    relayDrift: {
        bannerDifferentRelayTitle: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãå¥ã® Relay ã«æ¥ç¶ããã¦ãã¾ã',
        bannerNeedsAuthTitle: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ããã® Relay ã«ãµã¤ã³ã¤ã³ããå¿è¦ãããã¾ã',
        bannerNeedsAuthDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `ã¢ããªã¯ ${activeRelayUrl} ãä½¿ç¨ãã¦ãã¾ãããããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã«ã¯ã¾ã æ¿èªã¾ãã¯ãµã¤ã³ã¤ã³ãå¿è¦ã§ãã`,
        bannerAccountMismatchTitle: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯å¥ã®ã¢ã«ã¦ã³ãã§ãµã¤ã³ã¤ã³ãã¦ãã¾ã',
        bannerAccountMismatchDescription: ({ relay, account, appAccount }: { relay: string; account: string; appAccount: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ ${relay} ã« ${appAccount} ã§ã¯ãªã ${account} ã¨ãã¦æ¥ç¶ããã¦ãã¾ãã`,
        bannerNotConfiguredTitle: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯ã¾ã ãã® Relay ã«æ¥ç¶ããã¦ãã¾ãã',
        bannerNotConfiguredDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `ã¢ããªã¯ ${activeRelayUrl} ãä½¿ç¨ãã¦ãã¾ããããã®ã³ã³ãã¥ã¼ã¿ã¼ã§ã¯ã¾ã ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã®æ¥ç¶ãå®äºãã¦ãã¾ããã`,
        bannerNotInstalledTitle: 'ãã® Relay ç¨ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã',
        bannerNotInstalledDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `ã¢ããªã¯ ${activeRelayUrl} ãä½¿ç¨ãã¦ãã¾ããããã®ã³ã³ãã¥ã¼ã¿ã¼ã«ã¯ã¾ã ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã®ã¤ã³ã¹ãã¼ã«ãå¿è¦ã§ãã`,
        bannerNotRunningTitle: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯ã¤ã³ã¹ãã¼ã«æ¸ã¿ã§ããå®è¡ããã¦ãã¾ãã',
        bannerNotRunningDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `ã¢ããªã¯ ${activeRelayUrl} ãä½¿ç¨ãã¦ãã¾ãããããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯åæ­¢ãã¦ãããåèµ·åãå¿è¦ã§ãã`,
        repairAction: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ããã® Relay ã«æ¥ç¶',
        connectHereAction: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ãããã«æ¥ç¶',
        connectedElsewhere: ({ relay }: { relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ ${relay} ã«æ¥ç¶ããã¦ãã¾ãã`,
        connectedElsewhereAs: ({ relay, account }: { relay: string; account: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ ${relay} ã« ${account} ã¨ãã¦æ¥ç¶ããã¦ãã¾ãã`,
        serviceConnectedElsewhere: ({ relay }: { relay: string }) => `ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯ ${relay} ã«æ¥ç¶ããã¦ãã¾ãã`,
        progressTitle: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ããã®Relayã«æ¥ç¶ãã¦ãã¾ã',
        progressStepPrepare: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãæºå',
        progressStepAuthenticate: 'ãµã¤ã³ã¤ã³ã¨æ¿èªãå®äº',
        statusUnknown: 'ä¸æ',
    },
    retention: {
      title: "ä¿æããªã·ã¼",
      summary: "æ¦è¦",
      keepForever: "èªååé¤ãªã",
      automaticDeletionEnabled: "èªååé¤ãæå¹ã§ã",
      detailsUnavailable: "èªååé¤ã¯æå¹ã§ããããã®ã¯ã©ã¤ã¢ã³ãã§ã¯æå¹ãªããªã·ã¼ããã¹ã¦è¡¨ç¤ºã§ãã¾ãã",
      singlePolicySummary: ({ domain, policy }: { domain: string; policy: string }) => `${domain}: ${policy}`,
      relayCleanupSummary: ({ policies }: { policies: string }) => `ãã®ãªã¬ã¼ã¯${policies}ãã¯ãªã¼ã³ã¢ãããã¾ãã`,
      relayCleanupAfterDays: ({ domain, count }: { domain: string; count: number }) => `${domain}ï¼${count}æ¥å¾ï¼`,
      relayCleanupInactiveSessionsAfterDays: ({ count }: { count: number }) => `éã¢ã¯ãã£ããªã»ãã·ã§ã³ï¼${count}æ¥å¾ï¼`,
      deleteInactiveSessionsDays: ({ count }: { count: number }) => `${count}æ¥å¾ã«éã¢ã¯ãã£ããªã»ãã·ã§ã³ãåé¤ãã¾ãã`,
      deleteOlderThanDays: ({ count }: { count: number }) => `${count}æ¥å¾ã«ãã¼ã¿ãåé¤ãã¾ãã`,
      sessionNotice: ({ count }: { count: number }) => `ãã®ãµã¼ãã¼ã¯ã${count}æ¥ééã¢ã¯ãã£ããªã»ãã·ã§ã³ãåé¤ãã¾ãã`,
      sessions: "ã»ãã·ã§ã³",
      sessionMessages: "ã»ãã·ã§ã³ã®è¨é²",
      sidechainMessages: "ãµãã¨ã¼ã¸ã§ã³ãã®è¨é²",
      accountChanges: "ã¢ã«ã¦ã³ãå¤æ´",
      voiceSessionLeases: "é³å£°ã»ãã·ã§ã³ã®ãªã¼ã¹",
      feedItems: "ãã£ã¼ãé ç®",
      sessionShareAccessLogs: "å±æã»ãã·ã§ã³ã®ã¢ã¯ã»ã¹ã­ã°",
      publicShareAccessLogs: "å¬éå±æã®ã¢ã¯ã»ã¹ã­ã°",
      terminalAuthRequests: "ã¿ã¼ããã«èªè¨¼ãªã¯ã¨ã¹ã",
      accountAuthRequests: "ã¢ã«ã¦ã³ãèªè¨¼ãªã¯ã¨ã¹ã",
      authPairingSessions: "èªè¨¼ãã¢ãªã³ã°ã»ãã·ã§ã³",
      repeatKeys: "ãªãã¼ãã­ã¼",
      globalLocks: "ã°ã­ã¼ãã«ã­ãã¯",
      automationRuns: "èªååã®å®è¡",
      automationRunEvents: "èªååå®è¡ã¤ãã³ã",
    },
    multiServerView: {
      title: "è¤æ°Relayåæè¡¨ç¤º",
      footer: "è¤æ°ã®Relayã 1 ã¤ã®ã»ãã·ã§ã³ä¸è¦§ã«ã¾ã¨ãããé¸æãã¾ãã",
      enableTitle: "åæè¡¨ç¤ºãæå¹å",
      enableSubtitle: "é¸æããRelayã®ã»ãã·ã§ã³ãã¾ã¨ãã¦è¡¨ç¤ºãã¾ã",
      presentationTitle: "è¡¨ç¤ºã¢ã¼ã",
      presentation: {
        flatWithBadges: "Relayããã¸ä»ãã®ãã©ããä¸è¦§",
        groupedByServer: "Relayãã¨ã«ã°ã«ã¼ãå",
      },
    },
  },

  sessionTags: {
    searchOrAddPlaceholder: "ã¿ã°ãæ¤ç´¢ã¾ãã¯è¿½å ",
    editTagsLabel: "ã¿ã°ãç·¨é",
    noTagsFound: "ã¿ã°ãè¦ã¤ããã¾ãã",
    newTagItem: "æ°ããã¿ã°â¦",
    newTagTitle: "æ°ããã¿ã°",
    newTagMessage: "æ°ããã¿ã°åãå¥åãã¦ãã ããã",
    newTagConfirm: "è¿½å ",
  },

  sessionDrafts: {
    sectionTitle: 'ä¸æ¸ã', badge: 'ä¸æ¸ã', untitled: 'ç¡é¡ã®ä¸æ¸ã', continueEditing: 'ç·¨éãç¶ãã', startAnother: 'å¥ã®ä¸æ¸ããéå§', startedOpen: "ã»ãã·ã§ã³ãéå§ãã¾ãã Â· éã",
    status: { offline: 'ãªãã©ã¤ã³', syncing: 'åæä¸­', conflict: 'ç«¶å', machineUnavailable: 'ãã·ã³ãå©ç¨ã§ãã¾ãã', attachmentNeedsAttention: 'æ·»ä»ãã¡ã¤ã«ã®ç¢ºèªãå¿è¦ã§ã', starting: 'éå§ä¸­', startFailed: 'éå§ã§ãã¾ããã§ãã' },
    error: { title: 'ä¸æ¸ãã®ã¨ã©ã¼', storageDescription: 'ãã®ä¸æ¸ãããã®ããã¤ã¹ã«ä¿å­ã§ãã¾ããã§ãããé¢ããåã«ãã­ã¹ããå®å¨ãªå ´æã«ã³ãã¼ãã¦ãã ãããæ¬¡ã«ç·¨éããã¨ãã«ä¿å­ãåè©¦è¡ãã¾ãã', encryptionDescription: "ãã®ããã¤ã¹ã§ä¸æ¸ããåæã§ãã¾ããã§ããã", showDetailsHint: 'ãã®ä¸æ¸ãã«ã¨ã©ã¼ãããçç±ãè¡¨ç¤ºãã¾ã' },
    new: { action: 'æ°ããä¸æ¸ã' }, delete: { action: 'ä¸æ¸ããåé¤', confirmTitle: 'ä¸æ¸ããåé¤ãã¾ããï¼', confirmDescription: 'ãã®ä¸æ¸ãã¯ããã¤ã¹ããåé¤ããã¾ãã' },
    conflict: { title: 'ä¸æ¸ãã®ç«¶å', description: 'ãã®ãã£ã¼ã«ãã¯å¥ã®ããã¤ã¹ã§å¤æ´ããã¾ããã', mine: 'ãã®ããã¤ã¹', synced: 'åææ¸ã¿', useSynced: 'åæçãä½¿ç¨', keepDevice: 'ããã¤ã¹çãä¿æ', copyMine: 'èªåã®çãã³ãã¼', copied: 'ã³ãã¼ãã¾ãã', copyFailed: 'ã³ãã¼ã§ãã¾ããã§ãã', field: { text: 'ãã­ã¹ã', mentions: 'ã¡ã³ã·ã§ã³', attachments: 'æ·»ä»ãã¡ã¤ã«', recipient: 'åä¿¡è', agentContinuation: 'ã¨ã¼ã¸ã§ã³ãç¶ç¶', executionRunDelivery: 'å®è¡éä¿¡' } },
  },
  sessionsList: {
    serverHeader: ({ server }: { server: string }) => `ãµã¼ãã¼: ${server}`,
    storagePersistedTab: "Happier",
    storageDirectTab: "ãã¤ã¬ã¯ã",
    renameWorkspace: 'ã¯ã¼ã¯ã¹ãã¼ã¹åãå¤æ´',
    renameWorkspacePromptTitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹åãå¤æ´',
    renameWorkspacePromptPlaceholder: 'ååãå¥å...',
    resetWorkspaceName: 'ååããªã»ãã',
    viewOptions: 'è¡¨ç¤ºãªãã·ã§ã³',
    searchSessions: 'ã»ãã·ã§ã³ãæ¤ç´¢',
    searchSessionsPlaceholder: 'ã»ãã·ã§ã³ãæ¤ç´¢...',
    filterByTags: 'ã¿ã°ã§çµãè¾¼ã¿',
    folders: 'ãã©ã«ãã¼',
    addFolder: 'ãã©ã«ãã¼ãè¿½å ',
    addFolderPromptTitle: 'ãã©ã«ãã¼ãè¿½å ',
    addSubfolder: 'ãµããã©ã«ãã¼ãè¿½å ',
    addSubfolderPromptTitle: 'ãµããã©ã«ãã¼ãè¿½å ',
    folderNamePlaceholder: 'ãã©ã«ãã¼å',
    renameFolder: 'ãã©ã«ãã¼åãå¤æ´',
    renameFolderPromptTitle: 'ãã©ã«ãã¼åãå¤æ´',
    moveFolder: 'ãã©ã«ãã¼ãç§»å',
    deleteFolder: 'ãã©ã«ãã¼ãåé¤',
    deleteFolderPromptTitle: 'ãã©ã«ãã¼ãåé¤',
    deleteFolderPromptDescription: 'ãã®ãã©ã«ãã¼åã®ã»ãã·ã§ã³ã¯ã¯ã¼ã¯ã¹ãã¼ã¹ã«æ®ãã¾ãã',
    newSessionInFolder: 'ãã©ã«ãã¼ã§æ°è¦ã»ãã·ã§ã³',
    clearFolderFocus: 'ãã©ã«ãã¼ã®ãã©ã¼ã«ã¹ãè§£é¤',
    folderVisibility: 'ãã©ã«ãã¼è¡¨ç¤º',
    folderViewTree: 'ãã©ã«ãã¼è¡¨ç¤º',
    folderViewOff: 'ãã©ã«ãã¼ãéè¡¨ç¤º',
    folderSortMode: 'ãã©ã«ãã¼ã®é åº',
    folderSortFoldersFirst: 'ãã©ã«ãã¼ãåé ­',
    folderSortFoldersFirstDescription: 'åã°ã«ã¼ãã§ãã©ã«ãã¼ãã»ãã·ã§ã³ããåã«è¡¨ç¤ºãã¾ãã',
    folderSortMixed: 'ã»ãã·ã§ã³ã¨æ··å¨',
    folderSortMixedDescription: 'ãã©ã«ãã¼ã¨ã»ãã·ã§ã³ãã«ã¹ã¿ã é åºã®ã¾ã¾è¡¨ç¤ºãã¾ãã',
    folderSortMixedDisabledInDateMode: 'ãã©ã«ãã¼ã®æ··å¨é ã¯ã«ã¹ã¿ã é ã§å©ç¨ã§ãã¾ãã',
    filters: 'ãã£ã«ã¿ã¼',
    moveToFolder: 'ãã©ã«ãã¼ã¸ç§»å',
    moveToWorkspaceRoot: 'ã¯ã¼ã¯ã¹ãã¼ã¹ã®ã«ã¼ã',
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
        dragA11yBlockedDateOrderingMode: 'ã»ãã·ã§ã³ã®é åºã¯ç¾å¨ã®æ¥ä»é ã§å¶å¾¡ããã¦ãã¾ãã',
        selectionSelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionA11ySelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionCheckboxA11yLabel: 'ã»ãã·ã§ã³ãé¸æ',
        selectionSelectAction: 'é¸æ',
        selectionSelectAllVisible: 'ãã¹ã¦é¸æ',
        selectionSelectAllVisibleA11yLabel: 'è¡¨ç¤ºä¸­ã®ãã¹ã¦ã®ã»ãã·ã§ã³ãé¸æ',
        selectionAddTags: 'ã¿ã°ãè¿½å ',
        selectionRemoveTags: 'ã¿ã°ãåé¤',
        selectionSetTags: 'ã¿ã°ãè¨­å®',
        selectionKeepInAttention: 'ãç¢ºèªãå¿è¦ãã«æ®ã',
        selectionRemoveFromAttention: 'ãç¢ºèªãå¿è¦ãããå¤ã',
        selectionAddTagsPromptTitle: 'ã¿ã°ãè¿½å ',
        selectionRemoveTagsPromptTitle: 'ã¿ã°ãåé¤',
        selectionSetTagsPromptTitle: 'ã¿ã°ãè¨­å®',
        selectionTagsPromptMessage: 'ã¿ã°ã¯ã«ã³ãã§åºåã£ã¦ãã ããã',
        selectionTagsPlaceholder: 'tag-ichi, tag-ni',
        selectionCancelA11yLabel: 'ã»ãã·ã§ã³é¸æãã­ã£ã³ã»ã«',
        selectionProgress: ({ completed, total }: { completed: number; total: number }) => `${completed} of ${total} complete`,
        selectionCancelRunningA11yLabel: 'é¸æããã»ãã·ã§ã³ã®æä½ãã­ã£ã³ã»ã«',
        selectionResult: ({ succeeded, failed, skipped }: { succeeded: number; failed: number; skipped: number }) => `${succeeded} succeeded, ${failed} failed, ${skipped} skipped`,
        selectionDismissResultA11yLabel: 'é¸æããã»ãã·ã§ã³æä½ã®çµæãéãã',
        selectionConfirm: ({ action, count }: { action: string; count: number }) => `${action} ${count} selected ${count === 1 ? 'session' : 'sessions'}?`,
        selectionConfirmA11yLabel: ({ action }: { action: string }) => `Confirm ${action}`,
        selectionMoveSheetSourceLabel: ({ count }: { count: number }) => `${count} selected ${count === 1 ? 'session' : 'sessions'}`,
        orderingMode: {
            title: 'ã»ãã·ã§ã³ã®é åº',
            description: 'æåé åºã¾ãã¯å®å®ããæ¥ä»ãã¼ã¹ã®ä¸¦ã³æ¿ããé¸æãã¾ãã',
            custom: 'Custom order',
            created: 'Sort by created date',
            updated: 'Sort by last activity',
        },
    attentionSectionTitle: 'ç¢ºèªãå¿è¦',
    reminders: {
      due: 'ãªãã¤ã³ãã¼ã®æéã§ã',
      title: 'ãªãã¤ã³ã', inOneHour: '1æéå¾', inThreeHours: '3æéå¾',
      tomorrowMorning: 'ææ¥ã®æ', nextWeek: 'æ¥é±', custom: 'æ¥æãé¸æâ¦',
      customTitle: 'æ¥æãé¸æ', customMessage: 'ã­ã¼ã«ã«ã®æ¥æãå¥åãã¦ãã ãã',
      customPlaceholder: '2026-09-08 09:00', futureTimeRequired: 'æªæ¥ã®æ¥æãé¸æãã¦ãã ããã',
      dateLabel: 'æ¥ä»', timeLabel: 'æå»', addToPresets: 'ããªã»ããã«è¿½å ',
      datePlaceholder: 'å¹´-æ-æ¥', hourLabel: 'æ', minuteLabel: 'å',
      setReminder: 'ãªãã¤ã³ãã¼ãè¨­å®',
      remove: 'ãªãã¤ã³ãã¼ãåé¤',
      presetPreviewUnavailable: 'æå¹ãªæªæ¥ã®æå»ãé¸ã¶ã¨ãã¬ãã¥ã¼ã§ãã¾ãã',
      managePresets: 'ããªã»ãããç®¡ç', managePresetsMessage: 'ä¿å­ãããªãã¤ã³ãã¼ã®ååãé åºãåé¤ãç·¨éãã¾ãã',
      presetName: 'ããªã»ããå', movePresetUp: 'ä¸ã¸ç§»å', movePresetDown: 'ä¸ã¸ç§»å',
      noPresets: 'ä¿å­æ¸ã¿ããªã»ããã¯ããã¾ãã', noPresetsMessage: 'æ¬¡ã«ã«ã¹ã¿ã ãªãã¤ã³ãã¼ãé¸ã¶éã«ä¿å­ã§ãã¾ãã',
    },
    appearance: {
      setColor: 'è²ãè¨­å®',
      customColor: 'ã«ã¹ã¿ã ã«ã©ã¼â¦',
      customColorTitle: 'ã«ã¹ã¿ã ã«ã©ã¼',
      customColorMessage: 'è²ãé¸ã¶ãã16é²æ°ã®å¤ãå¥åãã¦ãã ããã',
      invalidColor: '#3A7BD5 ã®ãããª16é²æ°ã®å¤ãä½¿ã£ã¦ãã ããã',
      removeColor: 'è²ãåé¤',
      inheritedFromProject: 'ãã­ã¸ã§ã¯ããã',
      customColorLabel: ({ hex }: { hex: string }) => `ã«ã¹ã¿ã ã«ã©ã¼ ${hex}`,
      colors: { blue: 'é', green: 'ç·', orange: 'ãªã¬ã³ã¸', yellow: 'é»', red: 'èµ¤', indigo: 'è', purple: 'ç´«' },
    },
    workingSectionTitle: 'å¦çä¸­',
    hideInactiveSessions: 'éã¢ã¯ãã£ããªã»ãã·ã§ã³ãéè¡¨ç¤º',
    showInactiveSessions: 'éã¢ã¯ãã£ããªã»ãã·ã§ã³ãè¡¨ç¤º',
  },

  directSessions: {
    browseTitle: "ãã­ãã¤ãã¼ ã»ãã·ã§ã³ãåç§",
    browseOpenExisting: "ãã­ãã¤ãã¼ ã»ãã·ã§ã³ãåç§",
    browseActionSubtitle: "ããã§éããã·ã³ããã­ãã¤ãã¼ãã»ãã·ã§ã³ãé¸æãã¾ãã",
    browseFiltersTitle: "ã½ã¼ã¹ãé¸æ",
    browseMachines: "ãã·ã³",
    browseProviders: "ãã­ãã¤ãã¼",
    browseSources: "ã½ã¼ã¹",
    browseSourceCodexUserHome: "èªåã® Codex ãã¼ã ",
    browseSourceCodexConnectedServices: ({ service }: { service: string }) => `${service} connected services`,
    browseSourceClaudeDefault: "ããã©ã«ãã® Claude è¨­å®",
    browseSourceOpenCodeDefault: "ããã©ã«ãã® OpenCode ãµã¼ãã¼",
    browseSourceAcpAgentSessions: 'ã¨ã¼ã¸ã§ã³ãã®ã»ãã·ã§ã³',
    browseSourcePiDefault: "ããã©ã«ãã® Pi ã¨ã¼ã¸ã§ã³ããã£ã¬ã¯ããª",
    browseCandidates: "å©ç¨å¯è½ãªã»ãã·ã§ã³",
    browseNoMachines: "ç´æ¥ã»ãã·ã§ã³ã«å©ç¨ã§ãããã·ã³ã¯ã¾ã ããã¾ããã",
    browseNoCandidates: "ãã®ãã·ã³ã¨ãã­ãã¤ãã¼ã«å¯¾ããã»ãã·ã§ã³ã¯è¦ã¤ããã¾ããã§ããã",
    browseActivityRunning: "å®è¡ä¸­",
        browseActivityRunningNow: "å®è¡ä¸­",
    browseActivityRecent: "æè¿ã¢ã¯ãã£ã",
    browseActivityIdle: "ã¢ã¤ãã«",
    browseActivityUnknown: "ä¸æ",
        browseSearchPlaceholder: "ã»ãã·ã§ã³ãæ¤ç´¢â¦",
        browseNoSearchResults: "ãã®æ¤ç´¢ã«ä¸è´ããèª­ã¿è¾¼ã¿æ¸ã¿ã»ãã·ã§ã³ã¯ã¾ã ããã¾ããã",
    browseLoadMore: "ããã«ã»ãã·ã§ã³ãèª­ã¿è¾¼ã",
    browseFailedToLoad: "ãã­ãã¤ãã¼ ã»ãã·ã§ã³ã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ããã",
    browseLinkFailed: "é¸æãããã­ãã¤ãã¼ ã»ãã·ã§ã³ã®ãªã³ã¯ã«å¤±æãã¾ããã",
    deleteCandidateActionsAccessibilityLabel: ({ title }: { title: string }) => `${title} ã®ãã®ä»ã®æä½`,
    deleteCandidateConfirmTitle: "ãã­ãã¤ãã¼ ã»ãã·ã§ã³ãåé¤ãã¾ããï¼",
    deleteCandidateConfirmMessage: ({ title, provider }: { title: string; provider: string }) => `${provider} ããã${title}ããåé¤ãã¾ããï¼ãã®æä½ã¯åã«æ»ãã¾ããã`,
    deleteCandidateFailed: "ãã­ãã¤ãã¼ ã»ãã·ã§ã³ãåé¤ã§ãã¾ããã§ããã",
  },

    workspacePresentation: {
        checkoutKinds: {
            primary: "ä¸»è¦ãã§ãã¯ã¢ã¦ã",
            git_worktree: "Git ã¯ã¼ã¯ããªã¼",
        },
    },
    sourceControlWorkspace: {
        createTitle: 'ãªã³ã¯æ¸ã¿ã¯ã¼ã¯ã¹ãã¼ã¹ãä½æ',
        createSubtitle: "ãã®ãã§ãã¯ã¢ã¦ãããªã³ã¯æ¸ã¿ã¯ã¼ã¯ã¹ãã¼ã¹ã«è¿½å ãã¦è¨­å®ãéãã¾ãã",
        otherCheckoutsTitle: "ãã®ä»ã®ãã§ãã¯ã¢ã¦ã",
        unlinkedWorktreesTitle: "æªãªã³ã¯ã®ã¯ã¼ã¯ããªã¼",
        createSessionInWorktreeTitle: 'ããã§ã»ãã·ã§ã³ãä½æ',
        adoptWorktreeTitle: "ã¯ã¼ã¯ããªã¼ãã¯ã¼ã¯ã¹ãã¼ã¹ã«è¿½å ",
    },

	  sessionInfo: {
	    // Used by Session Info screen (app/(app)/session/[id]/info.tsx)
	    title: "ã»ãã·ã§ã³æå ±",
	    killSession: "ã»ãã·ã§ã³ãçµäº",
    killSessionConfirm: "ãã®ã»ãã·ã§ã³ãçµäºãã¦ãããããã§ããï¼",
    stopSession: "ã»ãã·ã§ã³ãåæ­¢",
    stopSessionConfirm: "ãã®ã»ãã·ã§ã³ãåæ­¢ãã¦ãããããã§ããï¼",
    stopSessionControlUnavailable: "ã»ãã·ã§ã³ã®å¶å¾¡ã«æ¥ç¶ã§ãã¾ããã§ãããã»ãã·ã§ã³ã®ãã·ã³ã¨ãã¼ã¢ã³ããªã³ã©ã¤ã³ã§ãããã¨ãç¢ºèªãã¦ãããããä¸åº¦ãè©¦ããã ããã",
    archiveSession: "ã»ãã·ã§ã³ãã¢ã¼ã«ã¤ã",
    archiveSessionConfirm: "ãã®ã»ãã·ã§ã³ãã¢ã¼ã«ã¤ããã¦ãããããã§ããï¼",
    workspaceTitle: "ã¯ã¼ã¯ã¹ãã¼ã¹",
    workspaceLabel: "ã¯ã¼ã¯ã¹ãã¼ã¹",
    linkWorkspaceTitle: "ãã®ã¯ã¼ã¯ã¹ãã¼ã¹ããªã³ã¯",
    linkWorkspaceSubtitle: "ãã®ã»ãã·ã§ã³ã®ãã¹ãããªã³ã¯æ¸ã¿ã¯ã¼ã¯ã¹ãã¼ã¹ãä½æãããã®è¨­å®ãéãã¾ãã",
    openWorkspaceTitle: "ã¯ã¼ã¯ã¹ãã¼ã¹ãéã",
    openWorkspaceSubtitle: "ãªã³ã¯æ¸ã¿ã¯ã¼ã¯ã¹ãã¼ã¹ã®è©³ç´°ã¨è¨­å®ãéãã¾ãã",
    createWorktreeTitle: "worktree ãä½æ",
    createWorktreeSubtitle: "ãã®ãªã³ã¯æ¸ã¿ã¯ã¼ã¯ã¹ãã¼ã¹ã§ Git worktree ãä½æããæ°ããã»ãã·ã§ã³ãéå§ãã¾ãã",
    locationLabel: "å ´æ",
    checkoutLabel: "ãã§ãã¯ã¢ã¦ã",
    happySessionIdCopied:
      "Happier ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    failedToCopySessionId: "Happier ã»ãã·ã§ã³ ID ã®ã³ãã¼ã«å¤±æãã¾ãã",
    happySessionId: "Happier ã»ãã·ã§ã³ ID",
    claudeCodeSessionId: "Claude Code ã»ãã·ã§ã³ ID",
    claudeCodeSessionIdCopied:
      "Claude Code ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    aiProfile: "AIãã­ãã¡ã¤ã«",
    aiProvider: "AIãã­ãã¤ãã¼",
    failedToCopyClaudeCodeSessionId:
      "Claude Code ã»ãã·ã§ã³ ID ã®ã³ãã¼ã«å¤±æãã¾ãã",
    codexSessionId: "Codex ã»ãã·ã§ã³ ID",
    codexSessionIdCopied:
      "Codex ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    failedToCopyCodexSessionId: "Codex ã»ãã·ã§ã³ ID ã®ã³ãã¼ã«å¤±æãã¾ãã",
    opencodeSessionId: "OpenCode ã»ãã·ã§ã³ ID",
    opencodeSessionIdCopied:
      "OpenCode ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    auggieSessionId: "Auggie ã»ãã·ã§ã³ ID",
    auggieSessionIdCopied:
      "Auggie ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    geminiSessionId: "Gemini ã»ãã·ã§ã³ ID",
    geminiSessionIdCopied:
      "Gemini ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    qwenSessionId: "Qwen Code ã»ãã·ã§ã³ ID",
    qwenSessionIdCopied:
      "Qwen Code ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    kimiSessionId: "Kimi ã»ãã·ã§ã³ ID",
    kimiSessionIdCopied: "Kimi ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    kiloSessionId: "Kilo ã»ãã·ã§ã³ ID",
    kiloSessionIdCopied: "Kilo ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    kiroSessionId: "Kiro ã»ãã·ã§ã³ ID",
    kiroSessionIdCopied: "Kiro ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    devinSessionId: "Devin ã»ãã·ã§ã³ ID",
    devinSessionIdCopied: "Devin ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    agySessionId: "Agy ã»ãã·ã§ã³ ID",
    agySessionIdCopied: "Agy ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    fxSessionId: "FX ã»ãã·ã§ã³ ID",
    fxSessionIdCopied: "FX ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    droidSessionId: "Factory Droid ã»ãã·ã§ã³ ID",
    codebuddySessionId: "CodeBuddy ã»ãã·ã§ã³ ID",
    droidSessionIdCopied: "Factory Droid ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    codebuddySessionIdCopied: "CodeBuddy ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    customAcpSessionId: "ã«ã¹ã¿ã  ACP ã»ãã·ã§ã³ ID",
    grokSessionId: "Grok ã»ãã·ã§ã³ ID",
    grokSessionIdCopied: "Grok ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    customAcpSessionIdCopied: "ã«ã¹ã¿ã  ACP ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    piSessionId: "Pi ã»ãã·ã§ã³ ID",
    piSessionIdCopied: "Pi ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    copilotSessionId: "Copilot ã»ãã·ã§ã³ ID",
    copilotSessionIdCopied:
      "Copilot ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    cursorSessionId: "Cursor ã»ãã·ã§ã³ ID",
    cursorSessionIdCopied:
      "Cursor ã»ãã·ã§ã³ ID ãã¯ãªãããã¼ãã«ã³ãã¼ãã¾ãã",
    metadataCopied: "ã¡ã¿ãã¼ã¿ãã¯ãªãããã¼ãã«ã³ãã¼ããã¾ãã",
    failedToCopyMetadata: "ã¡ã¿ãã¼ã¿ã®ã³ãã¼ã«å¤±æãã¾ãã",
    failedToKillSession: "ã»ãã·ã§ã³ã®çµäºã«å¤±æãã¾ãã",
    failedToStopSession: "ã»ãã·ã§ã³ã®åæ­¢ã«å¤±æãã¾ãã",
    failedToArchiveSession: "ã»ãã·ã§ã³ã®ã¢ã¼ã«ã¤ãã«å¤±æãã¾ãã",
    connectionStatus: "æ¥ç¶ç¶æ",
    created: "ä½ææ¥æ",
    lastUpdated: "æçµæ´æ°",
    sequence: "ã·ã¼ã±ã³ã¹",
    quickActions: "ã¯ã¤ãã¯ã¢ã¯ã·ã§ã³",
    markSessionRead: "æ¢èª­ã«ãã",
    markSessionReadSubtitle: "ãã®ã»ãã·ã§ã³ã®æªèª­è¡¨ç¤ºãè§£é¤",
    markSessionUnread: "æªèª­ã«ãã",
    markSessionUnreadSubtitle: "ãã®ã»ãã·ã§ã³ãæªèª­ãªã¹ãã«æ®ãã¾ã",
    keepInAttention: "ãç¢ºèªãå¿è¦ãã«æ®ã",
    keepInAttentionSubtitle: "æ¢èª­ã«ãã¦ãããã«æ®ãã¾ã",
    removeFromAttention: "ãç¢ºèªãå¿è¦ãããå¤ã",
    removeFromAttentionSubtitle: "æ¢èª­ã«ãªã£ãããªã¹ãã®ä¸ã«æ»ãã¾ã",
    executionRunsSubtitle: "ãã®ã»ãã·ã§ã³ã®å®è¡ãè¡¨ç¤º",
    automationsTitle: "ãªã¼ãã¡ã¼ã·ã§ã³",
    automationsSubtitle: "ãã®ã»ãã·ã§ã³ã®ã¹ã±ã¸ã¥ã¼ã«æ¸ã¿ã¡ãã»ã¼ã¸ãç®¡ç",
    viewSessionLogTitle: "ã»ãã·ã§ã³ã­ã°ãè¡¨ç¤º",
    viewSessionLogSubtitle: "ãã®ã»ãã·ã§ã³ã®ã©ã¤ãã­ã°æ«å°¾ãéã",
    pinSession: "ã»ãã·ã§ã³ããã³çã",
        unpinSession: "ãã³çãè§£é¤",
        pinLimitExceeded: ({ count }: { count: number }) => `${count.toLocaleString()} ä»¶ã¾ã§ã»ãã·ã§ã³ããã³çãã§ãã¾ããå¥ã®ã»ãã·ã§ã³ã®ãã³çããè§£é¤ãã¦ãããä¸åº¦ãè©¦ããã ããã`,
    copyResumeCommand: "åéã³ãã³ããã³ãã¼",
    resumeCommand: ({ sessionId }: { sessionId: string }) => `happier resume ${sessionId}`,
    viewMachine: "ãã·ã³ãè¡¨ç¤º",
    viewMachineSubtitle: "ãã·ã³ã®è©³ç´°ã¨ã»ãã·ã§ã³ãè¡¨ç¤º",
    killSessionSubtitle: "ã»ãã·ã§ã³ãå³åº§ã«çµäº",
    stopSessionSubtitle: "ã»ãã·ã§ã³ãã­ã»ã¹ãåæ­¢",
    archiveSessionSubtitle: "ãã®ã»ãã·ã§ã³ãã¢ã¼ã«ã¤ãã¸ç§»å",
    archivedSessions: "ã¢ã¼ã«ã¤ãæ¸ã¿ã»ãã·ã§ã³",
    inactiveAndArchivedSessions: "éã¢ã¯ãã£ãã¨ã¢ã¼ã«ã¤ãæ¸ã¿ã®ã»ãã·ã§ã³",
    unarchiveSession: "ã¢ã¼ã«ã¤ãè§£é¤",
    unarchiveSessionConfirm: "ãã®ã»ãã·ã§ã³ã®ã¢ã¼ã«ã¤ããè§£é¤ãã¦ãããããã§ããï¼",
    unarchiveSessionSubtitle: "ãã®ã»ãã·ã§ã³ãéã¢ã¯ãã£ãã«æ»ã",
    failedToUnarchiveSession: "ã»ãã·ã§ã³ã®ã¢ã¼ã«ã¤ãè§£é¤ã«å¤±æãã¾ãã",
    metadata: "ã¡ã¿ãã¼ã¿",
    host: "ãã¹ã",
    path: "ãã¹",
    operatingSystem: "ãªãã¬ã¼ãã£ã³ã°ã·ã¹ãã ",
    processId: "ãã­ã»ã¹ID",
    happyHome: "Happier ã®ãã¼ã ",
    attachFromTerminal: "ã¿ã¼ããã«ããã¢ã¿ãã",
    tmuxTarget: "tmux ã¿ã¼ã²ãã",
    tmuxFallback: "tmux ãã©ã¼ã«ããã¯",
    copyMetadata: "ã¡ã¿ãã¼ã¿ãã³ãã¼",
    copyDebugInformation: "æå ±ãã³ãã¼",
    sessionInformation: "ã»ãã·ã§ã³æå ±",
    happierSessionId: "Happier ã»ãã·ã§ã³ ID",
    providerSessionId: ({ provider }: { provider: string }) => `${provider} ã»ãã·ã§ã³ ID`,
    debugInformationCopyLabel: "æå ±",
    providerSessionLogs: ({ provider }: { provider: string }) => `${provider} ã»ãã·ã§ã³ã­ã°`,
    agentState: "ã¨ã¼ã¸ã§ã³ãç¶æ",
    rawJsonDevMode: "çJSONï¼éçºèã¢ã¼ãï¼",
    sessionStatus: "ã»ãã·ã§ã³ã¹ãã¼ã¿ã¹",
    fullSessionObject: "ã»ãã·ã§ã³ãªãã¸ã§ã¯ãå¨ä½",
    controlledByUser: "ã¦ã¼ã¶ã¼ã«ããå¶å¾¡",
    pendingRequests: "ä¿çä¸­ã®ãªã¯ã¨ã¹ã",
    activity: "ã¢ã¯ãã£ããã£",
    thinking: "æèä¸­",
    thinkingSince: "æèéå§æå»",
    thinkingLevel: "æèã¬ãã«",
    peerReportFrom: ({ name }: { name: string }) => `${name} ããã®ã¬ãã¼ã`,
    peerMessageFrom: ({ name }: { name: string }) => `${name} ããã®ã¡ãã»ã¼ã¸`,
    peerUnnamedSender: "å¥ã®ã¨ã¼ã¸ã§ã³ã",
    cliVersion: "CLIãã¼ã¸ã§ã³",
    cliVersionOutdated: "CLIã®æ´æ°ãå¿è¦",
    cliVersionOutdatedMessage: ({
      currentVersion,
      requiredVersion,
    }: {
      currentVersion: string;
      requiredVersion: string;
    }) =>
      `ãã¼ã¸ã§ã³ ${currentVersion} ãã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã${requiredVersion} ä»¥éã«æ´æ°ãã¦ãã ãã`,
    updateCliInstructions:
      "happier self update ãå®è¡ãã¦ãã ãã",
    deleteSession: "ã»ãã·ã§ã³ãåé¤",
    deleteSessionSubtitle: "ãã®ã»ãã·ã§ã³ãå®å¨ã«åé¤",
    deleteSessionConfirm: "ã»ãã·ã§ã³ãå®å¨ã«åé¤ãã¾ããï¼",
    deleteSessionWarning:
      "ãã®æä½ã¯åãæ¶ãã¾ããããã®ã»ãã·ã§ã³ã«é¢é£ãããã¹ã¦ã®ã¡ãã»ã¼ã¸ã¨ãã¼ã¿ãå®å¨ã«åé¤ããã¾ãã",
    stopAndDeleteSession: "åæ­¢ãã¦åé¤",
    stopAndDeleteSessionWarning: "ã»ãã·ã§ã³ãåæ­¢ãããã¹ã¦ã®ã¡ãã»ã¼ã¸ã¨ãã¼ã¿ãå®å¨ã«åé¤ãã¾ãããã®æä½ã¯åãæ¶ãã¾ããã",
    failedToDeleteSession: "ã»ãã·ã§ã³ã®åé¤ã«å¤±æãã¾ãã",
    sessionDeleted: "ã»ãã·ã§ã³ãæ­£å¸¸ã«åé¤ããã¾ãã",
    manageSharing: "å±æãç®¡ç",
    manageSharingSubtitle: "åéã¨ã»ãã·ã§ã³ãå±æããããå¬éãªã³ã¯ãä½æ",
    renameSession: "ã»ãã·ã§ã³åãå¤æ´",
    renameSessionSubtitle: "ãã®ã»ãã·ã§ã³ã®è¡¨ç¤ºåãå¤æ´ãã¾ã",
    renameSessionPlaceholder: "ã»ãã·ã§ã³åãå¥å...",
    forkSession: "ã»ãã·ã§ã³ãåå²",
    forkSessionSubtitle: "ææ°ã®ã³ã³ãã­ã¹ãããæ°ããã»ãã·ã§ã³ãä½æãã¾ã",
    newSessionSameSetup: "åãè¨­å®ã§æ°ããã»ãã·ã§ã³",
    newSessionSameSetupSubtitle: "ãã®ã»ãã·ã§ã³ã®ãã·ã³ããã©ã«ããã¨ã³ã¸ã³ãã¢ãã«ãã»ãã·ã§ã³ãªãã·ã§ã³ãåå©ç¨ãã¾ãã",
    failedToRenameSession: "ã»ãã·ã§ã³åã®å¤æ´ã«å¤±æãã¾ãã",
    failedToMarkSessionRead: "ã»ãã·ã§ã³ãæ¢èª­ã«ã§ãã¾ããã§ãã",
    failedToMarkSessionUnread: "ã»ãã·ã§ã³ãæªèª­ã«ã§ãã¾ããã§ãã",
    sessionRenamed: "ã»ãã·ã§ã³åãå¤æ´ãã¾ãã",
  },

  components: {
    emptyMainScreen: {
      // Used by SessionGettingStartedGuidance component
      readyToCode: "ã³ã¼ãã£ã³ã°ãå§ãã¾ããï¼",
      installCli: "Happier CLIãã¤ã³ã¹ãã¼ã«",
      runIt: "å®è¡ãã",
      scanQrCode: "QRã³ã¼ããã¹ã­ã£ã³",
      openCamera: "ã«ã¡ã©ãéã",
      runCommand: "$ happier",
    },
    emptyMessages: {
      noMessagesYet: "ã¾ã ã¡ãã»ã¼ã¸ã¯ããã¾ãã",
      created: ({ time }: { time: string }) => `ä½æ ${time}`,
    },
    emptySessionsTablet: {
      noActiveSessions: "ã¢ã¯ãã£ããªã»ãã·ã§ã³ã¯ããã¾ãã",
      startNewSessionDescription:
        "æ¥ç¶æ¸ã¿ã®ã©ã®ãã·ã³ã§ãæ°ããã»ãã·ã§ã³ãéå§ã§ãã¾ãã",
      startNewSessionButton: "æ°ããã»ãã·ã§ã³ãéå§",
      openTerminalToStart:
        "ã»ãã·ã§ã³ãéå§ããã«ã¯ãã³ã³ãã¥ã¼ã¿ã§æ°ããã¿ã¼ããã«ãéãã¦ãã ããã",
    },
  },

  zen: {
    title: "Zen",
    add: {
      placeholder: "ãããã¨ã¯ï¼",
    },
    home: {
      noTasksYet: "ã¾ã ã¿ã¹ã¯ã¯ããã¾ããã+ ãã¿ãããã¦è¿½å ãã¾ãã",
    },
    view: {
      workOnTask: "ã¿ã¹ã¯ã«åãçµã",
      clarify: "æç¢ºå",
      delete: "åé¤",
      linkedSessions: "ãªã³ã¯ãããã»ãã·ã§ã³",
      tapTaskTextToEdit: "ã¿ã¹ã¯ã®ãã­ã¹ããã¿ãããã¦ç·¨é",
    },
  },

  agentInput: {
      keepKeyboard: { label: "éä¿¡å¾ãã­ã¼ãã¼ããéããã¾ã¾ã«ãã" },
      historyPosition: ({ index, total }: { index: number; total: number }) => `${index} / ${total}`,
      sendOptions: {
          title: "éä¿¡ãªãã·ã§ã³",
          sendAndStartAnother: "éä¿¡ãã¦æ¬¡ãéå§",
          sendAndOpen: "éä¿¡ãã¦ã»ãã·ã§ã³ãéã",
          queue: "ã­ã¥ã¼ã«è¿½å ",
          hint: "é·æ¼ããã¦éä¿¡æ¹æ³ãé¸æ",
      },
      chipPicker: {
          selectedOptionAccessibilityLabel: ({ option }: { option: string }) => `${option}ãé¸æä¸­ã`,
      },
    suggestionGroups: {
      files: 'ãã¡ã¤ã«',
      plugins: 'ãã©ã°ã¤ã³',
      sessions: 'ã»ãã·ã§ã³',
      skills: 'ã¹ã­ã«',
      commands: 'ã³ãã³ã',
    },
    nonSteerableSend: {
      title: 'ã¨ã¼ã¸ã§ã³ãã¯å¦çä¸­ã§ã',
      modeChangeMessage: 'æ¨©éã¢ã¼ãã®å¤æ´ã¯å®è¡ä¸­ã®ã¿ã¼ã³ã«ã¯é©ç¨ã§ãã¾ããã',
      providerConfigMessage: 'ãã®ãã­ãã¤ãã¼è¨­å®ã®å¤æ´ã¯å®è¡ä¸­ã®ã¿ã¼ã³ã«ã¯é©ç¨ã§ãã¾ããã',
      specialCommandMessage: 'ãã®ã³ãã³ãã¯ã¢ã¯ãã£ããªã¿ã¼ã³ä¸­ã«ã¯å®è¡ã§ãã¾ããã',
      interruptAndSend: 'ä¸­æ­ãã¦ä»ããéä¿¡',
      applySettingAndSteer: 'è¨­å®ãé©ç¨ãã¦ä»ããéä¿¡',
      applyNamedSettingAndSteer: ({ setting, value }: { setting: string; value: string }) => `${setting} â ${value} ãé©ç¨ãã¦ä»ããéä¿¡`,
      steerWithoutApplying: 'é©ç¨ããã«ä»ããéä¿¡ï¼æ¬¡ã®ã¡ãã»ã¼ã¸ã§é©ç¨ï¼',
      queueForAfterTurn: 'ã¿ã¼ã³çµäºå¾ã«ã­ã¥ã¼ã¸',
    },
    dropToAttach: "ãã­ãããã¦æ·»ä»",
    providerUsage: {
      title: "ãã­ãã¤ãã¼ä½¿ç¨é",
      titleForProvider: ({ provider }: { provider: string }) => `${provider} ä½¿ç¨é`,
      activeAccount: ({ account }: { account: string }) => `ã¢ã«ã¦ã³ã: ${account}`,
      accessibilityLabel: ({ value }: { value: string }) =>
        `ãã­ãã¤ãã¼ä½¿ç¨é: ${value}`,
      remaining: ({ percent }: { percent: string }) => `æ®ã ${percent}`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `æ®ã ${percent} Â· ${reset} å¾ã«ãªã»ãã`,
      usedCount: ({ used, limit }: { used: string; limit: string }) =>
        `${used}/${limit} ä½¿ç¨æ¸ã¿`,
      duration: {
        now: "ä»",
        outdated: "å¤ã",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}æ¥ ${hours}æé`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}æé ${minutes}å`,
        hours: ({ hours }: { hours: number }) => `${hours}æé`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}å`,
      },
    },
    usageOverflow: {
      accessibilityLabel: "éè¡¨ç¤ºã®ä½¿ç¨éè©³ç´°ãè¡¨ç¤º",
    },
    envVars: {
      title: "ç°å¢å¤æ°",
      titleWithCount: ({ count }: { count: number }) => `ç°å¢å¤æ° (${count})`,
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
      title: "æ¨©éã¢ã¼ã",
      effectiveLabel: ({ label }: { label: string }) => `é©ç¨ä¸­: ${label}`,
      nativeModeOverrides: ({ mode }: { mode: string }) => `ã¨ã¼ã¸ã§ã³ãã¢ã¼ã ${mode} ããã®æ¨©éè¨­å®ããåªåããã¾ããæ¨©éè¨­å®ãä½¿ãã«ã¯ã¢ã¼ãã®ä¸æ¸ããè§£é¤ãã¦ãã ããã`,
            usePermissionSetting: 'æ¨©éè¨­å®ãä½¿ç¨',
      default: "ããã©ã«ã",
      readOnly: "èª­ã¿åãå°ç¨",
      acceptEdits: "ç·¨éãè¨±å¯",
      safeYolo: "ãªã¼ã",
      yolo: "YOLO",
      plan: "ãã©ã³ã¢ã¼ã",
      bypassPermissions: "Yoloã¢ã¼ã",
      badgeAccept: "è¨±å¯",
      badgePlan: "ãã©ã³",
      badgeReadOnly: "èª­ã¿åãå°ç¨",
      badgeSafeYolo: "ãªã¼ã",
      badgeYolo: "YOLO",
      badgeAcceptAllEdits: "ãã¹ã¦ã®ç·¨éãè¨±å¯",
      badgeBypassAllPermissions: "ãã¹ã¦ã®æ¨©éããã¤ãã¹",
      badgePlanMode: "ãã©ã³ã¢ã¼ã",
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
      customAcp: "ã«ã¹ã¿ã  ACP",
      pi: "Pi",
      copilot: "Copilot",
      cursor: "Cursor",
      grok: "Grok",
    },
    auggieIndexingChip: {
      on: "ã¤ã³ããã¯ã¹æå¹",
      off: "ã¤ã³ããã¯ã¹ç¡å¹",
    },
    model: {
      title: "ã¢ãã«",
      useCliSettings: "CLIè¨­å®ãä½¿ç¨",
      configureInCli: "CLIã®è¨­å®ã§ã¢ãã«ãæ§æ",
      running: ({ model }: { model: string }) => `å®è¡ä¸­: ${model}`,
      lastUsed: ({ model }: { model: string }) => `ååä½¿ç¨: ${model}`,
      lastReported: ({ model }: { model: string }) => `æçµå ±å: ${model}`,
      applyTimingNextMessage: "æ¬¡ã®ã¡ãã»ã¼ã¸ããé©ç¨ããã¾ã",
      applyTimingNewSession: "æ°ããã»ãã·ã§ã³ãéå§ããã¨ãã«é©ç¨ããã¾ã",
      selectedForResume: "ãã®ã»ãã·ã§ã³ãåéããã¨ãé¸æããã¢ãã«ãä½¿ç¨ããã¾ãã",
      extendedContextToggleLabel: '1Mã³ã³ãã­ã¹ã',
      extendedContextToggleDescription: 'ãã®ã¢ãã«ã§æ¡å¼µããã100ä¸ãã¼ã¯ã³ã®ã³ã³ãã­ã¹ãã¦ã£ã³ãã¦ãä½¿ç¨ãã¾ãã',
      extendedContextLabel: ({ model }: { model: string }) => `${model} (1M)`,
      customDescription: "ä¸è¦§ã«ãªãã¢ãã«IDãä½¿ç¨ãã¾ãã",
      customPromptBody: "ã¢ãã«IDãå¥åãã¦ãã ãã",
      customPlaceholder: "ä¾: claude-3.5-sonnet",
    },
    codexPermissionMode: {
      title: "æ¨©éã¢ã¼ã",
      default: "CLIè¨­å®",
      plan: "ãã©ã³ã¢ã¼ã",
      readOnly: "èª­ã¿åãå°ç¨ã¢ã¼ã",
      safeYolo: "ãªã¼ã",
      yolo: "YOLO",
      badgePlan: "ãã©ã³",
      badgeReadOnly: "èª­ã¿åãå°ç¨ã¢ã¼ã",
      badgeSafeYolo: "ãªã¼ã",
      badgeYolo: "YOLO",
    },
    codexModel: {
      title: "CODEXã¢ãã«",
      gpt5CodexLow: "gpt-5-codex ä½",
      gpt5CodexMedium: "gpt-5-codex ä¸­",
      gpt5CodexHigh: "gpt-5-codex é«",
      gpt5Minimal: "GPT-5 æå°",
      gpt5Low: "GPT-5 ä½",
      gpt5Medium: "GPT-5 ä¸­",
      gpt5High: "GPT-5 é«",
    },
    geminiPermissionMode: {
      title: "GEMINIæ¨©éã¢ã¼ã",
      default: "ããã©ã«ã",
      readOnly: "èª­ã¿åãå°ç¨ã¢ã¼ã",
      safeYolo: "ã»ã¼ãYOLO",
      yolo: "YOLO",
      badgeReadOnly: "èª­ã¿åãå°ç¨ã¢ã¼ã",
      badgeSafeYolo: "ã»ã¼ãYOLO",
      badgeYolo: "YOLO",
    },
    geminiModel: {
      title: "GEMINIã¢ãã«",
      gemini25Pro: {
        label: "Gemini 2.5 Pro",
        description: "æé«æ§è½",
      },
      gemini25Flash: {
        label: "Gemini 2.5 Flash",
        description: "é«éã»å¹çç",
      },
      gemini25FlashLite: {
        label: "Gemini 2.5 Flash Lite",
        description: "æé",
      },
    },
    context: {
      remaining: ({ percent }: { percent: number }) => `æ®ã ${percent}%`,
      badgeLabel: "ã³ã³ãã­ã¹ã",
      windowTitle: "ã³ã³ãã­ã¹ãã¦ã£ã³ãã¦",
      usedDetail: ({
        percent,
        used,
        total,
      }: {
        percent: string;
        used: string;
        total: string;
      }) => `${percent} â¢ ${used}/${total} ã®ã³ã³ãã­ã¹ããä½¿ç¨`,
      description: "å¿è¦ã«å¿ãã¦ã³ã³ãã­ã¹ããèªåçã«å§ç¸®ãã¾ãã",
    },
    suggestion: {
      fileLabel: "ãã¡ã¤ã«",
      folderLabel: "ãã©ã«ã",
    },
    mode: {
      sectionTitle: "ã¢ã¼ã",
      badge: ({ name }: { name: string }) => `ã¢ã¼ã: ${name}`,
      badgePending: ({ name }: { name: string }) => `ã¢ã¼ã: ${name} (ä¿çä¸­)`,
      refreshModesA11y: "ã¢ã¼ããæ´æ°",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `ä¿çä¸­: ${from} ãã ${to} ã«åãæ¿ãä¸­`,
      currentMode: ({ name }: { name: string }) => `ç¾å¨: ${name}`,
      loadingModes: "ã¢ã¼ããèª­ã¿è¾¼ã¿ä¸­â¦",
      refreshingModes: "ã¢ã¼ããæ´æ°ä¸­â¦",
      useDefaultModeHint: "ãã®ã¨ã¼ã¸ã§ã³ãã®ããã©ã«ãã¢ã¼ããä½¿ç¨ãã¾ãã",
      startIn: ({ name }: { name: string }) => `éå§: ${name}`,
      build: "ãã«ã",
      buildDescription: "ããã©ã«ãã®åä½",
      plan: "ãã©ã³",
      planDescription: "æåã«èãã",
    },
    acp: {
      modeSectionTitle: "ã¢ã¼ã",
      refreshModesA11y: "ã¢ã¼ããæ´æ°",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `ä¿çä¸­: ${from} ãã ${to} ã«åãæ¿ãä¸­`,
      currentMode: ({ name }: { name: string }) => `ç¾å¨: ${name}`,
      loadingModes: "ã¢ã¼ããèª­ã¿è¾¼ã¿ä¸­â¦",
      refreshingModes: "ã¢ã¼ããæ´æ°ä¸­â¦",
      useDefaultModeHint: "ãã®ã¨ã¼ã¸ã§ã³ãã®ããã©ã«ãã¢ã¼ããä½¿ç¨ãã¾ãã",
      startIn: ({ name }: { name: string }) => `éå§: ${name}`,
      optionsSectionTitle: "ãªãã·ã§ã³",
      currentValue: ({ value }: { value: string }) => `ç¾å¨: ${value}`,
      optionOverriddenBy: ({ name }: { name: string }) => `${name} ã«ããä¸æ¸ã`,
      pendingValue: ({
        current,
        requested,
      }: {
        current: string;
        requested: string;
      }) => `ä¿çä¸­: ${current} â ${requested}`,
    },
    actionMenu: {
      title: "æä½",
      files: "ãã¡ã¤ã«",
      stop: "åæ­¢",
    },
    noMachinesAvailable: "ãã·ã³ãªã",
  },

  machineLauncher: {
    showLess: "æãããã",
    showAll: ({ count }: { count: number }) => `ãã¹ã¦è¡¨ç¤º (${count}ãã¹)`,
    enterCustomPath: "ã«ã¹ã¿ã ãã¹ãå¥å",
    offlineUnableToSpawn: "ãªãã©ã¤ã³ã®ããæ°ããã»ãã·ã§ã³ãçæã§ãã¾ãã",
  },

  sidebar: {
    sessionsTitle: "Happier",
  },

  toolView: {
    open: "è©³ç´°ãéã",
    expand: "å±é/æãããã¿",
    input: "å¥å",
    output: "åºå",
    payloadTruncated: "ããã©ã¼ãã³ã¹ã®ããå¤§ããªãã¤ã­ã¼ããåãè©°ãã¾ããã",
    showFullPayload: "å®å¨ãªãã¤ã­ã¼ããè¡¨ç¤º",
    showLessPayload: "å°ãªãè¡¨ç¤º",
  },

  tools: {
    common: {
      more: ({ count }: { count: number }) => `+${count} ä»¶`,
      elapsedSeconds: ({ seconds }: { seconds: string }) => `${seconds}s`,
      unknownToolTitle: "ãã¼ã«",
    },
    taskOutputView: {
      waitingForTask: "ããã¯ã°ã©ã¦ã³ãã¿ã¹ã¯ã®å®äºãå¾ã£ã¦ãã¾ãã",
    },
    taskStopView: {
      stoppedCommandLabel: "åæ­¢ããã³ãã³ã",
    },
    bashView: {
      backgroundNotice: "ããã¯ã°ã©ã¦ã³ãã«éãã¾ããããã®ã¹ãããã¯å®äºãå¾ã¡ã¾ããã",
      commandDiffTitle: "çã®ã³ãã³ã",
      commandDiffHint:
        "èª­ã¿ããããããããã³ãã³ãã®ãã¬ãã¥ã¼ã§ã¯ç­ãç°å¢ã¯ãªã¼ã³ã¢ããã®æ¥é ­è¾ãé ãã¦ãã¾ããå®å¨ãªçã®ã³ãã³ãã¯ä¸ã«è¡¨ç¤ºããã¾ãã",
    },
    webFetch: {
      httpStatus: ({ status }: { status: number }) => `HTTP ${status}`,
    },
    codeSearch: {
      aggregateMatchUnavailable: '1ä»¶ã®ä¸è´ãè©³ç´°ã¯æä¾ããã¾ããã§ããã',
      aggregateMatchesUnavailable: ({ count }: { count: number }) => `${count}ä»¶ã®ä¸è´ãè©³ç´°ã¯æä¾ããã¾ããã§ããã`,
      aggregateFilesUnavailable: ({ count }: { count: number }) => `${count}ä»¶ã®ãã¡ã¤ã«ãè©³ç´°ã¯æä¾ããã¾ããã§ããã`,
      detailsUnavailable: "æ¤ç´¢ã¯å®äºãã¾ããããè©³ç´°ã¯æä¾ããã¾ããã§ããã",
      truncated: "çµæã¯çç¥ããã¦ããå¯è½æ§ãããã¾ãã",
    },
    fullView: {
      description: "èª¬æ",
      inputParams: "å¥åãã©ã¡ã¼ã¿",
      output: "åºå",
      error: "ã¨ã©ã¼",
      completed: "ãã¼ã«ãæ­£å¸¸ã«å®äºãã¾ãã",
      noOutput: "åºåãããã¾ãã",
      running: "ãã¼ã«ãå®è¡ä¸­...",
      debug: "ãããã°",
      show: "è¡¨ç¤º",
      hide: "éè¡¨ç¤º",
      rawJsonDevMode: "Raw JSON (éçºã¢ã¼ã)",
    },
    agentTeamView: {
      team: "ãã¼ã ",
      member: "ã¡ã³ãã¼",
      type: "ç¨®é¡",
      content: "åå®¹",
      status: "ç¶æ",
      description: "èª¬æ",
    },
    subAgentRunView: {
      planTitle: "è¨ç»",
      delegateTitle: "å§ä»»",
      reviewDigestTitle: "ã¬ãã¥ã¼è¦ç´",
    },
  workflowActivityView: {
      untitled: "ã¯ã¼ã¯ãã­ã¼",
      loading: "èª­ã¿è¾¼ã¿ä¸­â¦",
      unavailable: "è©³ç´°ãåå¾ã§ãã¾ãã",
      noDetail: "ããä»¥ä¸ã®è©³ç´°ã¯ããã¾ãã",
      statusActive: "å®è¡ä¸­",
      statusComplete: "å®äº",
      statusFailed: "å¤±æ",
      statusStopped: "åæ­¢",
      statusInterrupted: "ä¸­æ­",
      statusBlocked: "ãã­ãã¯",
      statusCancelled: "ã­ã£ã³ã»ã«",
      statusUnknown: "ä¸æ",
      phaseUntitled: "ãã§ã¼ãº",
      phaseActivity: "ã¢ã¯ãã£ããã£",
      phaseComplete: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} å®äº`,
      phaseActive: ({ count }: { count: number }) => `${count} ã¢ã¯ãã£ã`,
      phaseFailed: ({ count }: { count: number }) => `${count} å¤±æ`,
      phaseBlocked: ({ count }: { count: number }) => `${count} ãã­ãã¯`,
      phasePending: ({ count }: { count: number }) => `${count} ä¿ç`,
      phaseSummary: ({ index, total, complete, agents }: { index: number; total: number; complete: number; agents: number }) => `ãã§ã¼ãº ${index} / ${total} Â· ${complete}/${agents} ã¨ã¼ã¸ã§ã³ã`,
      agentFraction: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} ã¨ã¼ã¸ã§ã³ã`,
      agentsCount: ({ count }: { count: number }) => `${count} ã¨ã¼ã¸ã§ã³ã`,
      tokens: ({ tokens }: { tokens: string }) => `${tokens} ãã¼ã¯ã³`,
      toolCalls: ({ count }: { count: number }) => `${count} ãã¼ã«`,
      showMore: ({ count }: { count: number }) => `è¡¨ç¤º ${count}`,
      detailShowMore: 'ãã£ã¨è¦ã',
      detailShowLess: 'æãããã',
  },
    changeTitleView: {
      titleLabel: "ã¿ã¤ãã«",
    },
    enterPlanMode: {
      title: "ãã©ã³ã¢ã¼ãã«å¥ãã¾ãã",
      body:
        "ã¨ã¼ã¸ã§ã³ãã¯ãå®è¡åã«æ§é åããããã©ã³ãæç¤ºãã¾ããæºåãã§ããããã©ã³ã¢ã¼ããçµäºããããå¤æ´ãä¾é ¼ã§ãã¾ãã",
    },
    structuredResult: {
      exit: "çµäºã³ã¼ã",
      stdout: "æ¨æºåºå",
      stderr: "æ¨æºã¨ã©ã¼",
      diff: "å·®å",
      result: "çµæ",
      items: "é ç®",
      more: ({ count }: { count: number }) => `+${count} ä»¶`,
    },
    taskLikeSummary: {
      createTaskWithSubject: ({ subject }: { subject: string }) => `ãµãã¨ã¼ã¸ã§ã³ããä½æ: ${subject}`,
      createTask: "ãµãã¨ã¼ã¸ã§ã³ããä½æ",
      listTasks: "ãµãã¨ã¼ã¸ã§ã³ããä¸è¦§è¡¨ç¤º",
      updateTaskWithIdStatus: ({ id, status }: { id: string; status: string }) => `ãµãã¨ã¼ã¸ã§ã³ã ${id} ãæ´æ° â ${status}`,
      updateTaskWithId: ({ id }: { id: string }) => `ãµãã¨ã¼ã¸ã§ã³ã ${id} ãæ´æ°`,
      updateTask: "ãµãã¨ã¼ã¸ã§ã³ããæ´æ°",
    },
    taskView: {
      moreTools: ({ count }: { count: number }) => `ããã« ${count} åã®ãã¼ã«`,
    },
    workspaceIndexingPermission: {
      defaultTitle: "ã¯ã¼ã¯ã¹ãã¼ã¹ã®ã¤ã³ããã¯ã¹ä½æ",
      description:
        "ã¤ã³ããã¯ã¹ä½æã«ãããã¨ã¼ã¸ã§ã³ããã³ã¼ããã¼ã¹ãããéãæ¤ç´¢ããããæ­£ç¢ºãªåç­ãæä¾ã§ãã¾ããã¯ã¼ã¯ã¹ãã¼ã¹åã®ãã¡ã¤ã«ãã¹ã­ã£ã³ããå ´åãããã¾ãã",
      optionFallback: "ãªãã·ã§ã³",
      chooseOptionHint: "ç¶è¡ããã«ã¯ãä¸ã®ãªãã·ã§ã³ãé¸æãã¦ãã ããã",
    },
    acpHistoryImport: {
      title: "ã»ãã·ã§ã³å±¥æ­´ãã¤ã³ãã¼ããã¾ããï¼",
      defaultNote:
        "ãã®ã»ãã·ã§ã³å±¥æ­´ã¯ãHappier ã«æ¢ã«ããåå®¹ã¨ç°ãªãã¾ããã¤ã³ãã¼ãããã¨éè¤ãä½æãããå¯è½æ§ãããã¾ãã",
      counts: {
        local: ({ count }: { count: number }) => `ã­ã¼ã«ã«: ${count}`,
        remote: ({ count }: { count: number }) => `ãªã¢ã¼ã: ${count}`,
      },
      preview: {
        localTail: "ã­ã¼ã«ã«ï¼æ«å°¾ï¼",
        remoteTail: "ãªã¢ã¼ãï¼æ«å°¾ï¼",
        unknownRole: "ä¸æ",
      },
      actions: {
        import: "ã¤ã³ãã¼ã",
        skip: "ã¹ã­ãã",
      },
    },
    askUserQuestion: {
        submit: "åç­ãéä¿¡",
        dismiss: 'è³ªåãéãã',
        dismissed: 'è³ªåãéãã¾ãã',
        submissionFailures: {
            unconfirmed: "Happier ã¯åç­ãç¢ºèªã§ãã¾ããã§ãããåè©¦è¡ããããClaude ã¿ã¼ããã«ãéãã¦åç­ãç¢ºèªãã¦ãã ããã",
            update: "Happier CLI ãæ´æ°ãã¦ãããä¸åº¦ãè©¦ããã ããã",
            reconnect: "ãã®ã»ãã·ã§ã³ã«åæ¥ç¶ãã¦ãããä¸åº¦ãè©¦ããã ããã",
            retry: "åç­ãåãä»ãããã¾ããã§ãããåå®¹ãç¢ºèªãã¦ãããä¸åº¦ãè©¦ããã ããã",
        },
      claudeDialogNotice: {
        header: "Claude ã®ãã¤ã¢ã­ã°",
        question: "Claude ããã¤ã¢ã­ã°ãè¡¨ç¤ºãã¦ãã¾ããã¿ã¼ããã«ãéãã¦åå®¹ãç¢ºèªããç¶è¡æ¹æ³ãé¸æãã¦ãã ããã",
        openTerminal: "ã¿ã¼ããã«ãéã",
        description: "Claude ã®ã¿ã¼ããã«ã§ãã¤ã¢ã­ã°ãç¢ºèªãã¦åç­ãã¾ãã",
      },
      multipleQuestions: ({ count }: { count: number }) => `${count}ä»¶ã®è³ªå`,
      other: "ãã®ä»",
      otherDescription: "èªåã®åç­ãå¥å",
      otherPlaceholder: "åç­ãå¥å...",
    },
    exitPlanMode: {
    selectionLimit: ({ count }: { count: number }) => `æå¤§${count}ä»¶ã¾ã§é¸æã§ãã¾ããå¥ã®åç­ãé¸ã¶ã«ã¯ã1ä»¶é¸æãè§£é¤ãã¦ãã ããã`,
      approve: "ãã©ã³ãæ¿èª",
      reject: "æå¦",
      requestChanges: "å¤æ´ãä¾é ¼",
      planMissing:
        "ãã©ã³ã®æ¬æãæä¾ããã¦ãã¾ãããç´åã®ã¡ãã»ã¼ã¸åã®ãã©ã³ãç¢ºèªããããæ¿èªãªã¯ã¨ã¹ãã«ãã©ã³æ¬æãå«ããããã¨ã¼ã¸ã§ã³ãã«ä¾é ¼ãã¦ãã ããã",
      requestChangesPlaceholder:
        "ãã®ãã©ã³ã§å¤æ´ãããç¹ãClaudeã«ä¼ãã¦ãã ããâ¦",
      requestChangesSend: "ãã£ã¼ãããã¯ãéä¿¡",
      requestChangesEmpty: "å¤æ´ãããåå®¹ãå¥åãã¦ãã ããã",
      requestChangesFailed:
        "å¤æ´ã®ä¾é ¼ã«å¤±æãã¾ãããããä¸åº¦ãè©¦ããã ããã",
      responded: "éä¿¡ãã¾ãã",
      approvalMessage: "ãã®ãã©ã³ãæ¿èªãã¾ããå®è£ãé²ãã¦ãã ããã",
      rejectionMessage:
        "ãã®ãã©ã³ãæ¿èªãã¾ãããä¿®æ­£ããããå¸æããå¤æ´ç¹ãç¢ºèªãã¦ãã ããã",
    },
    multiEdit: {
      editNumber: ({ index, total }: { index: number; total: number }) =>
        `ç·¨é ${index}/${total}`,
      replaceAll: "ãã¹ã¦ç½®æ",
      summaryEdits: ({ count }: { count: number }) => `${count}ä»¶ã®ç·¨é`,
    },
    subAgentTitle: ({ label }: { label: string }) => `${label}ã¨ã¼ã¸ã§ã³ã`,
    names: {
      task: "ã¿ã¹ã¯",
      subAgent: "ãµãã¨ã¼ã¸ã§ã³ã",
      terminal: "ã¿ã¼ããã«",
      searchFiles: "ãã¡ã¤ã«æ¤ç´¢",
      search: "æ¤ç´¢",
      searchContent: "ã³ã³ãã³ãæ¤ç´¢",
      listFiles: "ãã¡ã¤ã«ä¸è¦§",
      planProposal: "ãã©ã³ææ¡",
      readFile: "ãã¡ã¤ã«èª­ã¿åã",
      editFile: "ãã¡ã¤ã«ç·¨é",
      writeFile: "ãã¡ã¤ã«æ¸ãè¾¼ã¿",
      fetchUrl: "URLåå¾",
      readNotebook: "ãã¼ãããã¯èª­ã¿åã",
      editNotebook: "ãã¼ãããã¯ç·¨é",
      todoList: "Todoãªã¹ã",
      webSearch: "Webæ¤ç´¢",
      reasoning: "æ¨è«",
      applyChanges: "ãã¡ã¤ã«ãæ´æ°",
      viewDiff: "å·®å",
      turnDiff: "ã¿ã¼ã³å·®å",
      question: "è³ªå",
      changeTitle: "ã¿ã¤ãã«ãå¤æ´",
      switchMode: "ã¢ã¼ããåãæ¿ã",
      taskOutput: "ã¿ã¹ã¯ã®åºå",
      taskStop: "ã¿ã¹ã¯ãåæ­¢",
    },
    geminiExecute: {
      cwd: ({ cwd }: { cwd: string }) => `ð ${cwd}`,
    },
    desc: {
      terminalCmd: ({ cmd }: { cmd: string }) => `ã¿ã¼ããã«(cmd: ${cmd})`,
      searchPattern: ({ pattern }: { pattern: string }) =>
        `æ¤ç´¢(pattern: ${pattern})`,
      searchPath: ({ basename }: { basename: string }) =>
        `æ¤ç´¢(path: ${basename})`,
      fetchUrlHost: ({ host }: { host: string }) => `URLåå¾(url: ${host})`,
      editNotebookMode: ({ path, mode }: { path: string; mode: string }) =>
        `ãã¼ãããã¯ç·¨é(file: ${path}, mode: ${mode})`,
      todoListCount: ({ count }: { count: number }) =>
        `Todoãªã¹ã(count: ${count})`,
      webSearchQuery: ({ query }: { query: string }) =>
        `Webæ¤ç´¢(query: ${query})`,
      grepPattern: ({ pattern }: { pattern: string }) =>
        `grep(pattern: ${pattern})`,
      multiEditEdits: ({ path, count }: { path: string; count: number }) =>
        `${path} (${count}ä»¶ã®ç·¨é)`,
      readingFile: ({ file }: { file: string }) => `${file}ãèª­ã¿åãä¸­`,
      writingFile: ({ file }: { file: string }) => `${file}ã«æ¸ãè¾¼ã¿ä¸­`,
      modifyingFile: ({ file }: { file: string }) => `${file}ãå¤æ´ä¸­`,
      modifyingFiles: ({ count }: { count: number }) =>
        `${count}ãã¡ã¤ã«ãå¤æ´ä¸­`,
      modifyingMultipleFiles: ({
        file,
        count,
      }: {
        file: string;
        count: number;
      }) => `${file} ä»${count}ä»¶`,
      showingDiff: "å¤æ´ãè¡¨ç¤ºä¸­",
      turnDiffRecap: "ãã®ã¿ã¼ã³ã§çºçããå¤æ´ã®è¦ç´",
    },
  },

  files: {
            revealInFiles: "ãã¡ã¤ã«ã§è¡¨ç¤º",
            openChanges: "å¤æ´ãéã",
    searchPlaceholder: "ãã¡ã¤ã«ãæ¤ç´¢...",
    clearSearchA11y: "æ¤ç´¢ãã¯ãªã¢",
    createFileA11y: "ãã¡ã¤ã«ãä½æ",
    createFolderA11y: "ãã©ã«ãã¼ãä½æ",
    createFilePromptTitle: "ãã¡ã¤ã«ãä½æ",
    createFilePromptBody: "ãã­ã¸ã§ã¯ãã®ã«ã¼ãããã®ç¸å¯¾ãã¹ãå¥åãã¦ãã ããã",
    createFileInvalidPath:
      "ç¡å¹ãªãã¡ã¤ã«ãã¹ã§ããsrc/new-file.ts ã®ãããªã¯ã¼ã¯ã¹ãã¼ã¹ç¸å¯¾ãã¹ãä½¿ç¨ãã¦ãã ããã",
    createFileFailed: "ãã¡ã¤ã«ã®ä½æã«å¤±æãã¾ããã",
	    createFolderPromptTitle: "ãã©ã«ãã¼ãä½æ",
	    createFolderPromptBody: "ãã­ã¸ã§ã¯ãã®ã«ã¼ãããã®ç¸å¯¾ãã©ã«ãã¼ãã¹ãå¥åãã¦ãã ããã",
	    createFolderInvalidPath:
	      "ç¡å¹ãªãã©ã«ãã¼ãã¹ã§ããsrc/new-folder ã®ãããªã¯ã¼ã¯ã¹ãã¼ã¹ç¸å¯¾ãã¹ãä½¿ç¨ãã¦ãã ããã",
	    createFolderFailed: "ãã©ã«ãã¼ã®ä½æã«å¤±æãã¾ããã",
	    repositoryTree: {
	      actions: {
	        copyPath: "ãã¹ãã³ãã¼",
	        download: "ãã¦ã³ã­ã¼ã",
	        downloadAsZip: "ZIPã§ãã¦ã³ã­ã¼ã",
	        openWith: 'ã¢ããªã§éã',
	        share: 'å±æ',
	      },
	      dropToUpload: "ãã¡ã¤ã«ããã­ãããã¦ã¢ããã­ã¼ã",
	      rename: {
	        title: "ååãå¤æ´",
	        body: "ãã­ã¸ã§ã¯ãã®ã«ã¼ãããã®ç¸å¯¾ãã¹ã§æ°ãããã¹ãå¥åãã¦ãã ããã",
	        invalidPath:
	          "ç¡å¹ãªãã¹ã§ããsrc/new-file.ts ã®ãããªã¯ã¼ã¯ã¹ãã¼ã¹ç¸å¯¾ãã¹ãä½¿ç¨ãã¦ãã ããã",
	        failed: "ååã®å¤æ´ã«å¤±æãã¾ããã",
	        conflicts: {
	          title: "ä¿å­åã¯ãã§ã«å­å¨ãã¾ã",
	          body: ({ path }: { path: string }) => `ã${path}ãã¯ãã§ã«å­å¨ãã¾ããã©ããã¾ããï¼`,
	        },
	      },
	      deleteFolder: {
	        title: "ãã©ã«ãã¼ãåé¤ãã¾ããï¼",
	        body: ({ path }: { path: string }) =>
	          `ãã©ã«ãã¼ ${path} ã¨ãã®åå®¹ããã¹ã¦åé¤ãã¾ããï¼`,
	        confirm: "ãã©ã«ãã¼ãåé¤",
	      },
	      deleteFile: {
	        title: "ãã¡ã¤ã«ãåé¤ãã¾ããï¼",
	        body: ({ path }: { path: string }) => `ãã¡ã¤ã« ${path} ãåé¤ãã¾ããï¼`,
	      },
	      delete: {
	        failed: "åé¤ã«å¤±æãã¾ããã",
	      },
	      download: {
	        notReady: "ãã¦ã³ã­ã¼ãã¯ã¾ã å©ç¨ã§ãã¾ããã",
	      },
	    },
	    changeRow: {
	      viewDiffA11y: ({ file }: { file: string }) => `${file} ã®å·®åãè¡¨ç¤º`,
	      status: {
	        untracked: "æªè¿½è·¡ãã¡ã¤ã«",
        added: "æ°è¦ãã¡ã¤ã«",
        deleted: "åé¤ããããã¡ã¤ã«",
        renamed: "ååå¤æ´ããããã¡ã¤ã«",
        copied: "ã³ãã¼ããããã¡ã¤ã«",
        conflicted: "ç«¶åãã¡ã¤ã«",
        modified: "å¤æ´ããããã¡ã¤ã«",
      },
    },
    projectLinkPicker: {
      title: "ãã­ã¸ã§ã¯ããã¡ã¤ã«ããªã³ã¯",
      searchFailed: "æ¤ç´¢ã«å¤±æãã¾ãããããä¸åº¦ãè©¦ããã ããã",
    },
    detachedHead: "åãé¢ããã HEAD",
    branchSwitchDialog: {
      title: "ãã©ã³ããåãæ¿ã",
      body: "æªã³ãããã®å¤æ´ãããã¾ããã©ã®ããã«æ±ãã¾ããï¼",
      leaveTitle: ({ branch }: { branch: string }) => `${branch} ã«å¤æ´ãæ®ã`,
      leaveSubtitle: "ç¾å¨ã®ãã©ã³ãã«ã¹ã¿ãã·ã¥ãã¦åãæ¿ãã¾ãã",
      bringTitle: ({ branch }: { branch: string }) => `${branch} ã«å¤æ´ãæã£ã¦ãã`,
      bringSubtitle: "åãæ¿ããè©¦ã¿ãå¤æ´ãæ°ãããã©ã³ãã«å¼ãç¶ãã¾ãã",
    },
    branchMenu: {
      openA11y: "ãã©ã³ãã¡ãã¥ã¼ãéã",
      failedToLoad: "ãã©ã³ãã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ããã",
      unavailable: "ãã©ã³ãä¸è¦§ãå©ç¨ã§ãã¾ãã",
      empty: "ãã©ã³ããè¦ã¤ããã¾ãã",
      searchPlaceholder: "ãã©ã³ããæ¤ç´¢...",
      category: {
        actions: "æä½",
        branches: "ãã©ã³ã",
        worktrees: "ã¯ã¼ã¯ããªã¼",
        remote: "ãªã¢ã¼ã",
        local: "ã­ã¼ã«ã«",
        options: "ãªãã·ã§ã³",
      },
      publish: {
        title: "ãã©ã³ããå¬é",
        subtitle: "ç¾å¨ã®ãã©ã³ããä¸æµã®ãªã¢ã¼ããã©ã³ãã«ããã·ã¥ãã¾ã",
        short: "å¬é",
        failed: "ãã©ã³ãã®å¬éã«å¤±æãã¾ããã",
      },
      create: {
        title: "ãã©ã³ããä½æ",
        subtitle: ({ name }: { name: string }) => `ã${name}ããä½æ`,
        failed: "ãã©ã³ãã®ä½æã«å¤±æãã¾ããã",
      },
      switch: {
        failed: "ãã©ã³ãã®åãæ¿ãã«å¤±æãã¾ããã",
      },
      branch: {
        upstream: ({ upstream }: { upstream: string }) => `ä¸æµï¼${upstream}`,
      },
      remotes: {
        show: "ãªã¢ã¼ããã©ã³ããè¡¨ç¤º",
        hide: "ãªã¢ã¼ããã©ã³ããéè¡¨ç¤º",
        subtitle: "ä¸è¦§ã«ãªã¢ã¼ããã©ã³ããå«ãã¾ã",
      },
      worktrees: {
        createFromCurrentBranchTitle: "ç¾å¨ã®ãã©ã³ãããæ°ããã¯ã¼ã¯ããªã¼ãä½æ",
        createFromCurrentBranchSubtitle: ({ branch }: { branch: string }) =>
          `${branch} ããæ°ããã¯ã¼ã¯ããªã¼ãä½æãã¦ããã®å ´æã§ã»ãã·ã§ã³ãéå§ãã¾ãã`,
        createFromCurrentBranchDetachedSubtitle:
          "ç¾å¨ã®ãã©ã³ãããã¯ã¼ã¯ããªã¼ãä½æããåã«ãå¥ã®ãã©ã³ãã«åãæ¿ãã¦ãã ããã",
        createFromAnotherBranchTitle: "å¥ã®ãã©ã³ãããæ°ããã¯ã¼ã¯ããªã¼ãä½æ",
        createFromAnotherBranchSubtitle:
          "æ°ããã»ãã·ã§ã³ãã­ã¼ãéãã¦å¥ã®ãã©ã³ããé¸ã¶ããæ¢å­ã®ã¯ã¼ã¯ããªã¼ãåå©ç¨ãã¾ãã",
        removeTitle: "ã¯ã¼ã¯ããªã¼ãåé¤",
        removeSubtitle: ({ target }: { target: string }) =>
          `ãã®ãªãã¸ããªãã ${target} ãåé¤ãã¾ãã`,
        removeConfirmTitle: "ã¯ã¼ã¯ããªã¼ãåé¤ãã¾ããï¼",
        removeConfirmBody: ({ path }: { path: string }) =>
          `${path} ã«ããã¯ã¼ã¯ããªã¼ãåé¤ãã¾ããï¼ãã®æä½ã¯åã«æ»ãã¾ããã`,
        removeConfirmButton: "ã¯ã¼ã¯ããªã¼ãåé¤",
        pruneTitle: "å¤ãã¯ã¼ã¯ããªã¼ãæ´ç",
        pruneSubtitle: "ãã®ãªãã¸ããªã®å¤ãã¯ã¼ã¯ããªã¼ã¡ã¿ãã¼ã¿ãæ´çãã¾ãã",
        createFailed: "ã¯ã¼ã¯ããªã¼ã®ä½æã«å¤±æãã¾ããã",
        removeFailed: "ã¯ã¼ã¯ããªã¼ã®åé¤ã«å¤±æãã¾ããã",
        pruneFailed: "ã¯ã¼ã¯ããªã¼ã®æ´çã«å¤±æãã¾ããã",
      },
      pullRequests: {
        checkoutLocalTitle: "ãã«ãªã¯ã¨ã¹ãããã§ãã¯ã¢ã¦ã",
        checkoutLocalSubtitle: "PR ã¾ãã¯ãã¼ã¸ãªã¯ã¨ã¹ãã® URLãçªå·ãã¾ãã¯ checkout ã³ãã³ããè²¼ãä»ãã¾ãã",
        openWorktreeTitle: "ãã«ãªã¯ã¨ã¹ãã worktree ã§éã",
        openWorktreeSubtitle: "ãã«ãªã¯ã¨ã¹ããå¥ã® worktree ã«æºåããããã§ã»ãã·ã§ã³ãéå§ãã¾ãã",
        promptTitle: "ãã«ãªã¯ã¨ã¹ãåç§",
        promptBody: "ãã«ãªã¯ã¨ã¹ãã¾ãã¯ãã¼ã¸ãªã¯ã¨ã¹ãã® URLãçªå·ãã¾ãã¯ checkout ã³ãã³ããè²¼ãä»ãã¾ãã",
        promptPlaceholder: "https://github.com/owner/repo/pull/123",
        invalidReferenceBody: "æå¹ãªãã«ãªã¯ã¨ã¹ãã¾ãã¯ãã¼ã¸ãªã¯ã¨ã¹ãã®åç§ãå¥åãã¦ãã ããã",
        checkoutFailed: "ãã«ãªã¯ã¨ã¹ãã®ãã§ãã¯ã¢ã¦ãã«å¤±æãã¾ããã",
        worktreeFailed: "ãã«ãªã¯ã¨ã¹ãã® worktree ã®æºåã«å¤±æãã¾ããã",
      },
      indexLock: {
        title: "å¤ã Git ã­ãã¯ãåé¤ãã¾ããï¼",
        body: "Git ãã¤ã³ããã¯ã¹ã­ãã¯ãå ±åãã¾ãããä»ã® Git ã³ãã³ããå®è¡ä¸­ã§ãªããã°ãHappier ãå¤ãã­ãã¯ãåé¤ãã¦åè©¦è¡ã§ãã¾ãã",
        confirm: "ã­ãã¯ãåé¤ãã¦åè©¦è¡",
        recoveryFailed: "Git ã¤ã³ããã¯ã¹ã­ãã¯ã®åé¤ã«å¤±æãã¾ããã",
      },
      stashOverwrite: {
        title: "ãã©ã³ãã®ã¹ã¿ãã·ã¥ãä¸æ¸ããã¾ããï¼",
        body: ({ branch }: { branch: string }) =>
          `${branch} ã®ã¹ã¿ãã·ã¥ã¯æ¢ã«å­å¨ãã¾ããä¸æ¸ããã¾ããï¼`,
        confirm: "ã¹ã¿ãã·ã¥ãä¸æ¸ã",
      },
    },
    stash: {
      summaryA11y: "ã¹ã¿ãã·ã¥ã®è©³ç´°ãéã",
      summaryTitle: "ç®¡çãããã¹ã¿ãã·ã¥",
      detailsTitle: "ç®¡çãããã¹ã¿ãã·ã¥",
      empty: "ç®¡çãããã¹ã¿ãã·ã¥ã¯ããã¾ããã",
      failedToLoad: "ã¹ã¿ãã·ã¥ã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ããã",
      failedToLoadDiff: "ã¹ã¿ãã·ã¥å·®åã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ããã",
      diffTruncated: "å·®åãéä¸­ã§åãè©°ãããã¾ããï¼åºåä¸éï¼ã",
      writeDisabled: "ã½ã¼ã¹ã³ã³ãã­ã¼ã«ã®æ¸ãè¾¼ã¿æä½ãç¡å¹ã§ãã",
      noSelection: "ç¶è¡ããã«ã¯ã¹ã¿ãã·ã¥ãé¸æãã¦ãã ããã",
      selectA11y: ({ stash }: { stash: string }) => `ã¹ã¿ãã·ã¥ ${stash} ãé¸æ`,
      restore: "å¾©å",
      discard: "ç ´æ£",
      restoreFailed: "ã¹ã¿ãã·ã¥ã®å¾©åã«å¤±æãã¾ããã",
      discardFailed: "ã¹ã¿ãã·ã¥ã®ç ´æ£ã«å¤±æãã¾ããã",
      restoreConfirm: {
        title: "ã¹ã¿ãã·ã¥ããå¤æ´ãå¾©åãã¾ããï¼",
        body: "ã¹ã¿ãã·ã¥ããå¤æ´ãä½æ¥­ããªã¼ã«é©ç¨ãã¾ããç«¶åã¯æåã§è§£æ±ºããå¿è¦ãããå ´åãããã¾ãã",
        confirm: "å¾©å",
      },
      discardConfirm: {
        title: "ã¹ã¿ãã·ã¥ããå¤æ´ãç ´æ£ãã¾ããï¼",
        body: "ãã®ã¹ã¿ãã·ã¥ã¯å®å¨ã«åé¤ããã¾ãã",
        confirm: "ç ´æ£",
      },
    },
    summary: ({ staged, unstaged }: { staged: number; unstaged: number }) =>
      `ã¹ãã¼ã¸æ¸ã¿ ${staged} â¢ æªã¹ãã¼ã¸ ${unstaged}`,
    branchSummary: {
      ahead: "åè¡",
      behind: "éã",
      included: "å«ãã",
      staged: "ã¹ãã¼ã¸æ¸ã¿",
      pending: "ä¿çä¸­",
      unstaged: "æªã¹ãã¼ã¸",
      upstreamLabel: ({ upstream }: { upstream: string }) => `Upstream ${upstream}`,
      noUpstream: "ä¸æµãªã",
    },
    stageActions: {
      selectPendingDiffMode:
        "ã³ãããç¨ã«è¡ãé¸æããã«ã¯ããä¿çä¸­ãã®å·®åã¢ã¼ããé¸æãã¦ãã ããã",
      unableToBuildPatchFromSelection: "é¸æããè¡ããããããä½æã§ãã¾ããã§ããã",
      diffChangedRefreshAndReselect:
        "å·®åãå¤æ´ããã¾ãããæ´æ°ãã¦åé¸æãã¦ãã ããã",
    },
    discardChangesFor: ({ path }: { path: string }) => `${path} ã®å¤æ´ãç ´æ£`,
    commitSelection: {
      addToCommit: "ã³ãããã«è¿½å ",
      removeFromCommit: "ã³ãããããåé¤",
    },
    sourceControlStatus: {
      changedFilesLabel: ({ count }: { count: number }) => `${count} ãã¡ã¤ã«`,
    },
    repositoryChangedFiles: ({ count }: { count: number }) =>
      `ãªãã¸ããªã®å¤æ´ãã¡ã¤ã« (${count})`,
    sessionAttributedChanges: ({ count }: { count: number }) =>
      `ã»ãã·ã§ã³ã«ç´ã¥ãå¤æ´ (${count})`,
    latestTurnChanges: ({ count }: { count: number }) =>
      `ç´è¿ã®ã¿ã¼ã³ã®å¤æ´ï¼${count}ï¼`,
    selectedForCommitChanges: ({ count }: { count: number }) =>
      `ã³ãããå¯¾è±¡ã¨ãã¦é¸æï¼${count}ï¼`,
    latestTurnDescription:
      'ç´è¿ã§å®äºããã¿ã¼ã³ã®ãã­ãã¤ãç±æ¥ã®å¤æ´ã§ãã',
    otherRepositoryChanges: ({ count }: { count: number }) =>
      `ãã®ä»ã®ãªãã¸ããªå¤æ´ (${count})`,
    attributionReliabilityHigh:
      "ãã¹ãã¨ãã©ã¼ãã®å¸°å±ã§ãããªãã¸ããªãã¥ã¼ãæçµçãªæ­£ã§ãã",
    attributionReliabilityLimited:
      "ä¿¡é ¼æ§ã¯éå®çã§ã: ãã®ãªãã¸ããªã§è¤æ°ã®ã»ãã·ã§ã³ãã¢ã¯ãã£ãã§ããç´æ¥ã®å¸°å±ã®ã¿è¡¨ç¤ºãã¾ãã",
    attributionLegendFull:
      "direct = ãã®ã»ãã·ã§ã³ã®æä½ç±æ¥, inferred = ã¹ãããã·ã§ããæ¨å®",
    attributionLegendDirectOnly: "direct = ãã®ã»ãã·ã§ã³ã®æä½ç±æ¥",
    inferredSuppressed: ({ count }: { count: number }) =>
      `${count}ä»¶ã®æ¨å®ãã¡ã¤ã«ãããªãã¸ããªã®ã¿ã®å¤æ´ãã«æ®ãã¾ããã`,
    noSessionAttributedChanges:
      "ç¾å¨ãã»ãã·ã§ã³ã«ç´ã¥ãå¤æ´ã¯æ¤åºããã¦ãã¾ããã",
    noLatestTurnChanges:
      "ç´è¿ã®ã¿ã¼ã³ã®å¤æ´ã¯æ¤åºããã¦ãã¾ããã",
    notRepo: "ã½ã¼ã¹ç®¡çãªãã¸ããªã§ã¯ããã¾ãã",
    notUnderSourceControl: "ãã®ãã£ã¬ã¯ããªã¯ã½ã¼ã¹ç®¡çä¸ã«ããã¾ãã",
    repositoryInit: {
      initialize: "ãªãã¸ããªãåæå",
      initializing: "åæåä¸­â¦",
      confirmTitle: "ãªãã¸ããªãåæåãã¾ãã?",
      confirmBody: "ãã®ãã©ã«ãã¼ã« Git ãªãã¸ããªãä½æãã¾ããæ¢å­ã®ãã¡ã¤ã«ã¯ã¹ãã¼ã¸ã³ã°ãã³ããããããã¾ããã",
      errors: {
        failed: "ãªãã¸ããªãåæåã§ãã¾ããã§ããã",
      },
    },
    searching: "ãã¡ã¤ã«ãæ¤ç´¢ä¸­...",
      noFilesFound: "ãã¡ã¤ã«ãè¦ã¤ããã¾ãã",
      noFilesInProject: "ãã­ã¸ã§ã¯ãã«ãã¡ã¤ã«ãããã¾ãã",
      repositoryFolderLoadFailed: "ãã©ã«ããèª­ã¿è¾¼ãã¾ãã",
      repositoryCollapseAll: "ãã¹ã¦æãããã",
    commitCreated: "ã³ããããä½æãã¾ãã",
    commitRefreshFailed: ({ sha }: { sha: string }) => `ã³ããã ${sha} ã¯ä½æããã¾ãããããªãã¸ããªã®æ´æ°ã«å¤±æãã¾ãããã½ã¼ã¹ç®¡çã®ç¶æãæ´æ°ãããããåè©¦è¡ãã¦ãã ããã`,
    refreshingRepository: "ãªãã¸ããªã®ç¶æãæ´æ°ä¸­â¦",
    retryRefresh: "æ´æ°ãåè©¦è¡",
    sourceControlOperationsLog: {
      title: "æè¿ã®ã½ã¼ã¹ç®¡çæä½",
      allSessions: "ãã¹ã¦ã®ã»ãã·ã§ã³",
      thisSession: "ãã®ã»ãã·ã§ã³",
      emptyThisSession: "ãã®ã»ãã·ã§ã³ã®æè¿ã®æä½ã¯ããã¾ããã",
    },
    operationsHistory: {
      recentCommits: "æè¿ã®ã³ããã",
      noCommitsAvailable: "å©ç¨å¯è½ãªã³ããããããã¾ããã",
      loadMore: "ããã«èª­ã¿è¾¼ã",
    },
      reviewFilterPlaceholder: "ãã¡ã¤ã«ãçµãè¾¼ã...",
      reviewNoMatches: "ä¸è´ãããã®ãããã¾ãã",
      reviewLargeDiffOneAtATime: "å¤§ããªå·®åãæ¤åºãã¾ãããã¹ã¯ã­ã¼ã«ã«å¿ãã¦å·®åãèª­ã¿è¾¼ã¿ã¾ãã",
      reviewDiffRequestFailed: "å·®åãèª­ã¿è¾¼ãã¾ãã",
      reviewPreviousHunk: "åã®å¤æ´ç®æ",
      reviewNextHunk: "æ¬¡ã®å¤æ´ç®æ",
      reviewUnableToLoadDiff: "å·®åãèª­ã¿è¾¼ãã¾ãã",
      tryDifferentTerm: "å¥ã®æ¤ç´¢èªãè©¦ãã¦ãã ãã",
      previousSearchResults: "åã®æ¤ç´¢çµæ",
      searchResults: ({ count }: { count: number }) => `æ¤ç´¢çµæ (${count})`,
      projectRoot: "ãã­ã¸ã§ã¯ãã«ã¼ã",
    stagedChanges: ({ count }: { count: number }) =>
      `ã¹ãã¼ã¸æ¸ã¿ã®å¤æ´ (${count})`,
      unstagedChanges: ({ count }: { count: number }) =>
        `æªã¹ãã¼ã¸ã®å¤æ´ (${count})`,
      // File viewer strings
      fileReadFailed: "ãã¡ã¤ã«ãèª­ã¿è¾¼ãã¾ããã§ãã",
      androidFileActionsUnavailable: "ãã®ã¢ããªã®ãã¼ã¸ã§ã³ã§ã¯Androidã®ãã¡ã¤ã«æä½ãå©ç¨ã§ãã¾ãããHappierãæ´æ°ãã¦åè©¦è¡ãã¦ãã ããã",
      fileSharingUnavailable: "ãã®ããã¤ã¹ã§ã¯ãã¡ã¤ã«ãå±æã§ãã¾ããã",
      fileCleanupFailed: "ä¸æãã¡ã¤ã«ãåé¤ã§ãã¾ããã§ãã",
      fileTooLargeToPreview: "ãã¡ã¤ã«ãå¤§ãããã¦ãã¬ãã¥ã¼ã§ãã¾ãã",
      fileWriteFailed: "ãã¡ã¤ã«ãæ¸ãè¾¼ãã¾ããã§ãã",
      fileEditor: {
        experimentalHint:
          "ç·¨éã¯å®é¨çã§ããä¿å­ããã¨å¤æ´ãã»ãã·ã§ã³ã® worktree ã«æ¸ãæ»ããã¾ãã",
        frontmatterReadOnly: "ãã­ã³ããã¿ã¼ (èª­ã¿åãå°ç¨)",
      },
      fileEditingUnsupported:
        "æ¥ç¶ããããã¼ã¢ã³ã¯ãã¡ã¤ã«ç·¨éããµãã¼ããã¦ãã¾ãããæ¸ãè¾¼ã¿æä½ãæå¹ã«ããã«ã¯ããã·ã³ä¸ã®Happierãæ´æ°ãã¦ãã ããã",
      fileChangedExternally:
        "ç·¨éä¸­ã«ãã®ãã¡ã¤ã«ããã£ã¹ã¯ä¸ã§å¤æ´ããã¾ãããä¸æ¸ãã¯å¤æ´ãã¦ãã¾ãããä¿å­ããåã«ææ°ã®ãã¡ã¤ã«ãç¢ºèªãã¦ãã ããã",
      selectionFailed: "é¸æãæ´æ°ã§ãã¾ããã§ãã",
      openReviewCommentsFailed: "ã¬ãã¥ã¼ã³ã¡ã³ããéãã¾ããã§ãã",
        reviewPreviousFile: "åã®ãã¡ã¤ã«",
                  reviewNextFile: "æ¬¡ã®ãã¡ã¤ã«",
                  reviewComments: {
          title: ({ count }: { count: number }) => `ã¬ãã¥ã¼ã³ã¡ã³ã (${count})`,
          placeholder: "ã¬ãã¥ã¼ã³ã¡ã³ããè¿½å â¦",
          jump: "ã¸ã£ã³ã",
          addCommentA11y: "ã³ã¡ã³ããè¿½å ",
          closeCommentA11y: "ã³ã¡ã³ããéãã",
          draftsChipLabel: ({ count }: { count: number }) => `ã¬ãã¥ã¼ (${count})`,
          modalSubtitle: "æ¬¡ã®ã¡ãã»ã¼ã¸ã§éä¿¡ããã³ã¡ã³ããç¢ºèªãã¾ãã",
          modalSummary: ({ included, count }: { included: number; count: number }) =>
            `${count} ä»¶ä¸­ ${included} ä»¶ãæ¬¡ã®ãã­ã³ããã«é¸æä¸­`,
          goToComposer: 'ã¡ãã»ã¼ã¸å¥åã¸',
          detachOrDiscardTitle: "ã¬ãã¥ã¼ã³ã¡ã³ããå¤ãã¾ããï¼",
          detachOrDiscardBody:
            "åãé¢ãã¨ã³ã¡ã³ãã¯ä¿å­ããã¾ã¾æ¬¡ã®ãã­ã³ããããé¤å¤ããã¾ããç ´æ£ããã¨åé¤ããã¾ãã",
          detachFromPrompt: "ãã­ã³ããããåãé¢ã",
          errors: {
            empty: "ã³ã¡ã³ããç©ºã«ã§ãã¾ãã",
            couldNotMapSelection: "é¸æç¯å²ãå·®åè¡ã«å¯¾å¿ä»ãã§ãã¾ããã§ãã",
          },
        },
        commitDetails: {
          missingContext: "ã³ãããã®ã³ã³ãã­ã¹ããããã¾ãã",
          failedToLoadDiff: "ã³ãããå·®åã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ãã",
          diffUnavailableTitle: "ã³ãããå·®åãè¡¨ç¤ºã§ãã¾ãã",
          diffUnavailableHint:
            "ï¼»ãã¡ã¤ã«ï¼½ç»é¢ããã³ããããããä¸åº¦éãã¦ã¿ã¦ãã ããã",
          commitLabel: "ã³ããã",
          running: ({ operation }: { operation: string }) => `å®è¡ä¸­: ${operation}`,
          revert: {
            title: "ã³ãããããªãã¼ã",
            button: "ã³ãããããªãã¼ã",
            confirm: "ãªãã¼ã",
            success: "ã³ãããããªãã¼ããã¾ãã",
            failed: "ã³ãããã®ãªãã¼ãã«å¤±æãã¾ãã",
          },
        },
        commitRevertUnavailable: "ãã®ã³ãããã§ã¯ãªãã¼ãã§ãã¾ããã",
	        commitMessageEditor: {
	          placeholder: "ã³ãããã¡ãã»ã¼ã¸",
	          generate: "çæ",
	          generating: "çæä¸­â¦",
	          applySuggestion: "ææ¡ãé©ç¨",
	          suggestionReady: "ææ¡ãæºåã§ãã¾ãããé©ç¨ãã¾ããï¼",
	          commit: "ã³ããã",
	          generateFailed: "ã³ãããã¡ãã»ã¼ã¸ãçæã§ãã¾ããã§ãã",
	          generatorDisabled: "ã³ãããã¡ãã»ã¼ã¸çæãç¡å¹ã§ã",
	        },
      commitAdjacentPush: {
        accessibilityLabel: ({ target }: { target: string }) => `${target} ã« push`,
        confirm: {
          title: "ã­ã¼ã«ã«ã³ãããã push ãã¾ããï¼",
          body: ({ target }: { target: string }) =>
            `ã­ã¼ã«ã«ã³ãããã ${target} ã« push ãã¾ãã`,
          push: "ã¯ã",
          notNow: "ããã",
          pushAndDontAskAgain: "Push ãã¦ä»å¾ç¢ºèªããªã",
        },
      },
      loadingFile: ({ fileName }: { fileName: string }) =>
        `${fileName}ãèª­ã¿è¾¼ã¿ä¸­...`,
        binaryFile: "ãã¤ããªãã¡ã¤ã«",
        videoPreview: 'åç»ãã¬ãã¥ã¼',
        imagePreviewTooLarge: "ç»åãã¬ãã¥ã¼ãå¤§ãããã¦è¡¨ç¤ºã§ãã¾ãã",
        sessionMedia: {
          generatedImageA11y: ({ name }: { name: string }) => `çæç»å ${name} ãéã`,
          attachmentImageA11y: ({ name }: { name: string }) => `æ·»ä»ç»å ${name} ãéã`,
          toolArtifactImageA11y: ({ name }: { name: string }) => `ãã¼ã«ææç©ç»å ${name} ãéã`,
          imageUnavailable: 'ç»åã¯å©ç¨ã§ãã¾ãã',
        },
        cannotDisplayBinary: "ãã¤ããªãã¡ã¤ã«ã®åå®¹ãè¡¨ç¤ºã§ãã¾ãã",
        diff: "å·®å",
      file: "ãã¡ã¤ã«",
      markdown: "Markdown",
    diffModes: {
      pending: "ä¿çä¸­",
      included: "å«ãã",
      combined: "çµ±å",
    },
    fileActions: {
      selectEntireFileForCommit: 'ãã¡ã¤ã«å¨ä½ãã³ãããå¯¾è±¡ã«é¸æ',
      selectLines: 'è¡ãé¸æ',
      selectForCommit: "ã³ãããå¯¾è±¡ã«é¸æ",
      selectFilesToCommit: "ã³ããããããã¡ã¤ã«ãé¸æ",
      stageFile: "ãã¡ã¤ã«ãã¹ãã¼ã¸",
      removeFromSelection: "é¸æããåé¤",
      removeFromCommitSelection: "ã³ãããé¸æããåé¤",
      unstageFile: "ã¹ãã¼ã¸è§£é¤",
      selectionHint:
        "è¡é¸æãæå¹ã«ããã«ã¯ãå«ãããã¾ãã¯ãä¿çä¸­ããé¸æãã¦ãã ããã",
      selectedLines: {
        selectLinesForCommit: "ã³ãããå¯¾è±¡ã®è¡ãé¸æ",
        stageSelectedLines: "é¸æããè¡ãã¹ãã¼ã¸",
        unstageSelectedLines: "é¸æããè¡ã®ã¹ãã¼ã¸è§£é¤",
      },
      clearSelection: "é¸æãã¯ãªã¢",
    },
	    toolbar: {
	      changedFiles: "å¤æ´ããããã¡ã¤ã«",
	      projectFiles: "ãã­ã¸ã§ã¯ã",
	      allFiles: "ãã¹ã¦ã®ãã¡ã¤ã«",
	      projectFilesUnavailable: "ããã§ã¯ãã­ã¸ã§ã¯ãã®çµãè¾¼ã¿ãå©ç¨ã§ãã¾ããããã¹ã¦ã®ãã¡ã¤ã«ãè¡¨ç¤ºãã¦ãã¾ãã",
	      hiddenFiles: "é ããã¡ã¤ã«ãè¡¨ç¤º",
	      details: "è©³ç´°",
	      upload: "ã¢ããã­ã¼ã",
	      uploadFiles: "ãã¡ã¤ã«ãã¢ããã­ã¼ã",
	      uploadFolder: "ãã©ã«ãã¼ãã¢ããã­ã¼ã",
      allRepositoryFiles: "ãªãã¸ããªåã®ãã¹ã¦ã®ãã¡ã¤ã«",
      repositoryView: "ãªãã¸ããªè¡¨ç¤º",
      selectedForCommitView: "ã³ãããå¯¾è±¡ã¨ãã¦é¸æ",
      turnView: "ã¿ã¼ã³è¡¨ç¤º",
      sessionView: "ã»ãã·ã§ã³è¡¨ç¤º",
      view: "è¡¨ç¤º",
      review: "ã¬ãã¥ã¼",
      list: "ä¸è¦§",
      scm: "Git",
    },
    transfers: {
      preparingUpload: ({ count }: { count: number }) =>
        `ã¢ããã­ã¼ãæºåä¸­ï¼${count} ä»¶ï¼â¦`,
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
      }) => `ã¢ããã­ã¼ãä¸­ ${completed}/${total} Â· ${uploaded} / ${totalBytes}`,
      downloading: ({
        name,
        downloaded,
        totalBytes,
      }: {
        name: string;
        downloaded: string;
        totalBytes: string;
      }) => `ãã¦ã³ã­ã¼ãä¸­ ${name} Â· ${downloaded} / ${totalBytes}`,
    },
    upload: {
      conflicts: {
        title: "ã¢ããã­ã¼ãã®ç«¶å",
        body: ({
          conflictCount,
          totalCount,
        }: {
          conflictCount: number;
          totalCount: number;
        }) =>
          `${conflictCount}/${totalCount} ä»¶ã®ãã¡ã¤ã«ãæ¢ã«å­å¨ãã¾ããã©ããã¾ããï¼`,
        keepBoth: {
          title: "ä¸¡æ¹ä¿æ",
          subtitle:
            "ç«¶åããååã«ã (1)ãã (2)ãâ¦ ãè¿½å ãã¾ãã",
        },
        replace: {
          title: "ç½®ãæãã",
          subtitle: "æ¢å­ã®ãã¡ã¤ã«ãä¸æ¸ããã¾ãã",
        },
        skip: {
          title: "ã¹ã­ãã",
          subtitle: "å­å¨ããªããã¡ã¤ã«ã®ã¿ã¢ããã­ã¼ããã¾ãã",
        },
      },
    },
    fileEmpty: "ãã¡ã¤ã«ã¯ç©ºã§ã",
    noChanges: "è¡¨ç¤ºããå¤æ´ã¯ããã¾ãã",
    sourceControlOperations: {
      title: "ãã¼ã¸ã§ã³ç®¡ç",
      actorThisSession: "ãã®ã»ãã·ã§ã³",
      actorSession: ({ sessionIdPrefix }: { sessionIdPrefix: string }) =>
        `ã»ãã·ã§ã³ ${sessionIdPrefix}`,
      running: ({ operation, actor }: { operation: string; actor: string }) =>
        `å®è¡ä¸­: ${operation} Â· ${actor}`,
      lockedBy: ({ actor }: { actor: string }) =>
        `ãã¼ã¸ã§ã³ç®¡çã®æä½ã¯ ${actor} ã«ããã­ãã¯ããã¦ãã¾ãã`,
      globalLock:
        "å¥ã®ã»ãã·ã§ã³ããã¼ã¸ã§ã³ç®¡çã³ãã³ããå®è¡ä¸­ã®ãããæä½ã¯ä¸æçã«ã­ãã¯ããã¦ãã¾ãã",
      selection: ({ count }: { count: number }) =>
        count === 1
          ? "æ¬¡ã®ã³ãããã«åãã¦ 1 ä»¶ã®ãã¡ã¤ã«ãé¸æããã¦ãã¾ãã"
          : `æ¬¡ã®ã³ãããã«åãã¦ ${count} ä»¶ã®ãã¡ã¤ã«ãé¸æããã¦ãã¾ãã`,
      clear: "ã¯ãªã¢",
      conflictsDetected:
        "ç«¶åãæ¤åºããã¾ãããç«¶åãè§£æ±ºãããã¾ã§ãã³ãããããã«ãããã·ã¥ã¯ãã­ãã¯ããã¾ãã",
      actions: {
        fetch: "ãã§ãã",
        pull: "ãã«",
        push: "ããã·ã¥",
      },
      blockedHints: {
        lock: "ã­ãã¯",
        commitBlocked: "ã³ãããããã­ãã¯",
        pullBlocked: "ãã«ããã­ãã¯",
        pushBlocked: "ããã·ã¥ããã­ãã¯",
      },
      update: {
        remotes: {
          title: "ãªã¢ã¼ã",
          empty: "ãã®ãªãã¸ããªã«ã¯ãªã¢ã¼ããè¨­å®ããã¦ãã¾ããã",
          addTitle: "ãªã¢ã¼ããè¿½å ",
          editTitle: ({ name }: { name: string }) => `${name}ãç·¨é`,
          add: "ãªã¢ã¼ããè¿½å ",
          remove: "åé¤",
          nameLabel: "ãªã¢ã¼ãå",
          fetchUrlLabel: "ãã§ãã URL",
          pushUrlLabel: "ããã·ã¥ URL",
          namePlaceholder: "origin",
          fetchUrlPlaceholder: "ãã§ãã URL",
          pushUrlPlaceholder: "Push URLï¼ä»»æï¼",
          noFetchUrl: "Fetch URLãªã",
          removeConfirmTitle: "ãªã¢ã¼ããåé¤ãã¾ããï¼",
          removeConfirmBody: ({ name }: { name: string }) =>
            `${name}ããã®ãªãã¸ããªããåé¤ãã¾ããï¼`,
          errors: {
            nameRequired: "ãªã¢ã¼ãåãå¥åãã¦ãã ããã",
            fetchUrlRequired: "Fetch URLãå¥åãã¦ãã ããã",
            addFailed: "ãªã¢ã¼ããè¿½å ã§ãã¾ããã§ããã",
            saveFailed: "ãªã¢ã¼ããæ´æ°ã§ãã¾ããã§ããã",
            removeFailed: "ãªã¢ã¼ããåé¤ã§ãã¾ããã§ããã",
          },
        },
        publishRepository: {
          title: "GitHub ã«å¬é",
          body: "GitHub ãªãã¸ããªãä½æããorigin ã¨ãã¦è¿½å ãã¾ãã",
          ownerLabel: "ææè",
          repositoryNameLabel: "ãªãã¸ããªå",
          repositoryNamePlaceholder: "ãªãã¸ããªå",
          visibilityLabel: "å¬éç¯å²",
          private: "éå¬é",
          public: "å¬é",
          internal: "åé¨",
          remoteKindLabel: "ãªã¢ã¼ã URL",
          httpsRemote: "HTTPS ãªã¢ã¼ã",
          sshRemote: "SSH ãªã¢ã¼ã",
          originConflictLabel: "æ¢å­ã® origin",
          keepOrigin: "ç½®ãæããªã",
          setOriginUrl: "origin URL ãè¨­å®",
          pushCurrentBranch: "ç¾å¨ã®ãã©ã³ããããã·ã¥",
          publish: "ãªãã¸ããªãå¬é",
          publishing: "å¬éä¸­â¦",
          noTargets: "ãã®ãªãã¸ããªãå¬éããã«ã¯ GitHub ãæ¥ç¶ããã gh CLI ã§ãµã¤ã³ã¤ã³ãã¦ãã ããã",
          errors: {
            targetRequired: "GitHub ã¢ã«ã¦ã³ãã¾ãã¯çµç¹ãé¸æãã¦ãã ããã",
            nameRequired: "ãªãã¸ããªåãå¥åãã¦ãã ããã",
            loadTargetsFailed: "GitHub ã®å¬éåãèª­ã¿è¾¼ãã¾ããã§ããã",
            publishFailed: "ãªãã¸ããªãå¬éã§ãã¾ããã§ããã",
          },
        },
        branchIntegration: {
          title: "ãã¼ã¸ã¨ãªãã¼ã¹",
          sourceLabel: "ã½ã¼ã¹ãã©ã³ã",
          sourcePlaceholder: "ãã©ã³ãã¾ãã¯ãªã¢ã¼ãåç§",
          merge: "ãã¼ã¸",
          rebase: "ãªãã¼ã¹",
          continue: "ç¶è¡",
          abort: "ä¸­æ­¢",
          operationInProgress: ({ operation, source }: { operation: string; source: string }) =>
            `${source}ããã®${operation}ãé²è¡ä¸­`,
          errors: {
            sourceRequired: "ã½ã¼ã¹ãã©ã³ãã¾ãã¯åç§ãå¥åãã¦ãã ããã",
            mergeFailed: "ãã©ã³ãããã¼ã¸ã§ãã¾ããã§ããã",
            rebaseFailed: "ãã©ã³ãããªãã¼ã¹ã§ãã¾ããã§ããã",
            continueFailed: "æä½ãç¶è¡ã§ãã¾ããã§ããã",
            abortFailed: "æä½ãä¸­æ­¢ã§ãã¾ããã§ããã",
          },
        },
        pullRequests: {
          title: "ãã«ãªã¯ã¨ã¹ã",
          readyTitle: "ãã«ãªã¯ã¨ã¹ããéãã¾ã",
          view: "PRãè¡¨ç¤º",
          openOrReuse: "PRãéã/åå©ç¨",
          pushAndOpen: "ããã·ã¥ãã¦PRãéã",
          createFeatureBranch: "æ©è½ãã©ã³ããä½æ",
          createFeatureBranchAndOpen: "ãã©ã³ããä½æãã¦PRãéã",
          featureBranchPromptTitle: "æ©è½ãã©ã³ãå",
          featureBranchPromptBody: "Happier ã¯ç¶è¡ããåã«ãã®ãã©ã³ãããã§ãã¯ã¢ã¦ããã¾ãã",
          defaultBranchRequiresFeature: "ããã©ã«ããã©ã³ããããã«ãªã¯ã¨ã¹ããéãåã«ãæ©è½ãã©ã³ããä½æãã¦ãã ããã",
          defaultBranchDenied: "ããã©ã«ããã©ã³ãããç´æ¥ãã«ãªã¯ã¨ã¹ããéããã¨ã¯ã§ãã¾ããã",
          states: {
            ready: "æºåå®äº",
            open: "ãªã¼ãã³",
            closed: "ã¯ã­ã¼ãº",
            merged: "ãã¼ã¸æ¸ã¿",
          },
          status: {
            creating: "ãã«ãªã¯ã¨ã¹ããéãã¦ãã¾ãâ¦",
            creatingFeatureBranch: "æ©è½ãã©ã³ããä½æãã¦ãã¾ãâ¦",
            creatingFeatureBranchPullRequest: "æ©è½ãã©ã³ããä½æãã¦ãã«ãªã¯ã¨ã¹ããéãã¦ãã¾ãâ¦",
            pushingAndCreating: "ãã©ã³ããããã·ã¥ãã¦ãã«ãªã¯ã¨ã¹ããéãã¦ãã¾ãâ¦",
          },
          unavailable: {
            notRepositoryTitle: "ãªãã¸ããªãæ¤åºããã¦ãã¾ãã",
            notRepositoryBody: "ãã®ã»ãã·ã§ã³ãã½ã¼ã¹ç®¡çãªãã¸ããªã«æ¥ç¶ãããã¨ããã«ãªã¯ã¨ã¹ãæä½ãè¡¨ç¤ºããã¾ãã",
            unknownProviderTitle: "ãã¹ãã£ã³ã°ãã­ãã¤ãã¼ãæ¤åºããã¦ãã¾ãã",
            unknownProviderBody: "GitHubãGitLabãã¾ãã¯Bitbucketã®ãªã¢ã¼ããè¿½å ããã¨ããã«ãªã¯ã¨ã¹ãæä½ãæå¹ã«ã§ãã¾ãã",
            noBranchTitle: "ãã©ã³ããé¸æããã¦ãã¾ãã",
            noBranchBody: "ãã«ãªã¯ã¨ã¹ããéãåã«ãã©ã³ãããã§ãã¯ã¢ã¦ããã¦ãã ããã",
            detachedHeadTitle: "åãé¢ããã HEAD",
            detachedHeadBody: "ãã«ãªã¯ã¨ã¹ããéãåã«ãã©ã³ãããã§ãã¯ã¢ã¦ããã¦ãã ããã",
          },
          errors: {
            featureBranchRequired: "ãã«ãªã¯ã¨ã¹ããéãåã«æ©è½ãã©ã³ããä½æãã¦ãã ããã",
            openFailed: "ãã«ãªã¯ã¨ã¹ããéãã¾ããã§ããã",
            branchNameRequired: "æ©è½ãã©ã³ãåãå¥åãã¦ãã ããã",
            createBranchFailed: "æ©è½ãã©ã³ããä½æã§ãã¾ããã§ããã",
            stackedFailed: "ãã«ãªã¯ã¨ã¹ãã®ã¯ã¼ã¯ãã­ã¼ãå®äºã§ãã¾ããã§ããã",
          },
        },
      },
    },
  },

  executionRuns: {
    newRun: {
      headerTitle: "å®è¡ãéå§",
      sections: {
        intent: "ç®ç",
        permissions: "æ¨©é",
        backends: "ããã¯ã¨ã³ã",
        instructions: "æç¤º",
      },
      intents: {
        review: "ã¬ãã¥ã¼",
        plan: "è¨ç»",
        delegate: "å§ä»»",
      },
      permissionModes: {
        readOnly: "èª­ã¿åãå°ç¨",
        default: "æ¢å®",
      },
      instructionsPlaceholder: "ãµãã¨ã¼ã¸ã§ã³ãã«ä½ãããã¾ããï¼",
      actions: {
        start: "éå§",
      },
      guidancePreview: "ã¬ã¤ãã³ã¹ãã¬ãã¥ã¼",
      a11y: {
        startRun: "å®è¡ãéå§",
        cancel: "ã­ã£ã³ã»ã«",
        selectIntent: ({ intent }: { intent: string }) =>
          `ç®çãé¸æ ${intent}`,
        selectPermissionMode: ({ mode }: { mode: string }) =>
          `æ¨©éãé¸æ ${mode}`,
        toggleBackend: ({ backendId }: { backendId: string }) =>
          `ããã¯ã¨ã³ããåãæ¿ã ${backendId}`,
      },
    },
    details: {
      titles: {
        executionRun: "å®è¡",
        executionRunWithIntent: ({ intent }: { intent: string }) => `${intent} Â· å®è¡`,
      },
      labels: {
        status: "ã¹ãã¼ã¿ã¹",
        statusValue: ({ value }: { value: string }) => `Status: ${value}`,
        runId: ({ value }: { value: string }) => `Run ID: ${value}`,
        backend: ({ value }: { value: string }) => `Backend: ${value}`,
        permissions: ({ value }: { value: string }) => `Permissions: ${value}`,
        mode: ({ value }: { value: string }) => `Mode: ${value}`,
        intent: "æå³",
        backendId: "ããã¯ã¨ã³ãID",
        permissionMode: "æ¨©éã¢ã¼ã",
        retentionPolicy: "ä¿æããªã·ã¼",
        runClass: "å®è¡ã¯ã©ã¹",
        ioMode: "I/Oã¢ã¼ã",
      },
      launchOrigin: {
        crossSession: ({ sessionId }: { sessionId: string }) => `ã»ãã·ã§ã³ ${sessionId} ããéå§`,
        externalCli: "CLI ããå¤é¨ã§éå§",
        externalMcp: "MCP çµç±ã§å¤é¨ããéå§",
        externalAction: "Happier ã¢ã¯ã·ã§ã³çµç±ã§å¤é¨ããéå§",
        externalUnknown: "å¤é¨ããéå§ï¼éå§åä¸æï¼",
        legacyUnknown: "éå§åä¸æ",
      },
      timestamps: {
        started: "éå§",
        finished: "å®äº",
      },
    },
  },

      settingsActions: {
      aboutSubtitle: "åã¢ã¯ã·ã§ã³ãã¢ããªãé³å£°ãçµ±åã®ã©ãã«è¡¨ç¤ºããããé¸æãã¾ããå©ç¨ä¸å¯ã®ã¿ã¤ã«ã¯è¡¨ç¤ºããã¾ã¾ã«ãã¦ãæ©è½ããã©ã¤ãã·ã¼ãã©ã³ã¿ã¤ã ã®ã©ãã§ãã­ãã¯ããã¦ããããåããããã«ãã¾ãã",
      aboutFooter: "ãããã®è¨­å®ã¯ã¢ã«ã¦ã³ãæ¢å®ã«ã°ã­ã¼ãã«ã«é©ç¨ããã¾ããå©ç¨ä¸å¯ã®ã¿ã¤ã«ã¯ãå¯¾è±¡ãç¾å¨ãã­ãã¯ããã¦ããçç±ãç¤ºãã¾ãã",
      searchPlaceholder: "ã¢ã¯ã·ã§ã³ãæ¤ç´¢",
      detailSearchPlaceholder: "ãµã¼ãã§ã¹ãæ¤ç´¢",
      noResults: "ç¾å¨ã®æ¤ç´¢ã«ä¸è´ããã¢ã¯ã·ã§ã³ã¯ããã¾ããã",
      noTargetsMatch: "ç¾å¨ã®æ¤ç´¢ã«ä¸è´ãããµã¼ãã§ã¹ã¯ããã¾ããã",
      noDescription: "ã¾ã èª¬æã¯ããã¾ããã",
      requireApproval: "æ¿èªãå¿é ã«ãã",
      invalidActionTitle: "ã¢ã¯ã·ã§ã³ãè¦ã¤ããã¾ãã",
      invalidActionSubtitle: "ãã®ã¢ã¯ã·ã§ã³ã¯ãã®ãã«ãã§ã¯å©ç¨ã§ããªããªãã¾ããã",
      configureActionAccessibilityLabel: "ã¢ã¯ã·ã§ã³ãè¨­å®",
      approvalHelpTitle: "æ¿èªã¢ã¼ã",
      approvalHelpBody: "ãåã«ç¢ºèªãã¯ããã®ãµã¼ãã§ã¹ããã¢ã¯ã·ã§ã³ãå®è¡ããåã«æ¿èªãæ±ãã¾ããã¢ããªã®æä½ã§ã¯ç¢ºèªãã¤ã¢ã­ã°ãè¡¨ç¤ºãããå ´åãããã¾ããAI ã»ãã·ã§ã³ã§ã¯ãæ¿èªãªã¯ã¨ã¹ãã¯æ¢å­ã®æ¿èªãµã¼ãã§ã¹ã«ã­ã¥ã¼ãããã¢ã¼ãã«åã§ã¯å¾æ©ãã¾ããããè¨±å¯ãã§ã¯æ¿èªãªã¯ã¨ã¹ããªãã§å®è¡ã§ãã¾ãã",
      toolExposure: {
          title: "ãã¼ã«å¬é",
          footer: "å¯¾è±¡ã®ã¢ã¯ã·ã§ã³ãç´æ¥ãã¼ã«ã¨ãã¦è¡¨ç¤ºããããã¢ã¯ã·ã§ã³æ¤ç´¢ããã®ã¿å©ç¨ã§ããããã«ããããå¶å¾¡ãã¾ãã",
          subtitle: "ãã®ãµã¼ãã§ã¹ã§ã®ç´æ¥ãã¼ã«ç»é²ãå¶å¾¡ãã¾ãã",
          disabledSubtitle: "ãã¼ã«å¬éãå¤æ´ããåã«ããã®ãµã¼ãã§ã¹ããªã³ã«ãã¦ãã ããã",
          options: {
              default: {
                  subtitle: "ãã®ãµã¼ãã§ã¹ã®è£½åæ¢å®å¤ã«å¾ãã¾ãã",
              },
              defaultDiscoverableOnly: {
                  title: "æ¢å®ãä½¿ç¨ï¼æ¤ç´¢ã®ã¿ï¼",
              },
              defaultDirect: {
                  title: "æ¢å®ãä½¿ç¨ï¼ç´æ¥ãã¼ã«ï¼",
              },
              discoverableOnly: {
                  title: "æ¤ç´¢ã®ã¿",
                  subtitle: "ç´æ¥ãã¼ã«ãè¿½å ãããã¢ã¯ã·ã§ã³æ¤ç´¢ããå©ç¨ã§ãã¾ãã",
              },
              direct: {
                  title: "ç´æ¥ãã¼ã«",
                  subtitle: "ãã®ã¢ã¯ã·ã§ã³ãç´æ¥å¼ã³åºãããã¼ã«ã¨ãã¦ç»é²ãã¾ãã",
              },
          },
      },
      spawnPolicy: {
          title: "AI ã»ãã·ã§ã³ä½æããªã·ã¼",
          footer: "ãããã®è¨­å®ã¯ãHappier ã»ãã·ã§ã³åã®ã¢ã·ã¹ã¿ã³ããå¥ã®ã»ãã·ã§ã³ãä½æããã¨ãã ãé©ç¨ããã¾ããè¦ªããç¶æ¿ããè¨­å®ã¯å¼ãç¶ãè¨±å¯ãããæå¦ãããé ç®ã¯æç¢ºãªã¨ã©ã¼ã§æç¤ºçãªä¸æ¸ããæå¦ãã¾ãã",
          toggles: {
              allowCustomDirectory: { title: "ã«ã¹ã¿ã ãã£ã¬ã¯ããª", subtitle: "å¥ã®ä½æ¥­ãã£ã¬ã¯ããªãã¢ã·ã¹ã¿ã³ããé¸ã¹ãããã«ãã¾ãã" },
              allowCrossMachine: { title: "å¥ãã·ã³ã®å¯¾è±¡", subtitle: "å©ç¨å¯è½ãªå¥ã®ãã·ã³ã§ã»ãã·ã§ã³ãä½æã§ããããã«ãã¾ãã" },
              allowBackendTargetOverride: { title: "ããã¯ã¨ã³ãå¯¾è±¡", subtitle: "å¥ã®ã¨ã¼ã¸ã§ã³ãã¾ãã¯ããã¯ã¨ã³ãå¯¾è±¡ãé¸ã¹ãããã«ãã¾ãã" },
              allowModelOverride: { title: "ã¢ãã«", subtitle: "è¦ªã¢ãã«ãç¶æ¿ããä»£ããã«ã¢ãã«ãé¸ã¹ãããã«ãã¾ãã" },
              allowPermissionModeOverride: { title: "æ¨©éã¢ã¼ã", subtitle: "åç­ã¾ãã¯ä½ãæ¨©éã®ä¸æ¸ããè¨±å¯ãã¾ããææ ¼ã¯å¼ãç¶ãæå¦ããã¾ãã" },
              allowAgentModeOverride: { title: "ã¨ã¼ã¸ã§ã³ãã¢ã¼ã", subtitle: "ã¨ã¼ã¸ã§ã³ãã¾ãã¯ã»ãã·ã§ã³ã¢ã¼ããé¸ã¹ãããã«ãã¾ãã" },
              allowConfigOptionOverrides: { title: "è¨­å®ãªãã·ã§ã³", subtitle: "æè effort ã workflow ãªã©ã®ãã­ãã¤ãã¼è¨­å®ãè¨±å¯ãã¾ãã" },
              allowProfileOverride: { title: "ãã­ãã¡ã¤ã«", subtitle: "ç§å¯æå ±ãå¬éããã« profile id ãé¸ã¹ãããã«ãã¾ãã" },
              allowEnvironmentVariables: { title: "ç°å¢å¤æ°", subtitle: "æ°ããã»ãã·ã§ã³ã§æç¤ºçãªç°å¢å¤æ°ãè¨±å¯ãã¾ãã" },
              allowConnectedServicesOverride: { title: "æ¥ç¶æ¸ã¿ãµã¼ãã¹", subtitle: "æ¥ç¶æ¸ã¿ãµã¼ãã¹ã®ãã¤ã³ãã£ã³ã°ãåç§ã§é¸ã¹ãããã«ãã¾ãã" },
              allowMcpSelectionOverride: { title: "MCP é¸æ", subtitle: "ç¶æ¿ãã MCP ãµã¼ãã¼é¸æãä¸æ¸ãã§ããããã«ãã¾ãã" },
              allowTranscriptStorageOverride: { title: "ãã©ã³ã¹ã¯ãªããä¿å­", subtitle: "äºææ§ã®ããä¿å­ã¢ã¼ããé¸ã¹ãããã«ãã¾ãã" },
          },
          permissionCeiling: {
              title: "æ¨©éä¸é",
              subtitle: "å¼ã³åºãåã®æ¨©éããä½ãè¿½å ä¸éãä»»æã§è¨­å®ãã¾ãã",
              options: {
                  inherit: { title: "è¿½å ä¸éãªã", subtitle: "å¼ã³åºãåã®æ¨©éã ããä¸éã«ãã¾ãã" },
                  default: { title: "ããã©ã«ã", subtitle: "éå¸¸ã®æ¿èªåä½ã¾ãã¯ããä»¥ä¸ã«å¶éãã¾ãã" },
                  acceptEdits: { title: "ç·¨éãè¨±å¯", subtitle: "èªåç·¨éãè¨±å¯ãã¾ãããå®å¨ãª bypass ã¯è¨±å¯ãã¾ããã" },
                  bypassPermissions: { title: "æ¨©éããã¤ãã¹", subtitle: "å¼ã³åºãåã«ãããå ´åã ãå®å¨ãª bypass ã¾ã§è¨±å¯ãã¾ãã" },
                  plan: { title: "è¨ç»", subtitle: "ä½æãããã»ãã·ã§ã³ãè¨ç»ã¾ãã¯èª­ã¿åãå°ç¨ã«å¶éãã¾ãã" },
                  "read-only": { title: "èª­ã¿åãå°ç¨", subtitle: "ä½æãããã»ãã·ã§ã³ãèª­ã¿åãå°ç¨ã«å¶éãã¾ãã" },
                  "safe-yolo": { title: "ã»ã¼ã yolo", subtitle: "ã¯ã¼ã¯ã¹ãã¼ã¹ã¸ã®å®å¨ãªèªåæ¸ãè¾¼ã¿ãè¨±å¯ãã¾ãã" },
                  yolo: { title: "Yolo ã¢ã¼ã", subtitle: "å¼ã³åºãåã«ãããå ´åã ã yolo ã¾ã§è¨±å¯ãã¾ãã" },
              },
          },
      },
      status: {
          allowed: ({ count }: { count: number }) => `${count} è¨±å¯`,
          askFirst: ({ count }: { count: number }) => `${count} åã«ç¢ºèª`,
          off: ({ count }: { count: number }) => `${count} ãªã`,
          unavailable: ({ count }: { count: number }) => `${count} å©ç¨ä¸å¯`,
      },
      modes: {
          off: "ãªã",
          askFirst: "åã«ç¢ºèª",
          allowed: "è¨±å¯",
      },
        sections: {
            app: "ã¢ããªå",
            voice: "é³å£°",
            integrations: "çµ±å",
        },
        badges: {
            unavailable: "å©ç¨ä¸å¯",
        },
        reasons: {
            voiceFeature: "ãã®å¯¾è±¡ãä½¿ãã«ã¯ãé³å£°ã¢ã·ã¹ã¿ã³ãè¨­å®ãæå¹ã«ãã¦ãã ããã",
            voiceInventoryPrivacy: "ãã®å¯¾è±¡ãä½¿ãã«ã¯ãé³å£°ã¢ã·ã¹ã¿ã³ãã®ãã©ã¤ãã·ã¼è¨­å®ã§ããã¤ã¹æå ±ã®å±æãæå¹ã«ãã¦ãã ããã",
            mcpFeature: "ãã®ã¢ã¯ã·ã§ã³ã MCP çµç±ã§è¡¨ç¤ºããã«ã¯ MCP ãµã¼ãã¼ãæå¹ã«ãã¦ãã ããã",
            executionRunsFeature: "ãã®ã¢ã¯ã·ã§ã³ã¾ãã¯å¯¾è±¡ãä½¿ãã«ã¯ execution runs ãæå¹ã«ãã¦ãã ããã",
            memorySearchFeature: "ãã®ã¢ã¯ã·ã§ã³ãä½¿ãã«ã¯ã­ã¼ã«ã«ã¡ã¢ãªæ¤ç´¢ãæå¹ã«ãã¦ãã ããã",
            sessionHandoffFeature: "ãã®ã¢ã¯ã·ã§ã³ãä½¿ãã«ã¯ã»ãã·ã§ã³ãã³ããªããæå¹ã«ãã¦ãã ããã",
            notAvailableInThisApp: 'ãã®ã¿ã¼ã²ããã¯ããã®ã¯ã©ã¤ã¢ã³ãã§ã¯ã¾ã è¡¨ç¤ºããã¾ããã',
        },
        targets: {
            session_header: {
                title: "ã»ãã·ã§ã³ãããã¼",
                subtitle: "ã»ãã·ã§ã³ãããã¼ãã¼ã«ãã¼ã«è¡¨ç¤ºããã¾ãã",
            },
            session_action_menu: {
                title: "ã»ãã·ã§ã³ã¡ãã¥ã¼",
                subtitle: "ã»ãã·ã§ã³ã®æä½ã¡ãã¥ã¼ã«è¡¨ç¤ºããã¾ãã",
            },
            session_info: {
                title: "ã»ãã·ã§ã³è©³ç´°",
                subtitle: "ã»ãã·ã§ã³æå ±ç»é¢ã«è¡¨ç¤ºããã¾ãã",
            },
            command_palette: {
                title: "ã³ãã³ããã¬ãã",
                subtitle: "ã°ã­ã¼ãã«ã³ãã³ããã¬ããã«è¡¨ç¤ºããã¾ãã",
            },
            slash_command: {
                title: "ã¹ã©ãã·ã¥ã³ãã³ã",
                subtitle: "ã¹ã©ãã·ã¥ã³ãã³ãå½¢å¼ã®ã¢ã¯ã·ã§ã³ããã«ã¼ããå©ç¨ã§ãã¾ãã",
            },
            agent_input_chips: {
                title: "ã³ã³ãã¼ã¶ã¼ã®ããã",
                subtitle: "ã¨ã¼ã¸ã§ã³ãå¥åã®è¿ãã«ã¯ã¤ãã¯ãããã¨ãã¦è¡¨ç¤ºããã¾ãã",
            },
            voice_panel: {
                title: "é³å£°ããã«",
                subtitle: "é³å£°ã¢ã·ã¹ã¿ã³ãããã«ã«è¡¨ç¤ºããã¾ãã",
            },
            run_list: {
                title: "å®è¡ã©ã³ä¸è¦§",
                subtitle: "execution run ã®ä¸è¦§ããè¡¨ç¤ºããã¾ãã",
            },
            run_card: {
                title: "å®è¡ã©ã³ã«ã¼ã",
                subtitle: "execution run ã«ã¼ãã«è¡¨ç¤ºããã¾ãã",
            },
            voice_tool: {
                title: "é³å£°ãã¼ã«",
                subtitle: "é³å£°ã¨ã¼ã¸ã§ã³ãããå¼ã³åºãå¯è½ãªãã¼ã«ã¨ãã¦å©ç¨ã§ãã¾ãã",
            },
            voice_action_block: {
                title: "é³å£°ã¢ã¯ã·ã§ã³ãã­ãã¯",
                subtitle: "é³å£°ã¢ã¯ã·ã§ã³ãã­ãã¯ã¨æä½è¦ç´ ã®ä¸­ã«è¡¨ç¤ºããã¾ãã",
            },
            session_agent: {
                title: "AI ã»ãã·ã§ã³",
                subtitle: "Happier ã»ãã·ã§ã³åã§å®è¡ä¸­ã®ã¢ã·ã¹ã¿ã³ããå©ç¨ã§ãããã¼ã«ãå¶å¾¡ãã¾ãã",
            },
            mcp: {
                title: 'MCP',
                subtitle: "Happier MCP ã¢ã¯ã·ã§ã³ã«ã¿ã­ã°ãä½¿ç¨ããå¤é¨ MCP ã¯ã©ã¤ã¢ã³ããå¶å¾¡ãã¾ãã",
            },
            cli: {
                title: "ã»ãã·ã§ã³å¶å¾¡ CLI",
                subtitle: "ã»ãã·ã§ã³å¶å¾¡ CLI ã®ç»é¢ããå©ç¨ã§ãã¾ãã",
            },
            contextual_ui: {
                title: "ã³ã³ãã­ã¹ã UI",
                subtitle: "å°ç¨ã®è¡¨ç¤ºåãæããªãã³ã³ãã­ã¹ã UI ä¸ã«è¡¨ç¤ºããã¾ãã",
            },
        },
    },

settingsSession: {
    terminalHostTitle: 'æ°ããã»ãã·ã§ã³ã®ã¿ã¼ããã«ãã¹ã',
    terminalHostNone: 'ã¿ã¼ããã«ãã¹ããªã',
    newSessionAfterSend: { title: "éä¿¡å¾ã®åä½", footer: "æ°è¦ã»ãã·ã§ã³ã®ã³ã³ãã¼ã¶ã¼ããéä¿¡ããã¨ãã®åä½ãé¸ã³ã¾ããéä¿¡ãé·æ¼ãããã¨ã1 ä»¶ã ãããä¸æ¹ã®åä½ãé¸ã¹ã¾ãã", openTitle: "ã»ãã·ã§ã³ãéã", openSubtitle: "éå§ãããããã»ãã·ã§ã³ã«ç§»åãã¾ãã", startAnotherTitle: "ãã®ã¾ã¾æ¬¡ãéå§", startAnotherSubtitle: "ããã¯ã°ã©ã¦ã³ãã§éå§ãç¶ããæ°ããä¸æ¸ããéãã¾ãã" },
    newSessionDraftEntry: {
        title: 'æ°ããã»ãã·ã§ã³ã®ä¸æ¸ã',
        footer: 'ãæ°ããã»ãã·ã§ã³ãã§ãã®ããã¤ã¹ã®ä¸æ¸ããç¶ããããæ°è¦ä½æããããé¸ã³ã¾ãã',
        resumeTitle: 'åã®ä¸æ¸ããåé',
        resumeSubtitle: 'ãã®ããã¤ã¹ã§ãæ°ããã»ãã·ã§ã³ãããå§ããä¸æ¸ããç¶ãã¾ãã',
        freshTitle: 'å¸¸ã«æ°ããå§ãã',
        freshSubtitle: 'ãæ°ããã»ãã·ã§ã³ããé¸ã¶ãã³ã«æ°ããä¸æ¸ããéãã¾ãã',
    },
	    sessionList: {
	        title: 'ã»ãã·ã§ã³ä¸è¦§',
	        footer: 'åã»ãã·ã§ã³è¡ã«è¡¨ç¤ºããåå®¹ãã«ã¹ã¿ãã¤ãºãã¾ãã',
	        tagsTitle: 'ã»ãã·ã§ã³ã¿ã°',
	        tagsEnabledSubtitle: 'ã»ãã·ã§ã³ä¸è¦§ã«ã¿ã°æä½ãè¡¨ç¤º',
	        tagsDisabledSubtitle: 'ã¿ã°æä½ãéè¡¨ç¤º',
         agentActivityCountTitle: 'è¡ã«ã¨ã¼ã¸ã§ã³ãæ°ãè¡¨ç¤º',
         agentActivityCountEnabledSubtitle: 'åã»ãã·ã§ã³ã§ä½æ¥­ä¸­ã®ã¨ã¼ã¸ã§ã³ãæ°ãè¡¨ç¤ºãã¾ã',
         agentActivityCountDisabledSubtitle: 'è¡ã«ã¨ã¼ã¸ã§ã³ãæ°ãè¡¨ç¤ºãã¾ãã',
	        workingStatusAnimatedTextTitle: 'ä½æ¥­ä¸­ãã­ã¹ãã®ã¢ãã¡ã¼ã·ã§ã³',
	        workingStatusAnimatedTextEnabledSubtitle: 'ã»ãã·ã§ã³ã®å®è¡ä¸­ã«ä½æ¥­ä¸­ã®åè©ãåãæ¿ãã¾ã',
	        workingStatusAnimatedTextDisabledSubtitle: 'ã»ãã·ã§ã³ã®å®è¡ä¸­ã¯åºå®ã®ãä½æ¥­ä¸­...ãã©ãã«ãè¡¨ç¤ºãã¾ã',
	        backgroundWorkAttentionModeTitle: "ããã¯ã°ã©ã¦ã³ãå¦çä¸­ã®æªèª­è¿ä¿¡",
	        backgroundWorkAttentionModeSubtitle: "ããã¯ã°ã©ã¦ã³ãå¦çãç¶ãã¦ããéã®æªèª­è¿ä¿¡ã®è¡¨ç¤ºåãé¸ã³ã¾ããããªãã¸ã®ãªã¯ã¨ã¹ãã¯å¼ãç¶ãç¢ºèªãå¿è¦ã§ãã",
	        backgroundWorkAttentionKeepWorkingTitle: "å¦çä¸­ã®ã¹ãã¼ã¿ã¹ãç¶­æ",
	        backgroundWorkAttentionKeepWorkingSubtitle: "å¦çä¸­ã®ã¹ãã¼ã¿ã¹ãç¶­æããæªèª­è¿ä¿¡ãããã¨ãã¯ä¸­å¤®ã«éãç¹ãè¡¨ç¤ºãã¾ã",
	        backgroundWorkAttentionKeepWorkingUnreadTitle: "ãå¦çä¸­ãã§æªèª­ã¹ãã¼ã¿ã¹ãè¡¨ç¤º",
	        backgroundWorkAttentionKeepWorkingUnreadSubtitle: "ã»ãã·ã§ã³ããå¦çä¸­ãã«æ®ããè¿ä¿¡ãèª­ãã¾ã§æªèª­ã¹ãã¼ã¿ã¹ãè¡¨ç¤ºãã¾ã",
	        backgroundWorkAttentionShowUnreadTitle: "æªèª­ã»ãã·ã§ã³ããç¢ºèªãå¿è¦ãã«ç§»å",
	        backgroundWorkAttentionShowUnreadSubtitle: "ããã¯ã°ã©ã¦ã³ãå¦çä¸­ã§ããæªèª­è¿ä¿¡ã®ããã»ãã·ã§ã³ããç¢ºèªãå¿è¦ãã«ç§»åãã¾ã",
	        attentionPromotionModeTitle: 'ç¢ºèªãå¿è¦ãªã»ãã·ã§ã³',
	        attentionPromotionModeSubtitle: 'å¯¾å¿å¾ã¡ã¾ãã¯ã¬ãã¥ã¼æºåå®äºã®ã»ãã·ã§ã³ãè¡¨ç¤ºããå ´æãé¸æãã¾ã',
	        attentionPromotionModeOffTitle: 'éå¸¸ã®ä½ç½®ã®ã¾ã¾',
	        attentionPromotionModeOffSubtitle: 'ã°ã«ã¼ãåã¨ä¸¦ã³é ããã®ã¾ã¾ç¶­æãã¾ã',
	        attentionPromotionModeGlobalTitle: 'ä¸é¨ã«ã¾ã¨ãã',
	        attentionPromotionModeGlobalSubtitle: 'ã»ãã®ã»ãã·ã§ã³ããä¸ã«ç¢ºèªã»ã¯ã·ã§ã³ãè¡¨ç¤ºãã¾ã',
	        attentionPromotionModeWithinGroupsTitle: 'ç¾å¨ã®ã°ã«ã¼ãã®ä¸é¨ã¸ç§»å',
	        attentionPromotionModeWithinGroupsSubtitle: 'ãã©ã«ãã¼ã¾ãã¯ã¯ã¼ã¯ã¹ãã¼ã¹åã«ç¶­æãã¾ã',
	        reminderAutoClearOnOpenTitle: "éããã¨ãã«ãªãã¤ã³ãã¼ãè§£é¤",
	        reminderAutoClearOnOpenSubtitle: "ãªãã«ããã¨æéãè¿ãããªãã¤ã³ãã¼ãæåã§è§£é¤ãã¾ããä»å¾ã®ãªãã¤ã³ãã¼ã¯äºç´ãããã¾ã¾ã§ãã",
	        attentionStandingDefaultTitle: 'ã»ãã·ã§ã³ããç¢ºèªãå¿è¦ãã«æ®ã',
	        attentionStandingDefaultEnabledSubtitle: 'ãã¹ã¦ã®ã»ãã·ã§ã³ããå¤ãã¾ã§ããã«æ®ãã¾ã',
	        attentionStandingDefaultDisabledSubtitle: 'ã»ãã·ã§ã³ã1ä»¶ãã¤æ®ã',
	        attentionStandingDefaultUnavailableSubtitle: 'ã¾ããç¢ºèªãå¿è¦ãªã»ãã·ã§ã³ãã§è¡¨ç¤ºä½ç½®ãé¸ãã§ãã ãã',
	        workingPlacementModeTitle: 'å¦çä¸­ã®ã»ãã·ã§ã³',
	        workingPlacementModeSubtitle: 'ç¾å¨å¦çä¸­ã®ã»ãã·ã§ã³ãè¡¨ç¤ºããå ´æãé¸æãã¾ã',
	        workingPlacementModeOffTitle: 'éå¸¸ã®ä½ç½®ã®ã¾ã¾',
	        workingPlacementModeOffSubtitle: 'å¦çä¸­ã®ã»ãã·ã§ã³ãç¾å¨ã®ã°ã«ã¼ãåã¨ä¸¦ã³é ã®ã¾ã¾ç¶­æãã¾ã',
	        workingPlacementModeGlobalTitle: 'ä¸é¨ã«ã¾ã¨ãã',
	        workingPlacementModeGlobalSubtitle: 'ç¢ºèªãå¿è¦ãªã»ãã·ã§ã³ã®ä¸ã«å¦çä¸­ã»ã¯ã·ã§ã³ãè¡¨ç¤ºãã¾ã',
	        workingPlacementModeWithinGroupsTitle: 'ç¾å¨ã®ã°ã«ã¼ãã®ä¸é¨ã¸ç§»å',
	        workingPlacementModeWithinGroupsSubtitle: 'å¦çä¸­ã®ã»ãã·ã§ã³ããã©ã«ãã¼ã¾ãã¯ã¯ã¼ã¯ã¹ãã¼ã¹åã«ç¶­æãã¾ã',
	        narrowWorkingIndicatorTitle: 'ãã­ã¼è¡¨ç¤ºã®ä½æ¥­ä¸­ã¤ã³ã¸ã±ã¼ã¿ã¼',
	        narrowWorkingIndicatorSpinnerSelectedSubtitle: 'ãã­ã¼è¡ã«å°ããªãã¥ã¼ãã©ã«ã¹ããã¼ãè¡¨ç¤ºãã¾ã',
	        narrowWorkingIndicatorPulseSelectedSubtitle: 'ãã­ã¼è¡ã«ç¹æ»ããããããè¡¨ç¤ºãã¾ã',
	        narrowWorkingIndicatorSpinnerTitle: 'ã¹ããã¼',
	        narrowWorkingIndicatorSpinnerSubtitle: 'ã»ãã·ã§ã³ã®ä½æ¥­ä¸­ã«ã³ã³ãã¯ããªãã¥ã¼ãã©ã«ã¹ããã¼ãè¡¨ç¤ºãã¾ãã',
	        narrowWorkingIndicatorPulseTitle: 'ç¹æ»ããã',
	        narrowWorkingIndicatorPulseSubtitle: 'ã»ãã·ã§ã³ã®ä½æ¥­ä¸­ã«ã³ã³ãã¯ããªã¢ãã¡ã¼ã·ã§ã³ããããè¡¨ç¤ºãã¾ãã',
	        workingIndicatorTitle: 'ä½æ¥­ã¤ã³ã¸ã±ã¼ã¿ã¼',
	        workingIndicatorSpinnerSelectedSubtitle: 'ã»ãã·ã§ã³ã®ä½æ¥­ä¸­ã«å°ããªãã¥ã¼ãã©ã«ã¹ããã¼ãè¡¨ç¤ºãã¾ã',
	        workingIndicatorPulseSelectedSubtitle: 'ã»ãã·ã§ã³ã®ä½æ¥­ä¸­ã«ç¹æ»ããããããè¡¨ç¤ºãã¾ã',
	        workingIndicatorSpinnerTitle: 'ã¹ããã¼',
	        workingIndicatorSpinnerSubtitle: 'ã»ãã·ã§ã³ã®ä½æ¥­ä¸­ã«ã³ã³ãã¯ããªãã¥ã¼ãã©ã«ã¹ããã¼ãè¡¨ç¤ºãã¾ãã',
	        workingIndicatorPulseTitle: 'ç¹æ»ããã',
	        workingIndicatorPulseSubtitle: 'ã»ãã·ã§ã³ã®ä½æ¥­ä¸­ã«ã³ã³ãã¯ããªã¢ãã¡ã¼ã·ã§ã³ããããè¡¨ç¤ºãã¾ãã',
	        identityDisplayTitle: 'ã»ãã·ã§ã³ã®è­å¥è¡¨ç¤º',
	        identityDisplaySubtitle: 'ä¸è¦§ã§ã»ãã·ã§ã³åã®åã«è¡¨ç¤ºãããã®ãé¸ã³ã¾ãã',
	        identityDisplayAvatarTitle: 'ã¢ãã¿ã¼',
	        identityDisplayAvatarSubtitle: 'åã»ãã·ã§ã³ã®çæã¢ãã¿ã¼ãè¡¨ç¤ºãã¾ãã',
	        identityDisplayAgentLogoTitle: 'ã¨ã¼ã¸ã§ã³ãã­ã´',
	        identityDisplayAgentLogoSubtitle: 'åã»ãã·ã§ã³ã®ã¨ã¼ã¸ã§ã³ãã­ã´ãè¡¨ç¤ºãã¾ãã',
	        identityDisplayNoneTitle: 'ãªã',
	        identityDisplayNoneSubtitle: 'ã»ãã·ã§ã³è¡ã®è­å¥ãã¼ã«ã¼ãéè¡¨ç¤ºã«ãã¾ãã',
	        headerIdentityDisplayTitle: 'ã»ãã·ã§ã³ãããã¼ã®è­å¥è¡¨ç¤º',
	        headerIdentityDisplaySubtitle: 'ã»ãã·ã§ã³åã§ã¿ã¤ãã«ã®åã«è¡¨ç¤ºããåå®¹ãé¸æãã¾ãã',
	        headerIdentityDisplayAvatarTitle: 'ã¢ãã¿ã¼',
	        headerIdentityDisplayAvatarSubtitle: 'ã»ãã·ã§ã³ã®çæãããã¢ãã¿ã¼ãè¡¨ç¤ºãã¾ãã',
	        headerIdentityDisplayAgentLogoTitle: 'ã¨ã¼ã¸ã§ã³ãã®ã­ã´',
	        headerIdentityDisplayAgentLogoSubtitle: 'ã»ãã·ã§ã³ãå®è¡ãã¦ããã¨ã¼ã¸ã§ã³ãã®ã­ã´ãè¡¨ç¤ºãã¾ãã',
	        headerIdentityDisplayNoneTitle: 'ãªã',
	        headerIdentityDisplayNoneSubtitle: 'ãããã¼ãã»ãã·ã§ã³ã®ã¿ã¤ãã«ããå§ãã¾ãã',
	        activeColorTitle: 'ã¢ã¯ãã£ããªã¿ã¤ãã«è²',
	        activeColorSubtitle: 'ã¢ã¯ãã£ããªã¿ã¤ãã«è²ãä½¿ãã»ãã·ã§ã³ãé¸ã³ã¾ãã',
	        activeColorActivityAndAttentionTitle: 'åä½ä¸­ã¨æ³¨æãå¿è¦',
	        activeColorActivityAndAttentionSubtitle: 'åä½ä¸­ã®ã»ãã·ã§ã³ã¨æ³¨æãå¿è¦ãªã»ãã·ã§ã³ã«ã¢ã¯ãã£ãè²ãä½¿ãã¾ãã',
	        activeColorAttentionOnlyTitle: 'æ³¨æãå¿è¦ãªãã®ã®ã¿',
	        activeColorAttentionOnlySubtitle: 'æ³¨æãå¿è¦ãªã»ãã·ã§ã³ã«ã®ã¿ã¢ã¯ãã£ãè²ãä½¿ãã¾ãã',
	        activeColorAllActiveTitle: 'ãã¹ã¦ã®ã¢ã¯ãã£ãã»ãã·ã§ã³',
	        activeColorAllActiveSubtitle: 'ã¢ã¯ãã£ãã§æ¥ç¶ä¸­ã®ãã¹ã¦ã®ã»ãã·ã§ã³ã«ã¢ã¯ãã£ãè²ãä½¿ãã¾ãã',
	        folderSortModeTitle: 'ãã©ã«ãã¼ã®é åº',
	        folderSortModeSubtitle: 'ãã©ã«ãã¼ã¨ã»ãã·ã§ã³ããªã¹ãåã§ã©ãä¸¦ã¹ãããé¸ã³ã¾ãã',
	        folderSortModeFoldersFirstTitle: 'ãã©ã«ãã¼ãåã«è¡¨ç¤º',
	        folderSortModeFoldersFirstSubtitle: 'åã¯ã¼ã¯ã¹ãã¼ã¹ã¾ãã¯ãã©ã«ãã¼ã§ããã©ã«ãã¼ãã»ãã·ã§ã³ããä¸ã«ã¾ã¨ãã¾ãã',
	        folderSortModeMixedTitle: 'ã»ãã·ã§ã³ã¨æ··å¨',
	        folderSortModeMixedSubtitle: 'ãã©ã«ãã¼ã¨ã»ãã·ã§ã³ã®æ­£ç¢ºãªå±æé åºãä¿æãã¾ãã',
	        sectionModeTitle: 'ã»ãã·ã§ã³ã»ã¯ã·ã§ã³',
	        sectionModeActivitySelectedSubtitle: 'ã¢ã¯ãã£ãã¨éã¢ã¯ãã£ãã®ã»ãã·ã§ã³ãåãã',
	        sectionModeSingleSelectedSubtitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹å¥ã«ã¾ã¨ãã 1 ã¤ã®ã»ãã·ã§ã³ã»ã¯ã·ã§ã³ãè¡¨ç¤º',
	        sectionModeActivityTitle: 'ã¢ã¯ãã£ãã¨éã¢ã¯ãã£ã',
	        sectionModeActivitySubtitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹ã§ã°ã«ã¼ãåããåã«ãã¢ã¯ãã£ããã£å¥ã«ã»ãã·ã§ã³ãåãã¾ãã',
	        sectionModeSingleTitle: 'ãã¹ã¦ã®ã»ãã·ã§ã³ãã¾ã¨ãã',
	        sectionModeSingleSubtitle: '1 ã¤ã®ã»ãã·ã§ã³ã»ã¯ã·ã§ã³ãä½¿ããåã»ãã·ã§ã³ãã¯ã¼ã¯ã¹ãã¼ã¹å¥ã«ã°ã«ã¼ãåãã¾ãã',
	        workspacePathDisplayTitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹å',
	        workspacePathDisplayNameSelectedSubtitle: 'æ¢å®ã§æå¾ã®ãã©ã«ãã¼åãè¡¨ç¤º',
	        workspacePathDisplayPathSelectedSubtitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã«ãã¹ãè¡¨ç¤º',
	        workspacePathDisplayName: 'ãã©ã«ãã¼å',
	        workspacePathDisplayNameDescription: 'ã¯ã¼ã¯ã¹ãã¼ã¹åãå¤æ´ãã¦ããªãå ´åã¯ããã¹ã®æå¾ã®é¨åãä½¿ãã¾ãã',
	        workspacePathDisplayPath: 'ãã«ãã¹',
	        workspacePathDisplayPathDescription: 'ã¯ã¼ã¯ã¹ãã¼ã¹åãå¤æ´ãã¦ããªãå ´åã¯ãæ´å½¢æ¸ã¿ã®ã¯ã¼ã¯ã¹ãã¼ã¹ãã¹ãä½¿ãã¾ãã',
	        workspaceFaviconsTitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹ã®ãã¡ãã³ã³',
	        workspaceFaviconsEnabledSubtitle: 'æ¤åºãããã­ã¸ã§ã¯ãã®ãã¡ãã³ã³ãã¯ã¼ã¯ã¹ãã¼ã¹åã®æ¨ªã«è¡¨ç¤º',
	        workspaceFaviconsDisabledSubtitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹è¦åºãã§ãã­ã¸ã§ã¯ãã®ãã¡ãã³ã³ãéè¡¨ç¤º',
	        workspaceMachineSubtitlesTitle: 'ãã·ã³å',
	        workspaceMachineSubtitlesEnabledSubtitle: 'å¿è¦ãªå ´åã«ã¯ã¼ã¯ã¹ãã¼ã¹åã®ä¸ã«ãã·ã³åãè¡¨ç¤º',
	        workspaceMachineSubtitlesDisabledSubtitle: 'ã¯ã¼ã¯ã¹ãã¼ã¹è¦åºãã§ãã·ã³åãéè¡¨ç¤º',
	      },
	    mobileWorkspaceExperience: {
	        groupTitle: 'ã¢ãã¤ã«ã¯ã¼ã¯ã¹ãã¼ã¹',
	        groupFooter: 'ã¹ãã¼ããã©ã³ãµã¤ãºã®ã»ãã·ã§ã³ç»é¢ã®æ§æãè¨­å®ãã¾ãã',
	        title: 'ã³ãã¯ãããã¢ã¼ã',
	        subtitle: 'ã»ãã·ã§ã³åã§ä½¿ãã¹ãã¼ããã©ã³åãã¬ã¤ã¢ã¦ããé¸æãã¾ãã',
	        options: {
	            cockpitTitle: 'ã³ãã¯ããã',
	            cockpitSubtitle: 'ãã£ããããã¡ã¤ã«ãGitãã¿ããã¿ã¼ããã«ãä¸é¨ã¿ãã§åãæ¿ãã¾ãã',
	            classicTitle: 'ã¯ã©ã·ãã¯',
	            classicSubtitle: 'å¾æ¥ã®ã»ãã·ã§ã³ç»é¢ã¬ã¤ã¢ã¦ããä½¿ãã¾ãã',
	        },
	    },
	    cockpitSwipeNavigation: {
	        title: 'ã¹ã¯ã¤ãã§ã»ãã·ã§ã³ãåãæ¿ã',
	        enabledSubtitle: 'ä¸é¨ãã¼ãå·¦å³ã«ã¹ã¯ã¤ããã¦ã»ãã·ã§ã³ãåãæ¿ãã¾ã',
	        disabledSubtitle: 'ä¸é¨ãã¼ã®ã¹ã¯ã¤ãã§ã¯ã»ãã·ã§ã³ãåãæ¿ãã¾ãã',
	    },
	    input: {
	        title: 'å¥åã®å¤è¦³',
	        footer: 'ã¨ã¼ã¸ã§ã³ãå¥åãã¼ã®å¤è¦³ãè¨­å®ãã¾ãã',
	    },
        detailedBehavior: {
            title: 'è©³ç´°ãªã»ãã·ã§ã³åä½',
            footer: 'å¥åããã­ãã¤ãã¼å¶éãåéãã¿ã¼ããã«ã®è©³ç´°è¨­å®ãéãã¾ãã',
        },
        rootGroups: {
            launchDefaults: { title: 'æ°è¦ã»ãã·ã§ã³ã®æ¢å®å¤', footer: 'æ°ããã»ãã·ã§ã³ã®éå§æ¹æ³ã¨è¨æ¶ããé¸æåå®¹ãé¸ã³ã¾ãã' },
            listOrganization: { title: 'ã»ãã·ã§ã³ãªã¹ãã®æ´ç', footer: 'ä¸¦ã³é ãã°ã«ã¼ãåãã»ã¯ã·ã§ã³ãéã¢ã¯ãã£ããªã»ãã·ã§ã³ããã¹ã¯ããããã¤ã³ã®æ¢å®å¤ãå¶å¾¡ãã¾ãã' },
            rowDetails: { title: 'ã»ãã·ã§ã³è¡ã®è©³ç´°', footer: 'åã»ãã·ã§ã³è¡ã«è¡¨ç¤ºããã©ãã«ã¨è¦è¦çãªè©³ç´°ãé¸ã³ã¾ãã' },
            activitySignals: { title: 'ã¢ã¯ãã£ããã£ã¨ã¹ãã¼ã¿ã¹ã®è¡¨ç¤º', footer: 'ã¢ã¯ãã£ããä½æ¥­ä¸­ãæ³¨æãå¿è¦ãªã»ãã·ã§ã³ãã©ã®ããã«ç®ç«ãããããå¶å¾¡ãã¾ãã' },
            mobileLayout: { title: 'ã¢ãã¤ã«ã®ã»ãã·ã§ã³ã¬ã¤ã¢ã¦ã', footer: 'ã»ãã·ã§ã³åã§ä½¿ãé»è©±åãã¬ã¤ã¢ã¦ããé¸ã³ã¾ããã³ãã¯ãããã§ã¯ãä¸é¨ãã¼ãå·¦å³ã«ã¹ã¯ã¤ãããã¨ãæå¾ã«è¦ãä¸è¦§ã®é åºã§æ¬¡ã¾ãã¯åã®ã»ãã·ã§ã³ã«ç§»åãã¾ãã' },
            agentPersonalization: { title: 'ã¨ã¼ã¸ã§ã³ãã®ãã­ã³ããæç¤º', footer: 'ã¨ã¼ã¸ã§ã³ãã«ã»ãã·ã§ã³åãè¿ä¿¡åè£ãææ¡ãããæç¤ºãå¶å¾¡ãã¾ãã' },
        },
        composer: {
            title: 'å¥åã¨éä¿¡',
            entrySubtitle: 'Enter ã§éä¿¡ãå±¥æ­´ãå¥åæ¬ã®å¤è¦³ãå®è¡ä¸­ã®éä¿¡åä½ã',
        },
        providerLimits: {
            title: 'ãã­ãã¤ãã¼å¶éã¨ä½¿ç¨é',
            entrySubtitle: 'ä½¿ç¨å¶éããã®åå¾©ã¨ã³ã³ãã¼ã¶ã¼æ¨ªã®ä½¿ç¨éã²ã¼ã¸ã',
        },
        resume: {
            title: 'åéã¨ãã³ããªã',
            entrySubtitle: 'ãã©ã³ã¹ã¯ãªããåçã«ããåéã¨ãã·ã³éç§»åã®æ¢å®å¤ã',
        },
        runtime: {
            title: 'ã©ã³ã¿ã¤ã ã¨ã¿ã¼ããã«',
            entrySubtitle: 'tmuxãWindows Terminal ã¦ã£ã³ãã¦ãTerminal Connect äºææ§ã',
        },
    banners: {
        title: 'ããã¼',
        footer: 'å¥åæ¬ã®ä¸ã®ããã¼ã¯ã¹ãã¼ã¿ã¹ããã¸ã«æããããã¾ãããã®ç¶æãè¨æ¶ãããã©ãããé¸ã¹ã¾ãã',
        rememberVisibilityTitle: 'ããã¼ã®è¡¨ç¤ºç¶æãè¨æ¶ãã',
        rememberVisibilitySubtitle: 'éããããã¼ã¯ããã®ç«¯æ«ã®ãã¹ã¦ã®ã»ãã·ã§ã³ã§éè¡¨ç¤ºã®ã¾ã¾ã«ãªãã¾ãã',
        resetHiddenTitle: 'éè¡¨ç¤ºã®ããã¼ããã¹ã¦è¡¨ç¤º',
        resetHiddenSubtitle: 'ãã®ç«¯æ«ã§éè¡¨ç¤ºã«ããããã¼ãè§£é¤ãã¾ãã',
    },
    inputBehavior: {
        keepFocusTitle: "éä¿¡å¾ãã³ã³ãã¼ã¶ã¼ã«ãã©ã¼ã«ã¹ãä¿ã¤",
        keepFocusSubtitle: "å¥åæ¬ã«çã¾ããããæ¬¡ã®ã¡ãã»ã¼ã¸ãæ¸ãã¾ãã",
        typeToFocusTitle: "ã©ãããã§ãå¥å",
        typeToFocusSubtitle: "ãã­ã¹ãæ¬ã®å¤ã§å¥åãå§ããã¨ãã¡ãã»ã¼ã¸æ¬ã«ç§»åãã¾ãã",
        title: 'å¥åã®åä½',
        footer: 'Enterã§éä¿¡ã¨ã¡ãã»ã¼ã¸å±¥æ­´ã®åä½ãè¨­å®ãã¾ãã',
        enterToSendEnabledNativeSubtitle: 'Enterã§éä¿¡',
    },
    windows: {
        title: 'Windows',
        defaultModeTitle: 'Windows ãªã¢ã¼ãã»ãã·ã§ã³ã®æ¢å®ã¢ã¼ã',
        windowNameTitle: 'Windows Terminal ã®ã¦ã£ã³ãã¦å',
        windowNamePlaceholder: 'happier',
        windowNameHint: 'Windows Terminal ã§éãã»ãã·ã§ã³ã¯ãã®ååä»ãã¦ã£ã³ãã¦ãä½¿ããæ°ããã»ãã·ã§ã³ãã¿ãã¨ãã¦è¡¨ç¤ºã§ãã¾ãã',
    },
    advanced: {
        title: 'è©³ç´°',
    },
    messageSending: {
      inactiveResumePolicyTitle: "éä¿¡å¾ã®èªååé",
      inactiveResumePolicySubtitle: "éã¢ã¯ãã£ããªã»ãã·ã§ã³ã¸éä¿¡ããå¾ã® Happier ã®åä½ãé¸æãã¾ãã",
      inactiveResumePolicy: {
        whenAvailableTitle: "ä»ãããã¾ãã¯ãã·ã³å¾©å¸°æ",
        whenAvailableSubtitle: "å°éå¯è½ãªãããåéããããã§ãªããã°ãã¼ã¢ã³åæ¥ç¶æã«å¦çãã¾ãã",
        onlineOnlyTitle: "ãã·ã³ããªã³ã©ã¤ã³ã®å ´åã®ã¿",
        onlineOnlySubtitle: "éä¿¡æã«ä¸åº¦ã ãè©¦ãã¾ããå©ç¨ã§ããªãå ´åã¯ã¡ãã»ã¼ã¸ãã­ã¥ã¼ã«æ®ãã¾ãã",
        manualTitle: "èªåã§ã¯åéããªã",
        manualSubtitle: "ã»ãã·ã§ã³ãåéããã¾ã§ãå¸¸ã«ã¡ãã»ã¼ã¸ãã­ã¥ã¼ã«æ®ãã¾ãã",
      },
      title: "ã¡ãã»ã¼ã¸éä¿¡",
      footer: 'ã¨ã¼ã¸ã§ã³ãã®ä½æ¥­ä¸­ã«ã¡ãã»ã¼ã¸ãéã£ãã¨ãã®åä½ãé¸ã³ã¾ãã',
      busySend: {
        addToTurnTitle: 'ç¾å¨ã®ã¿ã¼ã³ã«æ¿å¥',
        addToTurnSubtitle: 'ã¨ã¼ã¸ã§ã³ããããã«èª­ã¿åããä½æ¥­ãç¶ãã¾ããã¿ã¼ããã«ã«ç´æ¥å¥åããã®ã¨åãã§ããã¿ã¼ã³ã®éä¸­ã§åãåããªãå ´åã¯ãã¿ã¼ã³ãçµããã¾ã§ä¿çä¸­ã§å¾æ©ãã¾ãã',
        waitForTurnTitle: 'ã¿ã¼ã³çµäºã¾ã§ã­ã¥ã¼ã«è¿½å ',
        waitForTurnSubtitle: 'ã¡ãã»ã¼ã¸ãä¿çä¸­ã«ç½®ããç·¨éãä¸¦ã¹æ¿ããããããã§ãã¿ã¼ã³ãçµãã£ããéä¿¡ãã¾ãã',
        interruptTitle: 'ä¸­æ­ãã¦éä¿¡',
        interruptSubtitle: 'ã¨ã¼ã¸ã§ã³ãã®ä½æ¥­ãæ­¢ãã¦ãããã«ã¡ãã»ã¼ã¸ãéä¿¡ãã¾ãã',
      },
      inactiveSessionsTitle: 'éã¢ã¯ãã£ããªã»ãã·ã§ã³',
      inactiveSessionsFooter: 'ã¨ã¼ã¸ã§ã³ããåæ­¢ãã¦ãããã¾ãã¯ãã·ã³ããªãã©ã¤ã³ã®ã»ãã·ã§ã³ã«éä¿¡ããã¨ãã«é©ç¨ããã¾ãã',
        pendingDrainModeTitle: "ä¿çã­ã¥ã¼ã®å¦ç",
        pendingDrainModeFooter:
          "ã¨ã¼ã¸ã§ã³ããæºåã§ãããã³ã«1ä»¶ã ãå¦çããããä¿çã­ã¥ã¼å¨ä½ãã¾ã¨ãã¦å¦çããããé¸ã³ã¾ãã",
        pendingDrainMode: {
          oneAtATimeTitle: "1ä»¶ãã¤å¦ç",
          oneAtATimeSubtitle:
            "ã¨ã¼ã¸ã§ã³ããæºåã§ãããã³ã«ãæ¬¡ã®ä¿çã¡ãã»ã¼ã¸ã ããå¦çãã¾ãã",
          drainAllTitle: "ä¿çã¡ãã»ã¼ã¸ããã¹ã¦å¦ç",
          drainAllSubtitle:
            "æ¬¡ã®æºåå®äºã¿ã¤ãã³ã°ã§ãã­ã¥ã¼åã®å¨ã¡ãã»ã¼ã¸ãã¾ã¨ãã¦å¦çãã¾ãï¼å¾æ¥ã®åä½ï¼ã",
        },
        pendingDeliveryTimingTitle: "ä¿çã­ã¥ã¼ã®éä¿¡ã¿ã¤ãã³ã°",
        pendingDeliveryTimingFooter:
          "ä¿çã¡ãã»ã¼ã¸ãã¡ã¤ã³å¿ç­ã®æºåå®äºå¾ã«éä¿¡ããããè¿½è·¡ä¸­ã®ã©ã³ã¿ã¤ã æ´»åããã¹ã¦ã¢ã¤ãã«ã«ãªãã¾ã§å¾ã¤ããé¸ã³ã¾ãã",
        pendingDeliveryTiming: {
          afterForegroundReadyTitle: "ã¡ã¤ã³å¿ç­ã®å¾",
          afterForegroundReadySubtitle:
            "ã¨ã¼ã¸ã§ã³ããæ¬¡ã®ã¿ã¼ã³ãåãä»ããããããã«ãªã£ãããä¿çã¡ãã»ã¼ã¸ãéä¿¡ãã¾ãã",
          afterRuntimeIdleTitle: "ã©ã³ã¿ã¤ã ãã¢ã¤ãã«ã«ãªã£ãã",
          afterRuntimeIdleSubtitle:
            "è¿½è·¡ä¸­ã®ã©ã³ã¿ã¤ã æ´»åãç¶ãã¦ããéã¯ãä¿çã¡ãã»ã¼ã¸ãå¾æ©ããã¾ãã",
        },
        nonSteerablePromptTitle: 'ã¡ãã»ã¼ã¸ãã¢ã¯ãã£ããªã¿ã¼ã³ã«åæ ã§ããªãã¨ã',
        nonSteerablePromptFooter: 'æ¨©éã¢ã¼ãã®å¤æ´ã /clearã»/compact ã¯ã¿ã¼ã³ã®éä¸­ã§ã¯é©ç¨ã§ãã¾ãããã¨ã¼ã¸ã§ã³ããå¦çä¸­ã®ã¨ããããããã¡ãã»ã¼ã¸ãã©ãæ±ããé¸æãã¾ãã',
        nonSteerablePrompt: {
          askTitle: 'æ¯åç¢ºèª',
          askSubtitle: 'ãä¸­æ­ãã¦ä»ããéä¿¡ãããã¿ã¼ã³çµäºå¾ã«ã­ã¥ã¼ã¸ããæç¤ºãã¾ãã',
          queueSilentlyTitle: 'ç¢ºèªããã­ã¥ã¼ã¸',
          queueSilentlySubtitle: 'ç¢ºèªãªãã§ã¡ãã»ã¼ã¸ãä¿çã­ã¥ã¼ã«å¥ãã¾ãã',
          offTitle: 'ãªãï¼å¾æ¥åä½ï¼',
          offSubtitle: 'å¤æ´ãã¿ã¼ã³ä¸­ã«é©ç¨ã§ããªãã¦ãå¾æ¥ã©ããéä¿¡ãã¾ãã',
        },
      },
      usageLimitRecovery: {
        title: "ä½¿ç¨å¶éã®åå¾©",
        footer:
          "ãã­ãã¤ãã¼ãç¶è¡åã®å¾æ©ãæ±ããã¨ãã® Happier ã®åä½ãé¸ã³ã¾ãã",
        modeTitle: "ä½¿ç¨å¶éã«éããã¨ã",
        askTitle: "æ¯åç¢ºèª",
        askSubtitle: "å¾æ©ã¾ãã¯åè©¦è¡ã®åã«ã»ãã·ã§ã³æä½ãè¡¨ç¤ºãã¾ãã",
        askSelectedSubtitle: "å¾æ©ã¾ãã¯åè©¦è¡ã®åã«ç¢ºèªãã¾ãã",
        autoWaitTitle: "èªåã§ç¶è¡",
        autoWaitSubtitle:
          "ãã­ãã¤ãã¼ãä½¿ç¨å¯è½ã«ãªã£ãã¨å ±åãããå¾æ©ãã¦åéãã¾ãã",
        autoWaitSelectedSubtitle: "èªåã§å¾æ©ãã¦åéãã¾ãã",
        resumePromptTitle: "ç¶ç¶ãã­ã³ãã",
        resumePromptStandardTitle: "ç¶ç¶ãã­ã³ãããéä¿¡",
        resumePromptStandardSubtitle:
          "åå¾©å¾ãä¸­æ­ãããã³ã³ãã­ã¹ãããç¶è¡ãããããã­ãã¤ãã¼ã«ä¾é ¼ãã¾ãã",
        resumePromptStandardSelectedSubtitle:
          "åå¾©å¾ã«ç¶ç¶ãã­ã³ãããéä¿¡ãã¾ãã",
        resumePromptOffTitle: "èªåéä¿¡ããªã",
        resumePromptOffSubtitle:
          "åå¾©å¾ã¯æåå¥åãå¾ã¤ç¶æã«ãã¾ãã",
        resumePromptOffSelectedSubtitle: "åå¾©å¾ã¯æåå¥åãå¾ã¡ã¾ãã",
        resumePromptCustomTitle: "ã«ã¹ã¿ã ãã­ã³ãããéä¿¡",
        resumePromptCustomSubtitle: "åå¾©å¾ã«ç¬èªã®ç¶ç¶ãã­ã³ãããéä¿¡ãã¾ãã",
        resumePromptCustomSelectedSubtitle: "åå¾©å¾ã«ã«ã¹ã¿ã ç¶ç¶ãã­ã³ãããéä¿¡ãã¾ãã",
        customResumePromptTitle: "ã«ã¹ã¿ã ç¶ç¶ãã­ã³ãã",
        customResumePromptPlaceholder: "ä¸­æ­ããã¨ããããç¶ãã¦ãã ããã",
      },
      providerUsageGauge: {
          numberTitle: "ãªã³ã°ä¸­å¤®ã®æ°å¤",
          numberSubtitle: "ãªã³ã°åã®æ°å¤ã«ä½¿ãä¸éãé¸æãã¾ããå©ç¨ã§ããªãå ´åã¯ãæ®éãæãå°ãªãä¸éãä½¿ãã¾ãã",
        title: "ãã­ãã¤ãã¼ä½¿ç¨é",
        footer:
          "ãã¹ã¦ã®ã¢ã«ã¦ã³ãã®å¥åæ¬ã«è¡¨ç¤ºããã²ã¼ã¸ãé¸æãã¾ããåãã¼ã«ã§é¸æãããä½¿ç¨å¶éãé©ç¨ããã¾ãããæ°ã«å¥ãã¯ç¾å¨ã®ã¢ã«ã¦ã³ãã«ã²ã¼ã¸ãè¿½å ãã¾ãã",
        visibilityTitle: "ãã­ãã¤ãã¼ä½¿ç¨éã²ã¼ã¸ãè¡¨ç¤º",
        visibilityEnabledSubtitle:
          "å©ç¨å¯è½ãªå ´åãå¥åæ¬ã®æ¨ªã«ãã­ãã¤ãã¼ã®æ®ãã¯ã©ã¼ã¿ãè¡¨ç¤ºãã¾ãã",
        visibilityHiddenSubtitle: "å¥åæ¬ã®ãã­ãã¤ãã¼ã¯ã©ã¼ã¿ãéè¡¨ç¤ºã«ãã¾ãã",
        windowTitle: "ã²ã¼ã¸ã®æé",
        labelsTitle: 'ä½¿ç¨éã©ãã«ãè¡¨ç¤º',
        labelsSubtitle: 'ã³ã³ãã­ã¹ãã¨ãã­ãã¤ãã¼ã®ä½¿ç¨éã«ã©ãã«ãè¡¨ç¤ºãã¾ãã',
        windowMostConstrainedTitle: "æãå¶ç´ãå¼·ã",
        windowMostConstrainedSubtitle:
          "ä¿¡é ¼ã§ããã¯ã©ã¼ã¿æéã®ãã¡æ®ããæãå°ãªããã®ãè¡¨ç¤ºãã¾ãã",
        windowDailyTitle: "æ¥æ¬¡",
        windowDailySubtitle: "æ¥æ¬¡ã¯ã©ã¼ã¿æéãåªåãã¾ãã",
        windowWeeklyTitle: "é±æ¬¡",
        windowWeeklySubtitle: "é±æ¬¡ã¯ã©ã¼ã¿æéãåªåãã¾ãã",
        windowSessionTitle: "ç­ãæé",
        windowSessionSubtitle: "5æéã®ä¸éãªã©ãç­ãæéã®ä½¿ç¨å¶éãè¡¨ç¤ºãã¾ãã",
        windowPrimaryTitle: "ãã©ã¤ããª",
        windowPrimarySubtitle: "ãã­ãã¤ãã¼ã®ãã©ã¤ããªã¯ã©ã¼ã¿æéãåªåãã¾ãã",
        windowSecondaryTitle: "ã»ã«ã³ããª",
        windowSecondarySubtitle: "ãã­ãã¤ãã¼ã®ã»ã«ã³ããªã¯ã©ã¼ã¿æéãåªåãã¾ãã",
      },
      thinking: {
        title: "æè",
        footer:
          "æèã¡ãã»ã¼ã¸ãã»ãã·ã§ã³ã®ãã©ã³ã¹ã¯ãªããã«ã©ãè¡¨ç¤ºããããè¨­å®ãã¾ãã",
          displayModeTitle: "æèã®è¡¨ç¤º",
          displayMode: {
            inlineSummaryTitle: "ã¤ã³ã©ã¤ã³ï¼è¦ç´ï¼",
            inlineSummarySubtitle: "1è¡ã®è¦ç´ãè¡¨ç¤ºãã¾ããã¿ããã§å±éãã¾ãã",
            inlineTitle: "ã¤ã³ã©ã¤ã³ï¼å¨æï¼",
            inlineSubtitle: "æèã¡ãã»ã¼ã¸å¨æããã©ã³ã¹ã¯ãªããã«ç´æ¥è¡¨ç¤ºãã¾ãã",
            toolTitle: "ãã¼ã«ã«ã¼ã",
            toolSubtitle: "æèã¡ãã»ã¼ã¸ããæ¨è«ããã¼ã«ã«ã¼ãã¨ãã¦è¡¨ç¤ºãã¾ãã",
            hiddenTitle: "éè¡¨ç¤º",
            hiddenSubtitle: "æèã¡ãã»ã¼ã¸ããã©ã³ã¹ã¯ãªããããéè¡¨ç¤ºã«ãã¾ãã",
          },
              inlineChromeTitle: "æèã«ã¼ã",
              inlineChromeSubtitle: "ã¤ã³ã©ã¤ã³æèãæ§ãããªã«ã¼ãèæ¯ã§è¡¨ç¤ºãã¾ãã",
        },
      toolRendering: {
        title: "ãã¼ã«è¡¨ç¤º",
          footer:
            "ã»ãã·ã§ã³ã®ã¿ã¤ã ã©ã¤ã³ã«è¡¨ç¤ºãããã¼ã«ã®è©³ç´°éãè¨­å®ãã¾ããããã¯UIè¨­å®ã§ãããã¨ã¼ã¸ã§ã³ãã®åä½ã¯å¤ããã¾ããã",
          defaultToolDetailLevelTitle: "ããã©ã«ãã®ãã¼ã«è©³ç´°ã¬ãã«",
          expandedToolDetailLevelTitle: "å±éæã®ãã¼ã«è©³ç´°ã¬ãã«",
          cardTapActionTitle: "ã¿ããåä½",
          timelineChrome: {
            title: "ã¿ã¤ã ã©ã¤ã³ã®ãã¼ã«è¡¨ç¤ºã¹ã¿ã¤ã«",
            cardsTitle: "ã«ã¼ã",
          cardsSubtitle:
            "è©³ç´°ã¬ãã«ã«å¿ãã¦ããã¼ã«ã«ã¼ãã«åå®¹ãã¤ã³ã©ã¤ã³è¡¨ç¤ºãã¾ãã",
          activityFeedTitle: "ãã¼ã«ãã£ã¼ã",
          activityFeedSubtitle: "é«å¯åº¦è¡¨ç¤ºã«æé©åãããã³ã³ãã¯ããªè¡è¡¨ç¤ºã",
        },
        cardDensity: {
          title: "ã«ã¼ãå¯åº¦",
          comfortableTitle: "ãã£ãã",
          comfortableSubtitle: "ä½ç½ãå¤ããããæç¢ºã«åºåãã¾ãã",
          compactTitle: "ã³ã³ãã¯ã",
          compactSubtitle: "ãããã¼ãè©°ããããã£ã³ã°ãæ¸ããã¾ãã",
        },
        activityFeed: {
          defaultDetailTitle: "ãã¼ã«ãã£ã¼ãã®æ¢å®è©³ç´°",
          expandedDetailTitle: "ãã¼ã«ãã£ã¼ãã®å±éæè©³ç´°",
          tapActionTitle: "ã¿ããåä½ï¼ãã¼ã«ãã£ã¼ãï¼",
          tapAction: {
            expandTitle: "å±é",
            expandSubtitle: "ã¿ããã§ã¤ã³ã©ã¤ã³è©³ç´°ãå±é/æãããã¿ãã¾ãã",
            openTitle: "éã",
            openSubtitle: "ã¿ããã§ãã«ãã¼ã«ãã¥ã¼ç»é¢ãéãã¾ãã",
          },
          defaultExpandedTitle: "æ¢å®ã§å±é",
          defaultExpandedSubtitle:
            "ãã¼ã«ãã£ã¼ãã§ãã¼ã«è¡ãæ¢å®ã§å±éãã¾ãã",
        },
        localControlDefaultTitle: "ã­ã¼ã«ã«å¶å¾¡ã®ããã©ã«ã",
        showDebugByDefaultTitle: "ããã©ã«ãã§ãããã°ãè¡¨ç¤º",
        showDebugByDefaultSubtitle:
          "ãã«ãã¼ã«ãã¥ã¼ã§çã®ãã¼ã«ãã¤ã­ã¼ããèªåå±éãã¾ãã",
      },
      transcript: {
        title: "ãã©ã³ã¹ã¯ãªãã",
        entrySubtitle: "ãã©ã³ã¹ã¯ãªããè¨­å®ãéã",
        footer:
          "ãã£ããã®è¡¨ç¤ºæ¹æ³ã¨ãã©ã³ã¹ã¯ãªããã®æåãã«ã¹ã¿ãã¤ãºãã¾ãã",
        codeDiffs: 'ã³ã¼ãã¨å·®å',
        codeDiffsFooter: 'ãã©ã³ã¹ã¯ãªããã§ã³ã¼ãã¨å·®åã³ã³ãã³ããã©ã®ããã«è¡¨ç¤ºãããè¨­å®ãã¾ãã',
        layoutTitle: "ã¬ã¤ã¢ã¦ã",
        layoutFooter:
          "ã·ã³ãã«ãªç·å½¢ãã©ã³ã¹ã¯ãªããã¨ã¿ã¼ã³è¡¨ç¤ºãé¸ã¹ã¾ãã",
        layoutPickerTitle: "ãã©ã³ã¹ã¯ãªããã¬ã¤ã¢ã¦ã",
        messageTimestampsTitle: "ã¡ãã»ã¼ã¸ã®ä¸ã«æå»ã¨æ¥ä»ãè¡¨ç¤º",
        messageTimestampsSubtitle:
          "ã¦ã¼ã¶ã¼ã¨ã¢ã·ã¹ã¿ã³ãã®åã¡ãã»ã¼ã¸ã®ä¸ã«ã¿ã¤ã ã¹ã¿ã³ããè¡¨ç¤ºãã¾ãã",
        messageTimestamps: {
          hoverWebHiddenMobileTitle: "Webã§ã¯ããã¼æãã¢ãã¤ã«ã§ã¯éè¡¨ç¤º",
          hoverWebHiddenMobileSubtitle:
            "Webã§ã¯ã¡ãã»ã¼ã¸æä½ã¨ä¸ç·ã«ã¿ã¤ã ã¹ã¿ã³ããè¡¨ç¤ºããã¢ãã¤ã«ã§ã¯éè¡¨ç¤ºã«ãã¾ãã",
          hoverWebAlwaysMobileTitle: "Webã§ã¯ããã¼æãã¢ãã¤ã«ã§ã¯å¸¸ã«è¡¨ç¤º",
          hoverWebAlwaysMobileSubtitle:
            "Webã§ã¯ã¡ãã»ã¼ã¸æä½ã¨ä¸ç·ã«ã¿ã¤ã ã¹ã¿ã³ããè¡¨ç¤ºããã¢ãã¤ã«ã§ã¯å¸¸ã«è¡¨ç¤ºãã¾ãã",
          alwaysTitle: "å¸¸ã«è¡¨ç¤º",
          alwaysSubtitle: "ãã©ã³ã¹ã¯ãªããã¡ãã»ã¼ã¸ã®ä¸ã«å¸¸ã«ã¿ã¤ã ã¹ã¿ã³ããè¡¨ç¤ºãã¾ãã",
          neverTitle: "è¡¨ç¤ºããªã",
          neverSubtitle: "ãã©ã³ã¹ã¯ãªããã¡ãã»ã¼ã¸ã®ä¸ã®ã¿ã¤ã ã¹ã¿ã³ããéè¡¨ç¤ºã«ãã¾ãã",
        },
        messageActions: {
          groupTitle: 'ã¡ãã»ã¼ã¸æä½',
          groupFooter: 'ãã©ã³ã¹ã¯ãªããã§ã®ã¡ãã»ã¼ã¸é¸æã¨è»¢éæä½ãè¨­å®ãã¾ãã',
          selectionEnabled: {
            title: 'ã¡ãã»ã¼ã¸é¸æãæå¹å',
            subtitle: 'ã¡ãã»ã¼ã¸ä¸ã«é¸æã¢ã¤ã³ã³ãè¡¨ç¤ºããä¸æ¬ã³ãã¼ã¾ãã¯è»¢éã§ããããã«ãã',
          },
          sendToSessionEnabled: {
            title: 'ã»ãã·ã§ã³ã¸ã®éä¿¡ãæå¹å',
            subtitle: 'é¸æããã¡ãã»ã¼ã¸ãå¥ã®ã»ãã·ã§ã³ä¸æ¸ãã«è¿½å ããä¸æ¬éä¿¡æä½ãè¡¨ç¤ºãã',
          },
          template: {
            title: 'ã»ãã·ã§ã³éä¿¡ç¨ãã³ãã¬ã¼ã',
            subtitle: '{{MESSAGES}}ã{{SELECTED_COUNT}}ã{{SOURCE_SESSION_NAME}} ããã¬ã¼ã¹ãã«ãã¼ã¨ãã¦ä½¿ç¨',
            placeholder: '{{MESSAGES}}',
            warningMissingPlaceholder: 'ãã³ã: {{MESSAGES}} ãè¿½å ããã¨ãé¸æããã¡ãã»ã¼ã¸ã®æ¿å¥ä½ç½®ãå¶å¾¡ã§ãã¾ã',
          },
          bulkCopyFormat: {
            title: 'ã³ãã¼å½¢å¼',
            subtitle: 'ã³ãã¼ããã¡ãã»ã¼ã¸ã®æ¸å¼',
            markdownLabeled: 'ã­ã¼ã«ã©ãã«ä»ã Markdownï¼æ¨å¥¨ï¼',
            plain: 'ãã¬ã¼ã³ãã­ã¹ã',
          },
        },
        layout: {
          linearTitle: "ç·å½¢",
          linearSubtitle: "ã¡ãã»ã¼ã¸ããã©ãããªãªã¹ãã¨ãã¦è¡¨ç¤ºãã¾ãã",
          turnsTitle: "ã¿ã¼ã³",
          turnsSubtitle: "ã¦ã¼ã¶ã¼/ã¢ã·ã¹ã¿ã³ãã®ã¿ã¼ã³ã«ã¾ã¨ãã¾ãã",
        },
        toolCallsGroupTitle: "ãã¼ã«å¼ã³åºããã¾ã¨ãã",
        toolCallsGroupSubtitle:
          "åã¿ã¼ã³åã§ãã¼ã«å¼ã³åºããããã¼ã«å¼ã³åºããã»ã¯ã·ã§ã³ã«ã¾ã¨ãã¾ãã",
        toolCallsGroupBackgroundTitle: "ãã¼ã«å¼ã³åºãã°ã«ã¼ãã®èæ¯",
        toolCallsGroupBackgroundSubtitle:
          "ãã¼ã«ãã£ã¼ãè¡¨ç¤ºã§ããã¼ã«å¼ã³åºãã°ã«ã¼ãã®èæ¯ãè¡¨ç¤ºãã¾ãã",
        toolAppearanceTitle: "ãã¼ã«ã®è¦ãç®",
        toolAppearanceSubtitle:
          "ãã©ã³ã¹ã¯ãªããåã®ãã¼ã«è¡¨ç¤ºãã«ã¹ã¿ãã¤ãºãã¾ãã",
        motionTitle: "ã¢ã¼ã·ã§ã³",
        motionFooter: "ãã©ã³ã¹ã¯ãªããã®ã¢ãã¡ã¼ã·ã§ã³ãå¶å¾¡ãã¾ãã",
        motionPickerTitle: "ã¢ãã¡ã¼ã·ã§ã³",
        motion: {
          offTitle: "ãªã",
          offSubtitle: "ãã©ã³ã¹ã¯ãªããã®ã¢ãã¡ã¼ã·ã§ã³ãç¡å¹åãã¾ãã",
          subtleTitle: "æ§ããï¼æ¢å®ï¼",
          subtleSubtitle: "æ°ããã¢ã¯ãã£ããã£ã«æå°éã®ç´ æ©ãã¢ã¼ã·ã§ã³ã",
          fullTitle: "ãã«",
          fullSubtitle: "ããè¡¨ç¾è±ããªã¢ã¼ã·ã§ã³ã¨é·ç§»ã",
        },
        advancedMotionTitle: "è©³ç´°ã¢ã¼ã·ã§ã³â¦",
        advancedMotionSubtitle:
          "ãã¬ãã·ã¥ãã¹ã¨ã¢ãã¡ã¼ã·ã§ã³ã®ãã°ã«ãèª¿æ´ãã¾ãã",
        scrollTitle: "ã¹ã¯ã­ã¼ã«",
        scrollFooter:
          "ãã³çãã¹ã¯ã­ã¼ã«ã¨æä¸é¨ã¸ã£ã³ãã®æåãå¶å¾¡ãã¾ãã",
          scrollPinTitle: "æä¸é¨ã«ãã³çã",
          scrollPinSubtitle: "æä¸é¨ã«ããéãæ°ããã¡ãã»ã¼ã¸ã«è¿½å¾ãã¾ãã",
          jumpToBottomTitle: "æä¸é¨ã¸ã¸ã£ã³ã",
          jumpToBottomButtonLabel: "æä¸é¨ã¸ç§»å",
          jumpToBottomButtonNewActivityLabel: ({ count }: { count: number }) => `${count}ä»¶ã®æ°ããã¢ã¯ãã£ããã£ãæä¸é¨ã¸ç§»å`,
            jumpToBottomSubtitle:
              "ä¸ã«ã¹ã¯ã­ã¼ã«ãã¦ããéã«æ°ããã¢ã¯ãã£ããã£ãæ¥ããè¡¨ç¤ºãã¾ãã",
            advancedScrollTitle: "è©³ç´°ã¹ã¯ã­ã¼ã«â¦",
          advancedScrollSubtitle: "ãããå¤ã¨ã«ã¦ã³ã¿ã¼ãèª¿æ´ãã¾ãã",
          advancedTitle: "é«åº¦ãªè¨­å®â¦",
          advancedSubtitle: "ããã©ã¼ãã³ã¹ã¨ãããã°ã®è¨­å®ã",
          advanced: {
            turnGroupingTitle: "ã¿ã¼ã³ã®ã°ã«ã¼ãã³ã°",
            turnGroupingFooter:
            "ã¿ã¼ã³åã§ãã¼ã«å¼ã³åºãã°ã«ã¼ããã©ãå½¢æããããå¶å¾¡ãã¾ãã",
            performanceTitle: "ããã©ã¼ãã³ã¹",
            performanceFooter: "ã¹ããªã¼ãã³ã°ã¨ãªã¹ãã®ããã©ã¼ãã³ã¹è¨­å®ã",
            coalesceEnabledTitle: "ã¹ããªã¼ãã³ã°æ´æ°ãã¾ã¨ãã",
            coalesceEnabledSubtitle:
              "ã½ã±ããæ´æ°ãã¾ã¨ãã¦ã¹ã¯ã­ã¼ã«ãæ»ããã«ä¿ã¡ã¾ãã",
            coalesceWindowTitle: "ã¾ã¨ããéé",
            coalesceWindowSubtitle: ({ value }: { value: string }) => `ç¾å¨: ${value}ms`,
            coalesceWindowPromptTitle: "ã¾ã¨ããééï¼msï¼",
            coalesceWindowPromptBody:
              "ã¾ã¨ããã¹ããªã¼ãã³ã°æ´æ°ãã¹ãã¢ã¸åæ ããé »åº¦ãè¨­å®ãã¾ãã",
            coalesceMaxBatchTitle: "æå¤§ããããµã¤ãº",
            coalesceMaxBatchSubtitle: ({ value }: { value: string }) => `ç¾å¨: ${value}`,
            coalesceMaxBatchPromptTitle: "æå¤§ããããµã¤ãº",
            coalesceMaxBatchPromptBody:
              "1 åã®ãã©ãã·ã¥ã§é©ç¨ããã¡ãã»ã¼ã¸æ°ã®ä¸éãè¨­å®ãã¾ãã",
            streamingPartialOutputTitle: "ã¹ããªã¼ãã³ã°ã®éä¸­çµæãè¡¨ç¤º",
            streamingPartialOutputSubtitle:
              "ãªãã«ããã¨ãã¢ã·ã¹ã¿ã³ãã®ã¡ãã»ã¼ã¸ã¯å®äºå¾ã«ã®ã¿è¡¨ç¤ºããã¾ãã",
            thinkingPulseStaleTitle: "æèã®å¤±å¹ã¦ã£ã³ãã¦",
            thinkingPulseStaleSubtitle: ({ value }: { value: string }) => `ç¾å¨: ${value}ms`,
            thinkingPulseStalePromptTitle: "æèã®å¤±å¹ã¦ã£ã³ãã¦ï¼msï¼",
            thinkingPulseStalePromptBody:
              "æ´æ°ããªãå ´åããã®æéãè¶ããã¨ã¢ã¯ãã£ãæèãé ãã¾ãã",
          toolCallsStrategyTitle: "ãã¼ã«å¼ã³åºãã®ã°ã«ã¼ãã³ã°æ¦ç¥",
          toolCallsStrategy: {
            consecutiveTitle: "é£ç¶ãã¼ã«ï¼æ¢å®ï¼",
            consecutiveSubtitle:
              "é£ç¶ãããã¼ã«å¼ã³åºãã®ã¿ããã¼ã«å¼ã³åºãã«ã¾ã¨ãã¾ãã",
            allToolsTitle: "ã¿ã¼ã³åã®å¨ãã¼ã«",
            allToolsSubtitle:
              "ã¿ã¼ã³åã®å¨ãã¼ã«å¼ã³åºãã1ã¤ã®ãã¼ã«å¼ã³åºãã«ã¾ã¨ãã¾ãã",
          },
            toolCallsCollapsedPreviewCountTitle: "ãã¬ãã¥ã¼ï¼æãããã¿æï¼",
            toolCallsCollapsedPreviewCountSubtitle: ({ value }: { value: string }) => `ãã¼ã«å¼ã³åºããæãããã¾ãã¦ããã¨ããææ°ã® ${value} ä»¶ã®ãã¼ã«ãè¡¨ç¤ºãã¾ãã`,
            toolCallsCollapsedPreviewCount: {
              offTitle: "ãªã",
              offSubtitle: "ãã¼ã«å¼ã³åºãã®ãããã¼ã®ã¿è¡¨ç¤ºãã¾ãã",
              oneTitle: "1 ãã¼ã«",
              oneSubtitle: "ææ°ã®ãã¼ã«ããã¬ãã¥ã¼è¡ã¨ãã¦è¡¨ç¤ºãã¾ãã",
              twoTitle: "2 ãã¼ã«",
              twoSubtitle: "ææ° 2 ä»¶ã®ãã¼ã«ããã¬ãã¥ã¼è¡ã¨ãã¦è¡¨ç¤ºãã¾ãã",
              threeTitle: "3 ãã¼ã«",
              threeSubtitle: "ææ° 3 ä»¶ã®ãã¼ã«ããã¬ãã¥ã¼è¡ã¨ãã¦è¡¨ç¤ºãã¾ãã",
              countTitle: ({ value }: { value: string }) => `${value} ãã¼ã«`,
              countSubtitle: ({ value }: { value: string }) =>
                `ææ° ${value} ä»¶ã®ãã¼ã«ããã¬ãã¥ã¼è¡ã¨ãã¦è¡¨ç¤ºãã¾ãã`,
            },
          motionTitle: "ã¢ã¼ã·ã§ã³ï¼è©³ç´°ï¼",
          motionFooter:
            "å±¥æ­´ãå®å®ããããããã¢ãã¡ã¼ã·ã§ã³ã¯ãã¬ãã·ã¥ãã¹ã§å¶éããã¾ãã",
          freshnessTitle: "ãã¬ãã·ã¥ãã¹ã¦ã£ã³ãã¦",
          freshnessSubtitle: ({ value }: { value: string }) => `ç¾å¨: ${value}ms`,
          freshnessPromptTitle: "ãã¬ãã·ã¥ãã¹ã¦ã£ã³ãã¦ï¼msï¼",
          freshnessPromptBody:
            "æ°ããé ç®ãã¢ãã¡ã¼ã·ã§ã³å¯¾è±¡ã¨ãªãæéï¼ãã¬ãã·ã¥ï¼ãè¨­å®ãã¾ãã",
          animateNewItemsTitle: "æ°è¦é ç®ãã¢ãã¡ã¼ã·ã§ã³",
          animateNewItemsSubtitle:
            "ã¹ããªã¼ãã³ã°ã§è¿½å ãããæ°ããã¡ãã»ã¼ã¸/ãã¼ã«ãã¢ãã¡ã¼ã·ã§ã³ãã¾ãã",
          animateToolExpandCollapseTitle: "ãã¼ã«ã®å±é/æãããã¿ãã¢ãã¡ã¼ã·ã§ã³",
          animateToolExpandCollapseSubtitle:
            "ã¤ã³ã©ã¤ã³ã®å±é/æãããã¿é·ç§»ãã¢ãã¡ã¼ã·ã§ã³ãã¾ãã",
          animateToolExpandCollapseFreshOnlyTitle:
            "ãã¬ãã·ã¥ã®ã¿å±é/æãããã¿",
          animateToolExpandCollapseFreshOnlySubtitle:
            "ãã¬ãã·ã¥ãªãã¼ã«ã®ã¿å±é/æãããã¿ãã¢ãã¡ã¼ã·ã§ã³ãã¾ãã",
          animateThinkingTitle: "æèãã¢ãã¡ã¼ã·ã§ã³",
          animateThinkingSubtitle:
            "å¯è¦ã®å ´åãã¹ããªã¼ãã³ã°æèã¡ãã»ã¼ã¸ãã¢ãã¡ã¼ã·ã§ã³ãã¾ãã",
          scrollTitle: "ã¹ã¯ã­ã¼ã«ï¼è©³ç´°ï¼",
          scrollFooter: "ãã³çããããå¤ã¨ã¸ã£ã³ãæåãèª¿æ´ãã¾ãã",
          pinOffsetTitle: "ãã³çããªãã»ãããããå¤",
          pinOffsetSubtitle: ({ value }: { value: string }) => `ç¾å¨: ${value}px`,
          pinOffsetPromptTitle: "ãã³çããªãã»ãããããå¤ï¼pxï¼",
          pinOffsetPromptBody:
            "æä¸é¨ããã©ãã ãé¢ãã¦ãã¦ããã³çãæ±ãã«ããããè¨­å®ãã¾ãã",
          autoFollowTitle: "ãã³çãæã«èªåè¿½å¾",
          autoFollowSubtitle:
            "ãã³çãä¸­ã¯æ°ããã¢ã¯ãã£ããã£ã«èªåã§è¿½å¾ãã¾ãã",
          jumpMinNewCountTitle: "ã¸ã£ã³ããã¿ã³ã®æå°ã«ã¦ã³ã",
          jumpMinNewCountSubtitle: ({ value }: { value: string }) => `ç¾å¨: ${value}`,
          jumpMinNewCountPromptTitle: "ã¸ã£ã³ããã¿ã³ã®æå°ã«ã¦ã³ã",
          jumpMinNewCountPromptBody:
            "ãã®æ°ã ãæ°è¦é ç®ãæ¥ãå ´åã«ã®ã¿ã¸ã£ã³ããã¿ã³ãè¡¨ç¤ºãã¾ãã",
          jumpAnimateScrollTitle: "æä¸é¨ã¸ã£ã³ããã¢ãã¡ã¼ã·ã§ã³",
          jumpAnimateScrollSubtitle:
            "æä¸é¨ã¸ã¸ã£ã³ãããéã®ã¹ã¯ã­ã¼ã«ãã¢ãã¡ã¼ã·ã§ã³ãã¾ãã",
        },
      },
        toolDetailOverrides: {
          title: "ãã¼ã«è©³ç´°ã®ä¸æ¸ã",
          entrySubtitle: "ãã¼ã«ãã¨ã®ä¸æ¸ã",
          footer:
            "ç¹å®ã®ãã¼ã«ã®è©³ç´°ã¬ãã«ãä¸æ¸ããã¾ããä¸æ¸ãã¯ã¬ã¬ã·ã¼æ­£è¦åå¾ã®æ­£è¦ãã¼ã«åï¼V2ï¼ã«é©ç¨ããã¾ãã",
          expandedTitle: "å±éæè©³ç´°ã®ä¸æ¸ã",
          expandedFooter: "ç¹å®ã®ãã¼ã«ã®å±éæè©³ç´°ã¬ãã«ãä¸æ¸ããã¾ãã",
        },
      permissions: {
        title: "æ¨©é",
        entrySubtitle: "æ¨©éè¨­å®ãéã",
        footer:
          "ããã©ã«ãæ¨©éã¨ãå¤æ´ãå®è¡ä¸­ã»ãã·ã§ã³ã«ã©ãé©ç¨ãããããè¨­å®ãã¾ãã",
        promptSurfaceTitle: "æ¨©éã®æ¿èªãã­ã³ãã",
        promptSurfaceFooter:
          "ã»ãã·ã§ã³ä¸­ã«æ¿èªãã­ã³ãããã©ãã«è¡¨ç¤ºããããé¸ã³ã¾ãã",
        applyChangesFooter:
          "å®è¡ä¸­ã»ãã·ã§ã³ã«å¯¾ãã¦æ¨©éå¤æ´ããã¤é©ç¨ããããé¸ã³ã¾ãã",
        backendFooter:
          "ãã®ããã¯ã¨ã³ãã§ã»ãã·ã§ã³éå§æã«ä½¿ãããã©ã«ãæ¨©éã¢ã¼ããè¨­å®ãã¾ãã",
        defaultPermissionModeTitle: "ããã©ã«ãæ¨©éã¢ã¼ã",
        promptSurface: {
          composerTitle: "å¥åä»è¿ï¼æ¨å¥¨ï¼",
          composerSubtitle: "å¥åã®è¿ãã«ãªãããªæ¨©éã«ã¼ããè¡¨ç¤ºãã¾ãã",
          transcriptTitle: "ãã©ã³ã¹ã¯ãªããå",
          transcriptSubtitle: "ãã¼ã«ã¡ãã»ã¼ã¸åã«æ¨©éãã­ã³ãããè¡¨ç¤ºãã¾ãã",
          bothTitle: "ä¸¡æ¹",
          bothSubtitle: "å¥åä»è¿ã¨ãã©ã³ã¹ã¯ãªããåã®ä¸¡æ¹ã«è¡¨ç¤ºãã¾ãã",
        },
        applyTiming: {
          immediateTitle: "ããã«é©ç¨",
          nextPromptTitle: "æ¬¡ã®ã¡ãã»ã¼ã¸ã§é©ç¨",
        },
      },
      subAgentGuidanceEntry: {
        openSubtitle: "ãµãã¨ã¼ã¸ã§ã³ãè¨­å®ãéã",
      },
      handoff: settingsSessionHandoffTranslationExtensions.ja,
      sessionCreation: {
        title: "æ°è¦ã»ãã·ã§ã³ã¢ã¼ãã«",
        footer: "æ°è¦ã»ãã·ã§ã³ã¢ã¼ãã«ã®éãæ¹ã¨ããã­ã¸ã§ã¯ãã®ã·ã§ã¼ãã«ããã§ä½ãåæ ããããé¸ã³ã¾ãã",
        modalModeTitle: "æ°è¦ã»ãã·ã§ã³ã¢ã¼ãã«ã¢ã¼ã",
        modalModeSimpleTitle: "ã·ã³ãã«",
        modalModeSimpleSubtitle: "ã³ã³ãã¯ããªå¥åä¸­å¿ã®ã¢ã¼ãã«ãéãã¾ãã",
        modalModeWizardTitle: "ã¦ã£ã¶ã¼ã",
        modalModeWizardSubtitle: "åå¥ã®é¸ææ¬ãåããã¬ã¤ãå½¢å¼ã®è¨­å®ãéãã¾ãã",
        wizardModeTitle: "ã¦ã£ã¶ã¼ãã¢ã¼ã",
        wizardModeEnabledSubtitle: "åå¥ã®é¸ææ¬ãåããã¬ã¤ãå½¢å¼ã®è¨­å®ãéãã¾ãã",
        wizardModeDisabledSubtitle: "ã³ã³ãã¯ããªå¥åä¸­å¿ã®ã¢ã¼ãã«ãä½¿ãã¾ãã",
        rememberLastProjectSelectionsTitle: "ãã­ã¸ã§ã¯ãã®æå¾ã®ã»ãã·ã§ã³é¸æãè¨æ¶",
        rememberLastProjectSelectionsEnabledSubtitle:
          "ãã­ã¸ã§ã¯ãã®ã·ã§ã¼ãã«ããã¯ãææ°ã»ãã·ã§ã³ã®ãã·ã³ããã©ã«ããã¨ã³ã¸ã³ãã¢ãã«ãã»ãã·ã§ã³ãªãã·ã§ã³ãåå©ç¨ãã¾ãã",
        rememberLastProjectSelectionsDisabledSubtitle:
          "ãã­ã¸ã§ã¯ãã®ã·ã§ã¼ãã«ããã¯ããã­ã¸ã§ã¯ãã®ãã·ã³ã¨ãã©ã«ãã ããäºåé¸æãã¾ãã",
        rememberLastEngineSelectionsTitle: "ã¨ã³ã¸ã³ãã¨ã®æå¾ã®ã¢ãã«ã¨ãªãã·ã§ã³ãè¨æ¶",
        rememberLastEngineSelectionsEnabledSubtitle:
          "æ°è¦ã»ãã·ã§ã³ã§ã¯ããã®ã¢ã«ã¦ã³ãã§æå¾ã«é¸æããã¢ãã«ãã¢ã¼ããã¨ã³ã¸ã³ãªãã·ã§ã³ãå¾©åãã¾ãã",
        rememberLastEngineSelectionsDisabledSubtitle:
          "æ°è¦ã»ãã·ã§ã³ã¯ããã­ã¸ã§ã¯ãã·ã§ã¼ãã«ããã¾ãã¯ä¸æ¸ããè¨­å®ãæå®ããªãéãæ¢å®å¤ãä½¿ãã¾ãã",
        wizardSettingsTitle: "æ°è¦ã»ãã·ã§ã³ã¦ã£ã¶ã¼ã",
        wizardSettingsSubtitle: "åã¦ã£ã¶ã¼ãé¸ææ¬ããªã¹ãã¾ãã¯ãã­ãããã¦ã³ã§è¡¨ç¤ºããããé¸ã³ã¾ãã",
        wizardDispositionTitle: "ã¦ã£ã¶ã¼ãéç½®",
        wizardDispositionSubtitle: "åã¦ã£ã¶ã¼ãé¸ææ¬ããªã¹ãã¾ãã¯ãã­ãããã¦ã³ã§è¡¨ç¤ºããããé¸ã³ã¾ãã",
        wizardLayoutTitle: "ã¦ã£ã¶ã¼ãã¬ã¤ã¢ã¦ã",
        wizardLayoutFooter: "åºãç»é¢ã§ã¦ã£ã¶ã¼ãã»ã¯ã·ã§ã³ãã©ãéç½®ããããå¶å¾¡ãã¾ãã",
        wizardColumnsTitle: "2åã¬ã¤ã¢ã¦ã",
        wizardColumnsEnabledSubtitle: "åºãç»é¢ã§é¢é£ããé¸ææ¬ãæ¨ªã«ä¸¦ã¹ã¾ãã",
        wizardColumnsDisabledSubtitle: "ãã¹ã¦ã®ã¦ã£ã¶ã¼ãé¸ææ¬ã1åã«ç©ã¿ã¾ãã",
        defaultWorktreeTitle: "æ°ããã»ãã·ã§ã³ç¨ã«ã¯ã¼ã¯ããªã¼ãä½æ",
        defaultWorktreeEnabledSubtitle: "æ°ãã Git ã»ãã·ã§ã³ãæ¢å®ã§æ°è¦ã¯ã¼ã¯ããªã¼ããéå§ãã¾ãã",
        defaultWorktreeDisabledSubtitle: "æ°ãã Git ã»ãã·ã§ã³ãæ¢å®ã§é¸æãããã©ã«ãã¼ããéå§ãã¾ãã",
        wizardPresentationTitle: "ã¦ã£ã¶ã¼ãé¸ææ¬ã®ã¬ã¤ã¢ã¦ã",
        wizardPresentationFooter:
          "Auto ã¯ç­ãã»ã¯ã·ã§ã³ããªã¹ãã®ã¾ã¾ã«ããé·ãã»ã¯ã·ã§ã³ãæ¤ç´¢å¯è½ãªãã­ãããã¦ã³ã«åãæ¿ãã¾ãã",
        wizardPresentationAutoTitle: "Auto",
        wizardPresentationAutoSubtitle:
          "ã³ã³ãã³ãéã«å¿ãã¦ Happier ãæé©ãªã¬ã¤ã¢ã¦ããé¸ã³ã¾ãã",
        wizardPresentationListTitle: "ãªã¹ã",
        wizardPresentationListSubtitle: "ãã¹ã¦ã®è¡ãã¦ã£ã¶ã¼ãåã«ç´æ¥è¡¨ç¤ºãã¾ãã",
        wizardPresentationDropdownTitle: "ãã­ãããã¦ã³",
        wizardPresentationDropdownSubtitle: "å®å¨ãªé¸ææ¬ãéãã³ã³ãã¯ããªè¡ãè¡¨ç¤ºãã¾ãã",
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
        title: "ããã©ã«ãæ¨©é",
        footer:
          "æ°ããã»ãã·ã§ã³éå§æã«é©ç¨ããã¾ãããã­ãã¡ã¤ã«ã§ä¸æ¸ããããã¨ãã§ãã¾ãã",
        applyPermissionChangesTitle: "æ¨©éå¤æ´ãé©ç¨",
        applyPermissionChangesImmediateSubtitle:
          "å®è¡ä¸­ã»ãã·ã§ã³ã«ããé©ç¨ï¼ã»ãã·ã§ã³ã¡ã¿ãã¼ã¿ãæ´æ°ï¼ã",
        applyPermissionChangesNextPromptSubtitle: "æ¬¡ã®ã¡ãã»ã¼ã¸ã§ã®ã¿é©ç¨ãã¾ãã",
      },
          defaultStorage: {
      title: "æ¢å®ã®ã»ãã·ã§ã³ã¿ã¤ã",
              footer: "æ°ããã»ãã·ã§ã³ããHappier ã»ãã·ã§ã³ã¨ãã¦éå§ãããããã­ãã¤ãã¼ç´çµã®ç´æ¥ã»ãã·ã§ã³ã¨ãã¦éå§ããããé¸æãã¾ãã",
              globalTitle: "ã°ã­ã¼ãã«æ¢å®",
              persistedSubtitle: "æ°ããã»ãã·ã§ã³ã Happier ã«ä¿å­ããæ¢å®ã§ããã¤ã¹éã§åæãã¾ãã",
              directSubtitle: "ãã­ãã¤ãã¼ãå¯¾å¿ãã¦ããå ´åã¯ããã·ã³ã«ç´ã¥ãç´æ¥ã»ãã·ã§ã³ãéå§ãã¾ãã",
              globalSubtitle: ({ label }: { label: string }) => `ã°ã­ã¼ãã«æ¢å®: ${label}`,
              useGlobalDefault: "ã°ã­ã¼ãã«æ¢å®ãä½¿ç¨",
              currently: ({ label }: { label: string }) => `ç¾å¨: ${label}`,
          },
      replayResume: {
        title: "ãªãã¬ã¤åé",
        footer:
          "ãã³ãã¼ã®åéãå©ç¨ã§ããªãå ´åãæè¿ã®ãã©ã³ã¹ã¯ãªããã¡ãã»ã¼ã¸ãæ°ããã»ãã·ã§ã³ã¸ãªãã¬ã¤ãã¦ã³ã³ãã­ã¹ãã«ã§ãã¾ãã",
        enabledTitle: "ãªãã¬ã¤åéãæå¹å",
        enabledSubtitleOn:
          "ãã³ãã¼åéãå©ç¨ã§ããªãå ´åã«ãªãã¬ã¤åéãææ¡ãã¾ãã",
        enabledSubtitleOff: "ãªãã¬ã¤åéãææ¡ãã¾ããã",
        strategyTitle: "ãªãã¬ã¤æ¦ç¥",
        strategy: {
          recentTitle: "æè¿ã®ã¡ãã»ã¼ã¸",
          recentSubtitle:
            "æãæè¿ã®ãã©ã³ã¹ã¯ãªããã¡ãã»ã¼ã¸ã®ã¿ãä½¿ç¨ãã¾ãã",
          summaryRecentTitle: "è¦ç´ + æè¿ï¼å®é¨çï¼",
          summaryRecentSubtitle:
            "ç­ãè¦ç´ã¨æè¿ã®ã¡ãã»ã¼ã¸ãå«ãã¾ãï¼ãã¹ãã¨ãã©ã¼ãï¼ã",
        },
        summaryRunner: {
          title: "è¦ç´ã©ã³ãã¼ï¼ãªã³ããã³ãï¼",
          backendTitle: "ããã¯ã¨ã³ã",
          backendPlaceholder: "claudeï¼ä¾ï¼",
          searchBackendsPlaceholder: "ããã¯ã¨ã³ããæ¤ç´¢â¦",
          modelTitle: "ã¢ãã«ï¼LLMï¼",
          modelPlaceholder: "defaultï¼ä¾ï¼",
          searchModelsPlaceholder: "ã¢ãã«ãæ¤ç´¢â¦",
          notSet: "æªè¨­å®",
          customTitle: "ã«ã¹ã¿ã ",
          customBackendIdSubtitle: "ããã¯ã¨ã³ãIDãå¥åï¼ä¾: claudeï¼ã",
          customModelIdSubtitle: "ã¢ãã«IDãå¥åï¼ä¾: defaultï¼ã",
          requiresModelNotice: "ä¸ã§è¦ç´ã¢ãã«ãé¸ãã§ãã ãããæªè¨­å®ã®å ´åããªãã¬ã¤ã¯ç´è¿ã®ã¡ãã»ã¼ã¸ã®ã¿ã«ãªãã¾ãã",
          requiresExecutionRunsNotice: "è¦ç´ã«ã¯å®è¡ã©ã³ãå¿è¦ã§ããããã®ã¢ã«ã¦ã³ãã§ã¯ç¡å¹ã§ãããªãã¬ã¤ã¯ç´è¿ã®ã¡ãã»ã¼ã¸ã®ã¿ãä½¿ãã¾ãã",
        },
        recentMessagesTitle: "å«ããæè¿ã¡ãã»ã¼ã¸",
        recentMessagesPlaceholder: "16",
        maxSeedCharsTitle: "ãªãã¬ã¤ seed ä¸éï¼æå­æ°ï¼",
        maxSeedCharsPlaceholder: "50000",
        maxSeedCharsRange: ({ min, max }: { min: number; max: number }) => `${min}ã${max} æå­ããã®ç¯å²å¤ã®æ°å¤ã¯ãæãè¿ãä¸éã¾ãã¯ä¸éã¨ãã¦ä¿å­ããã¾ãã`,
      },
      toolDetailLevel: {
        titleOnlyTitle: "ã¿ã¤ãã«ã®ã¿",
        titleOnlySubtitle:
          "ã¿ã¤ã ã©ã¤ã³ã«ãã¼ã«åã®ã¿ãè¡¨ç¤ºãã¾ãï¼ãµãã¿ã¤ãã«ãªããæ¬æãªãï¼ã",
        compactTitle: "ã³ã³ãã¯ã",
        compactSubtitle: "ã¿ã¤ã ã©ã¤ã³ã«ãã¼ã«åï¼ç­ããµãã¿ã¤ãã«ãåãè¡ã«è¡¨ç¤ºãã¾ãï¼æ¬æãªãï¼ã",
        summaryTitle: "è¦ç´",
        summarySubtitle: "ã¿ã¤ã ã©ã¤ã³ã«ã³ã³ãã¯ãã§å®å¨ãªè¦ç´ãè¡¨ç¤ºãã¾ãã",
        fullTitle: "è©³ç´°",
        fullSubtitle: "ã¿ã¤ã ã©ã¤ã³ã«è©³ç´°ãã¤ã³ã©ã¤ã³ã§è¡¨ç¤ºãã¾ãã",
        defaultTitle: "ããã©ã«ã",
        defaultSubtitle: "ã°ã­ã¼ãã«ã®ããã©ã«ããä½¿ç¨ãã¾ãã",
          styleDefaultTitle: "ããã©ã«ãï¼æ¨å¥¨ï¼",
          styleDefaultSubtitle: "ã«ã¼ã: è¦ç´ããã¼ã«ãã£ã¼ã: ã³ã³ãã¯ãã",
          expandedStyleDefaultTitle: "ããã©ã«ãï¼æ¨å¥¨ï¼",
          expandedStyleDefaultSubtitle: "ã«ã¼ã: è©³ç´°ããã¼ã«ãã£ã¼ã: è¦ç´ã",
      },
      terminalConnect: {
        title: "ã¿ã¼ããã«æ¥ç¶",
        legacySecretExportTitle: "æ§ã·ã¼ã¯ã¬ããã®ã¨ã¯ã¹ãã¼ãï¼äºæï¼",
        legacySecretExportEnabledSubtitle:
          "æå¹ï¼æ§ã¢ã«ã¦ã³ãã·ã¼ã¯ã¬ãããã¿ã¼ããã«ã¸ã¨ã¯ã¹ãã¼ãããå¤ãã¿ã¼ããã«ãæ¥ç¶ã§ããããã«ãã¾ããæ¨å¥¨ããã¾ããã",
        legacySecretExportDisabledSubtitle:
          "ç¡å¹ï¼æ¨å¥¨ï¼ï¼ã³ã³ãã³ãã­ã¼ã®ã¿ã§ã¿ã¼ããã«ããã­ãã¸ã§ãã³ã°ãã¾ãï¼Terminal Connect V2ï¼ã",
      },
  },
  windowsRemoteSessionLaunchMode: {
    hidden: "éè¡¨ç¤º",
    shortHidden: "éè¡¨ç¤º",
    hiddenSubtitle: "ã¿ã¼ããã«ã¦ã£ã³ãã¦ãéãããããã¯ã°ã©ã¦ã³ãã§ã»ãã·ã§ã³ãéå§ãã¾ãã",
    windowsTerminal: "Windows Terminal",
    shortWindowsTerminal: "WT",
    windowsTerminalSubtitle: "å±æ Windows Terminal ã¦ã£ã³ãã¦ã®ã¿ãã¨ãã¦ã»ãã·ã§ã³ãéãã¾ãã",
    console: "ã³ã³ã½ã¼ã«",
    shortConsole: "ã³ã³ã½ã¼ã«",
    consoleSubtitle: "æ¨æºã® Windows ã³ã³ã½ã¼ã«ã¦ã£ã³ãã¦ã§ã»ãã·ã§ã³ãéãã¾ãã",
  },
  settingsVoice: {
    // Voice settings screen
    modeTitle: "é³å£°",
    modeDescription:
      "é³å£°æ©è½ãè¨­å®ãã¾ããé³å£°ãå®å¨ã«ç¡å¹ã«ããããHappier Voiceï¼ãµãã¹ã¯ãªãã·ã§ã³ãå¿è¦ï¼ãä½¿ç¨ãããããèªèº«ã®ElevenLabsã¢ã«ã¦ã³ããä½¿ç¨ã§ãã¾ãã",
    mode: {
      off: "ãªã",
      offSubtitle: "ãã¹ã¦ã®é³å£°æ©è½ãç¡å¹å",
      happier: "Happier Voice",
      happierSubtitle: "Happier Voiceãä½¿ç¨ï¼ãµãã¹ã¯ãªãã·ã§ã³ãå¿è¦ï¼",
      local: "ã­ã¼ã«ã« OSS é³å£°",
      localSubtitle: "ã­ã¼ã«ã«ã® OpenAI äºæ STT/TTS ã¨ã³ããã¤ã³ããä½¿ç¨",
      byo: "èªåã®ElevenLabsãä½¿ç¨",
      byoSubtitle: "èªåã®ElevenLabs APIã­ã¼ã¨ã¨ã¼ã¸ã§ã³ããä½¿ç¨",
    },
    ui: {
      title: "é³å£°ãµã¼ãã§ã¹",
      footer: "é³å£°ã¤ãã³ãã®ç»é¢åãã£ã¼ãï¼ã»ãã·ã§ã³ã«ã¯æ¸ãè¾¼ã¿ã¾ããï¼ã",
      activityFeedEnabled: "é³å£°ã¢ã¯ãã£ããã£ãã£ã¼ããæå¹å",
      activityFeedEnabledSubtitle: "é³å£°å©ç¨ä¸­ã«æè¿ã®é³å£°ã¤ãã³ããè¡¨ç¤º",
      activityFeedAutoExpandOnStart: "éå§æã«èªåã§å±é",
      activityFeedAutoExpandOnStartSubtitle: "é³å£°éå§æã«ãã£ã¼ããèªåã§å±éãã¾ã",
      scopeTitle: "ããã©ã«ãã®é³å£°ã¹ã³ã¼ã",
      scopeSubtitle: "ããã©ã«ãã§é³å£°ãã°ã­ã¼ãã«ï¼ã¢ã«ã¦ã³ãï¼ã«ããããã»ãã·ã§ã³ã«ç´ã¥ããããé¸æãã¾ãã",
      scopeGlobal: "ã°ã­ã¼ãã«ï¼ã¢ã«ã¦ã³ãï¼",
      scopeGlobalSubtitle: "ç§»åãã¦ãé³å£°ãç¶ç¶ããã»ãã·ã§ã³ãã¿ã¼ã²ããã§ãã¾ã",
      scopeSession: "ã»ãã·ã§ã³",
      scopeSessionSubtitle: "é³å£°ã¯éå§ããã»ãã·ã§ã³åã§æä½ãã¾ã",
      surfaceLocationTitle: "è¡¨ç¤ºå ´æ",
      surfaceLocationSubtitle: "é³å£°ãµã¼ãã§ã¹ãè¡¨ç¤ºããå ´æãé¸æãã¾ãã",
      surfaceLocation: {
        autoTitle: "èªå",
        autoSubtitle: "ã°ã­ã¼ãã«ã¯ãµã¤ããã¼ãã»ãã·ã§ã³ã¯ã»ãã·ã§ã³åã«è¡¨ç¤ºãã¾ãã",
        sidebarTitle: "ãµã¤ããã¼",
        sidebarSubtitle: "ãµã¤ããã¼ã«è¡¨ç¤ºãã¾ãã",
        sessionTitle: "ã»ãã·ã§ã³",
        sessionSubtitle: "ã»ãã·ã§ã³ã®å¥åæ¬ã®ä¸ã«è¡¨ç¤ºãã¾ãã",
      },
      updates: {
        title: "ã»ãã·ã§ã³æ´æ°",
        footer: "é³å£°ã¢ã·ã¹ã¿ã³ããåãåãèæ¯ã³ã³ãã­ã¹ããå¶å¾¡ãã¾ãã",
        activeSessionTitle: "ã¿ã¼ã²ããã»ãã·ã§ã³",
        activeSessionSubtitle: "ã¿ã¼ã²ããä¸­ã®ã»ãã·ã§ã³ã«å¯¾ãã¦èªåéä¿¡ããåå®¹ã",
        otherSessionsTitle: "ä»ã®ã»ãã·ã§ã³",
        otherSessionsSubtitle: "ã¿ã¼ã²ããå¤ã®ã»ãã·ã§ã³ã«å¯¾ãã¦èªåéä¿¡ããåå®¹ã",
        level: {
          noneTitle: "ãªã",
          noneSubtitle: "èªåæ´æ°ãéä¿¡ãã¾ããã",
          activityTitle: "ã¢ã¯ãã£ããã£ã®ã¿",
          activitySubtitle: "ä»¶æ°ã¨ã¿ã¤ã ã¹ã¿ã³ãã®ã¿éä¿¡ãã¾ãã",
          summariesTitle: "è¦ç´",
          summariesSubtitle: "ç­ãå®å¨ãªè¦ç´ï¼ã¡ãã»ã¼ã¸æ¬æãªãï¼ã",
          snippetsTitle: "ã¹ãããã",
          snippetsSubtitle: "ç­ãã¡ãã»ã¼ã¸æ­çï¼ãã©ã¤ãã·ã¼ãªã¹ã¯ï¼ã",
        },
        snippetsMaxMessagesTitle: "æå¤§ã¡ãã»ã¼ã¸æ°",
        snippetsMaxMessagesSubtitle: "1åã®æ´æ°ã«å«ããã¡ãã»ã¼ã¸æ°ã®ä¸éã",
        includeUserMessagesInSnippetsTitle: "èªåã®ã¡ãã»ã¼ã¸ãå«ãã",
        includeUserMessagesInSnippetsSubtitle: "æå¹ã«ããã¨ã¹ããããã«ããªãã®ã¡ãã»ã¼ã¸ãå«ã¾ãã¾ãã",
        otherSessionsSnippetsModeTitle: "ä»ã»ãã·ã§ã³ã®ã¹ãããã",
        otherSessionsSnippetsModeSubtitle: "ä»ã»ãã·ã§ã³ã®ã¹ããããè¨±å¯æ¡ä»¶ãå¶å¾¡ãã¾ãã",
        otherSessionsSnippetsMode: {
          neverTitle: "ããªã",
          neverSubtitle: "ä»ã»ãã·ã§ã³ã®ã¹ãããããç¡å¹åã",
          onDemandTitle: "è¦æ±æã®ã¿",
          onDemandSubtitle: "ã¦ã¼ã¶ã¼ãæç¤ºçã«æ±ããã¨ãã®ã¿è¨±å¯ãã¾ãã",
          autoTitle: "èªå",
          autoSubtitle: "èªåã§ä»ã»ãã·ã§ã³ã®ã¹ãããããéä¿¡ãã¾ãï¼ãã¤ãºå¤ï¼ã",
        },
      },
    },
    byo: {
      title: "èªåã®ElevenLabsãä½¿ç¨",
	      agentReuseDialog: {
	        title: "Happier ã¨ã¼ã¸ã§ã³ãã¯æ¢ã«å­å¨ãã¾ã",
	        messageWithId: ({ name, id }: { name: string; id: string }) =>
	          `æ¢å­ã® ElevenLabs ã¨ã¼ã¸ã§ã³ãï¼ã${name}ããid: ${id}ï¼ãè¦ã¤ããã¾ããã\n\næ´æ°ãã¾ããï¼ããã¨ãæ°ããä½æãã¾ããï¼`,
	        messageNoId: ({ name }: { name: string }) =>
	          `æ¢å­ã® ElevenLabs ã¨ã¼ã¸ã§ã³ãï¼ã${name}ãï¼ãè¦ã¤ããã¾ããã\n\næ´æ°ãã¾ããï¼ããã¨ãæ°ããä½æãã¾ããï¼`,
	        actions: {
	          createNew: "æ°è¦ä½æ",
	          updateExisting: "æ¢å­ãæ´æ°",
	        },
	      },
      configured: "è¨­å®æ¸ã¿ãé³å£°ä½¿ç¨éã¯ElevenLabsã¢ã«ã¦ã³ãã«è«æ±ããã¾ãã",
      notConfigured:
        "ãµãã¹ã¯ãªãã·ã§ã³ãªãã§é³å£°ãä½¿ç¨ããã«ã¯ãElevenLabsã®APIã­ã¼ã¨ã¨ã¼ã¸ã§ã³ãIDãå¥åãã¦ãã ããã",
      createAccount: "ElevenLabs ã¢ã«ã¦ã³ããä½æ",
      createAccountSubtitle:
        "APIã­ã¼ãä½ãåã«ãµã¤ã³ã¢ããï¼ã¾ãã¯ãµã¤ã³ã¤ã³ï¼ãã¦ãã ãã",
      openApiKeys: "ElevenLabs ã® API ã­ã¼ãéã",
      openApiKeysSubtitle: "ElevenLabs â Developers â API Keys â Create API key",
      apiKeyHelp: "APIã­ã¼ã®ä½ãæ¹",
      apiKeyHelpSubtitle:
        "ElevenLabs APIã­ã¼ã®ä½æã¨ã³ãã¼æé ",
      apiKeyHelpDialogTitle: "ElevenLabs APIã­ã¼ãä½æ",
      apiKeyHelpDialogBody:
        "Open ElevenLabs â Developers â API Keys â Create API key â Copy the key.",
      autoprovCreate: "Happier ã¨ã¼ã¸ã§ã³ããä½æ",
      autoprovCreateSubtitle:
        "APIã­ã¼ãä½¿ã£ã¦ElevenLabsã¢ã«ã¦ã³ãã«Happierã¨ã¼ã¸ã§ã³ããä½æã»è¨­å®ãã¾ã",
      autoprovUpdate: "ã¨ã¼ã¸ã§ã³ããæ´æ°",
      autoprovUpdateSubtitle:
        "ã¨ã¼ã¸ã§ã³ããææ°ã®Happierãã³ãã¬ã¼ãã«æ´æ°ãã¾ã",
      autoprovCreated: ({ agentId }: { agentId: string }) =>
        `ä½æããã¨ã¼ã¸ã§ã³ã: ${agentId}`,
      autoprovUpdated: "ã¨ã¼ã¸ã§ã³ããæ´æ°ãã¾ãã",
      autoprovFailed:
        "ã¨ã¼ã¸ã§ã³ãã®ä½æ/æ´æ°ã«å¤±æãã¾ãããããä¸åº¦ãè©¦ããã ããã",
      agentId: "ã¨ã¼ã¸ã§ã³ãID",
      agentIdSet: "è¨­å®æ¸ã¿",
      agentIdNotSet: "æªè¨­å®",
      agentIdTitle: "ElevenLabs ã¨ã¼ã¸ã§ã³ãID",
      agentIdDescription:
        "ElevenLabs ããã·ã¥ãã¼ãã«ããã¨ã¼ã¸ã§ã³ãIDãå¥åãã¦ãã ããã",
      agentIdPlaceholder: "agent_...",
      apiKey: "APIã­ã¼",
      apiKeySet: "è¨­å®æ¸ã¿",
      apiKeyNotSet: "æªè¨­å®",
      apiKeyTitle: "ElevenLabs APIã­ã¼",
      apiKeyDescription:
        "ElevenLabsã®APIã­ã¼ãå¥åãã¦ãã ãããããã¯ç«¯æ«åã«æå·åãã¦ä¿å­ããã¾ãã",
      apiKeyPlaceholder: "xi-api-key",
      voiceSearchPlaceholder: "ãã¤ã¹ãæ¤ç´¢",
      speakerBoostTitle: "ã¹ãã¼ã«ã¼ãã¼ã¹ã",
      speakerBoostSubtitle: "æç­ãã¨å­å¨æãæ¹åï¼ä»»æï¼ã",
      speakerBoostAuto: "èªå",
      speakerBoostAutoSubtitle: "ElevenLabs ã®ããã©ã«ããä½¿ç¨ã",
      speakerBoostOn: "ãªã³",
      speakerBoostOnSubtitle: "ã¹ãã¼ã«ã¼ãã¼ã¹ããå¼·å¶çã«æå¹åã",
      speakerBoostOff: "ãªã",
      speakerBoostOffSubtitle: "ã¹ãã¼ã«ã¼ãã¼ã¹ããå¼·å¶çã«ç¡å¹åã",
      voiceGroupTitle: "ãã¤ã¹",
      voiceGroupFooter:
        "ElevenLabs ã¨ã¼ã¸ã§ã³ãã®è©±ãæ¹ãé¸æãã¾ããå¤æ´ã¯ã¨ã¼ã¸ã§ã³ãæ´æ°å¾ã«é©ç¨ããã¾ãã",
      provisioningGroupTitle: "ã¨ã¼ã¸ã§ã³ãã®ãã­ãã¸ã§ãã³ã°",
      provisioningGroupFooter:
        "å£°/ãã¥ã¼ãã³ã°ãå¤æ´ãããããã¨ã¼ã¸ã§ã³ããæ´æ°ããã¿ãããã¦ElevenLabsã«åæ ãã¦ãã ããã",
      realtime: {
        call: {
          title: "éè©±",
          welcome: {
            title: "ã¦ã§ã«ã«ã ã¡ãã»ã¼ã¸",
            subtitle: "éè©±éå§æã®ä»»æã®æ¨æ¶ã§ãã",
            detail: {
              off: "ãªã",
              immediate: "å³æ",
              onFirstTurn: "ååçºè©±æ",
            },
            options: {
              offSubtitle: "æ¨æ¶ãªãã",
              immediateSubtitle: "æ¥ç¶ãããããã«æ¨æ¶ãã¾ãã",
              onFirstTurnSubtitle: "æåã®è¿ç­ã®åé ­ã§æ¨æ¶ãã¾ãã",
            },
          },
        },
        voicePicker: {
          title: "å£°",
          subtitle: "è¿ä¿¡ã«ä½¿ã ElevenLabs ã®å£°ãé¸æãã¾ãã",
          missingApiKeyTitle: "å£°ãèª­ã¿è¾¼ãã«ã¯ API ã­ã¼ãè¿½å ãã¦ãã ãã",
          loadingTitle: "å£°ãèª­ã¿è¾¼ã¿ä¸­â¦",
          errorTitle: "å£°ã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ãã",
          errorSubtitle: "API ã­ã¼ãç¢ºèªãã¦åè©¦è¡ãã¦ãã ããã",
        },
        modelPicker: {
          title: "ã¢ãã«",
          subtitle: "ä»»æ: ElevenLabs TTS ã®ã¢ãã« ID ãä¸æ¸ããã¾ãã",
          detailAuto: "èªå",
          options: {
            autoTitle: "èªå",
            autoSubtitle: "ElevenLabs ã®æ¢å®ã¢ãã«ãä½¿ç¨ãã¾ãã",
            multilingualV2Subtitle: "ä¸è¬çãªæ¢å®ï¼å¤è¨èªï¼ã",
            turboV2Subtitle: "ä½ã¬ã¤ãã³ã·ï¼ãã©ã³ã§å©ç¨å¯è½ãªå ´åï¼ã",
            turboV25Subtitle: "Turbo 2.5ï¼å©ç¨å¯è½ãªå ´åï¼ã",
            customTitle: "ã«ã¹ã¿ã â¦",
            customSubtitle: "ã¢ãã« ID ãå¥å",
          },
          prompt: {
            title: "ã¢ãã«ID",
            body: "ElevenLabs ã®ã¢ãã«IDãå¥åããããç©ºæ¬ã§æ¢å®ãä½¿ç¨ãã¾ãã",
          },
        },
        voiceSettings: {
          default: "æ¢å®",
          stability: {
            title: "å®å®æ§",
            subtitle: "0â1ãç©ºæ¬ã§æ¢å®ã",
            promptTitle: "å®å®æ§ï¼0â1ï¼",
            promptBody: "0ã1 ã®æ°å¤ãå¥åãã¦ãã ãããç©ºæ¬ã§æ¢å®ãä½¿ç¨ãã¾ãã",
            invalid: "0ã1 ã®æ°å¤ãå¥åãã¦ãã ããã",
          },
          similarityBoost: {
            title: "é¡ä¼¼åº¦ãã¼ã¹ã",
            subtitle: "0â1ãç©ºæ¬ã§æ¢å®ã",
            promptTitle: "é¡ä¼¼åº¦ãã¼ã¹ãï¼0â1ï¼",
            promptBody: "0ã1 ã®æ°å¤ãå¥åãã¦ãã ãããç©ºæ¬ã§æ¢å®ãä½¿ç¨ãã¾ãã",
            invalid: "0ã1 ã®æ°å¤ãå¥åãã¦ãã ããã",
          },
          style: {
            title: "ã¹ã¿ã¤ã«",
            subtitle: "0â1ãç©ºæ¬ã§æ¢å®ã",
            promptTitle: "ã¹ã¿ã¤ã«ï¼0â1ï¼",
            promptBody: "0ã1 ã®æ°å¤ãå¥åãã¦ãã ãããç©ºæ¬ã§æ¢å®ãä½¿ç¨ãã¾ãã",
            invalid: "0ã1 ã®æ°å¤ãå¥åãã¦ãã ããã",
          },
          speed: {
            title: "éåº¦",
            subtitle: "0.5â2ãç©ºæ¬ã§æ¢å®ã",
            promptTitle: "éåº¦ï¼0.5â2ï¼",
            promptBody: "0.5ã2 ã®æ°å¤ãå¥åãã¦ãã ãããç©ºæ¬ã§æ¢å®ãä½¿ç¨ãã¾ãã",
            invalid: "0.5ã2 ã®æ°å¤ãå¥åãã¦ãã ããã",
          },
        },
        getStartedTitle: "ã¯ããã«",
      },
      apiKeySaveFailed: "APIã­ã¼ã®ä¿å­ã«å¤±æãã¾ãããããä¸åº¦ãè©¦ããã ããã",
      disconnect: "åæ­",
      disconnectSubtitle: "ãã®ããã¤ã¹ã«ä¿å­ãããElevenLabsã®èªè¨¼æå ±ãåé¤",
      disconnectTitle: "ElevenLabs ãåæ­",
      disconnectDescription:
        "ãã®ããã¤ã¹ã«ä¿å­ãããElevenLabsã®APIã­ã¼ã¨ã¨ã¼ã¸ã§ã³ãIDãåé¤ãã¾ãã",
      disconnectConfirm: "åæ­",
    },
    local: {
      title: "ã­ã¼ã«ã« OSS é³å£°",
      footer:
        "speech-to-text (STT) ã¨ text-to-speech (TTS) ã®ããã® OpenAI äºæã¨ã³ããã¤ã³ããè¨­å®ãã¾ãã",
      localhostWarning:
        'æ³¨æ: "localhost" ã¨ "127.0.0.1" ã¯éå¸¸ã¹ããã§ã¯åãã¾ãããPC ã® LAN IP ããã³ãã«ãä½¿ç¨ãã¦ãã ããã',
      notSet: "æªè¨­å®",
      apiKeySet: "è¨­å®æ¸ã¿",
      apiKeyNotSet: "æªè¨­å®",
      baseUrlPlaceholder: "http://192.168.1.10:8000/v1",
      apiKeyPlaceholder: "ä»»æ",
      apiKeySaveFailed: "APIã­ã¼ã®ä¿å­ã«å¤±æãã¾ãããããä¸åº¦ãè©¦ããã ããã",
      googleCloudTts: {
        provider: {
          title: "Google Cloud é³å£°åæï¼Text-to-Speechï¼",
          subtitle:
            "Google Cloud ã® API ã­ã¼ãä½¿ã£ã¦é³å£°ãåæãã¾ãã",
          detail: "Google Cloudï¼GCPï¼",
        },
        common: {
          default: "æ¢å®",
        },
        apiKey: {
          title: "Google Cloud APIã­ã¼",
          promptTitle: "Google Cloud APIã­ã¼",
          promptBody:
            "Text-to-Speech API ãæå¹åãã API ã­ã¼ãä½æãã¦ãã ãããä»»æ: ãã®ã¢ããªã«ã­ã¼ãå¶éã§ãã¾ãï¼iOS bundle id / Android package+SHA1ï¼ã",
        },
        androidCertSha1: {
          title: "Android è¨¼ææ¸ SHA-1ï¼ä»»æï¼",
          subtitle:
            "API ã­ã¼ã Android ã¢ããªã«å¶éããå ´åã®ã¿å¿è¦ã§ãã",
          promptTitle: "Android è¨¼ææ¸ SHA-1",
          promptBody: "ä¾: AA:BB:CC:...ï¼ç½²åè¨¼ææ¸ããï¼ã",
        },
        language: {
          title: "è¨èª",
          subtitle: "ãã¤ã¹ä¸è¦§ã®ä»»æãã£ã«ã¿ã¼ã",
          searchPlaceholder: "è¨èªãæ¤ç´¢",
          allTitle: "ãã¹ã¦",
          allSubtitle: "ãã¹ã¦ã®è¨èªã®ãã¤ã¹ãè¡¨ç¤ºãã¾ãã",
        },
        speakingRate: {
          title: "è©±é",
          subtitle: "0.25â4.0ï¼ç©ºæ¬ã§ãã¤ã¹æ¢å®ï¼ã",
          promptTitle: "è©±é",
          promptBody:
            "è©±éãè¨­å®ãã¾ãï¼0.25â4.0ï¼ãç©ºæ¬ã§æ¢å®ãä½¿ç¨ãã¾ãã",
        },
        pitch: {
          title: "ããã",
          subtitle: "-20â20ï¼ç©ºæ¬ã§ãã¤ã¹æ¢å®ï¼ã",
          promptTitle: "ããã",
          promptBody:
            "ããããè¨­å®ãã¾ãï¼-20â20ï¼ãç©ºæ¬ã§æ¢å®ãä½¿ç¨ãã¾ãã",
        },
        voice: {
          title: "å£°",
          subtitle: "Google Cloud ã®å£°ãé¸æãã¾ãã",
          searchPlaceholder: "å£°ãæ¤ç´¢",
          selectPrompt: "é¸æâ¦",
          setApiKeyPrompt: "APIã­ã¼ãè¨­å®",
          loadingTitle: "å£°ãèª­ã¿è¾¼ã¿ä¸­â¦",
        },
        format: {
          title: "å½¢å¼",
          subtitle: "MP3 ã¯å°ãããWAV ã¯ç¡å§ç¸®ã§ãã",
          mp3Subtitle: "åºåãå°ãããäºææ§ãé«ãã§ãã",
          wavSubtitle: "åºåãå¤§ãããç¡å§ç¸®ã§ãã",
        },
        alerts: {
          missingApiKey: "Google Cloud APIã­ã¼ãããã¾ããã",
          missingVoice: "åã« Google Cloud ã®å£°ãé¸æãã¦ãã ããã",
        },
      },
      googleGeminiStt: {
        provider: {
          title: "Google Geminiï¼é³å£°ï¼",
          subtitle: "Gemini ã®ãã«ãã¢ã¼ãã«ã¢ãã«ã§é³å£°ãæå­èµ·ãããã¾ãã",
          detail: "Geminiï¼Googleï¼",
        },
        apiKey: {
          title: "Gemini API ã­ã¼",
          promptTitle: "Gemini API ã­ã¼",
          promptBody: "Google AI Studioï¼Gemini APIï¼ã§ API ã­ã¼ãä½æãã¦ãã ããã",
        },
        model: {
          title: "Gemini ã¢ãã«",
          subtitle: "æå­èµ·ããã«ä½¿ç¨ãã Gemini ã¢ãã«ãé¸æãã¾ãã",
          searchPlaceholder: "ã¢ãã«ãæ¤ç´¢",
          customTitle: "ã«ã¹ã¿ã ã¢ãã« IDâ¦",
          customSubtitle: "ã¢ãã«åãæåã§å¥åãã¾ãã",
          loadingModelsTitle: "ã¢ãã«ãèª­ã¿è¾¼ã¿ä¸­â¦",
          promptTitle: "Gemini ã¢ãã«",
          promptBody: "ä¾: gemini-2.5-flash",
        },
        language: {
          title: "è¨èª",
          subtitle: "æå­èµ·ããç²¾åº¦ãåä¸ãããããã®ä»»æã®ãã³ãã§ãã",
          searchPlaceholder: "è¨èªãæ¤ç´¢",
          autoTitle: "èªå",
          autoSubtitle: "è¨èªãã³ããæä¾ãã¾ããã",
        },
      },
      kokoro: {
        common: {
          default: "æ¢å®",
          none: "ãªã",
        },
        runtime: {
          title: "Kokoro ã©ã³ã¿ã¤ã ",
          unsupportedSubtitle:
            "ãã®ããã¤ã¹/ã©ã³ã¿ã¤ã ã§ã¯ Kokoro ãä½¿ç¨ã§ãã¾ããã",
          unavailableDetail: "å©ç¨ä¸å¯",
        },
        manifest: {
          title: "ã¢ãã«ããã¯ã®ãããã§ã¹ã",
          subtitle:
            "æ¢å®ã§ã¯ Happier ã®ã¢ãã«ããã¯ãä½¿ç¨ãã¾ãï¼EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS ã§ä¸æ¸ãå¯è½ï¼ã",
          detailResolved: "è§£æ±ºæ¸ã¿",
          detailMissing: "è¦ã¤ããã¾ãã",
        },
        assetPack: {
          title: "Kokoro ã¢ãã«ããã¯",
          subtitleNative: "Kokoro ã§ä½¿ç¨ããã¢ã»ããããã¯ãé¸æãã¾ãã",
          subtitleWeb: "Kokoro ã§ä½¿ç¨ããã©ã³ã¿ã¤ã æ§æãé¸æãã¾ãã",
        },
        model: {
          title: "Kokoro ã¢ãã«",
          subtitleNative:
            "ç«¯æ«ååæãæå¹ã«ãããããå¿è¦ãªãã¡ã¤ã«ããã¦ã³ã­ã¼ããã¾ãã",
          subtitleWeb:
            "å¿è¦ã«å¿ãã¦ãã¦ã³ã­ã¼ããã¾ããWebAssemblyï¼ãã¼ã¿ï¼ãä½¿ç¨ãã¾ãã",
        },
        modelStatus: {
          downloading: "ãã¦ã³ã­ã¼ãä¸­â¦",
          downloadingPrefix: "ãã¦ã³ã­ã¼ãä¸­",
          ready: "æºåå®äº",
          error: "ã¨ã©ã¼",
          notDownloaded: "æªãã¦ã³ã­ã¼ã",
        },
        removeAssets: {
          title: "Kokoro ã®ã¢ã»ãããåé¤",
          subtitle:
            "ãã¦ã³ã­ã¼ãæ¸ã¿ã® Kokoro ãã¡ã¤ã«ãåé¤ãã¦å®¹éãç©ºãã¾ãã",
          detailRemove: "åé¤",
          confirmTitle: "Kokoro ã®ã¢ã»ãããåé¤ãã¾ããï¼",
          confirmBody:
            "ãã®ããã¤ã¹ããããã¦ã³ã­ã¼ãæ¸ã¿ã® Kokoro ãã¡ã¤ã«ãåé¤ãã¾ãã",
          confirmButton: "åé¤",
        },
        updates: {
          title: "ã¢ãã«æ´æ°ãç¢ºèª",
          subtitle: "æ°ããã¢ãã«ããã¯ãå©ç¨å¯è½ãæåã§ç¢ºèªãã¾ãã",
          check: "ç¢ºèª",
          upToDate: "ææ°",
          updateAvailable: "æ´æ°ãã",
        },
        alerts: {
          runtimeUnsupported: {
            body: "ãã®ããã¤ã¹/ã©ã³ã¿ã¤ã ã§ã¯ Kokoro ãä½¿ç¨ã§ãã¾ããã",
          },
          missingManifest: {
            title: "ãããã§ã¹ã URL ãããã¾ãã",
            body: "ã¢ãã«ããã¯ã®ãããã§ã¹ã URL ãè§£æ±ºã§ãã¾ãããEXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTSï¼ã¾ãã¯æ§ Kokoro ã®ç°å¢å¤æ°ï¼ãç¢ºèªãã¦ãã ããã",
          },
          notInstalledTitle: "æªã¤ã³ã¹ãã¼ã«",
          notInstalledBody:
            "æ´æ°ç¢ºèªãæå¹ã«ããã«ã¯ãã¾ãã¢ãã«ããã¯ããã¦ã³ã­ã¼ããã¦ãã ããã",
          upToDateTitle: "ææ°",
          upToDateBody: "ãã®ã¢ãã«ããã¯ã®æ´æ°ã¯ããã¾ããã",
          updateAvailableTitle: "æ´æ°ãã",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `ãã®ã¢ãã«ããã¯ã®ææ°ãã¼ã¸ã§ã³ãä»ãããã¦ã³ã­ã¼ããã¾ããï¼${remoteBuild ? `\n\nãªã¢ã¼ããã«ã: ${remoteBuild}` : ""}`,
          updatedTitle: "æ´æ°ãã¾ãã",
          updatedBody: "ã¢ãã«ããã¯ãæ´æ°ãã¾ããã",
          updateFailedTitle: "æ´æ°ã«å¤±æãã¾ãã",
          updateFailedBody: ({ message }: { message: string }) =>
            `ã¢ãã«ããã¯ãæ´æ°ã§ãã¾ããã§ããã\n\n${message}`,
        },
        voice: {
          title: "é³å£°",
          subtitleNative: "Kokoro ã®é³å£°ãé¸æãã¾ãã",
          searchPlaceholder: "é³å£°ãæ¤ç´¢",
          titleWeb: "Kokoro ã®é³å£°",
          subtitleWeb: "è¿ä¿¡ã«ä½¿ç¨ããç«¯æ«åé³å£°ãé¸æãã¾ãã",
          loadingVoicesTitle: "é³å£°ãèª­ã¿è¾¼ã¿ä¸­â¦",
        },
        speed: {
          title: "éåº¦",
          subtitle: "èª­ã¿ä¸ãéåº¦ãèª¿æ´ãã¾ãï¼0.5ã2.0ï¼ã",
        },
        web: {
          warmingUp: "æºåä¸­â¦",
          clearCache: {
            confirmTitle: "Kokoro ã®ã­ã£ãã·ã¥ãæ¶å»ãã¾ããï¼",
            confirmBody:
              "ãã®ããã¤ã¹ããããã¦ã³ã­ã¼ãæ¸ã¿ã® Kokoro ã¢ãã«ã¨é³å£°ãã¡ã¤ã«ãåé¤ãã¾ãã",
            confirmButton: "æ¶å»",
          },
          cacheDetail: {
            modelFiles: "ã¢ãã«ãã¡ã¤ã«",
            voices: "é³å£°",
          },
          cache: {
            title: "Kokoro ã­ã£ãã·ã¥",
            subtitle:
              "ãã®ããã¤ã¹ã® Kokoro ãã¦ã³ã­ã¼ããã¡ã¤ã«ãç®¡çãã¾ãã",
          },
        },
      },
      modelPackDownload: {
        progress: ({ loaded, total }: { loaded: string; total: string }) => `${loaded} / ${total}`,
        progressWithFiles: ({ loaded, total, filesDone, filesTotal }: { loaded: string; total: string; filesDone: number; filesTotal: number }) =>
          `${loaded} / ${total} Â· ${filesDone} / ${filesTotal} ãã¡ã¤ã«`,
        progressAccessibilityLabel: "ãã¦ã³ã­ã¼ãã®é²è¡ç¶æ³",
        verifyingDetail: "æ¤è¨¼ä¸­",
        verifyingProgress: ({ verified, total, filesDone, filesTotal }: { verified: string; total: string; filesDone: number; filesTotal: number }) =>
          `æ¤è¨¼æ¸ã¿ ${verified} / ${total} Â· ${filesDone} / ${filesTotal} ãã¡ã¤ã«`,
        verifyingAccessibilityLabel: "æ¤è¨¼ã®é²è¡ç¶æ³",
        failedDetail: "å¤±æ",
        failedSubtitle: "ã¢ãã«ãæºåã§ãã¾ããã§ãããã¿ãããã¦ããä¸åº¦ãè©¦ããã ããã",
        failedResumableSubtitle: ({ size }: { size: string }) => `ãã¦ã³ã­ã¼ããå®äºãã¾ããã§ããã${size} ã¯ä¿å­ããã¦ãã¾ããã¿ãããã¦åéã§ãã¾ãã`,
        incompleteDetail: "æªå®äº",
        incompleteSubtitle: ({ size }: { size: string }) => `ããã¾ã§ã« ${size} ããã¦ã³ã­ã¼ããã¾ãããã¿ãããã¦ç¶è¡ãã¾ãã`,
        discardSubtitle: "æªå®äºã®ãã¦ã³ã­ã¼ããåé¤ãã¦ç©ºãå®¹éãå¢ããã¾ãã",
        discardConfirmTitle: "æªå®äºã®ãã¦ã³ã­ã¼ããç ´æ£ãã¾ããï¼",
        discardConfirmBody: ({ size }: { size: string }) => `ããã¾ã§ã«ãã¦ã³ã­ã¼ããã ${size} ãåé¤ãã¾ããã¢ãã«ã¯å¾ã§ããä¸åº¦ãã¦ã³ã­ã¼ãã§ãã¾ãã`,
        insufficientStorage: ({ required, available }: { required: string; available: string }) =>
            `ç©ºãå®¹éãè¶³ãã¾ããããã®ãã¦ã³ã­ã¼ãã«ã¯ ${required} ãå¿è¦ã§ãããç©ºãã¯ ${available} ããããã¾ããã`,
      },
      localNeuralStt: {
        modelPack: {
          title: "ã¢ãã«ããã¯",
          subtitle: "ã¹ããªã¼ãã³ã°STTç¨ã¢ãã«ããã¯IDã",
        },
        modelFiles: {
          title: "ã¢ãã«ãã¡ã¤ã«",
          subtitle:
            "ç«¯æ«åã¹ããªã¼ãã³ã°STTãæå¹ã«ããããã«å¿è¦ãªãã¡ã¤ã«ããã¦ã³ã­ã¼ããã¾ãã",
        },
        removeModelFiles: {
          title: "ã¢ãã«ãã¡ã¤ã«ãåé¤",
          subtitle:
            "ãã¦ã³ã­ã¼ãæ¸ã¿ã®ã¢ãã«ãã¡ã¤ã«ãåé¤ãã¦å®¹éãç©ºãã¾ãã",
          confirmTitle: "ã¢ãã«ãã¡ã¤ã«ãåé¤ãã¾ããï¼",
          confirmBody:
            "ãã®ããã¤ã¹ãããã¦ã³ã­ã¼ãæ¸ã¿ã®STTã¢ãã«ããã¯ãåé¤ãã¾ãã",
        },
        status: {
          installed: "ã¤ã³ã¹ãã¼ã«æ¸ã¿",
          installedWithBuild: ({ build }: { build: string }) =>
            `ã¤ã³ã¹ãã¼ã«æ¸ã¿ â¢ ${build}`,
          notInstalled: "æªã¤ã³ã¹ãã¼ã«",
        },
        alerts: {
          downloadFailedTitle: "ãã¦ã³ã­ã¼ãã«å¤±æãã¾ãã",
          downloadFailedBody: ({ message }: { message: string }) =>
            `ãã®ã¢ãã«ããã¯ããã¦ã³ã­ã¼ãã§ãã¾ããã§ããã\n\n${message}`,
          notInstalledTitle: "æªã¤ã³ã¹ãã¼ã«",
          notInstalledBody:
            "æ´æ°ãã§ãã¯ãæå¹ã«ããã«ã¯ãåã«ã¢ãã«ããã¯ããã¦ã³ã­ã¼ããã¦ãã ããã",
          upToDateBody: "ãã®ã¢ãã«ããã¯ã«å©ç¨å¯è½ãªæ´æ°ã¯ããã¾ããã",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `ãã®ã¢ãã«ããã¯ã®ææ°ãã¼ã¸ã§ã³ãä»ãããã¦ã³ã­ã¼ããã¾ããï¼${remoteBuild ? `\n\nãªã¢ã¼ããã«ã: ${remoteBuild}` : ""}`,
          updatedTitle: "æ´æ°å®äº",
          updatedBody: "ã¢ãã«ããã¯ãæ´æ°ãã¾ããã",
          updateFailedTitle: "æ´æ°ã«å¤±æãã¾ãã",
          updateFailedBody: ({ message }: { message: string }) =>
            `ãã®ã¢ãã«ããã¯ãæ´æ°ã§ãã¾ããã§ããã\n\n${message}`,
        },
      },
      conversationMode: "ä¼è©±ã¢ã¼ã",
      conversationModeSubtitle:
        "ã»ãã·ã§ã³ã¸ç´æ¥ãã¾ãã¯ã¡ãã£ã¨ã¼ã¿ã¼ã§æç¤ºçã«ã³ããã",
      conversation: {
        mode: {
          voiceAgentSubtitle:
            "é³å£°ã¨ã¼ã¸ã§ã³ããä½¿ç¨ï¼æç¤ºçã³ãããããã¼ã«å¶å¾¡ï¼ã",
          directTitle: "ãã¤ã¬ã¯ãã»ãã·ã§ã³",
          directSubtitle: "ã¢ã¯ãã£ããªã»ãã·ã§ã³ã¸ç´æ¥è©±ãããã¾ãã",
        },
        handsFree: {
          title: "ãã³ãºããªã¼",
          enableTitle: "ãã³ãºããªã¼ãæå¹å",
          silenceTitle: "ç¡é³ã¿ã¤ã ã¢ã¦ãï¼msï¼",
          minSpeechTitle: "æå°çºè©±ï¼msï¼",
          pushToTalkTitle: "ããã·ã¥ã»ãã¥ã»ãã¼ã¯",
          pushToTalkSubtitle: "ãã®ãã­ãã¤ãã¼ã¯é²é³å®äºå¾ã«æå­èµ·ãããã¾ããéä¿¡ããã«ã¯ããä¸åº¦ãã¤ã¯ãã¿ãããã¦ãã ããããã³ãºããªã¼ã«ã¯ããã¤ã¹ã¾ãã¯ã­ã¼ã«ã«ãã¥ã¼ã©ã«é³å£°èªè­ãé¸æãã¦ãã ããã",
        },
        customBackendIdSubtitle: "ã«ã¹ã¿ã  backend ID ãå¥åãã¾ãã",
        searchBackendsPlaceholder: "backend ãæ¤ç´¢",
        searchModelsPlaceholder: "ã¢ãã«ãæ¤ç´¢",
        machineAutoSubtitle:
          "æè¿ã®å©ç¨ç¶æ³ã«åºã¥ãã¦èªåã§ãã·ã³ãé¸æãã¾ãã",
        rootSessionPolicy: {
          title: "ã«ã¼ãã»ãã·ã§ã³æ¹é",
          fallbackSubtitle: "æ¹éãé¸æãã¦ãã ããã",
          singleTitle: "åçº",
          singleSubtitle: "æ¯åæ°ããã«ã¼ãã»ãã·ã§ã³ãä½æãã¾ãã",
          keepWarmTitle: "ã¦ã©ã¼ã ç¶­æ",
          keepWarmSubtitle:
            "å¯è½ãªãã¦ã©ã¼ã ãªã«ã¼ãã»ãã·ã§ã³ãåå©ç¨ãã¾ãã",
          maxWarmRootsTitle: "æå¤§ã¦ã©ã¼ã ã«ã¼ãæ°",
          maxWarmRootsSubtitle:
            "ä¿æããã¦ã©ã¼ã ãªã«ã¼ãã»ãã·ã§ã³æ°ãå¶éãã¾ãã",
        },
        persistence: {
          title: "ãã©ã³ã¹ã¯ãªããã®æ°¸ç¶å",
          ephemeralTitle: "ä¸æ",
          ephemeralSubtitle:
            "ã»ãã·ã§ã³éã§é³å£°ã¨ã¼ã¸ã§ã³ãã®ç¶æãä¿å­ãã¾ããã",
          persistentTitle: "æ°¸ç¶",
          persistentSubtitle:
            "ã»ãã·ã§ã³éã§é³å£°ã¨ã¼ã¸ã§ã³ãã®ç¶æãä¿å­ãã¾ãï¼åéå¯ï¼ã",
        },
        resetVoiceAgent: {
          title: "é³å£°ã¨ã¼ã¸ã§ã³ãç¶æããªã»ãã",
          subtitle: "é³å£°ã¨ã¼ã¸ã§ã³ãã®æ°¸ç¶ç¶æãæ¶å»ãã¾ãã",
          confirmBody:
            "ä¿å­ãããé³å£°ã¨ã¼ã¸ã§ã³ãã®ç¶æãæ¶å»ãã¾ããåã«æ»ãã¾ããã",
        },
        agentSettings: {
          title: "é³å£°ã¨ã¼ã¸ã§ã³ã",
        },
        backend: {
          daemonSubtitle:
            "Happier backend ãä½¿ç¨ããprovider resume ããµãã¼ããã¾ãã",
          openAiSubtitle:
            "OpenAI äºæã® HTTP ã¨ã³ããã¤ã³ãã«æ¥ç¶ãã¾ãã",
        },
        agentMachine: {
          title: "ã¨ã¼ã¸ã§ã³ãã®ãã·ã³",
          fallbackSubtitle:
            "é³å£°ã¨ã¼ã¸ã§ã³ããå®è¡ããå ´æãé¸æãã¾ãã",
          stayInVoiceHomeTitle: "voice home ã«çãã",
          stayInVoiceHomeEnabledSubtitle:
            "voice home ãã·ã³ã§ã¨ã¼ã¸ã§ã³ããåããç¶ãã¾ãã",
          stayInVoiceHomeDisabledSubtitle:
            "ã¨ã¼ã¸ã§ã³ããã»ãã·ã§ã³ã®ãã·ã³ã«è¿½å¾ã§ããããã«ãã¾ãã",
          allowTeleportTitle: "ãã¬ãã¼ããè¨±å¯",
          teleportEnabledSubtitle:
            "å¿è¦ã«å¿ãã¦ã¨ã¼ã¸ã§ã³ããå¥ãã·ã³ã¸ç§»åã§ãã¾ãã",
          teleportDisabledSubtitle: "ãã¬ãã¼ãç¡å¹ã",
        },
        machineRecovery: {
          switchTitle: "é³å£°ãã·ã³ãå©ç¨ã§ãã¾ãã",
          switchBody: ({ currentMachine, nextMachine }: { currentMachine: string; nextMachine: string }) =>
            `ç¾å¨ã®é³å£°ãã·ã³ï¼${currentMachine}ï¼ã¯å©ç¨ã§ãã¾ããã\n\né³å£°ã ${nextMachine} ã«åãæ¿ãã¾ããï¼`,
          switchAction: "ãã·ã³ãåãæ¿ãã",
          replayTitle: "ä¼è©±ãå¼ãç¶ãã¾ããï¼",
          replayBody: ({ nextMachine }: { nextMachine: string }) =>
            `${nextMachine} ã§æ°ããå§ãããã¨ããåã®ãã·ã³ããæè¿ã®é³å£°ã³ã³ãã­ã¹ããåçãã¦åãæ¿ãããã¨ãã§ãã¾ãã`,
          replayAction: "åãæ¿ãã¦æè¿ã®é³å£°ã³ã³ãã­ã¹ããåçãã",
          startFreshAction: "æ°ããå§ãã",
        },
        agentSource: {
          followSessionTitle: "ã»ãã·ã§ã³ã«è¿½å¾",
          followSessionSubtitle:
            "ã»ãã·ã§ã³ã® backend ã¨è¨­å®ãä½¿ç¨ãã¾ãã",
          fixedAgentTitle: "åºå®ã¨ã¼ã¸ã§ã³ã",
          fixedAgentSubtitle:
            "å¸¸ã«ç¹å®ã®ã¨ã¼ã¸ã§ã³ã backend ãä½¿ç¨ãã¾ãã",
        },
        permissionPolicy: {
          readOnlySubtitle:
            "ã³ã³ãã­ã¹ãã¯åç§ã§ãã¾ããããã¼ã«ã¯å®è¡ã§ãã¾ããã",
          noToolsSubtitle:
            "ãã¼ã«è¦æ±ãé¿ãããã¼ã«ã¯å®è¡ãã¾ããã",
        },
        chatModelSource: {
          sessionSubtitle:
            "ã¨ã¼ã¸ã§ã³ãã®ãã£ããã«ã»ãã·ã§ã³ã®ã¢ãã«è¨­å®ãä½¿ç¨ãã¾ãã",
          customSubtitle:
            "é³å£°ã¨ã¼ã¸ã§ã³ãã®ãã£ããã¢ãã« ID ãä¸æ¸ããã¾ãã",
        },
        chatModelId: {
          title: "é³å£°ã¨ã¼ã¸ã§ã³ãã®ãã£ããã¢ãã«ID",
          subtitle:
            "ãã£ããã¢ãã«ã®ã½ã¼ã¹ããã«ã¹ã¿ã ã¢ãã«ãã«ããå ´åã«ä½¿ç¨ããã¾ãã",
        },
        commitModelSource: {
          chatSubtitle:
            "ã³ãããã«ã¨ã¼ã¸ã§ã³ãã®ãã£ããã¢ãã«ãä½¿ç¨ãã¾ãã",
          sessionSubtitle:
            "ã³ãããã«ã»ãã·ã§ã³ã®ã¢ãã«è¨­å®ãä½¿ç¨ãã¾ãã",
          customSubtitle:
            "é³å£°ã¨ã¼ã¸ã§ã³ãã®ã³ãããã¢ãã« ID ãä¸æ¸ããã¾ãã",
        },
        commitModelId: {
          title: "é³å£°ã¨ã¼ã¸ã§ã³ãã®ã³ãããã¢ãã«ID",
          subtitle:
            "ã³ãããã¢ãã«ã®ã½ã¼ã¹ããã«ã¹ã¿ã ã¢ãã«ãã«ããå ´åã«ä½¿ç¨ããã¾ãã",
        },
        commitIsolation: {
          title: "ã³ãããåé¢",
          subtitle:
            "ã³ãããçæã«å¥ã®ãã³ãã¼ã»ãã·ã§ã³ãä½¿ç¨ãã¾ãï¼ä¸ç´èåãï¼ã",
        },
        resumability: {
          modeTitle: "åé",
          replayTitle: "ãªãã¬ã¤",
          replaySubtitle: "æè¿ã®ã¡ãã»ã¼ã¸ãåçãã¦åéãã¾ãã",
          providerResumeTitle: "ãã­ãã¤ãåé",
          providerResumeSubtitle:
            "ãã­ãã¤ãã®ã»ãã·ã§ã³ç¶æã§åéãã¾ãï¼å¯¾å¿æï¼ã",
          disabledVoiceAgent: "Happier Voice Agent ãå¿è¦ã§ãã",
          disabledDaemonBackend: "Daemon backend ãå¿è¦ã§ãã",
          disabledAgentNoProviderResume:
            "é¸æããã¨ã¼ã¸ã§ã³ãã¯ãã­ãã¤ãåéã«å¯¾å¿ãã¦ãã¾ããã",
        },
        providerResumeFallback: {
          title: "ãªãã¬ã¤ã«ãã©ã¼ã«ããã¯",
          subtitle:
            "ãã­ãã¤ãåéãå¤±æããããªãã¬ã¤ã«åãæ¿ãã¾ãã",
        },
        replayRecentMessagesPromptBody:
          "å«ããæè¿ã®ã¡ãã»ã¼ã¸æ°ï¼1â100ï¼ã",
        prewarm: {
          title: "æ¥ç¶æã«ããªã¦ã©ã¼ã ",
          subtitle: "æ¥ç¶ãããããã«é³å£°ã¨ã¼ã¸ã§ã³ããèµ·åãã¾ãã",
        },
        welcome: {
          title: "ã¦ã§ã«ã«ã ã¡ãã»ã¼ã¸",
          offTitle: "ãªã",
          offSubtitle: "ã¦ã§ã«ã«ã ã¡ãã»ã¼ã¸ãéä¿¡ãã¾ããã",
          immediateTitle: "å³æ",
          immediateSubtitle:
            "ã¨ã¼ã¸ã§ã³ãéå§ç´å¾ã«ã¦ã§ã«ã«ã ãéä¿¡ãã¾ãã",
          onFirstTurnTitle: "ååçºè©±æ",
          onFirstTurnSubtitle:
            "æåã«è©±ããã¨ãã«ã¦ã§ã«ã«ã ãéä¿¡ãã¾ãã",
        },
        verbosity: {
          shortSubtitle: "ã¨ã¼ã¸ã§ã³ãã®è¿ç­ãç­ãä¿ã¡ã¾ãã",
          balancedSubtitle: "å¿è¦ãªã¨ãã¯å°ãè©³ãããã¾ãã",
        },
        streaming: {
          title: "ã¹ããªã¼ãã³ã°",
          enableTitle: "ã¹ããªã¼ãã³ã°ãæå¹å",
          enableSubtitle:
            "çæä¸­ã«ã¨ã¼ã¸ã§ã³ãã®é¨åãã­ã¹ããã¹ããªã¼ãã³ã°ãã¾ãï¼ã¹ããªã¼ãã³ã°é³å£°ç¨ï¼ã",
          enableTtsTitle: "TTS ã¹ããªã¼ãã³ã°ãæå¹å",
          enableTtsSubtitle:
            "ã¹ããªã¼ãã³ã°ä¸­ã«å¿ç­ãèª­ã¿ä¸ãã¾ãï¼ã¹ããªã¼ãã³ã°ãå¿è¦ï¼ã",
          ttsChunkCharsTitle: "TTS ãã£ã³ã¯æå­æ°",
          ttsChunkCharsPromptBody:
            "æ¬¡ã® TTS ãã£ã³ã¯ãè¦æ±ããåã«ãããã¡ããæå­æ°ï¼32â2000ï¼ã",
        },
        network: {
          title: "ãããã¯ã¼ã¯",
          timeoutTitle: "ãããã¯ã¼ã¯ã¿ã¤ã ã¢ã¦ãï¼msï¼",
          timeoutPromptBody:
            "ã¨ã³ããã¤ã³ãã¸ã®ãªã¯ã¨ã¹ãã®ã¿ã¤ã ã¢ã¦ãï¼1000â60000ï¼ã",
        },
      },
      mediatorBackend: "ã¡ãã£ã¨ã¼ã¿ã¼ backend",
      mediatorBackendSubtitle:
        "Daemonï¼Happier ã® backendï¼ã¾ãã¯ OpenAI äºæ HTTP",
      mediatorBackendDaemon: "ãã¼ã¢ã³",
      mediatorBackendOpenAi: "OpenAI äºæ HTTP",
      mediatorAgentSource: "ã¡ãã£ã¨ã¼ã¿ã¼ ã¨ã¼ã¸ã§ã³ãã®ã½ã¼ã¹",
      mediatorAgentSourceSubtitle:
        "ã»ãã·ã§ã³ã® backend ãä½¿ãããç¹å®ã®ã¨ã¼ã¸ã§ã³ã backend ãå¼·å¶",
      mediatorAgentSourceSession: "ã»ãã·ã§ã³ã® backend",
      mediatorAgentSourceAgent: "ç¹å®ã®ã¨ã¼ã¸ã§ã³ã",
      mediatorAgentId: "ã¡ãã£ã¨ã¼ã¿ã¼ ã¨ã¼ã¸ã§ã³ã",
      mediatorAgentIdSubtitle:
        "ã¡ãã£ã¨ã¼ã¿ã¼ã«ä½¿ç¨ããã¨ã¼ã¸ã§ã³ã backendï¼ã»ãã·ã§ã³ãä½¿ããªãå ´åï¼",
      mediatorPermissionPolicy: "ã¡ãã£ã¨ã¼ã¿ã¼æ¨©é",
      mediatorPermissionPolicySubtitle: "ã¡ãã£ã¨ã¼ã·ã§ã³ä¸­ã®ãã¼ã«å©ç¨ãå¶é",
      mediatorPermissionReadOnly: "èª­ã¿åãå°ç¨",
      mediatorPermissionNoTools: "ãã¼ã«ãªã",
      mediatorVerbosity: "ã¡ãã£ã¨ã¼ã¿ã¼ã®è©³ç´°ã",
      mediatorVerbositySubtitle: "ã¡ãã£ã¨ã¼ã¿ã¼ã®è¿ç­ã®è©³ãã",
      mediatorVerbosityShort: "ç­ã",
      mediatorVerbosityBalanced: "ãã©ã³ã¹",
      mediatorIdleTtl: "ã¡ãã£ã¨ã¼ã¿ã¼ idle TTL",
      mediatorIdleTtlSubtitle: "éã¢ã¯ãã£ãæã«èªååæ­¢ï¼60â3600ç§ï¼",
      mediatorIdleTtlTitle: "ã¡ãã£ã¨ã¼ã¿ã¼ idle TTLï¼ç§ï¼",
      mediatorIdleTtlDescription: "60ã3600 ã®æ°å¤ãå¥åãã¦ãã ããã",
      mediatorIdleTtlInvalid: "60ã3600 ã®æ°å¤ãå¥åãã¦ãã ããã",
      mediatorChatModelSource: "ã¡ãã£ã¨ã¼ã¿ã¼ ã¢ãã«ï¼ãã£ããï¼",
      mediatorChatModelSourceSubtitle:
        "ã»ãã·ã§ã³ã®ã¢ãã«ãã¾ãã¯ã«ã¹ã¿ã ã®é«éã¢ãã«ãä½¿ç¨",
      mediatorChatModelSourceSession: "ã»ãã·ã§ã³ã®ã¢ãã«",
      mediatorChatModelSourceCustom: "ã«ã¹ã¿ã ã¢ãã«",
      mediatorCommitModelSource: "ã¡ãã£ã¨ã¼ã¿ã¼ ã¢ãã«ï¼ã³ãããï¼",
      mediatorCommitModelSourceSubtitle:
        "ãã£ãã/ã»ãã·ã§ã³/ã«ã¹ã¿ã ã®ããããã®ã¢ãã«ãä½¿ç¨",
      mediatorCommitModelSourceChat: "ãã£ããã¢ãã«",
      mediatorCommitModelSourceSession: "ã»ãã·ã§ã³ã®ã¢ãã«",
      mediatorCommitModelSourceCustom: "ã«ã¹ã¿ã ã¢ãã«",
      chatBaseUrl: "ãã£ãã ãã¼ã¹URL",
      chatBaseUrlTitle: "ãã£ãã ãã¼ã¹URL",
      chatBaseUrlDescription:
        "OpenAI äºæ chat completion ã¨ã³ããã¤ã³ãã® Base URLï¼éå¸¸ /v1 ã§çµããã¾ãï¼ã",
      chatApiKey: "Chat APIã­ã¼",
      chatApiKeyTitle: "Chat APIã­ã¼",
      chatApiKeyDescription:
        "Chat ãµã¼ãã¼ç¨ã®ä»»æ API ã­ã¼ï¼æå·åãã¦ä¿å­ï¼ãç©ºæ¬ã§ã¯ãªã¢ã§ãã¾ãã",
      chatModel: "Chat ã¢ãã«",
      chatModelSubtitle: "ã©ã¤ãé³å£°ä¼è©±ã«ä½¿ãé«éã¢ãã«",
      chatModelTitle: "Chat ã¢ãã«",
      chatModelDescription:
        "Chat ãµã¼ãã¼ã«éä¿¡ããã¢ãã«åï¼OpenAI äºæãã£ã¼ã«ãï¼ã",
      modelCustomTitle: "ã«ã¹ã¿ã â¦",
      modelCustomSubtitle: "ã¢ãã« ID ãå¥å",
      commitModel: "ã³ããã ã¢ãã«",
      commitModelSubtitle: "æçµã®æç¤ºã¡ãã»ã¼ã¸çæã«ä½¿ãã¢ãã«",
      commitModelTitle: "Commit ã¢ãã«",
      commitModelDescription:
        "æçµã³ãããã¡ãã»ã¼ã¸çææã«éä¿¡ããã¢ãã«åã",
      chatTemperature: "ãã£ããæ¸©åº¦",
      chatTemperatureSubtitle: "ã©ã³ãã æ§ãèª¿æ´ï¼0â2ï¼",
      chatTemperatureTitle: "ãã£ããæ¸©åº¦",
      chatTemperatureDescription: "0ã2 ã®æ°å¤ãå¥åãã¦ãã ããã",
      chatTemperatureInvalid: "0ã2 ã®æ°å¤ãå¥åãã¦ãã ããã",
      chatMaxTokens: "ãã£ããæå¤§ãã¼ã¯ã³",
      chatMaxTokensSubtitle: "å¿ç­é·ãå¶éï¼ç©ºæ¬ = ããã©ã«ãï¼",
      chatMaxTokensTitle: "ãã£ããæå¤§ãã¼ã¯ã³",
      chatMaxTokensDescription: "æ­£ã®æ´æ°ãå¥åããããç©ºæ¬ã§ããã©ã«ãã",
      chatMaxTokensPlaceholder: "ç©ºæ¬ã§ããã©ã«ã",
      chatMaxTokensUnlimited: "ããã©ã«ã",
      chatMaxTokensInvalid: "æ­£ã®æ°ãå¥åããããç©ºæ¬ã«ãã¦ãã ããã",
      sttBaseUrl: "STT ãã¼ã¹URL",
      sttBaseUrlTitle: "STT ãã¼ã¹URL",
      sttBaseUrlDescription:
        "OpenAI äºæã®æå­èµ·ããã¨ã³ããã¤ã³ãã® Base URLï¼éå¸¸ /v1 ã§çµããã¾ãï¼ã",
      sttApiKey: "STT APIã­ã¼",
      sttApiKeyTitle: "STT APIã­ã¼",
      sttApiKeyDescription:
        "STT ãµã¼ãã¼ç¨ã®ä»»æ API ã­ã¼ï¼æå·åãã¦ä¿å­ï¼ãç©ºæ¬ã§ã¯ãªã¢ã§ãã¾ãã",
      sttModel: "STT ã¢ãã«",
      sttModelSubtitle: "æå­èµ·ãããªã¯ã¨ã¹ãã§éä¿¡ããã¢ãã«å",
      sttModelTitle: "STT ã¢ãã«",
      sttModelDescription:
        "STT ãµã¼ãã¼ã«éä¿¡ããã¢ãã«åï¼OpenAI äºæãã£ã¼ã«ãï¼ã",
      deviceStt: "ããã¤ã¹ STTï¼å®é¨çï¼",
      deviceSttSubtitle:
        "OpenAIäºæã¨ã³ããã¤ã³ãã®ä»£ããã«ç«¯æ«åé³å£°èªè­ãä½¿ç¨",
      sttProvider: "STTãã­ãã¤ãã¼",
      neuralStt: {
        title: "ç«¯æ«å STT",
        webFallbackSubtitle: "ã¢ãã¤ã«ã¢ããªã§ã®ã¿åä½ãã¾ãããã©ã¦ã¶ã¼ã§ã¯ãã©ã¦ã¶ã¼ã®é³å£°èªè­ãä½¿ç¨ãã¾ãã",
      },
      ttsBaseUrl: "TTS ãã¼ã¹URL",
      ttsBaseUrlTitle: "TTS ãã¼ã¹URL",
      ttsBaseUrlDescription:
        "OpenAI äºæã®é³å£°ã¨ã³ããã¤ã³ãã® Base URLï¼éå¸¸ /v1 ã§çµããã¾ãï¼ã",
      ttsApiKey: "TTS APIã­ã¼",
      ttsApiKeyTitle: "TTS APIã­ã¼",
      ttsApiKeyDescription:
        "TTS ãµã¼ãã¼ç¨ã®ä»»æ API ã­ã¼ï¼æå·åãã¦ä¿å­ï¼ãç©ºæ¬ã§ã¯ãªã¢ã§ãã¾ãã",
      ttsModel: "TTS ã¢ãã«",
      ttsModelSubtitle: "é³å£°ãªã¯ã¨ã¹ãã§éä¿¡ããã¢ãã«å",
      ttsModelTitle: "TTS ã¢ãã«",
      ttsModelDescription:
        "TTS ãµã¼ãã¼ã«éä¿¡ããã¢ãã«åï¼OpenAI äºæãã£ã¼ã«ãï¼ã",
      ttsVoice: "TTS ãã¤ã¹",
      ttsVoiceSubtitle: "é³å£°ãªã¯ã¨ã¹ãã§éä¿¡ãããã¤ã¹å/ID",
      ttsVoiceTitle: "TTS ãã¤ã¹",
      ttsVoiceDescription:
        "TTS ãµã¼ãã¼ã«éä¿¡ãããã¤ã¹å/IDï¼OpenAI äºæãã£ã¼ã«ãï¼ã",
      ttsFormat: "TTS å½¢å¼",
      ttsFormatSubtitle: "TTS ãè¿ãé³å£°å½¢å¼",
      ttsFormatOptions: {
        mp3Subtitle: "åºåãå°ãããå¹åºãäºææ§ãããã¾ãã",
        wavSubtitle: "åºåãå¤§ãããéå§ç¸®ã§ãã",
      },
      testTts: "TTSããã¹ã",
      testTtsSubtitle:
        "è¨­å®ããã­ã¼ã«ã«TTSï¼ããã¤ã¹TTSã¾ãã¯ã¨ã³ããã¤ã³ãï¼ã§ç­ããµã³ãã«ãåç",
      testTtsSample:
        "Happier ããããã«ã¡ã¯ãããã¯ã­ã¼ã«ã«TTSã®ãã¹ãã§ãã",
      testTtsMissingBaseUrl: "åã« TTS ãã¼ã¹URL ãè¨­å®ãã¦ãã ããã",
      testTtsFailed:
        "TTSãã¹ãã«å¤±æãã¾ããããã¼ã¹URLãAPIã­ã¼ãã¢ãã«ããã¤ã¹ãç¢ºèªãã¦ãã ããã",
      deviceTts: "ããã¤ã¹ TTSï¼å®é¨çï¼",
      deviceTtsSubtitle:
        "OpenAIäºæã¨ã³ããã¤ã³ãã®ä»£ããã«ç«¯æ«åé³å£°åæãä½¿ç¨",
      ttsProvider: "TTSãã­ãã¤ãã¼",
      ttsProviderSubtitle:
        "ããã¤ã¹TTSãOpenAIäºæã¨ã³ããã¤ã³ããã¾ãã¯Kokoroï¼Web/ãã¹ã¯ãããï¼ãé¸æ",

      autoSpeak: "è¿ä¿¡ãèªåèª­ã¿ä¸ã",
      autoSpeakSubtitle:
        "é³å£°ã¡ãã»ã¼ã¸éä¿¡å¾ãæ¬¡ã®ã¢ã·ã¹ã¿ã³ãè¿ä¿¡ãèª­ã¿ä¸ãã¾ã",
      bargeIn: "ãã¼ã¸ã¤ã³",
      speaking: "çºè©±ä¸­â¦",
    },
    privacy: {
      title: "ãã©ã¤ãã·ã¼",
      footer:
        "é³å£°ãã­ãã¤ãã¼ã«ã¯é¸æãããã»ãã·ã§ã³ã³ã³ãã­ã¹ããéä¿¡ããã¾ãã",
      shareSessionSummary: "ã»ãã·ã§ã³è¦ç´ãå±æ",
      shareSessionSummarySubtitle: "é³å£°ã³ã³ãã­ã¹ãã«ã»ãã·ã§ã³è¦ç´ãå«ãã¾ã",
      shareRecentMessages: "æè¿ã®ã¡ãã»ã¼ã¸ãå±æ",
      shareRecentMessagesSubtitle:
        "é³å£°ã³ã³ãã­ã¹ãã«æè¿ã®ã¡ãã»ã¼ã¸ãå«ãã¾ã",
      recentMessagesCount: "æè¿ã®ã¡ãã»ã¼ã¸æ°",
      recentMessagesCountSubtitle: "å«ããæè¿ã®ã¡ãã»ã¼ã¸æ°ï¼0â50ï¼",
      recentMessagesCountTitle: "æè¿ã®ã¡ãã»ã¼ã¸æ°",
      recentMessagesCountDescription: "0ã50 ã®æ°å¤ãå¥åãã¦ãã ããã",
      recentMessagesCountInvalid: "0ã50 ã®æ°å¤ãå¥åãã¦ãã ããã",
      shareToolNames: "ãã¼ã«åãå±æ",
      shareToolNamesSubtitle: "é³å£°ã³ã³ãã­ã¹ãã«ãã¼ã«å/èª¬æãå«ãã¾ã",
      shareDeviceInventory: "ããã¤ã¹æå ±ãå±æ",
      shareDeviceInventorySubtitle:
        "é³å£°ãæè¿ã®ã¯ã¼ã¯ã¹ãã¼ã¹ããã·ã³ããµã¼ãã¼ãä¸è¦§ã§ããããã«ãã¾ã",
      shareToolArgs: "ãã¼ã«å¼æ°ãå±æ",
      shareToolArgsSubtitle: "ãã¼ã«å¼æ°ãå«ãã¾ãï¼ãã¹ãæ©å¯æå ±ãå«ãå ´åãããã¾ãï¼",
      sharePermissionRequests: "æ¨©éãªã¯ã¨ã¹ããå±æ",
      sharePermissionRequestsSubtitle: "æ¨©éãã­ã³ãããé³å£°ã«è»¢éãã¾ã",
      shareFilePaths: "ã­ã¼ã«ã«ã®ãã¹ãå±æ",
      shareFilePathsSubtitle:
        "é³å£°ã³ã³ãã­ã¹ãã«ã­ã¼ã«ã«ãã¹ãå«ãã¾ãï¼éæ¨å¥¨ï¼",
    },
    languageTitle: "è¨èª",
    languageDescription:
      "é³å£°ã¢ã·ã¹ã¿ã³ãã®æä½ã«ä½¿ç¨ããè¨èªãé¸æãã¾ãããã®è¨­å®ã¯ãã¹ã¦ã®ããã¤ã¹ã§åæããã¾ãã",
    preferredLanguage: "åªåè¨èª",
    preferredLanguageSubtitle: "é³å£°ã¢ã·ã¹ã¿ã³ãã®å¿ç­ã«ä½¿ç¨ããè¨èª",
    language: {
      searchPlaceholder: "è¨èªãæ¤ç´¢...",
      title: "è¨èª",
      footer: ({ count }: { count: number }) => `${count}è¨èªãå©ç¨å¯è½`,
      autoDetect: "èªåæ¤åº",
      autoDetectSubtitle: "èªè­çµæã«ä»»ãã¾ãï¼æ¨å¥¨ï¼",
      customTitle: "ã«ã¹ã¿ã â¦",
      customSubtitle: "BCP-47 ã®è¨èªã¿ã°ãå¥åãã¦ãã ããã",
      options: {
        english: "è±èª",
        englishUs: "è±èªï¼ç±³å½ï¼",
        french: "ãã©ã³ã¹èª",
        spanish: "ã¹ãã¤ã³èª",
      },
    },
  },

  settingsAccount: {
    // Account settings screen
    accountInformation: "ã¢ã«ã¦ã³ãæå ±",
    status: "ã¹ãã¼ã¿ã¹",
    statusActive: "ã¢ã¯ãã£ã",
    statusNotAuthenticated: "æªèªè¨¼",
    anonymousId: "å¿åID",
    publicId: "å¬éID",
    notAvailable: "å©ç¨ä¸å¯",
    linkNewDevice: "QRãã¹ã­ã£ã³ãã¦æ°ããããã¤ã¹ããªã³ã¯",
    linkNewDeviceSubtitle: "æ°ããããã¤ã¹ã«è¡¨ç¤ºãããQRã³ã¼ããã¹ã­ã£ã³ãã¾ã",
    profile: "ãã­ãã£ã¼ã«",
    name: "åå",
    github: "GitHub",
    showGitHubOnProfile: "ãã­ãã£ã¼ã«ã«è¡¨ç¤º",
    showProviderOnProfile: ({ provider }: { provider: string }) =>
      `ãã­ãã£ã¼ã«ã«${provider}ãè¡¨ç¤º`,
    tapToDisconnect: "ã¿ãããã¦åæ­",
    server: "ãµã¼ãã¼",
    backup: "ããã¯ã¢ãã",
    backupDescription:
      "ã·ã¼ã¯ã¬ããã­ã¼ã¯ã¢ã«ã¦ã³ããå¾©åããå¯ä¸ã®æ¹æ³ã§ãããã¹ã¯ã¼ãããã¼ã¸ã£ã¼ãªã©ã®å®å¨ãªå ´æã«ä¿å­ãã¦ãã ããã",
    secretKey: "ã·ã¼ã¯ã¬ããã­ã¼",
    tapToReveal: "ã¿ãããã¦è¡¨ç¤º",
    tapToHide: "ã¿ãããã¦éè¡¨ç¤º",
    secretKeyLabel: "ã·ã¼ã¯ã¬ããã­ã¼ (ã¿ããã§ã³ãã¼)",
    secretKeyCopied:
      "ã·ã¼ã¯ã¬ããã­ã¼ãã¯ãªãããã¼ãã«ã³ãã¼ããã¾ãããå®å¨ãªå ´æã«ä¿ç®¡ãã¦ãã ããï¼",
    secretKeyCopyFailed: "ã·ã¼ã¯ã¬ããã­ã¼ã®ã³ãã¼ã«å¤±æãã¾ãã",
    privacy: "ãã©ã¤ãã·ã¼",
    privacyDescription:
      "å¿åã®ä½¿ç¨ãã¼ã¿ãå±æãã¦ã¢ããªã®æ¹åã«ãååãã ãããåäººæå ±ã¯åéããã¾ããã",
    analytics: "ã¢ããªãã£ã¯ã¹",
    analyticsDisabled: "ãã¼ã¿ã¯å±æããã¾ãã",
    analyticsEnabled: "å¿åã®ä½¿ç¨ãã¼ã¿ãå±æããã¾ã",
    crashReports: "ã¯ã©ãã·ã¥ã¬ãã¼ã",
    crashReportsDisabled: "ã¯ã©ãã·ã¥ã¬ãã¼ãã¯éä¿¡ããã¾ãã",
    crashReportsEnabled: "ã¯ã©ãã·ã¥ã¬ãã¼ããå±æããã¾ã",
    dangerZone: "å±éºã¾ã¼ã³",
    logout: "ã­ã°ã¢ã¦ã",
    logoutSubtitle: "ãµã¤ã³ã¢ã¦ããã¦ã­ã¼ã«ã«ãã¼ã¿ãæ¶å»",
    logoutConfirm:
      "ã­ã°ã¢ã¦ããã¦ãããããã§ããï¼ã·ã¼ã¯ã¬ããã­ã¼ã®ããã¯ã¢ãããåã£ã¦ãããã¨ãç¢ºèªãã¦ãã ããï¼",
    encryptionUpdateFailed: "æå·åè¨­å®ã®æ´æ°ã«å¤±æãã¾ãã",
    requireE2ee: "ã¨ã³ããã¼ã¨ã³ãæå·åãå¿é ã«ãã",
    requireE2eeDescription: "ãã®ããã¤ã¹ã¨åææ¸ã¿ãã¼ã¢ã³ã§ãå¹³æã®ã¢ã«ã¦ã³ãè¨­å®ã¨ã»ãã·ã§ã³ãæå¦ãã¾ãã",
    requireE2eeNeedsEncryptionTitle: "åã«æå·åãæå¹ã«ãã¦ãã ãã",
    requireE2eeNeedsEncryptionDescription: "å¿é ã«ããåã«ããã®ã¢ã«ã¦ã³ãã®ã¨ã³ããã¼ã¨ã³ãæå·åãæå¹ã«ãã¦ãã ããã",
    secretKeyMissing: "ç§å¯éµãå©ç¨ã§ãã¾ãããåã«ã¢ã«ã¦ã³ããå¾©åãã¦ãã ããã",
    restoreRequiredTitle: "å¾©åãå¿è¦ã§ã",
    restoreRequiredBody:
      "ãã®ã¢ã«ã¦ã³ãã«ã¯æå·åãããå±¥æ­´ãããã¾ãããã®ããã¤ã¹ã§æå·åãååº¦æå¹ã«ããã«ã¯ãç§å¯éµãå¾©åãã¦ãã ãããéµãç´å¤±ããå ´åã¯ãã¢ã«ã¦ã³ãããªã»ãããã¦æ°ããéå§ã§ãã¾ãï¼ä»¥åã®æå·åå±¥æ­´ã¯å¾©åã§ãã¾ããï¼ã",
  },

  settingsLanguage: {
    // Language settings screen
    title: "è¨èª",
    description:
      "ã¢ããªã¤ã³ã¿ã¼ãã§ã¼ã¹ã®è¨èªãé¸æãã¾ãããã®è¨­å®ã¯ãã¹ã¦ã®ããã¤ã¹ã§åæããã¾ãã",
    currentLanguage: "ç¾å¨ã®è¨èª",
    automatic: "èªå",
    automaticSubtitle: "ããã¤ã¹è¨­å®ããæ¤åº",
    needsRestart: "è¨èªãå¤æ´ããã¾ãã",
    needsRestartMessage:
      "æ°ããè¨èªè¨­å®ãé©ç¨ããã«ã¯ã¢ããªã®åèµ·åãå¿è¦ã§ãã",
    restartNow: "ä»ããåèµ·å",
  },

  connectButton: {
    authenticate: "ã¿ã¼ããã«ãèªè¨¼",
    authenticateWithUrlPaste: "URLãã¼ã¹ãã§ã¿ã¼ããã«ãèªè¨¼",
    pasteAuthUrl: "ã¿ã¼ããã«ããèªè¨¼URLãè²¼ãä»ã",
  },

  updates: {
    title: "ã¢ãããã¼ã",
    thisAppTitle: "Happier",
    happierCliTitle: "Happier CLI",
    sections: {
      thisApp: "ãã®ã¢ããª",
      thisComputer: "ãã®ã³ã³ãã¥ã¼ã¿",
      machine: "ãã·ã³",
    },
    offline: "ãªãã©ã¤ã³",
    pill: {
      updates: ({ count }: { count: number }) => "ã¢ãããã¼ã",
      running: "ã¢ãããã¼ãä¸­â¦",
      ready: "åèµ·åãã¦ã¢ãããã¼ã",
      failed: "ã¢ãããã¼ããå®äºãã¾ããã§ãã",
      required: "ã¢ãããã¼ããå¿è¦ã§ã",
      completed: "ã¢ãããã¼ãå®äº",
    },
    a11y: {
      pillAvailable: ({ count }: { count: number }) => `ã¢ãããã¼ãã${count} ä»¶å©ç¨å¯è½`,
      pillRunning: "ã¢ãããã¼ããã¢ãããã¼ãä¸­",
      pillReady: "ã¢ãããã¼ããåèµ·åãã¦å®äº",
      pillFailed: "ã¢ãããã¼ããå®äºããªãã£ãã¢ãããã¼ããããã¾ã",
      pillRequired: "ã¢ãããã¼ããã¢ãããã¼ããå¿è¦ã§ã",
      pillCompleted: "ã¢ãããã¼ããå®äº",
      rowOn: ({ title, where }: { title: string; where: string }) => `${where} ã® ${title}`,
      actionOn: ({ action, title, where }: { action: string; title: string; where: string }) => `${where} ã® ${title} ã${action}`,
      progress: ({ percent }: { percent: number }) => `${percent} ãã¼ã»ã³ã`,
    },
    summary: {
      checking: "ã¢ãããã¼ããç¢ºèªä¸­â¦",
      available: ({ count }: { count: number }) => `${count} ä»¶ã®ã¢ãããã¼ããããã¾ã`,
      updatingBatch: ({ done, total }: { done: number; total: number }) => `${total} ä»¶ä¸­ ${Math.min(done + 1, total)} ä»¶ç®ãã¢ãããã¼ãä¸­â¦`,
      updating: "ã¢ãããã¼ãä¸­â¦",
      keepWorking: "ãã®ã¾ã¾ä½æ¥­ãç¶ãããã¾ãã",
      ready: "åèµ·åãã¦ Happier ã®ã¢ãããã¼ããå®äº",
      failedCount: ({ count }: { count: number }) => `${count} ä»¶ã®ã¢ãããã¼ããå®äºãã¾ããã§ãã`,
      notCheckedYet: "æªç¢ºèª",
      required: "ã¢ãããã¼ããå¿è¦ã§ã",
      upToDate: "ãã¹ã¦ææ°ã§ã",
      unknown: "ä¸é¨ã®ãã¼ã¸ã§ã³ãç¢ºèªã§ãã¾ããã§ãã",
      unchecked: "æ¢ç¥ã®ã¢ãããã¼ãã¯ããã¾ãã",
      uncheckedMeta: "ã¾ã ç¢ºèªãã¦ããªããã¼ã«ãããã¾ãã",
      offline: "ä¸é¨ã®ãã·ã³ããªãã©ã¤ã³ã§ã",
      checkedAt: ({ time }: { time: string }) => `æçµç¢ºèª: ${time}`,
      upToDateDescription: "Happierãã³ãã³ãã©ã¤ã³ãã¨ã¼ã¸ã§ã³ãã¯ãã¹ã¦ææ°ã§ãã",
      unknownDescription: "ä¸é¨ã®æ´æ°æå ±ã¯å©ç¨ã§ããªãããã­ã£ãã·ã¥ããã¦ãã¾ããè©²å½ããè¡ã§è©³ç´°ãç¢ºèªãã¦ãã ããã",
      offlineDescription: "æ¥ç¶ã§ãããã®ã¯ãã¹ã¦ææ°ã§ãããªãã©ã¤ã³ã®ãã·ã³ã¯æ»ã£ãã¨ãã«ç¢ºèªãã¾ãã",
    },
    settingsSubtitle: {
      upToDate: "ææ°",
      available: ({ count }: { count: number }) => `${count} ä»¶ã®ã¢ãããã¼ããããã¾ã`,
      running: "ã¢ãããã¼ãä¸­â¦",
      ready: "åèµ·åãã¦ã¢ãããã¼ããå®äº",
      required: "ã¢ãããã¼ããå¿è¦ã§ã",
      failed: "å®äºããªãã£ãã¢ãããã¼ããããã¾ã",
      unknown: "ãã¹ã¦ã®ã¢ãããã¼ããç¢ºèªã§ãã¾ããã§ãã",
      unchecked: "ç¢ºèªãã¦ããªããã¼ã«ãããã¾ã",
      offline: "ä¸é¨ã®ãã·ã³ããªãã©ã¤ã³ã§ã",
      checking: "ã¢ãããã¼ããç¢ºèªä¸­â¦",
    },
    action: {
      update: "ã¢ãããã¼ã",
      updateAll: "ãã¹ã¦ã¢ãããã¼ã",
      restart: "åèµ·åãã¦ã¢ãããã¼ã",
      reload: "åèª­ã¿è¾¼ã¿",
      storeIos: "App Store ã§ã¢ãããã¼ã",
      storeAndroid: "Google Play ã§ã¢ãããã¼ã",
      checkNow: "ã¢ãããã¼ããç¢ºèª",
      stopAfterThis: "ãããçµãã£ããåæ­¢",
      skipVersion: "ãã®ãã¼ã¸ã§ã³ãã¹ã­ãã",
      openUpdates: "ã¢ãããã¼ããéã",
      whatsNew: "æ°æ©è½",
      viewLog: "ã­ã°ãè¡¨ç¤º",
    },
    row: {
      versionChange: ({ from, to }: { from: string; to: string }) => `${from} â ${to}`,
      upToDateVersion: ({ version }: { version: string }) => `ææ° Â· ${version}`,
      available: ({ version }: { version: string }) => `${version} ãå©ç¨å¯è½`,
      downloading: ({ version }: { version: string }) => `${version} ããã¦ã³ã­ã¼ãä¸­`,
      downloadingUpdate: "ã¢ãããã¼ãããã¦ã³ã­ã¼ãä¸­",
      updatingTo: ({ version }: { version: string }) => `${version} ã«ã¢ãããã¼ãä¸­â¦`,
      updating: "ã¢ãããã¼ãä¸­â¦",
      restarting: "åèµ·åä¸­â¦",
      restartingService: "ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåèµ·åä¸­â¦",
      readyVersion: ({ version }: { version: string }) => `${version} ã®æºåãã§ãã¾ãã`,
      ready: "ã¢ãããã¼ãã®æºåå®äº",
      webNewBuild: "Happier ã®æ°ãããã¼ã¸ã§ã³ã®æºåãã§ãã¾ãã",
      requiredApp: "ãã®ãã¼ã¸ã§ã³ã¯ãµãã¼ããçµäºãã¾ãããHappier ãä½¿ãç¶ããã«ã¯ã¢ãããã¼ããã¦ãã ããã",
      appCheckFailed: "æ°ãããã¼ã¸ã§ã³ãç¢ºèªã§ãã¾ããã§ããã",
      appDownloadFailed: "ãã¦ã³ã­ã¼ããå®äºãã¾ããã§ããã",
      appInstallFailed: "ã¢ãããã¼ããã¤ã³ã¹ãã¼ã«ã§ãã¾ããã§ããã",
      cachedRelease: "ã­ã£ãã·ã¥ããããªãªã¼ã¹æå ±ï¼ããã§ã¯æ´æ°ããã¾ããï¼",
      cachedReleaseChannel: ({ channel }: { channel: string }) => `ã­ã£ãã·ã¥ããã ${channel} ãªãªã¼ã¹æå ±ï¼ããã§ã¯æ´æ°ããã¾ããï¼`,
      manualUpdateInterruptsSessions: "ãã®ãã·ã³ã§æ´æ°ãã¦ãã ããããµã¼ãã¹ãåæ­¢ããå®è¡ä¸­ã®ã»ãã·ã§ã³ãçµäºããå ´åãããã¾ãã",
      latestUnknown: "æ°ãããã¼ã¸ã§ã³ãç¢ºèªã§ãã¾ããã§ãã",
      rolledBack: ({ kept, target }: { kept: string; target: string }) => `${target} ã¯ãã®ãã·ã³ã§èµ·åããªãã£ãããã${kept} ã®ã¾ã¾ã§ãã`,
      installedByYou: "ã¦ã¼ã¶ã¼ãã¤ã³ã¹ãã¼ã«",
      updateItYourWay: "ã¤ã³ã¹ãã¼ã«ããã¨ãã¨åãæ¹æ³ã§ã¢ãããã¼ããã¦ãã ããã",
      offline: "ãªãã©ã¤ã³ä¸­ã¯ã¢ãããã¼ãã§ãã¾ãã",
      skipped: ({ version }: { version: string }) => `${version} ãã¹ã­ãããã¾ãã`,
      checking: "ç¢ºèªä¸­â¦",
      failedGeneric: "ã¢ãããã¼ããå®äºãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
      remoteUnsupported: "ãã®ãã·ã³ã¯ã³ãã³ãã©ã¤ã³ããªã¢ã¼ãã§ã¢ãããã¼ãã§ãã¾ããããã·ã³ä¸ã§ç´æ¥ã¢ãããã¼ããã¦ãã ããã",
      archiveExpandedByteLimit: "ãã¦ã³ã­ã¼ãããã©ã³ã¿ã¤ã ã¯å±éãµã¤ãºã®ä¸éãè¶ãã¦ãã¾ããHappierãæ´æ°ãã¦ããåè©¦è¡ãã¦ãã ããã",
      updateNotVerified: "ã¢ãããã¼ãã¯å®è¡ããã¾ãããããã¼ã¸ã§ã³ãå¤ããã¾ããã§ããã",
      rolledBackLocal: "ã¢ãããã¼ããéå§ã§ããªãã£ãããããã®ã³ã³ãã¥ã¼ã¿ã¯ä»¥åã®ãã¼ã¸ã§ã³ã«æ»ãã¾ããã",
      smokeFailed: "æ°ãããã¼ã¸ã§ã³ããã®ã³ã³ãã¥ã¼ã¿ã§åä½ããªãã£ããããå¤æ´ã¯ããã¾ããã",
      waitingReconnect: "ã¤ã³ã¹ãã¼ã«æ¸ã¿ããã®ãã·ã³ã®åæ¥ç¶ãå¾ã£ã¦ãã¾ã",
      couldNotStart: ({ message }: { message: string }) => `ã¢ãããã¼ããéå§ã§ãã¾ããã§ãã: ${message}`,
      restartsService: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåèµ·åãã¾ããã»ãã·ã§ã³ã¯åæ¥ç¶ããã¾ãã',
      alreadyCurrent: 'ãã§ã«ææ°ã§ã',
      anotherUpdateRunning: 'ãã®ãã·ã³ã§å¥ã®ã¢ãããã¼ããå®è¡ä¸­ã§ããå®äºãã¦ããåè©¦è¡ãã¦ãã ããã',
      outcomeUnknown: 'ã¢ãããã¼ãã®éå§ãç¢ºèªã§ãã¾ããã§ãããåè©¦è¡ãã¦ç¢ºèªãã¦ãã ããã',
      othersUpToDate: ({ count }: { count: number }) => `ã»ã ${count} ä»¶ã¯ææ°`,
      waitingOffline: ({ count }: { count: number }) => `${count} ä»¶ã®ã¢ãããã¼ãããªã³ã©ã¤ã³å¾©å¸°ãå¾ã£ã¦ãã¾ã`,
    },
    footer: "ã¢ãããã¼ãã¯ãã·ã³ãã¨ã«ã¤ã³ã¹ãã¼ã«ããã¾ããã³ãã³ãã©ã¤ã³ã®ã¢ãããã¼ãå¾ãHappier ã¯ãã®ãã·ã³ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåèµ·åãã¾ãã",
    tray: {
      available: ({ count }: { count: number }) => `ã¢ãããã¼ããããã¾ã (${count})â¦`,
      running: "ã¢ãããã¼ãä¸­â¦",
      ready: "åèµ·åãã¦ Happier ãã¢ãããã¼ã",
      required: "ã¢ãããã¼ããå¿è¦ã§ãâ¦",
      failed: "å®äºããªãã£ãã¢ãããã¼ããããã¾ãâ¦",
    },
  },

  changelog: {
    // Used by the changelog screen
    version: ({ version }: { version: number }) => `ãã¼ã¸ã§ã³ ${version}`,
    noEntriesAvailable: "å¤æ´å±¥æ­´ã¯ããã¾ããã",
  },

  releaseNotes: {
    viewFullChangelog: "ãªãªã¼ã¹ãã¼ãããã¹ã¦è¡¨ç¤º",
    mediaUnavailable: "ã¡ãã£ã¢ãå©ç¨ã§ãã¾ãã",
    storyDeck: {
      dragToDismiss: "ãã©ãã°ãã¦éãã",
      letsGo: "å§ãã¾ãããï¼",
      slideAnnouncement: ({ title, current, total }: { title: string; current: number; total: number }) => `${title} - ${current} / ${total}`,
    },
    defaultTitle: "æ°çæå ±",
    onboardingShowcase: {
                "title": "Happierã¸ãããã",
                "subtitle": "ããªãã®AIã¨ã¼ã¸ã§ã³ãããåããã¹ã¦ã®å ´æã§ã",
                "cards": {
                    "welcome": {
                        "title": "Happierã¸ãããã",
                        "everywhereTitle": "ããªãã®AIã¨ã¼ã¸ã§ã³ãããåããã¹ã¦ã®å ´æã§",
                        "everywhereBody": "Claude CodeãCodexãOpenCodeãPiãªã©ããã¹ãã¼ããã©ã³ãã¿ãã¬ããããã©ã¦ã¶ããã¹ã¯ãããã§ä½¿ãã¾ãã",
                        "cockpitTitle": "ã¢ãã¤ã« cockpit",
                        "cockpitBody": "ãã£ããããã¡ã¤ã«ãGitãã¨ãã£ã¿ãã¿ã¼ããã«ãæ¬¡ã®ãã­ã¸ã§ã¯ããä½ã£ã¦åºè·ããããã«å¿è¦ãªãã®ãããã¹ã¦æåã«ããã¾ãã",
                        "existingTitle": "æ¢å­ã®ã»ãã·ã§ã³ãããã®ã¾ã¾è¡¨ç¤º",
                        "existingBody": "ããªãã®ãã·ã³ã§åãã¦ããClaudeãCodexãOpenCodeã®ã»ãã·ã§ã³ããHappierã§ã©ã¤ãã«éãã¾ãã",
                        "voiceTitle": "ä¸ç·ã«èããããé³å£°ã¢ã·ã¹ã¿ã³ã",
                        "voiceBody": "ã¨ã¼ã¸ã§ã³ããä½ããã¦ããããèããæ¨©éãªã¯ã¨ã¹ããæ¿èªããã¡ãã»ã¼ã¸ãéä¿¡ã§ãã¾ãããã³ãºããªã¼ã§ã",
                        "reviewTitle": "diffãã¬ãã¥ã¼ãã¦ã³ã¡ã³ã",
                        "reviewBody": "ãã¡ã¤ã«ãdiffã®ç¹å®è¡ããã¼ã¯ããéãã¡ã¢ãé¸ã³ããã®ã¾ã¾ã¨ã¼ã¸ã§ã³ãã«æ¸¡ãã¾ãã",
                        "subagentsTitle": "ãã­ãã¤ãã¼æ¨ªæ­ã®subagents",
                        "subagentsBody": "Claudeã»ãã·ã§ã³ããCodex subagentsãèµ·åã§ãã¾ããä½æ¥­ãã¨ã¼ã¸ã§ã³ãéã§åæããã»ãã·ã§ã³éã§ã¡ãã»ã¼ã¸ãã«ã¼ãã£ã³ã°ã§ãã¾ãã",
                        "tuisTitle": "ãæ°ã«å¥ãã®TUIããã®ã¾ã¾ä½¿ã",
                        "tuisBody": "Claude CodeãCodexãOpenCodeããã¤ãã£ããªã¿ã¼ããã«UIã§å®è¡ã§ãã¾ããHappierããããã­ã£ããã£ãããã¹ã¦ã®ããã¤ã¹ã¸åæãã¾ãã",
                        "inboxTitle": "1ã¤ã®inboxããã¹ã¦ã®ã»ãã·ã§ã³ã",
                        "inboxBody": "ä¿çä¸­ã®æ¿èªãæ¨©éãªã¯ã¨ã¹ããã¬ãã¥ã¼å¾ã¡ã®ã»ãã·ã§ã³ãããã¹ã¦ã®ãã·ã³ãã1ãæã«éç´ãã¾ãã",
                        "mcpTitle": "1ã¤ã®MCPè¨­å®ããã¹ã¦ã®ãã­ãã¤ãã¼ã",
                        "mcpBody": "MCPãµã¼ãã¼ã¯ä¸åº¦å®ç¾©ããã ããMCPããã¤ãã£ãå¯¾å¿ãã¦ããªããã­ãã¤ãã¼ãå«ãããã¹ã¦ã®backendã§åä½ãã¾ãã",
                        "controlTitle": "ã­ã¥ã¼ãsteerãforkãrollback",
                        "controlBody": "ã¨ã¼ã¸ã§ã³ããå¿ããéã«ã¡ãã»ã¼ã¸ãã­ã¥ã¼ã¸ãå®è¡ä¸­ã®turnãsteerãä»»æã®ã¡ãã»ã¼ã¸ããforkãå¿è¦ãªãåã«æ»ãã¾ãã",
                        "automationsTitle": "èªåå",
                        "automationsBody": "PRã®ç£è¦ãissueã®ç¢ºèªãå®æã¿ã¹ã¯ã®å®è¡ã®ããã«ãã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ãã¹ã±ã¸ã¥ã¼ã«ã§ãã¾ãã",
                        "accountsTitle": "è¤æ°ã¢ã«ã¦ã³ãã¨ã¯ã©ã¼ã¿è¿½è·¡",
                        "accountsBody": "åäººãä»äºããã¼ã ç¨ãªã©è¤æ°ã®Claudeã¾ãã¯OpenAIã¢ã«ã¦ã³ããé£æºãåã¢ã«ã¦ã³ãã®ä½¿ç¨éãã¢ããªåã§ç¢ºèªã§ãã¾ãã",
                        "promptsTitle": "Promptsãskillsãprofiles",
                        "promptsBody": "åå©ç¨ã§ããpromptsãskill bundlesãbackend profilesãããã¹ã¦ã®ã»ãã·ã§ã³ã¨ããã¤ã¹ã§åæãã¾ãã",
                        "privacyTitle": "ãªã¼ãã³ã½ã¼ã¹ãã¨ã³ããã¼ã¨ã³ãæå·åãã»ã«ããã¹ãå¯è½ã",
                        "privacyBody": "ããªãã®ã»ãã·ã§ã³ã¯ãã©ã¤ãã¼ãã«ä¿ããã¾ããã½ã¼ã¹ã¯å¬éããã¦ãã¾ãã1ã³ãã³ãã§ã»ã«ããã¹ãã§ãã¾ãã",
                        "petsTitle": "Petsã«ä¼ã",
                        "petsBody": "é·ãã»ãã·ã§ã³ã®ããã®å°ããªç¸æ£ãå½¹ã«ç«ã¤ï¼ãã¶ããé­åçï¼ãã¡ããã"
                    },
                    "anywhere": {
                        "title": "ã©ãã§ãå§ãã¦ãã©ãã§ãç¶ããã",
                        "wideTitle": "ã©ãã§ãå§ãã¦ã\nã©ãã§ãç¶ããã",
                        "body": "ã©ãããã§ãã»ãã·ã§ã³ãèµ·åã§ãã¾ããã¹ãã¼ããã©ã³ããã©ã¦ã¶ããã¹ã¯ãããããã©ã¤ãã§è¿½è·¡ããã¡ãã»ã¼ã¸ãéããæ¨©éãæ¿èªã§ãã¾ãã",
                        "alt": "ããã¤ã¹æ¨ªæ­ã®ã¨ã¼ã¸ã§ã³ãã»ãã·ã§ã³ç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "terminalTuis": {
                        "title": "ã¿ã¼ããã«ãå¥½ãï¼ç§ãã¡ãã§ãï¼",
                        "wideTitle": "ã¿ã¼ããã«ãå¥½ãï¼\nç§ãã¡ãã§ãï¼",
                        "body": "Claude CodeãCodexãOpenCodeããã¤ãã£ããªã¿ã¼ããã«UIã§å®è¡ã§ãã¾ããã¹ãã¼ããã©ã³ããè¿½è·¡ããã¡ãã»ã¼ã¸ãéããæ¨©éãæ¿èªã§ãã¾ãã",
                        "alt": "ã¿ã¼ããã«TUIåæç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "cockpit": {
                        "title": "å¿è¦ãªãã®ããã¯ã³ã¿ããã§ã",
                        "wideTitle": "å¿è¦ãªãã®ãã\nã¯ã³ã¿ããã§",
                        "body": "ãã£ããããã¡ã¤ã«ãGitãã¨ãã£ã¿ãã¿ã¼ããã«ãã¨ã¼ã¸ã§ã³ãã¨ããåããããã¡ã¤ã«ãé²è¦§ã»ç·¨éããdiffãã¬ãã¥ã¼ããGitãã©ã³ããç®¡çããPRãéããã©ã¤ãã¿ã¼ããã«ãéãã¾ãã",
                        "alt": "ã¢ãã¤ã«cockpitç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "existingSessions": {
                        "title": "æ¢å­ã®ClaudeãCodexãOpenCodeã»ãã·ã§ã³ï¼ããããã¾ãã",
                        "body": "å®è¡ä¸­ãã©ããã«é¢ä¿ãªããClaudeãCodexãOpenCodeã®ã»ãã·ã§ã³ãåç§ã§ãã¾ãã",
                        "alt": "æ¢å­ãã­ãã¤ãã¼ã»ãã·ã§ã³ç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "voiceAssistant": {
                        "title": "è©±ããããããåå",
                        "wideTitle": "é³å£°ã¢ã·ã¹ã¿ã³ãï¼è©±ããããããåå",
                        "body": "é³å£°ã¢ã·ã¹ã¿ã³ããå®è¡ä¸­ã®ãã¹ã¦ã®ã»ãã·ã§ã³ãç£è¦ãã¾ããæ¬¡ã®å¤æ´ãä¸ç·ã«èããæ¨©éãæ¿èªããããã«å¤ãã®ãã¨ããã³ãºããªã¼ã§è¡ãã¾ãã",
                        "alt": "é³å£°ã¢ã·ã¹ã¿ã³ãç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "reviewComments": {
                        "title": "ã³ã¼ããã¬ãã¥ã¼ãã¦ã³ã¡ã³ããæ®ã",
                        "body": "ã¨ã¼ã¸ã§ã³ãã®å¤æ´ã¨diffãç¢ºèªã§ãã¾ããå¯¾å¿ãããæ­£ç¢ºãªè¡ããã¼ã¯ããç¾å¨ã®ã»ãã·ã§ã³ã¾ãã¯æ°ããã»ãã·ã§ã³ã®ã¨ã¼ã¸ã§ã³ãã¸éä¿¡ã§ãã¾ãã",
                        "alt": "ã¬ãã¥ã¼ã³ã¡ã³ãç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "subagents": {
                        "title": "1ã¤ã®ã»ãã·ã§ã³ã§ããã«ããã­ãã¤ãã¼subagents",
                        "body": "ä»»æã®ã»ãã·ã§ã³ã§CodexãClaudeããã®ä»ã®subagentsãéå§ã§ãã¾ããããããã®å¼·ã¿ãæ´»ãããåãã»ãã·ã§ã³åã§ä¸ç·ã«ä½æ¥­ããããã¾ãã",
                        "alt": "ãã­ãã¤ãã¼æ¨ªæ­subagentsç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "inbox": {
                        "title": "ããæµããè¦å¤±ããªã",
                        "body": "10åã®ã»ãã·ã§ã³ãåæã«åããã¦ãä½ã«æ³¨æãã¹ããè¦å¤±ã£ã¦ãã¾ãããï¼Inboxãããã¹ã¦ã®ã»ãã·ã§ã³ã¨ãã·ã³ã®ã¢ã¯ãã£ããã£ãè¡¨ç¤ºãã¾ãã",
                        "alt": "ã°ã­ã¼ãã«inboxç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "mcp": {
                        "title": "1ã¤ã®è¨­å®ããã¹ã¦ã®ãã­ãã¤ãã¼ã",
                        "wideTitle": "1ã¤ã®è¨­å®ã\nãã¹ã¦ã®ãã­ãã¤ãã¼ã",
                        "body": "Happierã§MCPãä¸åº¦å®ç¾©ããã°ãMCPããã¤ãã£ãå¯¾å¿ãã¦ããªããã®ãå«ããã¹ã¦ã®backendã§åä½ãã¾ããSkillsãpromptsãªã©ãç®¡çã§ãã¾ãï¼",
                        "alt": "å±æMCPè¨­å®ç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "queue": {
                        "title": "ã­ã¥ã¼ãsteerãforkãrollback",
                        "body": "ã¨ã¼ã¸ã§ã³ããå¿ããéã«ã¡ãã»ã¼ã¸ãã­ã¥ã¼ã«å¥ãããã¾ããå®è¡ä¸­ã®ã»ãã·ã§ã³ãsteerã§ãã¾ããä»»æã®ã¡ãã»ã¼ã¸ããforkã§ãã¾ãããã¾ããããªããã°rollbackã§ãã¾ãã",
                        "alt": "ã»ãã·ã§ã³å¶å¾¡ãã¼ã«ç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "automations": {
                        "title": "ã¨ã¼ã¸ã§ã³ããã¹ã±ã¸ã¥ã¼ã«ã§",
                        "body": "Pull requestã®ç£è¦ãissueã®ç¢ºèªãå®æã¿ã¹ã¯ã®å®è¡ã®ããã«ãç¹°ãè¿ãã»ãã·ã§ã³ãã¹ã±ã¸ã¥ã¼ã«ã§ãã¾ãã",
                        "alt": "ã¹ã±ã¸ã¥ã¼ã«ãããã¨ã¼ã¸ã§ã³ãèªååç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "accounts": {
                        "title": "è¤æ°ã¢ã«ã¦ã³ãã¨ã¯ã©ã¼ã¿è¿½è·¡",
                        "body": "è¤æ°ã®OpenAIã¾ãã¯Claudeã¢ã«ã¦ã³ããé£æºã§ãã¾ããåã¢ã«ã¦ã³ãã®ä½¿ç¨éã¨ã¯ã©ã¼ã¿ãã¢ããªåã§ç¢ºèªã§ãã¾ãã",
                        "alt": "é£æºã¢ã«ã¦ã³ãã¨ã¯ã©ã¼ã¿ç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "privacy": {
                        "title": "ãªã¼ãã³ã½ã¼ã¹ãã¨ã³ããã¼ã¨ã³ãæå·åã",
                        "wideTitle": "ãªã¼ãã³ã½ã¼ã¹ã\nã¨ã³ããã¼ã¨ã³ãæå·åã",
                        "body": "ã³ã¼ããpromptsãã»ãã·ã§ã³åå®¹ã¯ããµã¼ãã¼ã«å±ãåã«ããªãã®ããã¤ã¹ä¸ã§æå·åããã¾ããPrivate by design. Open by default.",
                        "alt": "ãã©ã¤ãã·ã¼ã¨ã»ã«ããã¹ãç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    },
                    "pets": {
                        "title": "ä¸äººã§ä½æ¥­ããªãã¦ãããPetsã«ä¼ããã",
                        "wideTitle": "ä¸äººã§ä½æ¥­ããªãã¦ããã\nPetsã«ä¼ããã",
                        "body": "ã»ãã·ã§ã³ãã¾ããã§éä¸­ãä¿ã¤ã®ãå©ããå°ããªç¸æ£ãå½¹ã«ç«ã¤ï¼ãã¶ããé­åçï¼ãã¡ããã",
                        "alt": "Petsç¨ã®æ½è±¡çãªãã¬ã¼ã¹ãã«ãã¼ç»åã"
                    }
                }
            },
  },

  terminal: {
    // Used by terminal connection screens
    webBrowserRequired: "Webãã©ã¦ã¶ãå¿è¦ã§ã",
    webBrowserRequiredDescription:
      "ã¿ã¼ããã«æ¥ç¶ãªã³ã¯ã¯ã»ã­ã¥ãªãã£ä¸ã®çç±ããWebãã©ã¦ã¶ã§ã®ã¿éããã¨ãã§ãã¾ããQRã³ã¼ãã¹ã­ã£ãã¼ãä½¿ç¨ããããã³ã³ãã¥ã¼ã¿ã¼ã§ãã®ãªã³ã¯ãéãã¦ãã ããã",
    processingConnection: "æ¥ç¶ãå¦çä¸­...",
    invalidConnectionLink: "ç¡å¹ãªæ¥ç¶ãªã³ã¯",
    invalidConnectionLinkDescription:
      "æ¥ç¶ãªã³ã¯ãè¦ã¤ãããªããç¡å¹ã§ããURLãç¢ºèªãã¦åè©¦è¡ãã¦ãã ããã",
    connectTerminal: "ã¿ã¼ããã«ãæ¥ç¶",
    terminalRequestDescription:
      "ã¿ã¼ããã«ãHappier Coderã¢ã«ã¦ã³ãã¸ã®æ¥ç¶ãè¦æ±ãã¦ãã¾ããããã«ãããã¿ã¼ããã«ã¯å®å¨ã«ã¡ãã»ã¼ã¸ãéåä¿¡ã§ããããã«ãªãã¾ãã",
    connectionDetails: "æ¥ç¶ã®è©³ç´°",
    publicKey: "å¬ééµ",
    encryption: "æå·å",
    endToEndEncrypted: "ã¨ã³ããã¼ã¨ã³ãæå·å",
    acceptConnection: "æ¥ç¶ãæ¿èª",
    connecting: "æ¥ç¶ä¸­...",
    reject: "æå¦",
    security: "ã»ã­ã¥ãªãã£",
    securityFooter:
      "ãã®æ¥ç¶ãªã³ã¯ã¯ãã©ã¦ã¶åã§å®å¨ã«å¦çããããµã¼ãã¼ã«ã¯éä¿¡ããã¾ããã§ãããããªãã®ãã©ã¤ãã¼ããã¼ã¿ã¯å®å¨ã«ä¿ãããã¡ãã»ã¼ã¸ãå¾©å·ã§ããã®ã¯ããªãã ãã§ãã",
    securityFooterDevice:
      "ãã®æ¥ç¶ã¯ããã¤ã¹ä¸ã§å®å¨ã«å¦çããããµã¼ãã¼ã«ã¯éä¿¡ããã¾ããã§ãããããªãã®ãã©ã¤ãã¼ããã¼ã¿ã¯å®å¨ã«ä¿ãããã¡ãã»ã¼ã¸ãå¾©å·ã§ããã®ã¯ããªãã ãã§ãã",
    clientSideProcessing: "ã¯ã©ã¤ã¢ã³ããµã¤ãå¦ç",
    linkProcessedLocally: "ãªã³ã¯ã¯ãã©ã¦ã¶åã§ã­ã¼ã«ã«ã«å¦çããã¾ãã",
    linkProcessedOnDevice: "ãªã³ã¯ã¯ããã¤ã¹ä¸ã§ã­ã¼ã«ã«ã«å¦çããã¾ãã",
    switchServerToConnectTerminal: ({ serverUrl }: { serverUrl: string }) =>
      `This connection is for ${serverUrl}. Switch servers and continue?`,
  },

  terminalEmbedded: {
    dockMenuA11y: "ã¿ã¼ããã«ãããã¯",
    settings: {
      locationTitle: "åãè¾¼ã¿ã¿ã¼ããã«ã®å ´æ",
    },
    quickKeys: {
      esc: "ESC",
      tab: "TAB",
      ctrlC: "Ctrl + C",
      ctrlD: "Ctrl + D",
      enter: "æ¹è¡",
    },
    location: {
      sidebar: "ãµã¤ããã¼",
      details: "è©³ç´°ããã«",
      bottom: "ä¸é¨ããã«",
    },
    errors: {
      missingMachineTarget: "ãã®ã»ãã·ã§ã³ã«ã¯ãã·ã³ã¿ã¼ã²ãããããã¾ããã",
      rpcTargetUnavailable: "ãã®ãã·ã³ã§ã¯ Machine RPC ãå©ç¨ã§ãã¾ããã",
      machineUnreachable: "ãã·ã³ã«å°éã§ãã¾ããã",
      disabled: "ãã¼ã¢ã³è¨­å®ã§ã¿ã¼ããã«æ©è½ãç¡å¹ã«ãªã£ã¦ãã¾ããæå¹ã«ãã¦ãã¼ã¢ã³ãåèµ·åãã¦ãã ããã",
      notFound: "ã¿ã¼ããã«ã»ãã·ã§ã³ãè¦ã¤ããã¾ãããåèµ·åãã¦ã¿ã¦ãã ããã",
      cwdDenied: "ãã¼ã¢ã³ã«ã¯ãã®ä½æ¥­ãã£ã¬ã¯ããªãä½¿ç¨ããæ¨©éãããã¾ããã",
      spawnFailed: "ã¿ã¼ããã«ãã­ã»ã¹ã®èµ·åã«å¤±æãã¾ããã",
      invalidRequest: "ç¡å¹ãªã¿ã¼ããã«ãªã¯ã¨ã¹ãã§ãã",
      busy: "ã¿ã¼ããã«ãä½¿ç¨ä¸­ã§ããããä¸åº¦ãè©¦ããã ããã",
    },
  },

  modals: {
    // Used across connect flows and settings
    authenticateTerminal: "ã¿ã¼ããã«ãèªè¨¼",
    pasteUrlFromTerminal: "ã¿ã¼ããã«ããèªè¨¼URLãè²¼ãä»ãã¦ãã ãã",
    deviceLinkedSuccessfully: "ããã¤ã¹ãæ­£å¸¸ã«ãªã³ã¯ããã¾ãã",
    terminalConnectedSuccessfully: "ã¿ã¼ããã«ãæ­£å¸¸ã«æ¥ç¶ããã¾ãã",
    terminalAlreadyConnected: "æ¥ç¶ã¯æ¢ã«ä½¿ç¨ããã¦ãã¾ã",
    terminalConnectionAlreadyUsedDescription: "ãã®æ¥ç¶ãªã³ã¯ã¯æ¢ã«å¥ã®ããã¤ã¹ã§ä½¿ç¨ããã¦ãã¾ããè¤æ°ã®ããã¤ã¹ãåãã¿ã¼ããã«ã«æ¥ç¶ããã«ã¯ããã¹ã¦ã®ããã¤ã¹ã§ã­ã°ã¢ã¦ãããåãã¢ã«ã¦ã³ãã«ã­ã°ã¤ã³ãã¦ãã ããã",
    authRequestExpired: "æ¥ç¶ã®æå¹æéãåãã¦ãã¾ã",
    authRequestExpiredDescription: "ãã®æ¥ç¶ãªã³ã¯ã®æå¹æéãåãã¦ãã¾ããã¿ã¼ããã«ããæ°ãããªã³ã¯ãçæãã¦ãã ããã",
    pleaseSignInFirst: "Please sign in (or create an account) first.",
    invalidAuthUrl: "ç¡å¹ãªèªè¨¼URL",
    microphoneAccessRequiredTitle: "ãã¤ã¯ã¸ã®ã¢ã¯ã»ã¹ãå¿è¦ã§ã",
    microphoneAccessRequiredRequestPermission:
      "Happier ã¯é³å£°ãã£ããã®ããã«ãã¤ã¯ã¸ã®ã¢ã¯ã»ã¹ãå¿è¦ã§ããæ±ãããããè¨±å¯ãã¦ãã ããã",
    microphoneAccessRequiredEnableInSettings:
      "Happier ã¯é³å£°ãã£ããã®ããã«ãã¤ã¯ã¸ã®ã¢ã¯ã»ã¹ãå¿è¦ã§ããç«¯æ«ã®è¨­å®ã§ãã¤ã¯ã®ã¢ã¯ã»ã¹ãæå¹ã«ãã¦ãã ããã",
    microphoneAccessRequiredBrowserInstructions:
      "ãã©ã¦ã¶ã®è¨­å®ã§ãã¤ã¯ã¸ã®ã¢ã¯ã»ã¹ãè¨±å¯ãã¦ãã ãããã¢ãã¬ã¹ãã¼ã®éµã¢ã¤ã³ã³ãã¯ãªãã¯ãããã®ãµã¤ãã®ãã¤ã¯æ¨©éãæå¹ã«ããå¿è¦ãããå ´åãããã¾ãã",
    openSettings: "è¨­å®ãéã",
    developerMode: "éçºèã¢ã¼ã",
    developerModeEnabled: "éçºèã¢ã¼ããæå¹ã«ãªãã¾ãã",
    developerModeDisabled: "éçºèã¢ã¼ããç¡å¹ã«ãªãã¾ãã",
    disconnectGithub: "GitHubãåæ­",
    disconnectGithubConfirm:
      "åæ­ããã¨ãåé£æºããã¾ã§ãåéãã¨åéå±æãç¡å¹ã«ãªãã¾ãã",
    disconnectService: ({ service }: { service: string }) => `${service}ãåæ­`,
    disconnectServiceConfirm: ({ service }: { service: string }) =>
      `${service}ãã¢ã«ã¦ã³ãããåæ­ãã¦ãããããã§ããï¼`,
    disconnect: "åæ­",
    failedToConnectTerminal: "ã¿ã¼ããã«ã®æ¥ç¶ã«å¤±æãã¾ãã",
    cameraPermissionsRequiredToConnectTerminal:
      "ã¿ã¼ããã«ã®æ¥ç¶ã«ã¯ã«ã¡ã©ã®æ¨©éãå¿è¦ã§ã",
    failedToLinkDevice: "ããã¤ã¹ã®ãªã³ã¯ã«å¤±æãã¾ãã",
    deviceLinkRequestNotFound: "ãã®ãªã¬ã¼ã«ä¿çä¸­ã®ããã¤ã¹é£æºãªã¯ã¨ã¹ããè¦ã¤ããã¾ããã§ãããä¸¡æ¹ã®ããã¤ã¹ã§åããªã¬ã¼ãä½¿ç¨ãã¦ãããã¨ãç¢ºèªããæ°ããQRã³ã¼ããçæãã¦ãã ããã",
    cameraPermissionsRequiredToScanQr:
      "QRã³ã¼ãã®ã¹ã­ã£ã³ã«ã¯ã«ã¡ã©ã®æ¨©éãå¿è¦ã§ã",
    qrScannerUnavailable:
      "QRã¹ã­ã£ãã¼ãéãã¾ããã§ãããããä¸åº¦è©¦ãããURLãæåã§å¥åãã¦ãã ããã",
  },

  navigation: {
    // Navigation titles and screen headers
    connectTerminal: "ã¿ã¼ããã«ãæ¥ç¶",
    linkNewDevice: "æ°ããããã¤ã¹ããªã³ã¯",
    restoreWithSecretKey: "ã·ã¼ã¯ã¬ããã­ã¼ã§å¾©å",
    whatsNew: "æ°æ©è½",
    friends: "åé",
    automations: "èªåå",
    automation: "èªåå",
    newAutomation: "æ°ããèªåå",
    sourceControl: "ãã¼ã¸ã§ã³ç®¡ç",
    developerTools: "éçºèãã¼ã«",
    listComponentsDemo: "ãªã¹ãã³ã³ãã¼ãã³ããã¢",
    typography: "ã¿ã¤ãã°ã©ãã£",
    colors: "ã«ã©ã¼",
    toolViewsDemo: "ãã¼ã«ãã¥ã¼ã®ãã¢",
    maskedProgress: "ãã¹ã¯ä»ãé²æ",
    shimmerViewDemo: "ã·ãã¼è¡¨ç¤ºãã¢",
    multiTextInput: "ãã«ããã­ã¹ãå¥å",
    connectClaude: "Claude ã«æ¥ç¶",
    zenNewTask: "æ°ããã¿ã¹ã¯",
    zenTaskDetails: "ã¿ã¹ã¯è©³ç´°",
  },

  welcome: {
    // Main welcome screen for unauthenticated users
    title: "Codexã¨Claude Codeã®ã¢ãã¤ã«ã¯ã©ã¤ã¢ã³ã",
    subtitle:
      "ããã©ã«ãã§ã¨ã³ããã¼ã¨ã³ãæå·åãããä»ã®ããã¤ã¹ã§ãã¢ã«ã¦ã³ããå¾©åã§ãã¾ãã",
    createAccount: "ã¢ã«ã¦ã³ããä½æ",
    chooseEncryptionTitle: "æå·åãé¸æ",
    chooseEncryptionBody: "ãã®ãµã¼ãã¼ã¯æå·åããï¼ãªãã®ã¢ã«ã¦ã³ãã«å¯¾å¿ãã¦ãã¾ããã¢ã«ã¦ã³ããã¼ã¿ã®ä¿å­æ¹æ³ãé¸æãã¦ãã ããã",
    chooseEncryptionEncrypted: "ã¨ã³ããã¼ã¨ã³ãæå·åã§ç¶è¡",
    chooseEncryptionPlain: "æå·åãªãã§ç¶è¡",
    signUpWithProvider: ({ provider }: { provider: string }) =>
      `${provider}ã§ç¶è¡`,
    signInWithCertificate: "è¨¼ææ¸ã§ãµã¤ã³ã¤ã³",
    linkOrRestoreAccount: "ã¢ã«ã¦ã³ãããªã³ã¯ã¾ãã¯å¾©å",
    loginWithMobileApp: "ã¢ãã¤ã«ã¢ããªã§ã­ã°ã¤ã³",
    serverUnavailableTitle: "Relay ã«æ¥ç¶ã§ãã¾ãã",
    serverUnavailableBody: ({ serverUrl }: { serverUrl: string }) =>
      `${serverUrl} ã«æ¥ç¶ã§ãã¾ãããåè©¦è¡ããããå¥ã® Relay ãé¸ãã§ç¶è¡ãã¦ãã ããã`,
    serverIncompatibleTitle: "Relay ãæªå¯¾å¿ã§ã",
    serverIncompatibleBody: ({ serverUrl }: { serverUrl: string }) =>
      `${serverUrl} ã® Relay ããæ³å®å¤ã®å¿ç­ãè¿ããã¾ããããã® Relay ãæ´æ°ããããå¥ã® Relay ãé¸ãã§ç¶è¡ãã¦ãã ããã`,

    // Unified onboarding redesign â BrandPanel (left pane / mobile hero)
    brandTaglineLine1: "ã©ãããã§ãå§ããããã",
    brandTaglineLine2: "ã©ãã§ã§ãç¶ããããã",
    brandSubTagline: "ããããã³ã¼ãã£ã³ã°ã¨ã¼ã¸ã§ã³ãã®ããã®ã³ã³ãã­ã¼ã«ã«ã¼ã  â ãä½¿ãã®ãã¹ã¦ã®ããã¤ã¹ã§ã",
    brandTrustStrip: "ã¨ã³ããã¼ã¨ã³ãæå·å Â· ãªã¼ãã³ã½ã¼ã¹ Â· ã»ã«ããã¹ãå¯è½",
    providerMarkRowAccessibilityLabel: "å¯¾å¿ãã¦ãã AI ã³ã¼ãã£ã³ã°ã¨ã¼ã¸ã§ã³ã",

    // Unified onboarding redesign â welcome decision (right pane)
    welcomeQuestionTitle: "ããããã",
    welcomeQuestionSubtitle: "åãã¦ã§ãã?",
    welcomeQuestionBody: "Happier ã¯ AI ã³ã¼ãã£ã³ã°ã¨ã¼ã¸ã§ã³ãã®ã³ã³ãã­ã¼ã«ã«ã¼ã ã§ããã¡ã¼ã«ã¢ãã¬ã¹ã¯ä¸è¦ãã¢ã«ã¦ã³ãã¯ãã®ããã¤ã¹ã§çæãããç§å¯éµã§ãã",

    welcomePrimaryButton: "åãã¦ã§ãã â ã¯ããã¾ããã",
    welcomePrimarySubtitle: "ã¯ã³ã¿ããããã©ã¼ã ä¸è¦ãéµã¯ãã®ç«¯æ«ã«ä¿ç®¡ããã¾ãã",

    welcomeSecondaryButton: "ã­ã°ã¤ã³ â ãã§ã« Happier ãä½¿ã£ã¦ãã¾ã",
    welcomeSecondarySubtitle: "QRã³ã¼ããã¹ã­ã£ã³ããããã·ã¼ã¯ã¬ããã­ã¼ãå¥åãã¦ãã ãã",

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
    welcomeReturningTitle1: "ã¾ãä¼ãã¾ããã­ã",
    welcomeReturningTitle2: "ãä¼ãã§ãã¦å¬ããã§ãã",
    welcomeReturningTitle3: "æ¥ã¦ããã¦ãããã¨ãã",
    welcomeReturningTitle4: "ãããããªããã",
    welcomeReturningSubtitle1: "ç¶ãããå§ãã¾ãããã",
    welcomeReturningSubtitle2: "ãããå§ãã¾ãã?",
    welcomeReturningSubtitle3: "ä»æ¥ã¯ä½ãä½ãã¾ããã?",

    // Returning-user buttons. For returning users we invert the visual
    // hierarchy: Login becomes the filled primary action (probability of
    // intent is high), Start fresh becomes the bordered secondary action.
    // "I already use Happier" is dropped from the login button title for
    // returning users because â they obviously do already use Happier.
    welcomeReturningLoginButton: "ã­ã°ã¤ã³ â ç¶ãããå§ãã¾ããã",
    welcomeReturningStartFreshButton: "æ°ããå§ãã â æ°ããã¢ã«ã¦ã³ããä½æ",
    welcomeReturningStartFreshSubtitle: "ãã®ç«¯æ«ã§æ°ããéµãçæãã¾ãã",

    // Welcome step footer links
    welcomeFooterRelay: "ã»ã«ããã¹ãã£ã³ã°?",
    welcomeFooterRelayAction: "èªåã® Relay ãä½¿ã",
    // Shown in place of welcomeFooterRelay when the active server is a
    // custom (non-Happier-Cloud) relay. The action below the label is the
    // relay's host (optionally with :port) followed by a small pencil
    // icon so the user can tap to edit. Long hostnames are truncated with
    // a tail-ellipsis to avoid colliding with the right-side Docs group.
    welcomeFooterRelayActiveLabel: "ä½¿ç¨ä¸­ã® Relay:",
    welcomeFooterRelayEditAccessibility: "Relay ãå¤æ´",
    welcomeFooterDocs: "ãã«ããå¿è¦ã§ãã?",
    welcomeFooterDocsAction: "ãã­ã¥ã¡ã³ã",
    welcomeFooterGithubLabel: "GitHub ãªãã¸ããª",
    welcomeFooterDiscordLabel: "Discord ã³ãã¥ããã£",

    // Mobile brand hero CTA
    brandHeroGetStarted: "ã¯ããã",
  },

      sessionGettingStarted: {

          title: {

              connectMachine: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ãã»ããã¢ãã',

              startDaemon: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ãåæ¥ç¶',

              createSession: 'ã»ãã·ã§ã³ãä½æ',

              selectSession: 'ã»ãã·ã§ã³ãé¸æ',

              loading: 'èª­ã¿è¾¼ã¿ä¸­â¦',

          },
        cliFollowUpTitle: 'ã¿ã¼ããã«ã§ã®ä»£æ¿æé ï¼ä»»æï¼',
        manualDisclosure: {
            show: 'æåã®ã¿ã¼ããã«æé ãè¡¨ç¤º',
            hide: 'æåã®ã¿ã¼ããã«æé ãéè¡¨ç¤º',
        },

          subtitle: {

              connectMachine: ({ targetLabel }: { targetLabel: string }) =>

                  `ãã¹ã¯ãããã®ã»ããã¢ãããã­ã¼ãä½¿ã£ã¦ããã®ã³ã³ãã¥ã¼ã¿ã¼ã ${targetLabel} ã«æ¥ç¶ãã¾ããã¿ã¼ããã«çµç±ãä½¿ãããå ´åã®ã¿ãæåæé ãéãã¦ãã ããã`,

              startDaemon: ({ targetLabel }: { targetLabel: string }) =>

                  `ãã¹ã¯ãããã®ã»ããã¢ãããã­ã¼ãä½¿ã£ã¦ã${targetLabel} ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ¥ç¶ãã¾ãããã§ã«ãã®ã³ã³ãã¥ã¼ã¿ã¼ã«ããå ´åã®ã¿ãæåæé ãéãã¦ãã ããã`,
              connectMachineElsewhere: ({ targetLabel }: { targetLabel: string }) => `${targetLabel} ã«æ¥ç¶ãããã³ã³ãã¥ã¼ã¿ã¼ã§ Happier ãéããããã®ã³ã³ãã¥ã¼ã¿ã¼ã§ä¸ã®ã¿ã¼ããã«æé ãå®è¡ãã¦ãã ããã`,
              startDaemonElsewhere: ({ targetLabel }: { targetLabel: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã§ Happier ãéãã¦ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã ${targetLabel} ã«åæ¥ç¶ãããããã®ã³ã³ãã¥ã¼ã¿ã¼ã§ä¸ã®ã¿ã¼ããã«æé ãå®è¡ãã¦ãã ããã`,

              createSession: '+ ãã¿ã³ãã¾ãã¯ã¿ã¼ããã«ããæ°ããã»ãã·ã§ã³ãéå§ãã¾ãã',

              selectSession: 'ãµã¤ããã¼ããã»ãã·ã§ã³ãé¸ã¶ã¨ããã«è¡¨ç¤ºããã¾ãã',

              loading: 'ãã·ã³ã¨ã»ãã·ã§ã³ãåå¾ãã¦ãã¾ãâ¦',

          },

          steps: {

              openSetup: {

                  title: 'ãã¹ã¯ãããã®ã»ããã¢ãããã­ã¼ãä½¿ã',

                  description: 'ãããæ¨å¥¨æé ã§ããRelay ãè¨­å®ããããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãã¤ã³ã¹ãã¼ã«ããæ®ãã®ã»ããã¢ãããã¢ããªåã§å®äºã§ãã¾ãã',

              },

              startDaemonOpenSetup: {

                  description: 'ã¿ã¼ããã«ã®ã³ãã³ãã«åãæ¿ããåã«ããã¹ã¯ãããã®ã»ããã¢ãããã­ã¼ã§ãã®ã³ã³ãã¥ã¼ã¿ã¼ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåæ¥ç¶ã¾ãã¯ä¿®å¾©ãã¾ãã',

              },

              installCli: {

                  title: 'CLI ãã¤ã³ã¹ãã¼ã«',

                  description: 'æ¥ç¶ããããã·ã³ã§ä¸åº¦ã ãå®è¡ãã¦ãã ããã',

                  copyLabel: 'ã¤ã³ã¹ãã¼ã«ã³ãã³ã',

              },

              serverSetup: {

                  title: 'ã¢ã¯ãã£ããª Relay ãè¨­å®',

                  description: 'æ¬¡ã®ã³ãã³ããæ­£ãã Relay ãå¯¾è±¡ã«ããããã®ä¸åº¦ããã®è¨­å®ã§ãã',

                  copyLabel: 'Relay è¨­å®',

              },

              authLogin: {

                  title: 'ãµã¤ã³ã¤ã³',

                  description: 'ã¿ã¼ããã«ãã¢ã«ã¦ã³ãã«æ¥ç¶ããããã® QR / ãªã³ã¯ãè¡¨ç¤ºãã¾ãã',

                  copyLabel: 'èªè¨¼ã­ã°ã¤ã³',

              },

              daemonInstall: {

                  title: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãã¤ã³ã¹ãã¼ã«ï¼æ¨å¥¨ï¼',

                  description: 'Happier ãããã¯ã°ã©ã¦ã³ãã§å¾æ©ããããªã¢ã¼ãèµ·åã§ããããã«ãã¾ãã',

                  copyLabel: 'ãã¼ã¢ã³ã®ã¤ã³ã¹ãã¼ã«',

              },

              startDaemonInstall: {

                  description: 'å¸¸é§ããã¦ã¼ã¶ã¼ãµã¼ãã¹ãã¤ã³ã¹ãã¼ã«ãã¦éå§ãã¾ãã',

              },

              daemonStart: {

                  title: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãä¸åº¦éå§',

                  description: 'ä»ããåããããã ããªããããä½¿ãã¾ãã',

                  copyLabel: 'ãã¼ã¢ã³ã®éå§',

              },

              createSession: {

                  title: 'ã»ãã·ã§ã³ãä½æ',

                  description: 'ã¢ããªã® + ãã¿ã³ããã¿ã¼ããã«ãããããã®ãããããå®è¡ãã¾ãã',

                  copyLabel: 'ã»ãã·ã§ã³ä½æ',

              },

              startSession: {

                  title: 'ã³ã³ãã¥ã¼ã¿ã¼ããã»ãã·ã§ã³ãéå§',

                  description: 'ã¾ãã¯ã¢ããªã® + ãã¿ã³ãä½¿ãã¾ãã',

                  copyLabel: 'ã»ãã·ã§ã³éå§',

              },

          },

      },


    setupSurface: {
        acquisitionResolvingReleaseStatus: "Happier ã³ãã³ãã©ã¤ã³ã®ãªãªã¼ã¹ãæ¢ãã¦ãã¾ãã",
        acquisitionDownloadingStatus: "Happier ã³ãã³ãã©ã¤ã³ããã¦ã³ã­ã¼ããã¦ãã¾ãã",
        acquisitionVerifyingStatus: "ãã¦ã³ã­ã¼ããããã¡ã¤ã«ãæ¤è¨¼ãã¦ãã¾ãã",
        acquisitionUnpackingStatus: "Happier ã³ãã³ãã©ã¤ã³ãå±éãã¦ãã¾ãã",
        acquisitionInstallingStatus: "Happier ã³ãã³ãã©ã¤ã³ãã¤ã³ã¹ãã¼ã«ãã¦ãã¾ãã",
        acquisitionFinalizingStatus: "ã³ãã³ãã©ã¤ã³ã®ã¤ã³ã¹ãã¼ã«ãä»ä¸ãã¦ãã¾ãã",
        acquisitionCheckingCliStatus: "Happier ã³ãã³ãã©ã¤ã³ãç¢ºèªãã¦ãã¾ãã",
        acquisitionCheckingDaemonStatus: "ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãç¢ºèªãã¦ãã¾ãã",
        acquisitionReleaseFailed: "Happier ã³ãã³ãã©ã¤ã³ã®ãªãªã¼ã¹ãè¦ã¤ããã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        acquisitionDownloadFailed: "ã³ãã³ãã©ã¤ã³ã®ãã¦ã³ã­ã¼ããå®äºãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        acquisitionVerificationFailed: "ãã¦ã³ã­ã¼ããããã¡ã¤ã«ãæ¤è¨¼ã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        acquisitionInstallFailed: "ã³ãã³ãã©ã¤ã³ã®ã¤ã³ã¹ãã¼ã«ãå®äºãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
        acquisitionDownloadBytes: ({ received }: { received: string }) => `${received} ãã¦ã³ã­ã¼ãæ¸ã¿`,
        acquisitionDownloadBytesTotal: ({ received, total }: { received: string; total: string }) => `${total} ä¸­ ${received} ãã¦ã³ã­ã¼ãæ¸ã¿`,
    checkingTitle: 'ãã®ã³ã³ãã¥ã¼ã¿ãç¢ºèªãã¦ãã¾ã',
    checkingStatus: ({ relay }: { relay: string }) => `${relay} ç¨ã«ãã®ã³ã³ãã¥ã¼ã¿ã«ä½ãæã£ã¦ããããç¢ºèªãã¦ãã¾ãã`,
    workingTitle: 'ãã®ã³ã³ãã¥ã¼ã¿ãã»ããã¢ãããã¦ãã¾ã',
    movingTitle: ({ relay }: { relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã ${relay} ã«ç§»åãã¦ãã¾ã`,
    stagePrepareStatus: 'ãã®ã³ã³ãã¥ã¼ã¿ã§ Happier ã®ã³ãã³ãã©ã¤ã³ãæºåãã¦ãã¾ãã',
    stageConnectStatus: ({ relay }: { relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã ${relay} ã«æ¥ç¶ãã¦ãã¾ããæä½ã¯ä¸è¦ã§ãã`,
    stageConnectStatusAs: ({ relay, account }: { relay: string; account: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã ${account} ã¨ãã¦ ${relay} ã«æ¥ç¶ãã¦ãã¾ããæä½ã¯å¿è¦ããã¾ããã`,
    stageServiceStatus: 'ã»ãã·ã§ã³ã«å°éãç¶ããããã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãã¤ã³ã¹ãã¼ã«ãã¦ãã¾ãã',
    stageServiceStartStatus: 'ã»ãã·ã§ã³ã«å°éãç¶ããããã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãèµ·åãã¦ãã¾ãã',
    stageServiceRestartStatus: 'æ°ããè¨­å®ã§ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåèµ·åãã¦ãã¾ãã',
    stageVerifyStatus: ({ relay }: { relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã ${relay} ã§å¿ç­ãããç¢ºèªãã¦ãã¾ãã`,
    blockedTitle: 'ã»ããã¢ãããåæ­¢ãã¾ãã',
    blockedStatusFallback: 'ã»ããã¢ãããå®äºã§ãã¾ããã§ãããã¢ã«ã¦ã³ãã¨ã»ãã·ã§ã³ã¯ãã®ã¾ã¾ã§ãã',
    blockedServiceConflictStatus: 'ãã®ã³ã³ãã¥ã¼ã¿ã®å¥ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåã«è§£æ±ºããå¿è¦ãããã¾ãããã®ãµã¼ãã¹ã¯ãã®ã¾ã¾ã§ããè©³ç´°ãéãã¨ã©ããç¢ºèªã§ãã¾ãã',
    blockedServiceManagerUnavailableStatus: 'ãã®ã³ã³ãã¥ã¼ã¿ã§ã¯Happierã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãè¨­å®ã§ãã¾ãããè©³ç´°ãéãã¦å¯¾å¦æ¹æ³ãç¢ºèªããããä»ã®ãã·ã³ã§ä½æ¥­ãç¶ãã¦ãã ããã',
    blockedConsentDeclinedStatus: 'ã»ããã¢ãããåæ­¢ãã¾ããããã§ã«ãã£ãããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯ãã®ã¾ã¾ã§ãã',
    blockedAccountKeptStatus: 'ã»ããã¢ãããåæ­¢ãã¾ããããã®ã³ã³ãã¥ã¼ã¿ã¯ããµã¤ã³ã¤ã³ãã¦ããã¢ã«ã¦ã³ãã«æ¥ç¶ãããã¾ã¾ã§ãã',
    blockedAccountChangedStatus: 'ã»ããã¢ããä¸­ã«ãã®ã³ã³ãã¥ã¼ã¿ãå¥ã®ã¢ã«ã¦ã³ãã«ãµã¤ã³ã¤ã³ããããããã¢ãªã³ã°ã®åã«ã»ããã¢ãããåæ­¢ãã¾ãããããä¸åº¦ãè©¦ããã ããã',
    blockedPairingDeclinedStatus: 'ãã®ã³ã³ãã¥ã¼ã¿ã¯æ¥ç¶ãæ¿èªããã¾ããã§ãããã¢ã«ã¦ã³ãã¨ã»ãã·ã§ã³ã¯ãã®ã¾ã¾ã§ãã',
    blockedPairingIncompleteStatus: 'ãã®ã³ã³ãã¥ã¼ã¿ã®æ¥ç¶ãå®äºãã¾ããã§ããã',
    blockedCliOutdatedStatus: 'ãã®ã³ã³ãã¥ã¼ã¿ã® Happier ã³ãã³ãã©ã¤ã³ã¯ã»ããã¢ããã«å¿è¦ãªãã¼ã¸ã§ã³ããå¤ãã§ããHappier ãæ´æ°ãã¦ããããä¸åº¦ãè©¦ããã ããã',
    blockedCliChannelOutdatedStatus: ({ channel }: { channel: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¯ ${channel} ã® CLI ãä½¿ã£ã¦ãã¾ããããã®ã¢ããªã«å¿è¦ãªãã¼ã¸ã§ã³ããå¤ãã§ãã`,
    blockedCliChannelOutdatedVersionStatus: ({ channel, version }: { channel: string; version: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¯ ${channel} ã® CLI ãä½¿ã£ã¦ãã¾ããææ°ãã¼ã¸ã§ã³ã® ${version} ã¯ããã®ã¢ããªã«å¿è¦ãªãã¼ã¸ã§ã³ããå¤ãã§ãã`,
    blockedCliUnresponsiveStatus: 'Happier ã®ã³ãã³ãã©ã¤ã³ãå¿ç­ããªããªãã¾ããã',
        blockedCliUnavailableStatus: "ãã®ã³ã³ãã¥ã¼ã¿ã¼ã§ Happier ã³ãã³ãã©ã¤ã³ãèµ·åã§ãã¾ããã§ããã",
    blockedCliFailedStatus: 'ãã®ã³ã³ãã¥ã¼ã¿ã®ã»ããã¢ãããæå¾ã¾ã§èª­ã¿åãã¾ããã§ããã',
    blockedStepStatus: ({ step }: { step: string }) => `å®äºã§ãã¾ããã§ããï¼${step}`,
    unreachableStatus: ({ relay }: { relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¯ã¾ã  ${relay} ã§å¿ç­ãã¦ãã¾ããã`,
    notConvergedStatus: ({ relay }: { relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯ ${relay} åãã®èµ·åãã¾ã å®äºãã¦ãã¾ããã`,
    canceledTitle: 'ã»ããã¢ãããã­ã£ã³ã»ã«ãã¾ãã',
    canceledStatus: 'ä¸­éåç«¯ãªç¶æã¯æ®ã£ã¦ãã¾ãããããä¸åº¦å®è¡ããã°ããããç¶ãã¾ãã',
    stepOfTotal: ({ step, total }: { step: number; total: number }) => `ã¹ããã ${step}/${total}`,
    hideDetails: 'è©³ç´°ãé ã',
    consentTitle: 'ãã®ã³ã³ãã¥ã¼ã¿ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãç½®ãæãã¾ããï¼',
    consentBodyFallback: 'ãã®ã³ã³ãã¥ã¼ã¿ã«ã¯ããã®ã¢ããªãç®¡çãã¦ããªã Happier ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ããã§ã«ããã¾ãã',
    consentServicesList: ({ services }: { services: string }) => `å¯¾è±¡ã®ãµã¼ãã¹: ${services}`,
    consentConfirm: 'ç½®ãæãã',
    consentKeep: 'æ¢å­ã®ãµã¼ãã¹ãæ®ã',
    relayMoveTitle: 'ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ããã® Relay ã«ç§»åãã¾ããï¼',
    relayMoveBody: ({ relay }: { relay: string }) => `\u3053\u306e\u30b3\u30f3\u30d4\u30e5\u30fc\u30bf\u30fc\u306e\u30d0\u30c3\u30af\u30b0\u30e9\u30a6\u30f3\u30c9\u30b5\u30fc\u30d3\u30b9\u306f\u5225\u306e Relay \u3067\u5b9f\u884c\u4e2d\u3067\u3059\u3002${relay} \u306b\u79fb\u52d5\u3057\u307e\u3059\u304b\uff1f`,
    relayMoveConfirm: 'ç§»ã',
    relayMoveKeep: 'ãã®ã¾ã¾ã«ãã',
    relayMoveAlways: 'å¸¸ã«ç§»åãã',
    relayConnectToo: ({ relay }: { relay: string }) => `${relay} ã«ãæ¥ç¶`,
    relayMoveBodyFromTo: ({ from, to }: { from: string; to: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯ ${from} ã«æ¥ç¶ããã¦ãã¾ãã${to} ã«ç§»åãã¾ããï¼ ${from} ã§ã¯å¿ç­ããªããªãã¾ãã`,
    accountMoveTitle: ({ account }: { account: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã ${account} ã«åãæ¿ãã¾ããï¼`,
    accountMoveBody: ({ from, to, relay }: { from: string; to: string; relay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ ${relay} ã« ${from} ã¨ãã¦ãµã¤ã³ã¤ã³ãã¦ãã¾ãã${to} ã«åãæ¿ããã¨ã${from} ããã¯ãã®ã³ã³ãã¥ã¼ã¿ã¼ã«æ¥ç¶ã§ããªããªãã¾ãã`,
    accountMoveBodyAcrossRelays: ({ from, fromRelay, to, toRelay }: { from: string; fromRelay: string; to: string; toRelay: string }) => `ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ ${fromRelay} ã« ${from} ã¨ãã¦ãµã¤ã³ã¤ã³ãã¦ãã¾ãã${toRelay} ã® ${to} ã«åãæ¿ããã¨ã${from} ããã¯ãã®ã³ã³ãã¥ã¼ã¿ã¼ã«æ¥ç¶ã§ããªããªãã¾ãã`,
    accountMoveConfirm: 'åãæ¿ãã',
    consentTakeoverTitle: 'ããã®ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã Happier ã«ä»»ãã¾ããï¼',
    consentTakeoverConfirm: 'å¼ãç¶ã',
    continueWithoutAction: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ãªãã§ç¶ãã',
    updateCliAction: 'ã¢ãããã¼ã',
    cliChoiceTitle: ({ version }: { version: string }) => `Happier CLI ${version} ã¯ãã§ã«ã¤ã³ã¹ãã¼ã«ããã¦ãã¾ã`,
    cliChoiceTitleUnknownVersion: 'Happier CLI ã¯ãã§ã«ã¤ã³ã¹ãã¼ã«ããã¦ãã¾ã',
    cliChoiceBody: ({ path }: { path: string }) => `å ´æã¯ ${path} ã§ããHappier ãç¬èªã®ã³ãã¼ãã¤ã³ã¹ãã¼ã«ãã¦ææ°ã«ä¿ã¡ãPATH ã®åé ­ã«ç½®ããã¨ãã§ãã¾ããããã®ã¾ã¾ä½¿ãç¶ãããã¨ãã§ãã¾ãã`,
    cliChoiceBodyOutdated: ({ path }: { path: string }) => `å ´æã¯ ${path} ã§ãããã»ããã¢ããã«ã¯å¤ããã¾ããHappier ãææ°ã®ã³ãã¼ãã¤ã³ã¹ãã¼ã«ãã¦ PATH ã®åé ­ã«ç½®ããã¨ãã§ãã¾ãããä»ã®ãã®ãæ®ãã¦ãèªèº«ã§æ´æ°ãããã¨ãã§ãã¾ãã`,
    cliChoiceTitleMissing: 'ãä½¿ãã® Happier CLI ã¯ã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã',
    cliChoiceBodyMissing: ({ path }: { path: string }) => `${path} ã«ãããã®ãä½¿ãç¶ããããé¸æãã¦ãã¾ããããè¦ã¤ããã¾ãããHappier ãç¬èªã®ã³ãã¼ãã¤ã³ã¹ãã¼ã«ãã¦ææ°ã«ä¿ã¤ãã¨ãããèªèº«ã§åã¤ã³ã¹ãã¼ã«ãã¦ä½¿ãç¶ãããã¨ãã§ãã¾ãã`,
    cliChoiceBodyKeepBlocked: ({ path, link }: { path: string; link: string }) => `å ´æã¯ ${path} ã§ãããæ°ããã¿ã¼ããã«ã§ã¯ Happier ãè¿½å ãã¦ããªã ${link} ãéãã¦ Happier ã® CLI ãåã«å®è¡ããã¾ããHappier ã«ç®¡çãä»»ãããã${link} ãåé¤ãã¦ããã»ããã¢ãããããç´ãã¨èªåã®ãã®ãä½¿ãã¾ãã`,
    cliChoiceNotNow: 'ä»ã¯ããªã',
    cliChoiceManage: 'Happier ã«ç®¡çãä»»ãã',
    cliChoiceKeep: 'èªåã®ãã®ãä½¿ã',
    blockedCliChoiceStatus: 'ä½ãå¤æ´ããã«ã»ããã¢ãããåæ­¢ãã¾ãããç¶ããã«ã¯ãã³ãã³ãã©ã¤ã³ãèª°ãç®¡çãããé¸ãã§ãã ããã',
    blockedCliOwnOutdatedStatus: ({ command }: { command: string }) => `ãä½¿ãã®ã³ãã³ãã©ã¤ã³ã¯ã»ããã¢ããã«ã¯å¤ããã¾ãã${command} ã§æ´æ°ãã¦ãã ãã`,
    blockedCliOwnOutdatedUnknownStatus: 'ãä½¿ãã®ã³ãã³ãã©ã¤ã³ã¯ã»ããã¢ããã«ã¯å¤ããã¾ããã¤ã³ã¹ãã¼ã«ããæ¹æ³ã§æ´æ°ãã¦ãã ããã',
    blockedCliOwnMissingStatus: 'ä½¿ãç¶ããããé¸ãã ã³ãã³ãã©ã¤ã³ãè¦ã¤ããã¾ãããåã¤ã³ã¹ãã¼ã«ããããHappier ã«ç®¡çãä»»ãã¦ãã ããã',
    cliTrustTitle: 'ãã®ã³ãã³ãã©ã¤ã³ãæ¿èªãã¾ããï¼',
    cliTrustBody: ({ command }: { command: string }) => `${command} ã®ã³ãã³ãã©ã¤ã³ã¯ Happier ãã¤ã³ã¹ãã¼ã«ãããã®ã§ã¯ããã¾ãããæ¿èªããã¨ããã®ã¢ã«ã¦ã³ãã®ã»ãã·ã§ã³ãèª­ã¿æ¸ãã§ããããã«ãªãã¾ããèªåã§éç½®ãããã®ã ããæ¿èªãã¦ãã ããã`,
    cliTrustBodyUnknownCommand: 'ãã®ã³ãã³ãã©ã¤ã³ã¯ Happier ãã¤ã³ã¹ãã¼ã«ãããã®ã§ã¯ããã¾ãããæ¿èªããã¨ããã®ã¢ã«ã¦ã³ãã®ã»ãã·ã§ã³ãèª­ã¿æ¸ãã§ããããã«ãªãã¾ããèªåã§éç½®ãããã®ã ããæ¿èªãã¦ãã ããã',
    cliTrustApprove: 'æ¿èª',
  },

  setupOnboarding: {
          screenTitle: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ãã»ããã¢ãã',
          webDesktopOnlyTitle: 'ãã¹ã¯ãããã¢ããªãå¿è¦ã§ã',
          webDesktopOnlyBody: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ãã»ããã¢ããããã«ã¯ãã¹ã¯ãããã¢ããªãéãã¦ãã ãããWebã¢ããªã¯ç¶æãè¡¨ç¤ºã§ãã¾ãããããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã®ã¤ã³ã¹ãã¼ã«ãè¨­å®ã¯ã§ãã¾ããã',
          preAuthTitle: 'ãµã¤ã³ã¤ã³åã« Relay ãé¸æ',
          preAuthBody: 'ã¢ã«ã¦ã³ããä½æã»å¾©åã»ãµã¤ã³ã¤ã³ããåã«ããã®ã³ã³ãã¥ã¼ã¿ã¼ã§ä½¿ã Relay ãé¸ãã§ãã ããã',
          preAuthContinueHint: 'ç¶è¡ããã¨ãé¸æãã Relay ã§ãµã¤ã³ã¤ã³ããç»é¢ã«æ»ãããã®å¾ãã®ç»é¢ã«æ»ã£ã¦ã»ããã¢ãããå®äºãã¾ãã',
    currentRelayTitle: 'é¸æä¸­ã® Relay',
    currentRelayDescription: ({ relayUrl }: { relayUrl: string }) => `é¸æä¸­ã® Relay: ${relayUrl}`,
    savedRelaysTitle: 'ä¿å­æ¸ã¿ã® Relay',
    customRelayUrlLabel: 'Relay ã® URL',
    relayNameLabel: 'Relay å',
    addAndUseRelay: 'Relay ãè¿½å ',
    changeRelayAction: 'å¥ã® Relay URL ãä½¿ã',
          continueToAuth: 'é¸æãã Relay ã§ç¶è¡',
          continueWithLocalRelayAction: 'ãã®ã­ã¼ã«ã« Relay ã§ç¶è¡',
    postAuthTitle: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã®è¨­å®ãå®äº',
    postAuthBody: 'ãµã¤ã³ã¤ã³ãã¾ãããã­ã¼ã«ã«ã®ã»ããã¢ãããã­ã¼ãç¶ãã¦ããã®ã³ã³ãã¥ã¼ã¿ã¼ãé¸æãã Relay ã§ä½¿ããããã«ãã¾ãã',
    controlPanelTitle: 'æºåç¶æ³ã®æ¦è¦',
    activeRelaySummaryTitle: 'ã¢ã¯ãã£ããª Relay',
    resumeIntentTitle: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã§ã»ããã¢ãããç¶ãã',
          resumeIntentBody: 'ãµã¤ã³ã¤ã³ã¾ãã¯ã¢ã«ã¦ã³ãä½æãè¡ã£ã¦ããã®ã³ã³ãã¥ã¼ã¿ã¼ã®ã»ããã¢ãããé¸æãã Relay åãã«ç¶ãã¾ãã',
          openSetupAction: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ãã»ããã¢ãã',
      },

  review: {
    // Used by utils/requestReview.ts
    enjoyingApp: "ã¢ããªãæ°ã«å¥ã£ã¦ããã ãã¾ãããï¼",
    feedbackPrompt: "ãæè¦ããèãããã ããï¼",
    yesILoveIt: "ã¯ããæ°ã«å¥ãã¾ããï¼",
    notReally: "ãã¾ã...",
  },

	  items: {
	    // Used by Item component for copy toast
	    copiedToClipboard: ({ label }: { label: string }) =>
	      `${label}ãã¯ãªãããã¼ãã«ã³ãã¼ããã¾ãã`,
	    failedToCopyToClipboard: "ã¯ãªãããã¼ãã¸ã®ã³ãã¼ã«å¤±æãã¾ãã",
	  },

    machine: {
    launchNewSessionInDirectory: "ãã£ã¬ã¯ããªã§æ°ããã»ãã·ã§ã³ãèµ·å",
    offlineUnableToSpawn: "ãã·ã³ããªãã©ã¤ã³ã®ããã©ã³ãã£ã¼ã¯ç¡å¹ã§ã",
    offlineHelp:
      "â¢ ã³ã³ãã¥ã¼ã¿ã¼ããªã³ã©ã¤ã³ã§ãããã¨ãç¢ºèªãã¦ãã ãã\nâ¢ `happier daemon status`ãå®è¡ãã¦è¨ºæ­ãã¦ãã ãã\nâ¢ ææ°ã®CLIãã¼ã¸ã§ã³ãä½¿ç¨ãã¦ãã¾ããï¼`happier self update`ãå®è¡ãã¦ãã ãã",
    customPathPlaceholder: "ã«ã¹ã¿ã ãã¹ãå¥å",
    tools: {
      title: "ãã¼ã«",
      installablesTitle: "ã¤ã³ã¹ãã¼ã«å¯è½",
      installablesSubtitle:
        "ãã®ãã·ã³ã®ã¤ã³ã¹ãã¼ã«å¯è½ãªãã¼ã«ãç®¡çãã¾ãã",
    },
    installables: {
      screenTitle: "ã¤ã³ã¹ãã¼ã«å¯è½",
      aboutGroupTitle: "æ¦è¦",
      aboutSubtitle:
        "ãã®ãã·ã³ã§ãHappier ãã¤ã³ã¹ãã¼ã«ãææ°ç¶æã«ä¿ã¦ããã¼ã«ãç®¡çãã¾ãã",
      experimentalGroupTitle: ({ title }: { title: string }) =>
        `${title}ï¼å®é¨çï¼`,
      autoInstallTitle: "å¿è¦æã«èªåã¤ã³ã¹ãã¼ã«",
      autoInstallSubtitle:
        "é¸æããããã¯ã¨ã³ãã§å¿è¦ã«ãªã£ãã¨ãã«ããã¯ã°ã©ã¦ã³ãã§ã¤ã³ã¹ãã¼ã«ãã¾ãï¼ãã¹ãã¨ãã©ã¼ãï¼ã",
      autoUpdateTitle: "èªåæ´æ°",
      autoUpdatePromptTitle: "èªåæ´æ°",
      autoUpdatePromptBody:
        "ãã®ã¤ã³ã¹ãã¼ã«å¯è½é ç®ã®æ´æ°ãã©ã®ããã«æ±ããé¸æãã¦ãã ããã",
      autoUpdateModes: {
        off: "ãªã",
        notify: "éç¥",
        auto: "èªå",
      },
    },
    daemon: "ãã¼ã¢ã³",
    status: "ã¹ãã¼ã¿ã¹",
    daemonStatus: {
      unknown: "ä¸æ",
      stopped: "åæ­¢",
      likelyAlive: "ããããç¨¼åä¸­",
    },
    thisComputer: {
        notSetUp: 'ãã®ã³ã³ãã¥ã¼ã¿ã¼ã¯ã¾ã ã»ããã¢ããããã¦ãã¾ããã',
        connectedAs: ({ relay, account }: { relay: string; account: string }) => `${relay} ã« ${account} ã¨ãã¦æ¥ç¶æ¸ã¿ã`,
        cliTitle: 'ã³ãã³ãã©ã¤ã³',
        cliManaged: ({ version }: { version: string }) => `Happier ${version}ï¼ãã®ã¢ããªãã¤ã³ã¹ãã¼ã«ï¼`,
        cliManagedOnChannel: ({ channel, version }: { channel: string; version: string }) => `${channel} CLI ${version}ï¼ãã®ã¢ããªãã¤ã³ã¹ãã¼ã«ï¼`,
        cliChoiceManaged: 'Happier ãç®¡ç',
        cliChoiceOwn: ({ path }: { path: string }) => `èªåã®ãã® â ${path}`,
        cliChoiceChange: 'ã³ãã³ãã©ã¤ã³ã®ç®¡çèãå¤æ´',
        cliOldCopyTitle: 'å¤ãã³ãã³ãã©ã¤ã³',
        cliOldCopyRemove: ({ path, command }: { path: string; command: string }) => `${path} ã«ã¾ã ã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã${command} ã§åé¤ã§ãã¾ã`,
        cliOldCopyPath: ({ path }: { path: string }) => `${path} ã«ã¾ã ã¤ã³ã¹ãã¼ã«ããã¦ãã¾ãã`,
        cliChannelStable: 'å®å®ç',
        cliChannelPreview: 'ãã¬ãã¥ã¼ç',
        cliChannelDev: 'éçºç',
        cliManagedUnknownVersion: 'ãã®ã¢ããªãã¤ã³ã¹ãã¼ã«',
        cliFromPath: ({ version, path }: { version: string; path: string }) => `${version}ï¼${path}ï¼`,
        updateCliTitle: 'ã³ãã³ãã©ã¤ã³ãã¢ãããã¼ã',
        updateCliAvailable: ({ version }: { version: string }) => `Happier ${version} ãå©ç¨ã§ãã¾ãã`,
        updateCliKept: ({ version, command }: { version: string; command: string }) => `Happier ${version} ãå©ç¨ã§ãã¾ãã${command} ã§æ´æ°ã§ãã¾ã`,
        relayAccount: ({ account }: { account: string }) => `${account} ã¨ãã¦ãµã¤ã³ã¤ã³ä¸­`,
        updatingCli: 'ã³ãã³ãã©ã¤ã³ãã¢ãããã¼ãä¸­',
        cliNotManaged: 'ãã®ã³ãã³ãã©ã¤ã³ã¯ Happier ãã¤ã³ã¹ãã¼ã«ãããã®ã§ã¯ãªããããç½®ãæãã¾ããã',
        cliUpdateFailed: 'ã¢ãããã¼ããå®äºãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã',
        cliUpdateRestartNotConverged: 'ã³ãã³ãã©ã¤ã³ã¯æ´æ°ããã¾ããããããã¯ã°ã©ã¦ã³ããµã¼ãã¹ã¯ã¾ã ä»¥åã®ãã¼ã¸ã§ã³ã§åä½ãã¦ãã¾ããããä¸åº¦ãè©¦ããã ããã',
    },
    cliPath: {
      title: "ã¿ã¼ããã«",
      footer: "Happier Desktop ãå¤æ´ããã®ã¯èªèº«ãä½æãã PATH ã¨ã³ããªã ãã§ãã·ã§ã«ã®ã¤ã³ã¹ãã¼ã©ã¼ã«ããè¨­å®ã¯ä¿æããã¾ãã",
      cleanupTitle: "Desktop ã®ã³ã³ãã¼ãã³ããåé¤",
      cleanupSubtitle: "Desktop ææã®ã³ãã³ãã©ã¤ã³ã¨ããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåé¤ãã¦çµäºãã¾ãã",
      cleanupConfirmTitle: "Desktop ã®ã³ã³ãã¼ãã³ããåé¤ãã¦çµäºãã¾ããï¼",
      cleanupConfirmBody: "ä»ã® Desktop ã¢ããªãå¿è¦ã¨ãã¦ããªãå ´åã«ãDesktop ææã®ã³ãã³ãã©ã¤ã³ãã¡ã¤ã«ãPATH ã¨ã³ããªãããã¯ã°ã©ã¦ã³ããµã¼ãã¹ãåé¤ãã¾ããå±æã³ã³ãã¼ãã³ããã¦ã¼ã¶ã¼ãã¤ã³ã¹ãã¼ã«ããã³ã³ãã¼ãã³ããã»ãã·ã§ã³å±¥æ­´ãã¢ã«ã¦ã³ããã¼ã¿ã¯ä¿æããã¾ããåé¤ãããµã¼ãã¹ã¯åæ­¢ãããããå®è¡ä¸­ã®ã»ãã·ã§ã³ããªã¢ã¼ãã¢ã¯ã»ã¹ãä¸­æ­ãããå ´åãããã¾ãã\n\nåé¤å¾ã« Desktop ã¯çµäºãã¾ãããã®å¾ãOS ã®æ©è½ã§ã¢ããªãåé¤ãã¦ãã ãããmacOS ã¾ãã¯ãã¼ã¿ãã«ç Linux ã§ã¯ãã¢ããªã®ãã³ãã«ã¾ãã¯ãã¡ã¤ã«ãåé¤ãã¾ããDesktop ãåã³éãã¨ãã³ã³ãã¼ãã³ããåè¨­å®ãããå ´åãããã¾ãã",
      cleanupConfirmAction: "ã³ã³ãã¼ãã³ããåé¤ãã¦çµäº",
      cleanupBusy: "Desktop ã®ã³ã³ãã¼ãã³ããåé¤ä¸­â¦",
      cleanupFailed: "åé¤ãå®äºãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
      cleanupQuitFailed: "åé¤ã¯å®äºãã¾ããããDesktop ãçµäºã§ãã¾ããã§ãããã¢ããªãåé¤ããåã«çµäºãã¦ãã ããã",
      addTitle: "happier ã PATH ã«è¿½å ",
      addSubtitle: "æ°ããã¿ã¼ããã«ã§ happier ã³ãã³ããä½¿ããããã«ãã¾ãã",
      removeTitle: "happier ã PATH ããåé¤",
      removeSubtitle: "Happier Desktop ãè¿½å ãã PATH ã¨ã³ããªã®ã¿ãåé¤ãã¾ãã",
      added: "è¿½å ãã¾ãããhappier ãä½¿ãã«ã¯æ°ããã¿ã¼ããã«ãéãã¦ãã ããã",
      alreadyPresent: "happier ã¯ãã§ã« PATH ã«å«ã¾ãã¦ãã¾ãã",
      existingCommand: ({ path }: { path: string }) => `å¥ã® happierï¼${path}ï¼ããã§ã«ã¿ã¼ããã«ã§ä½¿ããã¦ãããããä½ãè¿½å ãã¾ããã§ããã`,
      removed: "Happier Desktop ãè¿½å ãã PATH ã¨ã³ããªãåé¤ãã¾ããã",
      nothingToRemove: "Happier Desktop ã¯ PATH ã¨ã³ããªãè¿½å ãã¦ãã¾ããã",
    },
    stopDaemon: "ãã¼ã¢ã³ãåæ­¢",
    stopDaemonConfirmTitle: "ãã¼ã¢ã³ãåæ­¢ãã¾ããï¼",
    stopDaemonConfirmBody:
      "ãã®ãã·ã³ã§ã¯ãã¼ã¢ã³ãåèµ·åããã¾ã§æ°ããã»ãã·ã§ã³ãä½æã§ãã¾ãããç¾å¨ã®ã»ãã·ã§ã³ã¯ç¶ç¶ãã¾ãã",
    daemonStoppedTitle: "ãã¼ã¢ã³ãåæ­¢ãã¾ãã",
    stopDaemonFailed:
      "ãã¼ã¢ã³ãåæ­¢ã§ãã¾ããã§ãããå®è¡ããã¦ããªãå¯è½æ§ãããã¾ãã",
    renameTitle: "ãã·ã³åãå¤æ´",
    renameDescription:
      "ãã®ãã·ã³ã«ã«ã¹ã¿ã åãè¨­å®ãã¾ããç©ºæ¬ã®å ´åã¯ããã©ã«ãã®ãã¹ãåãä½¿ç¨ãã¾ãã",
      renamePlaceholder: "ãã·ã³åãå¥å",
      renamedSuccess: "ãã·ã³åãå¤æ´ãã¾ãã",
      renameFailed: "ãã·ã³åã®å¤æ´ã«å¤±æãã¾ãã",
        actions: {
          removeMachine: "ãã·ã³ãåé¤",
          removeMachineSubtitle:
            "ãã®ãã·ã³ã®æ¨©éãåãæ¶ããã¢ã«ã¦ã³ãããåé¤ãã¾ãã",
          removeMachineConfirmBody:
            "ãã®ãã·ã³ããã®ã¢ã¯ã»ã¹ï¼ã¢ã¯ã»ã¹ã­ã¼ããªã¼ãã¡ã¼ã·ã§ã³å²ãå½ã¦ãå«ãï¼ãåãæ¶ãã¾ããå¾ã§CLIããååº¦ãµã¤ã³ã¤ã³ãã¦åæ¥ç¶ã§ãã¾ãã",
          removeMachineAlreadyRemoved:
            "ãã®ãã·ã³ã¯ãã§ã«ã¢ã«ã¦ã³ãããåé¤ããã¦ãã¾ãã",
        },
      replacementRepair: {
        replaceWithMachine: "ç½®ãæãæ¸ã¿ã«ãã",
        replaceWithMachineSubtitle: ({ machine }: { machine: string }) =>
          `${machine} ããã®ãã·ã³ã®ç½®ãæãåã¨ãã¦ä½¿ç¨ãã¾ãã`,
        chooseReplacementSubtitle: "ãã®ãã·ã³ã®ç½®ãæãåãé¸æãã¾ãã",
        pickerTitle: "ç½®ãæãåãã·ã³ãé¸æ",
        pickerCandidatesTitle: "å¯¾è±¡ãã·ã³",
        confirmTitle: "ãã·ã³ãç½®ãæãæ¸ã¿ã«ãã¾ãã?",
        confirmBody: ({ machine }: { machine: string }) =>
          `ãã®ãã·ã³ã®ä»å¾ã®èµ·åã¨å¤ãã»ãã·ã§ã³ã¯ ${machine} ãä½¿ç¨ãã¾ãã`,
        confirmAction: "ç½®ãæãã",
        undo: "ç½®ãæããåãæ¶ã",
        undoSubtitle: ({ machine }: { machine: string }) =>
          `ãã®ãã·ã³ã¯ç¾å¨ ${machine} ã«ç½®ãæãããã¦ãã¾ãã`,
        undoConfirmTitle: "ãã·ã³ã®ç½®ãæããåãæ¶ãã¾ãã?",
        undoConfirmBody:
          "å©ç¨å¯è½ãªå ´åããã®ãã·ã³ã¯åã³èµ·ååã¨ãã¦è¡¨ç¤ºããã¾ãã",
        undoAction: "åãæ¶ã",
        error: "ãã·ã³ã®ç½®ãæããæ´æ°ã§ãã¾ããã§ããã",
      },
      lastKnownPid: "æå¾ã«ç¢ºèªãããPID",
      lastKnownHttpPort: "æå¾ã«ç¢ºèªãããHTTPãã¼ã",
      startedAt: "éå§æå»",
      cliVersion: "CLIãã¼ã¸ã§ã³",
    daemonStateVersion: "ãã¼ã¢ã³ç¶æãã¼ã¸ã§ã³",
    activeSessions: ({ count }: { count: number }) =>
      `ã¢ã¯ãã£ãã»ãã·ã§ã³ (${count})`,
    machineGroup: "ãã·ã³",
    host: "ãã¹ã",
    machineId: "ãã·ã³ID",
    username: "ã¦ã¼ã¶ã¼å",
    homeDirectory: "ãã¼ã ãã£ã¬ã¯ããª",
    platform: "ãã©ãããã©ã¼ã ",
    architecture: "ã¢ã¼ã­ãã¯ãã£",
    lastSeen: "æçµç¢ºèª",
    never: "ãªã",
    metadataVersion: "ã¡ã¿ãã¼ã¿ãã¼ã¸ã§ã³",
    detectedClis: "æ¤åºãããCLI",
    detectedCliDetected: "æ¤åºæ¸ã¿",
    detectedCliNotDetected: "æªæ¤åº",
    detectedCliUnknown: "ä¸æ",
    detectedCliNotSupported: "æªå¯¾å¿ï¼@happier-dev/cliãæ´æ°ãã¦ãã ããï¼",
    untitledSession: "ç¡é¡ã®ã»ãã·ã§ã³",
    back: "æ»ã",
    notFound: "ãã·ã³ãè¦ã¤ããã¾ãã",
    unknownMachine: "ä¸æãªãã·ã³",
    unknownPath: "ä¸æãªãã¹",
    previousSessionsTitle: "ä»¥åã®ã»ãã·ã§ã³ï¼ç´è¿5ä»¶ã¾ã§ï¼",
    tmux: {
      overrideTitle: "ã¢ã«ã¦ã³ãã®æ¢å®å¤ãä¸æ¸ã",
      overrideEnabledSubtitle: "ãã®ãã·ã³ã®æ°ããã»ãã·ã§ã³ã«ã¯ç¬èªã®ã¿ã¼ããã«ãã¹ããä½¿ãã¾ãã",
      overrideDisabledSubtitle: "æ°ããã»ãã·ã§ã³ã¯ã¢ã«ã¦ã³ãã®ã¿ã¼ããã«ãã¹ããç¶æ¿ãã¾ãã",
      notDetectedSubtitle: "ãã®ãã·ã³ã§ tmux ãæ¤åºããã¾ããã",
      notDetectedMessage:
        "ãã®ãã·ã³ã§ tmux ãæ¤åºããã¾ãããtmux ãã¤ã³ã¹ãã¼ã«ãã¦æ¤åºãæ´æ°ãã¦ãã ããã",
    },
    windows: {
      title: "Windows",
      remoteSessionConsoleTitle: "ãªã¢ã¼ãã»ãã·ã§ã³ã§ã³ã³ã½ã¼ã«ãè¡¨ç¤º",
      remoteSessionConsoleVisibleSubtitle:
        "ãªã¢ã¼ãã»ãã·ã§ã³ã¯ãã®ãã·ã³ã§è¡¨ç¤ºãããã³ã³ã½ã¼ã«ã¦ã£ã³ãã¦ã§éãã¾ãã",
      remoteSessionConsoleHiddenSubtitle:
        "ãªã¢ã¼ãã»ãã·ã§ã³ã¯ã¦ã£ã³ãã¦ã®éé/ç¹æ»ãé¿ããããéè¡¨ç¤ºã§éå§ãã¾ãã",
      remoteSessionConsoleUpdateFailed:
        "Windows ã»ãã·ã§ã³ã®ã³ã³ã½ã¼ã«è¨­å®ãæ´æ°ã§ãã¾ããã§ããã",
      remoteSessionModeTitle: "ãªã¢ã¼ãã»ãã·ã§ã³ã¢ã¼ã",
      remoteSessionModeOverrideTitle: "ã°ã­ã¼ãã«ãª Windows ã»ãã·ã§ã³ã¢ã¼ããä¸æ¸ã",
      remoteSessionModeOverrideEnabledSubtitle:
        "ãã®ãã·ã³ã¯ç¬èªã® Windows ãªã¢ã¼ãã»ãã·ã§ã³ã¢ã¼ããä½¿ç¨ãã¾ãã",
      remoteSessionModeOverrideDisabledSubtitle:
        "ãã®ãã·ã³ã¯ã°ã­ã¼ãã«ãª Windows ãªã¢ã¼ãã»ãã·ã§ã³ã¢ã¼ãã«å¾ãã¾ãã",
      windowsTerminalUnavailableSuffix: "ãã®ãã·ã³ã§ã¯ Windows Terminal ãæ¤åºããã¦ãã¾ããã",
    },
  },

  message: {
    provenanceFrom: ({ source }: { source: string }) => `${source} ãã`,
    provenanceSession: 'ã»ãã·ã§ã³',
    sessionReferenceUnavailable: "å©ç¨ã§ããªãã»ãã·ã§ã³",
    sessionReferenceOpen: ({ name }: { name: string }) => `ã»ãã·ã§ã³ ${name} ãéã`,
    switchedToMode: ({ mode }: { mode: string }) =>
      `${mode}ã¢ã¼ãã«åãæ¿ãã¾ãã`,
    discarded: "ç ´æ£æ¸ã¿",
    readAloudA11y: "èª­ã¿ä¸ã",
    stopReadAloudA11y: "èª­ã¿ä¸ããåæ­¢",
    readAloudFailed: "ãã®ã¡ãã»ã¼ã¸ãèª­ã¿ä¸ãããã¾ããã§ãããé³å£°è¨­å®ãç¢ºèªãã¦ãã ããã",
    recoveredHistory: "å¾©åãããå±¥æ­´",
    unknownEvent: "ä¸æãªã¤ãã³ã",
    contextCompactionStarted: "ã³ã³ãã­ã¹ããå§ç¸®ä¸­...",
    contextCompactionCompleted: "ã³ã³ãã­ã¹ããå§ç¸®ãã¾ãã",
    contextCompactionFailed: "ã³ã³ãã­ã¹ãã®å§ç¸®ã«å¤±æãã¾ãã",
    contextCompactionCancelled: "ã³ã³ãã­ã¹ãã®å§ç¸®ãã­ã£ã³ã»ã«ãã¾ãã",
    contextCompactionPaused: "ã³ã³ãã­ã¹ããå§ç¸®ãã¾ãããç¶è¡ããã«ã¯ã¡ãã»ã¼ã¸ãéä¿¡ãã¦ãã ãã",
    usageLimitUntil: ({ time }: { time: string }) => `${time}ã¾ã§ä½¿ç¨å¶éä¸­`,
    connectedServiceDirectAccountSwitch: ({ provider, from, to }: { provider: string; from: string; to: string }) =>
      `${provider}ã¢ã«ã¦ã³ãã ${from} ãã ${to} ã«åãæ¿ãã¾ãã`,
    connectedServiceGroupAccountSwitch: ({ provider, group, from, to }: { provider: string; group: string; from: string; to: string }) =>
      `${provider}ã°ã«ã¼ã ${group} ã ${from} ãã ${to} ã«åãæ¿ãã¾ãã`,
    providerQuotaWait: ({ time }: { time: string }) =>
      `${time} ã®ãã­ãã¤ãã¼ã¯ã©ã¼ã¿ãªã»ãããå¾æ©ä¸­`,
    providerQuotaRecovered: "ãã­ãã¤ãã¼ã¯ã©ã¼ã¿ãå¾©æ§ãã¾ãã",
    connectedServiceSwitchDeferred: "ã¢ã«ã¦ã³ãåãæ¿ãã¯ã¿ã¼ã³å¢çã¾ã§å»¶æããã¾ãã",
    connectedServiceSwitchDeferredIdle: "ã¢ã«ã¦ã³ãåãæ¿ãã¯ã»ãã·ã§ã³ãã¢ã¤ãã«ç¶æã«ãªãã¾ã§å»¶æããã¾ãã",
    connectedServiceSwitchDeferralCompleted: "ã¢ã«ã¦ã³ãåãæ¿ãæºåå®äº",
    connectedServiceSwitchDeferralCancelled: "ã¢ã«ã¦ã³ãåãæ¿ããã­ã£ã³ã»ã«ããã¾ãã",
    connectedServiceSwitchDeferralSuperseded: "ã¢ã«ã¦ã³ãåãæ¿ããæ°ããåãæ¿ãã«ç½®ãæãããã¾ãã",
    providerStateSharingDegraded: "ãã­ãã¤ãã¼ç¶æå±æãé¨åçã«é©ç¨ããã¾ãã",
    connectedServiceRuntimeAuthRecoveryRecovered: "ãã­ãã¤ãã¼èªè¨¼ãå¾©æ§ãã¾ãã",
    connectedServiceRuntimeAuthRecoveryCancelled: "ãã­ãã¤ãã¼èªè¨¼ã®å¾©æ§ãã­ã£ã³ã»ã«ããã¾ãã",
        connectedServiceRuntimeAuthRecoveryStopped: "ãã­ãã¤ãã¼ã®å¾©æ§ã¯åæ­¢ãã¾ãããèªååè©¦è¡ã¯è¡ããã¾ãã",
    runtimeConfigOutcomeAppliesBeforeNextMessage: "æ¬¡ã®ã¡ãã»ã¼ã¸ã®åã«é©ç¨ããã¾ã",
    runtimeConfigOutcomeQueuedUntilReady: "æºåãæ´ãã¾ã§ã­ã¥ã¼ã«å¥ã£ã¦ãã¾ã",
    runtimeConfigOutcomeAlreadySet: "è¨­å®æ¸ã¿",
    runtimeConfigOutcomeSessionMode: "ã»ãã·ã§ã³ã¢ã¼ã",
    runtimeConfigOutcomeKeyModel: "ã¢ãã«",
    runtimeConfigOutcomeKeyFallbackModel: "ãã©ã¼ã«ããã¯ã¢ãã«",
    runtimeConfigOutcomeKeyPermissionMode: "æ¨©éã¢ã¼ã",
    runtimeConfigOutcomeKeyReasoningEffort: "æ¨è«ã¨ãã©ã¼ã",
    runtimeConfigOutcomeKeyMaxThinkingTokens: "æèãã¼ã¯ã³ä¸é",
    runtimeConfigOutcomeKeyLaunchOption: "èµ·åãªãã·ã§ã³",
    runtimeConfigOutcomeRequiresRestart: "åèµ·åãå¿è¦",
    runtimeConfigOutcomeRequiresInteractiveControl: "ã¿ã¼ããã«ã§ã®æä½ãå¿è¦",
    runtimeConfigOutcomeUnsupported: "æªå¯¾å¿",
    runtimeConfigOutcomeFailed: "é©ç¨ã§ãã¾ããã§ãã",
    unknownTime: "ä¸æãªæé",
  },

  chatFooter: {
    permissionsTerminalOnly:
      "æ¨©éã¯ã¿ã¼ããã«ã«ã®ã¿è¡¨ç¤ºããã¾ãããªã»ãããããã¡ãã»ã¼ã¸ãéä¿¡ãã¦ãã¢ããªããå¶å¾¡ãã¦ãã ããã",
    sessionRunningLocally:
      "ãã®ã»ãã·ã§ã³ã¯ãã®ã³ã³ãã¥ã¼ã¿ã§ã­ã¼ã«ã«å®è¡ããã¦ãã¾ããã¢ããªããå¶å¾¡ããã«ã¯ãªã¢ã¼ãã«åãæ¿ãããã¾ãã",
    sessionRunningLocallyAndRemotely:
      "ãã®ã»ãã·ã§ã³ã¯ã­ã¼ã«ã«æ¥ç¶ãããã¾ã¾ã§ãã¢ããªãããå¼ãç¶ãæä½ã§ãã¾ãã",
    switchingToRemote: "ãªã¢ã¼ãã¢ã¼ãã«åãæ¿ãä¸­â¦",
    switchToRemote: "ãªã¢ã¼ãã«åãæ¿ã",
    detachLocalTerminal: "ã¿ã¼ããã«ãåãé¢ã",
    directSessionTakeoverAvailable:
      "ãã®ç´æ¥ã»ãã·ã§ã³ã¯ããªãã®ãã·ã³ã§å©ç¨ã§ãã¾ããããã§æä½ããããã« Happier ã§å¼ãç¶ãã§ãã ããã",
    directSessionMachineOffline:
      "ãã®ç´æ¥ã»ãã·ã§ã³ã¯ããã·ã³ããªãã©ã¤ã³ã®ããç¾å¨å©ç¨ã§ãã¾ããã",
    switchingToDirectTakeover: "ãã®ç´æ¥ã»ãã·ã§ã³ãå¼ãç¶ãã§ãã¾ãâ¦",
    switchingToPersistedTakeover: "ãã®ã»ãã·ã§ã³ãå¼ãç¶ãã§ã¤ã³ãã¼ããã¦ãã¾ãâ¦",
    takeOverDirect: "å¼ãç¶ã",
    takeOverPersist: "å¼ãç¶ãã§ã¤ã³ãã¼ã",
    directImportPreparing: "ã¤ã³ãã¼ããæºåä¸­â¦",
    directImportReading: "å±¥æ­´ãèª­ã¿åãä¸­â¦",
    directImportImporting: "å±¥æ­´ãã¤ã³ãã¼ãä¸­â¦",
    directImportStarting: "ã»ãã·ã§ã³ãèµ·åä¸­â¦",
    directImportConverting: "å¼ãç¶ããå®äºä¸­â¦",
    directImportCancelling: "ã¤ã³ãã¼ããåæ­¢ä¸­â¦",
    directImportCancelled: "ã¤ã³ãã¼ããåæ­¢ãã¾ãããå±¥æ­´ã¯ä¿æããã¦ãããåè©¦è¡ã§ãã¾ãã",
    directImportFailed: "ã¤ã³ãã¼ãã«å¤±æãã¾ãããå±¥æ­´ã¯ä¿æããã¦ãããåè©¦è¡ã§ãã¾ãã",
    directImportStatusUnavailable: "é²è¡ç¶æ³ãåå¾ã§ãã¾ãããåæ¥ç¶ããããããä¸åº¦ç¢ºèªãã¦ãã ããã",
    directImportRequiresDaemonUpgrade: "é²è¡ç¶æ³ã¨åæ­¢æ©è½ãä½¿ãã«ã¯ããã®ãã·ã³ã®Happierãæ´æ°ãã¦ãã ããã",
    directImportStop: "ã¤ã³ãã¼ããåæ­¢",
    directImportCount: ({ count }: { count: number }) => `${count}ä»¶ã®ã¡ãã»ã¼ã¸ãã¤ã³ãã¼ãæ¸ã¿`,
    directImportCountWithTotal: ({ count, total }: { count: number; total: number }) => `${total}ä»¶ä¸­${count}ä»¶ã®ã¡ãã»ã¼ã¸ãã¤ã³ãã¼ãæ¸ã¿`,
    directTakeoverDialogTitle: "ãã®ç´æ¥ã»ãã·ã§ã³ã Happier ã§ç¶ãã¾ããï¼",
    directTakeoverDialogBody: "ã©ã®ããã« Happier ãå¶å¾¡ãå¼ãç¶ãããé¸æãã¦ãã ãããDirect ã¯ãã­ãã¤ãã¼ã®ãã©ã³ã¹ã¯ãªããããã®ã¾ã¾ä½¿ãç¶ãã¾ããã¤ã³ãã¼ãã¯ãã©ã³ã¹ã¯ãªããã Happier ã«åãè¾¼ã¿ã¾ãã",
    directTakeoverDialogDirectTitle: "å¼ãç¶ã",
    directTakeoverDialogDirectBody: "ãã©ã³ã¹ã¯ãªããã Happier ã«ã¤ã³ãã¼ãããã«ããã®ã»ãã·ã§ã³ã Happier ã§æä½ãã¾ãã",
    directTakeoverDialogPersistTitle: "å¼ãç¶ãã§ã¤ã³ãã¼ã",
    directTakeoverDialogPersistBody: "ãã©ã³ã¹ã¯ãªããã Happier ã«åãè¾¼ã¿ãHappier ã»ãã·ã§ã³ã®æ©è½ããã¹ã¦ä½¿ã£ã¦ç¶ãã¾ãã",
    directTakeoverDialogForceStopTitle: "æåã«ã­ã¼ã«ã« ãã­ã»ã¹ã®åæ­¢ãè©¦ã",
    directTakeoverDialogForceStopBody: "Happier ã¯ãã®ã»ãã·ã§ã³ã«å¯¾å¿ããä¿¡é ¼æ¸ã¿ã­ã¼ã«ã« ãã­ã»ã¹ãè¦ã¤ãã¾ãããå¼ãç¶ãåã«åæ­¢ãããå ´åã¯ãããæå¹ã«ãã¦ãã ããã",
    directTakeoverForceStopConfirmTitle: "æåã«ã­ã¼ã«ã« ãã­ã»ã¹ãåæ­¢ãã¾ããï¼",
    directTakeoverForceStopConfirmBody: "Happier ã¯ãã®ç´æ¥ã»ãã·ã§ã³ã«å¯¾å¿ããä¿¡é ¼æ¸ã¿ã­ã¼ã«ã« ãã­ã»ã¹ãè¦ã¤ãã¾ãããããã§å¼ãç¶ãåã«åæ­¢ãã¾ããï¼",
    directTakeoverForceStopConfirmAction: "åæ­¢ãã¦å¼ãç¶ã",
  },

    codex: {
      // Codex permission dialog buttons
      permissions: {
        yesAlwaysAllowCommand: "ã¯ããã°ã­ã¼ãã«ã«å¸¸ã«è¨±å¯",
        yesForSession: "ã¯ãããã®ã»ãã·ã§ã³ã§ã¯ç¢ºèªããªã",
        stop: "åæ­¢",
        stopAndExplain: "åæ­¢ãã¦ãä½ããã¹ããèª¬æ",
      },
    },

    claude: {
      // Claude permission dialog buttons
      permissions: {
        yesAllowAllEdits: "ã¯ãããã®ã»ãã·ã§ã³ä¸­ã®ãã¹ã¦ã®ç·¨éãè¨±å¯",
        yesForTool: "ã¯ãããã®ãã¼ã«ã«ã¤ãã¦ã¯ç¢ºèªããªã",
        yesForCommandPrefix:
          "ã¯ãããã®ã³ãã³ããã¬ãã£ãã¯ã¹ã«ã¤ãã¦ã¯ç¢ºèªããªã",
        yesForSubcommand: "ã¯ãããã®ãµãã³ãã³ãã«ã¤ãã¦ã¯ç¢ºèªããªã",
        yesForCommandName: "ã¯ãããã®ã»ãã·ã§ã³ã§ã¯ä¸è´ãããã¹ã¦ã®ã³ãã³ããè¨±å¯",
        stop: "åæ­¢",
        noTellClaude: "ãããããã£ã¼ãããã¯ãæä¾",
      },
    },

  textSelection: {
    // Text selection screen
    selectText: "ãã­ã¹ãç¯å²ãé¸æ",
    title: "ãã­ã¹ããé¸æ",
    noTextProvided: "ãã­ã¹ããæä¾ããã¦ãã¾ãã",
    textNotFound: "ãã­ã¹ããè¦ã¤ãããªããæéåãã§ã",
    textCopied: "ãã­ã¹ããã¯ãªãããã¼ãã«ã³ãã¼ããã¾ãã",
    failedToCopy: "ãã­ã¹ãã®ã¯ãªãããã¼ãã¸ã®ã³ãã¼ã«å¤±æãã¾ãã",
    noTextToCopy: "ã³ãã¼ã§ãããã­ã¹ããããã¾ãã",
    failedToOpen: "ãã­ã¹ãé¸æãéãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
  },

  markdown: {
    // Markdown copy functionality
    codeCopied: "ã³ã¼ããã³ãã¼ãã¾ãã",
    copyFailed: "ã³ãã¼ã«å¤±æãã¾ãã",
    mermaidRenderFailed: "Mermaidãã¤ã¢ã°ã©ã ã®ã¬ã³ããªã³ã°ã«å¤±æãã¾ãã",
    table: {
        open: "è¡¨ãéã",
        copyCsv: "CSVã¨ãã¦ã³ãã¼",
        copyMarkdown: "Markdownã¨ãã¦ã³ãã¼",
        csvLabel: "CSV",
        viewerTitle: "è¡¨",
    },
    diffLabel: "å·®å",
    codeLabel: "ã³ã¼ã",

    // Slash menu commands (Lane G)
    slash: {
        heading1: { label: 'è¦åºã 1', description: 'å¤§è¦åºã' },
        heading2: { label: 'è¦åºã 2', description: 'ä¸­è¦åºã' },
        heading3: { label: 'è¦åºã 3', description: 'å°è¦åºã' },
        bulletList: { label: 'ç®æ¡æ¸ããªã¹ã', description: 'é åºãªããªã¹ã' },
        orderedList: { label: 'çªå·ä»ããªã¹ã', description: 'é åºä»ããªã¹ã' },
        taskList: { label: 'ã¿ã¹ã¯ãªã¹ã', description: 'ãã§ãã¯ããã¯ã¹ä»ããªã¹ã' },
        blockquote: { label: 'å¼ç¨', description: 'å¼ç¨ãã­ãã¯' },
        codeBlock: { label: 'ã³ã¼ããã­ãã¯', description: 'ã³ã¼ããã­ãã¯' },
        horizontalRule: { label: 'åºåãç·', description: 'æ°´å¹³ç·' },
        groups: { headings: 'è¦åºã', lists: 'ãªã¹ã', blocks: 'ãã­ãã¯' },
    },

    // Link bubble (Lane H)
    linkBubble: {
        open: 'éã',
        edit: 'ç·¨é',
        unlink: 'ãªã³ã¯è§£é¤',
        cancel: 'ã­ã£ã³ã»ã«',
        save: 'ä¿å­',
        inputPlaceholder: 'ãªã³ã¯ãè²¼ãä»ãã¾ãã¯å¥åâ¦',
    },
  },

  // Accessibility labels for the rich markdown editor formatting toolbar.
  markdownEditorToolbar: {
    bold: "å¤ªå­",
    italic: "æä½",
    strikethrough: "åãæ¶ãç·",
    code: "ã¤ã³ã©ã¤ã³ã³ã¼ã",
    heading1: "è¦åºã1",
    heading2: "è¦åºã2",
    heading3: "è¦åºã3",
    bulletList: "ç®æ¡æ¸ããªã¹ã",
    orderedList: "çªå·ä»ããªã¹ã",
    taskList: "ã¿ã¹ã¯ãªã¹ã",
    blockquote: "å¼ç¨",
    codeBlock: "ã³ã¼ããã­ãã¯",
    horizontalRule: "åºåãç·",
    openLink: "ãªã³ã¯ãéã",
    unlink: "ãªã³ã¯ãè§£é¤",
  },

    artifacts: {
    // Artifacts feature
    title: "ã¢ã¼ãã£ãã¡ã¯ã",
    countSingular: "1ä»¶ã®ã¢ã¼ãã£ãã¡ã¯ã",
    countPlural: ({ count }: { count: number }) =>
      `${count}ä»¶ã®ã¢ã¼ãã£ãã¡ã¯ã`,
    empty: "ã¢ã¼ãã£ãã¡ã¯ãã¯ã¾ã ããã¾ãã",
    emptyDescription: "æåã®ã¢ã¼ãã£ãã¡ã¯ããä½æãã¦å§ãã¾ããã",
    new: "æ°è¦ã¢ã¼ãã£ãã¡ã¯ã",
    edit: "ã¢ã¼ãã£ãã¡ã¯ããç·¨é",
    delete: "åé¤",
    updateError: "ã¢ã¼ãã£ãã¡ã¯ãã®æ´æ°ã«å¤±æãã¾ãããåè©¦è¡ãã¦ãã ããã",
    deleteError:
      "ã¢ã¼ãã£ãã¡ã¯ããåé¤ã§ãã¾ããã§ãããããä¸åº¦ãè©¦ããã ããã",
    notFound: "ã¢ã¼ãã£ãã¡ã¯ããè¦ã¤ããã¾ãã",
    discardChanges: "å¤æ´ãç ´æ£ãã¾ããï¼",
    discardChangesDescription:
      "ä¿å­ããã¦ããªãå¤æ´ãããã¾ããç ´æ£ãã¦ãããããã§ããï¼",
    deleteConfirm: "ã¢ã¼ãã£ãã¡ã¯ããåé¤ãã¾ããï¼",
    deleteConfirmDescription: "ãã®æä½ã¯åãæ¶ãã¾ãã",
    noContent: "åå®¹ãããã¾ãã",
    untitled: "ç¡é¡",
    titleLabel: "ã¿ã¤ãã«",
    titlePlaceholder: "ã¢ã¼ãã£ãã¡ã¯ãã®ã¿ã¤ãã«ãå¥å",
    bodyLabel: "ã³ã³ãã³ã",
    bodyPlaceholder: "ããã«ã³ã³ãã³ããæ¸ãã¦ãã ãã...",
    emptyFieldsError: "ã¿ã¤ãã«ã¾ãã¯ã³ã³ãã³ããå¥åãã¦ãã ãã",
    createError: "ã¢ã¼ãã£ãã¡ã¯ãã®ä½æã«å¤±æãã¾ãããåè©¦è¡ãã¦ãã ããã",
    save: "ä¿å­",
    saving: "ä¿å­ä¸­...",
    loading: "ã¢ã¼ãã£ãã¡ã¯ããèª­ã¿è¾¼ã¿ä¸­...",
    error: "ã¢ã¼ãã£ãã¡ã¯ãã®èª­ã¿è¾¼ã¿ã«å¤±æãã¾ãã",
  },

  friends: {
    // Friends feature
    title: "åé",
    manageFriends: "åéã¨ã¤ãªãããç®¡ç",
    sharedSessions: "å±æã»ãã·ã§ã³",
    noSharedSessions: "å±æã»ãã·ã§ã³ã¯ã¾ã ããã¾ãã",
    searchTitle: "åéãæ¢ã",
    pendingRequests: "åéãªã¯ã¨ã¹ã",
    myFriends: "ãã¤ãã¬ã³ã",
    noFriendsYet: "ã¾ã åéããã¾ãã",
    findFriends: "åéãæ¢ã",
    remove: "åé¤",
    pendingRequest: "ä¿çä¸­",
    sentOn: ({ date }: { date: string }) => `éä¿¡æ¥: ${date}`,
    accept: "æ¿èª",
    reject: "æå¦",
    addFriend: "åéãè¿½å ",
    alreadyFriends: "æ¢ã«åéã§ã",
    requestPending: "ãªã¯ã¨ã¹ãä¿çä¸­",
    searchInstructions: "åéãæ¤ç´¢ããã«ã¯ã¦ã¼ã¶ã¼åãå¥åãã¦ãã ãã",
    searchPlaceholder: "ã¦ã¼ã¶ã¼åãå¥å...",
    searching: "æ¤ç´¢ä¸­...",
    userNotFound: "ã¦ã¼ã¶ã¼ãè¦ã¤ããã¾ãã",
    noUserFound: "ãã®ã¦ã¼ã¶ã¼åã®ã¦ã¼ã¶ã¼ãè¦ã¤ããã¾ãã",
    checkUsername: "ã¦ã¼ã¶ã¼åãç¢ºèªãã¦åè©¦è¡ãã¦ãã ãã",
    howToFind: "åéãè¦ã¤ããæ¹æ³",
    findInstructions:
      "ã¦ã¼ã¶ã¼åã§åéãæ¤ç´¢ãã¾ãããµã¼ãã¼ã«ãã£ã¦ã¯ãåéãä½¿ãããã«ãã­ãã¤ãã®æ¥ç¶ã¾ãã¯ã¦ã¼ã¶ã¼åã®è¨­å®ãå¿è¦ã«ãªãå ´åãããã¾ãã",
    emptyTitle: "åéã®ã¢ã¯ãã£ããã£ã¯ã¾ã ããã¾ãã",
    emptyDescription: "åéãè¿½å ãã¦ã»ãã·ã§ã³ãå±æããããã§ã¢ã¯ãã£ããã£ãç¢ºèªã§ãã¾ãã",
    activity: "ã¢ã¯ãã£ããã£",
    requestSent: "åéãªã¯ã¨ã¹ããéä¿¡ããã¾ããï¼",
    requestAccepted: "åéãªã¯ã¨ã¹ããæ¿èªããã¾ããï¼",
    requestRejected: "åéãªã¯ã¨ã¹ããæå¦ããã¾ãã",
    friendRemoved: "åéãåé¤ããã¾ãã",
    confirmRemove: "åéãåé¤",
    confirmRemoveMessage: "ãã®åéãåé¤ãã¦ãããããã§ããï¼",
    cannotAddYourself: "èªåèªèº«ã«åéãªã¯ã¨ã¹ããéä¿¡ãããã¨ã¯ã§ãã¾ãã",
    bothMustHaveGithub:
      "åéã«ãªãã«ã¯ãä¸¡æ¹ã®ã¦ã¼ã¶ã¼ãå¿è¦ãªãã­ãã¤ããæ¥ç¶ãã¦ããå¿è¦ãããã¾ã",
    status: {
      none: "æªæ¥ç¶",
      requested: "ãªã¯ã¨ã¹ãéä¿¡æ¸ã¿",
      pending: "ãªã¯ã¨ã¹ãä¿çä¸­",
      friend: "åé",
      rejected: "æå¦æ¸ã¿",
    },
    acceptRequest: "ãªã¯ã¨ã¹ããæ¿èª",
    removeFriend: "åéãåé¤",
    removeFriendConfirm: ({ name }: { name: string }) =>
      `${name}ãããåéããåé¤ãã¦ãããããã§ããï¼`,
    requestSentDescription: ({ name }: { name: string }) =>
      `${name}ããã«åéãªã¯ã¨ã¹ããéä¿¡ããã¾ãã`,
    requestFriendship: "åéãªã¯ã¨ã¹ããéä¿¡",
    cancelRequest: "åéãªã¯ã¨ã¹ããã­ã£ã³ã»ã«",
    cancelRequestConfirm: ({ name }: { name: string }) =>
      `${name}ããã¸ã®åéãªã¯ã¨ã¹ããã­ã£ã³ã»ã«ãã¾ããï¼`,
    denyRequest: "åéãªã¯ã¨ã¹ããæå¦",
    nowFriendsWith: ({ name }: { name: string }) =>
      `${name}ããã¨åéã«ãªãã¾ãã`,
    disabled: "ãã®ãµã¼ãã¼ã§ã¯åéæ©è½ãç¡å¹ã§ãã",
    username: {
      required: "åéãä½¿ãã«ã¯ã¦ã¼ã¶ã¼åãè¨­å®ãã¦ãã ããã",
      taken: "ãã®ã¦ã¼ã¶ã¼åã¯æ¢ã«ä½¿ç¨ããã¦ãã¾ãã",
      invalid: "ãã®ã¦ã¼ã¶ã¼åã¯ä½¿ç¨ã§ãã¾ããã",
      disabled:
        "ãã®ãµã¼ãã¼ã§ã¯ã¦ã¼ã¶ã¼åãã¼ã¹ã®åéæ©è½ãæå¹ã«ãªã£ã¦ãã¾ããã",
      preferredNotAvailable:
        "å¸æããã¦ã¼ã¶ã¼åã¯ãã®ãµã¼ãã¼ã§å©ç¨ã§ãã¾ãããå¥ã®ãã®ãé¸ãã§ãã ããã",
      preferredNotAvailableWithLogin: ({ login }: { login: string }) =>
        `å¸æããã¦ã¼ã¶ã¼å @${login} ã¯ãã®ãµã¼ãã¼ã§å©ç¨ã§ãã¾ãããå¥ã®ãã®ãé¸ãã§ãã ããã`,
    },
    githubGate: {
      title: "åéãä½¿ãã«ã¯ GitHub é£æºãå¿è¦ã§ã",
      body: "åéã¯ GitHub ã®ã¦ã¼ã¶ã¼åã§æ¤ç´¢ã»å±æãã¾ãã",
      connect: "GitHub ãé£æº",
      notAvailable: "å©ç¨ã§ããªãï¼",
      notConfigured: "ãã®ãµã¼ãã¼ã§ã¯ GitHub OAuth ãè¨­å®ããã¦ãã¾ããã",
    },
    providerGate: {
      title: ({ provider }: { provider: string }) =>
        `åéãä½¿ãã«ã¯ ${provider} é£æºãå¿è¦ã§ã`,
      body: ({ provider }: { provider: string }) =>
        `åéã¯ ${provider} ã®ã¦ã¼ã¶ã¼åã§æ¤ç´¢ã»å±æãã¾ãã`,
      connect: ({ provider }: { provider: string }) => `${provider} ãé£æº`,
      notAvailable: "å©ç¨ã§ããªãï¼",
      notConfigured: ({ provider }: { provider: string }) =>
        `ãã®ãµã¼ãã¼ã§ã¯ ${provider} OAuth ãè¨­å®ããã¦ãã¾ããã`,
    },
  },

  usage: {
    // Usage panel strings
    today: "ä»æ¥",
    last7Days: "éå»7æ¥é",
    last30Days: "éå»30æ¥é",
    totalTokens: "åè¨ãã¼ã¯ã³",
    totalCost: "åè¨ã³ã¹ã",
    tokens: "ãã¼ã¯ã³",
    cost: "ã³ã¹ã",
    usageOverTime: "ä½¿ç¨éã®æ¨ç§»",
    byModel: "ã¢ãã«å¥",
    noData: "ä½¿ç¨ãã¼ã¿ãããã¾ãã",
    errors: {
      notAuthenticated: "ä½¿ç¨ç¶æ³ãè¡¨ç¤ºããã«ã¯ãµã¤ã³ã¤ã³ãã¦ãã ããã",
      failedToLoad: "ä½¿ç¨ç¶æ³ãèª­ã¿è¾¼ãã¾ããã§ããã",
    },
  },

  secrets: {
    addTitle: "æ°ããã·ã¼ã¯ã¬ãã",
    savedTitle: "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãã",
    badgeReady: "ã·ã¼ã¯ã¬ãã",
    badgeRequired: "ã·ã¼ã¯ã¬ãããå¿è¦",
    missingForProfile: ({ env }: { env: string | null }) =>
      `ã·ã¼ã¯ã¬ãããããã¾ããï¼${env ?? "ã·ã¼ã¯ã¬ãã"}ï¼ããã·ã³ã§è¨­å®ããããã·ã¼ã¯ã¬ãããé¸æ/å¥åãã¦ãã ããã`,
    defaultForProfileTitle: "ããã©ã«ãã®ã·ã¼ã¯ã¬ãã",
    defineDefaultForProfileTitle:
      "ãã®ãã­ãã£ã¼ã«ã®ããã©ã«ãã·ã¼ã¯ã¬ãããè¨­å®",
    addSubtitle: "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããè¿½å ",
    noneTitle: "ãªã",
    noneSubtitle:
      "ãã·ã³ç°å¢ãä½¿ç¨ãããããã®ã»ãã·ã§ã³ç¨ã«ã·ã¼ã¯ã¬ãããå¥åãã¦ãã ãã",
    emptyTitle: "ä¿å­æ¸ã¿ã·ã¼ã¯ã¬ãããããã¾ãã",
    emptySubtitle:
      "ãã·ã³ã®ç°å¢å¤æ°ãè¨­å®ããã«ã·ã¼ã¯ã¬ãããå¿è¦ãªãã­ãã¡ã¤ã«ãä½¿ãã«ã¯ãè¿½å ãã¦ãã ããã",
    savedHiddenSubtitle: "ä¿å­æ¸ã¿ï¼å¤ã¯éè¡¨ç¤ºï¼",
    defaultLabel: "ããã©ã«ã",
    fields: {
      name: "åå",
      value: "å¤",
    },
    placeholders: {
      nameExample: "ä¾: Work OpenAI",
      valueExample: "sk-...",
    },
    validation: {
      nameRequired: "ååã¯å¿é ã§ãã",
      valueRequired: "å¤ã¯å¿é ã§ãã",
    },
    actions: {
      replace: "ç½®ãæã",
      replaceValue: "å¤ãç½®ãæã",
      setDefault: "ããã©ã«ãã«è¨­å®",
      unsetDefault: "ããã©ã«ãè§£é¤",
    },
    prompts: {
      renameTitle: "ã·ã¼ã¯ã¬ããåãå¤æ´",
      renameDescription: "ãã®ã·ã¼ã¯ã¬ããã®è¡¨ç¤ºåãæ´æ°ãã¾ãã",
      replaceValueTitle: "ã·ã¼ã¯ã¬ããã®å¤ãç½®ãæã",
      replaceValueDescription:
        "æ°ããã·ã¼ã¯ã¬ããã®å¤ãè²¼ãä»ãã¦ãã ãããä¿å­å¾ã¯åè¡¨ç¤ºããã¾ããã",
      deleteTitle: "ã·ã¼ã¯ã¬ãããåé¤",
      deleteConfirm: ({ name }: { name: string }) =>
        `ã${name}ããåé¤ãã¾ããï¼åã«æ»ãã¾ããã`,
    },
  },

  feed: {
    // Feed notifications for friend requests and acceptances
    friendRequestFrom: ({ name }: { name: string }) =>
      `${name}ããããåéãªã¯ã¨ã¹ããå±ãã¾ãã`,
    friendRequestGeneric: "æ°ããåéãªã¯ã¨ã¹ã",
    friendAccepted: ({ name }: { name: string }) =>
      `${name}ããã¨åéã«ãªãã¾ãã`,
    friendAcceptedGeneric: "åéãªã¯ã¨ã¹ããæ¿èªããã¾ãã",
  },
} as const;
