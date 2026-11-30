import type { TranslationStructure } from "../_types";

const mcpServersUxTranslationExtension = {
  mcpServersConfiguredEmptySubtitle: 'UtwÃ³rz serwer, zaimportuj JSON hosta albo zainstaluj zalecany preset.',
  mcpServersHeroSubtitle: ({ configuredCount }: { configuredCount: number }) => `${configuredCount} skonfigurowano w Happier`,
  mcpServersHeroSubtitleEmpty: 'UtwÃ³rz serwery raz, sprawdÅº, gdzie majÄ zastosowanie, i zaimportuj to, czego juÅ¼ uÅ¼ywajÄ inne narzÄdzia.',
  mcpServersSegmentConfigured: 'Skonfigurowane',
  mcpServersSegmentConfiguredSubtitle: 'TwÃ³j katalog Happier',
  mcpServersSegmentDetected: 'Wykryte',
  mcpServersSegmentDetectedSubtitle: 'Znalezione w plikach konfiguracyjnych dostawcy',
  mcpServersSegmentPreview: 'PodglÄd',
  mcpServersSegmentPreviewSubtitle: 'To otrzyma ta sesja',
  mcpServersAdvancedTitle: 'Zaawansowane',
  mcpServersAdvancedSubtitle: 'Tryb ÅcisÅy i zachowanie walidacji',
  mcpServersDetectedDirectoryTitle: 'Katalog projektu',
  mcpServersDetectedDirectorySubtitle: 'Opcjonalna ÅcieÅ¼ka workspace dla konfiguracji na poziomie projektu',
  mcpServersDetectedDirectoryPlaceholder: '/ÅcieÅ¼ka/do/projektu',
  mcpServersPreviewAgentTitle: 'Zaplecze',
  mcpServersPreviewMachineTitle: 'Maszyna',
  mcpServersPreviewDeliveryTitle: 'Dostarczanie narzÄdzi',
  mcpServersPreviewDirectoryTitle: 'Katalog workspace',
  mcpServersPreviewDirectorySubtitle: 'Wybierz folder, w ktÃ³rym planujesz rozpoczÄÄ sesjÄ',
  mcpServersPreviewDirectoryPlaceholder: '/ÅcieÅ¼ka/do/workspace',
  mcpServersPreviewRefreshTitle: 'OdÅwieÅ¼ podglÄd',
  mcpServersPreviewRefreshSubtitle: 'RozwiÄÅ¼ serwery MCP Happier i natywne serwery MCP dostawcy dla tego kontekstu',
  mcpServersPreviewEmptyTitle: 'Brak podglÄdu',
  mcpServersPreviewEmptySubtitle: 'Wybierz backend, maszynÄ i katalog, a potem odÅwieÅ¼, aby sprawdziÄ rzeczywisty zestaw MCP.',
  mcpServersPreviewDirectoryRequired: 'Wybierz katalog, aby wyÅwietliÄ podglÄd tej sesji.',
  mcpServersBuiltInDescription: 'Zawsze dostÄpne w sesjach Happier.',
  mcpServersSourceHappier: 'Happier',
  mcpServersSourceBuiltIn: 'Wbudowane',
  mcpServersSourceDetected: 'Wykryte',
  mcpServersQuickInstallTitle: 'Szybka instalacja',
  mcpServersQuickInstallSubtitle: 'Zainstaluj popularne serwery MCP dla deweloperÃ³w jednym krokiem.',
  mcpServersQuickInstallAction: 'Zainstaluj',
  mcpServersQuickInstallEmptyTitle: 'Wybierz preset',
  mcpServersQuickInstallEmptySubtitle: 'Wybierz jeden z zalecanych serwerÃ³w MCP, aby kontynuowaÄ.',
  mcpServersEditAction: 'Edytuj',
  mcpServersDeleteAction: 'UsuÅ',
  mcpServersAddServerFlowSubtitle: 'Skonfiguruj serwer rÄcznie, zaimportuj JSON hosta albo zacznij od wybranego presetu.',
  mcpServersAddFlowConfigureTitle: 'Konfiguruj',
  mcpServersAddFlowConfigureSubtitle: 'RÄczna konfiguracja',
  mcpServersAddFlowImportJsonTitle: 'Importuj JSON',
  mcpServersAddFlowImportJsonSubtitle: 'Wklej konfiguracjÄ hosta',
  mcpServersAddFlowQuickInstallTitle: 'Szybka instalacja',
  mcpServersAddFlowQuickInstallSubtitle: 'Wybrane presety',
  mcpServersFieldCommandLine: 'Wiersz polecenia',
  mcpServersFieldCommandLinePlaceholder: 'npx -y @modelcontextprotocol/server-playwright',
  mcpServersTransportLocalTitle: 'Polecenie lokalne',
  mcpServersTransportLocalSubtitle: 'Uruchamia siÄ na wybranej maszynie',
  mcpServersTransportHttpTitle: 'Zdalny HTTP',
  mcpServersTransportHttpSubtitle: 'Most z punktu koÅcowego HTTP',
  mcpServersTransportSseTitle: 'Zdalny SSE',
  mcpServersTransportSseSubtitle: 'Most ze zdarzeÅ wysyÅanych przez serwer',
  mcpServersAdvancedCommandEditorTitle: 'Zaawansowany edytor poleceÅ',
  mcpServersAdvancedCommandEditorSubtitle: 'Podziel polecenie i argumenty rÄcznie',
  mcpServersCancelSubtitle: 'WyjdÅº bez zapisywania tego szkicu',
  mcpServersImportJsonTitle: 'Wklej JSON hosta MCP',
  mcpServersImportJsonSubtitle: 'ObsÅugujemy popularne formaty uÅ¼ywane w README i hostach desktopowych.',
  mcpServersImportJsonPlaceholder: '{"mcpServers":{"podglad":{"command":"npx","args":["-y","@playwright/mcp@latest"]}}}',
  mcpServersImportJsonErrorTitle: 'BÅÄd importu',
  mcpServersImportJsonWarningsTitle: 'OstrzeÅ¼enia importu',
  mcpServersImportJsonEmptyTitle: 'Nie przeanalizowano jeszcze serwerÃ³w',
  mcpServersImportJsonEmptySubtitle: 'Wklej JSON MCP hosta, aby podejrzeÄ serwery przed importem.',
  mcpServersImportJsonAction: 'Importuj serwery',
  mcpServersImportMappingSavedSecret: 'UÅ¼yj zapisanego sekretu',
  mcpServersImportMappingMachineEnv: 'UÅ¼yj zmiennych Årodowiskowych maszyny',
  mcpServersImportSecretNamePlaceholder: 'Nazwa zapisanego sekretu',
  mcpServersImportSecretValuePlaceholder: 'WartoÅÄ zapisanego sekretu',
  mcpServersImportMachineEnvPlaceholder: 'ENV_VAR_NAME',
  mcpServersImportMappingMissingSecretName: ({ input }: { input: string }) => `Podaj nazwÄ zapisanego sekretu dla ${input}.`,
  mcpServersImportMappingMissingSecretValue: ({ input }: { input: string }) => `Podaj wartoÅÄ zapisanego sekretu dla ${input} albo przeÅÄcz na zmienne Årodowiskowe maszyny.`,
  mcpServersImportMappingMissingMachineEnvName: ({ input }: { input: string }) => `Podaj nazwÄ zmiennej Årodowiskowej maszyny dla ${input}.`,
  mcpServersAuthSavedSecret: 'Zapisany sekret',
  mcpServersAuthMachineEnv: 'Zmienne Årodowiskowe maszyny',
  mcpServersAuthPlainText: 'ZwykÅy tekst',
  mcpServersAuthUnknown: 'Nieznane uwierzytelnianie',
  mcpServersAuthNone: 'Brak uwierzytelniania',
  mcpServersScopeAllMachines: 'Wszystkie maszyny',
  mcpServersScopeMachine: 'Maszyna',
  mcpServersScopeWorkspace: 'PrzestrzeÅ robocza',
  mcpServersScopeProviderProject: 'Konfiguracja projektu dostawcy',
  mcpServersScopeProviderUser: 'Konfiguracja uÅ¼ytkownika dostawcy',
  mcpServersScopeBuiltIn: 'Wbudowane',
  mcpServersStatusActive: 'Aktywny',
  mcpServersStatusAvailable: 'DostÄpny',
  mcpServersStatusUnavailable: 'NiedostÄpny',
  mcpServersStatusDetected: ({ provider }: { provider: string }) => `WÅÄczone w ${provider}`,
  mcpServersStatusDisabledInProvider: ({ provider }: { provider: string }) => `WyÅÄczone w ${provider}`,
  mcpServersEditorAppliesTo: 'Dotyczy',
  mcpServersEditorAppliesToSubtitle: 'Wybierz, gdzie Happier ma domyÅlnie dodawaÄ ten serwer.',
  mcpServersAddApplyRule: 'Dodaj reguÅÄ dotyczy',
  mcpServersAddApplyRuleSubtitle: 'Wybierz, gdzie ten serwer ma byÄ domyÅlnie stosowany.',
  mcpServersAddApplyRuleHelp: 'Zapisz tÄ reguÅÄ dotyczy, aby staÅa siÄ czÄÅciÄ tej konfiguracji serwera.',
  mcpServersAddApplyRuleSave: 'Zapisz reguÅÄ dotyczy',
  mcpServersDeliveryNativeTitle: 'Natywny MCP',
  mcpServersDeliveryNativeSubtitle: 'Ten backend otrzymuje narzÄdzia Happier jako natywne serwery MCP.',
  mcpServersDeliveryShellBridgeTitle: 'Most powÅoki Happier',
  mcpServersDeliveryShellBridgeSubtitle: 'Ten backend wywoÅuje narzÄdzia Happier przez most `happier tools`.',
  mcpServersDeliveryUnsupportedTitle: 'NieobsÅugiwane',
  mcpServersDeliveryUnsupportedSubtitle: 'Ten backend obecnie nie otrzymuje narzÄdzi Happier.',
} as const;

const newSessionMcpTranslationExtension = {
  mcpChipLabel: 'MCP',
  mcpChipLabelWithCount: ({ count }: { count: number }) => `MCP ${count}`,
  mcpModalTitle: 'Serwery MCP',
  mcpModalSubtitle: ({ machineName, directory }: { machineName: string; directory: string }) =>
    `PodglÄd serwerÃ³w MCP dostÄpnych na ${machineName} dla ${directory}.`,
  mcpManagedToggleTitle: 'ZarzÄdzane serwery MCP',
  mcpManagedToggleSubtitle: 'UwzglÄdnij zarzÄdzane serwery MCP, gdy sÄ dostÄpne dla tej sesji.',
  mcpOpenSettingsTitle: 'OtwÃ³rz ustawienia MCP',
  mcpOpenSettingsSubtitle: 'ZarzÄdzaj skonfigurowanymi serwerami, powiÄzaniami i opcjami importu.',
  mcpUnavailableNoContextTitle: 'Najpierw wybierz maszynÄ i katalog',
  mcpUnavailableNoContextSubtitle: 'PodglÄd MCP wymaga zarÃ³wno maszyny docelowej, jak i katalogu roboczego.',
  mcpSelectedSectionTitle: 'Wybrane',
  mcpAvailableSectionTitle: 'DostÄpne',
  mcpUnavailableSectionTitle: 'NiedostÄpne',
  mcpDetectedSectionTitle: 'Wykryte w konfiguracjach dostawcÃ³w',
  mcpDetectedSectionTitleForAgent: ({ agentName }: { agentName: string }) => `Wykryte w konfiguracji ${agentName}`,
  mcpDetectedEmptyTitle: 'Brak wykrytych serwerÃ³w MCP',
  mcpDetectedEmptySubtitle: 'OdÅwieÅ¼, aby przeskanowaÄ pliki konfiguracyjne dostawcy na tej maszynie.',
  mcpDetectedUnsupportedTitle: 'Wykryte serwery MCP sÄ niedostÄpne',
  mcpDetectedUnsupportedSubtitle: 'Zaktualizuj Happier na tej maszynie, aby wÅÄczyÄ skanowanie konfiguracji dostawcy.',
  mcpHappierSectionTitle: 'Serwery MCP Happier',
  mcpHappierEmptyTitle: 'Brak serwerÃ³w MCP zdefiniowanych w Happier',
  mcpHappierEmptySubtitle: 'Zdefiniuj serwery MCP w ustawieniach, aby uÅ¼ywaÄ ich w sesjach.',
  mcpReasonActiveByDefault: 'DoÅÄczone domyÅlnie',
  mcpReasonForcedIncluded: 'Wymagane przez konfiguracjÄ',
  mcpReasonForcedExcluded: 'Wykluczone przez konfiguracjÄ',
  mcpReasonManagedDisabled: 'ZarzÄdzane serwery MCP sÄ wyÅÄczone',
  mcpReasonBindingDisabled: 'WyÅÄczone przez powiÄzanie serwera',
  mcpReasonAvailablePortable: 'Zgodne z tÄ sesjÄ',
  mcpReasonNotPortable: 'Niezgodne z tÄ sesjÄ',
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
    title: 'GÄstoÅÄ listy sesji',
    subtitle: 'Wybierz, jak sesje sÄ wyÅwietlane na pasku bocznym',
    detailed: 'SzczegÃ³Åowa',
    detailedDescription: 'PeÅnowymiarowe wiersze z awatarami i statusem',
    cozy: 'PoÅrednia',
    cozyDescription: 'Mniejsze wiersze z awatarami',
    narrow: 'WÄska',
    narrowDescription: 'WÄskie wiersze z mikroawatarami',
  },
} as const;

const plAcpCatalogSettingsExtension = {
    acpCatalog: 'Backendy ACP',
    acpCatalogSubtitle: 'ZarzÄdzaj wbudowanymi i wÅasnymi backendami ACP',
    acpCatalogBuiltIn: 'Wbudowany ACP',
    acpCatalogBuiltInFooter:
        'Wbudowane ogÃ³lne agenty ACP sÄ zdefiniowane we wspÃ³lnym katalogu i uruchamiane przez wspÃ³lne Årodowisko uruchomieniowe ACP.',
    acpCatalogBackends: 'WÅasne backendy',
    acpCatalogBackendsFooter:
        'KaÅ¼dy wÅasny backend to wybieralna definicja CLI zgodna z ACP, z wÅasnym uruchamianiem, ustawieniami domyÅlnymi i konfiguracjÄ uwierzytelniania.',
    acpCatalogBackendsEmptyTitle: 'Brak wÅasnych backendÃ³w ACP',
    acpCatalogBackendsEmptySubtitle: 'Dodaj backend, aby utworzyÄ wybieralny wÅasny backend ACP.',
    acpCatalogAddBackend: 'Dodaj backend ACP',
    acpCatalogAddBackendSubtitle: 'UtwÃ³rz wÅasny backend ACP',
    acpCatalogBackendEditorTitle: 'Backend ACP',
    acpCatalogBasics: 'Podstawy',
    acpCatalogLauncher: 'Uruchamianie',
    acpCatalogEnv: 'Årodowisko',
    acpCatalogAddEnv: 'Dodaj zmiennÄ ÅrodowiskowÄ',
    acpCatalogAddEnvSubtitle: 'Zapisuj wartoÅci dosÅowne lub podpinaj Zapisane Sekrety',
    acpCatalogEnvEmptyTitle: 'Brak zmiennych Årodowiskowych',
    acpCatalogEnvEmptySubtitle: 'Dodaj zmienne uruchomieniowe dla tego backendu.',
    acpCatalogAuth: 'Uwierzytelnianie',
    acpCatalogAuthSupport: 'ObsÅuga uwierzytelniania',
    acpCatalogAuthParser: 'Parser statusu',
    acpCatalogCapabilities: 'MoÅ¼liwoÅci',
    acpCatalogTransportProfile: 'Profil transportu',
    acpCatalogSupportsLoadSession: 'ObsÅuguje wznawianie sesji',
    acpCatalogSupportsModes: 'ObsÅuguje tryby',
    acpCatalogSupportsModels: 'ObsÅuguje modele',
    acpCatalogSupportsConfigOptions: 'ObsÅuguje opcje konfiguracji',
    acpCatalogPromptImageSupport: 'ObsÅuga obrazÃ³w w promptach',
    acpCatalogFieldId: 'ID',
    acpCatalogFieldName: 'Nazwa',
    acpCatalogFieldTitle: 'TytuÅ',
    acpCatalogFieldDescription: 'Opis',
    acpCatalogFieldCommand: 'Polecenie',
    acpCatalogFieldArgs: 'Argumenty (po jednym w wierszu)',
    acpCatalogMachineLoginKey: 'Klucz logowania maszyny',
    acpCatalogDocsUrl: 'Adres URL dokumentacji',
    acpCatalogLoginCommand: 'Polecenie logowania',
    acpCatalogLoginArgs: 'Argumenty logowania (po jednym w wierszu)',
    acpCatalogStatusCommand: 'Tokeny polecenia statusu (po jednym w wierszu)',
    acpCatalogDefaultMode: 'Tryb domyÅlny',
    acpCatalogDefaultModel: 'Model domyÅlny',
    acpCatalogDeleteBackendTitle: 'UsunÄÄ backend ACP?',
    acpCatalogDeleteBackendConfirm: ({ name }: { name: string }) => `UsunÄÄ "${name}"?`,
    acpCatalogValidationFailed: 'Ustawienia katalogu ACP sÄ nieprawidÅowe.',
} as const;

const acpCatalogTranslationExtension = {
  settings: plAcpCatalogSettingsExtension,
  newSession: {},
} as const;

const memoryEmbeddingsTranslationExtension = {
  status: {
    embeddingsTitle: 'Årodowisko osadzeÅ',
    embeddingsProviderTitle: 'Dostawca osadzeÅ',
    embeddingsModelTitle: 'Model osadzeÅ',
    embeddingsDisabled: 'Osadzenia sÄ wyÅÄczone',
    embeddingsReady: 'Osadzenia sÄ gotowe',
    embeddingsDownloading: 'Model osadzeÅ jest pobierany',
    embeddingsFallback: 'Osadzenia niedostÄpne, uÅ¼ywany jest tryb tylko tekstowy',
    embeddingsUnavailable: 'Osadzenia niedostÄpne',
    embeddingsError: 'Nie udaÅo siÄ zainicjowaÄ osadzeÅ',
    embeddingsProviderLocal: 'Model lokalny',
    embeddingsProviderOpenAiCompatible: 'Punkt koÅcowy zgodny z OpenAI',
  },
  embeddings: {
    groupTitle: 'Osadzenia',
    groupFooter:
      'Opcjonalnie: popraw ranking gÅÄbokiego wyszukiwania za pomocÄ lokalnego modelu lub wÅasnego punktu koÅcowego zgodnego z OpenAI.',
    mode: {
      title: 'Tryb osadzeÅ',
      options: {
        disabledTitle: 'WyÅÄczone',
        disabledSubtitle: 'UÅ¼ywaj tylko tekstowego rankingu dla gÅÄbokiego wyszukiwania',
        balancedTitle: 'ZrÃ³wnowaÅ¼ony',
        balancedSubtitle: 'Szybki sprawdzony lokalny preset',
        longContextTitle: 'DÅugi kontekst',
        longContextSubtitle: 'Lepszy dla wiÄkszych fragmentÃ³w rozmÃ³w',
        qualityTitle: 'JakoÅÄ',
        qualitySubtitle: 'DroÅ¼szy lokalny preset do oceny',
        customTitle: 'Niestandardowy',
        customSubtitle: 'Wybierz wÅasnego dostawcÄ i model',
      },
    },
    provider: {
      title: 'Dostawca',
      options: {
        localTitle: 'Model lokalny',
        localSubtitle: 'ZarzÄdzany przez Happier i pobierany przy pierwszym uÅ¼yciu',
        openAiCompatibleTitle: 'Punkt koÅcowy zgodny z OpenAI',
        openAiCompatibleSubtitle: 'UÅ¼yj wÅasnego serwera osadzeÅ i klucza API',
      },
    },
    notSet: 'Nie ustawiono',
    secretSet: 'Ustawiono',
    secretNotSet: 'Nie ustawiono',
    queryPrefixTitle: 'Prefiks zapytania',
    queryPrefixPromptBody: 'Opcjonalny prefiks dodawany do zapytaÅ uÅ¼ytkownika przed osadzeniem.',
    documentPrefixTitle: 'Prefiks dokumentu',
    documentPrefixPromptBody: 'Opcjonalny prefiks dodawany do indeksowanych fragmentÃ³w pamiÄci przed osadzeniem.',
    openAi: {
      baseUrlTitle: 'Bazowy URL',
      baseUrlPromptBody: 'WprowadÅº bazowy URL dla zgodnego z OpenAI endpoint osadzeÅ.',
      modelTitle: 'Model zdalny',
      modelPromptBody: 'WprowadÅº identyfikator modelu osadzeÅ, ktÃ³ry ma zostaÄ wysÅany do zdalnego endpointu.',
      apiKeyTitle: 'Klucz API',
      apiKeyPromptBody: 'WprowadÅº klucz API uÅ¼ywany przez zdalny endpoint osadzeÅ.',
      dimensionsTitle: 'Wymiary',
      dimensionsPromptBody: 'Opcjonalne nadpisanie wymiaru wyjÅciowego dla wspieranych endpointÃ³w.',
    },
    advanced: {
      ftsWeightTitle: 'Waga rankingu tekstowego',
      ftsWeightPromptBody: 'WzglÄdna waga rankingu peÅnotekstowego SQLite przy ÅÄczeniu wynikÃ³w.',
      embeddingWeightTitle: 'Waga rankingu osadzeÅ',
      embeddingWeightPromptBody: 'WzglÄdna waga podobieÅstwa osadzeÅ przy ÅÄczeniu wynikÃ³w.',
    },
  },
} as const;

const promptLibraryUxRefinementTranslationExtension = {
  pl: {
    promptsSubtitle: 'Wielokrotnego uÅ¼ytku dokumenty promptÃ³w',
    skillsSubtitle: 'Wielokrotnego uÅ¼ytku pakiety umiejÄtnoÅci',
    addPrompt: 'Dodaj nowy prompt',
    addPromptSubtitle: 'UtwÃ³rz nowy dokument promptu',
    addSkill: 'Dodaj nowÄ umiejÄtnoÅÄ',
    addSkillSubtitle: 'UtwÃ³rz nowy pakiet umiejÄtnoÅci',
    newTemplateSubtitle: 'UtwÃ³rz wielokrotnego uÅ¼ytku szablon slash',
    noPrompts: 'Brak promptÃ³w',
    noPromptsSubtitle: 'UtwÃ³rz prompt, aby zaczÄÄ budowaÄ szablony i dodatki do promptu systemowego.',
    noSkills: 'Brak umiejÄtnoÅci',
    noSkillsSubtitle: 'UtwÃ³rz pakiet umiejÄtnoÅci, aby ponownie uÅ¼ywaÄ instrukcji SKILL.md.',
    imported: 'Zaimportowane',
    builtIn: 'Wbudowane',
    general: 'OgÃ³lne',
    promptNameLabel: 'Nazwa promptu',
    promptContent: 'TreÅÄ promptu',
    skillNameLabel: 'Nazwa umiejÄtnoÅci',
    skillContent: 'TreÅÄ SKILL.md',
    supportingFiles: 'Pliki pomocnicze',
    supportingFilesEmptyTitle: 'Brak plikÃ³w pomocniczych',
    supportingFilesEmptySubtitle: 'Dodaj pliki wielokrotnego uÅ¼ytku, aby eksportowaÄ je razem z tÄ umiejÄtnoÅciÄ.',
    supportingFilesSaveFirstTitle: 'Najpierw zapisz tÄ umiejÄtnoÅÄ',
    supportingFilesSaveFirstSubtitle: 'UtwÃ³rz umiejÄtnoÅÄ, zanim dodasz pliki pomocnicze.',
    addSupportingFile: 'Dodaj plik pomocniczy',
    addSupportingFileSubtitle: 'UtwÃ³rz kolejny plik w tym pakiecie umiejÄtnoÅci',
    editSupportingFile: 'Edytuj plik pomocniczy',
    newSupportingFile: 'Nowy plik pomocniczy',
    supportingFilePathLabel: 'ÅcieÅ¼ka pliku',
    supportingFilePathPlaceholder: 'templates/review.md',
    supportingFileContent: 'ZawartoÅÄ pliku',
    supportingFileTextSubtitle: 'Plik tekstowy',
    supportingFileBinarySubtitle: 'Plik binarny Â· tylko eksport',
    deleteSupportingFileTitle: 'UsunÄÄ plik pomocniczy?',
    deleteSupportingFileConfirm: 'To usunie plik z pakietu umiejÄtnoÅci.',
    linkedAssetsCount: ({ count }: { count: number }) => `${count} eksport${count === 1 ? '' : 'y'}`,
    manageExternalAssets: 'ZarzÄdzaj zasobami zewnÄtrznymi',
    deleteLibraryItemTitle: 'UsunÄÄ element biblioteki?',
    deleteLibraryItemBody: 'To usunie element z biblioteki i odÅÄczy szablony lub dodatki do promptu systemowego, ktÃ³re go uÅ¼ywajÄ.',
    folders: 'Foldery',
    foldersSubtitle: 'PorzÄdkuj prompty i umiejÄtnoÅci w nazwanych folderach',
    addFolder: 'Dodaj folder',
    addFolderSubtitle: 'UtwÃ³rz folder wielokrotnego uÅ¼ytku dla elementÃ³w biblioteki',
    foldersEmptyTitle: 'Brak folderÃ³w',
    foldersEmptySubtitle: 'UtwÃ³rz folder, aby porzÄdkowaÄ prompty i umiejÄtnoÅci.',
    renameFolder: 'ZmieÅ nazwÄ folderu',
    deleteFolderTitle: 'UsunÄÄ folder?',
    deleteFolderBody: 'To usunie przypisanie folderu z promptÃ³w i umiejÄtnoÅci, ktÃ³re go uÅ¼ywajÄ.',
    folderUsageCount: ({ count }: { count: number }) => `${count} element${count === 1 ? '' : 'Ã³w'}`,
    folderLabel: 'Folder biblioteki',
    folderPlaceholder: 'Nazwa folderu',
    tagsLabel: 'Tagi',
    tagsPlaceholder: 'tag-jeden, tag-dwa',
    addToStackSubtitle: 'Wybierz prompt lub umiejÄtnoÅÄ do dodania tutaj',
    externalAssetsImportAction: 'Importuj',
    externalAssetsLinkedTo: ({ title }: { title: string }) => `PoÅÄczono z ${title}`,
    externalAssetsExportTarget: 'Cel',
    externalAssetsInstallMethod: 'SposÃ³b instalacji',
    externalAssetsInstallMethodCopy: 'Kopiuj pliki',
    externalAssetsInstallMethodCopySubtitle: 'Zapisuje samodzielnÄ kopiÄ w wybranym miejscu docelowym',
    externalAssetsInstallMethodSymlink: 'DowiÄzanie symboliczne (zalecane)',
    externalAssetsInstallMethodSymlinkSubtitle: 'ÅÄczy miejsce docelowe z kopiÄ zarzÄdzanÄ przez Happier, aby Åatwiej aktualizowaÄ',
    registriesAddGitSourceSubtitle: 'Dodaj repozytorium Git lub lokalny checkout jako ÅºrÃ³dÅo rejestru',
    registriesSourceTitleLabel: 'TytuÅ ÅºrÃ³dÅa',
    registriesSourceUrlLabel: 'URL repozytorium lub ÅcieÅ¼ka lokalna',
    registriesSearchLabel: 'Szukaj w rejestrze',
    registriesSearchPlaceholder: 'Szukaj umiejÄtnoÅci (np. design)',
    registriesItemSource: 'Repozytorium ÅºrÃ³dÅowe',
    registriesItemPath: 'ÅcieÅ¼ka rejestru',
    registriesItemFiles: 'Pliki pomocnicze',
    registriesItemPreview: 'PodglÄd SKILL.md',
    registriesItemPreviewUnavailable: 'Brak podglÄdu SKILL.md dla tego elementu rejestru.',
    registriesItemImportSubtitle: 'Importuj ten pakiet umiejÄtnoÅci do biblioteki Happier',
    registriesItemInstallAction: 'Zainstaluj na maszynie',
    registriesItemInstallConfirmTitle: 'ZainstalowaÄ element rejestru?',
    registriesItemInstallConfirmBody: 'To importuje umiejÄtnoÅÄ do biblioteki i instaluje jÄ w wybranym miejscu na maszynie.',
    templateTargetPromptLabel: 'Prompt docelowy',
    templateTargetPromptPlaceholder: 'Wybierz prompt',
    editSelectedPrompt: 'Edytuj wybrany prompt',
    editSelectedPromptDisabled: 'Najpierw wybierz prompt',
    templateNameLabel: 'Nazwa szablonu',
    templateTokenLabel: 'Komenda slash',
    templatesEmptyTitle: 'Brak szablonÃ³w',
    templatesEmptySubtitle: 'UtwÃ³rz szablon slash, aby szybko wstawiaÄ prompty.',
    librarySearchPlaceholder: 'Przeszukaj bibliotekÄ',
  },
} as const;

const sessionHandoffTranslationExtensions = {
  pl: {
    transferSessionData: {
      title: "PrzenieÅ dane sesji",
      subtitle: "Kopiuje historiÄ rozmowy tej sesji na drugi komputer. WyÅÄcz, jeÅli juÅ¼ tam jest.",
      checking: "Sprawdzanie obsÅugi na obu komputerachâ¦",
      agentRequiresTransfer: "Ten Agent wymaga przeniesienia danych sesji miÄdzy komputerami.",
      updateRequired: "Zaktualizuj Happier na obu komputerach, aby wyÅÄczyÄ tÄ opcjÄ.",
      sessionMissing: "Na komputerze docelowym nie ma historii tej sesji. WÅÄcz âPrzenieÅ dane sesjiâ i sprÃ³buj ponownie.",
      workspaceRequiresTransfer: "WÅÄcz âPrzenieÅ dane sesjiâ, aby kopiowaÄ lub synchronizowaÄ pliki obszaru roboczego.",
    },
    activeWarning: {
      title: 'Ta sesja nadal dziaÅa na tym urzÄdzeniu',
      message: 'Przekazanie zatrzyma tÄ sesjÄ na tym urzÄdzeniu przed przeniesieniem jej na wybrane urzÄdzenie.',
      confirm: 'PrzekaÅ¼ i zatrzymaj tutaj',
    },
    progress: {
      title: 'Przekazywanie sesji',
      message: 'Przygotowujemy maszynÄ docelowÄ i przenosimy stan sesji.',
      planned: 'Zaplanowane',
      transferred: 'PrzesÅane',
      remaining: 'PozostaÅo',
      timeline: {
        scanSource: 'Skanowanie ÅºrÃ³dÅa',
        plan: 'Planowanie zmian',
        transferBlobs: 'PrzesyÅanie plikÃ³w',
        stageTarget: 'Przygotowywanie celu',
        apply: 'Zastosowanie zmian',
        importSession: 'Importowanie sesji',
        finalize: 'Finalizowanie',
      },
    },
    failure: {
      title: 'Przekazanie sesji nie powiodÅo siÄ',
      message: 'Nie udaÅo siÄ ukoÅczyÄ przekazania. MoÅ¼esz sprÃ³bowaÄ ponownie.',
    },
    recovery: {
      title: 'Sesja zostaÅa zatrzymana tutaj przed ukoÅczeniem przekazania',
      messageAfterSourceStop:
        'Happier juÅ¼ zatrzymaÅ tÄ sesjÄ na tym urzÄdzeniu, ale nie mÃ³gÅ dokoÅczyÄ jej uruchamiania na urzÄdzeniu docelowym. Uruchom jÄ ponownie tutaj albo pozostaw zatrzymanÄ, dopÃ³ki nie przywrÃ³cisz urzÄdzenia docelowego.',
      restartOnSource: 'Uruchom ponownie na ÅºrÃ³dle',
      keepStopped: 'Pozostaw zatrzymanÄ',
    },
  },
} as const;

const settingsSessionHandoffTranslationExtensions = {
  pl: {
    title: 'Przekazanie sesji',
    groupTitle: 'Przekazanie sesji',
    groupFooter: 'Wybierz domyslne opcje przenoszenia sesji miedzy maszynami.',
    entrySubtitle: 'Otworz ustawienia przekazania',
    workspaceTransfer: {
      groupTitle: 'Przenoszenie obszaru roboczego',
      groupFooter: 'Zdecyduj, czy przekazanie ma kopiowac obszar roboczy i jak domyslnie obslugiwac konflikty.',
      title: 'Przenos obszar roboczy',
      enabledSubtitle: 'Domyslnie kopiuj obszar roboczy na maszyne docelowa.',
      disabledSubtitle: 'Domyslnie pozostaw obszar roboczy na maszynie docelowej bez zmian.',
      strategy: {
        title: 'Strategia przenoszenia obszaru roboczego',
        subtitle: 'Wybierz pelny zrzut obszaru roboczego albo synchronizacje tylko zmian.',
        transferSnapshotTitle: 'Przenies zrzut',
        transferSnapshotSubtitle: 'Wyeksportuj i przenies pelny zrzut obszaru roboczego.',
        syncChangesTitle: 'Synchronizuj zmiany',
        syncChangesSubtitle: 'Porownaj zrodlo z celem i zastosuj tylko potrzebne jednostronne zmiany.',
      },
    },
    conflictPolicy: {
      title: 'Polityka konfliktow obszaru roboczego',
      subtitle: 'Wybierz, co ma sie stac, gdy sciezka docelowa juz istnieje.',
      createSiblingCopyTitle: 'Utworz kopie obok',
      createSiblingCopySubtitle: 'Zachowaj istniejaca sciezke docelowa i utworz kopie obok na potrzeby przekazania.',
      replaceExistingTitle: 'Zastap istniejaca sciezke',
      replaceExistingSubtitle: 'Zastap istniejaca sciezke docelowa po potwierdzeniu.',
    },
    includeIgnoredMode: {
      title: 'Ignorowane pliki',
      subtitle: 'Wybierz, jak traktowac pliki ignorowane przez gita podczas przenoszenia obszaru roboczego.',
      excludeTitle: 'Pomin ignorowane pliki',
      excludeSubtitle: 'Domyslnie pomijaj ignorowane pliki.',
      includeSelectedTitle: 'Dolacz wybrane ignorowane pliki',
      includeSelectedSubtitle: 'Kopiuj tylko ignorowane sciezki pasujace do skonfigurowanych globow.',
      globsTitle: 'Globy dolaczania ignorowanych plikow',
      globsPlaceholder: 'dist/**, .env.local',
    },
    directTargetMode: {
      title: 'Tryb celu dla sesji direct',
      subtitle: 'Wybierz, co ma sie stac podczas przekazywania sesji direct.',
      groupTitle: 'Przekazanie sesji direct',
      groupFooter: 'Dotyczy tylko sytuacji, gdy sesja zrodlowa jest obecnie direct.',
      keepDirectTitle: 'Pozostaw direct',
      keepDirectSubtitle: 'Wznow sesje docelowa jako direct, jesli dostawca to obsluguje.',
      convertToPersistedTitle: 'PrzeksztaÅÄ w Happier',
      convertToPersistedSubtitle: 'Zaimportuj transkrypt i kontynuuj jako sesjÄ Happier.',
    },
  },
} as const;

/**
 * Polish plural helper function
 * Polish has 3 plural forms: one, few, many
 * @param options - Object containing count and the three plural forms
 * @returns The appropriate form based on Polish plural rules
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

  // Rule: 1 (but not 11)
  if (n === 1) return one;

  // Rule: 2-4 but not 12-14
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;

  // Rule: everything else (0, 5-19, 11, 12-14, etc.)
  return many;
}

/**
 * Polish translations for the Happier app
 * Must match the exact structure of the English translations
 */
export const pl: TranslationStructure = {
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
            composerAbortConfirm: 'PotwierdÅº przerwanie',
            composerFocus: 'Ustaw fokus na edytorze',
            composerSendImmediate: 'Alternatywne wysyÅanie (kolejka / sterowanie)',
            composerSendInterrupt: 'Przerwij i wyÅlij',
            composerSendAlternateAfterSend: "WyÅlij i rozpocznij kolejnÄ / otwÃ³rz",
            composerSendPending: 'WyÅlij do kolejki oczekujÄcych',
            commandPaletteOpen: 'OtwÃ³rz paletÄ poleceÅ',
            modeCycle: 'PrzeÅÄcz tryb',
            shortcutsHelpOpen: 'OtwÃ³rz pomoc skrÃ³tÃ³w',
            sessionNew: 'UtwÃ³rz nowÄ sesjÄ',
            sessionMruNext: 'NastÄpna ostatnia sesja',
            sessionMruPrevious: 'Poprzednia ostatnia sesja',
            sessionVisibleNext: 'NastÄpna widoczna sesja',
            sessionVisiblePrevious: 'Poprzednia widoczna sesja',
            sessionsRowMoveUp: 'Move selected row up',
            sessionsRowMoveDown: 'Move selected row down',
            sessionsRowMoveToFolder: 'Move selected row to folder',
            sessionsRowMoveToWorkspaceRoot: 'Move selected row to workspace root',
            sessionsSelectionToggleFocused: 'Wybierz sesjÄ w fokusie',
            sessionsSelectionExtendUp: 'Rozszerz zaznaczenie sesji w gÃ³rÄ',
            sessionsSelectionExtendDown: 'Rozszerz zaznaczenie sesji w dÃ³Å',
            sessionsSelectionSelectAll: 'Wybierz wszystkie widoczne sesje',
            sessionsSelectionClear: 'WyczyÅÄ zaznaczenie sesji',
            settingsOpen: 'OtwÃ³rz ustawienia',
            transcriptScrollBottom: 'PrzewiÅ transkrypcjÄ na dÃ³Å',
            transcriptScrollPageDown: 'PrzewiÅ transkrypcjÄ stronÄ w dÃ³Å',
            transcriptScrollPageUp: 'PrzewiÅ transkrypcjÄ stronÄ w gÃ³rÄ',
            transcriptScrollTop: 'PrzewiÅ transkrypcjÄ na gÃ³rÄ',
        },
    },

  tabs: {
    // Tab navigation labels
    inbox: "Skrzynka",
    friends: "Przyjaciele",
    sessions: "Sesje",
    settings: "Ustawienia",
  },

  transcript: {

    quote: {

      action: 'Cytuj',

      actionA11y: 'Zacytuj zaznaczony tekst w wiadomoÅci',

    },

    selection: {

      enterA11y: 'WÅÄcz tryb zaznaczania',

      exitA11y: 'WyÅÄcz tryb zaznaczania',

      rowA11y: ({ role, preview }: { role: string; preview: string }) => `${role}: ${preview}`,

      selectedCount: ({ count }: { count: number }) => count === 1 ? '1 wiadomoÅÄ zaznaczona' : `${count} wiadomoÅci zaznaczono`,

      selectAll: 'Zaznacz wszystko',

      deselectAll: 'Odznacz wszystko',

      cancel: 'Anuluj',

      copy: 'Kopiuj',

      copyA11y: ({ count }: { count: number }) => count === 1 ? 'Skopiuj 1 wiadomoÅÄ' : `Skopiuj ${count} wiadomoÅci`,

      send: 'WyÅlij',

      sendA11y: ({ count }: { count: number }) => count === 1 ? 'WyÅlij 1 wiadomoÅÄ do innej sesji' : `WyÅlij ${count} wiadomoÅci do innej sesji`,

      copySuccess: 'Skopiowano',

      copyFailed: 'Kopiowanie nie powiodÅo siÄ',

      sendTo: {

        modalTitle: 'WyÅlij do sesji',

        modalSubtitle: 'Dodaj wybrane wiadomoÅci do szkicu innej sesji',

        newSession: 'Nowa sesja',

        newSessionSubtitle: 'Dodaj do szkicu nowej sesji',

        searchPlaceholder: 'Szukaj sesji...',

        noResults: 'Brak pasujÄcych sesji',

        currentExcluded: 'BieÅ¼Äca sesja nie jest pokazana',

        preview: 'PodglÄd',

        previewNote: 'To pojawi siÄ w polu tworzenia wiadomoÅci sesji docelowej',

        addNote: 'Dodaj notatkÄ (opcjonalnie)',

        addNotePlaceholder: 'Wpisz notatkÄ do dodania na poczÄtku...',

        send: 'WyÅlij',

        cancel: 'Anuluj',

        sendFailed: 'Nie udaÅo siÄ wysÅaÄ',

        sendSuccessNavigating: 'WysÅano â otwieranie sesji',

      },

    },

    progress: {

      catchingUp: 'Nadrabianie zalegÅoÅciâ¦',

    },

    unsupportedContent: {
      unparsedUserMessage: 'Nieprzeanalizowana wiadomoÅÄ uÅ¼ytkownika',
      unparsedAgentMessage: 'Nieprzeanalizowana wiadomoÅÄ asystenta',
      unsupportedAgentOutput: 'NieobsÅugiwane wyjÅcie',
      unsupportedTranscriptRecord: 'NieobsÅugiwany rekord',
    },

  },


  inbox: {
    // Inbox screen
    emptyTitle: "Wszystko jest na bieÅ¼Äco",
    emptyDescription: "Nie ma teraz oczekujÄcych prÃ³Åb ani aktualizacji.",
    approvals: "Zatwierdzenia",
    permissions: "Uprawnienia",
    errors: "BÅÄdy",
    markAllRead: "Oznacz wszystkie jako przeczytane",
    openInbox: "OtwÃ³rz skrzynkÄ odbiorczÄ",
    updates: "AktywnoÅÄ",
    actionOperations: {
      sections: { inProgress: "W toku", needsAttention: "Wymaga uwagi", recent: "Ostatnie" },
      clearRecent: "WyczyÅÄ ostatnie",
      status: { accepted: "PrzyjÄto", running: "W toku", succeeded: "ZakoÅczono", failed: "Niepowodzenie", cancelled: "Anulowano", reconnecting: "Ponowne ÅÄczenie", unavailable: "Status niedostÄpny", setupNeedsAttention: "Sesja utworzona; konfiguracja wymaga uwagi" },
      empty: "DÅugotrwaÅe dziaÅania pojawiÄ siÄ tutaj.",
      openHint: "Otwiera szczegÃ³Åy dziaÅania",
      stop: "Zatrzymaj",
      dismiss: "Ukryj",
      stopFailed: "Nie udaÅo siÄ zatrzymaÄ tej operacji. MoÅ¼e nadal trwaÄ.",
      detail: { status: "Stan", progress: "PostÄp", error: "BÅÄd", warning: "OstrzeÅ¼enie", result: "Wynik", recoveryReference: "Identyfikator odzyskiwania" },
    },
  },

  approvals: {
    title: "Zatwierdzenie",
    untitled: "Zatwierdzenie bez tytuÅu",
    details: "SzczegÃ³Åy",
    fieldStatus: "Stan",
    fieldAction: "Akcja",
    fieldFailureReason: "Przyczyna niepowodzenia",
    approve: "ZatwierdÅº",
    reject: "OdrzuÄ",
    loadError: "Nie udaÅo siÄ wczytaÄ zatwierdzenia.",
    decisionError: "Nie udaÅo siÄ zaktualizowaÄ zatwierdzenia.",
    confirmApproveTitle: "ZatwierdziÄ proÅbÄ?",
    confirmApproveBody: "Spowoduje to wykonanie Å¼Ädanej akcji.",
    confirmRejectTitle: "OdrzuciÄ proÅbÄ?",
    confirmRejectBody: "Spowoduje to odrzucenie proÅby.",
    status: {
      open: "Oczekuje",
      approved: "Zatwierdzone",
      rejected: "Odrzucone",
      executed: "Wykonane",
      failed: "Nieudane",
      canceled: "Anulowane",
    },
  },

  promptLibrary: {
    sections: "Sekcje",
    library: "Biblioteka",
    librarySubtitle: "ZarzÄdzaj promptami i umiejÄtnoÅciami",
    create: "UtwÃ³rz",
    newPrompt: "Nowy prompt",
    newSkill: "Nowa umiejÄtnoÅÄ",
    prompts: "Prompty",
    skills: "UmiejÄtnoÅci",
    untitledPrompt: "Prompt bez tytuÅu",
    untitledSkill: "UmiejÄtnoÅÄ bez tytuÅu",
    origin: "Pochodzenie",
    schema: "Schemat",
    editPrompt: "Edytuj prompt",
    editSkill: "Edytuj umiejÄtnoÅÄ",
    titlePlaceholder: "TytuÅ",
	    saveError: "Nie udaÅo siÄ zapisaÄ.",
	    templates: "Szablony",
	    templatesSubtitle: "TwÃ³rz i zarzÄdzaj szablonami /slash",
	    newTemplate: "Nowy szablon",
	    stacks: "Stosy",
	    stacksSubtitle: "DoÅÄczaj prompty i umiejÄtnoÅci do sesji i profili",
        externalAssets: "Zasoby zewnÄtrzne",
        externalAssetsSubtitle: "Importuj umiejÄtnoÅci i zasoby promptÃ³w z podÅÄczonych maszyn",
        externalAssetsContext: "Kontekst odkrywania",
        externalAssetsMachine: "Maszyna",
        externalAssetsScope: "Zakres",
        externalAssetsProjectScope: "Projekt",
        externalAssetsProjectScopeSubtitle: "Odkrywaj zasoby w ÅcieÅ¼ce obszaru roboczego",
        externalAssetsUserScope: "UÅ¼ytkownik",
        externalAssetsUserScopeSubtitle: "Odkrywaj zasoby w folderach uÅ¼ytkownika",
        externalAssetsProjectDirectory: "Katalog projektu",
        externalAssetsProjectDirectoryRequired: "Wybierz katalog projektu przed importem lub eksportem zasobÃ³w o zakresie projektu.",
        externalAssetsRefresh: "OdÅwieÅ¼ zasoby zewnÄtrzne",
        externalAssetsRefreshSubtitle: "Odkrywaj zasoby promptÃ³w dla wybranej maszyny i zakresu",
        externalAssetsTypes: "Typy zasobÃ³w",
        externalAssetsNoMachine: "Wybierz maszynÄ, aby kontynuowaÄ.",
        externalAssetsNoTypes: "Brak typÃ³w zasobÃ³w zewnÄtrznych",
        externalAssetsNoTypesSubtitle: "Ta maszyna nie udostÄpnia jeszcze adapterÃ³w zasobÃ³w promptÃ³w.",
        externalAssetsNoItems: "Nie znaleziono zasobÃ³w zewnÄtrznych",
        externalAssetsNoItemsSubtitle: "OdÅwieÅ¼ po wybraniu maszyny, zakresu lub katalogu.",
        externalAssetsUnsupportedImport: "Tutaj moÅ¼na importowaÄ tylko zasoby promptÃ³w oparte na bundle.",
        externalAssetsExportTitle: "Eksportuj zasÃ³b zewnÄtrzny",
        externalAssetsExportOptions: "Opcje eksportu",
        externalAssetsExportType: "Typ zasobu",
        externalAssetsExportAction: "Eksportuj",
        externalAssetsExportConfirmTitle: "WyeksportowaÄ zasÃ³b zewnÄtrzny?",
        externalAssetsExportConfirmBody: "Spowoduje to zapisanie wybranego zasobu promptu w lokalizacji zewnÄtrznej.",
        externalAssetsExportTargetPathPlaceholder: "ÅcieÅ¼ka docelowa (np. review/code.md)",
        externalAssetsExportTargetNamePlaceholder: "Nazwa docelowa (np. reviewer)",
        externalAssetsDeleteConfirmTitle: "UsunÄÄ zasÃ³b zewnÄtrzny?",
        externalAssetsDeleteConfirmBody: "Spowoduje to usuniÄcie poÅÄczonego zasobu zewnÄtrznego z dysku.",
        externalAssetsLinkedTitle: "PoÅÄczony zasÃ³b zewnÄtrzny",
        registries: "Rejestry",
        registriesSubtitle: "PrzeglÄdaj rejestry umiejÄtnoÅci i importuj bundlowane pakiety do biblioteki",
        registriesContext: "Kontekst rejestru",
        registriesNoMachine: "Wybierz maszynÄ, aby kontynuowaÄ.",
        registriesRefresh: "OdÅwieÅ¼ rejestry",
        registriesRefreshSubtitle: "Wczytaj wbudowane i skonfigurowane ÅºrÃ³dÅa rejestrÃ³w dla wybranej maszyny",
        registriesAddGitSource: "Dodaj ÅºrÃ³dÅo Git",
        registriesAddGitSourceAction: "Zapisz ÅºrÃ³dÅo Git",
        registriesAddGitSourceActionSubtitle: "Zapisz to repozytorium jako ÅºrÃ³dÅo rejestru",
        registriesAddGitSourceError: "Dodaj zarÃ³wno tytuÅ, jak i adres URL repozytorium.",
        registriesSourceTitlePlaceholder: "TytuÅ ÅºrÃ³dÅa",
        registriesSourceUrlPlaceholder: "Adres URL repozytorium lub ÅcieÅ¼ka lokalna",
        registriesSources: "Å¹rÃ³dÅa",
        registriesNoSources: "Nie wczytano ÅºrÃ³deÅ rejestru",
        registriesNoSourcesSubtitle: "Dodaj ÅºrÃ³dÅo Git lub odÅwieÅ¼, aby wczytaÄ wbudowane ÅºrÃ³dÅa.",
        registriesItems: "Elementy rejestru",
        registriesNoItems: "Brak elementÃ³w rejestru",
        registriesNoItemsSubtitle: "Wybierz ÅºrÃ³dÅo, aby przeskanowaÄ dostÄpne umiejÄtnoÅci.",
	    editTemplate: "Edytuj szablon",
    tokenPlaceholder: "Token (np. /daily)",
    codingStack: "Stos kodowania",
    codingStackSubtitle: "Stosowany w sesjach kodowania",
    voiceStack: "Stos gÅosu",
    voiceStackSubtitle: "Stosowany w Happier Voice",
    profileStacks: "Stosy profili",
    profileStacksSubtitle: ({ count }: { count: number }) => {
      if (count === 1) return "1 profil";
      const mod10 = count % 10;
      const mod100 = count % 100;
      if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${count} profile`;
      return `${count} profili`;
    },
    profileStackCount: ({ count }: { count: number }) => {
      if (count === 1) return "1 element";
      const mod10 = count % 10;
      const mod100 = count % 100;
      if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${count} elementy`;
      return `${count} elementÃ³w`;
    },
    noProfilesTitle: "Brak profili",
    noProfilesSubtitle: "UtwÃ³rz profil, aby uÅ¼ywaÄ stosÃ³w profili.",
    stackEntries: "Pozycje stosu",
    stackPlacementSkill: "Instrukcje umiejÄtnoÅci",
    stackPlacementComposer: "Wstaw do kompozytora",
    stackPlacementSystem: "Dodaj do systemu",
    stackEmptyTitle: "Ten stos jest pusty",
    stackEmptySubtitle: "Dodaj prompty lub umiejÄtnoÅci, aby zaczÄÄ.",
    actions: "Akcje",
    addToStack: "Dodaj do stosu",
    stackAlreadyContainsPrompt: "Ten stos juÅ¼ zawiera ten element.",
    stackPickerNoPrompts: "Brak promptÃ³w.",
    stackPickerNoSkills: "Brak umiejÄtnoÅci.",
    removeFromStack: "UsunÄÄ ze stosu?",
    removeFromStackConfirm: "To usunie element ze stosu.",
    deleteTemplate: "UsunÄÄ szablon?",
    deleteTemplateConfirm: "To usunie szablon.",
    templateTokenReserved: "Ten token jest zarezerwowany.",
    templateTokenConflictsWithAction: "Ten token koliduje z wbudowanÄ akcjÄ.",
    templateTokenDuplicate: "Ten token jest juÅ¼ uÅ¼ywany.",
    templateTarget: "Docelowy prompt",
    templateBehavior: "Zachowanie",
    templateBehaviorInsert: "Wstaw",
    templateBehaviorInsertOnSend: "Wstaw przy wysyÅaniu",
    templateBehaviorInsertAndSend: "Wstaw i wyÅlij",
    templateAllowArgs: "ZezwÃ³l na argumenty",
    templateAllowArgsSubtitle: "JeÅli wÅÄczone, tekst po tokenie jest przekazywany jako $args.",
        ...promptLibraryUxRefinementTranslationExtension.pl,
  },

    runs: {
      title: "Uruchomienia",
      empty: "Brak uruchomieÅ.",
        showFinished: "PokaÅ¼ zakoÅczone",
        unknownMachine: "Nieznana maszyna",
        failedToLoad: "Nie udaÅo siÄ wczytaÄ uruchomieÅ",
        noMachinesAvailable: "Brak dostÄpnych maszyn.",
        groupLabel: ({ groupId }: { groupId: string }) => `Grupa ${groupId}`,
        serverTitle: ({ serverId }: { serverId: string }) => `Serwer ${serverId}`,
        machinesSubtitle: "Maszyny",
        openMachine: "OtwÃ³rz maszynÄ",
        a11y: {
          toggleFinished: "PrzeÅÄcz zakoÅczone uruchomienia",
          refresh: "OdÅwieÅ¼ uruchomienia",
        },
        openSession: "OtwÃ³rz sesjÄ",
        sessionTitle: ({ sessionId }: { sessionId: string }) => `Sesja ${sessionId}`,
        runLabel: ({ runId }: { runId: string }) => `uruchomienie ${runId}`,
        detail: {
          pid: ({ pid }: { pid: number }) => `PID ${pid}`,
          cpu: ({ percent }: { percent: string }) => `${percent}% CPU`,
          memory: ({ megabytes }: { megabytes: number }) => `${megabytes} MB`,
        },
        runDetails: {
          failedToLoad: "Nie udaÅo siÄ wczytaÄ uruchomienia",
          latestToolResultTitle: "Ostatni wynik narzÄdzia",
          a11y: {
            refreshRun: "OdÅwieÅ¼ uruchomienie",
          },
        },
        stop: {
          stopRunA11y: "Zatrzymaj uruchomienie",
          stopLabel: "Zatrzymaj uruchomienie",
          stoppingLabel: "Zatrzymywanieâ¦",
          stopRunFailedTitle: "Nie udaÅo siÄ zatrzymaÄ uruchomienia",
          stopRunFailedBody:
            "Zatrzymanie tego uruchomienia przez RPC sesji nie powiodÅo siÄ. Czy chcesz zatrzymaÄ caÅy proces sesji? To jest destrukcyjne i zatrzyma wszystkie uruchomienia w tej sesji.",
          stopSession: "Zatrzymaj sesjÄ",
          failedToStopRun: "Nie udaÅo siÄ zatrzymaÄ uruchomienia",
          failedToStopSession: "Nie udaÅo siÄ zatrzymaÄ sesji",
        },
        send: {
          placeholder: "WyÅlij do uruchomieniaâ¦",
          a11y: {
            sendToRun: "WyÅlij do uruchomienia",
          },
          sendLabel: "WyÅlij",
          sendingLabel: "WysyÅanieâ¦",
          failedToSend: "Nie udaÅo siÄ wysÅaÄ",
        },
        delivery: {
          title: "SposÃ³b wysyÅki",
          cardDelivery: ({ label }: { label: string }) => `SposÃ³b wysyÅki: ${label}`,
          steerLabel: "Steruj",
          steerHelp: "WyÅlij wiadomoÅÄ sterujÄcÄ, gdy uruchomienie jest zajÄte (jeÅli obsÅugiwane).",
          interruptLabel: "Przerwij",
          interruptHelp: "Anuluj bieÅ¼ÄcÄ turÄ, a nastÄpnie wyÅlij wiadomoÅÄ jako nowÄ turÄ.",
          promptLabel: "Polecenie",
        },
    },

    sessionLog: {
      title: "Dziennik sesji",
      devModeRequiredTitle: "Wymagany jest tryb deweloperski",
      devModeRequiredBody:
        "WÅÄcz tryb deweloperski w ustawieniach, aby zobaczyÄ logi sesji.",
      logPathTitle: "ÅcieÅ¼ka logu",
      unavailable: "NiedostÄpne",
      logPathCopyLabel: "ÅcieÅ¼ka dziennika sesji",
      refreshTailTitle: "OdÅwieÅ¼ koniec logu",
      refreshTailSubtitle: ({ maxBytes }: { maxBytes: string }) =>
        `Odczytaj ostatnie ${maxBytes} bajtÃ³w`,
      copyVisibleTitle: "Skopiuj widoczny log",
      copyVisibleSubtitleLoaded:
        "Skopiuj bieÅ¼Äcy fragment do schowka",
      copyVisibleSubtitleEmpty: "Nie wczytano treÅci logu",
      copyLogLabel: "Dziennik sesji",
      statusTitle: "Status logu",
      readErrorTitle: "BÅÄd odczytu",
      tailTitle: "Koniec logu",
      tailTitleTruncated: "Koniec logu (uciÄty)",
      noOutputYet: "(Brak wyjÅcia logu)",
      readFailed: "Nie udaÅo siÄ odczytaÄ dziennika sesji",
    },

  automations: {
    openA11y: "OtwÃ³rz automatyzacje",
    gate: {
      disabledTitle: "Automatyzacje sÄ wyÅÄczone",
      disabledBody:
        "WÅÄcz je w Ustawieniach, a nastÄpnie wÅÄcz Eksperymenty i Automatyzacje.",
    },
    edit: {
      title: "Edytuj automatyzacjÄ",
      saveAutomationLabel: "Zapisz automatyzacjÄ",
      messageLabel: "WIADOMOÅÄ",
      messagePlaceholder: "WiadomoÅÄ do wysÅania",
      messageHelpText:
        "Ta wiadomoÅÄ zostanie dodana do kolejki w sesji jako oczekujÄca wiadomoÅÄ uÅ¼ytkownika.",
      updateFailed: "Nie udaÅo siÄ zaktualizowaÄ automatyzacji.",
      loadTemplateFailed: "Nie udaÅo siÄ wczytaÄ szablonu automatyzacji.",
    },
    form: {
      groupAutomationTitle: "Automatyzacja",
      groupScheduleTitle: "Harmonogram",
      toggleEnableTitle: "WÅÄcz automatyzacjÄ",
      toggleEnableSubtitle:
        "UtwÃ³rz ten nowy szablon sesji jako zaplanowanÄ automatyzacjÄ zamiast uruchamiaÄ od razu.",
      toggleEnabledTitle: "WÅÄczone",
      toggleEnabledSubtitle:
        "Gdy wyÅÄczone, Å¼adne zaplanowane uruchomienia nie zostanÄ wykonane.",
      labels: {
        name: "NAZWA",
        descriptionOptional: "OPIS (OPCJONALNIE)",
        everyMinutes: "CO ILE (MINUT)",
        cronExpression: "WYRAÅ»ENIE CRON",
        timezoneOptional: "STREFA CZASOWA (OPCJONALNIE)",
      },
      placeholders: {
        name: "Podsumuj ostatniÄ aktywnoÅÄ",
        description: "Notatki dla siebie",
        everyMinutes: "60",
        cronExpression: "*/5 * * * *",
        timezone: "UTC lub America/New_York",
      },
      schedule: {
        intervalTitle: "InterwaÅ",
        intervalSubtitle: "Uruchamiaj co N minut.",
        cronTitle: "WyraÅ¼enie cron",
        cronSubtitle: "Zaawansowane wyraÅ¼enie harmonogramu.",
        manualTitle: "RÄcznie",
        manualSubtitle: "Uruchamiaj tylko po wyzwoleniu z aplikacji, API lub CLI.",
        cronHelpText:
          "Standardowy cron 5âpolowy: minuta godzina dzieÅ-miesiÄca miesiÄc dzieÅ-tygodnia.",
      },
      sentence: {
        run: "Uruchom",
        every: "co",
        onSchedule: "wedÅug harmonogramu",
        runEvery: "Uruchamiaj co",
        minutes: "minut",
        presets: "Presety",
        intervalUnits: {
          minutes: "Minuty",
          hours: "Godziny",
          days: "Dni",
        },
        cronFieldGuide: {
          minute: "Minuta",
          hour: "Godzina",
          dayOfMonth: "DzieÅ",
          month: "MiesiÄc",
          weekday: "DzieÅ tyg.",
        },
        useCron: "UÅ¼yj wyraÅ¼enia cron",
        useInterval: "PrzeÅÄcz na interwaÅ",
        addNotes: "Dodaj notatki",
        notes: "NOTATKI",
        localTimezone: "czas lokalny",
        scheduleControlA11y: "Edytuj harmonogram automatyzacji",
        intervalValue: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `${minutes / (24 * 60)} dni`;
          if (minutes === 60) return "1 godzina";
          if (minutes % 60 === 0) return `${minutes / 60} godz.`;
          return `${minutes} min`;
        },
        intervalCadence: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `co ${minutes / (24 * 60)} dni`;
          if (minutes === 60) return "co godzinÄ";
          if (minutes % 60 === 0) return `co ${minutes / 60} godz.`;
          return `co ${minutes} min`;
        },
        cronPresets: {
          weekdays9am: "Dni robocze o 9:00",
          hourly: "Co godzinÄ",
          monday9am: "PoniedziaÅek o 9:00",
          dailyMidnight: "Codziennie o pÃ³Ånocy",
        },
        cronCadences: {
          weekdays9am: "w dni robocze o 9:00",
          hourly: "co godzinÄ",
          monday9am: "w poniedziaÅki o 9:00",
          dailyMidnight: "codziennie o pÃ³Ånocy",
        },
        cronCadenceExpression: ({ expression }: { expression: string }) => `wedÅug harmonogramu cron ${expression}`,
        timezone: ({ timezone }: { timezone: string }) => `Strefa czasowa: ${timezone}`,
      },
    },
    session: {
      emptyTitle: "Brak automatyzacji",
      emptyBody:
        "Dodaj automatyzacjÄ, aby dodawaÄ do kolejki zaplanowane wiadomoÅci w tej sesji.",
      addAutomation: "Dodaj automatyzacjÄ",
      failedToLoad: "Nie udaÅo siÄ wczytaÄ automatyzacji.",
    },
    screen: {
      emptyTitle: "Brak automatyzacji",
      emptyBody:
        "UtwÃ³rz jÄ z poziomu nowej sesji, aby uruchamiaÄ zaplanowane sesje na swoich maszynach.",
      createAutomationA11y: "UtwÃ³rz automatyzacjÄ",
    },
    detail: {
      invalidId: "NieprawidÅowy identyfikator automatyzacji.",
      notFound: "Nie znaleziono automatyzacji.",
      unknownDate: "Nieznane",
      notScheduled: "Nie zaplanowano",
      overviewGroupTitle: "PrzeglÄd",
      overview: {
        nameTitle: "Nazwa",
        scheduleTitle: "Harmonogram",
        statusTitle: "Stan",
        nextRunTitle: "NastÄpne uruchomienie",
      },
      status: {
        active: "Aktywna",
        paused: "Wstrzymana",
      },
      actionsGroupTitle: "Akcje",
      runNowTitle: "Uruchom teraz",
      runNowQueuedBadge: "W kolejce",
      runNowQueuedLine: "W kolejce.",
      runNowQueuedSubtitle:
        "W kolejce. Przypisany demon uruchomi jÄ, gdy bÄdzie dostÄpny.",
      pauseAutomation: "Wstrzymaj automatyzacjÄ",
      resumeAutomation: "WznÃ³w automatyzacjÄ",
      editAutomation: "Edytuj automatyzacjÄ",
      deleteAutomation: "UsuÅ automatyzacjÄ",
      deleteConfirmTitle: "UsuÅ automatyzacjÄ",
      deleteConfirmMessage: "Ta automatyzacja i jej harmonogram zostanÄ usuniÄte.",
      deleteConfirmButton: "UsuÅ",
      machineAssignmentsTitle: "Przypisania maszyn",
      machineAssignmentsFooter:
        "WÅÄcz co najmniej jednÄ maszynÄ, aby automatyzacja mogÅa siÄ uruchamiaÄ.",
      refreshFailed: "Nie udaÅo siÄ odÅwieÅ¼yÄ automatyzacji.",
      runFailed: "Nie udaÅo siÄ uruchomiÄ automatyzacji.",
      deleteFailed: "Nie udaÅo siÄ usunÄÄ automatyzacji.",
      assignmentsUpdateFailed: "Nie udaÅo siÄ zaktualizowaÄ przypisaÅ maszyn.",
      recentRunsTitle: "Ostatnie uruchomienia",
      runMeta: {
        scheduled: ({ time }: { time: string }) => `Zaplanowano: ${time}`,
        updated: ({ time }: { time: string }) => `Zaktualizowano: ${time}`,
        error: ({ message }: { message: string }) => `BÅÄd: ${message}`,
      },
    },
    create: {
      defaultName: "Zaplanowana wiadomoÅÄ",
      createFailed: "Nie udaÅo siÄ utworzyÄ automatyzacji.",
      unavailableGroupTitle: "NiedostÄpne",
      cannotCreateForSession: "Nie moÅ¼na utworzyÄ automatyzacji dla tej sesji",
      sessionNotFound: "Nie znaleziono sesji.",
      missingMachineId: "Ta sesja nie ma identyfikatora maszyny.",
      missingResumeKey:
        "Ta sesja nie ma jeszcze wczytanego klucza szyfrowania do wznawiania.",
      createButtonTitle: "UtwÃ³rz automatyzacjÄ",
    },
  },

  appCrash: {
      saveDiagnostics: "Zapisz diagnostykÄ",
      diagnosticsSaveFailed: "Nie udaÅo siÄ zapisaÄ diagnostyki. SzczegÃ³Åy awarii sÄ nadal dostÄpne. SprÃ³buj ponownie lub je skopiuj.",
    copyFailed: "Nie udaÅo siÄ skopiowaÄ szczegÃ³ÅÃ³w awarii. SprÃ³buj ponownie.",
    discardFailed: "Nie udaÅo siÄ odrzuciÄ zapisanej awarii. SprÃ³buj ponownie.",
    restartWithoutReport: "Uruchom ponownie bez zapisywania",
    reportSaveFailed: "Nie udaÅo siÄ zapisaÄ szczegÃ³ÅÃ³w awarii. Skopiuj je przed ponownym uruchomieniem lub sprÃ³buj zgÅosiÄ awariÄ ponownie.",
    savedReportNotice: "Zapisana awaria jest pokazana poniÅ¼ej. SprawdÅº i edytuj jÄ przed wysÅaniem. Pozostanie na tym urzÄdzeniu do wysÅania lub odrzucenia.",
    discardSavedReport: "OdrzuÄ zapisanÄ awariÄ",
    stackTruncated: "Stos skrÃ³cony dla tego pola. PeÅna awaria pozostaje zapisana na tym urzÄdzeniu.",
    title: "CoÅ poszÅo nie tak",
    subtitle:
      "W Happier wystÄpiÅ nieoczekiwany bÅÄd. MoÅ¼esz ponownie uruchomiÄ interfejs aplikacji lub skopiowaÄ szczegÃ³Åy dla pomocy.",
    detailsTitle: "SzczegÃ³Åy bÅÄdu",
    restart: "Uruchom ponownie",
    restartAndReportIssue: "Uruchom ponownie i zgÅoÅ bÅÄd",
    copyDetails: "Kopiuj szczegÃ³Åy bÅÄdu",
  },

  webCryptoGate: {
    title: "Wymagane jest bezpieczne poÅÄczenie",
    subtitle:
      "Ta strona wymaga WebCrypto, aby chroniÄ Twoje dane. WebCrypto nie jest dostÄpne dla tego ÅºrÃ³dÅa, poniewaÅ¼ przeglÄdarki wymagajÄ bezpiecznego kontekstu.",
    howToFix: "Jak naprawiÄ",
    fixHttps: "OtwÃ³rz UI przez HTTPS (zalecane).",
    fixTunnel:
      "JeÅli potrzebujesz dostÄpu z LAN, uÅ¼yj tunelu HTTPS lub reverse proxy z TLS.",
    fixLocalhost:
      "JeÅli jesteÅ na tej samej maszynie, uÅ¼yj http://localhost (loopback jest traktowany jako bezpieczny).",
    currentOrigin: "BieÅ¼Äce ÅºrÃ³dÅo",
    secureContext: "Bezpieczny kontekst",
    copyDetails: "Kopiuj szczegÃ³Åy",
    reload: "OdÅwieÅ¼",
  },

  common: {
    // Simple string constants
    add: "Dodaj",
    edit: "Edytuj",
    duplicate: "Duplikuj",
    actions: "Akcje",
    moreActions: "WiÄcej dziaÅaÅ",
    moreActionsHint: "Otwiera menu z dodatkowymi dziaÅaniami",
    cancel: "Anuluj",
    close: "Zamknij",
    minimizeWindow: "Minimalizuj okno",
    maximizeWindow: "Maksymalizuj okno",
    restoreWindow: "PrzywrÃ³Ä okno",
    closeWindow: "Zamknij okno",
    dismissKeyboard: 'Ukryj klawiaturÄ',
      open: "OtwÃ³rz",
      done: "Gotowe",
      reorder: "ZmieÅ kolejnoÅÄ",
      moveUp: "PrzenieÅ w gÃ³rÄ",
      moveDown: "PrzenieÅ w dÃ³Å",
      authenticate: "Uwierzytelnij",
      save: "Zapisz",
    saveAs: "Zapisz jako",
		    error: "BÅÄd",
		    success: "Sukces",
		    info: "Informacje",
		    comingSoon: "WkrÃ³tce",
		    ok: "OK",
		    continue: "Kontynuuj",
		    back: "Wstecz",
        previous: "Poprzedni",
        next: "NastÄpny",
	    start: "Rozpocznij",
	    create: "UtwÃ³rz",
      rename: "ZmieÅ nazwÄ",
      remove: "UsuÅ",
      update: "Aktualizuj",
      commit: "ZatwierdÅº",
      history: "Historia",
      applied: "Zastosowano",
      signOut: "Wyloguj siÄ",
      keep: "Zachowaj",
      use: "UÅ¼yj",
      reset: "Resetuj",
    logout: "Wyloguj",
    yes: "Tak",
    no: "Nie",
    on: "WÅÄczone",
    off: "WyÅÄczone",
    discard: "OdrzuÄ",
    discardChanges: "OdrzuÄ zmiany",
    unsavedChangesWarning: "Masz niezapisane zmiany.",
    keepEditing: "Kontynuuj edycjÄ",
    version: "Wersja",
    details: "SzczegÃ³Åy",
    copied: "Skopiowano",
    copy: "Kopiuj",
    copyWithLabel: ({ label }: { label: string }) => `Kopiuj ${label}`,
    paste: "Wklej",
    pasteImage: "Wklej obraz",
    expand: "RozwiÅ",
    collapse: "ZwiÅ",
    command: "Polecenie",
    scanning: "Skanowanie...",
    urlPlaceholder: "https://example.com",
    home: "GÅÃ³wna",
    message: "WiadomoÅÄ",
    send: "WyÅlij",
    attach: "DoÅÄcz",
    addImage: "Dodaj obraz",
    takePhoto: "ZrÃ³b zdjÄcie",
    addFile: "Dodaj plik",
    linkFile: "PoÅÄcz plik",
    files: "Pliki",
    path: "ÅcieÅ¼ka",
    fileViewer: "PrzeglÄdarka plikÃ³w",
    loading: "Åadowanie...",
    none: "â",
    unavailable: "NiedostÄpne",
    dialog: "Okno dialogowe",
    retry: "PonÃ³w",
    or: "lub",
    delete: "UsuÅ",
    deleted: "UsuniÄto",
    optional: "opcjonalnie",
    noMatches: "Brak dopasowaÅ",
    all: "Wszystko",
    machine: "maszyna",
    clearSearch: "WyczyÅÄ wyszukiwanie",
    refresh: "OdÅwieÅ¼",
    default: "DomyÅlne",
    enabled: "WÅÄczone",
    disabled: "WyÅÄczone",
    requestFailed: "Å»Ädanie nie powiodÅo siÄ.",
  },

  ui: {
    resizableDockedPane: {
      resizeA11y: "ZmieÅ rozmiar panelu",
      resizeHint:
        "UÅ¼yj strzaÅek w lewo i w prawo, aby zmieniÄ rozmiar",
    },
  },

  dropdown: {
    category: {
      general: "OgÃ³lne",
      results: "Wyniki",
    },
    createItem: {
      prefix: "Dodaj",
    },
  },

  profile: {
    userProfile: "Profil uÅ¼ytkownika",
    details: "SzczegÃ³Åy",
    firstName: "ImiÄ",
      lastName: "Nazwisko",
      username: "Nazwa uÅ¼ytkownika",
      status: "Stan",
    },

  status: {
    connected: "poÅÄczono",
    connecting: "ÅÄczenie",
    disconnected: "rozÅÄczono",
    error: "bÅÄd",
    online: "w sieci",
    working: "pracuje...",
    workingRetained: "pracuje, oczekiwanie na aktualizacjeâ¦",
    keptInAttention: "zatrzymana w sekcji uwagi",
    archiving: "archiwizowanieâ¦",
    backgroundActive: ({ count }: { count: number }) => `${count} dziaÅa w tle`,
    activityUnknown: "stan aktywnoÅci jest niedostÄpny",
    readyForReview: "gotowe do przeglÄdu",
    offline: "poza sieciÄ",
    lastSeen: ({ time }: { time: string }) => `ostatnio widziano ${time}`,
    actionRequired: "wymagana akcja",
    waitingForYourResponse: "Oczekiwanie na odpowiedÅº",
    permissionRequired: "wymagane uprawnienie",
    activeNow: "Aktywny teraz",
    unknown: "nieznane",
  },

	  connectionStatus: {
	    title: "PoÅÄczenie",
	    thisComputerConnectedTo: ({ relay }: { relay: string }) => `Ten komputer jest poÅÄczony z ${relay}`,
	    thisComputerRelayConnected: 'PoÅÄczono',
	    thisComputerRelayOffline: 'NiedostÄpny',
	    thisComputerRelayNeedsAttention: 'Wymaga uwagi',
	    thisComputerSetUpFor: ({ relay }: { relay: string }) => `Skonfigurowano dla ${relay}`,
	    labels: {
	      server: "Serwer",
	      socket: "Gniazdo",
	      authenticated: "Uwierzytelniono",
	      lastSync: "Ostatnia synchronizacja",
	      nextRetry: "NastÄpna prÃ³ba",
	      lastError: "Ostatni bÅÄd",
	      thisComputer: 'Ten komputer',
	    },
	  },

  time: {
    justNow: "teraz",
    minutesAgo: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "minuta", few: "minuty", many: "minut" })} temu`,
    hoursAgo: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "godzina", few: "godziny", many: "godzin" })} temu`,
    nowShort: "teraz",
    minutesAgoShort: ({ count }: { count: number }) => `${count}m temu`,
    hoursAgoShort: ({ count }: { count: number }) => `${count}g temu`,
    daysAgoShort: ({ count }: { count: number }) => `${count}d temu`,
  },

  commandMenu: {
    empty: 'Brak wynikÃ³w',
  },

  selectionList: {
    emptyMatch: "Brak dopasowaÅ",
    clearInput: "WyczyÅÄ",
    backTo: ({ label }: { label: string }) => `PowrÃ³t do ${label}`,
    dynamicSectionError: "CoÅ poszÅo nie tak",
    pathNotFound: "Nie znaleziono ÅcieÅ¼ki",
    backShortcut: "wstecz",
  },

  connect: {
    restoreAccount: "PrzywrÃ³Ä konto",
    enterSecretKey: "ProszÄ wprowadziÄ klucz tajny",
    invalidSecretKey: "NieprawidÅowy klucz tajny. SprawdÅº i sprÃ³buj ponownie.",
    enterUrlManually: "WprowadÅº URL rÄcznie",
    scanComputerQrUnavailableTitle: "Skanowanie QR z komputera niedostÄpne",
    scanComputerQrUnavailableBody:
      "Ta metoda logowania jest wyÅÄczona na tym serwerze. UÅ¼yj poniÅ¼ej innej opcji, aby odzyskaÄ konto.",
    scanComputerQrInstructions: "Zeskanuj kod QR wyÅwietlony w Happier na komputerze (Ustawienia â Dodaj telefon).",
    scanComputerQrButton: "Zeskanuj QR, aby siÄ zalogowaÄ",
    waitingForApproval: "Oczekiwanie na zatwierdzenieâ¦",
    showQrInstead: "Zamiast tego pokaÅ¼ kod QR",
    addPhoneQrInstructions: "Zeskanuj ten kod QR w aplikacji mobilnej Happier, aby zalogowaÄ siÄ na telefonie.",
    serverUrlNotEmbeddedTitle: "Skonfiguruj serwer na telefonie",
    serverUrlNotEmbeddedBody:
      "Ten kod QR nie moÅ¼e zawieraÄ adresu serwera, poniewaÅ¼ jest ustawiony na localhost. Na telefonie przejdÅº do Ustawienia â Serwery i dodaj URL, do ktÃ³rego telefon ma dostÄp (LAN IP lub Tailscale), a nastÄpnie zeskanuj ponownie.",
    pairingRequestTitle: "ProÅba o sparowanie",
    pairingRequestBody: "SprawdÅº, czy ten kod zgadza siÄ z tym na telefonie, a nastÄpnie zatwierdÅº.",
    pairingAlreadyRequestedTitle: "Kod juÅ¼ uÅ¼yty",
    pairingAlreadyRequestedBody:
      "Ten kod QR zostaÅ juÅ¼ zeskanowany na innym telefonie. PoproÅ komputer o wygenerowanie nowego.",
    deviceLabel: "UrzÄdzenie",
    confirmCodeLabel: "Kod potwierdzenia",
    approveButton: "ZatwierdÅº",
    generateNewQrCode: "Wygeneruj nowy kod QR",
    pairingQrExpired: "Ten kod QR wygasÅ. Wygeneruj nowy.",
    openMachine: "OtwÃ³rz maszynÄ",
    terminalUrlPlaceholder: "happier://terminal?...",
    accountUrlPlaceholder: "happier:///account?...",
    restoreQrInstructions:
      "Na urzÄdzeniu, na ktÃ³rym jesteÅ juÅ¼ zalogowany(-a), przejdÅº do Ustawienia â Konto i zeskanuj ten kod QR.",
    externalAuthVerifiedTitle: ({ provider }: { provider: string }) =>
      `${provider} zweryfikowano`,
    externalAuthVerifiedBody: ({ provider }: { provider: string }) =>
      `ZnaleÅºliÅmy istniejÄce konto Happier powiÄzane z ${provider}. Aby dokoÅczyÄ logowanie na tym urzÄdzeniu, przywrÃ³Ä klucz konta za pomocÄ kodu QR lub klucza tajnego.`,
    restoreWithSecretKeyInstead: "PrzywrÃ³Ä za pomocÄ klucza tajnego",
    restoreWithSecretKeyDescription:
      "Wpisz swÃ³j klucz tajny, aby odzyskaÄ dostÄp do konta.",
    lostAccessLink: "Brak dostÄpu?",
    lostAccessTitle: "StraciÅeÅ dostÄp do konta?",
    lostAccessBody:
      "JeÅli nie masz juÅ¼ Å¼adnego urzÄdzenia poÅÄczonego z tym kontem i zgubiÅeÅ klucz tajny, moÅ¼esz zresetowaÄ konto przez dostawcÄ toÅ¼samoÅci. Utworzy to nowe konto Happier. Nie da siÄ odzyskaÄ starej zaszyfrowanej historii.",
    lostAccessContinue: ({ provider }: { provider: string }) =>
      `Kontynuuj z ${provider}`,
    lostAccessConfirmTitle: "ZresetowaÄ konto?",
    lostAccessConfirmBody:
      "Zostanie utworzone nowe konto i ponownie powiÄzana toÅ¼samoÅÄ. Nie da siÄ odzyskaÄ starej zaszyfrowanej historii.",
    lostAccessConfirmButton: "Zresetuj i kontynuuj",
    secretKeyPlaceholder: "XXXXX-XXXXX-XXXXX...",
    linkNewDeviceTitle: "PoÅÄcz nowe urzÄdzenie",
    linkNewDeviceSubtitle: "Zeskanuj kod QR wyÅwietlony na nowym urzÄdzeniu, aby poÅÄczyÄ go z tym kontem",
    pairingConnectionWarningTitle: "Brak poÅÄczenia z serwerem",
    pairingConnectionWarningBody: "Parowanie wymaga dostÄpnego serwera. SprawdÅº poÅÄczenie lub zeskanuj kod innego serwera.",
    linkNewDeviceQrInstructions: "OtwÃ³rz Happier na nowym urzÄdzeniu i wyÅwietl kod QR",
    scanQrCodeOnDevice: "Zeskanuj kod QR",
    unsupported: {
      connectTitle: ({ name }: { name: string }) => `PoÅÄcz ${name}`,
      runCommandInTerminal: "Uruchom poniÅ¼sze polecenie w terminalu:",
      runCommandInTerminalWithCommand: ({ command }: { command: string }) =>
        `Uruchom poniÅ¼sze polecenie w terminalu:\n\n${command}`,
      command: ({ name }: { name: string }) => `happier connect ${name}`,
    },
  },

  bugReports: {
    reportSession: "ZgÅoÅ problem z tÄ sesjÄ",
    sessionPickerTitle: "PowiÄzana sesja",
    sessionPickerSubtitle: "Wybierz sesjÄ, ktÃ³rej dotyczy to zgÅoszenie.",
    sessionPickerSearchPlaceholder: "Szukaj sesji",
    sessionPickerNoResults: "Brak pasujÄcych sesji",
    noRelatedSession: "Brak powiÄzanej sesji",
    composer: {
      scopeChanged: "Wybrane konto siÄ zmieniÅo. Wybierz sesjÄ ponownie przed doÅÄczeniem danych diagnostycznych.",
      addMoreDetails: "Dodaj wiÄcej szczegÃ³ÅÃ³w (opcjonalnie)",
      technicalInformation: "Informacje techniczne",
      relatedSession: "PowiÄzana sesja (opcjonalnie)",
      chooseSession: "Wybierz sesjÄ",
      changeSession: "ZmieÅ sesjÄ",
      removeSession: "UsuÅ sesjÄ",
      selectedSession: "Wybrano sesjÄ",
      logOptions: {
        daemonTitle: "Logi aplikacji i demona",
        daemonDetail: "AktywnoÅÄ aplikacji i logi poÅÄczenia z wybranego komputera i serwera.",
        sessionTitle: "Logi sesji Happier",
        sessionDetail: "AktywnoÅÄ sesji, ktÃ³ra pomaga nam zbadaÄ ten problem.",
        providerTitle: "Transkrypcja dostawcy",
        providerDetail: "Transkrypcja sesji dostawcy, gdy jest potrzebna.",
        technicalOnly: "Tylko informacje techniczne",
        technicalOnlyDetail: "Nie doÅÄczaj Å¼adnych surowych logÃ³w do tego zgÅoszenia.",
      },
      collection: {
        collected: "DoÅÄczono",
        unavailable: "NiedostÄpne",
        disabled: "Nie doÅÄczono",
        unsupported: "Zaktualizuj CLI, aby doÅÄczyÄ te logi",
        skipped: "PominiÄto",
        error: "Nie udaÅo siÄ zebraÄ",
      },
      alerts: {
        previewUnavailableTitle: "PodglÄd niedostÄpny",
        previewUnavailableBody:
          "Nie udaÅo siÄ zbudowaÄ podglÄdu diagnostyki.",
        submittedTitle: "ZgÅoszenie bÅÄdu wysÅane",
        submittedExistingIssueBody: ({
          issueNumber,
          reportId,
        }: {
          issueNumber: number;
          reportId: string;
        }) =>
          `Dodano komentarz do issue #${issueNumber}.\n\nID raportu: ${reportId}`,
        submittedNewIssueBody: ({
          issueNumber,
          reportId,
        }: {
          issueNumber: number;
          reportId: string;
        }) => `Utworzono issue #${issueNumber}.\n\nID raportu: ${reportId}`,
        submitFailedTitle: "WysÅanie nie powiodÅo siÄ",
        submitFailedFallbackMessage: "Nie udaÅo siÄ wysÅaÄ tego zgÅoszenia.",
        submitFailedBody: ({ message }: { message: string }) =>
          `${message}\n\nCzy chcesz zamiast tego otworzyÄ wstÄpnie wypeÅnione issue na GitHubie?`,
        openFallbackIssueButton: "OtwÃ³rz zapasowe issue",
      },
      diagnostics: {
        title: "Diagnostyka",
        subtitle: "Wybierz, co doÅÄczyÄ, i podejrzyj przed wysÅaniem.",
        includeTitle: "DoÅÄcz diagnostykÄ",
        includeSubtitle:
          "DoÅÄcz zanonimizowane artefakty debugowania, aby przyspieszyÄ diagnozÄ.",
        disabledByServerSuffix: " (wyÅÄczone przez serwer)",
        pasteDoctorJson: {
          title: "CLI doctor JSON (opcjonalnie)",
          subtitle:
            "JeÅli Twoja maszyna jest nieosiÄgalna z UI, uruchom `happier doctor --json` na komputerze i wklej tutaj.",
          placeholder: '{ "capturedAt": "...", ... }',
          invalid: ({ error }: { error: string }) => `NieprawidÅowy doctor JSON: ${error}`,
          valid: "Doctor JSON wyglÄda poprawnie i zostanie doÅÄczony do zgÅoszenia.",
        },
        previewButton: "PodglÄd diagnostyki",
        preview: {
          title: "PodglÄd diagnostyki",
          helper:
            "Te artefakty zostanÄ przesÅane wraz ze zgÅoszeniem (zsanityzowane i z limitem rozmiaru). Stuknij element, aby wyÅwietliÄ peÅnÄ zawartoÅÄ.",
          empty: "Å»adne artefakty diagnostyczne nie zostanÄ wysÅane.",
          openArtifactA11y: ({ filename }: { filename: string }) =>
            `OtwÃ³rz ${filename}`,
        },
        kinds: {
          app: {
            title: "Diagnostyka aplikacji",
            detail:
              "Logi konsoli aplikacji, ostatnie dziaÅania uÅ¼ytkownika i podsumowanie sesji.",
          },
          daemon: {
            title: "Diagnostyka demona",
            detail:
              "Podsumowanie demona i ostatnie logi demona z wybranych maszyn.",
          },
          stackService: {
            title: "Diagnostyka usÅugi Stack",
            detail:
              "Kontekst stacka i ostatnie logi stacka (jeÅli dostÄpne).",
          },
          server: {
            title: "Diagnostyka serwera",
            detail: "Zrzut serwera dla aktualnie aktywnego serwera.",
          },
        },
      },
      issueDetails: {
        title: "Opisz problem",
        subtitle: "Na poczÄtek wystarczÄ tytuÅ i krÃ³tki opis.",
        titleLabel: "TytuÅ (wymagane)",
        titlePlaceholder: "KrÃ³tki tytuÅ",
        githubUsernameLabel: "Nazwa uÅ¼ytkownika GitHub (opcjonalnie)",
        githubUsernamePlaceholder:
          "UÅ¼ywana jako kontakt w treÅci zgÅoszenia",
        summaryLabel: "Co siÄ staÅo? (wymagane)",
        summaryPlaceholder: "Opowiedz nam, co poszÅo nie tak.",
        currentBehaviorLabel: "Aktualne zachowanie (opcjonalnie)",
        currentBehaviorPlaceholder: "Co faktycznie siÄ dzieje?",
        expectedBehaviorLabel: "Oczekiwane zachowanie (opcjonalnie)",
        expectedBehaviorPlaceholder: "Co powinno siÄ dziaÄ zamiast tego?",
        reproductionStepsLabel: "Kroki odtworzenia (opcjonalnie)",
        reproductionStepsPlaceholder:
          "1. OtwÃ³rz Happier\n2. Uruchom sesjÄ\n3. ...",
        whatChangedLabel: "Co ostatnio siÄ zmieniÅo (opcjonalnie)",
        whatChangedPlaceholder:
          "Aktualizacje, zmiany konfiguracji, nowe kroki konfiguracji...",
      },
      similarIssues: {
        title: "MoÅ¼liwe duplikaty",
        subtitle:
          "JeÅli jedna z tych pozycji pasuje, moÅ¼esz dodaÄ swÃ³j raport jako komentarz zamiast otwieraÄ nowy issue.",
        searching: "Wyszukiwanie issueâ¦",
        selectedTitle: ({ number }: { number: number }) => `UÅ¼ywasz issue #${number}`,
        selectedSubtitle: "Dotknij, aby wrÃ³ciÄ do tworzenia nowego issue.",
        useIssueA11y: ({ number }: { number: number }) => `UÅ¼yj issue #${number}`,
        issueState: {
          open: "Otwarte issue",
          closed: "ZamkniÄte issue",
        },
      },
      frequencySeverity: {
        title: "CzÄstotliwoÅÄ i waÅ¼noÅÄ",
        frequencyLabel: "CzÄstotliwoÅÄ",
        severityLabel: "WaÅ¼noÅÄ",
        frequency: {
          always: "Zawsze",
          often: "CzÄsto",
          sometimes: "Czasami",
          once: "Raz",
        },
        severity: {
          blocker: "BlokujÄce",
          high: "Wysoka",
          medium: "Årednia",
          low: "Niska",
        },
      },
      environment: {
        title: "Årodowisko (edytowalne)",
        appVersionLabel: "Wersja aplikacji",
        platformLabel: "Platforma",
        osVersionLabel: "Wersja systemu",
        deviceModelLabel: "Model urzÄdzenia",
        serverUrlLabel: "URL serwera",
        serverVersionLabel: "Wersja serwera (opcjonalnie)",
        deploymentTypeLabel: "Typ wdroÅ¼enia",
        deploymentType: {
          cloud: "Chmura",
          selfHosted: "WÅasny hosting",
          enterprise: "Korporacyjne",
        },
      },
      consent: {
        title: "Przed wysÅaniem",
        understandTitle: "UdostÄpnij to zgÅoszenie i wybrane dane diagnostyczne",
        understandSubtitle: "TreÅÄ zgÅoszenia jest publiczna. ZaÅÄczniki diagnostyczne sÄ wysyÅane prywatnie do opiekunÃ³w Happier. Logi sesji mogÄ zawieraÄ fragmenty rozmÃ³w.",
      },
      submit: {
        requiredFieldsHint:
          "UzupeÅnij wymagane pola, aby wÅÄczyÄ wysyÅanie.",
        submitting: "WysyÅanie zgÅoszeniaâ¦",
        addToIssue: ({ number }: { number: number }) =>
          `Dodaj do issue #${number}`,
        submitNew: "WyÅlij zgÅoszenie bÅÄdu",
      },
    },
  },

  memorySearchSettings: {
    disabled: {
      footer:
        "WÅÄcz wyszukiwanie pamiÄci w Funkcjach, aby skonfigurowaÄ lokalne indeksowanie.",
      title: "Wyszukiwanie pamiÄci jest wyÅÄczone",
      subtitle: "OtwÃ³rz Ustawienia â Funkcje, aby wÅÄczyÄ memory.search",
      openFeatureSettings: "OtwÃ³rz ustawienia funkcji",
      alertTitle: "Wyszukiwanie pamiÄci jest wyÅÄczone",
      alertBody: "WÅÄcz memory.search w Ustawienia â Funkcje.",
    },
    enabled: {
      title: "WÅÄczone",
      subtitle: "Buduj i utrzymuj lokalny indeks na tej maszynie",
      footer:
        "Gdy wÅÄczone, Happier buduje lokalny indeks na urzÄdzeniu na podstawie odszyfrowanych transkryptÃ³w, aby wspieraÄ szybkie wyszukiwanie i przypominanie.",
    },
    budgets: {
      groupTitle: "Limit dysku",
      groupFooter:
        "Ogranicza iloÅÄ miejsca na dysku, jakÄ moÅ¼e uÅ¼yÄ lokalny indeks pamiÄci (usuwanie w trybie best-effort).",
      mbLabel: ({ mb }: { mb: number }) => `${mb} MB`,
      lightTitle: "Limit indeksu Light",
      lightPromptTitle: "Limit indeksu Light",
      lightPromptBody:
        "Maks. MB dla indeksu Light (shardy podsumowaÅ) na maszynie.",
      deepTitle: "Limit indeksu Deep",
      deepPromptTitle: "Limit indeksu Deep",
      deepPromptBody: "Maks. MB dla indeksu Deep (chunkÃ³w) na maszynie.",
    },
    privacy: {
      groupTitle: "PrywatnoÅÄ",
      groupFooter:
        "Usuwa lokalne indeksy pochodne i cache modeli po wyÅÄczeniu wyszukiwania w pamiÄci.",
      deleteOnDisableTitle: "UsuÅ przy wyÅÄczeniu",
      deleteOnDisableSubtitle:
        "Usuwa lokalne indeksy i cache, gdy wyszukiwanie w pamiÄci jest wyÅÄczone",
    },
    screen: {
      machineLabel: ({ machine }: { machine: string }) => `Maszyna: ${machine}`,
      searchPlaceholder: "Wyszukaj w pamiÄci",
      enableLocalSearch: "WÅÄcz lokalne wyszukiwanie pamiÄci",
      emptyResults: "Brak jeszcze wynikÃ³w pamiÄci",
    },
        status: {
            title: "Stan lokalnego indeksu",
            diskUsageTitle: "UÅ¼ycie dysku",
            disabled: "Lokalne wyszukiwanie pamiÄci jest wyÅÄczone na tej maszynie",
            empty: "Lokalne wyszukiwanie pamiÄci jest wÅÄczone, ale nie zaindeksowano jeszcze treÅci do wyszukiwania",
            indexing: "Lokalne wyszukiwanie pamiÄci indeksuje treÅÄ transkrypcji",
            waiting: "Lokalne wyszukiwanie pamiÄci czeka na nastÄpne uruchomienie indeksowania",
            error: "Lokalne wyszukiwanie pamiÄci wymaga uwagi",
            readyLight: "Lekki indeks gotowy na tej maszynie",
            readyDeep: "GÅÄboki indeks gotowy na tej maszynie",
            unavailableLight: "Lekki indeks nie jest jeszcze gotowy na tej maszynie",
            unavailableDeep: "GÅÄboki indeks nie jest jeszcze gotowy na tej maszynie",
            diskUsage: ({ lightMb, deepMb }: { lightMb: number; deepMb: number }) => `Light ${lightMb} MB Â· Deep ${deepMb} MB`,
            diskUsageFormatted: ({ light, deep }: { light: string; deep: string }) => `Light ${light} Â· Deep ${deep}`,
            diskUsageUnavailable: "UÅ¼ycie dysku niedostÄpne",
            ...memoryEmbeddingsTranslationExtension.status,
        },
    machine: {
      title: "Maszyna",
      changeTitle: "ZmieÅ maszynÄ",
      noMachine: "Brak maszyny",
    },
    indexMode: {
      title: "Tryb indeksu",
      footer:
        "Tryb lekki przechowuje maÅe fragmenty podsumowaÅ. Tryb gÅÄboki moÅ¼e znaleÅºÄ wiÄcej, ale zuÅ¼ywa wiÄcej dysku.",
      triggerTitle: "Tryb",
      options: {
        lightTitle: "Lekki (zalecane)",
        lightSubtitle: "Tylko fragmenty podsumowaÅ",
        deepTitle: "GÅÄboki",
        deepSubtitle: "Indeksuj fragmenty wiadomoÅci lokalnie",
      },
    },
    backfill: {
      title: "UzupeÅnianie",
      footer:
        "OkreÅla, ile historii jest indeksowane przy wÅÄczaniu lokalnej pamiÄci.",
      triggerTitle: "Polityka",
      options: {
        newOnlyTitle: "Tylko nowe (zalecane)",
        newOnlySubtitle: "Indeksuj tylko treÅci utworzone po wÅÄczeniu",
        last30DaysTitle: "Ostatnie 30 dni",
        last30DaysSubtitle: "UzupeÅnij ostatnie sesje",
        allHistoryTitle: "CaÅa historia",
        allHistorySubtitle: "UzupeÅnij wszystko (moÅ¼e potrwaÄ)",
      },
    },
    indexContents: {
      groupTitle: "ZawartoÅÄ indeksu",
      title: "TreÅci do wyszukiwania",
      subtitle: ({ sessions, lightShards, deepChunks }: { sessions: number; lightShards: number; deepChunks: number }) =>
        `${sessions} sesje Â· ${lightShards} lekkie fragmenty Â· ${deepChunks} gÅÄbokie fragmenty`,
    },
    queue: {
      groupTitle: "UzupeÅnianie i kolejka",
      title: "Kolejka indeksowania",
      subtitle: ({ selected, queued, indexing, indexed, empty, failed, waiting }: { selected: number; queued: number; indexing: number; indexed: number; empty: number; failed: number; waiting: number }) =>
        `${selected} wybrano Â· ${queued} w kolejce Â· ${indexing} indeksowanie Â· ${indexed} zindeksowano Â· ${empty} puste Â· ${failed} nieudane Â· ${waiting} oczekujÄce`,
      workerPhase: ({ phase }: { phase: string }) => `BieÅ¼Äca faza: ${phase}`,
    },
    lastRun: {
      groupTitle: "Ostatnie indeksowanie",
      title: "Ostatnie uruchomienie",
      subtitle: ({ considered, processed, semanticRows, failures }: { considered: number; processed: number; semanticRows: number; failures: number }) =>
        `${considered} rozwaÅ¼ono Â· ${processed} przetworzono Â· ${semanticRows} wiersze semantyczne Â· ${failures} niepowodzenia`,
    },
    coverage: {
      title: "Zakres treÅci",
      footer: "OkreÅla, ktÃ³ra semantyczna treÅÄ transkrypcji jest indeksowana w wybranych sesjach.",
      triggerTitle: "Zakres",
      options: {
        fullTitle: "CaÅa wybrana historia",
        fullSubtitle: "Indeksuj kaÅ¼dÄ wybranÄ wiadomoÅÄ uÅ¼ytkownika i asystenta",
        latestMessagesTitle: "Najnowsze wiadomoÅci",
        latestMessagesSubtitle: "Indeksuj ograniczonÄ liczbÄ ostatnich wiadomoÅci semantycznych na sesjÄ",
        latestDaysTitle: "Ostatnie dni",
        latestDaysSubtitle: "Indeksuj wiadomoÅci semantyczne z ostatniego zakresu dni",
        sinceEnabledTitle: "Od wÅÄczenia",
        sinceEnabledSubtitle: "Indeksuj treÅci utworzone po wÅÄczeniu lokalnej pamiÄci",
      },
    },
    contentPolicy: {
      title: "Indeksowana treÅÄ",
      footer: "WiadomoÅci uÅ¼ytkownika i asystenta sÄ domyÅlnie indeksowane. WraÅ¼liwe szczegÃ³Åy dostawcy pozostajÄ wyÅÄczone, chyba Å¼e je wyraÅºnie wÅÄczysz.",
      userMessagesTitle: "WiadomoÅci uÅ¼ytkownika",
      userMessagesSubtitle: "UwzglÄdniaj prompty i odpowiedzi napisane przez Ciebie",
      assistantMessagesTitle: "WiadomoÅci asystenta",
      assistantMessagesSubtitle: "UwzglÄdniaj koÅcowe odpowiedzi asystenta",
      reasoningTitle: "Rozumowanie",
      reasoningSubtitle: "UwzglÄdniaj podsumowania rozumowania tylko wtedy, gdy daemon je obsÅuguje",
      toolSummariesTitle: "Podsumowania narzÄdzi",
      toolSummariesSubtitle: "UwzglÄdniaj oczyszczone podsumowania aktywnoÅci narzÄdzi",
      toolOutputsTitle: "Surowe wyjÅcia narzÄdzi",
      toolOutputsSubtitle: "Pozostaw wyÅÄczone, chyba Å¼e celowo chcesz, aby lokalne indeksy zawieraÅy surowy tekst wyjÅcia narzÄdzi",
    },
    hints: {
      title: "Generowanie wskazÃ³wek pamiÄci",
      footer:
        "Kontroluje, jak generowane sÄ fragmenty podsumowaÅ dla lekkiego wyszukiwania pamiÄci.",
      backend: {
        title: "Backend streszczacza",
        promptTitle: "Backend streszczacza",
        promptBody:
          "Wpisz id backendu dla execution-run (np. claude, codex).",
      },
      model: {
        title: "Model streszczacza",
        promptTitle: "Model streszczacza",
        promptBody: "Wpisz id modelu przekazywane do backendu.",
      },
      permissions: {
        triggerTitle: "Uprawnienia streszczacza",
        options: {
          noToolsTitle: "Brak narzÄdzi (zalecane)",
          noToolsSubtitle: "Tylko streszczanie tekstu",
          readOnlyTitle: "Tylko odczyt",
          readOnlySubtitle:
            "ZezwÃ³l na narzÄdzia niemodyfikujÄce, jeÅli sÄ obsÅugiwane",
        },
      },
    },
    embeddings: {
      modelTitle: "Model embeddings",
      promptBody: "Wpisz identyfikator lokalnego modelu transformers.",
      modelPlaceholder: "Xenova/all-MiniLM-L6-v2",
      ...memoryEmbeddingsTranslationExtension.embeddings,
    },
    },

      subAgentGuidance: {
        ruleEditor: {
        header: {
          newRule: "Nowa reguÅa",
          editRule: "Edytuj reguÅÄ",
        },
        enabled: {
          title: "WÅÄczone",
        },
        enabledState: {
          enabled: "WÅÄczone",
          disabled: "WyÅÄczone",
        },
        common: {
          noPreference: "Bez preferencji",
        },
        titleField: {
          label: "TytuÅ (opcjonalnie)",
          placeholder: "np. prace nad UI",
        },
        descriptionField: {
          label: "Kiedy agent powinien delegowaÄ?",
          placeholder: "Opisz, kiedy/jak delegowaÄâ¦",
        },
        backendPicker: {
          title: "Preferowany backend (opcjonalnie)",
          searchPlaceholder: "Szukaj backendÃ³w",
          noPreference: {
            subtitle: "PozwÃ³l agentowi wybraÄ backend.",
          },
        },
        modelPicker: {
          title: "Preferowany model (opcjonalnie)",
          searchPlaceholder: "Szukaj modeli",
          noPreference: {
            subtitle: "PozwÃ³l backendowi wybraÄ domyÅlny model.",
          },
        },
        intent: {
          title: "Sugerowana intencja (opcjonalnie)",
          noPreference: {
            subtitle: "PozwÃ³l agentowi zdecydowaÄ o intencji.",
          },
          options: {
            review: {
              title: "PrzeglÄd",
              subtitle: "PrzeglÄd kodu / ustalenia.",
            },
            plan: {
              title: "Planowanie",
              subtitle: "Planowanie / architektura.",
            },
            delegate: {
              title: "Deleguj",
              subtitle: "Delegowanie / wykonanie.",
            },
          },
        },
          exampleToolCalls: {
            label: "PrzykÅadowe wywoÅania narzÄdzi (opcjonalnie, po jednym na liniÄ)",
            placeholder: "np. execution.run.start â¦",
          },
        },
        settings: {
          groupTitle: "Subagenci",
          disabled: {
            footer:
              "Execution runs sÄ wyÅÄczone. WÅÄcz Execution Runs w Ustawienia â Funkcje, aby uÅ¼ywaÄ wskazÃ³wek delegowania.",
            enableExecutionRuns: {
              title: "WÅÄcz Execution Runs",
              subtitle: "OtwÃ³rz ustawienia Funkcji",
            },
          },
          footer:
            "ReguÅy sÄ dopisywane do promptu systemowego, aby gÅÃ³wny agent wiedziaÅ, kiedy i jak wolisz uruchamiaÄ runy subagenta.",
          overview: {
            groupTitle: "PrzeglÄd",
            footer:
              "UÅ¼yj tej strony, aby skonfigurowaÄ wskazÃ³wki dla subagentÃ³w i przejÅÄ do powiÄzanych ustawieÅ dostawcy, backendu i sesji.",
            explainerTitle: "Co kontroluje ta strona",
            explainerSubtitle:
              "WskazÃ³wki delegowania dla subagentÃ³w oraz linki do ustawieÅ subagentÃ³w specyficznych dla dostawcÃ³w.",
            happierStatusTitle: "Subagenci",
            happierStatusEnabledSubtitle:
              "WÅÄczone. MoÅ¼esz uruchamiaÄ subagentÃ³w z obsÅugiwanych sesji.",
            happierStatusDisabledSubtitle:
              "WyÅÄczone. OtwÃ³rz ustawienia Funkcje, aby wÅÄczyÄ subagentÃ³w.",
          },
          related: {
            groupTitle: "PowiÄzane ustawienia",
            footer:
              "Uruchamianie i kontrola subagentÃ³w zaleÅ¼Ä takÅ¼e od zachowania sesji, dostawcÃ³w i skonfigurowanych backendÃ³w.",
            sessionTitle: "Zachowanie sesji",
            sessionSubtitle:
              "WysyÅanie wiadomoÅci, sterowanie zajÄtoÅciÄ i zachowanie odtwarzania/wznawiania.",
            providersTitle: "Dostawcy",
            providersSubtitle:
              "Uwierzytelnianie, Årodowisko uruchomieniowe i ustawienia agentÃ³w specyficzne dla dostawcy.",
            backendsTitle: "Katalog ACP",
            backendsSubtitle: "Skonfigurowane backendy i niestandardowe cele uruchamiania.",
          },
          enableInjection: {
            title: "Instrukcje uruchomieÅ Happier",
            subtitle: "WyÅÄczenie usuwa routing z priorytetem natywnym i mechanikÄ uruchomieÅ Happier z promptÃ³w systemowych agentÃ³w kodujÄcych.",
          },
          notifyParentOnCompletion: { title: 'Powiadom agenta nadrzÄdnego po zakoÅczeniu', subtitle: 'WysyÅa do agenta nadrzÄdnego ustrukturyzowane zdarzenie zakoÅczenia.' },
          characterBudget: {
            title: "Limit reguÅ niestandardowych",
            subtitle: ({ value }: { value: string }) => `${value} znakÃ³w`,
            promptTitle: "Limit reguÅ niestandardowych",
            promptBody:
              "Maksymalna liczba znakÃ³w dla niestandardowych reguÅ uruchamiania w prompcie systemowym.",
          },
          rules: {
            groupTitle: "ReguÅy wskazÃ³wek",
            footerEnabled:
              "Stuknij reguÅÄ, aby edytowaÄ. Agent uÅ¼ywa ich jako wskazÃ³wek delegowania.",
            footerDisabled: "WÅÄcz wstrzykiwanie, aby aktywowaÄ reguÅy.",
            emptyTitle: "Brak reguÅ",
            emptySubtitle: "Dodaj reguÅÄ, aby ukierunkowaÄ delegowanie.",
            addRuleTitle: "Dodaj reguÅÄ",
            addRuleSubtitle: "UtwÃ³rz nowÄ reguÅÄ wskazÃ³wek",
            untitled: "Bez tytuÅu",
            descriptionFallback: "Opisz, kiedy delegowaÄ.",
            tapToEdit: "Stuknij, aby edytowaÄ",
            meta: {
              target: ({ value }: { value: string }) => `Cel: ${value}`,
              model: ({ value }: { value: string }) => `Model: ${value}`,
              intent: ({ value }: { value: string }) => `Intencja: ${value}`,
            },
          },
          preview: {
            title: "PodglÄd",
            footer:
              "To jest (skrÃ³cony) tekst dopisywany do promptu systemowego.",
            systemPromptLabel: "Prompt systemowy (dodane)",
          },
          providers: {
            claude: {
              title: "Agenci zespoÅu Claude",
              footer: "Zachowanie subagentÃ³w specyficzne dla dostawcy pozostaje wÅasnoÅciÄ ekranu ustawieÅ dostawcy.",
              openTitle: "Opcje subagentÃ³w Claude",
              openSubtitle: "ZarzÄdzaj Agent Teams i innymi zachowaniami subagentÃ³w specyficznymi dla Claude.",
            },
          },
        },
      },

        settings: {
          title: "Ustawienia",

          // Main settings hub category groups
      profileAndAccount: 'Profil i konto',
      aiAndAgents: 'AI i agenci',
      sessionsBehavior: 'Sesje i zachowanie',
      general: 'OgÃ³lne',
      filesAndSourceControl: 'Pliki i kontrola ÅºrÃ³deÅ',
      system: 'Systemowe',

          // Renamed / promoted items
      sessions: 'Sesje',
      transcript: 'Transkrypt',
      transcriptSubtitle: 'MyÅlenie, renderowanie narzÄdzi i wyÅwietlanie kodu',
      permissions: 'Uprawnienia',
      permissionsSubtitle: 'Tryb uprawnieÅ i zachowanie zatwierdzeÅ',
      filesSourceControl: 'Pliki i kontrola ÅºrÃ³deÅ',
      filesSourceControlSubtitle: 'Edytor, diffy i integracja z kontrolÄ ÅºrÃ³deÅ',
      workspaces: 'Obszary robocze',
      workspacesSubtitle: 'ZarzÄdzaj powiÄzanymi obszarami roboczymi, lokalizacjami i checkoutami',

          connectedAccounts: "PoÅÄczone konta",
        connectedAccountsDisabled: "PoÅÄczone usÅugi sÄ wyÅÄczone.",
    connectAccount: "PoÅÄcz konto",
    github: "GitHub",
    machines: "Maszyny",
    features: "Funkcje",
    social: "SpoÅecznoÅÄ",
    account: "Konto",
    accountSubtitle: "ZarzÄdzaj szczegÃ³Åami konta",
    addYourPhone: "Dodaj telefon",
    addYourPhoneSubtitle: "PokaÅ¼ kod QR, aby zalogowaÄ siÄ na telefonie",
    addMachine: "Dodaj maszynÄ",
    machineSetupCurrentMachineTitle: "Ten komputer",
    machineSetupCurrentMachineSubtitle: "Uruchom Happier bezpoÅrednio na tym urzÄdzeniu",
    machineSetupAdoptExistingTitle: "UÅ¼yj istniejÄcej instalacji",
    machineSetupAdoptExistingSubtitle: "Wykorzystaj istniejÄcÄ konfiguracjÄ demona/usÅugi na tym komputerze",
    machineSetupAdoptExistingProgressTitle: "Sprawdzanie istniejÄcej instalacji",
    machineSetupAdoptExistingNotReady: "Nie znaleziono gotowej instalacji. Uruchom konfiguracjÄ na tym komputerze.",
    machineSetupSshMachineTitle: "Zdalna maszyna przez SSH",
    machineSetupSshMachineSubtitle: "PoÅÄcz przez SSH komputer deweloperski, VM lub serwer",
    machineSetupStagesTitle: "Co siÄ stanie",
    machineSetupStageConnect: "PoÅÄcz i zweryfikuj dostÄp",
    machineSetupStageInstall: "Zainstaluj Happier i sparuj maszynÄ",
    machineSetupStageFinish: "DokoÅcz konfiguracjÄ we wbudowanym terminalu",
    machineSetupComingSoon: "Konfiguracja maszyny juÅ¼ wkrÃ³tce.",
    machineSetupTaskWaitingForInput: "Oczekiwanie na dane wejÅciowe",
    machineSetupRemoteSshTargetLabel: "Cel SSH",
    machineSetupRemoteSshAgentAuthLabel: "UÅ¼yj agenta SSH",
    machineSetupRemoteSshKeyFileAuthLabel: "UÅ¼yj pliku toÅ¼samoÅci",
    machineSetupRemoteSshIdentityFileLabel: "ÅcieÅ¼ka pliku toÅ¼samoÅci",
    machineSetupRemoteRelayRuntimeLabel: "Zainstaluj teÅ¼ Relay Runtime na zdalnej maszynie",
    machineSetupRemoteRelayRuntimeTitle: "Zdalny Relay Runtime",
    machineSetupRemoteRelayRuntimeReadyTitle: "Gotowe na zdalnej maszynie",
    machineSetupRemoteRelayRuntimeReadySubtitle: "Relay Runtime zostaÅ zainstalowany podczas konfiguracji SSH. W kolejnych krokach sieciowych na tej maszynie uÅ¼yj zdalnego adresu URL Relay.",
    machineSetupRemoteRelayRuntimeUrlTitle: "Zdalny adres URL Relay",
    machineSetupRemoteRelayKeepCurrentTitle: "Zachowaj bieÅ¼Äcy Relay",
    machineSetupRemoteRelayKeepCurrentSubtitle: "Zapisz ten adres URL Relay bez przeÅÄczania.",
    machineSetupRemoteRelaySwitchTitle: "PrzeÅÄcz na ten Relay",
    machineSetupRemoteRelaySwitchSubtitle: "PrzeÅÄcz teraz i kontynuuj konfiguracjÄ z nowym Relay.",
    machineSetupRemoteRelaySwitchConfirmTitle: "PrzeÅÄczyÄ Relay?",
    machineSetupRemoteRelaySwitchConfirmBody: ({ relayUrl }: { relayUrl: string }) =>
      `PrzeÅÄczyÄ Happier na ${relayUrl} i kontynuowaÄ konfiguracjÄ?`,
    machineSetupRemotePromptTrustAction: "Zaufaj kluczowi hosta",
    machineSetupRemotePromptReplaceAction: "ZastÄp zapisany klucz",
    machineSetupRemotePromptApproveAction: "ZatwierdÅº parowanie",
    localRelayRuntime: {
      title: 'Lokalny Relay Runtime',
      statusTitle: 'Stan',
      statusChecking: 'Sprawdzanie lokalnego Relay Runtime',
      statusNotInstalled: 'Jeszcze nie zainstalowano na tym komputerze',
      statusStopped: 'Zainstalowany, ale obecnie nie dziaÅa',
      statusRunningHealthy: 'DziaÅa i odpowiada normalnie',
      statusRunningNeedsAttention: 'DziaÅa, ale kontrola stanu wymaga uwagi',
      versionTitle: 'Zainstalowana wersja',
      relayUrlTitle: 'Lokalny adres URL Relay',
      installOrUpdateAction: 'Zainstaluj lub zaktualizuj Relay Runtime',
      startAction: 'Uruchom Relay Runtime',
      stopAction: 'Zatrzymaj Relay Runtime',
      refreshAction: 'OdÅwieÅ¼ stan Relay',
      footer: 'ZarzÄdzaj samodzielnie hostowanym Relay dziaÅajÄcym na tym komputerze, zanim poÅÄczysz inne urzÄdzenia.',
      progressTitle: 'Aktualizowanie lokalnego Relay Runtime',
      progressStepInspect: 'SprawdÅº lokalny Relay Runtime',
      progressStepHealth: 'SprawdÅº stan Relay',
      progressStepInstall: 'Zainstaluj Relay Runtime',
      progressStepStart: 'Uruchom Relay Runtime',
      progressStepStop: 'Zatrzymaj Relay Runtime',
    },
    localTailscale: {
      title: 'Prywatny dostÄp z Tailscale',
      statusTitle: 'Stan',
      statusUnavailable: 'Najpierw uruchom lokalny Relay Runtime',
      statusIdle: 'Jeszcze nie wÅÄczono',
      statusWorking: 'Konfigurowanie bezpiecznego prywatnego dostÄpu',
      statusReady: 'Gotowe do uÅ¼ycia z innych urzÄdzeÅ tailnet',
      statusInstallRequired: 'Zainstaluj Tailscale, aby kontynuowaÄ',
      statusLoginRequired: 'Zaloguj siÄ do Tailscale, aby kontynuowaÄ',
      statusNeedsApproval: 'Oczekiwanie na zatwierdzenie Tailscale',
      shareableUrlTitle: 'UdostÄpnialny prywatny adres URL',
      approvalTitle: 'Wymagane zatwierdzenie',
      approvalSubtitle: 'DokoÅcz proces zatwierdzania w Tailscale i wrÃ³Ä tutaj.',
      installTitle: 'Wymagana instalacja',
      installSubtitle: 'Zainstaluj Tailscale, a potem wrÃ³Ä tutaj.',
      loginTitle: 'Wymagane logowanie',
      loginSubtitle: 'DokoÅcz logowanie do Tailscale, a potem wrÃ³Ä tutaj.',
      enableAction: 'WÅÄcz prywatny dostÄp z Tailscale',
      refreshAction: 'SprawdÅº ponownie prywatny dostÄp',
      openApprovalAction: 'OtwÃ³rz zatwierdzanie Tailscale',
      openInstallAction: 'OtwÃ³rz pobieranie Tailscale',
      openLoginAction: 'OtwÃ³rz logowanie Tailscale',
      footer: 'To utrzymuje dostÄp wyÅÄcznie w tailnecie. TwÃ³j telefon lub inny komputer rÃ³wnieÅ¼ muszÄ doÅÄczyÄ do tego samego tailnetu.',
      progressTitle: 'Konfigurowanie bezpiecznego dostÄpu Tailscale',
      progressStepDetect: 'SprawdÅº dostÄpnoÅÄ Tailscale',
      progressStepInstall: 'Zainstaluj Tailscale',
      progressStepLogin: 'Zaloguj siÄ do Tailscale',
      progressStepServeEnable: 'WÅÄcz prywatny dostÄp do Relay',
      progressStepVerifyUrl: 'SprawdÅº udostÄpnialny adres URL',
    },
    systemTaskStepPrepare: "Przygotuj zadanie",
    systemTaskStepInstallRuntime: "Zainstaluj Årodowisko uruchomieniowe",
    systemTaskStepFinish: "ZakoÅcz konfiguracjÄ",
    systemTaskCurrentStepLabel: "BieÅ¼Äcy krok",
    systemTaskLatestUpdateLabel: "Najnowsza aktualizacja",
    systemTaskBridgeUnavailable: "Zadania systemowe nie sÄ jeszcze dostÄpne w tej kompilacji.",
    systemTaskStartFailed: "Nie udaÅo siÄ uruchomiÄ zadania systemowego.",
    appearance: "WyglÄd",
    appearanceSubtitle: "Dostosuj wyglÄd aplikacji",
      voiceAssistant: "Asystent gÅosowy",
      voiceAssistantSubtitle: "Konfiguruj preferencje interakcji gÅosowej",
      memorySearch: "Lokalne wyszukiwanie pamiÄci",
      memorySearchSubtitle: "Szukaj w poprzednich rozmowach (lokalnie na urzÄdzeniu)",
      notifications: "Powiadomienia",
      notificationsSubtitle: "Preferencje powiadomieÅ push",
      attachments: "ZaÅÄczniki",
      attachmentsSubtitle: "Ustawienia przesyÅania plikÃ³w",
      sourceControl: "Kontrola wersji",
      sourceControlSubtitle: "Strategia commitÃ³w i zachowanie backendu",
      automations: "Automatyzacje",
      automationsSubtitle: "ZarzÄdzaj zaplanowanymi sesjami i cyklicznymi uruchomieniami",
      executionRunsSubtitle: "Execution runs na wielu maszynach",
      connectedServices: "PoÅÄczone usÅugi",
      connectedServicesSubtitle: "Subskrypcje Claude/Codex i profile OAuth",
      channelBridges: "Mosty kanaÅÃ³w",
      channelBridgesSubtitle: "ÅÄcz zewnÄtrzne czaty (Telegram) z sesjami",
      featuresTitle: "Funkcje",
      featuresSubtitle: "WÅÄcz lub wyÅÄcz funkcje aplikacji",
      pets: "Zwierzaki",
      petsSubtitle: "Wybierz Blink i zwierzaki towarzyszÄce na urzÄdzeniu",
    developer: "Deweloper",
    developerTools: "NarzÄdzia deweloperskie",
    about: "O aplikacji",
    actionsSettingsAboutSubtitle:
      "WÅÄczaj lub wyÅÄczaj akcje globalnie, dla powierzchni (UI/gÅos/MCP) oraz dla miejsc umieszczenia (gdzie pojawiajÄ siÄ w interfejsie). WyÅÄczone akcje sÄ blokowane w trybie fail-closed w czasie dziaÅania.",
    aboutFooter:
      "Happier Coder to mobilny klient Codex i Claude Code. DomyÅlnie uÅ¼ywa szyfrowania end-to-end, z przywracaniem konta na innych Twoich urzÄdzeniach. Nie jest powiÄzany z Anthropic.",
    whatsNew: "Co nowego",
    whatsNewSubtitle: "Zobacz najnowsze aktualizacje i ulepszenia",
    reportIssue: "ZgÅoÅ problem",
    privacyPolicy: "Polityka prywatnoÅci",
    termsOfService: "Warunki uÅ¼ytkowania",
    rateUs: "OceÅ Happier",
    rateUsSubtitle: "JeÅli podoba Ci siÄ aplikacja, krÃ³tka ocena bardzo nam pomaga",
    eula: "EULA",
    supportUs: "Wesprzyj nas",
    supportUsSubtitlePro: "DziÄkujemy za wsparcie!",
    supportUsSubtitle: "Wesprzyj rozwÃ³j projektu",
    scanQrCodeToAuthenticate: "Zeskanuj kod QR, aby poÅÄczyÄ terminal",
    githubConnected: ({ login }: { login: string }) =>
      `PoÅÄczono jako @${login}`,
    connectGithubAccount: "PoÅÄcz konto GitHub",
    claudeAuthSuccess: "PomyÅlnie poÅÄczono z Claude",
    exchangingTokens: "Wymiana tokenÃ³w...",
    usage: "UÅ¼ycie",
    usageSubtitle: "Zobacz uÅ¼ycie API i koszty",
    profiles: "Profile",
    profilesSubtitle: "ZarzÄdzaj profilami zmiennych Årodowiskowych dla sesji",
    secrets: "Sekrety",
    secretsSubtitle:
      "ZarzÄdzaj zapisanymi sekretami (po wpisaniu nie bÄdÄ ponownie pokazywane)",
      terminal: "TerminaÅ",
    session: "Sesja",
    sessionSubtitleTmuxEnabled: "Tmux wÅÄczony",
    sessionSubtitleMessageSendingAndTmux: "WysyÅanie wiadomoÅci i tmux",
        actionsSubtitle: 'Wybierz, gdzie kaÅ¼da akcja ma siÄ pojawiaÄ w aplikacji, w gÅosie i w integracjach.',
    prompts: "Prompty i umiejÄtnoÅci",
    promptsSubtitle: "Biblioteka promptÃ³w, szablony i stosy",
    servers: "Relaye",
    serversSubtitle: "Zapisane Relaye, grupy i ustawienia domyÅlne",
			    systemStatus: "Stan systemu",
			    systemStatusSubtitle: "Relaye, konto, maszyny, daemon",
		    mcpServers: "Serwery MCP",
		    mcpServersSubtitle: "ZarzÄdzaj serwerami MCP i powiÄzaniami",
		    mcpServersComingSoon: "Ustawienia serwerÃ³w MCP bÄdÄ wkrÃ³tce dostÄpne.",
		    mcpServersStrictMode: "Tryb ÅcisÅy",
		    mcpServersStrictModeSubtitle: "Zamykaj dziaÅanie, gdy ustawienia serwera MCP sÄ nieprawidÅowe.",
		    mcpServersCatalogTitle: "Katalog",
		    mcpServersUnnamed: "Nienazwany serwer",
		    mcpServersEmptyTitle: "Brak jeszcze serwerÃ³w MCP",
		    mcpServersEmptySubtitle: "Dodaj serwery MCP, aby uÅ¼ywaÄ ich w sesjach.",
		    mcpServersAddServer: "Dodaj serwer",
		    mcpServersAddServerSubtitle: "UtwÃ³rz nowy wpis serwera MCP",
		    mcpServersEditorTitle: "Serwer MCP",
		    mcpServersPickSecretTitle: "Wybierz sekret",
		    mcpServersPickSecretNoneSubtitle: "Nie wybrano sekretu",
		    mcpServersEditorBasics: "Podstawy",
		    mcpServersEditorStdio: "WejÅcie/wyjÅcie standardowe",
		    mcpServersEditorRemote: "Zdalny",
		    mcpServersEditorBindings: "PowiÄzania",
		    mcpServersFieldName: "Nazwa",
		    mcpServersFieldTitle: "TytuÅ",
		    mcpServersFieldTitlePlaceholder: "Opcjonalny tytuÅ wyÅwietlany",
		    mcpServersFieldTransport: "Rodzaj transportu",
		    mcpServersFieldCommand: "Polecenie",
		    mcpServersFieldArgs: "Argumenty",
		    mcpServersFieldUrl: "URL",
		    mcpServersBindingTitle: "PowiÄzanie",
		    mcpServersBindingEnabled: "WÅÄczone",
		    mcpServersBindingEnabledSubtitle: "WÅÄcz lub wyÅÄcz to powiÄzanie",
		    mcpServersBindingTarget: "Cel",
		    mcpServersBindingTargetSubtitle: "Gdzie ten serwer jest dostÄpny",
		    mcpServersBindingMachine: "Maszyna",
		    mcpServersBindingMachineSubtitle: "Wybierz maszynÄ",
		    mcpServersBindingDeleteSubtitle: "UsuÅ to powiÄzanie",
		    mcpServersBindingTargetAllMachines: "Wszystkie maszyny",
		    mcpServersBindingTargetMachine: ({ machine }: { machine: string }) => `Maszyna: ${machine}`,
		    mcpServersBindingTargetWorkspace: ({ machine, path }: { machine: string; path: string }) =>
		      `Workspace: ${machine} â¢ ${path}`,
		    mcpServersBindingTargetAllMachinesSubtitle: "WÅÄcz na kaÅ¼dej maszynie",
		    mcpServersBindingTargetMachineTitle: "Maszyna",
		    mcpServersBindingTargetMachineSubtitle: "WÅÄcz na jednej maszynie",
		    mcpServersBindingTargetWorkspaceTitle: "Obszar roboczy",
		    mcpServersBindingTargetWorkspaceSubtitle: "WÅÄcz tylko dla konkretnej ÅcieÅ¼ki obszaru roboczego",
		    mcpServersValidationFailed: "Ustawienia serwera MCP sÄ nieprawidÅowe.",
		    mcpServersServerNotFound: "Nie znaleziono serwera.",
		    mcpServersBindingsEmptyTitle: "Brak jeszcze powiÄzaÅ",
		    mcpServersBindingsEmptySubtitle: "Dodaj powiÄzanie, aby uÅ¼ywaÄ tego serwera.",
		    mcpServersAddBinding: "Dodaj powiÄzanie",
		    mcpServersAddBindingSubtitle: "WÅÄcz ten serwer dla maszyn lub obszarÃ³w roboczych",
		    mcpServersSaveDisabledSubtitle: "Brak zmian do zapisania.",
			    mcpServersDeleteTitle: "UsunÄÄ serwer MCP?",
			    mcpServersDeleteConfirm: ({ name }: { name: string }) => `UsunÄÄ â${name}â?`,
			    mcpServersDeleteSubtitle: "UsuÅ ten serwer z katalogu",
			    mcpServersNoMachineSelected: "Nie wybrano maszyny",
			    mcpServersDetectedTitle: "Wykryte z konfiguracji dostawcÃ³w",
			    mcpServersDetectedMachineTitle: "Maszyna",
			    mcpServersDetectedRefreshTitle: "OdÅwieÅ¼ wykryte serwery",
			    mcpServersDetectedRefreshSubtitle: "Przeskanuj pliki konfiguracyjne dostawcÃ³w na tej maszynie",
			    mcpServersDetectedWarningsTitle: "OstrzeÅ¼enia o wykrywaniu",
			    mcpServersDetectedEmptyTitle: "Brak wykrytych serwerÃ³w MCP",
			    mcpServersDetectedEmptySubtitle: "Kliknij odÅwieÅ¼, aby przeskanowaÄ konfiguracje Claude/Codex/OpenCode.",
			    mcpServersImportTitle: "ZaimportowaÄ serwer MCP?",
			    mcpServersImportConfirm: ({ provider, name }: { provider: string; name: string }) =>
			      `ZaimportowaÄ â${name}â z ${provider}?`,
			    mcpServersImportAction: "Importuj",
			    mcpServersBindingSummaryAllMachines: "Wszystkie maszyny",
			    mcpServersBindingSummaryMachines: ({ count }: { count: number }) =>
			      count === 1 ? "1 maszyna" : count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14) ? `${count} maszyny` : `${count} maszyn`,
			    mcpServersBindingSummaryWorkspaces: ({ count }: { count: number }) =>
			      count === 1 ? "1 obszar roboczy" : count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14) ? `${count} obszary robocze` : `${count} obszarÃ³w roboczych`,
			    mcpServersBindingSummaryNone: "NiepowiÄzany",
			    mcpServersPickWorkspaceTitle: "Wybierz gÅÃ³wny katalog obszaru roboczego",
			    mcpServersBindingWorkspaceRootTitle: "GÅÃ³wny katalog obszaru roboczego",
			    mcpServersBindingOverridesTitle: "Nadpisania",
			    mcpServersBindingOverridesNone: "Brak nadpisaÅ",
			    mcpServersBindingOverridesCount: ({ count }: { count: number }) =>
			      count === 1 ? "1 nadpisanie" : count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14) ? `${count} nadpisania` : `${count} nadpisaÅ`,
			    mcpServersEditorEnv: "Årodowisko",
			    mcpServersEnvAdd: "Dodaj zmiennÄ ÅrodowiskowÄ",
			    mcpServersEnvAddSubtitle: "Ustaw zmienne Årodowiskowe dla tego serwera",
			    mcpServersEnvEmptyTitle: "Brak zmiennych Årodowiskowych",
			    mcpServersEnvEmptySubtitle: "Dodaj zmienne Årodowiskowe albo uÅ¼yj zapisanych sekretÃ³w.",
			    mcpServersEditorHeaders: "NagÅÃ³wki",
			    mcpServersHeadersAdd: "Dodaj nagÅÃ³wek",
			    mcpServersHeadersAddSubtitle: "Ustaw nagÅÃ³wki HTTP/SSE dla tego serwera",
			    mcpServersHeadersEmptyTitle: "Brak nagÅÃ³wkÃ³w",
			    mcpServersHeadersEmptySubtitle: "Dodaj nagÅÃ³wki, jeÅli twÃ³j serwer wymaga uwierzytelniania.",
			    mcpServersEnvEditorTitle: "Edytuj zmiennÄ ÅrodowiskowÄ",
			    mcpServersHeadersEditorTitle: "Edytuj nagÅÃ³wek",
			    mcpServersEnvKeyLabel: "Nazwa zmiennej Årodowiskowej",
			    mcpServersEnvKeyPlaceholder: "API_KEY",
			    mcpServersHeaderKeyLabel: "Nazwa nagÅÃ³wka",
			    mcpServersHeaderKeyPlaceholder: "Authorization",
			    mcpServersValueSourceTitle: "Å¹rÃ³dÅo wartoÅci",
			    mcpServersArgsPlaceholder: "--flag\nwartoÅÄ",
			    mcpServersValueSourceLiteral: "LiteraÅ",
			    mcpServersValueSourceLiteralSubtitle: "Przechowuj wartoÅÄ (obsÅuguje szablony ${VAR})",
			    mcpServersValueSourceSavedSecret: "Zapisany sekret",
			    mcpServersValueSourceSavedSecretNamed: ({ name }: { name: string }) => `Zapisany sekret: ${name}`,
			    mcpServersValueSourceSavedSecretSubtitle: "OdwoÅaj siÄ do zapisanego sekretu",
			    mcpServersValueLiteralLabel: "WartoÅÄ",
			    mcpServersValueLiteralPlaceholder: "WartoÅÄ lub ${ENV_VAR}",
			    mcpServersValueSecretLabel: "Zapisany sekret",
			    mcpServersValueSecretSelect: "Wybierz sekret",
			    mcpServersValueSecretSelectSubtitle: "Wybierz zapisany sekret",
			    mcpServersKeyInvalid: "Klucz jest nieprawidÅowy.",
			    mcpServersKeyAlreadyExists: "Klucz juÅ¼ istnieje.",
			    mcpServersOverridesStdioTitle: "Nadpisania stdio",
			    mcpServersOverridesCommandTitle: "Nadpisz polecenie",
			    mcpServersOverridesCommandSubtitle: "UÅ¼yj innego polecenia dla tego powiÄzania",
			    mcpServersOverridesArgsTitle: "Nadpisz argumenty",
			    mcpServersOverridesArgsSubtitle: "UÅ¼yj innych argumentÃ³w dla tego powiÄzania (puste = brak argumentÃ³w)",
			    mcpServersOverridesRemoteTitle: "Zdalne nadpisania",
			    mcpServersOverridesUrlTitle: "Nadpisz URL",
			    mcpServersOverridesUrlSubtitle: "UÅ¼yj innego URL-a dla tego powiÄzania",
			    mcpServersOverridesEnvPatchTitle: "Zmiany Årodowiska",
			    mcpServersOverridesEnvPatchEmptyTitle: "Brak nadpisaÅ Årodowiska",
			    mcpServersOverridesEnvPatchEmptySubtitle: "Dodaj nadpisania lub usuniÄcia dla zmiennych Årodowiskowych.",
			    mcpServersOverridesHeadersPatchTitle: "Zmiany nagÅÃ³wkÃ³w",
			    mcpServersOverridesHeadersPatchEmptyTitle: "Brak nadpisaÅ nagÅÃ³wkÃ³w",
			    mcpServersOverridesHeadersPatchEmptySubtitle: "Dodaj nadpisania lub usuniÄcia dla nagÅÃ³wkÃ³w.",
			    mcpServersOverridesDeleteValue: "UsuÅ ten klucz dla tego powiÄzania",
			    mcpServersOverridesEnvPatchAddTitle: "Dodaj nadpisanie Årodowiska",
			    mcpServersOverridesEnvPatchAddSubtitle: "Ustaw lub nadpisz zmiennÄ ÅrodowiskowÄ dla tego powiÄzania",
			    mcpServersOverridesEnvPatchDeleteTitle: "UsuÅ klucz Årodowiska",
			    mcpServersOverridesEnvPatchDeleteSubtitle: "UsuÅ zmiennÄ ÅrodowiskowÄ dla tego powiÄzania",
			    mcpServersOverridesHeadersPatchAddTitle: "Dodaj nadpisanie nagÅÃ³wka",
			    mcpServersOverridesHeadersPatchAddSubtitle: "Ustaw lub nadpisz nagÅÃ³wek dla tego powiÄzania",
			    mcpServersOverridesHeadersPatchDeleteTitle: "UsuÅ klucz nagÅÃ³wka",
			    mcpServersOverridesHeadersPatchDeleteSubtitle: "UsuÅ nagÅÃ³wek dla tego powiÄzania",
			    mcpServersOverridesDeleteEnvTitle: "UsuÅ klucz Årodowiska",
			    mcpServersOverridesDeleteEnvPrompt: "Wpisz nazwÄ zmiennej Årodowiskowej do usuniÄcia dla tego powiÄzania.",
			    mcpServersOverridesDeleteHeaderTitle: "UsuÅ klucz nagÅÃ³wka",
			    mcpServersOverridesDeleteHeaderPrompt: "Wpisz nazwÄ nagÅÃ³wka do usuniÄcia dla tego powiÄzania.",
			    mcpServersOverridesCommandRequired: "Nadpisanie polecenia jest wÅÄczone, ale puste.",
			    mcpServersOverridesUrlRequired: "Nadpisanie URL-a jest wÅÄczone, ale puste.",
		    mcpServersTestTitle: "Test serwera",
			    mcpServersTestFooter: "DziaÅa na wybranej maszynie. Å»adne sekrety nie sÄ pokazywane w wynikach.",
			    mcpServersTestMachineTitle: "Test na maszynie",
			    mcpServersTestBindingTitle: "UÅ¼yj powiÄzania",
			    mcpServersTestNoBinding: "Brak powiÄzania",
			    mcpServersTestNoBindingSubtitle: "Testuj bez nadpisaÅ powiÄzania",
			    mcpServersTestDirectoryTitle: "Katalog roboczy",
			    mcpServersTestDirectorySubtitle: "Stuknij, aby ustawiÄ katalog",
			    mcpServersTestDirectoryPrompt: "Wpisz katalog roboczy dla testu.",
			    mcpServersTestRunTitle: "Testuj serwer",
			    mcpServersTestRunSubtitle: "PoÅÄcz i wyÅwietl narzÄdzia",
			    mcpServersTestResultOkTitle: "Test zakoÅczony powodzeniem",
			    mcpServersTestResultOkSubtitle: ({
			      toolCount,
			      durationMs,
			    }: {
			      toolCount: number;
			      durationMs: number;
			    }) => `${toolCount} narzÄdzi Â· ${durationMs} ms`,
			    mcpServersTestResultErrorTitle: "Test nie powiÃ³dÅ siÄ",
        ...mcpServersUxTranslationExtension,
        ...acpCatalogTranslationExtension.settings,

			    // Dynamic settings messages
			    accountConnected: ({ service }: { service: string }) =>
		      `Konto ${service} poÅÄczone`,
    machineStatus: ({
      name,
      status,
    }: {
      name: string;
      status: "online" | "offline";
    }) => `${name} jest ${status === "online" ? "w sieci" : "poza sieciÄ"}`,
		  featureToggled: ({
		      feature,
		      enabled,
		    }: {
		      feature: string;
		      enabled: boolean;
		    }) => `${feature} ${enabled ? "wÅÄczona" : "wyÅÄczona"}`,
		  },

		  systemStatus: {
		    sections: {
		      application: "Aplikacja",
		      updates: "Aktualizacje",
		      appHealth: "Stan aplikacji i synchronizacji",
		      currentServer: "BieÅ¼Äcy Relay",
      identity: "Zalogowana toÅ¼samoÅÄ",
      configuredServers: "Skonfigurowane Relaye",
      machinesActiveServer: "Maszyny (aktywny Relay)",
      machinesOtherServer: ({ server }: { server: string }) => `Maszyny (${server})`,
      actions: "Akcje",
    },
    application: {
      appVersion: "Wersja aplikacji",
      nativeVersion: "Wersja natywna",
      buildNumber: "Numer kompilacji",
      applicationId: "ID aplikacji",
      updateChannel: "KanaÅ aktualizacji",
      updateId: "ID bieÅ¼Äcej aktualizacji",
      runtimeVersion: "Wersja runtime",
      updateCreatedAt: "Data bieÅ¼Äcej aktualizacji",
      launchSource: "Å¹rÃ³dÅo uruchomienia",
      launchSourceEmbedded: "Osadzony binarny natywny",
      launchSourceOta: "Pobrana aktualizacja OTA",
      launchSourceUnknown: "Nieznane",
    },
    updates: {
      otaStatus: "Status OTA",
      lastChecked: "Ostatnie sprawdzenie",
      openStore: "OtwÃ³rz aktualizacjÄ sklepu",
      available: "DostÄpne",
      checkNow: "SprawdÅº teraz",
      checkNowSubtitle: "RÄcznie sprawdÅº, czy na bieÅ¼Äcym kanale jest nowsza aktualizacja OTA.",
      applyNow: "Zastosuj aktualizacjÄ teraz",
      disabled: "WyÅÄczone",
      applying: "Trwa stosowanie aktualizacji",
      readyToApply: "Gotowe do zastosowania",
      downloading: "Pobieranie",
      downloadingProgress: ({ progress }: { progress: string }) => `Pobieranie (${progress})`,
      checking: "Sprawdzanie",
      error: "BÅÄd",
      upToDate: "Aktualne",
      unknown: "Nieznane",
    },
    ui: {
      dataReady: "Dane gotowe",
      realtime: "Czas rzeczywisty",
      socket: "Socket (WebSocket)",
      socketLastError: ({ error }: { error: string }) => `Ostatni bÅÄd: ${error}`,
      lastSync: "Ostatnia synchronizacja",
    },
    server: {
      activeServer: "Aktywny Relay",
    },
    identity: {
      accountId: "Id konta",
      username: "Nazwa uÅ¼ytkownika",
    },
    servers: {
      noneConfigured: "Brak skonfigurowanych RelayÃ³w",
      active: "Aktywny",
    },
    machines: {
      none: "Brak maszyn",
      status: ({ status }: { status: string }) => `Status: ${status}`,
    },
    machine: {
      unknownHost: "Nieznana maszyna",
      online: "W sieci",
      offline: "Poza sieciÄ",
      fetchDoctorSnapshot: {
        loading: "Pobieranie relaya/konta daemonaâ¦",
        invalid: "Nie udaÅo siÄ odczytaÄ doctor snapshot z maszyny",
      },
      daemonAttributionUnknown: "Relay/konto daemona: nieznane",
      daemonAttribution: ({ serverUrl, accountId }: { serverUrl: string; accountId: string }) =>
        `Daemon: ${serverUrl} â¢ ${accountId}`,
      daemonAttributionAge: ({ age }: { age: string }) => `Ostatnio sprawdzono: ${age}`,
      cliVersionBullet: ({ version }: { version: string }) => ` â¢ v${version}`,
    },
    mismatch: "NiezgodnoÅÄ",
    time: {
      secondsAgo: ({ count }: { count: number }) => `${count}s temu`,
      minutesAgo: ({ count }: { count: number }) => `${count}m temu`,
      hoursAgo: ({ count }: { count: number }) => `${count}h temu`,
      daysAgo: ({ count }: { count: number }) => `${count}d temu`,
    },
    actions: {
      runDiagnosis: "Uruchom diagnostykÄ",
      runDiagnosisSubtitle: "Wykrywa niezgodnoÅci relaya/konta/daemona",
      refreshMachineAttribution: "OdÅwieÅ¼ atrybucjÄ daemona",
      refreshMachineAttributionSubtitle: "Pobierz relay/konto daemona dla kilku maszyn online",
      copyJson: "Kopiuj JSON stanu systemu",
      copyJsonSubtitle: "UdostÄpnij zredagowany snapshot dla wsparcia",
    },
  },

  diagnosis: {
    title: "Diagnostyka",
    sections: {
      overview: "Podsumowanie",
      actions: "Akcje",
      pasteDoctorJson: "Wklej CLI doctor JSON",
      machineRuns: "Maszyny",
      serverProbe: "Sprawdzenie serwera",
      findings: "Wyniki",
    },
    overview: {
      activeServer: "Aktywny Relay",
      account: "Konto",
      onlineMachines: "Maszyny online (aktywny serwer)",
      cachedAttribution: ({ count }: { count: number }) => `DostÄpne snapshoty doctor w cache: ${count}`,
    },
    actions: {
      run: "Uruchom diagnostykÄ",
      runSubtitle: "Sprawdza serwer, konto, maszyny i cel daemona",
      copyReport: "Kopiuj raport diagnostyki",
      copyReportSubtitle: "Kopiuj zredagowany raport JSON dla wsparcia",
    },
    pasteDoctorJson: {
      footer: "WskazÃ³wka: uruchom `happier doctor --json` na komputerze i wklej tutaj.",
      placeholder: '{ "capturedAt": "...", ... }',
      parse: "Zweryfikuj wklejony JSON",
      ok: "Wklejony doctor JSON wyglÄda poprawnie.",
      helper: "Opcjonalnie: wklej doctor JSON, aby zdiagnozowaÄ niezgodnoÅci, gdy maszyna jest nieosiÄgalna.",
      error: ({ error }: { error: string }) => `NieprawidÅowy doctor JSON: ${error}`,
    },
    machine: {
      invalidDoctorSnapshot: "Maszyna zwrÃ³ciÅa nieprawidÅowy doctor snapshot",
    },
    machineRuns: {
      none: "Brak dostÄpnych maszyn online",
      idle: "Bezczynne",
      loading: "Uruchamianieâ¦",
      ready: "Gotowe",
      error: "BÅÄd",
    },
    serverProbe: {
      title: "Diagnostyka serwera",
      httpError: ({ status }: { status: string }) => `HTTP ${status}`,
    },
    findings: {
      notRun: "Uruchom diagnostykÄ, aby zobaczyÄ wyniki",
      notRunSubtitle: "To uruchamia bezpieczne, zredagowane sprawdzenia (bez logÃ³w, chyba Å¼e doÅÄczysz diagnostykÄ w zgÅoszeniu).",
      none: "Nie wykryto problemÃ³w",
      noneSubtitle: "JeÅli problem nadal wystÄpuje, wyÅlij zgÅoszenie z diagnostykÄ.",
      code: ({ code }: { code: string }) => `Kod: ${code}`,
      generic: {
        subtitle: ({ code }: { code: string }) => `SzczegÃ³Åy dla ${code}`,
        steps: {
          reportIssue: "WyÅlij zgÅoszenie i doÅÄcz ten raport diagnostyki.",
        },
      },
      serverMismatch: {
        title: "NiezgodnoÅÄ serwera (UI vs daemon)",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ Daemon: ${machine}`,
        steps: {
          chooseAccount: "Zdecyduj, ktÃ³rego serwera/konta chcesz uÅ¼ywaÄ.",
          switchUiServer: "Ustaw UI i daemona na ten sam serwer.",
          restartDaemon: "Zrestartuj daemona dla wÅaÅciwego serwera i sprÃ³buj ponownie.",
        },
      },
      serverMismatchPasted: {
        title: "NiezgodnoÅÄ serwera (UI vs wklejone)",
        subtitle: ({ ui, pasted }: { ui: string; pasted: string }) => `UI: ${ui} â¢ Wklejone: ${pasted}`,
      },
      settingsMismatch: {
        title: "NiezgodnoÅÄ miÄdzy ustawieniami CLI a serwerem docelowym",
        subtitle: ({ settings, resolved }: { settings: string; resolved: string }) => `settings.json: ${settings} â¢ resolved: ${resolved}`,
      },
      accountMismatch: {
        title: "NiezgodnoÅÄ konta (UI vs daemon)",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ Daemon: ${machine}`,
        steps: {
          signInSameAccount: "Upewnij siÄ, Å¼e UI i CLI sÄ zalogowane na to samo konto na tym samym serwerze.",
          cliReauth: "W CLI: wyloguj siÄ i ponownie autoryzuj na wÅaÅciwym serwerze.",
        },
      },
      machineMissingAccount: {
        title: "Maszyna nie ma informacji o koncie",
      },
      noOnlineMachines: {
        title: "Brak maszyn online",
        steps: {
          startDaemon: "Uruchom daemona (i upewnij siÄ, Å¼e dziaÅa).",
          checkNetwork: "SprawdÅº sieÄ i sprÃ³buj ponownie.",
        },
      },
      serverDiagnosticsDisabled: {
        title: "Diagnostyka serwera wyÅÄczona",
        steps: {
          ok: "To normalne, jeÅli TwÃ³j serwer ma wyÅÄczonÄ diagnostykÄ.",
        },
      },
      serverAuthError: {
        title: "BÅÄd autoryzacji serwera (401)",
      },
      serverUnreachable: {
        title: "Serwer nieosiÄgalny",
        steps: {
          checkServerUrl: "SprawdÅº URL serwera i poÅÄczenie sieciowe.",
          tryAgain: "SprÃ³buj ponownie za chwilÄ.",
        },
      },
      serverHttpError: {
        title: "BÅÄd HTTP diagnostyki serwera",
        subtitle: ({ status }: { status: string }) => `Serwer odpowiedziaÅ: ${status}`,
      },
      activeServerNotInProfiles: {
        title: "Aktywny serwer nie znajduje siÄ w zapisanych profilach",
      },
      multipleServers: {
        title: "Wykryto wiele serwerÃ³w na rÃ³Å¼nych maszynach",
      },
    },
  },

  connectedServices: {
    importAccounts: {
        unknownResult: "Wynik importu jest nieznany. OdÅwieÅ¼ listÄ kont i sprawdÅº ten profil przed ponownÄ prÃ³bÄ.",
        title: "Importuj istniejÄce logowanie",
        failed: "Nie udaÅo siÄ zaimportowaÄ logowania. SprawdÅº logowanie na wybranym komputerze i sprÃ³buj ponownie.",
        actionDescription: "Skopiuj logowanie z jednego ze swoich komputerÃ³w",
        description: "Skopiuj logowanie do zaszyfrowanego profilu. WspÃ³lne tokeny odÅwieÅ¼ania mogÄ siÄ zmieniaÄ, a lokalna aplikacja moÅ¼e poprosiÄ o ponowne logowanie.",
        unsupported: "Import niedostÄpny. Wybierz inny komputer lub zaktualizuj jego CLI.",
        credentialsUnavailable: "Brak dziaÅajÄcego logowania. Zaloguj siÄ w lokalnej aplikacji i sprÃ³buj ponownie.",
        profileConflict: "Profil naleÅ¼y do innego konta lub zmieniÅ siÄ podczas importu. Wybierz nowÄ nazwÄ.",
        reauthorizationRequired: "Zaloguj siÄ ponownie w lokalnej aplikacji i sprÃ³buj jeszcze raz.",
        imported: "Logowanie zaimportowane",
        refreshFailed: "Logowanie zostaÅo zaimportowane, ale lista kont siÄ nie odÅwieÅ¼yÅa. OtwÃ³rz ponownie poÅÄczone usÅugi.",
    },
      subscription: {
          title: "Subskrypcja",
          currentPeriod: "BieÅ¼Äcy okres",
          renewal: "Odnowienie",
          renewalOn: "WÅÄczone",
          renewalOff: "WyÅÄczone",
          active: "Aktywna",
          renews: ({ date }: { date: string }) => `Odnowienie: ${date}`,
          ends: ({ date }: { date: string }) => `Koniec: ${date}`,
          renewsInDays: ({ days }: { days: number }) => `Odnowienie za ${days} dni`,
          endsInDays: ({ days }: { days: number }) => `Koniec za ${days} dni`,
          periodEnds: ({ date }: { date: string }) => `BieÅ¼Äcy okres koÅczy siÄ ${date}`,
          period: ({ start, end }: { start: string; end: string }) => `${start} â ${end}`,
          periodStarted: ({ date }: { date: string }) => `PoczÄtek: ${date}`,
          accessUntil: ({ date }: { date: string }) => `DostÄp pozostaje aktywny do ${date}`,
          checked: ({ time }: { time: string }) => `Sprawdzono: ${time}`,
          lastKnown: ({ summary }: { summary: string }) => `Ostatnie znane dane: ${summary}`,
          unavailable: "SzczegÃ³Åy subskrypcji niedostÄpne",
          refreshFailed: "Nie udaÅo siÄ odÅwieÅ¼yÄ szczegÃ³ÅÃ³w subskrypcji. WyÅwietlane sÄ ostatnie znane informacje.",
          outdated: "SzczegÃ³Åy subskrypcji mogÄ byÄ nieaktualne.",
          none: "Brak subskrypcji",
      },
    fallbackName: "PoÅÄczona usÅuga",
    serviceNames: {
      claudeSubscription: "Subskrypcja Claude",
      openaiCodex: "Codex od OpenAI",
      openai: "Klucz API OpenAI",
      anthropic: "Klucz API Anthropic",
      gemini: "Gemini od Google",
      antigravity: 'Google Antigravity',
      github: "GitHub",
    },
    title: "PoÅÄczone usÅugi",
    authChip: {
      label: "Autoryzacja",
      labelWithCount: ({ count }: { count: number }) => `Autoryzacja: ${count}`,
      nativeLabel: "Auth CLI",
      connectedCountLabel: ({ count }: { count: number }) => `${count} poÅÄczone`,
      pendingStartLabel: ({ pool, account }: { pool: string; account: string }) => `${pool} (uruchamianie na ${account}â¦)`,
    },
    authSwitch: {
      activeTurnDisabled:
        "ZakoÅcz lub zatrzymaj bieÅ¼ÄcÄ turÄ przed zmianÄ autoryzacji.",
      readOnlyDisabled: "Do zmiany autoryzacji potrzebujesz uprawnieÅ do edycji.",
      switchFailed: "Nie udaÅo siÄ zmieniÄ autoryzacji dla tej sesji.",
            errors: {
                groupGenerationConflict: 'Pula kont zmieniÅa siÄ przed zakoÅczeniem przeÅÄczania. OdÅwieÅ¼ listÄ kont i sprÃ³buj ponownie.',
                providerStateSharingUnavailable: 'Nie moÅ¼na sprawdziÄ ustawieÅ udostÄpniania stanu dostawcy na tej maszynie. OdÅwieÅ¼ poÅÄczenie z demonem i sprÃ³buj ponownie.',
                profileDisconnected: 'Wybrane poÅÄczone konto wymaga ponownego uwierzytelnienia przed uÅ¼yciem.',
                profileMissing: 'Wybrane poÅÄczone konto nie jest juÅ¼ dostÄpne. OdÅwieÅ¼ listÄ kont i wybierz inne konto.',
                groupMissing: 'Wybrana pula kont nie jest juÅ¼ dostÄpna. OdÅwieÅ¼ listÄ kont i wybierz innÄ pulÄ.',
                metadataUpdateFailed: 'Sesja nie mogÅa zapisaÄ nowego wyboru uwierzytelnienia. SprÃ³buj ponownie po zakoÅczeniu synchronizacji sesji.',
                restartDisallowedByExecutionPolicy: 'Ta zmiana uwierzytelniania wymaga ponownego uruchomienia, ktÃ³re nie jest dozwolone podczas dziaÅania sesji. Zatrzymaj sesjÄ przed zmianÄ jej uwierzytelniania.',
                restartFailed: 'Nie moÅ¼na ponownie uruchomiÄ sesji z nowym wyborem uwierzytelnienia. Zatrzymaj sesjÄ i sprÃ³buj ponownie.',
                hotApplyFailed: 'DziaÅajÄca sesja odrzuciÅa nowy wybÃ³r uwierzytelnienia. Uruchom sesjÄ ponownie i sprÃ³buj jeszcze raz.',
                agentMismatch: 'Ten wybÃ³r uwierzytelnienia nie pasuje do backendu sesji.',
                sessionNotFound: 'Ta sesja nie jest juÅ¼ dostÄpna na wybranej maszynie.',
                unsupportedService: 'Ten backend nie obsÅuguje wybranej poÅÄczonej usÅugi.',
                accountSettingsRefreshFailed: 'Demon nie mÃ³gÅ odÅwieÅ¼yÄ ustawieÅ konta przed przeÅÄczeniem uwierzytelnienia. PoÅÄcz ponownie i sprÃ³buj jeszcze raz.',
            },
      confirmTitle: "ZmieniÄ autoryzacjÄ sesji?",
      confirmBody:
        "Sesja uruchomi siÄ ponownie albo zaktualizuje dane logowania poÅÄczonej usÅugi przed nastÄpnÄ turÄ.",
      confirmAction: "ZmieÅ autoryzacjÄ",
      status: {
        liveApplied: "Uwierzytelnianie przeÅÄczone w dziaÅajÄcej sesji",
        credentialsRefreshed: "Uwierzytelnianie odÅwieÅ¼one",
        restarting: "Ponowne uruchamianie sesji",
        appliesOnNextResume: "Zastosuje siÄ przy nastÄpnym wznowieniu",
        partialApplication: "Uwierzytelnianie czÄÅciowo przeÅÄczone",
        partialApplicationForService: ({ service }: { service: string }) => `Uwierzytelnianie ${service} nie zostaÅo w peÅni przeÅÄczone`,
      },
      partialApply: {
        title: 'Uwierzytelnianie przeÅÄczone czÄÅciowo',
        body: 'Nowe konto zostaÅo zapisane, ale zastosowanie go do tej dziaÅajÄcej sesji nie powiodÅo siÄ w peÅni. PonÃ³w prÃ³bÄ lub przywrÃ³Ä, aby zachowaÄ tÄ sesjÄ na poprzednim koncie.',
        retry: 'PonÃ³w zastosowanie do tej sesji',
        revert: 'PrzywrÃ³Ä poprzednie konto',
      },
    },
    defaultAuth: {
      title: "DomyÅlna konfiguracja backendu",
      footer:
        "Wybierz, ktÃ³rego poÅÄczonego konta ma uÅ¼ywaÄ kaÅ¼dy backend przy uruchamianiu nowej sesji.",
      agentDetailTitle: "DomyÅlne uwierzytelnianie",
      agentDetailFooter:
        "Zapisuje tÄ samÄ wartoÅÄ domyÅlnÄ, ktÃ³rej uÅ¼ywajÄ ustawienia poÅÄczonych usÅug.",
      rowDetail: "DomyÅlne",
      warning: {
        connected_profile_unavailable:
          "DomyÅlne poÅÄczone konto jest niedostÄpne; uÅ¼ywane jest uwierzytelnianie natywne.",
        connected_group_unavailable:
          "DomyÅlna poÅÄczona pula jest niedostÄpna; uÅ¼ywane jest uwierzytelnianie natywne.",
        connected_group_disabled:
          "PoÅÄczone pule sÄ tutaj wyÅÄczone; uÅ¼ywane jest uwierzytelnianie natywne.",
        connected_service_unsupported:
          "Ten backend nie obsÅuguje tej poÅÄczonej usÅugi; uÅ¼ywane jest uwierzytelnianie natywne.",
      },
      poolSuggestion: {
        body: ({ pool }: { pool: string }) => `UÅ¼yj puli ${pool}, aby sesje rotowaÅy i omijaÅy limity szybkoÅci.`,
        accept: "UÅ¼yj puli",
        dismiss: "OdrzuÄ",
      },
    },
    list: {
      empty: "Brak poÅÄczonych usÅug.",
      connectedCount: ({ count }: { count: number }) =>
        `${count} ${plural({ count, one: "poÅÄczona usÅuga", few: "poÅÄczone usÅugi", many: "poÅÄczonych usÅug" })}`,
      needsReauth: "wymaga ponownej autoryzacji",
      notConnected: "niepoÅÄczone",
      addServiceTitle: "PoÅÄcz usÅugÄ",
      addServiceMessage: "Wybierz usÅugÄ, aby poÅÄczyÄ konto.",
    },
    providerStateSharing: {
      title: "UdostÄpnianie stanu dostawcy",
      footer: "Uwierzytelnianie usÅug poÅÄczonych zawsze pozostaje odizolowane. Stan sesji jest domyÅlnie udostÄpniany miÄdzy poÅÄczonymi kontami, aby obsÅugiwani dostawcy mogli wznawiaÄ te same sesje; wyÅÄcz, aby trzymaÄ sesje oddzielnie.",
      configTitle: "UdostÄpniaj konfiguracjÄ dostawcy",
      agentConfigTitle: ({ agent }: { agent: string }) => `UdostÄpnianie konfiguracji: ${agent}`,
      configLinkedTitle: "Linkuj aktywnÄ konfiguracjÄ",
      configLinkedSubtitle: "UÅ¼ywaj linkÃ³w tam, gdzie sÄ obsÅugiwane, aby sesje usÅug poÅÄczonych czytaÅy bieÅ¼ÄcÄ konfiguracjÄ dostawcy.",
      configCopiedTitle: "Kopiuj migawkÄ konfiguracji",
      configCopiedSubtitle: "Kopiuj konfiguracjÄ dostawcy za kaÅ¼dym razem, gdy materializowane jest uwierzytelnianie.",
      configIsolatedTitle: "Izoluj konfiguracjÄ",
      configIsolatedSubtitle: "Nie udostÄpniaj natywnej konfiguracji dostawcy katalogom domowym usÅug poÅÄczonych.",
      stateTitle: "UdostÄpniaj sesje i stan dostawcy",
      agentStateTitle: ({ agent }: { agent: string }) => `UdostÄpnianie sesji i stanu: ${agent}`,
      stateEnabledSubtitle: "PozwÃ³l obsÅugiwanym dostawcom wznawiaÄ te same sesje miÄdzy uwierzytelnianiem natywnym i poÅÄczonym.",
      stateDisabledSubtitle: "Trzymaj sesje i lokalny stan dostawcy oddzielnie, chyba Å¼e wÅÄczy je przepÅyw specyficzny dla dostawcy.",
      sharedStatePrivacyTitle: "UdostÄpnij stan dostawcy",
      sharedStatePrivacyBody: ({ agent }: { agent: string }) =>
        `${agent} moÅ¼e odczytywaÄ lokalne pliki sesji dostawcy z katalogÃ³w usÅug poÅÄczonych. WÅÄczaj to tylko dla kont, ktÃ³re moÅ¼esz bezpiecznie powiÄzaÄ.`,
      sharedStateActiveNoteTitle: "Sesje sÄ udostÄpniane miÄdzy poÅÄczonymi kontami",
      sharedStateActiveNoteBody: "ObsÅugiwani dostawcy mogÄ odczytywaÄ Twoje lokalne pliki sesji dostawcy na wszystkich poÅÄczonych kontach. WyÅÄcz âUdostÄpniaj sesje i stan dostawcyâ, aby trzymaÄ sesje kaÅ¼dego konta oddzielnie.",
      unavailable: {
        notImplemented: "UdostÄpnianie nie jest jeszcze dostÄpne dla tego dostawcy.",
        dynamicDiagnosticsRequired: "Przed wÅÄczeniem udostÄpnianie wymaga sprawdzenia dostÄpnoÅci w czasie dziaÅania.",
      },
    },
    quota: {
      refreshing: "OdÅwieÅ¼anie uÅ¼yciaâ¦",
      loading: "Åadowanieâ¦",
      error: ({ message }: { message: string }) => `BÅÄd: ${message}`,
      lastUpdated: ({ time }: { time: string }) => `Ostatnia aktualizacja: ${time}`,
      lastUpdatedStale: ({ time }: { time: string }) =>
        `Ostatnia aktualizacja: ${time} â¢ nieaktualne`,
      noData: "Brak danych limitu",
      planLabel: ({ plan }: { plan: string }) => `Plan: ${plan}`,
      recoveryCreditTitle: ({ count }: { count: number }) => count === 1 ? "1 reset available" : `${count} resets available`,
      recoveryCreditSubtitle: "Zastosuj reset uÅ¼ycia, aby teraz odzyskaÄ limit.",
      recoveryCreditExpires: ({ time }: { time: string }) => `Expires: ${time}`,
      recoveryCreditApplying: "Stosowanie resetuâ¦",
      recoveryCreditMachineUnavailable: "Brak aktywnej maszyny, na ktÃ³rej moÅ¼na zastosowaÄ ten reset.",
      recoveryCreditNothingToReset: "Å»adne wyczerpane okno uÅ¼ycia nie wymaga obecnie resetu.",
      recoveryCreditBadge: ({ count }: { count: number }) => count === 1 ? "1 reset" : `${count} resets`,
      remaining: ({ percent }: { percent: string }) => `PozostaÅo ${percent}`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `PozostaÅo ${percent} Â· reset za ${reset}`,
      usageCount: ({ used, limit }: { used: number; limit: number }) =>
        `${used}/${limit} uÅ¼yto`,
      duration: {
        seconds: ({ seconds }: { seconds: number }) => `${seconds} s`,
        now: "teraz",
        outdated: "nieaktualne",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}d ${hours}g`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}g ${minutes}m`,
        hours: ({ hours }: { hours: number }) => `${hours}g`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}m`,
      },
    },
    account: {
      refreshA11y: "OdÅwieÅ¼ uÅ¼ycie i limity",
      usageCaption: "UÅ¼ycie",
      resetsCaption: "Resety limitu",
      credits: {
        title: "Kredyty",
        balance: ({ balance }: { balance: string }) => `${balance} kredytÃ³w`,
        spent: "Brak",
        includedUsed: "Limity w planie wykorzystane Â· kredyty dostÄpne",
      },
      usedDetail: ({ used, limit }: { used: string; limit: string }) => `${used}/${limit} uÅ¼yte`,
      capacity: ({ percent }: { percent: number }) => `${percent}% pojemnoÅci`,
      memberEnabledLabel: "WÅÄczone w puli",
      poolsLabel: "Pule",
      planEmailSubtitle: ({ plan, email }: { plan: string; email: string }) => `${plan} Â· ${email}`,
      poolsCount: ({ count }: { count: number }) => count === 1 ? "1 pula" : `${count} pul`,
      defaultStarA11y: "Konto domyÅlne",
      setActiveA11y: "Ustaw jako aktywne konto",
      activeMemberA11y: "Aktywne konto",
      resets: {
        use: "UÅ¼yj",
        available: "Reset dostÄpny",
        remainingCount: ({ count }: { count: number }) => `Zapisane resetowania: ${count}`,
        appliesTo: ({ limits }: { limits: string }) => `Dotyczy: ${limits}`,
        fiveHourLimit: "Limit 5-godzinny",
        weeklyLimit: "Limit tygodniowy",
        unavailableReasons: {
          paused: "Wstrzymano",
          cooldown: "Oczekiwanie na koniec przerwy",
          ineligible: "Nie kwalifikuje siÄ",
          not_selected: "Nie wybrano",
          provider_unavailable: "Dostawca niedostÄpny",
          not_started: "Jeszcze nie rozpoczÄto",
          expired: "WygasÅo",
          consumed: "JuÅ¼ uÅ¼yto",
          unknown: "Obecnie niedostÄpne",
        },
        rowLabel: ({ date, countdown }: { date: string; countdown: string }) => `Wygasa ${date} Â· ${countdown}`,
        now: "teraz",
        inDays: ({ days }: { days: number }) => `za ${days}d`,
        confirmTitle: "UÅ¼yÄ tego resetu?",
        confirmMessage: "Zastosuje reset uÅ¼ycia, aby od razu odzyskaÄ limit. Nie moÅ¼na tego cofnÄÄ.",
        confirmCta: "UÅ¼yj resetu",
      },
    },
    requestErrors: {
      unreachable: "Nie moÅ¼na poÅÄczyÄ siÄ z serwerem Happier. SprawdÅº sieÄ lub poÅÄczenie VPN i sprÃ³buj ponownie.",
      timeout: "Serwer Happier nie odpowiedziaÅ w odpowiednim czasie.",
      serverHttp: ({ status }: { status: string }) => `Serwer Happier zwrÃ³ciÅ bÅÄd (${status}). SprÃ³buj ponownie za chwilÄ.`,
    },
    oauthPaste: {
      invalidConfig: "NieprawidÅowa konfiguracja poÅÄczonej usÅugi.",
      connectWebGroupTitle: "PoÅÄcz (web)",
      connectWebDescription:
        "OtwÃ³rz URL autoryzacji, dokoÅcz OAuth w przeglÄdarce, a nastÄpnie skopiuj i wklej koÅcowy przekierowany URL z powrotem do Happier.",
      openAuthorizationUrl: "OtwÃ³rz URL autoryzacji",
      opensInNewTab: "Otwiera siÄ w nowej karcie",
      preparing: "Przygotowywanieâ¦",
      pasteRedirectUrl: "Wklej URL przekierowania",
      pasteRedirectUrlPlaceholder: "Wklej URL przekierowania",
      pasteRedirectUrlPromptBody:
        "Po ukoÅczeniu OAuth skopiuj koÅcowy przekierowany URL z paska adresu przeglÄdarki i wklej go tutaj.",
      providerOverrides: {
        antigravity: {
          connectWebDescription: "NastÄpny krok: zaloguj siÄ przez Google. Antigravity wyÅwietli kod autoryzacji do skopiowania.",
          pasteRedirectUrlPromptBody: "1) Zaloguj siÄ przez Google. 2) Skopiuj kod autoryzacji wyÅwietlony na antigravity.google. 3) Wklej go poniÅ¼ej i pozostaw to logowanie otwarte.",
          pasteRedirectUrlPlaceholder: "Wklej kod autoryzacji Antigravity",
          pasteRedirectUrlTitle: "Wklej kod autoryzacji",
        },
        claudeSubscription: {
          connectWebDescription:
            "NastÄpny krok: zaloguj siÄ na otwartej stronie. Claude moÅ¼e pokazaÄ ciÄg kodu zamiast automatycznego przekierowania.",
          pasteRedirectUrlPromptBody:
            "1) Zaloguj siÄ na otwartej stronie. 2) Skopiuj koÅcowy URL albo peÅnÄ wartoÅÄ \"code#state\" pokazanÄ przez Claude. 3) Wklej jÄ w polu poniÅ¼ej.",
          pasteRedirectUrlPlaceholder: "Wklej URL przekierowania lub code#state",
          errors: {
            missingState:
              "Brakuje stanu OAuth. JeÅli Claude pokazuje kod, skopiuj peÅnÄ wartoÅÄ \"code#state\", a nie sam kod.",
          },
        },
      },
      tryDeviceInstead: "SprÃ³buj uwierzytelniania urzÄdzenia",
      tryEmbeddedInstead: "SprÃ³buj przeglÄdarki w aplikacji",
      working: "Przetwarzanieâ¦",
      alerts: {
        connectedTitle: "PoÅÄczono",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId} (${profileId}) jest poÅÄczone.`,
        failedToOpenUrl: "Nie udaÅo siÄ otworzyÄ URL",
        failedToConnect: "Nie udaÅo siÄ poÅÄczyÄ",
      },
      errors: {
        missingState: "Brak stanu OAuth w URL przekierowania.",
        stateMismatch: "Ta odpowiedÅº autoryzacji nie pasuje do bieÅ¼Äcej prÃ³by. Rozpocznij nowÄ autoryzacjÄ.",
        rejected: ({ reason }: { reason: string }) => `Dostawca odrzuciÅ autoryzacjÄ: ${reason}`,
        rejectedGeneric: "Dostawca odrzuciÅ autoryzacjÄ.",
        exchangeOutcomeUnknown: "Nie udaÅo siÄ potwierdziÄ, czy logowanie siÄ zakoÅczyÅo. SprawdÅº poÅÄczone konta i w razie potrzeby zaloguj siÄ ponownie przy uÅ¼yciu nowego kodu.",
        responseKept: "Å»Ädanie nie zostaÅo wysÅane. SprawdÅº poÅÄczenie i naciÅnij Kontynuuj, aby uÅ¼yÄ wklejonej odpowiedzi.",
      },
    },
    oauthEmbedded: {
      title: "PoÅÄcz (przeglÄdarka w aplikacji)",
      description:
        "Rozpocznij logowanie w osadzonej przeglÄdarce. JeÅli to nie zadziaÅa, uÅ¼yj metody wklejania przekierowania.",
      startButton: "Rozpocznij logowanie",
    },
    deviceAuth: {
      invalidConfig: "NieprawidÅowa konfiguracja poÅÄczonej usÅugi.",
      title: "PoÅÄcz (urzÄdzenie)",
      description:
        "OtwÃ³rz stronÄ weryfikacji, wpisz kod i pozostaw ten ekran otwarty, aÅ¼ poÅÄczenie zostanie zakoÅczone.",
      openVerificationUrl: "OtwÃ³rz stronÄ weryfikacji",
      userCode: "Kod uÅ¼ytkownika",
      securityHint:
        "WskazÃ³wka: stuknij Kopiuj, aby skopiowaÄ kod. Wpisuj go tylko na auth.openai.com. Nigdy nikomu go nie udostÄpniaj.",
      deviceAuthDisabledHint:
        "JeÅli strona weryfikacji informuje, Å¼e autoryzacja kodem urzÄdzenia jest wyÅÄczona, wÅÄcz âEnable device code authorization for Codexâ w ustawieniach ChatGPT i sprÃ³buj ponownie.",
      preparing: "Przygotowywanieâ¦",
      waiting: "Oczekiwanie na zatwierdzenieâ¦",
      polling: "Sprawdzanie zatwierdzeniaâ¦",
      usePasteInstead: "UÅ¼yj zamiast tego wklejonego URL przekierowania",
      useBrowserInstead: "UÅ¼yj zamiast tego przeglÄdarki w aplikacji",
      alerts: {
        connectedTitle: "PoÅÄczono",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId} (${profileId}) jest poÅÄczone.`,
        failedToConnect: "Nie udaÅo siÄ poÅÄczyÄ",
        failedToStart: "Nie udaÅo siÄ rozpoczÄÄ uwierzytelniania urzÄdzenia",
      },
    },
    diagnostics: {
      title: {
        provider_session_state_unavailable_for_resume: "PrzeÅÄczenie niedostÄpne",
        connected_service_materialization_identity_missing: "Brakuje toÅ¼samoÅci usÅugi poÅÄczonej",
        resume_reachability_inputs_missing: "Nie moÅ¼na zweryfikowaÄ wznowienia sesji",
        metadata_update_failed: "Nie zapisano wyboru uwierzytelniania",
        no_eligible_group_member: "Brak dostÄpnego konta zapasowego",
        recovery_retry_scheduled: "Zaplanowano odzyskiwanie dostawcy",
        recovery_dead_lettered: "Odzyskiwanie dostawcy wymaga uwagi",
        runtime_auth_recovery_superseded: "Przywracanie dostawcy zostaÅo zastÄpione",
        runtime_auth_generation_stale: "Przywracanie dostawcy jest nieaktualne",
        hot_apply_unavailable: "PrzeÅÄczenie konta na Å¼ywo jest niedostÄpne",
        app_server_unavailable: "Serwer aplikacji dostawcy jest niedostÄpny",
        provider_account_adoption_mismatch: "Dostawca nie przeÅÄczyÅ konta",
        provider_account_identity_unverified: "ToÅ¼samoÅÄ konta dostawcy nie jest zweryfikowana",
        post_switch_verification_failed: "Nie udaÅo siÄ zweryfikowaÄ konta dostawcy",
        quota_snapshot_stale: "Dane limitu sÄ nieaktualne",
        quota_fetch_disabled: "Sprawdzanie limitÃ³w jest wyÅÄczone",
        quota_fetch_backoff: "Sprawdzanie limitÃ³w jest wstrzymane",
        auth_surface_weakly_verified: "Przepisanie uwierzytelniania zweryfikowane",
        connected_service_restart_requested: "ZaÅ¼Ädano ponownego uruchomienia sesji",
        connected_service_credential_reconnect_required: "PoÅÄczone konto wymaga ponownego poÅÄczenia",
        claude_subscription_missing_claude_code_scope: "DostÄp Claude Code wymaga ponownego poÅÄczenia",
        claude_subscription_native_auth_materialization_failed: "Nie moÅ¼na byÅo przygotowaÄ poÅwiadczeÅ Claude Code",
        claude_subscription_setup_token_not_supported_for_unified: "Token konfiguracyjny Claude nie moÅ¼e uruchomiÄ trybu Unified",
      },
      status: {
        providerSessionStateUnavailableForResume: "Nie moÅ¼na byÅo przenieÅÄ stanu sesji",
        providerAccountAdoptionMismatch: "Dostawca pozostaÅ na innym koncie",
        postSwitchVerificationFailed: "Nie moÅ¼na byÅo zweryfikowaÄ konta dostawcy",
        recoveryRetryScheduled: "Zaplanowano ponownÄ prÃ³bÄ odzyskiwania dostawcy",
        metadataUpdateFailed: "Nie moÅ¼na byÅo zapisaÄ wyboru uwierzytelniania",
        noEligibleGroupMember: "Brak kwalifikujÄcego siÄ konta zapasowego",
        provider_session_state_unavailable_for_resume: "Nie udaÅo siÄ przenieÅÄ stanu sesji",
        connected_service_materialization_identity_missing: "Brakuje toÅ¼samoÅci usÅugi poÅÄczonej",
        resume_reachability_inputs_missing: "Nie moÅ¼na zweryfikowaÄ wznowienia sesji",
        metadata_update_failed: "Nie udaÅo siÄ zapisaÄ wyboru uwierzytelniania sesji",
        no_eligible_group_member: "Å»adne konto zapasowe nie jest dostÄpne",
        recovery_retry_scheduled: "Zaplanowano ponowienie odzyskiwania dostawcy",
        recovery_dead_lettered: "Odzyskiwanie dostawcy osiÄgnÄÅo limit ponowieÅ",
        runtime_auth_recovery_superseded: "Przywracanie dostawcy zostaÅo zastÄpione",
        runtime_auth_generation_stale: "Generacja przywracania dostawcy jest nieaktualna",
        hot_apply_unavailable: "PrzeÅÄczenie konta na Å¼ywo niedostÄpne",
        app_server_unavailable: "Serwer aplikacji dostawcy niedostÄpny",
        provider_account_adoption_mismatch: "Dostawca pozostaÅ na innym koncie",
        provider_account_identity_unverified: "ToÅ¼samoÅÄ konta dostawcy niezweryfikowana",
        post_switch_verification_failed: "Nie udaÅo siÄ zweryfikowaÄ konta dostawcy",
        quota_snapshot_stale: "Dane limitu sÄ nieaktualne",
        quota_fetch_disabled: "Sprawdzanie limitÃ³w wyÅÄczone",
        quota_fetch_backoff: "Sprawdzanie limitÃ³w tymczasowo wstrzymane",
        auth_surface_weakly_verified: "Przepisanie uwierzytelniania sÅabo zweryfikowane",
        connected_service_restart_requested: "ZaÅ¼Ädano ponownego uruchomienia sesji",
        connected_service_credential_reconnect_required: "PoÅÄczone konto wymaga ponownego poÅÄczenia",
        claude_subscription_missing_claude_code_scope: "PoÅÄcz ponownie subskrypcjÄ Claude dla Claude Code",
        claude_subscription_native_auth_materialization_failed: "Nie moÅ¼na byÅo przygotowaÄ natywnego uwierzytelniania Claude Code",
        claude_subscription_setup_token_not_supported_for_unified: "PoÅÄcz ponownie Claude przez OAuth dla trybu Unified",
      },
      body: {
        default: "SprawdÅº poÅÄczone konta i sprÃ³buj ponownie.",
        provider_session_state_unavailable_for_resume: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `Review connected accounts, then start fresh under the selected account or continue with the current account. ${agentId} reported: ${reason}.`,
        connected_service_materialization_identity_missing: "W tej sesji brakuje toÅ¼samoÅci usÅugi poÅÄczonej potrzebnej do ponownego uÅ¼ycia zmaterializowanego stanu dostawcy. Zacznij od nowa na wybranym koncie albo kontynuuj z bieÅ¼Äcym kontem.",
        resume_reachability_inputs_missing: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `The daemon could not verify ${agentId} resume state because required resume inputs were missing. Reported reason: ${reason}. Start fresh under the selected account or continue with the current account.`,
        metadata_update_failed: "Sesja nie mogÅa zapisaÄ nowego wyboru uwierzytelniania. SprÃ³buj ponownie po zakoÅczeniu synchronizacji sesji.",
        no_eligible_group_member: "Å»adne konto w tej puli nie kwalifikuje siÄ obecnie jako zapasowe. SprawdÅº poÅÄczone konta i w razie potrzeby poÅÄcz profil ponownie.",
        recovery_retry_scheduled: "Happier zaplanowaÅ ponowienie odzyskiwania dostawcy. MoÅ¼esz ponowiÄ teraz albo sprawdziÄ poÅÄczone konta.",
        recovery_dead_lettered: "Happier wyczerpaÅ automatyczne ponowienia odzyskiwania dostawcy. SprawdÅº poÅÄczone konta albo poÅÄcz ponownie wybrany profil.",
        runtime_auth_recovery_superseded: "Ta prÃ³ba przywracania dostawcy zostaÅa zastÄpiona nowszym stanem poÅÄczonej usÅugi. Happier nie bÄdzie ponawiaÄ nieaktualnego konta.",
        runtime_auth_generation_stale: "Ta prÃ³ba przywracania dostawcy naleÅ¼y do starszej generacji poÅÄczonej usÅugi. Poczekaj na najnowsze przeÅÄczenie albo sprawdÅº poÅÄczone konta.",
        hot_apply_unavailable: "Ten dostawca nie moÅ¼e bezpiecznie przeÅÄczyÄ uwierzytelniania w dziaÅajÄcej sesji. Happier poczeka na bezpieczny restart albo nastÄpnÄ odpowiedniÄ ÅcieÅ¼kÄ odzyskiwania.",
        app_server_unavailable: "Serwer aplikacji dostawcy nie byÅ dostÄpny, aby zweryfikowaÄ lub zastosowaÄ przeÅÄczenie uwierzytelniania. SprÃ³buj ponownie, gdy sesja bÄdzie gotowa.",
        provider_account_adoption_mismatch: "Dostawca pozostaÅ na innym koncie po przeÅÄczeniu. SprawdÅº poÅÄczone konta albo ponÃ³w przeÅÄczenie.",
        provider_account_identity_unverified: "Happier nie mÃ³gÅ potwierdziÄ toÅ¼samoÅci aktywnego konta dostawcy. BÄdzie unikaÄ rozgaÅÄziania na to samo konto, dopÃ³ki nie bÄdzie silniejszego potwierdzenia.",
        post_switch_verification_failed: "Happier nie mÃ³gÅ zweryfikowaÄ, czy dostawca przyjÄÅ wybrane konto. SprawdÅº poÅÄczone konta albo ponÃ³w przeÅÄczenie.",
        quota_snapshot_stale: "Najnowszy zrzut limitu jest zbyt stary, aby wykonaÄ proaktywne przeÅÄczenie. Happier bÄdzie uÅ¼ywaÄ reaktywnego odzyskiwania, aÅ¼ pojawiÄ siÄ ÅwieÅ¼e dane limitu.",
        quota_fetch_disabled: "Sprawdzanie limitÃ³w jest obecnie wyÅÄczone dla tego dostawcy. Happier bÄdzie nadal uÅ¼ywaÄ reaktywnego odzyskiwania.",
        quota_fetch_backoff: "Sprawdzanie limitÃ³w jest tymczasowo wstrzymane po odpowiedzi dostawcy lub sieci. Happier ponowi odÅwieÅ¼anie limitÃ³w pÃ³Åºniej.",
        auth_surface_weakly_verified: "Happier zweryfikowaÅ, Å¼e wybrane pliki uwierzytelniania zostaÅy przepisane, ale ten dostawca nie ujawnia dokÅadnej toÅ¼samoÅci aktywnego konta.",
        connected_service_restart_requested: "Happier zaÅ¼ÄdaÅ bezpiecznego ponownego uruchomienia sesji, aby zastosowaÄ wybrane poÅÄczone konto.",
        connected_service_credential_reconnect_required: "Wybrane poÅÄczone konto musi zostaÄ poÅÄczone ponownie, zanim bÄdzie moÅ¼na wznowiÄ tÄ sesjÄ. PoÅÄcz profil ponownie, a potem sprÃ³buj jeszcze raz.",
        claude_subscription_missing_claude_code_scope: "Ten profil Claude zostaÅ poÅÄczony przed nadaniem zakresÃ³w Claude Code. PoÅÄcz go ponownie, a potem ponÃ³w sesjÄ lub przeÅÄczenie puli.",
        claude_subscription_native_auth_materialization_failed: "Happier nie mÃ³gÅ utworzyÄ natywnego pliku poÅwiadczeÅ Claude Code dla tego profilu. PoÅÄcz profil ponownie albo wybierz innego czÅonka puli.",
        claude_subscription_setup_token_not_supported_for_unified: "Tryb Claude Unified musi uruchamiaÄ CLI Claude z natywnymi poÅwiadczeniami OAuth. PoÅÄcz ten profil ponownie przez OAuth zamiast tokenu konfiguracyjnego.",
      },
      actions: {
        viewLatestFork: "Zobacz najnowszy fork",
        viewNativeFork: "Zobacz natywny fork",
      },
    },
    reconnect: {
      identityMismatchTitle: "ZastÄpiÄ poÅÄczone konto?",
      identityMismatchBody:
        "Nowe dane uwierzytelniajÄce naleÅ¼Ä do innego konta dostawcy. PotwierdÅº, aby zachowaÄ ten sam ID profilu i zastÄpiÄ powiÄzane konto.",
      identityMismatchConfirm: "ZastÄp konto",
      targetMismatch: "To ponowne poÅÄczenie zwrÃ³ciÅo dane logowania dla innego poÅÄczonego profilu. Rozpocznij ponowne poÅÄczenie jeszcze raz z profilu docelowego.",
    },
    detail: {
      unknownService: "Nieznana poÅÄczona usÅuga.",
      actionsGroupTitle: "Akcje",
      actions: {
        setDefault: "Ustaw jako domyÅlny",
        unsetDefault: "UsuÅ domyÅlny",
        editLabel: "Edytuj etykietÄ",
        reconnect: "PoÅÄcz ponownie",
        replaceToken: "ZastÄp token",
        openAccount: "OtwÃ³rz konto",
      },
      segments: {
        accounts: "Konta",
        pools: "Pule",
      },
      setDefaultProfileTitle: "Ustaw domyÅlny profil",
      setDefaultProfileSubtitleDefault: ({ profileId }: { profileId: string }) =>
        `DomyÅlny: ${profileId}`,
      setDefaultProfileSubtitleChoose:
        "Wybierz, ktÃ³ry profil ma byÄ domyÅlnie zaznaczony",
      setProfileLabelTitle: "Ustaw etykietÄ profilu",
      setProfileLabelSubtitle:
        "Opcjonalna etykieta widoczna w selektorach logowania",
      addOauthProfileTitle: "Dodaj profil OAuth",
      addOauthProfileSubtitle: "PoÅÄcz nowy profil konta",
      addOauthProfileDeviceTitle: "Dodaj przez uwierzytelnianie urzÄdzenia",
      addOauthProfileDeviceSubtitle: "Zalecane dla web/Årodowisk zdalnych",
      addOauthProfilePasteTitle: "Dodaj przez wklejenie przekierowania",
      signInWithGoogle: 'Zaloguj siÄ przez Google',
      addOauthProfilePasteSubtitle: "RÄczny przepÅyw kopiuj/wklej URL przekierowania",
      addOauthProfileBrowserTitle: "Dodaj przez przeglÄdarkÄ w aplikacji",
      addOauthProfileBrowserSubtitle: "UÅ¼yj wbudowanej przeglÄdarki tam, gdzie to wspierane",
      connectApiKeyTitle: "PoÅÄcz kluczem API",
      connectApiKeySubtitle: "Wklej klucz API Anthropic",
      connectSetupTokenTitle: "PoÅÄcz setup-token",
      connectSetupTokenSubtitle: "Wklej setup-token Claude (z claude setup-token)",
      connectAccessTokenTitle: "PoÅÄcz token dostÄpu",
      connectAccessTokenSubtitle: "Wklej osobisty token dostÄpu GitHub",
      openGithubTokenTemplateTitle: "UtwÃ³rz token GitHub",
      openGithubTokenTemplateSubtitle: "OtwÃ³rz GitHub z wypeÅnionymi uprawnieniami potrzebnymi Happier",
      disconnectConfirmBody: ({ service, profileId }: { service: string; profileId: string }) =>
        `OdÅÄczyÄ ${service} (${profileId})?`,
      disconnectGroupCleanupConfirmBody: ({ service, profileId, groups }: { service: string; profileId: string; groups: string }) =>
        `OdÅÄczyÄ ${service} (${profileId}) i usunÄÄ z ${groups}?`,
      prompts: {
        profileIdTitle: "Id profilu",
        profileIdBody: "UÅ¼yj krÃ³tkiej etykiety, np. work, personal, alt.",
        profileIdPlaceholder: "praca",
        apiKeyTitle: "Klucz API",
        apiKeyBody: "Wklej swÃ³j klucz API Anthropic.",
        apiKeyPlaceholder: "np. sk-ant-â¦",
        setupTokenTitle: "Token konfiguracji",
        setupTokenBody: "Wklej swÃ³j setup-token Claude (z claude setup-token).",
        setupTokenPlaceholder: "np. sk-ant-oat01-â¦",
        accessTokenTitle: "Token dostÄpu",
        accessTokenBody: "Wklej swÃ³j osobisty token dostÄpu GitHub. UÅ¼yj tokena fine-grained z uprawnieniami Contents, Pull requests i Administration ustawionymi na odczyt i zapis, aby przepÅywy PR i publikowania repozytoriÃ³w mogÅy dziaÅaÄ.",
        accessTokenPlaceholder: "github_pat_â¦",
        profileLabelTitle: "Etykieta profilu",
        profileLabelBody: "Opcjonalne. WyÅwietlane w wyborze autoryzacji.",
        profileLabelPlaceholder: "Konto sÅuÅ¼bowe",
      },
      alerts: {
        invalidProfileIdTitle: "NieprawidÅowe id profilu",
        invalidProfileIdBody:
          "UÅ¼yj liter, cyfr, myÅlnika lub podkreÅlenia (maks. 64).",
        unknownProfileTitle: "Nieznany profil",
        unknownProfileBody: ({ profileId, service }: { profileId: string; service: string }) =>
          `Nie istnieje profil \"${profileId}\" dla ${service}.`,
        failedToOpenTokenSetupUrl: "Nie udaÅo siÄ otworzyÄ ustawieÅ tokena GitHub.",
      },
      errors: {
        credentialReferencedByGroup: "To konto jest nadal uÅ¼ywane przez pulÄ kont. UsuÅ je z puli i sprÃ³buj ponownie.",
        credentialNotFound: "To poÅÄczone konto zostaÅo juÅ¼ usuniÄte.",
        serviceUnsupportedServer: 'Ten relay nie obsÅuguje tej poÅÄczonej usÅugi. Zaktualizuj relay, aby jÄ poÅÄczyÄ.',
        credentialRequestFailed: "Å»Ädanie poÅÄczonego konta nie powiodÅo siÄ. OdÅwieÅ¼ poÅÄczone usÅugi i sprÃ³buj ponownie.",
        groupRequestFailed: "Å»Ädanie puli kont nie powiodÅo siÄ. OdÅwieÅ¼ poÅÄczone usÅugi i sprÃ³buj ponownie.",
        generationConflict: "Ta pula kont zmieniÅa siÄ przed zakoÅczeniem akcji. OdÅwieÅ¼ poÅÄczone usÅugi i sprÃ³buj ponownie.",
        groupNotFound: "Ta pula kont juÅ¼ nie istnieje. OdÅwieÅ¼ poÅÄczone usÅugi i sprÃ³buj ponownie.",
        memberNotFound: "To konto nie jest juÅ¼ czÅonkiem puli. OdÅwieÅ¼ poÅÄczone usÅugi i sprÃ³buj ponownie.",
        profileNotFound: "To poÅÄczone konto juÅ¼ nie istnieje. OdÅwieÅ¼ poÅÄczone usÅugi i sprÃ³buj ponownie.",
        fallbackDisabled: "RÄczne przeÅÄczanie pul jest wyÅÄczone przez ten serwer.",
        requestFailed: "Å»Ädanie poÅÄczonej usÅugi nie powiodÅo siÄ. OdÅwieÅ¼ poÅÄczone usÅugi i sprÃ³buj ponownie.",
        runtimeCooldown: ({ reset }: { reset: string }) =>
          `To konto jest w cooldownie do ${reset}.`,
        runtimeCooldownWithoutReset: "To konto jest tymczasowo w cooldownie.",
        runtimeCooldownOverrideTitle: "PrzeÅÄczyÄ na konto w cooldownie?",
        runtimeCooldownOverrideBody: ({ reset }: { reset: string }) =>
          `To konto jest w cooldownie do ${reset}. Mimo to na nie przeÅÄczyÄ?`,
        runtimeCooldownOverrideBodyWithoutReset: "To konto jest tymczasowo w cooldownie. Mimo to na nie przeÅÄczyÄ?",
        runtimeCooldownOverrideConfirm: "PrzeÅÄcz mimo to",
        disconnectGroupCleanupRetryTitle: "UsunÄÄ z pul?",
        disconnectGroupCleanupRetryBody: ({ service, profileId }: { service: string; profileId: string }) =>
          `${service} (${profileId}) jest nadal uÅ¼ywane przez pulÄ kont. UsunÄÄ je z pul i odÅÄczyÄ?`,
        disconnectGroupCleanupRetryConfirm: "UsuÅ i odÅÄcz",
      },
      profiles: {
        empty: "Brak profili.",
        connected: "PoÅÄczono",
        defaultBadge: "DomyÅlny",
        needsReauth: "Wymaga ponownej autoryzacji",
        refreshing: "OdÅwieÅ¼anie",
        refreshFailedRetryable: "OdÅwieÅ¼anie nie powiodÅo siÄ; ponowimy prÃ³bÄ",
      },
      groups: {
        title: "Pule",
        empty: "Brak pul.",
        activeMember: ({ member }: { member: string }) => `Aktywny ${member}`,
        memberIdentity: ({ label, id }: { label: string; id: string }) => `${label} (${id})`,
        enabledMembers: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} wÅÄczonych`,
        autoFallbackEnabled: "Automatyczne przeÅÄczenie wÅÄczone",
        autoFallbackDisabled: "Automatyczne przeÅÄczenie wyÅÄczone",
        strategyPriority: "KolejnoÅÄ priorytetÃ³w",
        strategyLeastLimited: "Najpierw najmniej ograniczone",
        strategyExpiryFirst: "Najpierw wygasajÄcy limit",
        strategyPerSessionSoftmax: "Na sesjÄ (losowo waÅ¼one)",
        strategyPerSessionUniform: "Na sesję (losowo)",
        strategyManual: "PrzeÅÄczanie rÄczne",
        priority: ({ priority }: { priority: string }) => `Priorytet ${priority}`,
        statusReady: "Gotowe",
        statusExhausted: "Wyczerpane",
        statusNeedsMembers: "Wymaga wÅÄczonych czÅonkÃ³w",
        cooldown: ({ time }: { time: string }) => `Cooldown do ${time}`,
        memberActive: "Aktywny czÅonek",
        memberEnabled: "WÅÄczony",
        memberDisabled: "WyÅÄczony",
        memberPriority: ({ priority }: { priority: number }) => `Priorytet ${priority}`,
        memberExhaustedUntil: ({ time }: { time: string }) => `Wyczerpane do ${time}`,
        memberQuotaExhaustedUntil: ({ time }: { time: string }) => `Limit uÅ¼ycia do ${time}`,
        memberRateLimitedUntil: ({ time }: { time: string }) => `Limit szybkoÅci do ${time}`,
        memberCapacityLimitedUntil: ({ time }: { time: string }) => `Limit pojemnoÅci do ${time}`,
        memberAuthInvalidUntil: ({ time }: { time: string }) => `Uwierzytelnianie nieprawidÅowe do ${time}`,
        memberPlanUnavailableUntil: ({ time }: { time: string }) => `Plan niedostÄpny do ${time}`,
        memberValidationBlockedUntil: ({ time }: { time: string }) => `Walidacja zablokowana do ${time}`,
        memberLastFailure: ({ reason }: { reason: string }) => `Ostatni problem: ${reason}`,
        memberAutoDisabledModelNotEntitled: "WyÅÄczono automatycznie: wybrany model jest niedostÄpny",
        warningNoEnabledMembers: "Brak wÅÄczonych czÅonkÃ³w dostÄpnych dla przeÅÄczenia awaryjnego.",
        warningNoFallbackMember: "Dodaj lub wÅÄcz kolejnego czÅonka, zanim automatyczne przeÅÄczenie bÄdzie mogÅo zmieniaÄ konta.",
      },
      groupActions: {
        title: "Akcje puli",
        createTitle: "UtwÃ³rz pulÄ",
        createSubtitle: "Dodaj pulÄ zapasowÄ dla tej poÅÄczonej usÅugi.",
        groupIdTitle: "ID puli",
        groupIdBody: "Wybierz krÃ³tki ID dla tej puli poÅÄczonej usÅugi.",
        groupIdPlaceholder: "pula-zespolu",
        invalidGroupIdTitle: "NieprawidÅowy ID puli",
        invalidGroupIdBody: "UÅ¼yj liter, cyfr, kropki, ÅÄcznika lub podkreÅlenia (maks. 64).",
        displayNameTitle: "Nazwa wyÅwietlana puli",
        displayNameBody: "Opcjonalnie. Widoczna w wyborze uwierzytelniania i ustawieniach.",
        displayNamePlaceholder: "Pula zespoÅu",
        editTitle: "Edytuj nazwÄ wyÅwietlanÄ",
        deleteTitle: "UsuÅ pulÄ",
        deleteConfirmTitle: "UsuÅ pulÄ",
        deleteConfirmBody: ({ group }: { group: string }) => `UsunÄÄ "${group}"? Sesje uÅ¼ywajÄce tej puli bÄdÄ wymagaÅy innego wyboru konta.`,
        enableFallback: "WÅÄcz automatyczne przeÅÄczenie",
        disableFallback: "WyÅÄcz automatyczne przeÅÄczenie",
        accountFallbackDisabled: "Ten serwer wyÅÄczyÅ automatyczne przeÅÄczenie.",
        runtimeFallbackUnsupported: "Tej usÅugi nie moÅ¼na uÅ¼yÄ jako konta zapasowego w czasie dziaÅania.",
        useManualStrategy: "UÅ¼yj przeÅÄczania rÄcznego",
        usePriorityStrategy: "UÅ¼yj kolejnoÅci priorytetÃ³w",
        addMember: "Dodaj czÅonka",
        addMemberSubtitle: "Dodaj istniejÄcy poÅÄczony profil do tej puli.",
        noProfilesAvailable: "Wszystkie poÅÄczone profile sÄ juÅ¼ czÅonkami.",
        memberProfileTitle: "Profil czÅonka",
        memberProfileBody: "Wpisz ID profilu, ktÃ³ry chcesz dodaÄ do tej puli.",
        makeActive: "Ustaw jako aktywny",
        activeMember: "Aktywny czÅonek",
        enableMember: "WÅÄcz czÅonka",
        disableMember: "WyÅÄcz czÅonka",
        editPriority: "Edytuj priorytet",
        priorityTitle: "Priorytet czÅonka",
        priorityBody: "NiÅ¼sze liczby sÄ prÃ³bowane jako pierwsze.",
        invalidPriorityTitle: "NieprawidÅowy priorytet",
        invalidPriorityBody: "Wpisz liczbÄ caÅkowitÄ.",
        removeMember: "UsuÅ czÅonka",
        removeMemberConfirmTitle: "UsuÅ czÅonka",
        removeMemberConfirmBody: ({ profileId }: { profileId: string }) => `UsunÄÄ "${profileId}" z tej puli?`,
        removeMembersConfirmBody: ({ count, members }: { count: number; members: string }) => `UsunÄÄ ${count === 1 ? "tego czÅonka" : `tych czÅonkÃ³w (${count})`} z tej puli?\n\n${members}`,
        manageMembersTitle: 'ZarzÄdzaj czÅonkami',
        manageMembersSubtitle: ({ count, total }: { count: number; total: number }) => `${count} z ${total} kont`,
        searchMembersPlaceholder: "Szukaj profili",
        membersTitle: "CzÅonkowie",
        membersSubtitle: "Zaznacz profile, ktÃ³re majÄ naleÅ¼eÄ do tej puli.",
      },
      groupDetail: {
        routeTitle: "Pula",
        nameTitle: "Nazwa puli",
        namePromptBody: "Wybierz nazwÄ widocznÄ w ustawieniach i selektorach uwierzytelniania.",
        groupIdTitle: "ID puli",
        membersTitle: "CzÅonkowie",
        membersSubtitle: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} wÅÄczonych`,
        optionsTitle: "Opcje",
        autoSwitchTitle: "Automatyczne przeÅÄczenie",
        claudeCodeAutoContinueAtUsageLimitTitle: "PozwÃ³l Claude czekaÄ po osiÄgniÄciu limitu",
        claudeCodeAutoContinueAtUsageLimitSubtitle: "W nowych sesjach Claude czeka i automatycznie kontynuuje po odnowieniu limitu. WyÅÄcz, aby Happier zarzÄdzaÅ wznowieniem.",
        autoQuotaResetTitle: "Automatycznie uÅ¼ywaj resetÃ³w limitu",
        autoQuotaResetSubtitle: "ZuÅ¼ywa dostÄpny reset tylko wtedy, gdy Å¼adne konto w puli nie jest gotowe i moÅ¼na zresetowaÄ wyczerpany limit. DomyÅlnie wyÅÄczone.",
        autoDisablePlanInvalidTitle: "WyÅÄczaj konta, ktÃ³re nie mogÄ uÅ¼ywaÄ wybranego modelu",
        autoDisablePlanInvalidSubtitle: "Automatycznie wyÅÄcza konto w puli, gdy jego plan nie pozwala uÅ¼ywaÄ wybranego modelu. MoÅ¼esz wÅÄczyÄ je ponownie rÄcznie. DomyÅlnie wyÅÄczone.",
        autoSwitchEnabledSubtitle: "PrzeÅÄcz na innego czÅonka, gdy aktywne konto wymaga odzyskiwania.",
        autoSwitchDisabledSubtitle: "UÅ¼ywaj aktywnego czÅonka, dopÃ³ki nie zmienisz go rÄcznie.",
        strategyTitle: "Strategia wyboru",
        strategyPriorityTitle: "KolejnoÅÄ priorytetÃ³w",
        strategyPrioritySubtitle: "Najpierw prÃ³buj niÅ¼szych numerÃ³w priorytetu.",
        strategyLeastLimitedTitle: "Najpierw najmniej ograniczony",
        strategyLeastLimitedSubtitle: "Preferuj czÅonka z najwiÄkszym uÅ¼ytecznym limitem.",
        strategyExpiryFirstSubtitle: "Preferuj dostÄpny limit, ktÃ³ry odnawia siÄ lub wygasa najwczeÅniej, zachowujÄc wystarczajÄcy zapas.",
        strategyPerSessionSoftmaxTitle: "Na sesjÄ (losowo waÅ¼one)",
        strategyPerSessionSoftmaxSubtitle: "KaÅ¼da nowa sesja losuje wÅasne konto, preferujÄc konta z wiÄkszym pozostaÅym limitem.",
        strategyPerSessionUniformTitle: "Na sesję (losowo)",
        strategyPerSessionUniformSubtitle: "Każda nowa sesja losuje własne konto równomiernie spośród dostępnych kont, niezależnie od limitu.",
        softmaxTemperatureTitle: "Temperatura (Ï)",
        softmaxTemperatureSubtitle: ({ value }: { value: string }) => `Ï = ${value}. WyÅ¼sza rozkÅada sesje rÃ³wnomierniej; niÅ¼sza preferuje konto z najwiÄkszym pozostaÅym limitem.`,
        softmaxTemperaturePromptBody: "Wpisz temperaturÄ od 0,25 do 10. DomyÅlnie 1,5; dobrze sprawdza siÄ 1â3.",
        softmaxOffsetTitle: "PrzesuniÄcie (Î´)",
        softmaxOffsetSubtitle: ({ value }: { value: string }) => `Î´ = ${value} pkt proc. Zapobiega temu, by ÅwieÅ¼e konto przejmowaÅo kaÅ¼dÄ sesjÄ.`,
        softmaxOffsetPromptBody: "Wpisz przesuniÄcie w punktach procentowych od 0,1 do 100. DomyÅlnie 10; dobrze sprawdza siÄ 5â20.",
        invalidSoftmaxValueTitle: "NieprawidÅowa wartoÅÄ",
        invalidSoftmaxTemperatureBody: "Wpisz liczbÄ od 0,25 do 10.",
        invalidSoftmaxOffsetBody: "Wpisz liczbÄ od 0,1 do 100.",
        softmaxFormulaTitle: "Jak waÅ¼one sÄ konta",
        softmaxFormulaBody: "w = (sâ² / (100 â sâ² + Î´))^(1/Ï), gdzie sâ² = pozostaÅy % / (1 + rezerwacje).",
        strategyManualTitle: "PrzeÅÄczanie rÄczne",
        strategyManualSubtitle: "UÅ¼ywaj tylko aktywnego czÅonka, dopÃ³ki nie zostanie zmieniony rÄcznie.",
        softSwitchThresholdTitle: "PrÃ³g miÄkkiego przeÅÄczenia",
        softSwitchThresholdSubtitle: ({ percent }: { percent: string }) => `PrzeÅÄcz poniÅ¼ej ${percent}% pozostaÅego limitu, gdy ta pula ma innego czÅonka ze ÅwieÅ¼szym uÅ¼ytecznym limitem.`,
        softSwitchThresholdPromptTitle: "PrÃ³g miÄkkiego przeÅÄczenia",
        softSwitchThresholdPromptBody: "Wpisz pozostaÅy procent, przy ktÃ³rym Happier powinien preferowaÄ bezpieczniejszego czÅonka w tej puli wielu kont. UÅ¼yj 0, aby wyÅÄczyÄ przeÅÄczanie zapobiegawcze.",
        invalidSoftSwitchThresholdTitle: "NieprawidÅowy prÃ³g",
        invalidSoftSwitchThresholdBody: "Wpisz liczbÄ od 0 do 100.",
        staleProbeTitle: "Sprawdzaj nieÅwieÅ¼y limit po",
        staleProbeSubtitle: ({ minutes }: { minutes: string }) => `SprawdÅº ponownie, gdy dane limitu sÄ starsze niÅ¼ ${minutes} min.`,
        staleProbePromptTitle: "Sprawdzaj nieÅwieÅ¼y limit po",
        staleProbePromptBody: "Wpisz, przez ile minut dane limitu mogÄ byÄ ponownie uÅ¼ywane, zanim Happier sprawdzi je ponownie.",
        invalidStaleProbeTitle: "NieprawidÅowy interwaÅ sprawdzania",
        invalidStaleProbeBody: "Wpisz co najmniej 1 minutÄ.",
        switchBudgetTitle: "Limity automatycznego przeÅÄczania",
        switchBudgetSubtitle: ({ perTurn, perHour }: { perTurn: string; perHour: string }) => `Maksymalnie ${perTurn} automatycznych przeÅÄczeÅ na turÄ i ${perHour} na godzinÄ sesji.`,
        recoveryModeTitle: "Tryb odzyskiwania",
        recoveryModeOffSubtitle: "Nie odzyskuj tej puli automatycznie.",
        recoveryModeWaitUntilResetSubtitle: "Poczekaj na zresetowanie limitu, a nastÄpnie wznÃ³w.",
        recoveryModeSwitchThenResumeSubtitle: "PrzeÅÄcz na innego czÅonka, a nastÄpnie wznÃ³w.",
        recoveryModeSwitchOrWaitSubtitle: "PrzeÅÄcz na innego czÅonka, gdy to moÅ¼liwe; w przeciwnym razie poczekaj na reset.",
        recoveryPromptTitle: "Monity odzyskiwania",
        recoveryPromptSubtitle: "UÅ¼ywaj standardowych monitÃ³w odzyskiwania i wznawiania dla tej puli.",
        missingTitle: "Nie znaleziono puli",
        missingBody: ({ service, groupId }: { service: string; groupId: string }) =>
          `Nie istnieje pula "${groupId}" dla ${service}.`,
      },
    },
    pools: {
      title: "Pule",
      autoBadge: "Automatyczne",
      manualBadge: "RÄczne",
      capacity: ({ percent }: { percent: number }) => `${percent}% pojemnoÅci`,
      avatarOverflowA11y: ({ count }: { count: number }) => `${count} wiÄcej czÅonkÃ³w`,
      memberWarningsA11y: ({ count }: { count: number }) => `${count} czÅonkÃ³w wymaga uwagi`,
      create: {
        title: "UtwÃ³rz pulÄ",
        subtitle: "Dodaj pulÄ zapasowÄ dla tej poÅÄczonej usÅugi.",
      },
      empty: {
        title: "Brak pul",
        subtitle: "UtwÃ³rz pulÄ, aby automatycznie przeÅÄczaÄ siÄ miÄdzy kontami.",
      },
      loadError: {
        title: "Nie udaÅo siÄ zaÅadowaÄ pul",
        subtitle: "Nie udaÅo siÄ zaÅadowaÄ pul kont. SprawdÅº poÅÄczenie i sprÃ³buj ponownie.",
        staleTitle: "WyÅwietlane sÄ ostatnio znane pule",
        staleSubtitle: "Nie udaÅo siÄ odÅwieÅ¼yÄ najnowszej listy pul. SprÃ³buj ponownie, aby jÄ zaktualizowaÄ.",
        retry: "SprÃ³buj ponownie",
      },
      detail: {
        summaryTitle: "PrzeglÄd",
        serverActiveStatusTitle: "Zapisano na serwerze",
        serverActiveStatusSubtitle: "To jest trwale zapisane aktywne konto. Maszyny offline zastosujÄ je po ponownym poÅÄczeniu; ten ekran nie oznacza, Å¼e wszystkie maszyny zakoÅczyÅy synchronizacjÄ.",
        summary: ({ count, strategy }: { count: number; strategy: string }) => `${count} kont Â· ${strategy}`,
        membersTitle: "CzÅonkowie",
        moveUp: "PrzenieÅ w gÃ³rÄ",
        moveDown: "PrzenieÅ w dÃ³Å",
        activeBadge: "Aktywny",
        noMembersTitle: "Brak czÅonkÃ³w",
        noMembersSubtitle: "Dodaj poÅÄczone konto do tej puli.",
        behaviorTitle: "Zachowanie",
        quotaLimitsTitle: "Limity uÅ¼ycia",
        quotaLimitsAll: "Wszystkie zgÅoszone limity",
        quotaLimitsAllDescription: "UÅ¼ywa wszystkich limitÃ³w zgÅoszonych przez wÅÄczone konta puli; nowe limity sÄ dodawane automatycznie.",
        quotaLimitsRefreshing: ({ count }: { count: number }) => `OdÅwieÅ¼anie wÅÄczonych kont: ${count}; lista moÅ¼e byÄ jeszcze niepeÅna.`,
        quotaLimitsSelected: ({ count }: { count: number }) => `Wybrano: ${count}`,
        quotaLimitsUnavailable: "Limity pojawiÄ siÄ po odÅwieÅ¼eniu danych kont.",
        quotaLimitsSearch: "Szukaj limitÃ³w uÅ¼ycia",
        quotaLimitNotReportedWithId: ({ id }: { id: string }) => `Obecnie niezgÅaszany przez wÅÄczone konto Â· ID dostawcy: ${id}`,
        quotaLimitProviderTitle: "Limit dostawcy",
        quotaLimitDetails: ({ windowCount, windowSummary, accountCount, totalAccountCount }: { windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} okna Â· ` : ''}${accountCount} z ${totalAccountCount} wÅÄczonych kont`,
        quotaLimitModelDetails: ({ model, windowCount, windowSummary, accountCount, totalAccountCount }: { model: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${model} Â· ${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} okna Â· ` : ''}${accountCount} z ${totalAccountCount} wÅÄczonych kont`,
        quotaLimitProviderDetails: ({ id, windowCount, windowSummary, accountCount, totalAccountCount }: { id: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} okna Â· ` : ''}${accountCount} z ${totalAccountCount} wÅÄczonych kont Â· ID: ${id}`,
        advancedTitle: "Zaawansowane",
        advancedSubtitle: "Dostosuj, kiedy i jak ta pula przeÅÄcza konta.",
                manualApplyDivergenceTitle: "PrzeÅÄczono na serwerze, ale nie w aktywnych sesjach",
                manualApplyDivergenceSubtitle: ({ detail }: { detail: string }) => `Aktywne konto zmieniono na serwerze, ale nie udaÅo siÄ zastosowaÄ go do aktywnych sesji (${detail}). PonÃ³w prÃ³bÄ lub przywrÃ³Ä, aby wszystko pozostaÅo na poprzednim koncie.`,
                manualApplyRetry: "PonÃ³w zastosowanie w aktywnych sesjach",
                manualApplyRevert: "PrzywrÃ³Ä poprzednie konto",
                machineTarget: {
                  title: "Nie moÅ¼na zastosowaÄ do dziaÅajÄcej sesji",
                  noBoundSession: "Å»adna dziaÅajÄca sesja nie uÅ¼ywa teraz tej puli, wiÄc zmiany nie moÅ¼na zastosowaÄ na Å¼ywo. Uruchom sesjÄ w tej puli i sprÃ³buj ponownie.",
                  offline: "Maszyna z sesjÄ tej puli jest offline, wiÄc zmiana nie moÅ¼e do niej dotrzeÄ. PrzywrÃ³Ä maszynÄ online i sprÃ³buj ponownie.",
                },
      },
      behavior: {
        autoRestorePrimaryTitle: "PrzywrÃ³Ä gÅÃ³wne po resecie",
        autoRestorePrimarySubtitle: "WrÃ³Ä do gÅÃ³wnego czÅonka, gdy jego limit zostanie zresetowany.",
        switchOnGroupSubtitle: "PrzeÅÄcz na innego czÅonka, gdy to nastÄpi.",
        switchOn: {
          usageLimit: "OsiÄgniÄto limit uÅ¼ycia",
          authExpired: "Uwierzytelnianie wygasÅo",
          accountChanged: "Konto zmienione",
          refreshFailure: "OdÅwieÅ¼enie nie powiodÅo siÄ",
        },
      },
      delete: {
        title: "UsuÅ pulÄ",
        subtitle: "UsuÅ tÄ pulÄ. Konta czÅonkÃ³w pozostajÄ poÅÄczone.",
        confirmTitle: "UsuÅ pulÄ",
        confirmMessage: ({ name }: { name: string }) => `UsunÄÄ "${name}"? Sesje uÅ¼ywajÄce tej puli bÄdÄ wymagaÅy innego wyboru konta.`,
      },
    },
    profile: {
      profileId: "Id profilu",
      status: "Stan",
      email: "E-mail",
      accountId: "Id konta",
      quotaTitle: "Limity",
      defaultSubtitle: "Ten profil jest domyÅlnie wybrany",
      setDefaultSubtitle: "UÅ¼yj tego profilu domyÅlnie",
      disconnectSubtitle: "UsuÅ poÅwiadczenia dla tego profilu",
      reconnectSubtitle: "Ponownie uwierzytelnij ten profil",
      replaceTokenSubtitle: "ZastÄp poÅwiadczenia dla tego profilu",
      connectionGroupTitle: "PoÅÄczenie",
      connectedVia: "PoÅÄczono przez",
      connectedViaToken: "Token dostÄpu",
      connectedViaOauth: "OAuth",
      lastRefreshed: "Ostatnio odÅwieÅ¼ono",
      refreshQuotaNow: "OdÅwieÅ¼ limit teraz",
      refreshQuotaNowSubtitle: "Pobierz najnowsze uÅ¼ycie dla tego konta.",
      poolsGroupTitle: "Pule",
      pools: {
        emptyTitle: "W Å¼adnej puli",
        emptySubtitle: "Dodaj to konto do puli, aby uzyskaÄ automatyczne przeÅÄczanie.",
      },
      addToPool: "Dodaj do puli",
      addToPoolSubtitle: "UÅ¼yj tego konta jako zapasowego w puli.",
      settingsGroupTitle: "Ustawienia",
      setDefaultRowTitle: "Ustaw jako domyÅlne",
      removeGroupTitle: "UsuÅ",
    },
    authModal: {
      nativeAuthTitle: "Natywne uwierzytelnianie backendu",
      nativeAuthSubtitle: "UÅ¼yj lokalnego logowania CLI / kluczy API",
      groupReadySubtitle: "UÅ¼yj aktywnego czÅonka z dostÄpnym przeÅÄczeniem",
      groupExhaustedSubtitle: "Wszyscy wÅÄczeni czÅonkowie czekajÄ na limit",
      groupNeedsMembersSubtitle: "Dodaj lub wÅÄcz czÅonka przed uÅ¼yciem tej puli",
      groupSwitchingSubtitle: "PrzeÅÄczanie czÅonka puli",
      startOnMember: "Rozpocznij na",
      groupErrorSubtitle: "Ta pula wymaga uwagi",
      groupUnknownSubtitle: "GotowoÅÄ nadal siÄ synchronizuje",
      groupUnsupportedSubtitle: "Ten runtime nie moÅ¼e przeÅÄczaÄ pul kont",
      connectedServicesTitle: "UÅ¼yj poÅÄczonych usÅug",
      connectedServicesSubtitle: "Pobierz i zmaterializuj z chmury Happier",
      notConnectedTitle: "Brak poÅÄczonych usÅug",
      notConnectedSubtitle: "Dotknij, aby otworzyÄ ustawienia",
      profileLabel: "Profil",
    },
  },

  attachments: {
    alerts: {
      fileTooLargeTitle: "Plik zbyt duÅ¼y",
      fileTooLargeBody: ({ count }: { count: number }) =>
        `PominiÄto ${count} ${plural({ count, one: "plik", few: "pliki", many: "plikÃ³w" })}, ktÃ³re przekraczajÄ maksymalny rozmiar zaÅÄcznika.`,
      noClipboardImageTitle: "Brak obrazu w schowku",
      noClipboardImageBody: "Skopiuj obraz, a potem wklej go jako zaÅÄcznik.",
      cameraPermissionDeniedTitle: "Wymagany dostÄp do aparatu",
      cameraPermissionDeniedBody: "ZezwÃ³l na dostÄp do aparatu w ustawieniach urzÄdzenia, aby zrobiÄ zdjÄcie.",
    },
  },

  settingsAttachments: {
    disabled: {
      title: "ZaÅÄczniki",
      footer:
        "Ta funkcja jest wyÅÄczona przez serwer lub politykÄ kompilacji.",
    },
    fileUploads: {
      title: "PrzesyÅanie plikÃ³w",
    },
    uploadLocation: {
      title: "Lokalizacja przesyÅania",
      footer:
        "PrzesyÅanie do katalogu workspace to najbardziej kompatybilna opcja. PrzesyÅanie do katalogu tymczasowego systemu moÅ¼e pomÃ³c uniknÄÄ artefaktÃ³w w repozytorium, ale moÅ¼e nie byÄ czytelne w bardziej restrykcyjnych sandboxach.",
      options: {
        workspace: {
          title: "Katalog workspace (zalecane)",
          subtitle:
            "Pliki sÄ zapisywane w katalogu wzglÄdnym wzglÄdem workspace, aby sandbox agenta mÃ³gÅ je niezawodnie odczytaÄ.",
        },
        osTemp: {
          title: "Katalog tymczasowy systemu",
          subtitle:
            "Pliki sÄ zapisywane w katalogu tymczasowym systemu. To moÅ¼e nie dziaÅaÄ w bardziej restrykcyjnych sandboxach.",
        },
      },
    },
    workspaceDirectory: {
      title: "Katalog workspace",
      footer:
        "UÅ¼ywane tylko wtedy, gdy lokalizacja przesyÅania jest ustawiona na Katalog workspace.",
      uploadsDirectory: {
        title: "Katalog przesyÅek",
        promptTitle: "Katalog przesyÅek",
        promptMessage:
          "Wpisz katalog wzglÄdny wzglÄdem workspace (bez ÅcieÅ¼ek bezwzglÄdnych, bez ..).",
        invalidDirectoryTitle: "NieprawidÅowy katalog",
        invalidDirectoryMessage: "UÅ¼yj ÅcieÅ¼ki wzglÄdnej, np. `.happier/uploads`.",
      },
    },
    sourceControlIgnore: {
      title: "Ignorowanie w kontroli wersji",
      footer:
        "Lokalne ignorowanie pomaga uniknÄÄ przypadkowych commitÃ³w. JeÅli wybierzesz .gitignore, moÅ¼e to zmodyfikowaÄ Åledzony plik.",
      options: {
        gitInfoExclude: {
          title: "Ignoruj lokalnie (.git/info/exclude) (zalecane)",
          subtitle:
            "Zapobiega przypadkowym commitom bez modyfikowania plikÃ³w repozytorium.",
        },
        gitignore: {
          title: "Ignoruj przez .gitignore",
          subtitle:
            "Dopisuje wpis do pliku .gitignore w workspace (moÅ¼e zostaÄ commitowany).",
        },
        none: {
          title: "Nie zapisuj reguÅ ignorowania",
          subtitle:
            "PrzesyÅane pliki mogÄ zostaÄ wykryte przez kontrolÄ wersji zaleÅ¼nie od konfiguracji repo.",
        },
      },
      writeIgnoreRules: {
        title: "Zapisuj reguÅy ignorowania",
      },
    },
    limits: {
      title: "Limity",
      footer:
        "Te limity sÄ egzekwowane przez lokalny handler przesyÅania w CLI (best-effort).",
      invalidValueTitle: "NieprawidÅowa wartoÅÄ",
      maxAttachmentSize: {
        title: "Maks. rozmiar zaÅÄcznika (bajty)",
        promptTitle: "Maks. rozmiar zaÅÄcznika (bajty)",
        promptMessage: "PrzykÅad: 26214400 dla 25MB.",
        invalidValueMessage: "Wpisz liczbÄ z zakresu 1024â1073741824.",
      },
    },
  },

  settingsSourceControl: {
    title: 'Pliki i kontrola ÅºrÃ³deÅ',
    editor: 'Edytor',
    editorFooter: 'Skonfiguruj zachowanie edytora plikÃ³w.',
    editorAutoSave: 'Autozapis',
    editorAutoSaveDescription: 'Automatycznie zapisuj pliki po edycji.',
    markdownEditMode: {
      title: 'Domyslny tryb edycji Markdown',
      footer: 'Wybierz, jak pliki Markdown otwieraja sie do edycji. Tryb wizualny oferuje edytor WYSIWYG; tryb surowy edytuje zrodlo Markdown bezposrednio. Pliki, ktorych nie da sie bezpiecznie przekonwertowac w obie strony, zawsze otwieraja sie jako surowe.',
      options: {
        rich: {
          title: 'Wizualny (WYSIWYG)',
          subtitle: 'Edytuj Markdown wizualnie z formatowaniem na zywo.',
        },
        raw: {
          title: 'Tekst surowy',
          subtitle: 'Edytuj zrodlo Markdown bezposrednio.',
        },
      },
      disabledReason: {
        mdx: 'Edycja jako tekst surowy, poniewaz to plik MDX.',
        tooLarge: 'Edycja jako tekst surowy, poniewaz ten plik jest zbyt duzy dla edytora wizualnego.',
        referenceLinks: 'Edycja jako tekst surowy, poniewaz ten plik zawiera linki w stylu referencyjnym.',
        footnotes: 'Edycja jako tekst surowy, poniewaz ten plik zawiera przypisy.',
        htmlOrJsx: 'Edycja jako tekst surowy, poniewaz ten plik zawiera HTML lub JSX.',
      },
    },
    commitStrategy: {
      title: "Strategia commitu",
      footer:
        "Commit atomowy unika interferencji miÄdzy agentami w indeksie. Staging Git umoÅ¼liwia interaktywne przepÅywy include/exclude.",
      options: {
        atomic: {
          title: "Commit atomowy (zalecane)",
          subtitle:
            "Brak stagingu na Å¼ywo w indeksie repozytorium. Commituje wszystkie oczekujÄce zmiany w jednej operacji RPC.",
        },
        gitStaging: {
          title: "PrzepÅyw stagingu Git",
          subtitle:
            "WÅÄcza include/exclude oraz czÄÅciowy staging po liniach dla repozytoriÃ³w Git.",
        },
      },
    },
    gitRoutingPreference: {
      title: "Preferencja routingu dla .git",
      footer:
        "Wybierz, ktÃ³ry backend preferowaÄ, gdy tryb repozytorium to .git.",
      options: {
        git: {
          title: "Repozytoria .git uÅ¼ywajÄ Git",
          subtitle: "DomyÅlne i zalecane dla kompatybilnoÅci.",
        },
        sapling: {
          title: "Repozytoria .git preferujÄ Sapling",
          subtitle:
            "UÅ¼ywaj backendu Sapling, gdy dostÄpne sÄ zarÃ³wno Git, jak i Sapling.",
        },
      },
    },
    remoteConfirmation: {
      title: "Potwierdzanie operacji zdalnych",
      footer: "Kontroluje, czy operacje pull/push wymagajÄ potwierdzenia.",
      pull: {
        title: "Pytaj przed pull",
        subtitle: "PokaÅ¼ potwierdzenie przed pobraniem zmian zdalnych.",
      },
      push: {
        title: "Pytaj przed push",
        subtitle: "PokaÅ¼ potwierdzenie przed wysÅaniem lokalnych commitÃ³w.",
      },
    },
    pushRejectionRecovery: {
      title: "Odzyskiwanie po odrzuceniu push",
      footer:
        "Zachowanie, gdy push jest odrzucany, poniewaÅ¼ gaÅÄÅº jest za upstreamem.",
      options: {
        promptFetch: {
          title: "Zapytaj o fetch",
          subtitle:
            "Pytaj przed uruchomieniem fetch, gdy push non-fast-forward zostanie odrzucony.",
        },
        autoFetch: {
          title: "Automatyczny fetch",
          subtitle:
            "Automatycznie uruchamiaj fetch po odrzuceniu push non-fast-forward.",
        },
        manual: {
          title: "RÄczne odzyskiwanie",
          subtitle:
            "Nie uruchamiaj fetch automatycznie po odrzuceniu push.",
        },
      },
    },
    commitMessageGenerator: {
      title: "Generator wiadomoÅci commitu",
      footer:
        "Opcjonalnie: generuj sugestie wiadomoÅci commitu za pomocÄ jednorazowego zadania LLM. Wymaga wsparcia execution runs w daemonie.",
      backendItemTitle: ({ backendId }: { backendId: string }) =>
        `Backend generatora: ${backendId}`,
      backendItemSubtitle:
        "Identyfikator backendu uÅ¼ywany do jednorazowego generowania wiadomoÅci commitu.",
      backendPromptTitle: "Backend wiadomoÅci commitu",
      backendPromptMessage: "Wpisz identyfikator backendu",
      instructionsPlaceholder: "Instrukcje wiadomoÅci commitu",
    },
    commitAttribution: {
      title: "Atrybucja commitu",
      footer:
        "Gdy wÅÄczone, wiadomoÅci commitÃ³w generowane przez AI bÄdÄ zawieraÅy kredyty Co-Authored-By.",
      includeCoAuthoredBy: {
        title: "Dodaj Co-Authored-By",
      },
    },
    filesDisplay: {
      title: "WyÅwietlanie plikÃ³w",
      footer:
        "PodÅwietlanie skÅadni jest eksperymentalne i moÅ¼e zostaÄ wyÅÄczone dla bardzo duÅ¼ych diffÃ³w.",
      diffRenderer: {
        options: {
          pierre: {
            title: "Renderowanie diff: Pierre",
            subtitle:
              "Najlepsze renderowanie diffÃ³w na web/desktop. UÅ¼ywa pipeline z workerem i bezpiecznie przeÅÄcza siÄ na fallback, gdy jest niedostÄpne.",
          },
          happier: {
            title: "Renderowanie diff: Happier",
            subtitle:
              "Renderer zapasowy dla kompatybilnoÅci i rozwiÄzywania problemÃ³w.",
          },
        },
      },
      diffPresentation: {
        options: {
          unified: {
            title: "UkÅad diff: Scalony",
            subtitle:
              "Widok liniowy (jedna kolumna). Najlepszy dla wÄskich ekranÃ³w i szybkiego przeglÄdu.",
          },
          split: {
            title: "UkÅad diff: Obok siebie",
            subtitle:
              "Widok dzielony (dwie kolumny). Najlepszy dla duÅ¼ych ekranÃ³w i precyzyjnych porÃ³wnaÅ.",
          },
        },
      },
      syntaxHighlighting: {
        options: {
          off: {
            title: "PodÅwietlanie skÅadni: WyÅÄczone",
            subtitle:
              "Renderuje diffy i pliki jako zwykÅy tekst monospaced.",
          },
          simple: {
            title: "PodÅwietlanie skÅadni: Proste",
            subtitle:
              "Szybkie podÅwietlanie oparte na tokenach dla popularnych jÄzykÃ³w.",
          },
          advanced: {
            title: "PodÅwietlanie skÅadni: Zaawansowane",
            subtitle:
              "WyÅ¼sza jakoÅÄ na web/desktop; fallback do prostego na native.",
          },
        },
      },
      changedFilesDensity: {
        options: {
          comfortable: {
            title: "GÄstoÅÄ zmienionych plikÃ³w: Wygodna",
            subtitle:
              "WiÄksze wiersze z czytelniejszymi podtytuÅami i statusem.",
          },
          compact: {
            title: "GÄstoÅÄ zmienionych plikÃ³w: Kompaktowa",
            subtitle:
              "Mniejsze wiersze dla Åatwiejszego skanowania, gdy zmieniono wiele plikÃ³w.",
          },
        },
      },
    },
    backends: {
      backendGroupTitle: ({ backendTitle }: { backendTitle: string }) =>
        `Backend: ${backendTitle}`,
      defaultDiffItemTitle: ({
        backendTitle,
        diffModeTitle,
      }: {
        backendTitle: string;
        diffModeTitle: string;
      }) => `DomyÅlny diff dla ${backendTitle}: ${diffModeTitle}`,
      defaultDiffItemSubtitle:
        "DomyÅlny tryb podczas przeglÄdania plikÃ³w z delta included i pending.",
    },
    diffMode: {
      pending: "OczekujÄce",
      combined: "PoÅÄczone",
      included: "DoÅÄczone",
    },
  },

  settingsDesktop: {
    nativeTitleBarTitle: 'UÅ¼ywaj paska tytuÅu systemu Windows',
    nativeTitleBarSubtitle: 'PokaÅ¼ standardowÄ ramkÄ i przyciski sterowania oknem systemu Windows.',
    nativeTitleBarChangeFailed: 'Nie udaÅo siÄ zmieniÄ paska tytuÅu. SprÃ³buj ponownie.',
    nativeTitleBarPersistenceFailed: 'Nie udaÅo siÄ wczytaÄ lub zapisaÄ ustawienia paska tytuÅu. ZmieÅ je ponownie, aby sprÃ³bowaÄ jeszcze raz.',
    title: 'Pulpit',
    footer: 'OkreÅla, jak Happier dziaÅa na tym komputerze.',
    backgroundServiceTitle: 'PozostaÅ dostÄpny w tle',
    backgroundServiceSubtitle: 'Ten komputer odpowiada dalej po zakoÅczeniu Happier, na kaÅ¼dym relayu, z ktÃ³rym jest poÅÄczony: Happier uruchamia siÄ przy logowaniu i zostaje na pasku menu lub w zasobniku systemowym. Po wyÅÄczeniu zakoÅczenie Happier zatrzymuje usÅugÄ w tle, a telefon i przeglÄdarka nie dosiÄgnÄ tego komputera, dopÃ³ki nie otworzysz aplikacji ponownie.',
    backgroundServiceUnknown: 'Wiersz poleceÅ Happier na tym komputerze nie zgÅasza, czy usÅuga w tle uruchamia siÄ przy logowaniu.',
    backgroundServiceNotSetUp: 'DostÄpne po skonfigurowaniu tego komputera.',
    backgroundServiceChangeFailed: 'Nie udaÅo siÄ wprowadziÄ zmiany. SprÃ³buj ponownie.',
    trayOpen: 'OtwÃ³rz Happier',
    trayQuit: 'ZakoÅcz Happier',
    trayQuitKeepServices: 'Zamknij Happier (usÅugi w tle nadal dziaÅajÄ)',
    trayQuitStopServices: 'Zamknij Happier i zatrzymaj usÅugi w tle',
    trayOpenInHappier: 'OtwÃ³rz w Happier',
    traySettings: 'Ustawieniaâ¦',
    trayStartAtLogin: 'Uruchamiaj przy logowaniu',
    trayStopAndQuit: 'Zamknij Happier (zatrzymaj usÅugi w tle)',
    trayStart: 'Uruchom',
    trayRestart: 'Uruchom ponownie',
    trayStop: 'Zatrzymaj',
    trayUserOwned: 'Skonfigurowane poza Happier',
    trayChecking: 'Sprawdzanie usÅug w tleâ¦',
    trayReadFailed: 'Nie udaÅo siÄ odczytaÄ usÅug w tle',
    trayIncomplete: 'Nie udaÅo siÄ odczytaÄ niektÃ³rych usÅug w tle',
    trayNoServices: 'Ten komputer nie jest jeszcze skonfigurowany',
    trayWorking: 'Trwaâ¦',
    trayStopConfirmTitle: ({ relay }: { relay: string }) => `ZatrzymaÄ usÅugÄ Happier w tle dla ${relay}?`,
    trayStopConfirmBody: ({ relay }: { relay: string }) => `Sesje agentÃ³w dziaÅajÄce na tym komputerze dla ${relay} zostanÄ zakoÅczone, a telefon i przeglÄdarka nie dosiÄgnÄ go tam, dopÃ³ki usÅuga nie uruchomi siÄ ponownie.`,
    trayStopAllConfirmTitle: 'ZatrzymaÄ usÅugi Happier w tle i zakoÅczyÄ?',
    trayStopAllConfirmBody: 'Sesje agentÃ³w dziaÅajÄce na tym komputerze zostanÄ zakoÅczone, a telefon i przeglÄdarka nie dosiÄgnÄ go, dopÃ³ki nie otworzysz Happier ponownie.',
    trayStopConfirmAction: 'Zatrzymaj',
    trayActionFailedTitle: 'Nie udaÅo siÄ',
    trayQuitWaitForSystemTasks: "Happier nadal konfiguruje lub usuwa komponenty. Poczekaj na zakoÅczenie, a nastÄpnie sprÃ³buj ponownie zamknÄÄ aplikacjÄ.",
    trayLoginItemFailed: 'Nie udaÅo siÄ zaktualizowaÄ elementu logowania Happier',
    traySessions: ({ count }: { count: string }) => `Sesje: ${count}`,
    closeStopTitle: 'Sesje agenta wciÄÅ¼ dziaÅajÄ',
    closeStopBody: 'ZamkniÄcie Happier zatrzymuje usÅugÄ w tle na tym komputerze i koÅczy dziaÅajÄce tu sesje.',
    closeStopUnknownTitle: 'ZatrzymaÄ usÅugÄ w tle?',
    closeStopUnknownBody: 'Happier nie widzi, ktÃ³re sesje dziaÅajÄ na tym komputerze. ZamkniÄcie zatrzyma usÅugÄ w tle i zakoÅczy te, ktÃ³re dziaÅajÄ.',
    closeStopConfirm: 'Zatrzymaj mimo to',
    closeStopKeep: 'Zostaw uruchomionÄ',
    closeStopFailedBody: 'Happier nie mÃ³gÅ zatrzymaÄ usÅug w tle, wiÄc zostaje na pasku menu lub w zasobniku systemowym, skÄd moÅ¼esz sprÃ³bowaÄ ponownie.',
  },

  settingsPets: {
    title: 'Zwierzaki',
    previewTitle: 'Towarzysz Blink',
    previewSubtitle: 'MaÅy towarzysz dla stanu sesji i uwagi wymaganej przy przeglÄdzie.',
    disabledTitle: 'Zwierzaki sÄ wyÅÄczone',
    disabledSubtitle: 'WÅÄcz Zwierzaki w funkcjach, aby uÅ¼ywaÄ towarzyszy na tym urzÄdzeniu.',
    disabledByServerTitle: 'Ten serwer wyÅÄczyÅ zwierzaki',
    disabledByServerSubtitle: 'Administrator wyÅÄczyÅ towarzyszy-zwierzaki dla tego serwera.',
    accountTitle: 'DomyÅlne ustawienie konta',
    enabledTitle: 'WÅÄcz zwierzaki',
    enabledSubtitle: 'Pokazuj powierzchnie towarzysza dla tego konta.',
    companionSizeTitle: 'Rozmiar zwierzaka',
    companionSizeSubtitle: 'Dostosuj rozmiar towarzysza na tym urzÄdzeniu.',
    companionSizeValue: ({ percent }: { percent: number }) => `${percent}%`,
    deviceOverrideTitle: 'UÅ¼ywaj na tym urzÄdzeniu',
    deviceOverrideSubtitle: 'Lokalnie nadpisz ustawienie zwierzaka z konta.',
    sourceTitle: 'Å¹rÃ³dÅo zwierzaka',
    builtInSubtitle: 'Wbudowany w Happier.',
    builtInBlinkSubtitle: 'Zamienia sygnaÅy sesji w spokojne maÅe kontrolki statusu.',
    builtInFurySubtitle: 'Testuje trudne przepÅywy, zanim trafiÄ na produkcjÄ.',
    builtInMiloSubtitle: 'Pilnuje porzÄdku w UI i drzemie na nieudanych testach.',
    builtInOliSubtitle: 'WysyÅa ciche poprawki, zanim build je zauwaÅ¼y.',
    builtInTitiSubtitle: 'Triageâuje notatki release ze skupieniem staff seniora.',
    localLibraryTitle: 'To urzÄdzenie',
    localLibraryFooter: 'Lokalne zwierzaki pozostajÄ na tym urzÄdzeniu, chyba Å¼e zaimportujesz je na konto.',
    helpDocsTitle: 'Pomoc zwierzakÃ³w',
    helpDocsSubtitle: 'OtwÃ³rz dokumentacjÄ Happier dotyczÄcÄ konfiguracji i rozwiÄzywania problemÃ³w.',
    detectCodexPetsTitle: 'Wykrywaj zwierzaki Codex',
    detectCodexPetsSubtitle: 'Szukaj zgodnych zwierzakÃ³w w lokalnych Codex homes.',
    detectedCodexPetsTileSubtitle: 'Znaleziony w Codex i gotowy do doÅÄczenia do tego urzÄdzenia.',
    detectedCodexPetsEmptyTitle: 'Nie znaleziono zwierzakÃ³w Codex',
    detectedCodexPetsEmptySubtitle: 'UtwÃ³rz jednego w Codex, a potem uruchom wykrywanie ponownie.',
    detectedCodexPetsErrorTitle: 'Nie udaÅo siÄ wykryÄ zwierzakÃ³w Codex',
    detectedCodexPetsErrorSubtitle: 'SprawdÅº, czy daemon jest poÅÄczony, i sprÃ³buj ponownie.',
    detectedCodexPetsNoTargetTitle: 'Brak dostÄpnego daemona',
    detectedCodexPetsNoTargetSubtitle: 'Uruchom Happier na tym komputerze, a potem ponownie wykryj zwierzaki Codex.',
    detectedCodexPetsDaemonMismatchTitle: 'Zaktualizuj daemon, aby wykrywaÄ zwierzaki',
    detectedCodexPetsDaemonMismatchSubtitle: 'Ten daemon nie udostÄpnia jeszcze wykrywania zwierzakÃ³w. OdÅwieÅ¼ stack i sprÃ³buj ponownie.',
    useOnThisDeviceTitle: 'UÅ¼ywaj na tym urzÄdzeniu',
    useOnThisDeviceSubtitle: 'Wybierz lokalnego zwierzaka bez zmiany domyÅlnego ustawienia konta.',
    importedLocalSubtitle: 'Zaimportowany z Codex na tym urzÄdzeniu.',
    removeFromDeviceTitle: 'UsuÅ z urzÄdzenia',
    removeFromDeviceSubtitle: 'UsuÅ tego lokalnego zwierzaka z tego urzÄdzenia.',
    accountLibraryTitle: 'Biblioteka konta',
    accountLibraryFooter: 'Zsynchronizowane zwierzaki sÄ dostÄpne na zalogowanych urzÄdzeniach.',
    accountPetTileSubtitle: 'Zsynchronizowany z Twojego konta.',
    removeFromDeviceDaemonErrorTitle: 'UsuniÄto lokalnie; czyszczenie demona nie powiodÅo siÄ',
    removeFromDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `Zwierzak zostaÅ usuniÄty z listy tego urzÄdzenia, ale czyszczenie demona zwrÃ³ciÅo ${code}.`,
    importToDeviceDaemonErrorTitle: 'Nie udaÅo siÄ zaimportowaÄ zwierzaka',
    importToDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `Demon nie mÃ³gÅ zaimportowaÄ tego zwierzaka. Wykryj ponownie zwierzaki Codex i sprÃ³buj jeszcze raz. (${code})`,
    importToAccountTitle: 'Importuj na konto',
    importToAccountSubtitle: 'PrzeÅlij zgodnego lokalnego zwierzaka do uÅ¼ycia na wielu urzÄdzeniach.',
    desktopOverlayTitle: 'NakÅadka pulpitu',
    overlayTrayTitle: 'AktywnoÅÄ zwierzaka',
    overlayStatusWaiting: 'Oczekuje',
    overlayStatusFailed: 'Niepowodzenie',
    overlayStatusReview: 'PrzeglÄd',
    overlayStatusRunning: 'Uruchomione',
    overlayQuickReplyPlaceholder: 'Szybka odpowiedÅº',
    overlayReplyAction: 'Odpowiedz',
    overlayQuickReplyAction: 'WyÅlij szybkÄ odpowiedÅº',
    overlayDismissAction: 'OdrzuÄ aktywnoÅÄ',
    overlayTuckAction: 'Schowaj',
    overlayClosePetAction: 'Zamknij zwierzaka',
    desktopOverlayEnabledTitle: 'WÅÄcz nakÅadkÄ pulpitu',
    desktopOverlayEnabledSubtitle: 'Pokazuj zwierzaka w przezroczystym oknie towarzysza na pulpicie.',
    desktopOverlayDeviceOverrideTitle: 'NakÅadka pulpitu na tym urzÄdzeniu',
    desktopOverlayVisibilityModeTitle: 'WidocznoÅÄ nakÅadki na tym urzÄdzeniu',
    desktopOverlayVisibilityModeSubtitle: 'Wybierz, kiedy lokalnie pokazywaÄ zwierzaka na pulpicie.',
    desktopOverlayResetPositionTitle: 'Resetuj pozycjÄ',
    desktopOverlayResetPositionSubtitle: 'PrzenieÅ nakÅadkÄ z powrotem do prawego dolnego rogu.',
    overrideInherit: 'WartoÅÄ konta',
    overrideEnabled: 'WÅÄczone',
    overrideDisabled: 'WyÅÄczone',
    visibilityModeInherit: 'WartoÅÄ konta',
    visibilityModeAlwaysWhenEnabled: 'Zawsze po wÅÄczeniu',
    visibilityModeAttentionOrActive: 'Uwaga lub aktywnoÅÄ',
    visibilityModeAttentionOnly: 'Tylko uwaga',
  },

  settingsNotifications: {
        mutePhoneWhenComputerFocusedTitle: "Wycisz telefon, gdy uÅ¼ywasz komputera",
        mutePhoneWhenComputerFocusedSubtitle: "Wycisz powiadomienia Gotowe i proÅby, gdy dowolne okno Happier na komputerze ma fokus. Powiadomienia wracajÄ, gdy Å¼adne okno na komputerze nie ma fokusu.",
    badges: {
      title: 'Odznaki na tym urzÄdzeniu',
      footer: 'Wybierz, ktÃ³re dziaÅania majÄ wpÅywaÄ na odznakÄ ikony aplikacji na tym urzÄdzeniu.',
      enabledTitle: 'WÅÄcz odznaki',
      enabledSubtitle: 'Pokazuj odznakÄ ikony aplikacji, gdy aktywnoÅÄ wymaga uwagi',
      unreadTitle: 'Nieprzeczytane sesje',
      unreadSubtitle: 'Zliczaj sesje z nieprzeczytanÄ aktywnoÅciÄ w transkrypcie',
      permissionRequestsTitle: 'ProÅby o uprawnienia',
      permissionRequestsSubtitle: 'Zliczaj sesje czekajÄce na zatwierdzenie',
      userActionsTitle: 'ProÅby o akcjÄ',
      userActionsSubtitle: 'Zliczaj sesje czekajÄce na odpowiedÅº lub potwierdzenie',
      queuedTitle: 'Zakolejkowane dane wejÅciowe uÅ¼ytkownika',
      queuedSubtitle: 'Zliczaj sesje z zakolejkowanÄ pracÄ, ktÃ³rÄ nadal trzeba wysÅaÄ',
      friendRequestsTitle: 'ProÅby znajomych',
      friendRequestsSubtitle: 'Dodawaj przychodzÄce proÅby znajomych do liczbowej odznaki',
      desktopDotTitle: 'Kropka dokowania na pulpicie',
      desktopDotSubtitle: 'Na komputerze pokazuj kropkÄ, gdy istnieje tylko nienumeryczna aktywnoÅÄ skrzynki odbiorczej',
    },
    local: {
      title: 'Powiadomienia lokalne na tym urzÄdzeniu',
      footer: 'Te ustawienia wpÅywajÄ na to, jak powiadomienia wyglÄdajÄ na tym konkretnym urzÄdzeniu.',
      enabledSubtitle: 'ZezwÃ³l temu urzÄdzeniu na wyÅwietlanie lokalnych powiadomieÅ',
      readyTitle: 'Gotowe',
      readySubtitle: 'Pokazuj lokalne powiadomienie, gdy tura siÄ koÅczy',
      readyPreviewTitle: 'PodglÄdy wiadomoÅci gotowoÅci',
      readyPreviewSubtitle: 'UwzglÄdniaj najnowszÄ wiadomoÅÄ asystenta w powiadomieniach gotowoÅci na tym urzÄdzeniu',
      requestPreviewTitle: "PodglÄd prÃ³Åb",
      requestPreviewSubtitle: "UwzglÄdniaj polecenia wymagajÄce zgody, pytania i opcje odpowiedzi. MogÄ pojawiÄ siÄ na ekranie blokady.",
      permissionRequestsTitle: 'ProÅby o uprawnienia',
      permissionRequestsSubtitle: 'Pokazuj lokalne powiadomienie, gdy sesja wymaga zatwierdzenia',
      userActionsTitle: 'ProÅby o akcjÄ',
      userActionsSubtitle: 'Pokazuj lokalne powiadomienie, gdy sesja wymaga Twojego wkÅadu',
    },
    desktop: {
      title: 'Powiadomienia desktopowe',
      footer: 'Sprawdza lokalne dostarczanie powiadomieÅ dla tej aplikacji desktopowej.',
      permission: {
        title: 'Uprawnienie systemowe',
        checkingSubtitle: 'Sprawdzanie uprawnienia powiadomieÅ macOS',
        grantedSubtitle: 'macOS pozwala tej aplikacji wysyÅaÄ powiadomienia',
        notGrantedSubtitle: 'Stuknij, aby poprosiÄ o uprawnienie powiadomieÅ macOS',
        errorSubtitle: 'Nie moÅ¼na odczytaÄ uprawnienia powiadomieÅ macOS',
      },
    },
    push: {
      title: "Powiadomienia push",
      footer:
        "Te powiadomienia sÄ wysyÅane z Twojego CLI przez Expo, gdy sesja wymaga Twojej uwagi.",
      enabledSubtitle: "ZezwÃ³l na powiadomienia push dla tego konta",
      troubleshootTitle: "RozwiÄzywanie problemÃ³w",
      troubleshootSubtitle: "SprawdÅº uprawnienia i zarejestrowane urzÄdzenia",
    },
    connectedServices: {
      title: "Odzyskiwanie dostawcy",
      footer: "Kontroluje powiadomienia o przeÅÄczaniu kont i odzyskiwaniu limitu.",
      accountSwitch: {
        title: "PrzeÅÄczenia kont",
        subtitle: "Powiadamiaj, gdy Happier automatycznie przeÅÄczy dostawcÄ na inne poÅÄczone konto",
      },
      quotaBlocked: {
        title: "Limit zablokowany",
        subtitle: "Powiadamiaj, gdy dostawca nie moÅ¼e kontynuowaÄ, bo limit siÄ wyczerpaÅ",
      },
      quotaRecovered: {
        title: "Limit odzyskany",
        subtitle: "Powiadamiaj, gdy zablokowany dostawca moÅ¼e znowu kontynuowaÄ",
      },
    },
    pushPriming: {
        title: 'WÅÄczyÄ powiadomienia?',
        body: 'Happier moÅ¼e informowaÄ, gdy agent zakoÅczy pracÄ, potrzebuje decyzji o uprawnieniach lub czeka na Ciebie. MoÅ¼esz to zmieniÄ w kaÅ¼dej chwili w Ustawieniach.',
        accept: 'WÅÄcz',
        decline: 'Nie teraz',
        blockedTitle: 'Powiadomienia sÄ zablokowane',
        blockedBody: 'Powiadomienia dla tej aplikacji sÄ wyÅÄczone w ustawieniach systemu. OtwÃ³rz ustawienia, aby je zezwoliÄ.',
        openSettings: 'OtwÃ³rz ustawienia',
        openSettingsFailed: 'Nie udaÅo siÄ otworzyÄ ustawieÅ systemu.',
    },
    pushTroubleshooting: {
            remoteTest: {
                title: "WyÅlij zdalny test",
                subtitle: "WyÅlij prawdziwe powiadomienie push na ten telefon przez komputer poÅÄczony z tym Home.",
                notRegistered: "Zarejestruj token tego telefonu i sprÃ³buj ponownie.",
                noMachine: "PoÅÄcz komputer z tym Home, aby wysÅaÄ zdalny test.",
                accepted: "UsÅuga push przyjÄÅa test. Nie potwierdza to odbioru ani wyÅwietlenia na telefonie. SprawdÅº powiadomienia.",
                rejected: "UsÅuga push nie potwierdziÅa przyjÄcia. SprawdÅº powiadomienia i rejestracjÄ przed ponownÄ prÃ³bÄ.",
                invalidCredentials: "Dostawca push odrzuciÅ dane uwierzytelniajÄce tej aplikacji. SprawdÅº konfiguracjÄ APNs lub FCM.",
                unsupported: "Zaktualizuj CLI Happier na poÅÄczonym komputerze, aby wysyÅaÄ zdalne testy.",
                unconfirmed: "Nie udaÅo siÄ potwierdziÄ wyniku. Å»Ädanie moÅ¼e siÄ jeszcze zakoÅczyÄ; sprawdÅº powiadomienia przed ponownÄ prÃ³bÄ.",
            },
      status: {
        title: "Stan",
        footer: "Sprawdza ustawienie konta, uprawnienie systemu i rejestracjÄ na serwerze.",
        accountSettingTitle: "Ustawienie konta",
        accountSettingEnabledSubtitle: "Powiadomienia push sÄ wÅÄczone dla tego konta",
        accountSettingDisabledSubtitle: "Powiadomienia push sÄ wyÅÄczone dla tego konta",
      },
      permission: {
        title: "Uprawnienie",
        loading: "Åadowanieâ¦",
        loadingSubtitle: "Sprawdzanie uprawnieÅ powiadomieÅ",
        runtimeUnavailable: 'NiedostÄpne',
        runtimeUnavailableSubtitle: 'Nie udaÅo siÄ poÅÄczyÄ z usÅugÄ powiadomieÅ na tym urzÄdzeniu.',
        runtimeTimeoutSubtitle: 'UsÅuga powiadomieÅ nie odpowiedziaÅa. SprawdÅº poÅÄczenie z serwerem deweloperskim i sprÃ³buj ponownie.',
        unsupported: "NieobsÅugiwane",
        unsupportedSubtitle: "Uprawnienia push nie sÄ dostÄpne w web.",
        allowed: "Dozwolone",
        allowedSubtitle: "Powiadomienia sÄ dozwolone dla tej aplikacji.",
        denied: "OdmÃ³wione",
        notRequested: "Niepoproszone",
        canAskAgainSubtitle: "Dotknij, aby poprosiÄ o uprawnienie.",
        openSettingsSubtitle: "Dotknij, aby otworzyÄ ustawienia systemu.",
      },
      token: {
        title: "To urzÄdzenie",
        subtitle: ({ fingerprint }: { fingerprint: string }) =>
          `Aktualny token: ${fingerprint}`,
        unavailableSubtitle: "Nie moÅ¼na odczytaÄ tokenu push Expo.",
        checkingSubtitle: 'Odczytywanie tokenu tego urzÄdzeniaâ¦',
        runtimeUnavailableSubtitle: 'Nie udaÅo siÄ poÅÄczyÄ z usÅugÄ powiadomieÅ na tym urzÄdzeniu.',
        runtimeTimeoutSubtitle: 'UsÅuga powiadomieÅ nie odpowiedziaÅa na czas.',
        deviceUnavailableSubtitle: 'Ta kompilacja nie moÅ¼e dostarczyÄ tokenu push. SprawdÅº, czy powiadomienia push sÄ wÅÄczone dla tej kompilacji.',
        registered: "Zarejestrowany",
      },
      actions: {
        title: "Akcje",
        footer: "UÅ¼yj tych krokÃ³w, jeÅli powiadomienia push nie docierajÄ.",
        requestPermissionTitle: "PoproÅ o uprawnienie",
        requestPermissionSubtitle: "PoproÅ system o uprawnienia do powiadomieÅ.",
        reregisterTitle: "Zarejestruj token ponownie",
        reregisterSubtitle: "WyÅlij ponownie token tego urzÄdzenia na serwer.",
        refreshTitle: "OdÅwieÅ¼",
        refreshSubtitle: "PrzeÅaduj uprawnienie, token i urzÄdzenia na serwerze.",
      },
      devices: {
        title: "Zarejestrowane urzÄdzenia",
        footer: ({ count, serverUrl }: { count: string; serverUrl: string }) =>
          `${serverUrl} â tokeny: ${count}`,
        emptyTitle: "Brak urzÄdzeÅ",
        emptySubtitle: "Na serwerze nie ma zarejestrowanych tokenÃ³w push dla tego konta.",
        clientServerUrl: ({ url }: { url: string }) => `Serwer: ${url}`,
        registeredAt: ({ at }: { at: string }) => `Zarejestrowano: ${at}`,
        lastSeenAt: ({ at }: { at: string }) => `Ostatnio widziano: ${at}`,
        thisDevice: "To urzÄdzenie",
      },
      loadError: "Nie udaÅo siÄ zaÅadowaÄ stanu powiadomieÅ push.",
      authRequired: "Zaloguj siÄ, aby zarzÄdzaÄ powiadomieniami push.",
      remove: {
        confirmTitle: "UsuÅ urzÄdzenie",
        confirmBody: ({ fingerprint }: { fingerprint: string }) =>
          `UsunÄÄ token push ${fingerprint}?`,
        error: "Nie udaÅo siÄ usunÄÄ tokenu push.",
      },
    },
    webhooks: {
      title: 'Powiadomienia webhook',
      footer: 'WysyÅaj zdalne powiadomienia o aktywnoÅci do dodatkowych endpointÃ³w webhook na tym koncie.',
      addTitle: 'Dodaj webhook',
      addSubtitle: 'Dostarczaj powiadomienia do innego endpointu',
      emptyTitle: 'Brak kanaÅÃ³w webhook',
      emptySubtitle: 'Dodaj webhook, aby dostarczaÄ zdalne zdarzenia aktywnoÅci poza Expo push.',
      enabledTitle: 'WÅÄcz webhook',
      enabledSubtitle: 'Powiadomienia webhook sÄ wÅÄczone',
      disabledSubtitle: 'Powiadomienia webhook sÄ wyÅÄczone',
      channelEnabledSubtitle: 'ZezwÃ³l temu endpointowi na otrzymywanie powiadomieÅ o aktywnoÅci',
      urlPromptTitle: 'URL webhooka',
      urlPromptSubtitle: 'Wpisz docelowy URL dla tego webhooka powiadomieÅ.',
      urlPromptPlaceholder: 'https://hooks.example.test/notify',
      invalidUrlTitle: 'NieprawidÅowy URL webhooka',
      invalidUrlSubtitle: 'Wpisz prawidÅowy URL HTTP lub HTTPS.',
      deleteTitle: 'UsuÅ webhook',
      deleteConfirm: ({ url }: { url: string }) =>
        `PrzestaÄ wysyÅaÄ powiadomienia do ${url}?`,
      signingSecretTitle: 'Sekret podpisu',
      signingSecretEmptySubtitle: 'Dodaj wspÃ³lny sekret, aby podpisywaÄ payloady webhooka',
      signingSecretConfiguredSubtitle: 'Payloady webhooka sÄ podpisywane wspÃ³lnym sekretem',
      signingSecretPromptTitle: 'Sekret podpisu webhooka',
      signingSecretPromptSubtitleAdd: 'Wpisz wspÃ³lny sekret, aby podpisywaÄ ten payload webhooka.',
      signingSecretPromptSubtitleReplace: 'Wpisz nowy wspÃ³lny sekret, aby zastÄpiÄ istniejÄcy sekret podpisu.',
      signingSecretPromptPlaceholder: 'shared-secret',
      signingSecretClearAction: 'WyczyÅÄ sekret',
      readyTitle: 'Gotowe',
      readySubtitle: 'WysyÅaj, gdy tura siÄ koÅczy, a agent czeka na TwojÄ komendÄ',
      readyPreviewTitle: 'PodglÄdy wiadomoÅci gotowoÅci',
      readyPreviewSubtitle: 'UwzglÄdniaj najnowszy tekst wiadomoÅci asystenta w powiadomieniach gotowoÅci dla tego webhooka',
      requestPreviewTitle: "PodglÄd prÃ³Åb",
      requestPreviewSubtitle: "UwzglÄdniaj polecenia wymagajÄce zgody, pytania i opcje odpowiedzi w danych tego webhooka.",
      permissionRequestsTitle: 'ProÅby o uprawnienia',
      permissionRequestsSubtitle: 'WysyÅaj, gdy sesja czeka na zatwierdzenie',
      userActionsTitle: 'ProÅby o akcjÄ',
      userActionsSubtitle: 'WysyÅaj, gdy sesja potrzebuje odpowiedzi lub potwierdzenia',
    },
    foregroundBehavior: {
      title: "Powiadomienia w aplikacji",
      footer:
        "Kontroluje powiadomienia podczas korzystania z aplikacji. Powiadomienia dla aktualnie przeglÄdanej sesji sÄ zawsze wyciszane.",
      full: "PeÅne",
      fullDescription: "PokaÅ¼ baner i odtwÃ³rz dÅºwiÄk",
      silent: "Ciche",
      silentDescription: "PokaÅ¼ baner bez dÅºwiÄku",
      off: "WyÅÄczone",
      offDescription: "Tylko plakietka, bez banera",
    },
    types: {
      title: "Typy",
      footer:
        "WyÅÄcz poszczegÃ³lne typy, jeÅli chcesz tylko wybrane alerty.",
      ready: {
        title: "Gotowe",
        subtitle:
          "Powiadamiaj, gdy tura siÄ koÅczy i agent czeka na TwojÄ komendÄ",
      },
      readyPreview: {
        title: 'PodglÄdy wiadomoÅci gotowoÅci',
        subtitle: 'UwzglÄdniaj najnowszy tekst wiadomoÅci asystenta w powiadomieniach push dla tur gotowoÅci',
      },
      requestPreview: {
          title: "PodglÄd prÃ³Åb",
          subtitle: "UwzglÄdniaj polecenia wymagajÄce zgody, pytania i opcje odpowiedzi. MogÄ pojawiÄ siÄ na ekranie blokady.",
      },
      permissionRequests: {
        title: "ProÅby o uprawnienia",
        subtitle:
          "Powiadamiaj, gdy sesja jest zablokowana i czeka na zatwierdzenie",
      },
      userActions: {
        title: "ProÅby o akcjÄ",
        subtitle:
          "Powiadamiaj, gdy sesja wymaga odpowiedzi lub potwierdzenia",
      },
    },
  },

    notifications: {
        permissionActionNeedsReview: "Nie udaÅo siÄ potwierdziÄ odpowiedzi wysÅanej z powiadomienia. SprawdÅº oczekujÄce proÅby, zanim odpowiesz ponownie.",
        permissionActionReviewUnavailable: "Nie udaÅo siÄ otworzyÄ Home i konta tej odpowiedzi. SprawdÅº poÅÄczenie i logowanie w Ustawieniach, a nastÄpnie oczekujÄce proÅby.",
      actions: {
            reviewPendingRequests: "SprawdÅº oczekujÄce proÅby",
            questionReply: "Odpowiedz",
            questionPlaceholder: "Twoja odpowiedÅº",
        allow: 'ZezwÃ³l',
        deny: 'OdmÃ³w',
        answer: 'Odpowiedz',
      },
    activity: {
        defaultSessionTitle: "Sesja",
        readyFallbackBody: "Tura zakoÅczona. OtwÃ³rz sesjÄ, aby kontynuowaÄ.",
        permissionFallbackBody: "Wymagane zatwierdzenie.",
        userActionFallbackBody: "Ta sesja wymaga Twojego wkÅadu.",
        requestLabels: {
            command: "Polecenie",
            file: "Plik",
            selectOne: "Wybierz jednÄ odpowiedÅº",
            selectMultiple: "Wybierz kilka odpowiedzi",
            customAnswer: "MoÅ¼na wpisaÄ wÅasnÄ odpowiedÅº",
            localMessages: "WiadomoÅci lokalne",
            remoteMessages: "WiadomoÅci zdalne",
        },
      },
      channels: {
        default: 'DomyÅlne',
        permissionRequests: 'ProÅby o uprawnienia',
        userActionRequests: 'ProÅby o dziaÅanie',
      },
    },

  settingsProviders: {
        sessionRetention: {
            invalidSettings: "Napraw nieprawidÅowy JSON ustawieÅ Claude i poÅÄcz komputer ponownie.",
            permissionDenied: "ZezwÃ³l na dostÄp do pliku ustawieÅ Claude i poÅÄcz komputer ponownie.",
            writeFailed: "Nie udaÅo siÄ zapisaÄ ustawieÅ Claude. SprawdÅº dostÄp do pliku i poÅÄcz komputer ponownie.",
            managedUnreadable: "Nie udaÅo siÄ odczytaÄ ustawieÅ organizacji. Przed zmianÄ przechowywania sprawdÅº uprawnienia w Claude.",
            group: "Grupa",
            title: "Przechowywanie sesji",
            footer: "Ustaw przechowywanie historii Claude na poziomie uÅ¼ytkownika na swoich maszynach. Ustawienia projektu, organizacji lub jawne ustawienia uruchamiania mogÄ je zastÄpiÄ.",
            policy: "Zachowaj lokalnÄ historiÄ",
            unmanaged: "Zachowaj obecne ustawienia",
            unmanagedHint: "PrzestaÅ zarzÄdzaÄ przechowywaniem; wczeÅniejsze zmiany pozostajÄ.",
            providerDefault: "DomyÅlne Claude",
            providerDefaultHint: "UsuÅ okres uÅ¼ytkownika i uÅ¼yj wartoÅci domyÅlnej Claude.",
            year: "1 rok (365 dni)",
            century: "100 lat (36 500 dni)",
            custom: "WÅasna liczba dni",
            customDays: "Liczba dni",
            invalidDays: "Wpisz dodatniÄ caÅkowitÄ liczbÄ dni.",
            machines: "Stan komputerÃ³w",
            noMachines: "Tutaj pojawiÄ siÄ sparowane komputery.",
            native: "Natywny Claude",
            profile: "Profil",
            applied: "Skonfigurowano",
            unmanagedStatus: "NiezarzÄdzane",
            pending: "Oczekiwanie na komputer",
            unknown: "Zaktualizuj daemon, aby zobaczyÄ stan",
            error: "Nie udaÅo siÄ zastosowaÄ przechowywania",
            managed: "Zasady organizacji mogÄ zastÄpiÄ okres przechowywania",
            offline: "Offline Â· ostatni potwierdzony stan",
            confirmTitle: "SkrÃ³ciÄ przechowywanie Claude?",
            confirmBody: "KrÃ³tszy okres moÅ¼e pozwoliÄ Claude usunÄÄ starszÄ lokalnÄ historiÄ. UsuniÄtej historii nie moÅ¼na odzyskaÄ. Ustawienia projektu lub organizacji mogÄ zastÄpiÄ to ustawienie.",
            confirmAction: "Zastosuj przechowywanie",
        },
        title: "Ustawienia dostawcy AI",
        entrySubtitle: "Skonfiguruj opcje specyficzne dla dostawcy",
        footer:
        "Skonfiguruj opcje specyficzne dla dostawcy. Te ustawienia mogÄ wpÅywaÄ na zachowanie sesji.",
      configuration: 'Konfiguracja',
      cliConnection: 'PoÅÄczenie CLI',
      capabilities: 'MoÅ¼liwoÅci',
      models: 'Modele',
      providerSubtitle: "Ustawienia specyficzne dla dostawcy",
      stateEnabled: "WÅÄczone",
      stateDisabled: "WyÅÄczone",
      channelStable: "Stabilny",
      channelExperimental: "Eksperymentalny",
      supported: "ObsÅugiwane",
      notSupported: "NieobsÅugiwane",
      allowed: "Dozwolone",
      notAllowed: "Niedozwolone",
      notAvailable: "NiedostÄpne",
      enabledTitle: "WÅÄczone",
      enabledSubtitle: "UÅ¼ywaj tego backendu w selektorach, profilach i sesjach",
      releaseChannelTitle: "KanaÅ wydaÅ",
      capabilitiesTitle: "MoÅ¼liwoÅci",
      resumeSupportTitle: "ObsÅuga wznawiania",
      sessionModeSupportTitle: "ObsÅuga trybu sesji",
      runtimeModeSwitchingTitle: "PrzeÅÄczanie trybu w czasie dziaÅania",
      localControlTitle: "Sterowanie lokalne",
      resumeSupportSupported: "ObsÅugiwane",
      resumeSupportSupportedExperimental: "ObsÅugiwane (eksperymentalne)",
      resumeSupportNotSupported: "NieobsÅugiwane",
      sessionModeNone: "Brak trybÃ³w ACP",
      sessionModeAcpPolicyPresets: "Presety polityk ACP",
      sessionModeAcpAgentModes: "Tryby agenta ACP",
      sessionModeDynamicPolicyModes: "Dynamiczne tryby polityk",
      sessionModeDynamicAgentModes: "Dynamiczne tryby agenta",
      sessionModeStaticAgentModes: "Statyczne tryby agenta",
      runtimeSwitchNone: "Brak przeÅÄczania w runtime",
      runtimeSwitchMetadataGating: "Kontrolowane metadanymi",
      runtimeSwitchAcpSetSessionMode: "ACP: setSessionMode",
      runtimeSwitchSessionModeApi: "API trybu sesji",
      runtimeSwitchProviderNative: "Natywne dla dostawcy",
      modelsTitle: "Modele",
      modelSelectionTitle: "WybÃ³r modelu",
      freeformModelIdsTitle: "Dowolne identyfikatory modeli",
      defaultModelTitle: "Model domyÅlny",
      catalogModelListTitle: "Lista modeli katalogu",
      catalogModelListEmpty: "Brak dostÄpnych modeli katalogu",
      dynamicModelProbeTitle: "Dynamiczne wykrywanie modeli",
      dynamicModelProbeAuto: "Automatycznie",
      dynamicModelProbeStaticOnly: "Tylko statyczne",
      nonAcpApplyScopeTitle: "Zakres stosowania modelu (bez ACP)",
      nonAcpApplyScopeSpawnOnly: "Stosuj przy starcie sesji",
      nonAcpApplyScopeNextPrompt: "Stosuj przy nastÄpnym poleceniu",
      acpApplyBehaviorTitle: "SposÃ³b stosowania modelu (ACP)",
      acpApplyBehaviorSetModel: "Ustawiaj model na Å¼ywo",
      acpApplyBehaviorRestartSession: "Restartuj sesjÄ",
      acpConfigOptionTitle: "Id opcji konfiguracji modelu ACP",
      cliConnectionTitle: "CLI i poÅÄczenie",
      targetMachineTitle: "Maszyna docelowa",
      detectedCliTitle: "Wykryte CLI",
      installSetupTitle: "Instalacja / konfiguracja",
      installInfoSeeSetupGuide: "Zobacz przewodnik konfiguracji",
      installInfoUseProviderCliInstaller: "UÅ¼yj instalatora CLI dostawcy",
      setup: {
        selectionFooter: "Wybierz jednego lub wiÄcej dostawcÃ³w i ukoÅcz ich po kolei na wybranej maszynie.",
        startTitle: "Skonfiguruj dostawcÃ³w",
        startDescription: "Dodaj wybranych dostawcÃ³w do kolejki i przejdÅº przez instalacjÄ oraz logowanie w jednym kanonicznym przepÅywie.",
        queueTitle: "Kolejka konfiguracji dostawcÃ³w",
        queueDescription: ({ provider }: { provider: string }) => `ZakoÅcz ${provider}, a nastÄpnie przejdÅº do kolejnego dostawcy w kolejce.`,
        activeDescription: "Aktualny dostawca w kolejce konfiguracji",
        activeStatus: "W toku",
        completedStatus: "UkoÅczono",
        skippedStatus: "PominiÄto",
        skipAction: "PomiÅ tego dostawcÄ",
        completedTitle: "Konfiguracja dostawcy zakoÅczona",
        completedDescription: "To juÅ¼ koniec kolejki wybranych dostawcÃ³w.",
      },
      cliSourcePreference: {
        title: "Preferencja ÅºrÃ³dÅa CLI",
        subtitle:
          "Wybierz, czy Happier ma preferowaÄ systemowe CLI czy zarzÄdzanÄ instalacjÄ, gdy oba sÄ dostÄpne.",
        options: {
          systemFirst: {
            title: "Najpierw instalacja systemowa",
            subtitle: "Preferuj CLI juÅ¼ zainstalowane na tej maszynie.",
          },
          managedFirst: {
            title: "Najpierw instalacja zarzÄdzana",
            subtitle: "Preferuj CLI zainstalowane przez Happier dla tego dostawcy.",
          },
        },
      },
      cliInstaller: {
        installTitle: ({ provider }: { provider: string }) =>
          `Zainstaluj ${provider} CLI`,
        reinstallTitle: ({ provider }: { provider: string }) =>
          `Zainstaluj ponownie ${provider} CLI`,
        autoInstallUnavailable:
          "Automatyczna instalacja nie jest dostÄpna dla tej maszyny.",
        installSubtitle:
          "Instaluje CLI dostawcy na wybranej maszynie (best-effort).",
        reinstallSubtitle:
          "Uruchamia ponownie instalator dostawcy nawet jeÅli CLI jest juÅ¼ zainstalowane.",
        confirmInstallTitle: ({ provider }: { provider: string }) => `ZainstalowaÄ ${provider} CLI?`,
        confirmReinstallTitle: ({ provider }: { provider: string }) => `ZainstalowaÄ ponownie ${provider} CLI?`,
        confirmBody: ({ provider }: { provider: string }) =>
          `To uruchomi polecenia instalatora ${provider} na wybranej maszynie. Kontynuuj tylko jeÅli ufasz dostawcy.`,
        confirmInstallConfirm: "Zainstaluj",
        confirmReinstallConfirm: "Zainstaluj ponownie",
        noMachineSelected: "Nie wybrano maszyny.",
        installNotSupported: "Instalacja nie jest obsÅugiwana na tej maszynie.",
        installFailed: "Instalacja nie powiodÅa siÄ.",
        installed: "Zainstalowano.",
        logPath: ({ logPath }: { logPath: string }) => `Log: ${logPath}`,
      },
      setupGuideUrlTitle: "URL przewodnika konfiguracji",
      authentication: {
        title: "Uwierzytelnianie",
        footer: "SprawdÅº stan lokalnego uwierzytelniania CLI i uruchom logowanie, jeÅli jest obsÅugiwane.",
        terminalTitle: "Terminal logowania dostawcy",
        logInTitle: "Zaloguj siÄ",
        logInSubtitle: "OtwÃ³rz terminal i uruchom logowanie dostawcy na tej maszynie.",
        reauthenticateTitle: "Uwierzytelnij ponownie",
        reauthenticateSubtitle: "OtwÃ³rz terminal i odÅwieÅ¼ logowanie dostawcy na tej maszynie.",
        deviceCodeTitle: "UÅ¼yj kodu urzÄdzenia",
        deviceCodeSubtitle: "Uwierzytelnij siÄ na maszynie bez interfejsu lub zdalnej za pomocÄ kodu urzÄdzenia.",
        checkNowTitle: "SprawdÅº teraz",
        checkNowSubtitle: "OdÅwieÅ¼ wykryty stan lokalnego uwierzytelniania.",
        statusTitle: "Stan",
        loggedInAsTitle: "Zalogowano jako",
        methodTitle: "Metoda uwierzytelniania",
        sourceTitle: "Å¹rÃ³dÅo poÅwiadczeÅ",
        reasonTitle: "Problem",
        lastCheckedTitle: "Ostatnio sprawdzono",
        stateUnknown: "Nieznany",
        stateLoggedIn: "Zalogowano",
        stateLoggedOut: "Wylogowano",
        methods: {
          apiKeyEnv: "Zmienna Årodowiskowa klucza API",
          authTokenEnv: "Zmienna Årodowiskowa tokenu uwierzytelniania",
          credentialsFile: "Plik poÅwiadczeÅ",
          oauthCli: "Logowanie OAuth w CLI",
          configFile: "Plik konfiguracyjny",
          gcloudAdc: "DomyÅlne poÅwiadczenia aplikacji Google Cloud",
          unknown: "Nieznany",
        },
        reasons: {
          missingCredentials: "Brak poÅwiadczeÅ",
          expired: "PoÅwiadczenia wygasÅy",
          cliMissing: "CLI nie jest zainstalowane",
          probeFailed: "Sprawdzenie stanu nie powiodÅo siÄ",
          timeout: "Sprawdzenie stanu przekroczyÅo limit czasu",
          unsupported: "Lokalne uwierzytelnianie nie jest obsÅugiwane",
          interactiveBlocked: "Logowanie interaktywne jest zablokowane",
          notConfigured: "Nie skonfigurowano",
        },
        sources: {
          environment: "Årodowisko",
          file: "Plik",
          command: "Polecenie",
          mixed: "Mieszane",
        },
      },
      connectedServiceTitle: "PoÅÄczona usÅuga",
      notFoundTitle: "Nie znaleziono dostawcy",
      notFoundSubtitle: "Ten dostawca nie ma ekranu ustawieÅ.",
      noOptionsAvailable: "Brak dostÄpnych opcji",
      invalidNumber: "NieprawidÅowa liczba",
    invalidJson: "NieprawidÅowy JSON",
      plugins: {
            claude: {
                title: "Claude Code",
                responseLocationOptions: {
                    app_and_terminal: { title: "Aplikacja i terminal", subtitle: "Odpowiadaj w aplikacji Happier lub terminalu Claude Code." },
                    app_only: { title: "ProÅby w aplikacji", subtitle: "Korzystaj z dotychczasowego sposobu obsÅugi prÃ³Åb w aplikacji. Claude moÅ¼e nadal przyjmowaÄ odpowiedzi w swoim terminalu." },
                    terminal_only: { title: "Tylko terminal", subtitle: "Odpowiadaj w terminalu Claude Code." },
                },
                sections: {
                    claudeModelDiscovery: {
                        title: "Wykrywanie modeli",
                        footer: "OkreÅla, czy Happier pyta Anthropic o modele dostÄpne dla wybranego konta Claude."
                    },
                    claudeUnifiedTerminal: {
                        title: "Ujednolicony runtime terminala",
                        footer: "Po wÅÄczeniu Happier wysyÅa prompty do tej samej sesji terminala Claude Code zamiast uruchamiaÄ osobny runner Agent SDK."
                    },
                    claudeCodeExperiments: {
                        title: "Eksperymenty Claude Code",
                        footer: "Te ustawienia dotyczÄ zarÃ³wno lokalnych sesji Claude (terminal), jak i zdalnych sesji Claude (Agent SDK) uruchamianych przez Happier."
                    },
                    claudeIdleReclaim: {
                        title: "Bezczynne sesje",
                        footer: "NastÄpny prompt wznowi tÄ samÄ sesjÄ Claude i moÅ¼e potrwaÄ nieco dÅuÅ¼ej. Stan w pamiÄci zostanie zwolniony. Zadania w tle, zaplanowana praca i punkty kontrolne plikÃ³w utrzymujÄ jÄ aktywnÄ. Sesje ujednoliconego terminala pozostajÄ aktywne."
                    },
                    claudeRemoteSdk: {
                        title: "Klasyczny runtime (fallback Agent SDK)",
                        footer: "UÅ¼yj ÅcieÅ¼ki Agent SDK, gdy ujednolicony runtime terminala jest wyÅÄczony albo niedostÄpny."
                    }
                },
                fields: {
                    claudeDynamicModelProbeEnabled: {
                        title: "Wykrywaj dostÄpne modele",
                        subtitle: "Pozwala Happier pytaÄ Anthropic przy uÅ¼yciu wybranego konta Claude. WyÅÄcz, aby uÅ¼ywaÄ wbudowanego katalogu Happier bez odczytywania natywnych poÅwiadczeÅ Claude Code."
                    },
                    claudeUnifiedTerminalEnabled: {
                        title: "UÅ¼yj ujednoliconego runtime terminala",
                        subtitle: "Steruj Claude przez sesjÄ terminala, aby UI i terminal wspÃ³ÅdzieliÅy jedno uruchomienie Claude Code."
                    },
                    claudeUnifiedTerminalHost: {
                        title: "Host terminala",
                        subtitle: "Wybierz, jak Happier hostuje wspÃ³ÅdzielonÄ sesjÄ terminala Claude.",
                        options: {
                            auto: {
                                title: "Automatycznie",
                                subtitle: "UÅ¼yj tmux, gdy jest dostÄpny; w przeciwnym razie uÅ¼yj doÅÄczonego zellij."
                            },
                            tmux: {
                                title: "tmux",
                                subtitle: "UÅ¼yj systemowej instalacji tmux."
                            },
                            zellij: {
                                title: "zellij",
                                subtitle: "UÅ¼yj hosta zellij doÅÄczonego do Happier."
                            }
                        }
                    },
                    claudeUnifiedTerminalQuestionResponseLocation: {
                        title: "Odpowiadanie na pytania",
                        subtitle: "Wybierz, gdzie odpowiadaÄ na pytania podczas sesji ujednoliconego terminala."
                    },
                    claudeUnifiedTerminalPermissionResponseLocation: {
                        title: "Zatwierdzanie prÃ³Åb o uprawnienia",
                        subtitle: "Wybierz, gdzie zatwierdzaÄ proÅby o uprawnienia podczas sesji ujednoliconego terminala."
                    },
                    claudeUnifiedTerminalResumeChoice: {
                        title: "Wznawianie duzych sesji",
                        subtitle: "Wybierz, jak Happier odpowiada, gdy Claude pyta, jak wznowic duza sesje.",
                        options: {
                            ask_every_time: {
                                title: "Pytaj za kazdym razem",
                                subtitle: "Pokazuj akcje uzytkownika w sesji za kazdym razem, gdy Claude zapyta."
                            },
                            resume_from_summary: {
                                title: "Wznow z podsumowania",
                                subtitle: "Uzyj podsumowania Claude, aby szybciej wznowic duza sesje."
                            },
                            resume_full_session: {
                                title: "Wznow pelna sesje",
                                subtitle: "Zaladuj pelny kontekst sesji, gdy Claude zaoferuje wybor."
                            }
                        }
                    },
                    claudeUnifiedTerminalWorkspaceTrust: {
                        title: "Zaufanie do obszaru roboczego",
                        subtitle: "Wybierz, jak Happier ma odpowiadaÄ, gdy Claude pyta, czy zaufaÄ obszarowi roboczemu.",
                        options: {
                            ask_every_time: {
                                title: "Pytaj za kaÅ¼dym razem",
                                subtitle: "PokaÅ¼ w sesji dokÅadne pytanie o zaufanie do obszaru roboczego."
                            },
                            always_trust_happier_workspaces: {
                                title: "Zawsze ufaj obszarom roboczym Happier",
                                subtitle: "Ufaj bieÅ¼Äcemu ponownie przechwyconemu monitowi Claude dla obszarÃ³w roboczych otwartych przez Happier."
                            },
                            always_reject_happier_workspaces: {
                                title: "Zawsze odrzucaj obszary robocze Happier",
                                subtitle: "Odrzucaj bieÅ¼Äcy ponownie przechwycony monit Claude dla obszarÃ³w roboczych otwartych przez Happier."
                            }
                        }
                    },
                    claudeCodeIncludeInNativeHistory: {
                        title: "PokaÅ¼ sesje w Claude Code",
                        subtitle: "UÅ¼ywaj identyfikacji Happier dla nowych sesji Claude, takÅ¼e z Agent SDK. WyÅÄczenie zachowuje domyÅlne ustawienia Årodowiska."
                    },
                    claudeCodeExperimentalAgentTeamsEnabled: {
                        title: "WymuÅ wÅÄczenie Agent Teams",
                        subtitle: "WÅÄcza eksperymentalne Agent Teams w Claude Code (rÃ³j agentÃ³w) we wszystkich sesjach Claude uruchamianych przez Happier."
                    },
                    claudeRemoteIdleReclaimEnabled: {
                        title: "Zwalniaj bezczynne procesy Claude",
                        subtitle: "Zwalniaj pamiÄÄ po okresie bezczynnoÅci. DomyÅlnie wyÅÄczone."
                    },
                    claudeRemoteIdleReclaimTimeoutMinutes: {
                        title: "Czas bezczynnoÅci (minuty)",
                        subtitle: "Wybierz, jak dÅugo zdalna sesja Claude z wÅÄczonÄ opcjÄ pozostaje gotowa."
                    },
                    claudeRemoteAgentSdkEnabled: {
                        title: "UÅ¼yj fallbacku Agent SDK",
                        subtitle: "Gdy ujednolicony runtime terminala jest wyÅÄczony, kieruj sesje Claude kontrolowane przez Happier przez Agent SDK."
                    },
                    claudeRemoteDebugEnabled: {
                        title: "Tryb debug",
                        subtitle: "WÅÄcza logi debug Claude Code (odpowiednik --debug)."
                    },
                    claudeRemoteVerboseEnabled: {
                        title: "SzczegÃ³Åowo",
                        subtitle: "WÅÄcza szczegÃ³Åowe logowanie (odpowiednik --verbose)."
                    },
                    claudeRemoteDebugCategories: {
                        title: "Kategorie debug",
                        subtitle: "Opcjonalny filtr kategorii. Gdy pusty, Claude loguje wszystkie kategorie debug.",
                        options: {
                            api: {
                                title: "API",
                                subtitle: "Å»Ädania i odpowiedzi HTTP/API."
                            },
                            mcp: {
                                title: "MCP",
                                subtitle: "PoÅÄczenia serwerÃ³w MCP i ruch narzÄdzi."
                            },
                            hooks: {
                                title: "Hooks",
                                subtitle: "Cykl Å¼ycia hookÃ³w i uruchamianie poleceÅ."
                            },
                            file: {
                                title: "Pliki",
                                subtitle: "Operacje systemu plikÃ³w i helpery plikÃ³w."
                            },
                            '1p': {
                                title: "1p",
                                subtitle: "WewnÄtrzna kategoria first-party."
                            }
                        }
                    },
                    claudeRemoteSettingSourcesV2: {
                        title: "Å¹rÃ³dÅa ustawieÅ",
                        subtitle: "Kontroluje, ktÃ³re ustawienia Claude sÄ Åadowane.",
                        options: {
                            user: {
                                title: "UÅ¼ytkownik",
                                subtitle: "Åaduje globalnÄ konfiguracjÄ uÅ¼ytkownika Claude."
                            },
                            project: {
                                title: "Projekt",
                                subtitle: "Åaduje ustawienia repozytorium (w tym CLAUDE.md)."
                            },
                            local: {
                                title: "Lokalne",
                                subtitle: "Åaduje tylko lokalne nadpisania."
                            }
                        }
                    },
                    claudeLocalPermissionBridgeEnabled: {
                        title: "Eksperymentalne: lokalny most uprawnieÅ",
                        subtitle: "Przekazuj proÅby o uprawnienia z klasycznych lokalnych sesji Claude do Happier. Sesje ujednoliconego terminala uÅ¼ywajÄ powyÅ¼szych opcji odpowiedzi."
                    },
                    claudeLocalPermissionBridgeWaitIndefinitely: {
                        title: "Trzymaj Å¼Ädania otwarte do odpowiedzi",
                        subtitle: "Po wÅÄczeniu Happier utrzymuje lokalne proÅby o uprawnienia Claude w oczekiwaniu, aÅ¼ zatwierdzisz lub odrzucisz je w interfejsie."
                    },
                    claudeLocalPermissionBridgeTimeoutSeconds: {
                        title: "Opcjonalny limit czasu uprawnieÅ (sekundy)",
                        subtitle: "UÅ¼ywane tylko wtedy, gdy nieograniczone oczekiwanie jest wyÅÄczone. Po tym czasie Happier wraca do terminalowego promptu Claude."
                    },
                    claudeRemoteEnableFileCheckpointing: {
                        title: "Punkty kontrolne plikÃ³w + /rewind",
                        subtitle: "WÅÄcza punkty kontrolne plikÃ³w i /rewind (tylko pliki; nie cofa rozmowy). UÅ¼yj /checkpoints, aby wyÅwietliÄ listÄ, i /rewind --confirm, aby zastosowaÄ (wiÄkszy narzut)."
                    },
                    claudeRemoteMaxThinkingTokens: {
                        title: "Maksymalna liczba tokenÃ³w myÅlenia",
                        subtitle: "Ogranicza wewnÄtrzny budÅ¼et rozumowania Claude (null = domyÅlnie)."
                    },
                    claudeRemoteDisableTodos: {
                        title: "WyÅÄcz TODO",
                        subtitle: "UniemoÅ¼liwia Claude tworzenie elementÃ³w TODO w trybie zdalnym."
                    },
                    claudeRemoteStrictMcpServerConfig: {
                        title: "ÅcisÅa konfiguracja serwera MCP",
                        subtitle: "KoÅczy siÄ bÅÄdem, jeÅli jakakolwiek konfiguracja serwera MCP jest nieprawidÅowa."
                    },
                    claudeRemoteAdvancedOptionsJson: {
                        title: "Zaawansowane opcje (JSON)",
                        subtitle: "Zaawansowane nadpisania Agent SDK dla zaawansowanych uÅ¼ytkownikÃ³w (walidowane po stronie klienta)."
                    }
                }
            },
            opencode: {
                title: "OpenCode",
                sections: {
                    cliGeneration: {
                        title: "Wersja OpenCode",
                        footer: "Tryb automatyczny preferuje opencode, przechodzi na opencode2 i wykrywa API serwera po uruchomieniu. Tryb stabilny zawsze wybiera opencode, ale nadal wykrywa V1 lub V2. V2 preferuje opencode2, a w przeciwnym razie uÅ¼ywa opencode z wybranym V2. NarzÄdzia MCP Happier dziaÅajÄ z V2 w trybie ACP; jego API serwera nie obsÅuguje jeszcze dynamicznej rejestracji MCP."
                    },
                    backendMode: {
                        title: "Tryb backendu",
                        footer: "Tryb serwerowy odblokowuje pytania i natywny fork. Tryb ACP to starszy tryb awaryjny."
                    },
                    server: {
                        title: "PoÅÄczenie z serwerem",
                        footer: "Pozostaw puste, aby uÅ¼yÄ zarzÄdzanego przez Happier cyklu Å¼ycia serwera OpenCode. Ustaw bezwzglÄdny adres URL http(s), aby poÅÄczyÄ siÄ z istniejÄcym serwerem OpenCode."
                    }
                },
                fields: {
                    opencodeCliGeneration: {
                        title: "Generacja CLI",
                        subtitle: "Wybierz zainstalowane polecenie OpenCode uruchamiane przez Happier.",
                        options: {
                            auto: { title: "Automatycznie (zalecane)", subtitle: "Preferuje opencode i przechodzi na opencode2." },
                            stable: { title: "Stabilne", subtitle: "Zawsze uruchamia opencode i wykrywa API po uruchomieniu." },
                            v2: { title: "V2", subtitle: "Preferuje opencode2; w przeciwnym razie uruchamia opencode z wybranym V2." }
                        }
                    },
                    opencodeBackendMode: {
                        title: "Tryb backendu OpenCode",
                        subtitle: "Wybierz backend integracyjny.",
                        options: {
                            server: {
                                title: "Serwer (zalecane)",
                                subtitle: "UÅ¼ywa serwerowych API OpenCode dla bogatszych funkcji i wiÄkszej niezawodnoÅci."
                            },
                            acp: {
                                title: "ACP (starsze)",
                                subtitle: "Kieruje OpenCode przez ACP; mniej funkcji."
                            }
                        }
                    },
                    opencodeServerBaseUrl: {
                        title: "URL istniejÄcego serwera OpenCode",
                        subtitle: "Opcjonalne nadpisanie dla serwera OpenCode zarzÄdzanego przez uÅ¼ytkownika."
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
                        footer: "UÅ¼yj konkretnego binarium Cursor, gdy automatyczne wykrywanie nie wystarcza. Happier preferuje cursor-agent i moÅ¼e uÅ¼yÄ agent jako fallbacku, gdy jest wÅÄczony."
                    }
                },
                fields: {
                    cursorBinaryPath: {
                        title: "ÅcieÅ¼ka binarium Cursor",
                        subtitle: "Opcjonalna ÅcieÅ¼ka bezwzglÄdna do cursor-agent lub agent."
                    },
                    cursorApiEndpoint: {
                        title: "Endpoint API Cursor",
                        subtitle: "Opcjonalne nadpisanie endpointu API Cursor Agent."
                    },
                    cursorAgentFallbackEnabled: {
                        title: "Zezwalaj na fallback agent",
                        subtitle: "UÅ¼yj polecenia agent, gdy cursor-agent nie jest dostÄpny."
                    }
                }
            },
            customAcp: {
                title: "WÅasny ACP"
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
              title: "Tryb routingu",
              footer:
                "Wybierz sposÃ³b routowania Codex. Serwer aplikacji to zalecany domyÅlny wybÃ³r. PrzeÅÄczanie lokalne/zdalne i wznawianie dziaÅajÄ z Serwerem aplikacji; ACP pozostaje dostÄpne jako starszy tryb awaryjny.",
            },
            installOverrides: {
              title: "Nadpisania ÅºrÃ³dÅa instalacji",
              footer:
                "Opcjonalne. Pozostaw puste, aby uÅ¼yÄ domyÅlnych ÅºrÃ³deÅ instalacji.",
            },
          },
          fields: {
            codexReasoningSummaries: {
                title: "Podsumowania rozumowania",
                footer: "OkreÅla, czy Codex generuje podsumowania, niezaleÅ¼nie od wyÅwietlania w rozmowie. Dotyczy uruchamiania lub wznawiania sesji. DostÄpnoÅÄ zaleÅ¼y od modelu.",
                generation: "Generowanie",
                options: {
                    default: "UÅ¼yj konfiguracji Codex lub ustawienia domyÅlnego modelu.",
                    enabled: "Å»Ädaj podsumowaÅ, jeÅli model je obsÅuguje.",
                    disabled: "Nie generuj podsumowaÅ rozumowania.",
                },
            },
            codexBackendMode: {
              title: "Tryb routingu Codex",
              subtitle: "Wybierz Serwer aplikacji, ACP lub MCP.",
              options: {
                appServer: {
                  title: "Serwer aplikacji",
                  subtitle: "Zalecany oficjalny tryb routingu dla Codex przez Serwer aplikacji",
                },
                acp: {
                  title: "ACP",
                  subtitle: "Kieruj Codex przez ACP (codex-acp)",
                },
                mcp: {
                  title: "MCP",
                  subtitle: "DomyÅlny tryb Codex MCP",
                },
              },
            },
          },
        },
      },
  },

  workspaceCockpit: {
    openCockpit: 'OtwÃ³rz kokpit',
    openClassicView: 'OtwÃ³rz widok klasyczny',
    tabs: 'Karty',
    previousSession: 'Poprzednia sesja',
    nextSession: 'NastÄpna sesja',
    sessionPosition: ({ position, total }: { position: number; total: number }) => position + ' z ' + total,
    switchedToSession: ({ name, position, total }: { name: string; position: number; total: number }) => 'PrzeÅÄczono na ' + name + ', ' + position + ' z ' + total,
  },

  settingsAppearance: {
    tabBarAppearance: {
      sideRailTitle: "Karty na pasku bocznym",
      sideRailSubtitle: "WyÅÄcz, aby uÅ¼ywaÄ paska kart Happier i gestÃ³w przesuwania.",
      title: 'Pasek kart',
      footer: 'Dostosuj dolny pasek kart.',
      showLabels: 'PokaÅ¼ etykiety kart',
      size: 'Rozmiar paska kart',
      sizeCompact: 'Kompaktowy',
      sizeRegular: 'Normalny',
      sizeLarge: 'DuÅ¼y',
    },
    glass: {
      title: 'Powierzchnie szklane',
      footer: 'UÅ¼yj pÃ³Åprzezroczystego materiaÅu rozmycia dla pÅywajÄcych szklanych powierzchni â paska kart, przycisku przejÅcia na dÃ³Å i innych.',
      enable: 'Rozmycie szkÅa',
      intensity: 'IntensywnoÅÄ rozmycia',
      intensityLight: 'Lekka',
      intensityRegular: 'Normalna',
      intensityStrong: 'Mocna',
      composer: 'Szklany edytor',
      composerHint: 'Dopasuj do paska kart â uÅ¼yj jego koloru powierzchni i rzuÄ cieÅ na edytor wiadomoÅci.',
    },
    tabBarBadges: {
      title: 'Odznaki paska kart',
      footer: 'Wybierz, ktÃ³re odznaki pojawiajÄ siÄ na dolnym pasku kart.',
      gitTitle: 'Odznaka karty Git',
      gitChangedFiles: 'Zmienione pliki',
      gitDiffLines: 'Dodane i usuniÄte wiersze',
      gitOff: 'WyÅÄczone',
    },
    ...settingsAppearanceTranslationExtension,
    // Appearance settings screen
    theme: "Motyw",
    themeDescription: "Wybierz preferowanÄ kolorystykÄ",
    themeOptions: {
      adaptive: "Adaptacyjny",
      light: "Jasny",
      dark: "Ciemny",
    },
    themeDescriptions: {
      adaptive: "Dopasuj do ustawieÅ systemu",
      light: "Zawsze uÅ¼ywaj jasnego motywu",
      dark: "Zawsze uÅ¼ywaj ciemnego motywu",
    },
    display: "WyÅwietlanie",
    displayDescription: "Kontroluj ukÅad i odstÄpy",
    contentWidth: "SzerokoÅÄ treÅci",
    contentWidthDescription:
      "Wybierz, jak szeroko moÅ¼e rozciÄgaÄ siÄ gÅÃ³wna treÅÄ",
    contentWidthOptions: {
      compact: "Kompaktowa",
      compactDescription: "Ogranicz gÅÃ³wnÄ treÅÄ do 850 px",
      medium: "Årednia",
      mediumDescription: "PozwÃ³l gÅÃ³wnej treÅci osiÄgaÄ 960 px",
      full: "PeÅna szerokoÅÄ",
      fullDescription: "UÅ¼yj dostÄpnej szerokoÅci okna",
    },
    feedback: "Informacje zwrotne",
    haptics: "Wibracje dotykowe",
    hapticsDescription: "UÅ¼ywaj wibracji przy dziaÅaniach i zmianie kolejnoÅci na tym urzÄdzeniu.",
    backdropBlur: "Rozmycie tÅa",
    backdropBlurDescription:
      "UÅ¼ywaj rozmycia tÅa za modalami i menu. WyÅÄcz, aby poprawiÄ wydajnoÅÄ przeglÄdarki.",
    multiPanePanels: "Panele po prawej",
    multiPanePanelsDescription:
      "PokaÅ¼ skalowalne panele po prawej stronie dla plikÃ³w i kontroli wersji (web/tablet)",
    sessionsRightPaneDefaultOpen: "Zawsze pokazuj prawy pasek boczny w sesjach",
    sessionsRightPaneDefaultOpenDescription:
      "Automatycznie otwieraj prawy pasek boczny po wejÅciu do sesji (web/tablet)",
    detailsPaneTabsBehavior: "Karty edytora",
    detailsPaneTabsBehaviorDescription:
      "Wybierz, jak zachowujÄ siÄ karty plikÃ³w w panelu edytora",
    detailsPaneTabsBehaviorOptions: {
      preview: "Karta podglÄdu",
      persistent: "TrwaÅe karty",
    },
    inlineToolCalls: "Wbudowane wywoÅania narzÄdzi",
    inlineToolCallsDescription:
      "WyÅwietlaj wywoÅania narzÄdzi bezpoÅrednio w wiadomoÅciach czatu",
    expandTodoLists: "RozwiÅ listy zadaÅ",
    expandTodoListsDescription: "Pokazuj wszystkie zadania zamiast tylko zmian",
    showLineNumbersInDiffs: "PokaÅ¼ numery linii w rÃ³Å¼nicach",
    showLineNumbersInDiffsDescription:
      "WyÅwietlaj numery linii w rÃ³Å¼nicach kodu",
    showLineNumbersInToolViews: "PokaÅ¼ numery linii w widokach narzÄdzi",
    showLineNumbersInToolViewsDescription:
      "WyÅwietlaj numery linii w rÃ³Å¼nicach widokÃ³w narzÄdzi",
    chatCodeBlocks: {
        title: 'Bloki kodu na czacie',
        showWrapControls: 'PokaÅ¼ przeÅÄczniki zawijania',
        showWrapControlsDescription: 'PokaÅ¼ przeÅÄcznik zawijania w kaÅ¼dym bloku kodu na czacie',
        wrapByDefault: 'DomyÅlnie zawijaj kod',
        wrapByDefaultDescription: 'Zawijaj dÅugie wiersze w blokach kodu na czacie, chyba Å¼e wybierzesz inaczej dla danego bloku',
    },
    wrapLinesInDiffs: "Zawijanie wierszy w widokach kodu",
    wrapLinesInDiffsDescription:
      "Zawijaj dÅugie wiersze w podglÄdach kodu i edytorach zamiast przewijaÄ je poziomo",
    alwaysShowContextSize: "Zawsze pokazuj rozmiar kontekstu",
    alwaysShowContextSizeDescription:
      "WyÅwietlaj uÅ¼ycie kontekstu nawet gdy nie jest blisko limitu",
    agentInputActionBarLayout: "Pasek akcji pola wpisywania",
    agentInputActionBarLayoutDescription:
      "Wybierz, jak wyÅwietlaÄ chipy akcji nad polem wpisywania",
    agentInputActionBarLayoutOptions: {
      auto: "Automatycznie",
      wrap: "Zawijanie",
      scroll: "Przewijany",
      collapsed: "ZwiniÄty",
    },
    agentInputChipDensity: "GÄstoÅÄ chipÃ³w akcji",
    agentInputChipDensityDescription:
      "Wybierz, czy chipy akcji pokazujÄ etykiety czy ikony",
    agentInputChipDensityOptions: {
      auto: "Automatycznie",
      labels: "Etykiety",
      icons: "Tylko ikony",
    },
    loadingIndicator: "WskaÅºnik Åadowania",
    loadingIndicatorStyle: "Styl",
    loadingIndicatorDescription: "Jak wyglÄdajÄ wskaÅºniki podczas trwajÄcej pracy",
    loadingIndicatorFooter: "Gdy wÅÄczone jest Ograniczenie ruchu, style kropkowe pozostajÄ nieruchome i Åagodnie przygasajÄ, a Klasyczny pierÅcieÅ przestaje siÄ obracaÄ.",
    loadingIndicatorOptions: {
      wave: "Fala",
      handwritten: "OdrÄczny",
      buildAndRelease: "Buduj i uwolnij",
      relay: "Sztafeta",
      twinStems: "BliÅºniacze Åodygi",
      slowBreath: "Powolny oddech",
      starfield: "Pole gwiazd",
      sweep: "Omiatanie",
      radar: "Radar",
      ripple: "Zmarszczka",
      aurora: "Zorza",
      hWave: "H Â· Fala",
      hHandwritten: "H Â· OdrÄczny",
      hBuildAndRelease: "H Â· Buduj i uwolnij",
      hRelay: "H Â· Sztafeta",
      hTwinStems: "H Â· BliÅºniacze Åodygi",
      hSlowBreath: "H Â· Powolny oddech",
      hStarfield: "H Â· Pole gwiazd",
      hSweep: "H Â· Omiatanie",
      hRadar: "H Â· Radar",
      hRipple: "H Â· Zmarszczka",
      hAurora: "H Â· Zorza",
      classicRing: "Klasyczny pierÅcieÅ",
    },
    loadingIndicatorSpeed: "SzybkoÅÄ",
    loadingIndicatorSpeedDescription: "Jak szybko ÅwiatÅo przechodzi przez kropki",
    loadingIndicatorSpeedOptions: {
      slow: "Wolno",
      normal: "Normalnie",
      fast: "Szybko",
    },
    loadingIndicatorPause: "Pauza",
    loadingIndicatorPauseDescription: "Jak dÅugo kropki odpoczywajÄ przed kaÅ¼dÄ pÄtlÄ",
    loadingIndicatorPauseOptions: {
      none: "Brak",
      short: "KrÃ³tka",
      long: "DÅuga",
    },
    loadingIndicatorPauseUnavailable: "Ten styl zapÄtla siÄ bez przerwy.",
    loadingIndicatorSpeedUnavailable: "Klasyczny pierÅcieÅ obraca siÄ we wÅasnym, staÅym tempie.",
    avatarStyle: "Styl awatara",
    avatarStyleDescription: "Wybierz wyglÄd awatara sesji",
    avatarOptions: {
      pixelated: "Pikselowy",
      gradient: "Gradientowy",
      brutalist: "Brutalistyczny",
      meshGradient: "Gradient siatkowy",
      meshGradientOrganic: "Gradient siatkowy: organiczny",
      meshGradientRows: "Gradient siatkowy: rzÄdy",
      meshGradientColumns: "Gradient siatkowy: kolumny",
      meshGradientDiagonal: "Gradient siatkowy: przekÄtna",
      meshGradientOval: "Gradient siatkowy: owal",
      meshGradientWaves: "Gradient siatkowy: fale",
      meshGradientSoftNoise: "Gradient siatkowy: miÄkki szum",
      photoGradient: "Gradient warstwowy",
      photoGradientRows: "Gradient warstwowy: rzÄdy",
      photoGradientColumns: "Gradient warstwowy: kolumny",
      photoGradientDiagonal: "Gradient warstwowy: przekÄtna",
      photoGradientWaves: "Gradient warstwowy: fale",
      photoGradientOval: "Gradient warstwowy: owal",
      photoGradientValueNoise: "Gradient warstwowy: miÄkki szum",
      photoGradientVoronoi: "Gradient warstwowy: komÃ³rki",
      photoGradientMeshGrid: "Gradient warstwowy: siatka",
    },
    showFlavorIcons: "PokaÅ¼ ikony dostawcy AI",
    showFlavorIconsDescription:
      "WyÅwietlaj ikony dostawcy AI na awatarach sesji",
    compactSessionView: "Kompaktowy widok sesji",
    compactSessionViewDescription:
      "Pokazuj aktywne sesje w bardziej zwartym ukÅadzie",
    compactSessionViewMinimal: "Minimalny widok kompaktowy",
    compactSessionViewMinimalDescription:
      "UÅ¼yj najwÄÅ¼szego ukÅadu wiersza sesji",
    text: "Tekst",
    textDescription: "Dostosuj rozmiar tekstu w aplikacji",
    textSize: "Rozmiar tekstu",
    textSizeDescription: "ZwiÄksz lub zmniejsz tekst",
    textSizeOptions: {
      xxsmall: "Bardzo bardzo maÅy",
      xsmall: "Bardzo maÅy",
      small: "MaÅy",
      default: "DomyÅlny",
      large: "DuÅ¼y",
      xlarge: "Bardzo duÅ¼y",
      xxlarge: "Bardzo bardzo duÅ¼y",
    },
    itemDensity: "GÄstoÅÄ elementÃ³w",
    itemDensityDescription: "Wybierz rozmiar wierszy list i ustawieÅ w caÅej aplikacji",
    itemDensityOptions: {
      comfortable: "DomyÅlna",
      comfortableDescription: "UÅ¼ywa standardowego rozmiaru i odstÄpÃ³w wierszy",
      cozy: "PoÅrednia",
      cozyDescription: "UÅ¼ywa nieco ciaÅniejszych wierszy bez przechodzenia do widoku kompaktowego",
      compact: "Kompaktowa",
      compactDescription: "WyÅwietla wiÄcej wierszy na ekranie przy mniejszych odstÄpach",
    },
  },

  settingsChannelBridges: {
    unsupported: "Mosty kanaÅÃ³w nie sÄ obsÅugiwane w tym Årodowisku.",
    enableInFeatures: "WÅÄcz mosty kanaÅÃ³w",
    enableInFeaturesSubtitle: "Mosty kanaÅÃ³w sÄ eksperymentalne i domyÅlnie wyÅÄczone.",
    description: "Mosty kanaÅÃ³w pozwalajÄ podÅÄczaÄ zewnÄtrzne czaty (Telegram) do sesji i przekazywaÄ wiadomoÅci do agenta.",
    telegramTitle: "Telegram",
    telegramFooter: "Skonfiguruj Telegram przez CLI, a nastÄpnie zarzÄdzaj powiÄzaniami w Telegramie za pomocÄ /sessions, /attach, /detach, /help.",
  },

  settingsFeatures: {
    // Features settings screen
    experiments: "Eksperymenty",
    experimentsDescription:
      "WÅÄcz eksperymentalne funkcje, ktÃ³re sÄ nadal w rozwoju. Te funkcje mogÄ byÄ niestabilne lub zmieniÄ siÄ bez ostrzeÅ¼enia.",
    experimentalFeatures: "Funkcje eksperymentalne",
    experimentalFeaturesEnabled: "Funkcje eksperymentalne wÅÄczone",
    experimentalFeaturesDisabled: "UÅ¼ywane tylko stabilne funkcje",
    experimentalOptions: "Opcje eksperymentalne",
      experimentalOptionsDescription:
        "Wybierz, ktÃ³re funkcje eksperymentalne sÄ wÅÄczone.",
    localTogglesTitle: "Funkcje",
    localTogglesFooter:
      "Lokalne przeÅÄczniki funkcji (niezaleÅ¼nie od wsparcia serwera).",
    featureDiagnostics: {
      title: "Diagnostyka funkcji",
      footer:
        "RozwiÄzane decyzje funkcji (polityka kompilacji, polityka lokalna, sondy demona/serwera i zakres).",
      decisionUnknown: "nieznane",
      decisionEnabled: "wÅÄczone",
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
      expAutomations: "Automatyzacje",
      expAutomationsSubtitle: "WÅÄcz interfejs automatyzacji i harmonogram",
      expExecutionRuns: "Wykonania",
      expExecutionRunsSubtitle:
        "WÅÄcz powierzchnie sterowania wykonaniami (sub-agenci / recenzje)",
      expAttachmentsUploads: "WysyÅanie zaÅÄcznikÃ³w",
      expAttachmentsUploadsSubtitle:
        "WÅÄcz przesyÅanie plikÃ³w/obrazÃ³w, aby agent mÃ³gÅ je czytaÄ z dysku",
      expUsageReporting: "Raport uÅ¼ycia",
      expUsageReportingSubtitle: "WÅÄcz ekrany uÅ¼ycia i raportowania tokenÃ³w",
    expScmOperations: "Operacje kontroli wersji",
    expScmOperationsSubtitle:
      "WÅÄcz eksperymentalne operacje zapisu kontroli wersji (stage/commit/push/pull)",
      expFilesReviewComments: "Komentarze przeglÄdu plikÃ³w",
      expFilesReviewCommentsSubtitle:
        "Dodawaj komentarze przeglÄdu na poziomie linii z widokÃ³w pliku i diff, a potem wyÅlij je jako ustrukturyzowanÄ wiadomoÅÄ",
      expFilesDiffSyntaxHighlighting: "PodÅwietlanie skÅadni w diff",
      expFilesDiffSyntaxHighlightingSubtitle:
        "WÅÄcz podÅwietlanie skÅadni w diff i widokach kodu (z limitami wydajnoÅci)",
      expFilesAdvancedSyntaxHighlighting: "Zaawansowane podÅwietlanie skÅadni",
      expFilesAdvancedSyntaxHighlightingSubtitle:
        "UÅ¼yj ciÄÅ¼szego, bardziej wiernego podÅwietlania skÅadni (tylko web, moÅ¼e byÄ wolniejsze)",
      expFilesEditor: "Wbudowany edytor plikÃ³w",
      expFilesEditorSubtitle:
        "WÅÄcz edycjÄ plikÃ³w bezpoÅrednio z przeglÄdarki plikÃ³w (Monaco w web/desktop, CodeMirror w native)",
      expMarkdownRichEditor: "Edytor Markdown z formatowaniem",
      expMarkdownRichEditorSubtitle:
        "WÅÄcz edytor Markdown z formatowaniem (WYSIWYG) w edytorze plikÃ³w, z awaryjnym trybem surowym w razie potrzeby",
      expEmbeddedTerminal: "Wbudowany terminal",
      expEmbeddedTerminalSubtitle:
        "OtwÃ³rz prawdziwy terminal w sesjach.",
      expSessionType: "WybÃ³r typu sesji",
      expSessionTypeSubtitle:
        "PokaÅ¼ wybÃ³r typu sesji (prosta vs worktree)",
      expZen: "Tryb Zen",
      expZenSubtitle: "WÅÄcz wpis nawigacji Zen",
      expVoiceAuthFlow: "PrzepÅyw uwierzytelniania gÅosu",
      expVoiceAuthFlowSubtitle:
        "UÅ¼yj uwierzytelnionego przepÅywu tokenu gÅosu (z paywallem)",
    voice: "GÅos",
    voiceSubtitle: "WÅÄcz funkcje gÅosowe",
      expVoiceAgent: "Agent gÅosowy",
      expVoiceAgentSubtitle:
        "WÅÄcz powierzchnie agenta gÅosowego oparte o daemon (wymaga wykonaÅ)",
      expConnectedServices: "PoÅÄczone usÅugi",
      expConnectedServicesSubtitle:
        "WÅÄcz ustawienia poÅÄczonych usÅug i powiÄzania sesji",
      expConnectedServicesQuotas: "Limity poÅÄczonych usÅug",
      expConnectedServicesQuotasSubtitle:
        "PokaÅ¼ odznaki limitÃ³w i wskaÅºniki uÅ¼ycia dla poÅÄczonych usÅug",
      expChannelBridges: "Mosty kanaÅÃ³w",
      expChannelBridgesSubtitle: "PoÅÄcz Telegram i inne kanaÅy czatu z sesjami Happier (eksperymentalne)",
      expMemorySearch: "Wyszukiwanie pamiÄci",
      expMemorySearchSubtitle:
        "WÅÄcz ekrany i ustawienia lokalnego wyszukiwania pamiÄci",
    expSessionsDirect: "Sesje bezpoÅrednie",
    expSessionsDirectSubtitle: "WyÅwietlaj i otwieraj na pasku bocznym bezpoÅrednie sesje dostawcy",
    expSessionsFolders: "Foldery sesji",
    expSessionsFoldersSubtitle: "PorzÄdkuj sesje Happier z paska bocznego w folderach obszaru roboczego",
    expPetsCompanion: "Zwierzaki",
    expPetsCompanionSubtitle: "WÅÄcz powierzchnie towarzysza Blink i lokalny wybÃ³r zwierzakÃ³w",
    expFriends: "Znajomi",
    expFriendsSubtitle:
      "WÅÄcz funkcje znajomych (karta Skrzynka odbiorcza i udostÄpnianie sesji)",
    webFeatures: "Funkcje webowe",
    webFeaturesDescription:
      "Funkcje dostÄpne tylko w wersji webowej aplikacji.",
    enterToSend: "Enter aby wysÅaÄ",
    enterToSendEnabled:
      "NaciÅnij Enter, aby wysÅaÄ (Shift+Enter dla nowej linii)",
    enterToSendDisabled: "Enter wstawia nowÄ liniÄ",
      historyScope: "Historia wiadomoÅci",
      historyScopePerSession: "Przewijaj historiÄ na sesjÄ",
      historyScopeGlobal: "Przewijaj historiÄ we wszystkich sesjach",
      historyScopeModalTitle: "Historia wiadomoÅci",
      historyScopeModalMessage:
        "Wybierz, czy StrzaÅka w gÃ³rÄ/StrzaÅka w dÃ³Å przewija tylko wiadomoÅci wysÅane w tej sesji, czy we wszystkich sesjach.",
      historyScopePerSessionOption: "Na sesjÄ",
      historyScopeGlobalOption: "Globalnie",
      commandPalette: "Paleta poleceÅ",
      commandPaletteEnabled: "UÅ¼yj skrÃ³tu, aby otworzyÄ",
      commandPaletteDisabled: "Szybki dostÄp do poleceÅ wyÅÄczony",
      hideInactiveSessions: "Ukryj nieaktywne sesje",
      hideInactiveSessionsSubtitle: "WyÅwietlaj tylko aktywne czaty na liÅcie",
      hiddenInactiveSessionsEmptyStateTitle: "Brak aktywnych sesji w tej chwili",
      hiddenInactiveSessionsEmptyStateSubtitle: "Nieaktywne sesje sÄ ukryte na tej liÅcie",
      hiddenInactiveSessionsSectionTitle: "Nieaktywne sesje",
      hiddenInactiveSessionsSectionSubtitle: "Ukryte na gÅÃ³wnej liÅcie, poniewaÅ¼ sÄ tam pokazywane tylko aktywne czaty",
    sessionListGroupGitWorktrees: "Grupuj drzewa robocze Git wedÅug repozytorium",
    sessionListGroupGitWorktreesSubtitle: "Zachowaj sesje z tego samego repozytorium razem. WyÅÄcz, aby grupowaÄ wedÅug katalogu.",
    sessionListActiveGrouping: "Grupowanie aktywnych sesji",
    sessionListActiveGroupingSubtitle:
      "Wybierz, jak aktywne sesje sÄ grupowane na pasku bocznym",
    sessionListInactiveGrouping: "Grupowanie nieaktywnych sesji",
    sessionListInactiveGroupingSubtitle:
      "Wybierz, jak nieaktywne sesje sÄ grupowane na pasku bocznym",
    sessionListGrouping: {
      projectTitle: "Projekt",
      projectSubtitle: "Grupuj sesje wedÅug maszyny i ÅcieÅ¼ki",
      dateTitle: "Data",
      dateSubtitle: "Grupuj sesje wedÅug daty ostatniej aktywnoÅci",
    },
    groupInactiveSessionsByProject: "Grupuj nieaktywne sesje wedÅug projektu",
    groupInactiveSessionsByProjectSubtitle:
      "PorzÄdkuj nieaktywne czaty wedÅug projektu",
      environmentBadge: "Odznaka Årodowiska",
      environmentBadgeSubtitle:
        "PokaÅ¼ maÅÄ odznakÄ obok tytuÅu Happier wskazujÄcÄ bieÅ¼Äce Årodowisko aplikacji",
    enhancedSessionWizard: "Ulepszony kreator sesji",
    enhancedSessionWizardEnabled: "Aktywny launcher z profilem",
    enhancedSessionWizardDisabled: "UÅ¼ywanie standardowego launchera sesji",
    profiles: "Profile AI",
    profilesEnabled: "WybÃ³r profili wÅÄczony",
    profilesDisabled: "WybÃ³r profili wyÅÄczony",
    pickerSearch: "Wyszukiwanie w selektorach",
    pickerSearchSubtitle:
      "PokaÅ¼ pole wyszukiwania w selektorach maszyn i ÅcieÅ¼ek",
    machinePickerSearch: "Wyszukiwanie maszyn",
    machinePickerSearchSubtitle: "PokaÅ¼ pole wyszukiwania w selektorach maszyn",
    pathPickerSearch: "Wyszukiwanie ÅcieÅ¼ek",
    pathPickerSearchSubtitle: "PokaÅ¼ pole wyszukiwania w selektorach ÅcieÅ¼ek",
  },

  errors: {
    quotaRefreshFailed: "Nie udaÅo siÄ odÅwieÅ¼yÄ uÅ¼ycia. SprÃ³buj ponownie.",
    quotaRefreshRetryAt: ({ time }: { time: string }) => `Nie udaÅo siÄ odÅwieÅ¼yÄ uÅ¼ycia. SprÃ³buj ponownie po ${time}.`,
    machineRpcDecryptionFailed: "Nie moÅ¼na odszyfrowaÄ danych tego komputera. Zaloguj siÄ przy uÅ¼yciu pasujÄcego klucza konta i sprÃ³buj ponownie.",
    machineRpcContextUnavailable: "PoÅÄczenie z tym komputerem jest niedostÄpne. OdÅwieÅ¼ komputery i sprÃ³buj ponownie.",
    networkError: "WystÄpiÅ bÅÄd sieci",
    serverError: "WystÄpiÅ bÅÄd serwera",
    unknownError: "WystÄpiÅ nieznany bÅÄd",
    connectionTimeout: "Przekroczono czas oczekiwania na poÅÄczenie",
    authenticationFailed: "Uwierzytelnienie nie powiodÅo siÄ",
    permissionDenied: "Brak uprawnieÅ",
    permissionDeniedReadOnlyMode: "Odrzucono w trybie Tylko odczyt (akcje zapisu sÄ odrzucane).",
    permissionCanceled: "Uprawnienie anulowane",
    permissionCanceledSessionInactive: "Sesja jest nieaktywna â nie moÅ¼na zatwierdziÄ tego Å¼Ädania uprawnieÅ.",
      fileNotFound: "Plik nie zostaÅ znaleziony",
      invalidFormat: "NieprawidÅowy format",
      operationFailed: "Operacja nie powiodÅa siÄ",
      signupDisabled: "Ten serwer ma wyÅÄczone zakÅadanie nowych kont. Zaloguj siÄ na istniejÄce konto lub poproÅ administratora serwera o wÅÄczenie rejestracji.",
      failedToForkSession: "Nie udaÅo siÄ utworzyÄ gaÅÄzi sesji",
      daemonUnavailableTitle: "Demon niedostÄpny",
      daemonUnavailableBody:
        "Happier nie moÅ¼e poÅÄczyÄ siÄ z demonem na tej maszynie. MoÅ¼e byÄ offline, w trakcie uruchamiania lub odÅÄczony od serwera.",
      tryAgain: "SprÃ³buj ponownie",
      contactSupport:
        "Skontaktuj siÄ z pomocÄ technicznÄ, jeÅli problem bÄdzie siÄ powtarzaÅ",
      sessionNotFound: "Sesja nie zostaÅa znaleziona",
      voiceSessionFailed: "Nie udaÅo siÄ uruchomiÄ sesji gÅosowej",
    voiceServiceUnavailable: "UsÅuga gÅosowa jest tymczasowo niedostÄpna",
    voiceSessionLimitStarted: ({ duration }: { duration: string }) =>
      `Limit sesji gÅosowej: okoÅo ${duration}.`,
    voiceSessionLimitExpiring: ({ duration }: { duration: string }) =>
      `Sesja gÅosowa zakoÅczy siÄ za okoÅo ${duration}.`,
    voiceSessionLimitExpired:
      "Sesja gÅosowa osiÄgnÄÅa bieÅ¼Äcy limit czasu i zostaÅa zakoÅczona.",
    voiceAlreadyStarting: "GÅos uruchamia siÄ juÅ¼ w innej sesji",
    oauthInitializationFailed: "Nie udaÅo siÄ zainicjowaÄ przepÅywu OAuth",
    tokenStorageFailed: "Nie udaÅo siÄ zapisaÄ tokenÃ³w uwierzytelniania",
    oauthStateMismatch:
      "Weryfikacja bezpieczeÅstwa nie powiodÅa siÄ. SprÃ³buj ponownie",
    providerAlreadyLinked: ({ provider }: { provider: string }) =>
      `${provider} jest juÅ¼ poÅÄczony z istniejÄcym kontem Happier. Aby zalogowaÄ siÄ na tym urzÄdzeniu, poÅÄcz je z urzÄdzenia, na ktÃ³rym jesteÅ juÅ¼ zalogowany.`,
    tokenExchangeFailed: "Nie udaÅo siÄ wymieniÄ kodu autoryzacji",
    oauthAuthorizationDenied: "Autoryzacja zostaÅa odrzucona",
    webViewLoadFailed: "Nie udaÅo siÄ zaÅadowaÄ strony uwierzytelniania",
    failedToLoadProfile: "Nie udaÅo siÄ zaÅadowaÄ profilu uÅ¼ytkownika",
    userNotFound: "UÅ¼ytkownik nie zostaÅ znaleziony",
    sessionDeleted: "Sesja nie jest dostÄpna",
    sessionDeletedDescription:
      "MogÅa zostaÄ usuniÄta lub moÅ¼esz nie mieÄ juÅ¼ do niej dostÄpu.",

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
    }) => `${field} musi byÄ miÄdzy ${min} a ${max}`,
    retryIn: ({ seconds }: { seconds: number }) =>
      `PonÃ³w prÃ³bÄ za ${seconds} ${plural({ count: seconds, one: "sekundÄ", few: "sekundy", many: "sekund" })}`,
    errorWithCode: ({
      message,
      code,
    }: {
      message: string;
      code: number | string;
    }) => `${message} (BÅÄd ${code})`,
    disconnectServiceFailed: ({ service }: { service: string }) =>
      `Nie udaÅo siÄ rozÅÄczyÄ ${service}`,
    connectServiceFailed: ({ service }: { service: string }) =>
      `Nie udaÅo siÄ poÅÄczyÄ z ${service}. SprÃ³buj ponownie.`,
    failedToLoadFriends: "Nie udaÅo siÄ zaÅadowaÄ listy przyjaciÃ³Å",
    failedToAcceptRequest:
      "Nie udaÅo siÄ zaakceptowaÄ zaproszenia do znajomych",
    failedToRejectRequest: "Nie udaÅo siÄ odrzuciÄ zaproszenia do znajomych",
    failedToRemoveFriend: "Nie udaÅo siÄ usunÄÄ przyjaciela",
    searchFailed: "Wyszukiwanie nie powiodÅo siÄ. SprÃ³buj ponownie.",
    failedToSendRequest: "Nie udaÅo siÄ wysÅaÄ zaproszenia do znajomych",
    failedToResumeSession: "Nie udaÅo siÄ wznowiÄ sesji",
    failedToSendMessage: "Nie udaÅo siÄ wysÅaÄ wiadomoÅci",
    failedToSwitchControl: "Nie udaÅo siÄ przeÅÄczyÄ trybu sterowania",
    cannotShareWithSelf: "Nie moÅ¼esz udostÄpniÄ sobie",
    canOnlyShareWithFriends: "MoÅ¼na udostÄpniaÄ tylko znajomym",
    shareNotFound: "UdostÄpnienie nie zostaÅo znalezione",
    publicShareNotFound:
      "Publiczne udostÄpnienie nie zostaÅo znalezione lub wygasÅo",
    consentRequired: "Wymagana zgoda na dostÄp",
    maxUsesReached: "OsiÄgniÄto maksymalnÄ liczbÄ uÅ¼yÄ",
    invalidShareLink: "NieprawidÅowy lub wygasÅy link do udostÄpnienia",
    missingPermissionId: "Brak identyfikatora proÅby o uprawnienie",
    codexResumeNotInstalledTitle:
      "Serwer wznawiania Codex nie jest zainstalowany na tej maszynie",
    codexResumeNotInstalledMessage:
      "Aby wznowiÄ rozmowÄ Codex, zainstaluj serwer wznawiania Codex na maszynie docelowej (SzczegÃ³Åy maszyny â Installables).",
    codexAcpNotInstalledTitle:
      "Codex ACP nie jest zainstalowane na tej maszynie",
    codexAcpNotInstalledMessage:
      "Aby uÅ¼yÄ eksperymentu Codex ACP, zainstaluj codex-acp na maszynie docelowej (SzczegÃ³Åy maszyny â Installables) lub wyÅÄcz eksperyment.",
  },

  deps: {
    installNotSupported:
      "Zaktualizuj Happier CLI, aby zainstalowaÄ tÄ zaleÅ¼noÅÄ.",
    installFailed: "Instalacja nie powiodÅa siÄ",
    installed: "Zainstalowano",
    installLog: ({ path }: { path: string }) => `Log instalacji: ${path}`,
    installable: {
        downloading: "Pobieranieâ¦ Dotknij, aby odÅwieÅ¼yÄ.",
        install: "Zainstaluj",
        update: "Aktualizuj",
        reinstall: "Zainstaluj ponownie",
        localEmbeddings: {
            title: "Årodowisko lokalnych osadzeÅ",
            description: "Instaluje tylko Årodowisko wykonawcze. Aby wyszukiwaÄ semantycznie offline, wczytaj teÅ¼ wybrany model lokalny, gdy masz poÅÄczenie z internetem.",
        },
        difftastic: {
            title: "Difftastic",
            description: "Zainstaluj Difftastic do porÃ³wnywania kodu na podstawie skÅadni przed przejÅciem w tryb offline.",
        },
      codexResume: {
        title: "Serwer wznawiania Codex",
      },
      codexAcp: {
        title: "Adapter Codex ACP",
      },
      agyAcpServer: {
          title: "Serwer Agy ACP",
      },
      githubCli: {
        title: "CLI GitHuba",
      },
    },
    ui: {
      notAvailable: "NiedostÄpne",
      notAvailableUpdateCli: "NiedostÄpne (zaktualizuj CLI)",
      errorRefresh: "BÅÄd (odÅwieÅ¼)",
      installed: "Zainstalowano",
      installedWithVersion: ({ version }: { version: string }) =>
        `Zainstalowano (v${version})`,
      installedUpdateAvailable: ({
        installedVersion,
        latestVersion,
      }: {
        installedVersion: string;
        latestVersion: string;
      }) =>
        `Zainstalowano (v${installedVersion}) â dostÄpna aktualizacja (v${latestVersion})`,
      notInstalled: "Nie zainstalowano",
      latest: "Najnowsza",
      latestSubtitle: ({ version, tag }: { version: string; tag: string }) =>
        `${version} (tag: ${tag})`,
      registryCheck: "Sprawdzenie rejestru",
      registryCheckFailed: ({ error }: { error: string }) =>
        `Niepowodzenie: ${error}`,
      installSource: "Å¹rÃ³dÅo instalacji",
      installSourceDefault: "(domyÅlne)",
      lastInstallLog: "Ostatni log instalacji",
      installLogTitle: "Log instalacji",
    },
  },

  newSession: {
    terminalHostUnavailableTitle: "Host terminala niedostÄpny",
    terminalHostUnavailableBody: ({ host }: { host: string }) => `Zainstaluj lub zaktualizuj ${host} i uruchom jego serwer ponownie na tej maszynie albo wybierz inny host terminala. Szkic zostaje zachowany.`,
    ...newSessionMcpTranslationExtension,
    ...acpCatalogTranslationExtension.newSession,
    // Used by new-session screen and launch flows
    title: "Rozpocznij nowÄ sesjÄ",
    selectAiProfileTitle: "Wybierz profil AI",
    selectAiProfileDescription:
      "Wybierz profil AI, aby zastosowaÄ zmienne Årodowiskowe i domyÅlne ustawienia do sesji.",
    changeProfile: "ZmieÅ profil",
    aiBackendSelectedByProfile:
      "Backend AI jest wybierany przez profil. Aby go zmieniÄ, wybierz inny profil.",
    selectAiBackendTitle: "Wybierz backend AI",
    aiBackendLimitedByProfileAndMachineClis:
      "Ograniczone przez wybrany profil i dostÄpne CLI na tej maszynie.",
    aiBackendSelectWhichAiRuns: "Wybierz, ktÃ³re AI uruchamia TwojÄ sesjÄ.",
    aiBackendNotCompatibleWithSelectedProfile: "Niezgodne z wybranym profilem.",
    aiBackendCliNotDetectedOnMachine: ({ cli }: { cli: string }) =>
      `Nie wykryto CLI ${cli} na tej maszynie.`,
    selectMachineTitle: "Wybierz maszynÄ",
    selectMachineDescription: "Wybierz, gdzie ta sesja dziaÅa.",
    selectPathTitle: "Wybierz ÅcieÅ¼kÄ",
    selectWorkingDirectoryTitle: "Wybierz katalog roboczy",
    selectWorkingDirectoryDescription:
      "Wybierz folder uÅ¼ywany dla poleceÅ i kontekstu.",
    selectPermissionModeTitle: "Wybierz tryb uprawnieÅ",
    selectPermissionModeDescription:
      "OkreÅl, jak ÅciÅle akcje wymagajÄ zatwierdzenia.",
    selectModelTitle: "Wybierz model AI",
    selectModelDescription: "Wybierz model uÅ¼ywany przez tÄ sesjÄ.",
	    checkout: {
	      selectTitle: "Wybierz punkt startowy",
	      noWorktree: "BieÅ¼Äcy folder",
          noWorktreeSubtitle: "UÅ¼yj juÅ¼ wybranego folderu bez ÅÄczenia go z checkoutem obszaru roboczego.",
          noWorktreeSectionTitle: "BieÅ¼Äcy folder",
	          existingWorktreesSectionTitle: "PoÅÄczone checkouty",
	          actionsSectionTitle: "Akcje",
		      newWorktree: "Nowy worktree",
		      newWorktreeSubtitle: "UtwÃ³rz i uÅ¼yj nowego worktree Git dla tej sesji.",
		      pendingWorktreeSubtitle: ({ branch, path }: { branch: string; path: string }) => `Z ${branch} Â· ${path}`,
              existingWorktree: "IstniejÄcy worktree",
              existingWorktreeSubtitle: "Wybierz istniejÄcy worktree Git dla tej sesji.",
              existingWorktreeEmptyTitle: "Brak istniejÄcych worktree",
              existingWorktreeEmptySubtitle: "Najpierw utwÃ³rz worktree Git lub wybierz Nowy worktree.",
	          newWorktreeDetailWorkspace: "UtwÃ³rz nowy poÅÄczony checkout w tym obszarze roboczym.",
	          newWorktreeDetailBranch: "Zacznij od bieÅ¼Äcego stanu repozytorium i wybierz nowÄ nazwÄ gaÅÄzi/worktree.",
          branchPickerTitle: "Rozpocznij od",
          branchPickerCurrentHead: "BieÅ¼Äca gaÅÄÅº",
          branchPickerCurrentHeadDescription: "Rozpocznij od gaÅÄzi aktualnie wybranej w tym repozytorium.",
          branchPickerEmpty: "Brak dostÄpnych gaÅÄzi dla tego repozytorium.",
          branchPickerSearchPlaceholder: "Szukaj gaÅÄziâ¦",
          branchPickerRefreshA11y: "OdÅwieÅ¼ gaÅÄzie",
          branchPickerLoadingA11y: "Wczytywanie gaÅÄzi",
          branchPickerRefreshingA11y: "OdÅwieÅ¼anie gaÅÄzi",
          primaryDetailDescription: "UÅ¼yj gÅÃ³wnego poÅÄczonego checkoutu tego obszaru roboczego na wybranej maszynie.",
          gitWorktreeDetailDescription: "UÅ¼yj istniejÄcego poÅÄczonego checkoutu Git worktree dla tej sesji.",
          existingBranchWorktreeDescription: "Ta gaÅÄÅº ma juÅ¼ worktree. MoÅ¼esz uÅ¼yÄ go bezpoÅrednio albo utworzyÄ z niej nowÄ gaÅÄÅº.",
          existingBranchDescription: "Ta gaÅÄÅº moÅ¼e byÄ uÅ¼yta bezpoÅrednio w nowym worktree albo moÅ¼esz utworzyÄ z niej nowÄ gaÅÄÅº.",
          createNewBranchFromBranchHint: "UÅ¼yj opcji Zastosuj, aby utworzyÄ z tej gaÅÄzi nowÄ gaÅÄÅº i worktree.",
          useExistingBranchAction: "UÅ¼yj istniejÄcej gaÅÄzi",
          useExistingWorktreeAction: "UÅ¼yj istniejÄcego worktree",
          detailBranch: ({ branch }: { branch: string }) => `GaÅÄÅº: ${branch}`,
          detailPath: ({ path }: { path: string }) => `ÅcieÅ¼ka: ${path}`,
          detailLinkedWorkspace: "PoÅÄczone z bieÅ¼Äcym obszarem roboczym.",
	    },
	    selectSessionTypeTitle: "Wybierz typ sesji",
	    selectSessionTypeDescription:
	      "Wybierz sesjÄ prostÄ albo sesjÄ powiÄzanÄ z worktree Git.",
	    searchPathsPlaceholder: "Szukaj ÅcieÅ¼ek...",
	    noMachinesFound:
	      "Nie znaleziono maszyn. Najpierw uruchom sesjÄ Happier na swoim komputerze.",
	    allMachinesOffline: "Wszystkie maszyny sÄ poza sieciÄ",
	    machineOfflineInlineTitle: "Maszyna jest offline",
	    machineOfflineInlineBody:
	      "Uruchom demona na tej maszynie lub wybierz innÄ maszynÄ przed utworzeniem sesji.",
	    machineOfflineCannotStartStatus: "offline (nie moÅ¼na rozpoczÄÄ sesji)",
        automationChip: {
            default: 'Automatyzuj',
            interval: ({ minutes }: { minutes: number }) => `Co ${minutes} min`,
            cron: 'Harmonogram cron',
        },
	    machineDetails: "Zobacz szczegÃ³Åy maszyny â",
	    directoryDoesNotExist: "Katalog nie zostaÅ znaleziony",
	    createDirectoryConfirm: ({ directory }: { directory: string }) =>
	      `Katalog ${directory} nie istnieje. Czy chcesz go utworzyÄ?`,
	    sessionStarted: "Sesja rozpoczÄta",
    sessionStartedMessage: "Sesja zostaÅa pomyÅlnie rozpoczÄta.",
    sessionSpawningFailed:
      "Tworzenie sesji nie powiodÅo siÄ - nie zwrÃ³cono ID sesji.",
    failedToStart:
      "Nie udaÅo siÄ uruchomiÄ sesji. Upewnij siÄ, Å¼e daemon dziaÅa na docelowej maszynie.",
    sessionTimeout:
      "Przekroczono czas uruchamiania sesji. Maszyna moÅ¼e dziaÅaÄ wolno lub daemon moÅ¼e nie odpowiadaÄ.",
    notConnectedToServer:
      "Brak poÅÄczenia z serwerem. SprawdÅº poÅÄczenie internetowe.",
    daemonRpcUnavailableTitle: "Demon niedostÄpny",
    daemonRpcUnavailableBody:
      "Happier nie moÅ¼e poÅÄczyÄ siÄ z demonem na tej maszynie. MoÅ¼e byÄ offline, w trakcie uruchamiania lub odÅÄczony od serwera.",
    launchStillPendingTitle: "Uruchamianie nadal trwa",
    createdWithSetupIssueTitle: "Sesja utworzona",
    createdWithSetupIssueBody: "Sesja zostaÅa utworzona, ale konfiguracja poczÄtkowa nie zostaÅa ukoÅczona. MoÅ¼esz sprÃ³bowaÄ ponownie na tym ekranie bez tworzenia kolejnej sesji.",
    launchStillPendingBody:
      "Happier nie potwierdziÅ jeszcze nowej sesji. Å»Ädanie uruchomienia jest nadal zapisane. SprÃ³buj ponownie, aby kontynuowaÄ to samo uruchomienie bez tworzenia duplikatu sesji.",
    connectedServiceSwitchUnavailable: {
      title: "PrzeÅÄczenie niedostÄpne",
      body: ({ reason, agentId }: { reason: string; agentId: string }) =>
        `Tej sesji nie moÅ¼na kontynuowaÄ na nowym koncie, poniewaÅ¼ nie udaÅo siÄ przenieÅÄ poprzedniej rozmowy ${agentId} (${reason}).\n\nMoÅ¼esz zamiast tego zaczÄÄ od nowa na nowym koncie â rozpocznie to nowÄ rozmowÄ bez poprzedniej historii.`,
      startFreshAction: "Zacznij od nowa na nowym koncie",
    },
    startingSession: "Rozpoczynanie sesji...",
    startNewSessionInFolder: "Nowa sesja tutaj",
    noMachineSelected: "ProszÄ wybraÄ maszynÄ do rozpoczÄcia sesji",
    noPathSelected: "ProszÄ wybraÄ katalog do rozpoczÄcia sesji",
    machinePicker: {
      searchPlaceholder: "Szukaj maszyn...",
      recentTitle: "Ostatnie",
      favoritesTitle: "Ulubione",
      allTitle: "Wszystkie",
      emptyMessage: "Brak dostÄpnych maszyn",
    },
    pathPicker: {
      enterPathTitle: "Wpisz ÅcieÅ¼kÄ",
      enterPathPlaceholder: "Wpisz ÅcieÅ¼kÄ...",
      customPathTitle: "Niestandardowa ÅcieÅ¼ka",
      truncatedDirectoryInfo: ({ count }: { count: number }) => `Pokazano pierwsze ${count} elementy`,
      recentTitle: "Ostatnie",
      favoritesTitle: "Ulubione",
      suggestedTitle: "Sugerowane",
      allTitle: "Wszystkie",
      emptyRecent: "Brak ostatnich ÅcieÅ¼ek",
      emptyFavorites: "Brak ulubionych ÅcieÅ¼ek",
      emptySuggested: "Brak sugerowanych ÅcieÅ¼ek",
      emptyAll: "Brak ÅcieÅ¼ek",
      inThisFolderTitle: "W tym folderze",
      openInTreeBrowserLabel: "OtwÃ³rz w przeglÄdarce drzewa",
      openFolderLabel: "PokaÅ¼ zawartoÅÄ folderu",
      emptyInThisFolder: "Brak dopasowaÅ w tym folderze",
      favoriteAdd: "Dodaj do ulubionych",
      favoriteRemove: "UsuÅ z ulubionych",
      hints: {
        navigate: "nawiguj",
        commit: "zatwierdÅº ÅcieÅ¼kÄ",
        autocomplete: "autouzupeÅnianie",
        walkUp: "poziom wyÅ¼ej",
      },
    },
    sessionType: {
      title: "Typ sesji",
      simple: "Prosta",
      worktree: "Drzewo robocze",
      comingSoon: "WkrÃ³tce dostÄpne",
    },
    profileAvailability: {
      requiresAgent: ({ agent }: { agent: string }) => `Wymaga ${agent}`,
      cliNotDetected: ({ cli }: { cli: string }) => `Nie wykryto CLI ${cli}`,
    },
    profileSelection: {
      workspaceDefault: "DomyÅlne dla workspace",
    },
    cliBanners: {
      cliNotDetectedTitle: ({ cli }: { cli: string }) =>
        `Nie wykryto CLI ${cli}`,
      dontShowFor: "Nie pokazuj tego komunikatu dla",
      thisMachine: "tej maszyny",
      anyMachine: "dowolnej maszyny",
      installCommand: ({ command }: { command: string }) =>
        `Zainstaluj: ${command} â¢`,
      installCliIfAvailable: ({ cli }: { cli: string }) =>
        `Zainstaluj CLI ${cli}, jeÅli jest dostÄpne â¢`,
      viewInstallationGuide: "Zobacz instrukcjÄ instalacji â",
      viewGeminiDocs: "Zobacz dokumentacjÄ Gemini â",
    },
    worktree: {
      creating: ({ name }: { name: string }) =>
        `Tworzenie worktree '${name}'...`,
      notGitRepo: "Worktree wymaga repozytorium git",
      failed: ({ error }: { error: string }) =>
        `Nie udaÅo siÄ utworzyÄ worktree: ${error}`,
      success: "Worktree zostaÅ utworzony pomyÅlnie",
      createTitle: "Nowy worktree z gaÅÄzi",
      backToRoot: "Worktrees",
      searchPlaceholder: "Szukaj worktrees",
      searchBranchPlaceholder: "Szukaj gaÅÄzi",
      sections: {
        localBranches: "GAÅÄZIE LOKALNE",
        remoteBranches: "GAÅÄZIE ZDALNE",
      },
      statusPill: {
        clean: "czysty",
        idle: "nieaktywny",
        // FR4-10: StatusPill renders the count separately; suffix-only.
        changesSuffix: ({ count }: { count: number }) =>
          plural({ count, one: "zmiana", few: "zmiany", many: "zmian" }),
      },
      branchRow: {
        reuseLabel: "Ma worktree",
        reuseSubtitle: ({ path }: { path: string }) => path,
      },
      nameStep: {
        title: "Nazwij swÃ³j worktree",
        backLabel: "GaÅÄzie",
        placeholder: "Nazwij ten worktree",
        emptyHint: "To bÄdzie nazwa nowej gaÅÄzi i worktree.",
        suggestedSectionTitle: "Sugerowane",
        suggestedSubtitle: "UÅ¼yj wygenerowanej nazwy",
        useSuggested: ({ name }: { name: string }) => `UÅ¼yj sugerowanej nazwy: ${name}`,
        createNamed: ({ name }: { name: string }) => `UtwÃ³rz worktree: ${name}`,
        customHint: "Albo wpisz nazwÄ powyÅ¼ej, aby utworzyÄ wÅasny worktree",
        hints: {
          create: "utwÃ³rz",
          back: "wstecz",
        },
      },
      reuseOrCreate: {
        title: "GaÅÄÅº ma juÅ¼ worktree",
        useExisting: "UÅ¼yj istniejÄcego worktree",
        createNew: "UtwÃ³rz nowy worktree z tej gaÅÄzi",
        createNewSubtitle: "OdgaÅÄÅº do nowego nazwanego worktree",
      },
      hints: {
        navigate: "nawiguj",
        select: "wybierz",
        back: "wstecz",
      },
    },
    resume: {
      title: "WznÃ³w sesjÄ",
      optional: "WznÃ³w: Opcjonalnie",
      chipOptional: ({ agent }: { agent: string }) => `WznÃ³w sesjÄ ${agent}`,
      pickerTitle: "WznÃ³w sesjÄ",
      subtitle: ({ agent }: { agent: string }) =>
        `Wklej ID sesji ${agent}, aby wznowiÄ`,
      placeholder: ({ agent }: { agent: string }) => `Wklej ID sesji ${agent}â¦`,
      browse: "PrzeglÄdaj sesje",
      paste: "Wklej",
      save: "Zapisz",
      clearAndRemove: "WyczyÅÄ",
      helpText: "ID sesji znajdziesz na ekranie informacji o sesji.",
      cannotApplyBody:
        "Nie moÅ¼na teraz zastosowaÄ tego ID wznowienia. Happier uruchomi zamiast tego nowÄ sesjÄ.",
    },
    codexResumeBanner: {
      title: "Serwer wznawiania Codex",
      updateAvailable: "DostÄpna aktualizacja",
      systemCodexVersion: ({ version }: { version: string }) =>
        `Systemowy Codex: ${version}`,
      resumeServerVersion: ({ version }: { version: string }) =>
        `Serwer Codex resume: ${version}`,
      notInstalled: "nie zainstalowano",
      latestVersion: ({ version }: { version: string }) =>
        `(najnowsza ${version})`,
      registryCheckFailed: ({ error }: { error: string }) =>
        `Sprawdzenie rejestru nie powiodÅo siÄ: ${error}`,
      install: "Zainstaluj",
      update: "Zaktualizuj",
      reinstall: "Zainstaluj ponownie",
    },
    codexResumeInstallModal: {
      installTitle: "ZainstalowaÄ serwer wznawiania Codex?",
      updateTitle: "ZaktualizowaÄ serwer wznawiania Codex?",
      reinstallTitle: "ZainstalowaÄ ponownie serwer wznawiania Codex?",
      description:
        "To instaluje eksperymentalny wrapper serwera MCP Codex uÅ¼ywany wyÅÄcznie do operacji wznawiania.",
    },
    codexAcpBanner: {
      title: "Codex ACP",
      install: "Zainstaluj",
      update: "Zaktualizuj",
      reinstall: "Zainstaluj ponownie",
    },
    codexAcpInstallModal: {
      installTitle: "ZainstalowaÄ Codex ACP?",
      updateTitle: "ZaktualizowaÄ Codex ACP?",
      reinstallTitle: "ZainstalowaÄ ponownie Codex ACP?",
      description:
        "To instaluje eksperymentalny adapter ACP dla Codex, ktÃ³ry obsÅuguje Åadowanie/wznawianie wÄtkÃ³w.",
    },
    agyAcpBanner: {
        title: "Serwer Agy ACP",
        install: "Zainstaluj",
        update: "Zaktualizuj",
        reinstall: "Zainstaluj ponownie",
    },
    agyAcpInstallModal: {
        installTitle: "ZainstalowaÄ serwer Agy ACP?",
        updateTitle: "ZaktualizowaÄ serwer Agy ACP?",
        reinstallTitle: "ZainstalowaÄ ponownie serwer Agy ACP?",
        description: "To instaluje oficjalny przypiÄty serwer Agy ACP uÅ¼ywany w sesjach Agy. Interaktywne CLI agy instalujesz osobno.",
    },
        githubCliBanner: {
            title: 'GitHub CLI',
            install: 'Zainstaluj',
            update: 'Zaktualizuj',
            reinstall: 'Zainstaluj ponownie',
        },
    githubCliInstallModal: {
      installTitle: "ZainstalowaÄ GitHub CLI?",
      updateTitle: "ZaktualizowaÄ GitHub CLI?",
      reinstallTitle: "ZainstalowaÄ ponownie GitHub CLI?",
      description:
        "Instaluje GitHub CLI, aby Happier mÃ³gÅ uÅ¼ywaÄ lokalnego uwierzytelnienia GitHub w przepÅywach pull request.",
    },
  },

  sessionHistory: {
    // Used by session history screen
    title: "Historia sesji",
    empty: "Nie znaleziono sesji",
    today: "Dzisiaj",
    yesterday: "Wczoraj",
    daysAgo: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "dzieÅ", few: "dni", many: "dni" })} temu`,
    viewAll: "Zobacz wszystkie sesje",
  },

  sessionHandoff: sessionHandoffTranslationExtensions.pl,

  session: {
    inputPlaceholder: "Wpisz wiadomoÅÄ...",
    transcriptNavigation: {
      title: "Nawiguj",
      modeAll: "Wszystkie",
      modePinned: "PrzypiÄte",
      entryCount: ({ count }: { count: number }) => `${count} ${count === 1 ? "pozycja" : "pozycji"}`,
      pinnedCount: ({ count }: { count: number }) => `${count} przypiÄte`,
      emptyPinnedTitle: "Brak przypiÄtych wiadomoÅci",
      emptyPinnedBody: "Przypnij wiadomoÅci, aby zachowaÄ tutaj waÅ¼ne tury.",
      emptyAllTitle: "Brak pozycji nawigacji",
      emptyAllBody: "Tury uÅ¼ytkownika i przypiÄte wiadomoÅci pojawiÄ siÄ tutaj.",
      entryA11y: ({ label }: { label: string }) => `PrzejdÅº do ${label}`,
      entryPinnedA11y: ({ label }: { label: string }) => `PrzejdÅº do przypiÄtej wiadomoÅci: ${label}`,
      fallbackPinnedAssistant: "PrzypiÄta wiadomoÅÄ asystenta",
      fallbackPinnedTool: "PrzypiÄta wiadomoÅÄ narzÄdzia",
      fallbackPinnedMessage: "PrzypiÄta wiadomoÅÄ",
      pinMessageA11y: "Przypnij wiadomoÅÄ",
      unpinMessageA11y: "Odepnij wiadomoÅÄ",
      pinToolCallA11y: "Przypnij wywoÅanie narzÄdzia",
      unpinToolCallA11y: "Odepnij wywoÅanie narzÄdzia",
      jumpFailed: "Nie udaÅo siÄ przejÅÄ do tej wiadomoÅci.",
      emptyPinnedHint: "NajedÅº kursorem na wiadomoÅÄ i wybierz ikonÄ pinezki, aby jÄ przypiÄÄ.",
      emptyPinnedPrivacy: "PrzypiÄte wiadomoÅci sÄ zapisywane tylko na tym urzÄdzeniu.",
      awaitingReply: "Czekam na odpowiedÅº",
      replyNotLoaded: "OdpowiedÅº jeszcze niewczytana",
      loadingBody: "Tworzenie osi czasu tej sesji",
      railScrollUpA11y: "PrzewiÅ nawigacjÄ w gÃ³rÄ",
      railScrollDownA11y: "PrzewiÅ nawigacjÄ w dÃ³Å",
    },
    usageLimitRecovery: {
        overloadTitle: "Model przeciÄÅ¼ony",
        overloadWaiting: "Oczekiwanie na ponowienie.",
        overloadDispatching: "Ponawianie teraz.",
        overloadAwaiting: "Oczekiwanie na odpowiedÅº modelu.",
        overloadStopped: "Automatyczne prÃ³by zatrzymane. MoÅ¼esz ponowiÄ.",
        overloadExhausted: "Automatyczne prÃ³by wyczerpane. MoÅ¼esz ponowiÄ.",
        overloadOffline: "PoÅÄcz siÄ ponownie z maszynÄ sesji, aby sprawdziÄ stan prÃ³b.",
        stopRetrying: "Zatrzymaj prÃ³by",
        overloadCountdown: ({ seconds, attempt }: { seconds: number; attempt: number }) => `Model przeciÄÅ¼ony â ponowienie za ${seconds} s Â· prÃ³ba ${attempt}`,
        overloadAttempt: ({ attempt }: { attempt: number }) => `PrÃ³ba ${attempt}`,
      title: "OsiÄgniÄto limit uÅ¼ycia",
      readyTitle: "Limit uÅ¼ycia zostaÅ zresetowany",
      resetBody: ({ time, duration }: { time: string; duration?: string }) =>
        `Ten dostawca prosi sesjÄ o czekanie do ${time}${duration ? ` (${duration})` : ''} przed kontynuacjÄ.`,
      genericBody: "Ten dostawca prosi sesjÄ o czekanie przed kontynuacjÄ.",
      stoppedBody: "Automatyczne odzyskiwanie zostaÅo zatrzymane i nie ponowi siÄ samo. SprÃ³buj ponownie poniÅ¼ej.",
      resetCreditBody: ({ count }: { count: number }) =>
        `${count} ${count === 1 ? "reset uÅ¼ycia jest dostÄpny" : "resety uÅ¼ycia sÄ dostÄpne"}.`,
      resetCreditExpiresBody: ({ count, time }: { count: number; time: string }) =>
        `${count} ${count === 1 ? "reset uÅ¼ycia jest dostÄpny" : "resety uÅ¼ycia sÄ dostÄpne"}; nastÄpny wygasa ${time}.`,
      readyBody: "MoÅ¼esz teraz wznowiÄ tÄ sesjÄ.",
      enableAction: "WznÃ³w po zresetowaniu limitu",
      cancelAction: "PrzestaÅ czekaÄ",
      checkNowAction: "SprawdÅº limit teraz",
      consumeResetCreditAction: "Zastosuj reset",
      resumeNowAction: "WznÃ³w teraz",
      switchFallbackNowAction: "PrzeÅÄcz na zapasowe teraz",
      switchAccountNowAction: "PrzeÅÄcz konto teraz",
      retryTemporaryThrottleAction: "SprÃ³buj ponownie teraz",
      rememberAction: "Zawsze czekaj i wznawiaj",
      forgetAction: "Pytaj za kaÅ¼dym razem",
      hideBannerAction: "Ukryj baner limitu uÅ¼ycia",
      showBannerAction: "PokaÅ¼ baner limitu uÅ¼ycia",
      statusLimitReached: "Limit osiÄgniÄty",
      statusTemporaryThrottle: "Tymczasowo ograniczone",
      statusReady: "Gotowe do wznowienia",
      statusWaiting: "Oczekiwanie na reset limitu",
      statusWaitingUntil: ({ time }: { time: string }) => `Oczekiwanie do ${time}`,
      statusWaitingResetUntil: ({ time }: { time: string }) => `Oczekiwanie na reset limitu (reset o ${time})`,
      statusAccountRotationPending: "Oczekuje rotacja konta",
      statusChecking: "Sprawdzanie limitu",
      statusPaused: "Oczekiwanie wstrzymane",
      statusExhausted: "Grupa wyczerpana",
    },
    workState: {
      commandDescription: "Ustaw lub sprawdÅº cel sesji",
      unsupportedTitle: "Cel niedostÄpny",
      unsupportedMessage:
        "Ten backend nie obsÅuguje jeszcze edytowalnych celÃ³w sesji.",
      notReadyTitle: "Elementy sterujÄce celem nie sÄ jeszcze gotowe",
      notReadyMessage:
        "Ta sesja wciÄÅ¼ siÄ uruchamia. SprÃ³buj ustawiÄ cel ponownie za chwilÄ.",
      noCurrentGoalTitle: "Brak celu do zaktualizowania",
      noCurrentGoalMessage:
        "Ustaw cel, zanim go wstrzymasz lub wznowisz.",
      dirtyCloseTitle: "OdrzuciÄ zmiany celu?",
      dirtyCloseBody: "Niezapisane zmiany celu zostanÄ utracone.",
      emptyPlaceholder: "Jeszcze nic tu nie ma",
      badge: {
        goal: ({ title }: { title: string }) => `Cel: ${title}`,
        goalPaused: "Cel wstrzymany",
        goalBlocked: "Cel zablokowany",
        goalBudgetLimited: "Cel ograniczony budÅ¼etem",
        goalComplete: "Cel ukoÅczony",
        item: ({ title }: { title: string }) => title,
      },
      group: {
        active: "Aktywne",
        pending: "OczekujÄce",
        blockedPaused: "Zablokowane lub wstrzymane",
        done: "UkoÅczone lub anulowane",
      },
    activity: {
        sectionTitle: "Trwa teraz",
        openFullRoster: "OtwÃ³rz wszystkich agentÃ³w",
    },
    workflow: {
        join: ({ left, right }: { left: string; right: string }) => `${left} Â· ${right}`,
    },
      goal: {
        title: "Cel",
        placeholder: "Na czym ta sesja powinna siÄ skupiÄ?",
        set: "Ustaw cel",
        setTitle: "Ustaw cel",
        setSubtitle: "Nadaj sesji cel, aby agent trzymaÅ siÄ tematu.",
        addBudget: "+ Dodaj limit budÅ¼etu (opcjonalnie)",
        removeBudget: "UsuÅ budÅ¼et",
        noUsageYet: "Brak zuÅ¼ycia",
        tokensSuffix: ({ count }: { count: string }) => `${count} tokenÃ³w`,
        pause: "Wstrzymaj",
        resume: "WznÃ³w",
        clear: "WyczyÅÄ",
        clearTitle: "WyczyÅciÄ cel?",
        clearBody: "Usuwa edytowalny cel z tej sesji.",
        statusActive: "Aktywne",
        statusPaused: "Wstrzymane",
        statusComplete: "UkoÅczone",
        statusBudgetLimited: "Ograniczone budÅ¼etem",
        budgetReachedBody: "Ten cel osiÄgnÄÅ budÅ¼et tokenÃ³w. UsuÅ budÅ¼et, aby kontynuowaÄ.",
        removeBudgetAndResume: "UsuÅ budÅ¼et i kontynuuj",
        statusInterrupted: "Przerwano",
        tokenBudget: "BudÅ¼et tokenÃ³w",
        budgetProgress: ({ used, budget }: { used: string; budget: string }) => `${used} / ${budget}`,
        budgetCaption: ({ budget }: { budget: string }) => `z budÅ¼etu ${budget}`,
        budgetPlaceholder: "Limit tokenÃ³w",
        invalidBudget: "Wpisz dodatni budÅ¼et tokenÃ³w.",
        pending: "Ustawianie celuâ¦",
        stillWaiting: "WciÄÅ¼ czekam na potwierdzenieâ¦",
        accessibilityCurrent: ({ objective }: { objective: string }) => `BieÅ¼Äcy cel: ${objective}`,
        errorUnsupportedResponse: "NieobsÅugiwana odpowiedÅº z RPC sesji",
        errorUnknown: "Nieznany bÅÄd",
        errorCannotResume: "Nie moÅ¼na wznowiÄ sesji, aby zaktualizowaÄ natywny cel",
      },
    },
    rightPanel: {
      tabs: {
        git: "Git",
      },
    },
    toolCalls: "WywoÅania narzÄdzi",
    toolCallsCollapsedPreviewMore: ({ count }: { count: number }) => `+${count} wiÄcejâ¦`,
    agentContinuation: {
      currentAgentAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Prowadzi tÄ sesjÄ.`,
      currentAgentLastUsedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Ostatnio uÅ¼ywany przez tÄ sesjÄ.`,
      currentAgentLastReportedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Ostatnio zgÅoszony dla tej sesji.`,
      armedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Wybrany do nastÄpnej wiadomoÅci.`,
      detailTitle: ({ agent }: { agent: string }) => `Kontynuuj z ${agent}`,
      sendLabel: ({ agent }: { agent: string }) => `Kontynuuj z ${agent}`,
      detailDescription: 'Ostatnia czÄÅÄ rozmowy zostaje zachowana jako tekst; obrazy i pliki nie. Nic nie zostanie wysÅane do nastÄpnej wiadomoÅci.',
      detailDescriptionEmpty: 'Nie ma jeszcze rozmowy do zachowania. Nic nie zostanie wysÅane do nastÄpnej wiadomoÅci.',
      announcement: ({ agent }: { agent: string }) => `Wybrano ${agent} do nastÄpnej wiadomoÅci. Nic nie zostaÅo wysÅane.`,
      dividerTitle: ({ from: from_, to }: { from: string; to: string }) => `Ta sesja zostaÅa przejÄta z ${from_} na ${to}`,
      handedOver: {
          open: "PokaÅ¼ kontekst przekazany w tym miejscu",
          title: "Przekazany kontekst",
          reconstructed: "Odtworzone teraz z transkrypcji tej sesji, a nie zapisane w tamtym momencie â moÅ¼e wiÄc rÃ³Å¼niÄ siÄ od tego, co zostaÅo wysÅane. Tego, co ÅledziÅ poprzedni Agent, ani jego wÅasnego dziennika nie da siÄ odtworzyÄ, wiÄc zostaÅy pominiÄte.",
          loading: "Odtwarzanieâ¦",
          empty: "Nic nie zostaÅo przekazane. Nie byÅo wczeÅniejszej rozmowy do odtworzenia.",
          unavailableOperation: "Zaktualizuj lub poÅÄcz ponownie CLI na tej maszynie, aby to odtworzyÄ.",
          notRebuildable: "Kontekst zostaÅ tutaj przekazany, ale transkrypcja tej sesji juÅ¼ go nie zawiera, wiÄc nie da siÄ go odtworzyÄ.",
          unavailableSource: "Happier nie mÃ³gÅ odczytaÄ transkrypcji tej sesji, wiÄc nie da siÄ tego odtworzyÄ.",
          unreachable: "Happier nie mÃ³gÅ poÅÄczyÄ siÄ z maszynÄ hostujÄcÄ tÄ sesjÄ.",
          retryAction: "SprÃ³buj ponownie",
          jumpAction: "PrzejdÅº do ostatniej uwzglÄdnionej wiadomoÅci",
      },
      checking: "Sprawdzanie dostÄpnoÅciâ¦",
      unavailable: {
        unsupportedSession: ({ agent }: { agent: string }) => `Tej sesji nie moÅ¼na kontynuowaÄ z ${agent}.`,
        updateCli: "Zaktualizuj CLI na tej maszynie, aby zmieniÄ agenta.",
        updateOrReconnect: "Zaktualizuj lub poÅÄcz ponownie CLI, aby zmieniÄ agenta.",
        targetNotProven: ({ agent }: { agent: string }) => `Zmiana na ${agent} nie jest jeszcze obsÅugiwana.`,
        targetUnavailable: ({ agent }: { agent: string }) => `${agent} nie jest dostÄpny na tej maszynie.`,
      },
      transition: {
        rejected: {
          unsupportedOperation: 'Ta sesja nie obsÅuguje zmiany agenta. Nic nie zostaÅo wysÅane.',
          forbidden: 'Nie masz uprawnieÅ, aby zmieniÄ agenta tej sesji. Nic nie zostaÅo wysÅane.',
          sameTarget: ({ agent }: { agent: string }) => `Ta sesja juÅ¼ dziaÅa na ${agent}. Nic nie zostaÅo wysÅane.`,
          staleSelection: 'Sesja zmieniÅa siÄ w trakcie wyboru. Nic nie zostaÅo wysÅane â sprÃ³buj ponownie.',
          targetUnavailable: ({ agent }: { agent: string }) => `${agent} nie jest dostÄpny na tym komputerze. Nic nie zostaÅo wysÅane.`,
          sourceNotIdle: ({ agent }: { agent: string }) => `${agent} nadal pracuje. Nic nie zostaÅo wysÅane â sprÃ³buj ponownie po zakoÅczeniu.`,
          sourceStopFailed: ({ agent }: { agent: string }) => `Nie udaÅo siÄ zatrzymaÄ ${agent}, wiÄc nic siÄ nie zmieniÅo. Nic nie zostaÅo wysÅane.`,
        },
        conflictingDestination: ({ agent }: { agent: string }) => `Nic nie zostaÅo wysÅane. Ta wiadomoÅÄ ma juÅ¼ inny cel, wiÄc nie moÅ¼e jednoczeÅnie przeÅÄczyÄ tej sesji na ${agent}. UsuÅ jedno z dwÃ³ch i wyÅlij ponownie.`,
        sourceStopped: ({ source, agent }: { source: string; agent: string }) => `${source} zostaÅ zatrzymany, ale przeÅÄczenie na ${agent} nie zostaÅo ukoÅczone. Twoja wiadomoÅÄ nie zostaÅa wysÅana.`,
        switched: ({ agent }: { agent: string }) => `Ta sesja to teraz ${agent}, ale Twoja wiadomoÅÄ nie zostaÅa wysÅana. WyÅlij jÄ ponownie.`,
        /** Compact status for the collapsed composer banner badge. */
        badgeLabel: 'Zmiana Agenta',
        /** Delegates to the Sessionâs existing resume owner; never a second start path. */
        resumeAction: 'WznÃ³w sesjÄ',
        unknown: 'Happier nie mÃ³gÅ potwierdziÄ, co siÄ staÅo. SprawdÅº tÄ sesjÄ przed ponownym wysÅaniem.',
      },
    },
    sourceContext: {
        chipLabel: ({ session }: { session: string }) => `Z ${session}`,
        unknownSession: "innej sesji",
        detailTitle: "Kontynuacja innej sesji",
        detailBodyLatest: ({ session }: { session: string }) => `Rozmowa z ${session} zostanie przeniesiona jako kontekst tej nowej sesji.`,
        detailBodyAtMessage: ({ session }: { session: string }) => `Rozmowa z ${session}, aÅ¼ do wybranej wiadomoÅci, zostanie przeniesiona jako kontekst tej nowej sesji.`,
        carriedOver: "Rozmowa zostanie przeniesiona",
        removeAction: "UsuÅ",
        removeA11y: "UsuÅ rozmowÄ ÅºrÃ³dÅowÄ",
        keepAction: "Zostaw",
        serverMismatch: "Ta rozmowa znajduje siÄ na innym serwerze Happier. WrÃ³Ä do niego albo usuÅ rozmowÄ ÅºrÃ³dÅowÄ, aby zaczÄÄ od nowa.",
    },
    forking: {
      dividerTitle: "RozgaÅÄziono z wczeÅniejszego kontekstu",
      dividerTitleWithParent: ({ parent }: { parent: string }) => `RozgaÅÄziono z ${parent}`,
      dividerSubtitle: "Starszy kontekst (tylko do odczytu)",
      openParent: "OtwÃ³rz",
      openParentA11y: "OtwÃ³rz sesjÄ nadrzÄdnÄ",
      forkFromMessageA11y: "UtwÃ³rz gaÅÄÅº z tego komunikatu",
      strategy: {
          title: "UtwÃ³rz gaÅÄÅº tej sesji",
          subtitleLatest: "RozgaÅÄÅº od miejsca, w ktÃ³rym jest teraz ta rozmowa.",
          subtitleFromMessage: "RozgaÅÄÅº od tego miejsca w rozmowie.",
          recommended: "Zalecane",
          native: {
              title: "GaÅÄÅº natywna",
              subtitle: "Agent rozgaÅÄzia wÅasnÄ rozmowÄ. NajbliÅ¼ej oryginaÅu.",
          },
          replay: {
              title: "GaÅÄÅº przez Replay",
              subtitle: "Happier odtwarza dotychczasowÄ rozmowÄ jako kontekst nowej sesji.",
          },
          configure: {
              title: "Skonfiguruj nowÄ sesjÄ",
              subtitle: "Wybierz innego agenta, model, maszynÄ lub folder i zabierz tÄ rozmowÄ ze sobÄ.",
          },
          unavailable: {
              nativeAgent: "Ten agent nie moÅ¼e rozgaÅÄziÄ wÅasnej rozmowy.",
              nativeFromMessage: "Ten agent moÅ¼e rozgaÅÄziÄ caÅÄ rozmowÄ, ale nie od wczeÅniejszej wiadomoÅci.",
              replayOff: "Replay jest wyÅÄczony w Ustawieniach.",
              replaySettingsAction: "Ustawienia Replay",
          },
          progress: {
              creatingNative: "Tworzenie gaÅÄzi natywnejâ¦",
              creatingReplay: "Tworzenie gaÅÄzi Replayâ¦",
              opening: "Otwieranie gaÅÄziâ¦",
              stalledTitle: "GaÅÄÅº zostaÅa utworzona",
              stalledBody: "Jeszcze siÄ tu nie pojawiÅa. SprÃ³buj otworzyÄ jÄ ponownie.",
              openAction: "OtwÃ³rz gaÅÄÅº",
          },
          unknown: {
              title: "Happier nie potwierdziÅ utworzenia gaÅÄzi",
              body: "Å»Ädanie zostaÅo wysÅane, wiÄc gaÅÄÅº moÅ¼e juÅ¼ istnieÄ. SprawdÅº to zamiast tworzyÄ jÄ ponownie, bo druga prÃ³ba moÅ¼e utworzyÄ duplikat.",
              checkAction: "SprawdÅº gaÅÄÅº",
              checking: "Szukanie gaÅÄziâ¦",
              noneFound: "Nie ma jeszcze pasujÄcej gaÅÄzi. MoÅ¼e siÄ nadal uruchamiaÄ, wiÄc moÅ¼esz sprawdziÄ ponownie.",
              ambiguous: "PojawiÅa siÄ wiÄcej niÅ¼ jedna pasujÄca gaÅÄÅº. OtwÃ³rz listÄ sesji, aby wybraÄ wÅaÅciwÄ.",
          },
          failure: {
              updateRequired: "Zaktualizuj lub poÅÄcz ponownie CLI na tej maszynie, aby rozgaÅÄziÄ tÄ sesjÄ.",
              generic: "Happier nie mÃ³gÅ utworzyÄ gaÅÄzi.",
          },
      },
	    },
	    transcriptGap: {
	      earlierMessages: "WczeÅniejsze wiadomoÅci",
	      laterMessages: "PÃ³Åºniejsze wiadomoÅci",
	    },
	    rollback: {
	      latestTurnA11y: 'Cofnij ostatnia ture',
	      beforeUserMessageA11y: 'Cofnij do chwili przed ta wiadomoscia',
	    },
	    resuming: "Wznawianie...",
	    resumeFailed: "Nie udaÅo siÄ wznowiÄ sesji",
        pendingActivation: {
            waiting_offline: { title: 'WiadomoÅÄ w kolejce dla tej maszyny', body: 'Zostanie przetworzona, gdy ta maszyna i jej daemon znÃ³w bÄdÄ online.' },
            waiting: { title: 'Oczekiwanie na wznowienie', body: 'WiadomoÅÄ jest bezpiecznie w kolejce, gdy daemon wznawia tÄ sesjÄ.' },
            failed: { title: 'Nie udaÅo siÄ wznowiÄ sesji', body: 'WiadomoÅÄ nadal jest bezpiecznie w kolejce. SprÃ³buj ponownie, gdy chcesz.' },
            queued: { title: 'WiadomoÅÄ w kolejce', body: 'Ta nieaktywna sesja ma wiadomoÅÄ w kolejce. WznÃ³w jÄ, gdy chcesz.' },
            queued_offline: { title: 'WiadomoÅÄ czeka na rÄczne wznowienie', body: 'Pozostanie w kolejce, dopÃ³ki nie wznowisz tej sesji.' },
            actions: { retry: 'SprÃ³buj ponownie', resume: 'WznÃ³w', process_when_online: 'PrzetwÃ³rz po powrocie online', keepQueued: 'Pozostaw w kolejce', autoResumeOptions: 'Opcje automatycznego wznawiania' },
        },
        composerBanners: {
            showBannerAction: 'PokaÅ¼ baner',
            hideBannerAction: 'Ukryj baner',
	    },
	    runnerRestartBackgroundWork: {
	        title: 'Praca w tle jest w toku',
	        body: ({ count }: { count: number }) => `Praca w tle jest w toku (${count}). Ponowne uruchomienie jÄ zatrzyma.`,
	        confirmAction: 'Zatrzymaj i uruchom ponownie',
	    },
	    staleRunner: {
	      title: "Sesja nadal dziaÅa na starszej CLI",
	      body: "Uruchom ponownie runner tej sesji, aby kontynuowaÄ na zaktualizowanej CLI daemona. Sesja Happier pozostaje ta sama.",
	      busyBody: "Runner sesji jest zajÄty. SprÃ³buj ponownie po zakoÅczeniu bieÅ¼Äcej aktywnoÅci.",
	      failureBody: "Happier nie mÃ³gÅ ponownie uruchomiÄ tego runnera sesji. SprÃ³buj ponownie po odÅwieÅ¼eniu sesji.",
	      identityChangedBody: "Runner sesji zmieniÅ siÄ podczas Å¼Ädania restartu. OdÅwieÅ¼ sesjÄ i sprÃ³buj ponownie.",
	      ineligibleBody: "Ten runner sesji nie kwalifikuje siÄ juÅ¼ do zaplanowanego restartu.",
	      unsupportedBody: "Ten daemon nie udostÄpnia jeszcze operacji restartu runnera sesji.",
	      versionUnknownBody: "Happier nie moÅ¼e jeszcze potwierdziÄ, ktÃ³rej wersji CLI uÅ¼ywa ten runner.",
	      restartAction: "Uruchom runner ponownie",
	      restartPendingAction: "Restartowanie...",
	      statusBadge: "Starsza CLI",
	      showBannerAction: "PokaÅ¼ ostrzeÅ¼enie o starszej CLI",
	      hideBannerAction: "Ukryj ostrzeÅ¼enie o starszej CLI",
	      errorTitle: "Restart runnera niedostÄpny",
	      errorBody: "Daemon nie mÃ³gÅ ponownie uruchomiÄ tego runnera sesji. Sesja nadal jest dostÄpna.",
	    },
	    mcpRestartRequired: {
	        title: "Uruchom ponownie, aby zastosowaÄ zmiany MCP",
	        body: "Serwery MCP sÄ stosowane podczas uruchamiania sesji. Uruchom ponownie ten proces, aby uÅ¼yÄ zaktualizowanego wyboru.",
	        failureBody: "Happier nie zdoÅaÅ ponownie uruchomiÄ procesu. TwÃ³j wybÃ³r MCP zostaÅ zapisany i zostanie zastosowany przy nastÄpnym uruchomieniu.",
	        restartAction: "Uruchom sesjÄ ponownie",
	        restartPendingAction: "Ponowne uruchamianieâ¦",
	        badgeLabel: "Zmiany MCP",
	        showBannerAction: "PokaÅ¼ powiadomienie o ponownym uruchomieniu MCP",
	        hideBannerAction: "Ukryj powiadomienie o ponownym uruchomieniu MCP",
	        errorTitle: "Ponowne uruchomienie sesji jest niedostÄpne",
	        errorBody: "Nie udaÅo siÄ ponownie uruchomiÄ procesu. TwÃ³j wybÃ³r MCP zostaÅ zapisany i zostanie zastosowany przy nastÄpnym uruchomieniu sesji.",
	    },
	    invalidLinkTitle: "NieprawidÅowy link do sesji",
	    invalidLinkDescription: "Link do sesji jest brakujÄcy lub nieprawidÅowy. SprawdÅº URL i sprÃ³buj ponownie.",
	    resumeSupportNoteChecking:
	      "Uwaga: Happier wciÄÅ¼ sprawdza, czy ta maszyna moÅ¼e wznowiÄ sesjÄ dostawcy.",
	    resumeSupportNoteUnverified:
	      "Uwaga: Happier nie mÃ³gÅ zweryfikowaÄ obsÅugi wznawiania na tej maszynie.",
    resumeSupportDetails: {
      cliNotDetected: "Nie wykryto CLI na maszynie.",
      capabilityProbeFailed: "Nie udaÅo siÄ sprawdziÄ moÅ¼liwoÅci.",
      acpProbeFailed: "Nie udaÅo siÄ sprawdziÄ ACP.",
      loadSessionFalse: "Agent nie obsÅuguje Åadowania sesji.",
    },
    inactiveResumable: "Nieaktywna (moÅ¼na wznowiÄ)",
    inactiveMachineOffline: "Nieaktywna (maszyna offline)",
    inactiveNotResumable: "Nieaktywna",
    inactiveNotResumableNoticeTitle: "Nie moÅ¼na wznowiÄ tej sesji",
    inactiveNotResumableNoticeBody: ({ provider }: { provider: string }) =>
      `Ta sesja zostaÅa zakoÅczona i nie moÅ¼na jej wznowiÄ, poniewaÅ¼ ${provider} nie obsÅuguje przywracania kontekstu tutaj. Rozpocznij nowÄ sesjÄ, aby kontynuowaÄ.`,
    machineOfflineNoticeTitle: "Maszyna jest offline",
    machineOfflineNoticeBody: ({ machine }: { machine: string }) =>
      `â${machine}â jest offline. MoÅ¼esz teraz dodaÄ wiadomoÅÄ do kolejki; Happier bÄdzie kontynuowaÄ, gdy maszyna wrÃ³ci online.`,
      machineOfflineCannotResume:
        "Maszyna jest offline. PrzywrÃ³Ä jÄ online, aby wznowiÄ tÄ sesjÄ.",
        openRuns: "OtwÃ³rz uruchomienia sesji",
        openAutomations: "OtwÃ³rz automatyzacje sesji",
        openSubagents: ({ count }: { count: number }) => (count > 0 ? `OtwÃ³rz podagentÃ³w (${count})` : 'OtwÃ³rz podagentÃ³w'),
        openTranscriptNavigation: "OtwÃ³rz nawigacjÄ transkrypcji",
        participants: {
          to: 'Do',
          lead: 'GÅÃ³wny',
          sendToTitle: 'WyÅlij do',
          broadcast: ({ teamId }: { teamId: string }) => `Broadcast: ${teamId}`,
          executionRun: ({ runId }: { runId: string }) => `Uruchomienie ${runId}`,
          cardTo: ({ label }: { label: string }) => `Do: ${label}`,
          unsupportedAttachmentsOrReviewComments: 'WysyÅanie do odbiorcy nie obsÅuguje jeszcze zaÅÄcznikÃ³w ani komentarzy do przeglÄdu.',
        },
        // Agent-activity row vocabulary. Status is rendered as a translated word, never as a raw
        // enum, so colour is never the only carrier of an abnormal state.
        agentActivity: {
            composer: {
                workflowsWithAgents: ({ workflows, agents }: { workflows: number; agents: number }) =>
                    `${workflows} ${plural({ count: workflows, one: 'przepÅyw pracy', few: 'przepÅywy pracy', many: 'przepÅywÃ³w pracy' })}, ${agents} ${plural({ count: agents, one: 'agent', few: 'agenci', many: 'agentÃ³w' })}`,
                workflowsRunning: ({ count }: { count: number }) =>
                    `${count} ${plural({ count, one: 'przepÅyw pracy', few: 'przepÅywy pracy', many: 'przepÅywÃ³w pracy' })} ${plural({ count, one: 'dziaÅa', few: 'dziaÅajÄ', many: 'dziaÅa' })}`,
                subagentsWorking: ({ count }: { count: number }) =>
                    `${count} ${plural({ count, one: 'subagent', few: 'subagenci', many: 'subagentÃ³w' })} ${plural({ count, one: 'pracuje', few: 'pracujÄ', many: 'pracuje' })}`,
                backgroundTasksRunning: ({ count }: { count: number }) =>
                    `${count} ${plural({ count, one: 'polecenie w tle', few: 'polecenia w tle', many: 'poleceÅ w tle' })} ${plural({ count, one: 'dziaÅa', few: 'dziaÅajÄ', many: 'dziaÅa' })}`,
            },
          untitled: "Agent bez nazwy",
          screenTitle: "Agenci",
          transcriptScreenTitle: "Zapis agenta",
          menuTitle: "Akcje agenta",
          row: {
            a11yLabel: ({ title, status }: { title: string; status: string }) => `${title}, ${status}`,
              expand: ({ title }: { title: string }) => `PokaÅ¼ ostatniÄ aktywnoÅÄ: ${title}`,
              collapse: ({ title }: { title: string }) => `Ukryj ostatniÄ aktywnoÅÄ: ${title}`,
          },
          staleness: {
            quiet: "Brak niedawnych aktualizacji",
            stale: ({ minutes }: { minutes: number }) => `Brak aktualizacji od ponad ${minutes} min`,
          },
          sessionNotice: {
            stopped: "Ta sesja zostaÅa zatrzymana â to, co widzisz, moÅ¼e juÅ¼ nie dziaÅaÄ.",
            stoppedAuth: "Ta sesja zostaÅa zatrzymana, poniewaÅ¼ wygasÅo logowanie â to, co widzisz, moÅ¼e juÅ¼ nie dziaÅaÄ.",
            unobserved: "Ta sesja nie jest juÅ¼ obserwowana â to, co widzisz, moÅ¼e juÅ¼ nie dziaÅaÄ.",
          },
          backgroundTask: {
              title: "Polecenie w tle",
              statusWithDuration: ({ status, duration }: { status: string; duration: string }) => `${status} Â· ${duration}`,
              openCommand: "OtwÃ³rz polecenie w transkrypcji",
          },
          preview: {
              openDetails: 'OtwÃ³rz szczegÃ³Åy',
              empty: 'Nic jeszcze nie zapisano',
          },
          status: {
            queued: "W kolejce",
            starting: "Uruchamianie",
            running: "W trakcie",
            waiting: "Oczekuje na zatwierdzenie",
            blocked: "Zablokowany",
            succeeded: "ZakoÅczony",
            failed: "Niepowodzenie",
            timedOut: "Przekroczono czas",
            cancelled: "Anulowany",
            unknown: "Nieznany",
          },
          time: {
            staleA11y: ({ duration }: { duration: string }) => `UpÅynÄÅo ${duration}, brak niedawnych aktualizacji`,
            hoursMinutes: ({ hours, minutes }: { hours: number; minutes: string }) => `${hours} godz. ${minutes} min`,
            elapsedA11y: ({ duration }: { duration: string }) => `DziaÅa od ${duration}`,
            totalA11y: ({ duration }: { duration: string }) => `Czas: ${duration}`,
          },
          action: {
            openFull: "OtwÃ³rz peÅny widok",
            openAdvanced: "SzczegÃ³Åy zaawansowane",
            send: "WyÅlij wiadomoÅÄ",
            stop: "Zatrzymaj",
            delete: "UsuÅ",
            deleteConfirmTitle: "UsunÄÄ tego agenta?",
            deleteConfirmMessage: ({ title }: { title: string }) => `${title} zostanie usuniÄty z tej sesji.`,
            deleteConfirmAction: "UsuÅ",
            deleteTeam: "UsuÅ zespÃ³Å",
            deleteTeamConfirmTitle: "UsunÄÄ ten zespÃ³Å?",
            deleteTeamConfirmMessage: "Wszyscy czÅonkowie tego zespoÅu zostanÄ zatrzymani. Tej operacji nie moÅ¼na cofnÄÄ.",
            deleteTeamConfirmAction: "UsuÅ zespÃ³Å",
          },
          section: {
            working: "W trakcie",
            finished: "ZakoÅczone",
          },
          list: {
            showAllFinished: ({ count }: { count: number }) => `PokaÅ¼ wszystkie (${count})`,
          },
          empty: {
            firstUseTitle: "Twoi agenci pojawiÄ siÄ tutaj",
            firstUseSubtitle: "Uruchom jednego, a zobaczysz, co robi, ile to trwa i kiedy potrzebuje Ciebie.",
          },
        },
        subagents: {
          messages: {
            teamLabel: ({ teamId }: { teamId: string }) => `Team: ${teamId}`,
            memberLabel: ({ memberLabel, teamId }: { memberLabel: string; teamId: string }) =>
              `${memberLabel} Â· ${teamId}`,
            launch: {
              createTeamTitle: "UtwÃ³rz zespÃ³Å",
              createMemberTitle: "Uruchom czÅonka zespoÅu",
            },
            command: {
              deleteTeamTitle: "UsuÅ zespÃ³Å",
              deleteMemberTitle: "WyÅÄcz czÅonka zespoÅu",
            },
          },
                    panel: {
            title: "Agenci",
            active: "Aktywne",
            recent: "Ostatnie",
            emptyActive: "Brak aktywnych agentÃ³w.",
            emptyRecent: "Nie ma jeszcze ostatnich agentÃ³w.",
            tabWithRunningCount: ({ count }: { count: number }) => `Agenci, uruchomionych: ${count}`,
            openFull: "OtwÃ³rz peÅny widok",
            openAdvancedRun: "SzczegÃ³Åy uruchomienia",
            send: "WyÅlij wiadomoÅÄ",
            delete: "UsuÅ",
            launchSectionTitle: "Uruchamianie",
            launchSectionSubtitle: "Uruchamiaj nowe agenty i wykonania z poziomu tej sesji.",
            sectionCount: ({ count }: { count: number }) => `${count}`,
            groupCount: ({ count }: { count: number }) => `${count} agenty`,
            launchExecutionRunsTitle: "Uruchom wykonania",
            launchExecutionRunsSubtitle: "OtwÃ³rz uruchamianie wykonania z ustawieniami przeglÄdu, planu lub delegowania.",
            launchExecutionRunsAdvanced: "Zaawansowaneâ¦",
            launchClaudeTeamsTitle: "Uruchom zespoÅy Claude",
            launchClaudeTeamsSubtitle: "UtwÃ³rz zespÃ³Å lub uruchom czÅonka zespoÅu za pomocÄ uporzÄdkowanych poleceÅ zespoÅÃ³w Claude.",
            teamIdLabel: "ID zespoÅu",
            teamIdPlaceholder: "id-zespoÅu",
            teamDescriptionPlaceholder: "Za co odpowiada ten zespÃ³Å?",
            launchClaudeTeamA11y: "UtwÃ³rz zespÃ³Å Claude",
            launchClaudeTeamAction: "UtwÃ³rz zespÃ³Å",
            teammateTeamIdLabel: "ZespÃ³Å czÅonka",
            teammateLabelPlaceholder: "Etykieta czÅonka",
            teammateInstructionsPlaceholder: "Co powinien robiÄ ten czÅonek zespoÅu?",
            launchTeammateA11y: "Uruchom czÅonka zespoÅu",
            launchTeammateAction: "Uruchom czÅonka zespoÅu",
            typeFact: ({ value }: { value: string }) => `Typ: ${value}`,
            nativeTypeFact: ({ value }: { value: string }) => `Typ natywny: ${value}`,
            modelFact: ({ value }: { value: string }) => `Model: ${value}`,
            agentIdFact: ({ value }: { value: string }) => `ID agenta: ${value}`,
            durationFact: ({ value }: { value: string }) => `Czas trwania: ${value}`,
            providerFact: ({ value }: { value: string }) => `Dostawca: ${value}`,
            backendFact: ({ value }: { value: string }) => `Backend: ${value}`,
            intentFact: ({ value }: { value: string }) => `Intencja: ${value}`,
            errors: {
              teamIdRequired: "Najpierw wpisz ID zespoÅu.",
              memberTeamIdRequired: "Najpierw wpisz ID zespoÅu czÅonka.",
              memberLabelRequired: "Najpierw wpisz etykietÄ czÅonka.",
              memberInstructionsRequired: "Najpierw wpisz instrukcje dla czÅonka.",
            },
          },
          details: {
            unavailable: "Ten zapis agenta nie jest juÅ¼ dostÄpny.",
          },
          kind: {
            execution_run: "Uruchomienie",
            agent_team_member: "Agent zespoÅu",
            subagent_sidechain: "Podagent",
          },
          intent: {
            review: "PrzeglÄd",
            plan: "Planowanie",
            delegate: "Delegowanie",
          },
        },
        actionMenu: {
          openA11y: "OtwÃ³rz akcje sesji",
        },
      detailsPanel: {
        emptyHint: "OtwÃ³rz plik lub diff z prawego panelu.",
        unsupportedTab: "NieobsÅugiwana karta szczegÃ³ÅÃ³w.",
        transcriptFromOtherSession: "Ten zapis rozmowy naleÅ¼y do innej sesji.",
        closeA11y: "Zamknij szczegÃ³Åy",
          openRightSidebarA11y: "OtwÃ³rz prawy pasek boczny",
          closeRightSidebarA11y: "Zamknij prawy pasek boczny",
          openTabA11y: ({ title }: { title: string }) => `OtwÃ³rz kartÄ ${title}`,
          pinTabA11y: "Przypnij kartÄ",
          unpinTabA11y: "Odepnij kartÄ",
          pinnedTabA11y: "PrzypiÄta karta",
          closeTabA11y: "Zamknij kartÄ",
          enterFocusModeA11y: "WÅÄcz tryb skupienia panelu",
          exitFocusModeA11y: "WyÅÄcz tryb skupienia panelu",
      },
  
      actionsDraft: {
        noInputHints: "Ta akcja nie ma podpowiedzi wejÅciowych.",
        validation: {
          requiredField: ({ field }: { field: string }) =>
            `${field} jest wymagane.`,
        },
      },

    planOutput: {
      title: "Plan dziaÅania",
      recommendedBackend: "Zalecany backend",
      risks: "Ryzyka",
      milestones: "Kamienie milowe",
      adoptPlan: "Przyjmij plan",
      sending: "WysyÅanieâ¦",
      failedToAdopt: "Nie udaÅo siÄ zastosowaÄ planu",
      a11y: {
        adoptPlan: "Przyjmij plan",
      },
    },

    reviewFindings: {
      title: ({ count }: { count: number }) => `Wyniki przeglÄdu (${count})`,
      questionsTitle: "Pytania recenzenta",
      assumptionsTitle: "ZaÅoÅ¼enia",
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
        untriaged: "Oczekuje",
        accept: "WprowadÅº poprawkÄ",
        reject: "Ignoruj",
        defer: "Zdecyduj pÃ³Åºniej",
        needsRefinement: "PoproÅ o wyjaÅnienie",
      },
      refinementPlaceholder: "Co wymaga wyjaÅnienia?",
      actions: {
        applyTriage: "Zastosuj dziaÅania przeglÄdu",
        applying: "Zastosowywanieâ¦",
        askReviewer: "Zapytaj recenzenta",
        answerQuestion: "Odpowiedz recenzentowi",
        applyAcceptedFindings: "WprowadÅº wybrane poprawki",
        sendFollowUp: "WyÅlij doprecyzowanie",
        sending: "WysyÅanieâ¦",
      },
      errors: {
        applyTriageFailed: "Nie udaÅo siÄ zastosowaÄ dziaÅaÅ przeglÄdu.",
        followUpFailed: "Nie udaÅo siÄ wysÅaÄ doprecyzowania przeglÄdu.",
        applyAcceptedFailed: "Nie udaÅo siÄ wysÅaÄ wybranych poprawek.",
      },
    },

      pendingMessages: {
        title: "WiadomoÅci oczekujÄce",
        indicator: ({ count }: { count: number }) => `OczekujÄce (${count})`,
        badgeLabel: ({ count }: { count: number }) =>
          count > 0 ? `OczekujÄce (+${count})` : "OczekujÄce",
        deliveryStatus: {
          blocked: "Zablokowane",
          deliveryUncertain: 'Stan dostarczenia niepewny',
          delivering: "Dostarczanie",
          queuedInClaude: "W kolejce w Claude",
          queued: 'W kolejce',
          sending: 'WysyÅanieâ¦',
          sendFailed: 'Nie wysÅano',
          waitingForTurn: 'Oczekiwanie',
        },
        deliveryBlockedReasons: {
          terminalComposerDraft: "Szkic w terminalu blokuje dostarczenie",
          runtimeConfigBlocked: "Konfiguracja runtime blokuje dostarczenie",
          unsupportedAction: "Ta wiadomoÅÄ uÅ¼ywa nieobsÅugiwanej akcji dostarczenia",
          providerUnavailableBeforeAcceptance: "Dostawca jest tymczasowo niedostÄpny",
          ambiguousTerminalDelivery: "Stan dostarczenia jest niejednoznaczny",
          terminalHostUnreachable: "Host terminala jest nieosiÄgalny",
          runtimeDisposedBeforeDelivery: "Runtime zamknÄÅ siÄ przed dostarczeniem",
          invalidPromptText: "Tekstu wiadomoÅci nie moÅ¼na dostarczyÄ",
          manualUserHandled: "Oznaczono jako obsÅuÅ¼one",
          attemptExpiredBeforeWrite: "PrÃ³ba dostarczenia wygasÅa przed zapisem",
          providerRejectedBeforeAcceptance: "Dostawca odrzuciÅ wiadomoÅÄ",
          steeringUnavailable: "Nie moÅ¼na sterowaÄ aktywnÄ turÄ",
          payloadTooLarge: "WiadomoÅÄ jest za duÅ¼a",
          unknown: "Stan dostarczenia wymaga sprawdzenia",
        },
	        empty: "Brak oczekujÄcych wiadomoÅci.",
	        decryptFailed: "Nie udaÅo siÄ odszyfrowaÄ tej oczekujÄcej wiadomoÅci.",
	        sendFailedNotice: 'Nie wysÅano wiadomoÅci. SprawdÅº poÅÄczenie i sprÃ³buj ponownie.',
	        waitingForTurnNotice: ({ minutes }: { minutes: number }) =>
	            minutes > 0
	                ? `Czekanie na zakoÅczenie bieÅ¼Äcego zadania Â· trwa ${minutes} min`
	                : 'Czekanie na zakoÅczenie bieÅ¼Äcego zadania',
	        waitingForPredecessorNotice: 'Oczekiwanie na wczeÅniejszÄ wiadomoÅÄ',
	        waitingForRuntimeActivityNotice: 'Oczekiwanie na zakoÅczenie aktywnoÅci Årodowiska',
	        runtimeActivityUnknownNotice: 'Oczekiwanie na stan aktywnoÅci Årodowiska',
	        waitingForRuntimeNotice: 'Oczekiwanie na ponowne poÅÄczenie Årodowiska',
	        steerUnavailableWaitingForTurnNotice: 'Nie moÅ¼na teraz wstawiÄ do tej tury Â· zostanie wysÅana po niej',
	        nonSteerableNotice: "BieÅ¼Äca tura nie moÅ¼e przyjÄÄ wstawienia po tej zmianie trybu. WiadomoÅÄ uruchomi siÄ pÃ³Åºniej albo uÅ¼yj WyÅlij teraz, aby przerwaÄ.",
	        steerBlockedTerminalDraftNotice: 'Oczekiwanie: szkic w polu tekstowym terminala blokuje dostarczenie. WyczyÅÄ go w terminalu lub przerwij turÄ.',
	        clearTerminalComposer: {
	          action: "WyczyÅÄ pole",
	          confirmTitle: "WyczyÅciÄ pole terminala?",
	          confirmBody: "To odrzuci niewysÅany tekst wpisany obecnie w terminalu. WiadomoÅci w kolejce bÄdÄ mogÅy potem kontynuowaÄ.",
	          confirmButton: "WyczyÅÄ pole",
	        },
	        actions: {
          up: "W gÃ³rÄ",
          down: "W dÃ³Å",
          edit: "Edytuj",
            viewMore: "PokaÅ¼ wiÄcej",
            viewLess: "PokaÅ¼ mniej",
          steerNow: "Wstaw teraz",
          sendNow: "WyÅlij teraz",
          sendToAgentNow: "WyÅlij teraz do agenta",
          sendNowInterrupt: "WyÅlij teraz (przerwij)",
          interruptAndRunNow: "Przerwij i uruchom teraz",
          continueWaiting: "Czekaj dalej",
          dismiss: "OdrzuÄ",
          sendAsNew: "WyÅlij jako nowÄ",
          retryDelivery: "PonÃ³w",
          retrySend: 'WyÅlij ponownie',
          markHandled: "Oznacz jako obsÅuÅ¼one",
          requeue: "PrzywrÃ³Ä do kolejki",
        },
        editPrompt: {
          title: "Edytuj oczekujÄcÄ wiadomoÅÄ",
        },
        removeConfirm: {
          title: "UsunÄÄ oczekujÄcÄ wiadomoÅÄ?",
          body: "To usunie oczekujÄcÄ wiadomoÅÄ.",
        },
        discardConfirm: {
          title: "OdrzuciÄ oczekujÄcÄ wiadomoÅÄ?",
          body: "To zachowa odrzuconÄ kopiÄ i powstrzyma Happier przed dostarczeniem tej oczekujÄcej wiadomoÅci.",
        },
        markHandledConfirm: {
          title: "OznaczyÄ oczekujÄcÄ wiadomoÅÄ jako obsÅuÅ¼onÄ?",
          body: "UÅ¼yj tego tylko wtedy, gdy dostawca juÅ¼ obsÅuÅ¼yÅ wiadomoÅÄ albo nie chcesz juÅ¼, aby Happier jÄ dostarczyÅ.",
        },
        dismissDeliveryConfirm: {
          title: "OdrzuciÄ niepewne dostarczenie?",
          body: "Oryginalna wiadomoÅÄ zostanie zarchiwizowana bez ponownego wysyÅania. JeÅli dostawca pÃ³Åºniej potwierdzi dostarczenie, Happier nadal moÅ¼e dodaÄ oryginalnÄ wiadomoÅÄ do transkrypcji.",
        },
        sendAsNewConfirm: {
          title: "WysÅaÄ tÄ wiadomoÅÄ jako nowÄ?",
          body: "Niepewne dostarczenie zostanie zarchiwizowane, a nowa kopia trafi do kolejki. Dostawca mÃ³gÅ juÅ¼ otrzymaÄ oryginaÅ, wiÄc wiadomoÅÄ moÅ¼e zostaÄ obsÅuÅ¼ona dwukrotnie.",
        },
        sendConfirm: {
          title: "WyÅlij teraz?",
          interruptTitle: "WyÅlij teraz (przerwij)?",
          backgroundTitle: "WysÅaÄ teraz do agenta?",
          body: "To przerwie bieÅ¼ÄcÄ turÄ i wyÅle tÄ wiadomoÅÄ natychmiast.",
          backgroundBody: "Agent otrzyma tÄ wiadomoÅÄ teraz. Praca w tle bÄdzie kontynuowana.",
          resumeBody: "To wznowi sesjÄ i natychmiast wyÅle tÄ wiadomoÅÄ.",
        },
        discarded: {
          title: "Odrzucone wiadomoÅci",
          subtitle:
            "Te wiadomoÅci nie sÄ juÅ¼ w kolejce. Ich dostarczenie moÅ¼e byÄ niepewne; sprawdÅº historiÄ rozmowy przed ponownym wysÅaniem.",
          label: "Odrzucone",
          removeConfirm: {
            title: "UsunÄÄ odrzuconÄ wiadomoÅÄ?",
            body: "To usunie odrzuconÄ wiadomoÅÄ.",
          },
        },
        errors: {
          updateFailed: "Nie udaÅo siÄ zaktualizowaÄ oczekujÄcej wiadomoÅci",
          deleteFailed: "Nie udaÅo siÄ usunÄÄ oczekujÄcej wiadomoÅci",
          discardFailed: "Nie udaÅo siÄ odrzuciÄ oczekujÄcej wiadomoÅci",
          sendFailed: "Nie udaÅo siÄ wysÅaÄ oczekujÄcej wiadomoÅci",
          restoreFailed: "Nie udaÅo siÄ przywrÃ³ciÄ odrzuconej wiadomoÅci",
          deleteDiscardedFailed: "Nie udaÅo siÄ usunÄÄ odrzuconej wiadomoÅci",
          sendDiscardedFailed: "Nie udaÅo siÄ wysÅaÄ odrzuconej wiadomoÅci",
          reorderFailed: "Nie udaÅo siÄ zmieniÄ kolejnoÅci oczekujÄcych wiadomoÅci",
          retryDeliveryFailed: "Nie udaÅo siÄ ponowiÄ oczekujÄcego dostarczenia",
          actionConflict: "Stan tej oczekujÄcej wiadomoÅci zmieniÅ siÄ podczas wykonywania dziaÅania. SprawdÅº jej bieÅ¼Äcy stan i sprÃ³buj ponownie.",
          retrySendFailed: 'Nie udaÅo siÄ ponownie wysÅaÄ wiadomoÅci',
          markHandledFailed: "Nie udaÅo siÄ oznaczyÄ oczekujÄcego dostarczenia jako obsÅuÅ¼onego",
          clearTerminalComposerFailed: "Nie udaÅo siÄ wyczyÅciÄ pola terminala",
          clearTerminalComposerUnsupported: "Ta sesja nie obsÅuguje czyszczenia pola terminala z Happier.",
          clearTerminalComposerUnsafe: "Nie moÅ¼na teraz bezpiecznie wyczyÅciÄ pola terminala.",
        },
      },

      sharing: {
        title: "UdostÄpnianie",
        directSharing: "UdostÄpnianie bezpoÅrednie",
        addShare: "UdostÄpnij znajomemu",
      accessLevel: "Poziom dostÄpu",
      shareWith: "UdostÄpnij",
      sharedWith: "UdostÄpniono",
      noShares: "NieudostÄpnione",
      viewOnly: "Tylko podglÄd",
      viewOnlyDescription:
        "MoÅ¼e przeglÄdaÄ sesjÄ, ale nie moÅ¼e wysyÅaÄ wiadomoÅci.",
      viewOnlyMode: "Tylko podglÄd (sesja udostÄpniona)",
      noEditPermission: "Masz dostÄp tylko do odczytu do tej sesji.",
      canEdit: "MoÅ¼e edytowaÄ",
      canEditDescription: "MoÅ¼e wysyÅaÄ wiadomoÅci.",
      canManage: "MoÅ¼e zarzÄdzaÄ",
      canManageDescription: "MoÅ¼e zarzÄdzaÄ udostÄpnianiem.",
      manageSharingDenied:
        "Nie masz uprawnieÅ do zarzÄdzania ustawieniami udostÄpniania dla tej sesji.",
      stopSharing: "Zatrzymaj udostÄpnianie",
      stopSharingDescription: "Cofa bezpoÅredni dostÄp tej osoby.",
      recipientMissingKeys:
        "Ten uÅ¼ytkownik nie zarejestrowaÅ jeszcze kluczy szyfrowania.",
      permissionApprovals: "MoÅ¼e zatwierdzaÄ uprawnienia",
      allowPermissionApprovals: "ZezwÃ³l na zatwierdzanie uprawnieÅ",
      allowPermissionApprovalsDescription:
        "Pozwala temu uÅ¼ytkownikowi zatwierdzaÄ proÅby o uprawnienia i uruchamiaÄ narzÄdzia na Twojej maszynie.",
      permissionApprovalsDisabledTitle:
        "Zatwierdzanie uprawnieÅ jest wyÅÄczone",
      permissionApprovalsDisabledPublic:
        "Linki publiczne sÄ tylko do odczytu. Nie moÅ¼na zatwierdzaÄ uprawnieÅ.",
      permissionApprovalsDisabledReadOnly:
        "Masz dostÄp tylko do odczytu do tej sesji.",
      permissionApprovalsDisabledInactive:
        "Ta sesja jest nieaktywna. Nie moÅ¼na zatwierdzaÄ uprawnieÅ.",
      permissionApprovalsDisabledNotGranted:
        "WÅaÅciciel nie pozwoliÅ Ci zatwierdzaÄ uprawnieÅ dla tej sesji.",
      publicReadOnlyTitle: "Link publiczny (tylko do odczytu)",
      publicReadOnlyBody:
        "Ta sesja jest udostÄpniona przez link publiczny. MoÅ¼esz przeglÄdaÄ wiadomoÅci i wyniki narzÄdzi, ale nie moÅ¼esz wchodziÄ w interakcjÄ ani zatwierdzaÄ uprawnieÅ.",

      publicLink: "Link publiczny",
      publicLinkActive: "Link publiczny jest aktywny",
      publicLinkDescription: "KaÅ¼dy, kto ma ten link, moÅ¼e anonimowo wyÅwietliÄ sesjÄ. UsuÅ lub wygeneruj link ponownie, aby odebraÄ dostÄp wszystkim.",
      createPublicLink: "UtwÃ³rz link publiczny",
      regeneratePublicLink: "Wygeneruj nowy link publiczny",
      deletePublicLink: "UsuÅ link publiczny",
      linkToken: "Token linku",
      tokenNotRecoverable: "Token niedostÄpny",
      tokenNotRecoverableDescription:
        "Ze wzglÄdÃ³w bezpieczeÅstwa tokeny linkÃ³w publicznych sÄ przechowywane jako hash i nie moÅ¼na ich odzyskaÄ. Wygeneruj nowy link, aby utworzyÄ nowy token.",

      expiresIn: "Wygasa za",
      expiresOn: "Wygasa",
      days7: "7 dni",
      days30: "30 dni",
      never: "Nigdy",

      maxUsesLabel: "Maksymalna liczba uÅ¼yÄ",
      unlimited: "Bez limitu",
      uses10: "10 uÅ¼yÄ",
      uses50: "50 uÅ¼yÄ",
      usageCount: "Liczba uÅ¼yÄ",
      usageCountWithMax: ({ used, max }: { used: number; max: number }) =>
        `${used}/${max} uÅ¼yÄ`,
      usageCountUnlimited: ({ used }: { used: number }) => `${used} uÅ¼yÄ`,

      requireConsent: "Wymagaj zgody",
      requireConsentDescription: "PoproÅ o zgodÄ przed rejestrowaniem dostÄpu.",
      consentRequired: "Wymagana zgoda",
      consentDescription:
        "Ten link wymaga Twojej zgody na zapisanie adresu IP i user agenta.",
      acceptAndView: "Akceptuj i wyÅwietl",
      sharedBy: ({ name }: { name: string }) => `UdostÄpnione przez ${name}`,

      shareNotFound: "Link udostÄpniania nie istnieje lub wygasÅ",
      failedToDecrypt: "Nie udaÅo siÄ odszyfrowaÄ sesji",
      noMessages: "Brak wiadomoÅci",
      session: "Sesja",
    },
  },

  commandPalette: {
    placeholder: "Wpisz polecenie lub wyszukaj...",
    noCommandsFound: "Nie znaleziono poleceÅ",
        shortcutsHelpTitle: 'SkrÃ³ty klawiaturowe',
        shortcutsHelpBody: ({ shortcuts }: { shortcuts: string }) => `Aktywne skrÃ³ty:\n${shortcuts}`,
        shortcutsHelpEmpty: 'Na tym urzÄdzeniu nie ma aktywnych skrÃ³tÃ³w.',
        shortcutsHelpCommandPalette: 'OtwÃ³rz paletÄ poleceÅ',
        shortcutsHelpHelp: 'OtwÃ³rz skrÃ³ty klawiaturowe',
        shortcutsHelpNewSession: 'Nowa sesja',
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
      category: "Zwierzaki",
      wakeTitle: "ObudÅº zwierzaka",
      wakeSubtitle: "PokaÅ¼ towarzysza na tej powierzchni.",
      tuckTitle: "Schowaj zwierzaka",
      tuckSubtitle: "Ukryj towarzysza na tej powierzchni.",
      resetPositionTitle: "Resetuj pozycjÄ zwierzaka",
      resetPositionSubtitle: "PrzenieÅ towarzysza z powrotem w domyÅlne miejsce.",
      chooseTitle: "Wybierz zwierzaka",
      chooseSubtitle: "OtwÃ³rz ustawienia zwierzakÃ³w.",
      refreshCodexTitle: "OdÅwieÅ¼ zwierzaki Codex",
      refreshCodexSubtitle: "OtwÃ³rz ustawienia i wykryj lokalne zwierzaki Codex.",
    },
  },

  commandView: {
    completedWithNoOutput: "[Polecenie zakoÅczone bez danych wyjÅciowych]",
  },

  delegation: {
    output: {
      title: "Delegowanie",
      deliverablesTitle: "Rezultaty",
    },
  },

  modelPickerOverlay: {
    refreshModelsA11y: "OdÅwieÅ¼ modele",
    loadingModelsA11y: "Wczytywanie modeliâ¦",
    refreshingModelsA11y: "OdÅwieÅ¼anie modeliâ¦",
    searchPlaceholder: "Szukaj modeliâ¦",
    customTitle: "Niestandardoweâ¦",
    effectiveLabel: ({ label }: { label: string }) => `Aktywny: ${label}`,
  },

  voiceAssistant: {
    connecting: "ÅÄczenie...",
    active: "Asystent gÅosowy aktywny",
    connectionError: "BÅÄd poÅÄczenia",
    label: "Asystent gÅosowy",
    tapToEnd: "Dotknij, aby zakoÅczyÄ",
  },

  voiceSurface: {
    start: "Uruchom",
    stop: "Zatrzymaj",
    selectSessionToStart: "Wybierz sesje, aby uruchomic glos",
    targetSession: "Sesja docelowa",
    noTarget: "Nie wybrano sesji",
    clearTarget: "Wyczysc cel",
    errors: {
        sendFailed: "Nie udaÅo siÄ wysÅaÄ wiadomoÅci do sesji.",
        sttFailed: "Nie udaÅo siÄ przetranskrybowaÄ tego, co powiedziaÅeÅ. SprÃ³buj ponownie.",
        sttTimeout: "Przekroczono czas rozpoznawania mowy. SprawdÅº poÅÄczenie i sprÃ³buj ponownie.",
        sttAuthFailed: "Rozpoznawanie mowy odrzuciÅo klucz API. SprawdÅº klucz i jego ograniczenia w Ustawienia â GÅos.",
        sttRateLimited: "Rozpoznawanie mowy osiÄgnÄÅo limit zapytaÅ. Odczekaj chwilÄ i sprÃ³buj ponownie.",
        missingSttBaseUrl: "Ustaw adres URL serwera rozpoznawania mowy w Ustawienia â GÅos.",
        missingSttApiKey: "Dodaj klucz API rozpoznawania mowy w Ustawienia â GÅos.",
        recordingStartFailed: "Nie udaÅo siÄ uruchomiÄ mikrofonu. SprawdÅº, czy nie uÅ¼ywa go inna aplikacja.",
        recordingStopFailed: "Nie udaÅo siÄ zakoÅczyÄ nagrywania. SprÃ³buj ponownie.",
        deviceSttUnavailable: "Rozpoznawanie mowy nie jest dostÄpne na tym urzÄdzeniu. Wybierz innego dostawcÄ rozpoznawania mowy w Ustawienia â GÅos.",
        speechPermissionDenied: "OdmÃ³wiono dostÄpu do mikrofonu lub rozpoznawania mowy. ZezwÃ³l na niego w ustawieniach urzÄdzenia.",
        deviceSttStartFailed: "Nie udaÅo siÄ uruchomiÄ rozpoznawania mowy. SprÃ³buj ponownie.",
        localNeuralSttUnavailable: "Rozpoznawanie mowy na urzÄdzeniu nie jest dostÄpne w tej wersji. Wybierz innego dostawcÄ rozpoznawania mowy w Ustawienia â GÅos.",
        localNeuralPackNotInstalled: "Pobierz model mowy w Ustawienia â GÅos.",
        localNeuralSttStartFailed: "Nie udaÅo siÄ uruchomiÄ rozpoznawania mowy na urzÄdzeniu. SprÃ³buj ponownie.",
        localNeuralAudioCaptureFailed: "Mikrofon nieoczekiwanie przestaÅ dziaÅaÄ. SprÃ³buj ponownie.",
        ttsFailed: "Nie udaÅo siÄ odtworzyÄ odpowiedzi gÅosowej. SprawdÅº syntezÄ mowy w Ustawienia â GÅos.",
        voiceAgentRequiresFeature: ({ feature }: { feature: string }) => `Tryb agenta wymaga wÅÄczenia â${feature}â w Ustawienia â Funkcje.`,
        voiceAgentUnavailable: "Agent gÅosowy nie jest dostÄpny na tym serwerze.",
        generic: "WystÄpiÅ problem z gÅosem.",
    },
    a11y: {
      teleport: "PrzenieÅ agenta gÅosowego",
      toggleActivity: "PrzeÅÄcz aktywnoÅÄ gÅosowÄ",
      clearActivity: "WyczyÅÄ aktywnoÅÄ gÅosowÄ",
      bargeIn: "Przerwij",
      cancelTurn: "Anuluj odpowiedÅº",
    },
  },

  voiceActivity: {
    title: "Aktywnosc glosowa",
    empty: "Brak aktywnosci glosowej.",
    clear: "Wyczysc",
    format: {
      voiceAgent: "Agent gÅosowy",
      you: "Ty",
      assistant: "Asystent",
      assistantStreaming: "Asystentâ¦",
      action: "Akcja",
      error: "BÅÄd",
      status: "Stan",
      started: "Uruchomiono",
      stopped: "Zatrzymano",
      errorFallback: "bÅÄd",
      eventFallback: "zdarzenie",
    },
  },

  devVoiceQa: {
    menuTitle: "Panel QA gÅosu",
    menuSubtitle: "Steruj prawdziwym agentem gÅosowym za pomocÄ tekstowych promptÃ³w",
    title: "Panel QA gÅosu",
    subtitle: "Uruchom skonfigurowane Årodowisko gÅosowe i wysyÅaj prompty bez uÅ¼ywania mikrofonu.",
    instructions: "UÅ¼yj tego ekranu, aby testowaÄ prawdziwego lokalnego agenta gÅosowego lub sesjÄ ElevenLabs za pomocÄ deterministycznych promptÃ³w tekstowych. Pozostaw identyfikator sesji pusty, aby kierowaÄ na bieÅ¼Äcy cel gÅosowy albo globalnÄ sesjÄ agenta gÅosowego.",
    configurationTitle: "Konfiguracja",
    configuredProvider: "Skonfigurowany dostawca",
    qaProvider: "Aktywny dostawca QA",
    qaStatus: "Stan QA",
    targetSession: "BieÅ¼Äca sesja docelowa",
    runtimeSession: "Aktywna sesja Årodowiska",
    inputsTitle: "Dane wejÅciowe",
    sessionIdLabel: "Nadpisanie ID sesji",
    sessionIdPlaceholder: "Pozostaw puste, aby uÅ¼yÄ bieÅ¼Äcego celu gÅosowego",
    initialContextLabel: "Kontekst poczÄtkowy",
    initialContextPlaceholder: "Opcjonalny kontekst wysyÅany przy starcie sesji QA",
    promptLabel: "Polecenie",
    promptPlaceholder: "Wpisz tekst, ktÃ³ry chcesz wysÅaÄ do agenta gÅosowego",
    contextUpdateLabel: "Aktualizacja kontekstu",
    contextUpdatePlaceholder: "Opcjonalna pÃ³Åºniejsza aktualizacja kontekstu",
    actionsTitle: "Akcje",
    sendContext: "WyÅlij kontekst",
    usesCurrentProvider: "Ten panel zawsze uÅ¼ywa bieÅ¼Äcych ustawieÅ gÅosu i prawdziwych integracji Årodowiska.",
    localModeHint: "Lokalne QA wymaga Local voice z trybem rozmowy ustawionym na Agent.",
    elevenLabsHint: "QA ElevenLabs wymaga skonfigurowanego dostawcy ElevenLabs i pomyÅlnego poÅÄczenia sesji czasu rzeczywistego.",
    transcriptTitle: "Transkrypt QA",
    transcriptEmpty: "Brak transkryptu QA.",
    activityTitle: "AktywnoÅÄ gÅosowa",
    activityEmpty: "Brak zarejestrowanej aktywnoÅci gÅosowej dla bieÅ¼Äcej sesji QA.",
  },

  server: {
    // Used by Server Configuration screen (app/(app)/server.tsx)
    serverConfiguration: "Ustawienia Relay",
    enterServerUrl: "ProszÄ wprowadziÄ URL Relay",
    notValidHappyServer: "To nie jest prawidÅowy Relay Happier",
    changeServer: "ZmieÅ Relay",
    continueWithServer: "KontynuowaÄ z tym Relay?",
    resetToDefault: "Resetuj do domyÅlnego",
    resetServerDefault: "ZresetowaÄ Relay do domyÅlnego?",
    validating: "Sprawdzanie...",
    validatingServer: "Sprawdzanie Relay...",
    serverReturnedError: "Relay zwrÃ³ciÅ bÅÄd",
    failedToConnectToServer: "Nie udaÅo siÄ poÅÄczyÄ z Relay",
    currentlyUsingCustomServer: "Aktualnie uÅ¼ywany jest niestandardowy Relay",
    customServerUrlLabel: "URL niestandardowego Relay",
    advancedFeatureFooter:
      "To jest zaawansowana funkcja. Zmieniaj Relay tylko jeÅli wiesz, co robisz. Po zmianie Relay bÄdziesz musiaÅ siÄ wylogowaÄ i zalogowaÄ ponownie.",
    useThisServer: "UÅ¼yj tego Relay",
    autoConfigHint:
      "JeÅli hostujesz samodzielnie: najpierw skonfiguruj Relay, potem zaloguj siÄ (lub utwÃ³rz konto), a na koÅcu poÅÄcz terminal.",
    renameServer: "ZmieÅ nazwÄ Relay",
    renameServerPrompt: "Wpisz nowÄ nazwÄ tego Relay.",
    renameServerGroup: "ZmieÅ nazwÄ grupy Relay",
    renameServerGroupPrompt: "Wpisz nowÄ nazwÄ tej grupy Relay.",
    serverNamePlaceholder: "Nazwa Relay",
    cannotRenameCloud: "Nie moÅ¼esz zmieniÄ nazwy Relay w chmurze.",
    removeServer: "UsuÅ Relay",
    removeServerConfirm: ({ name }: { name: string }) =>
      `UsunÄÄ "${name}" z zapisanych Relay?`,
    removeServerDisconnectsThisComputer: ({ name }: { name: string }) => `Ten komputer rozÅÄczy siÄ teÅ¼ z â${name}â, a sesje agentÃ³w dziaÅajÄce tu dla niego zostanÄ zatrzymane.`,
    removeServerMayDisconnectThisComputer: ({ name }: { name: string }) => `JeÅli ten komputer jest poÅÄczony z â${name}â, teÅ¼ siÄ rozÅÄczy, a sesje agentÃ³w dziaÅajÄce tu dla niego zostanÄ zatrzymane.`,
    removeServerEndsSessions: ({ count }: { count: number }) => count === 1 ? 'DziaÅa tu teraz 1 sesja agenta.' : `DziaÅa tu teraz sesji agentÃ³w: ${count}.`,
    removeServerKeepsUserService: ({ name }: { name: string }) => `UsÅuga w tle tego komputera dla â${name}â zostaÅa skonfigurowana poza Happier, wiÄc zostaje bez zmian.`,
    removeServerDisconnectFailed: 'Ten komputer nie mÃ³gÅ rozÅÄczyÄ siÄ z tym relayem, wiÄc relay zostaÅ zachowany. SprÃ³buj ponownie.',
    removeServerAnywayTitle: 'UsunÄÄ mimo to?',
    removeServerAnywayBody: ({ name }: { name: string }) => `Nie udaÅo siÄ sprawdziÄ usÅug w tle tego komputera, wiÄc usÅuga dla â${name}â moÅ¼e tu nadal dziaÅaÄ po usuniÄciu. MoÅ¼esz jÄ pÃ³Åºniej usunÄÄ za pomocÄ Happier CLI.`,
    removeServerAnywayConfirm: 'UsuÅ mimo to',
    removeServerGroup: "UsuÅ grupÄ Relay",
    removeServerGroupConfirm: ({ name }: { name: string }) =>
      `UsunÄÄ "${name}" z zapisanych grup Relay?`,
    cannotRemoveCloud: "Nie moÅ¼esz usunÄÄ Relay w chmurze.",
    signOutThisServer: "Czy wylogowaÄ siÄ takÅ¼e z tego Relay?",
    signOutThisServerPrompt:
      "Na tym urzÄdzeniu znaleziono zapisane dane logowania dla tego Relay.",
    savedServersTitle: "Zapisane Relaye",
    signedIn: "Zalogowano",
    signedOut: "Wylogowano",
    authStatusUnknown: "Nieznany stan uwierzytelnienia",
    switchToServer: "PrzeÅÄcz na ten Relay",
    active: "Aktywny",
    default: "DomyÅlny",
    addServerTitle: "Dodaj Relay",
    switchForThisTab: "PrzeÅÄcz dla tej karty",
    makeDefaultOnDevice: "Ustaw jako domyÅlny na tym urzÄdzeniu",
    serverNameLabel: "Nazwa Relay",
    addAndUse: "Dodaj i uÅ¼yj",
    addTargetsTitle: "Dodaj",
    addServerSubtitle: "Dodaj nowy Relay i przeÅÄcz na niego",
    notificationAddServerHint: "Ten Relay nie jest jeszcze zapisany na tym urzÄdzeniu. Dodaj go poniÅ¼ej, aby kontynuowaÄ.",
    serverCount: ({ count }: { count: number }) =>
      `${count} ${plural({ count, one: "Relay", few: "Relaye", many: "RelayÃ³w" })}`,
    useCanonicalServerUrlTitle: "UÅ¼yÄ kanonicznego URL Relay?",
    useCanonicalServerUrlBody:
      "Ten Relay podaje kanoniczny adres URL, ktÃ³ry powinien dziaÅaÄ z innych urzÄdzeÅ. UÅ¼yÄ go zamiast wprowadzonego?",
    insecureHttpUrlTitle: "Niezabezpieczony URL Relay",
    insecureHttpUrlBody:
      "Ten adres URL uÅ¼ywa http:// i moÅ¼e nie dziaÅaÄ z telefonu lub spoza Twojej sieci LAN. JeÅli to moÅ¼liwe, uÅ¼yj HTTPS. KontynuowaÄ mimo to?",
    signedOutSwitchConfirmTitle: "Nie jesteÅ poÅÄczony",
    signedOutSwitchConfirmBody:
      "PrzeÅÄczyÄ na ten Relay i przejÅÄ do ekranu gÅÃ³wnego, aby mÃ³c siÄ zalogowaÄ lub utworzyÄ konto?",
    addServerGroupTitle: "Dodaj grupÄ Relay",
    addServerGroupSubtitle: "UtwÃ³rz wielokrotnie uÅ¼ywanÄ grupÄ Relay",
    serverGroupNameLabel: "Nazwa grupy",
    serverGroupNamePlaceholder: "Moja grupa Relay",
    serverGroupServersLabel: "Relaye",
    saveServerGroup: "Zapisz grupÄ",
    serverGroupMustHaveServer:
      "Grupa Relay musi zawieraÄ co najmniej jeden Relay.",
    relayDrift: {
        bannerDifferentRelayTitle: 'UsÅuga w tle jest poÅÄczona z innym Relay',
        bannerNeedsAuthTitle: 'UsÅuga w tle musi zalogowaÄ siÄ do tego Relay',
        bannerNeedsAuthDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `Aplikacja uÅ¼ywa ${activeRelayUrl}, ale usÅuga w tle nadal potrzebuje zatwierdzenia lub logowania.`,
        bannerAccountMismatchTitle: 'UsÅuga w tle jest zalogowana na innym koncie',
        bannerAccountMismatchDescription: ({ relay, account, appAccount }: { relay: string; account: string; appAccount: string }) => `Ten komputer jest poÅÄczony z ${relay} jako ${account}, a nie ${appAccount}.`,
        bannerNotConfiguredTitle: 'UsÅuga w tle nie jest jeszcze poÅÄczona z tym Relay',
        bannerNotConfiguredDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) => `Aplikacja uÅ¼ywa ${activeRelayUrl}, ale ten komputer nie zakoÅczyÅ jeszcze ÅÄczenia usÅugi w tle.`,
        bannerNotInstalledTitle: 'UsÅuga w tle nie jest zainstalowana dla tego Relay',
        bannerNotInstalledDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `Aplikacja uÅ¼ywa ${activeRelayUrl}, ale ten komputer nadal musi zainstalowaÄ usÅugÄ w tle dla tego Relay.`,
        bannerNotRunningTitle: 'UsÅuga w tle jest zainstalowana, ale nie dziaÅa',
        bannerNotRunningDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `Aplikacja uÅ¼ywa ${activeRelayUrl}, ale usÅuga w tle jest zatrzymana i trzeba jÄ ponownie uruchomiÄ.`,
        repairAction: 'PoÅÄcz usÅugÄ w tle z tym Relay',
        connectHereAction: 'PoÅÄcz tu ten komputer',
        connectedElsewhere: ({ relay }: { relay: string }) => `Ten komputer jest poÅÄczony z ${relay}.`,
        connectedElsewhereAs: ({ relay, account }: { relay: string; account: string }) => `Ten komputer jest poÅÄczony z ${relay} jako ${account}.`,
        serviceConnectedElsewhere: ({ relay }: { relay: string }) => `UsÅuga w tle jest poÅÄczona z ${relay}.`,
        progressTitle: 'ÅÄczenie usÅugi w tle z tym Relay',
        progressStepPrepare: 'Przygotuj usÅugÄ w tle',
        progressStepAuthenticate: 'DokoÅcz logowanie i zatwierdzanie',
        statusUnknown: 'Nieznany',
    },
    retention: {
      title: "Polityka retencji",
      summary: "Podsumowanie",
      keepForever: "Bez automatycznego usuwania",
      automaticDeletionEnabled: "Automatyczne usuwanie jest wÅÄczone",
      detailsUnavailable: "Automatyczne usuwanie jest wÅÄczone, ale ten klient nie moÅ¼e wyÅwietliÄ wszystkich aktywnych zasad",
      singlePolicySummary: ({ domain, policy }: { domain: string; policy: string }) => `${domain}: ${policy}`,
      relayCleanupSummary: ({ policies }: { policies: string }) => `Ten relay usuwa ${policies}.`,
      relayCleanupAfterDays: ({ domain, count }: { domain: string; count: number }) => `${domain} po ${count} ${plural({ count, one: 'dniu', few: 'dniach', many: 'dniach' })}`,
      relayCleanupInactiveSessionsAfterDays: ({ count }: { count: number }) => `nieaktywne sesje po ${count} ${plural({ count, one: 'dniu', few: 'dniach', many: 'dniach' })}`,
      deleteInactiveSessionsDays: ({ count }: { count: number }) => `Usuwa nieaktywne sesje po ${count} ${plural({ count, one: 'dniu', few: 'dniach', many: 'dniach' })}.`,
      deleteOlderThanDays: ({ count }: { count: number }) => `Usuwa dane po ${count} ${plural({ count, one: 'dniu', few: 'dniach', many: 'dniach' })}.`,
      sessionNotice: ({ count }: { count: number }) => `Ten serwer usuwa nieaktywne sesje po ${count} ${plural({ count, one: 'dniu', few: 'dniach', many: 'dniach' })} bezczynnoÅci.`,
      sessions: "Sesje",
      sessionMessages: "Transkrypcje sesji",
      sidechainMessages: "Transkrypcje podagentÃ³w",
      accountChanges: "Zmiany konta",
      voiceSessionLeases: "Dzierzawy sesji glosowych",
      feedItems: "Elementy kanalu",
      sessionShareAccessLogs: "Logi dostepu do udostepnionych sesji",
      publicShareAccessLogs: "Logi dostepu do publicznych udostepnien",
      terminalAuthRequests: "Zadania uwierzytelnienia terminala",
      accountAuthRequests: "Zadania uwierzytelnienia konta",
      authPairingSessions: "Sesje parowania uwierzytelniania",
      repeatKeys: "Klucze powtorzen",
      globalLocks: "Blokady globalne",
      automationRuns: "Uruchomienia automatyzacji",
      automationRunEvents: "Zdarzenia uruchomien automatyzacji",
    },
    multiServerView: {
      title: "RÃ³wnolegÅy widok wielu Relay",
      footer: "Wybierz, czy ÅÄczyÄ wiele Relay w jednej liÅcie sesji.",
      enableTitle: "WÅÄcz widok rÃ³wnolegÅy",
      enableSubtitle: "Pokazuj razem sesje z wybranych Relay",
      presentationTitle: "Tryb prezentacji",
      presentation: {
        flatWithBadges: "PÅaska lista z odznakami Relay",
        groupedByServer: "Pogrupowane wedÅug Relay",
      },
    },
  },

  sessionTags: {
    searchOrAddPlaceholder: "Szukaj lub dodaj tagi",
    editTagsLabel: "Edytuj tagi",
    noTagsFound: "Brak tagÃ³w",
    newTagItem: "Nowy tagâ¦",
    newTagTitle: "Nowy tag",
    newTagMessage: "Wpisz nazwÄ nowego tagu.",
    newTagConfirm: "Dodaj",
  },

  sessionDrafts: {
    sectionTitle: 'Wersje robocze', badge: 'Wersja robocza', untitled: 'Wersja bez tytuÅu', continueEditing: 'Kontynuuj edycjÄ', startAnother: 'Rozpocznij nowÄ', startedOpen: "Sesja rozpoczÄta Â· OtwÃ³rz",
    status: { offline: 'Poza sieciÄ', syncing: 'Synchronizowanie', conflict: 'Konflikt', machineUnavailable: 'Maszyna niedostÄpna', attachmentNeedsAttention: 'ZaÅÄcznik wymaga uwagi', starting: 'Uruchamianie', startFailed: 'Nie udaÅo siÄ uruchomiÄ' },
    error: { title: 'BÅÄd szkicu', storageDescription: 'Nie udaÅo siÄ zapisaÄ tego szkicu na tym urzÄdzeniu. Skopiuj tekst w bezpieczne miejsce, zanim wyjdziesz; zapis zostanie ponowiony przy nastÄpnej edycji.', encryptionDescription: "To urzÄdzenie nie mogÅo zsynchronizowaÄ szkicu.", showDetailsHint: 'Pokazuje, dlaczego ten szkic ma bÅÄd' },
    new: { action: 'Nowa wersja robocza' }, delete: { action: 'UsuÅ wersjÄ roboczÄ', confirmTitle: 'UsunÄÄ wersjÄ roboczÄ?', confirmDescription: 'Ta wersja robocza zostanie usuniÄta z Twoich urzÄdzeÅ.' },
    conflict: { title: 'Konflikt wersji roboczej', description: 'To pole zmieniono na innym urzÄdzeniu.', mine: 'Na tym urzÄdzeniu', synced: 'Zsynchronizowane', useSynced: 'UÅ¼yj zsynchronizowanej', keepDevice: 'Zachowaj z urzÄdzenia', copyMine: 'Kopiuj mojÄ', copied: 'Skopiowano', copyFailed: 'Nie udaÅo siÄ skopiowaÄ', field: { text: 'Tekst', mentions: 'Wzmianki', attachments: 'ZaÅÄczniki', recipient: 'Odbiorca', agentContinuation: 'Kontynuacja agenta', executionRunDelivery: 'Dostarczenie wykonania' } },
  },
  sessionsList: {
    serverHeader: ({ server }: { server: string }) => `Serwer: ${server}`,
    storagePersistedTab: "Happier",
    storageDirectTab: "BezpoÅrednie",
    renameWorkspace: 'ZmieÅ nazwÄ przestrzeni roboczej',
    renameWorkspacePromptTitle: 'ZmieÅ nazwÄ przestrzeni roboczej',
    renameWorkspacePromptPlaceholder: 'WprowadÅº nazwÄ...',
    resetWorkspaceName: 'Resetuj nazwÄ',
    viewOptions: 'Opcje widoku',
    searchSessions: 'Szukaj sesji',
    searchSessionsPlaceholder: 'Szukaj sesji...',
    filterByTags: 'Filtruj wedÅug tagÃ³w',
    folders: 'Foldery',
    addFolder: 'Dodaj folder',
    addFolderPromptTitle: 'Dodaj folder',
    addSubfolder: 'Dodaj podfolder',
    addSubfolderPromptTitle: 'Dodaj podfolder',
    folderNamePlaceholder: 'Nazwa folderu',
    renameFolder: 'ZmieÅ nazwÄ folderu',
    renameFolderPromptTitle: 'ZmieÅ nazwÄ folderu',
    moveFolder: 'PrzenieÅ folder',
    deleteFolder: 'UsuÅ folder',
    deleteFolderPromptTitle: 'UsuÅ folder',
    deleteFolderPromptDescription: 'Sesje w tym folderze pozostanÄ w obszarze roboczym.',
    newSessionInFolder: 'Nowa sesja w folderze',
    clearFolderFocus: 'WyczyÅÄ fokus folderu',
    folderVisibility: 'WidocznoÅÄ folderÃ³w',
    folderViewTree: 'Widok folderÃ³w',
    folderViewOff: 'Ukryj foldery',
    folderSortMode: 'KolejnoÅÄ folderÃ³w',
    folderSortFoldersFirst: 'Foldery najpierw',
    folderSortFoldersFirstDescription: 'Pokazuj foldery przed sesjami w kaÅ¼dej grupie.',
    folderSortMixed: 'Wymieszane z sesjami',
    folderSortMixedDescription: 'Zachowaj niestandardowÄ kolejnoÅÄ folderÃ³w i sesji.',
    folderSortMixedDisabledInDateMode: 'Mieszana kolejnoÅÄ folderÃ³w jest dostÄpna w trybie kolejnoÅci niestandardowej.',
    filters: 'Filtry',
    moveToFolder: 'PrzenieÅ do folderu',
    moveToWorkspaceRoot: 'Katalog gÅÃ³wny przestrzeni roboczej',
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
        dragA11yBlockedDateOrderingMode: 'KolejnoÅciÄ sesji steruje bieÅ¼Äce sortowanie wedÅug daty.',
        selectionSelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionA11ySelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionCheckboxA11yLabel: 'Wybierz sesjÄ',
        selectionSelectAction: 'Wybierz',
        selectionSelectAllVisible: 'Wybierz wszystkie',
        selectionSelectAllVisibleA11yLabel: 'Wybierz wszystkie widoczne sesje',
        selectionAddTags: 'Dodaj tagi',
        selectionRemoveTags: 'UsuÅ tagi',
        selectionSetTags: 'Ustaw tagi',
        selectionKeepInAttention: 'Zostaw w sekcji Wymaga uwagi',
        selectionRemoveFromAttention: 'UsuÅ z sekcji Wymaga uwagi',
        selectionAddTagsPromptTitle: 'Dodaj tagi',
        selectionRemoveTagsPromptTitle: 'UsuÅ tagi',
        selectionSetTagsPromptTitle: 'Ustaw tagi',
        selectionTagsPromptMessage: 'Oddziel tagi przecinkami.',
        selectionTagsPlaceholder: 'tag-jeden, tag-dwa',
        selectionCancelA11yLabel: 'Anuluj zaznaczenie sesji',
        selectionProgress: ({ completed, total }: { completed: number; total: number }) => `${completed} of ${total} complete`,
        selectionCancelRunningA11yLabel: 'Anuluj dziaÅanie na zaznaczonych sesjach',
        selectionResult: ({ succeeded, failed, skipped }: { succeeded: number; failed: number; skipped: number }) => `${succeeded} succeeded, ${failed} failed, ${skipped} skipped`,
        selectionDismissResultA11yLabel: 'Zamknij wynik dziaÅania na zaznaczonych sesjach',
        selectionConfirm: ({ action, count }: { action: string; count: number }) => `${action} ${count} selected ${count === 1 ? 'session' : 'sessions'}?`,
        selectionConfirmA11yLabel: ({ action }: { action: string }) => `Confirm ${action}`,
        selectionMoveSheetSourceLabel: ({ count }: { count: number }) => `${count} selected ${count === 1 ? 'session' : 'sessions'}`,
        orderingMode: {
            title: 'KolejnoÅÄ sesji',
            description: 'Wybierz rÄcznÄ kolejnoÅÄ albo stabilne sortowanie wedÅug daty.',
            custom: 'Custom order',
            created: 'Sort by created date',
            updated: 'Sort by last activity',
        },
    attentionSectionTitle: 'Wymaga uwagi',
    reminders: {
      due: 'Czas na przypomnienie',
      title: 'Przypomnij mi', inOneHour: 'Za 1 godzinÄ', inThreeHours: 'Za 3 godziny',
      tomorrowMorning: 'Jutro rano', nextWeek: 'W przyszÅym tygodniu', custom: 'Wybierz datÄ i godzinÄâ¦',
      customTitle: 'Wybierz datÄ i godzinÄ', customMessage: 'Wpisz lokalnÄ datÄ i godzinÄ',
      customPlaceholder: '2026-09-08 09:00', futureTimeRequired: 'Wybierz czas w przyszÅoÅci.',
      dateLabel: 'Data', timeLabel: 'Godzina', addToPresets: 'Dodaj do ustawieÅ',
      datePlaceholder: 'RRRR-MM-DD', hourLabel: 'godz.', minuteLabel: 'min',
      setReminder: 'Ustaw przypomnienie',
      remove: 'UsuÅ przypomnienie',
      presetPreviewUnavailable: 'Wybierz prawidÅowy przyszÅy czas, aby zobaczyÄ podglÄd.',
      managePresets: 'ZarzÄdzaj ustawieniami', managePresetsMessage: 'Zmieniaj nazwy, kolejnoÅÄ lub usuwaj zapisane przypomnienia.',
      presetName: 'Nazwa ustawienia', movePresetUp: 'PrzenieÅ wyÅ¼ej', movePresetDown: 'PrzenieÅ niÅ¼ej',
      noPresets: 'Brak zapisanych ustawieÅ', noPresetsMessage: 'Zapisz je przy nastÄpnym niestandardowym przypomnieniu.',
    },
    appearance: {
      setColor: 'Ustaw kolor',
      customColor: 'WÅasny kolorâ¦',
      customColorTitle: 'WÅasny kolor',
      customColorMessage: 'Wybierz odcieÅ lub wpisz wartoÅÄ szesnastkowÄ.',
      invalidColor: 'UÅ¼yj wartoÅci szesnastkowej, np. #3A7BD5.',
      removeColor: 'UsuÅ kolor',
      inheritedFromProject: 'Z projektu',
      customColorLabel: ({ hex }: { hex: string }) => `WÅasny kolor ${hex}`,
      colors: { blue: 'Niebieski', green: 'Zielony', orange: 'PomaraÅczowy', yellow: 'Å»Ã³Åty', red: 'Czerwony', indigo: 'Indygo', purple: 'Fioletowy' },
    },
    workingSectionTitle: 'Pracuje',
    hideInactiveSessions: 'Ukryj nieaktywne sesje',
    showInactiveSessions: 'PokaÅ¼ nieaktywne sesje',
  },

  directSessions: {
    browseTitle: "PrzeglÄdaj sesje dostawcy",
    browseOpenExisting: "PrzeglÄdaj sesje dostawcy",
    browseActionSubtitle: "Wybierz maszynÄ, dostawcÄ i sesjÄ, aby otworzyÄ jÄ tutaj.",
    browseFiltersTitle: "Wybierz ÅºrÃ³dÅo",
    browseMachines: "Maszyny",
    browseProviders: "Dostawcy",
    browseSources: "Å¹rÃ³dÅa",
    browseSourceCodexUserHome: "MÃ³j katalog Codex",
    browseSourceCodexConnectedServices: ({ service }: { service: string }) => `${service} connected services`,
    browseSourceClaudeDefault: "DomyÅlna konfiguracja Claude",
    browseSourceOpenCodeDefault: "DomyÅlny serwer OpenCode",
    browseSourceAcpAgentSessions: 'Sesje agenta',
    browseSourcePiDefault: "DomyÅlny katalog agenta Pi",
    browseCandidates: "DostÄpne sesje",
    browseNoMachines: "Na razie nie ma dostÄpnych maszyn dla sesji bezpoÅrednich.",
    browseNoCandidates: "Nie znaleziono sesji dostawcy dla tej maszyny i dostawcy.",
    browseActivityRunning: "Uruchomiona",
        browseActivityRunningNow: "Uruchomiona teraz",
    browseActivityRecent: "Niedawna",
    browseActivityIdle: "Bezczynna",
    browseActivityUnknown: "Nieznana",
        browseSearchPlaceholder: "Szukaj sesjiâ¦",
        browseNoSearchResults: "Å»adna sesja nie pasuje jeszcze do tego wyszukiwania.",
    browseLoadMore: "Wczytaj wiÄcej sesji",
    browseFailedToLoad: "Nie udaÅo siÄ wczytaÄ sesji dostawcy.",
    browseLinkFailed: "Nie udaÅo siÄ poÅÄczyÄ wybranej sesji dostawcy.",
    deleteCandidateActionsAccessibilityLabel: ({ title }: { title: string }) => `WiÄcej dziaÅaÅ dla ${title}`,
    deleteCandidateConfirmTitle: "UsunÄÄ sesjÄ dostawcy?",
    deleteCandidateConfirmMessage: ({ title, provider }: { title: string; provider: string }) => `UsunÄÄ â${title}â z ${provider}? Tej operacji nie moÅ¼na cofnÄÄ.`,
    deleteCandidateFailed: "Nie udaÅo siÄ usunÄÄ sesji dostawcy.",
  },

    workspacePresentation: {
        checkoutKinds: {
            primary: 'GÅÃ³wny checkout',
            git_worktree: 'Worktree Git',
        },
    },
    sourceControlWorkspace: {
        createTitle: 'UtwÃ³rz poÅÄczony obszar roboczy',
        createSubtitle: 'Dodaj ten checkout do poÅÄczonego obszaru roboczego i otwÃ³rz jego ustawienia.',
        otherCheckoutsTitle: 'Inne checkouty',
        unlinkedWorktreesTitle: 'NiepoÅÄczone worktree\'y',
        createSessionInWorktreeTitle: 'UtwÃ³rz tutaj sesjÄ',
        adoptWorktreeTitle: 'Dodaj worktree do obszaru roboczego',
    },

	  sessionInfo: {
	    // Used by Session Info screen (app/(app)/session/[id]/info.tsx)
	    title: "Informacje o sesji",
	    killSession: "ZakoÅcz sesjÄ",
    killSessionConfirm: "Czy na pewno chcesz zakoÅczyÄ tÄ sesjÄ?",
    stopSession: "Zatrzymaj sesjÄ",
    stopSessionConfirm: "Czy na pewno chcesz zatrzymaÄ tÄ sesjÄ?",
    stopSessionControlUnavailable: "Happier nie moÅ¼e poÅÄczyÄ siÄ ze sterowaniem sesjÄ. Upewnij siÄ, Å¼e maszyna sesji i daemon sÄ online, a nastÄpnie sprÃ³buj ponownie.",
    archiveSession: "Zarchiwizuj sesjÄ",
    archiveSessionConfirm: "Czy na pewno chcesz zarchiwizowaÄ tÄ sesjÄ?",
    workspaceTitle: "Obszar roboczy",
    workspaceLabel: "Obszar roboczy",
    linkWorkspaceTitle: "PoÅÄcz ten obszar roboczy",
    linkWorkspaceSubtitle: "UtwÃ³rz poÅÄczony obszar roboczy z tej ÅcieÅ¼ki sesji i otwÃ³rz jego ustawienia.",
    openWorkspaceTitle: "OtwÃ³rz obszar roboczy",
    openWorkspaceSubtitle: "OtwÃ³rz szczegÃ³Åy i ustawienia poÅÄczonego obszaru roboczego.",
    createWorktreeTitle: "UtwÃ³rz worktree",
    createWorktreeSubtitle: "Uruchom nowÄ sesjÄ, ktÃ³ra utworzy Git worktree w tym poÅÄczonym obszarze roboczym.",
    locationLabel: "Lokalizacja",
    checkoutLabel: "Wybrany checkout",
    happySessionIdCopied: "ID sesji Happier skopiowane do schowka",
    failedToCopySessionId: "Nie udaÅo siÄ skopiowaÄ ID sesji Happier",
    happySessionId: "ID sesji Happier",
    claudeCodeSessionId: "ID sesji Claude Code",
    claudeCodeSessionIdCopied: "ID sesji Claude Code skopiowane do schowka",
    aiProfile: "Profil AI",
    aiProvider: "Dostawca AI",
    failedToCopyClaudeCodeSessionId:
      "Nie udaÅo siÄ skopiowaÄ ID sesji Claude Code",
    codexSessionId: "ID sesji Codex",
    codexSessionIdCopied: "ID sesji Codex skopiowane do schowka",
    failedToCopyCodexSessionId: "Nie udaÅo siÄ skopiowaÄ ID sesji Codex",
    opencodeSessionId: "ID sesji OpenCode",
    opencodeSessionIdCopied: "ID sesji OpenCode skopiowane do schowka",
    auggieSessionId: "ID sesji Auggie",
    auggieSessionIdCopied: "ID sesji Auggie skopiowane do schowka",
    geminiSessionId: "ID sesji Gemini",
    geminiSessionIdCopied: "ID sesji Gemini skopiowane do schowka",
    qwenSessionId: "ID sesji Qwen Code",
    qwenSessionIdCopied: "ID sesji Qwen Code skopiowane do schowka",
    kimiSessionId: "ID sesji Kimi",
    kimiSessionIdCopied: "ID sesji Kimi skopiowane do schowka",
    kiloSessionId: "ID sesji Kilo",
    kiloSessionIdCopied: "ID sesji Kilo skopiowane do schowka",
    kiroSessionId: "ID sesji Kiro",
    kiroSessionIdCopied: "ID sesji Kiro skopiowane do schowka",
    devinSessionId: "ID sesji Devin",
    devinSessionIdCopied: "ID sesji Devin skopiowane do schowka",
    agySessionId: "ID sesji Agy",
    agySessionIdCopied: "ID sesji Agy skopiowane do schowka",
    fxSessionId: "ID sesji FX",
    fxSessionIdCopied: "ID sesji FX skopiowane do schowka",
    droidSessionId: "ID sesji Factory Droid",
    codebuddySessionId: "ID sesji CodeBuddy",
    droidSessionIdCopied: "ID sesji Factory Droid skopiowane do schowka",
    codebuddySessionIdCopied: "ID sesji CodeBuddy skopiowane do schowka",
    customAcpSessionId: "ID sesji niestandardowego ACP",
    grokSessionId: "ID sesji Grok",
    grokSessionIdCopied: "ID sesji Grok skopiowane do schowka",
    customAcpSessionIdCopied: "ID sesji niestandardowego ACP skopiowane do schowka",
    piSessionId: "ID sesji Pi",
    piSessionIdCopied: "ID sesji Pi skopiowane do schowka",
    copilotSessionId: "ID sesji Copilot",
    copilotSessionIdCopied: "ID sesji Copilot skopiowano do schowka",
    cursorSessionId: "ID sesji Cursor",
    cursorSessionIdCopied: "ID sesji Cursor skopiowano do schowka",
    metadataCopied: "Metadane skopiowane do schowka",
    failedToCopyMetadata: "Nie udaÅo siÄ skopiowaÄ metadanych",
    failedToKillSession: "Nie udaÅo siÄ zakoÅczyÄ sesji",
    failedToStopSession: "Nie udaÅo siÄ zatrzymaÄ sesji",
    failedToArchiveSession: "Nie udaÅo siÄ zarchiwizowaÄ sesji",
    connectionStatus: "Status poÅÄczenia",
    created: "Utworzono",
    lastUpdated: "Ostatnia aktualizacja",
    sequence: "Sekwencja",
    quickActions: "Szybkie akcje",
    markSessionRead: "Oznacz jako przeczytanÄ",
    markSessionReadSubtitle: "WyczyÅÄ nieprzeczytanÄ uwagÄ dla tej sesji",
    markSessionUnread: "Oznacz jako nieprzeczytanÄ",
    markSessionUnreadSubtitle: "Zostaw tÄ sesjÄ na liÅcie nieprzeczytanych",
    keepInAttention: "Zostaw w sekcji Wymaga uwagi",
    keepInAttentionSubtitle: "Zostanie tutaj nawet po przeczytaniu",
    removeFromAttention: "UsuÅ z sekcji Wymaga uwagi",
    removeFromAttentionSubtitle: "Po przeczytaniu znÃ³w zejdzie niÅ¼ej na liÅcie",
    executionRunsSubtitle: "Zobacz uruchomienia tej sesji",
    automationsTitle: "Automatyzacje",
    automationsSubtitle: "ZarzÄdzaj zaplanowanymi wiadomoÅciami dla tej sesji",
    viewSessionLogTitle: "Zobacz log sesji",
    viewSessionLogSubtitle: "OtwÃ³rz podglÄd koÅcÃ³wki logu na Å¼ywo dla tej sesji",
    pinSession: "Przypnij sesjÄ",
        unpinSession: "Odepnij sesjÄ",
        pinLimitExceeded: ({ count }: { count: number }) => `MoÅ¼esz przypiÄÄ maksymalnie ${count.toLocaleString()} sesji. Odepnij innÄ sesjÄ i sprÃ³buj ponownie.`,
    copyResumeCommand: "Kopiuj komendÄ wznowienia",
    resumeCommand: ({ sessionId }: { sessionId: string }) =>
      `happier resume ${sessionId}`,
    viewMachine: "Zobacz maszynÄ",
    viewMachineSubtitle: "Zobacz szczegÃ³Åy maszyny i sesje",
    killSessionSubtitle: "Natychmiastowo zakoÅcz sesjÄ",
    stopSessionSubtitle: "Zatrzymaj proces sesji",
    archiveSessionSubtitle: "PrzenieÅ tÄ sesjÄ do Archiwum",
    archivedSessions: "Zarchiwizowane sesje",
    inactiveAndArchivedSessions: "Nieaktywne i zarchiwizowane sesje",
    unarchiveSession: "PrzywrÃ³Ä z archiwum",
    unarchiveSessionConfirm: "Czy na pewno chcesz przywrÃ³ciÄ tÄ sesjÄ z archiwum?",
    unarchiveSessionSubtitle: "PrzenieÅ tÄ sesjÄ z powrotem do Inaktywnych",
    failedToUnarchiveSession: "Nie udaÅo siÄ przywrÃ³ciÄ sesji z archiwum",
    metadata: "Metadane",
    host: "Host (nazwa)",
    path: "ÅcieÅ¼ka",
    operatingSystem: "System operacyjny",
    processId: "ID procesu",
    happyHome: "Katalog domowy Happier",
    attachFromTerminal: "DoÅÄcz z terminala",
    tmuxTarget: "Cel tmux",
    tmuxFallback: "Fallback tmux",
    copyMetadata: "Kopiuj metadane",
    copyDebugInformation: "Kopiuj informacje",
    sessionInformation: "Informacje o sesji",
    happierSessionId: "ID sesji Happier",
    providerSessionId: ({ provider }: { provider: string }) => `ID sesji ${provider}`,
    debugInformationCopyLabel: "Informacje",
    providerSessionLogs: ({ provider }: { provider: string }) => `Logi sesji ${provider}`,
    agentState: "Stan agenta",
    rawJsonDevMode: "Surowy JSON (tryb deweloperski)",
    sessionStatus: "Status sesji",
    fullSessionObject: "PeÅny obiekt sesji",
    controlledByUser: "Kontrolowany przez uÅ¼ytkownika",
    pendingRequests: "OczekujÄce Å¼Ädania",
    activity: "AktywnoÅÄ",
    thinking: "MyÅli",
    thinkingSince: "MyÅli od",
    thinkingLevel: "Poziom myÅlenia",
    peerReportFrom: ({ name }: { name: string }) => `Raport od ${name}`,
    peerMessageFrom: ({ name }: { name: string }) => `WiadomoÅÄ od ${name}`,
    peerUnnamedSender: "innego agenta",
    cliVersion: "Wersja CLI",
    cliVersionOutdated: "Wymagana aktualizacja CLI",
    cliVersionOutdatedMessage: ({
      currentVersion,
      requiredVersion,
    }: {
      currentVersion: string;
      requiredVersion: string;
    }) =>
      `Zainstalowana wersja ${currentVersion}. Zaktualizuj do ${requiredVersion} lub nowszej`,
    updateCliInstructions:
      "ProszÄ uruchomiÄ happier self update",
    deleteSession: "UsuÅ sesjÄ",
    deleteSessionSubtitle: "Trwale usuÅ tÄ sesjÄ",
    deleteSessionConfirm: "UsunÄÄ sesjÄ na staÅe?",
    deleteSessionWarning:
      "Ta operacja jest nieodwracalna. Wszystkie wiadomoÅci i dane powiÄzane z tÄ sesjÄ zostanÄ trwale usuniÄte.",
    stopAndDeleteSession: "Zatrzymaj i usuÅ",
    stopAndDeleteSessionWarning: "Spowoduje to zatrzymanie sesji i trwaÅe usuniÄcie wszystkich jej wiadomoÅci i danych. Tej operacji nie moÅ¼na cofnÄÄ.",
    failedToDeleteSession: "Nie udaÅo siÄ usunÄÄ sesji",
    sessionDeleted: "Sesja zostaÅa pomyÅlnie usuniÄta",
    manageSharing: "ZarzÄdzanie udostÄpnianiem",
    manageSharingSubtitle:
      "UdostÄpnij tÄ sesjÄ znajomym lub utwÃ³rz publiczny link",
    renameSession: "ZmieÅ nazwÄ sesji",
    renameSessionSubtitle: "ZmieÅ wyÅwietlanÄ nazwÄ tej sesji",
    renameSessionPlaceholder: "WprowadÅº nazwÄ sesji...",
    forkSession: "UtwÃ³rz gaÅÄÅº sesji",
    forkSessionSubtitle: "UtwÃ³rz nowÄ sesjÄ z najnowszego kontekstu",
    newSessionSameSetup: "Nowa sesja z tÄ samÄ konfiguracjÄ",
    newSessionSameSetupSubtitle: "UÅ¼yj ponownie maszyny, folderu, silnika, modelu i opcji tej sesji.",
    failedToRenameSession: "Nie udaÅo siÄ zmieniÄ nazwy sesji",
    failedToMarkSessionRead: "Nie udaÅo siÄ oznaczyÄ sesji jako przeczytanej",
    failedToMarkSessionUnread: "Nie udaÅo siÄ oznaczyÄ sesji jako nieprzeczytanej",
    sessionRenamed: "PomyÅlnie zmieniono nazwÄ sesji",
  },

  components: {
    emptyMainScreen: {
      // Used by SessionGettingStartedGuidance component
      readyToCode: "Gotowy do kodowania?",
      installCli: "Zainstaluj Happier CLI",
      runIt: "Uruchom je",
      scanQrCode: "Zeskanuj kod QR",
      openCamera: "OtwÃ³rz kamerÄ",
      runCommand: "$ happier",
    },
    emptyMessages: {
      noMessagesYet: "Brak wiadomoÅci",
      created: ({ time }: { time: string }) => `Utworzono ${time}`,
    },
    emptySessionsTablet: {
      noActiveSessions: "Brak aktywnych sesji",
      startNewSessionDescription:
        "Rozpocznij nowÄ sesjÄ na dowolnej z poÅÄczonych maszyn.",
      startNewSessionButton: "Rozpocznij nowÄ sesjÄ",
      openTerminalToStart:
        "OtwÃ³rz nowy terminal na komputerze, aby rozpoczÄÄ sesjÄ.",
    },
  },

  zen: {
    title: "Zen",
    add: {
      placeholder: "Co trzeba zrobiÄ?",
    },
    home: {
      noTasksYet: "Brak zadaÅ. Stuknij +, aby dodaÄ.",
    },
    view: {
      workOnTask: "Pracuj nad zadaniem",
      clarify: "Doprecyzuj",
      delete: "UsuÅ",
      linkedSessions: "PowiÄzane sesje",
      tapTaskTextToEdit: "Stuknij tekst zadania, aby edytowaÄ",
    },
  },

  agentInput: {
      keepKeyboard: { label: "Nie zamykaj klawiatury po wysÅaniu" },
      historyPosition: ({ index, total }: { index: number; total: number }) => `${index} z ${total}`,
      sendOptions: {
          title: "Opcje wysyÅania",
          sendAndStartAnother: "WyÅlij i rozpocznij kolejnÄ",
          sendAndOpen: "WyÅlij i otwÃ³rz sesjÄ",
          queue: "Dodaj do kolejki",
          hint: "Przytrzymaj, aby wybraÄ sposÃ³b wysÅania",
      },
      chipPicker: {
          selectedOptionAccessibilityLabel: ({ option }: { option: string }) => `${option}. Wybrano.`,
      },
    suggestionGroups: {
      files: 'Pliki',
      plugins: 'Wtyczki',
      sessions: 'Sesje',
      skills: 'UmiejÄtnoÅci',
      commands: 'Polecenia',
    },
    nonSteerableSend: {
      title: 'Agent jest zajÄty',
      modeChangeMessage: 'Zmiany trybu uprawnieÅ nie moÅ¼na zastosowaÄ do trwajÄcej tury.',
      providerConfigMessage: 'Zmiany tego ustawienia dostawcy nie moÅ¼na zastosowaÄ do trwajÄcej tury.',
      specialCommandMessage: 'Tego polecenia nie moÅ¼na wykonaÄ podczas aktywnej tury.',
      interruptAndSend: 'Przerwij i wyÅlij teraz',
      applySettingAndSteer: 'Zastosuj ustawienie i steruj teraz',
      applyNamedSettingAndSteer: ({ setting, value }: { setting: string; value: string }) => `Zastosuj ${setting} â ${value} i steruj teraz`,
      steerWithoutApplying: 'Steruj teraz bez stosowania (zastosuje siÄ przy nastÄpnej wiadomoÅci)',
      queueForAfterTurn: 'Dodaj do kolejki po turze',
    },
    dropToAttach: "UpuÅÄ, aby doÅÄczyÄ pliki",
    providerUsage: {
      title: "UÅ¼ycie dostawcy",
      titleForProvider: ({ provider }: { provider: string }) => `UÅ¼ycie ${provider}`,
      activeAccount: ({ account }: { account: string }) => `Konto: ${account}`,
      accessibilityLabel: ({ value }: { value: string }) =>
        `UÅ¼ycie dostawcy: ${value}`,
      remaining: ({ percent }: { percent: string }) => `pozostaÅo ${percent}`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `pozostaÅo ${percent} Â· reset za ${reset}`,
      usedCount: ({ used, limit }: { used: string; limit: string }) =>
        `${used}/${limit} uÅ¼yto`,
      duration: {
        now: "teraz",
        outdated: "nieaktualne",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}d ${hours}g`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}g ${minutes}m`,
        hours: ({ hours }: { hours: number }) => `${hours}g`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}m`,
      },
    },
    usageOverflow: {
      accessibilityLabel: "PokaÅ¼ ukryte szczegÃ³Åy uÅ¼ycia",
    },
    envVars: {
      title: "Zmienne Årodowiskowe",
      titleWithCount: ({ count }: { count: number }) =>
        `Zmienne Årodowiskowe (${count})`,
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
      title: "TRYB UPRAWNIEÅ",
      effectiveLabel: ({ label }: { label: string }) => `ObowiÄzuje: ${label}`,
      nativeModeOverrides: ({ mode }: { mode: string }) => `Tryb agenta ${mode} ma pierwszeÅstwo przed tym ustawieniem uprawnieÅ. UsuÅ wybÃ³r trybu, aby uÅ¼yÄ ustawienia uprawnieÅ.`,
            usePermissionSetting: 'UÅ¼yj ustawienia uprawnieÅ',
      default: "DomyÅlny",
      readOnly: "Tylko do odczytu",
      acceptEdits: "Akceptuj edycje",
      safeYolo: "Auto",
      yolo: "YOLO",
      plan: "Tryb planowania",
      bypassPermissions: "Tryb YOLO",
      badgeAccept: "Akceptuj",
      badgePlan: "Plan",
      badgeReadOnly: "Tylko do odczytu",
      badgeSafeYolo: "Auto",
      badgeYolo: "YOLO",
      badgeAcceptAllEdits: "Akceptuj wszystkie edycje",
      badgeBypassAllPermissions: "OmiÅ wszystkie uprawnienia",
      badgePlanMode: "Tryb planowania",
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
      on: "Indeksowanie: wÅÄczone",
      off: "Indeksowanie: wyÅÄczone",
    },
      model: {
        title: "MODEL",
        useCliSettings: "UÅ¼yj ustawieÅ CLI",
        configureInCli: "Skonfiguruj modele w ustawieniach CLI",
        running: ({ model }: { model: string }) => `Uruchomiony: ${model}`,
        lastUsed: ({ model }: { model: string }) => `Ostatnio uÅ¼ywany: ${model}`,
        lastReported: ({ model }: { model: string }) => `Ostatnio zgÅoszony: ${model}`,
        applyTimingNextMessage: "ObowiÄzuje od nastÄpnej wiadomoÅci",
        applyTimingNewSession: "ObowiÄzuje po rozpoczÄciu nowej sesji",
        selectedForResume: "Wybrany model zostanie uÅ¼yty po wznowieniu tej sesji.",
        extendedContextToggleLabel: 'Kontekst 1M',
        extendedContextToggleDescription: 'UÅ¼yj rozszerzonego okna kontekstu 1M tokenÃ³w dla tego modelu.',
        extendedContextLabel: ({ model }: { model: string }) => `${model} (1M)`,
        customDescription: "UÅ¼yj id modelu, ktÃ³rego nie ma na liÅcie.",
        customPromptBody: "Wpisz id modelu",
        customPlaceholder: "np. claude-3.5-sonnet",
      },
    codexPermissionMode: {
      title: "TRYB UPRAWNIEÅ",
      default: "Ustawienia CLI",
      plan: "Tryb planowania",
      readOnly: "Tryb tylko do odczytu",
      safeYolo: "Auto",
      yolo: "YOLO",
      badgePlan: "Plan",
      badgeReadOnly: "Tylko do odczytu",
      badgeSafeYolo: "Auto",
      badgeYolo: "YOLO",
    },
    codexModel: {
      title: "MODEL CODEX",
      gpt5CodexLow: "gpt-5-codex niski",
      gpt5CodexMedium: "gpt-5-codex Åredni",
      gpt5CodexHigh: "gpt-5-codex wysoki",
      gpt5Minimal: "GPT-5 Minimalny",
      gpt5Low: "GPT-5 Niski",
      gpt5Medium: "GPT-5 Åredni",
      gpt5High: "GPT-5 Wysoki",
    },
    geminiPermissionMode: {
      title: "TRYB UPRAWNIEÅ GEMINI",
      default: "DomyÅlny",
      readOnly: "Tylko do odczytu",
      safeYolo: "Bezpieczne YOLO",
      yolo: "YOLO",
      badgeReadOnly: "Tylko do odczytu",
      badgeSafeYolo: "Bezpieczne YOLO",
      badgeYolo: "YOLO",
    },
    geminiModel: {
      title: "MODEL GEMINI",
      gemini25Pro: {
        label: "Gemini 2.5 Pro",
        description: "Najbardziej zaawansowany",
      },
      gemini25Flash: {
        label: "Gemini 2.5 Flash",
        description: "Szybki i wydajny",
      },
      gemini25FlashLite: {
        label: "Gemini 2.5 Flash Lite",
        description: "Najszybszy",
      },
    },
    context: {
      remaining: ({ percent }: { percent: number }) => `PozostaÅo ${percent}%`,
      badgeLabel: "Kontekst",
      windowTitle: "Okno kontekstu",
      usedDetail: ({
        percent,
        used,
        total,
      }: {
        percent: string;
        used: string;
        total: string;
      }) => `${percent} â¢ wykorzystano ${used}/${total} kontekstu`,
      description: "Automatycznie kompaktuje kontekst, gdy jest to potrzebne.",
    },
    suggestion: {
      fileLabel: "PLIK",
      folderLabel: "KATALOG",
    },
    mode: {
      sectionTitle: "Tryb",
      badge: ({ name }: { name: string }) => `Tryb: ${name}`,
      badgePending: ({ name }: { name: string }) => `Tryb: ${name} (oczekuje)`,
      refreshModesA11y: "OdÅwieÅ¼ tryby",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `Oczekuje: przeÅÄczanie z ${from} na ${to}`,
      currentMode: ({ name }: { name: string }) => `Aktualnie: ${name}`,
      loadingModes: "Åadowanie trybÃ³wâ¦",
      refreshingModes: "OdÅwieÅ¼anie trybÃ³wâ¦",
      useDefaultModeHint: "UÅ¼yj domyÅlnego trybu dla tego agenta.",
      startIn: ({ name }: { name: string }) => `Uruchom w: ${name}`,
      build: "Buduj",
      buildDescription: "DomyÅlne zachowanie",
      plan: "Planowanie",
      planDescription: "Najpierw pomyÅl",
    },
    acp: {
      modeSectionTitle: "Tryb",
      refreshModesA11y: "OdÅwieÅ¼ tryby",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `Oczekuje: przeÅÄczanie z ${from} na ${to}`,
      currentMode: ({ name }: { name: string }) => `Aktualnie: ${name}`,
      loadingModes: "Åadowanie trybÃ³wâ¦",
      refreshingModes: "OdÅwieÅ¼anie trybÃ³wâ¦",
      useDefaultModeHint: "UÅ¼yj domyÅlnego trybu dla tego agenta.",
      startIn: ({ name }: { name: string }) => `Uruchom w: ${name}`,
      optionsSectionTitle: "Opcje",
      currentValue: ({ value }: { value: string }) => `Aktualnie: ${value}`,
      optionOverriddenBy: ({ name }: { name: string }) => `Nadpisane przez ${name}`,
      pendingValue: ({
        current,
        requested,
      }: {
        current: string;
        requested: string;
      }) => `Oczekuje: ${current} â ${requested}`,
    },
    actionMenu: {
      title: "AKCJE",
      files: "Pliki",
      stop: "Zatrzymaj",
    },
    noMachinesAvailable: "Brak maszyn",
  },

  machineLauncher: {
    showLess: "PokaÅ¼ mniej",
    showAll: ({ count }: { count: number }) =>
      `PokaÅ¼ wszystkie (${count} ${plural({ count, one: "ÅcieÅ¼ka", few: "ÅcieÅ¼ki", many: "ÅcieÅ¼ek" })})`,
    enterCustomPath: "WprowadÅº niestandardowÄ ÅcieÅ¼kÄ",
    offlineUnableToSpawn: "Nie moÅ¼na utworzyÄ nowej sesji, offline",
  },

  sidebar: {
    sessionsTitle: "Happier",
  },

  toolView: {
    open: "OtwÃ³rz szczegÃ³Åy",
    expand: "RozwiÅ/zwiÅ",
    input: "WejÅcie",
    output: "WyjÅcie",
    payloadTruncated: "DuÅ¼y Åadunek skrÃ³cony ze wzglÄdu na wydajnoÅÄ.",
    showFullPayload: "PokaÅ¼ peÅny Åadunek",
    showLessPayload: "PokaÅ¼ mniej",
  },

  tools: {
    common: {
      more: ({ count }: { count: number }) => `+${count} wiÄcej`,
      elapsedSeconds: ({ seconds }: { seconds: string }) => `${seconds}s`,
      unknownToolTitle: "NarzÄdzie",
    },
    taskOutputView: {
      waitingForTask: "Oczekiwanie na zakoÅczenie zadania w tle.",
    },
    taskStopView: {
      stoppedCommandLabel: "Zatrzymane polecenie",
    },
    bashView: {
      backgroundNotice: "WysÅano w tÅo â ten krok nie czeka na zakoÅczenie.",
      commandDiffTitle: "Surowe polecenie",
      commandDiffHint:
        "PodglÄd polecenia ukrywa krÃ³tki prefiks czyszczenia Årodowiska, aby zachowaÄ czytelnoÅÄ. PeÅne surowe polecenie jest pokazane poniÅ¼ej.",
    },
    webFetch: {
      httpStatus: ({ status }: { status: number }) => `HTTP ${status}`,
    },
    codeSearch: {
      aggregateMatchUnavailable: '1 dopasowanie; szczegÃ³Åy nie zostaÅy podane.',
      aggregateMatchesUnavailable: ({ count }: { count: number }) => `${count} dopasowaÅ; szczegÃ³Åy nie zostaÅy podane.`,
      aggregateFilesUnavailable: ({ count }: { count: number }) => `${count} plikÃ³w; szczegÃ³Åy nie zostaÅy podane.`,
      detailsUnavailable: "Wyszukiwanie zakoÅczone; szczegÃ³Åy nie zostaÅy podane.",
      truncated: "Wyniki mogÄ byÄ skrÃ³cone.",
    },
    fullView: {
      description: "Opis",
      inputParams: "Parametry wejÅciowe",
      output: "WyjÅcie",
      error: "BÅÄd",
      completed: "NarzÄdzie ukoÅczone pomyÅlnie",
      noOutput: "Nie wygenerowano Å¼adnego wyjÅcia",
      running: "NarzÄdzie dziaÅa...",
      debug: "Debugowanie",
      show: "PokaÅ¼",
      hide: "Ukryj",
      rawJsonDevMode: "Surowy JSON (tryb deweloperski)",
    },
    agentTeamView: {
      team: "ZespÃ³Å",
      member: "CzÅonek",
      type: "Typ",
      content: "TreÅÄ",
      status: "Stan",
      description: "Opis",
    },
    subAgentRunView: {
      planTitle: "Plan dziaÅania",
      delegateTitle: "Delegowanie",
      reviewDigestTitle: "SkrÃ³t przeglÄdu",
    },
  workflowActivityView: {
      untitled: "PrzepÅyw pracy",
      loading: "Åadowanieâ¦",
      unavailable: "SzczegÃ³Åy niedostÄpne",
      noDetail: "Brak dalszych szczegÃ³ÅÃ³w",
      statusActive: "Uruchomiony",
      statusComplete: "UkoÅczony",
      statusFailed: "Nieudany",
      statusStopped: "Zatrzymany",
      statusInterrupted: "Przerwano",
      statusBlocked: "Zablokowany",
      statusCancelled: "Anulowany",
      statusUnknown: "Nieznany",
      phaseUntitled: "Faza",
      phaseActivity: "AktywnoÅÄ",
      phaseComplete: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} ukoÅczonych`,
      phaseActive: ({ count }: { count: number }) => `${count} aktywnych`,
      phaseFailed: ({ count }: { count: number }) => `${count} nieudanych`,
      phaseBlocked: ({ count }: { count: number }) => `${count} zablokowanych`,
      phasePending: ({ count }: { count: number }) => `${count} oczekujÄcych`,
      phaseSummary: ({ index, total, complete, agents }: { index: number; total: number; complete: number; agents: number }) => `Faza ${index} z ${total} Â· ${complete}/${agents} agentÃ³w`,
      agentFraction: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} agentÃ³w`,
      agentsCount: ({ count }: { count: number }) => `${count} agentÃ³w`,
      tokens: ({ tokens }: { tokens: string }) => `${tokens} tokenÃ³w`,
      toolCalls: ({ count }: { count: number }) => `${count} narzÄdzi`,
      showMore: ({ count }: { count: number }) => `PokaÅ¼ ${count}`,
      detailShowMore: 'PokaÅ¼ wiÄcej',
      detailShowLess: 'PokaÅ¼ mniej',
  },
    changeTitleView: {
      titleLabel: "TytuÅ",
    },
    enterPlanMode: {
      title: "WÅÄczono tryb planowania",
      body:
        "Agent bÄdzie teraz przedstawiaÄ uporzÄdkowany plan przed podjÄciem dziaÅania. Gdy bÄdziesz gotowy, moÅ¼esz wyjÅÄ z trybu planowania lub poprosiÄ o zmiany.",
    },
    structuredResult: {
      exit: "Kod wyjÅcia",
      stdout: "Standardowe wyjÅcie",
      stderr: "Standardowy bÅÄd",
      diff: "RÃ³Å¼nice",
      result: "Wynik",
      items: "Elementy",
      more: ({ count }: { count: number }) => `+${count} wiÄcej`,
    },
    taskLikeSummary: {
      createTaskWithSubject: ({ subject }: { subject: string }) => `UtwÃ³rz subagenta: ${subject}`,
      createTask: "UtwÃ³rz subagenta",
      listTasks: "PokaÅ¼ subagentÃ³w",
      updateTaskWithIdStatus: ({ id, status }: { id: string; status: string }) => `Zaktualizuj subagenta ${id} â ${status}`,
      updateTaskWithId: ({ id }: { id: string }) => `Zaktualizuj subagenta ${id}`,
      updateTask: "Zaktualizuj subagenta",
    },
    taskView: {
      moreTools: ({ count }: { count: number }) => `+${count} narzÄdzi wiÄcej`,
    },
    workspaceIndexingPermission: {
      defaultTitle: "Indeksowanie obszaru roboczego",
      description:
        "Indeksowanie pomaga agentowi szybciej przeszukiwaÄ bazÄ kodu i udzielaÄ dokÅadniejszych odpowiedzi. MoÅ¼e to skanowaÄ pliki w Twoim obszarze roboczym.",
      optionFallback: "Opcja",
      chooseOptionHint: "Aby kontynuowaÄ, wybierz jednÄ z opcji poniÅ¼ej.",
    },
    acpHistoryImport: {
      title: "ZaimportowaÄ historiÄ sesji?",
      defaultNote:
        "Ta historia sesji rÃ³Å¼ni siÄ od tego, co jest juÅ¼ w Happier. Import moÅ¼e spowodowaÄ duplikaty.",
      counts: {
        local: ({ count }: { count: number }) => `Lokalnie: ${count}`,
        remote: ({ count }: { count: number }) => `Zdalnie: ${count}`,
      },
      preview: {
        localTail: "Lokalnie (koniec)",
        remoteTail: "Zdalnie (koniec)",
        unknownRole: "nieznany",
      },
      actions: {
        import: "Importuj",
        skip: "PomiÅ",
      },
    },
    multiEdit: {
      editNumber: ({ index, total }: { index: number; total: number }) =>
        `Edycja ${index} z ${total}`,
      replaceAll: "ZamieÅ wszystkie",
      summaryEdits: ({ count }: { count: number }) =>
        `${count} ${plural({ count, one: "edycja", few: "edycje", many: "edycji" })}`,
    },
    subAgentTitle: ({ label }: { label: string }) => `${label} Agent`,
    names: {
      task: "Zadanie",
      subAgent: "Podagent",
      terminal: "Konsola",
      searchFiles: "Wyszukaj pliki",
      search: "Wyszukaj",
      searchContent: "Wyszukaj zawartoÅÄ",
      listFiles: "Lista plikÃ³w",
      planProposal: "Propozycja planu",
      readFile: "Czytaj plik",
      editFile: "Edytuj plik",
      writeFile: "Zapisz plik",
      fetchUrl: "Pobierz URL",
      readNotebook: "Czytaj notatnik",
      editNotebook: "Edytuj notatnik",
      todoList: "Lista zadaÅ",
      webSearch: "Wyszukiwanie w sieci",
      reasoning: "Rozumowanie",
      applyChanges: "Zaktualizuj plik",
      viewDiff: "RÃ³Å¼nice",
      turnDiff: "RÃ³Å¼nice tury",
      question: "Pytanie",
      changeTitle: "ZmieÅ tytuÅ",
      switchMode: "ZmieÅ tryb",
      taskOutput: "Wynik zadania",
      taskStop: "Zatrzymaj zadanie",
    },
    geminiExecute: {
      cwd: ({ cwd }: { cwd: string }) => `ð ${cwd}`,
    },
    desc: {
      terminalCmd: ({ cmd }: { cmd: string }) => `Terminal(cmd: ${cmd})`,
      searchPattern: ({ pattern }: { pattern: string }) =>
        `Wyszukaj(wzorzec: ${pattern})`,
      searchPath: ({ basename }: { basename: string }) =>
        `Wyszukaj(ÅcieÅ¼ka: ${basename})`,
      fetchUrlHost: ({ host }: { host: string }) => `Pobierz URL(url: ${host})`,
      editNotebookMode: ({ path, mode }: { path: string; mode: string }) =>
        `Edytuj notatnik(plik: ${path}, tryb: ${mode})`,
      todoListCount: ({ count }: { count: number }) =>
        `Lista zadaÅ(liczba: ${count})`,
      webSearchQuery: ({ query }: { query: string }) =>
        `Wyszukiwanie w sieci(zapytanie: ${query})`,
      grepPattern: ({ pattern }: { pattern: string }) =>
        `grep(wzorzec: ${pattern})`,
      multiEditEdits: ({ path, count }: { path: string; count: number }) =>
        `${path} (${count} ${plural({ count, one: "edycja", few: "edycje", many: "edycji" })})`,
      readingFile: ({ file }: { file: string }) => `Odczytywanie ${file}`,
      writingFile: ({ file }: { file: string }) => `Zapisywanie ${file}`,
      modifyingFile: ({ file }: { file: string }) => `Modyfikowanie ${file}`,
      modifyingFiles: ({ count }: { count: number }) =>
        `Modyfikowanie ${count} ${plural({ count, one: "pliku", few: "plikÃ³w", many: "plikÃ³w" })}`,
      modifyingMultipleFiles: ({
        file,
        count,
      }: {
        file: string;
        count: number;
      }) =>
        `${file} i ${count} ${plural({ count, one: "wiÄcej", few: "wiÄcej", many: "wiÄcej" })}`,
      showingDiff: "Pokazywanie zmian",
      turnDiffRecap: "Podsumowanie zmian z tej tury",
    },
    askUserQuestion: {
        submit: "WyÅlij odpowiedÅº",
        dismiss: 'OdrzuÄ pytanie',
        dismissed: 'Pytanie odrzucone',
        submissionFailures: {
            unconfirmed: "Happier nie mÃ³gÅ potwierdziÄ Twojej odpowiedzi. SprÃ³buj ponownie lub otwÃ³rz terminal Claude, aby jÄ sprawdziÄ.",
            update: "Zaktualizuj Happier CLI i sprÃ³buj ponownie.",
            reconnect: "PoÅÄcz ponownie tÄ sesjÄ i sprÃ³buj jeszcze raz.",
            retry: "Nie udaÅo siÄ przyjÄÄ odpowiedzi. SprawdÅº jÄ i sprÃ³buj ponownie.",
        },
      claudeDialogNotice: {
        header: "Okno dialogowe Claude",
        question: "Claude wyÅwietla okno dialogowe. OtwÃ³rz terminal, aby je sprawdziÄ i wybraÄ sposÃ³b kontynuacji.",
        openTerminal: "OtwÃ³rz terminal",
        description: "SprawdÅº okno dialogowe i odpowiedz na nie w terminalu Claude.",
      },
      multipleQuestions: ({ count }: { count: number }) =>
        `${count} ${plural({ count, one: "pytanie", few: "pytania", many: "pytaÅ" })}`,
      other: "Inne",
      otherDescription: "Wpisz wÅasnÄ odpowiedÅº",
      otherPlaceholder: "Wpisz swojÄ odpowiedÅº...",
    },
    exitPlanMode: {
    selectionLimit: ({ count }: { count: number }) => `Wybierz maksymalnie ${count} odpowiedzi. Odznacz jednÄ, aby wybraÄ innÄ.`,
      approve: "ZatwierdÅº plan",
      reject: "OdrzuÄ",
      requestChanges: "PoproÅ o zmiany",
      planMissing:
        "Nie podano treÅci planu. SprawdÅº plan w wiadomoÅci powyÅ¼ej albo poproÅ agenta, aby doÅÄczyÅ go do proÅby o zatwierdzenie.",
      requestChangesPlaceholder:
        "Napisz Claude, co chcesz zmieniÄ w tym planieâ¦",
      requestChangesSend: "WyÅlij uwagi",
      requestChangesEmpty: "Wpisz, co chcesz zmieniÄ.",
      requestChangesFailed:
        "Nie udaÅo siÄ poprosiÄ o zmiany. SprÃ³buj ponownie.",
      responded: "OdpowiedÅº wysÅana",
      approvalMessage:
        "Zatwierdzam ten plan. ProszÄ kontynuowaÄ implementacjÄ.",
      rejectionMessage:
        "Nie zatwierdzam tego planu. ProszÄ go poprawiÄ lub zapytaÄ mnie, jakie zmiany chciaÅbym wprowadziÄ.",
    },
  },

  files: {
            revealInFiles: "PokaÅ¼ w plikach",
            openChanges: "OtwÃ³rz zmiany",
    searchPlaceholder: "Wyszukaj pliki...",
    clearSearchA11y: "WyczyÅÄ wyszukiwanie",
    createFileA11y: "UtwÃ³rz plik",
    createFolderA11y: "UtwÃ³rz folder",
    createFilePromptTitle: "UtwÃ³rz plik",
    createFilePromptBody: "WprowadÅº ÅcieÅ¼kÄ wzglÄdnÄ wzglÄdem katalogu gÅÃ³wnego projektu.",
    createFileInvalidPath:
      "NieprawidÅowa ÅcieÅ¼ka pliku. UÅ¼yj ÅcieÅ¼ki wzglÄdnej w obrÄbie workspace, np. src/new-file.ts.",
    createFileFailed: "Nie udaÅo siÄ utworzyÄ pliku.",
    createFolderPromptTitle: "UtwÃ³rz folder",
	    createFolderPromptBody:
	      "WprowadÅº ÅcieÅ¼kÄ folderu wzglÄdnÄ wzglÄdem katalogu gÅÃ³wnego projektu.",
	    createFolderInvalidPath:
	      "NieprawidÅowa ÅcieÅ¼ka folderu. UÅ¼yj ÅcieÅ¼ki wzglÄdnej w obrÄbie workspace, np. src/new-folder.",
	    createFolderFailed: "Nie udaÅo siÄ utworzyÄ folderu.",
	    repositoryTree: {
	      actions: {
	        copyPath: "Kopiuj ÅcieÅ¼kÄ",
	        download: "Pobierz",
	        downloadAsZip: "Pobierz jako ZIP",
	        openWith: 'OtwÃ³rz za pomocÄ',
	        share: 'UdostÄpnij',
	      },
	      dropToUpload: "UpuÅÄ pliki, aby przesÅaÄ",
	      rename: {
	        title: "ZmieÅ nazwÄ",
	        body: "WprowadÅº nowÄ ÅcieÅ¼kÄ wzglÄdnÄ wzglÄdem katalogu gÅÃ³wnego projektu.",
	        invalidPath:
	          "NieprawidÅowa ÅcieÅ¼ka. UÅ¼yj ÅcieÅ¼ki wzglÄdnej w obrÄbie workspace, np. src/new-file.ts.",
	        failed: "Nie udaÅo siÄ zmieniÄ nazwy.",
	        conflicts: {
	          title: "Element docelowy juÅ¼ istnieje",
	          body: ({ path }: { path: string }) => `"${path}" juÅ¼ istnieje. Co chcesz zrobiÄ?`,
	        },
	      },
	      deleteFolder: {
	        title: "UsunÄÄ folder?",
	        body: ({ path }: { path: string }) =>
	          `UsunÄÄ folder ${path} i caÅÄ jego zawartoÅÄ?`,
	        confirm: "UsuÅ folder",
	      },
	      deleteFile: {
	        title: "UsunÄÄ plik?",
	        body: ({ path }: { path: string }) => `UsunÄÄ plik ${path}?`,
	      },
	      delete: {
	        failed: "Nie udaÅo siÄ usunÄÄ.",
	      },
	      download: {
	        notReady: "Pobieranie nie jest jeszcze dostÄpne.",
	      },
	    },
	    changeRow: {
	      viewDiffA11y: ({ file }: { file: string }) => `PokaÅ¼ diff dla ${file}`,
	      status: {
	        untracked: "Plik nieÅledzony",
        added: "Nowy plik",
        deleted: "UsuniÄty plik",
        renamed: "Zmieniona nazwa pliku",
        copied: "Skopiowany plik",
        conflicted: "Plik w konflikcie",
        modified: "Zmodyfikowany plik",
      },
    },
    projectLinkPicker: {
      title: "PoÅÄcz plik projektu",
      searchFailed: "Wyszukiwanie nie powiodÅo siÄ. SprÃ³buj ponownie.",
    },
    detachedHead: "odÅÄczony HEAD",
    branchSwitchDialog: {
      title: "PrzeÅÄcz gaÅÄÅº",
      body: "Masz niezacommitowane zmiany. Jak chcesz je obsÅuÅ¼yÄ?",
      leaveTitle: ({ branch }: { branch: string }) => `Zostaw moje zmiany na ${branch}`,
      leaveSubtitle: "UtwÃ³rz stash na bieÅ¼Äcej gaÅÄzi i przeÅÄcz.",
      bringTitle: ({ branch }: { branch: string }) => `PrzenieÅ moje zmiany na ${branch}`,
      bringSubtitle: "SprÃ³buj przeÅÄczyÄ i zachowaÄ zmiany na nowej gaÅÄzi.",
    },
    branchMenu: {
      openA11y: "OtwÃ³rz menu gaÅÄzi",
      failedToLoad: "Nie udaÅo siÄ wczytaÄ gaÅÄzi.",
      unavailable: "Lista gaÅÄzi niedostÄpna",
      empty: "Nie znaleziono gaÅÄzi",
      searchPlaceholder: "Szukaj gaÅÄzi...",
      category: {
        actions: "Akcje",
        branches: "GaÅÄzie",
        worktrees: "Worktree'y",
        remote: "Zdalne",
        local: "Lokalne",
        options: "Opcje",
      },
      publish: {
        title: "Opublikuj gaÅÄÅº",
        subtitle: "Wypchnij bieÅ¼ÄcÄ gaÅÄÅº do zdalnej gaÅÄzi upstream",
        short: "Opublikuj",
        failed: "Nie udaÅo siÄ opublikowaÄ gaÅÄzi.",
      },
      create: {
        title: "UtwÃ³rz gaÅÄÅº",
        subtitle: ({ name }: { name: string }) => `UtwÃ³rz "${name}"`,
        failed: "Nie udaÅo siÄ utworzyÄ gaÅÄzi.",
      },
      switch: {
        failed: "Nie udaÅo siÄ przeÅÄczyÄ gaÅÄzi.",
      },
      branch: {
        upstream: ({ upstream }: { upstream: string }) => `Upstream: ${upstream}`,
      },
      remotes: {
        show: "PokaÅ¼ gaÅÄzie zdalne",
        hide: "Ukryj gaÅÄzie zdalne",
        subtitle: "UwzglÄdniaj gaÅÄzie zdalne na liÅcie",
      },
      worktrees: {
        createFromCurrentBranchTitle: "Nowy worktree z bieÅ¼Äcej gaÅÄzi",
        createFromCurrentBranchSubtitle: ({ branch }: { branch: string }) => `UtwÃ³rz nowy worktree z ${branch} i rozpocznij tam sesjÄ.`,
        createFromCurrentBranchDetachedSubtitle: "PrzeÅÄcz siÄ na gaÅÄÅº przed utworzeniem worktree z bieÅ¼Äcej gaÅÄzi.",
        createFromAnotherBranchTitle: "Nowy worktree z innej gaÅÄzi",
        createFromAnotherBranchSubtitle: "OtwÃ³rz przepÅyw nowej sesji, aby wybraÄ innÄ gaÅÄÅº lub uÅ¼yÄ istniejÄcego worktree.",
        removeTitle: "UsuÅ worktree",
        removeSubtitle: ({ target }: { target: string }) => `UsuÅ ${target} z tego repozytorium.`,
        removeConfirmTitle: "UsunÄÄ worktree?",
        removeConfirmBody: ({ path }: { path: string }) => `UsunÄÄ worktree w lokalizacji ${path}? Tego nie moÅ¼na cofnÄÄ.`,
        removeConfirmButton: "UsuÅ worktree",
        pruneTitle: "OczyÅÄ nieaktualne worktree",
        pruneSubtitle: "WyczyÅÄ nieaktualne metadane worktree dla tego repozytorium.",
        createFailed: "Nie udaÅo siÄ utworzyÄ worktree.",
        removeFailed: "Nie udaÅo siÄ usunÄÄ worktree.",
        pruneFailed: "Nie udaÅo siÄ oczyÅciÄ worktree.",
      },
      pullRequests: {
        checkoutLocalTitle: "Pobierz pull request",
        checkoutLocalSubtitle: "Wklej URL PR lub merge requesta, numer albo komendÄ checkout.",
        openWorktreeTitle: "OtwÃ³rz pull request w worktree",
        openWorktreeSubtitle: "Przygotuj pull request w osobnym worktree i uruchom tam sesjÄ.",
        promptTitle: "Referencja pull requesta",
        promptBody: "Wklej URL pull requesta lub merge requesta, numer albo komendÄ checkout.",
        promptPlaceholder: "https://github.com/owner/repo/pull/123",
        invalidReferenceBody: "Podaj prawidÅowÄ referencjÄ pull requesta lub merge requesta.",
        checkoutFailed: "Nie udaÅo siÄ pobraÄ pull requesta.",
        worktreeFailed: "Nie udaÅo siÄ przygotowaÄ worktree dla pull requesta.",
      },
      indexLock: {
        title: "UsunÄÄ nieaktualnÄ blokadÄ Git?",
        body: "Git zgÅosiÅ blokadÄ indeksu. JeÅli nie dziaÅa inna komenda Git, Happier moÅ¼e usunÄÄ nieaktualnÄ blokadÄ i sprÃ³bowaÄ ponownie.",
        confirm: "UsuÅ blokadÄ i ponÃ³w",
        recoveryFailed: "Nie udaÅo siÄ usunÄÄ blokady indeksu Git.",
      },
      stashOverwrite: {
        title: "NadpisaÄ stash gaÅÄzi?",
        body: ({ branch }: { branch: string }) =>
          `Stash dla ${branch} juÅ¼ istnieje. NadpisaÄ go?`,
        confirm: "Nadpisz stash",
      },
    },
    stash: {
      summaryA11y: "OtwÃ³rz szczegÃ³Åy stash",
      summaryTitle: "ZarzÄdzane stashe",
      detailsTitle: "ZarzÄdzane stashe",
      empty: "Brak zarzÄdzanych stashy.",
      failedToLoad: "Nie udaÅo siÄ zaÅadowaÄ stashy.",
      failedToLoadDiff: "Nie udaÅo siÄ zaÅadowaÄ diffu stasha.",
      diffTruncated: "Diff uciÄty (limit wyjÅcia).",
      writeDisabled: "Operacje zapisu kontroli ÅºrÃ³dÅa sÄ wyÅÄczone.",
      noSelection: "Wybierz stash, aby kontynuowaÄ.",
      selectA11y: ({ stash }: { stash: string }) => `Wybierz stash ${stash}`,
      restore: "PrzywrÃ³Ä",
      discard: "OdrzuÄ",
      restoreFailed: "Nie udaÅo siÄ przywrÃ³ciÄ stasha.",
      discardFailed: "Nie udaÅo siÄ odrzuciÄ stasha.",
      restoreConfirm: {
        title: "PrzywrÃ³ciÄ zmiany ze stasha?",
        body: "Zastosuje zmiany ze stasha do katalogu roboczego. Konflikty mogÄ wymagaÄ rÄcznego rozwiÄzania.",
        confirm: "PrzywrÃ³Ä",
      },
      discardConfirm: {
        title: "OdrzuciÄ zmiany ze stasha?",
        body: "To trwale usunie ten stash.",
        confirm: "OdrzuÄ",
      },
    },
    summary: ({ staged, unstaged }: { staged: number; unstaged: number }) =>
      `${staged} przygotowanych â¢ ${unstaged} nieprzygotowanych`,
    branchSummary: {
      ahead: "Przed",
      behind: "Za",
      included: "UwzglÄdnione",
      staged: "Zindeksowane",
      pending: "OczekujÄce",
      unstaged: "Niezindeksowane",
      upstreamLabel: ({ upstream }: { upstream: string }) => `Upstream ${upstream}`,
      noUpstream: "Brak upstream",
    },
    stageActions: {
      selectPendingDiffMode:
        "Wybierz tryb diff âOczekujÄceâ, aby wybraÄ linie do commitu.",
      unableToBuildPatchFromSelection:
        "Nie udaÅo siÄ zbudowaÄ patcha z wybranych linii.",
      diffChangedRefreshAndReselect:
        "Diff siÄ zmieniÅ â odÅwieÅ¼ i wybierz linie ponownie.",
    },
    discardChangesFor: ({ path }: { path: string }) => `OdrzuÄ zmiany dla ${path}`,
    commitSelection: {
      addToCommit: "Dodaj do commitu",
      removeFromCommit: "UsuÅ z commitu",
    },
    sourceControlStatus: {
      changedFilesLabel: ({ count }: { count: number }) =>
        `${count} ${plural({ count, one: "plik", few: "pliki", many: "plikÃ³w" })}`,
    },
    repositoryChangedFiles: ({ count }: { count: number }) =>
      `Repository changed files (${count})`,
    sessionAttributedChanges: ({ count }: { count: number }) =>
      `Session-attributed changes (${count})`,
    latestTurnChanges: ({ count }: { count: number }) =>
      `Zmiany ostatniej tury (${count})`,
    selectedForCommitChanges: ({ count }: { count: number }) =>
      `Wybrane do commita (${count})`,
    latestTurnDescription:
      'Zmiany pochodzÄce od dostawcy z ostatnio zakoÅczonej tury.',
    otherRepositoryChanges: ({ count }: { count: number }) =>
      `Other repository changes (${count})`,
    attributionReliabilityHigh:
      "Atrybucja best-effort. Widok repozytorium pozostaje ÅºrÃ³dÅem prawdy.",
    attributionReliabilityLimited:
      "Ograniczona wiarygodnoÅÄ: wiele sesji jest aktywnych dla tego repozytorium. PokazujÄ tylko bezpoÅredniÄ atrybucjÄ.",
    attributionLegendFull:
      "direct = z operacji tej sesji, inferred = atrybucja na podstawie snapshotu",
    attributionLegendDirectOnly: "direct = z operacji tej sesji",
    inferredSuppressed: ({ count }: { count: number }) =>
      `${count} inferred file${count === 1 ? "" : "s"} kept in repository-only changes.`,
    noSessionAttributedChanges:
      "Obecnie nie wykryto zmian przypisanych do sesji.",
    noLatestTurnChanges:
      "Obecnie nie wykryto zmian ostatniej tury.",
    notRepo: "To nie jest repozytorium kontroli wersji",
    notUnderSourceControl: "Ten katalog nie jest pod kontrolÄ wersji",
    repositoryInit: {
      initialize: "Zainicjuj repozytorium",
      initializing: "Inicjowanieâ¦",
      confirmTitle: "ZainicjowaÄ repozytorium?",
      confirmBody: "Utworzy repozytorium Git w tym folderze. IstniejÄce pliki nie zostanÄ dodane do stagingu ani zatwierdzone.",
      errors: {
        failed: "Nie udaÅo siÄ zainicjowaÄ repozytorium.",
      },
    },
    searching: "Wyszukiwanie plikÃ³w...",
      noFilesFound: "Nie znaleziono plikÃ³w",
      noFilesInProject: "Brak plikÃ³w w projekcie",
      repositoryFolderLoadFailed: "Nie moÅ¼na wczytaÄ folderu",
      repositoryCollapseAll: "ZwiÅ wszystko",
    commitCreated: "Utworzono commit",
    commitRefreshFailed: ({ sha }: { sha: string }) => `Commit ${sha} zostaÅ utworzony, ale odÅwieÅ¼enie repozytorium nie powiodÅo siÄ. PonÃ³w odÅwieÅ¼enie stanu kontroli wersji.`,
    refreshingRepository: "OdÅwieÅ¼anie repozytoriumâ¦",
    retryRefresh: "PonÃ³w odÅwieÅ¼enie",
    sourceControlOperationsLog: {
      title: "Ostatnie operacje kontroli wersji",
      allSessions: "Wszystkie sesje",
      thisSession: "Ta sesja",
      emptyThisSession: "Brak ostatnich operacji dla tej sesji.",
    },
    operationsHistory: {
      recentCommits: "Ostatnie commity",
      noCommitsAvailable: "Brak commitÃ³w.",
      loadMore: "Wczytaj wiÄcej commitÃ³w",
    },
      reviewFilterPlaceholder: "Filtruj pliki...",
      reviewNoMatches: "Brak dopasowaÅ",
      reviewLargeDiffOneAtATime: "Wykryto duÅ¼y diff; rÃ³Å¼nice bÄdÄ wczytywane podczas przewijania.",
      reviewDiffRequestFailed: "Nie moÅ¼na wczytaÄ diffu",
      reviewPreviousHunk: "Poprzedni fragment",
      reviewNextHunk: "NastÄpny fragment",
      reviewUnableToLoadDiff: "Nie moÅ¼na wczytaÄ diffu",
      tryDifferentTerm: "SprÃ³buj innego terminu wyszukiwania",
      previousSearchResults: "Wyniki poprzedniego wyszukiwania",
      searchResults: ({ count }: { count: number }) =>
        `Wyniki wyszukiwania (${count})`,
    projectRoot: "Katalog gÅÃ³wny projektu",
    stagedChanges: ({ count }: { count: number }) =>
      `Przygotowane zmiany (${count})`,
      unstagedChanges: ({ count }: { count: number }) =>
        `Nieprzygotowane zmiany (${count})`,
      // File viewer strings
      fileReadFailed: "Nie udaÅo siÄ odczytaÄ pliku",
      androidFileActionsUnavailable: "Operacje na plikach Android nie sÄ dostÄpne w tej wersji aplikacji. Zaktualizuj Happier i sprÃ³buj ponownie.",
      fileSharingUnavailable: "UdostÄpnianie plikÃ³w nie jest dostÄpne na tym urzÄdzeniu.",
      fileCleanupFailed: "Nie moÅ¼na usunÄÄ pliku tymczasowego",
      fileTooLargeToPreview: "Plik jest zbyt duÅ¼y, aby go wyÅwietliÄ",
      fileWriteFailed: "Nie udaÅo siÄ zapisaÄ pliku",
      fileEditor: {
        experimentalHint:
          "Edycja jest eksperymentalna. Zapisz, aby zapisaÄ zmiany z powrotem do worktree sesji.",
        frontmatterReadOnly: "Frontmatter (tylko do odczytu)",
      },
      fileEditingUnsupported:
        "Edycja plikÃ³w nie jest obsÅugiwana przez podÅÄczonego daemona. Zaktualizuj Happier na maszynie, aby wÅÄczyÄ operacje zapisu.",
      fileChangedExternally:
        "Ten plik zmieniÅ siÄ na dysku podczas edycji. Szkic pozostaÅ bez zmian; sprawdÅº najnowszÄ wersjÄ pliku przed zapisaniem.",
      selectionFailed: "Nie udaÅo siÄ zaktualizowaÄ wyboru",
      openReviewCommentsFailed: "Nie udaÅo siÄ otworzyÄ komentarzy do przeglÄdu",
        reviewPreviousFile: "Poprzedni plik",
                  reviewNextFile: "NastÄpny plik",
                  reviewComments: {
          title: ({ count }: { count: number }) => `Komentarze przeglÄdu (${count})`,
          placeholder: "Dodaj komentarz do przeglÄduâ¦",
          jump: "PrzejdÅº",
          addCommentA11y: "Dodaj komentarz",
          closeCommentA11y: "Zamknij komentarz",
          draftsChipLabel: ({ count }: { count: number }) => `PrzeglÄd (${count})`,
          modalSubtitle: "SprawdÅº, ktÃ³re komentarze zostanÄ wysÅane z nastÄpnÄ wiadomoÅciÄ.",
          modalSummary: ({ included, count }: { included: number; count: number }) =>
            `${included} z ${count} wybranych do nastÄpnego promptu`,
          goToComposer: 'PrzejdÅº do wiadomoÅci',
          detachOrDiscardTitle: "UsunÄÄ komentarze przeglÄdu?",
          detachOrDiscardBody:
            "OdÅÄczenie zachowa komentarze, ale wykluczy je z nastÄpnego promptu. Odrzucenie je usunie.",
          detachFromPrompt: "OdÅÄcz od promptu",
          errors: {
            empty: "Komentarz nie moÅ¼e byÄ pusty",
            couldNotMapSelection: "Nie udaÅo siÄ powiÄzaÄ zaznaczenia z liniÄ diffu",
          },
        },
        commitDetails: {
          missingContext: "Brak kontekstu commitu",
          failedToLoadDiff: "Nie udaÅo siÄ wczytaÄ diffu commitu",
          diffUnavailableTitle: "Diff commitu niedostÄpny",
          diffUnavailableHint:
            "SprÃ³buj ponownie otworzyÄ commit z ekranu Pliki.",
          commitLabel: "Zatwierdzenie",
          running: ({ operation }: { operation: string }) => `W toku: ${operation}`,
          revert: {
            title: "Cofnij commit",
            button: "Cofnij commit",
            confirm: "Cofnij",
            success: "Commit zostaÅ cofniÄty",
            failed: "Nie udaÅo siÄ cofnÄÄ commitu",
          },
        },
        commitRevertUnavailable: "CofniÄcie jest niedostÄpne dla tego commitu.",
	        commitMessageEditor: {
	          placeholder: "WiadomoÅÄ commita",
	          generate: "Wygeneruj",
	          generating: "Generowanieâ¦",
	          applySuggestion: "Zastosuj sugestiÄ",
	          suggestionReady: "Sugestia jest gotowa. ZastosowaÄ jÄ?",
	          commit: "Wykonaj commit",
	          generateFailed: "Nie udaÅo siÄ wygenerowaÄ wiadomoÅci commitu",
	          generatorDisabled: "Generator wiadomoÅci commitu jest wyÅÄczony",
	        },
      commitAdjacentPush: {
        accessibilityLabel: ({ target }: { target: string }) => `Push do ${target}`,
        confirm: {
          title: "WysÅaÄ lokalne commity?",
          body: ({ target }: { target: string }) =>
            `WyÅlij lokalne commity do ${target}.`,
          push: "Tak",
          notNow: "Nie",
          pushAndDontAskAgain: "Push i nie pytaj ponownie",
        },
      },
      loadingFile: ({ fileName }: { fileName: string }) =>
        `Åadowanie ${fileName}...`,
        binaryFile: "Plik binarny",
        videoPreview: 'PodglÄd wideo',
        imagePreviewTooLarge: "PodglÄd obrazu jest zbyt duÅ¼y, aby go wyÅwietliÄ",
        sessionMedia: {
          generatedImageA11y: ({ name }: { name: string }) => `OtwÃ³rz wygenerowany obraz ${name}`,
          attachmentImageA11y: ({ name }: { name: string }) => `OtwÃ³rz zaÅÄczony obraz ${name}`,
          toolArtifactImageA11y: ({ name }: { name: string }) => `OtwÃ³rz obraz artefaktu narzÄdzia ${name}`,
          imageUnavailable: 'Obraz jest niedostÄpny',
        },
        cannotDisplayBinary: "Nie moÅ¼na wyÅwietliÄ zawartoÅci pliku binarnego",
        diff: "RÃ³Å¼nice",
      file: "Plik",
      markdown: "Markdown",
    diffModes: {
      pending: "OczekujÄce",
      included: "UwzglÄdnione",
      combined: "PoÅÄczone",
    },
    fileActions: {
      selectEntireFileForCommit: 'Wybierz caÅy plik do commita',
      selectLines: 'Wybierz wiersze',
      selectForCommit: "Wybierz do commitu",
      selectFilesToCommit: "Wybierz pliki do commitu",
      stageFile: "Dodaj do stage",
      removeFromSelection: "UsuÅ z zaznaczenia",
      removeFromCommitSelection: "UsuÅ z wyboru do commitu",
      unstageFile: "UsuÅ ze stage",
      selectionHint:
        "Wybierz UwzglÄdnione lub OczekujÄce, aby wÅÄczyÄ wybÃ³r linii.",
      selectedLines: {
        selectLinesForCommit: "Wybierz linie do commitu",
        stageSelectedLines: "Dodaj zaznaczone linie do stage",
        unstageSelectedLines: "UsuÅ zaznaczone linie ze stage",
      },
      clearSelection: "WyczyÅÄ zaznaczenie",
    },
	    toolbar: {
	      changedFiles: "Zmienione pliki",
	      projectFiles: "Projekt",
	      allFiles: "Wszystkie pliki",
	      projectFilesUnavailable: "Filtrowanie projektu jest tutaj niedostÄpne. WyÅwietlane sÄ wszystkie pliki.",
	      hiddenFiles: "PokaÅ¼ ukryte pliki",
	      details: "SzczegÃ³Åy",
	      upload: "PrzeÅlij",
	      uploadFiles: "PrzeÅlij pliki",
	      uploadFolder: "PrzeÅlij folder",
      allRepositoryFiles: "Wszystkie pliki repozytorium",
      repositoryView: "Widok repozytorium",
      selectedForCommitView: "Wybrane do commita",
      turnView: "Widok tury",
      sessionView: "Widok sesji",
      view: "Widok",
      review: "PrzeglÄd",
      list: "Lista",
      scm: "Git",
    },
    transfers: {
      preparingUpload: ({ count }: { count: number }) =>
        `Przygotowywanie wysyÅania (${count} plikÃ³w)â¦`,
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
      }) => `WysyÅanie ${completed}/${total} Â· ${uploaded} / ${totalBytes}`,
      downloading: ({
        name,
        downloaded,
        totalBytes,
      }: {
        name: string;
        downloaded: string;
        totalBytes: string;
      }) => `Pobieranie ${name} Â· ${downloaded} / ${totalBytes}`,
    },
    upload: {
      conflicts: {
        title: "Konflikty przesyÅania",
        body: ({
          conflictCount,
          totalCount,
        }: {
          conflictCount: number;
          totalCount: number;
        }) =>
          `${conflictCount} z ${totalCount} plikÃ³w juÅ¼ istnieje. Co chcesz zrobiÄ?`,
        keepBoth: {
          title: "Zachowaj oba",
          subtitle: "Dodaj â (1)â, â (2)â, â¦ do nazw w konflikcie.",
        },
        replace: {
          title: "ZastÄp",
          subtitle: "Nadpisz istniejÄce pliki.",
        },
        skip: {
          title: "PomiÅ",
          subtitle: "PrzeÅlij tylko pliki, ktÃ³re jeszcze nie istniejÄ.",
        },
      },
    },
    fileEmpty: "Plik jest pusty",
    noChanges: "Brak zmian do wyÅwietlenia",
    sourceControlOperations: {
      title: "Kontrola wersji",
      actorThisSession: "ta sesja",
      actorSession: ({ sessionIdPrefix }: { sessionIdPrefix: string }) =>
        `sesja ${sessionIdPrefix}`,
      running: ({ operation, actor }: { operation: string; actor: string }) =>
        `W trakcie: ${operation} Â· ${actor}`,
      lockedBy: ({ actor }: { actor: string }) =>
        `Operacje kontroli wersji sÄ zablokowane przez ${actor}.`,
      globalLock:
        "Operacje sÄ tymczasowo zablokowane, poniewaÅ¼ inna sesja uruchamia polecenie kontroli wersji.",
      selection: ({ count }: { count: number }) =>
        count === 1
          ? "Wybrano 1 plik do nastÄpnego commita."
          : `Wybrano ${count} plikÃ³w do nastÄpnego commita.`,
      clear: "WyczyÅÄ",
      conflictsDetected:
        "Wykryto konflikty. Commit, pull i push sÄ zablokowane do czasu rozwiÄzania konfliktÃ³w.",
      actions: {
        fetch: "Pobierz",
        pull: "Pobierz i scal",
        push: "WyÅlij",
      },
      blockedHints: {
        lock: "Blokada",
        commitBlocked: "Commit zablokowany",
        pullBlocked: "Pull zablokowany",
        pushBlocked: "Push zablokowany",
      },
      update: {
        remotes: {
          title: "Zdalne",
          empty: "Dla tego repozytorium nie skonfigurowano zdalnych.",
          addTitle: "Dodaj zdalne",
          editTitle: ({ name }: { name: string }) => `Edytuj ${name}`,
          add: "Dodaj zdalne",
          remove: "UsuÅ",
          nameLabel: "Nazwa zdalnego",
          fetchUrlLabel: "URL fetch",
          pushUrlLabel: "URL push",
          namePlaceholder: "origin",
          fetchUrlPlaceholder: "URL fetch",
          pushUrlPlaceholder: "URL push (opcjonalnie)",
          noFetchUrl: "Brak URL fetch",
          removeConfirmTitle: "UsunÄÄ zdalne?",
          removeConfirmBody: ({ name }: { name: string }) =>
            `UsunÄÄ ${name} z tego repozytorium?`,
          errors: {
            nameRequired: "Wpisz nazwÄ zdalnego.",
            fetchUrlRequired: "Wpisz URL fetch.",
            addFailed: "Nie udaÅo siÄ dodaÄ zdalnego.",
            saveFailed: "Nie udaÅo siÄ zaktualizowaÄ zdalnego.",
            removeFailed: "Nie udaÅo siÄ usunÄÄ zdalnego.",
          },
        },
        publishRepository: {
          title: "Opublikuj w GitHub",
          body: "UtwÃ³rz repozytorium GitHub i dodaj je jako origin.",
          ownerLabel: "WÅaÅciciel",
          repositoryNameLabel: "Nazwa repozytorium",
          repositoryNamePlaceholder: "nazwa-repozytorium",
          visibilityLabel: "WidocznoÅÄ",
          private: "Prywatne",
          public: "Publiczne",
          internal: "WewnÄtrzne",
          remoteKindLabel: "URL zdalny",
          httpsRemote: "Zdalne HTTPS",
          sshRemote: "Zdalne SSH",
          originConflictLabel: "IstniejÄcy origin",
          keepOrigin: "Nie zastÄpuj",
          setOriginUrl: "Ustaw URL origin",
          pushCurrentBranch: "Wypchnij bieÅ¼ÄcÄ gaÅÄÅº",
          publish: "Opublikuj repozytorium",
          publishing: "Publikowanieâ¦",
          noTargets: "PoÅÄcz GitHub albo zaloguj siÄ przez gh CLI, aby opublikowaÄ to repozytorium.",
          errors: {
            targetRequired: "Wybierz konto lub organizacjÄ GitHub.",
            nameRequired: "Wpisz nazwÄ repozytorium.",
            loadTargetsFailed: "Nie udaÅo siÄ wczytaÄ celÃ³w publikacji GitHub.",
            publishFailed: "Nie udaÅo siÄ opublikowaÄ repozytorium.",
          },
        },
        branchIntegration: {
          title: "Merge i rebase",
          sourceLabel: "GaÅÄÅº ÅºrÃ³dÅowa",
          sourcePlaceholder: "GaÅÄÅº lub zdalna referencja",
          merge: "Scal",
          rebase: "Przebazuj",
          continue: "Kontynuuj",
          abort: "Przerwij",
          operationInProgress: ({ operation, source }: { operation: string; source: string }) =>
            `${operation} w toku z ${source}`,
          errors: {
            sourceRequired: "Wpisz gaÅÄÅº lub referencjÄ ÅºrÃ³dÅowÄ.",
            mergeFailed: "Nie udaÅo siÄ scaliÄ gaÅÄzi.",
            rebaseFailed: "Nie udaÅo siÄ wykonaÄ rebase gaÅÄzi.",
            continueFailed: "Nie udaÅo siÄ kontynuowaÄ operacji.",
            abortFailed: "Nie udaÅo siÄ przerwaÄ operacji.",
          },
        },
        pullRequests: {
          title: "Å»Ädanie pull",
          readyTitle: "Gotowe do otwarcia pull requesta",
          view: "PokaÅ¼ PR",
          openOrReuse: "OtwÃ³rz lub uÅ¼yj PR",
          pushAndOpen: "Wypchnij i otwÃ³rz PR",
          createFeatureBranch: "UtwÃ³rz gaÅÄÅº funkcji",
          createFeatureBranchAndOpen: "UtwÃ³rz gaÅÄÅº i otwÃ³rz PR",
          featureBranchPromptTitle: "Nazwa gaÅÄzi funkcji",
          featureBranchPromptBody: "Happier przeÅÄczy siÄ na tÄ gaÅÄÅº przed kontynuacjÄ.",
          defaultBranchRequiresFeature: "UtwÃ³rz gaÅÄÅº funkcji przed otwarciem pull requesta z gaÅÄzi domyÅlnej.",
          defaultBranchDenied: "Nie moÅ¼na otwieraÄ pull requestÃ³w bezpoÅrednio z gaÅÄzi domyÅlnej.",
          states: {
            ready: "Gotowe",
            open: "Otwarty",
            closed: "ZamkniÄty",
            merged: "Scalony",
          },
          status: {
            creating: "Otwieranie pull requestaâ¦",
            creatingFeatureBranch: "Tworzenie gaÅÄzi funkcjiâ¦",
            creatingFeatureBranchPullRequest: "Tworzenie gaÅÄzi funkcji i otwieranie pull requestaâ¦",
            pushingAndCreating: "Wypychanie gaÅÄzi i otwieranie pull requestaâ¦",
          },
          unavailable: {
            notRepositoryTitle: "Nie wykryto repozytorium",
            notRepositoryBody: "Akcje pull requesta pojawiÄ siÄ, gdy ta sesja bÄdzie poÅÄczona z repozytorium kontroli wersji.",
            unknownProviderTitle: "Nie wykryto dostawcy hostingu",
            unknownProviderBody: "Dodaj zdalny GitHub, GitLab lub Bitbucket, aby wÅÄczyÄ akcje pull requesta.",
            noBranchTitle: "Nie wybrano gaÅÄzi",
            noBranchBody: "PrzeÅÄcz siÄ na gaÅÄÅº przed otwarciem pull requesta.",
            detachedHeadTitle: "OdÅÄczony HEAD",
            detachedHeadBody: "PrzeÅÄcz siÄ na gaÅÄÅº przed otwarciem pull requesta.",
          },
          errors: {
            featureBranchRequired: "UtwÃ³rz gaÅÄÅº funkcji przed otwarciem pull requesta.",
            openFailed: "Nie udaÅo siÄ otworzyÄ pull requesta.",
            branchNameRequired: "Wpisz nazwÄ gaÅÄzi funkcji.",
            createBranchFailed: "Nie udaÅo siÄ utworzyÄ gaÅÄzi funkcji.",
            stackedFailed: "Nie udaÅo siÄ ukoÅczyÄ przepÅywu pull requesta.",
          },
        },
      },
    },
  },

  executionRuns: {
    newRun: {
      headerTitle: "Uruchom wykonanie",
      sections: {
        intent: "Cel",
        permissions: "Uprawnienia",
        backends: "Backendy",
        instructions: "Instrukcje",
      },
      intents: {
        review: "PrzeglÄd",
        plan: "Planowanie",
        delegate: "Deleguj",
      },
      permissionModes: {
        readOnly: "Tylko do odczytu",
        default: "DomyÅlne",
      },
      instructionsPlaceholder: "Co ma zrobiÄ subagent?",
      actions: {
        start: "Uruchom",
      },
      guidancePreview: "PodglÄd wskazÃ³wek",
      a11y: {
        startRun: "Uruchom wykonanie",
        cancel: "Anuluj",
        selectIntent: ({ intent }: { intent: string }) =>
          `Wybierz cel ${intent}`,
        selectPermissionMode: ({ mode }: { mode: string }) =>
          `Wybierz uprawnienia ${mode}`,
        toggleBackend: ({ backendId }: { backendId: string }) =>
          `PrzeÅÄcz backend ${backendId}`,
      },
    },
    details: {
      titles: {
        executionRun: "Uruchomienie",
        executionRunWithIntent: ({ intent }: { intent: string }) => `${intent} Â· uruchomienie`,
      },
      labels: {
        status: "Stan",
        statusValue: ({ value }: { value: string }) => `Status: ${value}`,
        runId: ({ value }: { value: string }) => `Run ID: ${value}`,
        backend: ({ value }: { value: string }) => `Backend: ${value}`,
        permissions: ({ value }: { value: string }) => `Permissions: ${value}`,
        mode: ({ value }: { value: string }) => `Mode: ${value}`,
        intent: "Intencja",
        backendId: "Identyfikator backendu",
        permissionMode: "Tryb uprawnieÅ",
        retentionPolicy: "Polityka retencji",
        runClass: "Klasa uruchomienia",
        ioMode: "Tryb I/O",
      },
      launchOrigin: {
        crossSession: ({ sessionId }: { sessionId: string }) => `Uruchomiono z sesji ${sessionId}`,
        externalCli: "Uruchomiono zewnÄtrznie z CLI",
        externalMcp: "Uruchomiono zewnÄtrznie przez MCP",
        externalAction: "Uruchomiono zewnÄtrznie przez akcjÄ Happier",
        externalUnknown: "Uruchomiono zewnÄtrznie (nieznane ÅºrÃ³dÅo)",
        legacyUnknown: "Nieznane ÅºrÃ³dÅo uruchomienia",
      },
      timestamps: {
        started: "RozpoczÄto",
        finished: "ZakoÅczono",
      },
    },
  },

        settingsActions: {
        aboutSubtitle: 'Wybierz, gdzie kaÅ¼da akcja ma byÄ widoczna w aplikacji, w gÅosie i w integracjach. NiedostÄpne kafelki pozostajÄ widoczne, aby byÅo jasne, co blokujÄ funkcje, prywatnoÅÄ lub obsÅuga Årodowiska uruchomieniowego.',
        aboutFooter: 'Te ustawienia obowiÄzujÄ globalnie jako domyÅlne dla konta. NiedostÄpne kafelki wyjaÅniajÄ, dlaczego dany cel jest obecnie zablokowany.',
        searchPlaceholder: 'Wyszukaj akcje',
        detailSearchPlaceholder: 'Szukaj powierzchni',
        noResults: 'Å»adne akcje nie pasujÄ do bieÅ¼Äcego wyszukiwania.',
        noTargetsMatch: 'Å»adne powierzchnie nie pasujÄ do bieÅ¼Äcego wyszukiwania.',
        noDescription: 'Opis nie jest jeszcze dostÄpny.',
        requireApproval: 'Wymagaj zatwierdzenia',
        invalidActionTitle: 'Nie znaleziono akcji',
        invalidActionSubtitle: 'Ta akcja nie jest juÅ¼ dostÄpna w tej wersji.',
        configureActionAccessibilityLabel: 'Skonfiguruj akcjÄ',
        approvalHelpTitle: 'Tryby zatwierdzania',
        approvalHelpBody: "âNajpierw zapytajâ wymaga zatwierdzenia przed uruchomieniem tej akcji z tej powierzchni. Elementy aplikacji mogÄ wyÅwietliÄ okno potwierdzenia. Dla sesji AI proÅba trafia do istniejÄcej powierzchni zatwierdzeÅ i nie czeka w modalu. âDozwoloneâ pozwala uruchamiaÄ akcjÄ bez proÅby o zatwierdzenie.",
        toolExposure: {
            title: 'Ekspozycja narzÄdzia',
            footer: 'OkreÅla, czy obsÅugiwane akcje pojawiajÄ siÄ jako narzÄdzia bezpoÅrednie, czy sÄ dostÄpne tylko przez odkrywanie akcji.',
            subtitle: 'Steruje rejestracjÄ narzÄdzia bezpoÅredniego dla tej powierzchni.',
            disabledSubtitle: 'WÅÄcz tÄ powierzchniÄ przed zmianÄ ekspozycji narzÄdzia.',
            options: {
                default: {
                    subtitle: 'UÅ¼yj domyÅlnego ustawienia produktu dla tej powierzchni.',
                },
                defaultDiscoverableOnly: {
                    title: 'UÅ¼yj domyÅlnego (tylko odkrywalne)',
                },
                defaultDirect: {
                    title: 'UÅ¼yj domyÅlnego (narzÄdzie bezpoÅrednie)',
                },
                discoverableOnly: {
                    title: 'Tylko odkrywalne',
                    subtitle: 'DostÄpne przez odkrywanie akcji bez dodawania narzÄdzia bezpoÅredniego.',
                },
                direct: {
                    title: 'NarzÄdzie bezpoÅrednie',
                    subtitle: 'Zarejestruj tÄ akcjÄ jako narzÄdzie wywoÅywane bezpoÅrednio.',
                },
            },
        },
        spawnPolicy: {
            title: 'Zasady tworzenia sesji AI',
            footer: 'Te kontrolki dotyczÄ tylko sytuacji, gdy asystent w sesji Happier tworzy innÄ sesjÄ. Odziedziczone ustawienia sesji nadrzÄdnej pozostajÄ dozwolone; zablokowane elementy odrzucajÄ jawne nadpisania czytelnym bÅÄdem.',
            toggles: {
                allowCustomDirectory: { title: 'Niestandardowy katalog', subtitle: 'Pozwala asystentowi wybraÄ inny katalog roboczy.' },
                allowCrossMachine: { title: 'Cele na innych maszynach', subtitle: 'Pozwala utworzyÄ sesjÄ na innej dostÄpnej maszynie.' },
                allowBackendTargetOverride: { title: 'Cel backendu', subtitle: 'Pozwala wybraÄ innego agenta lub cel backendu.' },
                allowModelOverride: { title: 'Model AI', subtitle: 'Pozwala wybraÄ model zamiast dziedziczyÄ model nadrzÄdny.' },
                allowPermissionModeOverride: { title: 'Tryb uprawnieÅ', subtitle: 'Pozwala na nadpisania rÃ³wne lub niÅ¼sze. Eskalacje nadal sÄ odrzucane.' },
                allowAgentModeOverride: { title: 'Tryb agenta', subtitle: 'Pozwala wybraÄ tryb agenta lub sesji.' },
                allowConfigOptionOverrides: { title: 'Opcje konfiguracji', subtitle: 'Pozwala na opcje dostawcy, takie jak wysiÅek rozumowania i workflow.' },
                allowProfileOverride: { title: 'Profil', subtitle: 'Pozwala wybraÄ profil po identyfikatorze bez ujawniania sekretÃ³w.' },
                allowEnvironmentVariables: { title: 'Zmienne Årodowiskowe', subtitle: 'Pozwala na jawne zmienne Årodowiskowe w nowych sesjach.' },
                allowConnectedServicesOverride: { title: 'PoÅÄczone usÅugi', subtitle: 'Pozwala wybraÄ powiÄzania poÅÄczonych usÅug przez referencjÄ.' },
                allowMcpSelectionOverride: { title: 'WybÃ³r MCP', subtitle: 'Pozwala nadpisaÄ odziedziczony wybÃ³r serwerÃ³w MCP.' },
                allowTranscriptStorageOverride: { title: 'Przechowywanie transkrypcji', subtitle: 'Pozwala wybraÄ zgodny tryb przechowywania.' },
            },
            permissionCeiling: {
                title: 'Limit uprawnieÅ',
                subtitle: 'Opcjonalny dodatkowy limit poniÅ¼ej uprawnieÅ wywoÅujÄcego.',
                options: {
                    inherit: { title: 'Bez dodatkowego limitu', subtitle: 'UÅ¼yj uprawnieÅ wywoÅujÄcego jako jedynego limitu.' },
                    default: { title: 'DomyÅlny', subtitle: 'Wymaga normalnego zachowania zatwierdzania lub niÅ¼szego.' },
                    acceptEdits: { title: 'Akceptuj edycje', subtitle: 'Pozwala na automatyczne edycje, ale nie peÅne obejÅcie.' },
                    bypassPermissions: { title: 'OmiÅ uprawnienia', subtitle: 'Pozwala na peÅne obejÅcie tylko wtedy, gdy wywoÅujÄcy teÅ¼ je ma.' },
                    plan: { title: 'Planowanie', subtitle: 'Ogranicza tworzone sesje do planowania lub tylko odczytu.' },
                    'read-only': { title: 'Tylko odczyt', subtitle: 'Ogranicza tworzone sesje do zachowania tylko do odczytu.' },
                    'safe-yolo': { title: 'Bezpieczne yolo', subtitle: 'Pozwala na bezpieczne automatyczne zapisy w obszarze roboczym.' },
                    yolo: { title: 'Tryb yolo', subtitle: 'Pozwala do yolo tylko wtedy, gdy wywoÅujÄcy teÅ¼ je ma.' },
                },
            },
        },
        status: {
            allowed: ({ count }: { count: number }) => `${count} dozwolone`,
            askFirst: ({ count }: { count: number }) => `${count} najpierw zapytaj`,
            off: ({ count }: { count: number }) => `${count} wyÅÄczone`,
            unavailable: ({ count }: { count: number }) => `${count} niedostÄpne`,
        },
        modes: {
            off: 'WyÅÄczone',
            askFirst: 'Najpierw zapytaj',
            allowed: 'Dozwolone',
        },
        sections: {
            app: 'W aplikacji',
            voice: 'GÅos',
            integrations: 'Integracje',
        },
        badges: {
            unavailable: 'NiedostÄpne',
        },
        reasons: {
            voiceFeature: 'WÅÄcz ustawienia Asystenta gÅosowego, aby uÅ¼yÄ tego celu.',
            voiceInventoryPrivacy: 'WÅÄcz opcjÄ UdostÄpnij inwentarz urzÄdzenia w ustawieniach prywatnoÅci Asystenta gÅosowego, aby uÅ¼yÄ tego celu.',
            mcpFeature: 'WÅÄcz serwery MCP, aby wystawiaÄ tÄ akcjÄ przez MCP.',
            executionRunsFeature: 'WÅÄcz execution runs, aby uÅ¼yÄ tej akcji lub celu.',
            memorySearchFeature: 'WÅÄcz lokalne wyszukiwanie pamiÄci, aby uÅ¼yÄ tej akcji.',
            sessionHandoffFeature: 'WÅÄcz obsÅugÄ handoff sesji, aby uÅ¼yÄ tej akcji.',
            notAvailableInThisApp: 'To miejsce wyÅwietlania nie jest jeszcze dostÄpne w tym kliencie.',
        },
        targets: {
            session_header: {
                title: 'NagÅÃ³wek sesji',
                subtitle: 'Widoczne na pasku narzÄdzi nagÅÃ³wka sesji.',
            },
            session_action_menu: {
                title: 'Menu sesji',
                subtitle: 'Widoczne w menu akcji sesji.',
            },
            session_info: {
                title: 'SzczegÃ³Åy sesji',
                subtitle: 'Widoczne na ekranie informacji o sesji.',
            },
            command_palette: {
                title: 'Paleta poleceÅ',
                subtitle: 'Widoczne w globalnej palecie poleceÅ.',
            },
            slash_command: {
                title: 'Polecenie slash',
                subtitle: 'DostÄpne z selektorÃ³w akcji w stylu slash-command.',
            },
            agent_input_chips: {
                title: 'Kafelki kompozytora',
                subtitle: 'WyÅwietlane jako szybkie kafelki obok pola wprowadzania agenta.',
            },
            voice_panel: {
                title: 'Panel gÅosowy',
                subtitle: 'WyÅwietlane w panelu asystenta gÅosowego.',
            },
            run_list: {
                title: 'Lista uruchomieÅ',
                subtitle: 'Widoczne na listach execution run.',
            },
            run_card: {
                title: 'Karty uruchomieÅ',
                subtitle: 'Widoczne na kartach execution run.',
            },
            voice_tool: {
                title: 'NarzÄdzie gÅosowe',
                subtitle: 'DostÄpne dla agenta gÅosowego jako wywoÅywalne narzÄdzie.',
            },
            voice_action_block: {
                title: 'Blok akcji gÅosowej',
                subtitle: 'WyÅwietlane wewnÄtrz blokÃ³w akcji gÅosowej i ich elementÃ³w.',
            },
            session_agent: {
                title: 'Sesja AI',
                subtitle: 'Kontroluje narzÄdzia dostÄpne dla asystenta dziaÅajÄcego w sesji Happier.',
            },
            mcp: {
                title: 'MCP',
                subtitle: 'Kontroluje zewnÄtrznych klientÃ³w MCP uÅ¼ywajÄcych katalogu akcji MCP Happier.',
            },
            cli: {
                title: 'CLI sterowania sesjÄ',
                subtitle: 'DostÄpne przez interfejs CLI sterowania sesjÄ.',
            },
            contextual_ui: {
                title: 'Interfejs kontekstowy',
                subtitle: 'WyÅwietlane w kontekstowych powierzchniach UI bez dedykowanego miejsca.',
            },
        },
    },

settingsSession: {
    terminalHostTitle: 'Host terminala dla nowych sesji',
    terminalHostNone: 'Bez hosta terminala',
    newSessionAfterSend: { title: "Po wysÅaniu", footer: "Wybierz, co ma siÄ dziaÄ po wysÅaniu z edytora nowej sesji. Przytrzymaj WyÅlij, aby dla jednej wiadomoÅci wybraÄ drugÄ opcjÄ.", openTitle: "OtwÃ³rz sesjÄ", openSubtitle: "PrzejdÅº do sesji, gdy tylko siÄ rozpocznie.", startAnotherTitle: "ZostaÅ i rozpocznij kolejnÄ", startAnotherSubtitle: "Kontynuuj uruchamianie w tle i otwÃ³rz nowy szkic." },
    newSessionDraftEntry: {
        title: 'Wersje robocze nowej sesji',
        footer: 'Wybierz, czy Nowa sesja ma kontynuowaÄ wersjÄ roboczÄ z tego urzÄdzenia, czy otworzyÄ nowÄ.',
        resumeTitle: 'WznÃ³w poprzedniÄ wersjÄ roboczÄ',
        resumeSubtitle: 'Kontynuuj wersjÄ roboczÄ rozpoczÄtÄ przez NowÄ sesjÄ na tym urzÄdzeniu.',
        freshTitle: 'Zawsze zaczynaj od nowa',
        freshSubtitle: 'Otwieraj nowÄ wersjÄ roboczÄ za kaÅ¼dym wybraniem Nowej sesji.',
    },
	      sessionList: {
	          title: 'Lista sesji',
	          footer: 'Dostosuj, co jest widoczne w wierszu sesji.',
	          tagsTitle: 'Tagi sesji',
	          tagsEnabledSubtitle: 'Kontrolki tagÃ³w widoczne na liÅcie sesji',
	          tagsDisabledSubtitle: 'Kontrolki tagÃ³w ukryte',
           agentActivityCountTitle: 'Liczba agentÃ³w w wierszach',
           agentActivityCountEnabledSubtitle: 'Pokazuj, ilu agentÃ³w pracuje nad kaÅ¼dÄ sesjÄ',
           agentActivityCountDisabledSubtitle: 'Nie pokazuj liczby agentÃ³w w wierszach',
	          workingStatusAnimatedTextTitle: 'Animowany tekst pracy',
	          workingStatusAnimatedTextEnabledSubtitle: 'Zmieniaj czasowniki pracy podczas dziaÅania sesji',
	          workingStatusAnimatedTextDisabledSubtitle: 'Pokazuj staÅÄ etykietÄ pracuje... podczas dziaÅania sesji',
	          backgroundWorkAttentionModeTitle: "Nieprzeczytane odpowiedzi podczas pracy w tle",
	          backgroundWorkAttentionModeSubtitle: "Wybierz, gdzie pojawiajÄ siÄ nieprzeczytane odpowiedzi, gdy praca w tle trwa nadal. ProÅby skierowane do ciebie nadal wymagajÄ uwagi.",
	          backgroundWorkAttentionKeepWorkingTitle: "Zachowaj status pracy",
	          backgroundWorkAttentionKeepWorkingSubtitle: "Zachowaj status pracy i pokaÅ¼ niebieskÄ kropkÄ na Årodku dla nieprzeczytanych odpowiedzi",
	          backgroundWorkAttentionKeepWorkingUnreadTitle: "PokaÅ¼ status nieprzeczytanej odpowiedzi w sekcji Pracuje",
	          backgroundWorkAttentionKeepWorkingUnreadSubtitle: "Pozostaw sesje w sekcji âPracujeâ i pokazuj status nieprzeczytanej odpowiedzi, dopÃ³ki jej nie przeczytasz",
	          backgroundWorkAttentionShowUnreadTitle: "PrzenieÅ sesje z nieprzeczytanymi odpowiedziami do sekcji Wymaga uwagi",
	          backgroundWorkAttentionShowUnreadSubtitle: "PrzenieÅ sesje z nieprzeczytanymi odpowiedziami do sekcji Wymaga uwagi, gdy praca w tle trwa nadal",
	          attentionPromotionModeTitle: 'Sesje wymagajÄce uwagi',
	          attentionPromotionModeSubtitle: 'Wybierz, gdzie pojawiajÄ siÄ sesje czekajÄce na Ciebie lub gotowe do przeglÄdu',
	          attentionPromotionModeOffTitle: 'Zostaw w zwykÅym miejscu',
	          attentionPromotionModeOffSubtitle: 'Zachowaj listÄ dokÅadnie wedÅug grup i sortowania',
	          attentionPromotionModeGlobalTitle: 'Grupuj u gÃ³ry',
	          attentionPromotionModeGlobalSubtitle: 'PokaÅ¼ jednÄ sekcjÄ uwagi nad resztÄ',
	          attentionPromotionModeWithinGroupsTitle: 'PrzenieÅ na gÃ³rÄ bieÅ¼Äcej grupy',
	          attentionPromotionModeWithinGroupsSubtitle: 'Zachowaj sesje w ich folderze lub obszarze roboczym',
	          reminderAutoClearOnOpenTitle: "Usuwaj przypomnienia po otwarciu",
	          reminderAutoClearOnOpenSubtitle: "WyÅÄcz, aby rÄcznie usuwaÄ przypomnienia, ktÃ³rych termin minÄÅ. PrzyszÅe pozostajÄ zaplanowane.",
	          attentionStandingDefaultTitle: 'Zatrzymuj sesje w sekcji Wymaga uwagi',
	          attentionStandingDefaultEnabledSubtitle: 'KaÅ¼da sesja zostaje, dopÃ³ki jej nie usuniesz',
	          attentionStandingDefaultDisabledSubtitle: 'Zatrzymuj sesje pojedynczo',
	          attentionStandingDefaultUnavailableSubtitle: 'Najpierw wybierz umiejscowienie w Sesje wymagajÄce uwagi',
	          workingPlacementModeTitle: 'PracujÄce sesje',
	          workingPlacementModeSubtitle: 'Wybierz, gdzie pojawiajÄ siÄ sesje, ktÃ³re wÅaÅnie pracujÄ',
	          workingPlacementModeOffTitle: 'Zostaw w zwykÅym miejscu',
	          workingPlacementModeOffSubtitle: 'Zachowaj pracujÄce sesje dokÅadnie wedÅug grup i sortowania',
	          workingPlacementModeGlobalTitle: 'Grupuj u gÃ³ry',
	          workingPlacementModeGlobalSubtitle: 'PokaÅ¼ sekcjÄ pracy pod sesjami wymagajÄcymi uwagi',
	          workingPlacementModeWithinGroupsTitle: 'PrzenieÅ na gÃ³rÄ bieÅ¼Äcej grupy',
	          workingPlacementModeWithinGroupsSubtitle: 'Zachowaj pracujÄce sesje w ich folderze lub obszarze roboczym',
	          narrowWorkingIndicatorTitle: 'WÄski wskaÅºnik pracy',
	          narrowWorkingIndicatorSpinnerSelectedSubtitle: 'PokaÅ¼ maÅy neutralny spinner w wÄskich wierszach',
	          narrowWorkingIndicatorPulseSelectedSubtitle: 'PokaÅ¼ pulsujÄcÄ kropkÄ w wÄskich wierszach',
	          narrowWorkingIndicatorSpinnerTitle: 'Spinner',
	          narrowWorkingIndicatorSpinnerSubtitle: 'Kompaktowy neutralny spinner, gdy sesja pracuje.',
	          narrowWorkingIndicatorPulseTitle: 'PulsujÄca kropka',
	          narrowWorkingIndicatorPulseSubtitle: 'Kompaktowa animowana kropka, gdy sesja pracuje.',
	          workingIndicatorTitle: 'WskaÅºnik pracy',
	          workingIndicatorSpinnerSelectedSubtitle: 'Pokazuj maÅy neutralny spinner, gdy sesje pracujÄ',
	          workingIndicatorPulseSelectedSubtitle: 'Pokazuj pulsujÄcÄ kropkÄ, gdy sesje pracujÄ',
	          workingIndicatorSpinnerTitle: 'Spinner',
	          workingIndicatorSpinnerSubtitle: 'Kompaktowy neutralny spinner, gdy sesja pracuje.',
	          workingIndicatorPulseTitle: 'PulsujÄca kropka',
	          workingIndicatorPulseSubtitle: 'Kompaktowa animowana kropka, gdy sesja pracuje.',
	          identityDisplayTitle: 'ToÅ¼samoÅÄ sesji',
	          identityDisplaySubtitle: 'Wybierz, co pojawia siÄ przed nazwami sesji na liÅcie.',
	          identityDisplayAvatarTitle: 'Awatar',
	          identityDisplayAvatarSubtitle: 'PokaÅ¼ wygenerowany awatar kaÅ¼dej sesji.',
	          identityDisplayAgentLogoTitle: 'Logo agenta',
	          identityDisplayAgentLogoSubtitle: 'PokaÅ¼ logo agenta dla kaÅ¼dej sesji.',
	          identityDisplayNoneTitle: 'Brak',
	          identityDisplayNoneSubtitle: 'Ukryj znacznik toÅ¼samoÅci w wierszach sesji.',
	          headerIdentityDisplayTitle: 'ToÅ¼samoÅÄ nagÅÃ³wka sesji',
	          headerIdentityDisplaySubtitle: 'Wybierz, co pojawia siÄ przed tytuÅem wewnÄtrz sesji.',
	          headerIdentityDisplayAvatarTitle: 'Awatar',
	          headerIdentityDisplayAvatarSubtitle: 'PokaÅ¼ wygenerowany awatar sesji.',
	          headerIdentityDisplayAgentLogoTitle: 'Logo agenta',
	          headerIdentityDisplayAgentLogoSubtitle: 'PokaÅ¼ logo agenta obsÅugujÄcego sesjÄ.',
	          headerIdentityDisplayNoneTitle: 'Brak',
	          headerIdentityDisplayNoneSubtitle: 'Zacznij nagÅÃ³wek od tytuÅu sesji.',
	          activeColorTitle: 'Aktywny kolor tytuÅu',
	          activeColorSubtitle: 'Wybierz, ktÃ³re sesje uÅ¼ywajÄ aktywnego koloru tytuÅu.',
	          activeColorActivityAndAttentionTitle: 'AktywnoÅÄ i uwaga',
	          activeColorActivityAndAttentionSubtitle: 'UÅ¼ywaj aktywnego koloru dla sesji pracujÄcych i wymagajÄcych uwagi.',
	          activeColorAttentionOnlyTitle: 'Tylko uwaga',
	          activeColorAttentionOnlySubtitle: 'UÅ¼ywaj aktywnego koloru tylko dla sesji wymagajÄcych Twojej uwagi.',
	          activeColorAllActiveTitle: 'Wszystkie aktywne sesje',
	          activeColorAllActiveSubtitle: 'UÅ¼ywaj aktywnego koloru dla kaÅ¼dej aktywnej i poÅÄczonej sesji.',
	          folderSortModeTitle: 'KolejnoÅÄ folderÃ³w',
	          folderSortModeSubtitle: 'Wybierz, jak foldery i sesje wspÃ³ÅdzielÄ listÄ.',
	          folderSortModeFoldersFirstTitle: 'Najpierw foldery',
	          folderSortModeFoldersFirstSubtitle: 'Grupuj foldery nad sesjami w kaÅ¼dym obszarze roboczym lub folderze.',
	          folderSortModeMixedTitle: 'Wymieszane z sesjami',
	          folderSortModeMixedSubtitle: 'PozwÃ³l folderom i sesjom zachowaÄ dokÅadnÄ wspÃ³lnÄ kolejnoÅÄ.',
	          sectionModeTitle: 'Sekcje sesji',
	          sectionModeActivitySelectedSubtitle: 'Oddziel sesje aktywne i nieaktywne',
	          sectionModeSingleSelectedSubtitle: 'PokaÅ¼ jednÄ sekcjÄ sesji pogrupowanÄ wedÅug workspace',
	          sectionModeActivityTitle: 'Aktywne i nieaktywne',
	          sectionModeActivitySubtitle: 'Oddziel sesje wedÅug aktywnoÅci przed grupowaniem wedÅug workspace.',
	          sectionModeSingleTitle: 'Wszystkie sesje razem',
	          sectionModeSingleSubtitle: 'UÅ¼yj jednej sekcji sesji i zachowaj grupowanie wedÅug workspace dla kaÅ¼dej sesji.',
	          workspacePathDisplayTitle: 'Nazwy obszarÃ³w roboczych',
	          workspacePathDisplayNameSelectedSubtitle: 'DomyÅlnie pokazuj nazwÄ ostatniego folderu',
	          workspacePathDisplayPathSelectedSubtitle: 'Pokazuj peÅnÄ ÅcieÅ¼kÄ obszaru roboczego',
	          workspacePathDisplayName: 'Nazwa folderu',
	          workspacePathDisplayNameDescription: 'UÅ¼yj ostatniego segmentu ÅcieÅ¼ki, chyba Å¼e zmieniono nazwÄ obszaru roboczego.',
	          workspacePathDisplayPath: 'PeÅna ÅcieÅ¼ka',
	          workspacePathDisplayPathDescription: 'UÅ¼yj sformatowanej ÅcieÅ¼ki obszaru roboczego, chyba Å¼e zmieniono jego nazwÄ.',
	          workspaceFaviconsTitle: 'Favikony obszarÃ³w roboczych',
	          workspaceFaviconsEnabledSubtitle: 'Pokazuj wykryte favikony projektu obok nazw obszarÃ³w roboczych',
	          workspaceFaviconsDisabledSubtitle: 'Ukryj favikony projektu w nagÅÃ³wkach obszarÃ³w roboczych',
	          workspaceMachineSubtitlesTitle: 'Nazwy maszyn',
	          workspaceMachineSubtitlesEnabledSubtitle: 'Pokazuj nazwÄ maszyny pod nazwami obszarÃ³w roboczych, gdy jest potrzebna',
	          workspaceMachineSubtitlesDisabledSubtitle: 'Ukryj nazwy maszyn w nagÅÃ³wkach obszarÃ³w roboczych',
	      },
	      mobileWorkspaceExperience: {
	          groupTitle: 'Mobilny obszar roboczy',
	          groupFooter: 'OkreÅla sposÃ³b organizacji ekranÃ³w sesji na telefonach.',
	          title: 'Tryb kokpitu',
	          subtitle: 'Wybierz ukÅad telefonu uÅ¼ywany w sesjach.',
	          options: {
	              cockpitTitle: 'Kokpit',
	              cockpitSubtitle: 'UÅ¼yj dolnych kart dla czatu, plikÃ³w, Git, kart i terminala.',
	              classicTitle: 'Klasyczny',
	              classicSubtitle: 'UÅ¼yj poprzedniego ukÅadu ekranu sesji.',
	          },
	      },
	      cockpitSwipeNavigation: {
	          title: 'Przesuwanie miÄdzy sesjami',
	          enabledSubtitle: 'PrzesuÅ po dolnym pasku, aby zmieniÄ sesjÄ',
	          disabledSubtitle: 'PrzesuniÄcia po dolnym pasku nie zmieniajÄ sesji',
	      },
	      input: {
	          title: 'WyglÄd wprowadzania',
	          footer: 'Skonfiguruj wyglÄd paska wprowadzania agenta.',
	      },
          detailedBehavior: {
              title: 'SzczegÃ³Åowe zachowanie sesji',
              footer: 'OtwÃ³rz osobne strony dla kompozytora, limitÃ³w dostawcy, wznawiania i terminala.',
          },
          rootGroups: {
              launchDefaults: { title: 'DomyÅlne ustawienia nowej sesji', footer: 'Wybierz, jak rozpoczynajÄ siÄ nowe sesje i ktÃ³re wybory sÄ zapamiÄtywane.' },
              listOrganization: { title: 'Organizacja listy sesji', footer: 'Kontroluj kolejnoÅÄ, grupowanie, sekcje, nieaktywne sesje i domyÅlny panel na komputerze.' },
              rowDetails: { title: 'SzczegÃ³Åy wierszy sesji', footer: 'Wybierz, ktÃ³re etykiety i szczegÃ³Åy wizualne pojawiajÄ siÄ w kaÅ¼dym wierszu sesji.' },
              activitySignals: { title: 'SygnaÅy aktywnoÅci i stanu', footer: 'Kontroluj, jak wyrÃ³Å¼niane sÄ sesje aktywne, pracujÄce i wymagajÄce uwagi.' },
              mobileLayout: { title: 'UkÅad sesji na telefonie', footer: 'Wybierz ukÅad telefonu uÅ¼ywany wewnÄtrz sesji. W trybie kokpitu przesuniÄcie w lewo lub w prawo po dolnym pasku przechodzi do nastÄpnej lub poprzedniej sesji w ostatnio widzianej kolejnoÅci listy.' },
              agentPersonalization: { title: 'Instrukcje promptu dla agenta', footer: 'Kontroluj instrukcje, ktÃ³re proszÄ agentÃ³w o nazywanie sesji i sugerowanie odpowiedzi.' },
          },
          composer: {
              title: 'Kompozytor i wysyÅanie',
              entrySubtitle: 'Enter do wysyÅania, historia, wyglÄd kompozytora i wysyÅanie, gdy agent pracuje.',
          },
          providerLimits: {
              title: 'Limity i uÅ¼ycie dostawcy',
              entrySubtitle: 'Odzyskiwanie po limitach uÅ¼ycia i wskaÅºnik uÅ¼ycia obok kompozytora.',
          },
          resume: {
              title: 'Wznawianie i przekazanie',
              entrySubtitle: 'Wznawianie przez odtworzenie transkryptu i domyÅlne przenoszenie sesji miÄdzy maszynami.',
          },
          runtime: {
              title: 'Årodowisko i terminal',
              entrySubtitle: 'Tmux, okna Windows Terminal i zgodnoÅÄ Terminal Connect.',
          },
      banners: {
          title: 'Banery',
          footer: 'Banery nad polem wiadomoÅci moÅ¼na zwinÄÄ do plakietki stanu. Wybierz, czy ma to byÄ zapamiÄtywane.',
          rememberVisibilityTitle: 'ZapamiÄtuj widocznoÅÄ banerÃ³w',
          rememberVisibilitySubtitle: 'ZamkniÄte banery pozostajÄ ukryte we wszystkich sesjach na tym urzÄdzeniu.',
          resetHiddenTitle: 'PokaÅ¼ wszystkie ukryte banery',
          resetHiddenSubtitle: 'WyczyÅÄ banery ukryte na tym urzÄdzeniu.',
      },
      inputBehavior: {
          keepFocusTitle: "Zachowaj fokus w edytorze po wysÅaniu",
          keepFocusSubtitle: "PozostaÅ w polu wiadomoÅci, aby od razu pisaÄ nastÄpnÄ.",
          typeToFocusTitle: "Pisz z dowolnego miejsca",
          typeToFocusSubtitle: "Zacznij pisaÄ poza polem tekstowym, aby przejÅÄ do pola wiadomoÅci.",
          title: 'Zachowanie wprowadzania',
          footer: 'Skonfiguruj wysyÅanie klawiszem Enter i zachowanie historii wiadomoÅci.',
          enterToSendEnabledNativeSubtitle: 'NaciÅnij Enter, aby wysÅaÄ',
      },
      windows: {
          title: 'Windows',
          defaultModeTitle: 'DomyÅlny tryb zdalnej sesji Windows',
          windowNameTitle: 'Nazwa okna Windows Terminal',
          windowNamePlaceholder: 'happier',
          windowNameHint: 'Sesje otwierane w Windows Terminal uÅ¼ywajÄ tego nazwanego okna, aby nowe sesje mogÅy pojawiaÄ siÄ jako karty.',
      },
      advanced: {
          title: 'Zaawansowane',
      },
      messageSending: {
        inactiveResumePolicyTitle: "Automatyczne wznawianie po wysÅaniu",
        inactiveResumePolicySubtitle: "Wybierz, co Happier ma zrobiÄ po wysÅaniu do nieaktywnej sesji.",
        inactiveResumePolicy: {
          whenAvailableTitle: "Teraz lub po powrocie maszyny",
          whenAvailableSubtitle: "WznÃ³w od razu, jeÅli jest dostÄpna; w przeciwnym razie przetwÃ³rz po ponownym poÅÄczeniu daemona.",
          onlineOnlyTitle: "Tylko gdy maszyna jest online",
          onlineOnlySubtitle: "SprÃ³buj raz podczas wysyÅania. JeÅli jest niedostÄpna, pozostaw wiadomoÅÄ w kolejce.",
          manualTitle: "Nigdy automatycznie",
          manualSubtitle: "Zawsze pozostawiaj wiadomoÅci w kolejce do rÄcznego wznowienia sesji.",
        },
        title: "WysyÅanie wiadomoÅci",
        footer: 'Wybierz, co siÄ dzieje, gdy wysyÅasz wiadomoÅÄ, kiedy agent pracuje.',
        busySend: {
          addToTurnTitle: 'Wstaw do bieÅ¼Äcej tury',
          addToTurnSubtitle: 'Agent od razu jÄ czyta i pracuje dalej, jak przy pisaniu w jego terminalu. JeÅli nie moÅ¼e jej przyjÄÄ w trakcie tury, wiadomoÅÄ czeka w OczekujÄcych do koÅca tury.',
          waitForTurnTitle: 'Dodaj do kolejki do koÅca tury',
          waitForTurnSubtitle: 'WiadomoÅÄ zostaje w OczekujÄcych, gdzie moÅ¼esz jÄ edytowaÄ lub zmieniÄ kolejnoÅÄ, i zostanie wysÅana po turze.',
          interruptTitle: 'Przerwij i wyÅlij',
          interruptSubtitle: 'Zatrzymuje pracÄ agenta i od razu wysyÅa wiadomoÅÄ.',
        },
        inactiveSessionsTitle: 'Nieaktywne sesje',
        inactiveSessionsFooter: 'Dotyczy wysyÅania do sesji, ktÃ³rej agent siÄ zatrzymaÅ lub ktÃ³rej maszyna jest offline.',
        pendingDrainModeTitle: "Przetwarzanie kolejki oczekujÄcych",
        pendingDrainModeFooter:
          "Wybierz, czy agent pobiera jednÄ wiadomoÅÄ przy kaÅ¼dej gotowoÅci, czy grupuje caÅÄ kolejkÄ oczekujÄcych.",
        pendingDrainMode: {
          oneAtATimeTitle: "Jedna wiadomoÅÄ naraz",
          oneAtATimeSubtitle:
            "Przetwarzaj tylko nastÄpnÄ oczekujÄcÄ wiadomoÅÄ za kaÅ¼dym razem, gdy agent jest gotowy.",
          drainAllTitle: "OprÃ³Å¼nij wszystkie oczekujÄce",
          drainAllSubtitle:
            "Przetwarzaj razem wszystkie wiadomoÅci w kolejce przy nastÄpnej gotowoÅci (starsze zachowanie).",
        },
        pendingDeliveryTimingTitle: "Moment obsÅugi kolejki oczekujÄcych",
        pendingDeliveryTimingFooter:
          "Wybierz, czy wiadomoÅci oczekujÄce majÄ zostaÄ wysÅane po gotowoÅci odpowiedzi gÅÃ³wnej, czy czekaÄ aÅ¼ Åledzona aktywnoÅÄ runtime bÄdzie bezczynna.",
        pendingDeliveryTiming: {
          afterForegroundReadyTitle: "Po odpowiedzi gÅÃ³wnej",
          afterForegroundReadySubtitle:
            "WyÅlij wiadomoÅci oczekujÄce, gdy agent moÅ¼e przyjÄÄ nastÄpnÄ turÄ.",
          afterRuntimeIdleTitle: "Gdy runtime jest bezczynny",
          afterRuntimeIdleSubtitle:
            "Zatrzymaj wiadomoÅci oczekujÄce, dopÃ³ki Åledzona aktywnoÅÄ runtime nadal trwa.",
        },
        nonSteerablePromptTitle: 'Gdy wiadomoÅÄ nie moÅ¼e sterowaÄ aktywnÄ turÄ',
        nonSteerablePromptFooter: 'Zmiany trybu uprawnieÅ oraz /clear lub /compact nie mogÄ zostaÄ zastosowane w trakcie tury. Wybierz, co Happier robi z takÄ wiadomoÅciÄ, gdy agent jest zajÄty.',
        nonSteerablePrompt: {
          askTitle: 'Pytaj za kaÅ¼dym razem',
          askSubtitle: 'Zaproponuj âPrzerwij i wyÅlij terazâ lub âDodaj do kolejki po turzeâ.',
          queueSilentlyTitle: 'Kolejkuj bez pytania',
          queueSilentlySubtitle: 'UmieÅÄ wiadomoÅÄ w OczekujÄcych bez pytania.',
          offTitle: 'WyÅÄczone (starsze zachowanie)',
          offSubtitle: 'WysyÅaj jak dotychczas, nawet jeÅli zmiana nie moÅ¼e zostaÄ zastosowana w trakcie tury.',
        },
      },
      usageLimitRecovery: {
        title: "Odzyskiwanie po limicie uÅ¼ycia",
        footer:
          "Wybierz, co Happier robi, gdy dostawca prosi o odczekanie przed kontynuacjÄ.",
        modeTitle: "Gdy osiÄgniÄto limit uÅ¼ycia",
        askTitle: "Pytaj za kaÅ¼dym razem",
        askSubtitle: "PokaÅ¼ akcje sesji przed czekaniem lub ponowieniem.",
        askSelectedSubtitle: "Pytaj przed czekaniem lub ponowieniem.",
        autoWaitTitle: "Kontynuuj automatycznie",
        autoWaitSubtitle:
          "Poczekaj i wznÃ³w, gdy dostawca zgÅosi, Å¼e uÅ¼ycie jest znÃ³w dostÄpne.",
        autoWaitSelectedSubtitle: "Czekaj i wznawiaj automatycznie.",
        resumePromptTitle: "Prompt kontynuacji",
        resumePromptStandardTitle: "WyÅlij prompt kontynuacji",
        resumePromptStandardSubtitle:
          "Po odzyskaniu poproÅ dostawcÄ o kontynuacjÄ od przerwanego kontekstu.",
        resumePromptStandardSelectedSubtitle:
          "WyÅlij prompt kontynuacji po odzyskaniu.",
        resumePromptOffTitle: "Nie wysyÅaj automatycznie",
        resumePromptOffSubtitle:
          "Pozostaw sesjÄ oczekujÄcÄ na rÄczne wejÅcie po odzyskaniu.",
        resumePromptOffSelectedSubtitle:
          "Czekaj na rÄczne wejÅcie po odzyskaniu.",
        resumePromptCustomTitle: "WyÅlij wÅasny prompt",
        resumePromptCustomSubtitle:
          "Po odzyskaniu wyÅlij wÅasny prompt kontynuacji.",
        resumePromptCustomSelectedSubtitle:
          "WysyÅaj wÅasny prompt kontynuacji po odzyskaniu.",
        customResumePromptTitle: "WÅasny prompt kontynuacji",
        customResumePromptPlaceholder: "Kontynuuj od miejsca, w ktÃ³rym skoÅczyÅeÅ.",
      },
      providerUsageGauge: {
          numberTitle: "Liczba w Årodku pierÅcieni",
          numberSubtitle: "Wybierz limit dla liczby w pierÅcieniach. JeÅli jest niedostÄpny, uÅ¼ywany jest najbardziej ograniczajÄcy limit.",
        title: "UÅ¼ycie dostawcy",
        footer:
          "Wybierz wskaÅºniki edytora dla wszystkich kont. UwzglÄdniajÄ limity uÅ¼ycia wybrane w kaÅ¼dej puli. Ulubione dodajÄ wskaÅºniki aktywnego konta.",
        visibilityTitle: "PokaÅ¼ wskaÅºnik uÅ¼ycia dostawcy",
        visibilityEnabledSubtitle:
          "Pokazuj pozostaÅy limit dostawcy obok pola wpisywania, gdy jest dostÄpny.",
        visibilityHiddenSubtitle: "Ukryj limit dostawcy przy polu wpisywania.",
        windowTitle: "Okresy wskaÅºnikÃ³w",
        labelsTitle: 'PokaÅ¼ etykiety uÅ¼ycia',
        labelsSubtitle: 'WyÅwietlaj etykiety wskaÅºnikÃ³w kontekstu i dostawcy.',
        windowMostConstrainedTitle: "Najbardziej ograniczone",
        windowMostConstrainedSubtitle:
          "Pokazuj wiarygodne okno limitu z najmniejszym pozostaÅym limitem.",
        windowDailyTitle: "Dzienne",
        windowDailySubtitle: "Preferuj dzienne okno limitu.",
        windowWeeklyTitle: "Tygodniowe",
        windowWeeklySubtitle: "Preferuj tygodniowe okno limitu.",
        windowSessionTitle: "KrÃ³tki okres",
        windowSessionSubtitle: "PokaÅ¼ krÃ³tkie okresy limitÃ³w, na przykÅad piÄÄ godzin.",
        windowPrimaryTitle: "GÅÃ³wne",
        windowPrimarySubtitle: "Preferuj gÅÃ³wne okno limitu dostawcy.",
        windowSecondaryTitle: "Dodatkowe",
        windowSecondarySubtitle: "Preferuj dodatkowe okno limitu dostawcy.",
      },
      thinking: {
        title: "MyÅlenie",
        footer:
          "Kontroluje, jak wiadomoÅci myÅlenia agenta pojawiajÄ siÄ w transkrypcie sesji.",
          displayModeTitle: "WyÅwietlanie myÅlenia",
          displayMode: {
            inlineSummaryTitle: "W linii (podsumowanie)",
            inlineSummarySubtitle: "PokaÅ¼ jednolinijkowe podsumowanie; dotknij, aby rozwinÄÄ.",
            inlineTitle: "W linii (peÅne)",
            inlineSubtitle: "PokaÅ¼ peÅnÄ treÅÄ myÅlenia bezpoÅrednio w transkrypcie.",
            toolTitle: "Karta narzÄdzia",
            toolSubtitle: "Pokazuj wiadomoÅci myÅlenia jako kartÄ narzÄdzia \"Rozumowanie\".",
            hiddenTitle: "Ukryte",
            hiddenSubtitle: "Ukrywaj wiadomoÅci myÅlenia w transkrypcie.",
          },
              inlineChromeTitle: "Karty myÅlenia",
              inlineChromeSubtitle: "Pokazuj myÅlenie w linii z subtelnym tÅem karty.",
        },
      toolRendering: {
        title: "Renderowanie narzÄdzi",
          footer:
            "Kontroluje, ile szczegÃ³ÅÃ³w narzÄdzi jest pokazywanych w osi czasu sesji. To preferencja interfejsu; nie zmienia zachowania agenta.",
          defaultToolDetailLevelTitle: "DomyÅlny poziom szczegÃ³ÅÃ³w narzÄdzi",
          expandedToolDetailLevelTitle: "Poziom szczegÃ³ÅÃ³w po rozwiniÄciu",
          cardTapActionTitle: "Akcja dotkniÄcia",
          timelineChrome: {
            title: "Styl narzÄdzi w osi czasu",
            cardsTitle: "Karty",
          cardsSubtitle:
            "Karty narzÄdzi z treÅciÄ inline (zaleÅ¼nie od poziomu szczegÃ³ÅÃ³w).",
          activityFeedTitle: "KanaÅ narzÄdzi",
          activityFeedSubtitle:
            "Kompaktowe wiersze zoptymalizowane pod duÅ¼Ä liczbÄ narzÄdzi.",
        },
        cardDensity: {
          title: "GÄstoÅÄ kart",
          comfortableTitle: "Wygodna",
          comfortableSubtitle: "WiÄcej odstÄpÃ³w i wyraÅºniejsze rozdzielenie.",
          compactTitle: "Kompaktowa",
          compactSubtitle: "Mniej odstÄpÃ³w i mniejsze nagÅÃ³wki.",
        },
        activityFeed: {
          defaultDetailTitle: "DomyÅlne szczegÃ³Åy (kanaÅ narzÄdzi)",
          expandedDetailTitle: "SzczegÃ³Åy po rozwiniÄciu (kanaÅ narzÄdzi)",
          tapActionTitle: "Akcja dotkniÄcia (kanaÅ narzÄdzi)",
          tapAction: {
            expandTitle: "RozwiÅ",
            expandSubtitle:
              "DotkniÄcie rozwija lub zwija szczegÃ³Åy inline.",
            openTitle: "OtwÃ³rz",
            openSubtitle: "DotkniÄcie otwiera peÅny widok narzÄdzia.",
          },
          defaultExpandedTitle: "DomyÅlnie rozwiniÄte",
          defaultExpandedSubtitle:
            "DomyÅlnie rozwijaj wiersze narzÄdzi w kanale narzÄdzi.",
        },
        localControlDefaultTitle: "DomyÅlnie (kontrola lokalna)",
        showDebugByDefaultTitle: "DomyÅlnie pokazuj debug",
        showDebugByDefaultSubtitle:
          "Automatycznie rozwijaj surowe payloady narzÄdzi w peÅnym widoku narzÄdzia.",
      },
      transcript: {
        title: "Transkrypt",
        entrySubtitle: "OtwÃ³rz ustawienia transkryptu",
        footer:
          "Dostosuj sposÃ³b wyÅwietlania czatÃ³w i zachowanie transkryptu.",
        codeDiffs: 'Kod i diffy',
        codeDiffsFooter: 'Skonfiguruj sposÃ³b wyÅwietlania kodu i diffÃ³w w transkrypcie.',
        layoutTitle: "UkÅad",
        layoutFooter:
          "Wybierz miÄdzy prostym transkryptem liniowym a grupowaniem na tury.",
        layoutPickerTitle: "UkÅad transkryptu",
        messageTimestampsTitle: "Pokazuj godzinÄ i datÄ pod wiadomoÅciami",
        messageTimestampsSubtitle:
          "WyÅwietlaj znacznik czasu kaÅ¼dej wiadomoÅci uÅ¼ytkownika i asystenta pod wiadomoÅciÄ.",
        messageTimestamps: {
          hoverWebHiddenMobileTitle: "Po najechaniu w webie, ukryte na telefonie",
          hoverWebHiddenMobileSubtitle:
            "Pokazuj znaczniki czasu z akcjami wiadomoÅci w webie i ukrywaj je na telefonie.",
          hoverWebAlwaysMobileTitle: "Po najechaniu w webie, zawsze na telefonie",
          hoverWebAlwaysMobileSubtitle:
            "Pokazuj znaczniki czasu z akcjami wiadomoÅci w webie i zawsze pokazuj je na telefonie.",
          alwaysTitle: "Zawsze widoczne",
          alwaysSubtitle: "Zawsze pokazuj znaczniki czasu pod wiadomoÅciami transkryptu.",
          neverTitle: "Nigdy",
          neverSubtitle: "Ukrywaj znaczniki czasu pod wiadomoÅciami transkryptu.",
        },
        messageActions: {
          groupTitle: 'Akcje wiadomoÅci',
          groupFooter: 'Skonfiguruj zaznaczanie wiadomoÅci i akcje przekazywania w transkrypcie.',
          selectionEnabled: {
            title: 'WÅÄcz zaznaczanie wiadomoÅci',
            subtitle: 'PokaÅ¼ ikonÄ zaznaczania pod wiadomoÅciami, aby kopiowaÄ lub przekazywaÄ je zbiorczo',
          },
          sendToSessionEnabled: {
            title: 'WÅÄcz wysyÅanie do sesji',
            subtitle: 'PokaÅ¼ zbiorczÄ akcjÄ wysyÅania, ktÃ³ra dodaje wybrane wiadomoÅci do szkicu innej sesji',
          },
          template: {
            title: 'Szablon wysyÅania do sesji',
            subtitle: 'UÅ¼yj {{MESSAGES}}, {{SELECTED_COUNT}} i {{SOURCE_SESSION_NAME}} jako symboli zastÄpczych',
            placeholder: '{{MESSAGES}}',
            warningMissingPlaceholder: 'WskazÃ³wka: dodaj {{MESSAGES}}, aby okreÅliÄ, gdzie pojawiÄ siÄ wybrane wiadomoÅci',
          },
          bulkCopyFormat: {
            title: 'Format kopiowania',
            subtitle: 'Jak formatowaÄ skopiowane wiadomoÅci',
            markdownLabeled: 'Markdown z etykietami rÃ³l (zalecane)',
            plain: 'ZwykÅy tekst',
          },
        },
        layout: {
          linearTitle: "Liniowy",
          linearSubtitle: "PokaÅ¼ wiadomoÅci jako pÅaskÄ listÄ.",
          turnsTitle: "Tury",
          turnsSubtitle: "Grupuj wiadomoÅci w tury uÅ¼ytkownik/asystent.",
        },
        toolCallsGroupTitle: "Grupuj wywoÅania narzÄdzi",
        toolCallsGroupSubtitle:
          "Kompaktuj wywoÅania narzÄdzi w sekcjÄ wywoÅaÅ narzÄdzi w kaÅ¼dej turze.",
        toolCallsGroupBackgroundTitle: "TÅo grup wywoÅaÅ",
        toolCallsGroupBackgroundSubtitle:
          "PokaÅ¼ tÅo za grupami wywoÅaÅ w trybie feed narzÄdzi.",
        toolAppearanceTitle: "WyglÄd narzÄdzi",
        toolAppearanceSubtitle:
          "Dostosuj wyglÄd narzÄdzi w transkrypcie.",
        motionTitle: "Animacje",
        motionFooter: "Kontroluj animacje w transkrypcie.",
        motionPickerTitle: "Animacje",
        motion: {
          offTitle: "WyÅÄczone",
          offSubtitle: "WyÅÄcz animacje transkryptu.",
          subtleTitle: "Subtelne (domyÅlne)",
          subtleSubtitle: "Szybki, minimalny ruch dla nowej aktywnoÅci.",
          fullTitle: "PeÅne",
          fullSubtitle: "Bardziej ekspresyjne animacje i przejÅcia.",
        },
        advancedMotionTitle: "Zaawansowane animacjeâ¦",
        advancedMotionSubtitle:
          "Dostosuj okno ÅwieÅ¼oÅci i przeÅÄczniki animacji.",
        scrollTitle: "Przewijanie",
        scrollFooter:
          "Kontroluj przypiÄcie do doÅu i zachowanie skoku na dÃ³Å.",
          scrollPinTitle: "Przypnij do doÅu",
          scrollPinSubtitle: "PodÄÅ¼aj za nowymi wiadomoÅciami, gdy jesteÅ na dole.",
          jumpToBottomTitle: "Skocz na dÃ³Å",
          jumpToBottomButtonLabel: "Skocz na dÃ³Å",
          jumpToBottomButtonNewActivityLabel: ({ count }: { count: number }) => `${count} ${count === 1 ? "nowy element aktywnoÅci" : "nowe elementy aktywnoÅci"}, skocz na dÃ³Å`,
          jumpToBottomSubtitle:
            "PokaÅ¼ przycisk, gdy przewiniesz w gÃ³rÄ i pojawi siÄ nowa aktywnoÅÄ.",
            advancedScrollTitle: "Zaawansowane przewijanieâ¦",
          advancedScrollSubtitle: "Dostosuj progi i liczniki.",
          advancedTitle: "Zaawansowaneâ¦",
          advancedSubtitle: "Kontrole wydajnoÅci i debugowania.",
          advanced: {
            turnGroupingTitle: "Grupowanie tur",
            turnGroupingFooter:
            "Kontroluje, jak powstajÄ grupy wywoÅaÅ narzÄdzi w turach.",
            performanceTitle: "WydajnoÅÄ",
            performanceFooter: "Ustawienia wydajnoÅci streamingu i list.",
            coalesceEnabledTitle: "Scalaj aktualizacje streamingu",
            coalesceEnabledSubtitle:
              "Scalaj aktualizacje z socketÃ³w, aby przewijanie byÅo pÅynne.",
            coalesceWindowTitle: "Okno scalania",
            coalesceWindowSubtitle: ({ value }: { value: string }) => `Obecnie: ${value}ms`,
            coalesceWindowPromptTitle: "Okno scalania (ms)",
            coalesceWindowPromptBody:
              "Ustaw, jak czÄsto buforowane aktualizacje streamingu sÄ stosowane w store.",
            coalesceMaxBatchTitle: "Maksymalny rozmiar partii",
            coalesceMaxBatchSubtitle: ({ value }: { value: string }) => `Obecnie: ${value}`,
            coalesceMaxBatchPromptTitle: "Maksymalny rozmiar partii",
            coalesceMaxBatchPromptBody:
              "Ustaw gÃ³rny limit liczby wiadomoÅci stosowanych w jednym flush.",
            streamingPartialOutputTitle: "PokaÅ¼ czÄÅciowy streaming",
            streamingPartialOutputSubtitle:
              "Gdy wyÅÄczone, wiadomoÅci asystenta pojawiajÄ siÄ dopiero po zakoÅczeniu.",
            thinkingPulseStaleTitle: "Okno wygasania myÅlenia",
            thinkingPulseStaleSubtitle: ({ value }: { value: string }) => `Obecnie: ${value}ms`,
            thinkingPulseStalePromptTitle: "Okno wygasania myÅlenia (ms)",
            thinkingPulseStalePromptBody:
              "Ukryj aktywne myÅlenie po tym czasie bez aktualizacji.",
          toolCallsStrategyTitle: "Strategia grupowania wywoÅaÅ",
          toolCallsStrategy: {
            consecutiveTitle: "Kolejne narzÄdzia (domyÅlne)",
            consecutiveSubtitle:
              "Grupuj tylko kolejne wywoÅania narzÄdzi w wywoÅaniach narzÄdzi.",
            allToolsTitle: "Wszystkie narzÄdzia w turze",
            allToolsSubtitle:
              "Grupuj wszystkie wywoÅania narzÄdzi w turze w jednÄ sekcjÄ wywoÅaÅ narzÄdzi.",
          },
            toolCallsCollapsedPreviewCountTitle: "PodglÄd (zwiniÄte)",
            toolCallsCollapsedPreviewCountSubtitle: ({ value }: { value: string }) => `PokaÅ¼ ostatnie ${value} narzÄdzie(-a/-i), gdy WywoÅania narzÄdzi jest zwiniÄte.`,
            toolCallsCollapsedPreviewCount: {
              offTitle: "WyÅÄczone",
              offSubtitle: "PokaÅ¼ tylko nagÅÃ³wek wywoÅaÅ narzÄdzi.",
              oneTitle: "1 narzÄdzie",
              oneSubtitle: "PokaÅ¼ najnowsze narzÄdzie jako wiersz podglÄdu.",
              twoTitle: "2 narzÄdzia",
              twoSubtitle: "PokaÅ¼ 2 najnowsze narzÄdzia jako wiersze podglÄdu.",
              threeTitle: "3 narzÄdzia",
              threeSubtitle: "PokaÅ¼ 3 najnowsze narzÄdzia jako wiersze podglÄdu.",
              countTitle: ({ value }: { value: string }) => `${value} narzÄdzi`,
              countSubtitle: ({ value }: { value: string }) =>
                `PokaÅ¼ ${value} najnowszych narzÄdzi jako wiersze podglÄdu.`,
            },
          motionTitle: "Animacje (zaawansowane)",
          motionFooter:
            "Animacje sÄ ograniczane oknem ÅwieÅ¼oÅci, aby historia pozostaÅa stabilna.",
          freshnessTitle: "Okno ÅwieÅ¼oÅci",
          freshnessSubtitle: ({ value }: { value: string }) => `Obecnie: ${value}ms`,
          freshnessPromptTitle: "Okno ÅwieÅ¼oÅci (ms)",
          freshnessPromptBody:
            "Ustaw, jak dÅugo nowe elementy sÄ âÅwieÅ¼eâ dla animacji.",
          animateNewItemsTitle: "Animuj nowe elementy",
          animateNewItemsSubtitle:
            "Animuj nowe wiadomoÅci i narzÄdzia strumieniowane do transkryptu.",
          animateToolExpandCollapseTitle:
            "Animuj rozwijanie/zwijanie narzÄdzi",
          animateToolExpandCollapseSubtitle:
            "Animuj przejÅcia rozwijania/zwijania narzÄdzi inline.",
          animateToolExpandCollapseFreshOnlyTitle:
            "Rozwijanie/zwijanie tylko ÅwieÅ¼e",
          animateToolExpandCollapseFreshOnlySubtitle:
            "Animuj rozwijanie/zwijanie tylko dla ÅwieÅ¼ych narzÄdzi.",
          animateThinkingTitle: "Animuj myÅlenie",
          animateThinkingSubtitle:
            "Animuj strumieniowane wiadomoÅci myÅlenia, gdy sÄ widoczne.",
          scrollTitle: "Przewijanie (zaawansowane)",
          scrollFooter:
            "Dostosuj progi przypiÄcia i zachowanie skoku na dÃ³Å.",
          pinOffsetTitle: "PrÃ³g odchylenia przypiÄcia",
          pinOffsetSubtitle: ({ value }: { value: string }) => `Obecnie: ${value}px`,
          pinOffsetPromptTitle: "PrÃ³g odchylenia przypiÄcia (px)",
          pinOffsetPromptBody:
            "Ustaw, jak daleko od doÅu nadal uznajemy za przypiÄte.",
          autoFollowTitle: "Automatyczne podÄÅ¼anie przy przypiÄciu",
          autoFollowSubtitle:
            "Gdy przypiÄte, automatycznie podÄÅ¼aj za nowÄ aktywnoÅciÄ.",
          jumpMinNewCountTitle: "Minimalna liczba nowych dla przycisku",
          jumpMinNewCountSubtitle: ({ value }: { value: string }) => `Obecnie: ${value}`,
          jumpMinNewCountPromptTitle: "Minimalna liczba nowych (przycisk)",
          jumpMinNewCountPromptBody:
            "PokaÅ¼ przycisk skoku na dÃ³Å dopiero po tylu nowych elementach.",
          jumpAnimateScrollTitle: "Animuj skok na dÃ³Å",
          jumpAnimateScrollSubtitle:
            "Animuj przewijanie podczas skoku na dÃ³Å.",
        },
      },
        toolDetailOverrides: {
          title: "Nadpisania szczegÃ³ÅÃ³w narzÄdzi",
          entrySubtitle: "Nadpisz pojedyncze narzÄdzia",
          footer:
            "Nadpisz poziom szczegÃ³ÅÃ³w dla wybranych narzÄdzi. Nadpisania dotyczÄ kanonicznej nazwy narzÄdzia (V2) po normalizacji legacy.",
          expandedTitle: "Nadpisania szczegÃ³ÅÃ³w po rozwiniÄciu",
          expandedFooter: "Nadpisz poziom szczegÃ³ÅÃ³w po rozwiniÄciu dla wybranych narzÄdzi.",
        },
      permissions: {
        title: "Uprawnienia",
        entrySubtitle: "OtwÃ³rz ustawienia uprawnieÅ",
        footer:
          "Skonfiguruj domyÅlne uprawnienia i sposÃ³b stosowania zmian do dziaÅajÄcych sesji.",
        promptSurfaceTitle: "Monity uprawnieÅ",
        promptSurfaceFooter:
          "Wybierz, gdzie podczas sesji pojawiajÄ siÄ proÅby o zatwierdzenie.",
        applyChangesFooter:
          "Wybierz, kiedy zmiany uprawnieÅ zacznÄ obowiÄzywaÄ w dziaÅajÄcych sesjach.",
        backendFooter:
          "Ustaw domyÅlny tryb uprawnieÅ uÅ¼ywany przy uruchamianiu sesji z tym backendem.",
        defaultPermissionModeTitle: "DomyÅlny tryb uprawnieÅ",
        promptSurface: {
          composerTitle: "Przy polu wpisywania (zalecane)",
          composerSubtitle: "Pokazuj bogate karty uprawnieÅ przy polu wpisywania.",
          transcriptTitle: "W transkrypcie",
          transcriptSubtitle:
            "Pokazuj monity uprawnieÅ wewnÄtrz wiadomoÅci narzÄdzi.",
          bothTitle: "Oba",
          bothSubtitle:
            "Pokazuj przy polu wpisywania i wewnÄtrz transkryptu.",
        },
        applyTiming: {
          immediateTitle: "Zastosuj od razu",
          nextPromptTitle: "Zastosuj przy nastÄpnej wiadomoÅci",
        },
      },
      subAgentGuidanceEntry: {
        openSubtitle: "OtwÃ³rz ustawienia sub-agenta",
      },
      handoff: settingsSessionHandoffTranslationExtensions.pl,
      sessionCreation: {
        title: "Modal nowej sesji",
        footer: "Wybierz, jak otwiera siÄ modal nowej sesji i jak wypeÅniajÄ go skrÃ³ty projektu.",
        modalModeTitle: "Tryb modalu nowej sesji",
        modalModeSimpleTitle: "Prosty",
        modalModeSimpleSubtitle: "Otwiera kompaktowy modal z kompozytorem na pierwszym planie.",
        modalModeWizardTitle: "Kreator",
        modalModeWizardSubtitle: "Otwiera konfiguracjÄ krokowÄ z oddzielnymi selektorami.",
        wizardModeTitle: "Tryb kreatora",
        wizardModeEnabledSubtitle: "Otwiera konfiguracjÄ krokowÄ z oddzielnymi selektorami.",
        wizardModeDisabledSubtitle: "UÅ¼ywa kompaktowego modalu z kompozytorem na pierwszym planie.",
        rememberLastProjectSelectionsTitle: "PamiÄtaj ostatnie wybory sesji projektu",
        rememberLastProjectSelectionsEnabledSubtitle:
          "SkrÃ³ty projektu uÅ¼ywajÄ ponownie maszyny, folderu, silnika, modelu i opcji najnowszej sesji.",
        rememberLastProjectSelectionsDisabledSubtitle:
          "SkrÃ³ty projektu tylko wstÄpnie wybierajÄ maszynÄ i folder projektu.",
        rememberLastEngineSelectionsTitle: "PamiÄtaj ostatni model i opcje dla kaÅ¼dego silnika",
        rememberLastEngineSelectionsEnabledSubtitle:
          "Nowe sesje przywracajÄ ostatni model, tryb i opcje silnika wybrane na tym koncie.",
        rememberLastEngineSelectionsDisabledSubtitle:
          "Nowe sesje uÅ¼ywajÄ wartoÅci domyÅlnych, chyba Å¼e skrÃ³t projektu lub szkic podaje konfiguracjÄ.",
        wizardSettingsTitle: "Kreator nowej sesji",
        wizardSettingsSubtitle: "Wybierz, czy kaÅ¼dy selektor kreatora ma byÄ listÄ czy menu rozwijanym.",
        wizardDispositionTitle: "UkÅad kreatora",
        wizardDispositionSubtitle: "Wybierz, ktÃ³re selektory kreatora sÄ listami lub menu rozwijanymi.",
        wizardLayoutTitle: "UkÅad kreatora",
        wizardLayoutFooter: "OkreÅla rozmieszczenie sekcji kreatora na szerokich ekranach.",
        wizardColumnsTitle: "UkÅad dwukolumnowy",
        wizardColumnsEnabledSubtitle: "Umieszcza powiÄzane selektory obok siebie na szerokich ekranach.",
        wizardColumnsDisabledSubtitle: "UkÅada wszystkie selektory kreatora w jednej kolumnie.",
        defaultWorktreeTitle: "TwÃ³rz worktree dla nowych sesji",
        defaultWorktreeEnabledSubtitle: "Rozpoczynaj kaÅ¼dÄ nowÄ sesjÄ Git w nowym worktree.",
        defaultWorktreeDisabledSubtitle: "Rozpoczynaj nowe sesje Git w wybranym folderze.",
        wizardPresentationTitle: "UkÅad selektorÃ³w kreatora",
        wizardPresentationFooter:
          "Auto zostawia krÃ³tkie sekcje jako listy i przeÅÄcza dÅugie sekcje na przeszukiwalne menu rozwijane.",
        wizardPresentationAutoTitle: "Auto",
        wizardPresentationAutoSubtitle:
          "PozwÃ³l Happier wybraÄ najlepszy ukÅad dla iloÅci treÅci.",
        wizardPresentationListTitle: "Lista",
        wizardPresentationListSubtitle: "PokaÅ¼ wszystkie wiersze bezpoÅrednio w kreatorze.",
        wizardPresentationDropdownTitle: "Menu rozwijane",
        wizardPresentationDropdownSubtitle: "PokaÅ¼ kompaktowy wiersz otwierajÄcy peÅny selektor.",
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
        title: "DomyÅlne uprawnienia",
        footer:
          "Stosowane przy uruchamianiu nowej sesji. Profile mogÄ to opcjonalnie nadpisaÄ.",
        applyPermissionChangesTitle: "Zastosuj zmiany uprawnieÅ",
        applyPermissionChangesImmediateSubtitle:
          "Zastosuj od razu w dziaÅajÄcych sesjach (aktualizuje metadane sesji).",
        applyPermissionChangesNextPromptSubtitle: "Zastosuj tylko przy nastÄpnej wiadomoÅci.",
      },
          defaultStorage: {
              title: 'DomyÅlny typ sesji',
              footer: 'Wybierz, czy nowe sesje majÄ zaczynaÄ jako sesje Happier, czy jako bezpoÅrednie sesje oparte na dostawcy.',
              globalTitle: 'DomyÅlne globalne',
              persistedSubtitle: 'DomyÅlnie zapisuj nowe sesje w Happier i synchronizuj je miÄdzy urzÄdzeniami.',
              directSubtitle: 'Uruchamiaj bezpoÅrednie sesje powiÄzane z maszynÄ, gdy dostawca to obsÅuguje.',
              globalSubtitle: ({ label }: { label: string }) => `DomyÅlne globalne: ${label}`,
              useGlobalDefault: 'UÅ¼yj domyÅlnego globalnego',
              currently: ({ label }: { label: string }) => `Aktualnie: ${label}`,
          },
      replayResume: {
        title: "Wznawianie przez odtwarzanie",
        footer:
          "Gdy wznowienie dostawcy jest niedostÄpne, opcjonalnie odtwÃ³rz ostatnie wiadomoÅci transkryptu w nowej sesji jako kontekst.",
        enabledTitle: "WÅÄcz wznawianie przez odtwarzanie",
        enabledSubtitleOn:
          "Oferuj wznowienie przez odtwarzanie, gdy wznowienie dostawcy jest niedostÄpne.",
        enabledSubtitleOff: "Nie oferuj wznawiania przez odtwarzanie.",
        strategyTitle: "Strategia odtwarzania",
        strategy: {
          recentTitle: "Ostatnie wiadomoÅci",
          recentSubtitle: "UÅ¼yj tylko najnowszych wiadomoÅci transkryptu.",
          summaryRecentTitle: "Podsumowanie + ostatnie (eksperymentalne)",
          summaryRecentSubtitle:
            "DoÅÄcz krÃ³tkie podsumowanie i ostatnie wiadomoÅci (best-effort).",
        },
        summaryRunner: {
          title: "Generator podsumowaÅ (na Å¼Ädanie)",
          backendTitle: "Silnik",
          backendPlaceholder: "claude (np.)",
          searchBackendsPlaceholder: "Szukaj backendÃ³wâ¦",
          modelTitle: "Model (LLM)",
          modelPlaceholder: "default (np.)",
          searchModelsPlaceholder: "Szukaj modeliâ¦",
          notSet: "Nie ustawiono",
          customTitle: "WÅasny",
          customBackendIdSubtitle: "Wpisz id backendu (np. claude).",
          customModelIdSubtitle: "Wpisz id modelu (np. default).",
          requiresModelNotice: "Wybierz poniÅ¼ej model podsumowania. Bez niego powtÃ³rka uÅ¼yje tylko ostatnich wiadomoÅci.",
          requiresExecutionRunsNotice: "Podsumowania wymagajÄ uruchomieÅ, ktÃ³re sÄ wyÅÄczone na tym koncie. PowtÃ³rka uÅ¼yje tylko ostatnich wiadomoÅci.",
        },
        recentMessagesTitle: "Ostatnie wiadomoÅci do doÅÄczenia",
        recentMessagesPlaceholder: "16",
        maxSeedCharsTitle: "Limit seed (znaki)",
        maxSeedCharsPlaceholder: "50000",
        maxSeedCharsRange: ({ min, max }: { min: number; max: number }) => `Od ${min} do ${max} znakÃ³w. Liczba spoza tego zakresu zostanie zapisana jako najbliÅ¼sza granica.`,
      },
      toolDetailLevel: {
        titleOnlyTitle: "Tylko tytuÅ",
        titleOnlySubtitle:
          "Pokazuj tylko nazwÄ narzÄdzia w osi czasu (bez podtytuÅu, bez treÅci).",
        compactTitle: "Kompaktowy",
        compactSubtitle: "Pokazuj nazwÄ narzÄdzia + krÃ³tki podtytuÅ w tej samej linii (bez treÅci).",
        summaryTitle: "Podsumowanie",
        summarySubtitle: "Pokazuj kompaktowe, bezpieczne podsumowanie w osi czasu.",
        fullTitle: "PeÅne",
        fullSubtitle: "Pokazuj peÅne szczegÃ³Åy w linii w osi czasu.",
        defaultTitle: "DomyÅlne",
        defaultSubtitle: "UÅ¼yj globalnej wartoÅci domyÅlnej.",
          styleDefaultTitle: "DomyÅlne (zalecane)",
          styleDefaultSubtitle: "Karty: Podsumowanie. KanaÅ narzÄdzi: Kompaktowy.",
          expandedStyleDefaultTitle: "DomyÅlne (zalecane)",
          expandedStyleDefaultSubtitle: "Karty: PeÅne. KanaÅ narzÄdzi: Podsumowanie.",
      },
      terminalConnect: {
        title: "PoÅÄczenie terminala",
        legacySecretExportTitle: "Eksport starego sekretu (zgodnoÅÄ)",
        legacySecretExportEnabledSubtitle:
          "WÅÄczone: eksportuje stary sekret konta do terminala, aby starsze terminale mogÅy siÄ poÅÄczyÄ. Niezalecane.",
        legacySecretExportDisabledSubtitle:
          "WyÅÄczone (zalecane): provisionuj terminale tylko kluczem treÅci (Terminal Connect V2).",
      },
  },

  windowsRemoteSessionLaunchMode: {
    hidden: "Ukryty",
    shortHidden: "Ukryty",
    hiddenSubtitle: "Uruchom sesjÄ w tle bez otwierania okna terminala.",
    windowsTerminal: "Windows Terminal",
    shortWindowsTerminal: "WT",
    windowsTerminalSubtitle: "OtwÃ³rz sesjÄ jako kartÄ we wspÃ³Ådzielonym oknie Windows Terminal.",
    console: "Konsola",
    shortConsole: "Konsola",
    consoleSubtitle: "OtwÃ³rz sesjÄ w standardowym oknie konsoli Windows.",
  },

  settingsVoice: {
    // Voice settings screen
    modeTitle: "GÅos",
    modeDescription:
      "Skonfiguruj funkcje gÅosowe. MoÅ¼esz caÅkowicie wyÅÄczyÄ gÅos, uÅ¼yÄ Happier Voice (wymaga subskrypcji) albo uÅ¼yÄ wÅasnego konta ElevenLabs.",
    mode: {
      off: "WyÅÄczone",
      offSubtitle: "WyÅÄcz wszystkie funkcje gÅosowe",
      happier: "Happier Voice",
      happierSubtitle: "UÅ¼yj Happier Voice (wymagana subskrypcja)",
      local: "Lokalny OSS Voice",
      localSubtitle:
        "UÅ¼yj lokalnych endpointÃ³w STT/TTS kompatybilnych z OpenAI",
      byo: "UÅ¼yj mojego ElevenLabs",
      byoSubtitle: "UÅ¼yj wÅasnego klucza API i agenta ElevenLabs",
    },
    ui: {
      title: "Powierzchnia glosowa",
      footer: "Opcjonalny feed zdarzen glosowych na ekranie (nie trafia do sesji).",
      activityFeedEnabled: "Wlacz feed aktywnosci glosowej",
      activityFeedEnabledSubtitle: "Pokazuj ostatnie zdarzenia glosowe na ekranie",
      activityFeedAutoExpandOnStart: "Automatycznie rozwin na starcie",
      activityFeedAutoExpandOnStartSubtitle: "Rozwijaj feed automatycznie po starcie glosu",
      scopeTitle: "Domyslny zakres glosu",
      scopeSubtitle: "Wybierz, czy glos jest globalny (konto) czy sesyjny domyslnie.",
      scopeGlobal: "Globalny (konto)",
      scopeGlobalSubtitle: "Glos pozostaje widoczny podczas nawigacji",
      scopeSession: "Sesja",
      scopeSessionSubtitle: "Glos jest sterowany w sesji, w ktorej zostal uruchomiony",
      surfaceLocationTitle: "Umiejscowienie",
      surfaceLocationSubtitle: "Wybierz gdzie pojawia sie powierzchnia glosowa.",
      surfaceLocation: {
        autoTitle: "Automatycznie",
        autoSubtitle: "Globalny w pasku bocznym; sesyjny w sesji.",
        sidebarTitle: "Pasek boczny",
        sidebarSubtitle: "Pokaz w pasku bocznym.",
        sessionTitle: "Sesja",
        sessionSubtitle: "Pokaz nad polem wpisu w sesji.",
      },
      updates: {
        title: "Aktualizacje sesji",
        footer: "Kontroluj co asystent glosowy otrzymuje jako kontekst.",
        activeSessionTitle: "Aktywna sesja docelowa",
        activeSessionSubtitle: "Co wysylac automatycznie dla sesji docelowej.",
        otherSessionsTitle: "Inne sesje",
        otherSessionsSubtitle: "Co wysylac automatycznie dla pozostalych sesji.",
        level: {
          noneTitle: "Brak",
          noneSubtitle: "Nie wysylaj automatycznych aktualizacji.",
          activityTitle: "Tylko aktywnosc",
          activitySubtitle: "Tylko liczniki i znaczniki czasu.",
          summariesTitle: "Podsumowania",
          summariesSubtitle: "Krotkie, bezpieczne podsumowania (bez tresci wiadomosci).",
          snippetsTitle: "Fragmenty",
          snippetsSubtitle: "Krotkie fragmenty wiadomosci (ryzyko prywatnosci).",
        },
        snippetsMaxMessagesTitle: "Maks. wiadomosci",
        snippetsMaxMessagesSubtitle: "Limit ile wiadomosci uwzglednic w aktualizacji.",
        includeUserMessagesInSnippetsTitle: "Uwzglednij Twoje wiadomosci",
        includeUserMessagesInSnippetsSubtitle: "Jesli wlaczone, fragmenty moga zawierac Twoje wiadomosci.",
        otherSessionsSnippetsModeTitle: "Fragmenty innych sesji",
        otherSessionsSnippetsModeSubtitle: "Kontroluj kiedy fragmenty innych sesji sa dozwolone.",
        otherSessionsSnippetsMode: {
          neverTitle: "Nigdy",
          neverSubtitle: "Wylacz fragmenty innych sesji.",
          onDemandTitle: "Na zadanie",
          onDemandSubtitle: "Pozwol tylko gdy uzytkownik poprosi.",
          autoTitle: "Automatycznie",
          autoSubtitle: "Pozwol na automatyczne fragmenty (szum).",
        },
      },
    },
    byo: {
      title: "UÅ¼yj mojego ElevenLabs",
	      agentReuseDialog: {
	        title: "Agent Happier juÅ¼ istnieje",
	        messageWithId: ({ name, id }: { name: string; id: string }) =>
	          `ZnaleÅºliÅmy istniejÄcego agenta ElevenLabs (â${name}â, id: ${id}).\n\nCzy chcesz go zaktualizowaÄ, czy utworzyÄ nowego?`,
	        messageNoId: ({ name }: { name: string }) =>
	          `ZnaleÅºliÅmy istniejÄcego agenta ElevenLabs (â${name}â).\n\nCzy chcesz go zaktualizowaÄ, czy utworzyÄ nowego?`,
	        actions: {
	          createNew: "UtwÃ³rz nowy",
	          updateExisting: "Zaktualizuj istniejÄcy",
	        },
	      },
      configured:
        "Skonfigurowano. UÅ¼ycie gÅosu bÄdzie rozliczane na Twoim koncie ElevenLabs.",
      notConfigured:
        "Wpisz swÃ³j klucz API ElevenLabs i ID agenta, aby uÅ¼ywaÄ gÅosu bez subskrypcji.",
      createAccount: "UtwÃ³rz konto ElevenLabs",
      createAccountSubtitle:
        "Zarejestruj siÄ (lub zaloguj) przed utworzeniem klucza API",
      openApiKeys: "OtwÃ³rz klucze API ElevenLabs",
      openApiKeysSubtitle: "ElevenLabs â Developers â API Keys â Create API key",
      apiKeyHelp: "Jak utworzyÄ klucz API",
      apiKeyHelpSubtitle:
        "Instrukcja krok po kroku tworzenia i kopiowania klucza API ElevenLabs",
      apiKeyHelpDialogTitle: "UtwÃ³rz klucz API ElevenLabs",
      apiKeyHelpDialogBody:
        "Open ElevenLabs â Developers â API Keys â Create API key â Copy the key.",
      autoprovCreate: "UtwÃ³rz agenta Happier",
      autoprovCreateSubtitle:
        "UtwÃ³rz i skonfiguruj agenta Happier na swoim koncie ElevenLabs uÅ¼ywajÄc klucza API",
      autoprovUpdate: "Aktualizuj agenta",
      autoprovUpdateSubtitle:
        "Zaktualizuj agenta do najnowszego szablonu Happier",
      autoprovCreated: ({ agentId }: { agentId: string }) =>
        `Utworzono agenta: ${agentId}`,
      autoprovUpdated: "Agent zaktualizowany",
      autoprovFailed:
        "Nie udaÅo siÄ utworzyÄ/zaktualizowaÄ agenta. SprÃ³buj ponownie.",
      agentId: "ID agenta",
      agentIdSet: "Ustawiono",
      agentIdNotSet: "Nie ustawiono",
      agentIdTitle: "ID agenta ElevenLabs",
      agentIdDescription: "Wpisz ID agenta z panelu ElevenLabs.",
      agentIdPlaceholder: "agent_...",
      apiKey: "Klucz API",
      apiKeySet: "Ustawiono",
      apiKeyNotSet: "Nie ustawiono",
      apiKeyTitle: "Klucz API ElevenLabs",
      apiKeyDescription:
        "Wpisz swÃ³j klucz API ElevenLabs. Jest przechowywany na urzÄdzeniu w formie zaszyfrowanej.",
      apiKeyPlaceholder: "xi-api-key",
      voiceSearchPlaceholder: "Szukaj gÅosÃ³w",
      speakerBoostTitle: "Wzmocnienie mÃ³wcy",
      speakerBoostSubtitle: "Poprawia wyrazistoÅÄ i prezencjÄ (opcjonalnie).",
      speakerBoostAuto: "Automatycznie",
      speakerBoostAutoSubtitle: "UÅ¼yj domyÅlnych ustawieÅ ElevenLabs.",
      speakerBoostOn: "WÅÄczone",
      speakerBoostOnSubtitle: "WymuÅ wÅÄczenie wzmocnienia mÃ³wcy.",
      speakerBoostOff: "WyÅÄczone",
      speakerBoostOffSubtitle: "WymuÅ wyÅÄczenie wzmocnienia mÃ³wcy.",
      voiceGroupTitle: "GÅos",
      voiceGroupFooter:
        "Wybierz, jak mÃ³wi TwÃ³j agent ElevenLabs. Zmiany zastosujÄ siÄ po aktualizacji agenta.",
      provisioningGroupTitle: "Aprowizacja agenta",
      provisioningGroupFooter:
        "JeÅli zmienisz gÅos lub strojenie, stuknij Aktualizuj agenta, aby zastosowaÄ zmiany w ElevenLabs.",
      realtime: {
        call: {
          title: "PoÅÄczenie",
          welcome: {
            title: "WiadomoÅÄ powitalna",
            subtitle: "Opcjonalne powitanie na poczÄtku poÅÄczenia.",
            detail: {
              off: "WyÅ.",
              immediate: "Natychmiast",
              onFirstTurn: "Przy pierwszej wypowiedzi",
            },
            options: {
              offSubtitle: "Bez powitania.",
              immediateSubtitle: "Powitaj zaraz po poÅÄczeniu.",
              onFirstTurnSubtitle: "Powitaj na poczÄtku pierwszej odpowiedzi.",
            },
          },
        },
        voicePicker: {
          title: "GÅos",
          subtitle: "Wybierz gÅos ElevenLabs uÅ¼ywany w odpowiedziach.",
          missingApiKeyTitle: "Dodaj klucz API, aby wczytaÄ gÅosy",
          loadingTitle: "Wczytywanie gÅosÃ³wâ¦",
          errorTitle: "Nie udaÅo siÄ wczytaÄ gÅosÃ³w",
          errorSubtitle: "SprawdÅº klucz API i sprÃ³buj ponownie.",
        },
        modelPicker: {
          title: "Model TTS",
          subtitle:
            "Opcjonalnie: nadpisz identyfikator modelu TTS ElevenLabs.",
          detailAuto: "Automatycznie",
          options: {
            autoTitle: "Automatycznie",
            autoSubtitle: "UÅ¼yj domyÅlnego modelu ElevenLabs.",
            multilingualV2Subtitle: "CzÄsty domyÅlny wybÃ³r (wielojÄzyczny).",
            turboV2Subtitle:
              "NiÅ¼sze opÃ³Åºnienie (jeÅli dostÄpne w Twoim planie).",
            turboV25Subtitle: "Turbo 2.5 (jeÅli dostÄpne).",
            customTitle: "WÅasnyâ¦",
            customSubtitle: "Wpisz id modelu.",
          },
          prompt: {
            title: "Id modelu",
            body: "Wpisz id modelu ElevenLabs lub zostaw puste, aby uÅ¼yÄ domyÅlnego.",
          },
        },
        voiceSettings: {
          default: "DomyÅlne",
          stability: {
            title: "StabilnoÅÄ",
            subtitle: "0â1. Puste = domyÅlne.",
            promptTitle: "StabilnoÅÄ (0â1)",
            promptBody:
              "Wpisz liczbÄ od 0 do 1. Zostaw puste, aby uÅ¼yÄ domyÅlnego.",
            invalid: "Wpisz liczbÄ od 0 do 1.",
          },
          similarityBoost: {
            title: "Wzmocnienie podobieÅstwa",
            subtitle: "0â1. Puste = domyÅlne.",
            promptTitle: "Wzmocnienie podobieÅstwa (0â1)",
            promptBody:
              "Wpisz liczbÄ od 0 do 1. Zostaw puste, aby uÅ¼yÄ domyÅlnego.",
            invalid: "Wpisz liczbÄ od 0 do 1.",
          },
          style: {
            title: "Styl",
            subtitle: "0â1. Puste = domyÅlne.",
            promptTitle: "Styl (0â1)",
            promptBody:
              "Wpisz liczbÄ od 0 do 1. Zostaw puste, aby uÅ¼yÄ domyÅlnego.",
            invalid: "Wpisz liczbÄ od 0 do 1.",
          },
          speed: {
            title: "PrÄdkoÅÄ",
            subtitle: "0.5â2. Puste = domyÅlne.",
            promptTitle: "PrÄdkoÅÄ (0.5â2)",
            promptBody:
              "Wpisz liczbÄ od 0.5 do 2. Zostaw puste, aby uÅ¼yÄ domyÅlnego.",
            invalid: "Wpisz liczbÄ od 0.5 do 2.",
          },
        },
        getStartedTitle: "Zacznij",
      },
      apiKeySaveFailed: "Nie udaÅo siÄ zapisaÄ klucza API. SprÃ³buj ponownie.",
      disconnect: "RozÅÄcz",
      disconnectSubtitle:
        "UsuÅ zapisane na tym urzÄdzeniu dane uwierzytelniajÄce ElevenLabs",
      disconnectTitle: "RozÅÄcz ElevenLabs",
      disconnectDescription:
        "Spowoduje to usuniÄcie zapisanego klucza API ElevenLabs i ID agenta z tego urzÄdzenia.",
      disconnectConfirm: "RozÅÄcz",
    },
    local: {
      title: "Lokalny OSS Voice",
      footer:
        "Skonfiguruj endpointy kompatybilne z OpenAI dla STT (speech-to-text) i TTS (text-to-speech).",
      localhostWarning:
        "Uwaga: âlocalhostâ i â127.0.0.1â zwykle nie dziaÅajÄ na telefonach. UÅ¼yj adresu LAN komputera lub tunelu.",
      notSet: "Nie ustawiono",
      apiKeySet: "Ustawiono",
      apiKeyNotSet: "Nie ustawiono",
      baseUrlPlaceholder: "http://192.168.1.10:8000/v1",
      apiKeyPlaceholder: "Opcjonalne",
      apiKeySaveFailed: "Nie udaÅo siÄ zapisaÄ klucza API. SprÃ³buj ponownie.",
      googleCloudTts: {
        provider: {
          title: "Google Cloud: TextâtoâSpeech",
          subtitle:
            "UÅ¼yj wÅasnego klucza API Google Cloud do syntezy audio.",
          detail: "Google Cloud (GCP)",
        },
        common: {
          default: "DomyÅlne",
        },
        apiKey: {
          title: "Klucz API Google Cloud",
          promptTitle: "Klucz API Google Cloud",
          promptBody:
            "UtwÃ³rz klucz API z wÅÄczonym Text-to-Speech API. Opcjonalnie: ogranicz klucz do tej aplikacji (iOS bundle id / Android package+SHA1).",
        },
        androidCertSha1: {
          title: "SHA-1 certyfikatu Android (opcjonalnie)",
          subtitle:
            "Potrzebne tylko, jeÅli ograniczysz klucz API do aplikacji Android.",
          promptTitle: "SHA-1 certyfikatu Android",
          promptBody: "PrzykÅad: AA:BB:CC:... (z certyfikatu podpisywania).",
        },
        language: {
          title: "JÄzyk",
          subtitle: "Opcjonalny filtr listy gÅosÃ³w.",
          searchPlaceholder: "Szukaj jÄzykÃ³w",
          allTitle: "Wszystkie",
          allSubtitle: "PokaÅ¼ gÅosy dla wszystkich jÄzykÃ³w.",
        },
        speakingRate: {
          title: "Tempo mowy",
          subtitle: "0.25â4.0 (puste = domyÅlne dla gÅosu).",
          promptTitle: "Tempo mowy",
          promptBody:
            "Ustaw tempo mowy (0.25â4.0). Zostaw puste, aby uÅ¼yÄ domyÅlnego.",
        },
        pitch: {
          title: "WysokoÅÄ tonu",
          subtitle: "-20â20 (puste = domyÅlne dla gÅosu).",
          promptTitle: "WysokoÅÄ tonu",
          promptBody:
            "Ustaw wysokoÅÄ tonu (-20â20). Zostaw puste, aby uÅ¼yÄ domyÅlnego.",
        },
        voice: {
          title: "GÅos",
          subtitle: "Wybierz gÅos Google Cloud.",
          searchPlaceholder: "Szukaj gÅosÃ³w",
          selectPrompt: "Wybierzâ¦",
          setApiKeyPrompt: "Ustaw klucz API",
          loadingTitle: "Wczytywanie gÅosÃ³wâ¦",
        },
        format: {
          title: "Format audio",
          subtitle: "MP3 jest mniejsze; WAV jest bez kompresji.",
          mp3Subtitle: "Mniejszy rozmiar, szeroka kompatybilnoÅÄ.",
          wavSubtitle: "WiÄkszy rozmiar, bez kompresji.",
        },
        alerts: {
          missingApiKey: "Brak klucza API Google Cloud.",
          missingVoice: "Najpierw wybierz gÅos Google Cloud.",
        },
      },
      googleGeminiStt: {
        provider: {
          title: "Gemini od Google (audio)",
          subtitle: "Transkrybuj audio za pomocÄ multimodalnych modeli Gemini.",
          detail: "Gemini od Google",
        },
        apiKey: {
          title: "Klucz API Gemini",
          promptTitle: "Klucz API Gemini",
          promptBody: "UtwÃ³rz klucz API w Google AI Studio (Gemini API).",
        },
        model: {
          title: "Model Gemini",
          subtitle: "Wybierz model Gemini do transkrypcji.",
          searchPlaceholder: "Szukaj modeli",
          customTitle: "WÅasny identyfikator modeluâ¦",
          customSubtitle: "Wpisz nazwÄ modelu rÄcznie.",
          loadingModelsTitle: "Åadowanie modeliâ¦",
          promptTitle: "Model Gemini",
          promptBody: "PrzykÅad: gemini-2.5-flash",
        },
        language: {
          title: "JÄzyk",
          subtitle:
            "Opcjonalna podpowiedÅº, aby poprawiÄ dokÅadnoÅÄ transkrypcji.",
          searchPlaceholder: "Szukaj jÄzykÃ³w",
          autoTitle: "Automatycznie",
          autoSubtitle: "Nie podawaj podpowiedzi jÄzykowej.",
        },
      },
      kokoro: {
        common: {
          default: "DomyÅlne",
          none: "Brak",
        },
        runtime: {
          title: "Årodowisko Kokoro",
          unsupportedSubtitle:
            "Kokoro nie jest obsÅugiwane na tym urzÄdzeniu/Årodowisku.",
          unavailableDetail: "NiedostÄpne",
        },
        manifest: {
          title: "Manifest pakietu modelu",
          subtitle:
            "DomyÅlnie uÅ¼ywa pakietÃ³w modeli Happier (nadpisz przez EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS).",
          detailResolved: "Ustalono",
          detailMissing: "Brak",
        },
        assetPack: {
          title: "Pakiet modelu Kokoro",
          subtitleNative: "Wybierz pakiet zasobÃ³w dla Kokoro.",
          subtitleWeb: "Wybierz konfiguracjÄ Årodowiska dla Kokoro.",
        },
        model: {
          title: "Model Kokoro",
          subtitleNative:
            "Pobierz wymagane pliki, aby wÅÄczyÄ syntezÄ na urzÄdzeniu.",
          subtitleWeb: "Pobierane na Å¼Ädanie. WebAssembly (beta).",
        },
        modelStatus: {
          downloading: "Pobieranieâ¦",
          downloadingPrefix: "Pobieranie",
          ready: "Gotowe",
          error: "BÅÄd",
          notDownloaded: "Nie pobrano",
        },
        removeAssets: {
          title: "UsuÅ zasoby Kokoro",
          subtitle: "Zwolnij miejsce, usuwajÄc pobrane pliki Kokoro.",
          detailRemove: "UsuÅ",
          confirmTitle: "UsunÄÄ zasoby Kokoro?",
          confirmBody:
            "Spowoduje to usuniÄcie pobranych plikÃ³w Kokoro z tego urzÄdzenia.",
          confirmButton: "UsuÅ",
        },
        updates: {
          title: "SprawdÅº aktualizacje modelu",
          subtitle: "RÄcznie sprawdÅº, czy jest dostÄpny nowszy pakiet modelu.",
          check: "SprawdÅº",
          upToDate: "Aktualne",
          updateAvailable: "DostÄpna aktualizacja",
        },
        alerts: {
          runtimeUnsupported: {
            body: "Kokoro nie jest obsÅugiwane na tym urzÄdzeniu/Årodowisku.",
          },
          missingManifest: {
            title: "Brak URL manifestu",
            body: "Nie moÅ¼na ustaliÄ URL manifestu pakietu modelu. SprawdÅº EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS (lub starsze zmienne Årodowiskowe Kokoro).",
          },
          notInstalledTitle: "Nie zainstalowano",
          notInstalledBody:
            "Najpierw pobierz pakiet modelu, aby wÅÄczyÄ sprawdzanie aktualizacji.",
          upToDateTitle: "Aktualne",
          upToDateBody: "Brak dostÄpnych aktualizacji dla tego pakietu modelu.",
          updateAvailableTitle: "DostÄpna aktualizacja",
          updateAvailableBody: ({
            remoteBuild,
          }: {
            remoteBuild: string | null;
          }) =>
            `PobraÄ najnowszÄ wersjÄ tego pakietu modelu teraz?${remoteBuild ? `\n\nZdalna kompilacja: ${remoteBuild}` : ""}`,
          updatedTitle: "Zaktualizowano",
          updatedBody: "Pakiet modelu zostaÅ pomyÅlnie zaktualizowany.",
          updateFailedTitle: "Aktualizacja nie powiodÅa siÄ",
          updateFailedBody: ({ message }: { message: string }) =>
            `Nie moÅ¼na zaktualizowaÄ tego pakietu modelu.\n\n${message}`,
        },
        voice: {
          title: "GÅos",
          subtitleNative: "Wybierz gÅos Kokoro.",
          searchPlaceholder: "Szukaj gÅosÃ³w",
          titleWeb: "GÅos Kokoro",
          subtitleWeb: "Wybierz gÅos urzÄdzenia uÅ¼ywany w odpowiedziach.",
          loadingVoicesTitle: "Åadowanie gÅosÃ³wâ¦",
        },
        speed: {
          title: "SzybkoÅÄ",
          subtitle: "Dostosuj tempo mowy (0,5â2,0).",
        },
        web: {
          warmingUp: "Rozgrzewanieâ¦",
          clearCache: {
            confirmTitle: "WyczyÅciÄ cache Kokoro?",
            confirmBody:
              "To usunie pobrane pliki modelu i gÅosu Kokoro z tego urzÄdzenia.",
            confirmButton: "WyczyÅÄ",
          },
          cacheDetail: {
            modelFiles: "Pliki modelu",
            voices: "GÅosy",
          },
          cache: {
            title: "Cache Kokoro",
            subtitle: "ZarzÄdzaj pobranymi plikami Kokoro na tym urzÄdzeniu.",
          },
        },
      },
      modelPackDownload: {
        progress: ({ loaded, total }: { loaded: string; total: string }) => `${loaded} z ${total}`,
        progressWithFiles: ({ loaded, total, filesDone, filesTotal }: { loaded: string; total: string; filesDone: number; filesTotal: number }) =>
          `${loaded} z ${total} Â· ${filesDone} z ${filesTotal} ${filesTotal === 1 ? 'pliku' : 'plikÃ³w'}`,
        progressAccessibilityLabel: "PostÄp pobierania",
        verifyingDetail: "Weryfikacja",
        verifyingProgress: ({ verified, total, filesDone, filesTotal }: { verified: string; total: string; filesDone: number; filesTotal: number }) =>
          `Zweryfikowano ${verified} z ${total} Â· ${filesDone} z ${filesTotal} ${filesTotal === 1 ? 'pliku' : 'plikÃ³w'}`,
        verifyingAccessibilityLabel: "PostÄp weryfikacji",
        failedDetail: "Niepowodzenie",
        failedSubtitle: "Nie udaÅo siÄ przygotowaÄ modelu. Dotknij, aby sprÃ³bowaÄ ponownie.",
        failedResumableSubtitle: ({ size }: { size: string }) => `Pobieranie nie zostaÅo ukoÅczone. Zachowano ${size} â dotknij, aby wznowiÄ.`,
        incompleteDetail: "Niekompletne",
        incompleteSubtitle: ({ size }: { size: string }) => `DotÄd pobrano ${size}. Dotknij, aby kontynuowaÄ.`,
        discardSubtitle: "UsuÅ niedokoÅczone pobieranie, aby zwolniÄ miejsce.",
        discardConfirmTitle: "OdrzuciÄ niedokoÅczone pobieranie?",
        discardConfirmBody: ({ size }: { size: string }) => `Spowoduje to usuniÄcie pobranych dotÄd ${size}. Model moÅ¼esz pobraÄ ponownie pÃ³Åºniej.`,
        insufficientStorage: ({ required, available }: { required: string; available: string }) =>
            `Za maÅo wolnego miejsca. To pobieranie wymaga ${required}, a wolne jest tylko ${available}.`,
      },
      localNeuralStt: {
        modelPack: {
          title: "Pakiet modelu",
          subtitle: "Id pakietu modelu STT (streaming).",
        },
        modelFiles: {
          title: "Pliki modelu",
          subtitle:
            "Pobierz wymagane pliki, aby wÅÄczyÄ streaming STT na urzÄdzeniu.",
        },
        removeModelFiles: {
          title: "UsuÅ pliki modelu",
          subtitle: "Zwolnij miejsce, usuwajÄc pobrane pliki modelu.",
          confirmTitle: "UsunÄÄ pliki modelu?",
          confirmBody:
            "Spowoduje to usuniÄcie pobranego pakietu modelu STT z tego urzÄdzenia.",
        },
        status: {
          installed: "Zainstalowano",
          installedWithBuild: ({ build }: { build: string }) =>
            `Zainstalowano â¢ ${build}`,
          notInstalled: "Nie zainstalowano",
        },
        alerts: {
          downloadFailedTitle: "Pobieranie nie powiodÅo siÄ",
          downloadFailedBody: ({ message }: { message: string }) =>
            `Nie moÅ¼na pobraÄ tego pakietu modelu.\n\n${message}`,
          notInstalledTitle: "Nie zainstalowano",
          notInstalledBody:
            "Najpierw pobierz pakiet modelu, aby wÅÄczyÄ sprawdzanie aktualizacji.",
          upToDateBody: "Brak dostÄpnych aktualizacji dla tego pakietu modelu.",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `PobraÄ teraz najnowszÄ wersjÄ tego pakietu modelu?${remoteBuild ? `\n\nZdalny build: ${remoteBuild}` : ""}`,
          updatedTitle: "Zaktualizowano",
          updatedBody: "Pakiet modelu zostaÅ zaktualizowany pomyÅlnie.",
          updateFailedTitle: "Aktualizacja nie powiodÅa siÄ",
          updateFailedBody: ({ message }: { message: string }) =>
            `Nie moÅ¼na zaktualizowaÄ tego pakietu modelu.\n\n${message}`,
        },
      },
      conversationMode: "Tryb rozmowy",
      conversationModeSubtitle:
        "BezpoÅrednio do sesji lub agent gÅosowy z jawnym commitem",
      conversation: {
        mode: {
          voiceAgentSubtitle:
            "UÅ¼yj agenta gÅosowego (jawny commit, kontrola narzÄdzi).",
          directTitle: "BezpoÅrednia sesja",
          directSubtitle: "MÃ³w bezpoÅrednio do aktywnej sesji.",
        },
        handsFree: {
          title: "Tryb handsâfree",
          enableTitle: "WÅÄcz tryb hands-free",
          silenceTitle: "Limit ciszy (ms)",
          minSpeechTitle: "Minimalna mowa (ms)",
          pushToTalkTitle: "NaciÅnij, aby mÃ³wiÄ",
          pushToTalkSubtitle: "Ten dostawca transkrybuje gotowe nagranie â dotknij mikrofonu ponownie, aby wysÅaÄ. Aby uÅ¼ywaÄ trybu bez rÄk, wybierz rozpoznawanie mowy urzÄdzenia lub lokalne neuronowe.",
        },
        customBackendIdSubtitle: "Wpisz niestandardowy identyfikator backendu.",
        searchBackendsPlaceholder: "Szukaj backendÃ³w",
        searchModelsPlaceholder: "Szukaj modeli",
        machineAutoSubtitle:
          "Automatycznie wybieraj maszynÄ na podstawie ostatniego uÅ¼ycia.",
        rootSessionPolicy: {
          title: "Polityka sesji gÅÃ³wnej",
          fallbackSubtitle: "Wybierz politykÄ.",
          singleTitle: "Pojedyncza",
          singleSubtitle: "Za kaÅ¼dym razem twÃ³rz nowÄ sesjÄ gÅÃ³wnÄ.",
          keepWarmTitle: "Utrzymuj w gotowoÅci",
          keepWarmSubtitle:
            "W miarÄ moÅ¼liwoÅci uÅ¼ywaj ponownie rozgrzanej sesji gÅÃ³wnej.",
          maxWarmRootsTitle: "Maks. rozgrzanych korzeni",
          maxWarmRootsSubtitle:
            "Ogranicz liczbÄ rozgrzanych sesji gÅÃ³wnych.",
        },
        persistence: {
          title: "TrwaÅoÅÄ transkrypcji",
          ephemeralTitle: "Tymczasowa",
          ephemeralSubtitle:
            "Nie zapisuj stanu agenta gÅosowego miÄdzy sesjami.",
          persistentTitle: "TrwaÅa",
          persistentSubtitle:
            "Zapisuj stan agenta gÅosowego miÄdzy sesjami (wznawialne).",
        },
        resetVoiceAgent: {
          title: "Zresetuj stan agenta gÅosowego",
          subtitle: "CzyÅci trwaÅy stan agenta gÅosowego.",
          confirmBody:
            "To wyczyÅci zapisany stan agenta gÅosowego. Nie moÅ¼na tego cofnÄÄ.",
        },
        agentSettings: {
          title: "Agent gÅosowy",
        },
        backend: {
          daemonSubtitle:
            "UÅ¼ywa backendu Happier i obsÅuguje wznawianie u dostawcy.",
          openAiSubtitle:
            "PoÅÄcz z endpointami HTTP zgodnymi z OpenAI.",
        },
        agentMachine: {
          title: "Maszyna agenta",
          fallbackSubtitle: "Wybierz, gdzie uruchomiÄ agenta gÅosowego.",
          stayInVoiceHomeTitle: "PozostaÅ w voice home",
          stayInVoiceHomeEnabledSubtitle:
            "Utrzymuj agenta na maszynie voice home.",
          stayInVoiceHomeDisabledSubtitle:
            "PozwÃ³l agentowi podÄÅ¼aÄ za maszynÄ sesji.",
          allowTeleportTitle: "ZezwÃ³l na teleport",
          teleportEnabledSubtitle:
            "PozwÃ³l przenosiÄ agenta na innÄ maszynÄ, gdy to potrzebne.",
          teleportDisabledSubtitle: "Teleport wyÅÄczony.",
        },
        machineRecovery: {
          switchTitle: "Maszyna gÅosowa jest niedostÄpna",
          switchBody: ({ currentMachine, nextMachine }: { currentMachine: string; nextMachine: string }) =>
            `BieÅ¼Äca maszyna gÅosowa (${currentMachine}) jest niedostÄpna.\n\nPrzeÅÄczyÄ gÅos na ${nextMachine}?`,
          switchAction: "PrzeÅÄcz maszynÄ",
          replayTitle: "PrzenieÅÄ rozmowÄ?",
          replayBody: ({ nextMachine }: { nextMachine: string }) =>
            `MoÅ¼esz zaczÄÄ od nowa na ${nextMachine} albo przeÅÄczyÄ maszynÄ i odtworzyÄ ostatni kontekst gÅosowy z poprzedniej maszyny.`,
          replayAction: "PrzeÅÄcz i odtwÃ³rz ostatni kontekst gÅosowy",
          startFreshAction: "Zacznij od nowa",
        },
        agentSource: {
          followSessionTitle: "PodÄÅ¼aj za sesjÄ",
          followSessionSubtitle: "UÅ¼ywaj backendu i konfiguracji sesji.",
          fixedAgentTitle: "StaÅy agent",
          fixedAgentSubtitle:
            "Zawsze uÅ¼ywaj konkretnego backendu agenta.",
        },
        permissionPolicy: {
          readOnlySubtitle:
            "MoÅ¼e widzieÄ kontekst, ale nie moÅ¼e uruchamiaÄ narzÄdzi.",
          noToolsSubtitle:
            "Powinien unikaÄ prÃ³Åb o narzÄdzia i nigdy ich nie uruchamiaÄ.",
        },
        chatModelSource: {
          sessionSubtitle:
            "UÅ¼yj konfiguracji modelu sesji do czatu agenta.",
          customSubtitle:
            "Nadpisz identyfikator modelu czatu agenta gÅosowego.",
        },
        chatModelId: {
          title: "Id modelu czatu agenta gÅosowego",
          subtitle:
            "UÅ¼ywane, gdy ÅºrÃ³dÅo modelu czatu ustawiono na WÅasny model.",
        },
        commitModelSource: {
          chatSubtitle: "UÅ¼yj modelu czatu agenta do commitÃ³w.",
          sessionSubtitle:
            "UÅ¼yj konfiguracji modelu sesji do commitÃ³w.",
          customSubtitle:
            "Nadpisz identyfikator modelu commitÃ³w agenta gÅosowego.",
        },
        commitModelId: {
          title: "Id modelu commitÃ³w agenta gÅosowego",
          subtitle:
            "UÅ¼ywane, gdy ÅºrÃ³dÅo modelu commitÃ³w ustawiono na WÅasny model.",
        },
        commitIsolation: {
          title: "Izolacja commitÃ³w",
          subtitle:
            "UÅ¼yj oddzielnej sesji dostawcy do generowania commitÃ³w (zaawansowane).",
        },
        resumability: {
          modeTitle: "Wznawianie",
          replayTitle: "Odtwarzanie",
          replaySubtitle:
            "Wznawiaj poprzez odtworzenie ostatnich wiadomoÅci.",
          providerResumeTitle: "Wznawianie dostawcy",
          providerResumeSubtitle:
            "Wznawiaj na podstawie stanu sesji dostawcy (gdy obsÅugiwane).",
          disabledVoiceAgent: "Wymaga Happier Voice Agent.",
          disabledDaemonBackend: "Wymaga backendu Daemon.",
          disabledAgentNoProviderResume:
            "Wybrany agent nie obsÅuguje wznawiania u dostawcy.",
        },
        providerResumeFallback: {
          title: "Zapasowo: odtwarzanie",
          subtitle:
            "JeÅli wznawianie dostawcy siÄ nie powiedzie, przejdÅº na odtwarzanie.",
        },
        replayRecentMessagesPromptBody:
          "Ile ostatnich wiadomoÅci uwzglÄdniÄ (1â100).",
        prewarm: {
          title: "Rozgrzewaj przy poÅÄczeniu",
          subtitle: "Uruchamiaj agenta gÅosowego od razu po poÅÄczeniu.",
        },
        welcome: {
          title: "WiadomoÅÄ powitalna",
          offTitle: "WyÅ.",
          offSubtitle: "Nie wysyÅaj wiadomoÅci powitalnej.",
          immediateTitle: "Od razu",
          immediateSubtitle:
            "WyÅlij powitanie zaraz po uruchomieniu agenta.",
          onFirstTurnTitle: "Przy pierwszej wypowiedzi",
          onFirstTurnSubtitle:
            "WyÅlij powitanie, gdy odezwiesz siÄ po raz pierwszy.",
        },
        verbosity: {
          shortSubtitle: "Utrzymuj odpowiedzi agenta krÃ³tkie.",
          balancedSubtitle:
            "PozwÃ³l na trochÄ wiÄcej szczegÃ³ÅÃ³w, gdy potrzeba.",
        },
        streaming: {
          title: "Strumieniowanie",
          enableTitle: "WÅÄcz strumieniowanie",
          enableSubtitle:
            "PrzesyÅaj czÄÅciowy tekst agenta w trakcie generowania (uÅ¼ywane do mowy w streamingu).",
          enableTtsTitle: "WÅÄcz strumieniowanie TTS",
          enableTtsSubtitle:
            "Wypowiadaj odpowiedÅº podczas streamingu (wymaga streamingu).",
          ttsChunkCharsTitle: "Znaki w kawaÅku TTS",
          ttsChunkCharsPromptBody:
            "Ile znakÃ³w buforowaÄ przed pobraniem kolejnego kawaÅka TTS (32â2000).",
        },
        network: {
          title: "SieÄ",
          timeoutTitle: "Limit czasu sieci (ms)",
          timeoutPromptBody:
            "Limit czasu Å¼ÄdaÅ do Twoich endpointÃ³w (1000â60000).",
        },
      },
      mediatorBackend: "Backend agenta gÅosowego",
      mediatorBackendSubtitle:
        "Daemon (uÅ¼ywa backendu Happier) lub OpenAI-compatible HTTP",
      mediatorBackendDaemon: "Demon",
      mediatorBackendOpenAi: "HTTP zgodne z OpenAI",
      mediatorAgentSource: "Å¹rÃ³dÅo agenta gÅosowego",
      mediatorAgentSourceSubtitle:
        "UÅ¼yj backendu sesji lub wymuÅ konkretny backend agenta",
      mediatorAgentSourceSession: "Backend sesji",
      mediatorAgentSourceAgent: "Konkretny agent",
      mediatorAgentId: "Agent gÅosowy",
      mediatorAgentIdSubtitle:
        "KtÃ³rego backendu agenta uÅ¼yÄ dla agenta gÅosowego (gdy nie uÅ¼ywasz sesji)",
      mediatorPermissionPolicy: "Uprawnienia agenta gÅosowego",
      mediatorPermissionPolicySubtitle:
        "Ogranicz uÅ¼ycie narzÄdzi podczas dziaÅania agenta gÅosowego",
      mediatorPermissionReadOnly: "Tylko odczyt",
      mediatorPermissionNoTools: "Brak narzÄdzi",
      mediatorVerbosity: "SzczegÃ³ÅowoÅÄ agenta gÅosowego",
      mediatorVerbositySubtitle: "Jak szczegÃ³Åowy ma byÄ agent gÅosowy",
      mediatorVerbosityShort: "KrÃ³tko",
      mediatorVerbosityBalanced: "ZrÃ³wnowaÅ¼one",
      mediatorIdleTtl: "TTL bezczynnoÅci agenta gÅosowego",
      mediatorIdleTtlSubtitle:
        "Automatyczne zatrzymanie po bezczynnoÅci (60â3600s)",
      mediatorIdleTtlTitle: "TTL bezczynnoÅci agenta gÅosowego (sekundy)",
      mediatorIdleTtlDescription: "Wpisz liczbÄ od 60 do 3600.",
      mediatorIdleTtlInvalid: "Wpisz liczbÄ od 60 do 3600.",
      mediatorChatModelSource: "Å¹rÃ³dÅo modelu (chat)",
      mediatorChatModelSourceSubtitle:
        "UÅ¼yj modelu sesji lub wÅasnego szybkiego modelu",
      mediatorChatModelSourceSession: "Model sesji",
      mediatorChatModelSourceCustom: "WÅasny model",
      mediatorCommitModelSource: "Å¹rÃ³dÅo modelu (commit)",
      mediatorCommitModelSourceSubtitle:
        "UÅ¼yj modelu chatu, sesji lub wÅasnego modelu",
      mediatorCommitModelSourceChat: "Model chatu",
      mediatorCommitModelSourceSession: "Model sesji",
      mediatorCommitModelSourceCustom: "WÅasny model",
      chatBaseUrl: "Bazowy URL czatu",
      chatBaseUrlTitle: "Bazowy URL czatu",
      chatBaseUrlDescription:
        "Bazowy URL do endpointu chat completion kompatybilnego z OpenAI (zwykle koÅczy siÄ na /v1).",
      chatApiKey: "Klucz API czatu",
      chatApiKeyTitle: "Klucz API czatu",
      chatApiKeyDescription:
        "Opcjonalny klucz API dla serwera chat (przechowywany zaszyfrowany). Zostaw puste, aby wyczyÅciÄ.",
      chatModel: "Model chat",
      chatModelSubtitle: "Szybki model uÅ¼ywany do rozmowy gÅosowej",
      chatModelTitle: "Model chat",
      chatModelDescription:
        "Nazwa modelu wysyÅana do serwera chat (pole kompatybilne z OpenAI).",
      modelCustomTitle: "WÅasnyâ¦",
      modelCustomSubtitle: "Wpisz ID modelu",
      commitModel: "Model commit",
      commitModelSubtitle: "Model uÅ¼ywany do wygenerowania finalnej instrukcji",
      commitModelTitle: "Model commit",
      commitModelDescription:
        "Nazwa modelu wysyÅana przy generowaniu finalnej wiadomoÅci.",
      chatTemperature: "Temperatura czatu",
      chatTemperatureSubtitle: "Kontroluje losowoÅÄ (0â2)",
      chatTemperatureTitle: "Temperatura czatu",
      chatTemperatureDescription: "Wpisz liczbÄ od 0 do 2.",
      chatTemperatureInvalid: "Wpisz liczbÄ od 0 do 2.",
      chatMaxTokens: "Maks. tokenÃ³w czatu",
      chatMaxTokensSubtitle: "Limit dÅugoÅci odpowiedzi (puste = domyÅlne)",
      chatMaxTokensTitle: "Maks. tokenÃ³w czatu",
      chatMaxTokensDescription:
        "Wpisz dodatniÄ liczbÄ caÅkowitÄ lub zostaw puste dla domyÅlnej.",
      chatMaxTokensPlaceholder: "Puste = domyÅlne",
      chatMaxTokensUnlimited: "DomyÅlne",
      chatMaxTokensInvalid: "Wpisz dodatniÄ liczbÄ lub zostaw puste.",
      sttBaseUrl: "Bazowy URL STT",
      sttBaseUrlTitle: "Bazowy URL STT",
      sttBaseUrlDescription:
        "Bazowy URL do endpointu transkrypcji kompatybilnego z OpenAI (zwykle koÅczy siÄ na /v1).",
      sttApiKey: "Klucz API STT",
      sttApiKeyTitle: "Klucz API STT",
      sttApiKeyDescription:
        "Opcjonalny klucz API dla serwera STT (przechowywany zaszyfrowany). Zostaw puste, aby wyczyÅciÄ.",
      sttModel: "Model STT",
      sttModelSubtitle: "Nazwa modelu wysyÅana w Å¼Ädaniach transkrypcji",
      sttModelTitle: "Model STT",
      sttModelDescription:
        "Nazwa modelu wysyÅana do serwera STT (pole kompatybilne z OpenAI).",
      deviceStt: "STT urzÄdzenia (eksperymentalne)",
      deviceSttSubtitle:
        "UÅ¼yj rozpoznawania mowy na urzÄdzeniu zamiast OpenAI-compat endpointu",
      sttProvider: "Dostawca STT",
      neuralStt: {
        title: "STT na urzÄdzeniu",
        webFallbackSubtitle: "DziaÅa tylko w aplikacji mobilnej. W przeglÄdarce gÅos korzysta z rozpoznawania mowy przeglÄdarki.",
      },
      ttsBaseUrl: "Bazowy URL TTS",
      ttsBaseUrlTitle: "Bazowy URL TTS",
      ttsBaseUrlDescription:
        "Bazowy URL do endpointu mowy kompatybilnego z OpenAI (zwykle koÅczy siÄ na /v1).",
      ttsApiKey: "Klucz API TTS",
      ttsApiKeyTitle: "Klucz API TTS",
      ttsApiKeyDescription:
        "Opcjonalny klucz API dla serwera TTS (przechowywany zaszyfrowany). Zostaw puste, aby wyczyÅciÄ.",
      ttsModel: "Model TTS",
      ttsModelSubtitle: "Nazwa modelu wysyÅana w Å¼Ädaniach mowy",
      ttsModelTitle: "Model TTS",
      ttsModelDescription:
        "Nazwa modelu wysyÅana do serwera TTS (pole kompatybilne z OpenAI).",
      ttsVoice: "GÅos TTS",
      ttsVoiceSubtitle: "Nazwa/ID gÅosu wysyÅana w Å¼Ädaniach mowy",
      ttsVoiceTitle: "GÅos TTS",
      ttsVoiceDescription:
        "Nazwa/ID gÅosu wysyÅana do serwera TTS (pole kompatybilne z OpenAI).",
      ttsFormat: "Format TTS",
      ttsFormatSubtitle: "Format audio zwracany przez TTS",
      ttsFormatOptions: {
        mp3Subtitle: "Mniejszy plik, szeroka kompatybilnoÅÄ.",
        wavSubtitle: "WiÄkszy plik, bez kompresji.",
      },
      testTts: "Testuj TTS",
      testTtsSubtitle:
        "OdtwÃ³rz krÃ³tki przykÅad uÅ¼ywajÄc skonfigurowanego lokalnego TTS (na urzÄdzeniu lub przez endpoint)",
      testTtsSample: "CzeÅÄ z Happier. To test Twojego lokalnego TTS.",
      testTtsMissingBaseUrl: "Najpierw ustaw bazowy URL TTS.",
      testTtsFailed:
        "TTS test failed. Check your base URL, API key, model, and voice.",
      deviceTts: "TTS urzÄdzenia (eksperymentalne)",
      deviceTtsSubtitle:
        "UÅ¼yj syntezy mowy na urzÄdzeniu zamiast OpenAI-compat endpointu",
      ttsProvider: "Dostawca TTS",
      ttsProviderSubtitle:
        "Wybierz TTS urzÄdzenia, endpoint zgodny z OpenAI lub Kokoro (web/desktop)",

      autoSpeak: "Automatycznie odtwarzaj odpowiedzi",
      autoSpeakSubtitle:
        "Odtwarzaj nastÄpnÄ odpowiedÅº asystenta po wysÅaniu wiadomoÅci gÅosowej",
      bargeIn: "Przerywanie",
      speaking: "MÃ³wiâ¦",
    },
    privacy: {
      title: "PrywatnoÅÄ",
      footer: "Dostawcy gÅosu otrzymujÄ wybrany kontekst sesji.",
      shareSessionSummary: "UdostÄpniaj podsumowanie sesji",
      shareSessionSummarySubtitle:
        "DoÅÄcz podsumowanie sesji do kontekstu gÅosowego",
      shareRecentMessages: "UdostÄpniaj ostatnie wiadomoÅci",
      shareRecentMessagesSubtitle:
        "DoÅÄcz ostatnie wiadomoÅci do kontekstu gÅosowego",
      recentMessagesCount: "Liczba ostatnich wiadomoÅci",
      recentMessagesCountSubtitle: "Ile ostatnich wiadomoÅci doÅÄczyÄ (0â50)",
      recentMessagesCountTitle: "Liczba ostatnich wiadomoÅci",
      recentMessagesCountDescription: "Wpisz liczbÄ od 0 do 50.",
      recentMessagesCountInvalid: "Wpisz liczbÄ od 0 do 50.",
      shareToolNames: "UdostÄpniaj nazwy narzÄdzi",
      shareToolNamesSubtitle: "DoÅÄcz nazwy/opisy narzÄdzi w kontekÅcie gÅosowym",
      shareDeviceInventory: "UdostÄpniaj inwentarz urzÄdzeÅ",
      shareDeviceInventorySubtitle:
        "PozwÃ³l gÅosowi wyÅwietlaÄ ostatnie workspaceây, maszyny i serwery",
      shareToolArgs: "UdostÄpniaj argumenty narzÄdzi",
      shareToolArgsSubtitle: "DoÅÄcz argumenty narzÄdzi (moÅ¼e zawieraÄ ÅcieÅ¼ki lub sekrety)",
      sharePermissionRequests: "UdostÄpniaj proÅby o uprawnienia",
      sharePermissionRequestsSubtitle: "Przekazuj proÅby o uprawnienia do gÅosu",
      shareFilePaths: "UdostÄpniaj ÅcieÅ¼ki plikÃ³w",
      shareFilePathsSubtitle:
        "DoÅÄcz lokalne ÅcieÅ¼ki w kontekÅcie gÅosowym (niezalecane)",
    },
    languageTitle: "JÄzyk",
    languageDescription:
      "Wybierz preferowany jÄzyk dla interakcji z asystentem gÅosowym. To ustawienie synchronizuje siÄ na wszystkich Twoich urzÄdzeniach.",
    preferredLanguage: "Preferowany jÄzyk",
    preferredLanguageSubtitle:
      "JÄzyk uÅ¼ywany do odpowiedzi asystenta gÅosowego",
    language: {
      searchPlaceholder: "Wyszukaj jÄzyki...",
      title: "JÄzyki",
      footer: ({ count }: { count: number }) =>
        `DostÄpnych ${count} ${plural({ count, one: "jÄzyk", few: "jÄzyki", many: "jÄzykÃ³w" })}`,
      autoDetect: "Automatyczne wykrywanie",
      autoDetectSubtitle: "PozwÃ³l rozpoznawaniu zdecydowaÄ (zalecane).",
      customTitle: "WÅasneâ¦",
      customSubtitle: "Wpisz znacznik jÄzyka BCP-47.",
      options: {
        english: "Angielski",
        englishUs: "Angielski (USA)",
        french: "Francuski",
        spanish: "HiszpaÅski",
      },
    },
  },

  settingsAccount: {
    // Account settings screen
    accountInformation: "Informacje o koncie",
    status: "Stan",
    statusActive: "Aktywny",
    statusNotAuthenticated: "Nie uwierzytelniony",
    anonymousId: "ID anonimowe",
    publicId: "ID publiczne",
    notAvailable: "NiedostÄpne",
    linkNewDevice: "Zeskanuj QR, aby poÅÄczyÄ nowe urzÄdzenie",
    linkNewDeviceSubtitle: "Zeskanuj kod QR wyÅwietlony na nowym urzÄdzeniu",
    profile: "Profil",
    name: "Nazwa",
    github: "GitHub",
    showGitHubOnProfile: "PokaÅ¼ w profilu",
    showProviderOnProfile: ({ provider }: { provider: string }) =>
      `PokaÅ¼ ${provider} w profilu`,
    tapToDisconnect: "Dotknij, aby rozÅÄczyÄ",
    server: "Serwer",
    backup: "Kopia zapasowa",
    backupDescription:
      "TwÃ³j klucz tajny to jedyny sposÃ³b na odzyskanie konta. Zapisz go w bezpiecznym miejscu, takim jak menedÅ¼er haseÅ.",
    secretKey: "Klucz tajny",
    tapToReveal: "Dotknij, aby pokazaÄ",
    tapToHide: "Dotknij, aby ukryÄ",
    secretKeyLabel: "KLUCZ TAJNY (DOTKNIJ, ABY SKOPIOWAÄ)",
    secretKeyCopied:
      "Klucz tajny skopiowany do schowka. Przechowuj go w bezpiecznym miejscu!",
    secretKeyCopyFailed: "Nie udaÅo siÄ skopiowaÄ klucza tajnego",
    privacy: "PrywatnoÅÄ",
    privacyDescription:
      "PomÃ³Å¼ ulepszyÄ aplikacjÄ, udostÄpniajÄc anonimowe dane o uÅ¼ytkowaniu. Nie zbieramy Å¼adnych informacji osobistych.",
    analytics: "Analityka",
    analyticsDisabled: "Dane nie sÄ udostÄpniane",
    analyticsEnabled: "Anonimowe dane o uÅ¼ytkowaniu sÄ udostÄpniane",
    crashReports: "Raporty awarii",
    crashReportsDisabled: "Raporty awarii nie sÄ udostÄpniane",
    crashReportsEnabled: "Raporty awarii sÄ udostÄpniane",
    dangerZone: "Strefa niebezpieczna",
    logout: "Wyloguj",
    logoutSubtitle: "Wyloguj siÄ i wyczyÅÄ dane lokalne",
    logoutConfirm:
      "Czy na pewno chcesz siÄ wylogowaÄ? Upewnij siÄ, Å¼e masz kopiÄ zapasowÄ klucza tajnego!",
    encryptionUpdateFailed: "Nie udaÅo siÄ zaktualizowaÄ ustawienia szyfrowania",
    requireE2ee: "Wymagaj szyfrowania end-to-end",
    requireE2eeDescription: "Odrzucaj ustawienia konta i sesje w postaci jawnej na tym urzÄdzeniu i zsynchronizowanych demonach.",
    requireE2eeNeedsEncryptionTitle: "Najpierw wÅÄcz szyfrowanie",
    requireE2eeNeedsEncryptionDescription: "WÅÄcz szyfrowanie end-to-end dla tego konta, zanim ustawisz je jako wymagane.",
    secretKeyMissing: "Brak klucza tajnego. Najpierw przywrÃ³Ä konto.",
    restoreRequiredTitle: "Wymagane przywrÃ³cenie",
    restoreRequiredBody:
      "To konto ma zaszyfrowanÄ historiÄ. Aby ponownie wÅÄczyÄ szyfrowanie na tym urzÄdzeniu, przywrÃ³Ä swÃ³j klucz tajny. JeÅli zgubiÅeÅ klucz, moÅ¼esz zresetowaÄ konto i zaczÄÄ od nowa (starej zaszyfrowanej historii nie da siÄ odzyskaÄ).",
  },

  settingsLanguage: {
    // Language settings screen
    title: "JÄzyk",
    description:
      "Wybierz preferowany jÄzyk interfejsu aplikacji. To ustawienie zostanie zsynchronizowane na wszystkich Twoich urzÄdzeniach.",
    currentLanguage: "Aktualny jÄzyk",
    automatic: "Automatycznie",
    automaticSubtitle: "Wykrywaj na podstawie ustawieÅ urzÄdzenia",
    needsRestart: "JÄzyk zmieniony",
    needsRestartMessage:
      "Aplikacja musi zostaÄ uruchomiona ponownie, aby zastosowaÄ nowe ustawienia jÄzyka.",
    restartNow: "Uruchom ponownie",
  },

  connectButton: {
    authenticate: "Uwierzytelnij terminal",
    authenticateWithUrlPaste: "Uwierzytelnij terminal poprzez wklejenie URL",
    pasteAuthUrl: "Wklej URL uwierzytelnienia z terminala",
  },

  updates: {
    title: "Aktualizacje",
    thisAppTitle: "Happier",
    happierCliTitle: "Happier CLI",
    sections: {
      thisApp: "Ta aplikacja",
      thisComputer: "Ten komputer",
      machine: "Maszyna",
    },
    offline: "Offline",
    pill: {
      updates: ({ count }: { count: number }) => plural({ count, one: "aktualizacja", few: "aktualizacje", many: "aktualizacji" }),
      running: "Aktualizowanieâ¦",
      ready: "Uruchom ponownie, aby zaktualizowaÄ",
      failed: "Aktualizacja nie zostaÅa ukoÅczona",
      required: "Wymagana aktualizacja",
      completed: "Zaktualizowano",
    },
    a11y: {
      pillAvailable: ({ count }: { count: number }) => `Aktualizacje, dostÄpne: ${count}`,
      pillRunning: "Aktualizacje, trwa aktualizowanie",
      pillReady: "Aktualizacje, uruchom ponownie, aby dokoÅczyÄ",
      pillFailed: "Aktualizacje, jedna z aktualizacji nie zostaÅa ukoÅczona",
      pillRequired: "Aktualizacje, wymagana aktualizacja",
      pillCompleted: "Aktualizacje, zakoÅczono",
      rowOn: ({ title, where }: { title: string; where: string }) => `${title} na ${where}`,
      actionOn: ({ action, title, where }: { action: string; title: string; where: string }) => `${action} ${title} na ${where}`,
      progress: ({ percent }: { percent: number }) => `${percent} procent`,
    },
    summary: {
      checking: "Sprawdzanie aktualizacjiâ¦",
      available: ({ count }: { count: number }) => plural({ count, one: `${count} dostÄpna aktualizacja`, few: `${count} dostÄpne aktualizacje`, many: `${count} dostÄpnych aktualizacji` }),
      updatingBatch: ({ done, total }: { done: number; total: number }) => `Aktualizowanie ${Math.min(done + 1, total)} z ${total}â¦`,
      updating: "Aktualizowanieâ¦",
      keepWorking: "MoÅ¼esz dalej pracowaÄ.",
      ready: "Uruchom ponownie, aby dokoÅczyÄ aktualizacjÄ Happier",
      failedCount: ({ count }: { count: number }) => plural({ count, one: `${count} aktualizacja nie zostaÅa ukoÅczona`, few: `${count} aktualizacje nie zostaÅy ukoÅczone`, many: `${count} aktualizacji nie zostaÅo ukoÅczonych` }),
      notCheckedYet: "Jeszcze nie sprawdzono",
      required: "Wymagana jest aktualizacja",
      upToDate: "Wszystko jest aktualne",
      unknown: "Nie udaÅo siÄ sprawdziÄ niektÃ³rych wersji",
      unchecked: "Brak znanych aktualizacji",
      uncheckedMeta: "NiektÃ³re narzÄdzia nie zostaÅy jeszcze sprawdzone.",
      offline: "NiektÃ³re maszyny sÄ offline",
      checkedAt: ({ time }: { time: string }) => `Ostatnio sprawdzono: ${time}`,
      upToDateDescription: "Happier, jego wiersz poleceÅ i Twoi agenci sÄ aktualni.",
      unknownDescription: "NiektÃ³re informacje o aktualizacjach sÄ niedostÄpne lub pochodzÄ z pamiÄci podrÄcznej. SzczegÃ³Åy sÄ w odpowiednich wierszach.",
      offlineDescription: "Wszystko, co osiÄgalne, jest aktualne. Maszyny offline sprawdzimy, gdy wrÃ³cÄ.",
    },
    settingsSubtitle: {
      upToDate: "Aktualne",
      available: ({ count }: { count: number }) => plural({ count, one: `${count} dostÄpna aktualizacja`, few: `${count} dostÄpne aktualizacje`, many: `${count} dostÄpnych aktualizacji` }),
      running: "Aktualizowanieâ¦",
      ready: "Uruchom ponownie, aby dokoÅczyÄ aktualizacjÄ",
      required: "Wymagana jest aktualizacja",
      failed: "Jedna z aktualizacji nie zostaÅa ukoÅczona",
      unknown: "Nie udaÅo siÄ sprawdziÄ wszystkich aktualizacji",
      unchecked: "NiektÃ³re narzÄdzia nie zostaÅy sprawdzone",
      offline: "NiektÃ³re maszyny sÄ offline",
      checking: "Sprawdzanie aktualizacjiâ¦",
    },
    action: {
      update: "Aktualizuj",
      updateAll: "Aktualizuj wszystko",
      restart: "Uruchom ponownie, aby zaktualizowaÄ",
      reload: "OdÅwieÅ¼",
      storeIos: "Aktualizuj w App Store",
      storeAndroid: "Aktualizuj w Google Play",
      checkNow: "SprawdÅº aktualizacje",
      stopAfterThis: "Zatrzymaj po tej",
      skipVersion: "PomiÅ tÄ wersjÄ",
      openUpdates: "OtwÃ³rz Aktualizacje",
      whatsNew: "Co nowego",
      viewLog: "PokaÅ¼ dziennik",
    },
    row: {
      versionChange: ({ from, to }: { from: string; to: string }) => `${from} â ${to}`,
      upToDateVersion: ({ version }: { version: string }) => `Aktualne Â· ${version}`,
      available: ({ version }: { version: string }) => `DostÄpna wersja ${version}`,
      downloading: ({ version }: { version: string }) => `Pobieranie ${version}`,
      downloadingUpdate: "Pobieranie aktualizacji",
      updatingTo: ({ version }: { version: string }) => `Aktualizowanie do ${version}â¦`,
      updating: "Aktualizowanieâ¦",
      restarting: "Ponowne uruchamianieâ¦",
      restartingService: "Ponowne uruchamianie usÅugi w tleâ¦",
      readyVersion: ({ version }: { version: string }) => `Wersja ${version} jest gotowa`,
      ready: "Aktualizacja gotowa",
      webNewBuild: "Nowsza wersja Happier jest gotowa",
      requiredApp: "Ta wersja nie jest juÅ¼ obsÅugiwana. Zaktualizuj, aby dalej korzystaÄ z Happier.",
      appCheckFailed: "Nie udaÅo siÄ sprawdziÄ, czy jest nowsza wersja.",
      appDownloadFailed: "Pobieranie nie zostaÅo ukoÅczone.",
      appInstallFailed: "Nie udaÅo siÄ zainstalowaÄ aktualizacji.",
      cachedRelease: "Informacje o wydaniu z pamiÄci podrÄcznej; nie sÄ tutaj odÅwieÅ¼ane",
      cachedReleaseChannel: ({ channel }: { channel: string }) => `Informacje o wydaniu ${channel} z pamiÄci podrÄcznej; nie sÄ tutaj odÅwieÅ¼ane`,
      manualUpdateInterruptsSessions: "Zaktualizuj na tym komputerze. UsÅugi mogÄ zostaÄ zatrzymane, a aktywne sesje zakoÅczone.",
      latestUnknown: "Nie udaÅo siÄ sprawdziÄ, czy jest nowsza wersja",
      rolledBack: ({ kept, target }: { kept: string; target: string }) => `Wersja ${target} nie uruchomiÅa siÄ na tej maszynie, wiÄc nadal dziaÅa ${kept}.`,
      installedByYou: "Zainstalowane przez Ciebie",
      updateItYourWay: "Zaktualizuj tak samo, jak przy instalacji.",
      offline: "Nie moÅ¼na aktualizowaÄ offline",
      skipped: ({ version }: { version: string }) => `PominiÄto ${version}`,
      checking: "Sprawdzanieâ¦",
      failedGeneric: "Aktualizacja nie zostaÅa ukoÅczona. SprÃ³buj ponownie.",
      remoteUnsupported: "Ta maszyna nie moÅ¼e zdalnie zaktualizowaÄ swojego wiersza poleceÅ. Zaktualizuj go bezpoÅrednio na maszynie.",
      archiveExpandedByteLimit: "Pobrane Årodowisko przekracza limit rozmiaru po rozpakowaniu. Zaktualizuj Happier przed ponownÄ prÃ³bÄ.",
      updateNotVerified: "Aktualizacja siÄ wykonaÅa, ale wersja siÄ nie zmieniÅa.",
      rolledBackLocal: "Aktualizacja siÄ nie uruchomiÅa, wiÄc ten komputer wrÃ³ciÅ do poprzedniej wersji.",
      smokeFailed: "Nowa wersja nie zadziaÅaÅa na tym komputerze, wiÄc nic siÄ nie zmieniÅo.",
      waitingReconnect: "Zainstalowano, czekam na ponowne poÅÄczenie tej maszyny",
      couldNotStart: ({ message }: { message: string }) => `Nie udaÅo siÄ uruchomiÄ aktualizacji: ${message}`,
      restartsService: 'Uruchamia ponownie usÅugÄ w tle; sesje poÅÄczÄ siÄ ponownie.',
      alreadyCurrent: 'JuÅ¼ aktualne',
      anotherUpdateRunning: 'Na tej maszynie trwa inna aktualizacja. SprÃ³buj ponownie, gdy siÄ zakoÅczy.',
      outcomeUnknown: 'Nie udaÅo siÄ potwierdziÄ, Å¼e aktualizacja siÄ rozpoczÄÅa. SprÃ³buj ponownie, aby to sprawdziÄ.',
      othersUpToDate: ({ count }: { count: number }) => plural({ count, one: `Jeszcze ${count} element jest aktualny`, few: `Jeszcze ${count} elementy sÄ aktualne`, many: `Jeszcze ${count} elementÃ³w jest aktualnych` }),
      waitingOffline: ({ count }: { count: number }) => plural({ count, one: `${count} aktualizacja czeka, aÅ¼ maszyna wrÃ³ci do sieci`, few: `${count} aktualizacje czekajÄ, aÅ¼ maszyna wrÃ³ci do sieci`, many: `${count} aktualizacji czeka, aÅ¼ maszyna wrÃ³ci do sieci` }),
    },
    footer: "Aktualizacje instalujÄ siÄ na kaÅ¼dej maszynie osobno. Po aktualizacji wiersza poleceÅ Happier uruchamia ponownie usÅugÄ w tle na tej maszynie.",
    tray: {
      available: ({ count }: { count: number }) => `DostÄpne aktualizacje (${count})â¦`,
      running: "Aktualizowanieâ¦",
      ready: "Uruchom ponownie, aby zaktualizowaÄ Happier",
      required: "Wymagana aktualizacjaâ¦",
      failed: "Jedna z aktualizacji nie zostaÅa ukoÅczonaâ¦",
    },
  },

  changelog: {
    // Used by the changelog screen
    version: ({ version }: { version: number }) => `Wersja ${version}`,
    noEntriesAvailable: "Brak dostÄpnych wpisÃ³w dziennika zmian.",
  },

  releaseNotes: {
    viewFullChangelog: "Zobacz peÅne informacje o wydaniu",
    mediaUnavailable: "Media niedostÄpne",
    storyDeck: {
      dragToDismiss: "PrzeciÄgnij, aby zamknÄÄ",
      letsGo: "Zaczynajmy!",
      slideAnnouncement: ({ title, current, total }: { title: string; current: number; total: number }) => `${title} - ${current} / ${total}`,
    },
    defaultTitle: "Co nowego",
    onboardingShowcase: {
                "title": "Witamy w Happier",
                "subtitle": "Twoi agenci AI wszÄdzie tam, gdzie pracujesz.",
                "cards": {
                    "welcome": {
                        "title": "Witamy w Happier",
                        "everywhereTitle": "Twoi agenci AI wszÄdzie tam, gdzie pracujesz",
                        "everywhereBody": "Claude Code, Codex, OpenCode, Pi i wiele wiÄcej: na telefonie, tablecie, w przeglÄdarce albo na desktopie.",
                        "cockpitTitle": "TwÃ³j mobilny kokpit",
                        "cockpitBody": "Czat, pliki, Git, edytor, terminal. Wszystko, czego potrzebujesz, Å¼eby budowaÄ i wysyÅaÄ kolejny projekt, pod rÄkÄ.",
                        "existingTitle": "IstniejÄce sesje, juÅ¼ dostÄpne",
                        "existingBody": "KaÅ¼dÄ sesjÄ Claude, Codex albo OpenCode uruchomionÄ na Twojej maszynie moÅ¼esz otworzyÄ w Happier na Å¼ywo.",
                        "voiceTitle": "Asystent gÅosowy do wspÃ³lnego myÅlenia",
                        "voiceBody": "Zapytaj, co robiÄ Twoi agenci, zatwierdzaj proÅby o uprawnienia i wysyÅaj wiadomoÅci. Bez uÅ¼ycia rÄk.",
                        "reviewTitle": "PrzeglÄdaj diffy i zostawiaj komentarze",
                        "reviewBody": "Oznacz konkretne linie w plikach albo diffach, wybierz notatki do wysÅania i przekaÅ¼ je prosto agentowi.",
                        "subagentsTitle": "Subagenci miÄdzy providerami",
                        "subagentsBody": "Uruchamiaj subagentÃ³w Codex z sesji Claude. Dziel pracÄ miÄdzy agentÃ³w. Przekazuj wiadomoÅci miÄdzy sesjami.",
                        "tuisTitle": "UÅ¼ywaj swoich ulubionych TUI",
                        "tuisBody": "Uruchamiaj Claude Code, Codex albo OpenCode w ich natywnym terminalowym UI. Happier przechwytuje je i synchronizuje na wszystkie urzÄdzenia.",
                        "inboxTitle": "Jedna skrzynka. KaÅ¼da sesja.",
                        "inboxBody": "Wszystkie oczekujÄce zatwierdzenia, proÅby o uprawnienia i sesje gotowe do przejrzenia, ze wszystkich maszyn, w jednym miejscu.",
                        "mcpTitle": "Jedna konfiguracja MCP. KaÅ¼dy provider.",
                        "mcpBody": "Zdefiniuj serwery MCP raz. DziaÅajÄ we wszystkich backendach, takÅ¼e u providerÃ³w bez natywnego wsparcia MCP.",
                        "controlTitle": "Kolejkuj, steruj, fork, rollback",
                        "controlBody": "Kolejkuj wiadomoÅci, gdy agent jest zajÄty. Steruj trwajÄcÄ turÄ. Forkuj z dowolnej wiadomoÅci. Cofnij, gdy trzeba.",
                        "automationsTitle": "Automatyzacje",
                        "automationsBody": "Planuj cykliczne sesje agentÃ³w do monitorowania PR-Ã³w, sprawdzania issue albo regularnego wykonywania dowolnych zadaÅ.",
                        "accountsTitle": "Wiele kont i Åledzenie limitÃ³w",
                        "accountsBody": "PoÅÄcz wiele kont Claude albo OpenAI: prywatne, sÅuÅ¼bowe, zespoÅowe. Monitoruj uÅ¼ycie kaÅ¼dego bezpoÅrednio w aplikacji.",
                        "promptsTitle": "Prompty, skills i profile",
                        "promptsBody": "Prompty wielokrotnego uÅ¼ytku, pakiety skills i profile backendÃ³w, synchronizowane miÄdzy kaÅ¼dÄ sesjÄ i urzÄdzeniem.",
                        "privacyTitle": "Open-source. Szyfrowanie end-to-end. Self-hosting.",
                        "privacyBody": "Twoje sesje pozostajÄ prywatne. Kod jest otwarty. Uruchom wÅasny serwer jednÄ komendÄ.",
                        "petsTitle": "Poznaj Pets",
                        "petsBody": "MaÅy towarzysz na dÅugie sesje. Przydatny? MoÅ¼e. Uroczy? Zdecydowanie."
                    },
                    "anywhere": {
                        "title": "Zacznij gdziekolwiek. Kontynuuj wszÄdzie.",
                        "wideTitle": "Zacznij gdziekolwiek.\nKontynuuj wszÄdzie.",
                        "body": "Uruchom sesjÄ z dowolnego miejsca. ÅledÅº jÄ na Å¼ywo, wysyÅaj wiadomoÅci i zatwierdzaj uprawnienia z telefonu, przeglÄdarki albo desktopu.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla sesji agentÃ³w miÄdzy urzÄdzeniami."
                    },
                    "terminalTuis": {
                        "title": "Kochasz terminal? My teÅ¼!",
                        "wideTitle": "Kochasz terminal?\nMy teÅ¼!",
                        "body": "Uruchamiaj Claude Code, Codex albo OpenCode w ich natywnym terminalowym UI. ÅledÅº, wysyÅaj wiadomoÅci i zatwierdzaj uprawnienia z telefonu.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla synchronizacji terminalowego TUI."
                    },
                    "cockpit": {
                        "title": "Wszystko, czego potrzebujesz. Jednym stukniÄciem.",
                        "wideTitle": "Wszystko, czego potrzebujesz.\nJednym stukniÄciem",
                        "body": "Czat, pliki, Git, edytor, terminal. Rozmawiaj z agentem, przeglÄdaj i edytuj pliki, sprawdzaj diffy, zarzÄdzaj gaÅÄziami Git, otwieraj PR-y i terminal na Å¼ywo.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla mobilnego kokpitu."
                    },
                    "existingSessions": {
                        "title": "IstniejÄce sesje Claude, Codex, OpenCode? JuÅ¼ sÄ.",
                        "body": "PrzeglÄdaj dowolne sesje Claude, Codex albo OpenCode, aktualnie uruchomione lub nie.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla istniejÄcych sesji providerÃ³w."
                    },
                    "voiceAssistant": {
                        "title": "Kolega, z ktÃ³rym moÅ¼esz porozmawiaÄ",
                        "wideTitle": "Asystent gÅosowy: kolega, z ktÃ³rym moÅ¼esz porozmawiaÄ",
                        "body": "Asystent gÅosowy monitoruje wszystkie uruchomione sesje. Omawiaj kolejne zmiany, zatwierdzaj uprawnienia i rÃ³b znacznie wiÄcej bez uÅ¼ycia rÄk.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla asystenta gÅosowego."
                    },
                    "reviewComments": {
                        "title": "PrzeglÄdaj kod i zostawiaj komentarze",
                        "body": "PrzeglÄdaj zmiany i diffy agenta. Oznacz dokÅadne linie, ktÃ³rymi chcesz siÄ zajÄÄ. WyÅlij je do agenta w bieÅ¼Äcej sesji albo nowej.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla komentarzy przeglÄdu."
                    },
                    "subagents": {
                        "title": "Jedna sesja, subagenci wielu providerÃ³w",
                        "body": "Uruchamiaj Codex, Claude albo innych subagentÃ³w w dowolnej sesji. Wykorzystaj moc kaÅ¼dego z nich i pozwÃ³l im pracowaÄ razem w tej samej sesji.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla subagentÃ³w miÄdzy providerami."
                    },
                    "inbox": {
                        "title": "Nigdy wiÄcej nie zgub wÄtku",
                        "body": "Masz 10 sesji naraz i tracisz z oczu, co wymaga Twojej uwagi? Skrzynka pokazuje caÅÄ aktywnoÅÄ ze wszystkich sesji i maszyn.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla globalnej skrzynki."
                    },
                    "mcp": {
                        "title": "Jedna konfiguracja. KaÅ¼dy provider.",
                        "wideTitle": "Jedna konfiguracja.\nKaÅ¼dy provider.",
                        "body": "Zdefiniuj MCP raz w Happier, a zadziaÅajÄ we wszystkich backendach, nawet tych bez natywnego wsparcia MCP. ZarzÄdzaj skills, promptami i nie tylko!",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla wspÃ³Ådzielonej konfiguracji MCP."
                    },
                    "queue": {
                        "title": "Kolejkuj, steruj, fork, rollback",
                        "body": "Kolejkuj wiadomoÅci, gdy agent jest zajÄty. Steruj trwajÄcÄ sesjÄ. Forkuj z dowolnej wiadomoÅci. Cofnij, jeÅli coÅ pÃ³jdzie nie tak.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla narzÄdzi kontroli sesji."
                    },
                    "automations": {
                        "title": "TwÃ³j agent, wedÅug harmonogramu",
                        "body": "Planuj cykliczne sesje do monitorowania pull requestÃ³w, sprawdzania issue albo regularnego wykonywania dowolnych zadaÅ.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla zaplanowanych automatyzacji agentÃ³w."
                    },
                    "accounts": {
                        "title": "Wiele kont i Åledzenie limitÃ³w",
                        "body": "PoÅÄcz wiele kont OpenAI albo Claude. Monitoruj uÅ¼ycie i limity kaÅ¼dego bezpoÅrednio w aplikacji.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla poÅÄczonych kont i limitÃ³w."
                    },
                    "privacy": {
                        "title": "Open-source. Szyfrowanie end-to-end.",
                        "wideTitle": "Open-source.\nSzyfrowanie end-to-end.",
                        "body": "TwÃ³j kod, prompty i treÅÄ sesji sÄ szyfrowane na urzÄdzeniu, zanim trafiÄ na jakikolwiek serwer. Prywatne z zaÅoÅ¼enia. Otwarte domyÅlnie.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla prywatnoÅci i self-hostingu."
                    },
                    "pets": {
                        "title": "Nigdy nie czuj siÄ sam. Poznaj Pets.",
                        "wideTitle": "Nigdy nie czuj siÄ sam.\nPoznaj Pets.",
                        "body": "MaÅy towarzysz, ktÃ³ry pomaga trzymaÄ rytm miÄdzy sesjami. Przydatny? MoÅ¼e. Uroczy? Zdecydowanie.",
                        "alt": "Abstrakcyjny obraz zastÄpczy dla Pets."
                    }
                }
            },
  },

  terminal: {
    // Used by terminal connection screens
    webBrowserRequired: "Wymagana przeglÄdarka internetowa",
    webBrowserRequiredDescription:
      "Linki poÅÄczenia terminala moÅ¼na otwieraÄ tylko w przeglÄdarce internetowej ze wzglÄdÃ³w bezpieczeÅstwa. UÅ¼yj skanera kodÃ³w QR lub otwÃ³rz ten link na komputerze.",
    processingConnection: "Przetwarzanie poÅÄczenia...",
    invalidConnectionLink: "NieprawidÅowy link poÅÄczenia",
    invalidConnectionLinkDescription:
      "Link poÅÄczenia jest nieprawidÅowy lub go brakuje. SprawdÅº URL i sprÃ³buj ponownie.",
    connectTerminal: "PoÅÄcz terminal",
    terminalRequestDescription:
      "Terminal Å¼Äda poÅÄczenia z Twoim kontem Happier Coder. Pozwoli to terminalowi bezpiecznie wysyÅaÄ i odbieraÄ wiadomoÅci.",
    connectionDetails: "SzczegÃ³Åy poÅÄczenia",
    publicKey: "Klucz publiczny",
    encryption: "Szyfrowanie",
    endToEndEncrypted: "Szyfrowanie end-to-end",
    acceptConnection: "Akceptuj poÅÄczenie",
    connecting: "ÅÄczenie...",
    reject: "OdrzuÄ",
    security: "BezpieczeÅstwo",
    securityFooter:
      "Ten link poÅÄczenia zostaÅ bezpiecznie przetworzony w Twojej przeglÄdarce i nigdy nie zostaÅ wysÅany na Å¼aden serwer. Twoje prywatne dane pozostanÄ bezpieczne i tylko Ty moÅ¼esz odszyfrowaÄ wiadomoÅci.",
    securityFooterDevice:
      "To poÅÄczenie zostaÅo bezpiecznie przetworzone na Twoim urzÄdzeniu i nigdy nie zostaÅo wysÅane na Å¼aden serwer. Twoje prywatne dane pozostanÄ bezpieczne i tylko Ty moÅ¼esz odszyfrowaÄ wiadomoÅci.",
    clientSideProcessing: "Przetwarzanie po stronie klienta",
    linkProcessedLocally: "Link przetworzony lokalnie w przeglÄdarce",
    linkProcessedOnDevice: "Link przetworzony lokalnie na urzÄdzeniu",
    switchServerToConnectTerminal: ({ serverUrl }: { serverUrl: string }) =>
      `To poÅÄczenie dotyczy ${serverUrl}. PrzeÅÄczyÄ serwer i kontynuowaÄ?`,
  },

  terminalEmbedded: {
    dockMenuA11y: "Dokuj terminal",
    settings: {
      locationTitle: "Lokalizacja wbudowanego terminala",
    },
    quickKeys: {
      esc: "ESC",
      tab: "TAB",
      ctrlC: "Ctrl + C",
      ctrlD: "Ctrl + D",
      enter: "Enter âµ",
    },
    location: {
      sidebar: "Panel boczny",
      details: "Panel szczegÃ³ÅÃ³w",
      bottom: "Panel dolny",
    },
    errors: {
      missingMachineTarget: "Ta sesja nie ma ustawionego celu maszyny.",
      rpcTargetUnavailable: "RPC maszyny jest niedostÄpne dla tej maszyny.",
      machineUnreachable: "Nie moÅ¼na poÅÄczyÄ siÄ z maszynÄ.",
      disabled: "ObsÅuga terminala jest wyÅÄczona w konfiguracji demona. WÅÄcz jÄ i uruchom ponownie demona.",
      notFound: "Nie znaleziono sesji terminala. SprÃ³buj uruchomiÄ ponownie.",
      cwdDenied: "Demon nie ma uprawnieÅ do uÅ¼ycia tego katalogu roboczego.",
      spawnFailed: "Nie udaÅo siÄ uruchomiÄ procesu terminala.",
      invalidRequest: "NieprawidÅowe Å¼Ädanie terminala.",
      busy: "Terminal jest zajÄty. SprÃ³buj ponownie.",
    },
  },

  modals: {
    // Used across connect flows and settings
    authenticateTerminal: "Uwierzytelnij terminal",
    pasteUrlFromTerminal: "Wklej URL uwierzytelnienia z terminala",
    deviceLinkedSuccessfully: "UrzÄdzenie poÅÄczone pomyÅlnie",
    terminalConnectedSuccessfully: "Terminal poÅÄczony pomyÅlnie",
    terminalAlreadyConnected: "PoÅÄczenie zostaÅo juÅ¼ uÅ¼yte",
    terminalConnectionAlreadyUsedDescription: "Ten link poÅÄczenia zostaÅ juÅ¼ uÅ¼yty przez inne urzÄdzenie. Aby poÅÄczyÄ wiele urzÄdzeÅ z tym samym terminalem, wyloguj siÄ i zaloguj na to samo konto na wszystkich urzÄdzeniach.",
    authRequestExpired: "PoÅÄczenie wygasÅo",
    authRequestExpiredDescription: "Ten link poÅÄczenia wygasÅ. Wygeneruj nowy link ze swojego terminala.",
    pleaseSignInFirst: "Najpierw zaloguj siÄ (lub utwÃ³rz konto).",
    invalidAuthUrl: "NieprawidÅowy URL uwierzytelnienia",
    microphoneAccessRequiredTitle: "Wymagany dostÄp do mikrofonu",
    microphoneAccessRequiredRequestPermission:
      "Happier potrzebuje dostÄpu do mikrofonu do czatu gÅosowego. Udziel zgody, gdy pojawi siÄ proÅba.",
    microphoneAccessRequiredEnableInSettings:
      "Happier potrzebuje dostÄpu do mikrofonu do czatu gÅosowego. WÅÄcz dostÄp do mikrofonu w ustawieniach urzÄdzenia.",
    microphoneAccessRequiredBrowserInstructions:
      "ZezwÃ³l na dostÄp do mikrofonu w ustawieniach przeglÄdarki. ByÄ moÅ¼e musisz kliknÄÄ ikonÄ kÅÃ³dki na pasku adresu i wÅÄczyÄ uprawnienie mikrofonu dla tej witryny.",
    openSettings: "OtwÃ³rz ustawienia",
    developerMode: "Tryb deweloperski",
    developerModeEnabled: "Tryb deweloperski wÅÄczony",
    developerModeDisabled: "Tryb deweloperski wyÅÄczony",
    disconnectGithub: "RozÅÄcz GitHub",
    disconnectGithubConfirm:
      "RozÅÄczenie wyÅÄczy PrzyjaciÃ³Å i udostÄpnianie przyjacioÅom do czasu ponownego poÅÄczenia.",
    disconnectService: ({ service }: { service: string }) =>
      `RozÅÄcz ${service}`,
    disconnectServiceConfirm: ({ service }: { service: string }) =>
      `Czy na pewno chcesz rozÅÄczyÄ ${service} ze swojego konta?`,
    disconnect: "RozÅÄcz",
    failedToConnectTerminal: "Nie udaÅo siÄ poÅÄczyÄ terminala",
    cameraPermissionsRequiredToConnectTerminal:
      "Uprawnienia do kamery sÄ wymagane do poÅÄczenia terminala",
    failedToLinkDevice: "Nie udaÅo siÄ poÅÄczyÄ urzÄdzenia",
    deviceLinkRequestNotFound: "Na tym przekaÅºniku nie znaleziono oczekujÄcej proÅby o poÅÄczenie urzÄdzeÅ. SprawdÅº, czy oba urzÄdzenia uÅ¼ywajÄ tego samego przekaÅºnika, a nastÄpnie wygeneruj nowy kod QR.",
    cameraPermissionsRequiredToScanQr:
      "Uprawnienia do kamery sÄ wymagane do skanowania kodÃ³w QR",
    qrScannerUnavailable:
      "Nie moÅ¼na otworzyÄ skanera QR. SprÃ³buj ponownie lub wpisz URL rÄcznie.",
  },

    navigation: {
      // Navigation titles and screen headers
      connectTerminal: "PoÅÄcz terminal",
      linkNewDevice: "PoÅÄcz nowe urzÄdzenie",
      restoreWithSecretKey: "PrzywrÃ³Ä kluczem tajnym",
      whatsNew: "Co nowego",
      friends: "Przyjaciele",
      automations: "Automatyzacje",
      automation: "Automatyzacja",
      newAutomation: "Nowa automatyzacja",
      sourceControl: "Kontrola wersji",
      developerTools: "NarzÄdzia deweloperskie",
      listComponentsDemo: "Demo komponentÃ³w listy",
      typography: "Typografia",
      colors: "Kolory",
      toolViewsDemo: "Demo widokÃ³w narzÄdzi",
      maskedProgress: "Maskowany postÄp",
      shimmerViewDemo: "Demo efektu migotania",
      multiTextInput: "Wieloliniowe pole tekstowe",
      connectClaude: "PoÅÄcz z Claude",
      zenNewTask: "Nowe zadanie",
      zenTaskDetails: "SzczegÃ³Åy zadania",
    },

  welcome: {
    // Main welcome screen for unauthenticated users
    title: "Mobilny klient Codex i Claude Code",
    subtitle:
      "DomyÅlnie szyfrowane end-to-end, z przywracaniem konta na innych Twoich urzÄdzeniach.",
    createAccount: "UtwÃ³rz konto",
    chooseEncryptionTitle: "Wybierz szyfrowanie",
    chooseEncryptionBody: "Ten serwer obsÅuguje konta szyfrowane i nieszyfrowane. Wybierz, jak chcesz przechowywaÄ dane konta.",
    chooseEncryptionEncrypted: "Kontynuuj z szyfrowaniem endâtoâend",
    chooseEncryptionPlain: "Kontynuuj bez szyfrowania",
    signUpWithProvider: ({ provider }: { provider: string }) =>
      `Kontynuuj z ${provider}`,
    signInWithCertificate: "Zaloguj siÄ certyfikatem",
    linkOrRestoreAccount: "PoÅÄcz lub przywrÃ³Ä konto",
    loginWithMobileApp: "Zaloguj siÄ przez aplikacjÄ mobilnÄ",
    serverUnavailableTitle: "Nie moÅ¼na poÅÄczyÄ siÄ z Relay",
    serverUnavailableBody: ({ serverUrl }: { serverUrl: string }) =>
      `Nie moÅ¼emy poÅÄczyÄ siÄ z ${serverUrl}. SprÃ³buj ponownie lub wybierz inny Relay, aby kontynuowaÄ.`,
    serverIncompatibleTitle: "Relay nie jest obsÅugiwany",
    serverIncompatibleBody: ({ serverUrl }: { serverUrl: string }) =>
      `Relay pod adresem ${serverUrl} zwrÃ³ciÅ nieoczekiwanÄ odpowiedÅº. Zaktualizuj ten Relay lub wybierz inny Relay, aby kontynuowaÄ.`,

    // Unified onboarding redesign â BrandPanel (left pane / mobile hero)
    brandTaglineLine1: "Zacznij gdziekolwiek.",
    brandTaglineLine2: "Kontynuuj wszÄdzie.",
    brandSubTagline: "Jedno centrum kontroli dla kaÅ¼dego agenta kodujÄcego â na kaÅ¼dym urzÄdzeniu, ktÃ³re posiadasz.",
    brandTrustStrip: "SZYFROWANIE END-TO-END Â· OTWARTE Å¹RÃDÅA Â· SELF-HOSTING",
    providerMarkRowAccessibilityLabel: "ObsÅugiwane agenty kodujÄce AI",

    // Unified onboarding redesign â welcome decision (right pane)
    welcomeQuestionTitle: "Witaj.",
    welcomeQuestionSubtitle: "JesteÅ tu pierwszy raz?",
    welcomeQuestionBody: "Happier to centrum kontroli twoich agentÃ³w kodujÄcych AI. E-mail nie jest potrzebny. Twoje konto to klucz prywatny generowany na tym urzÄdzeniu.",

    welcomePrimaryButton: "Pierwszy raz tutaj â zaczynajmy",
    welcomePrimarySubtitle: "Jedno dotkniÄcie. Bez formularzy. TwÃ³j klucz zostaje tutaj.",

    welcomeSecondaryButton: "Zaloguj siÄ â uÅ¼ywam juÅ¼ Happier",
    welcomeSecondarySubtitle: "Zeskanuj kod QR albo wpisz swÃ³j tajny klucz",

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
    welcomeReturningTitle1: "Witaj z powrotem.",
    welcomeReturningTitle2: "MiÅo CiÄ widzieÄ.",
    welcomeReturningTitle3: "Dobrze, Å¼e jesteÅ.",
    welcomeReturningTitle4: "Witaj w domu.",
    welcomeReturningSubtitle1: "WrÃ³Ämy do pracy.",
    welcomeReturningSubtitle2: "Gotowy, by zaczÄÄ?",
    welcomeReturningSubtitle3: "Co dziÅ tworzymy?",

    // Returning-user buttons. For returning users we invert the visual
    // hierarchy: Login becomes the filled primary action (probability of
    // intent is high), Start fresh becomes the bordered secondary action.
    // "I already use Happier" is dropped from the login button title for
    // returning users because â they obviously do already use Happier.
    welcomeReturningLoginButton: "Zaloguj siÄ â wrÃ³Ämy do pracy",
    welcomeReturningStartFreshButton: "Zacznij od nowa â utwÃ³rz nowe konto",
    welcomeReturningStartFreshSubtitle: "Wygeneruj nowy klucz na tym urzÄdzeniu.",

    // Welcome step footer links
    welcomeFooterRelay: "Self-hosting?",
    welcomeFooterRelayAction: "UÅ¼yj wÅasnego Relay",
    // Shown in place of welcomeFooterRelay when the active server is a
    // custom (non-Happier-Cloud) relay. The action below the label is the
    // relay's host (optionally with :port) followed by a small pencil
    // icon so the user can tap to edit. Long hostnames are truncated with
    // a tail-ellipsis to avoid colliding with the right-side Docs group.
    welcomeFooterRelayActiveLabel: "TwÃ³j relay:",
    welcomeFooterRelayEditAccessibility: "ZmieÅ relay",
    welcomeFooterDocs: "Potrzebujesz pomocy?",
    welcomeFooterDocsAction: "Dokumentacja",
    welcomeFooterGithubLabel: "Repozytorium GitHub",
    welcomeFooterDiscordLabel: "SpoÅecznoÅÄ Discord",

    // Mobile brand hero CTA
    brandHeroGetStarted: "Zacznij",
  },

      sessionGettingStarted: {

          title: {

              connectMachine: 'Skonfiguruj ten komputer',

              startDaemon: 'PoÅÄcz ponownie ten komputer',

              createSession: 'UtwÃ³rz sesjÄ',

              selectSession: 'Wybierz sesjÄ',

              loading: 'Åadowanieâ¦',

          },
        cliFollowUpTitle: 'Alternatywa w terminalu (opcjonalnie)',
        manualDisclosure: {
            show: 'PokaÅ¼ rÄczne kroki terminala',
            hide: 'Ukryj rÄczne kroki terminala',
        },

          subtitle: {

              connectMachine: ({ targetLabel }: { targetLabel: string }) =>

                  `UÅ¼yj desktopowego procesu konfiguracji, aby poÅÄczyÄ ten komputer z ${targetLabel}. OtwÃ³rz rÄczne kroki tylko jeÅli wolisz ÅcieÅ¼kÄ terminalowÄ.`,

              startDaemon: ({ targetLabel }: { targetLabel: string }) =>

                  `UÅ¼yj desktopowego procesu konfiguracji, aby ponownie poÅÄczyÄ usÅugÄ w tle dla ${targetLabel}. OtwÃ³rz rÄczne kroki tylko jeÅli jesteÅ juÅ¼ na tym komputerze.`,
              connectMachineElsewhere: ({ targetLabel }: { targetLabel: string }) => `OtwÃ³rz Happier na komputerze, ktÃ³ry chcesz poÅÄczyÄ z ${targetLabel}, albo wykonaj na nim poniÅ¼sze kroki w terminalu.`,
              startDaemonElsewhere: ({ targetLabel }: { targetLabel: string }) => `OtwÃ³rz Happier na tamtym komputerze, aby ponownie poÅÄczyÄ jego usÅugÄ w tle z ${targetLabel}, albo wykonaj na nim poniÅ¼sze kroki w terminalu.`,

              createSession: 'Rozpocznij nowÄ sesjÄ przyciskiem + albo z terminala.',

              selectSession: 'Wybierz sesjÄ z paska bocznego, aby zobaczyÄ jÄ tutaj.',

              loading: 'Pobieranie maszyn i sesjiâ¦',

          },

          steps: {

              openSetup: {

                  title: 'UÅ¼yj desktopowego procesu konfiguracji',

                  description: 'To zalecana ÅcieÅ¼ka. Konfiguruje Relay, instaluje usÅugÄ w tle i resztÄ konfiguracji zostawia w aplikacji.',

              },

              startDaemonOpenSetup: {

                  description: 'UÅ¼yj desktopowego procesu konfiguracji, aby ponownie poÅÄczyÄ lub naprawiÄ usÅugÄ w tle na tym komputerze, zanim przejdziesz do poleceÅ terminala.',

              },

              installCli: {

                  title: 'Zainstaluj CLI',

                  description: 'Uruchom to raz na maszynie, ktÃ³rÄ chcesz poÅÄczyÄ.',

                  copyLabel: 'Polecenie instalacji',

              },

              serverSetup: {

                  title: 'Ustaw aktywny Relay',

                  description: 'Jednorazowo, aby kolejne polecenia trafiaÅy do wÅaÅciwego Relay.',

                  copyLabel: 'Konfiguracja Relay',

              },

              authLogin: {

                  title: 'Zaloguj siÄ',

                  description: 'WyÅwietla kod QR / link do poÅÄczenia terminala z kontem.',

                  copyLabel: 'Logowanie auth',

              },

              daemonInstall: {

                  title: 'Zainstaluj usÅugÄ w tle (zalecane)',

                  description: 'Utrzymuje Happier w tle, gotowe do zdalnych uruchomieÅ.',

                  copyLabel: 'Instalacja demona',

              },

              startDaemonInstall: {

                  description: 'Instaluje zawsze wÅÄczonÄ usÅugÄ uÅ¼ytkownika i jÄ uruchamia.',

              },

              daemonStart: {

                  title: 'Uruchom usÅugÄ w tle raz',

                  description: 'UÅ¼yj tego, jeÅli potrzebujesz jej dziaÅaÄ tylko teraz.',

                  copyLabel: 'Start demona',

              },

              createSession: {

                  title: 'UtwÃ³rz sesjÄ',

                  description: 'UÅ¼yj przycisku + w aplikacji albo uruchom jedno z tych poleceÅ z terminala.',

                  copyLabel: 'UtwÃ³rz sesjÄ',

              },

              startSession: {

                  title: 'Uruchom sesjÄ z komputera',

                  description: 'Albo uÅ¼yj przycisku + w aplikacji.',

                  copyLabel: 'Start sesji',

              },

          },

      },


    setupSurface: {
        acquisitionResolvingReleaseStatus: "Wyszukiwanie wersji narzÄdzia wiersza poleceÅ Happier.",
        acquisitionDownloadingStatus: "Pobieranie narzÄdzia wiersza poleceÅ Happier.",
        acquisitionVerifyingStatus: "Weryfikowanie pobranego pliku.",
        acquisitionUnpackingStatus: "Rozpakowywanie narzÄdzia wiersza poleceÅ Happier.",
        acquisitionInstallingStatus: "Instalowanie narzÄdzia wiersza poleceÅ Happier.",
        acquisitionFinalizingStatus: "KoÅczenie instalacji narzÄdzia wiersza poleceÅ.",
        acquisitionCheckingCliStatus: "Sprawdzanie narzÄdzia wiersza poleceÅ Happier.",
        acquisitionCheckingDaemonStatus: "Sprawdzanie usÅugi dziaÅajÄcej w tle.",
        acquisitionReleaseFailed: "Happier nie znalazÅ wersji narzÄdzia wiersza poleceÅ. SprÃ³buj ponownie.",
        acquisitionDownloadFailed: "Pobieranie narzÄdzia wiersza poleceÅ nie zostaÅo ukoÅczone. SprÃ³buj ponownie.",
        acquisitionVerificationFailed: "Happier nie mÃ³gÅ zweryfikowaÄ pobranego pliku. SprÃ³buj ponownie.",
        acquisitionInstallFailed: "Instalacja narzÄdzia wiersza poleceÅ nie zostaÅa ukoÅczona. SprÃ³buj ponownie.",
        acquisitionDownloadBytes: ({ received }: { received: string }) => `Pobrano ${received}`,
        acquisitionDownloadBytesTotal: ({ received, total }: { received: string; total: string }) => `Pobrano ${received} z ${total}`,
    checkingTitle: 'Sprawdzanie tego komputera',
    checkingStatus: ({ relay }: { relay: string }) => `Sprawdzamy, co ten komputer ma juÅ¼ dla ${relay}.`,
    workingTitle: 'Konfigurowanie tego komputera',
    movingTitle: ({ relay }: { relay: string }) => `Przenosimy ten komputer do ${relay}`,
    stagePrepareStatus: 'Przygotowujemy wiersz poleceÅ Happier na tym komputerze.',
    stageConnectStatus: ({ relay }: { relay: string }) => `ÅÄczymy ten komputer z ${relay}. Nie musisz nic robiÄ.`,
    stageConnectStatusAs: ({ relay, account }: { relay: string; account: string }) => `ÅÄczenie tego komputera z ${relay} jako ${account}. Nie musisz nic robiÄ.`,
    stageServiceStatus: 'Instalujemy usÅugÄ w tle, dziÄki ktÃ³rej Twoje sesje pozostajÄ dostÄpne.',
    stageServiceStartStatus: 'Uruchamiamy usÅugÄ w tle, dziÄki ktÃ³rej Twoje sesje pozostajÄ dostÄpne.',
    stageServiceRestartStatus: 'Ponownie uruchamiamy usÅugÄ w tle z nowymi ustawieniami.',
    stageVerifyStatus: ({ relay }: { relay: string }) => `Sprawdzamy, czy ten komputer odpowiada na ${relay}.`,
    blockedTitle: 'Konfiguracja zatrzymana',
    blockedStatusFallback: 'Konfiguracja nie mogÅa siÄ zakoÅczyÄ. Twoje konto i sesje pozostajÄ nienaruszone.',
    blockedServiceConflictStatus: 'Najpierw trzeba rozwiÄzaÄ sprawÄ innej usÅugi w tle na tym komputerze. ZostaÅa bez zmian â otwÃ³rz SzczegÃ³Åy, aby zobaczyÄ ktÃ³rÄ.',
    blockedServiceManagerUnavailableStatus: 'Happier nie moÅ¼e skonfigurowaÄ usÅugi w tle na tym komputerze. OtwÃ³rz SzczegÃ³Åy, aby uzyskaÄ pomoc, lub korzystaj dalej z innych maszyn.',
    blockedConsentDeclinedStatus: 'Konfiguracja zostaÅa zatrzymana. UsÅuga w tle, ktÃ³ra juÅ¼ tu byÅa, zostaÅa dokÅadnie taka, jaka byÅa.',
    blockedAccountKeptStatus: 'Konfiguracja zostaÅa zatrzymana. Ten komputer pozostaje poÅÄczony z kontem, na ktÃ³rym jest zalogowany.',
    blockedAccountChangedStatus: 'Podczas konfiguracji ten komputer zalogowaÅ siÄ na inne konto, wiÄc konfiguracja zatrzymaÅa siÄ przed parowaniem. SprÃ³buj ponownie.',
    blockedPairingDeclinedStatus: 'Ten komputer nie zostaÅ zatwierdzony do poÅÄczenia. Twoje konto i sesje pozostajÄ nienaruszone.',
    blockedPairingIncompleteStatus: 'ÅÄczenie tego komputera nie zostaÅo ukoÅczone.',
    blockedCliOutdatedStatus: 'Wiersz poleceÅ Happier na tym komputerze jest starszy, niÅ¼ wymaga konfiguracja. Zaktualizuj Happier i sprÃ³buj ponownie.',
    blockedCliChannelOutdatedStatus: ({ channel }: { channel: string }) => `Ten komputer uÅ¼ywa CLI ${channel}, ktÃ³re jest starsze, niÅ¼ wymaga ta aplikacja.`,
    blockedCliChannelOutdatedVersionStatus: ({ channel, version }: { channel: string; version: string }) => `Ten komputer uÅ¼ywa CLI ${channel}. Jego najnowsza wersja, ${version}, jest starsza, niÅ¼ wymaga ta aplikacja.`,
    blockedCliUnresponsiveStatus: 'Wiersz poleceÅ Happier przestaÅ odpowiadaÄ.',
        blockedCliUnavailableStatus: "Happier nie mÃ³gÅ uruchomiÄ swojego narzÄdzia wiersza poleceÅ na tym komputerze.",
    blockedCliFailedStatus: 'Happier nie mÃ³gÅ dokoÅczyÄ odczytu konfiguracji tego komputera.',
    blockedStepStatus: ({ step }: { step: string }) => `Nie udaÅo siÄ ukoÅczyÄ: ${step}`,
    unreachableStatus: ({ relay }: { relay: string }) => `Ten komputer jeszcze nie odpowiada na ${relay}.`,
    notConvergedStatus: ({ relay }: { relay: string }) => `UsÅuga w tle na tym komputerze nie zakoÅczyÅa jeszcze uruchamiania dla ${relay}.`,
    canceledTitle: 'Konfiguracja anulowana',
    canceledStatus: 'Nic nie zostaÅo zrobione poÅowicznie. Ponowne uruchomienie konfiguracji kontynuuje od tego miejsca.',
    stepOfTotal: ({ step, total }: { step: number; total: number }) => `Krok ${step} z ${total}`,
    hideDetails: 'Ukryj szczegÃ³Åy',
    consentTitle: 'ZastÄpiÄ usÅugÄ w tle na tym komputerze?',
    consentBodyFallback: 'Na tym komputerze dziaÅa juÅ¼ usÅuga w tle Happier, ktÃ³rÄ nie zarzÄdza ta aplikacja.',
    consentServicesList: ({ services }: { services: string }) => `UsÅugi, ktÃ³rych to dotyczy: ${services}`,
    consentConfirm: 'ZastÄp',
    consentKeep: 'Zachowaj istniejÄcÄ usÅugÄ',
    relayMoveTitle: 'PrzenieÅÄ usÅugÄ w tle na ten Relay?',
    relayMoveBody: ({ relay }: { relay: string }) => `Us\u0142uga w tle na tym komputerze dzia\u0142a na innym Relay. Przenie\u015b\u0107 j\u0105 na ${relay}?`,
    relayMoveConfirm: 'PrzenieÅ',
    relayMoveKeep: 'Zostaw bez zmian',
    relayMoveAlways: 'Zawsze przenoÅ',
    relayConnectToo: ({ relay }: { relay: string }) => `PoÅÄcz takÅ¼e z ${relay}`,
    relayMoveBodyFromTo: ({ from, to }: { from: string; to: string }) => `UsÅuga w tle na tym komputerze jest poÅÄczona z ${from}. PrzenieÅÄ jÄ na ${to}? Przestanie odpowiadaÄ na ${from}.`,
    accountMoveTitle: ({ account }: { account: string }) => `PrzeÅÄczyÄ ten komputer na ${account}?`,
    accountMoveBody: ({ from, to, relay }: { from: string; to: string; relay: string }) => `Ten komputer jest zalogowany w ${relay} jako ${from}. Po przeÅÄczeniu na ${to} konto ${from} nie bÄdzie juÅ¼ mieÄ dostÄpu do tego komputera.`,
    accountMoveBodyAcrossRelays: ({ from, fromRelay, to, toRelay }: { from: string; fromRelay: string; to: string; toRelay: string }) => `Ten komputer jest zalogowany w ${fromRelay} jako ${from}. Po przeÅÄczeniu na ${to} w ${toRelay} konto ${from} nie bÄdzie juÅ¼ mieÄ dostÄpu do tego komputera.`,
    accountMoveConfirm: 'PrzeÅÄcz',
    consentTakeoverTitle: 'PozwoliÄ Happier prowadziÄ tu usÅugÄ w tle?',
    consentTakeoverConfirm: 'Przejmij',
    continueWithoutAction: 'Kontynuuj bez tego komputera',
    updateCliAction: 'Zaktualizuj',
    cliChoiceTitle: ({ version }: { version: string }) => `Happier CLI ${version} jest juÅ¼ zainstalowany`,
    cliChoiceTitleUnknownVersion: 'Happier CLI jest juÅ¼ zainstalowany',
    cliChoiceBody: ({ path }: { path: string }) => `Znajduje siÄ w ${path}. Happier moÅ¼e zainstalowaÄ wÅasnÄ kopiÄ, aktualizowaÄ jÄ i ustawiÄ jako pierwszÄ w PATH albo moÅ¼esz dalej uÅ¼ywaÄ tej.`,
    cliChoiceBodyOutdated: ({ path }: { path: string }) => `Znajduje siÄ w ${path} i jest za stary dla konfiguracji. Happier moÅ¼e zainstalowaÄ wÅasnÄ, aktualnÄ kopiÄ i ustawiÄ jÄ jako pierwszÄ w PATH albo moÅ¼esz zachowaÄ swojÄ i zaktualizowaÄ jÄ samodzielnie.`,
    cliChoiceTitleMissing: 'TwÃ³j Happier CLI nie jest juÅ¼ zainstalowany',
    cliChoiceBodyMissing: ({ path }: { path: string }) => `Wybrano zachowanie tego w ${path}, ale juÅ¼ go tam nie ma. Happier moÅ¼e zainstalowaÄ wÅasnÄ kopiÄ i jÄ aktualizowaÄ albo moÅ¼esz zainstalowaÄ swÃ³j ponownie i dalej go uÅ¼ywaÄ.`,
    cliChoiceBodyKeepBlocked: ({ path, link }: { path: string; link: string }) => `Znajduje siÄ w ${path}, ale nowe terminale najpierw uruchamiajÄ CLI Happier przez ${link}, ktÃ³rego Happier nie dodaÅ. PozwÃ³l Happier zarzÄdzaÄ wierszem poleceÅ albo usuÅ ${link} i uruchom konfiguracjÄ ponownie, aby zachowaÄ swÃ³j.`,
    cliChoiceNotNow: 'Nie teraz',
    cliChoiceManage: 'Niech Happier nim zarzÄdza',
    cliChoiceKeep: 'Zachowaj mÃ³j',
    blockedCliChoiceStatus: 'Konfiguracja zatrzymaÅa siÄ przed wprowadzeniem zmian. Wybierz, kto zarzÄdza wierszem poleceÅ, aby kontynuowaÄ.',
    blockedCliOwnOutdatedStatus: ({ command }: { command: string }) => `TwÃ³j wiersz poleceÅ jest za stary dla konfiguracji. Zaktualizuj go poleceniem ${command}`,
    blockedCliOwnOutdatedUnknownStatus: 'TwÃ³j wiersz poleceÅ jest za stary dla konfiguracji. Zaktualizuj go tam, gdzie go zainstalowano.',
    blockedCliOwnMissingStatus: 'Zachowany wiersz poleceÅ nie jest juÅ¼ zainstalowany. Zainstaluj go ponownie albo pozwÃ³l Happier zarzÄdzaÄ wierszem poleceÅ.',
    cliTrustTitle: 'ZatwierdziÄ ten wiersz poleceÅ?',
    cliTrustBody: ({ command }: { command: string }) => `Happier nie zainstalowaÅ wiersza poleceÅ w ${command}. Zatwierdzenie pozwoli mu odczytywaÄ i zapisywaÄ sesje tego konta. ZatwierdÅº tylko ten, ktÃ³ry sam tam umieÅciÅeÅ.`,
    cliTrustBodyUnknownCommand: 'Happier nie zainstalowaÅ tego wiersza poleceÅ. Zatwierdzenie pozwoli mu odczytywaÄ i zapisywaÄ sesje tego konta. ZatwierdÅº tylko ten, ktÃ³ry sam tam umieÅciÅeÅ.',
    cliTrustApprove: 'ZatwierdÅº',
  },

  setupOnboarding: {
          screenTitle: 'Skonfiguruj ten komputer',
          webDesktopOnlyTitle: 'Wymagana aplikacja desktopowa',
          webDesktopOnlyBody: 'OtwÃ³rz aplikacjÄ desktopowÄ, aby skonfigurowaÄ ten komputer. Aplikacja webowa moÅ¼e pokazywaÄ status, ale nie moÅ¼e zainstalowaÄ ani skonfigurowaÄ usÅugi w tle.',
          preAuthTitle: 'Wybierz Relay przed zalogowaniem',
          preAuthBody: 'Wybierz Relay, ktÃ³rego chcesz uÅ¼ywaÄ na tym komputerze, zanim utworzysz, odtworzysz lub zalogujesz konto.',
          preAuthContinueHint: 'Po kontynuowaniu Happier cofnie CiÄ do logowania na wybranym Relay, a potem wrÃ³ci tutaj, aby dokoÅczyÄ konfiguracjÄ.',
    currentRelayTitle: 'Wybrany Relay',
    currentRelayDescription: ({ relayUrl }: { relayUrl: string }) => `Wybrany Relay: ${relayUrl}`,
    savedRelaysTitle: 'Zapisane Relay',
    customRelayUrlLabel: 'URL Relay',
    relayNameLabel: 'Nazwa Relay',
    addAndUseRelay: 'Dodaj Relay',
    changeRelayAction: 'UÅ¼yj innego adresu URL Relay',
          continueToAuth: 'Kontynuuj z wybranym Relay',
          continueWithLocalRelayAction: 'Kontynuuj z tym lokalnym Relay',
    postAuthTitle: 'DokoÅcz konfiguracjÄ tego komputera',
    postAuthBody: 'JesteÅ zalogowany. Kontynuuj lokalny proces konfiguracji, aby ten komputer byÅ gotowy dla wybranego Relay.',
    controlPanelTitle: 'Podsumowanie gotowoÅci',
    activeRelaySummaryTitle: 'Aktywny Relay',
    resumeIntentTitle: 'Kontynuuj konfiguracjÄ na tym komputerze',
          resumeIntentBody: 'Zaloguj siÄ lub utwÃ³rz konto, aby kontynuowaÄ konfiguracjÄ tego komputera dla wybranego Relay.',
          openSetupAction: 'Skonfiguruj ten komputer',
      },

  review: {
    // Used by utils/requestReview.ts
    enjoyingApp: "Podoba Ci siÄ aplikacja?",
    feedbackPrompt: "ChcielibyÅmy usÅyszeÄ TwojÄ opiniÄ!",
    yesILoveIt: "Tak, uwielbiam jÄ!",
    notReally: "Nie bardzo",
  },

	  items: {
	    // Used by Item component for copy toast
	    copiedToClipboard: ({ label }: { label: string }) =>
	      `${label} skopiowano do schowka`,
	    failedToCopyToClipboard: "Nie udaÅo siÄ skopiowaÄ do schowka",
	  },

    machine: {
    offlineUnableToSpawn: "Launcher wyÅÄczony, gdy maszyna jest offline",
    offlineHelp:
      "â¢ Upewnij siÄ, Å¼e komputer jest online\nâ¢ Uruchom `happier daemon status`, aby zdiagnozowaÄ\nâ¢ Czy uÅ¼ywasz najnowszej wersji CLI? Uruchom `happier self update`",
    launchNewSessionInDirectory: "Uruchom nowÄ sesjÄ w katalogu",
    customPathPlaceholder: "Wpisz wÅasnÄ ÅcieÅ¼kÄ",
    tools: {
      title: "NarzÄdzia",
      installablesTitle: "Instalowalne",
      installablesSubtitle:
        "ZarzÄdzaj instalowalnymi narzÄdziami dla tej maszyny.",
    },
    installables: {
      screenTitle: "Instalowalne",
      aboutGroupTitle: "Informacje",
      aboutSubtitle:
        "ZarzÄdzaj narzÄdziami, ktÃ³re Happier moÅ¼e instalowaÄ i utrzymywaÄ w aktualnoÅci na tej maszynie.",
      experimentalGroupTitle: ({ title }: { title: string }) =>
        `${title} (eksperymentalne)`,
      autoInstallTitle: "Automatyczna instalacja w razie potrzeby",
      autoInstallSubtitle:
        "Instaluje w tle, gdy jest to wymagane dla wybranego backendu (bestâeffort).",
      autoUpdateTitle: "Automatyczna aktualizacja",
      autoUpdatePromptTitle: "Automatyczna aktualizacja",
      autoUpdatePromptBody:
        "Wybierz, jak Happier ma obsÅugiwaÄ aktualizacje dla tego instalowalnego elementu.",
      autoUpdateModes: {
        off: "WyÅÄczone",
        notify: "Powiadamiaj",
        auto: "Automatycznie",
      },
    },
    daemon: "Demon",
    status: "Stan",
    daemonStatus: {
      unknown: "Nieznany",
      stopped: "Zatrzymany",
      likelyAlive: "Prawdopodobnie dziaÅa",
    },
    thisComputer: {
        notSetUp: 'Ten komputer nie jest jeszcze skonfigurowany.',
        connectedAs: ({ relay, account }: { relay: string; account: string }) => `PoÅÄczono z ${relay} jako ${account}.`,
        cliTitle: 'Wiersz poleceÅ',
        cliManaged: ({ version }: { version: string }) => `Happier ${version}, zainstalowany przez tÄ aplikacjÄ`,
        cliManagedOnChannel: ({ channel, version }: { channel: string; version: string }) => `CLI ${channel} ${version}, zainstalowany przez tÄ aplikacjÄ`,
        cliChoiceManaged: 'ZarzÄdzany przez Happier',
        cliChoiceOwn: ({ path }: { path: string }) => `TwÃ³j wÅasny â ${path}`,
        cliChoiceChange: 'ZmieÅ, kto zarzÄdza wierszem poleceÅ',
        cliOldCopyTitle: 'Stary wiersz poleceÅ',
        cliOldCopyRemove: ({ path, command }: { path: string; command: string }) => `Nadal zainstalowany w ${path}. UsuÅ go poleceniem ${command}`,
        cliOldCopyPath: ({ path }: { path: string }) => `Nadal zainstalowany w ${path}.`,
        cliChannelStable: 'Stabilny',
        cliChannelPreview: 'Preview',
        cliChannelDev: 'Dev',
        cliManagedUnknownVersion: 'Zainstalowany przez tÄ aplikacjÄ',
        cliFromPath: ({ version, path }: { version: string; path: string }) => `${version} z ${path}`,
        updateCliTitle: 'Zaktualizuj wiersz poleceÅ',
        updateCliAvailable: ({ version }: { version: string }) => `DostÄpny jest Happier ${version}.`,
        updateCliKept: ({ version, command }: { version: string; command: string }) => `DostÄpny jest Happier ${version}. Zaktualizuj go poleceniem ${command}`,
        relayAccount: ({ account }: { account: string }) => `Zalogowano jako ${account}`,
        updatingCli: 'Aktualizowanie wiersza poleceÅ',
        cliNotManaged: 'Happier nie instalowaÅ tego wiersza poleceÅ, wiÄc go nie zastÄpi.',
        cliUpdateFailed: 'Aktualizacja siÄ nie zakoÅczyÅa. SprÃ³buj ponownie.',
        cliUpdateRestartNotConverged: 'Wiersz poleceÅ zostaÅ zaktualizowany, ale usÅuga w tle nadal dziaÅa w poprzedniej wersji. SprÃ³buj ponownie.',
    },
    cliPath: {
      title: "Terminal",
      footer: "Happier Desktop zmienia tylko utworzone przez siebie wpisy PATH; wpisy instalatora powÅoki pozostajÄ bez zmian.",
      cleanupTitle: "UsuÅ skÅadniki Desktop",
      cleanupSubtitle: "UsuÅ wiersz poleceÅ i usÅugi naleÅ¼Äce do Desktop, a potem zakoÅcz aplikacjÄ.",
      cleanupConfirmTitle: "UsunÄÄ skÅadniki Desktop i zakoÅczyÄ?",
      cleanupConfirmBody: "Ta operacja usuwa pliki wiersza poleceÅ, wpisy PATH i usÅugi naleÅ¼Äce do Desktop, jeÅli nie potrzebuje ich inna aplikacja Desktop. SkÅadniki wspÃ³Ådzielone lub zainstalowane przez Ciebie, historia sesji i dane konta zostanÄ zachowane. Usuwane usÅugi zostanÄ zatrzymane, co moÅ¼e przerwaÄ trwajÄce sesje i dostÄp zdalny.\n\nPo zakoÅczeniu czyszczenia Desktop zostanie zamkniÄty. NastÄpnie usuÅ aplikacjÄ przy uÅ¼yciu systemu operacyjnego; w macOS lub przenoÅnym Linuksie usuÅ pakiet lub plik aplikacji. Ponowne otwarcie Desktop moÅ¼e ponownie skonfigurowaÄ skÅadniki.",
      cleanupConfirmAction: "UsuÅ skÅadniki i zakoÅcz",
      cleanupBusy: "Usuwanie skÅadnikÃ³w Desktopâ¦",
      cleanupFailed: "Czyszczenie nie zostaÅo ukoÅczone. SprÃ³buj ponownie.",
      cleanupQuitFailed: "Czyszczenie zakoÅczone, ale Desktop nie mÃ³gÅ siÄ zamknÄÄ. Zamknij aplikacjÄ przed jej usuniÄciem.",
      addTitle: "Dodaj happier do PATH",
      addSubtitle: "UdostÄpnij polecenie happier w nowych terminalach.",
      removeTitle: "UsuÅ happier z PATH",
      removeSubtitle: "UsuÅ tylko wpisy PATH dodane przez Happier Desktop.",
      added: "Dodano. OtwÃ³rz nowy terminal, aby uÅ¼ywaÄ happier.",
      alreadyPresent: "happier jest juÅ¼ w Twoim PATH.",
      existingCommand: ({ path }: { path: string }) => `Inny happier w ${path} juÅ¼ odpowiada w Twoim terminalu, wiÄc nic nie dodano.`,
      removed: "UsuniÄto wpisy PATH dodane przez Happier Desktop.",
      nothingToRemove: "Happier Desktop nie dodaÅ Å¼adnych wpisÃ³w PATH.",
    },
    stopDaemon: "Zatrzymaj daemon",
    stopDaemonConfirmTitle: "ZatrzymaÄ daemon?",
    stopDaemonConfirmBody:
      "Nie bÄdziesz mÃ³gÅ tworzyÄ nowych sesji na tej maszynie, dopÃ³ki nie uruchomisz ponownie daemona na komputerze. Obecne sesje pozostanÄ aktywne.",
    daemonStoppedTitle: "Daemon zatrzymany",
    stopDaemonFailed: "Nie udaÅo siÄ zatrzymaÄ daemona. MoÅ¼e nie dziaÅa.",
    renameTitle: "ZmieÅ nazwÄ maszyny",
    renameDescription:
      "Nadaj tej maszynie wÅasnÄ nazwÄ. Pozostaw puste, aby uÅ¼yÄ domyÅlnej nazwy hosta.",
      renamePlaceholder: "Wpisz nazwÄ maszyny",
      renamedSuccess: "Nazwa maszyny zostaÅa zmieniona",
      renameFailed: "Nie udaÅo siÄ zmieniÄ nazwy maszyny",
      actions: {
        removeMachine: "UsuÅ maszynÄ",
        removeMachineSubtitle:
          "Cofa uprawnienia tej maszyny i usuwa jÄ z Twojego konta.",
        removeMachineConfirmBody:
          "To cofnie dostÄp z tej maszyny (w tym klucze dostÄpu i przypisania automatyzacji). MoÅ¼esz poÅÄczyÄ jÄ ponownie, logujÄc siÄ jeszcze raz z CLI.",
        removeMachineAlreadyRemoved:
          "Ta maszyna zostaÅa juÅ¼ usuniÄta z Twojego konta.",
      },
      replacementRepair: {
        replaceWithMachine: "Oznacz jako zastÄpionÄ",
        replaceWithMachineSubtitle: ({ machine }: { machine: string }) =>
          `UÅ¼yj ${machine} jako zastÄpstwa tej maszyny.`,
        chooseReplacementSubtitle: "Wybierz maszynÄ, ktÃ³ra zastÄpuje tÄ maszynÄ.",
        pickerTitle: "Wybierz maszynÄ zastÄpczÄ",
        pickerCandidatesTitle: "KwalifikujÄce siÄ maszyny",
        confirmTitle: "OznaczyÄ maszynÄ jako zastÄpionÄ?",
        confirmBody: ({ machine }: { machine: string }) =>
          `PrzyszÅe uruchomienia i stare sesje tej maszyny bÄdÄ uÅ¼ywaÄ ${machine}.`,
        confirmAction: "ZastÄp",
        undo: "Cofnij zastÄpienie",
        undoSubtitle: ({ machine }: { machine: string }) =>
          `Ta maszyna jest obecnie zastÄpiona przez ${machine}.`,
        undoConfirmTitle: "CofnÄÄ zastÄpienie maszyny?",
        undoConfirmBody:
          "Ta maszyna znÃ³w pojawi siÄ jako cel uruchamiania, jeÅli bÄdzie dostÄpna.",
        undoAction: "Cofnij",
        error: "Nie udaÅo siÄ zaktualizowaÄ zastÄpienia maszyny.",
      },
      lastKnownPid: "Ostatni znany PID",
      lastKnownHttpPort: "Ostatni znany port HTTP",
      startedAt: "Uruchomiony o",
      cliVersion: "Wersja CLI",
    daemonStateVersion: "Wersja stanu daemon",
    activeSessions: ({ count }: { count: number }) =>
      `Aktywne sesje (${count})`,
    machineGroup: "Maszyna",
    host: "Host (nazwa)",
    machineId: "ID maszyny",
    username: "Nazwa uÅ¼ytkownika",
    homeDirectory: "Katalog domowy",
    platform: "Platforma",
    architecture: "Architektura",
    lastSeen: "Ostatnio widziana",
    never: "Nigdy",
    metadataVersion: "Wersja metadanych",
    detectedClis: "Wykryte CLI",
    detectedCliDetected: "Wykryto",
    detectedCliNotDetected: "Nie wykryto",
    detectedCliUnknown: "Nieznane",
    detectedCliNotSupported: "NieobsÅugiwane (zaktualizuj @happier-dev/cli)",
    untitledSession: "Sesja bez nazwy",
    back: "Wstecz",
    notFound: "Nie znaleziono maszyny",
    unknownMachine: "nieznana maszyna",
    unknownPath: "nieznana ÅcieÅ¼ka",
    previousSessionsTitle: "Poprzednie sesje (do 5 najnowszych)",
    tmux: {
      overrideTitle: "ZastÄp domyÅlne ustawienie konta",
      overrideEnabledSubtitle: "Ta maszyna uÅ¼ywa wÅasnego hosta terminala dla nowych sesji.",
      overrideDisabledSubtitle: "Nowe sesje dziedziczÄ host terminala z konta.",
      notDetectedSubtitle: "tmux nie zostaÅ wykryty na tej maszynie.",
      notDetectedMessage:
        "tmux nie zostaÅ wykryty na tej maszynie. Zainstaluj tmux i odÅwieÅ¼ wykrywanie.",
    },
    windows: {
      title: "Windows",
      remoteSessionConsoleTitle: "PokaÅ¼ konsolÄ dla sesji zdalnych",
      remoteSessionConsoleVisibleSubtitle:
        "Sesje zdalne otwierajÄ siÄ w widocznym oknie konsoli na tej maszynie.",
      remoteSessionConsoleHiddenSubtitle:
        "Sesje zdalne uruchamiajÄ siÄ ukryte, aby uniknÄÄ otwierania/zamykania okien.",
      remoteSessionConsoleUpdateFailed:
        "Nie udaÅo siÄ zaktualizowaÄ ustawienia konsoli sesji w Windows.",
      remoteSessionModeTitle: "Tryb sesji zdalnej",
      remoteSessionModeOverrideTitle: "Nadpisz globalny tryb sesji Windows",
      remoteSessionModeOverrideEnabledSubtitle:
        "Ta maszyna uÅ¼ywa wÅasnego trybu zdalnej sesji Windows.",
      remoteSessionModeOverrideDisabledSubtitle:
        "Ta maszyna korzysta z globalnego trybu zdalnej sesji Windows.",
      windowsTerminalUnavailableSuffix: "Windows Terminal nie zostaÅ wykryty na tej maszynie.",
    },
  },

  message: {
    provenanceFrom: ({ source }: { source: string }) => `Od ${source}`,
    provenanceSession: 'Sesja',
    sessionReferenceUnavailable: "Sesja niedostÄpna",
    sessionReferenceOpen: ({ name }: { name: string }) => `OtwÃ³rz sesjÄ ${name}`,
    switchedToMode: ({ mode }: { mode: string }) =>
      `PrzeÅÄczono na tryb ${mode}`,
    discarded: "Odrzucono",
    readAloudA11y: "Odczytaj na gÅos",
    stopReadAloudA11y: "Zatrzymaj czytanie na gÅos",
    readAloudFailed: "Nie udaÅo siÄ odczytaÄ tej wiadomoÅci na gÅos. SprawdÅº ustawienia gÅosu.",
    recoveredHistory: "Odzyskana historia",
    unknownEvent: "Nieznane zdarzenie",
    contextCompactionStarted: "Kompaktowanie kontekstu...",
    contextCompactionCompleted: "Kontekst skompaktowany",
    contextCompactionFailed: "Kompaktowanie kontekstu nie powiodÅo siÄ",
    contextCompactionCancelled: "Kompaktowanie kontekstu anulowane",
    contextCompactionPaused: "Kontekst skompaktowany; wyÅlij wiadomoÅÄ, aby kontynuowaÄ",
    usageLimitUntil: ({ time }: { time: string }) =>
      `OsiÄgniÄto limit uÅ¼ycia do ${time}`,
    connectedServiceDirectAccountSwitch: ({ provider, from, to }: { provider: string; from: string; to: string }) =>
      `Konto ${provider} przeÅÄczono z ${from} na ${to}`,
    connectedServiceGroupAccountSwitch: ({ provider, group, from, to }: { provider: string; group: string; from: string; to: string }) =>
      `GrupÄ ${group} dla ${provider} przeÅÄczono z ${from} na ${to}`,
    providerQuotaWait: ({ time }: { time: string }) =>
      `Oczekiwanie na reset limitu dostawcy o ${time}`,
    providerQuotaRecovered: "Limit dostawcy odzyskany",
    connectedServiceSwitchDeferred: "PrzeÅÄczenie konta odroczone do granicy tury",
    connectedServiceSwitchDeferredIdle: "PrzeÅÄczenie konta odroczone do chwili bezczynnoÅci sesji",
    connectedServiceSwitchDeferralCompleted: "PrzeÅÄczenie konta gotowe",
    connectedServiceSwitchDeferralCancelled: "PrzeÅÄczenie konta anulowane",
    connectedServiceSwitchDeferralSuperseded: "PrzeÅÄczenie konta zastÄpione nowszym",
    providerStateSharingDegraded: "UdostÄpnianie stanu dostawcy zastosowane czÄÅciowo",
    connectedServiceRuntimeAuthRecoveryRecovered: "Uwierzytelnianie dostawcy odzyskane",
    connectedServiceRuntimeAuthRecoveryCancelled: "Odzyskiwanie uwierzytelniania dostawcy anulowane",
        connectedServiceRuntimeAuthRecoveryStopped: "Odzyskiwanie dostawcy zatrzymane; brak automatycznych ponownych prÃ³b",
    runtimeConfigOutcomeAppliesBeforeNextMessage: "Zostanie zastosowane przed nastÄpnÄ wiadomoÅciÄ",
    runtimeConfigOutcomeQueuedUntilReady: "W kolejce do czasu gotowoÅci",
    runtimeConfigOutcomeAlreadySet: "JuÅ¼ ustawione",
    runtimeConfigOutcomeSessionMode: "Tryb sesji",
    runtimeConfigOutcomeKeyModel: "Model",
    runtimeConfigOutcomeKeyFallbackModel: "Model zapasowy",
    runtimeConfigOutcomeKeyPermissionMode: "Tryb uprawnieÅ",
    runtimeConfigOutcomeKeyReasoningEffort: "WysiÅek rozumowania",
    runtimeConfigOutcomeKeyMaxThinkingTokens: "BudÅ¼et rozumowania",
    runtimeConfigOutcomeKeyLaunchOption: "Opcja uruchomienia",
    runtimeConfigOutcomeRequiresRestart: "Wymagany restart",
    runtimeConfigOutcomeRequiresInteractiveControl: "Wymaga interakcji w terminalu",
    runtimeConfigOutcomeUnsupported: "NieobsÅugiwane",
    runtimeConfigOutcomeFailed: "Nie udaÅo siÄ zastosowaÄ",
    unknownTime: "nieznany czas",
  },

  chatFooter: {
    permissionsTerminalOnly:
      "Uprawnienia sÄ widoczne tylko w terminalu. Zresetuj lub wyÅlij wiadomoÅÄ, aby sterowaÄ z aplikacji.",
    sessionRunningLocally:
      "Ta sesja dziaÅa lokalnie na tym komputerze. MoÅ¼esz przeÅÄczyÄ na zdalny, aby sterowaÄ z aplikacji.",
    sessionRunningLocallyAndRemotely:
      "Ta sesja jest lokalnie podÅÄczona i nadal moÅ¼na niÄ sterowaÄ z aplikacji.",
    switchingToRemote: "PrzeÅÄczanie na tryb zdalnyâ¦",
    switchToRemote: "PrzeÅÄcz na zdalny",
    detachLocalTerminal: "OdÅÄcz terminal",
    directSessionTakeoverAvailable:
      "Ta bezpoÅrednia sesja jest dostÄpna na Twojej maszynie. Przejmij jÄ w Happier, aby sterowaÄ niÄ tutaj.",
    directSessionMachineOffline:
      "Ta bezpoÅrednia sesja jest obecnie niedostÄpna, poniewaÅ¼ maszyna jest offline.",
    switchingToDirectTakeover: "Przejmowanie tej bezpoÅredniej sesjiâ¦",
    switchingToPersistedTakeover: "Przejmowanie i importowanie tej sesjiâ¦",
    takeOverDirect: "Przejmij",
    takeOverPersist: "Przejmij i importuj",
    directImportPreparing: "Przygotowywanie importuâ¦",
    directImportReading: "Odczytywanie historiiâ¦",
    directImportImporting: "Importowanie historiiâ¦",
    directImportStarting: "Uruchamianie sesjiâ¦",
    directImportConverting: "KoÅczenie przejÄciaâ¦",
    directImportCancelling: "Zatrzymywanie importuâ¦",
    directImportCancelled: "Import zatrzymany. Historia jest zachowana; moÅ¼esz sprÃ³bowaÄ ponownie.",
    directImportFailed: "Import nie powiÃ³dÅ siÄ. Historia jest zachowana; moÅ¼esz sprÃ³bowaÄ ponownie.",
    directImportStatusUnavailable: "PostÄp niedostÄpny. PoÅÄcz siÄ ponownie lub sprawdÅº jeszcze raz.",
    directImportRequiresDaemonUpgrade: "Zaktualizuj Happier na tym komputerze, aby importowaÄ sesje z postÄpem i opcjÄ zatrzymania.",
    directImportStop: "Zatrzymaj import",
    directImportCount: ({ count }: { count: number }) => `Zaimportowane wiadomoÅci: ${count}`,
    directImportCountWithTotal: ({ count, total }: { count: number; total: number }) => `Zaimportowane wiadomoÅci: ${count} z ${total}`,
    directTakeoverDialogTitle: "KontynuowaÄ tÄ bezpoÅredniÄ sesjÄ w Happier?",
    directTakeoverDialogBody: "Wybierz, jak Happier ma przejÄÄ kontrolÄ. Tryb bezpoÅredni nadal korzysta z transkryptu dostawcy. Import przenosi transkrypt do Happier.",
    directTakeoverDialogDirectTitle: "Przejmij",
    directTakeoverDialogDirectBody: "Steruj tÄ sesjÄ w Happier bez importowania transkryptu do Happier.",
    directTakeoverDialogPersistTitle: "Przejmij i importuj",
    directTakeoverDialogPersistBody: "Zaimportuj transkrypt do Happier i kontynuuj z peÅnym zestawem funkcji sesji Happier.",
    directTakeoverDialogForceStopTitle: "Najpierw sprÃ³bowaÄ zatrzymaÄ proces lokalny",
    directTakeoverDialogForceStopBody: "Happier znalazÅ zaufany lokalny proces dla tej sesji. WÅÄcz to, jeÅli chcesz, aby Happier zatrzymaÅ go przed przejÄciem.",
    directTakeoverForceStopConfirmTitle: "Najpierw zatrzymaÄ proces lokalny?",
    directTakeoverForceStopConfirmBody: "Happier znalazÅ zaufany lokalny proces dla tej bezpoÅredniej sesji. ZatrzymaÄ go przed przejÄciem tutaj?",
    directTakeoverForceStopConfirmAction: "Zatrzymaj i przejmij",
  },

    codex: {
      // Codex permission dialog buttons
      permissions: {
        yesAlwaysAllowCommand: "Tak, zezwÃ³l globalnie",
        yesForSession: "Tak, i nie pytaj dla tej sesji",
        stop: "Zatrzymaj",
        stopAndExplain: "Zatrzymaj i wyjaÅnij, co zrobiÄ",
      },
    },

    claude: {
      // Claude permission dialog buttons
      permissions: {
        yesAllowAllEdits: "Tak, zezwÃ³l na wszystkie edycje podczas tej sesji",
        yesForTool: "Tak, nie pytaj ponownie dla tego narzÄdzia",
        yesForCommandPrefix:
          "Tak, nie pytaj ponownie dla tego prefiksu polecenia",
        yesForSubcommand: "Tak, nie pytaj ponownie dla tego podpolecenia",
        yesForCommandName: "Tak, zezwÃ³l na kaÅ¼de pasujÄce polecenie w tej sesji",
        stop: "Zatrzymaj",
        noTellClaude: "Nie, przekaÅ¼ opiniÄ",
      },
    },

  textSelection: {
    // Text selection screen
    selectText: "Wybierz zakres tekstu",
    title: "Wybierz tekst",
    noTextProvided: "Nie podano tekstu",
    textNotFound: "Tekst nie zostaÅ znaleziony lub wygasÅ",
    textCopied: "Tekst skopiowany do schowka",
    failedToCopy: "Nie udaÅo siÄ skopiowaÄ tekstu do schowka",
    noTextToCopy: "Brak tekstu do skopiowania",
    failedToOpen: "Nie udaÅo siÄ otworzyÄ wyboru tekstu. SprÃ³buj ponownie.",
  },

    markdown: {
      // Markdown copy functionality
      codeCopied: "Kod skopiowany",
      copyFailed: "BÅÄd kopiowania",
      mermaidRenderFailed: "Nie udaÅo siÄ wyÅwietliÄ diagramu mermaid",
      table: {
          open: "OtwÃ³rz tabelÄ",
          copyCsv: "Kopiuj jako CSV",
          copyMarkdown: "Kopiuj jako Markdown",
          csvLabel: "CSV",
          viewerTitle: "Tabela",
      },
      diffLabel: "RÃ³Å¼nice",
      codeLabel: "Kod",

      // Slash menu commands (Lane G)
      slash: {
          heading1: { label: 'NagÅÃ³wek 1', description: 'DuÅ¼y nagÅÃ³wek' },
          heading2: { label: 'NagÅÃ³wek 2', description: 'Åredni nagÅÃ³wek' },
          heading3: { label: 'NagÅÃ³wek 3', description: 'MaÅy nagÅÃ³wek' },
          bulletList: { label: 'Lista punktowana', description: 'Lista nieuporzÄdkowana' },
          orderedList: { label: 'Lista numerowana', description: 'Lista uporzÄdkowana' },
          taskList: { label: 'Lista zadaÅ', description: 'Lista z polami wyboru' },
          blockquote: { label: 'Cytat', description: 'Blok cytatu' },
          codeBlock: { label: 'Blok kodu', description: 'Blok kodu' },
          horizontalRule: { label: 'Separator', description: 'Linia pozioma' },
          groups: { headings: 'NagÅÃ³wki', lists: 'Listy', blocks: 'Bloki' },
      },

      // Link bubble (Lane H)
      linkBubble: {
          open: 'OtwÃ³rz',
          edit: 'Edytuj',
          unlink: 'UsuÅ link',
          cancel: 'Anuluj',
          save: 'Zapisz',
          inputPlaceholder: 'Wklej lub wpisz linkâ¦',
      },
    },

    // Accessibility labels for the rich markdown editor formatting toolbar.
    markdownEditorToolbar: {
      bold: "Pogrubienie",
      italic: "Kursywa",
      strikethrough: "PrzekreÅlenie",
      code: "Kod w wierszu",
      heading1: "NagÅÃ³wek 1",
      heading2: "NagÅÃ³wek 2",
      heading3: "NagÅÃ³wek 3",
      bulletList: "Lista punktowana",
      orderedList: "Lista numerowana",
      taskList: "Lista zadaÅ",
      blockquote: "Cytat",
      codeBlock: "Blok kodu",
      horizontalRule: "Separator",
      openLink: "OtwÃ³rz link",
      unlink: "UsuÅ link",
    },

    artifacts: {
    // Artifacts feature
    title: "Artefakty",
    countSingular: "1 artefakt",
    countPlural: ({ count }: { count: number }) => {
      const n = Math.abs(count);
      const n10 = n % 10;
      const n100 = n % 100;

      // Polish plural rules: 1 (singular), 2-4 (few), 5+ (many)
      if (n === 1) {
        return `${count} artefakt`;
      }
      if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) {
        return `${count} artefakty`;
      }
      return `${count} artefaktÃ³w`;
    },
    empty: "Brak artefaktÃ³w",
    emptyDescription: "UtwÃ³rz pierwszy artefakt, aby rozpoczÄÄ",
    new: "Nowy artefakt",
    edit: "Edytuj artefakt",
    delete: "UsuÅ",
    updateError: "Nie udaÅo siÄ zaktualizowaÄ artefaktu. SprÃ³buj ponownie.",
    deleteError: "Nie udaÅo siÄ usunÄÄ artefaktu. SprÃ³buj ponownie.",
    notFound: "Artefakt nie zostaÅ znaleziony",
    discardChanges: "OdrzuciÄ zmiany?",
    discardChangesDescription:
      "Masz niezapisane zmiany. Czy na pewno chcesz je odrzuciÄ?",
    deleteConfirm: "UsunÄÄ artefakt?",
    deleteConfirmDescription: "Tej operacji nie moÅ¼na cofnÄÄ",
    noContent: "Brak treÅci",
    untitled: "Bez tytuÅu",
    titleLabel: "TYTUÅ",
    titlePlaceholder: "WprowadÅº tytuÅ dla swojego artefaktu",
    bodyLabel: "TREÅÄ",
    bodyPlaceholder: "Napisz swojÄ treÅÄ tutaj...",
    emptyFieldsError: "ProszÄ wprowadziÄ tytuÅ lub treÅÄ",
    createError: "Nie udaÅo siÄ utworzyÄ artefaktu. SprÃ³buj ponownie.",
    save: "Zapisz",
    saving: "Zapisywanie...",
    loading: "Åadowanie artefaktÃ³w...",
    error: "Nie udaÅo siÄ zaÅadowaÄ artefaktu",
  },

  friends: {
    // Friends feature
    title: "Przyjaciele",
    sharedSessions: "UdostÄpnione sesje",
    noSharedSessions: "Brak udostÄpnionych sesji",
    manageFriends: "ZarzÄdzaj swoimi przyjaciÃ³Åmi i poÅÄczeniami",
    searchTitle: "ZnajdÅº przyjaciÃ³Å",
    pendingRequests: "Zaproszenia do znajomych",
    myFriends: "Moi przyjaciele",
    noFriendsYet: "Nie masz jeszcze Å¼adnych przyjaciÃ³Å",
    findFriends: "ZnajdÅº przyjaciÃ³Å",
    remove: "UsuÅ",
    pendingRequest: "OczekujÄce",
    sentOn: ({ date }: { date: string }) => `WysÅano ${date}`,
    accept: "Akceptuj",
    reject: "OdrzuÄ",
    addFriend: "Dodaj do znajomych",
    alreadyFriends: "JuÅ¼ jesteÅcie znajomymi",
    requestPending: "Zaproszenie oczekuje",
    searchInstructions: "WprowadÅº nazwÄ uÅ¼ytkownika, aby znaleÅºÄ przyjaciÃ³Å",
    searchPlaceholder: "WprowadÅº nazwÄ uÅ¼ytkownika...",
    searching: "Szukanie...",
    userNotFound: "Nie znaleziono uÅ¼ytkownika",
    noUserFound: "Nie znaleziono uÅ¼ytkownika o tej nazwie",
    checkUsername: "SprawdÅº nazwÄ uÅ¼ytkownika i sprÃ³buj ponownie",
    howToFind: "Jak znaleÅºÄ przyjaciÃ³Å",
    findInstructions:
      "Szukaj przyjaciÃ³Å po nazwie uÅ¼ytkownika. W zaleÅ¼noÅci od serwera moÅ¼esz musieÄ poÅÄczyÄ dostawcÄ lub wybraÄ nazwÄ uÅ¼ytkownika, aby korzystaÄ z PrzyjaciÃ³Å.",
    emptyTitle: "Brak aktywnoÅci przyjaciÃ³Å",
    emptyDescription: "Dodaj przyjaciÃ³Å, aby udostÄpniaÄ sesje i widzieÄ aktywnoÅÄ tutaj.",
    activity: "AktywnoÅÄ",
    requestSent: "Zaproszenie do znajomych wysÅane!",
    requestAccepted: "Zaproszenie do znajomych zaakceptowane!",
    requestRejected: "Zaproszenie do znajomych odrzucone",
    friendRemoved: "Przyjaciel usuniÄty",
    confirmRemove: "UsuÅ przyjaciela",
    confirmRemoveMessage: "Czy na pewno chcesz usunÄÄ tego przyjaciela?",
    cannotAddYourself: "Nie moÅ¼esz wysÅaÄ zaproszenia do siebie",
    bothMustHaveGithub:
      "Obaj uÅ¼ytkownicy muszÄ mieÄ poÅÄczonego wymaganego dostawcÄ, aby zostaÄ przyjaciÃ³Åmi",
    status: {
      none: "Nie poÅÄczono",
      requested: "Zaproszenie wysÅane",
      pending: "Zaproszenie oczekuje",
      friend: "Przyjaciele",
      rejected: "Odrzucone",
    },
    acceptRequest: "Zaakceptuj zaproszenie",
    removeFriend: "UsuÅ z przyjaciÃ³Å",
    removeFriendConfirm: ({ name }: { name: string }) =>
      `Czy na pewno chcesz usunÄÄ ${name} z przyjaciÃ³Å?`,
    requestSentDescription: ({ name }: { name: string }) =>
      `Twoje zaproszenie do grona przyjaciÃ³Å zostaÅo wysÅane do ${name}`,
    requestFriendship: "WyÅlij zaproszenie do znajomych",
    cancelRequest: "Anuluj zaproszenie do znajomych",
    cancelRequestConfirm: ({ name }: { name: string }) =>
      `AnulowaÄ zaproszenie do znajomych wysÅane do ${name}?`,
    denyRequest: "OdrzuÄ zaproszenie",
    nowFriendsWith: ({ name }: { name: string }) =>
      `Teraz jesteÅ w gronie znajomych z ${name}`,
    disabled: "Przyjaciele sÄ wyÅÄczeni na tym serwerze.",
    username: {
      required: "Wybierz nazwÄ uÅ¼ytkownika, aby uÅ¼ywaÄ PrzyjaciÃ³Å.",
      taken: "Ta nazwa uÅ¼ytkownika jest juÅ¼ zajÄta.",
      invalid: "Ta nazwa uÅ¼ytkownika nie jest dozwolona.",
      disabled:
        "Przyjaciele z nazwÄ uÅ¼ytkownika nie sÄ wÅÄczeni na tym serwerze.",
      preferredNotAvailable:
        "Twoja preferowana nazwa uÅ¼ytkownika jest niedostÄpna na tym serwerze. Wybierz innÄ.",
      preferredNotAvailableWithLogin: ({ login }: { login: string }) =>
        `Twoja preferowana nazwa uÅ¼ytkownika @${login} jest niedostÄpna na tym serwerze. Wybierz innÄ.`,
    },
    githubGate: {
      title: "PoÅÄcz GitHub, aby uÅ¼ywaÄ PrzyjaciÃ³Å",
      body: "Przyjaciele uÅ¼ywajÄ nazw uÅ¼ytkownikÃ³w GitHub do wyszukiwania i udostÄpniania.",
      connect: "PoÅÄcz GitHub",
      notAvailable: "Nie dziaÅa?",
      notConfigured: "GitHub OAuth nie jest skonfigurowany na tym serwerze.",
    },
    providerGate: {
      title: ({ provider }: { provider: string }) =>
        `PoÅÄcz ${provider}, aby uÅ¼ywaÄ PrzyjaciÃ³Å`,
      body: ({ provider }: { provider: string }) =>
        `Przyjaciele uÅ¼ywajÄ nazw uÅ¼ytkownikÃ³w ${provider} do wyszukiwania i udostÄpniania.`,
      connect: ({ provider }: { provider: string }) => `PoÅÄcz ${provider}`,
      notAvailable: "Nie dziaÅa?",
      notConfigured: ({ provider }: { provider: string }) =>
        `${provider} OAuth nie jest skonfigurowany na tym serwerze.`,
    },
  },

  usage: {
    // Usage panel strings
    today: "Dzisiaj",
    last7Days: "Ostatnie 7 dni",
    last30Days: "Ostatnie 30 dni",
    totalTokens: "ÅÄcznie tokenÃ³w",
    totalCost: "CaÅkowity koszt",
    tokens: "Tokeny",
    cost: "Koszt",
    usageOverTime: "UÅ¼ycie w czasie",
    byModel: "WedÅug modelu",
    noData: "Brak danych o uÅ¼yciu",
    errors: {
      notAuthenticated: "Zaloguj siÄ, aby zobaczyÄ uÅ¼ycie.",
      failedToLoad: "Nie udaÅo siÄ wczytaÄ uÅ¼ycia.",
    },
  },

  feed: {
    // Feed notifications for friend requests and acceptances
    friendRequestFrom: ({ name }: { name: string }) =>
      `${name} wysÅaÅ Ci zaproszenie do znajomych`,
    friendRequestGeneric: "Nowe zaproszenie do znajomych",
    friendAccepted: ({ name }: { name: string }) =>
      `JesteÅ teraz znajomym z ${name}`,
    friendAcceptedGeneric: "Zaproszenie do znajomych zaakceptowane",
  },

  secrets: {
    addTitle: "Nowy sekret",
    savedTitle: "Zapisane sekrety",
    badgeReady: "Sekret",
    badgeRequired: "Wymagany sekret",
    missingForProfile: ({ env }: { env: string | null }) =>
      `Brak sekretu (${env ?? "sekret"}). Skonfiguruj go na maszynie lub wybierz/wpisz sekret.`,
    defaultForProfileTitle: "DomyÅlny sekret",
    defineDefaultForProfileTitle: "Ustaw domyÅlny sekret dla tego profilu",
    addSubtitle: "Dodaj zapisany sekret",
    noneTitle: "Brak",
    noneSubtitle: "UÅ¼yj Årodowiska maszyny lub wpisz sekret dla tej sesji",
    emptyTitle: "Brak zapisanych sekretÃ³w",
    emptySubtitle:
      "Dodaj jeden, aby uÅ¼ywaÄ profili z sekretem bez ustawiania zmiennych Årodowiskowych na maszynie.",
    savedHiddenSubtitle: "Zapisany (wartoÅÄ ukryta)",
    defaultLabel: "DomyÅlny",
    fields: {
      name: "Nazwa",
      value: "WartoÅÄ",
    },
    placeholders: {
      nameExample: "np. Work OpenAI",
      valueExample: "sk-...",
    },
    validation: {
      nameRequired: "Nazwa jest wymagana.",
      valueRequired: "WartoÅÄ jest wymagana.",
    },
    actions: {
      replace: "ZastÄp",
      replaceValue: "ZastÄp wartoÅÄ",
      setDefault: "Ustaw jako domyÅlny",
      unsetDefault: "UsuÅ domyÅlny",
    },
    prompts: {
      renameTitle: "ZmieÅ nazwÄ sekretu",
      renameDescription: "Zaktualizuj przyjaznÄ nazwÄ dla tego sekretu.",
      replaceValueTitle: "ZastÄp wartoÅÄ sekretu",
      replaceValueDescription:
        "Wklej nowÄ wartoÅÄ sekretu. Ta wartoÅÄ nie bÄdzie ponownie wyÅwietlana po zapisaniu.",
      deleteTitle: "UsuÅ sekret",
      deleteConfirm: ({ name }: { name: string }) =>
        `UsunÄÄ â${name}â? Tej czynnoÅci nie moÅ¼na cofnÄÄ.`,
    },
  },

  profiles: {
    // Profile management feature
    title: "Profile",
    subtitle: "ZarzÄdzaj profilami zmiennych Årodowiskowych dla sesji",
    sessionUses: ({ profile }: { profile: string }) =>
      `Ta sesja uÅ¼ywa: ${profile}`,
    profilesFixedPerSession:
      "Profile sÄ staÅe dla sesji. Aby uÅ¼yÄ innego profilu, rozpocznij nowÄ sesjÄ.",
    noProfile: "Brak Profilu",
    noProfileDescription: "UÅ¼yj domyÅlnych ustawieÅ Årodowiska",
    defaultModel: "DomyÅlny Model",
    addProfile: "Dodaj Profil",
    profileName: "Nazwa Profilu",
    enterName: "WprowadÅº nazwÄ profilu",
    baseURL: "Adres URL",
    authToken: "Token Autentykacji",
    enterToken: "WprowadÅº token autentykacji",
    model: "Model AI",
    tmuxSession: "Sesja Tmux",
    enterTmuxSession: "WprowadÅº nazwÄ sesji tmux",
    tmuxTempDir: "Katalog tymczasowy Tmux",
    enterTmuxTempDir: "WprowadÅº ÅcieÅ¼kÄ do katalogu tymczasowego",
    tmuxUpdateEnvironment: "Aktualizuj Årodowisko automatycznie",
    nameRequired: "Nazwa profilu jest wymagana",
    invalidProfile: 'Przed zapisaniem sprawdÅº nazwÄ profilu, zmienne Årodowiskowe i ustawienia domyÅlne.',
    deleteConfirm: ({ name }: { name: string }) =>
      `Czy na pewno chcesz usunÄÄ profil "${name}"?`,
    editProfile: "Edytuj Profil",
    addProfileTitle: "Dodaj Nowy Profil",
    builtIn: "Wbudowane",
    custom: "Niestandardowe",
    builtInSaveAsHint:
      "Zapisanie wbudowanego profilu tworzy nowy profil niestandardowy.",
    builtInNames: {
      anthropic: "Anthropic (DomyÅlny)",
      deepseek: "DeepSeek (Reasoner)",
      zai: "Z.AI (GLM-4.6)",
      minimax: "MiniMax (M3.1 Flash)",
      minimaxCn: "MiniMax (M3.1 Flash, CN)",
      codex: "Codex (DomyÅlny)",
      openai: "OpenAI (GPT-5)",
      azureOpenai: "Azure OpenAI",
      gemini: "Gemini (DomyÅlny)",
      geminiApiKey: "Gemini (klucz API)",
      geminiVertex: "Gemini (Vertex AI)",
    },
    groups: {
      favorites: "Ulubione",
      custom: "Twoje profile",
      builtIn: "Profile wbudowane",
    },
    actions: {
      viewEnvironmentVariables: "Zmienne Årodowiskowe",
      addToFavorites: "Dodaj do ulubionych",
      removeFromFavorites: "UsuÅ z ulubionych",
      editProfile: "Edytuj profil",
      duplicateProfile: "Duplikuj profil",
      deleteProfile: "UsuÅ profil",
    },
    copySuffix: "(Kopia)",
    duplicateName: "Profil o tej nazwie juÅ¼ istnieje",
    setupInstructions: {
      title: "Instrukcje konfiguracji",
      viewCloudGuide: "Zobacz oficjalny przewodnik konfiguracji",
    },
    machineLogin: {
      title: "Wymagane logowanie na maszynie",
      subtitle:
        "Ten profil korzysta z pamiÄci podrÄcznej logowania CLI na wybranej maszynie.",
      status: {
        loggedIn: "Zalogowano",
        notLoggedIn: "Nie zalogowano",
      },
      claudeCode: {
        title: "Claude Code",
        instructions:
          "Uruchom `claude`, a nastÄpnie wpisz `/login`, aby siÄ zalogowaÄ.",
        warning:
          "Uwaga: ustawienie `ANTHROPIC_AUTH_TOKEN` zastÄpuje logowanie CLI.",
      },
      codex: {
        title: "Codex",
        instructions: "Uruchom `codex login`, aby siÄ zalogowaÄ.",
      },
      geminiCli: {
        title: "Gemini CLI",
        instructions: "Uruchom `gemini auth`, aby siÄ zalogowaÄ.",
      },
    },
    requirements: {
      secretRequired: "Sekret",
      configured: "Skonfigurowano na maszynie",
      notConfigured: "Nie skonfigurowano",
      checking: "Sprawdzanieâ¦",
      missingConfigForProfile: ({ env }: { env: string }) =>
        `Ten profil wymaga skonfigurowania ${env} na maszynie.`,
      modalTitle: "Wymagany sekret",
      modalBody:
        "Ten profil wymaga sekretu.\n\nDostÄpne opcje:\nâ¢ UÅ¼yj Årodowiska maszyny (zalecane)\nâ¢ UÅ¼yj zapisanego sekretu z ustawieÅ aplikacji\nâ¢ Wpisz sekret tylko dla tej sesji",
      sectionTitle: "Wymagania",
      sectionSubtitle:
        "Te pola sÅuÅ¼Ä do wstÄpnej weryfikacji i aby uniknÄÄ niespodziewanych bÅÄdÃ³w.",
      secretEnvVarPromptDescription:
        "Wpisz nazwÄ wymaganej tajnej zmiennej Årodowiskowej (np. OPENAI_API_KEY).",
      modalHelpWithEnv: ({ env }: { env: string }) =>
        `Ten profil wymaga ${env}. Wybierz jednÄ z opcji poniÅ¼ej.`,
      modalHelpGeneric:
        "Ten profil wymaga sekretu. Wybierz jednÄ z opcji poniÅ¼ej.",
      chooseOptionTitle: "Wybierz opcjÄ",
      machineEnvStatus: {
        theMachine: "maszynie",
        checkFor: ({ env }: { env: string }) => `SprawdÅº ${env}`,
        checking: ({ env }: { env: string }) => `Sprawdzanie ${env}â¦`,
        found: ({ env, machine }: { env: string; machine: string }) =>
          `${env} znaleziono na ${machine}`,
        notFound: ({ env, machine }: { env: string; machine: string }) =>
          `${env} nie znaleziono na ${machine}`,
      },
      machineEnvSubtitle: {
        checking: "Sprawdzanie Årodowiska daemonaâ¦",
        found: "Znaleziono w Årodowisku daemona na maszynie.",
        notFound:
          "Ustaw w Årodowisku daemona na maszynie i uruchom ponownie daemona.",
      },
      options: {
        none: {
          title: "Brak",
          subtitle: "Nie wymaga sekretu ani logowania CLI.",
        },
        machineLogin: {
          subtitle: "Wymaga zalogowania przez CLI na maszynie docelowej.",
          longSubtitle:
            "Wymaga zalogowania w CLI dla wybranego backendu AI na maszynie docelowej.",
        },
        useMachineEnvironment: {
          title: "UÅ¼yj Årodowiska maszyny",
          subtitleWithEnv: ({ env }: { env: string }) =>
            `UÅ¼yj ${env} ze Årodowiska daemona.`,
          subtitleGeneric: "UÅ¼yj sekretu ze Årodowiska daemona.",
        },
        useSavedSecret: {
          title: "UÅ¼yj zapisanego sekretu",
          subtitle: "Wybierz (lub dodaj) zapisany sekret w aplikacji.",
        },
        enterOnce: {
          title: "Wpisz sekret",
          subtitle: "Wklej sekret tylko dla tej sesji (nie zostanie zapisany).",
        },
      },
      secretEnvVar: {
        title: "Zmienna Årodowiskowa sekretu",
        subtitle:
          "Wpisz nazwÄ zmiennej Årodowiskowej, ktÃ³rej ten dostawca oczekuje dla sekretu (np. OPENAI_API_KEY).",
        label: "Nazwa zmiennej Årodowiskowej",
      },
      sections: {
        machineEnvironment: "Årodowisko maszyny",
        useOnceTitle: "UÅ¼yj raz",
        useOnceLabel: "WprowadÅº sekret",
        useOnceFooter:
          "Wklej sekret tylko dla tej sesji. Nie zostanie zapisany.",
      },
      actions: {
        useMachineEnvironment: {
          subtitle: "Rozpocznij z kluczem juÅ¼ obecnym na maszynie.",
        },
        useOnceButton: "UÅ¼yj raz (tylko sesja)",
      },
    },
    defaultPermissionMode: {
      title: "DomyÅlny tryb uprawnieÅ",
      descriptions: {
        default: "Pytaj o uprawnienia",
        acceptEdits: "Automatycznie zatwierdzaj edycje",
        plan: "Zaplanuj przed wykonaniem",
        bypassPermissions: "PomiÅ wszystkie uprawnienia",
      },
    },
    defaultBackend: {
        title: 'DomyÅlny backend AI',
        footer: 'Rozpoczyna nowe sesje na tym backendzie, gdy profil jest wybrany i nie wybrano innego backendu.',
        noneTitle: 'Brak domyÅlnego',
        noneSubtitle: 'Happier wybiera backend w zwykÅy sposÃ³b.',
        selectedSubtitle: 'UÅ¼ywane przy rozpoczynaniu sesji z tym profilem.',
    },
    defaultPermissions: {
      title: "DomyÅlne uprawnienia",
      footer:
        "Nadpisuje domyÅlne uprawnienia na poziomie konta dla nowych sesji, gdy ten profil jest wybrany.",
      accountDefaultSubtitle: ({ label }: { label: string }) =>
        `DomyÅlne dla konta: ${label}`,
      useAccountDefault: "UÅ¼yj domyÅlnego konta",
      currently: ({ label }: { label: string }) => `Aktualnie: ${label}`,
    },
    defaultStorage: {
      title: 'DomyÅlny typ sesji',
      footer: 'Nadpisuje domyÅlny dla konta typ sesji Happier/bezpoÅredniej dla nowych sesji, gdy wybrany jest ten profil.',
      accountDefaultSubtitle: ({ label }: { label: string }) => `DomyÅlne konto: ${label}`,
      useAccountDefault: 'UÅ¼yj domyÅlnego konta',
      currently: ({ label }: { label: string }) => `Aktualnie: ${label}`,
    },
    aiBackend: {
      title: "Backend AI",
      selectAtLeastOneError: "Wybierz co najmniej jeden backend AI.",
      claudeSubtitle: "CLI Claude",
      codexSubtitle: "CLI Codex",
      opencodeSubtitle: "CLI OpenCode",
      geminiSubtitleExperimental: "CLI Gemini (eksperymentalne)",
      auggieSubtitle: "Auggie CLI",
      qwenSubtitleExperimental: "Qwen Code CLI (eksperymentalne)",
      kimiSubtitleExperimental: "Kimi Code CLI (eksperymentalne)",
      kiloSubtitleExperimental: "Kilo CLI (eksperymentalne)",
      kiroSubtitleExperimental: "Kiro CLI (eksperymentalne)",
      devinSubtitleExperimental: "Devin CLI (eksperymentalne)",
      agySubtitleExperimental: "Antigravity CLI (eksperymentalne)",
      fxSubtitleExperimental: "FX CLI (eksperymentalne)",
      droidSubtitleExperimental: "Factory Droid CLI (eksperymentalne)",
      codebuddySubtitleExperimental: "CodeBuddy Code CLI (eksperymentalne)",
      customAcpSubtitleExperimental: "Niestandardowy ACP CLI (eksperymentalne)",
      grokSubtitleExperimental: "Grok Build CLI (eksperymentalne)",
      piSubtitleExperimental: "Pi CLI (eksperymentalne)",
      copilotSubtitleExperimental: "GitHub Copilot CLI (eksperymentalne)",
      cursorSubtitleExperimental: "Cursor Agent CLI (eksperymentalne)",
    },
    tmux: {
      title: "Tmux",
      spawnSessionsTitle: "Uruchamiaj sesje w Tmux",
      spawnSessionsEnabledSubtitle:
        "Sesje uruchamiajÄ siÄ w nowych oknach tmux.",
      spawnSessionsDisabledSubtitle:
        "Sesje uruchamiajÄ siÄ w zwykÅej powÅoce (bez integracji z tmux)",
      isolatedServerTitle: "Izolowany serwer tmux",
      isolatedServerEnabledSubtitle:
        "Uruchamiaj sesje w izolowanym serwerze tmux (zalecane).",
      isolatedServerDisabledSubtitle:
        "Uruchamiaj sesje w domyÅlnym serwerze tmux.",
      sessionNamePlaceholder: "Puste = bieÅ¼Äca/najnowsza sesja",
      tempDirPlaceholder: "Pozostaw puste, aby wygenerowaÄ automatycznie",
    },
    previewMachine: {
      title: "PodglÄd maszyny",
      itemTitle: "Maszyna podglÄdu dla zmiennych Årodowiskowych",
      selectMachine: "Wybierz maszynÄ",
      resolveSubtitle:
        "SÅuÅ¼y tylko do podglÄdu rozwiÄzanych wartoÅci poniÅ¼ej (nie zmienia tego, co zostanie zapisane).",
      selectSubtitle:
        "Wybierz maszynÄ, aby podejrzeÄ rozwiÄzane wartoÅci poniÅ¼ej.",
    },
    environmentVariables: {
      title: "Zmienne Årodowiskowe",
      addVariable: "Dodaj zmiennÄ",
      namePlaceholder: "Nazwa zmiennej (np. MY_CUSTOM_VAR)",
      valuePlaceholder: "WartoÅÄ (np. my-value lub ${MY_VAR})",
      validation: {
        nameRequired: "WprowadÅº nazwÄ zmiennej.",
        invalidNameFormat:
          "Nazwy zmiennych muszÄ zawieraÄ wielkie litery, cyfry i podkreÅlenia oraz nie mogÄ zaczynaÄ siÄ od cyfry.",
        duplicateName: "Taka zmienna juÅ¼ istnieje.",
      },
      card: {
        valueLabel: "WartoÅÄ:",
        fallbackValueLabel: "WartoÅÄ fallback:",
        valueInputPlaceholder: "WartoÅÄ",
        defaultValueInputPlaceholder: "WartoÅÄ domyÅlna",
        fallbackDisabledForVault:
          "Fallback jest wyÅÄczony podczas uÅ¼ywania sejfu sekretÃ³w.",
        secretNotRetrieved:
          "WartoÅÄ sekretna - nie jest pobierana ze wzglÄdÃ³w bezpieczeÅstwa",
        secretToggleLabel: "Ukryj wartoÅÄ w UI",
        secretToggleSubtitle:
          "Ukrywa wartoÅÄ w UI i nie pobiera jej z maszyny na potrzeby podglÄdu.",
        secretToggleEnforcedByDaemon: "Wymuszone przez daemon",
        secretToggleEnforcedByVault: "Wymuszone przez sejf sekretÃ³w",
        secretToggleResetToAuto: "PrzywrÃ³Ä automatyczne",
        requirementRequiredLabel: "Wymagane",
        requirementRequiredSubtitle:
          "Blokuje tworzenie sesji, jeÅli zmienna jest brakujÄca.",
        requirementUseVaultLabel: "UÅ¼yj sejfu sekretÃ³w",
        requirementUseVaultSubtitle:
          "UÅ¼yj zapisanego sekretu (bez wartoÅci fallback).",
        defaultSecretLabel: "DomyÅlny sekret",
        overridingDefault: ({ expectedValue }: { expectedValue: string }) =>
          `Nadpisywanie udokumentowanej wartoÅci domyÅlnej: ${expectedValue}`,
        useMachineEnvToggle: "UÅ¼yj wartoÅci ze Årodowiska maszyny",
        resolvedOnSessionStart:
          "RozwiÄzywane podczas uruchamiania sesji na wybranej maszynie.",
        sourceVariableLabel: "Zmienna ÅºrÃ³dÅowa",
        sourceVariablePlaceholder: "Nazwa zmiennej ÅºrÃ³dÅowej (np. Z_AI_MODEL)",
        checkingMachine: ({ machine }: { machine: string }) =>
          `Sprawdzanie ${machine}...`,
        emptyOnMachine: ({ machine }: { machine: string }) =>
          `Pusto na ${machine}`,
        emptyOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `Pusto na ${machine} (uÅ¼ywam fallback)`,
        notFoundOnMachine: ({ machine }: { machine: string }) =>
          `Nie znaleziono na ${machine}`,
        notFoundOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `Nie znaleziono na ${machine} (uÅ¼ywam fallback)`,
        valueFoundOnMachine: ({ machine }: { machine: string }) =>
          `Znaleziono wartoÅÄ na ${machine}`,
        differsFromDocumented: ({ expectedValue }: { expectedValue: string }) =>
          `RÃ³Å¼ni siÄ od udokumentowanej wartoÅci: ${expectedValue}`,
      },
      preview: {
        secretValueHidden: ({ value }: { value: string }) =>
          `${value} - ukryte ze wzglÄdÃ³w bezpieczeÅstwa`,
        hiddenValue: "***ukryte***",
        emptyValue: "(puste)",
        sessionWillReceive: ({
          name,
          value,
        }: {
          name: string;
          value: string;
        }) => `Sesja otrzyma: ${name} = ${value}`,
      },
      previewModal: {
        titleWithProfile: ({ profileName }: { profileName: string }) =>
          `Zmienne Årodowiskowe Â· ${profileName}`,
        descriptionPrefix:
          "Te zmienne Årodowiskowe sÄ wysyÅane podczas uruchamiania sesji. WartoÅci sÄ rozwiÄzywane przez daemon na",
        descriptionFallbackMachine: "wybranej maszynie",
        descriptionSuffix: ".",
        emptyMessage:
          "Dla tego profilu nie ustawiono zmiennych Årodowiskowych.",
        checkingSuffix: "(sprawdzanieâ¦)",
        detail: {
          fixed: "StaÅa",
          machine: "Maszyna",
          checking: "Sprawdzanie",
          fallback: "WartoÅÄ zapasowa",
          missing: "Brak",
        },
      },
    },
    delete: {
      title: "UsuÅ Profil",
      message: ({ name }: { name: string }) =>
        `Czy na pewno chcesz usunÄÄ "${name}"? Tej czynnoÅci nie moÅ¼na cofnÄÄ.`,
      confirm: "UsuÅ",
      cancel: "Anuluj",
    },
  },
} as const;

export type TranslationsPl = typeof pl;
