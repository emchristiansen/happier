import type { TranslationStructure } from "../_types";

const mcpServersUxTranslationExtension = {
  mcpServersConfiguredEmptySubtitle:
    "Crie um servidor, importe JSON do host ou instale uma predefiniÃ§Ã£o recomendada.",
  mcpServersHeroSubtitle: ({
    configuredCount,
  }: {
    configuredCount: number;
  }) => `${configuredCount} configurado${configuredCount === 1 ? "" : "s"} no Happier`,
  mcpServersHeroSubtitleEmpty:
    "Crie servidores uma vez, visualize onde se aplicam e importe o que outras ferramentas jÃ¡ usam.",
  mcpServersSegmentConfigured: "Configurados",
  mcpServersSegmentConfiguredSubtitle: "Seu catÃ¡logo do Happier",
  mcpServersSegmentDetected: "Detectados",
  mcpServersSegmentDetectedSubtitle:
    "Encontrados nos arquivos de configuraÃ§Ã£o dos provedores",
  mcpServersSegmentPreview: "PrÃ©-visualizaÃ§Ã£o",
  mcpServersSegmentPreviewSubtitle: "O que esta sessÃ£o vai receber",
  mcpServersAdvancedTitle: "AvanÃ§ado",
  mcpServersAdvancedSubtitle: "Modo estrito e comportamento de validaÃ§Ã£o",
  mcpServersDetectedDirectoryTitle: "DiretÃ³rio do projeto",
  mcpServersDetectedDirectorySubtitle:
    "Caminho de workspace opcional para configuraÃ§Ãµes no nÃ­vel do projeto",
  mcpServersDetectedDirectoryPlaceholder: "/caminho/para/projeto",
  mcpServersPreviewAgentTitle: "Back-end",
  mcpServersPreviewMachineTitle: "MÃ¡quina",
  mcpServersPreviewDeliveryTitle: "Entrega de ferramentas",
  mcpServersPreviewDirectoryTitle: "DiretÃ³rio do workspace",
  mcpServersPreviewDirectorySubtitle:
    "Escolha a pasta em que vocÃª pretende iniciar a sessÃ£o",
  mcpServersPreviewDirectoryPlaceholder: "/caminho/para/workspace",
  mcpServersPreviewRefreshTitle: "Atualizar prÃ©-visualizaÃ§Ã£o",
  mcpServersPreviewRefreshSubtitle:
    "Resolver servidores MCP do Happier e nativos do provedor para este contexto",
  mcpServersPreviewEmptyTitle: "Ainda nÃ£o hÃ¡ prÃ©-visualizaÃ§Ã£o",
  mcpServersPreviewEmptySubtitle:
    "Escolha um backend, uma mÃ¡quina e um diretÃ³rio, depois atualize para inspecionar o conjunto MCP efetivo.",
  mcpServersPreviewDirectoryRequired:
    "Escolha um diretÃ³rio para prÃ©-visualizar esta sessÃ£o.",
  mcpServersBuiltInDescription:
    "Sempre disponÃ­vel nas sessÃµes do Happier.",
  mcpServersSourceHappier: "Happier",
  mcpServersSourceBuiltIn: "Integrado",
  mcpServersSourceDetected: "Detectado",
  mcpServersQuickInstallTitle: "InstalaÃ§Ã£o rÃ¡pida",
  mcpServersQuickInstallSubtitle:
    "Instale servidores MCP comuns para desenvolvimento em uma etapa.",
  mcpServersQuickInstallAction: "Instalar",
  mcpServersQuickInstallEmptyTitle: "Escolha uma predefiniÃ§Ã£o",
  mcpServersQuickInstallEmptySubtitle:
    "Selecione um dos servidores MCP recomendados para continuar.",
  mcpServersEditAction: "Editar",
  mcpServersDeleteAction: "Remover",
  mcpServersAddServerFlowSubtitle:
    "Configure um servidor manualmente, importe JSON do host ou comece com uma predefiniÃ§Ã£o curada.",
  mcpServersAddFlowConfigureTitle: "Configurar",
  mcpServersAddFlowConfigureSubtitle: "ConfiguraÃ§Ã£o manual",
  mcpServersAddFlowImportJsonTitle: "Importar JSON",
  mcpServersAddFlowImportJsonSubtitle: "Cole a configuraÃ§Ã£o do host",
  mcpServersAddFlowQuickInstallTitle: "InstalaÃ§Ã£o rÃ¡pida",
  mcpServersAddFlowQuickInstallSubtitle: "PredefiniÃ§Ãµes curadas",
  mcpServersFieldCommandLine: "Linha de comando",
  mcpServersFieldCommandLinePlaceholder:
    "npx -y @modelcontextprotocol/server-playwright",
  mcpServersTransportLocalTitle: "Comando local",
  mcpServersTransportLocalSubtitle: "Executa na mÃ¡quina selecionada",
  mcpServersTransportHttpTitle: "HTTP remoto",
  mcpServersTransportHttpSubtitle: "Faz a ponte a partir de um endpoint HTTP",
  mcpServersTransportSseTitle: "SSE remoto",
  mcpServersTransportSseSubtitle:
    "Faz a ponte a partir de eventos enviados pelo servidor",
  mcpServersAdvancedCommandEditorTitle: "Editor avanÃ§ado de comando",
  mcpServersAdvancedCommandEditorSubtitle:
    "Separe manualmente o comando e os argumentos",
  mcpServersCancelSubtitle: "Sair sem salvar este rascunho",
  mcpServersImportJsonTitle: "Colar JSON do host MCP",
  mcpServersImportJsonSubtitle:
    "Oferecemos suporte a formatos comuns usados em READMEs e hosts desktop.",
  mcpServersImportJsonPlaceholder:
    '{"mcpServers":{"playwright":{"command":"npx","args":["-y","@playwright/mcp@latest"]}}}',
  mcpServersImportJsonErrorTitle: "Erro de importaÃ§Ã£o",
  mcpServersImportJsonWarningsTitle: "Avisos de importaÃ§Ã£o",
  mcpServersImportJsonEmptyTitle: "Ainda nÃ£o hÃ¡ servidores analisados",
  mcpServersImportJsonEmptySubtitle:
    "Cole o JSON MCP do host para visualizar os servidores antes de importar.",
  mcpServersImportJsonAction: "Importar servidores",
  mcpServersImportMappingSavedSecret: "Usar segredo salvo",
  mcpServersImportMappingMachineEnv:
    "Usar variÃ¡vel de ambiente da mÃ¡quina",
  mcpServersImportSecretNamePlaceholder: "Nome do segredo salvo",
  mcpServersImportSecretValuePlaceholder: "Valor do segredo salvo",
  mcpServersImportMachineEnvPlaceholder: "NOME_DA_VARIÃVEL_DE_AMBIENTE",
  mcpServersImportMappingMissingSecretName: ({
    input,
  }: {
    input: string;
  }) => `Insira um nome de segredo salvo para ${input}.`,
  mcpServersImportMappingMissingSecretValue: ({
    input,
  }: {
    input: string;
  }) =>
    `Insira um valor de segredo salvo para ${input} ou mude para variÃ¡vel de ambiente da mÃ¡quina.`,
  mcpServersImportMappingMissingMachineEnvName: ({
    input,
  }: {
    input: string;
  }) => `Insira o nome da variÃ¡vel de ambiente da mÃ¡quina para ${input}.`,
  mcpServersAuthSavedSecret: "Segredo salvo",
  mcpServersAuthMachineEnv: "VariÃ¡vel de ambiente da mÃ¡quina",
  mcpServersAuthPlainText: "Texto simples",
  mcpServersAuthUnknown: "AutenticaÃ§Ã£o desconhecida",
  mcpServersAuthNone: "Sem autenticaÃ§Ã£o",
  mcpServersScopeAllMachines: "Todas as mÃ¡quinas",
  mcpServersScopeMachine: "MÃ¡quina",
  mcpServersScopeWorkspace: "EspaÃ§o de trabalho",
  mcpServersScopeProviderProject:
    "ConfiguraÃ§Ã£o de projeto do provedor",
  mcpServersScopeProviderUser: "ConfiguraÃ§Ã£o de usuÃ¡rio do provedor",
  mcpServersScopeBuiltIn: "Integrado",
  mcpServersStatusActive: "Ativo",
  mcpServersStatusAvailable: "DisponÃ­vel",
  mcpServersStatusUnavailable: "IndisponÃ­vel",
  mcpServersStatusDetected: ({
    provider,
  }: {
    provider: string;
  }) => `Ativado em ${provider}`,
  mcpServersStatusDisabledInProvider: ({
    provider,
  }: {
    provider: string;
  }) => `Desativado em ${provider}`,
  mcpServersEditorAppliesTo: "Aplica-se a",
  mcpServersEditorAppliesToSubtitle:
    "Escolha onde o Happier deve adicionar este servidor por padrÃ£o.",
  mcpServersAddApplyRule: "Adicionar regra de aplicaÃ§Ã£o",
  mcpServersAddApplyRuleSubtitle:
    "Escolha onde este servidor deve se aplicar por padrÃ£o.",
  mcpServersAddApplyRuleHelp:
    "Salve esta regra de aplicaÃ§Ã£o para tornÃ¡-la parte desta configuraÃ§Ã£o de servidor.",
  mcpServersAddApplyRuleSave: "Salvar regra de aplicaÃ§Ã£o",
  mcpServersDeliveryNativeTitle: "MCP nativo",
  mcpServersDeliveryNativeSubtitle:
    "Este backend recebe ferramentas do Happier como servidores MCP nativos.",
  mcpServersDeliveryShellBridgeTitle: "Bridge de shell do Happier",
  mcpServersDeliveryShellBridgeSubtitle:
    "Este backend chama as ferramentas do Happier pela ponte `happier tools`.",
  mcpServersDeliveryUnsupportedTitle: "NÃ£o suportado",
  mcpServersDeliveryUnsupportedSubtitle:
    "Este backend ainda nÃ£o recebe ferramentas do Happier.",
};

const newSessionMcpTranslationExtension = {
  mcpChipLabel: 'MCP',
  mcpChipLabelWithCount: ({ count }: { count: number }) => `MCP ${count}`,
  mcpModalTitle: 'Servidores MCP',
  mcpModalSubtitle: ({ machineName, directory }: { machineName: string; directory: string }) =>
    `Visualize os servidores MCP disponÃ­veis em ${machineName} para ${directory}.`,
  mcpManagedToggleTitle: 'Servidores MCP gerenciados',
  mcpManagedToggleSubtitle: 'Inclua servidores MCP gerenciados quando estiverem disponÃ­veis para esta sessÃ£o.',
  mcpOpenSettingsTitle: 'Abrir configuraÃ§Ãµes de MCP',
  mcpOpenSettingsSubtitle: 'Gerencie servidores configurados, vÃ­nculos e opÃ§Ãµes de importaÃ§Ã£o.',
  mcpUnavailableNoContextTitle: 'Escolha uma mÃ¡quina e um diretÃ³rio primeiro',
  mcpUnavailableNoContextSubtitle: 'A visualizaÃ§Ã£o do MCP precisa de uma mÃ¡quina de destino e de um diretÃ³rio de trabalho.',
  mcpSelectedSectionTitle: 'Selecionados',
  mcpAvailableSectionTitle: 'DisponÃ­veis',
  mcpUnavailableSectionTitle: 'IndisponÃ­veis',
  mcpDetectedSectionTitle: 'Detectados nas configuraÃ§Ãµes do provedor',
  mcpDetectedSectionTitleForAgent: ({ agentName }: { agentName: string }) => `Detectados na configuraÃ§Ã£o de ${agentName}`,
  mcpDetectedEmptyTitle: 'Nenhum servidor MCP detectado',
  mcpDetectedEmptySubtitle: 'Atualize para escanear os arquivos de configuraÃ§Ã£o do provedor nesta mÃ¡quina.',
  mcpDetectedUnsupportedTitle: 'Os servidores MCP detectados nÃ£o estÃ£o disponÃ­veis',
  mcpDetectedUnsupportedSubtitle: 'Atualize o Happier nesta mÃ¡quina para habilitar a varredura de configuraÃ§Ãµes do provedor.',
  mcpHappierSectionTitle: 'Servidores MCP do Happier',
  mcpHappierEmptyTitle: 'Nenhum servidor MCP definido no Happier',
  mcpHappierEmptySubtitle: 'Defina servidores MCP nas configuraÃ§Ãµes para usÃ¡-los nas sessÃµes.',
  mcpReasonActiveByDefault: 'IncluÃ­dos por padrÃ£o',
  mcpReasonForcedIncluded: 'ObrigatÃ³rios pela configuraÃ§Ã£o',
  mcpReasonForcedExcluded: 'ExcluÃ­dos pela configuraÃ§Ã£o',
  mcpReasonManagedDisabled: 'Os servidores MCP gerenciados estÃ£o desativados',
  mcpReasonBindingDisabled: 'Desativados pelo vÃ­nculo do servidor',
  mcpReasonAvailablePortable: 'CompatÃ­veis com esta sessÃ£o',
  mcpReasonNotPortable: 'NÃ£o compatÃ­veis com esta sessÃ£o',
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
    title: 'Densidade da lista de sessÃµes',
    subtitle: 'Escolha como as sessÃµes sÃ£o exibidas na barra lateral',
    detailed: 'Detalhada',
    detailedDescription: 'Linhas de tamanho completo com avatares e status',
    cozy: 'IntermediÃ¡rio',
    cozyDescription: 'Linhas menores com avatares',
    narrow: 'Estreita',
    narrowDescription: 'Linhas estreitas com microavatares',
  },
} as const;

const ptAcpCatalogSettingsExtension = {
    acpCatalog: 'Backends ACP',
    acpCatalogSubtitle: 'Gerencie backends ACP integrados e personalizados',
    acpCatalogBuiltIn: 'ACP integrado',
    acpCatalogBuiltInFooter:
        'Os agentes ACP genÃ©ricos integrados sÃ£o definidos no catÃ¡logo compartilhado e executados pelo ambiente de execuÃ§Ã£o ACP compartilhado.',
    acpCatalogBackends: 'Backends personalizados',
    acpCatalogBackendsFooter:
        'Cada backend personalizado Ã© uma definiÃ§Ã£o CLI compatÃ­vel com ACP que pode ser selecionada, com seu prÃ³prio lanÃ§ador, padrÃµes e configuraÃ§Ãµes de autenticaÃ§Ã£o.',
    acpCatalogBackendsEmptyTitle: 'Nenhum backend ACP personalizado',
    acpCatalogBackendsEmptySubtitle: 'Adicione um backend para criar uma opÃ§Ã£o selecionÃ¡vel de backend ACP personalizado.',
    acpCatalogAddBackend: 'Adicionar backend ACP',
    acpCatalogAddBackendSubtitle: 'Criar uma opÃ§Ã£o de backend ACP personalizado',
    acpCatalogBackendEditorTitle: 'Backend ACP',
    acpCatalogBasics: 'BÃ¡sico',
    acpCatalogLauncher: 'LanÃ§ador',
    acpCatalogEnv: 'Ambiente',
    acpCatalogAddEnv: 'Adicionar variÃ¡vel de ambiente',
    acpCatalogAddEnvSubtitle: 'Armazene valores literais ou vincule Segredos salvos',
    acpCatalogEnvEmptyTitle: 'Sem variÃ¡veis de ambiente',
    acpCatalogEnvEmptySubtitle: 'Adicione variÃ¡veis de inicializaÃ§Ã£o para este backend.',
    acpCatalogAuth: 'AutenticaÃ§Ã£o',
    acpCatalogAuthSupport: 'Suporte de autenticaÃ§Ã£o',
    acpCatalogAuthParser: 'Analisador de status',
    acpCatalogCapabilities: 'Capacidades',
    acpCatalogTransportProfile: 'Perfil de transporte',
    acpCatalogSupportsLoadSession: 'Suporta a retomada de sessÃµes',
    acpCatalogSupportsModes: 'Suporta modos',
    acpCatalogSupportsModels: 'Suporta modelos',
    acpCatalogSupportsConfigOptions: 'Suporta opÃ§Ãµes de configuraÃ§Ã£o',
    acpCatalogPromptImageSupport: 'Suporte a imagens em prompts',
    acpCatalogFieldId: 'ID',
    acpCatalogFieldName: 'Nome',
    acpCatalogFieldTitle: 'TÃ­tulo',
    acpCatalogFieldDescription: 'DescriÃ§Ã£o',
    acpCatalogFieldCommand: 'Comando',
    acpCatalogFieldArgs: 'Argumentos (um por linha)',
    acpCatalogMachineLoginKey: 'Chave de login da mÃ¡quina',
    acpCatalogDocsUrl: 'URL da documentaÃ§Ã£o',
    acpCatalogLoginCommand: 'Comando de login',
    acpCatalogLoginArgs: 'Argumentos de login (um por linha)',
    acpCatalogStatusCommand: 'Tokens do comando de status (um por linha)',
    acpCatalogDefaultMode: 'Modo padrÃ£o',
    acpCatalogDefaultModel: 'Modelo padrÃ£o',
    acpCatalogDeleteBackendTitle: 'Excluir backend ACP?',
    acpCatalogDeleteBackendConfirm: ({ name }: { name: string }) => `Excluir "${name}"?`,
    acpCatalogValidationFailed: 'As configuraÃ§Ãµes do catÃ¡logo ACP sÃ£o invÃ¡lidas.',
} as const;

const acpCatalogTranslationExtension = {
  settings: ptAcpCatalogSettingsExtension,
  newSession: {},
} as const;

const memoryEmbeddingsTranslationExtension = {
  status: {
    embeddingsTitle: 'Tempo de execuÃ§Ã£o de embeddings',
    embeddingsProviderTitle: 'Provedor de embeddings',
    embeddingsModelTitle: 'Modelo de embeddings',
    embeddingsDisabled: 'Os embeddings estÃ£o desativados',
    embeddingsReady: 'Os embeddings estÃ£o prontos',
    embeddingsDownloading: 'O modelo de embeddings estÃ¡ sendo baixado',
    embeddingsFallback: 'Embeddings indisponÃ­veis, usando fallback apenas de texto',
    embeddingsUnavailable: 'Embeddings indisponÃ­veis',
    embeddingsError: 'Falha ao inicializar embeddings',
    embeddingsProviderLocal: 'Modelo local',
    embeddingsProviderOpenAiCompatible: 'Endpoint compatÃ­vel com OpenAI',
  },
  embeddings: {
    groupTitle: 'Vetores',
    groupFooter:
      'Opcional: melhore o ranking de busca profunda com um modelo local ou com seu prÃ³prio endpoint compatÃ­vel com OpenAI.',
    mode: {
      title: 'Modo de embeddings',
      options: {
        disabledTitle: 'Desativado',
        disabledSubtitle: 'Usar apenas ranking de texto para busca profunda',
        balancedTitle: 'Equilibrado',
        balancedSubtitle: 'Preset local rÃ¡pido e validado',
        longContextTitle: 'Contexto longo',
        longContextSubtitle: 'Melhor para blocos de conversa maiores',
        qualityTitle: 'Qualidade',
        qualitySubtitle: 'Preset local de maior custo para avaliaÃ§Ã£o',
        customTitle: 'Personalizado',
        customSubtitle: 'Escolha seu prÃ³prio provedor e modelo',
      },
    },
    provider: {
      title: 'Provedor',
      options: {
        localTitle: 'Modelo local',
        localSubtitle: 'Gerenciado pelo Happier e baixado no primeiro uso',
        openAiCompatibleTitle: 'Endpoint compatÃ­vel com OpenAI',
        openAiCompatibleSubtitle: 'Use seu prÃ³prio servidor de embeddings e API key',
      },
    },
    notSet: 'NÃ£o definido',
    secretSet: 'Definido',
    secretNotSet: 'NÃ£o definido',
    queryPrefixTitle: 'Prefixo da consulta',
    queryPrefixPromptBody: 'Prefixo opcional adicionado Ã s consultas de busca do usuÃ¡rio antes de gerar embeddings.',
    documentPrefixTitle: 'Prefixo do documento',
    documentPrefixPromptBody: 'Prefixo opcional adicionado aos blocos de memÃ³ria indexados antes de gerar embeddings.',
    openAi: {
      baseUrlTitle: 'URL base',
      baseUrlPromptBody: 'Informe a URL base do seu endpoint de embeddings compatÃ­vel com OpenAI.',
      modelTitle: 'Modelo remoto',
      modelPromptBody: 'Informe o id do modelo de embeddings a ser solicitado ao endpoint remoto.',
      apiKeyTitle: 'Chave de API',
      apiKeyPromptBody: 'Informe a chave de API usada pelo endpoint remoto de embeddings.',
      dimensionsTitle: 'DimensÃµes',
      dimensionsPromptBody: 'SubstituiÃ§Ã£o opcional da dimensÃ£o de saÃ­da para endpoints que a suportam.',
    },
    advanced: {
      ftsWeightTitle: 'Peso da classificaÃ§Ã£o textual',
      ftsWeightPromptBody: 'Peso relativo da classificaÃ§Ã£o full-text do SQLite ao combinar resultados.',
      embeddingWeightTitle: 'Peso da classificaÃ§Ã£o por embeddings',
      embeddingWeightPromptBody: 'Peso relativo da similaridade de embeddings ao combinar resultados.',
    },
  },
} as const;

const promptLibraryUxRefinementTranslationExtension = {
  pt: {
    promptsSubtitle: 'Documentos de prompt reutilizÃ¡veis',
    skillsSubtitle: 'Pacotes de habilidades reutilizÃ¡veis',
    addPrompt: 'Adicionar novo prompt',
    addPromptSubtitle: 'Criar um novo documento de prompt',
    addSkill: 'Adicionar nova habilidade',
    addSkillSubtitle: 'Criar um novo pacote de habilidade',
    newTemplateSubtitle: 'Crie um modelo slash reutilizÃ¡vel',
    noPrompts: 'Ainda nÃ£o hÃ¡ prompts',
    noPromptsSubtitle: 'Crie um prompt para comeÃ§ar a montar modelos e adiÃ§Ãµes ao prompt do sistema.',
    noSkills: 'Ainda nÃ£o hÃ¡ habilidades',
    noSkillsSubtitle: 'Crie um pacote de habilidade para reutilizar instruÃ§Ãµes do SKILL.md.',
    imported: 'Importado',
    builtIn: 'Integrado',
    general: 'Geral',
    promptNameLabel: 'Nome do prompt',
    promptContent: 'ConteÃºdo do prompt',
    skillNameLabel: 'Nome da habilidade',
    skillContent: 'ConteÃºdo do SKILL.md',
    supportingFiles: 'Arquivos de apoio',
    supportingFilesEmptyTitle: 'Ainda nÃ£o hÃ¡ arquivos de apoio',
    supportingFilesEmptySubtitle: 'Adicione arquivos reutilizÃ¡veis para exportar junto com esta habilidade.',
    supportingFilesSaveFirstTitle: 'Salve esta habilidade primeiro',
    supportingFilesSaveFirstSubtitle: 'Crie a habilidade antes de adicionar arquivos de apoio.',
    addSupportingFile: 'Adicionar arquivo de apoio',
    addSupportingFileSubtitle: 'Criar outro arquivo dentro deste pacote de habilidade',
    editSupportingFile: 'Editar arquivo de apoio',
    newSupportingFile: 'Novo arquivo de apoio',
    supportingFilePathLabel: 'Caminho do arquivo',
    supportingFilePathPlaceholder: 'templates/review.md',
    supportingFileContent: 'ConteÃºdo do arquivo',
    supportingFileTextSubtitle: 'Arquivo de texto',
    supportingFileBinarySubtitle: 'Arquivo binÃ¡rio Â· somente exportaÃ§Ã£o',
    deleteSupportingFileTitle: 'Excluir arquivo de apoio?',
    deleteSupportingFileConfirm: 'Isso remove o arquivo do pacote de habilidade.',
    linkedAssetsCount: ({ count }: { count: number }) => `${count} exportaÃ§Ã£o${count === 1 ? '' : 'Ãµes'}`,
    manageExternalAssets: 'Gerenciar recursos externos',
    deleteLibraryItemTitle: 'Excluir item da biblioteca?',
    deleteLibraryItemBody: 'Isso remove o item da sua biblioteca e desvincula modelos ou adiÃ§Ãµes ao prompt do sistema que o utilizam.',
    folders: 'Pastas',
    foldersSubtitle: 'Organize prompts e habilidades em pastas nomeadas',
    addFolder: 'Adicionar pasta',
    addFolderSubtitle: 'Crie uma pasta reutilizÃ¡vel para itens da biblioteca',
    foldersEmptyTitle: 'Ainda nÃ£o hÃ¡ pastas',
    foldersEmptySubtitle: 'Crie uma pasta para organizar prompts e habilidades.',
    renameFolder: 'Renomear pasta',
    deleteFolderTitle: 'Excluir pasta?',
    deleteFolderBody: 'Isso removerÃ¡ a pasta dos prompts e habilidades que a utilizam.',
    folderUsageCount: ({ count }: { count: number }) => `${count} item${count === 1 ? '' : 'ns'}`,
    folderLabel: 'Pasta',
    folderPlaceholder: 'Nome da pasta',
    tagsLabel: 'Etiquetas',
    tagsPlaceholder: 'tag-um, tag-dois',
    addToStackSubtitle: 'Escolha um prompt ou habilidade para adicionar aqui',
    externalAssetsImportAction: 'Importar',
    externalAssetsLinkedTo: ({ title }: { title: string }) => `Vinculado a ${title}`,
    externalAssetsExportTarget: 'Destino',
    externalAssetsInstallMethod: 'MÃ©todo de instalaÃ§Ã£o',
    externalAssetsInstallMethodCopy: 'Copiar arquivos',
    externalAssetsInstallMethodCopySubtitle: 'Grava uma cÃ³pia independente no destino selecionado',
    externalAssetsInstallMethodSymlink: 'Link simbÃ³lico (recomendado)',
    externalAssetsInstallMethodSymlinkSubtitle: 'Vincula o destino a uma cÃ³pia gerida pelo Happier para atualizaÃ§Ãµes mais simples',
    registriesAddGitSourceSubtitle: 'Adicione um repositÃ³rio Git ou checkout local como fonte de registro',
    registriesSourceTitleLabel: 'TÃ­tulo da fonte',
    registriesSourceUrlLabel: 'URL do repositÃ³rio ou caminho local',
    registriesSearchLabel: 'Pesquisar no registro',
    registriesSearchPlaceholder: 'Pesquise habilidades (por exemplo: design)',
    registriesItemSource: 'RepositÃ³rio de origem',
    registriesItemPath: 'Caminho do registro',
    registriesItemFiles: 'Arquivos de apoio',
    registriesItemPreview: 'PrÃ©-visualizaÃ§Ã£o do SKILL.md',
    registriesItemPreviewUnavailable: 'Nenhuma prÃ©via de SKILL.md estÃ¡ disponÃ­vel para este item do registro.',
    registriesItemImportSubtitle: 'Importe este pacote de habilidade para a biblioteca do Happier',
    registriesItemInstallAction: 'Instalar na mÃ¡quina',
    registriesItemInstallConfirmTitle: 'Instalar item do registro?',
    registriesItemInstallConfirmBody: 'Isso importa a habilidade para a sua biblioteca e a instala no destino de mÃ¡quina selecionado.',
    templateTargetPromptLabel: 'Prompt de destino',
    templateTargetPromptPlaceholder: 'Selecione um prompt',
    editSelectedPrompt: 'Editar prompt selecionado',
    editSelectedPromptDisabled: 'Selecione um prompt primeiro',
    templateNameLabel: 'Nome do modelo',
    templateTokenLabel: 'Comando slash',
    templatesEmptyTitle: 'Ainda nÃ£o hÃ¡ modelos',
    templatesEmptySubtitle: 'Crie um modelo slash para inserir prompts rapidamente.',
    librarySearchPlaceholder: 'Pesquisar na biblioteca',
  },
} as const;

const sessionHandoffTranslationExtensions = {
  pt: {
    transferSessionData: {
      title: "Transferir dados da sessÃ£o",
      subtitle: "Copia o histÃ³rico de conversa desta sessÃ£o para a outra mÃ¡quina. Desative se jÃ¡ estiver lÃ¡.",
      checking: "Verificando o suporte nas duas mÃ¡quinasâ¦",
      agentRequiresTransfer: "Este Agente requer a transferÃªncia dos dados da sessÃ£o entre mÃ¡quinas.",
      updateRequired: "Atualize o Happier nas duas mÃ¡quinas para desativar esta opÃ§Ã£o.",
      sessionMissing: "O histÃ³rico desta sessÃ£o nÃ£o estÃ¡ na mÃ¡quina de destino. Ative âTransferir dados da sessÃ£oâ e tente novamente.",
      workspaceRequiresTransfer: "Ative âTransferir dados da sessÃ£oâ para copiar ou sincronizar arquivos do espaÃ§o de trabalho.",
    },
    activeWarning: {
      title: 'Esta sessÃ£o ainda estÃ¡ em execuÃ§Ã£o aqui',
      message: 'A transferÃªncia vai parar esta sessÃ£o nesta mÃ¡quina antes de transferi-la para a mÃ¡quina selecionada.',
      confirm: 'Transferir e parar aqui',
    },
    progress: {
      title: 'Transferindo sessao',
      message: 'Preparando a maquina de destino e movendo o estado da sessao.',
      planned: 'Planejado',
      transferred: 'Transferido',
      remaining: 'Restante',
      timeline: {
        scanSource: 'Escaneando origem',
        plan: 'Planejando mudanÃ§as',
        transferBlobs: 'Transferindo arquivos',
        stageTarget: 'Preparando destino',
        apply: 'Aplicando mudanÃ§as',
        importSession: 'Importando sessÃ£o',
        finalize: 'Finalizando',
      },
    },
    failure: {
      title: 'Falha ao transferir a sessao',
      message: 'Nao foi possivel concluir a transferencia. Voce pode tentar novamente.',
    },
    recovery: {
      title: 'A sessÃ£o foi parada aqui antes de a transferÃªncia ser concluÃ­da',
      messageAfterSourceStop:
        'O Happier jÃ¡ parou esta sessÃ£o nesta mÃ¡quina, mas nÃ£o conseguiu concluir a inicializaÃ§Ã£o na mÃ¡quina de destino. Reinicie-a aqui ou mantenha-a parada enquanto recupera a mÃ¡quina de destino.',
      restartOnSource: 'Reiniciar na origem',
      keepStopped: 'Manter parada',
    },
  },
} as const;

const settingsSessionHandoffTranslationExtensions = {
  pt: {
    title: 'Transferencia de sessao',
    groupTitle: 'Transferencia de sessao',
    groupFooter: 'Escolha as opcoes padrao para mover uma sessao entre maquinas.',
    entrySubtitle: 'Abrir padroes de transferencia',
    workspaceTransfer: {
      groupTitle: 'Transferencia do espaco de trabalho',
      groupFooter: 'Decida se a transferencia deve copiar o espaco de trabalho e como os conflitos devem ser tratados por padrao.',
      title: 'Transferir espaco de trabalho',
      enabledSubtitle: 'Copie o espaco de trabalho para a maquina de destino por padrao.',
      disabledSubtitle: 'Mantenha o espaco de trabalho de destino inalterado por padrao.',
      strategy: {
        title: 'Estrategia de transferencia do espaco de trabalho',
        subtitle: 'Escolha entre transferir um snapshot completo ou sincronizar apenas as alteracoes.',
        transferSnapshotTitle: 'Transferir snapshot',
        transferSnapshotSubtitle: 'Exporte e mova um snapshot completo do espaco de trabalho.',
        syncChangesTitle: 'Sincronizar alteracoes',
        syncChangesSubtitle: 'Compare origem e destino e aplique apenas as alteracoes unidirecionais necessarias.',
      },
    },
    conflictPolicy: {
      title: 'Politica de conflito do espaco de trabalho',
      subtitle: 'Escolha o que acontece quando o caminho de destino ja existe.',
      createSiblingCopyTitle: 'Criar copia adjacente',
      createSiblingCopySubtitle: 'Preserve o caminho de destino existente e crie uma copia adjacente para a transferencia.',
      replaceExistingTitle: 'Substituir caminho existente',
      replaceExistingSubtitle: 'Substitua o caminho de destino existente apos a confirmacao.',
    },
    includeIgnoredMode: {
      title: 'Arquivos ignorados',
      subtitle: 'Escolha como os arquivos ignorados pelo git sao tratados durante a transferencia do espaco de trabalho.',
      excludeTitle: 'Excluir arquivos ignorados',
      excludeSubtitle: 'Ignorar arquivos ignorados por padrao.',
      includeSelectedTitle: 'Incluir arquivos ignorados selecionados',
      includeSelectedSubtitle: 'Copie apenas os caminhos ignorados que correspondem aos globs configurados.',
      globsTitle: 'Globs de inclusao de ignorados',
      globsPlaceholder: 'dist/**, .env.local',
    },
    directTargetMode: {
      title: 'Modo de destino para sessao direta',
      subtitle: 'Escolha o que deve acontecer ao transferir uma sessao direta.',
      groupTitle: 'Transferencia de sessao direta',
      groupFooter: 'Aplica-se apenas quando a sessao de origem esta atualmente em modo direto.',
      keepDirectTitle: 'Manter direta',
      keepDirectSubtitle: 'Retome o destino como uma sessao direta quando o provedor oferecer suporte.',
      convertToPersistedTitle: 'Converter para Happier',
      convertToPersistedSubtitle: 'Importe a transcriÃ§Ã£o e continue como uma sessÃ£o do Happier.',
    },
  },
} as const;

/**
 * Portuguese plural helper function
 * Portuguese (Brazilian) has 2 plural forms: singular, plural
 * @param options - Object containing count, singular, and plural forms
 * @returns The appropriate form based on Portuguese plural rules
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

/**
 * Portuguese (Brazilian) translations for the Happier app
 * Must match the exact structure of the English translations
 */
export const pt: TranslationStructure = {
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
            composerAbortConfirm: 'Confirmar interrupÃ§Ã£o',
            composerFocus: 'Focar compositor',
            composerSendImmediate: 'Envio alternativo (fila / orientar)',
            composerSendInterrupt: 'Interromper e enviar',
            composerSendAlternateAfterSend: "Enviar e comeÃ§ar outra / abrir",
            composerSendPending: 'Enviar para a fila pendente',
            commandPaletteOpen: 'Abrir paleta de comandos',
            modeCycle: 'Alternar modo',
            shortcutsHelpOpen: 'Abrir ajuda de atalhos',
            sessionNew: 'Criar nova sessÃ£o',
            sessionMruNext: 'PrÃ³xima sessÃ£o recente',
            sessionMruPrevious: 'SessÃ£o recente anterior',
            sessionVisibleNext: 'PrÃ³xima sessÃ£o visÃ­vel',
            sessionVisiblePrevious: 'SessÃ£o visÃ­vel anterior',
            sessionsRowMoveUp: 'Move selected row up',
            sessionsRowMoveDown: 'Move selected row down',
            sessionsRowMoveToFolder: 'Move selected row to folder',
            sessionsRowMoveToWorkspaceRoot: 'Move selected row to workspace root',
            sessionsSelectionToggleFocused: 'Selecionar a sessÃ£o em foco',
            sessionsSelectionExtendUp: 'Estender a seleÃ§Ã£o de sessÃµes para cima',
            sessionsSelectionExtendDown: 'Estender a seleÃ§Ã£o de sessÃµes para baixo',
            sessionsSelectionSelectAll: 'Selecionar todas as sessÃµes visÃ­veis',
            sessionsSelectionClear: 'Limpar seleÃ§Ã£o de sessÃµes',
            settingsOpen: 'Abrir configuraÃ§Ãµes',
            transcriptScrollBottom: 'Ir para o fim da transcriÃ§Ã£o',
            transcriptScrollPageDown: 'Descer uma pÃ¡gina na transcriÃ§Ã£o',
            transcriptScrollPageUp: 'Subir uma pÃ¡gina na transcriÃ§Ã£o',
            transcriptScrollTop: 'Ir para o inÃ­cio da transcriÃ§Ã£o',
        },
    },

  tabs: {
    // Tab navigation labels
    inbox: "Caixa de entrada",
    friends: "Amigos",
    sessions: "SessÃµes",
    settings: "ConfiguraÃ§Ãµes",
  },

  transcript: {

    quote: {

      action: 'Citar',

      actionA11y: 'Citar o texto selecionado na sua mensagem',

    },

    selection: {

      enterA11y: 'Entrar no modo de seleÃ§Ã£o',

      exitA11y: 'Sair do modo de seleÃ§Ã£o',

      rowA11y: ({ role, preview }: { role: string; preview: string }) => `${role}: ${preview}`,

      selectedCount: ({ count }: { count: number }) => count === 1 ? '1 mensagem selecionada' : `${count} mensagens selecionadas`,

      selectAll: 'Selecionar tudo',

      deselectAll: 'Desmarcar tudo',

      cancel: 'Cancelar',

      copy: 'Copiar',

      copyA11y: ({ count }: { count: number }) => count === 1 ? 'Copiar 1 mensagem' : `Copiar ${count} mensagens`,

      send: 'Enviar',

      sendA11y: ({ count }: { count: number }) => count === 1 ? 'Enviar 1 mensagem para outra sessÃ£o' : `Enviar ${count} mensagens para outra sessÃ£o`,

      copySuccess: 'Copiado',

      copyFailed: 'Falha ao copiar',

      sendTo: {

        modalTitle: 'Enviar para sessÃ£o',

        modalSubtitle: 'Adicionar as mensagens selecionadas ao rascunho de outra sessÃ£o',

        newSession: 'Nova sessÃ£o',

        newSessionSubtitle: 'Adicionar ao rascunho da nova sessÃ£o',

        searchPlaceholder: 'Pesquisar sessÃµes...',

        noResults: 'Nenhuma sessÃ£o correspondente',

        currentExcluded: 'SessÃ£o atual nÃ£o exibida',

        preview: 'PrÃ©via',

        previewNote: 'Isto aparecerÃ¡ no compositor de destino',

        addNote: 'Adicionar uma nota (opcional)',

        addNotePlaceholder: 'Digite uma nota para adicionar antes...',

        send: 'Enviar',

        cancel: 'Cancelar',

        sendFailed: 'Falha ao enviar',

        sendSuccessNavigating: 'Enviado â abrindo sessÃ£o',

      },

    },

    progress: {

      catchingUp: 'Pondo em diaâ¦',

    },

    unsupportedContent: {
      unparsedUserMessage: 'Mensagem do usuÃ¡rio nÃ£o analisada',
      unparsedAgentMessage: 'Mensagem do assistente nÃ£o analisada',
      unsupportedAgentOutput: 'SaÃ­da nÃ£o suportada',
      unsupportedTranscriptRecord: 'Registro nÃ£o suportado',
    },

  },


  inbox: {
    // Inbox screen
    emptyTitle: "Tudo em dia",
    emptyDescription: "Nenhuma solicitaÃ§Ã£o ou atualizaÃ§Ã£o pendente no momento.",
    approvals: "AprovaÃ§Ãµes",
    permissions: "PermissÃµes",
    errors: "Erros",
    markAllRead: "Marcar tudo como lido",
    openInbox: "Abrir caixa de entrada",
    updates: "Atividade",
    actionOperations: {
      sections: { inProgress: "Em andamento", needsAttention: "Requer atenÃ§Ã£o", recent: "Recentes" },
      clearRecent: "Limpar recentes",
      status: { accepted: "Aceita", running: "Em andamento", succeeded: "ConcluÃ­da", failed: "Falhou", cancelled: "Cancelada", reconnecting: "A reconectar", unavailable: "Estado indisponÃ­vel", setupNeedsAttention: "SessÃ£o criada; a configuraÃ§Ã£o requer atenÃ§Ã£o" },
      empty: "As aÃ§Ãµes de longa duraÃ§Ã£o aparecerÃ£o aqui.",
      openHint: "Abre os detalhes da aÃ§Ã£o",
      stop: "Parar",
      dismiss: "Ocultar",
      stopFailed: "NÃ£o foi possÃ­vel parar esta operaÃ§Ã£o. Ela pode ainda estar em execuÃ§Ã£o.",
      detail: { status: "Estado", progress: "Progresso", error: "Erro", warning: "Aviso", result: "Resultado", recoveryReference: "ReferÃªncia de recuperaÃ§Ã£o" },
    },
  },

  approvals: {
    title: "AprovaÃ§Ã£o",
    untitled: "AprovaÃ§Ã£o sem tÃ­tulo",
    details: "Detalhes",
    fieldStatus: "Estado",
    fieldAction: "AÃ§Ã£o",
    fieldFailureReason: "Motivo da falha",
    approve: "Aprovar",
    reject: "Rejeitar",
    loadError: "Falha ao carregar a aprovaÃ§Ã£o.",
    decisionError: "Falha ao atualizar a aprovaÃ§Ã£o.",
    confirmApproveTitle: "Aprovar solicitaÃ§Ã£o?",
    confirmApproveBody: "Isso executarÃ¡ a aÃ§Ã£o solicitada.",
    confirmRejectTitle: "Rejeitar solicitaÃ§Ã£o?",
    confirmRejectBody: "Isso rejeitarÃ¡ a solicitaÃ§Ã£o.",
    status: {
      open: "Pendente",
      approved: "Aprovada",
      rejected: "Rejeitada",
      executed: "Executada",
      failed: "Falhou",
      canceled: "Cancelada",
    },
  },

  promptLibrary: {
    sections: "SeÃ§Ãµes",
    library: "Biblioteca",
    librarySubtitle: "Gerencie prompts e habilidades",
    create: "Criar",
    newPrompt: "Novo prompt",
    newSkill: "Nova habilidade",
    prompts: "InstruÃ§Ãµes",
    skills: "Habilidades",
    untitledPrompt: "Prompt sem tÃ­tulo",
    untitledSkill: "Habilidade sem tÃ­tulo",
    origin: "Origem",
    schema: "Esquema",
    editPrompt: "Editar prompt",
    editSkill: "Editar habilidade",
    titlePlaceholder: "TÃ­tulo",
	    saveError: "Falha ao salvar.",
	    templates: "Modelos",
	    templatesSubtitle: "Crie e gerencie modelos /slash",
	    newTemplate: "Novo modelo",
	    stacks: "Pilhas",
	    stacksSubtitle: "Anexe prompts e habilidades a sessÃµes e perfis",
        externalAssets: "Recursos externos",
        externalAssetsSubtitle: "Importe skills e recursos de prompt de mÃ¡quinas conectadas",
        externalAssetsContext: "Contexto de descoberta",
        externalAssetsMachine: "MÃ¡quina",
        externalAssetsScope: "Escopo",
        externalAssetsProjectScope: "Projeto",
        externalAssetsProjectScopeSubtitle: "Descubra recursos dentro do caminho de um workspace",
        externalAssetsUserScope: "UsuÃ¡rio",
        externalAssetsUserScopeSubtitle: "Descubra recursos em pastas no nÃ­vel do usuÃ¡rio",
        externalAssetsProjectDirectory: "DiretÃ³rio do projeto",
        externalAssetsProjectDirectoryRequired: "Escolha um diretÃ³rio do projeto antes de importar ou exportar recursos com escopo de projeto.",
        externalAssetsRefresh: "Atualizar recursos externos",
        externalAssetsRefreshSubtitle: "Descubra recursos de prompt para a mÃ¡quina e o escopo selecionados",
        externalAssetsTypes: "Tipos de recursos",
        externalAssetsNoMachine: "Selecione uma mÃ¡quina para continuar.",
        externalAssetsNoTypes: "Nenhum tipo de recurso externo",
        externalAssetsNoTypesSubtitle: "Esta mÃ¡quina ainda nÃ£o expÃµe adaptadores de recursos de prompt.",
        externalAssetsNoItems: "Nenhum recurso externo encontrado",
        externalAssetsNoItemsSubtitle: "Atualize depois de escolher uma mÃ¡quina, um escopo ou um diretÃ³rio.",
        externalAssetsUnsupportedImport: "Aqui sÃ³ Ã© possÃ­vel importar recursos de prompt baseados em bundle.",
        externalAssetsExportTitle: "Exportar recurso externo",
        externalAssetsExportOptions: "OpÃ§Ãµes de exportaÃ§Ã£o",
        externalAssetsExportType: "Tipo de recurso",
        externalAssetsExportAction: "Exportar",
        externalAssetsExportConfirmTitle: "Exportar recurso externo?",
        externalAssetsExportConfirmBody: "Isto irÃ¡ gravar o recurso de prompt selecionado na localizaÃ§Ã£o externa.",
        externalAssetsExportTargetPathPlaceholder: "Caminho de destino (ex.: review/code.md)",
        externalAssetsExportTargetNamePlaceholder: "Nome de destino (ex.: reviewer)",
        externalAssetsDeleteConfirmTitle: "Eliminar recurso externo?",
        externalAssetsDeleteConfirmBody: "Isto irÃ¡ eliminar do disco o recurso externo ligado.",
        externalAssetsLinkedTitle: "Recurso externo ligado",
        registries: "Registros",
        registriesSubtitle: "Navegue pelos registros de skills e importe bundles para a biblioteca",
        registriesContext: "Contexto do registro",
        registriesNoMachine: "Selecione uma mÃ¡quina para continuar.",
        registriesRefresh: "Atualizar registros",
        registriesRefreshSubtitle: "Carregue as fontes de registro integradas e configuradas para a mÃ¡quina selecionada",
        registriesAddGitSource: "Adicionar fonte Git",
        registriesAddGitSourceAction: "Salvar fonte Git",
        registriesAddGitSourceActionSubtitle: "Salvar este repositÃ³rio como fonte de registro",
        registriesAddGitSourceError: "Adicione um tÃ­tulo e uma URL do repositÃ³rio.",
        registriesSourceTitlePlaceholder: "TÃ­tulo da fonte",
        registriesSourceUrlPlaceholder: "URL do repositÃ³rio ou caminho local",
        registriesSources: "Fontes",
        registriesNoSources: "Nenhuma fonte de registro carregada",
        registriesNoSourcesSubtitle: "Adicione uma fonte Git ou atualize para carregar as fontes integradas.",
        registriesItems: "Itens do registro",
        registriesNoItems: "Nenhum item do registro",
        registriesNoItemsSubtitle: "Selecione uma fonte para escanear as skills disponÃ­veis.",
	    editTemplate: "Editar modelo",
    tokenPlaceholder: "Token (ex.: /daily)",
    codingStack: "Pilha de cÃ³digo",
    codingStackSubtitle: "Aplicado Ã s sessÃµes de cÃ³digo",
    voiceStack: "Pilha de voz",
    voiceStackSubtitle: "Aplicado ao Happier Voice",
    profileStacks: "Pilhas de perfil",
    profileStacksSubtitle: ({ count }: { count: number }) => `${count} perfil${count === 1 ? "" : "s"}`,
    profileStackCount: ({ count }: { count: number }) => `${count} item${count === 1 ? "" : "s"}`,
    noProfilesTitle: "Sem perfis",
    noProfilesSubtitle: "Crie um perfil para usar pilhas de perfil.",
    stackEntries: "Itens da pilha",
    stackPlacementSkill: "InstruÃ§Ãµes de habilidade",
    stackPlacementComposer: "InserÃ§Ã£o no compositor",
    stackPlacementSystem: "Anexar ao sistema",
    stackEmptyTitle: "Nada nesta pilha",
    stackEmptySubtitle: "Adicione prompts ou habilidades para comeÃ§ar.",
    actions: "AÃ§Ãµes",
    addToStack: "Adicionar Ã  pilha",
    stackAlreadyContainsPrompt: "Esta pilha jÃ¡ contÃ©m esse item.",
    stackPickerNoPrompts: "Ainda nÃ£o hÃ¡ prompts.",
    stackPickerNoSkills: "Ainda nÃ£o hÃ¡ habilidades.",
    removeFromStack: "Remover da pilha?",
    removeFromStackConfirm: "Isso removerÃ¡ o item da pilha.",
    deleteTemplate: "Excluir modelo?",
    deleteTemplateConfirm: "Isso excluirÃ¡ o modelo.",
    templateTokenReserved: "Esse token Ã© reservado.",
    templateTokenConflictsWithAction: "Esse token entra em conflito com uma aÃ§Ã£o integrada.",
    templateTokenDuplicate: "Esse token jÃ¡ estÃ¡ em uso.",
    templateTarget: "Prompt alvo",
    templateBehavior: "Comportamento",
    templateBehaviorInsert: "Inserir",
    templateBehaviorInsertOnSend: "Inserir ao enviar",
    templateBehaviorInsertAndSend: "Inserir e enviar",
    templateAllowArgs: "Permitir argumentos",
    templateAllowArgsSubtitle: "Se ativado, o texto apÃ³s o token Ã© passado como $args.",
        ...promptLibraryUxRefinementTranslationExtension.pt,
  },

  runs: {
    title: "ExecuÃ§Ãµes",
    empty: "Nenhuma execuÃ§Ã£o ainda.",
    showFinished: "Mostrar finalizadas",
    unknownMachine: "MÃ¡quina desconhecida",
    failedToLoad: "Falha ao carregar execuÃ§Ãµes",
    noMachinesAvailable: "Nenhuma mÃ¡quina disponÃ­vel.",
    groupLabel: ({ groupId }: { groupId: string }) => `Grupo ${groupId}`,
    serverTitle: ({ serverId }: { serverId: string }) => `Servidor ${serverId}`,
    machinesSubtitle: "MÃ¡quinas",
    openMachine: "Abrir mÃ¡quina",
    a11y: {
      toggleFinished: "Alternar execuÃ§Ãµes finalizadas",
      refresh: "Atualizar execuÃ§Ãµes",
    },
    openSession: "Abrir sessÃ£o",
    sessionTitle: ({ sessionId }: { sessionId: string }) => `SessÃ£o ${sessionId}`,
    runLabel: ({ runId }: { runId: string }) => `execuÃ§Ã£o ${runId}`,
    detail: {
      pid: ({ pid }: { pid: number }) => `pid ${pid}`,
      cpu: ({ percent }: { percent: string }) => `${percent}% CPU`,
      memory: ({ megabytes }: { megabytes: number }) => `${megabytes} MB`,
    },
    runDetails: {
      failedToLoad: "Falha ao carregar a execuÃ§Ã£o",
      latestToolResultTitle: "Ãltimo resultado da ferramenta",
      a11y: {
        refreshRun: "Atualizar execuÃ§Ã£o",
      },
    },
    stop: {
      stopRunA11y: "Parar execuÃ§Ã£o",
      stopLabel: "Parar execuÃ§Ã£o",
      stoppingLabel: "Parandoâ¦",
      stopRunFailedTitle: "Falha ao parar a execuÃ§Ã£o",
      stopRunFailedBody:
        "Parar esta execuÃ§Ã£o via RPC da sessÃ£o falhou. Quer parar o processo inteiro da sessÃ£o? Isso Ã© destrutivo e vai parar todas as execuÃ§Ãµes dessa sessÃ£o.",
      stopSession: "Parar sessÃ£o",
      failedToStopRun: "Falha ao parar a execuÃ§Ã£o",
      failedToStopSession: "Falha ao parar a sessÃ£o",
    },
    send: {
      placeholder: "Enviar para a execuÃ§Ã£oâ¦",
      a11y: {
        sendToRun: "Enviar para a execuÃ§Ã£o",
      },
      sendLabel: "Enviar",
      sendingLabel: "Enviandoâ¦",
      failedToSend: "Falha ao enviar",
    },
    delivery: {
      title: "Entrega",
      cardDelivery: ({ label }: { label: string }) => `Entrega: ${label}`,
      steerLabel: "Orientar",
      steerHelp:
        "Envie uma mensagem de orientaÃ§Ã£o enquanto a execuÃ§Ã£o estiver ocupada (se houver suporte).",
      interruptLabel: "Interromper",
      interruptHelp:
        "Cancele o turno atual e envie sua mensagem como um novo turno.",
      promptLabel: "Comando",
    },
  },

  sessionLog: {
    title: "Log da sessÃ£o",
    devModeRequiredTitle: "O modo desenvolvedor Ã© obrigatÃ³rio",
    devModeRequiredBody:
      "Ative o modo desenvolvedor nas configuraÃ§Ãµes para ver os logs da sessÃ£o.",
    logPathTitle: "Caminho do log",
    unavailable: "IndisponÃ­vel",
    logPathCopyLabel: "Caminho do log da sessÃ£o",
    refreshTailTitle: "Atualizar final do log",
    refreshTailSubtitle: ({ maxBytes }: { maxBytes: string }) =>
      `Ler os Ãºltimos ${maxBytes} bytes`,
    copyVisibleTitle: "Copiar log visÃ­vel",
    copyVisibleSubtitleLoaded:
      "Copiar o trecho atual para a Ã¡rea de transferÃªncia",
    copyVisibleSubtitleEmpty: "Nenhum conteÃºdo de log carregado",
    copyLogLabel: "Log da sessÃ£o",
    statusTitle: "Status do log",
    readErrorTitle: "Erro de leitura",
    tailTitle: "Final do log",
    tailTitleTruncated: "Final do log (truncado)",
    noOutputYet: "(Ainda nÃ£o hÃ¡ saÃ­da de log)",
    readFailed: "Falha ao ler o log da sessÃ£o",
  },

  automations: {
    openA11y: "Abrir automaÃ§Ãµes",
    gate: {
      disabledTitle: "As automaÃ§Ãµes estÃ£o desativadas",
      disabledBody:
        "Ative em ConfiguraÃ§Ãµes e depois habilite Experimentos e AutomaÃ§Ãµes.",
    },
    edit: {
      title: "Editar automaÃ§Ã£o",
      saveAutomationLabel: "Salvar automaÃ§Ã£o",
      messageLabel: "MENSAGEM",
      messagePlaceholder: "Mensagem para enviar",
      messageHelpText:
        "Esta mensagem serÃ¡ colocada na fila da sessÃ£o como uma mensagem de usuÃ¡rio pendente.",
      updateFailed: "Falha ao atualizar a automaÃ§Ã£o.",
      loadTemplateFailed: "Falha ao carregar o template da automaÃ§Ã£o.",
    },
    form: {
      groupAutomationTitle: "AutomaÃ§Ã£o",
      groupScheduleTitle: "Agendamento",
      toggleEnableTitle: "Ativar automaÃ§Ã£o",
      toggleEnableSubtitle:
        "Crie este novo modelo de sessÃ£o como uma automaÃ§Ã£o agendada em vez de iniciar imediatamente.",
      toggleEnabledTitle: "Ativada",
      toggleEnabledSubtitle:
        "Quando desativada, nenhuma execuÃ§Ã£o agendada serÃ¡ executada.",
      labels: {
        name: "NOME",
        descriptionOptional: "DESCRIÃÃO (OPCIONAL)",
        everyMinutes: "A CADA (MINUTOS)",
        cronExpression: "EXPRESSÃO CRON",
        timezoneOptional: "FUSO HORÃRIO (OPCIONAL)",
      },
      placeholders: {
        name: "Resumir atividade recente",
        description: "Notas para vocÃª",
        everyMinutes: "60",
        cronExpression: "*/5 * * * *",
        timezone: "UTC ou America/New_York",
      },
      schedule: {
        intervalTitle: "Intervalo",
        intervalSubtitle: "Executar a cada N minutos.",
        cronTitle: "ExpressÃ£o cron",
        cronSubtitle: "ExpressÃ£o de agendamento avanÃ§ada.",
        manualTitle: "Manual",
        manualSubtitle: "Executar apenas quando acionada pelo aplicativo, API ou CLI.",
        cronHelpText:
          "Cron padrÃ£o de 5 campos: minuto hora dia-do-mÃªs mÃªs dia-da-semana.",
      },
      sentence: {
        run: "Executar",
        every: "a cada",
        onSchedule: "no agendamento",
        runEvery: "Executar a cada",
        minutes: "minutos",
        presets: "PredefiniÃ§Ãµes",
        intervalUnits: {
          minutes: "Minutos",
          hours: "Horas",
          days: "Dias",
        },
        cronFieldGuide: {
          minute: "Minuto",
          hour: "Hora",
          dayOfMonth: "Dia",
          month: "MÃªs",
          weekday: "Semana",
        },
        useCron: "Usar expressÃ£o cron",
        useInterval: "Mudar para intervalo",
        addNotes: "Adicionar notas",
        notes: "NOTAS",
        localTimezone: "hora local",
        scheduleControlA11y: "Editar agendamento da automaÃ§Ã£o",
        intervalValue: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `${minutes / (24 * 60)} dia${minutes === 24 * 60 ? "" : "s"}`;
          if (minutes === 60) return "1 hora";
          if (minutes % 60 === 0) return `${minutes / 60} horas`;
          return `${minutes} minuto${minutes === 1 ? "" : "s"}`;
        },
        intervalCadence: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `a cada ${minutes / (24 * 60)} dia${minutes === 24 * 60 ? "" : "s"}`;
          if (minutes === 60) return "a cada hora";
          if (minutes % 60 === 0) return `a cada ${minutes / 60} horas`;
          return `a cada ${minutes} minuto${minutes === 1 ? "" : "s"}`;
        },
        cronPresets: {
          weekdays9am: "Dias Ãºteis Ã s 9h",
          hourly: "A cada hora",
          monday9am: "Segunda Ã s 9h",
          dailyMidnight: "Todo dia Ã  meia-noite",
        },
        cronCadences: {
          weekdays9am: "em dias Ãºteis Ã s 9h",
          hourly: "a cada hora",
          monday9am: "Ã s segundas Ã s 9h",
          dailyMidnight: "todo dia Ã  meia-noite",
        },
        cronCadenceExpression: ({ expression }: { expression: string }) => `no agendamento cron ${expression}`,
        timezone: ({ timezone }: { timezone: string }) => `Fuso horÃ¡rio: ${timezone}`,
      },
    },
    session: {
      emptyTitle: "Sem automaÃ§Ãµes",
      emptyBody:
        "Adicione uma automaÃ§Ã£o para colocar mensagens agendadas na fila desta sessÃ£o.",
      addAutomation: "Adicionar automaÃ§Ã£o",
      failedToLoad: "Falha ao carregar automaÃ§Ãµes.",
    },
    screen: {
      emptyTitle: "Ainda nÃ£o hÃ¡ automaÃ§Ãµes",
      emptyBody:
        "Crie uma no fluxo de Nova sessÃ£o para executar sessÃµes agendadas nas suas mÃ¡quinas.",
      createAutomationA11y: "Criar automaÃ§Ã£o",
    },
    detail: {
      invalidId: "ID de automaÃ§Ã£o invÃ¡lido.",
      notFound: "AutomaÃ§Ã£o nÃ£o encontrada.",
      unknownDate: "Desconhecido",
      notScheduled: "NÃ£o agendada",
      overviewGroupTitle: "VisÃ£o geral",
      overview: {
        nameTitle: "Nome",
        scheduleTitle: "Agendamento",
        statusTitle: "Estado",
        nextRunTitle: "PrÃ³xima execuÃ§Ã£o",
      },
      status: {
        active: "Ativa",
        paused: "Pausada",
      },
      actionsGroupTitle: "AÃ§Ãµes",
      runNowTitle: "Executar agora",
      runNowQueuedBadge: "Na fila",
      runNowQueuedLine: "Na fila.",
      runNowQueuedSubtitle:
        "Na fila. O daemon atribuÃ­do irÃ¡ executÃ¡-la quando estiver disponÃ­vel.",
      pauseAutomation: "Pausar automaÃ§Ã£o",
      resumeAutomation: "Retomar automaÃ§Ã£o",
      editAutomation: "Editar automaÃ§Ã£o",
      deleteAutomation: "Excluir automaÃ§Ã£o",
      deleteConfirmTitle: "Excluir automaÃ§Ã£o",
      deleteConfirmMessage: "Esta automaÃ§Ã£o e seu agendamento serÃ£o removidos.",
      deleteConfirmButton: "Excluir",
      machineAssignmentsTitle: "AtribuiÃ§Ãµes de mÃ¡quina",
      machineAssignmentsFooter:
        "Ative pelo menos uma mÃ¡quina para que esta automaÃ§Ã£o possa ser executada.",
      refreshFailed: "Falha ao atualizar a automaÃ§Ã£o.",
      runFailed: "Falha ao executar a automaÃ§Ã£o.",
      deleteFailed: "Falha ao excluir a automaÃ§Ã£o.",
      assignmentsUpdateFailed: "Falha ao atualizar as atribuiÃ§Ãµes de mÃ¡quina.",
      recentRunsTitle: "ExecuÃ§Ãµes recentes",
      runMeta: {
        scheduled: ({ time }: { time: string }) => `Agendada: ${time}`,
        updated: ({ time }: { time: string }) => `Atualizada: ${time}`,
        error: ({ message }: { message: string }) => `Erro: ${message}`,
      },
    },
    create: {
      defaultName: "Mensagem agendada",
      createFailed: "Falha ao criar a automaÃ§Ã£o.",
      unavailableGroupTitle: "IndisponÃ­vel",
      cannotCreateForSession: "NÃ£o Ã© possÃ­vel criar uma automaÃ§Ã£o para esta sessÃ£o",
      sessionNotFound: "SessÃ£o nÃ£o encontrada.",
      missingMachineId: "Esta sessÃ£o nÃ£o tem um ID de mÃ¡quina.",
      missingResumeKey:
        "Esta sessÃ£o ainda nÃ£o tem uma chave de criptografia de retomada carregada.",
      createButtonTitle: "Criar automaÃ§Ã£o",
    },
  },

  appCrash: {
      saveDiagnostics: "Salvar diagnÃ³sticos",
      diagnosticsSaveFailed: "NÃ£o foi possÃ­vel salvar os diagnÃ³sticos. Os detalhes do erro continuam disponÃ­veis. Tente novamente ou copie-os.",
    copyFailed: "NÃ£o foi possÃ­vel copiar os detalhes da falha. Tente novamente.",
    discardFailed: "NÃ£o foi possÃ­vel descartar a falha guardada. Tente novamente.",
    restartWithoutReport: "Reiniciar sem guardar",
    reportSaveFailed: "NÃ£o foi possÃ­vel guardar os detalhes da falha. Copie-os antes de reiniciar ou tente reportar novamente.",
    savedReportNotice: "A falha guardada aparece abaixo. Reveja e edite antes de enviar. Permanece neste dispositivo atÃ© ser enviada ou descartada.",
    discardSavedReport: "Descartar falha guardada",
    stackTruncated: "Pilha abreviada para este campo. A falha completa continua guardada neste dispositivo.",
    title: "Algo correu mal",
    subtitle:
      "O Happier encontrou um erro inesperado. Pode reiniciar a interface da app ou copiar os detalhes para suporte.",
    detailsTitle: "Detalhes do erro",
    restart: "Reiniciar app",
    restartAndReportIssue: "Reiniciar e abrir relatÃ³rio de erro",
    copyDetails: "Copiar detalhes do erro",
  },

  webCryptoGate: {
    title: "Ã necessÃ¡ria uma ligaÃ§Ã£o segura",
    subtitle:
      "Esta pÃ¡gina precisa de WebCrypto para manter os seus dados seguros. O WebCrypto nÃ£o estÃ¡ disponÃ­vel nesta origem porque os navegadores exigem um contexto seguro.",
    howToFix: "Como corrigir",
    fixHttps: "Abra a UI em HTTPS (recomendado).",
    fixTunnel: "Se precisar de acesso por LAN, use um tÃºnel HTTPS ou um proxy reverso com TLS.",
    fixLocalhost:
      "Se estiver na mesma mÃ¡quina, use http://localhost (o loopback Ã© tratado como seguro).",
    currentOrigin: "Origem atual",
    secureContext: "Contexto seguro",
    copyDetails: "Copiar detalhes",
    reload: "Recarregar",
  },

  common: {
    // Simple string constants
    add: "Adicionar",
    edit: "Editar",
    duplicate: "Duplicar",
    actions: "AÃ§Ãµes",
    moreActions: "Mais aÃ§Ãµes",
    moreActionsHint: "Abre um menu com mais aÃ§Ãµes",
    cancel: "Cancelar",
    close: "Fechar",
    minimizeWindow: "Minimizar janela",
    maximizeWindow: "Maximizar janela",
    restoreWindow: "Restaurar janela",
    closeWindow: "Fechar janela",
    dismissKeyboard: 'Ocultar teclado',
    open: "Abrir",
    done: "ConcluÃ­do",
    reorder: "Reordenar",
    moveUp: "Mover para cima",
    moveDown: "Mover para baixo",
    authenticate: "Autenticar",
    save: "Salvar",
    saveAs: "Salvar como",
		    error: "Erro",
		    success: "Sucesso",
		    info: "InformaÃ§Ãµes",
		    comingSoon: "Em breve",
		    ok: "OK",
		    continue: "Continuar",
		    back: "Voltar",
        previous: "Anterior",
        next: "Seguinte",
	    start: "Iniciar",
	    create: "Criar",
    rename: "Renomear",
    remove: "Remover",
    update: "Atualizar",
    commit: "Fazer commit",
    history: "HistÃ³rico",
      applied: "Aplicado",
      signOut: "Sair",
      keep: "Manter",
      use: "Usar",
      reset: "Redefinir",
      logout: "Sair",
      yes: "Sim",
      no: "NÃ£o",
    on: "Ativado",
    off: "Desativado",
    discard: "Descartar",
    discardChanges: "Descartar alteraÃ§Ãµes",
    unsavedChangesWarning: "VocÃª tem alteraÃ§Ãµes nÃ£o salvas.",
    keepEditing: "Continuar editando",
    version: "VersÃ£o",
    details: "Detalhes",
    copied: "Copiado",
    copy: "Copiar",
    copyWithLabel: ({ label }: { label: string }) => `Copiar ${label}`,
    paste: "Colar",
    pasteImage: "Colar imagem",
    expand: "Expandir",
    collapse: "Recolher",
    command: "Comando",
    scanning: "Escaneando...",
    urlPlaceholder: "https://exemplo.com",
    home: "InÃ­cio",
    message: "Mensagem",
    send: "Enviar",
    attach: "Anexar",
    addImage: "Adicionar imagem",
    takePhoto: "Tirar foto",
    addFile: "Adicionar arquivo",
    linkFile: "Vincular arquivo",
    files: "Arquivos",
    path: "Caminho",
    fileViewer: "Visualizador de arquivos",
    loading: "Carregando...",
    none: "â",
    unavailable: "IndisponÃ­vel",
    dialog: "DiÃ¡logo",
    retry: "Tentar novamente",
    or: "ou",
    delete: "Excluir",
    deleted: "ExcluÃ­do",
    optional: "Opcional",
    noMatches: "Nenhuma correspondÃªncia",
    all: "Todos",
    machine: "mÃ¡quina",
    clearSearch: "Limpar pesquisa",
    refresh: "Atualizar",
    default: "PadrÃ£o",
    enabled: "Ativado",
    disabled: "Desativado",
    requestFailed: "Falha na solicitaÃ§Ã£o.",
  },

  ui: {
    resizableDockedPane: {
      resizeA11y: "Redimensionar painel",
      resizeHint:
        "Use as setas para esquerda e direita para redimensionar",
    },
  },

  dropdown: {
    category: {
      general: "Geral",
      results: "Resultados",
    },
    createItem: {
      prefix: "Adicionar",
    },
  },

  profile: {
    userProfile: "Perfil do usuÃ¡rio",
    details: "Detalhes",
    firstName: "Nome",
    lastName: "Sobrenome",
    username: "Nome de usuÃ¡rio",
    status: "Estado",
  },

  status: {
    connected: "conectado",
    connecting: "conectando",
    disconnected: "desconectado",
    error: "erro",
    online: "em linha",
    working: "trabalhando...",
    workingRetained: "trabalhando, aguardando atualizaÃ§Ãµesâ¦",
    keptInAttention: "mantida em atenÃ§Ã£o",
    archiving: "arquivandoâ¦",
    backgroundActive: ({ count }: { count: number }) => `${count} em execuÃ§Ã£o em segundo plano`,
    activityUnknown: "estado da atividade indisponÃ­vel",
    readyForReview: "pronto para revisÃ£o",
    offline: "fora de linha",
    lastSeen: ({ time }: { time: string }) => `visto por Ãºltimo ${time}`,
    actionRequired: "aÃ§Ã£o necessÃ¡ria",
    waitingForYourResponse: "Aguardando sua resposta",
    permissionRequired: "permissÃ£o necessÃ¡ria",
    activeNow: "Ativo agora",
    unknown: "desconhecido",
  },

    connectionStatus: {
      title: "ConexÃ£o",
      thisComputerConnectedTo: ({ relay }: { relay: string }) => `Este computador estÃ¡ conectado a ${relay}`,
      thisComputerRelayConnected: 'Conectado',
      thisComputerRelayOffline: 'Desconectado',
      thisComputerRelayNeedsAttention: 'Precisa de atenÃ§Ã£o',
      thisComputerSetUpFor: ({ relay }: { relay: string }) => `Configurado para ${relay}`,
      labels: {
        server: "Servidor",
        socket: "WebSocket",
        authenticated: "Autenticado",
        lastSync: "Ãltima sincronizaÃ§Ã£o",
        nextRetry: "PrÃ³xima tentativa",
        lastError: "Ãltimo erro",
        thisComputer: 'Este computador',
      },
    },

  time: {
    justNow: "agora mesmo",
    minutesAgo: ({ count }: { count: number }) =>
      `hÃ¡ ${count} minuto${count !== 1 ? "s" : ""}`,
    hoursAgo: ({ count }: { count: number }) =>
      `hÃ¡ ${count} hora${count !== 1 ? "s" : ""}`,
    nowShort: "agora",
    minutesAgoShort: ({ count }: { count: number }) => `hÃ¡ ${count}m`,
    hoursAgoShort: ({ count }: { count: number }) => `hÃ¡ ${count}h`,
    daysAgoShort: ({ count }: { count: number }) => `hÃ¡ ${count}d`,
  },

  commandMenu: {
    empty: 'Sem resultados',
  },

  selectionList: {
    emptyMatch: "Sem correspondÃªncias",
    clearInput: "Limpar",
    backTo: ({ label }: { label: string }) => `Voltar a ${label}`,
    dynamicSectionError: "Algo correu mal",
    pathNotFound: "Caminho nÃ£o encontrado",
    backShortcut: "voltar",
  },

  connect: {
    restoreAccount: "Restaurar conta",
    enterSecretKey: "Por favor, insira uma chave secreta",
    invalidSecretKey: "Chave secreta invÃ¡lida. Verifique e tente novamente.",
    enterUrlManually: "Inserir URL manualmente",
    scanComputerQrUnavailableTitle: "Escanear QR do computador indisponÃ­vel",
    scanComputerQrUnavailableBody:
      "Este mÃ©todo de login estÃ¡ desativado neste servidor. Use outra opÃ§Ã£o abaixo para restaurar sua conta.",
    scanComputerQrInstructions: "Escaneie o cÃ³digo QR exibido no Happier no seu computador (ConfiguraÃ§Ãµes â Adicionar seu telefone).",
    scanComputerQrButton: "Escanear QR para entrar",
    waitingForApproval: "Aguardando aprovaÃ§Ã£oâ¦",
    showQrInstead: "Mostrar um cÃ³digo QR em vez disso",
    addPhoneQrInstructions: "Escaneie este cÃ³digo QR com o app mÃ³vel do Happier para entrar no seu telefone.",
    serverUrlNotEmbeddedTitle: "Configure o servidor no seu telefone",
    serverUrlNotEmbeddedBody:
      "Este QR code nÃ£o pode incluir o endereÃ§o do servidor porque ele estÃ¡ definido como localhost. No seu telefone, vÃ¡ em ConfiguraÃ§Ãµes â Servidores e adicione uma URL que o telefone consiga acessar (IP da LAN ou Tailscale) e depois escaneie novamente.",
    pairingRequestTitle: "SolicitaÃ§Ã£o de pareamento",
    pairingRequestBody: "Verifique se este cÃ³digo corresponde ao que aparece no seu telefone e, em seguida, aprove.",
    pairingAlreadyRequestedTitle: "CÃ³digo jÃ¡ usado",
    pairingAlreadyRequestedBody:
      "Este cÃ³digo QR jÃ¡ foi escaneado em outro telefone. PeÃ§a ao computador para gerar um novo.",
    deviceLabel: "Dispositivo",
    confirmCodeLabel: "CÃ³digo de confirmaÃ§Ã£o",
    approveButton: "Aprovar",
    generateNewQrCode: "Gerar novo cÃ³digo QR",
    pairingQrExpired: "Este cÃ³digo QR expirou. Gere um novo.",
    openMachine: "Abrir mÃ¡quina",
    terminalUrlPlaceholder: "happier://terminal?...",
    accountUrlPlaceholder: "happier:///account?...",
    restoreQrInstructions:
      "Em um dispositivo onde vocÃª jÃ¡ estÃ¡ conectado, vÃ¡ em ConfiguraÃ§Ãµes â Conta e escaneie este cÃ³digo QR.",
    externalAuthVerifiedTitle: ({ provider }: { provider: string }) =>
      `${provider} verificado`,
    externalAuthVerifiedBody: ({ provider }: { provider: string }) =>
      `Encontramos uma conta Happier existente vinculada a ${provider}. Para concluir o login neste dispositivo, restaure a chave da sua conta usando o QR code ou sua chave secreta.`,
    restoreWithSecretKeyInstead: "Restaurar com chave secreta",
    restoreWithSecretKeyDescription:
      "Digite sua chave secreta para recuperar o acesso Ã  sua conta.",
    lostAccessLink: "Sem acesso?",
    lostAccessTitle: "Perdeu o acesso Ã  sua conta?",
    lostAccessBody:
      "Se vocÃª nÃ£o tem mais nenhum dispositivo associado a esta conta e perdeu a chave secreta, vocÃª pode redefinir sua conta com seu provedor de identidade. Isso cria uma nova conta Happier. O histÃ³rico criptografado antigo nÃ£o pode ser recuperado.",
    lostAccessContinue: ({ provider }: { provider: string }) =>
      `Continuar com ${provider}`,
    lostAccessConfirmTitle: "Redefinir conta?",
    lostAccessConfirmBody:
      "Isso criarÃ¡ uma nova conta e vincularÃ¡ novamente sua identidade do provedor. O histÃ³rico criptografado antigo nÃ£o pode ser recuperado.",
    lostAccessConfirmButton: "Redefinir e continuar",
    secretKeyPlaceholder: "XXXXX-XXXXX-XXXXX...",
    linkNewDeviceTitle: "Vincular Novo Dispositivo",
    linkNewDeviceSubtitle: "Escaneie o cÃ³digo QR exibido no seu novo dispositivo para vinculÃ¡-lo a esta conta",
    pairingConnectionWarningTitle: "Sem ligaÃ§Ã£o ao servidor",
    pairingConnectionWarningBody: "O emparelhamento requer um servidor acessÃ­vel. Verifique a ligaÃ§Ã£o ou leia um cÃ³digo de outro servidor.",
    linkNewDeviceQrInstructions: "Abra o Happier no seu novo dispositivo e exiba o cÃ³digo QR",
    scanQrCodeOnDevice: "Escanear CÃ³digo QR",
    unsupported: {
      connectTitle: ({ name }: { name: string }) => `Conectar ${name}`,
      runCommandInTerminal: "Execute o seguinte comando no terminal:",
      runCommandInTerminalWithCommand: ({ command }: { command: string }) =>
        `Execute o seguinte comando no terminal:\n\n${command}`,
      command: ({ name }: { name: string }) => `happier connect ${name}`,
    },
  },

  bugReports: {
    reportSession: "Relatar um problema com esta sessÃ£o",
    sessionPickerTitle: "SessÃ£o relacionada",
    sessionPickerSubtitle: "Escolha a sessÃ£o Ã  qual este relato se refere.",
    sessionPickerSearchPlaceholder: "Buscar sessÃµes",
    sessionPickerNoResults: "Nenhuma sessÃ£o correspondente",
    noRelatedSession: "Nenhuma sessÃ£o relacionada",
    composer: {
      scopeChanged: "A conta selecionada mudou. Escolha a sessÃ£o novamente antes de anexar os diagnÃ³sticos.",
      addMoreDetails: "Adicionar mais detalhes (opcional)",
      technicalInformation: "InformaÃ§Ãµes tÃ©cnicas",
      relatedSession: "SessÃ£o relacionada (opcional)",
      chooseSession: "Escolher uma sessÃ£o",
      changeSession: "Trocar sessÃ£o",
      removeSession: "Remover sessÃ£o",
      selectedSession: "SessÃ£o selecionada",
      logOptions: {
        daemonTitle: "Logs do app e do daemon",
        daemonDetail: "Atividade do app e logs de conexÃ£o do computador e do servidor selecionados.",
        sessionTitle: "Logs da sessÃ£o do Happier",
        sessionDetail: "Atividade da sessÃ£o que nos ajuda a investigar este problema.",
        providerTitle: "TranscriÃ§Ã£o do provedor",
        providerDetail: "TranscriÃ§Ã£o da sessÃ£o do provedor, quando necessÃ¡rio.",
        technicalOnly: "Somente informaÃ§Ãµes tÃ©cnicas",
        technicalOnlyDetail: "NÃ£o incluir nenhum log bruto neste relato.",
      },
      collection: {
        collected: "Anexados",
        unavailable: "IndisponÃ­veis",
        disabled: "NÃ£o incluÃ­dos",
        unsupported: "Atualize a CLI para anexar estes logs",
        skipped: "Ignorados",
        error: "NÃ£o foi possÃ­vel coletar",
      },
      alerts: {
        previewUnavailableTitle: "PrÃ©via indisponÃ­vel",
        previewUnavailableBody:
          "NÃ£o foi possÃ­vel criar a prÃ©via do diagnÃ³stico.",
        submittedTitle: "RelatÃ³rio de bug enviado",
        submittedExistingIssueBody: ({
          issueNumber,
          reportId,
        }: {
          issueNumber: number;
          reportId: string;
        }) =>
          `Um comentÃ¡rio foi publicado na issue #${issueNumber}.\n\nID do relatÃ³rio: ${reportId}`,
        submittedNewIssueBody: ({
          issueNumber,
          reportId,
        }: {
          issueNumber: number;
          reportId: string;
        }) =>
          `A issue #${issueNumber} foi criada.\n\nID do relatÃ³rio: ${reportId}`,
        submitFailedTitle: "Falha ao enviar",
        submitFailedFallbackMessage:
          "NÃ£o foi possÃ­vel enviar este relatÃ³rio.",
        submitFailedBody: ({ message }: { message: string }) =>
          `${message}\n\nDeseja abrir uma issue do GitHub prÃ©-preenchida?`,
        openFallbackIssueButton: "Abrir issue alternativa",
      },
      diagnostics: {
        title: "DiagnÃ³stico",
        subtitle: "Escolha o que incluir e faÃ§a uma prÃ©via antes de enviar.",
        includeTitle: "Incluir diagnÃ³stico",
        includeSubtitle:
          "Anexe artefatos de depuraÃ§Ã£o sanitizados para acelerar o diagnÃ³stico.",
        disabledByServerSuffix: " (desativado pelo servidor)",
        pasteDoctorJson: {
          title: "CLI doctor JSON (opcional)",
          subtitle:
            "Se sua mÃ¡quina estiver inacessÃ­vel pela UI, execute `happier doctor --json` no computador e cole aqui.",
          placeholder: '{ "capturedAt": "...", ... }',
          invalid: ({ error }: { error: string }) => `Doctor JSON invÃ¡lido: ${error}`,
          valid: "O doctor JSON parece vÃ¡lido e serÃ¡ anexado ao relatÃ³rio.",
        },
        previewButton: "PrÃ©-visualizar diagnÃ³stico",
        preview: {
          title: "PrÃ©via de diagnÃ³sticos",
          helper:
            "Esses artefatos serÃ£o enviados junto com o seu relatÃ³rio (sanitizados e com tamanho limitado). Toque em um item para ver o conteÃºdo completo.",
          empty: "Nenhum artefato de diagnÃ³stico seria enviado.",
          openArtifactA11y: ({ filename }: { filename: string }) =>
            `Abrir ${filename}`,
        },
        kinds: {
          app: {
            title: "DiagnÃ³stico do app",
            detail:
              "Logs do app, aÃ§Ãµes recentes do usuÃ¡rio e resumo da sessÃ£o.",
          },
          daemon: {
            title: "DiagnÃ³stico do daemon",
            detail:
              "Resumo do daemon e logs recentes do daemon das mÃ¡quinas selecionadas.",
          },
          stackService: {
            title: "DiagnÃ³stico do serviÃ§o Stack",
            detail:
              "Contexto do stack e logs recentes do stack (se disponÃ­veis).",
          },
          server: {
            title: "DiagnÃ³stico do servidor",
            detail: "Snapshot do servidor atualmente ativo.",
          },
        },
      },
      issueDetails: {
        title: "Descreva o problema",
        subtitle: "Um tÃ­tulo e uma breve descriÃ§Ã£o bastam para comeÃ§ar.",
        titleLabel: "TÃ­tulo (obrigatÃ³rio)",
        titlePlaceholder: "TÃ­tulo curto",
        githubUsernameLabel: "UsuÃ¡rio do GitHub (opcional)",
        githubUsernamePlaceholder:
          "Usado como contato no corpo do issue",
        summaryLabel: "O que aconteceu? (obrigatÃ³rio)",
        summaryPlaceholder: "Conte o que deu errado.",
        currentBehaviorLabel: "Comportamento atual (opcional)",
        currentBehaviorPlaceholder: "O que acontece de fato?",
        expectedBehaviorLabel: "Comportamento esperado (opcional)",
        expectedBehaviorPlaceholder: "O que deveria acontecer em vez disso?",
        reproductionStepsLabel: "Passos de reproduÃ§Ã£o (opcional)",
        reproductionStepsPlaceholder:
          "1. Abra o Happier\n2. Inicie uma sessÃ£o\n3. ...",
        whatChangedLabel: "O que mudou recentemente (opcional)",
        whatChangedPlaceholder:
          "AtualizaÃ§Ãµes, mudanÃ§as de configuraÃ§Ã£o, novos passos de configuraÃ§Ã£o...",
      },
      similarIssues: {
        title: "PossÃ­veis duplicatas",
        subtitle:
          "Se alguma corresponder, vocÃª pode publicar seu relatÃ³rio como comentÃ¡rio em vez de abrir uma nova issue.",
        searching: "Pesquisando issuesâ¦",
        selectedTitle: ({ number }: { number: number }) =>
          `Usando a issue #${number}`,
        selectedSubtitle: "Toque para voltar a criar uma nova issue.",
        useIssueA11y: ({ number }: { number: number }) => `Usar issue #${number}`,
        issueState: {
          open: "Issue aberta",
          closed: "Issue fechada",
        },
      },
      frequencySeverity: {
        title: "FrequÃªncia e gravidade",
        frequencyLabel: "FrequÃªncia",
        severityLabel: "Gravidade",
        frequency: {
          always: "Sempre",
          often: "Frequentemente",
          sometimes: "Ãs vezes",
          once: "Uma vez",
        },
        severity: {
          blocker: "Bloqueante",
          high: "Alta",
          medium: "MÃ©dia",
          low: "Baixa",
        },
      },
      environment: {
        title: "Ambiente (editÃ¡vel)",
        appVersionLabel: "VersÃ£o do app",
        platformLabel: "Plataforma",
        osVersionLabel: "VersÃ£o do SO",
        deviceModelLabel: "Modelo do dispositivo",
        serverUrlLabel: "URL do servidor",
        serverVersionLabel: "VersÃ£o do servidor (opcional)",
        deploymentTypeLabel: "Tipo de implantaÃ§Ã£o",
        deploymentType: {
          cloud: "Nuvem",
          selfHosted: "Auto-hospedado",
          enterprise: "Empresarial",
        },
      },
      consent: {
        title: "Antes de enviar",
        understandTitle: "Compartilhar este relato e os diagnÃ³sticos selecionados",
        understandSubtitle: "O texto do relato Ã© pÃºblico. Os anexos de diagnÃ³stico sÃ£o enviados de forma privada aos mantenedores do Happier. Os logs de sessÃ£o podem incluir trechos de conversas.",
      },
      submit: {
        requiredFieldsHint:
          "Preencha os campos obrigatÃ³rios para habilitar o envio.",
        submitting: "Enviando relatÃ³rioâ¦",
        addToIssue: ({ number }: { number: number }) =>
          `Adicionar Ã  issue #${number}`,
        submitNew: "Enviar relatÃ³rio de bug",
      },
    },
  },

  memorySearchSettings: {
    disabled: {
      footer:
        "Ative a pesquisa de memÃ³ria em Recursos para configurar a indexaÃ§Ã£o local.",
      title: "A pesquisa de memÃ³ria estÃ¡ desativada",
      subtitle: "Abra ConfiguraÃ§Ãµes â Recursos para ativar memory.search",
      openFeatureSettings: "Abrir configuraÃ§Ãµes de recursos",
      alertTitle: "Pesquisa de memÃ³ria desativada",
      alertBody: "Ative memory.search em ConfiguraÃ§Ãµes â Recursos.",
    },
    enabled: {
      title: "Ativado",
      subtitle: "Crie e mantenha um Ã­ndice local nesta mÃ¡quina",
      footer:
        "Quando ativado, o Happier cria um Ã­ndice local no dispositivo a partir de transcriÃ§Ãµes descriptografadas para facilitar lembranÃ§a e busca rÃ¡pidas.",
    },
    budgets: {
      groupTitle: "OrÃ§amento de disco",
      groupFooter:
        "Limita quanto espaÃ§o em disco o Ã­ndice de memÃ³ria local pode usar (remoÃ§Ã£o best-effort).",
      mbLabel: ({ mb }: { mb: number }) => `${mb} MB`,
      lightTitle: "OrÃ§amento do Ã­ndice leve",
      lightPromptTitle: "OrÃ§amento do Ã­ndice leve",
      lightPromptBody:
        "MB mÃ¡ximos para o Ã­ndice leve (resumos) nesta mÃ¡quina.",
      deepTitle: "OrÃ§amento do Ã­ndice profundo",
      deepPromptTitle: "OrÃ§amento do Ã­ndice profundo",
      deepPromptBody:
        "MB mÃ¡ximos para o Ã­ndice profundo (chunks) nesta mÃ¡quina.",
    },
    privacy: {
      groupTitle: "Privacidade",
      groupFooter:
        "Exclui Ã­ndices derivados locais e caches do modelo ao desativar a busca de memÃ³ria.",
      deleteOnDisableTitle: "Excluir ao desativar",
      deleteOnDisableSubtitle:
        "Remove Ã­ndices e caches locais quando a busca de memÃ³ria estÃ¡ desativada",
    },
    screen: {
      machineLabel: ({ machine }: { machine: string }) => `MÃ¡quina: ${machine}`,
      searchPlaceholder: "Buscar na memÃ³ria",
      enableLocalSearch: "Ativar busca de memÃ³ria local",
      emptyResults: "Ainda nÃ£o hÃ¡ resultados de memÃ³ria",
    },
        status: {
            title: "Estado do Ã­ndice local",
            diskUsageTitle: "Uso em disco",
            disabled: "A busca de memÃ³ria local estÃ¡ desativada nesta mÃ¡quina",
            empty: "A pesquisa de memÃ³ria local estÃ¡ ativada, mas nenhum conteÃºdo pesquisÃ¡vel foi indexado ainda",
            indexing: "A pesquisa de memÃ³ria local estÃ¡ indexando o conteÃºdo das transcriÃ§Ãµes",
            waiting: "A pesquisa de memÃ³ria local estÃ¡ aguardando antes da prÃ³xima indexaÃ§Ã£o",
            error: "A pesquisa de memÃ³ria local precisa de atenÃ§Ã£o",
            readyLight: "O Ã­ndice leve estÃ¡ pronto nesta mÃ¡quina",
            readyDeep: "O Ã­ndice profundo estÃ¡ pronto nesta mÃ¡quina",
            unavailableLight: "O Ã­ndice leve ainda nÃ£o estÃ¡ pronto nesta mÃ¡quina",
            unavailableDeep: "O Ã­ndice profundo ainda nÃ£o estÃ¡ pronto nesta mÃ¡quina",
            diskUsage: ({ lightMb, deepMb }: { lightMb: number; deepMb: number }) => `Light ${lightMb} MB Â· Deep ${deepMb} MB`,
            diskUsageFormatted: ({ light, deep }: { light: string; deep: string }) => `Light ${light} Â· Deep ${deep}`,
            diskUsageUnavailable: "Uso em disco indisponÃ­vel",
            ...memoryEmbeddingsTranslationExtension.status,
            embeddingsTitle: "Runtime de embeddings",
            embeddingsProviderTitle: "Provedor de embeddings",
            embeddingsModelTitle: "Modelo de embeddings",
            embeddingsDisabled: "Os embeddings estÃ£o desativados",
            embeddingsReady: "Os embeddings estÃ£o prontos",
            embeddingsDownloading: "O modelo de embeddings estÃ¡ sendo baixado",
            embeddingsFallback: "Embeddings indisponÃ­veis; usando fallback somente de texto",
            embeddingsUnavailable: "Embeddings indisponÃ­veis",
            embeddingsError: "Falha ao inicializar os embeddings",
            embeddingsProviderLocal: "Modelo local",
            embeddingsProviderOpenAiCompatible: "Endpoint compatÃ­vel com OpenAI",
        },
    machine: {
      title: "MÃ¡quina",
      changeTitle: "Trocar mÃ¡quina",
      noMachine: "Sem mÃ¡quina",
    },
    indexMode: {
      title: "Modo de Ã­ndice",
      footer:
        "O modo leve armazena pequenos fragmentos de resumo. O modo profundo pode encontrar mais, mas usa mais disco.",
      triggerTitle: "Modo",
      options: {
        lightTitle: "Leve (recomendado)",
        lightSubtitle: "Apenas fragmentos de resumo",
        deepTitle: "Profundo",
        deepSubtitle: "Indexar trechos de mensagens localmente",
      },
    },
    backfill: {
      title: "Preenchimento",
      footer:
        "Controla quanto histÃ³rico Ã© indexado ao ativar a memÃ³ria local.",
      triggerTitle: "PolÃ­tica",
      options: {
        newOnlyTitle: "Somente novo (recomendado)",
        newOnlySubtitle: "Indexar apenas conteÃºdo criado apÃ³s ativar",
        last30DaysTitle: "Ãltimos 30 dias",
        last30DaysSubtitle: "Preencher sessÃµes recentes",
        allHistoryTitle: "Todo o histÃ³rico",
        allHistorySubtitle: "Preencher tudo (pode levar tempo)",
      },
    },
    indexContents: {
      groupTitle: "ConteÃºdo do Ã­ndice",
      title: "ConteÃºdo pesquisÃ¡vel",
      subtitle: ({ sessions, lightShards, deepChunks }: { sessions: number; lightShards: number; deepChunks: number }) =>
        `${sessions} sessÃµes Â· ${lightShards} fragmentos leves Â· ${deepChunks} fragmentos profundos`,
    },
    queue: {
      groupTitle: "Preenchimento e fila",
      title: "Fila de indexaÃ§Ã£o",
      subtitle: ({ selected, queued, indexing, indexed, empty, failed, waiting }: { selected: number; queued: number; indexing: number; indexed: number; empty: number; failed: number; waiting: number }) =>
        `${selected} selecionadas Â· ${queued} na fila Â· ${indexing} indexando Â· ${indexed} indexadas Â· ${empty} vazias Â· ${failed} com falha Â· ${waiting} aguardando`,
      workerPhase: ({ phase }: { phase: string }) => `Fase atual: ${phase}`,
    },
    lastRun: {
      groupTitle: "Ãltima indexaÃ§Ã£o",
      title: "Ãltima execuÃ§Ã£o",
      subtitle: ({ considered, processed, semanticRows, failures }: { considered: number; processed: number; semanticRows: number; failures: number }) =>
        `${considered} consideradas Â· ${processed} processadas Â· ${semanticRows} linhas semÃ¢nticas Â· ${failures} falhas`,
    },
    coverage: {
      title: "Cobertura de conteÃºdo",
      footer: "Controla qual conteÃºdo semÃ¢ntico das transcriÃ§Ãµes Ã© indexado nas sessÃµes selecionadas.",
      triggerTitle: "Cobertura",
      options: {
        fullTitle: "Todo o histÃ³rico selecionado",
        fullSubtitle: "Indexar todas as mensagens selecionadas do usuÃ¡rio e do assistente",
        latestMessagesTitle: "Mensagens mais recentes",
        latestMessagesSubtitle: "Indexar um nÃºmero limitado de mensagens semÃ¢nticas recentes por sessÃ£o",
        latestDaysTitle: "Ãltimos dias",
        latestDaysSubtitle: "Indexar mensagens semÃ¢nticas de uma janela recente de dias",
        sinceEnabledTitle: "Desde que foi ativado",
        sinceEnabledSubtitle: "Indexar conteÃºdo criado depois que a memÃ³ria local foi ativada",
      },
    },
    contentPolicy: {
      title: "ConteÃºdo indexado",
      footer: "Mensagens do usuÃ¡rio e do assistente sÃ£o indexadas por padrÃ£o. Detalhes sensÃ­veis do provedor permanecem desativados, a menos que sejam ativados explicitamente.",
      userMessagesTitle: "Mensagens do usuÃ¡rio",
      userMessagesSubtitle: "Incluir prompts e respostas escritos por vocÃª",
      assistantMessagesTitle: "Mensagens do assistente",
      assistantMessagesSubtitle: "Incluir respostas finais do assistente",
      reasoningTitle: "RaciocÃ­nio",
      reasoningSubtitle: "Incluir resumos de raciocÃ­nio somente quando o daemon os oferecer suporte",
      toolSummariesTitle: "Resumos de ferramentas",
      toolSummariesSubtitle: "Incluir resumos sanitizados da atividade de ferramentas",
      toolOutputsTitle: "SaÃ­das brutas de ferramentas",
      toolOutputsSubtitle: "Mantenha desativado, a menos que vocÃª queira intencionalmente que os Ã­ndices locais incluam texto bruto de saÃ­das de ferramentas",
    },
    hints: {
      title: "GeraÃ§Ã£o de dicas de memÃ³ria",
      footer:
        "Controla como os fragmentos de resumo sÃ£o gerados para a pesquisa de memÃ³ria leve.",
      backend: {
        title: "Backend do resumidor",
        promptTitle: "Backend do resumidor",
        promptBody:
          "Digite um id de backend de execution-run (ex.: claude, codex).",
      },
      model: {
        title: "Modelo do resumidor",
        promptTitle: "Modelo do resumidor",
        promptBody: "Digite um id de modelo para repassar ao backend.",
      },
      permissions: {
        triggerTitle: "PermissÃµes do resumidor",
        options: {
          noToolsTitle: "Sem ferramentas (recomendado)",
          noToolsSubtitle: "Resumir apenas texto",
          readOnlyTitle: "Somente leitura",
          readOnlySubtitle:
            "Permitir ferramentas nÃ£o mutantes quando suportadas",
        },
      },
    },
    embeddings: {
      modelTitle: "Modelo de embeddings",
      promptBody: "Insira um id de modelo transformers local.",
      modelPlaceholder: "Xenova/all-MiniLM-L6-v2",
      ...memoryEmbeddingsTranslationExtension.embeddings,
      groupTitle: "Busca vetorial",
      groupFooter:
        "Opcional: melhore o ranqueamento da busca profunda com um modelo local ou seu prÃ³prio endpoint compatÃ­vel com OpenAI.",
      mode: {
        title: "Modo de embeddings",
        options: {
          disabledTitle: "Desativado",
          disabledSubtitle: "Usar ranqueamento somente por texto na busca profunda",
          balancedTitle: "Equilibrado",
          balancedSubtitle: "PredefiniÃ§Ã£o local rÃ¡pida e validada",
          longContextTitle: "Contexto longo",
          longContextSubtitle: "Melhor para trechos maiores de conversa",
          qualityTitle: "Qualidade",
          qualitySubtitle: "PredefiniÃ§Ã£o local de maior custo para avaliaÃ§Ã£o",
          customTitle: "Personalizado",
          customSubtitle: "Escolha seu prÃ³prio provedor e modelo",
        },
      },
      provider: {
        title: "Provedor",
        options: {
          localTitle: "Modelo local",
          localSubtitle: "Gerenciado pelo Happier e baixado no primeiro uso",
          openAiCompatibleTitle: "Endpoint compatÃ­vel com OpenAI",
          openAiCompatibleSubtitle: "Use seu prÃ³prio servidor de embeddings e chave de API",
        },
      },
      notSet: "NÃ£o definido",
      secretSet: "Definido",
      secretNotSet: "NÃ£o definido",
      queryPrefixTitle: "Prefixo da consulta",
      queryPrefixPromptBody: "Prefixo opcional adicionado Ã s buscas do usuÃ¡rio antes de gerar embeddings.",
      documentPrefixTitle: "Prefixo do documento",
      documentPrefixPromptBody: "Prefixo opcional adicionado aos trechos indexados de memÃ³ria antes de gerar embeddings.",
      openAi: {
        baseUrlTitle: "URL base",
        baseUrlPromptBody: "Insira a URL base do endpoint de embeddings compatÃ­vel com OpenAI.",
        modelTitle: "Modelo remoto",
        modelPromptBody: "Insira o id do modelo de embeddings a ser solicitado ao endpoint remoto.",
        apiKeyTitle: "Chave de API",
        apiKeyPromptBody: "Insira a chave de API usada pelo endpoint remoto de embeddings.",
        dimensionsTitle: "DimensÃµes",
        dimensionsPromptBody: "SubstituiÃ§Ã£o opcional da dimensÃ£o de saÃ­da para endpoints que oferecem suporte a isso.",
      },
      advanced: {
        ftsWeightTitle: "Peso do ranqueamento textual",
        ftsWeightPromptBody: "Peso relativo do ranqueamento full-text do SQLite ao combinar resultados.",
        embeddingWeightTitle: "Peso do ranqueamento por embeddings",
        embeddingWeightPromptBody: "Peso relativo da similaridade de embeddings ao combinar resultados.",
      },
    },
  },

  subAgentGuidance: {
    ruleEditor: {
      header: {
        newRule: "Nova regra",
        editRule: "Editar regra",
      },
      enabled: {
        title: "Ativado",
      },
      enabledState: {
        enabled: "Ativado",
        disabled: "Desativado",
      },
      common: {
        noPreference: "Sem preferÃªncia",
      },
      titleField: {
        label: "TÃ­tulo (opcional)",
        placeholder: "ex.: trabalho de UI",
      },
      descriptionField: {
        label: "Quando o agente deve delegar?",
        placeholder: "Descreva quando/como delegarâ¦",
      },
      backendPicker: {
        title: "Backend alvo (opcional)",
        searchPlaceholder: "Pesquisar backends",
        noPreference: {
          subtitle: "Deixe o agente escolher um backend.",
        },
      },
      modelPicker: {
        title: "Modelo alvo (opcional)",
        searchPlaceholder: "Pesquisar modelos",
        noPreference: {
          subtitle: "Deixe o backend escolher um modelo padrÃ£o.",
        },
      },
      intent: {
        title: "IntenÃ§Ã£o sugerida (opcional)",
        noPreference: {
          subtitle: "Deixe o agente decidir a intenÃ§Ã£o.",
        },
        options: {
          review: {
            title: "RevisÃ£o",
            subtitle: "RevisÃ£o de cÃ³digo / achados.",
          },
          plan: {
            title: "Plano",
            subtitle: "Planejamento / arquitetura.",
          },
          delegate: {
            title: "Delegar",
            subtitle: "DelegaÃ§Ã£o / execuÃ§Ã£o.",
          },
        },
      },
      exampleToolCalls: {
        label: "Exemplos de chamadas de ferramenta (opcional, uma por linha)",
        placeholder: "ex.: execution.run.start â¦",
      },
    },
        settings: {
      groupTitle: "Subagentes",
      disabled: {
        footer:
          "Execution runs estÃ¡ desativado. Ative Execution Runs em ConfiguraÃ§Ãµes â Recursos para usar a orientaÃ§Ã£o de delegaÃ§Ã£o.",
        enableExecutionRuns: {
          title: "Ativar Execution Runs",
          subtitle: "Abrir configuraÃ§Ãµes de Recursos",
        },
      },
      footer:
        "As regras sÃ£o anexadas ao prompt do sistema para que o agente principal saiba quando e como vocÃª prefere iniciar execuÃ§Ãµes de subagentes.",
      overview: {
        groupTitle: "VisÃ£o geral",
        footer:
          "Use esta pÃ¡gina para configurar a orientaÃ§Ã£o de subagentes e navegar para configuraÃ§Ãµes relacionadas de provedor, backend e sessÃ£o.",
        explainerTitle: "O que esta pÃ¡gina controla",
        explainerSubtitle:
          "OrientaÃ§Ã£o de delegaÃ§Ã£o para Subagentes, alÃ©m de links para configuraÃ§Ãµes especÃ­ficas de cada provedor.",
        happierStatusTitle: "Subagentes",
        happierStatusEnabledSubtitle:
          "Ativado. VocÃª pode iniciar Subagentes a partir de sessÃµes compatÃ­veis.",
        happierStatusDisabledSubtitle:
          "Desativado. Abra as configuraÃ§Ãµes de Recursos para ativar Subagentes.",
      },
      related: {
        groupTitle: "ConfiguraÃ§Ãµes relacionadas",
        footer:
          "A inicializaÃ§Ã£o e o controle de subagentes tambÃ©m dependem do comportamento da sessÃ£o, dos provedores e dos backends configurados.",
        sessionTitle: "Comportamento da sessÃ£o",
        sessionSubtitle:
          "Envio de mensagens, direcionamento quando ocupado e comportamento de replay/retomada.",
        providersTitle: "Provedores",
        providersSubtitle:
          "ConfiguraÃ§Ãµes especÃ­ficas de autenticaÃ§Ã£o, runtime e agentes de cada provedor.",
        backendsTitle: "CatÃ¡logo ACP",
        backendsSubtitle: "Backends configurados e alvos de inicializaÃ§Ã£o personalizados.",
      },
      enableInjection: {
        title: "InstruÃ§Ãµes de execuÃ§Ãµes do Happier",
        subtitle: "Desativar remove o roteamento nativo primeiro e a mecÃ¢nica de execuÃ§Ãµes do Happier dos prompts de sistema dos agentes de cÃ³digo.",
      },
      notifyParentOnCompletion: { title: 'Notificar o agente pai ao terminar', subtitle: 'Envia ao agente pai um evento de conclusÃ£o estruturado.' },
      characterBudget: {
        title: "Limite de regras personalizadas",
        subtitle: ({ value }: { value: string }) => `${value} caracteres`,
        promptTitle: "Limite de regras personalizadas",
        promptBody: "MÃ¡ximo de caracteres para regras de execuÃ§Ã£o personalizadas no prompt do sistema.",
      },
      rules: {
        groupTitle: "Regras de orientaÃ§Ã£o",
        footerEnabled:
          "Toque em uma regra para editar. O agente usa isso como dicas de delegaÃ§Ã£o.",
        footerDisabled: "Ative a injeÃ§Ã£o para ativar as regras.",
        emptyTitle: "Ainda nÃ£o hÃ¡ regras",
        emptySubtitle: "Adicione uma regra para orientar a delegaÃ§Ã£o.",
        addRuleTitle: "Adicionar regra",
        addRuleSubtitle: "Criar uma nova regra de orientaÃ§Ã£o",
        untitled: "Regra sem tÃ­tulo",
        descriptionFallback: "Descreva quando delegar.",
        tapToEdit: "Toque para editar",
        meta: {
          target: ({ value }: { value: string }) => `Alvo: ${value}`,
          model: ({ value }: { value: string }) => `Modelo: ${value}`,
          intent: ({ value }: { value: string }) => `IntenÃ§Ã£o: ${value}`,
        },
      },
      preview: {
        title: "PrÃ©-visualizaÃ§Ã£o",
        footer:
          "Este Ã© o texto (truncado) anexado ao prompt do sistema.",
        systemPromptLabel: "Prompt do sistema (anexado)",
      },
      providers: {
        claude: {
          title: "Agentes em equipe do Claude",
          footer:
            "O comportamento de subagentes especÃ­fico do provedor continua sendo controlado na tela de configuraÃ§Ãµes do provedor.",
          openTitle: "OpÃ§Ãµes de subagentes do Claude",
          openSubtitle:
            "Gerencie Agent Teams e outros comportamentos de subagentes especÃ­ficos do Claude.",
        },
      },
    },
  },

  settings: {
    title: "ConfiguraÃ§Ãµes",

    // Main settings hub category groups
      profileAndAccount: 'Perfil e conta',
      aiAndAgents: 'IA e agentes',
      sessionsBehavior: 'SessÃµes e comportamento',
      general: 'Geral',
      filesAndSourceControl: 'Arquivos e controle de cÃ³digo-fonte',
      system: 'Sistema',

    // Renamed / promoted items
      sessions: 'SessÃµes',
      transcript: 'TranscriÃ§Ã£o',
      transcriptSubtitle: 'RaciocÃ­nio, renderizaÃ§Ã£o de ferramentas e exibiÃ§Ã£o de cÃ³digo',
      permissions: 'PermissÃµes',
      permissionsSubtitle: 'Modo de permissÃµes e comportamento de aprovaÃ§Ãµes',
    filesSourceControl: 'Arquivos e controle de cÃ³digo-fonte',
    filesSourceControlSubtitle: 'Editor, diffs e integraÃ§Ã£o com controle de cÃ³digo-fonte',
    workspaces: 'EspaÃ§os de trabalho',
    workspacesSubtitle: 'Gerencie workspaces vinculados, locais e checkouts',

    connectedAccounts: "Contas conectadas",
    connectedAccountsDisabled: "Os serviÃ§os conectados estÃ£o desativados.",
    connectAccount: "Conectar conta",
    github: "GitHub",
    machines: "MÃ¡quinas",
    features: "Recursos",
    social: "Rede social",
    account: "Conta",
    accountSubtitle: "Gerencie os detalhes da sua conta",
    addYourPhone: "Adicionar seu telefone",
    addYourPhoneSubtitle: "Mostre um cÃ³digo QR para entrar no seu telefone",
    addMachine: "Adicionar uma mÃ¡quina",
    machineSetupCurrentMachineTitle: "Este computador",
    machineSetupCurrentMachineSubtitle: "Inicialize o Happier diretamente neste dispositivo",
    machineSetupAdoptExistingTitle: "Adotar instalaÃ§Ã£o existente",
    machineSetupAdoptExistingSubtitle: "Use uma configuraÃ§Ã£o existente do daemon/serviÃ§o neste computador",
    machineSetupAdoptExistingProgressTitle: "Verificando instalaÃ§Ã£o existente",
    machineSetupAdoptExistingNotReady: "Nenhuma instalaÃ§Ã£o pronta encontrada. Inicie a configuraÃ§Ã£o neste computador.",
    machineSetupSshMachineTitle: "MÃ¡quina remota via SSH",
    machineSetupSshMachineSubtitle: "Conecte uma dev box, VM ou servidor com SSH",
    machineSetupStagesTitle: "O que acontece",
    machineSetupStageConnect: "Conectar e validar o acesso",
    machineSetupStageInstall: "Instalar o Happier e emparelhar a mÃ¡quina",
    machineSetupStageFinish: "Concluir a configuraÃ§Ã£o no terminal integrado",
    machineSetupComingSoon: "A inicializaÃ§Ã£o de mÃ¡quinas estarÃ¡ disponÃ­vel em breve.",
    machineSetupTaskWaitingForInput: "Aguardando entrada",
    machineSetupRemoteSshTargetLabel: "Destino SSH",
    machineSetupRemoteSshAgentAuthLabel: "Usar agente SSH",
    machineSetupRemoteSshKeyFileAuthLabel: "Usar arquivo de identidade",
    machineSetupRemoteSshIdentityFileLabel: "Caminho do arquivo de identidade",
    machineSetupRemoteRelayRuntimeLabel: "Instalar tambÃ©m o runtime do Relay na mÃ¡quina remota",
    machineSetupRemoteRelayRuntimeTitle: "Runtime remoto do Relay",
    machineSetupRemoteRelayRuntimeReadyTitle: "Pronto na mÃ¡quina remota",
    machineSetupRemoteRelayRuntimeReadySubtitle: "O runtime do Relay foi instalado durante a configuraÃ§Ã£o por SSH. Use a URL do Relay remoto nas prÃ³ximas etapas de rede dessa mÃ¡quina.",
    machineSetupRemoteRelayRuntimeUrlTitle: "URL do Relay remoto",
    machineSetupRemoteRelayKeepCurrentTitle: "Manter o Relay atual",
    machineSetupRemoteRelayKeepCurrentSubtitle: "Salve esta URL do Relay sem alternar.",
    machineSetupRemoteRelaySwitchTitle: "Alternar para este Relay",
    machineSetupRemoteRelaySwitchSubtitle: "Alterne agora e continue a configuraÃ§Ã£o com o novo Relay.",
    machineSetupRemoteRelaySwitchConfirmTitle: "Alternar Relay?",
    machineSetupRemoteRelaySwitchConfirmBody: ({ relayUrl }: { relayUrl: string }) =>
      `Alternar o Happier para ${relayUrl} e continuar a configuraÃ§Ã£o?`,
    machineSetupRemotePromptTrustAction: "Confiar na chave do host",
    machineSetupRemotePromptReplaceAction: "Substituir a chave salva",
    machineSetupRemotePromptApproveAction: "Aprovar pareamento",
    localRelayRuntime: {
      title: 'Runtime local do Relay',
      statusTitle: "Estado",
      statusChecking: 'Verificando o runtime local do Relay',
      statusNotInstalled: 'Ainda nÃ£o instalado neste computador',
      statusStopped: 'Instalado, mas no momento nÃ£o estÃ¡ em execuÃ§Ã£o',
      statusRunningHealthy: 'Em execuÃ§Ã£o e respondendo normalmente',
      statusRunningNeedsAttention: 'Em execuÃ§Ã£o, mas as verificaÃ§Ãµes de saÃºde precisam de atenÃ§Ã£o',
      versionTitle: 'VersÃ£o instalada',
      relayUrlTitle: 'URL local do Relay',
      installOrUpdateAction: 'Instalar ou atualizar o runtime do Relay',
      startAction: 'Iniciar o runtime do Relay',
      stopAction: 'Parar o runtime do Relay',
      refreshAction: 'Atualizar o estado do Relay',
      footer: 'Gerencie o Relay self-hosted que estÃ¡ em execuÃ§Ã£o neste computador antes de conectar outros dispositivos.',
      progressTitle: 'Atualizando o runtime local do Relay',
      progressStepInspect: 'Inspecionar o runtime local do Relay',
      progressStepHealth: 'Verificar a saÃºde do Relay',
      progressStepInstall: 'Instalar o runtime do Relay',
      progressStepStart: 'Iniciar o runtime do Relay',
      progressStepStop: 'Parar o runtime do Relay',
    },
    localTailscale: {
      title: 'Acesso privado com Tailscale',
      statusTitle: "Estado",
      statusUnavailable: 'Primeiro inicie o runtime local do Relay',
      statusIdle: 'Ainda nÃ£o ativado',
      statusWorking: 'Configurando acesso privado seguro',
      statusReady: 'Pronto para uso a partir de outros dispositivos do tailnet',
      statusInstallRequired: 'Instale o Tailscale para continuar',
      statusLoginRequired: 'FaÃ§a login no Tailscale para continuar',
      statusNeedsApproval: 'Aguardando aprovaÃ§Ã£o do Tailscale',
      shareableUrlTitle: 'URL privada compartilhÃ¡vel',
      approvalTitle: 'AprovaÃ§Ã£o necessÃ¡ria',
      approvalSubtitle: 'Conclua o fluxo de aprovaÃ§Ã£o do Tailscale e volte aqui.',
      installTitle: 'InstalaÃ§Ã£o necessÃ¡ria',
      installSubtitle: 'Instale o Tailscale e volte aqui.',
      loginTitle: 'Login necessÃ¡rio',
      loginSubtitle: 'Conclua o login no Tailscale e volte aqui.',
      enableAction: 'Ativar acesso privado com Tailscale',
      refreshAction: 'Verificar novamente o acesso privado',
      openApprovalAction: 'Abrir aprovaÃ§Ã£o do Tailscale',
      openInstallAction: 'Abrir download do Tailscale',
      openLoginAction: 'Abrir login do Tailscale',
      footer: 'Isso mantÃ©m o acesso privado dentro do tailnet. Seu telefone ou outro computador tambÃ©m precisam entrar no mesmo tailnet.',
      progressTitle: 'Configurando o acesso seguro do Tailscale',
      progressStepDetect: 'Verificar disponibilidade do Tailscale',
      progressStepInstall: 'Instalar Tailscale',
      progressStepLogin: 'Entrar no Tailscale',
      progressStepServeEnable: 'Ativar o acesso privado ao Relay',
      progressStepVerifyUrl: 'Verificar a URL compartilhÃ¡vel',
    },
    systemTaskStepPrepare: "Preparar tarefa",
    systemTaskStepInstallRuntime: "Instalar runtime",
    systemTaskStepFinish: "Concluir configuraÃ§Ã£o",
    systemTaskCurrentStepLabel: "Etapa atual",
    systemTaskLatestUpdateLabel: "Ãltima atualizaÃ§Ã£o",
    systemTaskBridgeUnavailable: "As tarefas do sistema ainda nÃ£o estÃ£o disponÃ­veis nesta build.",
    systemTaskStartFailed: "NÃ£o foi possÃ­vel iniciar a tarefa do sistema.",
    appearance: "AparÃªncia",
    appearanceSubtitle: "Personalize a aparÃªncia do aplicativo",
    voiceAssistant: "Assistente de voz",
    voiceAssistantSubtitle: "Configure as preferÃªncias de interaÃ§Ã£o por voz",
    memorySearch: "Pesquisa de memÃ³ria local",
    memorySearchSubtitle: "Pesquise em conversas anteriores (no dispositivo)",
    notifications: "NotificaÃ§Ãµes",
    notificationsSubtitle: "PreferÃªncias de notificaÃ§Ãµes push",
    attachments: "Anexos",
    attachmentsSubtitle: "PreferÃªncias de upload de arquivos",
    sourceControl: "Controle de versÃ£o",
    sourceControlSubtitle: "EstratÃ©gia de commits e comportamento do backend",
    automations: "AutomaÃ§Ãµes",
    automationsSubtitle: "Gerencie sessÃµes agendadas e execuÃ§Ãµes recorrentes",
    executionRunsSubtitle: "ExecuÃ§Ãµes em vÃ¡rias mÃ¡quinas",
    connectedServices: "ServiÃ§os conectados",
    connectedServicesSubtitle: "Assinaturas Claude/Codex e perfis OAuth",
    channelBridges: "Pontes de canais",
    channelBridgesSubtitle: "Conecte chats externos (Telegram) Ã s sessÃµes",
    featuresTitle: "Recursos",
    featuresSubtitle: "Ativar ou desativar recursos do aplicativo",
    pets: "Mascotes",
    petsSubtitle: "Escolha Blink e mascotes companheiras do dispositivo",
    developer: "Desenvolvedor",
    developerTools: "Ferramentas de desenvolvedor",
    about: "Sobre",
    actionsSettingsAboutSubtitle:
      "Ative ou desative aÃ§Ãµes globalmente, por superfÃ­cie (UI/voz/MCP) e por posicionamento (onde aparecem na interface). AÃ§Ãµes desativadas sÃ£o bloqueadas (fail-closed) em tempo de execuÃ§Ã£o.",
    aboutFooter:
      "Happier Coder Ã© um cliente mÃ³vel para Codex e Claude Code. Usa criptografia de ponta a ponta por padrÃ£o, com restauraÃ§Ã£o da conta nos seus outros dispositivos. NÃ£o Ã© afiliado Ã  Anthropic.",
    whatsNew: "Novidades",
    whatsNewSubtitle: "Veja as atualizaÃ§Ãµes e melhorias mais recentes",
    reportIssue: "Relatar um problema",
    privacyPolicy: "PolÃ­tica de privacidade",
    termsOfService: "Termos de serviÃ§o",
    rateUs: "Avalie o Happier",
    rateUsSubtitle: "Se vocÃª gosta do app, uma avaliaÃ§Ã£o rÃ¡pida ajuda muito",
    eula: "EULA",
    supportUs: "Nos apoie",
    supportUsSubtitlePro: "Obrigado pelo seu apoio!",
    supportUsSubtitle: "Apoie o desenvolvimento do projeto",
    scanQrCodeToAuthenticate: "Escaneie o QR para conectar o terminal",
    githubConnected: ({ login }: { login: string }) =>
      `Conectado como @${login}`,
    connectGithubAccount: "Conecte sua conta GitHub",
    claudeAuthSuccess: "Conectado ao Claude com sucesso",
    exchangingTokens: "Trocando tokens...",
    usage: "Uso",
    usageSubtitle: "Visualizar uso da API e custos",
    profiles: "Perfis",
    profilesSubtitle: "Gerenciar perfis de ambiente e variÃ¡veis",
    secrets: "Segredos",
    secretsSubtitle:
      "Gerencie os segredos salvos (nÃ£o serÃ£o exibidos novamente apÃ³s o envio)",
    terminal: "Terminal (CLI)",
    session: "SessÃ£o",
    sessionSubtitleTmuxEnabled: "Tmux ativado",
    sessionSubtitleMessageSendingAndTmux: "Envio de mensagens e tmux",
        actionsSubtitle: "Escolha onde cada aÃ§Ã£o aparece no app, na voz e nas integraÃ§Ãµes.",
    prompts: "Prompts e habilidades",
    promptsSubtitle: "Biblioteca de prompts, modelos e pilhas",
    servers: "RelÃ©s",
    serversSubtitle: "Relays salvos, grupos e padrÃµes",
			    systemStatus: "Status do sistema",
			    systemStatusSubtitle: "Relays, conta, mÃ¡quinas, daemon",
		    mcpServers: "Servidores MCP",
		    mcpServersSubtitle: "Gerencie servidores MCP e vÃ­nculos",
		    mcpServersComingSoon: "As configuraÃ§Ãµes de servidores MCP estarÃ£o disponÃ­veis em breve.",
		    mcpServersStrictMode: "Modo estrito",
		    mcpServersStrictModeSubtitle: "Falhar com bloqueio quando as configuraÃ§Ãµes do servidor MCP forem invÃ¡lidas.",
		    mcpServersCatalogTitle: "CatÃ¡logo",
		    mcpServersUnnamed: "Servidor sem nome",
		    mcpServersEmptyTitle: "Ainda nÃ£o hÃ¡ servidores MCP",
		    mcpServersEmptySubtitle: "Adicione servidores MCP para usÃ¡-los nas sessÃµes.",
		    mcpServersAddServer: "Adicionar servidor",
		    mcpServersAddServerSubtitle: "Criar uma nova entrada de servidor MCP",
		    mcpServersEditorTitle: "Servidor MCP",
		    mcpServersPickSecretTitle: "Escolher um segredo",
		    mcpServersPickSecretNoneSubtitle: "Nenhum segredo selecionado",
		    mcpServersEditorBasics: "BÃ¡sico",
		    mcpServersEditorStdio: "Entrada/saÃ­da padrÃ£o",
		    mcpServersEditorRemote: "Remoto",
		    mcpServersEditorBindings: "VÃ­nculos",
		    mcpServersFieldName: "Nome",
		    mcpServersFieldTitle: "TÃ­tulo",
		    mcpServersFieldTitlePlaceholder: "TÃ­tulo de exibiÃ§Ã£o opcional",
		    mcpServersFieldTransport: "Transporte",
		    mcpServersFieldCommand: "Comando",
		    mcpServersFieldArgs: "Argumentos",
		    mcpServersFieldUrl: "URL",
		    mcpServersBindingTitle: "VÃ­nculo",
		    mcpServersBindingEnabled: "Ativado",
		    mcpServersBindingEnabledSubtitle: "Ative ou desative este vÃ­nculo",
		    mcpServersBindingTarget: "Destino",
		    mcpServersBindingTargetSubtitle: "Onde este servidor fica disponÃ­vel",
		    mcpServersBindingMachine: "MÃ¡quina",
		    mcpServersBindingMachineSubtitle: "Selecione uma mÃ¡quina",
		    mcpServersBindingDeleteSubtitle: "Remover este vÃ­nculo",
		    mcpServersBindingTargetAllMachines: "Todas as mÃ¡quinas",
		    mcpServersBindingTargetMachine: ({ machine }: { machine: string }) => `MÃ¡quina: ${machine}`,
		    mcpServersBindingTargetWorkspace: ({ machine, path }: { machine: string; path: string }) =>
		      `EspaÃ§o de trabalho: ${machine} â¢ ${path}`,
		    mcpServersBindingTargetAllMachinesSubtitle: "Ativar em todas as mÃ¡quinas",
		    mcpServersBindingTargetMachineTitle: "MÃ¡quina",
		    mcpServersBindingTargetMachineSubtitle: "Ativar em uma Ãºnica mÃ¡quina",
		    mcpServersBindingTargetWorkspaceTitle: "EspaÃ§o de trabalho",
		    mcpServersBindingTargetWorkspaceSubtitle: "Ativar apenas para um caminho especÃ­fico de espaÃ§o de trabalho",
		    mcpServersValidationFailed: "As configuraÃ§Ãµes do servidor MCP sÃ£o invÃ¡lidas.",
		    mcpServersServerNotFound: "Servidor nÃ£o encontrado.",
		    mcpServersBindingsEmptyTitle: "Ainda nÃ£o hÃ¡ vÃ­nculos",
		    mcpServersBindingsEmptySubtitle: "Adicione um vÃ­nculo para usar este servidor.",
		    mcpServersAddBinding: "Adicionar vÃ­nculo",
		    mcpServersAddBindingSubtitle: "Ativar este servidor para mÃ¡quinas ou workspaces",
		    mcpServersSaveDisabledSubtitle: "NÃ£o hÃ¡ alteraÃ§Ãµes para salvar.",
		    mcpServersDeleteTitle: "Excluir servidor MCP?",
		    mcpServersDeleteConfirm: ({ name }: { name: string }) => `Excluir "${name}"?`,
		    mcpServersDeleteSubtitle: "Remover este servidor do seu catÃ¡logo",
		    mcpServersNoMachineSelected: "Nenhuma mÃ¡quina selecionada",
		    mcpServersDetectedTitle: "Detectado nas configuraÃ§Ãµes dos provedores",
		    mcpServersDetectedMachineTitle: "MÃ¡quina",
		    mcpServersDetectedRefreshTitle: "Atualizar servidores detectados",
		    mcpServersDetectedRefreshSubtitle: "Examinar os arquivos de configuraÃ§Ã£o dos provedores nesta mÃ¡quina",
		    mcpServersDetectedWarningsTitle: "Avisos de detecÃ§Ã£o",
		    mcpServersDetectedEmptyTitle: "Nenhum servidor MCP detectado",
		    mcpServersDetectedEmptySubtitle: "Clique em atualizar para examinar as configuraÃ§Ãµes do Claude/Codex/OpenCode.",
		    mcpServersImportTitle: "Importar servidor MCP?",
		    mcpServersImportConfirm: ({ provider, name }: { provider: string; name: string }) =>
		      `Importar "${name}" de ${provider}?`,
		    mcpServersImportAction: "Importar",
		    mcpServersBindingSummaryAllMachines: "Todas as mÃ¡quinas",
		    mcpServersBindingSummaryMachines: ({ count }: { count: number }) =>
		      `${count} mÃ¡quina${count === 1 ? "" : "s"}`,
		    mcpServersBindingSummaryWorkspaces: ({ count }: { count: number }) =>
		      `${count} espaÃ§o${count === 1 ? " de trabalho" : "s de trabalho"}`,
		    mcpServersBindingSummaryNone: "Sem vÃ­nculo",
		    mcpServersPickWorkspaceTitle: "Escolher uma raiz de espaÃ§o de trabalho",
		    mcpServersBindingWorkspaceRootTitle: "Raiz do espaÃ§o de trabalho",
		    mcpServersBindingOverridesTitle: "SubstituiÃ§Ãµes",
		    mcpServersBindingOverridesNone: "Sem substituiÃ§Ãµes",
		    mcpServersBindingOverridesCount: ({ count }: { count: number }) =>
		      `${count} substituiÃ§Ã£o${count === 1 ? "" : "Ãµes"}`,
		    mcpServersEditorEnv: "Ambiente",
		    mcpServersEnvAdd: "Adicionar variÃ¡vel de ambiente",
		    mcpServersEnvAddSubtitle: "Defina variÃ¡veis de ambiente para este servidor",
		    mcpServersEnvEmptyTitle: "Sem variÃ¡veis de ambiente",
		    mcpServersEnvEmptySubtitle: "Adicione variÃ¡veis de ambiente ou use Segredos salvos.",
		    mcpServersEditorHeaders: "CabeÃ§alhos",
		    mcpServersHeadersAdd: "Adicionar cabeÃ§alho",
		    mcpServersHeadersAddSubtitle: "Defina cabeÃ§alhos HTTP/SSE para este servidor",
		    mcpServersHeadersEmptyTitle: "Sem cabeÃ§alhos",
		    mcpServersHeadersEmptySubtitle: "Adicione cabeÃ§alhos se o servidor exigir autenticaÃ§Ã£o.",
		    mcpServersEnvEditorTitle: "Editar variÃ¡vel de ambiente",
		    mcpServersHeadersEditorTitle: "Editar cabeÃ§alho",
		    mcpServersEnvKeyLabel: "Nome da variÃ¡vel de ambiente",
		    mcpServersEnvKeyPlaceholder: "API_KEY",
		    mcpServersHeaderKeyLabel: "Nome do cabeÃ§alho",
		    mcpServersHeaderKeyPlaceholder: "Authorization",
		    mcpServersValueSourceTitle: "Origem do valor",
		    mcpServersArgsPlaceholder: "--flag\nvalue",
		    mcpServersValueSourceLiteral: "Valor literal",
		    mcpServersValueSourceLiteralSubtitle: "Armazene um valor (com suporte a templates ${VAR})",
		    mcpServersValueSourceSavedSecret: "Segredo salvo",
		    mcpServersValueSourceSavedSecretNamed: ({ name }: { name: string }) => `Segredo salvo: ${name}`,
		    mcpServersValueSourceSavedSecretSubtitle: "Referencie um Segredo salvo",
		    mcpServersValueLiteralLabel: "Valor",
		    mcpServersValueLiteralPlaceholder: "Valor ou ${ENV_VAR}",
		    mcpServersValueSecretLabel: "Segredo salvo",
		    mcpServersValueSecretSelect: "Selecionar segredo",
		    mcpServersValueSecretSelectSubtitle: "Escolha um Segredo salvo",
		    mcpServersKeyInvalid: "A chave Ã© invÃ¡lida.",
		    mcpServersKeyAlreadyExists: "A chave jÃ¡ existe.",
		    mcpServersOverridesStdioTitle: "SubstituiÃ§Ãµes de Stdio",
		    mcpServersOverridesCommandTitle: "Substituir comando",
		    mcpServersOverridesCommandSubtitle: "Usar um comando diferente para este vÃ­nculo",
		    mcpServersOverridesArgsTitle: "Substituir argumentos",
		    mcpServersOverridesArgsSubtitle: "Usar argumentos diferentes para este vÃ­nculo (em branco = argumentos vazios)",
		    mcpServersOverridesRemoteTitle: "SubstituiÃ§Ãµes remotas",
		    mcpServersOverridesUrlTitle: "Substituir URL",
		    mcpServersOverridesUrlSubtitle: "Usar uma URL diferente para este vÃ­nculo",
		    mcpServersOverridesEnvPatchTitle: "Patch de ambiente",
		    mcpServersOverridesEnvPatchEmptyTitle: "Sem substituiÃ§Ãµes de ambiente",
		    mcpServersOverridesEnvPatchEmptySubtitle: "Adicione substituiÃ§Ãµes ou exclusÃµes para variÃ¡veis de ambiente.",
		    mcpServersOverridesHeadersPatchTitle: "Patch de cabeÃ§alhos",
		    mcpServersOverridesHeadersPatchEmptyTitle: "Sem substituiÃ§Ãµes de cabeÃ§alhos",
		    mcpServersOverridesHeadersPatchEmptySubtitle: "Adicione substituiÃ§Ãµes ou exclusÃµes para cabeÃ§alhos.",
		    mcpServersOverridesDeleteValue: "Excluir esta chave neste vÃ­nculo",
		    mcpServersOverridesEnvPatchAddTitle: "Adicionar substituiÃ§Ã£o de ambiente",
		    mcpServersOverridesEnvPatchAddSubtitle: "Defina ou substitua uma variÃ¡vel de ambiente para este vÃ­nculo",
		    mcpServersOverridesEnvPatchDeleteTitle: "Excluir chave de ambiente",
		    mcpServersOverridesEnvPatchDeleteSubtitle: "Remova uma variÃ¡vel de ambiente deste vÃ­nculo",
		    mcpServersOverridesHeadersPatchAddTitle: "Adicionar substituiÃ§Ã£o de cabeÃ§alho",
		    mcpServersOverridesHeadersPatchAddSubtitle: "Defina ou substitua um cabeÃ§alho para este vÃ­nculo",
		    mcpServersOverridesHeadersPatchDeleteTitle: "Excluir chave de cabeÃ§alho",
		    mcpServersOverridesHeadersPatchDeleteSubtitle: "Remova um cabeÃ§alho deste vÃ­nculo",
		    mcpServersOverridesDeleteEnvTitle: "Excluir chave de ambiente",
		    mcpServersOverridesDeleteEnvPrompt: "Insira o nome da variÃ¡vel de ambiente a excluir deste vÃ­nculo.",
		    mcpServersOverridesDeleteHeaderTitle: "Excluir chave de cabeÃ§alho",
		    mcpServersOverridesDeleteHeaderPrompt: "Insira o nome do cabeÃ§alho a excluir deste vÃ­nculo.",
		    mcpServersOverridesCommandRequired: "A substituiÃ§Ã£o de comando estÃ¡ ativada, mas vazia.",
		    mcpServersOverridesUrlRequired: "A substituiÃ§Ã£o de URL estÃ¡ ativada, mas vazia.",
		    mcpServersTestTitle: "Teste",
		    mcpServersTestFooter: "Executa na mÃ¡quina selecionada. Nenhum segredo Ã© mostrado nos resultados.",
		    mcpServersTestMachineTitle: "Testar na mÃ¡quina",
		    mcpServersTestBindingTitle: "Usar vÃ­nculo",
		    mcpServersTestNoBinding: "Sem vÃ­nculo",
		    mcpServersTestNoBindingSubtitle: "Testar sem substituiÃ§Ãµes do vÃ­nculo",
		    mcpServersTestDirectoryTitle: "DiretÃ³rio de trabalho",
		    mcpServersTestDirectorySubtitle: "Toque para definir um diretÃ³rio",
		    mcpServersTestDirectoryPrompt: "Insira o diretÃ³rio de trabalho para o teste.",
		    mcpServersTestRunTitle: "Testar servidor",
		    mcpServersTestRunSubtitle: "Conectar e listar ferramentas",
		    mcpServersTestResultOkTitle: "Teste concluÃ­do com sucesso",
		    mcpServersTestResultOkSubtitle: ({
		      toolCount,
		      durationMs,
		    }: {
		      toolCount: number;
		      durationMs: number;
		    }) => `${toolCount} ferramentas Â· ${durationMs}ms`,
		    mcpServersTestResultErrorTitle: "Teste falhou",
        ...mcpServersUxTranslationExtension,
        ...acpCatalogTranslationExtension.settings,

		    // Dynamic settings messages
		    accountConnected: ({ service }: { service: string }) =>
		      `Conta ${service} conectada`,
    machineStatus: ({
      name,
      status,
    }: {
      name: string;
      status: "online" | "offline";
    }) => `${name} estÃ¡ ${status === "online" ? "online" : "offline"}`,
		  featureToggled: ({
		      feature,
		      enabled,
		    }: {
		      feature: string;
		      enabled: boolean;
		    }) => `${feature} ${enabled ? "ativado" : "desativado"}`,
		  },

	  systemStatus: {
	    sections: {
	      application: "AplicaÃ§Ã£o",
	      updates: "AtualizaÃ§Ãµes",
	      appHealth: "SaÃºde do app e sincronizaÃ§Ã£o",
	      currentServer: "Relay atual",
      identity: "Identidade conectada",
      configuredServers: "Relays configurados",
      machinesActiveServer: "MÃ¡quinas (relay ativo)",
      machinesOtherServer: ({ server }: { server: string }) => `MÃ¡quinas (${server})`,
      actions: "AÃ§Ãµes",
    },
    application: {
      appVersion: "VersÃ£o do app",
      nativeVersion: "VersÃ£o nativa",
      buildNumber: "NÃºmero da build",
      applicationId: "ID do aplicativo",
      updateChannel: "Canal de atualizaÃ§Ã£o",
      updateId: "ID da atualizaÃ§Ã£o atual",
      runtimeVersion: "VersÃ£o de runtime",
      updateCreatedAt: "Data da atualizaÃ§Ã£o atual",
      launchSource: "Origem da inicializaÃ§Ã£o",
      launchSourceEmbedded: "BinÃ¡rio nativo incorporado",
      launchSourceOta: "AtualizaÃ§Ã£o OTA baixada",
      launchSourceUnknown: "Desconhecido",
    },
    updates: {
      otaStatus: "Status OTA",
      lastChecked: "Ãltima verificaÃ§Ã£o",
      openStore: "Abrir atualizaÃ§Ã£o da loja",
      available: "DisponÃ­vel",
      checkNow: "Verificar agora",
      checkNowSubtitle: "Verifique manualmente se hÃ¡ uma OTA mais nova no canal atual.",
      applyNow: "Aplicar atualizaÃ§Ã£o agora",
      disabled: "Desativado",
      applying: "Aplicando atualizaÃ§Ã£o",
      readyToApply: "Pronta para aplicar",
      downloading: "Baixando",
      downloadingProgress: ({ progress }: { progress: string }) => `Baixando (${progress})`,
      checking: "Verificando",
      error: "Erro",
      upToDate: "Atualizado",
      unknown: "Desconhecido",
    },
    ui: {
      dataReady: "Dados prontos",
      realtime: "Tempo real",
      socket: "Socket (WebSocket)",
      socketLastError: ({ error }: { error: string }) => `Ãltimo erro: ${error}`,
      lastSync: "Ãltima sincronizaÃ§Ã£o",
    },
    server: {
      activeServer: "Relay ativo",
    },
    identity: {
      accountId: "ID da conta",
      username: "Nome de usuÃ¡rio",
    },
    servers: {
      noneConfigured: "Nenhum relay configurado",
      active: "Ativo",
    },
    machines: {
      none: "Nenhuma mÃ¡quina",
      status: ({ status }: { status: string }) => `Status: ${status}`,
    },
    machine: {
      unknownHost: "MÃ¡quina desconhecida",
      online: "Conectada",
      offline: "Desconectada",
      fetchDoctorSnapshot: {
        loading: "Buscando relay/conta do daemonâ¦",
        invalid: "NÃ£o foi possÃ­vel ler o doctor snapshot da mÃ¡quina",
      },
      daemonAttributionUnknown: "Relay/conta do daemon: desconhecido",
      daemonAttribution: ({ serverUrl, accountId }: { serverUrl: string; accountId: string }) =>
        `Daemon: ${serverUrl} â¢ ${accountId}`,
      daemonAttributionAge: ({ age }: { age: string }) => `Ãltima verificaÃ§Ã£o: ${age}`,
      cliVersionBullet: ({ version }: { version: string }) => ` â¢ v${version}`,
    },
    mismatch: "IncompatÃ­vel",
    time: {
      secondsAgo: ({ count }: { count: number }) => `hÃ¡ ${count}s`,
      minutesAgo: ({ count }: { count: number }) => `hÃ¡ ${count}m`,
      hoursAgo: ({ count }: { count: number }) => `hÃ¡ ${count}h`,
      daysAgo: ({ count }: { count: number }) => `hÃ¡ ${count}d`,
    },
    actions: {
      runDiagnosis: "Executar diagnÃ³stico",
      runDiagnosisSubtitle: "Detecta incompatibilidades de relay/conta/daemon",
      refreshMachineAttribution: "Atualizar atribuiÃ§Ã£o do daemon",
      refreshMachineAttributionSubtitle: "Busca relay/conta do daemon para algumas mÃ¡quinas online",
      copyJson: "Copiar JSON de Status do sistema",
      copyJsonSubtitle: "Compartilhe um snapshot redigido para suporte",
    },
  },

  diagnosis: {
    title: "DiagnÃ³stico",
    sections: {
      overview: "VisÃ£o geral",
      actions: "AÃ§Ãµes",
      pasteDoctorJson: "Colar CLI doctor JSON",
      machineRuns: "ExecuÃ§Ãµes nas mÃ¡quinas",
      serverProbe: "Teste do servidor",
      findings: "Achados",
    },
    overview: {
      activeServer: "Relay ativo",
      account: "Conta",
      onlineMachines: "MÃ¡quinas online (servidor ativo)",
      cachedAttribution: ({ count }: { count: number }) => `${count} doctor snapshot(s) em cache disponÃ­vel(is)`,
    },
    actions: {
      run: "Executar diagnÃ³stico",
      runSubtitle: "Verifica servidor, conta, mÃ¡quinas e alvo do daemon",
      copyReport: "Copiar relatÃ³rio de diagnÃ³stico",
      copyReportSubtitle: "Copie um relatÃ³rio JSON redigido para suporte",
    },
    pasteDoctorJson: {
      footer: "Dica: execute `happier doctor --json` no seu computador e cole aqui.",
      placeholder: '{ "capturedAt": "...", ... }',
      parse: "Validar JSON colado",
      ok: "O doctor JSON colado parece vÃ¡lido.",
      helper: "Opcional: cole doctor JSON para diagnosticar incompatibilidades quando a mÃ¡quina nÃ£o Ã© acessÃ­vel.",
      error: ({ error }: { error: string }) => `Doctor JSON invÃ¡lido: ${error}`,
    },
    machine: {
      invalidDoctorSnapshot: "A mÃ¡quina retornou um doctor snapshot invÃ¡lido",
    },
    machineRuns: {
      none: "Nenhuma mÃ¡quina online disponÃ­vel",
      idle: "Ocioso",
      loading: "Executandoâ¦",
      ready: "Pronto",
      error: "Erro",
    },
    serverProbe: {
      title: "DiagnÃ³stico do servidor",
      httpError: ({ status }: { status: string }) => `HTTP ${status}`,
    },
    findings: {
      notRun: "Execute o diagnÃ³stico para ver resultados",
      notRunSubtitle: "Isso executa verificaÃ§Ãµes seguras e redigidas (sem logs, a menos que vocÃª inclua diagnÃ³sticos em um relatÃ³rio).",
      none: "Nenhum problema detectado",
      noneSubtitle: "Se o problema persistir, envie um bug report com diagnÃ³sticos.",
      code: ({ code }: { code: string }) => `CÃ³digo: ${code}`,
      generic: {
        subtitle: ({ code }: { code: string }) => `Detalhes para ${code}`,
        steps: {
          reportIssue: "Envie um bug report e inclua este relatÃ³rio de diagnÃ³stico.",
        },
      },
      serverMismatch: {
        title: "Incompatibilidade de servidor (UI vs daemon)",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ Daemon: ${machine}`,
        steps: {
          chooseAccount: "Decida qual servidor/conta vocÃª quer usar.",
          switchUiServer: "Alinhe a UI e o daemon para o mesmo servidor.",
          restartDaemon: "Reinicie o daemon apontando para o servidor correto e tente novamente.",
        },
      },
      serverMismatchPasted: {
        title: "Incompatibilidade de servidor (UI vs colado)",
        subtitle: ({ ui, pasted }: { ui: string; pasted: string }) => `UI: ${ui} â¢ Colado: ${pasted}`,
      },
      settingsMismatch: {
        title: "Incompatibilidade entre settings do CLI e servidor resolvido",
        subtitle: ({ settings, resolved }: { settings: string; resolved: string }) => `settings.json: ${settings} â¢ resolvido: ${resolved}`,
      },
      accountMismatch: {
        title: "Incompatibilidade de conta (UI vs daemon)",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ Daemon: ${machine}`,
        steps: {
          signInSameAccount: "Garanta que UI e CLI estejam na mesma conta no mesmo servidor.",
          cliReauth: "No CLI: saia e autentique novamente no servidor correto.",
        },
      },
      machineMissingAccount: {
        title: "A mÃ¡quina nÃ£o possui informaÃ§Ãµes de conta",
      },
      noOnlineMachines: {
        title: "Nenhuma mÃ¡quina online",
        steps: {
          startDaemon: "Inicie o daemon (e garanta que ele continue rodando).",
          checkNetwork: "Verifique a rede e tente novamente.",
        },
      },
      serverDiagnosticsDisabled: {
        title: "DiagnÃ³stico do servidor desativado",
        steps: {
          ok: "Isso Ã© normal se o servidor tiver diagnÃ³sticos desativados.",
        },
      },
      serverAuthError: {
        title: "Erro de autenticaÃ§Ã£o do servidor (401)",
      },
      serverUnreachable: {
        title: "Servidor inacessÃ­vel",
        steps: {
          checkServerUrl: "Verifique a URL do servidor e a conectividade de rede.",
          tryAgain: "Tente novamente em instantes.",
        },
      },
      serverHttpError: {
        title: "Erro HTTP no diagnÃ³stico do servidor",
        subtitle: ({ status }: { status: string }) => `O servidor respondeu com ${status}`,
      },
      activeServerNotInProfiles: {
        title: "Servidor ativo nÃ£o encontrado nos perfis salvos",
      },
      multipleServers: {
        title: "VÃ¡rios servidores detectados entre as mÃ¡quinas",
      },
    },
  },

  connectedServices: {
    importAccounts: {
        unknownResult: "O resultado da importaÃ§Ã£o Ã© desconhecido. Atualize a lista de contas e confira este perfil antes de tentar novamente.",
        title: "Importar login existente",
        failed: "NÃ£o foi possÃ­vel importar o login. Verifique se vocÃª estÃ¡ conectado na mÃ¡quina selecionada e tente novamente.",
        actionDescription: "Copiar um login de uma das suas mÃ¡quinas",
        description: "Copie o login para este perfil criptografado. Tokens de renovaÃ§Ã£o compartilhados podem mudar, e o aplicativo local pode pedir um novo login.",
        unsupported: "ImportaÃ§Ã£o indisponÃ­vel. Escolha outra mÃ¡quina ou atualize sua CLI.",
        credentialsUnavailable: "Nenhum login utilizÃ¡vel. Entre no aplicativo local e tente novamente.",
        profileConflict: "O perfil pertence a outra conta ou mudou durante a importaÃ§Ã£o. Escolha um novo nome.",
        reauthorizationRequired: "Entre novamente no aplicativo local e tente de novo.",
        imported: "Login importado",
        refreshFailed: "O login foi importado, mas a lista de contas nÃ£o foi atualizada. Reabra os serviÃ§os conectados.",
    },
      subscription: {
          title: "Assinatura",
          currentPeriod: "PerÃ­odo atual",
          renewal: "RenovaÃ§Ã£o",
          renewalOn: "Ativada",
          renewalOff: "Desativada",
          active: "Ativa",
          renews: ({ date }: { date: string }) => `Renova em ${date}`,
          ends: ({ date }: { date: string }) => `Termina em ${date}`,
          renewsInDays: ({ days }: { days: number }) => `Renova em ${days} dia${days === 1 ? '' : 's'}`,
          endsInDays: ({ days }: { days: number }) => `Termina em ${days} dia${days === 1 ? '' : 's'}`,
          periodEnds: ({ date }: { date: string }) => `O perÃ­odo atual termina em ${date}`,
          period: ({ start, end }: { start: string; end: string }) => `${start} â ${end}`,
          periodStarted: ({ date }: { date: string }) => `Iniciada em ${date}`,
          accessUntil: ({ date }: { date: string }) => `O acesso continua atÃ© ${date}`,
          checked: ({ time }: { time: string }) => `Verificado Ã s ${time}`,
          lastKnown: ({ summary }: { summary: string }) => `Ãltima informaÃ§Ã£o: ${summary}`,
          unavailable: "Detalhes da assinatura indisponÃ­veis",
          refreshFailed: "NÃ£o foi possÃ­vel atualizar os detalhes da assinatura. As Ãºltimas informaÃ§Ãµes conhecidas sÃ£o exibidas.",
          outdated: "Os detalhes da assinatura podem estar desatualizados.",
          none: "Sem assinatura",
      },
    fallbackName: "ServiÃ§o conectado",
    serviceNames: {
      claudeSubscription: "Assinatura Claude",
      openaiCodex: "Codex da OpenAI",
      openai: "Chave de API da OpenAI",
      anthropic: "Chave de API da Anthropic",
      gemini: "Gemini do Google",
      antigravity: 'Google Antigravity',
      github: "GitHub",
    },
    title: "ServiÃ§os conectados",
    authChip: {
      label: "AutenticaÃ§Ã£o",
      labelWithCount: ({ count }: { count: number }) => `AutenticaÃ§Ã£o: ${count}`,
      nativeLabel: "Auth CLI",
      connectedCountLabel: ({ count }: { count: number }) => `${count} conectados`,
      pendingStartLabel: ({ pool, account }: { pool: string; account: string }) => `${pool} (iniciando em ${account}â¦)`,
    },
    authSwitch: {
      activeTurnDisabled:
        "Termine ou pare o turno atual antes de mudar a autenticaÃ§Ã£o.",
      readOnlyDisabled: "VocÃª precisa de acesso de ediÃ§Ã£o para mudar a autenticaÃ§Ã£o.",
      switchFailed: "NÃ£o foi possÃ­vel mudar a autenticaÃ§Ã£o desta sessÃ£o.",
            errors: {
                groupGenerationConflict: 'O Pool de contas mudou antes de a troca ser concluÃ­da. Atualize a lista de contas e tente novamente.',
                providerStateSharingUnavailable: 'NÃ£o foi possÃ­vel verificar as configuraÃ§Ãµes de compartilhamento de estado do provedor nesta mÃ¡quina. Atualize a conexÃ£o do daemon e tente novamente.',
                profileDisconnected: 'A conta conectada selecionada precisa ser autenticada novamente antes de ser usada.',
                profileMissing: 'A conta conectada selecionada nÃ£o estÃ¡ mais disponÃ­vel. Atualize a lista de contas e escolha outra.',
                groupMissing: 'O Pool de contas selecionado nÃ£o estÃ¡ mais disponÃ­vel. Atualize a lista de contas e escolha outro Pool.',
                metadataUpdateFailed: 'A sessÃ£o nÃ£o conseguiu salvar a nova seleÃ§Ã£o de autenticaÃ§Ã£o. Tente novamente depois que a sessÃ£o terminar a sincronizaÃ§Ã£o.',
                restartDisallowedByExecutionPolicy: 'Esta alteraÃ§Ã£o de autenticaÃ§Ã£o exige uma reinicializaÃ§Ã£o que nÃ£o Ã© permitida enquanto a sessÃ£o estÃ¡ em execuÃ§Ã£o. Pare a sessÃ£o antes de alterar a autenticaÃ§Ã£o.',
                restartFailed: 'NÃ£o foi possÃ­vel reiniciar a sessÃ£o com a nova seleÃ§Ã£o de autenticaÃ§Ã£o. Pare a sessÃ£o e tente novamente.',
                hotApplyFailed: 'A sessÃ£o em execuÃ§Ã£o rejeitou a nova seleÃ§Ã£o de autenticaÃ§Ã£o. Reinicie a sessÃ£o e tente novamente.',
                agentMismatch: 'Esta seleÃ§Ã£o de autenticaÃ§Ã£o nÃ£o corresponde ao backend da sessÃ£o.',
                sessionNotFound: 'Esta sessÃ£o nÃ£o estÃ¡ mais disponÃ­vel na mÃ¡quina selecionada.',
                unsupportedService: 'Este backend nÃ£o oferece suporte ao serviÃ§o conectado selecionado.',
                accountSettingsRefreshFailed: 'O daemon nÃ£o conseguiu atualizar as configuraÃ§Ãµes da conta antes de trocar a autenticaÃ§Ã£o. Reconecte e tente novamente.',
            },
      confirmTitle: "Mudar a autenticaÃ§Ã£o da sessÃ£o?",
      confirmBody:
        "A sessÃ£o serÃ¡ reiniciada ou atualizarÃ¡ as credenciais do serviÃ§o conectado antes do prÃ³ximo turno.",
      confirmAction: "Mudar autenticaÃ§Ã£o",
      status: {
        liveApplied: "AutenticaÃ§Ã£o alterada na sessÃ£o em execuÃ§Ã£o",
        credentialsRefreshed: "AutenticaÃ§Ã£o atualizada",
        restarting: "Reiniciando sessÃ£o",
        appliesOnNextResume: "Aplica-se na prÃ³xima retomada",
        partialApplication: "AutenticaÃ§Ã£o parcialmente trocada",
        partialApplicationForService: ({ service }: { service: string }) => `AutenticaÃ§Ã£o de ${service} nÃ£o foi totalmente trocada`,
      },
      partialApply: {
        title: 'AutenticaÃ§Ã£o trocada parcialmente',
        body: 'A nova conta foi salva, mas aplicÃ¡-la a esta sessÃ£o em execuÃ§Ã£o nÃ£o foi totalmente concluÃ­do. Tente novamente ou reverta para manter esta sessÃ£o na conta anterior.',
        retry: 'Tentar aplicar novamente a esta sessÃ£o',
        revert: 'Reverter para a conta anterior',
      },
    },
    defaultAuth: {
      title: "ConfiguraÃ§Ã£o padrÃ£o do backend",
      footer:
        "Escolha qual conta conectada cada backend deve usar quando uma nova sessÃ£o comeÃ§ar.",
      agentDetailTitle: "AutenticaÃ§Ã£o padrÃ£o",
      agentDetailFooter:
        "Isso grava o mesmo padrÃ£o usado nas configuraÃ§Ãµes de serviÃ§os conectados.",
      rowDetail: "PadrÃ£o",
      warning: {
        connected_profile_unavailable:
          "A conta conectada padrÃ£o nÃ£o estÃ¡ disponÃ­vel; usando autenticaÃ§Ã£o nativa.",
        connected_group_unavailable:
          "O Pool conectado padrÃ£o nÃ£o estÃ¡ disponÃ­vel; usando autenticaÃ§Ã£o nativa.",
        connected_group_disabled:
          "Os Pools conectados estÃ£o desativados aqui; usando autenticaÃ§Ã£o nativa.",
        connected_service_unsupported:
          "Este backend nÃ£o oferece suporte a esse serviÃ§o conectado; usando autenticaÃ§Ã£o nativa.",
      },
      poolSuggestion: {
        body: ({ pool }: { pool: string }) => `Use o grupo ${pool} para que as sessÃµes alternem e evitem os limites de uso.`,
        accept: "Usar grupo",
        dismiss: "Dispensar",
      },
    },
    list: {
      empty: "Ainda nÃ£o hÃ¡ serviÃ§os conectados.",
      connectedCount: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "conectado", plural: "conectados" })}`,
      needsReauth: "precisa de reautenticaÃ§Ã£o",
      notConnected: "nÃ£o conectado",
      addServiceTitle: "Conectar um serviÃ§o",
      addServiceMessage: "Escolha um serviÃ§o para conectar uma conta.",
    },
    providerStateSharing: {
      title: "Compartilhamento de estado do provedor",
      footer: "A autenticaÃ§Ã£o de serviÃ§os conectados permanece sempre isolada. O estado de sessÃ£o Ã© compartilhado entre suas contas conectadas por padrÃ£o para que provedores compatÃ­veis retomem as mesmas sessÃµes; desative para manter as sessÃµes separadas.",
      configTitle: "Compartilhar configuraÃ§Ã£o do provedor",
      agentConfigTitle: ({ agent }: { agent: string }) => `Compartilhamento de configuraÃ§Ã£o do ${agent}`,
      configLinkedTitle: "Vincular configuraÃ§Ã£o ativa",
      configLinkedSubtitle: "Use links quando houver suporte para que sessÃµes conectadas leiam a configuraÃ§Ã£o atual do provedor.",
      configCopiedTitle: "Copiar snapshot de configuraÃ§Ã£o",
      configCopiedSubtitle: "Copie a configuraÃ§Ã£o do provedor sempre que a autenticaÃ§Ã£o for materializada.",
      configIsolatedTitle: "Manter configuraÃ§Ã£o isolada",
      configIsolatedSubtitle: "NÃ£o compartilhe a configuraÃ§Ã£o nativa do provedor com homes de serviÃ§os conectados.",
      stateTitle: "Compartilhar sessÃµes e estado do provedor",
      agentStateTitle: ({ agent }: { agent: string }) => `Compartilhamento de sessÃµes e estado do ${agent}`,
      stateEnabledSubtitle: "Permita que provedores compatÃ­veis retomem as mesmas sessÃµes entre autenticaÃ§Ã£o nativa e conectada.",
      stateDisabledSubtitle: "Mantenha sessÃµes e estado local do provedor separados, salvo quando um fluxo especÃ­fico ativar o compartilhamento.",
      sharedStatePrivacyTitle: "Compartilhar estado do provedor",
      sharedStatePrivacyBody: ({ agent }: { agent: string }) =>
        `${agent} pode ler arquivos locais de sessÃ£o do provedor a partir de homes de serviÃ§os conectados. Ative apenas para contas que vocÃª aceita vincular.`,
      sharedStateActiveNoteTitle: "As sessÃµes sÃ£o compartilhadas entre as contas conectadas",
      sharedStateActiveNoteBody: "Provedores compatÃ­veis podem ler seus arquivos locais de sessÃ£o do provedor em todas as contas que vocÃª conectar. Desative \"Compartilhar sessÃµes e estado do provedor\" para manter separadas as sessÃµes de cada conta.",
      unavailable: {
        notImplemented: "O compartilhamento ainda nÃ£o estÃ¡ disponÃ­vel para este provedor.",
        dynamicDiagnosticsRequired: "O compartilhamento precisa de uma verificaÃ§Ã£o de disponibilidade em tempo de execuÃ§Ã£o antes de ser ativado.",
      },
    },
    quota: {
      refreshing: "Atualizando usoâ¦",
      loading: "Carregandoâ¦",
      error: ({ message }: { message: string }) => `Erro: ${message}`,
      lastUpdated: ({ time }: { time: string }) => `Ãltima atualizaÃ§Ã£o: ${time}`,
      lastUpdatedStale: ({ time }: { time: string }) =>
        `Ãltima atualizaÃ§Ã£o: ${time} â¢ desatualizado`,
      noData: "Ainda nÃ£o hÃ¡ dados de cota",
      planLabel: ({ plan }: { plan: string }) => `Plano: ${plan}`,
      recoveryCreditTitle: ({ count }: { count: number }) => count === 1 ? "1 reset available" : `${count} resets available`,
      recoveryCreditSubtitle: "Aplique um reset de uso para recuperar cota agora.",
      recoveryCreditExpires: ({ time }: { time: string }) => `Expires: ${time}`,
      recoveryCreditApplying: "Aplicando resetâ¦",
      recoveryCreditMachineUnavailable: "Nenhuma mÃ¡quina ativa estÃ¡ disponÃ­vel para aplicar este reset.",
      recoveryCreditNothingToReset: "De momento, nenhuma janela de utilizaÃ§Ã£o esgotada precisa de ser reposta.",
      recoveryCreditBadge: ({ count }: { count: number }) => count === 1 ? "1 reset" : `${count} resets`,
      remaining: ({ percent }: { percent: string }) => `${percent} restante`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `${percent} restante Â· reinicia em ${reset}`,
      usageCount: ({ used, limit }: { used: number; limit: number }) =>
        `${used}/${limit} usado`,
      duration: {
        seconds: ({ seconds }: { seconds: number }) => `${seconds} s`,
        now: "agora",
        outdated: "desatualizado",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}d ${hours}h`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}h ${minutes}m`,
        hours: ({ hours }: { hours: number }) => `${hours}h`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}m`,
      },
    },
    account: {
      refreshA11y: "Atualizar uso e limites",
      usageCaption: "Uso",
      resetsCaption: "RedefiniÃ§Ãµes de cota",
      credits: {
        title: "CrÃ©ditos",
        balance: ({ balance }: { balance: string }) => `${balance} crÃ©ditos`,
        spent: "Nenhum restante",
        includedUsed: "Limites incluÃ­dos esgotados Â· crÃ©ditos disponÃ­veis",
      },
      usedDetail: ({ used, limit }: { used: string; limit: string }) => `${used}/${limit} usado`,
      capacity: ({ percent }: { percent: number }) => `${percent}% de capacidade`,
      memberEnabledLabel: "Habilitado no Pool",
      poolsLabel: "Pools",
      planEmailSubtitle: ({ plan, email }: { plan: string; email: string }) => `${plan} Â· ${email}`,
      poolsCount: ({ count }: { count: number }) => count === 1 ? "1 pool" : `${count} pools`,
      defaultStarA11y: "Conta padrÃ£o",
      setActiveA11y: "Definir como conta ativa",
      activeMemberA11y: "Conta ativa",
      resets: {
        use: "Usar",
        available: "RedefiniÃ§Ã£o disponÃ­vel",
        remainingCount: ({ count }: { count: number }) => `RedefiniÃ§Ãµes guardadas: ${count}`,
        appliesTo: ({ limits }: { limits: string }) => `Aplica-se a: ${limits}`,
        fiveHourLimit: "Limite de 5 horas",
        weeklyLimit: "Limite semanal",
        unavailableReasons: {
          paused: "Em pausa",
          cooldown: "Aguardando o perÃ­odo de espera",
          ineligible: "NÃ£o elegÃ­vel",
          not_selected: "NÃ£o selecionado",
          provider_unavailable: "Provedor indisponÃ­vel",
          not_started: "Ainda nÃ£o iniciado",
          expired: "Expirado",
          consumed: "JÃ¡ usado",
          unknown: "IndisponÃ­vel agora",
        },
        rowLabel: ({ date, countdown }: { date: string; countdown: string }) => `Expira ${date} Â· ${countdown}`,
        now: "agora",
        inDays: ({ days }: { days: number }) => `em ${days}d`,
        confirmTitle: "Usar esta redefiniÃ§Ã£o?",
        confirmMessage: "Isso aplica uma redefiniÃ§Ã£o de uso para recuperar cota agora. NÃ£o pode ser desfeito.",
        confirmCta: "Usar redefiniÃ§Ã£o",
      },
    },
    requestErrors: {
      unreachable: "NÃ£o foi possÃ­vel conectar ao servidor do Happier. Verifique sua rede ou conexÃ£o VPN e tente novamente.",
      timeout: "O servidor do Happier nÃ£o respondeu a tempo.",
      serverHttp: ({ status }: { status: string }) => `O servidor do Happier retornou um erro (${status}). Tente novamente em instantes.`,
    },
    oauthPaste: {
      invalidConfig: "ConfiguraÃ§Ã£o de serviÃ§o conectado invÃ¡lida.",
      connectWebGroupTitle: "Conectar (web)",
      connectWebDescription:
        "Abra a URL de autorizaÃ§Ã£o, conclua o OAuth no navegador e depois copie/cole a URL final redirecionada de volta no Happier.",
      openAuthorizationUrl: "Abrir URL de autorizaÃ§Ã£o",
      opensInNewTab: "Abre em uma nova aba",
      preparing: "Preparandoâ¦",
      pasteRedirectUrl: "Colar URL de redirecionamento",
      pasteRedirectUrlPlaceholder: "Colar URL de redirecionamento",
      pasteRedirectUrlPromptBody:
        "ApÃ³s concluir o OAuth, copie a URL final redirecionada da barra de endereÃ§os do navegador e cole aqui.",
      providerOverrides: {
        antigravity: {
          connectWebDescription: "PrÃ³ximo passo: entre com o Google. O Antigravity mostra um cÃ³digo de autorizaÃ§Ã£o para copiar.",
          pasteRedirectUrlPromptBody: "1) Entre com o Google. 2) Copie o cÃ³digo de autorizaÃ§Ã£o mostrado em antigravity.google. 3) Cole-o abaixo e mantenha este login aberto.",
          pasteRedirectUrlPlaceholder: "Cole o cÃ³digo de autorizaÃ§Ã£o do Antigravity",
          pasteRedirectUrlTitle: "Colar cÃ³digo de autorizaÃ§Ã£o",
        },
        claudeSubscription: {
          connectWebDescription:
            "PrÃ³ximo passo: faÃ§a login na pÃ¡gina que abrir. O Claude pode mostrar uma sequÃªncia de cÃ³digo em vez de redirecionar automaticamente.",
          pasteRedirectUrlPromptBody:
            "1) FaÃ§a login na pÃ¡gina que abrir. 2) Copie a URL final ou o valor completo \"code#state\" exibido pelo Claude. 3) Cole no campo abaixo.",
          pasteRedirectUrlPlaceholder: "Colar URL de redirecionamento ou code#state",
          errors: {
            missingState:
              "Falta o estado OAuth. Se o Claude mostrar um cÃ³digo, copie o valor completo \"code#state\", nÃ£o apenas o cÃ³digo.",
          },
        },
      },
      tryDeviceInstead: "Tentar autenticaÃ§Ã£o do dispositivo",
      tryEmbeddedInstead: "Tentar navegador no app",
      working: "Processandoâ¦",
      alerts: {
        connectedTitle: "Conectado",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId} (${profileId}) estÃ¡ conectado.`,
        failedToOpenUrl: "NÃ£o foi possÃ­vel abrir a URL",
        failedToConnect: "Falha ao conectar",
      },
      errors: {
        missingState: "Falta o estado OAuth na URL de redirecionamento.",
        stateMismatch: "Esta resposta de autorizaÃ§Ã£o nÃ£o corresponde Ã  tentativa atual. Inicie uma nova autorizaÃ§Ã£o.",
        rejected: ({ reason }: { reason: string }) => `O provedor rejeitou a autorizaÃ§Ã£o: ${reason}`,
        rejectedGeneric: "O provedor rejeitou a autorizaÃ§Ã£o.",
        exchangeOutcomeUnknown: "NÃ£o foi possÃ­vel confirmar se o inÃ­cio de sessÃ£o foi concluÃ­do. Verifique as contas conectadas e, se necessÃ¡rio, inicie sessÃ£o novamente com um novo cÃ³digo.",
        responseKept: "O pedido nÃ£o foi enviado. Verifica a ligaÃ§Ã£o e carrega em Continuar para usar a resposta que jÃ¡ colaste.",
      },
    },
    oauthEmbedded: {
      title: "Conectar (navegador no app)",
      description:
        "Inicie o login em um navegador incorporado. Se nÃ£o funcionar, use o mÃ©todo de colar a redireÃ§Ã£o.",
      startButton: "Iniciar login",
    },
    deviceAuth: {
      invalidConfig: "ConfiguraÃ§Ã£o do serviÃ§o conectado invÃ¡lida.",
      title: "Conectar (dispositivo)",
      description:
        "Abra a pÃ¡gina de verificaÃ§Ã£o, insira o cÃ³digo e mantenha esta tela aberta atÃ© que a conexÃ£o seja concluÃ­da.",
      openVerificationUrl: "Abrir pÃ¡gina de verificaÃ§Ã£o",
      userCode: "CÃ³digo do usuÃ¡rio",
      securityHint:
        "Dica: toque em Copiar para copiar o cÃ³digo. Insira-o apenas em auth.openai.com. Nunca compartilhe com ninguÃ©m.",
      deviceAuthDisabledHint:
        "Se a pÃ¡gina de verificaÃ§Ã£o informar que a autorizaÃ§Ã£o por cÃ³digo de dispositivo estÃ¡ desativada, ative âEnable device code authorization for Codexâ nas configuraÃ§Ãµes do ChatGPT e tente novamente.",
      preparing: "Preparandoâ¦",
      waiting: "Aguardando aprovaÃ§Ã£oâ¦",
      polling: "Verificando aprovaÃ§Ã£oâ¦",
      usePasteInstead: "Usar URL de redirecionamento colada",
      useBrowserInstead: "Usar navegador no app",
      alerts: {
        connectedTitle: "Conectado",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId} (${profileId}) estÃ¡ conectado.`,
        failedToConnect: "Falha ao conectar",
        failedToStart: "Falha ao iniciar a autenticaÃ§Ã£o do dispositivo",
      },
    },
    diagnostics: {
      title: {
        provider_session_state_unavailable_for_resume: "Troca indisponÃ­vel",
        connected_service_materialization_identity_missing: "Identidade do serviÃ§o conectado ausente",
        resume_reachability_inputs_missing: "NÃ£o Ã© possÃ­vel verificar a retomada da sessÃ£o",
        metadata_update_failed: "A seleÃ§Ã£o de autenticaÃ§Ã£o nÃ£o foi salva",
        no_eligible_group_member: "Nenhuma conta de fallback disponÃ­vel",
        recovery_retry_scheduled: "RecuperaÃ§Ã£o do provedor agendada",
        recovery_dead_lettered: "A recuperaÃ§Ã£o do provedor precisa de atenÃ§Ã£o",
        runtime_auth_recovery_superseded: "A recuperaÃ§Ã£o do provedor foi substituÃ­da",
        runtime_auth_generation_stale: "A recuperaÃ§Ã£o do provedor estÃ¡ desatualizada",
        hot_apply_unavailable: "A troca de conta em tempo real nÃ£o estÃ¡ disponÃ­vel",
        app_server_unavailable: "O servidor de app do provedor nÃ£o estÃ¡ disponÃ­vel",
        provider_account_adoption_mismatch: "O provedor nÃ£o trocou de conta",
        provider_account_identity_unverified: "A identidade da conta do provedor nÃ£o estÃ¡ verificada",
        post_switch_verification_failed: "NÃ£o foi possÃ­vel verificar a conta do provedor",
        quota_snapshot_stale: "Os dados de cota estÃ£o desatualizados",
        quota_fetch_disabled: "As verificaÃ§Ãµes de cota estÃ£o desativadas",
        quota_fetch_backoff: "As verificaÃ§Ãµes de cota estÃ£o em espera",
        auth_surface_weakly_verified: "RegravaÃ§Ã£o da autenticaÃ§Ã£o verificada",
        connected_service_restart_requested: "ReinicializaÃ§Ã£o da sessÃ£o solicitada",
        connected_service_credential_reconnect_required: "A conta conectada precisa ser reconectada",
        claude_subscription_missing_claude_code_scope: "O acesso ao Claude Code precisa ser reconectado",
        claude_subscription_native_auth_materialization_failed: "NÃ£o foi possÃ­vel preparar as credenciais do Claude Code",
        claude_subscription_setup_token_not_supported_for_unified: "O token de configuraÃ§Ã£o do Claude nÃ£o pode iniciar o modo Unified",
      },
      status: {
        providerSessionStateUnavailableForResume: "NÃ£o foi possÃ­vel levar o estado da sessÃ£o",
        providerAccountAdoptionMismatch: "O provedor permaneceu em outra conta",
        postSwitchVerificationFailed: "NÃ£o foi possÃ­vel verificar a conta do provedor",
        recoveryRetryScheduled: "Nova tentativa de recuperaÃ§Ã£o do provedor agendada",
        metadataUpdateFailed: "NÃ£o foi possÃ­vel salvar a seleÃ§Ã£o de autenticaÃ§Ã£o",
        noEligibleGroupMember: "Nenhuma conta de fallback estÃ¡ elegÃ­vel",
        provider_session_state_unavailable_for_resume: "NÃ£o foi possÃ­vel transferir o estado da sessÃ£o",
        connected_service_materialization_identity_missing: "Identidade do serviÃ§o conectado ausente",
        resume_reachability_inputs_missing: "NÃ£o Ã© possÃ­vel verificar a retomada da sessÃ£o",
        metadata_update_failed: "NÃ£o foi possÃ­vel salvar a seleÃ§Ã£o de autenticaÃ§Ã£o da sessÃ£o",
        no_eligible_group_member: "Nenhuma conta de fallback estÃ¡ elegÃ­vel",
        recovery_retry_scheduled: "Nova tentativa de recuperaÃ§Ã£o do provedor agendada",
        recovery_dead_lettered: "A recuperaÃ§Ã£o do provedor atingiu o limite de tentativas",
        runtime_auth_recovery_superseded: "A recuperaÃ§Ã£o do provedor foi substituÃ­da",
        runtime_auth_generation_stale: "A geraÃ§Ã£o de recuperaÃ§Ã£o do provedor estÃ¡ desatualizada",
        hot_apply_unavailable: "Troca de conta em tempo real indisponÃ­vel",
        app_server_unavailable: "Servidor de app do provedor indisponÃ­vel",
        provider_account_adoption_mismatch: "O provedor permaneceu em outra conta",
        provider_account_identity_unverified: "Identidade da conta do provedor nÃ£o verificada",
        post_switch_verification_failed: "NÃ£o foi possÃ­vel verificar a conta do provedor",
        quota_snapshot_stale: "Os dados de cota estÃ£o desatualizados",
        quota_fetch_disabled: "VerificaÃ§Ãµes de cota desativadas",
        quota_fetch_backoff: "VerificaÃ§Ãµes de cota temporariamente em espera",
        auth_surface_weakly_verified: "RegravaÃ§Ã£o da autenticaÃ§Ã£o verificada parcialmente",
        connected_service_restart_requested: "ReinicializaÃ§Ã£o da sessÃ£o solicitada",
        connected_service_credential_reconnect_required: "A conta conectada precisa ser reconectada",
        claude_subscription_missing_claude_code_scope: "Reconecte a assinatura do Claude para o Claude Code",
        claude_subscription_native_auth_materialization_failed: "NÃ£o foi possÃ­vel preparar a autenticaÃ§Ã£o nativa do Claude Code",
        claude_subscription_setup_token_not_supported_for_unified: "Reconecte o Claude com OAuth para o modo Unified",
      },
      body: {
        default: "Revise as contas conectadas e tente novamente.",
        provider_session_state_unavailable_for_resume: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `Review connected accounts, then start fresh under the selected account or continue with the current account. ${agentId} reported: ${reason}.`,
        connected_service_materialization_identity_missing: "Esta sessÃ£o nÃ£o tem a identidade do serviÃ§o conectado necessÃ¡ria para reutilizar o estado materializado do provedor. Comece novamente com a conta selecionada ou continue com a conta atual.",
        resume_reachability_inputs_missing: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `The daemon could not verify ${agentId} resume state because required resume inputs were missing. Reported reason: ${reason}. Start fresh under the selected account or continue with the current account.`,
        metadata_update_failed: "A sessÃ£o nÃ£o conseguiu salvar a nova seleÃ§Ã£o de autenticaÃ§Ã£o. Tente novamente apÃ³s a sessÃ£o terminar a sincronizaÃ§Ã£o.",
        no_eligible_group_member: "Nenhuma conta neste Pool estÃ¡ elegÃ­vel para fallback no momento. Revise as contas conectadas e reconecte um perfil se necessÃ¡rio.",
        recovery_retry_scheduled: "Happier agendou uma nova tentativa de recuperaÃ§Ã£o do provedor. VocÃª pode tentar novamente agora ou revisar as contas conectadas.",
        recovery_dead_lettered: "Happier esgotou as tentativas automÃ¡ticas de recuperaÃ§Ã£o do provedor. Revise as contas conectadas ou reconecte o perfil selecionado.",
        runtime_auth_recovery_superseded: "Esta tentativa de recuperaÃ§Ã£o do provedor foi substituÃ­da por um estado mais recente do serviÃ§o conectado. O Happier nÃ£o continuarÃ¡ tentando a conta desatualizada.",
        runtime_auth_generation_stale: "Esta tentativa de recuperaÃ§Ã£o do provedor pertence a uma geraÃ§Ã£o mais antiga do serviÃ§o conectado. Aguarde a troca mais recente ou revise as contas conectadas.",
        hot_apply_unavailable: "Este provedor nÃ£o pode trocar a autenticaÃ§Ã£o com seguranÃ§a na sessÃ£o em execuÃ§Ã£o. O Happier aguardarÃ¡ uma reinicializaÃ§Ã£o segura ou o prÃ³ximo caminho de recuperaÃ§Ã£o elegÃ­vel.",
        app_server_unavailable: "O servidor de app do provedor nÃ£o estava disponÃ­vel para verificar ou aplicar a troca de autenticaÃ§Ã£o. Tente novamente quando a sessÃ£o estiver pronta.",
        provider_account_adoption_mismatch: "O provedor permaneceu em outra conta apÃ³s a troca. Revise as contas conectadas ou tente a troca novamente.",
        provider_account_identity_unverified: "O Happier nÃ£o conseguiu comprovar a identidade da conta ativa do provedor. Ele evitarÃ¡ distribuir para a mesma conta atÃ© que haja uma prova mais forte.",
        post_switch_verification_failed: "Happier nÃ£o conseguiu verificar se o provedor adotou a conta selecionada. Revise as contas conectadas ou tente a troca novamente.",
        quota_snapshot_stale: "O snapshot de cota mais recente Ã© antigo demais para conduzir uma troca proativa. O Happier continuarÃ¡ usando recuperaÃ§Ã£o reativa atÃ© haver cota atualizada.",
        quota_fetch_disabled: "As verificaÃ§Ãµes de cota estÃ£o desativadas no momento para este provedor. O Happier continuarÃ¡ usando recuperaÃ§Ã£o reativa.",
        quota_fetch_backoff: "As verificaÃ§Ãµes de cota estÃ£o temporariamente em espera apÃ³s uma resposta do provedor ou da rede. O Happier tentarÃ¡ atualizar a cota mais tarde.",
        auth_surface_weakly_verified: "O Happier verificou que os arquivos de autenticaÃ§Ã£o selecionados foram regravados, mas este provedor nÃ£o expÃµe a identidade exata da conta ativa.",
        connected_service_restart_requested: "O Happier solicitou uma reinicializaÃ§Ã£o segura da sessÃ£o para aplicar a conta conectada selecionada.",
        connected_service_credential_reconnect_required: "A conta conectada selecionada precisa ser reconectada antes que esta sessÃ£o possa ser retomada. Reconecte o perfil e tente novamente.",
        claude_subscription_missing_claude_code_scope: "Este perfil do Claude foi conectado antes de os escopos do Claude Code serem concedidos. Reconecte-o e tente novamente a sessÃ£o ou a troca de Pool.",
        claude_subscription_native_auth_materialization_failed: "O Happier nÃ£o conseguiu criar o arquivo de credenciais nativas do Claude Code para este perfil. Reconecte o perfil ou escolha outro membro do Pool.",
        claude_subscription_setup_token_not_supported_for_unified: "O modo Claude Unified deve iniciar a CLI do Claude com credenciais OAuth nativas. Reconecte este perfil com OAuth em vez de um token de configuraÃ§Ã£o.",
      },
      actions: {
        viewLatestFork: "Ver bifurcaÃ§Ã£o mais recente",
        viewNativeFork: "Ver bifurcaÃ§Ã£o nativa",
      },
    },
    reconnect: {
      identityMismatchTitle: "Substituir conta conectada?",
      identityMismatchBody:
        "As novas credenciais pertencem a outra conta do provedor. Confirme para manter o mesmo ID de perfil e substituir a conta vinculada a ele.",
      identityMismatchConfirm: "Substituir conta",
      targetMismatch: "Esta reconexÃ£o retornou credenciais para outro perfil conectado. Inicie a reconexÃ£o novamente pelo perfil de destino.",
    },
    detail: {
      unknownService: "ServiÃ§o conectado desconhecido.",
      actionsGroupTitle: "AÃ§Ãµes",
      actions: {
        setDefault: "Definir como padrÃ£o",
        unsetDefault: "Remover padrÃ£o",
        editLabel: "Editar rÃ³tulo",
        reconnect: "Reconectar",
        replaceToken: "Substituir token",
        openAccount: "Abrir conta",
      },
      segments: {
        accounts: "Contas",
        pools: "Pools",
      },
      setDefaultProfileTitle: "Definir perfil padrÃ£o",
      setDefaultProfileSubtitleDefault: ({ profileId }: { profileId: string }) =>
        `PadrÃ£o: ${profileId}`,
      setDefaultProfileSubtitleChoose:
        "Escolha qual perfil Ã© selecionado por padrÃ£o",
      setProfileLabelTitle: "Definir rÃ³tulo do perfil",
      setProfileLabelSubtitle:
        "RÃ³tulo opcional exibido nos seletores de autenticaÃ§Ã£o",
      addOauthProfileTitle: "Adicionar perfil OAuth",
      addOauthProfileSubtitle: "Conectar um novo perfil de conta",
      addOauthProfileDeviceTitle: "Adicionar via autenticaÃ§Ã£o do dispositivo",
      addOauthProfileDeviceSubtitle: "Recomendado para web/ambientes remotos",
      addOauthProfilePasteTitle: "Adicionar via colar redirecionamento",
      signInWithGoogle: 'Entrar com o Google',
      addOauthProfilePasteSubtitle: "Fluxo manual de copiar/colar URL de redirecionamento",
      addOauthProfileBrowserTitle: "Adicionar via navegador no app",
      addOauthProfileBrowserSubtitle: "Use um navegador incorporado quando suportado",
      connectApiKeyTitle: "Conectar com chave de API",
      connectApiKeySubtitle: "Cole uma chave de API da Anthropic",
      connectSetupTokenTitle: "Conectar com setup-token",
      connectSetupTokenSubtitle: "Cole um setup-token do Claude (de claude setup-token)",
      connectAccessTokenTitle: "Conectar com token de acesso",
      connectAccessTokenSubtitle: "Cole um token de acesso pessoal do GitHub",
      openGithubTokenTemplateTitle: "Criar token do GitHub",
      openGithubTokenTemplateSubtitle: "Abra o GitHub com as permissÃµes necessÃ¡rias ao Happier jÃ¡ preenchidas",
      disconnectConfirmBody: ({ service, profileId }: { service: string; profileId: string }) =>
        `Desconectar ${service} (${profileId})?`,
      disconnectGroupCleanupConfirmBody: ({ service, profileId, groups }: { service: string; profileId: string; groups: string }) =>
        `Desconectar ${service} (${profileId}) e removÃª-lo de ${groups}?`,
      prompts: {
        profileIdTitle: "ID do perfil",
        profileIdBody: "Use um rÃ³tulo curto como work, personal, alt.",
        profileIdPlaceholder: "trabalho",
        apiKeyTitle: "Chave de API",
        apiKeyBody: "Cole sua chave de API da Anthropic.",
        apiKeyPlaceholder: "ex.: sk-ant-â¦",
        setupTokenTitle: "Token de configuraÃ§Ã£o",
        setupTokenBody: "Cole seu setup-token do Claude (de claude setup-token).",
        setupTokenPlaceholder: "ex.: sk-ant-oat01-â¦",
        accessTokenTitle: "Token de acesso",
        accessTokenBody: "Cole seu token de acesso pessoal do GitHub. Use um token fine-grained com ConteÃºdo, Pull requests e AdministraÃ§Ã£o em leitura e escrita para que os fluxos de PR e publicaÃ§Ã£o de repositÃ³rios funcionem.",
        accessTokenPlaceholder: "github_pat_â¦",
        profileLabelTitle: "RÃ³tulo do perfil",
        profileLabelBody: "Opcional. Exibido nos seletores de autenticaÃ§Ã£o.",
        profileLabelPlaceholder: "Conta de trabalho",
      },
      alerts: {
        invalidProfileIdTitle: "ID de perfil invÃ¡lido",
        invalidProfileIdBody:
          "Use letras, nÃºmeros, hÃ­fen ou sublinhado (mÃ¡x. 64).",
        unknownProfileTitle: "Perfil desconhecido",
        unknownProfileBody: ({ profileId, service }: { profileId: string; service: string }) =>
          `Nenhum perfil chamado \"${profileId}\" existe para ${service}.`,
        failedToOpenTokenSetupUrl: "NÃ£o foi possÃ­vel abrir as configuraÃ§Ãµes do token do GitHub.",
      },
      errors: {
        credentialReferencedByGroup: "Esta conta ainda Ã© usada por um Pool de contas. Remova-a do Pool e tente novamente.",
        credentialNotFound: "Esta conta conectada jÃ¡ foi removida.",
        serviceUnsupportedServer: 'Este relay nÃ£o suporta este serviÃ§o conectado. Atualize o relay para conectÃ¡-lo.',
        credentialRequestFailed: "A solicitaÃ§Ã£o da conta conectada falhou. Atualize os serviÃ§os conectados e tente novamente.",
        groupRequestFailed: "A solicitaÃ§Ã£o do Pool de contas falhou. Atualize os serviÃ§os conectados e tente novamente.",
        generationConflict: "Este Pool de contas mudou antes da aÃ§Ã£o terminar. Atualize os serviÃ§os conectados e tente novamente.",
        groupNotFound: "Este Pool de contas nÃ£o existe mais. Atualize os serviÃ§os conectados e tente novamente.",
        memberNotFound: "Esta conta nÃ£o Ã© mais membro do Pool. Atualize os serviÃ§os conectados e tente novamente.",
        profileNotFound: "Esta conta conectada nÃ£o existe mais. Atualize os serviÃ§os conectados e tente novamente.",
        fallbackDisabled: "A troca manual de Pool estÃ¡ desativada por este servidor.",
        requestFailed: "A solicitaÃ§Ã£o do serviÃ§o conectado falhou. Atualize os serviÃ§os conectados e tente novamente.",
        runtimeCooldown: ({ reset }: { reset: string }) =>
          `Esta conta estÃ¡ em cooldown atÃ© ${reset}.`,
        runtimeCooldownWithoutReset: "Esta conta estÃ¡ temporariamente em cooldown.",
        runtimeCooldownOverrideTitle: "Trocar para uma conta em cooldown?",
        runtimeCooldownOverrideBody: ({ reset }: { reset: string }) =>
          `Esta conta estÃ¡ em cooldown atÃ© ${reset}. Trocar para ela mesmo assim?`,
        runtimeCooldownOverrideBodyWithoutReset: "Esta conta estÃ¡ temporariamente em cooldown. Trocar para ela mesmo assim?",
        runtimeCooldownOverrideConfirm: "Trocar mesmo assim",
        disconnectGroupCleanupRetryTitle: "Remover dos Pools?",
        disconnectGroupCleanupRetryBody: ({ service, profileId }: { service: string; profileId: string }) =>
          `${service} (${profileId}) ainda Ã© usada por um Pool de contas. RemovÃª-la dos Pools e desconectÃ¡-la?`,
        disconnectGroupCleanupRetryConfirm: "Remover e desconectar",
      },
      profiles: {
        empty: "Ainda nÃ£o hÃ¡ perfis.",
        connected: "Conectado",
        defaultBadge: "PadrÃ£o",
        needsReauth: "Precisa reautenticar",
        refreshing: "Atualizando",
        refreshFailedRetryable: "AtualizaÃ§Ã£o falhou; tentarÃ¡ novamente",
      },
      groups: {
        title: "Pools",
        empty: "Ainda nÃ£o hÃ¡ pools.",
        activeMember: ({ member }: { member: string }) => `Ativo ${member}`,
        memberIdentity: ({ label, id }: { label: string; id: string }) => `${label} (${id})`,
        enabledMembers: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} habilitados`,
        autoFallbackEnabled: "Fallback automÃ¡tico ativado",
        autoFallbackDisabled: "Fallback automÃ¡tico desativado",
        strategyPriority: "Ordem de prioridade",
        strategyLeastLimited: "Menos limitado primeiro",
        strategyExpiryFirst: "Primeiro a quota que expira antes",
        strategyPerSessionSoftmax: "Por sessÃ£o (aleatÃ³rio ponderado)",
        strategyPerSessionUniform: "Por sessão (aleatório)",
        strategyManual: "Troca manual",
        priority: ({ priority }: { priority: string }) => `Prioridade ${priority}`,
        statusReady: "Pronto",
        statusExhausted: "Esgotado",
        statusNeedsMembers: "Precisa de membros habilitados",
        cooldown: ({ time }: { time: string }) => `Cooldown atÃ© ${time}`,
        memberActive: "Membro ativo",
        memberEnabled: "Habilitado",
        memberDisabled: "Desabilitado",
        memberPriority: ({ priority }: { priority: number }) => `Prioridade ${priority}`,
        memberExhaustedUntil: ({ time }: { time: string }) => `Esgotado atÃ© ${time}`,
        memberQuotaExhaustedUntil: ({ time }: { time: string }) => `Uso limitado atÃ© ${time}`,
        memberRateLimitedUntil: ({ time }: { time: string }) => `Taxa limitada atÃ© ${time}`,
        memberCapacityLimitedUntil: ({ time }: { time: string }) => `Capacidade limitada atÃ© ${time}`,
        memberAuthInvalidUntil: ({ time }: { time: string }) => `AutenticaÃ§Ã£o invÃ¡lida atÃ© ${time}`,
        memberPlanUnavailableUntil: ({ time }: { time: string }) => `Plano indisponÃ­vel atÃ© ${time}`,
        memberValidationBlockedUntil: ({ time }: { time: string }) => `ValidaÃ§Ã£o bloqueada atÃ© ${time}`,
        memberLastFailure: ({ reason }: { reason: string }) => `Ãltimo problema: ${reason}`,
        memberAutoDisabledModelNotEntitled: "Desativada automaticamente: modelo selecionado indisponÃ­vel",
        warningNoEnabledMembers: "Nenhum membro habilitado estÃ¡ disponÃ­vel para fallback.",
        warningNoFallbackMember: "Adicione ou habilite outro membro antes que o fallback automÃ¡tico possa trocar contas.",
      },
      groupActions: {
        title: "AÃ§Ãµes do Pool",
        createTitle: "Criar Pool",
        createSubtitle: "Adicione um Pool de fallback para este serviÃ§o conectado.",
        groupIdTitle: "ID do Pool",
        groupIdBody: "Escolha um ID curto para este Pool de serviÃ§o conectado.",
        groupIdPlaceholder: "pool-equipe",
        invalidGroupIdTitle: "ID de Pool invÃ¡lido",
        invalidGroupIdBody: "Use letras, nÃºmeros, ponto, hÃ­fen ou sublinhado (mÃ¡x. 64).",
        displayNameTitle: "Nome exibido do Pool",
        displayNameBody: "Opcional. Mostrado em seletores de autenticaÃ§Ã£o e configuraÃ§Ãµes.",
        displayNamePlaceholder: "Pool da equipe",
        editTitle: "Editar nome exibido",
        deleteTitle: "Excluir Pool",
        deleteConfirmTitle: "Excluir Pool",
        deleteConfirmBody: ({ group }: { group: string }) => `Excluir "${group}"? SessÃµes que usam este Pool precisarÃ£o de outra seleÃ§Ã£o de conta.`,
        enableFallback: "Habilitar fallback automÃ¡tico",
        disableFallback: "Desabilitar fallback automÃ¡tico",
        accountFallbackDisabled: "O fallback automÃ¡tico estÃ¡ desabilitado por este servidor.",
        runtimeFallbackUnsupported: "Este serviÃ§o nÃ£o pode ser usado como conta de fallback em tempo de execuÃ§Ã£o.",
        useManualStrategy: "Usar troca manual",
        usePriorityStrategy: "Usar ordem de prioridade",
        addMember: "Adicionar membro",
        addMemberSubtitle: "Adicione um perfil conectado existente a este Pool.",
        noProfilesAvailable: "Todos os perfis conectados jÃ¡ sÃ£o membros.",
        memberProfileTitle: "Perfil do membro",
        memberProfileBody: "Insira o ID do perfil para adicionar a este Pool.",
        makeActive: "Tornar ativo",
        activeMember: "Membro ativo",
        enableMember: "Habilitar membro",
        disableMember: "Desabilitar membro",
        editPriority: "Editar prioridade",
        priorityTitle: "Prioridade do membro",
        priorityBody: "NÃºmeros menores sÃ£o tentados primeiro.",
        invalidPriorityTitle: "Prioridade invÃ¡lida",
        invalidPriorityBody: "Insira um nÃºmero inteiro.",
        removeMember: "Remover membro",
        removeMemberConfirmTitle: "Remover membro",
        removeMemberConfirmBody: ({ profileId }: { profileId: string }) => `Remover "${profileId}" deste Pool?`,
        removeMembersConfirmBody: ({ count, members }: { count: number; members: string }) => `Remover ${count === 1 ? "este membro" : `estes ${count} membros`} deste Pool?\n\n${members}`,
        manageMembersTitle: 'Gerir membros',
        manageMembersSubtitle: ({ count, total }: { count: number; total: number }) => `${count} de ${total} contas`,
        searchMembersPlaceholder: "Buscar perfis",
        membersTitle: "Membros",
        membersSubtitle: "Marque os perfis que vocÃª quer incluir neste Pool.",
      },
      groupDetail: {
        routeTitle: "Pool",
        nameTitle: "Nome do Pool",
        namePromptBody: "Escolha o nome exibido nas configuraÃ§Ãµes e seletores de autenticaÃ§Ã£o.",
        groupIdTitle: "ID do Pool",
        membersTitle: "Membros",
        membersSubtitle: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} habilitados`,
        optionsTitle: "OpÃ§Ãµes",
        autoSwitchTitle: "Fallback automÃ¡tico",
        claudeCodeAutoContinueAtUsageLimitTitle: "Permitir que Claude aguarde nos limites de uso",
        claudeCodeAutoContinueAtUsageLimitSubtitle: "Nas novas sessÃµes, Claude aguarda e continua automaticamente quando o limite Ã© reposto. Desative para que o Happier gerencie a recuperaÃ§Ã£o.",
        autoQuotaResetTitle: "Usar redefiniÃ§Ãµes de quota automaticamente",
        autoQuotaResetSubtitle: "Consome uma redefiniÃ§Ã£o disponÃ­vel apenas quando nenhuma conta do grupo estÃ¡ pronta e a quota esgotada pode ser redefinida. Desativado por padrÃ£o.",
        autoDisablePlanInvalidTitle: "Desativar contas que nÃ£o podem usar o modelo selecionado",
        autoDisablePlanInvalidSubtitle: "Desativa automaticamente uma conta do grupo quando o seu plano nÃ£o pode usar o modelo selecionado. Pode reativÃ¡-la manualmente. Desativado por padrÃ£o.",
        autoSwitchEnabledSubtitle: "Troque para outro membro quando a conta ativa precisar de recuperaÃ§Ã£o.",
        autoSwitchDisabledSubtitle: "Continue usando o membro ativo atÃ© trocar manualmente.",
        strategyTitle: "EstratÃ©gia de seleÃ§Ã£o",
        strategyPriorityTitle: "Ordem de prioridade",
        strategyPrioritySubtitle: "Tente primeiro os nÃºmeros de prioridade mais baixos.",
        strategyLeastLimitedTitle: "Menos limitado primeiro",
        strategyLeastLimitedSubtitle: "Prefira o membro com mais cota utilizÃ¡vel.",
        strategyExpiryFirstSubtitle: "Priorize a quota utilizÃ¡vel que reinicia ou expira mais cedo, mantendo margem suficiente.",
        strategyPerSessionSoftmaxTitle: "Por sessÃ£o (aleatÃ³rio ponderado)",
        strategyPerSessionSoftmaxSubtitle: "Cada nova sessÃ£o sorteia a sua prÃ³pria conta, favorecendo contas com mais cota restante.",
        strategyPerSessionUniformTitle: "Por sessão (aleatório)",
        strategyPerSessionUniformSubtitle: "Cada nova sessão sorteia a sua própria conta de forma uniforme entre as contas disponíveis, independentemente da cota.",
        softmaxTemperatureTitle: "Temperatura (Ï)",
        softmaxTemperatureSubtitle: ({ value }: { value: string }) => `Ï = ${value}. Mais alta distribui as sessÃµes de forma mais uniforme; mais baixa favorece a conta com mais cota restante.`,
        softmaxTemperaturePromptBody: "Insira uma temperatura de 0,25 a 10. O padrÃ£o Ã© 1,5; de 1 a 3 funciona bem.",
        softmaxOffsetTitle: "Deslocamento (Î´)",
        softmaxOffsetSubtitle: ({ value }: { value: string }) => `Î´ = ${value} pontos percentuais. Impede que uma conta nova fique com todas as sessÃµes.`,
        softmaxOffsetPromptBody: "Insira um deslocamento em pontos percentuais de 0,1 a 100. O padrÃ£o Ã© 10; de 5 a 20 funciona bem.",
        invalidSoftmaxValueTitle: "Valor invÃ¡lido",
        invalidSoftmaxTemperatureBody: "Insira um nÃºmero de 0,25 a 10.",
        invalidSoftmaxOffsetBody: "Insira um nÃºmero de 0,1 a 100.",
        softmaxFormulaTitle: "Como as contas sÃ£o ponderadas",
        softmaxFormulaBody: "w = (sâ² / (100 â sâ² + Î´))^(1/Ï), onde sâ² = % restante / (1 + reservas).",
        strategyManualTitle: "Troca manual",
        strategyManualSubtitle: "Use apenas o membro ativo atÃ© que ele seja alterado manualmente.",
        softSwitchThresholdTitle: "Limite de troca suave",
        softSwitchThresholdSubtitle: ({ percent }: { percent: string }) => `Trocar abaixo de ${percent}% restante quando este Pool tiver outro membro com cota utilizÃ¡vel mais recente.`,
        softSwitchThresholdPromptTitle: "Limite de troca suave",
        softSwitchThresholdPromptBody: "Insira a porcentagem restante em que o Happier deve preferir um membro mais seguro neste Pool de vÃ¡rias contas. Use 0 para desativar a troca preventiva.",
        invalidSoftSwitchThresholdTitle: "Limite invÃ¡lido",
        invalidSoftSwitchThresholdBody: "Insira um nÃºmero de 0 a 100.",
        staleProbeTitle: "Verificar cota antiga apÃ³s",
        staleProbeSubtitle: ({ minutes }: { minutes: string }) => `Verificar novamente quando os dados de cota tiverem mais de ${minutes} min.`,
        staleProbePromptTitle: "Verificar cota antiga apÃ³s",
        staleProbePromptBody: "Insira por quantos minutos os dados de cota podem ser reutilizados antes que o Happier verifique novamente.",
        invalidStaleProbeTitle: "Intervalo de verificaÃ§Ã£o invÃ¡lido",
        invalidStaleProbeBody: "Insira pelo menos 1 minuto.",
        switchBudgetTitle: "Limites de troca automÃ¡tica",
        switchBudgetSubtitle: ({ perTurn, perHour }: { perTurn: string; perHour: string }) => `AtÃ© ${perTurn} trocas automÃ¡ticas por turno e ${perHour} por hora de sessÃ£o.`,
        recoveryModeTitle: "Modo de recuperaÃ§Ã£o",
        recoveryModeOffSubtitle: "NÃ£o recuperar este Pool automaticamente.",
        recoveryModeWaitUntilResetSubtitle: "Aguarde o limite ser redefinido e depois retome.",
        recoveryModeSwitchThenResumeSubtitle: "Troque para outro membro e depois retome.",
        recoveryModeSwitchOrWaitSubtitle: "Troque para outro membro quando possÃ­vel; caso contrÃ¡rio, aguarde a redefiniÃ§Ã£o.",
        recoveryPromptTitle: "Prompts de recuperaÃ§Ã£o",
        recoveryPromptSubtitle: "Use os prompts padrÃ£o de recuperaÃ§Ã£o e retomada para este Pool.",
        missingTitle: "Pool nÃ£o encontrado",
        missingBody: ({ service, groupId }: { service: string; groupId: string }) =>
          `Nenhum Pool chamado "${groupId}" existe para ${service}.`,
      },
    },
    pools: {
      title: "Pools",
      autoBadge: "AutomÃ¡tico",
      manualBadge: "Ã mÃ£o",
      capacity: ({ percent }: { percent: number }) => `${percent}% de capacidade`,
      avatarOverflowA11y: ({ count }: { count: number }) => `mais ${count} membros`,
      memberWarningsA11y: ({ count }: { count: number }) => `${count} membros precisam de atenÃ§Ã£o`,
      create: {
        title: "Criar Pool",
        subtitle: "Adicione um Pool de fallback para este serviÃ§o conectado.",
      },
      empty: {
        title: "Ainda nÃ£o hÃ¡ pools",
        subtitle: "Crie um Pool para alternar entre contas automaticamente.",
      },
      loadError: {
        title: "NÃ£o foi possÃ­vel carregar os pools",
        subtitle: "NÃ£o foi possÃ­vel carregar os pools de contas. Verifique sua conexÃ£o e tente novamente.",
        staleTitle: "Mostrando os Ãºltimos pools conhecidos",
        staleSubtitle: "NÃ£o foi possÃ­vel atualizar a lista de pools mais recente. Tente novamente para atualizÃ¡-la.",
        retry: "Tentar novamente",
      },
      detail: {
        summaryTitle: "VisÃ£o geral",
        serverActiveStatusTitle: "Salvo no servidor",
        serverActiveStatusSubtitle: "Esta Ã© a conta ativa persistente. As mÃ¡quinas offline a aplicarÃ£o quando se reconectarem; esta tela nÃ£o afirma que todas as mÃ¡quinas concluÃ­ram a convergÃªncia.",
        summary: ({ count, strategy }: { count: number; strategy: string }) => `${count} contas Â· ${strategy}`,
        membersTitle: "Membros",
        moveUp: "Mover para cima",
        moveDown: "Mover para baixo",
        activeBadge: "Ativo",
        noMembersTitle: "Ainda nÃ£o hÃ¡ membros",
        noMembersSubtitle: "Adicione uma conta conectada a este Pool.",
        behaviorTitle: "Comportamento",
        quotaLimitsTitle: "Limites de uso",
        quotaLimitsAll: "Todos os limites informados",
        quotaLimitsAllDescription: "Usa todos os limites informados pelas contas ativadas do grupo; novos limites sÃ£o incluÃ­dos automaticamente.",
        quotaLimitsRefreshing: ({ count }: { count: number }) => `Atualizando ${count} ${count === 1 ? 'conta ativada' : 'contas ativadas'}; a lista pode estar incompleta.`,
        quotaLimitsSelected: ({ count }: { count: number }) => `${count} ${count === 1 ? 'limite selecionado' : 'limites selecionados'}`,
        quotaLimitsUnavailable: "Os limites aparecem apÃ³s atualizar as contas.",
        quotaLimitsSearch: "Buscar limites de uso",
        quotaLimitNotReportedWithId: ({ id }: { id: string }) => `NÃ£o informado atualmente por uma conta ativada Â· ID do provedor: ${id}`,
        quotaLimitProviderTitle: "Limite do provedor",
        quotaLimitDetails: ({ windowCount, windowSummary, accountCount, totalAccountCount }: { windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} janelas Â· ` : ''}${accountCount} de ${totalAccountCount} contas ativadas`,
        quotaLimitModelDetails: ({ model, windowCount, windowSummary, accountCount, totalAccountCount }: { model: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${model} Â· ${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} janelas Â· ` : ''}${accountCount} de ${totalAccountCount} contas ativadas`,
        quotaLimitProviderDetails: ({ id, windowCount, windowSummary, accountCount, totalAccountCount }: { id: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} janelas Â· ` : ''}${accountCount} de ${totalAccountCount} contas ativadas Â· ID: ${id}`,
        advancedTitle: "AvanÃ§ado",
        advancedSubtitle: "Ajuste quando e como este Pool troca de conta.",
                manualApplyDivergenceTitle: "Alterado no servidor, mas nÃ£o nas sessÃµes ativas",
                manualApplyDivergenceSubtitle: ({ detail }: { detail: string }) => `A conta ativa foi alterada no servidor, mas nÃ£o foi possÃ­vel aplicÃ¡-la Ã s sessÃµes ativas (${detail}). Tente novamente ou reverta para manter tudo na conta anterior.`,
                manualApplyRetry: "Tentar aplicar novamente Ã s sessÃµes ativas",
                manualApplyRevert: "Reverter para a conta anterior",
                machineTarget: {
                  title: "NÃ£o Ã© possÃ­vel aplicar a uma sessÃ£o em execuÃ§Ã£o",
                  noBoundSession: "Nenhuma sessÃ£o em execuÃ§Ã£o estÃ¡ usando este pool no momento, entÃ£o a troca nÃ£o pode ser aplicada ao vivo. Inicie uma sessÃ£o neste pool e tente novamente.",
                  offline: "A mÃ¡quina que executa a sessÃ£o deste pool estÃ¡ offline, entÃ£o a troca nÃ£o pode alcanÃ§Ã¡-la. Coloque a mÃ¡quina online novamente e tente de novo.",
                },
      },
      behavior: {
        autoRestorePrimaryTitle: "Restaurar a principal ao redefinir",
        autoRestorePrimarySubtitle: "Volte para o membro principal quando a cota dele for redefinida.",
        switchOnGroupSubtitle: "Troque para outro membro quando isso acontecer.",
        switchOn: {
          usageLimit: "Limite de uso atingido",
          authExpired: "AutenticaÃ§Ã£o expirada",
          accountChanged: "Conta alterada",
          refreshFailure: "Falha na atualizaÃ§Ã£o",
        },
      },
      delete: {
        title: "Excluir Pool",
        subtitle: "Remova este Pool. As contas membros permanecem conectadas.",
        confirmTitle: "Excluir Pool",
        confirmMessage: ({ name }: { name: string }) => `Excluir "${name}"? SessÃµes que usam este Pool precisarÃ£o de outra seleÃ§Ã£o de conta.`,
      },
    },
    profile: {
      profileId: "ID do perfil",
      status: "Estado",
      email: "E-mail",
      accountId: "ID da conta",
      quotaTitle: "Cotas",
      defaultSubtitle: "Este perfil estÃ¡ selecionado por padrÃ£o",
      setDefaultSubtitle: "Usar este perfil por padrÃ£o",
      disconnectSubtitle: "Remover credenciais deste perfil",
      reconnectSubtitle: "Reautenticar este perfil",
      replaceTokenSubtitle: "Substituir credenciais deste perfil",
      connectionGroupTitle: "ConexÃ£o",
      connectedVia: "Conectado via",
      connectedViaToken: "Token de acesso",
      connectedViaOauth: "OAuth",
      lastRefreshed: "Ãltima atualizaÃ§Ã£o",
      refreshQuotaNow: "Atualizar cota agora",
      refreshQuotaNowSubtitle: "Obtenha o uso mais recente desta conta.",
      poolsGroupTitle: "Pools",
      pools: {
        emptyTitle: "Em nenhum Pool",
        emptySubtitle: "Adicione esta conta a um Pool para fallback automÃ¡tico.",
      },
      addToPool: "Adicionar a um Pool",
      addToPoolSubtitle: "Use esta conta como fallback em um Pool.",
      settingsGroupTitle: "ConfiguraÃ§Ãµes",
      setDefaultRowTitle: "Definir como padrÃ£o",
      removeGroupTitle: "Remover",
    },
    authModal: {
      nativeAuthTitle: "AutenticaÃ§Ã£o nativa do backend",
      nativeAuthSubtitle: "Use seu login local do CLI / chaves de API",
      groupReadySubtitle: "Use o membro ativo, com fallback disponÃ­vel",
      groupExhaustedSubtitle: "Todos os membros habilitados estÃ£o aguardando cota",
      groupNeedsMembersSubtitle: "Adicione ou habilite um membro antes de usar este Pool",
      groupSwitchingSubtitle: "Trocando membro do Pool",
      startOnMember: "Iniciar em",
      groupErrorSubtitle: "Este Pool precisa de atenÃ§Ã£o",
      groupUnknownSubtitle: "A prontidÃ£o ainda estÃ¡ sincronizando",
      groupUnsupportedSubtitle: "Este runtime nÃ£o pode trocar Pools de contas",
      connectedServicesTitle: "Usar serviÃ§os conectados",
      connectedServicesSubtitle: "Buscar e materializar da nuvem Happier",
      notConnectedTitle: "Nenhum serviÃ§o conectado",
      notConnectedSubtitle: "Toque para abrir configuraÃ§Ãµes",
      profileLabel: "Perfil",
    },
  },

  attachments: {
    alerts: {
      fileTooLargeTitle: "Arquivo muito grande",
      fileTooLargeBody: ({ count }: { count: number }) =>
        `Ignorados ${count} ${plural({ count, singular: "arquivo", plural: "arquivos" })} que excedem o tamanho mÃ¡ximo de anexo.`,
      noClipboardImageTitle: "Nenhuma imagem na Ã¡rea de transferÃªncia",
      noClipboardImageBody: "Copie uma imagem e cole-a como anexo.",
      cameraPermissionDeniedTitle: "Acesso Ã  cÃ¢mera necessÃ¡rio",
      cameraPermissionDeniedBody: "Permita o acesso Ã  cÃ¢mera nas configuraÃ§Ãµes do dispositivo para tirar uma foto.",
    },
  },

  settingsAttachments: {
    disabled: {
      title: "Anexos",
      footer:
        "Este recurso estÃ¡ desativado pelo seu servidor ou pela polÃ­tica de build.",
    },
    fileUploads: {
      title: "Uploads de arquivos",
    },
    uploadLocation: {
      title: "Local de upload",
      footer:
        "Os uploads no workspace sÃ£o a opÃ§Ã£o mais compatÃ­vel. Uploads para o diretÃ³rio temporÃ¡rio do sistema podem ser Ãºteis para evitar artefatos no repositÃ³rio, mas podem nÃ£o ser legÃ­veis em sandboxes mais rÃ­gidos.",
      options: {
        workspace: {
          title: "DiretÃ³rio do workspace (recomendado)",
          subtitle:
            "Os uploads sÃ£o gravados em um diretÃ³rio relativo ao workspace para que o sandbox do agente possa lÃª-los de forma confiÃ¡vel.",
        },
        osTemp: {
          title: "DiretÃ³rio temporÃ¡rio do sistema",
          subtitle:
            "Os uploads sÃ£o gravados no diretÃ³rio temporÃ¡rio do sistema operacional. Isso pode falhar em sandboxes mais rÃ­gidos.",
        },
      },
    },
    workspaceDirectory: {
      title: "DiretÃ³rio do workspace",
      footer:
        "Usado apenas quando o local de upload estÃ¡ definido como DiretÃ³rio do workspace.",
      uploadsDirectory: {
        title: "DiretÃ³rio de uploads",
        promptTitle: "DiretÃ³rio de uploads",
        promptMessage:
          "Insira um diretÃ³rio relativo ao workspace (sem caminhos absolutos, sem ..).",
        invalidDirectoryTitle: "DiretÃ³rio invÃ¡lido",
        invalidDirectoryMessage: "Use um caminho relativo como `.happier/uploads`.",
      },
    },
    sourceControlIgnore: {
      title: "Ignorar no controle de versÃ£o",
      footer:
        "Ignorados apenas locais evitam commits acidentais. Se vocÃª escolher .gitignore, isso pode modificar um arquivo rastreado.",
      options: {
        gitInfoExclude: {
          title: "Ignorar localmente (.git/info/exclude) (recomendado)",
          subtitle:
            "Evita commits acidentais sem modificar arquivos do repositÃ³rio.",
        },
        gitignore: {
          title: "Ignorar via .gitignore",
          subtitle:
            "Escreve uma entrada no arquivo .gitignore do workspace (pode ser commitado).",
        },
        none: {
          title: "NÃ£o escrever regras de ignore",
          subtitle:
            "Uploads podem ser capturados pelo controle de versÃ£o dependendo da configuraÃ§Ã£o do repositÃ³rio.",
        },
      },
      writeIgnoreRules: {
        title: "Escrever regras de ignore",
      },
    },
    limits: {
      title: "Limites",
      footer:
        "Esses limites sÃ£o aplicados pelo manipulador local de upload do CLI (melhor esforÃ§o).",
      invalidValueTitle: "Valor invÃ¡lido",
      maxAttachmentSize: {
        title: "Tamanho mÃ¡ximo do anexo (bytes)",
        promptTitle: "Tamanho mÃ¡ximo do anexo (bytes)",
        promptMessage: "Exemplo: 26214400 para 25MB.",
        invalidValueMessage: "Insira um nÃºmero entre 1024 e 1073741824.",
      },
    },
  },

  settingsSourceControl: {
    title: 'Arquivos e controle de cÃ³digo-fonte',
    editor: 'Editor de arquivos',
    editorFooter: 'Configure o comportamento do editor de arquivos.',
    editorAutoSave: 'Salvamento automÃ¡tico',
    editorAutoSaveDescription: 'Salva arquivos automaticamente apÃ³s a ediÃ§Ã£o.',
    markdownEditMode: {
      title: 'Modo de ediÃ§Ã£o Markdown padrÃ£o',
      footer: 'Escolha como os arquivos Markdown abrem para ediÃ§Ã£o. O modo rico oferece um editor WYSIWYG; o modo bruto edita o cÃ³digo-fonte Markdown diretamente. Arquivos que nÃ£o podem ser convertidos com seguranÃ§a nos dois sentidos sempre abrem como bruto.',
      options: {
        rich: {
          title: 'Rico (WYSIWYG)',
          subtitle: 'Edite Markdown visualmente com formataÃ§Ã£o ao vivo.',
        },
        raw: {
          title: 'Texto bruto',
          subtitle: 'Edite o cÃ³digo-fonte Markdown diretamente.',
        },
      },
      disabledReason: {
        mdx: 'Editando como texto bruto porque este e um arquivo MDX.',
        tooLarge: 'Editando como texto bruto porque este arquivo e grande demais para o editor rico.',
        referenceLinks: 'Editando como texto bruto porque este arquivo contem links de referencia.',
        footnotes: 'Editando como texto bruto porque este arquivo contem notas de rodape.',
        htmlOrJsx: 'Editando como texto bruto porque este arquivo contem HTML ou JSX.',
      },
    },
    commitStrategy: {
      title: "EstratÃ©gia de commit",
      footer:
        "O commit atÃ´mico evita interferÃªncia entre agentes no Ã­ndice. O staging do Git habilita fluxos interativos de incluir/excluir.",
      options: {
        atomic: {
          title: "Commit atÃ´mico (recomendado)",
          subtitle:
            "Sem staging ao vivo no Ã­ndice do repositÃ³rio. Commite todas as mudanÃ§as pendentes em uma Ãºnica operaÃ§Ã£o RPC.",
        },
        gitStaging: {
          title: "Fluxo de staging do Git",
          subtitle:
            "Habilita incluir/excluir e staging parcial por linhas em repositÃ³rios Git.",
        },
      },
    },
    gitRoutingPreference: {
      title: "PreferÃªncia de roteamento para .git",
      footer:
        "Selecione qual backend preferir quando o modo do repositÃ³rio Ã© .git.",
      options: {
        git: {
          title: "RepositÃ³rios .git usam Git",
          subtitle: "PadrÃ£o e recomendado por compatibilidade.",
        },
        sapling: {
          title: "RepositÃ³rios .git preferem Sapling",
          subtitle:
            "Use o backend Sapling quando Git e Sapling estiverem disponÃ­veis.",
        },
      },
    },
    remoteConfirmation: {
      title: "ConfirmaÃ§Ã£o remota",
      footer: "Controla se operaÃ§Ãµes pull/push exigem confirmaÃ§Ã£o.",
      pull: {
        title: "Perguntar antes de pull",
        subtitle: "Mostra uma confirmaÃ§Ã£o antes de buscar alteraÃ§Ãµes remotas.",
      },
      push: {
        title: "Perguntar antes de push",
        subtitle: "Mostra uma confirmaÃ§Ã£o antes de enviar commits locais.",
      },
    },
    pushRejectionRecovery: {
      title: "RecuperaÃ§Ã£o de rejeiÃ§Ã£o de push",
      footer:
        "Comportamento quando o push Ã© rejeitado porque o branch estÃ¡ atrÃ¡s do upstream.",
      options: {
        promptFetch: {
          title: "Perguntar para fazer fetch",
          subtitle:
            "Pergunta antes de executar fetch quando o push Ã© rejeitado por nÃ£o fast-forward.",
        },
        autoFetch: {
          title: "Fetch automÃ¡tico",
          subtitle:
            "Executa fetch automaticamente apÃ³s rejeiÃ§Ã£o de push nÃ£o fast-forward.",
        },
        manual: {
          title: "RecuperaÃ§Ã£o manual",
          subtitle: "NÃ£o executa fetch automaticamente apÃ³s rejeiÃ§Ã£o do push.",
        },
      },
    },
    commitMessageGenerator: {
      title: "Gerador de mensagens de commit",
      footer:
        "Opcional: gera sugestÃµes de mensagens de commit usando uma tarefa LLM de uma Ãºnica execuÃ§Ã£o. Requer suporte de execution runs no daemon.",
      backendItemTitle: ({ backendId }: { backendId: string }) =>
        `Backend do gerador: ${backendId}`,
      backendItemSubtitle:
        "ID do backend usado para geraÃ§Ã£o pontual de mensagens de commit.",
      backendPromptTitle: "Backend de mensagem de commit",
      backendPromptMessage: "Digite o id do backend",
      instructionsPlaceholder: "InstruÃ§Ãµes de mensagem de commit",
    },
    commitAttribution: {
      title: "AtribuiÃ§Ã£o do commit",
      footer:
        "Quando ativado, mensagens de commit geradas por IA incluirÃ£o crÃ©ditos Co-Authored-By.",
      includeCoAuthoredBy: {
        title: "Incluir Co-Authored-By",
      },
    },
    filesDisplay: {
      title: "ExibiÃ§Ã£o de arquivos",
      footer:
        "O destaque de sintaxe Ã© experimental e pode ser desativado para diffs muito grandes.",
      diffRenderer: {
        options: {
          pierre: {
            title: "Renderizador de diff: Pierre",
            subtitle:
              "Melhor renderizaÃ§Ã£o de diff em web/desktop. Usa um pipeline com worker e faz fallback com seguranÃ§a se indisponÃ­vel.",
          },
          happier: {
            title: "Renderizador de diff: Happier",
            subtitle:
              "Renderizador de fallback para compatibilidade e depuraÃ§Ã£o.",
          },
        },
      },
      diffPresentation: {
        options: {
          unified: {
            title: "Layout do diff: Unificado",
            subtitle:
              "Vista em linha (uma coluna). Melhor para telas estreitas e leitura rÃ¡pida.",
          },
          split: {
            title: "Layout do diff: Lado a lado",
            subtitle:
              "Vista dividida (duas colunas). Melhor para telas grandes e comparaÃ§Ãµes precisas.",
          },
        },
      },
      syntaxHighlighting: {
        options: {
          off: {
            title: "Destaque de sintaxe: Desativado",
            subtitle:
              "Renderiza diffs e arquivos como texto monoespaÃ§ado simples.",
          },
          simple: {
            title: "Destaque de sintaxe: Simples",
            subtitle:
              "Destaque rÃ¡pido baseado em tokens para linguagens comuns.",
          },
          advanced: {
            title: "Destaque de sintaxe: AvanÃ§ado",
            subtitle:
              "Destaque de maior fidelidade em web/desktop; volta para simples no nativo.",
          },
        },
      },
      changedFilesDensity: {
        options: {
          comfortable: {
            title: "Densidade de arquivos alterados: ConfortÃ¡vel",
            subtitle:
              "Linhas maiores com subtÃ­tulos e status mais claros.",
          },
          compact: {
            title: "Densidade de arquivos alterados: Compacta",
            subtitle:
              "Linhas menores para facilitar a leitura quando muitos arquivos mudaram.",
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
      }) => `Diff padrÃ£o de ${backendTitle}: ${diffModeTitle}`,
      defaultDiffItemSubtitle:
        "Modo padrÃ£o ao visualizar arquivos com deltas incluÃ­dos e pendentes.",
    },
    diffMode: {
      pending: "Pendente",
      combined: "Combinado",
      included: "IncluÃ­do",
    },
  },

  settingsDesktop: {
    nativeTitleBarTitle: 'Usar a barra de tÃ­tulo do Windows',
    nativeTitleBarSubtitle: 'Mostrar a moldura e os controles de janela padrÃ£o do Windows.',
    nativeTitleBarChangeFailed: 'NÃ£o foi possÃ­vel alterar a barra de tÃ­tulo. Tente novamente.',
    nativeTitleBarPersistenceFailed: 'NÃ£o foi possÃ­vel carregar ou salvar a preferÃªncia da barra de tÃ­tulo. Altere-a novamente para tentar outra vez.',
    title: 'Ãrea de trabalho',
    footer: 'Controla como o Happier se comporta neste computador.',
    backgroundServiceTitle: 'Continuar acessÃ­vel em segundo plano',
    backgroundServiceSubtitle: 'Este computador continua respondendo depois de vocÃª sair do Happier, em cada relay ao qual estÃ¡ conectado: o Happier inicia quando vocÃª entra e fica na barra de menus ou na bandeja do sistema. Com isto desligado, sair do Happier para o serviÃ§o em segundo plano, e seu telefone e seu navegador nÃ£o alcanÃ§am este computador atÃ© vocÃª abrir o app de novo.',
    backgroundServiceUnknown: 'A linha de comando do Happier neste computador nÃ£o informa se o serviÃ§o em segundo plano inicia ao entrar.',
    backgroundServiceNotSetUp: 'DisponÃ­vel quando este computador estiver configurado.',
    backgroundServiceChangeFailed: 'A alteraÃ§Ã£o nÃ£o foi aplicada. Tente de novo.',
    trayOpen: 'Abrir o Happier',
    trayQuit: 'Sair do Happier',
    trayQuitKeepServices: 'Sair do Happier (os serviÃ§os em segundo plano continuam em execuÃ§Ã£o)',
    trayQuitStopServices: 'Sair do Happier e parar os serviÃ§os em segundo plano',
    trayOpenInHappier: 'Abrir no Happier',
    traySettings: 'Ajustesâ¦',
    trayStartAtLogin: 'Iniciar ao entrar',
    trayStopAndQuit: 'Sair do Happier (parar os serviÃ§os em segundo plano)',
    trayStart: 'Iniciar',
    trayRestart: 'Reiniciar',
    trayStop: 'Parar',
    trayUserOwned: 'Configurado fora do Happier',
    trayChecking: 'Verificando os serviÃ§os em segundo planoâ¦',
    trayReadFailed: 'NÃ£o foi possÃ­vel ler os serviÃ§os em segundo plano',
    trayIncomplete: 'Alguns serviÃ§os em segundo plano nÃ£o puderam ser lidos',
    trayNoServices: 'Este computador ainda nÃ£o estÃ¡ configurado',
    trayWorking: 'Trabalhandoâ¦',
    trayStopConfirmTitle: ({ relay }: { relay: string }) => `Parar o serviÃ§o em segundo plano do Happier para ${relay}?`,
    trayStopConfirmBody: ({ relay }: { relay: string }) => `As sessÃµes de agentes em execuÃ§Ã£o neste computador para ${relay} serÃ£o encerradas, e seu telefone e seu navegador nÃ£o o alcanÃ§am lÃ¡ atÃ© ele iniciar de novo.`,
    trayStopAllConfirmTitle: 'Parar os serviÃ§os em segundo plano do Happier e sair?',
    trayStopAllConfirmBody: 'As sessÃµes de agentes em execuÃ§Ã£o neste computador serÃ£o encerradas, e seu telefone e seu navegador nÃ£o o alcanÃ§am atÃ© vocÃª abrir o Happier de novo.',
    trayStopConfirmAction: 'Parar',
    trayActionFailedTitle: 'NÃ£o deu certo',
    trayQuitWaitForSystemTasks: "O Happier ainda estÃ¡ configurando ou removendo componentes. Aguarde a conclusÃ£o e tente sair novamente.",
    trayLoginItemFailed: 'NÃ£o foi possÃ­vel atualizar o item de inÃ­cio do Happier',
    traySessions: ({ count }: { count: string }) => `SessÃµes: ${count}`,
    closeStopTitle: 'Ainda hÃ¡ sessÃµes de agente em execuÃ§Ã£o',
    closeStopBody: 'Fechar o Happier para o serviÃ§o em segundo plano deste computador e encerra as sessÃµes executadas aqui.',
    closeStopUnknownTitle: 'Parar o serviÃ§o em segundo plano?',
    closeStopUnknownBody: 'O Happier nÃ£o consegue ver quais sessÃµes estÃ£o rodando neste computador. FechÃ¡-lo para o serviÃ§o em segundo plano e encerra as que estiverem ativas.',
    closeStopConfirm: 'Parar mesmo assim',
    closeStopKeep: 'Deixar em execuÃ§Ã£o',
    closeStopFailedBody: 'O Happier nÃ£o conseguiu parar os serviÃ§os em segundo plano, por isso continua na barra de menus ou na bandeja do sistema, onde pode tentar de novo.',
  },

  settingsPets: {
    title: 'Mascotes',
    previewTitle: 'Companheiro Blink',
    previewSubtitle: 'Um pequeno companheiro para status da sessÃ£o e atenÃ§Ã£o de revisÃ£o.',
    disabledTitle: 'Mascotes estÃ£o desativadas',
    disabledSubtitle: 'Ative Mascotes em Recursos para usar companheiros neste dispositivo.',
    disabledByServerTitle: 'Este servidor desativou mascotes',
    disabledByServerSubtitle: 'Seu administrador desativou companheiros mascotes para este servidor.',
    accountTitle: 'PadrÃ£o da conta',
    enabledTitle: 'Ativar mascotes',
    enabledSubtitle: 'Mostra superfÃ­cies de companheiro para esta conta.',
    companionSizeTitle: 'Tamanho da mascote',
    companionSizeSubtitle: 'Ajuste o tamanho do companheiro neste dispositivo.',
    companionSizeValue: ({ percent }: { percent: number }) => `${percent}%`,
    deviceOverrideTitle: 'Usar neste dispositivo',
    deviceOverrideSubtitle: 'Substitui localmente a configuraÃ§Ã£o de mascote da conta.',
    sourceTitle: 'Origem da mascote',
    builtInSubtitle: 'Integrado ao Happier.',
    builtInBlinkSubtitle: 'Transforma sinais de sessÃ£o em luzes de status tranquilas.',
    builtInFurySubtitle: 'Testa fluxos difÃ­ceis antes que cheguem Ã  produÃ§Ã£o.',
    builtInMiloSubtitle: 'MantÃ©m a UI organizada e cochila sobre testes falhando.',
    builtInOliSubtitle: 'Envia correÃ§Ãµes discretas antes que o build perceba.',
    builtInTitiSubtitle: 'Organiza notas de release com foco de staff sÃªnior.',
    localLibraryTitle: 'Este dispositivo',
    localLibraryFooter: 'Mascotes locais ficam neste dispositivo, a menos que vocÃª as importe para a conta.',
    helpDocsTitle: 'Ajuda de mascotes',
    helpDocsSubtitle: 'Abra a documentaÃ§Ã£o do Happier para configuraÃ§Ã£o e soluÃ§Ã£o de problemas.',
    detectCodexPetsTitle: 'Detectar mascotes Codex',
    detectCodexPetsSubtitle: 'Procura mascotes compatÃ­veis em Codex homes locais.',
    detectedCodexPetsTileSubtitle: 'Encontrada no Codex e pronta para entrar neste dispositivo.',
    detectedCodexPetsEmptyTitle: 'Nenhuma mascote Codex encontrada',
    detectedCodexPetsEmptySubtitle: 'Crie uma no Codex e execute a detecÃ§Ã£o novamente.',
    detectedCodexPetsErrorTitle: 'NÃ£o foi possÃ­vel detectar mascotes Codex',
    detectedCodexPetsErrorSubtitle: 'Verifique se o daemon estÃ¡ conectado e tente novamente.',
    detectedCodexPetsNoTargetTitle: 'Nenhum daemon disponÃ­vel',
    detectedCodexPetsNoTargetSubtitle: 'Inicie o Happier neste computador e detecte mascotes Codex novamente.',
    detectedCodexPetsDaemonMismatchTitle: 'Atualize o daemon para detectar mascotes',
    detectedCodexPetsDaemonMismatchSubtitle: 'Este daemon ainda nÃ£o expÃµe a detecÃ§Ã£o de mascotes. Atualize a stack e tente novamente.',
    useOnThisDeviceTitle: 'Usar neste dispositivo',
    useOnThisDeviceSubtitle: 'Selecione uma mascote local sem alterar o padrÃ£o da conta.',
    importedLocalSubtitle: 'Importada a partir do Codex neste dispositivo.',
    removeFromDeviceTitle: 'Remover do dispositivo',
    removeFromDeviceSubtitle: 'Remove esta mascote local deste dispositivo.',
    accountLibraryTitle: 'Biblioteca da conta',
    accountLibraryFooter: 'Mascotes sincronizadas ficam disponÃ­veis nos seus dispositivos conectados.',
    accountPetTileSubtitle: 'Sincronizada da sua conta.',
    removeFromDeviceDaemonErrorTitle: 'Removida localmente; falha na limpeza do daemon',
    removeFromDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `A mascote foi removida da lista deste dispositivo, mas a limpeza do daemon retornou ${code}.`,
    importToDeviceDaemonErrorTitle: 'NÃ£o foi possÃ­vel importar a mascote',
    importToDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `O daemon nÃ£o conseguiu importar esta mascote. Detecte as mascotes Codex novamente e tente outra vez. (${code})`,
    importToAccountTitle: 'Importar para a conta',
    importToAccountSubtitle: 'Envie uma mascote local compatÃ­vel para uso entre dispositivos.',
    desktopOverlayTitle: 'SobreposiÃ§Ã£o de desktop',
    overlayTrayTitle: 'Atividade da mascote',
    overlayStatusWaiting: 'Aguardando',
    overlayStatusFailed: 'Falhou',
    overlayStatusReview: 'RevisÃ£o',
    overlayStatusRunning: 'Em execuÃ§Ã£o',
    overlayQuickReplyPlaceholder: 'Resposta rÃ¡pida',
    overlayReplyAction: 'Responder',
    overlayQuickReplyAction: 'Enviar resposta rÃ¡pida',
    overlayDismissAction: 'Dispensar atividade',
    overlayTuckAction: 'Recolher',
    overlayClosePetAction: 'Fechar mascote',
    desktopOverlayEnabledTitle: 'Ativar sobreposiÃ§Ã£o de desktop',
    desktopOverlayEnabledSubtitle: 'Mostra a mascote em uma janela transparente de companheiro no desktop.',
    desktopOverlayDeviceOverrideTitle: 'SobreposiÃ§Ã£o de desktop neste dispositivo',
    desktopOverlayVisibilityModeTitle: 'Visibilidade da sobreposiÃ§Ã£o neste dispositivo',
    desktopOverlayVisibilityModeSubtitle: 'Escolha quando a mascote de desktop aparece localmente.',
    desktopOverlayResetPositionTitle: 'Redefinir posiÃ§Ã£o',
    desktopOverlayResetPositionSubtitle: 'Move a sobreposiÃ§Ã£o de volta para o canto inferior direito.',
    overrideInherit: 'Valor da conta',
    overrideEnabled: 'Ativado',
    overrideDisabled: 'Desativado',
    visibilityModeInherit: 'Valor da conta',
    visibilityModeAlwaysWhenEnabled: 'Sempre quando ativada',
    visibilityModeAttentionOrActive: 'AtenÃ§Ã£o ou ativo',
    visibilityModeAttentionOnly: 'Somente atenÃ§Ã£o',
  },

  settingsNotifications: {
        mutePhoneWhenComputerFocusedTitle: "Silenciar o telefone ao usar o computador",
        mutePhoneWhenComputerFocusedSubtitle: "Silencia as notificaÃ§Ãµes de pronto e as solicitaÃ§Ãµes enquanto alguma janela do Happier num computador estiver em foco. As notificaÃ§Ãµes sÃ£o retomadas quando nenhuma janela num computador estiver em foco.",
    badges: {
      title: 'Badges neste dispositivo',
      footer: 'Escolha quais atividades contribuem para o badge do Ã­cone do app neste dispositivo.',
      enabledTitle: 'Ativar badges',
      enabledSubtitle: 'Mostrar um badge no Ã­cone do app quando houver atividade que exija atenÃ§Ã£o',
      unreadTitle: 'SessÃµes nÃ£o lidas',
      unreadSubtitle: 'Contar sessÃµes que tÃªm atividade de transcriÃ§Ã£o nÃ£o lida',
      permissionRequestsTitle: 'SolicitaÃ§Ãµes de permissÃ£o',
      permissionRequestsSubtitle: 'Contar sessÃµes aguardando aprovaÃ§Ã£o',
      userActionsTitle: 'SolicitaÃ§Ãµes de aÃ§Ã£o',
      userActionsSubtitle: 'Contar sessÃµes aguardando uma resposta ou confirmaÃ§Ã£o',
      queuedTitle: 'Entrada de usuÃ¡rio em fila',
      queuedSubtitle: 'Contar sessÃµes com trabalho em fila que vocÃª ainda precisa enviar',
      friendRequestsTitle: 'SolicitaÃ§Ãµes de amizade',
      friendRequestsSubtitle: 'Adicionar solicitaÃ§Ãµes de amizade recebidas ao badge numÃ©rico',
      desktopDotTitle: 'Ponto no dock do desktop',
      desktopDotSubtitle: 'No desktop, mostrar um ponto quando houver apenas atividade da caixa de entrada nÃ£o numÃ©rica',
    },
    local: {
      title: 'NotificaÃ§Ãµes locais neste dispositivo',
      footer: 'Esses controles afetam como as notificaÃ§Ãµes aparecem neste dispositivo especÃ­fico.',
      enabledSubtitle: 'Permitir que este dispositivo mostre notificaÃ§Ãµes locais',
      readyTitle: 'Pronto',
      readySubtitle: 'Mostrar uma notificaÃ§Ã£o local quando um turno terminar',
      readyPreviewTitle: 'PrÃ©-visualizaÃ§Ãµes de mensagens prontas',
      readyPreviewSubtitle: 'Incluir a mensagem mais recente do assistente nas notificaÃ§Ãµes de pronto deste dispositivo',
      requestPreviewTitle: "PrÃ©-visualizaÃ§Ãµes de pedidos",
      requestPreviewSubtitle: "Incluir comandos que requerem permissÃ£o, perguntas e opÃ§Ãµes de resposta. Podem aparecer no ecrÃ£ de bloqueio.",
      permissionRequestsTitle: 'SolicitaÃ§Ãµes de permissÃ£o',
      permissionRequestsSubtitle: 'Mostrar uma notificaÃ§Ã£o local quando uma sessÃ£o precisar de aprovaÃ§Ã£o',
      userActionsTitle: 'SolicitaÃ§Ãµes de aÃ§Ã£o',
      userActionsSubtitle: 'Mostrar uma notificaÃ§Ã£o local quando uma sessÃ£o precisar da sua resposta',
    },
    desktop: {
      title: 'NotificaÃ§Ãµes de desktop',
      footer: 'Verifica a entrega de notificaÃ§Ãµes locais para este app de desktop.',
      permission: {
        title: 'PermissÃ£o do sistema',
        checkingSubtitle: 'Verificando a permissÃ£o de notificaÃ§Ãµes do macOS',
        grantedSubtitle: 'O macOS permite que este app envie notificaÃ§Ãµes',
        notGrantedSubtitle: 'Toque para solicitar a permissÃ£o de notificaÃ§Ãµes do macOS',
        errorSubtitle: 'NÃ£o foi possÃ­vel ler a permissÃ£o de notificaÃ§Ãµes do macOS',
      },
    },
    push: {
      title: "NotificaÃ§Ãµes push",
      footer:
        "Essas notificaÃ§Ãµes sÃ£o enviadas do seu CLI via Expo quando sua sessÃ£o precisa de atenÃ§Ã£o.",
      enabledSubtitle: "Permitir notificaÃ§Ãµes push nesta conta",
      troubleshootTitle: "Solucionar problemas",
      troubleshootSubtitle: "Ver permissÃµes e dispositivos registrados",
    },
    connectedServices: {
      title: "RecuperaÃ§Ã£o do provedor",
      footer: "Controla notificaÃ§Ãµes de troca de conta e recuperaÃ§Ã£o de quota.",
      accountSwitch: {
        title: "Trocas de conta",
        subtitle: "Notificar quando o Happier trocar automaticamente um provedor para outra conta conectada",
      },
      quotaBlocked: {
        title: "Quota bloqueada",
        subtitle: "Notificar quando um provedor nÃ£o puder continuar porque a quota acabou",
      },
      quotaRecovered: {
        title: "Quota recuperada",
        subtitle: "Notificar quando um provedor bloqueado puder continuar novamente",
      },
    },
    pushPriming: {
        title: 'Ativar as notificaÃ§Ãµes?',
        body: 'O Happier pode avisar quando um agente termina, precisa de uma decisÃ£o de permissÃ£o ou estÃ¡ Ã  sua espera. Pode alterar isto a qualquer momento nas DefiniÃ§Ãµes.',
        accept: 'Ativar',
        decline: 'Agora nÃ£o',
        blockedTitle: 'As notificaÃ§Ãµes estÃ£o bloqueadas',
        blockedBody: 'As notificaÃ§Ãµes estÃ£o desativadas para esta app nas definiÃ§Ãµes do sistema. Abra as definiÃ§Ãµes para as permitir.',
        openSettings: 'Abrir definiÃ§Ãµes',
        openSettingsFailed: 'NÃ£o foi possÃ­vel abrir as definiÃ§Ãµes do sistema.',
    },
    pushTroubleshooting: {
            remoteTest: {
                title: "Enviar teste remoto",
                subtitle: "Envie uma notificaÃ§Ã£o push real para este telefone atravÃ©s de uma mÃ¡quina conectada a este Home.",
                notRegistered: "Registre o token deste telefone e tente novamente.",
                noMachine: "Conecte uma mÃ¡quina a este Home para enviar um teste remoto.",
                accepted: "O serviÃ§o push aceitou o teste. Isso nÃ£o confirma que o telefone o recebeu ou exibiu. Confira suas notificaÃ§Ãµes.",
                rejected: "O serviÃ§o push nÃ£o confirmou a aceitaÃ§Ã£o. Confira suas notificaÃ§Ãµes e o registro antes de tentar novamente.",
                invalidCredentials: "O provedor push rejeitou as credenciais deste app. Confira a configuraÃ§Ã£o de APNs ou FCM.",
                unsupported: "Atualize a CLI do Happier da mÃ¡quina conectada para enviar testes remotos.",
                unconfirmed: "NÃ£o foi possÃ­vel confirmar o resultado. A solicitaÃ§Ã£o ainda pode ser concluÃ­da; confira suas notificaÃ§Ãµes antes de tentar novamente.",
            },
      status: {
        title: "Estado",
        footer: "Verifica a configuraÃ§Ã£o da conta, a permissÃ£o do sistema e o estado de registro no servidor.",
        accountSettingTitle: "ConfiguraÃ§Ã£o da conta",
        accountSettingEnabledSubtitle: "As notificaÃ§Ãµes push estÃ£o ativadas nesta conta",
        accountSettingDisabledSubtitle: "As notificaÃ§Ãµes push estÃ£o desativadas nesta conta",
      },
      permission: {
        title: "PermissÃ£o",
        loading: "Carregandoâ¦",
        loadingSubtitle: "Verificando permissÃµes de notificaÃ§Ãµes",
        runtimeUnavailable: 'IndisponÃ­vel',
        runtimeUnavailableSubtitle: 'NÃ£o foi possÃ­vel contactar o serviÃ§o de notificaÃ§Ãµes neste dispositivo.',
        runtimeTimeoutSubtitle: 'O serviÃ§o de notificaÃ§Ãµes nÃ£o respondeu. Verifique a ligaÃ§Ã£o ao servidor de desenvolvimento e tente novamente.',
        unsupported: "NÃ£o suportado",
        unsupportedSubtitle: "As permissÃµes push nÃ£o estÃ£o disponÃ­veis na web.",
        allowed: "Permitido",
        allowedSubtitle: "As notificaÃ§Ãµes estÃ£o permitidas para este app.",
        denied: "Negado",
        notRequested: "NÃ£o solicitado",
        canAskAgainSubtitle: "Toque para solicitar permissÃ£o.",
        openSettingsSubtitle: "Toque para abrir as configuraÃ§Ãµes do sistema.",
      },
      token: {
        title: "Este dispositivo",
        subtitle: ({ fingerprint }: { fingerprint: string }) =>
          `Token atual: ${fingerprint}`,
        unavailableSubtitle: "NÃ£o foi possÃ­vel obter um token push do Expo.",
        checkingSubtitle: 'A ler o token deste dispositivoâ¦',
        runtimeUnavailableSubtitle: 'NÃ£o foi possÃ­vel contactar o serviÃ§o de notificaÃ§Ãµes neste dispositivo.',
        runtimeTimeoutSubtitle: 'O serviÃ§o de notificaÃ§Ãµes nÃ£o respondeu a tempo.',
        deviceUnavailableSubtitle: 'Esta compilaÃ§Ã£o nÃ£o consegue fornecer um token push. Verifique se as notificaÃ§Ãµes push estÃ£o ativadas para esta compilaÃ§Ã£o.',
        registered: "Registrado",
      },
      actions: {
        title: "AÃ§Ãµes",
        footer: "Use estas etapas se as notificaÃ§Ãµes push nÃ£o estiverem chegando.",
        requestPermissionTitle: "Solicitar permissÃ£o",
        requestPermissionSubtitle: "PeÃ§a ao sistema a permissÃ£o de notificaÃ§Ãµes.",
        reregisterTitle: "Registrar o token novamente",
        reregisterSubtitle: "Enviar novamente o token deste dispositivo para o servidor.",
        refreshTitle: "Atualizar",
        refreshSubtitle: "Recarregar permissÃ£o, token e dispositivos do servidor.",
      },
      devices: {
        title: "Dispositivos registrados",
        footer: ({ count, serverUrl }: { count: string; serverUrl: string }) =>
          `${count} token${Number(count) === 1 ? "" : "s"} em ${serverUrl}`,
        emptyTitle: "Nenhum dispositivo",
        emptySubtitle: "Nenhum token push estÃ¡ registrado no servidor para esta conta.",
        clientServerUrl: ({ url }: { url: string }) => `Servidor: ${url}`,
        registeredAt: ({ at }: { at: string }) => `Registrado: ${at}`,
        lastSeenAt: ({ at }: { at: string }) => `Visto por Ãºltimo: ${at}`,
        thisDevice: "Este dispositivo",
      },
      loadError: "Falha ao carregar o status das notificaÃ§Ãµes push.",
      authRequired: "FaÃ§a login para gerenciar notificaÃ§Ãµes push.",
      remove: {
        confirmTitle: "Remover dispositivo",
        confirmBody: ({ fingerprint }: { fingerprint: string }) =>
          `Remover o token push ${fingerprint}?`,
        error: "Falha ao remover o token push.",
      },
    },
    webhooks: {
      title: 'NotificaÃ§Ãµes por webhook',
      footer: 'Envie notificaÃ§Ãµes de atividade remota para endpoints de webhook adicionais nesta conta.',
      addTitle: 'Adicionar webhook',
      addSubtitle: 'Entregar notificaÃ§Ãµes para outro endpoint',
      emptyTitle: 'Nenhum canal de webhook',
      emptySubtitle: 'Adicione um webhook para entregar eventos de atividade remota fora do Expo push.',
      enabledTitle: 'Ativar webhook',
      enabledSubtitle: 'As notificaÃ§Ãµes por webhook estÃ£o ativadas',
      disabledSubtitle: 'As notificaÃ§Ãµes por webhook estÃ£o desativadas',
      channelEnabledSubtitle: 'Permitir que este endpoint receba notificaÃ§Ãµes de atividade',
      urlPromptTitle: 'URL do webhook',
      urlPromptSubtitle: 'Insira a URL de destino para este webhook de notificaÃ§Ã£o.',
      urlPromptPlaceholder: 'https://hooks.example.test/notify',
      invalidUrlTitle: 'URL de webhook invÃ¡lida',
      invalidUrlSubtitle: 'Insira uma URL HTTP ou HTTPS vÃ¡lida.',
      deleteTitle: 'Remover webhook',
      deleteConfirm: ({ url }: { url: string }) => `Parar de enviar notificaÃ§Ãµes para ${url}?`,
      signingSecretTitle: 'Segredo de assinatura',
      signingSecretEmptySubtitle: 'Adicione um segredo compartilhado para assinar as cargas Ãºteis do webhook',
      signingSecretConfiguredSubtitle: 'As cargas Ãºteis do webhook sÃ£o assinadas com um segredo compartilhado',
      signingSecretPromptTitle: 'Segredo de assinatura do webhook',
      signingSecretPromptSubtitleAdd: 'Insira um segredo compartilhado para assinar a carga Ãºtil deste webhook.',
      signingSecretPromptSubtitleReplace: 'Insira um novo segredo compartilhado para substituir o segredo de assinatura existente.',
      signingSecretPromptPlaceholder: 'shared-secret',
      signingSecretClearAction: 'Limpar segredo',
      readyTitle: 'Pronto',
      readySubtitle: 'Enviar quando um turno terminar e o agente estiver aguardando seu comando',
      readyPreviewTitle: 'PrÃ©-visualizaÃ§Ãµes de mensagens prontas',
      readyPreviewSubtitle: 'Incluir o texto da mensagem mais recente do assistente nas notificaÃ§Ãµes de pronto deste webhook',
      requestPreviewTitle: "PrÃ©-visualizaÃ§Ãµes de pedidos",
      requestPreviewSubtitle: "Incluir comandos que requerem permissÃ£o, perguntas e opÃ§Ãµes de resposta nos dados deste webhook.",
      permissionRequestsTitle: 'SolicitaÃ§Ãµes de permissÃ£o',
      permissionRequestsSubtitle: 'Enviar quando uma sessÃ£o estiver bloqueada aguardando aprovaÃ§Ã£o',
      userActionsTitle: 'SolicitaÃ§Ãµes de aÃ§Ã£o',
      userActionsSubtitle: 'Enviar quando uma sessÃ£o precisar de uma resposta ou confirmaÃ§Ã£o',
    },
    foregroundBehavior: {
      title: "NotificaÃ§Ãµes no app",
      footer:
        "Controla as notificaÃ§Ãµes enquanto vocÃª usa o app. NotificaÃ§Ãµes da sessÃ£o que vocÃª estÃ¡ visualizando sÃ£o sempre silenciadas.",
      full: "Completas",
      fullDescription: "Mostrar banner e reproduzir som",
      silent: "Silenciosas",
      silentDescription: "Mostrar banner sem som",
      off: "Desativadas",
      offDescription: "Apenas badge, sem banner",
    },
    types: {
      title: "Tipos",
      footer: "Desative tipos individuais se quiser apenas certos alertas.",
      ready: {
        title: "Pronto",
        subtitle:
          "Notificar quando um turno termina e o agente estÃ¡ aguardando seu comando",
      },
      readyPreview: {
        title: 'PrÃ©-visualizaÃ§Ãµes de mensagens prontas',
        subtitle: 'Incluir o texto da mensagem mais recente do assistente nas notificaÃ§Ãµes push de turnos prontos',
      },
      requestPreview: {
          title: "PrÃ©-visualizaÃ§Ãµes de pedidos",
          subtitle: "Incluir comandos que requerem permissÃ£o, perguntas e opÃ§Ãµes de resposta. Podem aparecer no ecrÃ£ de bloqueio.",
      },
      permissionRequests: {
        title: "SolicitaÃ§Ãµes de permissÃ£o",
        subtitle:
          "Notificar quando uma sessÃ£o estÃ¡ bloqueada aguardando uma aprovaÃ§Ã£o",
      },
      userActions: {
        title: "SolicitaÃ§Ãµes de aÃ§Ã£o",
        subtitle:
          "Notificar quando uma sessÃ£o precisa de uma resposta ou confirmaÃ§Ã£o",
      },
    },
  },

    notifications: {
        permissionActionNeedsReview: "NÃ£o foi possÃ­vel confirmar a resposta enviada pela notificaÃ§Ã£o. Revise as solicitaÃ§Ãµes pendentes antes de responder novamente.",
        permissionActionReviewUnavailable: "NÃ£o foi possÃ­vel abrir o Home e a conta desta resposta. Verifique a conexÃ£o e o login nas ConfiguraÃ§Ãµes e, depois, as solicitaÃ§Ãµes pendentes.",
      actions: {
            reviewPendingRequests: "Revisar solicitaÃ§Ãµes pendentes",
            questionReply: "Responder",
            questionPlaceholder: "Sua resposta",
        allow: 'Permitir',
        deny: 'Negar',
        answer: 'Responder',
      },
      activity: {
        defaultSessionTitle: 'SessÃ£o',
        readyFallbackBody: 'O turno terminou. Abra a sessÃ£o para continuar.',
        permissionFallbackBody: 'AprovaÃ§Ã£o necessÃ¡ria.',
        userActionFallbackBody: 'Esta sessÃ£o precisa da sua resposta.',
        requestLabels: {
            command: "Comando",
            file: "Ficheiro",
            selectOne: "Selecione uma opÃ§Ã£o",
            selectMultiple: "Selecione vÃ¡rias opÃ§Ãµes",
            customAnswer: "Resposta personalizada permitida",
            localMessages: "Mensagens locais",
            remoteMessages: "Mensagens remotas",
        },
      },
      channels: {
        default: 'PadrÃ£o',
        permissionRequests: 'SolicitaÃ§Ãµes de permissÃ£o',
        userActionRequests: 'SolicitaÃ§Ãµes de aÃ§Ã£o',
      },
    },

  settingsProviders: {
        sessionRetention: {
            invalidSettings: "Repare o JSON das definiÃ§Ãµes do Claude e volte a ligar esta mÃ¡quina para tentar novamente.",
            permissionDenied: "Permita o acesso ao ficheiro de definiÃ§Ãµes do Claude e volte a ligar esta mÃ¡quina.",
            writeFailed: "NÃ£o foi possÃ­vel guardar as definiÃ§Ãµes do Claude. Verifique o acesso ao ficheiro e volte a ligar a mÃ¡quina.",
            managedUnreadable: "NÃ£o foi possÃ­vel ler as definiÃ§Ãµes da organizaÃ§Ã£o. Verifique as permissÃµes no Claude antes de alterar a retenÃ§Ã£o.",
            group: "Grupo",
            title: "RetenÃ§Ã£o de sessÃµes",
            footer: "Configure a retenÃ§Ã£o do Claude ao nÃ­vel do utilizador nas suas mÃ¡quinas. As definiÃ§Ãµes do projeto, da organizaÃ§Ã£o ou de inÃ­cio explÃ­cito podem substituÃ­-la.",
            policy: "Manter histÃ³rico local",
            unmanaged: "Manter definiÃ§Ãµes existentes",
            unmanagedHint: "Parar de gerir a retenÃ§Ã£o; as alteraÃ§Ãµes anteriores permanecem.",
            providerDefault: "PadrÃ£o do Claude",
            providerDefaultHint: "Remover o prazo do utilizador e usar o padrÃ£o do Claude.",
            year: "1 ano (365 dias)",
            century: "100 anos (36.500 dias)",
            custom: "Dias personalizados",
            customDays: "NÃºmero de dias",
            invalidDays: "Introduza um nÃºmero inteiro positivo de dias.",
            machines: "Estado das mÃ¡quinas",
            noMachines: "As mÃ¡quinas emparelhadas aparecem aqui.",
            native: "Claude nativo",
            profile: "Perfil",
            applied: "Configurado",
            unmanagedStatus: "NÃ£o gerido",
            pending: "Ã espera da mÃ¡quina",
            unknown: "Atualize o daemon para ver o estado",
            error: "NÃ£o foi possÃ­vel aplicar a retenÃ§Ã£o",
            managed: "A polÃ­tica da organizaÃ§Ã£o pode substituir a retenÃ§Ã£o",
            offline: "Offline Â· Ãºltimo estado confirmado",
            confirmTitle: "Reduzir a retenÃ§Ã£o do Claude?",
            confirmBody: "Um prazo mais curto pode permitir ao Claude eliminar o histÃ³rico local antigo. O histÃ³rico eliminado nÃ£o pode ser recuperado. As definiÃ§Ãµes do projeto ou da organizaÃ§Ã£o podem prevalecer.",
            confirmAction: "Aplicar retenÃ§Ã£o",
        },
        title: "ConfiguraÃ§Ãµes do provedor de IA",
        entrySubtitle: "Configure opÃ§Ãµes especÃ­ficas do provedor",
        footer:
        "Configure opÃ§Ãµes especÃ­ficas do provedor. Essas configuraÃ§Ãµes podem afetar o comportamento da sessÃ£o.",
      configuration: 'ConfiguraÃ§Ã£o',
      cliConnection: 'ConexÃ£o CLI',
      capabilities: 'Capacidades',
      models: 'Modelos',
      providerSubtitle: "ConfiguraÃ§Ãµes especÃ­ficas do provedor",
      stateEnabled: "Ativado",
      stateDisabled: "Desativado",
      channelStable: "EstÃ¡vel",
      channelExperimental: "Em testes",
      supported: "Suportado",
      notSupported: "NÃ£o suportado",
      allowed: "Permitido",
      notAllowed: "NÃ£o permitido",
      notAvailable: "NÃ£o disponÃ­vel",
      enabledTitle: "Ativado",
      enabledSubtitle: "Use este backend em seletores, perfis e sessÃµes",
      releaseChannelTitle: "Canal de lanÃ§amento",
      capabilitiesTitle: "Capacidades",
      resumeSupportTitle: "Suporte a retomada",
      sessionModeSupportTitle: "Suporte a modo de sessÃ£o",
      runtimeModeSwitchingTitle: "Troca de modo em tempo de execuÃ§Ã£o",
      localControlTitle: "Controle local",
      resumeSupportSupported: "Suportado",
      resumeSupportSupportedExperimental: "Suportado (em testes)",
      resumeSupportNotSupported: "NÃ£o suportado",
      sessionModeNone: "Sem modos ACP",
      sessionModeAcpPolicyPresets: "PredefiniÃ§Ãµes de polÃ­ticas ACP",
      sessionModeAcpAgentModes: "Modos de agente ACP",
      sessionModeDynamicPolicyModes: "Modos dinÃ¢micos de polÃ­tica",
      sessionModeDynamicAgentModes: "Modos dinÃ¢micos de agente",
      sessionModeStaticAgentModes: "Modos de agente estÃ¡ticos",
      runtimeSwitchNone: "Sem troca em tempo de execuÃ§Ã£o",
      runtimeSwitchMetadataGating: "Limitado por metadados",
      runtimeSwitchAcpSetSessionMode: "ACP: setSessionMode",
      runtimeSwitchSessionModeApi: "API de modo de sessÃ£o",
      runtimeSwitchProviderNative: "Nativo do provedor",
      modelsTitle: "Modelos",
      modelSelectionTitle: "SeleÃ§Ã£o de modelo",
      freeformModelIdsTitle: "IDs de modelo livres",
      defaultModelTitle: "Modelo padrÃ£o",
      catalogModelListTitle: "Lista de modelos do catÃ¡logo",
      catalogModelListEmpty: "Nenhum modelo de catÃ¡logo disponÃ­vel",
      dynamicModelProbeTitle: "Sondagem dinÃ¢mica de modelos",
      dynamicModelProbeAuto: "AutomÃ¡tico",
      dynamicModelProbeStaticOnly: "Somente estÃ¡tico",
      nonAcpApplyScopeTitle: "Escopo de aplicaÃ§Ã£o do modelo (sem ACP)",
      nonAcpApplyScopeSpawnOnly: "Aplicar ao iniciar a sessÃ£o",
      nonAcpApplyScopeNextPrompt: "Aplicar na prÃ³xima mensagem",
      acpApplyBehaviorTitle: "Comportamento de aplicaÃ§Ã£o do modelo (ACP)",
      acpApplyBehaviorSetModel: "Definir modelo ao vivo",
      acpApplyBehaviorRestartSession: "Reiniciar sessÃ£o",
      acpConfigOptionTitle: "ID de opÃ§Ã£o de config do modelo ACP",
      cliConnectionTitle: "CLI e conexÃ£o",
      targetMachineTitle: "MÃ¡quina de destino",
      detectedCliTitle: "CLI detectado",
      installSetupTitle: "InstalaÃ§Ã£o / configuraÃ§Ã£o",
      installInfoSeeSetupGuide: "Ver guia de configuraÃ§Ã£o",
      installInfoUseProviderCliInstaller: "Use o instalador CLI do provedor",
      setup: {
          selectionFooter: "Escolha um ou mais provedores e conclua um de cada vez na mÃ¡quina selecionada.",
          startTitle: "Configurar provedores",
          startDescription: "Coloque os provedores selecionados na fila e siga a instalaÃ§Ã£o e o login em um Ãºnico fluxo canÃ´nico.",
          queueTitle: "Fila de configuraÃ§Ã£o de provedores",
          queueDescription: ({ provider }: { provider: string }) => `Conclua ${provider} e continue para o prÃ³ximo provedor na fila.`,
          activeDescription: "Provedor atual na fila",
          activeStatus: "Em andamento",
          completedStatus: "ConcluÃ­do",
          skippedStatus: "Ignorado",
          skipAction: "Ignorar este provedor",
          completedTitle: "ConfiguraÃ§Ã£o de provedores concluÃ­da",
          completedDescription: "VocÃª chegou ao fim da fila de provedores selecionada.",
      },
      cliSourcePreference: {
        title: "PreferÃªncia da origem da CLI",
        subtitle:
          "Escolha se o Happier deve preferir a CLI do sistema ou a instalaÃ§Ã£o gerenciada quando ambas existirem.",
        options: {
          systemFirst: {
            title: "Preferir instalaÃ§Ã£o do sistema",
            subtitle: "Preferir a CLI jÃ¡ instalada nesta mÃ¡quina.",
          },
          managedFirst: {
            title: "Preferir instalaÃ§Ã£o gerenciada",
            subtitle: "Preferir a CLI instalada pelo Happier para este provedor.",
          },
        },
      },
      cliInstaller: {
        installTitle: ({ provider }: { provider: string }) =>
          `Instalar ${provider} CLI`,
        reinstallTitle: ({ provider }: { provider: string }) =>
          `Reinstalar ${provider} CLI`,
        autoInstallUnavailable:
          "A instalaÃ§Ã£o automÃ¡tica nÃ£o estÃ¡ disponÃ­vel para esta mÃ¡quina.",
        installSubtitle:
          "Instala o CLI do provedor na mÃ¡quina selecionada (best-effort).",
        reinstallSubtitle:
          "Executa novamente o instalador do provedor mesmo se o CLI jÃ¡ estiver presente.",
        confirmInstallTitle: ({ provider }: { provider: string }) => `Instalar ${provider} CLI?`,
        confirmReinstallTitle: ({ provider }: { provider: string }) => `Reinstalar ${provider} CLI?`,
        confirmBody: ({ provider }: { provider: string }) =>
          `Isto executarÃ¡ os comandos do instalador de ${provider} na mÃ¡quina selecionada. Continue apenas se confiar no provedor.`,
        confirmInstallConfirm: "Instalar",
        confirmReinstallConfirm: "Reinstalar",
        noMachineSelected: "Nenhuma mÃ¡quina selecionada.",
        installNotSupported: "InstalaÃ§Ã£o nÃ£o suportada nesta mÃ¡quina.",
        installFailed: "Falha na instalaÃ§Ã£o.",
        installed: "Instalado.",
        logPath: ({ logPath }: { logPath: string }) => `Log: ${logPath}`,
      },
      setupGuideUrlTitle: "URL do guia de configuraÃ§Ã£o",
      authentication: {
        title: "AutenticaÃ§Ã£o",
        footer: "Revise o estado de autenticaÃ§Ã£o local da CLI e inicie sessÃ£o quando houver suporte.",
        terminalTitle: "Terminal de login do provedor",
        logInTitle: "Iniciar sessÃ£o",
        logInSubtitle: "Abra um terminal e execute o fluxo de login do provedor nesta mÃ¡quina.",
        reauthenticateTitle: "Reautenticar",
        reauthenticateSubtitle: "Abra um terminal e renove o login do provedor nesta mÃ¡quina.",
        deviceCodeTitle: "Usar cÃ³digo do dispositivo",
        deviceCodeSubtitle: "Autentique-se numa mÃ¡quina remota ou sem interface com um cÃ³digo do dispositivo.",
        checkNowTitle: "Verificar agora",
        checkNowSubtitle: "Atualize o estado de autenticaÃ§Ã£o local detectado.",
        statusTitle: "Estado",
        loggedInAsTitle: "SessÃ£o iniciada como",
        methodTitle: "MÃ©todo de autenticaÃ§Ã£o",
        sourceTitle: "Origem das credenciais",
        reasonTitle: "Problema",
        lastCheckedTitle: "Ãltima verificaÃ§Ã£o",
        stateUnknown: "Desconhecido",
        stateLoggedIn: "SessÃ£o iniciada",
        stateLoggedOut: "SessÃ£o encerrada",
        methods: {
          apiKeyEnv: "VariÃ¡vel de ambiente da chave de API",
          authTokenEnv: "VariÃ¡vel de ambiente do token de autenticaÃ§Ã£o",
          credentialsFile: "Arquivo de credenciais",
          oauthCli: "Login OAuth da CLI",
          configFile: "Arquivo de configuraÃ§Ã£o",
          gcloudAdc: "Credenciais padrÃ£o do aplicativo Google Cloud",
          unknown: "Desconhecido",
        },
        reasons: {
          missingCredentials: "Credenciais ausentes",
          expired: "Credenciais expiradas",
          cliMissing: "CLI nÃ£o instalado",
          probeFailed: "Falha na verificaÃ§Ã£o de estado",
          timeout: "A verificaÃ§Ã£o de estado excedeu o tempo limite",
          unsupported: "A autenticaÃ§Ã£o local nÃ£o Ã© suportada",
          interactiveBlocked: "O login interativo estÃ¡ bloqueado",
          notConfigured: "NÃ£o configurado",
        },
        sources: {
          environment: "Ambiente",
          file: "Arquivo",
          command: "Comando",
          mixed: "Misto",
        },
      },
      connectedServiceTitle: "ServiÃ§o conectado",
      notFoundTitle: "Provedor nÃ£o encontrado",
      notFoundSubtitle: "Este provedor nÃ£o tem tela de configuraÃ§Ãµes.",
      noOptionsAvailable: "Sem opÃ§Ãµes disponÃ­veis",
      invalidNumber: "NÃºmero invÃ¡lido",
    invalidJson: "JSON invÃ¡lido",
      plugins: {
            claude: {
                title: "Claude Code",
                responseLocationOptions: {
                    app_and_terminal: { title: "App e terminal", subtitle: "Responda na app Happier ou no terminal do Claude Code." },
                    app_only: { title: "Pedidos na app", subtitle: "Use o fluxo de pedidos existente na app. O Claude pode continuar a aceitar respostas no seu terminal." },
                    terminal_only: { title: "Apenas terminal", subtitle: "Responda no terminal do Claude Code." },
                },
                sections: {
                    claudeModelDiscovery: {
                        title: "Descoberta de modelos",
                        footer: "Controla se o Happier pergunta Ã  Anthropic quais modelos estÃ£o disponÃ­veis para a conta Claude selecionada."
                    },
                    claudeUnifiedTerminal: {
                        title: "Runtime de terminal unificado",
                        footer: "Quando ativado, o Happier envia prompts para a mesma sessao de terminal do Claude Code em vez de iniciar um runner Agent SDK separado."
                    },
                    claudeCodeExperiments: {
                        title: "Experimentos do Claude Code",
                        footer: "Estas configuracoes se aplicam tanto as sessoes locais do Claude (terminal) quanto as remotas (Agent SDK) iniciadas pelo Happier."
                    },
                    claudeIdleReclaim: {
                        title: "SessÃµes inativas",
                        footer: "O prÃ³ximo prompt retoma a mesma sessÃ£o do Claude e pode demorar um pouco mais. O estado em memÃ³ria Ã© liberado. Tarefas em segundo plano, trabalho agendado e checkpoints de arquivos a mantÃªm ativa. As sessÃµes de terminal unificado continuam ativas."
                    },
                    claudeRemoteSdk: {
                        title: "Runtime classico (fallback Agent SDK)",
                        footer: "Use o caminho Agent SDK quando o runtime de terminal unificado estiver desativado ou indisponivel."
                    }
                },
                fields: {
                    claudeDynamicModelProbeEnabled: {
                        title: "Descobrir modelos disponÃ­veis",
                        subtitle: "Permite que o Happier consulte a Anthropic com a conta Claude selecionada. Desative para usar o catÃ¡logo integrado do Happier sem ler as credenciais nativas do Claude Code."
                    },
                    claudeUnifiedTerminalEnabled: {
                        title: "Usar runtime de terminal unificado",
                        subtitle: "Controle o Claude pela sessao de terminal para que a UI e o terminal compartilhem uma execucao do Claude Code."
                    },
                    claudeUnifiedTerminalHost: {
                        title: "Host do terminal",
                        subtitle: "Escolha como o Happier hospeda a sessao de terminal compartilhada do Claude.",
                        options: {
                            auto: {
                                title: "Automatico",
                                subtitle: "Usa tmux quando disponivel; caso contrario, usa o zellij incluido."
                            },
                            tmux: {
                                title: "tmux",
                                subtitle: "Usa a instalacao do tmux do sistema."
                            },
                            zellij: {
                                title: "zellij",
                                subtitle: "Usa o host zellij incluido no Happier."
                            }
                        }
                    },
                    claudeUnifiedTerminalQuestionResponseLocation: {
                        title: "Responder a perguntas",
                        subtitle: "Escolha onde responder a perguntas durante as sessÃµes de terminal unificado."
                    },
                    claudeUnifiedTerminalPermissionResponseLocation: {
                        title: "Aprovar pedidos de permissÃ£o",
                        subtitle: "Escolha onde aprovar pedidos de permissÃ£o durante as sessÃµes de terminal unificado."
                    },
                    claudeUnifiedTerminalResumeChoice: {
                        title: "Retomada de sessoes grandes",
                        subtitle: "Escolha como o Happier responde quando o Claude pergunta como retomar uma sessao grande.",
                        options: {
                            ask_every_time: {
                                title: "Perguntar sempre",
                                subtitle: "Mostra uma acao do usuario na sessao sempre que o Claude perguntar."
                            },
                            resume_from_summary: {
                                title: "Retomar do resumo",
                                subtitle: "Usa o resumo do Claude para retomar sessoes grandes mais rapidamente."
                            },
                            resume_full_session: {
                                title: "Retomar sessao completa",
                                subtitle: "Carrega todo o contexto da sessao quando o Claude oferecer essa opcao."
                            }
                        }
                    },
                    claudeUnifiedTerminalWorkspaceTrust: {
                        title: "ConfianÃ§a no workspace",
                        subtitle: "Escolha como o Happier responde quando o Claude pergunta se deve confiar num workspace.",
                        options: {
                            ask_every_time: {
                                title: "Perguntar sempre",
                                subtitle: "Mostrar na sessÃ£o a pergunta exata sobre a confianÃ§a no workspace."
                            },
                            always_trust_happier_workspaces: {
                                title: "Confiar sempre nos workspaces do Happier",
                                subtitle: "Confiar no prompt atual do Claude recapturado para workspaces abertos pelo Happier."
                            },
                            always_reject_happier_workspaces: {
                                title: "Rejeitar sempre os workspaces do Happier",
                                subtitle: "Rejeitar o prompt atual do Claude recapturado para workspaces abertos pelo Happier."
                            }
                        }
                    },
                    claudeCodeIncludeInNativeHistory: {
                        title: "Mostrar sessÃµes no Claude Code",
                        subtitle: "Usar a atribuiÃ§Ã£o de Happier para novas sessÃµes Claude, incluindo as do Agent SDK. Desativado mantÃ©m os padrÃµes de execuÃ§Ã£o."
                    },
                    claudeCodeExperimentalAgentTeamsEnabled: {
                        title: "Forcar ativacao do Agent Teams",
                        subtitle: "Ativa o Agent Teams experimental do Claude Code (enxame de agentes) em todas as sessoes do Claude iniciadas pelo Happier."
                    },
                    claudeRemoteIdleReclaimEnabled: {
                        title: "Liberar processos inativos do Claude",
                        subtitle: "Libera memÃ³ria apÃ³s um perÃ­odo sem atividade. Desativado por padrÃ£o."
                    },
                    claudeRemoteIdleReclaimTimeoutMinutes: {
                        title: "Tempo de inatividade (minutos)",
                        subtitle: "Escolha por quanto tempo uma sessÃ£o remota do Claude com esta opÃ§Ã£o ativada permanece pronta."
                    },
                    claudeRemoteAgentSdkEnabled: {
                        title: "Usar fallback Agent SDK",
                        subtitle: "Quando o runtime de terminal unificado esta desativado, encaminha as sessoes Claude controladas pelo Happier pelo Agent SDK."
                    },
                    claudeRemoteDebugEnabled: {
                        title: "Modo debug",
                        subtitle: "Ativa logs de debug do Claude Code (equivalente a --debug)."
                    },
                    claudeRemoteVerboseEnabled: {
                        title: "Detalhado",
                        subtitle: "Ativa logging verboso (equivalente a --verbose)."
                    },
                    claudeRemoteDebugCategories: {
                        title: "Categorias de debug",
                        subtitle: "Filtro opcional de categorias. Quando vazio, o Claude registra todas as categorias de debug.",
                        options: {
                            api: {
                                title: "API",
                                subtitle: "Requisicoes e respostas HTTP/API."
                            },
                            mcp: {
                                title: "MCP",
                                subtitle: "Conexoes de servidores MCP e trafego de ferramentas."
                            },
                            hooks: {
                                title: "Hooks",
                                subtitle: "Ciclo de vida de hooks e execucao de comandos."
                            },
                            file: {
                                title: "Arquivos",
                                subtitle: "Operacoes de sistema de arquivos e helpers."
                            },
                            '1p': {
                                title: "1p",
                                subtitle: "Categoria interna first-party."
                            }
                        }
                    },
                    claudeRemoteSettingSourcesV2: {
                        title: "Fontes de configuracao",
                        subtitle: "Controla quais configuracoes do Claude sao carregadas.",
                        options: {
                            user: {
                                title: "Usuario",
                                subtitle: "Carrega a configuracao global de usuario do Claude."
                            },
                            project: {
                                title: "Projeto",
                                subtitle: "Carrega as configuracoes do repositorio (incluindo CLAUDE.md)."
                            },
                            local: {
                                title: "Local",
                                subtitle: "Carrega substituicoes apenas locais."
                            }
                        }
                    },
                    claudeLocalPermissionBridgeEnabled: {
                        title: "Experimental: ponte local de permissoes",
                        subtitle: "Encaminhe para o Happier os pedidos de permissÃ£o das sessÃµes Claude locais clÃ¡ssicas. As sessÃµes de terminal unificado usam as opÃ§Ãµes de resposta acima."
                    },
                    claudeLocalPermissionBridgeWaitIndefinitely: {
                        title: "Manter pedidos abertos ate responder",
                        subtitle: "Quando ativado, o Happier mantem os pedidos de permissao local do Claude pendentes ate voce aprovar ou negar pela interface."
                    },
                    claudeLocalPermissionBridgeTimeoutSeconds: {
                        title: "Tempo limite opcional de permissao (segundos)",
                        subtitle: "Usado apenas quando a espera indefinida estiver desligada. Depois desse tempo, o Happier volta ao prompt de terminal do Claude."
                    },
                    claudeRemoteEnableFileCheckpointing: {
                        title: "Checkpoints de arquivo + /rewind",
                        subtitle: "Ativa checkpoints de arquivo e /rewind (somente arquivos; nao rebobina a conversa). Use /checkpoints para listar e /rewind --confirm para aplicar (mais sobrecarga)."
                    },
                    claudeRemoteMaxThinkingTokens: {
                        title: "Maximo de tokens de raciocinio",
                        subtitle: "Limita o orcamento interno de raciocinio do Claude (null = padrao)."
                    },
                    claudeRemoteDisableTodos: {
                        title: "Desativar TODOs",
                        subtitle: "Impede que o Claude crie itens TODO no modo remoto."
                    },
                    claudeRemoteStrictMcpServerConfig: {
                        title: "Configuracao estrita de servidor MCP",
                        subtitle: "Falha se qualquer configuracao de servidor MCP for invalida."
                    },
                    claudeRemoteAdvancedOptionsJson: {
                        title: "Opcoes avancadas (JSON)",
                        subtitle: "Substituicoes avancadas do Agent SDK para usuarios experientes (validadas no cliente)."
                    }
                }
            },
            opencode: {
                title: "OpenCode",
                sections: {
                    cliGeneration: {
                        title: "VersÃ£o do OpenCode",
                        footer: "AutomÃ¡tico prefere opencode, recorre a opencode2 e detecta a API do servidor apÃ³s a inicializaÃ§Ã£o. EstÃ¡vel sempre seleciona opencode, mas ainda detecta V1 ou V2. V2 prefere opencode2 e, caso contrÃ¡rio, usa opencode com V2 selecionado. As ferramentas MCP do Happier funcionam com V2 no modo ACP; a API de servidor ainda nÃ£o oferece registro MCP dinÃ¢mico."
                    },
                    backendMode: {
                        title: "Modo de backend",
                        footer: "O modo servidor libera perguntas e fork nativo. O modo ACP e um fallback legado."
                    },
                    server: {
                        title: "Conexao do servidor",
                        footer: "Deixe vazio para usar o ciclo de vida do servidor OpenCode gerenciado pelo Happier. Defina uma URL http(s) absoluta para se conectar a um servidor OpenCode existente."
                    }
                },
                fields: {
                    opencodeCliGeneration: {
                        title: "GeraÃ§Ã£o da CLI",
                        subtitle: "Escolha qual comando OpenCode instalado o Happier inicia.",
                        options: {
                            auto: { title: "AutomÃ¡tico (recomendado)", subtitle: "Prefere opencode e recorre a opencode2." },
                            stable: { title: "EstÃ¡vel", subtitle: "Sempre inicia opencode e detecta a API apÃ³s a inicializaÃ§Ã£o." },
                            v2: { title: "V2", subtitle: "Prefere opencode2; caso contrÃ¡rio, inicia opencode com V2 selecionado." }
                        }
                    },
                    opencodeBackendMode: {
                        title: "Modo de backend do OpenCode",
                        subtitle: "Escolha o backend de integracao.",
                        options: {
                            server: {
                                title: "Servidor (recomendado)",
                                subtitle: "Usa as APIs de servidor do OpenCode para mais recursos e confiabilidade."
                            },
                            acp: {
                                title: "ACP (legado)",
                                subtitle: "Roteia o OpenCode via ACP; com menos recursos."
                            }
                        }
                    },
                    opencodeServerBaseUrl: {
                        title: "URL de servidor OpenCode existente",
                        subtitle: "Substituicao opcional para um servidor OpenCode gerenciado pelo usuario."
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
                        title: "CLI do Cursor",
                        footer: "Use um binÃ¡rio especÃ­fico do Cursor quando a detecÃ§Ã£o automÃ¡tica nÃ£o for suficiente. O Happier prefere cursor-agent e pode usar agent como alternativa quando ativado."
                    }
                },
                fields: {
                    cursorBinaryPath: {
                        title: "Caminho do binÃ¡rio do Cursor",
                        subtitle: "Caminho absoluto opcional para cursor-agent ou agent."
                    },
                    cursorApiEndpoint: {
                        title: "Endpoint da API do Cursor",
                        subtitle: "SubstituiÃ§Ã£o opcional do endpoint da API do Cursor Agent."
                    },
                    cursorAgentFallbackEnabled: {
                        title: "Permitir alternativa agent",
                        subtitle: "Use o comando agent quando cursor-agent nÃ£o estiver disponÃ­vel."
                    }
                }
            },
            customAcp: {
                title: "ACP personalizado"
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
              title: "Modo de roteamento",
              footer:
                "Escolha como o Codex Ã© roteado. App Server Ã© o padrÃ£o recomendado. AlternÃ¢ncia local/remota e retomada funcionam com App Server; ACP continua disponÃ­vel como fallback legado.",
            },
            installOverrides: {
              title: "SubstituiÃ§Ãµes de origem de instalaÃ§Ã£o",
              footer:
                "Opcional. Deixe vazio para usar as origens de instalaÃ§Ã£o padrÃ£o.",
            },
          },
          fields: {
            codexReasoningSummaries: {
                title: "Resumos do raciocÃ­nio",
                footer: "Controla se o Codex gera resumos, independentemente da exibiÃ§Ã£o na conversa. Aplica-se ao iniciar ou retomar uma sessÃ£o. A disponibilidade depende do modelo.",
                generation: "GeraÃ§Ã£o",
                options: {
                    default: "Use a configuraÃ§Ã£o do Codex ou o padrÃ£o do modelo.",
                    enabled: "Solicite resumos quando o modelo oferecer suporte.",
                    disabled: "NÃ£o gere resumos do raciocÃ­nio.",
                },
            },
            codexBackendMode: {
              title: "Modo de roteamento do Codex",
              subtitle: "Selecione App Server, ACP ou MCP.",
              options: {
                appServer: {
                  title: "Servidor do app",
                  subtitle: "Modo oficial recomendado do Codex app-server",
                },
                acp: {
                  title: "ACP",
                  subtitle: "Roteie o Codex via ACP (codex-acp)",
                },
                mcp: {
                  title: "MCP",
                  subtitle: "Modo MCP padrÃ£o do Codex",
                },
              },
            },
          },
        },
      },
  },

  workspaceCockpit: {
    openCockpit: 'Abrir cockpit',
    openClassicView: 'Abrir visualizaÃ§Ã£o clÃ¡ssica',
    tabs: 'Abas',
    previousSession: 'SessÃ£o anterior',
    nextSession: 'PrÃ³xima sessÃ£o',
    sessionPosition: ({ position, total }: { position: number; total: number }) => position + ' de ' + total,
    switchedToSession: ({ name, position, total }: { name: string; position: number; total: number }) => 'Mudaste para ' + name + ', ' + position + ' de ' + total,
  },

  settingsAppearance: {
    tabBarAppearance: {
      sideRailTitle: "Abas na barra lateral",
      sideRailSubtitle: "Desative para usar a barra de abas do Happier e seus gestos de deslizar.",
      title: 'Barra de abas',
      footer: 'Personalize a barra de abas inferior.',
      showLabels: 'Mostrar rÃ³tulos das abas',
      size: 'Tamanho da barra de abas',
      sizeCompact: 'Compacto',
      sizeRegular: 'Normal',
      sizeLarge: 'Grande',
    },
    glass: {
      title: 'SuperfÃ­cies de vidro',
      footer: 'Use um material de desfoque translÃºcido para as superfÃ­cies de vidro flutuantes: a barra de abas, o botÃ£o para ir ao final e mais.',
      enable: 'Desfoque de vidro',
      intensity: 'Intensidade do desfoque',
      intensityLight: 'Leve',
      intensityRegular: 'Normal',
      intensityStrong: 'Forte',
      composer: 'Compositor de vidro',
      composerHint: 'Combine com a barra de abas â use a cor da superfÃ­cie dela e projete uma sombra no compositor de mensagens.',
    },
    tabBarBadges: {
      title: 'Selos da barra de abas',
      footer: 'Escolha quais selos aparecem na barra de abas inferior.',
      gitTitle: 'Selo da aba Git',
      gitChangedFiles: 'Arquivos modificados',
      gitDiffLines: 'Linhas adicionadas e removidas',
      gitOff: 'Desativado',
    },
    ...settingsAppearanceTranslationExtension,
    // Appearance settings screen
    theme: "Tema",
    themeDescription: "Escolha seu esquema de cores preferido",
    themeOptions: {
      adaptive: "Adaptativo",
      light: "Claro",
      dark: "Escuro",
    },
    themeDescriptions: {
      adaptive: "Usar configuraÃ§Ãµes do sistema",
      light: "Sempre usar tema claro",
      dark: "Sempre usar tema escuro",
    },
    display: "ExibiÃ§Ã£o",
    displayDescription: "Controle layout e espaÃ§amento",
    contentWidth: "Largura do conteÃºdo",
    contentWidthDescription:
      "Escolha atÃ© que largura o conteÃºdo principal pode crescer",
    contentWidthOptions: {
      compact: "Compacta",
      compactDescription: "Mantenha o conteÃºdo principal limitado a 850 px",
      medium: "MÃ©dia",
      mediumDescription: "Permita que o conteÃºdo principal chegue a 960 px",
      full: "Largura total",
      fullDescription: "Use a largura disponÃ­vel da janela",
    },
    feedback: "Resposta",
    haptics: "Resposta tÃ¡til",
    hapticsDescription: "Use a resposta tÃ¡til para aÃ§Ãµes e reordenaÃ§Ã£o neste dispositivo.",
    backdropBlur: "Desfoque de fundo",
    backdropBlurDescription:
      "Use desfoque de fundo atrÃ¡s de modais e menus. Desative para melhorar o desempenho do navegador.",
    multiPanePanels: "PainÃ©is Ã  direita",
    multiPanePanelsDescription:
      "Mostre painÃ©is laterais redimensionÃ¡veis para arquivos e controle de cÃ³digo fonte (web/tablet)",
    sessionsRightPaneDefaultOpen: "Mostrar sempre a barra lateral direita nas sessÃµes",
    sessionsRightPaneDefaultOpenDescription:
      "Abrir automaticamente a barra lateral direita ao entrar numa sessÃ£o (web/tablet)",
    detailsPaneTabsBehavior: "Abas do editor",
    detailsPaneTabsBehaviorDescription:
      "Escolha como as abas de arquivo se comportam no painel do editor",
    detailsPaneTabsBehaviorOptions: {
      preview: "Aba de prÃ©-visualizaÃ§Ã£o",
      persistent: "Abas persistentes",
    },
    inlineToolCalls: "Chamadas de ferramentas inline",
    inlineToolCallsDescription:
      "Exibir chamadas de ferramentas diretamente nas mensagens do chat",
    expandTodoLists: "Expandir listas de tarefas",
    expandTodoListsDescription:
      "Mostrar todas as tarefas em vez de apenas as mudanÃ§as",
    showLineNumbersInDiffs: "Mostrar nÃºmeros de linha nos diffs",
    showLineNumbersInDiffsDescription:
      "Exibir nÃºmeros de linha nos diffs de cÃ³digo",
    showLineNumbersInToolViews:
      "Mostrar nÃºmeros de linha nas visualizaÃ§Ãµes de ferramentas",
    showLineNumbersInToolViewsDescription:
      "Exibir nÃºmeros de linha nos diffs das visualizaÃ§Ãµes de ferramentas",
    chatCodeBlocks: {
        title: 'Blocos de cÃ³digo do chat',
        showWrapControls: 'Mostrar controles de quebra de linha',
        showWrapControlsDescription: 'Mostrar um botÃ£o de quebra de linha em cada bloco de cÃ³digo do chat',
        wrapByDefault: 'Quebrar linhas por padrÃ£o',
        wrapByDefaultDescription: 'Quebrar linhas longas nos blocos de cÃ³digo do chat, salvo escolha diferente para um bloco',
    },
    wrapLinesInDiffs: "Quebrar linhas nas visualizaÃ§Ãµes de cÃ³digo",
    wrapLinesInDiffsDescription:
      "Quebrar linhas longas em prÃ©-visualizaÃ§Ãµes de cÃ³digo e editores em vez de rolar horizontalmente",
    alwaysShowContextSize: "Sempre mostrar tamanho do contexto",
    alwaysShowContextSizeDescription:
      "Exibir uso do contexto mesmo quando nÃ£o estiver prÃ³ximo do limite",
    agentInputActionBarLayout: "Barra de aÃ§Ãµes do input",
    agentInputActionBarLayoutDescription:
      "Escolha como os chips de aÃ§Ã£o sÃ£o exibidos acima do campo de entrada",
    agentInputActionBarLayoutOptions: {
      auto: "AutomÃ¡tico",
      wrap: "Quebrar linha",
      scroll: "RolÃ¡vel",
      collapsed: "Recolhido",
    },
    agentInputChipDensity: "Densidade dos chips de aÃ§Ã£o",
    agentInputChipDensityDescription:
      "Escolha se os chips de aÃ§Ã£o exibem rÃ³tulos ou Ã­cones",
    agentInputChipDensityOptions: {
      auto: "AutomÃ¡tico",
      labels: "RÃ³tulos",
      icons: "Somente Ã­cones",
    },
    loadingIndicator: "Indicador de carregamento",
    loadingIndicatorStyle: "Estilo",
    loadingIndicatorDescription: "Como os indicadores aparecem enquanto hÃ¡ trabalho em andamento",
    loadingIndicatorFooter: "Com Reduzir movimento ativado, os estilos de pontos ficam parados e esmaecem suavemente, e o Anel clÃ¡ssico para de girar.",
    loadingIndicatorOptions: {
      wave: "Onda",
      handwritten: "Manuscrito",
      buildAndRelease: "Construir e soltar",
      relay: "Revezamento",
      twinStems: "Hastes gÃªmeas",
      slowBreath: "RespiraÃ§Ã£o lenta",
      starfield: "Campo estelar",
      sweep: "Varredura",
      radar: "Radar",
      ripple: "OndulaÃ§Ã£o",
      aurora: "Aurora",
      hWave: "H Â· Onda",
      hHandwritten: "H Â· Manuscrito",
      hBuildAndRelease: "H Â· Construir e soltar",
      hRelay: "H Â· Revezamento",
      hTwinStems: "H Â· Hastes gÃªmeas",
      hSlowBreath: "H Â· RespiraÃ§Ã£o lenta",
      hStarfield: "H Â· Campo estelar",
      hSweep: "H Â· Varredura",
      hRadar: "H Â· Radar",
      hRipple: "H Â· OndulaÃ§Ã£o",
      hAurora: "H Â· Aurora",
      classicRing: "Anel clÃ¡ssico",
    },
    loadingIndicatorSpeed: "Velocidade",
    loadingIndicatorSpeedDescription: "A rapidez com que a luz percorre os pontos",
    loadingIndicatorSpeedOptions: {
      slow: "Lenta",
      normal: "Normal",
      fast: "RÃ¡pida",
    },
    loadingIndicatorPause: "Pausa",
    loadingIndicatorPauseDescription: "Quanto tempo os pontos descansam antes de cada ciclo",
    loadingIndicatorPauseOptions: {
      none: "Nenhuma",
      short: "Curta",
      long: "Longa",
    },
    loadingIndicatorPauseUnavailable: "Este estilo repete sem descanso.",
    loadingIndicatorSpeedUnavailable: "O anel clÃ¡ssico gira no seu prÃ³prio ritmo fixo.",
    avatarStyle: "Estilo do avatar",
    avatarStyleDescription: "Escolha a aparÃªncia do avatar da sessÃ£o",
    avatarOptions: {
      pixelated: "Pixelizado",
      gradient: "Gradiente",
      brutalist: "Brutalista",
      meshGradient: "Gradiente em malha",
      meshGradientOrganic: "Gradiente em malha: orgÃ¢nico",
      meshGradientRows: "Gradiente em malha: linhas",
      meshGradientColumns: "Gradiente em malha: colunas",
      meshGradientDiagonal: "Gradiente em malha: diagonal",
      meshGradientOval: "Gradiente em malha: oval",
      meshGradientWaves: "Gradiente em malha: ondas",
      meshGradientSoftNoise: "Gradiente em malha: ruÃ­do suave",
      photoGradient: "Gradiente em camadas",
      photoGradientRows: "Gradiente em camadas: linhas",
      photoGradientColumns: "Gradiente em camadas: colunas",
      photoGradientDiagonal: "Gradiente em camadas: diagonal",
      photoGradientWaves: "Gradiente em camadas: ondas",
      photoGradientOval: "Gradiente em camadas: oval",
      photoGradientValueNoise: "Gradiente em camadas: ruÃ­do suave",
      photoGradientVoronoi: "Gradiente em camadas: cÃ©lulas",
      photoGradientMeshGrid: "Gradiente em camadas: grade",
    },
    showFlavorIcons: "Mostrar Ã­cones de provedores de IA",
    showFlavorIconsDescription:
      "Exibir Ã­cones do provedor de IA nos avatares de sessÃ£o",
    compactSessionView: "VisualizaÃ§Ã£o compacta de sessÃµes",
    compactSessionViewDescription:
      "Mostrar sessÃµes ativas em um layout mais compacto",
    compactSessionViewMinimal: "VisualizaÃ§Ã£o compacta mÃ­nima",
    compactSessionViewMinimalDescription:
      "Usar o layout de linha de sessÃ£o mais estreito",
    text: "Texto",
    textDescription: "Ajuste o tamanho do texto no app",
    textSize: "Tamanho do texto",
    textSizeDescription: "Deixe o texto maior ou menor",
    textSizeOptions: {
      xxsmall: "Muito muito pequeno",
      xsmall: "Muito pequeno",
      small: "Pequeno",
      default: "PadrÃ£o",
      large: "Grande",
      xlarge: "Muito grande",
      xxlarge: "Muito muito grande",
    },
    itemDensity: "Densidade dos itens",
    itemDensityDescription: "Escolha o tamanho das linhas de listas e configuraÃ§Ãµes em todo o app",
    itemDensityOptions: {
      comfortable: "PadrÃ£o",
      comfortableDescription: "Usa o tamanho e espaÃ§amento padrÃ£o das linhas",
      cozy: "IntermediÃ¡rio",
      cozyDescription: "Usa linhas um pouco mais compactas sem chegar ao layout compacto",
      compact: "Compacto",
      compactDescription: "Mostra mais linhas na tela com espaÃ§amento reduzido",
    },
  },

  settingsChannelBridges: {
    unsupported: "As pontes de canais nÃ£o sÃ£o suportadas neste ambiente.",
    enableInFeatures: "Ativar pontes de canais",
    enableInFeaturesSubtitle: "As pontes de canais sÃ£o experimentais e ficam desativadas por padrÃ£o.",
    description: "As pontes de canais permitem anexar chats externos (Telegram) Ã s sessÃµes e encaminhar mensagens ao agente.",
    telegramTitle: "Telegram",
    telegramFooter: "Configure o Telegram via CLI e depois gerencie os vÃ­nculos no Telegram com /sessions, /attach, /detach, /help.",
  },

  settingsFeatures: {
    // Features settings screen
    experiments: "Experimentos",
    experimentsDescription:
      "Ative recursos experimentais que ainda estÃ£o em desenvolvimento. Estes recursos podem ser instÃ¡veis ou mudar sem aviso.",
    experimentalFeatures: "Recursos experimentais",
    experimentalFeaturesEnabled: "Recursos experimentais ativados",
    experimentalFeaturesDisabled: "Usando apenas recursos estÃ¡veis",
    experimentalOptions: "OpÃ§Ãµes experimentais",
    experimentalOptionsDescription:
      "Escolha quais recursos experimentais estÃ£o ativados.",
    localTogglesTitle: "Recursos",
    localTogglesFooter:
      "AlternÃ¢ncias locais por recurso (independentes do suporte do servidor).",
    featureDiagnostics: {
      title: "DiagnÃ³stico de recursos",
      footer:
        "DecisÃµes resolvidas de recursos (polÃ­tica de build, polÃ­tica local, sondas do daemon/servidor e escopo).",
      decisionUnknown: "desconhecido",
      decisionEnabled: "ativado",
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
      expAutomations: "AutomaÃ§Ãµes",
      expAutomationsSubtitle: "Ativar interface e agendamento de automaÃ§Ãµes",
      expExecutionRuns: "ExecuÃ§Ãµes",
      expExecutionRunsSubtitle:
        "Ativar superfÃ­cies de controle para execuÃ§Ãµes (subagentes / revisÃµes)",
      expAttachmentsUploads: "Upload de anexos",
      expAttachmentsUploadsSubtitle:
        "Ativar upload de arquivos/imagens para que o agente possa lÃª-los do disco",
      expUsageReporting: "RelatÃ³rios de uso",
      expUsageReportingSubtitle: "Ativar telas de uso e relatÃ³rios de tokens",
    expScmOperations: "OperaÃ§Ãµes de controle de versÃ£o",
    expScmOperationsSubtitle:
      "Habilitar operaÃ§Ãµes de escrita experimentais de controle de versÃ£o (stage/commit/push/pull)",
      expFilesReviewComments: "ComentÃ¡rios de revisÃ£o de arquivos",
      expFilesReviewCommentsSubtitle:
        "Adicionar comentÃ¡rios de revisÃ£o por linha a partir das visualizaÃ§Ãµes de arquivo e diff e enviÃ¡-los como mensagem estruturada",
      expFilesDiffSyntaxHighlighting: "Realce de sintaxe em diffs",
      expFilesDiffSyntaxHighlightingSubtitle:
        "Ativar realce de sintaxe nas visualizaÃ§Ãµes de diff e cÃ³digo (com limites de desempenho)",
      expFilesAdvancedSyntaxHighlighting: "Realce de sintaxe avanÃ§ado",
      expFilesAdvancedSyntaxHighlightingSubtitle:
        "Usar realce mais pesado e de maior fidelidade (somente web, pode ser mais lento)",
      expFilesEditor: "Editor de arquivos embutido",
      expFilesEditorSubtitle:
        "Ativar ediÃ§Ã£o de arquivos diretamente no navegador de arquivos (Monaco na web/desktop, CodeMirror no nativo)",
      expMarkdownRichEditor: "Editor Markdown rico",
      expMarkdownRichEditorSubtitle:
        "Ativar um editor rico (WYSIWYG) para arquivos Markdown no editor de arquivos, com retorno ao texto bruto quando necessÃ¡rio",
      expEmbeddedTerminal: "Terminal embutido",
      expEmbeddedTerminalSubtitle:
        "Abra um terminal real dentro das sessÃµes.",
      expSessionType: "Seletor de tipo de sessÃ£o",
      expSessionTypeSubtitle:
        "Mostrar o seletor de tipo de sessÃ£o (simples vs worktree)",
      expZen: "Modo Zen",
      expZenSubtitle: "Ativar a entrada de navegaÃ§Ã£o Zen",
      expVoiceAuthFlow: "Fluxo de autenticaÃ§Ã£o por voz",
      expVoiceAuthFlowSubtitle:
        "Usar fluxo de token de voz autenticado (com paywall)",
    voice: "Voz",
    voiceSubtitle: "Ativar recursos de voz",
      expVoiceAgent: "Agente de voz",
      expVoiceAgentSubtitle:
        "Ativar superfÃ­cies de agente de voz com daemon (requer execuÃ§Ãµes)",
      expConnectedServices: "ServiÃ§os conectados",
      expConnectedServicesSubtitle:
        "Ativar configuraÃ§Ãµes de serviÃ§os conectados e vinculaÃ§Ãµes de sessÃ£o",
      expConnectedServicesQuotas: "Cotas de serviÃ§os conectados",
      expConnectedServicesQuotasSubtitle:
        "Mostrar badges de cota e medidores de uso para serviÃ§os conectados",
      expChannelBridges: "Pontes de canal",
      expChannelBridgesSubtitle: "Conecte Telegram e outros canais de chat a sessÃµes do Happier (experimental)",
      expMemorySearch: "Busca de memÃ³ria",
      expMemorySearchSubtitle:
        "Ativar telas e configuraÃ§Ãµes de busca de memÃ³ria local",
    expSessionsDirect: "SessÃµes diretas",
    expSessionsDirectSubtitle: "Liste e abra na barra lateral sessÃµes diretas apoiadas pelo provedor",
    expSessionsFolders: "Pastas de sessÃµes",
    expSessionsFoldersSubtitle: "Organize sessÃµes Happier da barra lateral em pastas de workspace",
    expPetsCompanion: "Mascotes",
    expPetsCompanionSubtitle: "Ativa superfÃ­cies de companheiro Blink e seleÃ§Ã£o local de mascotes",
    expFriends: "Amigos",
    expFriendsSubtitle: "Ative os recursos de amigos (aba Caixa de entrada e compartilhamento de sessÃµes)",
    webFeatures: "Recursos web",
    webFeaturesDescription:
      "Recursos disponÃ­veis apenas na versÃ£o web do aplicativo.",
    enterToSend: "Enter para enviar",
    enterToSendEnabled:
      "Pressione Enter para enviar (Shift+Enter para nova linha)",
    enterToSendDisabled: "Enter insere uma nova linha",
      historyScope: "HistÃ³rico de mensagens",
      historyScopePerSession: "Percorrer histÃ³rico por sessÃ£o",
      historyScopeGlobal: "Percorrer histÃ³rico em todas as sessÃµes",
      historyScopeModalTitle: "HistÃ³rico de mensagens",
      historyScopeModalMessage:
        "Escolha se Seta para cima/Seta para baixo percorre apenas as mensagens enviadas nesta sessÃ£o ou em todas as sessÃµes.",
      historyScopePerSessionOption: "Por sessÃ£o",
      historyScopeGlobalOption: "Global (todos)",
      commandPalette: "Paleta de comandos",
      commandPaletteEnabled: "Use o atalho para abrir",
      commandPaletteDisabled: "Acesso rÃ¡pido a comandos desativado",
      hideInactiveSessions: "Ocultar sessÃµes inativas",
      hideInactiveSessionsSubtitle: "Mostre apenas os chats ativos na sua lista",
      hiddenInactiveSessionsEmptyStateTitle: "Nenhuma sessÃ£o ativa no momento",
      hiddenInactiveSessionsEmptyStateSubtitle: "As sessÃµes inativas estÃ£o ocultas nesta lista",
      hiddenInactiveSessionsSectionTitle: "SessÃµes inativas",
      hiddenInactiveSessionsSectionSubtitle: "Ocultas na lista principal porque lÃ¡ sÃ³ sÃ£o mostrados os chats ativos",
    sessionListGroupGitWorktrees: "Agrupar worktrees do Git por repositÃ³rio",
    sessionListGroupGitWorktreesSubtitle: "Mantenha juntas as sessÃµes do mesmo repositÃ³rio. Desative para agrupar por diretÃ³rio.",
    sessionListActiveGrouping: "Agrupamento de sessÃµes ativas",
    sessionListActiveGroupingSubtitle:
      "Escolha como as sessÃµes ativas sÃ£o agrupadas na barra lateral",
    sessionListInactiveGrouping: "Agrupamento de sessÃµes inativas",
    sessionListInactiveGroupingSubtitle:
      "Escolha como as sessÃµes inativas sÃ£o agrupadas na barra lateral",
    sessionListGrouping: {
      projectTitle: "Projeto",
      projectSubtitle: "Agrupar sessÃµes por mÃ¡quina + caminho",
      dateTitle: "Data",
      dateSubtitle: "Agrupar sessÃµes pela data da Ãºltima atividade",
    },
    groupInactiveSessionsByProject: "Agrupar sessÃµes inativas por projeto",
    groupInactiveSessionsByProjectSubtitle:
      "Organize os chats inativos por projeto",
      environmentBadge: "Badge de ambiente",
      environmentBadgeSubtitle:
        "Mostrar um pequeno badge ao lado do tÃ­tulo Happier indicando o ambiente atual do app",
    enhancedSessionWizard: "Assistente de sessÃ£o aprimorado",
    enhancedSessionWizardEnabled: "LanÃ§ador de sessÃ£o com perfil ativo",
    enhancedSessionWizardDisabled: "Usando o lanÃ§ador de sessÃ£o padrÃ£o",
    profiles: "Perfis de IA",
    profilesEnabled: "SeleÃ§Ã£o de perfis ativada",
    profilesDisabled: "SeleÃ§Ã£o de perfis desativada",
    pickerSearch: "Busca nos seletores",
    pickerSearchSubtitle:
      "Mostrar um campo de busca nos seletores de mÃ¡quina e caminho",
    machinePickerSearch: "Busca de mÃ¡quinas",
    machinePickerSearchSubtitle:
      "Mostrar um campo de busca nos seletores de mÃ¡quinas",
    pathPickerSearch: "Busca de caminhos",
    pathPickerSearchSubtitle:
      "Mostrar um campo de busca nos seletores de caminhos",
  },

  errors: {
    quotaRefreshFailed: "NÃ£o foi possÃ­vel atualizar o uso. Tente novamente.",
    quotaRefreshRetryAt: ({ time }: { time: string }) => `NÃ£o foi possÃ­vel atualizar o uso. Tente novamente apÃ³s ${time}.`,
    machineRpcDecryptionFailed: "NÃ£o foi possÃ­vel descriptografar os dados desta mÃ¡quina. Entre com a chave de conta correspondente e tente novamente.",
    machineRpcContextUnavailable: "A conexÃ£o com esta mÃ¡quina estÃ¡ indisponÃ­vel. Atualize suas mÃ¡quinas e tente novamente.",
    networkError: "Ocorreu um erro de rede",
    serverError: "Ocorreu um erro do servidor",
    unknownError: "Ocorreu um erro desconhecido",
    connectionTimeout: "Tempo limite da conexÃ£o esgotado",
    authenticationFailed: "Falha na autenticaÃ§Ã£o",
    permissionDenied: "PermissÃ£o negada",
    permissionDeniedReadOnlyMode: "Negado pelo modo Somente leitura (aÃ§Ãµes de escrita sÃ£o negadas).",
    permissionCanceled: "PermissÃ£o cancelada",
    permissionCanceledSessionInactive: "A sessÃ£o estÃ¡ inativa â esta solicitaÃ§Ã£o de permissÃ£o nÃ£o pode ser aprovada.",
      fileNotFound: "Arquivo nÃ£o encontrado",
      invalidFormat: "Formato invÃ¡lido",
      operationFailed: "OperaÃ§Ã£o falhou",
      signupDisabled: "Este servidor estÃ¡ com a criaÃ§Ã£o de novas contas desativada. Entre com uma conta existente ou peÃ§a ao administrador do servidor para habilitar o cadastro.",
      failedToForkSession: "Falha ao derivar sessÃ£o",
      daemonUnavailableTitle: "Daemon indisponÃ­vel",
      daemonUnavailableBody:
        "O Happier nÃ£o consegue acessar o daemon nesta mÃ¡quina. Ele pode estar offline, iniciando ou desconectado do servidor.",
      tryAgain: "Por favor, tente novamente",
      contactSupport: "Entre em contato com o suporte se o problema persistir",
      sessionNotFound: "SessÃ£o nÃ£o encontrada",
      voiceSessionFailed: "Falha ao iniciar sessÃ£o de voz",
      voiceServiceUnavailable: "ServiÃ§o de voz temporariamente indisponÃ­vel",
      voiceSessionLimitStarted: ({ duration }: { duration: string }) =>
      `Limite da sessÃ£o de voz: cerca de ${duration}.`,
      voiceSessionLimitExpiring: ({ duration }: { duration: string }) =>
      `A sessÃ£o de voz terminarÃ¡ em cerca de ${duration}.`,
      voiceSessionLimitExpired:
      "A sessÃ£o de voz atingiu o limite de tempo atual e terminou.",
    voiceAlreadyStarting: "A voz jÃ¡ estÃ¡ iniciando em outra sessÃ£o",
    oauthInitializationFailed: "Falha ao inicializar o fluxo OAuth",
    tokenStorageFailed: "Falha ao armazenar tokens de autenticaÃ§Ã£o",
    oauthStateMismatch:
      "Falha na validaÃ§Ã£o de seguranÃ§a. Por favor, tente novamente",
    providerAlreadyLinked: ({ provider }: { provider: string }) =>
      `${provider} jÃ¡ estÃ¡ vinculado a uma conta Happier existente. Para entrar neste dispositivo, vincule-o a partir de um dispositivo onde jÃ¡ esteja conectado.`,
    tokenExchangeFailed: "Falha ao trocar cÃ³digo de autorizaÃ§Ã£o",
    oauthAuthorizationDenied: "A autorizaÃ§Ã£o foi negada",
    webViewLoadFailed: "Falha ao carregar a pÃ¡gina de autenticaÃ§Ã£o",
    failedToLoadProfile: "Falha ao carregar o perfil do usuÃ¡rio",
    userNotFound: "UsuÃ¡rio nÃ£o encontrado",
    sessionDeleted: "A sessÃ£o nÃ£o estÃ¡ disponÃ­vel",
    sessionDeletedDescription:
      "Ela pode ter sido excluÃ­da ou vocÃª pode nÃ£o ter mais acesso.",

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
    }) => `${field} deve estar entre ${min} e ${max}`,
    retryIn: ({ seconds }: { seconds: number }) =>
      `Tentar novamente em ${seconds} ${seconds === 1 ? "segundo" : "segundos"}`,
    errorWithCode: ({
      message,
      code,
    }: {
      message: string;
      code: number | string;
    }) => `${message} (Erro ${code})`,
    disconnectServiceFailed: ({ service }: { service: string }) =>
      `Falha ao desconectar ${service}`,
    connectServiceFailed: ({ service }: { service: string }) =>
      `Falha ao conectar ${service}. Por favor, tente novamente.`,
    failedToLoadFriends: "Falha ao carregar lista de amigos",
    failedToAcceptRequest: "Falha ao aceitar solicitaÃ§Ã£o de amizade",
    failedToRejectRequest: "Falha ao rejeitar solicitaÃ§Ã£o de amizade",
    failedToRemoveFriend: "Falha ao remover amigo",
    searchFailed: "A busca falhou. Por favor, tente novamente.",
    failedToSendRequest: "Falha ao enviar solicitaÃ§Ã£o de amizade",
    failedToResumeSession: "Falha ao retomar a sessÃ£o",
    failedToSendMessage: "Falha ao enviar a mensagem",
    failedToSwitchControl: "Falha ao alternar o modo de controle",
    cannotShareWithSelf: "NÃ£o Ã© possÃ­vel compartilhar consigo mesmo",
    canOnlyShareWithFriends: "SÃ³ Ã© possÃ­vel compartilhar com amigos",
    shareNotFound: "Compartilhamento nÃ£o encontrado",
    publicShareNotFound: "Link pÃºblico nÃ£o encontrado ou expirado",
    consentRequired: "Consentimento necessÃ¡rio para acesso",
    maxUsesReached: "MÃ¡ximo de usos atingido",
    invalidShareLink: "Link de compartilhamento invÃ¡lido ou expirado",
    missingPermissionId: "Falta o id de permissÃ£o",
    codexResumeNotInstalledTitle:
      "O servidor de retomada do Codex nÃ£o estÃ¡ instalado nesta mÃ¡quina",
    codexResumeNotInstalledMessage:
      "Para retomar uma conversa do Codex, instale o servidor de retomada do Codex na mÃ¡quina de destino (Detalhes da mÃ¡quina â Installables).",
    codexAcpNotInstalledTitle: "O Codex ACP nÃ£o estÃ¡ instalado nesta mÃ¡quina",
    codexAcpNotInstalledMessage:
      "Para usar o experimento Codex ACP, instale o codex-acp na mÃ¡quina de destino (Detalhes da mÃ¡quina â Installables) ou desative o experimento.",
  },

  deps: {
    installNotSupported:
      "Atualize o Happier CLI para instalar esta dependÃªncia.",
    installFailed: "Falha na instalaÃ§Ã£o",
    installed: "Instalado",
    installLog: ({ path }: { path: string }) => `Log de instalaÃ§Ã£o: ${path}`,
    installable: {
        downloading: "Baixandoâ¦ Toque para atualizar.",
        install: "Instalar",
        update: "Atualizar",
        reinstall: "Reinstalar",
        localEmbeddings: {
            title: "Runtime de embeddings locais",
            description: "Instala apenas o runtime. Para pesquisa semÃ¢ntica offline, carregue tambÃ©m o modelo local selecionado enquanto estiver online.",
        },
        difftastic: {
            title: "Difftastic",
            description: "Instale o Difftastic para comparar cÃ³digo com base na sintaxe antes de ficar offline.",
        },
      codexResume: {
        title: "Servidor de retomada do Codex",
      },
      codexAcp: {
        title: "Adaptador Codex ACP",
      },
      agyAcpServer: {
          title: "Servidor ACP do Agy",
      },
      githubCli: {
        title: "CLI do GitHub",
      },
    },
    ui: {
      notAvailable: "IndisponÃ­vel",
      notAvailableUpdateCli: "IndisponÃ­vel (atualize o CLI)",
      errorRefresh: "Erro (atualizar)",
      installed: "Instalado",
      installedWithVersion: ({ version }: { version: string }) =>
        `Instalado (v${version})`,
      installedUpdateAvailable: ({
        installedVersion,
        latestVersion,
      }: {
        installedVersion: string;
        latestVersion: string;
      }) =>
        `Instalado (v${installedVersion}) â atualizaÃ§Ã£o disponÃ­vel (v${latestVersion})`,
      notInstalled: "NÃ£o instalado",
      latest: "Ãltima",
      latestSubtitle: ({ version, tag }: { version: string; tag: string }) =>
        `${version} (tag: ${tag})`,
      registryCheck: "VerificaÃ§Ã£o do registro",
      registryCheckFailed: ({ error }: { error: string }) => `Falhou: ${error}`,
      installSource: "Fonte de instalaÃ§Ã£o",
      installSourceDefault: "(padrÃ£o)",
      lastInstallLog: "Ãltimo log de instalaÃ§Ã£o",
      installLogTitle: "Log de instalaÃ§Ã£o",
    },
  },

  newSession: {
    terminalHostUnavailableTitle: "Host de terminal indisponÃ­vel",
    terminalHostUnavailableBody: ({ host }: { host: string }) => `Instale ou atualize ${host} e reinicie seu servidor nesta mÃ¡quina, ou escolha outro host de terminal. Seu rascunho Ã© mantido.`,
    ...newSessionMcpTranslationExtension,
    ...acpCatalogTranslationExtension.newSession,
    // Used by new-session screen and launch flows
    title: "Iniciar nova sessÃ£o",
    selectAiProfileTitle: "Selecionar perfil de IA",
    selectAiProfileDescription:
      "Selecione um perfil de IA para aplicar variÃ¡veis de ambiente e padrÃµes Ã  sua sessÃ£o.",
    changeProfile: "Trocar perfil",
    aiBackendSelectedByProfile:
      "O backend de IA Ã© selecionado pelo seu perfil. Para alterar, selecione um perfil diferente.",
    selectAiBackendTitle: "Selecionar backend de IA",
    aiBackendLimitedByProfileAndMachineClis:
      "Limitado pelo perfil selecionado e pelos CLIs disponÃ­veis nesta mÃ¡quina.",
    aiBackendSelectWhichAiRuns: "Selecione qual IA roda sua sessÃ£o.",
    aiBackendNotCompatibleWithSelectedProfile:
      "NÃ£o compatÃ­vel com o perfil selecionado.",
    aiBackendCliNotDetectedOnMachine: ({ cli }: { cli: string }) =>
      `CLI do ${cli} nÃ£o detectado nesta mÃ¡quina.`,
    selectMachineTitle: "Selecionar mÃ¡quina",
    selectMachineDescription: "Escolha onde esta sessÃ£o serÃ¡ executada.",
    selectPathTitle: "Selecionar caminho",
    selectWorkingDirectoryTitle: "Selecionar diretÃ³rio de trabalho",
    selectWorkingDirectoryDescription:
      "Escolha a pasta usada para comandos e contexto.",
    selectPermissionModeTitle: "Selecionar modo de permissÃµes",
    selectPermissionModeDescription:
      "Controle o quÃ£o estritamente as aÃ§Ãµes exigem aprovaÃ§Ã£o.",
    selectModelTitle: "Selecionar modelo de IA",
    selectModelDescription: "Escolha o modelo usado por esta sessÃ£o.",
    checkout: {
      selectTitle: "Selecionar checkout",
      noWorktree: "Pasta atual",
      noWorktreeSubtitle:
        "Use a pasta jÃ¡ selecionada sem vincular um checkout de workspace.",
      noWorktreeSectionTitle: "Pasta atual",
      existingWorktreesSectionTitle: "Checkouts vinculados",
      actionsSectionTitle: "AÃ§Ãµes",
      newWorktree: "Novo worktree",
      newWorktreeSubtitle: "Crie e use um novo worktree Git para esta sessÃ£o.",
      pendingWorktreeSubtitle: ({ branch, path }: { branch: string; path: string }) => `De ${branch} Â· ${path}`,
      existingWorktree: "Worktree existente",
      existingWorktreeSubtitle: "Escolha um worktree Git existente para esta sessÃ£o.",
      existingWorktreeEmptyTitle: "Nenhum worktree existente",
      existingWorktreeEmptySubtitle: "Crie um worktree Git primeiro ou escolha Novo worktree.",
      newWorktreeDetailWorkspace:
        "Crie um novo checkout vinculado dentro deste workspace.",
      newWorktreeDetailBranch:
        "Comece do estado atual do repositÃ³rio e escolha um novo nome de branch/worktree.",
      branchPickerTitle: "ComeÃ§ar de",
      branchPickerCurrentHead: "Branch atual",
      branchPickerCurrentHeadDescription: "Comece da branch atualmente em checkout neste repositÃ³rio.",
      branchPickerEmpty: "Nenhuma branch disponÃ­vel para este repositÃ³rio.",
      branchPickerSearchPlaceholder: "Pesquisar branchesâ¦",
      branchPickerRefreshA11y: "Atualizar branches",
      branchPickerLoadingA11y: "Carregando branches",
      branchPickerRefreshingA11y: "Atualizando branches",
      primaryDetailDescription:
        "Use o checkout principal vinculado deste workspace na mÃ¡quina selecionada.",
      gitWorktreeDetailDescription:
        "Use um checkout Git worktree jÃ¡ vinculado para esta sessÃ£o.",
      existingBranchWorktreeDescription:
        "Esta branch jÃ¡ possui um worktree. VocÃª pode reutilizÃ¡-lo diretamente ou criar uma nova branch a partir dela.",
      existingBranchDescription:
        "Esta branch pode ser usada diretamente em um novo worktree, ou vocÃª pode criar uma nova branch a partir dela.",
      createNewBranchFromBranchHint:
        "Use Aplicar para criar uma nova branch e um worktree a partir desta branch.",
      useExistingBranchAction: "Usar branch existente",
      useExistingWorktreeAction: "Usar worktree existente",
      detailBranch: ({ branch }: { branch: string }) => `Branch: ${branch}`,
      detailPath: ({ path }: { path: string }) => `Caminho: ${path}`,
      detailLinkedWorkspace: "Vinculado ao espaco de trabalho atual.",
    },
    selectSessionTypeTitle: "Selecionar tipo de sessÃ£o",
    selectSessionTypeDescription:
      "Escolha uma sessÃ£o simples ou uma vinculada a um worktree do Git.",
    searchPathsPlaceholder: "Pesquisar caminhos...",
    noMachinesFound:
      "Nenhuma mÃ¡quina encontrada. Inicie uma sessÃ£o Happier no seu computador primeiro.",
    allMachinesOffline: "Todas as mÃ¡quinas estÃ£o offline",
    machineOfflineInlineTitle: "A mÃ¡quina estÃ¡ offline",
    machineOfflineInlineBody:
      "Inicie o daemon nesta mÃ¡quina ou escolha outra antes de criar uma sessÃ£o.",
    machineOfflineCannotStartStatus: "offline (nÃ£o Ã© possÃ­vel iniciar a sessÃ£o)",
    automationChip: {
      default: "Automatizar",
      interval: ({ minutes }: { minutes: number }) => `A cada ${minutes} min`,
      cron: "Agendamento cron",
    },
    machineDetails: "Ver detalhes da mÃ¡quina â",
    directoryDoesNotExist: "DiretÃ³rio nÃ£o encontrado",
    createDirectoryConfirm: ({ directory }: { directory: string }) =>
      `O diretÃ³rio ${directory} nÃ£o existe. Deseja criÃ¡-lo?`,
    sessionStarted: "SessÃ£o iniciada",
    sessionStartedMessage: "A sessÃ£o foi iniciada com sucesso.",
    sessionSpawningFailed:
      "Falha ao criar sessÃ£o - nenhum ID de sessÃ£o foi retornado.",
    failedToStart:
      "Falha ao iniciar sessÃ£o. Certifique-se de que o daemon estÃ¡ rodando na mÃ¡quina de destino.",
    sessionTimeout:
      "Tempo limite de inicializaÃ§Ã£o da sessÃ£o esgotado. A mÃ¡quina pode estar lenta ou o daemon pode nÃ£o estar respondendo.",
    notConnectedToServer:
      "NÃ£o conectado ao servidor. Verifique sua conexÃ£o com a internet.",
    daemonRpcUnavailableTitle: "Daemon indisponÃ­vel",
    daemonRpcUnavailableBody:
      "O Happier nÃ£o consegue acessar o daemon nesta mÃ¡quina. Ele pode estar offline, iniciando ou desconectado do servidor.",
    launchStillPendingTitle: "A inicializaÃ§Ã£o ainda estÃ¡ em andamento",
    createdWithSetupIssueTitle: "SessÃ£o criada",
    createdWithSetupIssueBody: "A sessÃ£o foi criada, mas a configuraÃ§Ã£o inicial nÃ£o foi concluÃ­da. VocÃª pode tentar novamente nesta tela sem criar outra sessÃ£o.",
    launchStillPendingBody:
      "O Happier ainda nÃ£o confirmou a nova sessÃ£o. A solicitaÃ§Ã£o de inicializaÃ§Ã£o continua salva. Tente novamente para continuar a mesma inicializaÃ§Ã£o sem criar uma sessÃ£o duplicada.",
    connectedServiceSwitchUnavailable: {
      title: "Troca indisponÃ­vel",
      body: ({ reason, agentId }: { reason: string; agentId: string }) =>
        `Esta sessÃ£o nÃ£o pode continuar na nova conta porque a conversa anterior do ${agentId} nÃ£o pÃ´de ser transferida (${reason}).\n\nVocÃª pode comeÃ§ar do zero na nova conta â isso inicia uma nova conversa sem o histÃ³rico anterior.`,
      startFreshAction: "ComeÃ§ar do zero na nova conta",
    },
    startingSession: "Iniciando sessÃ£o...",
    startNewSessionInFolder: "Nova sessÃ£o aqui",
    noMachineSelected: "Por favor, selecione uma mÃ¡quina para iniciar a sessÃ£o",
    noPathSelected: "Por favor, selecione um diretÃ³rio para iniciar a sessÃ£o",
    machinePicker: {
      searchPlaceholder: "Pesquisar mÃ¡quinas...",
      recentTitle: "Recentes",
      favoritesTitle: "Favoritos",
      allTitle: "Todas",
      emptyMessage: "Nenhuma mÃ¡quina disponÃ­vel",
    },
    pathPicker: {
      enterPathTitle: "Inserir caminho",
      enterPathPlaceholder: "Insira um caminho...",
      customPathTitle: "Caminho personalizado",
      truncatedDirectoryInfo: ({ count }: { count: number }) => `Mostrando os primeiros ${count} itens`,
      recentTitle: "Recentes",
      favoritesTitle: "Favoritos",
      suggestedTitle: "Sugeridos",
      allTitle: "Todas",
      emptyRecent: "Nenhum caminho recente",
      emptyFavorites: "Nenhum caminho favorito",
      emptySuggested: "Nenhum caminho sugerido",
      emptyAll: "Nenhum caminho",
      inThisFolderTitle: "Nesta pasta",
      openInTreeBrowserLabel: "Abrir no navegador de Ã¡rvore",
      openFolderLabel: "Mostrar conteÃºdo da pasta",
      emptyInThisFolder: "Sem correspondÃªncias nesta pasta",
      favoriteAdd: "Adicionar aos favoritos",
      favoriteRemove: "Remover dos favoritos",
      hints: {
        navigate: "navegar",
        commit: "confirmar caminho",
        autocomplete: "autocompletar",
        walkUp: "subir um nÃ­vel",
      },
    },
    sessionType: {
      title: "Tipo de sessÃ£o",
      simple: "Simples",
      worktree: "Ãrvore de trabalho",
      comingSoon: "Em breve",
    },
    profileAvailability: {
      requiresAgent: ({ agent }: { agent: string }) => `Requer ${agent}`,
      cliNotDetected: ({ cli }: { cli: string }) =>
        `CLI do ${cli} nÃ£o detectado`,
    },
    profileSelection: {
      workspaceDefault: "PadrÃ£o do workspace",
    },
    cliBanners: {
      cliNotDetectedTitle: ({ cli }: { cli: string }) =>
        `CLI do ${cli} nÃ£o detectado`,
      dontShowFor: "NÃ£o mostrar este aviso para",
      thisMachine: "esta mÃ¡quina",
      anyMachine: "qualquer mÃ¡quina",
      installCommand: ({ command }: { command: string }) =>
        `Instalar: ${command} â¢`,
      installCliIfAvailable: ({ cli }: { cli: string }) =>
        `Instale o CLI do ${cli} se disponÃ­vel â¢`,
      viewInstallationGuide: "Ver guia de instalaÃ§Ã£o â",
      viewGeminiDocs: "Ver docs do Gemini â",
    },
    worktree: {
      creating: ({ name }: { name: string }) => `Criando worktree '${name}'...`,
      notGitRepo: "Worktrees requerem um repositÃ³rio git",
      failed: ({ error }: { error: string }) =>
        `Falha ao criar worktree: ${error}`,
      success: "Worktree criado com sucesso",
      createTitle: "Novo worktree a partir de uma branch",
      backToRoot: "Worktrees",
      searchPlaceholder: "Procurar worktrees",
      searchBranchPlaceholder: "Procurar branches",
      sections: {
        localBranches: "BRANCHES LOCAIS",
        remoteBranches: "BRANCHES REMOTAS",
      },
      statusPill: {
        clean: "limpo",
        idle: "inativo",
        // FR4-10: StatusPill renders the count separately; suffix-only.
        changesSuffix: ({ count }: { count: number }) =>
          count === 1 ? "alteraÃ§Ã£o" : "alteraÃ§Ãµes",
      },
      branchRow: {
        reuseLabel: "Tem worktree",
        reuseSubtitle: ({ path }: { path: string }) => path,
      },
      nameStep: {
        title: "Nomeie seu worktree",
        backLabel: "Ramos",
        placeholder: "Nomeie este worktree",
        emptyHint: "Este serÃ¡ o nome do novo branch e do worktree.",
        suggestedSectionTitle: "Sugerido",
        suggestedSubtitle: "Usar o nome gerado",
        useSuggested: ({ name }: { name: string }) => `Usar nome sugerido: ${name}`,
        createNamed: ({ name }: { name: string }) => `Criar worktree: ${name}`,
        customHint: "Ou digite um nome acima para um worktree personalizado",
        hints: {
          create: "criar",
          back: "voltar",
        },
      },
      reuseOrCreate: {
        title: "O branch jÃ¡ tem um worktree",
        useExisting: "Usar worktree existente",
        createNew: "Criar novo worktree a partir deste branch",
        createNewSubtitle: "Ramifica num novo worktree nomeado",
      },
      hints: {
        navigate: "navegar",
        select: "selecionar",
        back: "voltar",
      },
    },
    resume: {
      title: "Retomar sessÃ£o",
      optional: "Retomar: Opcional",
      chipOptional: ({ agent }: { agent: string }) => `Retomar sessÃ£o do ${agent}`,
      pickerTitle: "Retomar sessÃ£o",
      subtitle: ({ agent }: { agent: string }) =>
        `Cole um ID de sessÃ£o do ${agent} para retomar`,
      placeholder: ({ agent }: { agent: string }) =>
        `Cole o ID de sessÃ£o do ${agent}â¦`,
      browse: "Explorar sessÃµes",
      paste: "Colar",
      save: "Salvar",
      clearAndRemove: "Limpar",
      helpText:
        "VocÃª pode encontrar os IDs de sessÃ£o na tela de informaÃ§Ãµes da sessÃ£o.",
      cannotApplyBody:
        "Este ID de retomada nÃ£o pode ser aplicado agora. O Happier iniciarÃ¡ uma nova sessÃ£o em vez disso.",
    },
    codexResumeBanner: {
      title: "Servidor de retomada do Codex",
      updateAvailable: "AtualizaÃ§Ã£o disponÃ­vel",
      systemCodexVersion: ({ version }: { version: string }) =>
        `Codex do sistema: ${version}`,
      resumeServerVersion: ({ version }: { version: string }) =>
        `Servidor do Codex resume: ${version}`,
      notInstalled: "nÃ£o instalado",
      latestVersion: ({ version }: { version: string }) =>
        `(mais recente ${version})`,
      registryCheckFailed: ({ error }: { error: string }) =>
        `Falha na verificaÃ§Ã£o do registro: ${error}`,
      install: "Instalar",
      update: "Atualizar",
      reinstall: "Reinstalar",
    },
    codexResumeInstallModal: {
      installTitle: "Instalar o servidor de retomada do Codex?",
      updateTitle: "Atualizar o servidor de retomada do Codex?",
      reinstallTitle: "Reinstalar o servidor de retomada do Codex?",
      description:
        "Isso instala um wrapper experimental de servidor MCP do Codex usado apenas para operaÃ§Ãµes de retomada.",
    },
    codexAcpBanner: {
      title: "Codex ACP",
      install: "Instalar",
      update: "Atualizar",
      reinstall: "Reinstalar",
    },
    codexAcpInstallModal: {
      installTitle: "Instalar Codex ACP?",
      updateTitle: "Atualizar Codex ACP?",
      reinstallTitle: "Reinstalar Codex ACP?",
      description:
        "Isso instala um adaptador ACP experimental em torno do Codex que oferece suporte a carregar/retomar threads.",
    },
    agyAcpBanner: {
        title: "Servidor ACP do Agy",
        install: "Instalar",
        update: "Atualizar",
        reinstall: "Reinstalar",
    },
    agyAcpInstallModal: {
        installTitle: "Instalar o servidor ACP do Agy?",
        updateTitle: "Atualizar o servidor ACP do Agy?",
        reinstallTitle: "Reinstalar o servidor ACP do Agy?",
        description: "Isso instala o servidor ACP oficial e fixado do Agy usado nas sessÃµes do Agy. A CLI interativa agy continua sendo instalada separadamente.",
    },
        githubCliBanner: {
            title: 'GitHub CLI',
            install: 'Instalar',
            update: 'Atualizar',
            reinstall: 'Reinstalar',
        },
    githubCliInstallModal: {
      installTitle: "Instalar GitHub CLI?",
      updateTitle: "Atualizar GitHub CLI?",
      reinstallTitle: "Reinstalar GitHub CLI?",
      description:
        "Isso instala o GitHub CLI para que o Happier possa usar sua autenticaÃ§Ã£o local do GitHub em fluxos de pull request.",
    },
  },

  sessionHistory: {
    // Used by session history screen
    title: "HistÃ³rico de sessÃµes",
    empty: "Nenhuma sessÃ£o encontrada",
    today: "Hoje",
    yesterday: "Ontem",
    daysAgo: ({ count }: { count: number }) =>
      `hÃ¡ ${count} ${count === 1 ? "dia" : "dias"}`,
    viewAll: "Ver todas as sessÃµes",
  },

  sessionHandoff: sessionHandoffTranslationExtensions.pt,

  session: {
    inputPlaceholder: "Digite uma mensagem ...",
    transcriptNavigation: {
      title: "Navegar",
      modeAll: "Tudo",
      modePinned: "Fixados",
      entryCount: ({ count }: { count: number }) => `${count} ${count === 1 ? "entrada" : "entradas"}`,
      pinnedCount: ({ count }: { count: number }) => `${count} fixados`,
      emptyPinnedTitle: "Nenhuma mensagem fixada",
      emptyPinnedBody: "Fixe mensagens para manter turnos importantes aqui.",
      emptyAllTitle: "Nenhuma entrada de navegaÃ§Ã£o",
      emptyAllBody: "Turnos do usuÃ¡rio e mensagens fixadas aparecerÃ£o aqui.",
      entryA11y: ({ label }: { label: string }) => `Ir para ${label}`,
      entryPinnedA11y: ({ label }: { label: string }) => `Ir para a mensagem fixada: ${label}`,
      fallbackPinnedAssistant: "Mensagem fixada do assistente",
      fallbackPinnedTool: "Mensagem fixada da ferramenta",
      fallbackPinnedMessage: "Mensagem fixada",
      pinMessageA11y: "Fixar mensagem",
      unpinMessageA11y: "Desafixar mensagem",
      pinToolCallA11y: "Fixar chamada de ferramenta",
      unpinToolCallA11y: "Desafixar chamada de ferramenta",
      jumpFailed: "NÃ£o foi possÃ­vel saltar para esta mensagem.",
      emptyPinnedHint: "Passe o cursor sobre uma mensagem e escolha o Ã­cone de fixar para fixÃ¡-la.",
      emptyPinnedPrivacy: "As mensagens fixadas sÃ£o guardadas apenas neste dispositivo.",
      awaitingReply: "A aguardar a resposta",
      replyNotLoaded: "Resposta ainda nÃ£o carregada",
      loadingBody: "A criar a cronologia desta sessÃ£o",
      railScrollUpA11y: "Deslocar a navegaÃ§Ã£o para cima",
      railScrollDownA11y: "Deslocar a navegaÃ§Ã£o para baixo",
    },
    usageLimitRecovery: {
        overloadTitle: "Modelo sobrecarregado",
        overloadWaiting: "Aguardando para tentar novamente.",
        overloadDispatching: "Tentando novamente agora.",
        overloadAwaiting: "Aguardando uma resposta do modelo.",
        overloadStopped: "Tentativas automÃ¡ticas interrompidas. VocÃª pode tentar novamente.",
        overloadExhausted: "Tentativas automÃ¡ticas esgotadas. VocÃª pode tentar novamente.",
        overloadOffline: "Reconecte-se Ã  mÃ¡quina da sessÃ£o para verificar as tentativas.",
        stopRetrying: "Parar tentativas",
        overloadCountdown: ({ seconds, attempt }: { seconds: number; attempt: number }) => `Modelo sobrecarregado â nova tentativa em ${seconds} segundos Â· tentativa ${attempt}`,
        overloadAttempt: ({ attempt }: { attempt: number }) => `Tentativa ${attempt}`,
      title: "Limite de uso atingido",
      readyTitle: "Limite de uso redefinido",
      resetBody: ({ time, duration }: { time: string; duration?: string }) =>
        `Este provedor pede que a sessÃ£o espere atÃ© ${time}${duration ? ` (${duration})` : ''} antes de continuar.`,
      genericBody: "Este provedor pede que a sessÃ£o espere antes de continuar.",
      stoppedBody: "A recuperaÃ§Ã£o automÃ¡tica parou e nÃ£o tentarÃ¡ novamente sozinha. Tente novamente abaixo.",
      resetCreditBody: ({ count }: { count: number }) =>
        `${count} ${count === 1 ? "redefiniÃ§Ã£o de uso disponÃ­vel" : "redefiniÃ§Ãµes de uso disponÃ­veis"}.`,
      resetCreditExpiresBody: ({ count, time }: { count: number; time: string }) =>
        `${count} ${count === 1 ? "redefiniÃ§Ã£o de uso disponÃ­vel" : "redefiniÃ§Ãµes de uso disponÃ­veis"}; a prÃ³xima expira ${time}.`,
      readyBody: "VocÃª jÃ¡ pode retomar esta sessÃ£o.",
      enableAction: "Retomar quando o limite for redefinido",
      cancelAction: "Parar de esperar",
      checkNowAction: "Verificar limite agora",
      consumeResetCreditAction: "Aplicar redefiniÃ§Ã£o",
      resumeNowAction: "Retomar agora",
      switchFallbackNowAction: "Trocar para alternativa agora",
      switchAccountNowAction: "Trocar conta agora",
      retryTemporaryThrottleAction: "Tentar novamente agora",
      rememberAction: "Sempre aguardar e retomar",
      forgetAction: "Perguntar sempre",
      hideBannerAction: "Ocultar banner de limite de uso",
      showBannerAction: "Mostrar banner de limite de uso",
      statusLimitReached: "Limite atingido",
      statusTemporaryThrottle: "Temporariamente limitado",
      statusReady: "Pronto para retomar",
      statusWaiting: "Aguardando redefiniÃ§Ã£o do limite",
      statusWaitingUntil: ({ time }: { time: string }) => `Aguardando atÃ© ${time}`,
      statusWaitingResetUntil: ({ time }: { time: string }) => `Aguardando redefiniÃ§Ã£o da cota (redefine Ã s ${time})`,
      statusAccountRotationPending: "RotaÃ§Ã£o de conta pendente",
      statusChecking: "Verificando limite",
      statusPaused: "Espera pausada",
      statusExhausted: "Grupo esgotado",
    },
    workState: {
      commandDescription: "Definir ou consultar o objetivo da sessÃ£o",
      unsupportedTitle: "Objetivo indisponÃ­vel",
      unsupportedMessage:
        "Este backend ainda nÃ£o oferece suporte a objetivos de sessÃ£o editÃ¡veis.",
      notReadyTitle: "Os controles do objetivo ainda nÃ£o estÃ£o prontos",
      notReadyMessage:
        "Esta sessÃ£o ainda estÃ¡ iniciando. Tente definir o objetivo novamente em instantes.",
      noCurrentGoalTitle: "Nenhum objetivo para atualizar",
      noCurrentGoalMessage:
        "Defina um objetivo antes de pausÃ¡-lo ou retomÃ¡-lo.",
      dirtyCloseTitle: "Descartar ediÃ§Ãµes do objetivo?",
      dirtyCloseBody: "As alteraÃ§Ãµes nÃ£o salvas do objetivo serÃ£o perdidas.",
      emptyPlaceholder: "Ainda nÃ£o hÃ¡ nada aqui",
      badge: {
        goal: ({ title }: { title: string }) => `Objetivo: ${title}`,
        goalPaused: "Objetivo pausado",
        goalBlocked: "Objetivo bloqueado",
        goalBudgetLimited: "Objetivo limitado pelo orÃ§amento",
        goalComplete: "Objetivo concluÃ­do",
        item: ({ title }: { title: string }) => title,
      },
      group: {
        active: "Ativo",
        pending: "Pendente",
        blockedPaused: "Bloqueado ou pausado",
        done: "ConcluÃ­do ou cancelado",
      },
    activity: {
        sectionTitle: "Em execuÃ§Ã£o agora",
        openFullRoster: "Abrir todos os agentes",
    },
    workflow: {
        join: ({ left, right }: { left: string; right: string }) => `${left} Â· ${right}`,
    },
      goal: {
        title: "Objetivo",
        placeholder: "Em que esta sessÃ£o deve se concentrar?",
        set: "Definir objetivo",
        setTitle: "Defina um objetivo",
        setSubtitle: "DÃª um foco a esta sessÃ£o para o agente se manter no rumo.",
        addBudget: "+ Adicionar um limite de orÃ§amento (opcional)",
        removeBudget: "Remover orÃ§amento",
        noUsageYet: "Ainda sem uso",
        tokensSuffix: ({ count }: { count: string }) => `${count} tokens`,
        pause: "Pausar",
        resume: "Retomar",
        clear: "Limpar",
        clearTitle: "Limpar objetivo?",
        clearBody: "Isso remove o objetivo editÃ¡vel desta sessÃ£o.",
        statusActive: "Ativo",
        statusPaused: "Pausado",
        statusComplete: "ConcluÃ­do",
        statusBudgetLimited: "Limitado pelo orÃ§amento",
        budgetReachedBody: "Esta meta atingiu o orÃ§amento de tokens. Remova o orÃ§amento para continuar.",
        removeBudgetAndResume: "Remover orÃ§amento e continuar",
        statusInterrupted: "Interrompido",
        tokenBudget: "OrÃ§amento de tokens",
        budgetProgress: ({ used, budget }: { used: string; budget: string }) => `${used} / ${budget}`,
        budgetCaption: ({ budget }: { budget: string }) => `de ${budget} de orÃ§amento`,
        budgetPlaceholder: "Limite de tokens",
        invalidBudget: "Informe um orÃ§amento de tokens positivo.",
        pending: "Definindo objetivoâ¦",
        stillWaiting: "Ainda aguardando confirmaÃ§Ã£oâ¦",
        accessibilityCurrent: ({ objective }: { objective: string }) => `Objetivo atual: ${objective}`,
        errorUnsupportedResponse: "Resposta incompatÃ­vel do RPC da sessÃ£o",
        errorUnknown: "Erro desconhecido",
        errorCannotResume: "NÃ£o Ã© possÃ­vel retomar a sessÃ£o para atualizar o objetivo nativo",
      },
    },
    rightPanel: {
      tabs: {
        git: "Git",
      },
    },
    toolCalls: "Chamadas de ferramenta",
    toolCallsCollapsedPreviewMore: ({ count }: { count: number }) => `+${count} maisâ¦`,
    agentContinuation: {
      currentAgentAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. A executar esta sessÃ£o.`,
      currentAgentLastUsedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Usado pela Ãºltima vez nesta sessÃ£o.`,
      currentAgentLastReportedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Ãltimo reportado para esta sessÃ£o.`,
      armedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Selecionado para a sua prÃ³xima mensagem.`,
      detailTitle: ({ agent }: { agent: string }) => `Continuar com ${agent}`,
      sendLabel: ({ agent }: { agent: string }) => `Continuar com ${agent}`,
      detailDescription: 'A sua conversa recente mantÃ©m-se como texto; as imagens e os arquivos nÃ£o. Nada Ã© enviado atÃ© Ã  prÃ³xima mensagem.',
      detailDescriptionEmpty: 'Ainda nÃ£o hÃ¡ conversa para manter. Nada Ã© enviado atÃ© Ã  prÃ³xima mensagem.',
      announcement: ({ agent }: { agent: string }) => `${agent} selecionado para a prÃ³xima mensagem. Nada foi enviado.`,
      dividerTitle: ({ from: from_, to }: { from: string; to: string }) => `Esta sessÃ£o continuou de ${from_} para ${to}`,
      handedOver: {
          open: "Mostrar o contexto transferido aqui",
          title: "Contexto transferido",
          reconstructed: "ReconstruÃ­do agora a partir da transcriÃ§Ã£o desta sessÃ£o, nÃ£o guardado na altura â por isso pode diferir do que foi enviado. O que o Agente anterior acompanhava, e o registo dele, nÃ£o podem ser reconstruÃ­dos, por isso ficam de fora.",
          loading: "A reconstruirâ¦",
          empty: "Nada foi transferido. NÃ£o havia conversa anterior para reproduzir.",
          unavailableOperation: "Atualize ou reconecte a CLI nesta mÃ¡quina para reconstruir isto.",
          notRebuildable: "Foi transferido contexto aqui, mas a transcriÃ§Ã£o desta sessÃ£o jÃ¡ nÃ£o o contÃ©m, por isso nÃ£o pode ser reconstruÃ­do.",
          unavailableSource: "O Happier nÃ£o conseguiu ler a transcriÃ§Ã£o desta sessÃ£o, por isso nÃ£o pode reconstruir isto.",
          unreachable: "O Happier nÃ£o conseguiu contactar a mÃ¡quina que aloja esta sessÃ£o.",
          retryAction: "Tentar novamente",
          jumpAction: "Ir para a Ãºltima mensagem incluÃ­da",
      },
      checking: "Verificando disponibilidadeâ¦",
      unavailable: {
        unsupportedSession: ({ agent }: { agent: string }) => `Esta sessÃ£o nÃ£o pode continuar com ${agent}.`,
        updateCli: "Atualize a CLI nesta mÃ¡quina para trocar de agente.",
        updateOrReconnect: "Atualize ou volte a ligar a CLI para trocar de agente.",
        targetNotProven: ({ agent }: { agent: string }) => `Ainda nÃ£o Ã© possÃ­vel trocar para ${agent}.`,
        targetUnavailable: ({ agent }: { agent: string }) => `${agent} nÃ£o estÃ¡ disponÃ­vel nesta mÃ¡quina.`,
      },
      transition: {
        rejected: {
          unsupportedOperation: 'Esta sessÃ£o nÃ£o suporta a troca de agente. Nada foi enviado.',
          forbidden: 'VocÃª nÃ£o tem permissÃ£o para trocar o agente desta sessÃ£o. Nada foi enviado.',
          sameTarget: ({ agent }: { agent: string }) => `Esta sessÃ£o jÃ¡ roda com ${agent}. Nada foi enviado.`,
          staleSelection: 'A sessÃ£o mudou enquanto vocÃª escolhia. Nada foi enviado â tente de novo.',
          targetUnavailable: ({ agent }: { agent: string }) => `${agent} nÃ£o estÃ¡ disponÃ­vel nesta mÃ¡quina. Nada foi enviado.`,
          sourceNotIdle: ({ agent }: { agent: string }) => `${agent} ainda estÃ¡ trabalhando. Nada foi enviado â tente quando terminar.`,
          sourceStopFailed: ({ agent }: { agent: string }) => `NÃ£o foi possÃ­vel parar ${agent}, entÃ£o nada mudou. Nada foi enviado.`,
        },
        conflictingDestination: ({ agent }: { agent: string }) => `Nada foi enviado. Esta mensagem jÃ¡ tem outro destino, entÃ£o nÃ£o pode tambÃ©m trocar esta sessÃ£o para ${agent}. Remova um dos dois e envie de novo.`,
        sourceStopped: ({ source, agent }: { source: string; agent: string }) => `${source} parou, mas a troca para ${agent} nÃ£o foi concluÃ­da. Sua mensagem nÃ£o foi enviada.`,
        switched: ({ agent }: { agent: string }) => `Esta sessÃ£o agora Ã© ${agent}, mas sua mensagem nÃ£o foi enviada. Envie de novo.`,
        /** Compact status for the collapsed composer banner badge. */
        badgeLabel: 'Troca de Agente',
        /** Delegates to the Sessionâs existing resume owner; never a second start path. */
        resumeAction: 'Retomar sessÃ£o',
        unknown: 'O Happier nÃ£o conseguiu confirmar o que aconteceu. Verifique esta sessÃ£o antes de enviar de novo.',
      },
    },
    sourceContext: {
        chipLabel: ({ session }: { session: string }) => `De ${session}`,
        unknownSession: "outra sessÃ£o",
        detailTitle: "Continuando de outra sessÃ£o",
        detailBodyLatest: ({ session }: { session: string }) => `A conversa de ${session} serÃ¡ levada como contexto desta nova sessÃ£o.`,
        detailBodyAtMessage: ({ session }: { session: string }) => `A conversa de ${session}, atÃ© a mensagem escolhida, serÃ¡ levada como contexto desta nova sessÃ£o.`,
        carriedOver: "A conversa serÃ¡ levada junto",
        removeAction: "Remover",
        removeA11y: "Remover a conversa de origem",
        keepAction: "Manter",
        serverMismatch: "Essa conversa estÃ¡ em outro servidor Happier. Volte para ele ou remova a conversa de origem para comeÃ§ar do zero.",
    },
    forking: {
      dividerTitle: "Derivado de um contexto anterior",
      dividerTitleWithParent: ({ parent }: { parent: string }) => `Derivado de ${parent}`,
      dividerSubtitle: "Contexto anterior (somente leitura)",
      openParent: "Abrir",
      openParentA11y: "Abrir sessÃ£o pai",
      forkFromMessageA11y: "Derivar desta mensagem",
      strategy: {
          title: "Derivar esta sessÃ£o",
          subtitleLatest: "Crie uma ramificaÃ§Ã£o a partir de onde esta conversa estÃ¡ agora.",
          subtitleFromMessage: "Crie uma ramificaÃ§Ã£o a partir deste ponto da conversa.",
          recommended: "Recomendado",
          native: {
              title: "DerivaÃ§Ã£o nativa",
              subtitle: "O agente deriva a prÃ³pria conversa. O mais fiel ao original.",
          },
          replay: {
              title: "DerivaÃ§Ã£o com Replay",
              subtitle: "O Happier reproduz a conversa atÃ© aqui como contexto da nova sessÃ£o.",
          },
          configure: {
              title: "Configurar uma nova sessÃ£o",
              subtitle: "Escolha outro agente, modelo, mÃ¡quina ou pasta e leve esta conversa junto.",
          },
          unavailable: {
              nativeAgent: "Este agente nÃ£o pode derivar a prÃ³pria conversa.",
              nativeFromMessage: "Este agente pode derivar a conversa inteira, mas nÃ£o a partir de uma mensagem anterior.",
              replayOff: "O Replay estÃ¡ desativado nas ConfiguraÃ§Ãµes.",
              replaySettingsAction: "ConfiguraÃ§Ãµes do Replay",
          },
          progress: {
              creatingNative: "Criando a derivaÃ§Ã£o nativaâ¦",
              creatingReplay: "Criando a derivaÃ§Ã£o com Replayâ¦",
              opening: "Abrindo sua derivaÃ§Ã£oâ¦",
              stalledTitle: "Sua derivaÃ§Ã£o foi criada",
              stalledBody: "Ela ainda nÃ£o apareceu aqui. Tente abri-la de novo.",
              openAction: "Abrir derivaÃ§Ã£o",
          },
          unknown: {
              title: "O Happier nÃ£o conseguiu confirmar a derivaÃ§Ã£o",
              body: "A solicitaÃ§Ã£o foi enviada, entÃ£o uma derivaÃ§Ã£o pode jÃ¡ existir. Verifique em vez de derivar de novo, porque uma segunda tentativa pode criar uma duplicata.",
              checkAction: "Procurar derivaÃ§Ã£o",
              checking: "Procurando sua derivaÃ§Ã£oâ¦",
              noneFound: "Nenhuma derivaÃ§Ã£o correspondente ainda. Ela pode estar iniciando, entÃ£o vocÃª pode verificar de novo.",
              ambiguous: "Apareceu mais de uma derivaÃ§Ã£o correspondente. Abra sua lista de sessÃµes para escolher a certa.",
          },
          failure: {
              updateRequired: "Atualize ou reconecte o CLI nesta mÃ¡quina para derivar esta sessÃ£o.",
              generic: "O Happier nÃ£o conseguiu criar a derivaÃ§Ã£o.",
          },
      },
	    },
	    transcriptGap: {
	      earlierMessages: "Mensagens anteriores",
	      laterMessages: "Mensagens posteriores",
	    },
	    rollback: {
	      latestTurnA11y: 'Reverter o ultimo turno',
	      beforeUserMessageA11y: 'Reverter para antes desta mensagem',
	    },
	    resuming: "Retomando...",
	    resumeFailed: "Falha ao retomar a sessÃ£o",
        pendingActivation: {
            waiting_offline: { title: 'Mensagem na fila para esta mÃ¡quina', body: 'Ela serÃ¡ processada quando esta mÃ¡quina e o daemon voltarem a ficar online.' },
            waiting: { title: 'Aguardando retomada', body: 'Sua mensagem estÃ¡ segura na fila enquanto o daemon retoma esta sessÃ£o.' },
            failed: { title: 'NÃ£o foi possÃ­vel retomar a sessÃ£o', body: 'Sua mensagem continua segura na fila. Tente novamente quando quiser.' },
            queued: { title: 'Mensagem na fila', body: 'Esta sessÃ£o inativa tem uma mensagem na fila. Retome-a quando quiser.' },
            queued_offline: { title: 'Mensagem aguardando retomada manual', body: 'Ela ficarÃ¡ na fila atÃ© vocÃª retomar esta sessÃ£o.' },
            actions: { retry: 'Tentar novamente', resume: 'Retomar', process_when_online: 'Processar quando online', keepQueued: 'Manter na fila', autoResumeOptions: 'OpÃ§Ãµes de retomada automÃ¡tica' },
        },
        composerBanners: {
            showBannerAction: 'Mostrar aviso',
            hideBannerAction: 'Ocultar aviso',
	    },
	    runnerRestartBackgroundWork: {
	        title: 'HÃ¡ trabalho em segundo plano em execuÃ§Ã£o',
	        body: ({ count }: { count: number }) => `HÃ¡ trabalho em segundo plano em execuÃ§Ã£o (${count}). Reiniciar irÃ¡ interrompÃª-lo.`,
	        confirmAction: 'Parar e reiniciar',
	    },
	    staleRunner: {
	      title: "A sessÃ£o ainda estÃ¡ em uma CLI antiga",
	      body: "Reinicie o runner desta sessÃ£o para continuar na CLI atualizada do daemon. A sessÃ£o do Happier permanece a mesma.",
	      busyBody: "O runner da sessÃ£o estÃ¡ ocupado. Tente novamente quando a atividade atual terminar.",
	      failureBody: "O Happier nÃ£o conseguiu reiniciar este runner de sessÃ£o. Tente novamente depois que a sessÃ£o atualizar.",
	      identityChangedBody: "O runner da sessÃ£o mudou enquanto o reinÃ­cio era solicitado. Atualize a sessÃ£o e tente novamente.",
	      ineligibleBody: "Este runner de sessÃ£o nÃ£o estÃ¡ mais qualificado para um reinÃ­cio planejado.",
	      unsupportedBody: "Este daemon ainda nÃ£o expÃµe a operaÃ§Ã£o de reinÃ­cio do runner de sessÃ£o.",
	      versionUnknownBody: "O Happier ainda nÃ£o consegue confirmar qual versÃ£o da CLI este runner estÃ¡ usando.",
	      restartAction: "Reiniciar runner",
	      restartPendingAction: "Reiniciando...",
	      statusBadge: "CLI antiga",
	      showBannerAction: "Mostrar aviso de CLI antiga",
	      hideBannerAction: "Ocultar aviso de CLI antiga",
	      errorTitle: "ReinÃ­cio do runner indisponÃ­vel",
	      errorBody: "O daemon nÃ£o conseguiu reiniciar este runner de sessÃ£o. A sessÃ£o ainda estÃ¡ disponÃ­vel.",
	    },
	    mcpRestartRequired: {
	        title: "Reinicie para aplicar as alteraÃ§Ãµes de MCP",
	        body: "Os servidores MCP sÃ£o aplicados quando uma sessÃ£o inicia. Reinicie este runner para usar a seleÃ§Ã£o atualizada.",
	        failureBody: "O Happier nÃ£o conseguiu reiniciar este runner. Sua seleÃ§Ã£o de MCP foi salva e serÃ¡ aplicada na prÃ³xima inicializaÃ§Ã£o.",
	        restartAction: "Reiniciar sessÃ£o",
	        restartPendingAction: "Reiniciandoâ¦",
	        badgeLabel: "AlteraÃ§Ãµes de MCP",
	        showBannerAction: "Mostrar aviso de reinÃ­cio de MCP",
	        hideBannerAction: "Ocultar aviso de reinÃ­cio de MCP",
	        errorTitle: "ReinÃ­cio da sessÃ£o indisponÃ­vel",
	        errorBody: "NÃ£o foi possÃ­vel reiniciar o runner. Sua seleÃ§Ã£o de MCP foi salva e serÃ¡ aplicada na prÃ³xima inicializaÃ§Ã£o da sessÃ£o.",
	    },
	    invalidLinkTitle: "Link de sessÃ£o invÃ¡lido",
	    invalidLinkDescription: "O link da sessÃ£o estÃ¡ ausente ou Ã© invÃ¡lido. Verifique a URL e tente novamente.",
	    resumeSupportNoteChecking:
	      "Nota: o Happier ainda estÃ¡ verificando se esta mÃ¡quina pode retomar a sessÃ£o do provedor.",
	    resumeSupportNoteUnverified:
	      "Nota: o Happier nÃ£o conseguiu verificar o suporte de retomada para esta mÃ¡quina.",
    resumeSupportDetails: {
      cliNotDetected: "CLI nÃ£o detectado na mÃ¡quina.",
      capabilityProbeFailed: "Falha na verificaÃ§Ã£o de capacidades.",
      acpProbeFailed: "Falha na verificaÃ§Ã£o ACP.",
      loadSessionFalse: "O agente nÃ£o oferece suporte para carregar sessÃµes.",
    },
    inactiveResumable: "Inativa (retomÃ¡vel)",
    inactiveMachineOffline: "Inativa (mÃ¡quina offline)",
    inactiveNotResumable: "Inativa",
    inactiveNotResumableNoticeTitle: "Esta sessÃ£o nÃ£o pode ser retomada",
    inactiveNotResumableNoticeBody: ({ provider }: { provider: string }) =>
      `Esta sessÃ£o terminou e nÃ£o pode ser retomada porque ${provider} nÃ£o oferece suporte para restaurar o contexto aqui. Inicie uma nova sessÃ£o para continuar.`,
    machineOfflineNoticeTitle: "A mÃ¡quina estÃ¡ offline",
    machineOfflineNoticeBody: ({ machine }: { machine: string }) =>
      `â${machine}â estÃ¡ offline. VocÃª pode colocar uma mensagem na fila agora; o Happier continuarÃ¡ quando a mÃ¡quina voltar a ficar online.`,
      machineOfflineCannotResume:
        "A mÃ¡quina estÃ¡ offline. Traga-a de volta online para retomar esta sessÃ£o.",
        openRuns: "Abrir execuÃ§Ãµes da sessÃ£o",
        openAutomations: "Abrir automaÃ§Ãµes da sessÃ£o",
        openSubagents: ({ count }: { count: number }) => (count > 0 ? `Abrir agentes (${count})` : 'Abrir agentes'),
        openTranscriptNavigation: "Abrir navegaÃ§Ã£o da transcriÃ§Ã£o",
        participants: {
          to: 'Para',
          lead: 'Principal',
          sendToTitle: 'Enviar para',
          broadcast: ({ teamId }: { teamId: string }) => `Broadcast: ${teamId}`,
          executionRun: ({ runId }: { runId: string }) => `ExecuÃ§Ã£o ${runId}`,
          cardTo: ({ label }: { label: string }) => `Para: ${label}`,
          unsupportedAttachmentsOrReviewComments: 'Enviar para um destinatÃ¡rio ainda nÃ£o suporta anexos nem comentÃ¡rios de revisÃ£o.',
        },
        // Agent-activity row vocabulary. Status is rendered as a translated word, never as a raw
        // enum, so colour is never the only carrier of an abnormal state.
        agentActivity: {
            composer: {
                workflowsWithAgents: ({ workflows, agents }: { workflows: number; agents: number }) =>
                    `${workflows} ${workflows === 1 ? 'fluxo de trabalho' : 'fluxos de trabalho'}, ${agents} ${agents === 1 ? 'agente' : 'agentes'}`,
                workflowsRunning: ({ count }: { count: number }) => (count === 1 ? '1 fluxo de trabalho em execuÃ§Ã£o' : `${count} fluxos de trabalho em execuÃ§Ã£o`),
                subagentsWorking: ({ count }: { count: number }) => (count === 1 ? '1 subagente trabalhando' : `${count} subagentes trabalhando`),
                backgroundTasksRunning: ({ count }: { count: number }) => (count === 1 ? '1 comando em segundo plano em execuÃ§Ã£o' : `${count} comandos em segundo plano em execuÃ§Ã£o`),
            },
          untitled: "Agente sem nome",
          screenTitle: "Agentes",
          transcriptScreenTitle: "TranscriÃ§Ã£o do agente",
          menuTitle: "AÃ§Ãµes do agente",
          row: {
            a11yLabel: ({ title, status }: { title: string; status: string }) => `${title}, ${status}`,
              expand: ({ title }: { title: string }) => `Mostrar a atividade recente de ${title}`,
              collapse: ({ title }: { title: string }) => `Ocultar a atividade recente de ${title}`,
          },
          staleness: {
            quiet: "Sem atualizaÃ§Ãµes recentes",
            stale: ({ minutes }: { minutes: number }) => `Sem atualizaÃ§Ãµes hÃ¡ mais de ${minutes} min`,
          },
          sessionNotice: {
            stopped: "Esta sessÃ£o parou â o que continua visÃ­vel pode jÃ¡ nÃ£o estar em execuÃ§Ã£o.",
            stoppedAuth: "Esta sessÃ£o parou porque a autenticaÃ§Ã£o expirou â o que continua visÃ­vel pode jÃ¡ nÃ£o estar em execuÃ§Ã£o.",
            unobserved: "Esta sessÃ£o jÃ¡ nÃ£o estÃ¡ a ser observada â o que continua visÃ­vel pode jÃ¡ nÃ£o estar em execuÃ§Ã£o.",
          },
          backgroundTask: {
              title: "Comando em segundo plano",
              statusWithDuration: ({ status, duration }: { status: string; duration: string }) => `${status} Â· ${duration}`,
              openCommand: "Abrir o comando na transcriÃ§Ã£o",
          },
          preview: {
              openDetails: 'Abrir detalhes',
              empty: 'Ainda nÃ£o hÃ¡ nada registado',
          },
          status: {
            queued: "Na fila",
            starting: "Iniciando",
            running: "Em execuÃ§Ã£o",
            waiting: "Aguardando aprovaÃ§Ã£o",
            blocked: "Bloqueado",
            succeeded: "ConcluÃ­do",
            failed: "Falhou",
            timedOut: "Tempo esgotado",
            cancelled: "Cancelado",
            unknown: "Desconhecido",
          },
          time: {
            staleA11y: ({ duration }: { duration: string }) => `${duration} decorridos, sem atualizaÃ§Ãµes recentes`,
            hoursMinutes: ({ hours, minutes }: { hours: number; minutes: string }) => `${hours} h ${minutes} min`,
            elapsedA11y: ({ duration }: { duration: string }) => `Em execuÃ§Ã£o hÃ¡ ${duration}`,
            totalA11y: ({ duration }: { duration: string }) => `Levou ${duration}`,
          },
          action: {
            openFull: "Abrir visÃ£o completa",
            openAdvanced: "Detalhes avanÃ§ados",
            send: "Enviar mensagem",
            stop: "Parar",
            delete: "Excluir",
            deleteConfirmTitle: "Excluir este agente?",
            deleteConfirmMessage: ({ title }: { title: string }) => `${title} serÃ¡ removido desta sessÃ£o.`,
            deleteConfirmAction: "Excluir",
            deleteTeam: "Excluir equipe",
            deleteTeamConfirmTitle: "Excluir esta equipe?",
            deleteTeamConfirmMessage: "Todos os colegas desta equipe serÃ£o encerrados. NÃ£o Ã© possÃ­vel desfazer.",
            deleteTeamConfirmAction: "Excluir equipe",
          },
          section: {
            working: "Em andamento",
            finished: "ConcluÃ­dos",
          },
          list: {
            showAllFinished: ({ count }: { count: number }) => `Ver todos (${count})`,
          },
          empty: {
            firstUseTitle: "Seus agentes vÃ£o aparecer aqui",
            firstUseSubtitle: "Inicie um e acompanhe o que ele estÃ¡ fazendo, quanto tempo levou e o momento em que precisa de vocÃª.",
          },
        },
        subagents: {
          messages: {
            teamLabel: ({ teamId }: { teamId: string }) => `Team: ${teamId}`,
            memberLabel: ({ memberLabel, teamId }: { memberLabel: string; teamId: string }) =>
              `${memberLabel} Â· ${teamId}`,
            launch: {
              createTeamTitle: "Criar equipe",
              createMemberTitle: "Iniciar colega de equipe",
            },
            command: {
              deleteTeamTitle: "Excluir equipe",
              deleteMemberTitle: "Desligar colega de equipe",
            },
          },
                    panel: {
            title: "Agentes",
            active: "Ativos",
            recent: "Recentes",
            emptyActive: "Nenhum agente ativo.",
            emptyRecent: "Ainda nÃ£o hÃ¡ agentes recentes.",
            tabWithRunningCount: ({ count }: { count: number }) => `Agentes, ${count} em execuÃ§Ã£o`,
            openFull: "Abrir visualizaÃ§Ã£o completa",
            openAdvancedRun: "Detalhes da execuÃ§Ã£o",
            send: "Enviar mensagem",
            delete: "Excluir",
            launchSectionTitle: "Iniciar",
            launchSectionSubtitle: "Inicie novos agentes e execuÃ§Ãµes a partir desta sessÃ£o.",
            sectionCount: ({ count }: { count: number }) => `${count}`,
            groupCount: ({ count }: { count: number }) => `${count} agentes`,
            launchExecutionRunsTitle: "Iniciar execuÃ§Ãµes",
            launchExecutionRunsSubtitle: "Abra o iniciador de execuÃ§Ãµes com predefiniÃ§Ãµes de revisÃ£o, plano ou delegaÃ§Ã£o.",
            launchExecutionRunsAdvanced: "AvanÃ§adoâ¦",
            launchClaudeTeamsTitle: "Iniciar equipes Claude",
            launchClaudeTeamsSubtitle: "Crie uma equipe ou inicie um colega com comandos estruturados de equipes Claude.",
            teamIdLabel: "ID da equipe",
            teamIdPlaceholder: "id-da-equipe",
            teamDescriptionPlaceholder: "Pelo que esta equipe Ã© responsÃ¡vel?",
            launchClaudeTeamA11y: "Criar equipe Claude",
            launchClaudeTeamAction: "Criar equipe",
            teammateTeamIdLabel: "Equipe do colega",
            teammateLabelPlaceholder: "RÃ³tulo do colega",
            teammateInstructionsPlaceholder: "O que este colega deve fazer?",
            launchTeammateA11y: "Iniciar colega",
            launchTeammateAction: "Iniciar colega",
            typeFact: ({ value }: { value: string }) => `Tipo: ${value}`,
            nativeTypeFact: ({ value }: { value: string }) => `Tipo nativo: ${value}`,
            modelFact: ({ value }: { value: string }) => `Modelo: ${value}`,
            agentIdFact: ({ value }: { value: string }) => `ID do agente: ${value}`,
            durationFact: ({ value }: { value: string }) => `DuraÃ§Ã£o: ${value}`,
            providerFact: ({ value }: { value: string }) => `Provedor: ${value}`,
            backendFact: ({ value }: { value: string }) => `Backend: ${value}`,
            intentFact: ({ value }: { value: string }) => `IntenÃ§Ã£o: ${value}`,
            errors: {
              teamIdRequired: "Informe primeiro um ID de equipe.",
              memberTeamIdRequired: "Informe primeiro o ID da equipe do colega.",
              memberLabelRequired: "Informe primeiro um rÃ³tulo para o colega.",
              memberInstructionsRequired: "Informe primeiro as instruÃ§Ãµes do colega.",
            },
          },
          details: {
            unavailable: "Esta transcriÃ§Ã£o do agente nÃ£o estÃ¡ mais disponÃ­vel.",
          },
          kind: {
            execution_run: "ExecuÃ§Ã£o",
            agent_team_member: "Agente de equipe",
            subagent_sidechain: "Subagente",
          },
          intent: {
            review: "RevisÃ£o",
            plan: "Plano",
            delegate: "DelegaÃ§Ã£o",
          },
        },
        actionMenu: {
          openA11y: "Abrir aÃ§Ãµes da sessÃ£o",
        },
      detailsPanel: {
        emptyHint: "Abra um arquivo ou diff no painel direito.",
        unsupportedTab: "Aba de detalhes nÃ£o suportada.",
        transcriptFromOtherSession: "Esta transcriÃ§Ã£o pertence a outra sessÃ£o.",
        closeA11y: "Fechar detalhes",
          openRightSidebarA11y: "Abrir barra lateral direita",
          closeRightSidebarA11y: "Fechar barra lateral direita",
          openTabA11y: ({ title }: { title: string }) => `Abrir aba ${title}`,
          pinTabA11y: "Fixar aba",
          unpinTabA11y: "Desafixar aba",
          pinnedTabA11y: "Aba fixada",
          closeTabA11y: "Fechar aba",
          enterFocusModeA11y: "Entrar no modo de foco do painel",
          exitFocusModeA11y: "Sair do modo de foco do painel",
      },
  
      actionsDraft: {
        noInputHints: "Esta aÃ§Ã£o nÃ£o tem dicas de entrada.",
        validation: {
          requiredField: ({ field }: { field: string }) =>
            `${field} Ã© obrigatÃ³rio.`,
        },
      },

    planOutput: {
      title: "Plano",
      recommendedBackend: "Backend recomendado",
      risks: "Riscos",
      milestones: "Marcos",
      adoptPlan: "Adotar plano",
      sending: "Enviandoâ¦",
      failedToAdopt: "Falha ao adotar o plano",
      a11y: {
        adoptPlan: "Adotar plano",
      },
    },

    reviewFindings: {
      title: ({ count }: { count: number }) => `Achados de revisÃ£o (${count})`,
      questionsTitle: "Perguntas do revisor",
      assumptionsTitle: "SuposiÃ§Ãµes",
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
        untriaged: "Pendente",
        accept: "Implementar correÃ§Ã£o",
        reject: "Ignorar",
        defer: "Decidir depois",
        needsRefinement: "Pedir esclarecimento",
      },
      refinementPlaceholder: "O que precisa de esclarecimento?",
      actions: {
        applyTriage: "Aplicar aÃ§Ãµes da revisÃ£o",
        applying: "Aplicandoâ¦",
        askReviewer: "Perguntar ao revisor",
        answerQuestion: "Responder ao revisor",
        applyAcceptedFindings: "Implementar correÃ§Ãµes selecionadas",
        sendFollowUp: "Enviar acompanhamento",
        sending: "Enviandoâ¦",
      },
      errors: {
        applyTriageFailed: "Falha ao aplicar as aÃ§Ãµes da revisÃ£o.",
        followUpFailed: "Falha ao enviar o acompanhamento da revisÃ£o.",
        applyAcceptedFailed: "Falha ao enviar as correÃ§Ãµes selecionadas.",
      },
    },

      pendingMessages: {
        title: "Mensagens pendentes",
        indicator: ({ count }: { count: number }) => `Pendentes (${count})`,
        badgeLabel: ({ count }: { count: number }) =>
          count > 0 ? `Pendentes (+${count})` : "Pendentes",
        deliveryStatus: {
          blocked: "Bloqueada",
          deliveryUncertain: 'Estado de entrega incerto',
          delivering: "Entregando",
          queuedInClaude: "Na fila no Claude",
          queued: 'Na fila',
          sending: 'Enviandoâ¦',
          sendFailed: 'NÃ£o enviado',
          waitingForTurn: 'Aguardando',
        },
        deliveryBlockedReasons: {
          terminalComposerDraft: "Um rascunho no terminal estÃ¡ bloqueando a entrega",
          runtimeConfigBlocked: "As configuracoes de runtime estao bloqueando a entrega",
          unsupportedAction: "Esta mensagem usa uma aÃ§Ã£o de entrega nÃ£o compatÃ­vel",
          providerUnavailableBeforeAcceptance: "O provedor estÃ¡ temporariamente indisponÃ­vel",
          ambiguousTerminalDelivery: "O estado da entrega Ã© ambÃ­guo",
          terminalHostUnreachable: "O host do terminal estÃ¡ inacessÃ­vel",
          runtimeDisposedBeforeDelivery: "O runtime foi fechado antes da entrega",
          invalidPromptText: "O texto da mensagem nÃ£o pode ser entregue",
          manualUserHandled: "Marcada como tratada",
          attemptExpiredBeforeWrite: "A tentativa de entrega expirou antes da escrita",
          providerRejectedBeforeAcceptance: "O provedor rejeitou a mensagem",
          steeringUnavailable: "NÃ£o Ã© possÃ­vel direcionar o turno ativo",
          payloadTooLarge: "A mensagem Ã© grande demais",
          unknown: "O estado da entrega precisa de revisÃ£o",
        },
	        empty: "Nenhuma mensagem pendente.",
	        decryptFailed: "NÃ£o foi possÃ­vel descriptografar esta mensagem pendente.",
	        sendFailedNotice: 'Mensagem nÃ£o enviada. Verifique sua conexÃ£o e tente novamente.',
	        waitingForTurnNotice: ({ minutes }: { minutes: number }) =>
	            minutes > 0
	                ? `Aguardando a tarefa atual terminar Â· em execuÃ§Ã£o hÃ¡ ${minutes} min`
	                : 'Aguardando a tarefa atual terminar',
	        waitingForPredecessorNotice: 'Aguardando uma mensagem pendente anterior',
	        waitingForRuntimeActivityNotice: 'Aguardando o fim da atividade do runtime',
	        runtimeActivityUnknownNotice: 'Aguardando o estado de atividade do runtime',
	        waitingForRuntimeNotice: 'Aguardando o runtime se reconectar',
	        steerUnavailableWaitingForTurnNotice: 'NÃ£o Ã© possÃ­vel inserir neste turno agora Â· serÃ¡ enviada quando terminar',
	        nonSteerableNotice: "O turno atual nÃ£o pode aceitar inserÃ§Ã£o apÃ³s esta mudanÃ§a de modo. Ele serÃ¡ executado depois, ou use Enviar agora para interromper.",
	        steerBlockedTerminalDraftNotice: 'Em espera: um rascunho no compositor do terminal estÃ¡ a bloquear a entrega. Apague-o no terminal ou interrompa o turno.',
	        clearTerminalComposer: {
	          action: "Limpar compositor",
	          confirmTitle: "Limpar o compositor do terminal?",
	          confirmBody: "Isto descarta o texto nÃ£o enviado que estÃ¡ escrito no terminal. As mensagens em fila poderÃ£o continuar depois.",
	          confirmButton: "Limpar compositor",
	        },
	        actions: {
          up: "Para cima",
          down: "Para baixo",
          edit: "Editar",
            viewMore: "Ver mais",
            viewLess: "Ver menos",
          steerNow: "Inserir agora",
          sendNow: "Enviar agora",
          sendToAgentNow: "Enviar agora ao agente",
          sendNowInterrupt: "Enviar agora (interromper)",
          interruptAndRunNow: "Interromper e executar agora",
          continueWaiting: "Continuar aguardando",
          dismiss: "Descartar",
          sendAsNew: "Enviar como nova",
          retryDelivery: "Tentar novamente",
          retrySend: 'Reenviar',
          markHandled: "Marcar como tratada",
          requeue: "Reenfileirar",
        },
        editPrompt: {
          title: "Editar mensagem pendente",
        },
        removeConfirm: {
          title: "Remover mensagem pendente?",
          body: "Isso excluirÃ¡ a mensagem pendente.",
        },
        discardConfirm: {
          title: "Descartar mensagem pendente?",
          body: "Isso mantÃ©m uma cÃ³pia descartada e impede que o Happier entregue esta mensagem pendente.",
        },
        markHandledConfirm: {
          title: "Marcar a mensagem pendente como tratada?",
          body: "Use isso apenas se o provedor jÃ¡ tratou a mensagem ou se vocÃª nÃ£o quer mais que o Happier a entregue.",
        },
        dismissDeliveryConfirm: {
          title: "Descartar a entrega incerta?",
          body: "Isso arquiva a mensagem original sem enviÃ¡-la novamente. Se o provedor confirmar a entrega depois, o Happier ainda poderÃ¡ adicionar a mensagem original Ã  transcriÃ§Ã£o.",
        },
        sendAsNewConfirm: {
          title: "Enviar esta mensagem como nova?",
          body: "Isso arquiva a entrega incerta e coloca uma nova cÃ³pia na fila. O provedor pode jÃ¡ ter recebido a mensagem original, entÃ£o ela poderÃ¡ ser tratada duas vezes.",
        },
        sendConfirm: {
          title: "Enviar agora?",
          interruptTitle: "Enviar agora (interromper)?",
          backgroundTitle: "Enviar agora ao agente?",
          body: "Isso interromperÃ¡ o turno atual e enviarÃ¡ esta mensagem imediatamente.",
          backgroundBody: "O agente receberÃ¡ esta mensagem agora. O trabalho em segundo plano continuarÃ¡.",
          resumeBody: "Isso retomarÃ¡ a sessÃ£o e enviarÃ¡ esta mensagem imediatamente.",
        },
        discarded: {
          title: "Mensagens descartadas",
          subtitle:
            "Estas mensagens jÃ¡ nÃ£o estÃ£o na fila. A entrega pode ser incerta; verifique a transcriÃ§Ã£o antes de enviar novamente.",
          label: "Descartada",
          removeConfirm: {
            title: "Remover mensagem descartada?",
            body: "Isso excluirÃ¡ a mensagem descartada.",
          },
        },
        errors: {
          updateFailed: "Falha ao atualizar a mensagem pendente",
          deleteFailed: "Falha ao excluir a mensagem pendente",
          discardFailed: "Falha ao descartar a mensagem pendente",
          sendFailed: "Falha ao enviar a mensagem pendente",
          restoreFailed: "Falha ao restaurar a mensagem descartada",
          deleteDiscardedFailed: "Falha ao excluir a mensagem descartada",
          sendDiscardedFailed: "Falha ao enviar a mensagem descartada",
          reorderFailed: "Falha ao reordenar mensagens pendentes",
          retryDeliveryFailed: "Falha ao tentar novamente a entrega pendente",
          actionConflict: "Esta mensagem pendente mudou enquanto a aÃ§Ã£o era aplicada. Reveja o estado atual e tente novamente.",
          retrySendFailed: 'Falha ao reenviar a mensagem',
          markHandledFailed: "Falha ao marcar a entrega pendente como tratada",
          clearTerminalComposerFailed: "Falha ao limpar o compositor do terminal",
          clearTerminalComposerUnsupported: "Esta sessÃ£o nÃ£o permite limpar o compositor do terminal a partir do Happier.",
          clearTerminalComposerUnsafe: "O compositor do terminal nÃ£o pode ser limpo com seguranÃ§a agora.",
        },
      },

      sharing: {
        title: "Compartilhamento",
        directSharing: "Compartilhamento direto",
        addShare: "Compartilhar com um amigo",
      accessLevel: "NÃ­vel de acesso",
      shareWith: "Compartilhar com",
      sharedWith: "Compartilhado com",
      noShares: "NÃ£o compartilhado",
      viewOnly: "Somente visualizar",
      viewOnlyDescription: "Pode ver a sessÃ£o, mas nÃ£o enviar mensagens.",
      viewOnlyMode: "Somente visualizaÃ§Ã£o (sessÃ£o compartilhada)",
      noEditPermission: "VocÃª tem acesso somente leitura a esta sessÃ£o.",
      canEdit: "Pode editar",
      canEditDescription: "Pode enviar mensagens.",
      canManage: "Pode gerenciar",
      canManageDescription: "Pode gerenciar o compartilhamento.",
      manageSharingDenied:
        "VocÃª nÃ£o tem permissÃ£o para gerenciar as configuraÃ§Ãµes de compartilhamento desta sessÃ£o.",
      stopSharing: "Parar de compartilhar",
      stopSharingDescription: "Revoga o acesso direto desta pessoa.",
      recipientMissingKeys:
        "Este usuÃ¡rio ainda nÃ£o registrou chaves de criptografia.",
      permissionApprovals: "Pode aprovar permissÃµes",
      allowPermissionApprovals: "Permitir aprovar permissÃµes",
      allowPermissionApprovalsDescription:
        "Permite que este usuÃ¡rio aprove solicitaÃ§Ãµes de permissÃ£o e execute ferramentas na sua mÃ¡quina.",
      permissionApprovalsDisabledTitle:
        "A aprovaÃ§Ã£o de permissÃµes estÃ¡ desativada",
      permissionApprovalsDisabledPublic:
        "Links pÃºblicos sÃ£o somente leitura. NÃ£o Ã© possÃ­vel aprovar permissÃµes.",
      permissionApprovalsDisabledReadOnly:
        "VocÃª tem acesso somente leitura a esta sessÃ£o.",
      permissionApprovalsDisabledInactive:
        "Esta sessÃ£o estÃ¡ inativa. NÃ£o Ã© possÃ­vel aprovar permissÃµes.",
      permissionApprovalsDisabledNotGranted:
        "O proprietÃ¡rio nÃ£o permitiu que vocÃª aprovasse permissÃµes para esta sessÃ£o.",
      publicReadOnlyTitle: "Link pÃºblico (somente leitura)",
      publicReadOnlyBody:
        "Esta sessÃ£o Ã© compartilhada por link pÃºblico. VocÃª pode ver mensagens e saÃ­das das ferramentas, mas nÃ£o pode interagir nem aprovar permissÃµes.",

      publicLink: "Link pÃºblico",
      publicLinkActive: "Link pÃºblico ativo",
      publicLinkDescription:
        "Qualquer pessoa com este link pode ver a sessÃ£o anonimamente. Exclua ou gere o link novamente para revogar o acesso de todos.",
      createPublicLink: "Criar link pÃºblico",
      regeneratePublicLink: "Regenerar link pÃºblico",
      deletePublicLink: "Excluir link pÃºblico",
      linkToken: "Token do link",
      tokenNotRecoverable: "Token indisponÃ­vel",
      tokenNotRecoverableDescription:
        "Por seguranÃ§a, tokens de link pÃºblico sÃ£o armazenados como hash e nÃ£o podem ser recuperados. Regere o link para criar um novo token.",

      expiresIn: "Expira em",
      expiresOn: "Expira em",
      days7: "7 dias",
      days30: "30 dias",
      never: "Nunca",

      maxUsesLabel: "MÃ¡ximo de usos",
      unlimited: "Ilimitado",
      uses10: "10 usos",
      uses50: "50 usos",
      usageCount: "Contagem de usos",
      usageCountWithMax: ({ used, max }: { used: number; max: number }) =>
        `${used}/${max} usos`,
      usageCountUnlimited: ({ used }: { used: number }) => `${used} usos`,

      requireConsent: "Exigir consentimento",
      requireConsentDescription:
        "PeÃ§a consentimento antes de registrar o acesso.",
      consentRequired: "Consentimento exigido",
      consentDescription:
        "Este link exige seu consentimento para registrar seu IP e agente de usuÃ¡rio.",
      acceptAndView: "Aceitar e visualizar",
      sharedBy: ({ name }: { name: string }) => `Compartilhado por ${name}`,

      shareNotFound: "Link de compartilhamento nÃ£o encontrado ou expirado",
      failedToDecrypt: "Falha ao descriptografar a sessÃ£o",
      noMessages: "Ainda nÃ£o hÃ¡ mensagens",
      session: "SessÃ£o",
    },
  },

  commandPalette: {
    placeholder: "Digite um comando ou pesquise...",
    noCommandsFound: "Nenhum comando encontrado",
        shortcutsHelpTitle: 'Atalhos de teclado',
        shortcutsHelpBody: ({ shortcuts }: { shortcuts: string }) => `Atalhos ativos:\n${shortcuts}`,
        shortcutsHelpEmpty: 'Nenhum atalho ativo neste dispositivo.',
        shortcutsHelpCommandPalette: 'Abrir paleta de comandos',
        shortcutsHelpHelp: 'Abrir atalhos de teclado',
        shortcutsHelpNewSession: 'Nova sessÃ£o',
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
      category: "Mascotes",
      wakeTitle: "Acordar mascote",
      wakeSubtitle: "Mostra a companheira nesta superfÃ­cie.",
      tuckTitle: "Guardar mascote",
      tuckSubtitle: "Oculta a companheira nesta superfÃ­cie.",
      resetPositionTitle: "Redefinir posiÃ§Ã£o da mascote",
      resetPositionSubtitle: "Move a companheira de volta ao local padrÃ£o.",
      chooseTitle: "Escolher mascote",
      chooseSubtitle: "Abre as configuraÃ§Ãµes de mascotes.",
      refreshCodexTitle: "Atualizar mascotes do Codex",
      refreshCodexSubtitle: "Abre as configuraÃ§Ãµes e detecta mascotes locais do Codex.",
    },
  },

  commandView: {
    completedWithNoOutput: "[Comando concluÃ­do sem saÃ­da]",
  },

  delegation: {
    output: {
      title: "DelegaÃ§Ã£o",
      deliverablesTitle: "EntregÃ¡veis",
    },
  },

  modelPickerOverlay: {
    refreshModelsA11y: "Atualizar modelos",
    loadingModelsA11y: "Carregando modelosâ¦",
    refreshingModelsA11y: "Atualizando modelosâ¦",
    searchPlaceholder: "Pesquisar modelosâ¦",
    customTitle: "Personalizadoâ¦",
    effectiveLabel: ({ label }: { label: string }) => `Em uso: ${label}`,
  },

  voiceAssistant: {
    connecting: "Conectando...",
    active: "Assistente de voz ativo",
    connectionError: "Erro de conexÃ£o",
    label: "Assistente de voz",
    tapToEnd: "Toque para encerrar",
  },

  voiceSurface: {
    start: "Iniciar",
    stop: "Parar",
    selectSessionToStart: "Selecione uma sessÃ£o para iniciar a voz",
    targetSession: "SessÃ£o alvo",
    noTarget: "Nenhuma sessÃ£o selecionada",
    clearTarget: "Limpar alvo",
    errors: {
        sendFailed: "NÃ£o foi possÃ­vel enviar sua mensagem para a sessÃ£o.",
        sttFailed: "NÃ£o foi possÃ­vel transcrever o que vocÃª disse. Tente novamente.",
        sttTimeout: "O reconhecimento de voz excedeu o tempo limite. Verifique sua conexÃ£o e tente novamente.",
        sttAuthFailed: "O reconhecimento de voz rejeitou a chave de API. Verifique a chave e suas restriÃ§Ãµes em ConfiguraÃ§Ãµes â Voz.",
        sttRateLimited: "O reconhecimento de voz atingiu o limite de solicitaÃ§Ãµes. Aguarde um momento e tente novamente.",
        missingSttBaseUrl: "Defina a URL do servidor de reconhecimento de voz em ConfiguraÃ§Ãµes â Voz.",
        missingSttApiKey: "Adicione uma chave de API de reconhecimento de voz em ConfiguraÃ§Ãµes â Voz.",
        recordingStartFailed: "NÃ£o foi possÃ­vel iniciar o microfone. Verifique se nenhum outro app estÃ¡ usando.",
        recordingStopFailed: "NÃ£o foi possÃ­vel concluir a gravaÃ§Ã£o. Tente novamente.",
        deviceSttUnavailable: "O reconhecimento de voz nÃ£o estÃ¡ disponÃ­vel neste dispositivo. Escolha outro provedor de reconhecimento de voz em ConfiguraÃ§Ãµes â Voz.",
        speechPermissionDenied: "O acesso ao microfone ou ao reconhecimento de voz foi negado. Permita nas configuraÃ§Ãµes do dispositivo.",
        deviceSttStartFailed: "NÃ£o foi possÃ­vel iniciar o reconhecimento de voz. Tente novamente.",
        localNeuralSttUnavailable: "O reconhecimento de voz no dispositivo nÃ£o estÃ¡ disponÃ­vel nesta versÃ£o. Escolha outro provedor de reconhecimento de voz em ConfiguraÃ§Ãµes â Voz.",
        localNeuralPackNotInstalled: "Baixe o modelo de voz em ConfiguraÃ§Ãµes â Voz.",
        localNeuralSttStartFailed: "NÃ£o foi possÃ­vel iniciar o reconhecimento de voz no dispositivo. Tente novamente.",
        localNeuralAudioCaptureFailed: "O microfone parou inesperadamente. Tente novamente.",
        ttsFailed: "NÃ£o foi possÃ­vel reproduzir a resposta falada. Verifique a sÃ­ntese de voz em ConfiguraÃ§Ãµes â Voz.",
        voiceAgentRequiresFeature: ({ feature }: { feature: string }) => `O modo agente precisa que â${feature}â esteja ativado em ConfiguraÃ§Ãµes â Recursos.`,
        voiceAgentUnavailable: "O agente de voz nÃ£o estÃ¡ disponÃ­vel neste servidor.",
        generic: "A voz encontrou um problema.",
    },
    a11y: {
      teleport: "Teletransportar agente de voz",
      toggleActivity: "Alternar atividade de voz",
      clearActivity: "Limpar atividade de voz",
      bargeIn: "Interromper",
      cancelTurn: "Cancelar resposta",
    },
  },

  voiceActivity: {
    title: "Atividade de voz",
    empty: "Nenhuma atividade de voz ainda.",
    clear: "Limpar",
    format: {
      voiceAgent: "Agente de voz",
      you: "VocÃª",
      assistant: "Assistente",
      assistantStreaming: "Assistenteâ¦",
      action: "AÃ§Ã£o",
      error: "Erro",
      status: "Estado",
      started: "Iniciado",
      stopped: "Parado",
      errorFallback: "erro",
      eventFallback: "evento",
    },
  },

  devVoiceQa: {
    menuTitle: "Painel de QA de voz",
    menuSubtitle: "Controle o agente de voz real com prompts de texto",
    title: "Painel de QA de voz",
    subtitle: "Inicie o runtime de voz configurado e envie prompts sem usar o microfone.",
    instructions: "Use esta tela para testar o agente de voz local real ou uma sessÃ£o do ElevenLabs com prompts de texto determinÃ­sticos. Deixe o ID da sessÃ£o em branco para usar o destino de voz atual ou a sessÃ£o global do agente de voz.",
    configurationTitle: "ConfiguraÃ§Ã£o",
    configuredProvider: "Provedor configurado",
    qaProvider: "Provedor de QA ativo",
    qaStatus: "Status do QA",
    targetSession: "SessÃ£o de destino atual",
    runtimeSession: "SessÃ£o de runtime ativa",
    inputsTitle: "Entradas",
    sessionIdLabel: "SubstituiÃ§Ã£o do ID da sessÃ£o",
    sessionIdPlaceholder: "Deixe em branco para usar o destino de voz atual",
    initialContextLabel: "Contexto inicial",
    initialContextPlaceholder: "Contexto opcional enviado quando a sessÃ£o de QA Ã© iniciada",
    promptLabel: "Comando",
    promptPlaceholder: "Digite o texto que vocÃª quer enviar ao agente de voz",
    contextUpdateLabel: "AtualizaÃ§Ã£o de contexto",
    contextUpdatePlaceholder: "AtualizaÃ§Ã£o de contexto opcional de acompanhamento",
    actionsTitle: "AÃ§Ãµes",
    sendContext: "Enviar contexto",
    usesCurrentProvider: "Este painel sempre usa suas configuraÃ§Ãµes atuais de voz e as integraÃ§Ãµes reais de runtime.",
    localModeHint: "O QA local exige Local voice com o modo de conversa definido como Agent.",
    elevenLabsHint: "O QA do ElevenLabs exige que o provedor ElevenLabs esteja configurado e que a sessÃ£o em tempo real se conecte com sucesso.",
    transcriptTitle: "TranscriÃ§Ã£o QA",
    transcriptEmpty: "Ainda nÃ£o hÃ¡ transcriÃ§Ã£o QA.",
    activityTitle: "Atividade de voz",
    activityEmpty: "Ainda nÃ£o hÃ¡ atividade de voz capturada para a sessÃ£o de QA ativa.",
  },

  server: {
    // Used by Server Configuration screen (app/(app)/server.tsx)
    serverConfiguration: "ConfiguraÃ§Ãµes do Relay",
    enterServerUrl: "Por favor, insira uma URL do Relay",
    notValidHappyServer: "NÃ£o Ã© um Relay Happier vÃ¡lido",
    changeServer: "Alterar Relay",
    continueWithServer: "Continuar com este Relay?",
    resetToDefault: "Redefinir para padrÃ£o",
    resetServerDefault: "Redefinir Relay para padrÃ£o?",
    validating: "Validando...",
    validatingServer: "Validando Relay...",
    serverReturnedError: "O Relay retornou um erro",
    failedToConnectToServer: "Falha ao conectar com o Relay",
    currentlyUsingCustomServer: "Atualmente usando Relay personalizado",
    customServerUrlLabel: "URL do Relay personalizado",
    advancedFeatureFooter:
      "Este Ã© um recurso avanÃ§ado. Altere o Relay apenas se souber o que estÃ¡ fazendo. VocÃª precisarÃ¡ sair e entrar novamente apÃ³s alterar Relays.",
    useThisServer: "Usar este Relay",
    autoConfigHint:
      "Se vocÃª estÃ¡ hospedando: configure o Relay primeiro, depois entre (ou crie uma conta) e, por fim, conecte seu terminal.",
    renameServer: "Renomear Relay",
    renameServerPrompt: "Digite um novo nome para este Relay.",
    renameServerGroup: "Renomear grupo de Relays",
    renameServerGroupPrompt: "Digite um novo nome para este grupo de Relays.",
    serverNamePlaceholder: "Nome do Relay",
    cannotRenameCloud: "VocÃª nÃ£o pode renomear o Relay na nuvem.",
    removeServer: "Remover Relay",
    removeServerConfirm: ({ name }: { name: string }) =>
      `Remover "${name}" dos Relays salvos?`,
    removeServerDisconnectsThisComputer: ({ name }: { name: string }) => `Este computador tambÃ©m vai se desconectar de "${name}", e as sessÃµes de agente rodando aqui para ele vÃ£o parar.`,
    removeServerMayDisconnectThisComputer: ({ name }: { name: string }) => `Se este computador estiver conectado a "${name}", ele tambÃ©m vai se desconectar, e as sessÃµes de agente rodando aqui para ele vÃ£o parar.`,
    removeServerEndsSessions: ({ count }: { count: number }) => count === 1 ? '1 sessÃ£o de agente estÃ¡ rodando aqui agora.' : `${count} sessÃµes de agente estÃ£o rodando aqui agora.`,
    removeServerKeepsUserService: ({ name }: { name: string }) => `O serviÃ§o em segundo plano deste computador para "${name}" foi configurado fora do Happier, entÃ£o fica como estÃ¡.`,
    removeServerDisconnectFailed: 'Este computador nÃ£o conseguiu se desconectar deste relay, entÃ£o o relay foi mantido. Tente de novo.',
    removeServerAnywayTitle: 'Remover mesmo assim?',
    removeServerAnywayBody: ({ name }: { name: string }) => `NÃ£o foi possÃ­vel verificar os serviÃ§os em segundo plano deste computador, entÃ£o um serviÃ§o para "${name}" pode continuar rodando aqui depois de vocÃª removÃª-lo. VocÃª pode removÃª-lo depois com a CLI do Happier.`,
    removeServerAnywayConfirm: 'Remover mesmo assim',
    removeServerGroup: "Remover grupo de Relays",
    removeServerGroupConfirm: ({ name }: { name: string }) =>
      `Remover "${name}" dos grupos de Relays salvos?`,
    cannotRemoveCloud: "VocÃª nÃ£o pode remover o Relay na nuvem.",
    signOutThisServer: "Sair tambÃ©m deste Relay?",
    signOutThisServerPrompt:
      "Foram encontradas credenciais salvas para este Relay neste dispositivo.",
    savedServersTitle: "Relays salvos",
    signedIn: "Conectado",
    signedOut: "Desconectado",
    authStatusUnknown: "Status de autenticaÃ§Ã£o desconhecido",
    switchToServer: "Trocar para este Relay",
    active: "Ativo",
    default: "PadrÃ£o",
    addServerTitle: "Adicionar Relay",
    switchForThisTab: "Trocar para esta aba",
    makeDefaultOnDevice: "Definir como padrÃ£o neste dispositivo",
    serverNameLabel: "Nome do Relay",
      addAndUse: "Adicionar e usar",
      addTargetsTitle: "Adicionar",
      addServerSubtitle: "Adicionar um novo Relay e trocar para ele",
      notificationAddServerHint: "Este Relay ainda nÃ£o estÃ¡ salvo neste dispositivo. Adicione-o abaixo para continuar.",
      serverCount: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "Relay", plural: "Relays" })}`,
      useCanonicalServerUrlTitle: "Usar a URL canÃ´nica do Relay?",
    useCanonicalServerUrlBody:
      "Este Relay anuncia uma URL canÃ´nica que deve funcionar em outros dispositivos. Usar essa URL em vez da que vocÃª inseriu?",
    insecureHttpUrlTitle: "URL do Relay insegura",
    insecureHttpUrlBody:
      "Esta URL usa http:// e pode nÃ£o funcionar no seu telefone ou fora da sua LAN. Use HTTPS se possÃ­vel. Continuar mesmo assim?",
    signedOutSwitchConfirmTitle: "VocÃª nÃ£o estÃ¡ conectado",
    signedOutSwitchConfirmBody:
      "Trocar para este Relay e continuar para a tela inicial para que vocÃª possa entrar ou criar uma conta?",
    addServerGroupTitle: "Adicionar grupo de Relays",
    addServerGroupSubtitle: "Criar um grupo reutilizÃ¡vel de Relays",
    serverGroupNameLabel: "Nome do grupo",
    serverGroupNamePlaceholder: "Meu grupo de Relays",
    serverGroupServersLabel: "RelÃ©s",
    saveServerGroup: "Salvar grupo",
    serverGroupMustHaveServer:
      "Um grupo de Relays deve incluir pelo menos um Relay.",
    relayDrift: {
        bannerDifferentRelayTitle: 'Seu serviÃ§o em segundo plano estÃ¡ conectado a outro Relay',
        bannerNeedsAuthTitle: 'Seu serviÃ§o em segundo plano precisa entrar neste Relay',
        bannerNeedsAuthDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `O app estÃ¡ usando ${activeRelayUrl}, mas o serviÃ§o em segundo plano ainda precisa de aprovaÃ§Ã£o ou login.`,
        bannerAccountMismatchTitle: 'Seu serviÃ§o em segundo plano estÃ¡ conectado com outra conta',
        bannerAccountMismatchDescription: ({ relay, account, appAccount }: { relay: string; account: string; appAccount: string }) => `Este computador estÃ¡ conectado a ${relay} como ${account}, nÃ£o como ${appAccount}.`,
        bannerNotConfiguredTitle: 'Seu serviÃ§o em segundo plano ainda nÃ£o estÃ¡ conectado a este Relay',
        bannerNotConfiguredDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `O app estÃ¡ usando ${activeRelayUrl}, mas este computador ainda nÃ£o terminou de conectar o serviÃ§o em segundo plano.`,
        bannerNotInstalledTitle: 'Seu serviÃ§o em segundo plano nÃ£o estÃ¡ instalado para este Relay',
        bannerNotInstalledDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `O app estÃ¡ usando ${activeRelayUrl}, mas este computador ainda precisa instalar o serviÃ§o em segundo plano para isso.`,
        bannerNotRunningTitle: 'Seu serviÃ§o em segundo plano estÃ¡ instalado, mas nÃ£o estÃ¡ em execuÃ§Ã£o',
        bannerNotRunningDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `O app estÃ¡ usando ${activeRelayUrl}, mas o serviÃ§o em segundo plano estÃ¡ parado e precisa ser iniciado novamente.`,
        repairAction: 'Conectar o serviÃ§o em segundo plano a este Relay',
        connectHereAction: 'Conectar este computador aqui',
        connectedElsewhere: ({ relay }: { relay: string }) => `Este computador estÃ¡ conectado a ${relay}.`,
        connectedElsewhereAs: ({ relay, account }: { relay: string; account: string }) => `Este computador estÃ¡ conectado a ${relay} como ${account}.`,
        serviceConnectedElsewhere: ({ relay }: { relay: string }) => `O serviÃ§o em segundo plano estÃ¡ conectado a ${relay}.`,
        progressTitle: 'Conectando o serviÃ§o em segundo plano a este Relay',
        progressStepPrepare: 'Preparar o serviÃ§o em segundo plano',
        progressStepAuthenticate: 'Concluir o login e a aprovaÃ§Ã£o',
        statusUnknown: 'Desconhecido',
    },
    retention: {
      title: "Politica de retencao",
      summary: "Resumo",
      keepForever: "Sem exclusao automatica",
      automaticDeletionEnabled: "A exclusÃ£o automÃ¡tica estÃ¡ ativada",
      detailsUnavailable: "A exclusÃ£o automÃ¡tica estÃ¡ ativada, mas este cliente nÃ£o pode mostrar todas as polÃ­ticas ativas",
      singlePolicySummary: ({ domain, policy }: { domain: string; policy: string }) => `${domain}: ${policy}`,
      relayCleanupSummary: ({ policies }: { policies: string }) => `Este relay limpa ${policies}.`,
      relayCleanupAfterDays: ({ domain, count }: { domain: string; count: number }) => `${domain} apÃ³s ${count} ${plural({ count, singular: 'dia', plural: 'dias' })}`,
      relayCleanupInactiveSessionsAfterDays: ({ count }: { count: number }) => `sessÃµes inativas apÃ³s ${count} ${plural({ count, singular: 'dia', plural: 'dias' })}`,
      deleteInactiveSessionsDays: ({ count }: { count: number }) => `Exclui sessoes inativas apos ${count} ${plural({ count, singular: 'dia', plural: 'dias' })}.`,
      deleteOlderThanDays: ({ count }: { count: number }) => `Exclui dados apos ${count} ${plural({ count, singular: 'dia', plural: 'dias' })}.`,
      sessionNotice: ({ count }: { count: number }) => `Este servidor exclui sessoes inativas apos ${count} ${plural({ count, singular: 'dia', plural: 'dias' })} de inatividade.`,
      sessions: "Sessoes",
      sessionMessages: "TranscriÃ§Ãµes de sessÃ£o",
      sidechainMessages: "TranscriÃ§Ãµes de subagentes",
      accountChanges: "Alteracoes da conta",
      voiceSessionLeases: "Concessoes de sessao de voz",
      feedItems: "Itens do feed",
      sessionShareAccessLogs: "Logs de acesso a compartilhamentos de sessao",
      publicShareAccessLogs: "Logs de acesso a compartilhamentos publicos",
      terminalAuthRequests: "Solicitacoes de autenticacao do terminal",
      accountAuthRequests: "Solicitacoes de autenticacao da conta",
      authPairingSessions: "Sessoes de pareamento de autenticacao",
      repeatKeys: "Chaves de repeticao",
      globalLocks: "Bloqueios globais",
      automationRuns: "Execucoes de automacao",
      automationRunEvents: "Eventos de execucao de automacao",
    },
    multiServerView: {
      title: "VisualizaÃ§Ã£o simultÃ¢nea de vÃ¡rios Relays",
      footer:
        "Escolha se deseja combinar vÃ¡rios Relays em uma Ãºnica lista de sessÃµes.",
      enableTitle: "Ativar visualizaÃ§Ã£o simultÃ¢nea",
      enableSubtitle: "Mostrar juntas as sessÃµes dos Relays selecionados",
      presentationTitle: "Modo de apresentaÃ§Ã£o",
      presentation: {
        flatWithBadges: "Lista plana com badges de Relay",
        groupedByServer: "Agrupado por Relay",
      },
    },
  },

  sessionTags: {
    searchOrAddPlaceholder: "Pesquisar ou adicionar etiquetas",
    editTagsLabel: "Editar etiquetas",
    noTagsFound: "Nenhuma tag encontrada",
    newTagItem: "Nova tagâ¦",
    newTagTitle: "Nova tag",
    newTagMessage: "Digite um nome para a nova tag.",
    newTagConfirm: "Adicionar",
  },

  sessionDrafts: {
    sectionTitle: 'Rascunhos', badge: 'Rascunho', untitled: 'Rascunho sem tÃ­tulo', continueEditing: 'Continuar a editar', startAnother: 'ComeÃ§ar outro', startedOpen: "SessÃ£o iniciada Â· Abrir",
    status: { offline: 'Sem ligaÃ§Ã£o', syncing: 'A sincronizar', conflict: 'Conflito', machineUnavailable: 'MÃ¡quina indisponÃ­vel', attachmentNeedsAttention: 'O anexo requer atenÃ§Ã£o', starting: 'A iniciar', startFailed: 'NÃ£o foi possÃ­vel iniciar' },
    error: { title: 'Erro do rascunho', storageDescription: 'NÃ£o foi possÃ­vel guardar este rascunho neste dispositivo. Copie o texto para um local seguro antes de sair; a gravaÃ§Ã£o serÃ¡ tentada novamente na prÃ³xima ediÃ§Ã£o.', encryptionDescription: "Este dispositivo nÃ£o conseguiu sincronizar o rascunho.", showDetailsHint: 'Mostra porque Ã© que este rascunho tem um erro' },
    new: { action: 'Novo rascunho' }, delete: { action: 'Eliminar rascunho', confirmTitle: 'Eliminar rascunho?', confirmDescription: 'Este rascunho serÃ¡ removido dos teus dispositivos.' },
    conflict: { title: 'Conflito de rascunho', description: 'Este campo mudou noutro dispositivo.', mine: 'Neste dispositivo', synced: 'Sincronizado', useSynced: 'Usar sincronizado', keepDevice: 'Manter do dispositivo', copyMine: 'Copiar o meu', copied: 'Copiado', copyFailed: 'NÃ£o foi possÃ­vel copiar', field: { text: 'Texto', mentions: 'MenÃ§Ãµes', attachments: 'Anexos', recipient: 'DestinatÃ¡rio', agentContinuation: 'ContinuaÃ§Ã£o do agente', executionRunDelivery: 'Entrega da execuÃ§Ã£o' } },
  },
  sessionsList: {
    serverHeader: ({ server }: { server: string }) => `Servidor: ${server}`,
    storagePersistedTab: "Happier",
    storageDirectTab: "Diretas",
    renameWorkspace: 'Renomear Ã¡rea de trabalho',
    renameWorkspacePromptTitle: 'Renomear Ã¡rea de trabalho',
    renameWorkspacePromptPlaceholder: 'Digite um nome...',
    resetWorkspaceName: 'Redefinir nome',
    viewOptions: 'OpÃ§Ãµes de visualizaÃ§Ã£o',
    searchSessions: 'Buscar sessÃµes',
    searchSessionsPlaceholder: 'Buscar sessÃµes...',
    filterByTags: 'Filtrar por tags',
    folders: 'Pastas',
    addFolder: 'Adicionar pasta',
    addFolderPromptTitle: 'Adicionar pasta',
    addSubfolder: 'Adicionar subpasta',
    addSubfolderPromptTitle: 'Adicionar subpasta',
    folderNamePlaceholder: 'Nome da pasta',
    renameFolder: 'Renomear pasta',
    renameFolderPromptTitle: 'Renomear pasta',
    moveFolder: 'Mover pasta',
    deleteFolder: 'Excluir pasta',
    deleteFolderPromptTitle: 'Excluir pasta',
    deleteFolderPromptDescription: 'As sessÃµes nesta pasta permanecerÃ£o no workspace.',
    newSessionInFolder: 'Nova sessÃ£o na pasta',
    clearFolderFocus: 'Limpar foco da pasta',
    folderVisibility: 'Visibilidade de pastas',
    folderViewTree: 'VisualizaÃ§Ã£o de pastas',
    folderViewOff: 'Ocultar pastas',
    folderSortMode: 'Ordem das pastas',
    folderSortFoldersFirst: 'Pastas primeiro',
    folderSortFoldersFirstDescription: 'Mostre pastas antes das sessÃµes em cada grupo.',
    folderSortMixed: 'Misturadas com sessÃµes',
    folderSortMixedDescription: 'Mantenha pastas e sessÃµes na ordem personalizada.',
    folderSortMixedDisabledInDateMode: 'A ordem mista de pastas estÃ¡ disponÃ­vel na ordem personalizada.',
    filters: 'Filtros',
    moveToFolder: 'Mover para pasta',
    moveToWorkspaceRoot: 'Raiz da Ã¡rea de trabalho',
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
        dragA11yBlockedDateOrderingMode: 'A ordem das sessÃµes Ã© controlada pela ordenaÃ§Ã£o de data atual.',
        selectionSelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionA11ySelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionCheckboxA11yLabel: 'Selecionar sessÃ£o',
        selectionSelectAction: 'Selecionar',
        selectionSelectAllVisible: 'Selecionar tudo',
        selectionSelectAllVisibleA11yLabel: 'Selecionar todas as sessÃµes visÃ­veis',
        selectionAddTags: 'Adicionar tags',
        selectionRemoveTags: 'Remover tags',
        selectionSetTags: 'Definir tags',
        selectionKeepInAttention: 'Manter em Precisa de atenÃ§Ã£o',
        selectionRemoveFromAttention: 'Remover de Precisa de atenÃ§Ã£o',
        selectionAddTagsPromptTitle: 'Adicionar tags',
        selectionRemoveTagsPromptTitle: 'Remover tags',
        selectionSetTagsPromptTitle: 'Definir tags',
        selectionTagsPromptMessage: 'Separe as tags com vÃ­rgulas.',
        selectionTagsPlaceholder: 'tag-um, tag-dois',
        selectionCancelA11yLabel: 'Cancelar seleÃ§Ã£o de sessÃµes',
        selectionProgress: ({ completed, total }: { completed: number; total: number }) => `${completed} of ${total} complete`,
        selectionCancelRunningA11yLabel: 'Cancelar aÃ§Ã£o nas sessÃµes selecionadas',
        selectionResult: ({ succeeded, failed, skipped }: { succeeded: number; failed: number; skipped: number }) => `${succeeded} succeeded, ${failed} failed, ${skipped} skipped`,
        selectionDismissResultA11yLabel: 'Dispensar resultado da aÃ§Ã£o nas sessÃµes selecionadas',
        selectionConfirm: ({ action, count }: { action: string; count: number }) => `${action} ${count} selected ${count === 1 ? 'session' : 'sessions'}?`,
        selectionConfirmA11yLabel: ({ action }: { action: string }) => `Confirm ${action}`,
        selectionMoveSheetSourceLabel: ({ count }: { count: number }) => `${count} selected ${count === 1 ? 'session' : 'sessions'}`,
        orderingMode: {
            title: 'Ordem das sessÃµes',
            description: 'Escolha a ordem manual ou uma ordenaÃ§Ã£o estÃ¡vel baseada em data.',
            custom: 'Custom order',
            created: 'Sort by created date',
            updated: 'Sort by last activity',
        },
    attentionSectionTitle: 'Precisa de atenÃ§Ã£o',
    reminders: {
      due: 'Lembrete pendente',
      title: 'Lembrar-me', inOneHour: 'Daqui a 1 hora', inThreeHours: 'Daqui a 3 horas',
      tomorrowMorning: 'AmanhÃ£ de manhÃ£', nextWeek: 'Na prÃ³xima semana', custom: 'Escolher data e horaâ¦',
      customTitle: 'Escolher data e hora', customMessage: 'Introduz uma data e hora locais',
      customPlaceholder: '2026-09-08 09:00', futureTimeRequired: 'Escolhe uma hora futura.',
      dateLabel: 'Data', timeLabel: 'Hora', addToPresets: 'Adicionar Ã s predefiniÃ§Ãµes',
      datePlaceholder: 'AAAA-MM-DD', hourLabel: 'h', minuteLabel: 'min',
      setReminder: 'Definir lembrete',
      remove: 'Remover lembrete',
      presetPreviewUnavailable: 'Escolhe uma hora futura vÃ¡lida para prÃ©-visualizar.',
      managePresets: 'Gerir predefiniÃ§Ãµes', managePresetsMessage: 'Muda o nome, a ordem ou remove lembretes guardados.',
      presetName: 'Nome da predefiniÃ§Ã£o', movePresetUp: 'Mover para cima', movePresetDown: 'Mover para baixo',
      noPresets: 'Sem predefiniÃ§Ãµes guardadas', noPresetsMessage: 'Guarda uma ao escolheres um lembrete personalizado.',
    },
    appearance: {
      setColor: 'Definir cor',
      customColor: 'Cor personalizadaâ¦',
      customColorTitle: 'Cor personalizada',
      customColorMessage: 'Escolha um tom ou introduza um valor hexadecimal.',
      invalidColor: 'Use um valor hexadecimal como #3A7BD5.',
      removeColor: 'Remover cor',
      inheritedFromProject: 'Do projeto',
      customColorLabel: ({ hex }: { hex: string }) => `Cor personalizada ${hex}`,
      colors: { blue: 'Azul', green: 'Verde', orange: 'Laranja', yellow: 'Amarelo', red: 'Vermelho', indigo: 'Ãndigo', purple: 'Roxo' },
    },
    workingSectionTitle: 'Trabalhando',
    hideInactiveSessions: 'Ocultar sessÃµes inativas',
    showInactiveSessions: 'Mostrar sessÃµes inativas',
  },

  directSessions: {
    browseTitle: "Navegar pelas sessÃµes do provedor",
    browseOpenExisting: "Navegar pelas sessÃµes do provedor",
    browseActionSubtitle: "Escolha uma mÃ¡quina, um provedor e uma sessÃ£o para abri-la aqui.",
    browseFiltersTitle: "Selecionar origem",
    browseMachines: "MÃ¡quinas",
    browseProviders: "Provedores",
    browseSources: "Fontes",
    browseSourceCodexUserHome: "Meu diretÃ³rio Codex",
    browseSourceCodexConnectedServices: ({ service }: { service: string }) => `${service} connected services`,
    browseSourceClaudeDefault: "ConfiguraÃ§Ã£o padrÃ£o do Claude",
    browseSourceOpenCodeDefault: "Servidor padrÃ£o do OpenCode",
    browseSourceAcpAgentSessions: 'SessÃµes do agente',
    browseSourcePiDefault: "DiretÃ³rio padrÃ£o do agente Pi",
    browseCandidates: "SessÃµes disponÃ­veis",
    browseNoMachines: "Ainda nÃ£o hÃ¡ mÃ¡quinas disponÃ­veis para sessÃµes diretas.",
    browseNoCandidates: "Nenhuma sessÃ£o do provedor foi encontrada para esta mÃ¡quina e este provedor.",
    browseActivityRunning: "Em execuÃ§Ã£o",
        browseActivityRunningNow: "Em execuÃ§Ã£o",
    browseActivityRecent: "Recente",
    browseActivityIdle: "Inativa",
    browseActivityUnknown: "Desconhecida",
        browseSearchPlaceholder: "Pesquisar sessÃµesâ¦",
        browseNoSearchResults: "Nenhuma sessÃ£o corresponde ainda a esta pesquisa.",
    browseLoadMore: "Carregar mais sessÃµes",
    browseFailedToLoad: "Falha ao carregar sessÃµes do provedor.",
    browseLinkFailed: "Falha ao vincular a sessÃ£o do provedor selecionada.",
    deleteCandidateActionsAccessibilityLabel: ({ title }: { title: string }) => `Mais aÃ§Ãµes para ${title}`,
    deleteCandidateConfirmTitle: "Excluir sessÃ£o do provedor?",
    deleteCandidateConfirmMessage: ({ title, provider }: { title: string; provider: string }) => `Excluir â${title}â de ${provider}? Esta aÃ§Ã£o nÃ£o pode ser desfeita.`,
    deleteCandidateFailed: "NÃ£o foi possÃ­vel excluir a sessÃ£o do provedor.",
  },

    workspacePresentation: {
        checkoutKinds: {
            primary: 'Checkout principal',
            git_worktree: 'worktree Git',
        },
    },
    sourceControlWorkspace: {
        createTitle: 'Criar workspace vinculado',
        createSubtitle: 'Adicione este checkout a um espaco de trabalho vinculado e abra suas configuracoes.',
        otherCheckoutsTitle: 'Outros checkouts',
        unlinkedWorktreesTitle: 'Worktrees desvinculados',
        createSessionInWorktreeTitle: 'Criar sessÃ£o aqui',
        adoptWorktreeTitle: 'Adicionar worktree ao workspace',
    },

	  sessionInfo: {
	    // Used by Session Info screen (app/(app)/session/[id]/info.tsx)
	    title: "InformaÃ§Ãµes da sessÃ£o",
	    killSession: "Encerrar sessÃ£o",
    killSessionConfirm: "Tem certeza de que deseja encerrar esta sessÃ£o?",
    stopSession: "Parar sessÃ£o",
    stopSessionConfirm: "Tem certeza de que deseja parar esta sessÃ£o?",
    stopSessionControlUnavailable: "O Happier nÃ£o conseguiu acessar os controles da sessÃ£o. Verifique se a mÃ¡quina da sessÃ£o e o daemon estÃ£o online e tente novamente.",
    archiveSession: "Arquivar sessÃ£o",
    archiveSessionConfirm: "Tem certeza de que deseja arquivar esta sessÃ£o?",
    workspaceTitle: "EspaÃ§o de trabalho",
    workspaceLabel: "EspaÃ§o de trabalho",
    linkWorkspaceTitle: "Vincular este workspace",
    linkWorkspaceSubtitle: "Crie um workspace vinculado a partir deste caminho de sessÃ£o e abra as respetivas definiÃ§Ãµes.",
    openWorkspaceTitle: "Abrir workspace",
    openWorkspaceSubtitle: "Abra os detalhes e as definiÃ§Ãµes do workspace vinculado.",
    createWorktreeTitle: "Criar worktree",
    createWorktreeSubtitle: "Inicie uma nova sessÃ£o que irÃ¡ criar um Git worktree neste workspace vinculado.",
    locationLabel: "Local",
    checkoutLabel: "Check-out",
    happySessionIdCopied:
      "ID da sessÃ£o Happier copiado para a Ã¡rea de transferÃªncia",
    failedToCopySessionId: "Falha ao copiar ID da sessÃ£o Happier",
    happySessionId: "ID da sessÃ£o Happier",
    claudeCodeSessionId: "ID da sessÃ£o Claude Code",
    claudeCodeSessionIdCopied:
      "ID da sessÃ£o Claude Code copiado para a Ã¡rea de transferÃªncia",
    aiProfile: "Perfil de IA",
    aiProvider: "Provedor de IA",
    failedToCopyClaudeCodeSessionId: "Falha ao copiar ID da sessÃ£o Claude Code",
    codexSessionId: "ID da sessÃ£o Codex",
    codexSessionIdCopied:
      "ID da sessÃ£o Codex copiado para a Ã¡rea de transferÃªncia",
    failedToCopyCodexSessionId: "Falha ao copiar ID da sessÃ£o Codex",
    opencodeSessionId: "ID da sessÃ£o OpenCode",
    opencodeSessionIdCopied:
      "ID da sessÃ£o OpenCode copiado para a Ã¡rea de transferÃªncia",
    auggieSessionId: "ID da sessÃ£o Auggie",
    auggieSessionIdCopied:
      "ID da sessÃ£o Auggie copiado para a Ã¡rea de transferÃªncia",
    geminiSessionId: "ID da sessÃ£o Gemini",
    geminiSessionIdCopied:
      "ID da sessÃ£o Gemini copiado para a Ã¡rea de transferÃªncia",
    qwenSessionId: "ID da sessÃ£o Qwen Code",
    qwenSessionIdCopied:
      "ID da sessÃ£o Qwen Code copiado para a Ã¡rea de transferÃªncia",
    kimiSessionId: "ID da sessÃ£o Kimi",
    kimiSessionIdCopied:
      "ID da sessÃ£o Kimi copiado para a Ã¡rea de transferÃªncia",
    kiloSessionId: "ID da sessÃ£o Kilo",
    kiloSessionIdCopied:
      "ID da sessÃ£o Kilo copiado para a Ã¡rea de transferÃªncia",
    kiroSessionId: "ID da sessÃ£o Kiro",
    kiroSessionIdCopied:
      "ID da sessÃ£o Kiro copiado para a Ã¡rea de transferÃªncia",
    devinSessionId: "ID da sessÃ£o Devin",
    devinSessionIdCopied: "ID da sessÃ£o Devin copiado para a Ã¡rea de transferÃªncia",
    agySessionId: "ID da sessÃ£o Agy",
    agySessionIdCopied: "ID da sessÃ£o Agy copiado para a Ã¡rea de transferÃªncia",
    fxSessionId: "ID da sessÃ£o FX",
    fxSessionIdCopied: "ID da sessÃ£o FX copiado para a Ã¡rea de transferÃªncia",
    droidSessionId: "ID da sessÃ£o Factory Droid",
    codebuddySessionId: "ID da sessÃ£o CodeBuddy",
    droidSessionIdCopied: "ID da sessÃ£o Factory Droid copiado para a Ã¡rea de transferÃªncia",
    codebuddySessionIdCopied: "ID da sessÃ£o CodeBuddy copiado para a Ã¡rea de transferÃªncia",
    customAcpSessionId: "ID da sessÃ£o ACP personalizada",
    grokSessionId: "ID da sessÃ£o Grok",
    grokSessionIdCopied: "ID da sessÃ£o Grok copiado para a Ã¡rea de transferÃªncia",
    customAcpSessionIdCopied:
      "ID da sessÃ£o ACP personalizada copiado para a Ã¡rea de transferÃªncia",
    piSessionId: "ID da sessÃ£o Pi",
    piSessionIdCopied: "ID da sessÃ£o Pi copiado para a Ã¡rea de transferÃªncia",
    copilotSessionId: "ID da sessÃ£o do Copilot",
    copilotSessionIdCopied:
      "ID da sessÃ£o do Copilot copiado para a Ã¡rea de transferÃªncia",
    cursorSessionId: "ID da sessÃ£o do Cursor",
    cursorSessionIdCopied:
      "ID da sessÃ£o do Cursor copiado para a Ã¡rea de transferÃªncia",
    metadataCopied: "Metadados copiados para a Ã¡rea de transferÃªncia",
    failedToCopyMetadata: "Falha ao copiar metadados",
    failedToKillSession: "Falha ao encerrar sessÃ£o",
    failedToStopSession: "Falha ao parar sessÃ£o",
    failedToArchiveSession: "Falha ao arquivar sessÃ£o",
    connectionStatus: "Status da conexÃ£o",
    created: "Criado",
    lastUpdated: "Ãltima atualizaÃ§Ã£o",
    sequence: "SequÃªncia",
    quickActions: "AÃ§Ãµes rÃ¡pidas",
    markSessionRead: "Marcar como lida",
    markSessionReadSubtitle: "Limpar a atenÃ§Ã£o nÃ£o lida desta sessÃ£o",
    markSessionUnread: "Marcar como nÃ£o lida",
    markSessionUnreadSubtitle: "Manter esta sessÃ£o na lista de nÃ£o lidas",
    keepInAttention: "Manter em Precisa de atenÃ§Ã£o",
    keepInAttentionSubtitle: "MantÃ©m aqui mesmo depois de vocÃª ler",
    removeFromAttention: "Remover de Precisa de atenÃ§Ã£o",
    removeFromAttentionSubtitle: "Deixa voltar para baixo na lista quando lida",
    executionRunsSubtitle: "Ver execuÃ§Ãµes desta sessÃ£o",
    automationsTitle: "AutomaÃ§Ãµes",
    automationsSubtitle: "Gerencie mensagens agendadas para esta sessÃ£o",
    viewSessionLogTitle: "Ver log da sessÃ£o",
    viewSessionLogSubtitle: "Abrir a cauda do log ao vivo para esta sessÃ£o",
    pinSession: "Fixar sessÃ£o",
        unpinSession: "Desafixar sessÃ£o",
        pinLimitExceeded: ({ count }: { count: number }) => `Pode fixar atÃ© ${count.toLocaleString()} sessÃµes. Desafixe outra sessÃ£o e tente novamente.`,
    copyResumeCommand: "Copiar comando de retomada",
    resumeCommand: ({ sessionId }: { sessionId: string }) =>
      `happier resume ${sessionId}`,
    viewMachine: "Ver mÃ¡quina",
    viewMachineSubtitle: "Ver detalhes da mÃ¡quina e sessÃµes",
    killSessionSubtitle: "Encerrar imediatamente a sessÃ£o",
    stopSessionSubtitle: "Parar o processo da sessÃ£o",
    archiveSessionSubtitle: "Mover esta sessÃ£o para Arquivadas",
    archivedSessions: "SessÃµes arquivadas",
    inactiveAndArchivedSessions: "SessÃµes inativas e arquivadas",
    unarchiveSession: "Desarquivar sessÃ£o",
    unarchiveSessionConfirm: "Tem certeza de que deseja desarquivar esta sessÃ£o?",
    unarchiveSessionSubtitle: "Mover esta sessÃ£o de volta para Inativas",
    failedToUnarchiveSession: "Falha ao desarquivar sessÃ£o",
    metadata: "Metadados",
    host: "Host (servidor)",
    path: "Caminho",
    operatingSystem: "Sistema operacional",
    processId: "ID do processo",
    happyHome: "DiretÃ³rio Happier",
    attachFromTerminal: "Anexar pelo terminal",
    tmuxTarget: "Alvo do tmux",
    tmuxFallback: "Fallback do tmux",
    copyMetadata: "Copiar metadados",
    copyDebugInformation: "Copiar informaÃ§Ãµes",
    sessionInformation: "InformaÃ§Ãµes da sessÃ£o",
    happierSessionId: "ID da sessÃ£o Happier",
    providerSessionId: ({ provider }: { provider: string }) => `ID da sessÃ£o ${provider}`,
    debugInformationCopyLabel: "InformaÃ§Ãµes",
    providerSessionLogs: ({ provider }: { provider: string }) => `Logs da sessÃ£o ${provider}`,
    agentState: "Estado do agente",
    rawJsonDevMode: "JSON bruto (modo dev)",
    sessionStatus: "Status da sessÃ£o",
    fullSessionObject: "Objeto completo da sessÃ£o",
    controlledByUser: "Controlado pelo usuÃ¡rio",
    pendingRequests: "SolicitaÃ§Ãµes pendentes",
    activity: "Atividade",
    thinking: "Pensando",
    thinkingSince: "Pensando desde",
    thinkingLevel: "NÃ­vel de pensamento",
    peerReportFrom: ({ name }: { name: string }) => `RelatÃ³rio de ${name}`,
    peerMessageFrom: ({ name }: { name: string }) => `Mensagem de ${name}`,
    peerUnnamedSender: "outro agente",
    cliVersion: "VersÃ£o do CLI",
    cliVersionOutdated: "AtualizaÃ§Ã£o do CLI necessÃ¡ria",
    cliVersionOutdatedMessage: ({
      currentVersion,
      requiredVersion,
    }: {
      currentVersion: string;
      requiredVersion: string;
    }) =>
      `VersÃ£o ${currentVersion} instalada. Atualize para ${requiredVersion} ou posterior`,
    updateCliInstructions:
      "Por favor execute happier self update",
    deleteSession: "Excluir sessÃ£o",
    deleteSessionSubtitle: "Remover permanentemente esta sessÃ£o",
    deleteSessionConfirm: "Excluir sessÃ£o permanentemente?",
    deleteSessionWarning:
      "Esta aÃ§Ã£o nÃ£o pode ser desfeita. Todas as mensagens e dados associados a esta sessÃ£o serÃ£o excluÃ­dos permanentemente.",
    stopAndDeleteSession: "Parar e excluir",
    stopAndDeleteSessionWarning: "Isso interromperÃ¡ a sessÃ£o e excluirÃ¡ permanentemente todas as suas mensagens e dados. Esta aÃ§Ã£o nÃ£o pode ser desfeita.",
    failedToDeleteSession: "Falha ao excluir sessÃ£o",
    sessionDeleted: "SessÃ£o excluÃ­da com sucesso",
    manageSharing: "Gerenciar compartilhamento",
    manageSharingSubtitle:
      "Compartilhe esta sessÃ£o com amigos ou crie um link pÃºblico",
    renameSession: "Renomear SessÃ£o",
    renameSessionSubtitle: "Alterar o nome de exibiÃ§Ã£o desta sessÃ£o",
    renameSessionPlaceholder: "Digite o nome da sessÃ£o...",
    forkSession: "Derivar sessÃ£o",
    forkSessionSubtitle: "Criar uma nova sessÃ£o a partir do contexto mais recente",
    newSessionSameSetup: "Nova sessÃ£o com a mesma configuraÃ§Ã£o",
    newSessionSameSetupSubtitle: "Reutiliza a mÃ¡quina, pasta, motor, modelo e opÃ§Ãµes desta sessÃ£o.",
    failedToRenameSession: "Falha ao renomear sessÃ£o",
    failedToMarkSessionRead: "Falha ao marcar sessÃ£o como lida",
    failedToMarkSessionUnread: "Falha ao marcar sessÃ£o como nÃ£o lida",
    sessionRenamed: "SessÃ£o renomeada com sucesso",
  },

  components: {
    emptyMainScreen: {
      // Used by SessionGettingStartedGuidance component
      readyToCode: "Pronto para programar?",
      installCli: "Instale o Happier CLI",
      runIt: "Execute",
      scanQrCode: "Escaneie o cÃ³digo QR",
      openCamera: "Abrir cÃ¢mera",
      runCommand: "$ happier",
    },
    emptyMessages: {
      noMessagesYet: "Nenhuma mensagem ainda",
      created: ({ time }: { time: string }) => `Criado ${time}`,
    },
    emptySessionsTablet: {
      noActiveSessions: "Nenhuma sessÃ£o ativa",
      startNewSessionDescription:
        "Inicie uma nova sessÃ£o em qualquer uma das suas mÃ¡quinas conectadas.",
      startNewSessionButton: "Iniciar nova sessÃ£o",
      openTerminalToStart:
        "Abra um novo terminal no computador para iniciar uma sessÃ£o.",
    },
  },

  zen: {
    title: "Zen",
    add: {
      placeholder: "O que precisa ser feito?",
    },
    home: {
      noTasksYet: "Ainda nÃ£o hÃ¡ tarefas. Toque em + para adicionar.",
    },
    view: {
      workOnTask: "Trabalhar na tarefa",
      clarify: "Esclarecer",
      delete: "Excluir",
      linkedSessions: "SessÃµes vinculadas",
      tapTaskTextToEdit: "Toque no texto da tarefa para editar",
    },
  },

  agentInput: {
      keepKeyboard: { label: "Manter o teclado aberto ao enviar" },
      historyPosition: ({ index, total }: { index: number; total: number }) => `${index} de ${total}`,
      sendOptions: {
          title: "OpÃ§Ãµes de envio",
          sendAndStartAnother: "Enviar e comeÃ§ar outra",
          sendAndOpen: "Enviar e abrir sessÃ£o",
          queue: "Enfileirar",
          hint: "Mantenha pressionado para escolher como enviar",
      },
      chipPicker: {
          selectedOptionAccessibilityLabel: ({ option }: { option: string }) => `${option}. Selecionado.`,
      },
    suggestionGroups: {
      files: 'Arquivos',
      plugins: 'Plugins',
      sessions: 'SessÃµes',
      skills: 'Habilidades',
      commands: 'Comandos',
    },
    nonSteerableSend: {
      title: 'O agente estÃ¡ ocupado',
      modeChangeMessage: 'A mudanÃ§a do modo de permissÃµes nÃ£o pode ser aplicada ao turno em andamento.',
      providerConfigMessage: 'A mudanÃ§a desta definiÃ§Ã£o do provedor nÃ£o pode ser aplicada ao turno em andamento.',
      specialCommandMessage: 'Este comando nÃ£o pode ser executado durante o turno ativo.',
      interruptAndSend: 'Interromper e enviar agora',
      applySettingAndSteer: 'Aplicar a definiÃ§Ã£o e direcionar agora',
      applyNamedSettingAndSteer: ({ setting, value }: { setting: string; value: string }) => `Aplicar ${setting} â ${value} e direcionar agora`,
      steerWithoutApplying: 'Direcionar agora sem aplicar (aplica-se na prÃ³xima mensagem)',
      queueForAfterTurn: 'Colocar na fila para depois do turno',
    },
    dropToAttach: "Solte para anexar arquivos",
    providerUsage: {
      title: "Uso do provedor",
      titleForProvider: ({ provider }: { provider: string }) => `Uso de ${provider}`,
      activeAccount: ({ account }: { account: string }) => `Conta: ${account}`,
      accessibilityLabel: ({ value }: { value: string }) =>
        `Uso do provedor: ${value}`,
      remaining: ({ percent }: { percent: string }) => `${percent} restante`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `${percent} restante Â· redefine em ${reset}`,
      usedCount: ({ used, limit }: { used: string; limit: string }) =>
        `${used}/${limit} usado`,
      duration: {
        now: "agora",
        outdated: "desatualizado",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}d ${hours}h`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}h ${minutes}m`,
        hours: ({ hours }: { hours: number }) => `${hours}h`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}m`,
      },
    },
    usageOverflow: {
      accessibilityLabel: "Mostrar detalhes de uso ocultos",
    },
    envVars: {
      title: "Vars env",
      titleWithCount: ({ count }: { count: number }) => `Vars env (${count})`,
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
      title: "MODO DE PERMISSÃO",
      effectiveLabel: ({ label }: { label: string }) => `Efetivo: ${label}`,
      nativeModeOverrides: ({ mode }: { mode: string }) => `O modo do agente ${mode} tem prioridade sobre esta permissÃ£o. Limpe a seleÃ§Ã£o de Modo para usar a permissÃ£o.`,
            usePermissionSetting: 'Usar a configuraÃ§Ã£o de permissÃµes',
      default: "PadrÃ£o",
      readOnly: "Somente leitura",
      acceptEdits: "Aceitar ediÃ§Ãµes",
      safeYolo: "Auto",
      yolo: "YOLO",
      plan: "Modo de planejamento",
      bypassPermissions: "Modo Yolo",
      badgeAccept: "Aceitar",
      badgePlan: "Plano",
      badgeReadOnly: "Somente leitura",
      badgeSafeYolo: "Auto",
      badgeYolo: "YOLO",
      badgeAcceptAllEdits: "Aceitar todas as ediÃ§Ãµes",
      badgeBypassAllPermissions: "Ignorar todas as permissÃµes",
      badgePlanMode: "Modo de planejamento",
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
      on: "IndexaÃ§Ã£o ativada",
      off: "IndexaÃ§Ã£o desativada",
    },
      model: {
        title: "MODELO",
        useCliSettings: "Usar configuraÃ§Ãµes do CLI",
        configureInCli: "Configurar modelos nas configuraÃ§Ãµes do CLI",
        running: ({ model }: { model: string }) => `Em execuÃ§Ã£o: ${model}`,
        lastUsed: ({ model }: { model: string }) => `Usado por Ãºltimo: ${model}`,
        lastReported: ({ model }: { model: string }) => `Ãltimo informado: ${model}`,
        applyTimingNextMessage: "Aplica-se a partir da prÃ³xima mensagem",
        applyTimingNewSession: "Aplica-se ao iniciar uma nova sessÃ£o",
        selectedForResume: "O modelo selecionado serÃ¡ usado quando esta sessÃ£o for retomada.",
        extendedContextToggleLabel: 'Contexto de 1M',
        extendedContextToggleDescription: 'Use a janela de contexto estendida de 1M de tokens para este modelo.',
        extendedContextLabel: ({ model }: { model: string }) => `${model} (1M)`,
        customDescription: "Use um id de modelo que nÃ£o estÃ¡ na lista.",
        customPromptBody: "Digite um id de modelo",
        customPlaceholder: "ex.: claude-3.5-sonnet",
      },
    codexPermissionMode: {
      title: "MODO DE PERMISSÃO",
      default: "ConfiguraÃ§Ãµes do CLI",
      plan: "Modo de planejamento",
      readOnly: "Modo somente leitura",
      safeYolo: "Auto",
      yolo: "YOLO",
      badgePlan: "Plano",
      badgeReadOnly: "Somente leitura",
      badgeSafeYolo: "Auto",
      badgeYolo: "YOLO",
    },
    codexModel: {
      title: "MODELO CODEX",
      gpt5CodexLow: "gpt-5-codex baixo",
      gpt5CodexMedium: "gpt-5-codex mÃ©dio",
      gpt5CodexHigh: "gpt-5-codex alto",
      gpt5Minimal: "GPT-5 MÃ­nimo",
      gpt5Low: "GPT-5 Baixo",
      gpt5Medium: "GPT-5 MÃ©dio",
      gpt5High: "GPT-5 Alto",
    },
    geminiPermissionMode: {
      title: "MODO DE PERMISSÃO GEMINI",
      default: "PadrÃ£o",
      readOnly: "Somente leitura",
      safeYolo: "YOLO seguro",
      yolo: "YOLO",
      badgeReadOnly: "Somente leitura",
      badgeSafeYolo: "YOLO seguro",
      badgeYolo: "YOLO",
    },
    geminiModel: {
      title: "MODELO GEMINI",
      gemini25Pro: {
        label: "Gemini 2.5 Pro",
        description: "Mais capaz",
      },
      gemini25Flash: {
        label: "Gemini 2.5 Flash",
        description: "RÃ¡pido e eficiente",
      },
      gemini25FlashLite: {
        label: "Gemini 2.5 Flash Lite",
        description: "Mais rÃ¡pido",
      },
    },
    context: {
      remaining: ({ percent }: { percent: number }) => `${percent}% restante`,
      badgeLabel: "Contexto",
      windowTitle: "Janela de contexto",
      usedDetail: ({
        percent,
        used,
        total,
      }: {
        percent: string;
        used: string;
        total: string;
      }) => `${percent} â¢ ${used}/${total} de contexto usado`,
      description: "Compacta automaticamente o contexto quando necessÃ¡rio.",
    },
    suggestion: {
      fileLabel: "ARQUIVO",
      folderLabel: "PASTA",
    },
    mode: {
      sectionTitle: "Modo",
      badge: ({ name }: { name: string }) => `Modo: ${name}`,
      badgePending: ({ name }: { name: string }) => `Modo: ${name} (pendente)`,
      refreshModesA11y: "Atualizar modos",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `Pendente: mudando de ${from} para ${to}`,
      currentMode: ({ name }: { name: string }) => `Atual: ${name}`,
      loadingModes: "Carregando modosâ¦",
      refreshingModes: "Atualizando modosâ¦",
      useDefaultModeHint: "Use o modo padrÃ£o para este agente.",
      startIn: ({ name }: { name: string }) => `Iniciar em: ${name}`,
      build: "Construir",
      buildDescription: "Comportamento padrÃ£o",
      plan: "Plano",
      planDescription: "Pensar primeiro",
    },
    acp: {
      modeSectionTitle: "Modo",
      refreshModesA11y: "Atualizar modos",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `Pendente: mudando de ${from} para ${to}`,
      currentMode: ({ name }: { name: string }) => `Atual: ${name}`,
      loadingModes: "Carregando modosâ¦",
      refreshingModes: "Atualizando modosâ¦",
      useDefaultModeHint: "Use o modo padrÃ£o para este agente.",
      startIn: ({ name }: { name: string }) => `Iniciar em: ${name}`,
      optionsSectionTitle: "OpÃ§Ãµes",
      currentValue: ({ value }: { value: string }) => `Atual: ${value}`,
      optionOverriddenBy: ({ name }: { name: string }) => `SubstituÃ­do por ${name}`,
      pendingValue: ({
        current,
        requested,
      }: {
        current: string;
        requested: string;
      }) => `Pendente: ${current} â ${requested}`,
    },
    actionMenu: {
      title: "AÃÃES",
      files: "Arquivos",
      stop: "Parar",
    },
    noMachinesAvailable: "Sem mÃ¡quinas",
  },

  machineLauncher: {
    showLess: "Mostrar menos",
    showAll: ({ count }: { count: number }) =>
      `Mostrar todos (${count} caminhos)`,
    enterCustomPath: "Inserir caminho personalizado",
    offlineUnableToSpawn: "NÃ£o Ã© possÃ­vel criar nova sessÃ£o, vocÃª estÃ¡ offline",
  },

  sidebar: {
    sessionsTitle: "Happier",
  },

  toolView: {
    open: "Abrir detalhes",
    expand: "Expandir/recolher",
    input: "Entrada",
    output: "SaÃ­da",
    payloadTruncated: "Payload grande truncado para preservar o desempenho.",
    showFullPayload: "Mostrar payload completo",
    showLessPayload: "Mostrar menos",
  },

  tools: {
    common: {
      more: ({ count }: { count: number }) => `+${count} mais`,
      elapsedSeconds: ({ seconds }: { seconds: string }) => `${seconds}s`,
      unknownToolTitle: "Ferramenta",
    },
    taskOutputView: {
      waitingForTask: "Aguardando a tarefa em segundo plano terminar.",
    },
    taskStopView: {
      stoppedCommandLabel: "Comando interrompido",
    },
    bashView: {
      backgroundNotice: "Enviado para segundo plano â esta etapa nÃ£o espera a conclusÃ£o.",
      commandDiffTitle: "Comando bruto",
      commandDiffHint:
        "A prÃ©-visualizaÃ§Ã£o do comando oculta um curto prefixo de limpeza de ambiente para manter a legibilidade. O comando bruto completo Ã© mostrado abaixo.",
    },
    webFetch: {
      httpStatus: ({ status }: { status: number }) => `HTTP ${status}`,
    },
    codeSearch: {
      aggregateMatchUnavailable: '1 correspondÃªncia; os detalhes nÃ£o foram fornecidos.',
      aggregateMatchesUnavailable: ({ count }: { count: number }) => `${count} correspondÃªncias; os detalhes nÃ£o foram fornecidos.`,
      aggregateFilesUnavailable: ({ count }: { count: number }) => `${count} arquivos; os detalhes nÃ£o foram fornecidos.`,
      detailsUnavailable: "A pesquisa terminou; os detalhes nÃ£o foram fornecidos.",
      truncated: "Os resultados podem estar truncados.",
    },
    fullView: {
      description: "DescriÃ§Ã£o",
      inputParams: "ParÃ¢metros de entrada",
      output: "SaÃ­da",
      error: "Erro",
      completed: "Ferramenta concluÃ­da com sucesso",
      noOutput: "Nenhuma saÃ­da foi produzida",
      running: "Ferramenta estÃ¡ executando...",
      debug: "DepuraÃ§Ã£o",
      show: "Mostrar",
      hide: "Ocultar",
      rawJsonDevMode: "JSON bruto (modo desenvolvedor)",
    },
    agentTeamView: {
      team: "Equipe",
      member: "Membro",
      type: "Tipo",
      content: "ConteÃºdo",
      status: "Estado",
      description: "DescriÃ§Ã£o",
    },
    subAgentRunView: {
      planTitle: "Plano",
      delegateTitle: "DelegaÃ§Ã£o",
      reviewDigestTitle: "Resumo da revisÃ£o",
    },
  workflowActivityView: {
      untitled: "Fluxo de trabalho",
      loading: "Carregandoâ¦",
      unavailable: "Detalhes indisponÃ­veis",
      noDetail: "Sem mais detalhes",
      statusActive: "Em execuÃ§Ã£o",
      statusComplete: "ConcluÃ­do",
      statusFailed: "Falhou",
      statusStopped: "Parado",
      statusInterrupted: "Interrompido",
      statusBlocked: "Bloqueado",
      statusCancelled: "Cancelado",
      statusUnknown: "Desconhecido",
      phaseUntitled: "Fase",
      phaseActivity: "Atividade",
      phaseComplete: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} concluÃ­dos`,
      phaseActive: ({ count }: { count: number }) => `${count} ativos`,
      phaseFailed: ({ count }: { count: number }) => `${count} com falha`,
      phaseBlocked: ({ count }: { count: number }) => `${count} bloqueados`,
      phasePending: ({ count }: { count: number }) => `${count} pendentes`,
      phaseSummary: ({ index, total, complete, agents }: { index: number; total: number; complete: number; agents: number }) => `Fase ${index} de ${total} Â· ${complete}/${agents} agentes`,
      agentFraction: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} agentes`,
      agentsCount: ({ count }: { count: number }) => `${count} agentes`,
      tokens: ({ tokens }: { tokens: string }) => `${tokens} tokens`,
      toolCalls: ({ count }: { count: number }) => `${count} ferramentas`,
      showMore: ({ count }: { count: number }) => `Mostrar ${count}`,
      detailShowMore: 'Mostrar mais',
      detailShowLess: 'Mostrar menos',
  },
    changeTitleView: {
      titleLabel: "TÃ­tulo",
    },
    enterPlanMode: {
      title: "Entrou no modo de planejamento",
      body:
        "Agora o agente vai fornecer um plano estruturado antes de tomar aÃ§Ã£o. Quando estiver pronto, vocÃª pode sair do modo de planejamento ou solicitar alteraÃ§Ãµes.",
    },
    structuredResult: {
      exit: "CÃ³digo de saÃ­da",
      stdout: "SaÃ­da padrÃ£o",
      stderr: "Erro padrÃ£o",
      diff: "DiferenÃ§as",
      result: "Resultado",
      items: "Itens",
      more: ({ count }: { count: number }) => `+${count} a mais`,
    },
    taskLikeSummary: {
      createTaskWithSubject: ({ subject }: { subject: string }) => `Criar subagente: ${subject}`,
      createTask: "Criar subagente",
      listTasks: "Listar subagentes",
      updateTaskWithIdStatus: ({ id, status }: { id: string; status: string }) => `Atualizar subagente ${id} â ${status}`,
      updateTaskWithId: ({ id }: { id: string }) => `Atualizar subagente ${id}`,
      updateTask: "Atualizar subagente",
    },
    taskView: {
      moreTools: ({ count }: { count: number }) => `+${count} ferramentas`,
    },
    workspaceIndexingPermission: {
      defaultTitle: "IndexaÃ§Ã£o do workspace",
      description:
        "A indexaÃ§Ã£o ajuda o agente a pesquisar sua base de cÃ³digo mais rÃ¡pido e fornecer respostas mais precisas. Isso pode escanear arquivos no seu workspace.",
      optionFallback: "OpÃ§Ã£o",
      chooseOptionHint: "Escolha uma opÃ§Ã£o abaixo para continuar.",
    },
    acpHistoryImport: {
      title: "Importar histÃ³rico da sessÃ£o?",
      defaultNote:
        "Este histÃ³rico da sessÃ£o difere do que jÃ¡ estÃ¡ no Happier. Importar pode criar duplicatas.",
      counts: {
        local: ({ count }: { count: number }) => `Local: ${count}`,
        remote: ({ count }: { count: number }) => `Remoto: ${count}`,
      },
      preview: {
        localTail: "Local (final)",
        remoteTail: "Remoto (final)",
        unknownRole: "desconhecido",
      },
      actions: {
        import: "Importar",
        skip: "Pular",
      },
    },
    multiEdit: {
      editNumber: ({ index, total }: { index: number; total: number }) =>
        `EdiÃ§Ã£o ${index} de ${total}`,
      replaceAll: "Substituir tudo",
      summaryEdits: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "ediÃ§Ã£o", plural: "ediÃ§Ãµes" })}`,
    },
    subAgentTitle: ({ label }: { label: string }) => `${label} Agente`,
    names: {
      task: "Tarefa",
      subAgent: "Subagente",
      terminal: "Console",
      searchFiles: "Buscar arquivos",
      search: "Buscar",
      searchContent: "Buscar conteÃºdo",
      listFiles: "Listar arquivos",
      planProposal: "Proposta de plano",
      readFile: "Ler arquivo",
      editFile: "Editar arquivo",
      writeFile: "Escrever arquivo",
      fetchUrl: "Buscar URL",
      readNotebook: "Ler notebook",
      editNotebook: "Editar notebook",
      todoList: "Lista de tarefas",
      webSearch: "Busca web",
      reasoning: "RaciocÃ­nio",
      applyChanges: "Atualizar arquivo",
      viewDiff: "DiferenÃ§as",
      turnDiff: "DiferenÃ§as do turno",
      question: "Pergunta",
      changeTitle: "Alterar tÃ­tulo",
      switchMode: "Alterar modo",
      taskOutput: "SaÃ­da da tarefa",
      taskStop: "Parar tarefa",
    },
    geminiExecute: {
      cwd: ({ cwd }: { cwd: string }) => `ð ${cwd}`,
    },
    desc: {
      terminalCmd: ({ cmd }: { cmd: string }) => `Terminal(cmd: ${cmd})`,
      searchPattern: ({ pattern }: { pattern: string }) =>
        `Buscar(padrÃ£o: ${pattern})`,
      searchPath: ({ basename }: { basename: string }) =>
        `Buscar(caminho: ${basename})`,
      fetchUrlHost: ({ host }: { host: string }) => `Buscar URL(url: ${host})`,
      editNotebookMode: ({ path, mode }: { path: string; mode: string }) =>
        `Editar notebook(arquivo: ${path}, modo: ${mode})`,
      todoListCount: ({ count }: { count: number }) =>
        `Lista de tarefas(quantidade: ${count})`,
      webSearchQuery: ({ query }: { query: string }) =>
        `Busca web(consulta: ${query})`,
      grepPattern: ({ pattern }: { pattern: string }) =>
        `grep(padrÃ£o: ${pattern})`,
      multiEditEdits: ({ path, count }: { path: string; count: number }) =>
        `${path} (${count} ediÃ§Ãµes)`,
      readingFile: ({ file }: { file: string }) => `Lendo ${file}`,
      writingFile: ({ file }: { file: string }) => `Escrevendo ${file}`,
      modifyingFile: ({ file }: { file: string }) => `Modificando ${file}`,
      modifyingFiles: ({ count }: { count: number }) =>
        `Modificando ${count} arquivos`,
      modifyingMultipleFiles: ({
        file,
        count,
      }: {
        file: string;
        count: number;
      }) => `${file} e ${count} mais`,
      showingDiff: "Mostrando alteraÃ§Ãµes",
      turnDiffRecap: "Resumo das alteraÃ§Ãµes deste turno",
    },
    askUserQuestion: {
        submit: "Enviar resposta",
        dismiss: 'Descartar pergunta',
        dismissed: 'Pergunta descartada',
        submissionFailures: {
            unconfirmed: "O Happier nÃ£o conseguiu confirmar sua resposta. Tente novamente ou abra o terminal do Claude para revisÃ¡-la.",
            update: "Atualize o Happier CLI e tente novamente.",
            reconnect: "Reconecte esta sessÃ£o e tente novamente.",
            retry: "NÃ£o foi possÃ­vel aceitar a resposta. Revise-a e tente novamente.",
        },
      claudeDialogNotice: {
        header: "DiÃ¡logo do Claude",
        question: "O Claude estÃ¡ mostrando um diÃ¡logo. Abra o terminal para revisÃ¡-lo e escolher como continuar.",
        openTerminal: "Abrir terminal",
        description: "Revise e responda ao diÃ¡logo no terminal do Claude.",
      },
      multipleQuestions: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "pergunta", plural: "perguntas" })}`,
      other: "Outro",
      otherDescription: "Digite sua prÃ³pria resposta",
      otherPlaceholder: "Digite sua resposta...",
    },
    exitPlanMode: {
    selectionLimit: ({ count }: { count: number }) => `Selecione atÃ© ${count} respostas. Desmarque uma para escolher outra.`,
      approve: "Aprovar plano",
      reject: "Rejeitar",
      requestChanges: "Solicitar alteraÃ§Ãµes",
      planMissing:
        "O texto do plano nÃ£o foi fornecido. Veja o plano na mensagem acima ou peÃ§a ao agente para incluÃ­-lo na solicitaÃ§Ã£o de aprovaÃ§Ã£o.",
      requestChangesPlaceholder:
        "Diga ao Claude o que vocÃª quer mudar neste planoâ¦",
      requestChangesSend: "Enviar feedback",
      requestChangesEmpty: "Escreva o que vocÃª quer mudar.",
      requestChangesFailed: "Falha ao solicitar alteraÃ§Ãµes. Tente novamente.",
      responded: "Resposta enviada",
      approvalMessage:
        "Aprovo este plano. Por favor, prossiga com a implementaÃ§Ã£o.",
      rejectionMessage:
        "NÃ£o aprovo este plano. Por favor, revise-o ou pergunte quais alteraÃ§Ãµes eu gostaria.",
    },
  },

  files: {
            revealInFiles: "Mostrar em Arquivos",
            openChanges: "Abrir alteraÃ§Ãµes",
    searchPlaceholder: "Buscar arquivos...",
    clearSearchA11y: "Limpar pesquisa",
    createFileA11y: "Criar arquivo",
    createFolderA11y: "Criar pasta",
    createFilePromptTitle: "Criar arquivo",
    createFilePromptBody: "Digite um caminho relativo Ã  raiz do projeto.",
    createFileInvalidPath:
      "Caminho de arquivo invÃ¡lido. Use um caminho relativo ao workspace como src/new-file.ts.",
    createFileFailed: "Falha ao criar o arquivo.",
	    createFolderPromptTitle: "Criar pasta",
	    createFolderPromptBody: "Digite um caminho de pasta relativo Ã  raiz do projeto.",
	    createFolderInvalidPath:
	      "Caminho de pasta invÃ¡lido. Use um caminho relativo ao workspace como src/new-folder.",
	    createFolderFailed: "Falha ao criar a pasta.",
	    repositoryTree: {
	      actions: {
	        copyPath: "Copiar caminho",
	        download: "Baixar",
	        downloadAsZip: "Baixar como ZIP",
	        openWith: 'Abrir com',
	        share: 'Compartilhar',
	      },
	      dropToUpload: "Solte arquivos para enviar",
	      rename: {
	        title: "Renomear",
	        body: "Digite um novo caminho relativo Ã  raiz do projeto.",
	        invalidPath:
	          "Caminho invÃ¡lido. Use um caminho relativo ao workspace como src/new-file.ts.",
	        failed: "Falha ao renomear.",
	        conflicts: {
	          title: "O destino jÃ¡ existe",
	          body: ({ path }: { path: string }) => `"${path}" jÃ¡ existe. O que vocÃª quer fazer?`,
	        },
	      },
	      deleteFolder: {
	        title: "Excluir pasta?",
	        body: ({ path }: { path: string }) =>
	          `Excluir a pasta ${path} e todo o seu conteÃºdo?`,
	        confirm: "Excluir pasta",
	      },
	      deleteFile: {
	        title: "Excluir arquivo?",
	        body: ({ path }: { path: string }) => `Excluir o arquivo ${path}?`,
	      },
	      delete: {
	        failed: "Falha ao excluir.",
	      },
	      download: {
	        notReady: "O download ainda nÃ£o estÃ¡ disponÃ­vel.",
	      },
	    },
	    changeRow: {
	      viewDiffA11y: ({ file }: { file: string }) => `Ver diff de ${file}`,
	      status: {
	        untracked: "Arquivo nÃ£o rastreado",
        added: "Novo arquivo",
        deleted: "Arquivo excluÃ­do",
        renamed: "Arquivo renomeado",
        copied: "Arquivo copiado",
        conflicted: "Arquivo em conflito",
        modified: "Arquivo modificado",
      },
    },
    projectLinkPicker: {
      title: "Vincular arquivo do projeto",
      searchFailed: "A busca falhou. Tente novamente.",
    },
    detachedHead: "HEAD desanexado",
    branchSwitchDialog: {
      title: "Trocar de ramo",
      body: "VocÃª tem alteraÃ§Ãµes nÃ£o confirmadas. Como deseja lidar com elas?",
      leaveTitle: ({ branch }: { branch: string }) => `Deixar minhas alteraÃ§Ãµes em ${branch}`,
      leaveSubtitle: "Cria um stash no ramo atual e troca.",
      bringTitle: ({ branch }: { branch: string }) => `Levar minhas alteraÃ§Ãµes para ${branch}`,
      bringSubtitle: "Tenta trocar e manter suas alteraÃ§Ãµes no novo ramo.",
    },
    branchMenu: {
      openA11y: "Abrir menu de ramos",
      failedToLoad: "Falha ao carregar ramos.",
      unavailable: "Lista de ramos indisponÃ­vel",
      empty: "Nenhum ramo encontrado",
      searchPlaceholder: "Pesquisar ramos...",
      category: {
        actions: "AÃ§Ãµes",
        branches: "Ramos",
        worktrees: "Ãrvores de trabalho",
        remote: "Remotos",
        local: "Locais",
        options: "OpÃ§Ãµes",
      },
      publish: {
        title: "Publicar ramo",
        subtitle: "Envie o ramo atual para um ramo remoto upstream",
        short: "Publicar",
        failed: "Falha ao publicar ramo.",
      },
      create: {
        title: "Criar ramo",
        subtitle: ({ name }: { name: string }) => `Criar \"${name}\"`,
        failed: "Falha ao criar ramo.",
      },
      switch: {
        failed: "Falha ao alternar ramo.",
      },
      branch: {
        upstream: ({ upstream }: { upstream: string }) => `Upstream: ${upstream}`,
      },
      remotes: {
        show: "Mostrar ramos remotos",
        hide: "Ocultar ramos remotos",
        subtitle: "Incluir ramos remotos na lista",
      },
      worktrees: {
        createFromCurrentBranchTitle: "Novo worktree a partir da branch atual",
        createFromCurrentBranchSubtitle: ({ branch }: { branch: string }) =>
          `Crie um novo worktree a partir de ${branch} e inicie uma sessÃ£o nele.`,
        createFromCurrentBranchDetachedSubtitle:
          "Mude para uma branch antes de criar um worktree a partir da branch atual.",
        createFromAnotherBranchTitle: "Novo worktree a partir de outra branch",
        createFromAnotherBranchSubtitle:
          "Abra o fluxo de nova sessÃ£o para escolher outra branch ou reutilizar um worktree existente.",
        removeTitle: "Remover worktree",
        removeSubtitle: ({ target }: { target: string }) =>
          `Remove ${target} from this repository.`,
        removeConfirmTitle: "Remover worktree?",
        removeConfirmBody: ({ path }: { path: string }) =>
          `Remover o worktree em ${path}? Isso nÃ£o pode ser desfeito.`,
        removeConfirmButton: "Remover worktree",
        pruneTitle: "Limpar worktrees obsoletos",
        pruneSubtitle: "Limpe os metadados de worktrees obsoletos deste repositÃ³rio.",
        createFailed: "Falha ao criar worktree.",
        removeFailed: "Falha ao remover worktree.",
        pruneFailed: "Falha ao limpar worktrees.",
      },
      pullRequests: {
        checkoutLocalTitle: "Fazer checkout do pull request",
        checkoutLocalSubtitle: "Cole uma URL de PR ou merge request, um nÃºmero ou um comando de checkout.",
        openWorktreeTitle: "Abrir pull request em um worktree",
        openWorktreeSubtitle: "Prepare o pull request em um worktree separado e inicie uma sessÃ£o lÃ¡.",
        promptTitle: "ReferÃªncia de pull request",
        promptBody: "Cole uma URL de pull request ou merge request, um nÃºmero ou um comando de checkout.",
        promptPlaceholder: "https://github.com/owner/repo/pull/123",
        invalidReferenceBody: "Informe uma referÃªncia vÃ¡lida de pull request ou merge request.",
        checkoutFailed: "Falha ao fazer checkout do pull request.",
        worktreeFailed: "Falha ao preparar o worktree do pull request.",
      },
      indexLock: {
        title: "Remover bloqueio obsoleto do Git?",
        body: "O Git informou um bloqueio do Ã­ndice. Se nenhum outro comando Git estiver em execuÃ§Ã£o, o Happier pode remover o bloqueio obsoleto e tentar novamente.",
        confirm: "Remover bloqueio e tentar novamente",
        recoveryFailed: "Falha ao remover o bloqueio do Ã­ndice do Git.",
      },
      stashOverwrite: {
        title: "Sobrescrever o stash do ramo?",
        body: ({ branch }: { branch: string }) =>
          `JÃ¡ existe um stash para ${branch}. Sobrescrever?`,
        confirm: "Sobrescrever stash",
      },
    },
    stash: {
      summaryA11y: "Abrir detalhes do stash",
      summaryTitle: "Stashes gerenciados",
      detailsTitle: "Stashes gerenciados",
      empty: "Nenhum stash gerenciado.",
      failedToLoad: "Falha ao carregar stashes.",
      failedToLoadDiff: "Falha ao carregar o diff do stash.",
      diffTruncated: "Diff truncado (limite de saÃ­da).",
      writeDisabled: "As operaÃ§Ãµes de escrita do controle de cÃ³digo-fonte estÃ£o desativadas.",
      noSelection: "Selecione um stash para continuar.",
      selectA11y: ({ stash }: { stash: string }) => `Selecionar stash ${stash}`,
      restore: "Restaurar",
      discard: "Descartar",
      restoreFailed: "Falha ao restaurar o stash.",
      discardFailed: "Falha ao descartar o stash.",
      restoreConfirm: {
        title: "Restaurar alteraÃ§Ãµes do stash?",
        body: "AplicarÃ¡ as alteraÃ§Ãµes em stash na sua Ã¡rvore de trabalho. Conflitos podem exigir resoluÃ§Ã£o manual.",
        confirm: "Restaurar",
      },
      discardConfirm: {
        title: "Descartar alteraÃ§Ãµes do stash?",
        body: "Isso excluirÃ¡ permanentemente este stash.",
        confirm: "Descartar",
      },
    },
    summary: ({ staged, unstaged }: { staged: number; unstaged: number }) =>
      `${staged} preparados â¢ ${unstaged} nÃ£o preparados`,
    branchSummary: {
      ahead: "Ã frente",
      behind: "AtrÃ¡s",
      included: "IncluÃ­do",
      staged: "Preparado",
      pending: "Pendente",
      unstaged: "NÃ£o preparado",
      upstreamLabel: ({ upstream }: { upstream: string }) => `Upstream ${upstream}`,
      noUpstream: "Sem upstream",
    },
    stageActions: {
      selectPendingDiffMode:
        "Selecione o modo de diff Pendente para escolher linhas para o commit.",
      unableToBuildPatchFromSelection:
        "NÃ£o foi possÃ­vel gerar o patch a partir das linhas selecionadas.",
      diffChangedRefreshAndReselect:
        "O diff mudou â atualize e selecione as linhas novamente.",
    },
    discardChangesFor: ({ path }: { path: string }) =>
      `Descartar alteraÃ§Ãµes para ${path}`,
    commitSelection: {
      addToCommit: "Adicionar ao commit",
      removeFromCommit: "Remover do commit",
    },
    sourceControlStatus: {
      changedFilesLabel: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "arquivo", plural: "arquivos" })}`,
    },
    repositoryChangedFiles: ({ count }: { count: number }) =>
      `Arquivos alterados no repositÃ³rio (${count})`,
    sessionAttributedChanges: ({ count }: { count: number }) =>
      `AlteraÃ§Ãµes atribuÃ­das Ã  sessÃ£o (${count})`,
    latestTurnChanges: ({ count }: { count: number }) =>
      `AlteraÃ§Ãµes do Ãºltimo turno (${count})`,
    selectedForCommitChanges: ({ count }: { count: number }) =>
      `Selecionados para commit (${count})`,
    latestTurnDescription:
      'AlteraÃ§Ãµes fornecidas pelo provedor do turno concluÃ­do mais recente.',
    otherRepositoryChanges: ({ count }: { count: number }) =>
      `Outras alteraÃ§Ãµes do repositÃ³rio (${count})`,
    attributionReliabilityHigh:
      "AtribuiÃ§Ã£o por melhor esforÃ§o. A visÃ£o do repositÃ³rio continua sendo a fonte de verdade.",
    attributionReliabilityLimited:
      "Confiabilidade limitada: vÃ¡rias sessÃµes estÃ£o ativas para este repositÃ³rio. Mostrando apenas atribuiÃ§Ã£o direta.",
    attributionLegendFull:
      "direct = das operaÃ§Ãµes desta sessÃ£o, inferred = atribuiÃ§Ã£o baseada em snapshot",
    attributionLegendDirectOnly: "direct = das operaÃ§Ãµes desta sessÃ£o",
    inferredSuppressed: ({ count }: { count: number }) =>
      `${count} arquivo${count === 1 ? "" : "s"} inferido${count === 1 ? "" : "s"} mantido${count === 1 ? "" : "s"} nas alteraÃ§Ãµes apenas do repositÃ³rio.`,
    noSessionAttributedChanges:
      "Nenhuma alteraÃ§Ã£o atribuÃ­da Ã  sessÃ£o foi detectada no momento.",
    noLatestTurnChanges:
      "Nenhuma alteraÃ§Ã£o do Ãºltimo turno foi detectada no momento.",
    notRepo: "NÃ£o Ã© um repositÃ³rio de controle de versÃ£o",
    notUnderSourceControl: "Este diretÃ³rio nÃ£o estÃ¡ sob controle de versÃ£o",
    repositoryInit: {
      initialize: "Inicializar repositÃ³rio",
      initializing: "Inicializandoâ¦",
      confirmTitle: "Inicializar repositÃ³rio?",
      confirmBody: "Cria um repositÃ³rio Git nesta pasta. Arquivos existentes nÃ£o serÃ£o preparados nem commitados.",
      errors: {
        failed: "NÃ£o foi possÃ­vel inicializar o repositÃ³rio.",
      },
    },
    searching: "Buscando arquivos...",
      noFilesFound: "Nenhum arquivo encontrado",
      noFilesInProject: "Nenhum arquivo no projeto",
      repositoryFolderLoadFailed: "NÃ£o foi possÃ­vel carregar a pasta",
      repositoryCollapseAll: "Recolher tudo",
    commitCreated: "Commit criado",
    commitRefreshFailed: ({ sha }: { sha: string }) => `O commit ${sha} foi criado, mas a atualizaÃ§Ã£o do repositÃ³rio falhou. Tente atualizar o estado do controle de versÃ£o novamente.`,
    refreshingRepository: "Atualizando o repositÃ³rioâ¦",
    retryRefresh: "Tentar atualizar novamente",
    sourceControlOperationsLog: {
      title: "OperaÃ§Ãµes recentes de controle de versÃ£o",
      allSessions: "Todas as sessÃµes",
      thisSession: "Esta sessÃ£o",
      emptyThisSession: "Nenhuma operaÃ§Ã£o recente para esta sessÃ£o.",
    },
    operationsHistory: {
      recentCommits: "Commits recentes",
      noCommitsAvailable: "Nenhum commit disponÃ­vel.",
      loadMore: "Carregar mais commits",
    },
      reviewFilterPlaceholder: "Filtrar arquivos...",
      reviewNoMatches: "Sem correspondÃªncias",
      reviewLargeDiffOneAtATime: "Diff grande detectado; os diffs serÃ£o carregados conforme vocÃª rola.",
      reviewDiffRequestFailed: "NÃ£o foi possÃ­vel carregar o diff",
      reviewPreviousHunk: "Trecho anterior",
      reviewNextHunk: "PrÃ³ximo trecho",
      reviewUnableToLoadDiff: "NÃ£o foi possÃ­vel carregar o diff",
      tryDifferentTerm: "Tente um termo de busca diferente",
      previousSearchResults: "Resultados da pesquisa anterior",
      searchResults: ({ count }: { count: number }) =>
        `Resultados da busca (${count})`,
    projectRoot: "Raiz do projeto",
    stagedChanges: ({ count }: { count: number }) =>
      `AlteraÃ§Ãµes preparadas (${count})`,
      unstagedChanges: ({ count }: { count: number }) =>
        `AlteraÃ§Ãµes nÃ£o preparadas (${count})`,
      // File viewer strings
      fileReadFailed: "Falha ao ler o arquivo",
      androidFileActionsUnavailable: "As aÃ§Ãµes de arquivos do Android nÃ£o estÃ£o disponÃ­veis nesta versÃ£o do app. Atualize o Happier e tente novamente.",
      fileSharingUnavailable: "O compartilhamento de arquivos nÃ£o estÃ¡ disponÃ­vel neste dispositivo.",
      fileCleanupFailed: "NÃ£o foi possÃ­vel remover o arquivo temporÃ¡rio",
      fileTooLargeToPreview: "O arquivo Ã© grande demais para prÃ©-visualizar",
      fileWriteFailed: "Falha ao escrever o arquivo",
      fileEditor: {
        experimentalHint:
          "A ediÃ§Ã£o Ã© experimental. Salve para gravar as alteraÃ§Ãµes de volta no worktree da sessÃ£o.",
        frontmatterReadOnly: "Frontmatter (somente leitura)",
      },
      fileEditingUnsupported:
        "A ediÃ§Ã£o de arquivos nÃ£o Ã© suportada pelo daemon conectado. Atualize o Happier na mÃ¡quina para habilitar operaÃ§Ãµes de escrita.",
      fileChangedExternally:
        "Este arquivo mudou no disco enquanto vocÃª o editava. Seu rascunho foi mantido sem alteraÃ§Ãµes; revise o arquivo mais recente antes de salvar.",
      selectionFailed: "Falha ao atualizar a seleÃ§Ã£o",
      openReviewCommentsFailed: "Falha ao abrir comentÃ¡rios de revisÃ£o",
        reviewPreviousFile: "Arquivo anterior",
                  reviewNextFile: "PrÃ³ximo arquivo",
                  reviewComments: {
          title: ({ count }: { count: number }) =>
            `ComentÃ¡rios de revisÃ£o (${count})`,
          placeholder: "Adicionar um comentÃ¡rio de revisÃ£oâ¦",
          jump: "Ir",
          addCommentA11y: "Adicionar comentÃ¡rio",
          closeCommentA11y: "Fechar comentÃ¡rio",
          draftsChipLabel: ({ count }: { count: number }) =>
            `RevisÃ£o (${count})`,
          modalSubtitle: "Revise quais comentÃ¡rios serÃ£o enviados com a prÃ³xima mensagem.",
          modalSummary: ({ included, count }: { included: number; count: number }) =>
            `${included} de ${count} selecionados para o prÃ³ximo prompt`,
          goToComposer: 'Ir para a mensagem',
          detachOrDiscardTitle: "Remover comentÃ¡rios de revisÃ£o?",
          detachOrDiscardBody:
            "Desanexar mantÃ©m os comentÃ¡rios salvos, mas os exclui do prÃ³ximo prompt. Descartar os remove.",
          detachFromPrompt: "Desanexar do prompt",
          errors: {
            empty: "O comentÃ¡rio nÃ£o pode estar vazio",
            couldNotMapSelection: "NÃ£o foi possÃ­vel mapear a seleÃ§Ã£o para uma linha do diff",
          },
        },
        commitDetails: {
          missingContext: "Falta o contexto do commit",
          failedToLoadDiff: "Falha ao carregar o diff do commit",
          diffUnavailableTitle: "Diff do commit indisponÃ­vel",
          diffUnavailableHint:
            "Tente abrir o commit novamente na tela Arquivos.",
          commitLabel: "Commit (Git)",
          running: ({ operation }: { operation: string }) =>
            `Em execuÃ§Ã£o: ${operation}`,
          revert: {
            title: "Reverter commit",
            button: "Reverter commit",
            confirm: "Reverter",
            success: "Commit revertido com sucesso",
            failed: "Falha ao reverter o commit",
          },
        },
        commitRevertUnavailable: "Reverter nÃ£o estÃ¡ disponÃ­vel para este commit.",
	        commitMessageEditor: {
	          placeholder: "Mensagem de commit",
	          generate: "Gerar",
	          generating: "Gerandoâ¦",
	          applySuggestion: "Aplicar sugestÃ£o",
	          suggestionReady: "Uma sugestÃ£o estÃ¡ pronta. Aplicar?",
	          commit: "Fazer commit",
	          generateFailed: "Falha ao gerar mensagem de commit",
	          generatorDisabled: "O gerador de mensagens de commit estÃ¡ desativado",
	        },
      commitAdjacentPush: {
        accessibilityLabel: ({ target }: { target: string }) => `Push para ${target}`,
        confirm: {
          title: "Enviar commits locais?",
          body: ({ target }: { target: string }) =>
            `Envia seus commits locais para ${target}.`,
          push: "Sim",
          notNow: "NÃ£o",
          pushAndDontAskAgain: "Push e nÃ£o perguntar novamente",
        },
      },
      loadingFile: ({ fileName }: { fileName: string }) =>
        `Carregando ${fileName}...`,
        binaryFile: "Arquivo binÃ¡rio",
        videoPreview: 'PrÃ©via do vÃ­deo',
        imagePreviewTooLarge: "A prÃ©-visualizaÃ§Ã£o da imagem Ã© grande demais para ser exibida",
        sessionMedia: {
          generatedImageA11y: ({ name }: { name: string }) => `Abrir imagem gerada ${name}`,
          attachmentImageA11y: ({ name }: { name: string }) => `Abrir imagem anexada ${name}`,
          toolArtifactImageA11y: ({ name }: { name: string }) => `Abrir imagem de artefato da ferramenta ${name}`,
          imageUnavailable: 'A imagem nÃ£o estÃ¡ disponÃ­vel',
        },
        cannotDisplayBinary: "NÃ£o Ã© possÃ­vel exibir o conteÃºdo do arquivo binÃ¡rio",
        diff: "DiferenÃ§as",
      file: "Arquivo",
      markdown: "Markdown",
    diffModes: {
      pending: "Pendente",
      included: "IncluÃ­do",
      combined: "Combinado",
    },
    fileActions: {
      selectEntireFileForCommit: 'Selecionar o arquivo inteiro para o commit',
      selectLines: 'Selecionar linhas',
      selectForCommit: "Selecionar para commit",
      selectFilesToCommit: "Selecionar arquivos para commit",
      stageFile: "Preparar arquivo",
      removeFromSelection: "Remover da seleÃ§Ã£o",
      removeFromCommitSelection: "Remover da seleÃ§Ã£o do commit",
      unstageFile: "Remover do stage",
      selectionHint:
        "Selecione IncluÃ­do ou Pendente para habilitar a seleÃ§Ã£o de linhas.",
      selectedLines: {
        selectLinesForCommit: "Selecionar linhas para commit",
        stageSelectedLines: "Preparar linhas selecionadas",
        unstageSelectedLines: "Remover do stage as linhas selecionadas",
      },
      clearSelection: "Limpar seleÃ§Ã£o",
    },
	    toolbar: {
	      changedFiles: "Arquivos alterados",
	      projectFiles: "Projeto",
	      allFiles: "Todos os arquivos",
	      projectFilesUnavailable: "O filtro do projeto nÃ£o estÃ¡ disponÃ­vel aqui. Todos os arquivos sÃ£o exibidos.",
	      hiddenFiles: "Mostrar arquivos ocultos",
	      details: "Detalhes",
	      upload: "Enviar",
	      uploadFiles: "Enviar arquivos",
	      uploadFolder: "Enviar pasta",
      allRepositoryFiles: "Todos os arquivos do repositÃ³rio",
      repositoryView: "VisÃ£o do repositÃ³rio",
      selectedForCommitView: "Selecionados para commit",
      turnView: "VisÃ£o do turno",
      sessionView: "VisÃ£o da sessÃ£o",
      view: "Ver",
      review: "RevisÃ£o",
      list: "Lista",
      scm: "Git",
    },
    transfers: {
      preparingUpload: ({ count }: { count: number }) =>
        `Preparando envio (${count} arquivos)â¦`,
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
      }) => `Enviando ${completed}/${total} Â· ${uploaded} / ${totalBytes}`,
      downloading: ({
        name,
        downloaded,
        totalBytes,
      }: {
        name: string;
        downloaded: string;
        totalBytes: string;
      }) => `Baixando ${name} Â· ${downloaded} / ${totalBytes}`,
    },
    upload: {
      conflicts: {
        title: "Conflitos de envio",
        body: ({
          conflictCount,
          totalCount,
        }: {
          conflictCount: number;
          totalCount: number;
        }) =>
          `${conflictCount} de ${totalCount} arquivos jÃ¡ existem. O que vocÃª quer fazer?`,
        keepBoth: {
          title: "Manter ambos",
          subtitle:
            "Adiciona â (1)â, â (2)â, â¦ aos nomes em conflito.",
        },
        replace: {
          title: "Substituir",
          subtitle: "Sobrescrever arquivos existentes.",
        },
        skip: {
          title: "Ignorar",
          subtitle: "Enviar apenas arquivos que ainda nÃ£o existam.",
        },
      },
    },
    fileEmpty: "Arquivo estÃ¡ vazio",
    noChanges: "Nenhuma alteraÃ§Ã£o para exibir",
    sourceControlOperations: {
      title: "Controle de versÃ£o",
      actorThisSession: "esta sessÃ£o",
      actorSession: ({ sessionIdPrefix }: { sessionIdPrefix: string }) =>
        `sessÃ£o ${sessionIdPrefix}`,
      running: ({ operation, actor }: { operation: string; actor: string }) =>
        `Em execuÃ§Ã£o: ${operation} Â· ${actor}`,
      lockedBy: ({ actor }: { actor: string }) =>
        `As operaÃ§Ãµes de controle de versÃ£o estÃ£o bloqueadas por ${actor}.`,
      globalLock:
        "As operaÃ§Ãµes estÃ£o temporariamente bloqueadas porque outra sessÃ£o estÃ¡ executando um comando de controle de versÃ£o.",
      selection: ({ count }: { count: number }) =>
        count === 1
          ? "1 arquivo selecionado para o prÃ³ximo commit."
          : `${count} arquivos selecionados para o prÃ³ximo commit.`,
      clear: "Limpar",
      conflictsDetected:
        "Conflitos detectados. Commit, pull e push estÃ£o bloqueados atÃ© que os conflitos sejam resolvidos.",
      actions: {
        fetch: "Buscar",
        pull: "Puxar",
        push: "Enviar",
      },
      blockedHints: {
        lock: "Bloqueio",
        commitBlocked: "Commit bloqueado",
        pullBlocked: "Pull bloqueado",
        pushBlocked: "Push bloqueado",
      },
      update: {
        remotes: {
          title: "Remotos",
          empty: "Nenhum remoto estÃ¡ configurado para este repositÃ³rio.",
          addTitle: "Adicionar remoto",
          editTitle: ({ name }: { name: string }) => `Editar ${name}`,
          add: "Adicionar remoto",
          remove: "Remover",
          nameLabel: "Nome do remoto",
          fetchUrlLabel: "URL de fetch",
          pushUrlLabel: "URL de push",
          namePlaceholder: "origin",
          fetchUrlPlaceholder: "URL de fetch",
          pushUrlPlaceholder: "URL de push (opcional)",
          noFetchUrl: "Sem URL de fetch",
          removeConfirmTitle: "Remover remoto?",
          removeConfirmBody: ({ name }: { name: string }) =>
            `Remover ${name} deste repositÃ³rio?`,
          errors: {
            nameRequired: "Insira um nome de remoto.",
            fetchUrlRequired: "Insira uma URL de fetch.",
            addFailed: "Falha ao adicionar remoto.",
            saveFailed: "Falha ao atualizar remoto.",
            removeFailed: "Falha ao remover remoto.",
          },
        },
        publishRepository: {
          title: "Publicar no GitHub",
          body: "Cria um repositÃ³rio GitHub e o adiciona como origin.",
          ownerLabel: "ProprietÃ¡rio",
          repositoryNameLabel: "Nome do repositÃ³rio",
          repositoryNamePlaceholder: "nome-do-repositorio",
          visibilityLabel: "Visibilidade",
          private: "Privado",
          public: "PÃºblico",
          internal: "Interno",
          remoteKindLabel: "URL remoto",
          httpsRemote: "Remoto HTTPS",
          sshRemote: "Remoto SSH",
          originConflictLabel: "Origin existente",
          keepOrigin: "NÃ£o substituir",
          setOriginUrl: "Definir URL do origin",
          pushCurrentBranch: "Enviar branch atual",
          publish: "Publicar repositÃ³rio",
          publishing: "Publicandoâ¦",
          noTargets: "Conecte o GitHub ou entre com gh CLI para publicar este repositÃ³rio.",
          errors: {
            targetRequired: "Escolha uma conta ou organizaÃ§Ã£o GitHub.",
            nameRequired: "Insira um nome de repositÃ³rio.",
            loadTargetsFailed: "NÃ£o foi possÃ­vel carregar os destinos de publicaÃ§Ã£o do GitHub.",
            publishFailed: "NÃ£o foi possÃ­vel publicar o repositÃ³rio.",
          },
        },
        branchIntegration: {
          title: "Merge e rebase",
          sourceLabel: "Branch de origem",
          sourcePlaceholder: "Branch ou referÃªncia remota",
          merge: "Mesclar",
          rebase: "Rebasear",
          continue: "Continuar",
          abort: "Abortar",
          operationInProgress: ({ operation, source }: { operation: string; source: string }) =>
            `${operation} em andamento a partir de ${source}`,
          errors: {
            sourceRequired: "Insira uma branch ou referÃªncia de origem.",
            mergeFailed: "Falha ao fazer merge da branch.",
            rebaseFailed: "Falha ao fazer rebase da branch.",
            continueFailed: "Falha ao continuar a operaÃ§Ã£o.",
            abortFailed: "Falha ao abortar a operaÃ§Ã£o.",
          },
        },
        pullRequests: {
          title: "SolicitaÃ§Ã£o de pull",
          readyTitle: "Pronto para abrir uma pull request",
          view: "Ver PR",
          openOrReuse: "Abrir ou reutilizar PR",
          pushAndOpen: "Enviar e abrir PR",
          createFeatureBranch: "Criar branch de funcionalidade",
          createFeatureBranchAndOpen: "Criar branch e abrir PR",
          featureBranchPromptTitle: "Nome da branch de funcionalidade",
          featureBranchPromptBody: "O Happier farÃ¡ checkout desta branch antes de continuar.",
          defaultBranchRequiresFeature: "Crie uma branch de funcionalidade antes de abrir uma pull request a partir da branch padrÃ£o.",
          defaultBranchDenied: "NÃ£o Ã© possÃ­vel abrir pull requests diretamente a partir da branch padrÃ£o.",
          states: {
            ready: "Pronto",
            open: "Aberta",
            closed: "Fechada",
            merged: "Mesclada",
          },
          status: {
            creating: "Abrindo pull requestâ¦",
            creatingFeatureBranch: "Criando branch de funcionalidadeâ¦",
            creatingFeatureBranchPullRequest: "Criando branch de funcionalidade e abrindo pull requestâ¦",
            pushingAndCreating: "Enviando branch e abrindo pull requestâ¦",
          },
          unavailable: {
            notRepositoryTitle: "Nenhum repositÃ³rio detectado",
            notRepositoryBody: "As aÃ§Ãµes de pull request aparecem quando esta sessÃ£o estÃ¡ vinculada a um repositÃ³rio de controle de versÃ£o.",
            unknownProviderTitle: "Nenhum provedor de hospedagem detectado",
            unknownProviderBody: "Adicione um remoto do GitHub, GitLab ou Bitbucket para habilitar aÃ§Ãµes de pull request.",
            noBranchTitle: "Nenhuma branch selecionada",
            noBranchBody: "FaÃ§a checkout de uma branch antes de abrir uma pull request.",
            detachedHeadTitle: "HEAD destacado",
            detachedHeadBody: "FaÃ§a checkout de uma branch antes de abrir uma pull request.",
          },
          errors: {
            featureBranchRequired: "Crie uma branch de funcionalidade antes de abrir uma pull request.",
            openFailed: "Falha ao abrir pull request.",
            branchNameRequired: "Informe um nome de branch de funcionalidade.",
            createBranchFailed: "Falha ao criar branch de funcionalidade.",
            stackedFailed: "Falha ao concluir o fluxo de pull request.",
          },
        },
      },
    },
  },

  executionRuns: {
    newRun: {
      headerTitle: "Iniciar execuÃ§Ã£o",
      sections: {
        intent: "IntenÃ§Ã£o",
        permissions: "PermissÃµes",
        backends: "Motores",
        instructions: "InstruÃ§Ãµes",
      },
      intents: {
        review: "RevisÃ£o",
        plan: "Plano",
        delegate: "Delegar",
      },
      permissionModes: {
        readOnly: "Somente leitura",
        default: "PadrÃ£o",
      },
      instructionsPlaceholder: "O que o subagente deve fazer?",
      actions: {
        start: "Iniciar",
      },
      guidancePreview: "PrÃ©via da orientaÃ§Ã£o",
      a11y: {
        startRun: "Iniciar execuÃ§Ã£o",
        cancel: "Cancelar",
        selectIntent: ({ intent }: { intent: string }) =>
          `Selecionar intenÃ§Ã£o ${intent}`,
        selectPermissionMode: ({ mode }: { mode: string }) =>
          `Selecionar permissÃµes ${mode}`,
        toggleBackend: ({ backendId }: { backendId: string }) =>
          `Alternar backend ${backendId}`,
      },
    },
    details: {
      titles: {
        executionRun: "ExecuÃ§Ã£o",
        executionRunWithIntent: ({ intent }: { intent: string }) => `${intent} Â· execuÃ§Ã£o`,
      },
      labels: {
        status: "Estado",
        statusValue: ({ value }: { value: string }) => `Status: ${value}`,
        runId: ({ value }: { value: string }) => `Run ID: ${value}`,
        backend: ({ value }: { value: string }) => `Backend: ${value}`,
        permissions: ({ value }: { value: string }) => `Permissions: ${value}`,
        mode: ({ value }: { value: string }) => `Mode: ${value}`,
        intent: "IntenÃ§Ã£o",
        backendId: "ID do backend",
        permissionMode: "Modo de permissÃµes",
        retentionPolicy: "PolÃ­tica de retenÃ§Ã£o",
        runClass: "Classe de execuÃ§Ã£o",
        ioMode: "Modo de E/S",
      },
      launchOrigin: {
        crossSession: ({ sessionId }: { sessionId: string }) => `Iniciado da sessÃ£o ${sessionId}`,
        externalCli: "Iniciado externamente pela CLI",
        externalMcp: "Iniciado externamente via MCP",
        externalAction: "Iniciado externamente por uma aÃ§Ã£o do Happier",
        externalUnknown: "Iniciado externamente (origem desconhecida)",
        legacyUnknown: "Origem de inÃ­cio desconhecida",
      },
      timestamps: {
        started: "Iniciado",
        finished: "Finalizado",
      },
    },
  },

        settingsActions: {
        aboutSubtitle: 'Escolha onde cada aÃ§Ã£o Ã© exibida no app, na voz e nas integraÃ§Ãµes. Itens indisponÃ­veis permanecem visÃ­veis para que vocÃª entenda o que estÃ¡ bloqueado por recursos, privacidade ou suporte de runtime.',
        aboutFooter: 'Essas configuraÃ§Ãµes se aplicam globalmente aos padrÃµes da sua conta. Itens indisponÃ­veis explicam por que um destino estÃ¡ bloqueado no momento.',
        searchPlaceholder: 'Pesquisar aÃ§Ãµes',
        detailSearchPlaceholder: 'Pesquisar superfÃ­cies',
        noResults: 'Nenhuma aÃ§Ã£o corresponde Ã  sua pesquisa atual.',
        noTargetsMatch: 'Nenhuma superfÃ­cie corresponde Ã  sua pesquisa atual.',
        noDescription: 'Ainda nÃ£o hÃ¡ descriÃ§Ã£o disponÃ­vel.',
        requireApproval: 'Exigir aprovaÃ§Ã£o',
        invalidActionTitle: 'AÃ§Ã£o nÃ£o encontrada',
        invalidActionSubtitle: 'Esta aÃ§Ã£o nÃ£o estÃ¡ mais disponÃ­vel nesta versÃ£o.',
        configureActionAccessibilityLabel: 'Configurar aÃ§Ã£o',
        approvalHelpTitle: 'Modos de aprovaÃ§Ã£o',
        approvalHelpBody: "âPerguntar primeiroâ exige aprovaÃ§Ã£o antes de executar esta aÃ§Ã£o nessa superfÃ­cie. Os controles do aplicativo podem mostrar uma caixa de confirmaÃ§Ã£o. Para sessÃµes de IA, a solicitaÃ§Ã£o fica na superfÃ­cie de aprovaÃ§Ãµes existente e nÃ£o aguarda em um modal. âPermitidoâ deixa a aÃ§Ã£o executar sem uma solicitaÃ§Ã£o de aprovaÃ§Ã£o.",
        toolExposure: {
            title: 'ExposiÃ§Ã£o da ferramenta',
            footer: 'Controla se aÃ§Ãµes elegÃ­veis aparecem como ferramentas diretas ou ficam disponÃ­veis apenas pela descoberta de aÃ§Ãµes.',
            subtitle: 'Controla o registro de ferramenta direta para esta superfÃ­cie.',
            disabledSubtitle: 'Ative esta superfÃ­cie antes de alterar a exposiÃ§Ã£o da ferramenta.',
            options: {
                default: {
                    subtitle: 'Siga o padrÃ£o do produto para esta superfÃ­cie.',
                },
                defaultDiscoverableOnly: {
                    title: 'Usar padrÃ£o (somente descoberta)',
                },
                defaultDirect: {
                    title: 'Usar padrÃ£o (ferramenta direta)',
                },
                discoverableOnly: {
                    title: 'Somente descoberta',
                    subtitle: 'DisponÃ­vel pela descoberta de aÃ§Ãµes sem adicionar uma ferramenta direta.',
                },
                direct: {
                    title: 'Ferramenta direta',
                    subtitle: 'Registra esta aÃ§Ã£o como uma ferramenta chamÃ¡vel diretamente.',
                },
            },
        },
        spawnPolicy: {
            title: 'PolÃ­tica de criaÃ§Ã£o de sessÃµes de IA',
            footer: 'Estes controles sÃ³ se aplicam quando um assistente dentro de uma sessÃ£o do Happier cria outra sessÃ£o. As configuraÃ§Ãµes herdadas da sessÃ£o pai continuam permitidas; itens negados rejeitam substituiÃ§Ãµes explÃ­citas com um erro claro.',
            toggles: {
                allowCustomDirectory: { title: 'DiretÃ³rio personalizado', subtitle: 'Permite que o assistente escolha outro diretÃ³rio de trabalho.' },
                allowCrossMachine: { title: 'Destinos entre mÃ¡quinas', subtitle: 'Permite criar a sessÃ£o em outra mÃ¡quina disponÃ­vel.' },
                allowBackendTargetOverride: { title: 'Destino de backend', subtitle: 'Permite escolher outro agente ou destino de backend.' },
                allowModelOverride: { title: 'Modelo', subtitle: 'Permite escolher um modelo em vez de herdar o modelo pai.' },
                allowPermissionModeOverride: { title: 'Modo de permissÃ£o', subtitle: 'Permite substituiÃ§Ãµes iguais ou inferiores. EscalaÃ§Ãµes ainda sÃ£o rejeitadas.' },
                allowAgentModeOverride: { title: 'Modo do agente', subtitle: 'Permite escolher um modo de agente ou sessÃ£o.' },
                allowConfigOptionOverrides: { title: 'OpÃ§Ãµes de configuraÃ§Ã£o', subtitle: 'Permite opÃ§Ãµes do provedor, como esforÃ§o de raciocÃ­nio e fluxos de trabalho.' },
                allowProfileOverride: { title: 'Perfil', subtitle: 'Permite selecionar um perfil por id sem expor segredos.' },
                allowEnvironmentVariables: { title: 'VariÃ¡veis de ambiente', subtitle: 'Permite variÃ¡veis de ambiente explÃ­citas em novas sessÃµes.' },
                allowConnectedServicesOverride: { title: 'ServiÃ§os conectados', subtitle: 'Permite selecionar vÃ­nculos de serviÃ§os conectados por referÃªncia.' },
                allowMcpSelectionOverride: { title: 'SeleÃ§Ã£o MCP', subtitle: 'Permite substituir a seleÃ§Ã£o herdada de servidores MCP.' },
                allowTranscriptStorageOverride: { title: 'Armazenamento de transcriÃ§Ã£o', subtitle: 'Permite escolher um modo de armazenamento compatÃ­vel.' },
            },
            permissionCeiling: {
                title: 'Teto de permissÃ£o',
                subtitle: 'Teto adicional opcional abaixo da permissÃ£o do chamador.',
                options: {
                    inherit: { title: 'Sem teto adicional', subtitle: 'Usa a permissÃ£o do chamador como Ãºnico teto.' },
                    default: { title: 'PadrÃ£o', subtitle: 'Exige o comportamento normal de aprovaÃ§Ã£o ou inferior.' },
                    acceptEdits: { title: 'Aceitar ediÃ§Ãµes', subtitle: 'Permite ediÃ§Ãµes automÃ¡ticas, mas nÃ£o bypass completo.' },
                    bypassPermissions: { title: 'Ignorar permissÃµes', subtitle: 'Permite atÃ© bypass completo somente se o chamador tambÃ©m tiver.' },
                    plan: { title: 'Plano', subtitle: 'Limita sessÃµes criadas a planejamento ou somente leitura.' },
                    'read-only': { title: 'Somente leitura', subtitle: 'Limita sessÃµes criadas ao comportamento somente leitura.' },
                    'safe-yolo': { title: 'Yolo seguro', subtitle: 'Permite escritas automÃ¡ticas seguras no espaÃ§o de trabalho.' },
                    yolo: { title: 'Modo yolo', subtitle: 'Permite atÃ© yolo somente se o chamador tambÃ©m tiver.' },
                },
            },
        },
        status: {
            allowed: ({ count }: { count: number }) => `${count} permitidas`,
            askFirst: ({ count }: { count: number }) => `${count} perguntar primeiro`,
            off: ({ count }: { count: number }) => `${count} desativadas`,
            unavailable: ({ count }: { count: number }) => `${count} indisponÃ­veis`,
        },
        modes: {
            off: 'Desativado',
            askFirst: 'Perguntar primeiro',
            allowed: 'Permitido',
        },
        sections: {
            app: 'No app',
            voice: 'Voz',
            integrations: 'IntegraÃ§Ãµes',
        },
        badges: {
            unavailable: 'IndisponÃ­vel',
        },
        reasons: {
            voiceFeature: 'Ative as configuraÃ§Ãµes do Assistente de voz para usar este destino.',
            voiceInventoryPrivacy: 'Ative Compartilhar inventÃ¡rio do dispositivo nas configuraÃ§Ãµes de privacidade do Assistente de voz para usar este destino.',
            mcpFeature: 'Ative os servidores MCP para expor esta aÃ§Ã£o via MCP.',
            executionRunsFeature: 'Ative execution runs para usar esta aÃ§Ã£o ou destino.',
            memorySearchFeature: 'Ative a Pesquisa de memÃ³ria local para usar esta aÃ§Ã£o.',
            sessionHandoffFeature: 'Ative o suporte a handoff de sessÃ£o para usar esta aÃ§Ã£o.',
            notAvailableInThisApp: 'Este destino ainda nÃ£o Ã© exibido neste cliente.',
        },
        targets: {
            session_header: {
                title: 'CabeÃ§alho da sessÃ£o',
                subtitle: 'VisÃ­vel na barra de ferramentas do cabeÃ§alho da sessÃ£o.',
            },
            session_action_menu: {
                title: 'Menu da sessÃ£o',
                subtitle: 'VisÃ­vel no menu de aÃ§Ãµes da sessÃ£o.',
            },
            session_info: {
                title: 'Detalhes da sessÃ£o',
                subtitle: 'VisÃ­vel na tela de informaÃ§Ãµes da sessÃ£o.',
            },
            command_palette: {
                title: 'Paleta de comandos',
                subtitle: 'VisÃ­vel na paleta global de comandos.',
            },
            slash_command: {
                title: 'Comando slash',
                subtitle: 'DisponÃ­vel nos seletores de aÃ§Ã£o no estilo slash-command.',
            },
            agent_input_chips: {
                title: 'Chips do compositor',
                subtitle: 'Mostrados como chips rÃ¡pidos perto da entrada do agente.',
            },
            voice_panel: {
                title: 'Painel de voz',
                subtitle: 'Mostrado no painel do assistente de voz.',
            },
            run_list: {
                title: 'Lista de execuÃ§Ãµes',
                subtitle: 'VisÃ­vel nas listas de execution runs.',
            },
            run_card: {
                title: 'CartÃµes de execuÃ§Ã£o',
                subtitle: 'VisÃ­vel nos cartÃµes de execution runs.',
            },
            voice_tool: {
                title: 'Ferramenta de voz',
                subtitle: 'DisponÃ­vel para o agente de voz como ferramenta chamÃ¡vel.',
            },
            voice_action_block: {
                title: 'Bloco de aÃ§Ã£o de voz',
                subtitle: 'Mostrado dentro de blocos e affordances de aÃ§Ã£o de voz.',
            },
            session_agent: {
                title: 'SessÃ£o de IA',
                subtitle: 'Controla as ferramentas disponÃ­veis para o assistente em execuÃ§Ã£o dentro de uma sessÃ£o do Happier.',
            },
            mcp: {
                title: 'MCP',
                subtitle: 'Controla clientes MCP externos que usam o catÃ¡logo de aÃ§Ãµes MCP do Happier.',
            },
            cli: {
                title: 'CLI de controle de sessÃ£o',
                subtitle: 'DisponÃ­vel por meio da superfÃ­cie CLI de controle de sessÃ£o.',
            },
            contextual_ui: {
                title: 'UI contextual',
                subtitle: 'Mostrado em superfÃ­cies contextuais da UI que nÃ£o tÃªm um posicionamento dedicado.',
            },
        },
    },

settingsSession: {
    terminalHostTitle: 'Host de terminal para novas sessÃµes',
    terminalHostNone: 'Sem host de terminal',
    newSessionAfterSend: { title: "Depois de enviar", footer: "Escolha o que acontece ao enviar pelo editor de nova sessÃ£o. Mantenha Enviar pressionado para escolher a outra opÃ§Ã£o em uma Ãºnica mensagem.", openTitle: "Abrir a sessÃ£o", openSubtitle: "Ir para a sessÃ£o assim que ela comeÃ§ar.", startAnotherTitle: "Ficar e comeÃ§ar outra", startAnotherSubtitle: "Continuar iniciando em segundo plano e abrir um novo rascunho." },
    newSessionDraftEntry: {
        title: 'Rascunhos de nova sessÃ£o',
        footer: 'Escolha se Nova sessÃ£o continua o rascunho deste dispositivo ou abre um novo.',
        resumeTitle: 'Retomar o rascunho anterior',
        resumeSubtitle: 'Continue o rascunho iniciado em Nova sessÃ£o neste dispositivo.',
        freshTitle: 'ComeÃ§ar sempre do zero',
        freshSubtitle: 'Abra um novo rascunho sempre que escolher Nova sessÃ£o.',
    },
	      sessionList: {
	          title: 'Lista de sessÃµes',
	          footer: 'Personalize o que aparece em cada linha de sessÃ£o.',
	          tagsTitle: 'Tags da sessÃ£o',
	          tagsEnabledSubtitle: 'Controles de tags visÃ­veis na lista de sessÃµes',
	          tagsDisabledSubtitle: 'Controles de tags ocultos',
           agentActivityCountTitle: 'Contagem de agentes nas linhas',
           agentActivityCountEnabledSubtitle: 'Mostrar quantos agentes estÃ£o trabalhando em cada sessÃ£o',
           agentActivityCountDisabledSubtitle: 'Manter as linhas sem contagens de agentes',
	          workingStatusAnimatedTextTitle: 'Texto de trabalho animado',
	          workingStatusAnimatedTextEnabledSubtitle: 'Alterne verbos de trabalho enquanto uma sessÃ£o estÃ¡ em execuÃ§Ã£o',
	          workingStatusAnimatedTextDisabledSubtitle: 'Mostre um rÃ³tulo fixo trabalhando... enquanto uma sessÃ£o estÃ¡ em execuÃ§Ã£o',
	          backgroundWorkAttentionModeTitle: "Respostas nÃ£o lidas durante o trabalho em segundo plano",
	          backgroundWorkAttentionModeSubtitle: "Escolha onde mostrar as respostas nÃ£o lidas enquanto o trabalho continua em segundo plano. As solicitaÃ§Ãµes dirigidas a vocÃª continuam precisando de atenÃ§Ã£o.",
	          backgroundWorkAttentionKeepWorkingTitle: "Manter o status de trabalho",
	          backgroundWorkAttentionKeepWorkingSubtitle: "Manter o status de trabalho e mostrar um ponto central azul para respostas nÃ£o lidas",
	          backgroundWorkAttentionKeepWorkingUnreadTitle: "Mostrar o status nÃ£o lido em Trabalhando",
	          backgroundWorkAttentionKeepWorkingUnreadSubtitle: "Manter as sessÃµes em Trabalhando e mostrar o status nÃ£o lido atÃ© vocÃª ler a resposta",
	          backgroundWorkAttentionShowUnreadTitle: "Mover sessÃµes nÃ£o lidas para Precisa de atenÃ§Ã£o",
	          backgroundWorkAttentionShowUnreadSubtitle: "Mover as sessÃµes com respostas nÃ£o lidas para Precisa de atenÃ§Ã£o enquanto o trabalho continua em segundo plano",
	          attentionPromotionModeTitle: 'SessÃµes que precisam de atenÃ§Ã£o',
	          attentionPromotionModeSubtitle: 'Escolha onde aparecem as sessÃµes aguardando vocÃª ou prontas para revisÃ£o',
	          attentionPromotionModeOffTitle: 'Deixar na posiÃ§Ã£o normal',
	          attentionPromotionModeOffSubtitle: 'Mantenha a lista exatamente como estÃ¡ agrupada e ordenada',
	          attentionPromotionModeGlobalTitle: 'Agrupar no topo',
	          attentionPromotionModeGlobalSubtitle: 'Mostra uma seÃ§Ã£o de atenÃ§Ã£o acima das demais',
	          attentionPromotionModeWithinGroupsTitle: 'Mover para o topo do grupo atual',
	          attentionPromotionModeWithinGroupsSubtitle: 'Mantenha as sessÃµes na pasta ou workspace delas',
	          reminderAutoClearOnOpenTitle: "Limpar lembretes ao abrir",
	          reminderAutoClearOnOpenSubtitle: "Desative para remover manualmente os lembretes vencidos. Os futuros continuam agendados.",
	          attentionStandingDefaultTitle: 'Manter sessÃµes em Precisa de atenÃ§Ã£o',
	          attentionStandingDefaultEnabledSubtitle: 'Cada sessÃ£o fica atÃ© vocÃª remover',
	          attentionStandingDefaultDisabledSubtitle: 'Mantenha as sessÃµes uma de cada vez',
	          attentionStandingDefaultUnavailableSubtitle: 'Escolha primeiro um posicionamento em SessÃµes que precisam de atenÃ§Ã£o',
	          workingPlacementModeTitle: 'SessÃµes trabalhando',
	          workingPlacementModeSubtitle: 'Escolha onde aparecem as sessÃµes que estÃ£o trabalhando agora',
	          workingPlacementModeOffTitle: 'Deixar na posiÃ§Ã£o normal',
	          workingPlacementModeOffSubtitle: 'Mantenha as sessÃµes trabalhando exatamente como estÃ£o agrupadas e ordenadas',
	          workingPlacementModeGlobalTitle: 'Agrupar no topo',
	          workingPlacementModeGlobalSubtitle: 'Mostra uma seÃ§Ã£o de trabalho abaixo das sessÃµes que precisam de atenÃ§Ã£o',
	          workingPlacementModeWithinGroupsTitle: 'Mover para o topo do grupo atual',
	          workingPlacementModeWithinGroupsSubtitle: 'Mantenha as sessÃµes trabalhando na pasta ou workspace delas',
	          narrowWorkingIndicatorTitle: 'Indicador de trabalho estreito',
	          narrowWorkingIndicatorSpinnerSelectedSubtitle: 'Mostre um indicador giratÃ³rio pequeno e neutro nas linhas estreitas',
	          narrowWorkingIndicatorPulseSelectedSubtitle: 'Mostre um ponto pulsante nas linhas estreitas',
	          narrowWorkingIndicatorSpinnerTitle: 'Indicador giratÃ³rio',
	          narrowWorkingIndicatorSpinnerSubtitle: 'Um indicador giratÃ³rio compacto e neutro enquanto a sessÃ£o trabalha.',
	          narrowWorkingIndicatorPulseTitle: 'Ponto pulsante',
	          narrowWorkingIndicatorPulseSubtitle: 'Um ponto animado compacto enquanto a sessÃ£o trabalha.',
	          workingIndicatorTitle: 'Indicador de trabalho',
	          workingIndicatorSpinnerSelectedSubtitle: 'Mostrar um indicador giratÃ³rio neutro pequeno enquanto as sessÃµes trabalham',
	          workingIndicatorPulseSelectedSubtitle: 'Mostrar um ponto pulsante enquanto as sessÃµes trabalham',
	          workingIndicatorSpinnerTitle: 'Indicador giratÃ³rio',
	          workingIndicatorSpinnerSubtitle: 'Um indicador giratÃ³rio compacto e neutro enquanto a sessÃ£o trabalha.',
	          workingIndicatorPulseTitle: 'Ponto pulsante',
	          workingIndicatorPulseSubtitle: 'Um ponto animado compacto enquanto a sessÃ£o trabalha.',
	          identityDisplayTitle: 'Identidade da sessÃ£o',
	          identityDisplaySubtitle: 'Escolha o que aparece antes dos nomes das sessÃµes na lista.',
	          identityDisplayAvatarTitle: 'Avatar',
	          identityDisplayAvatarSubtitle: 'Mostra o avatar gerado de cada sessÃ£o.',
	          identityDisplayAgentLogoTitle: 'Logotipo do agente',
	          identityDisplayAgentLogoSubtitle: 'Mostra o logotipo do agente de cada sessÃ£o.',
	          identityDisplayNoneTitle: 'Nenhum',
	          identityDisplayNoneSubtitle: 'Oculta o marcador de identidade nas linhas de sessÃ£o.',
	          headerIdentityDisplayTitle: 'Identidade do cabeÃ§alho',
	          headerIdentityDisplaySubtitle: 'Escolha o que aparece antes do tÃ­tulo dentro de uma sessÃ£o.',
	          headerIdentityDisplayAvatarTitle: 'Avatar',
	          headerIdentityDisplayAvatarSubtitle: 'Mostrar o avatar gerado da sessÃ£o.',
	          headerIdentityDisplayAgentLogoTitle: 'LogÃ³tipo do agente',
	          headerIdentityDisplayAgentLogoSubtitle: 'Mostrar o logÃ³tipo do agente que executa a sessÃ£o.',
	          headerIdentityDisplayNoneTitle: 'Nenhum',
	          headerIdentityDisplayNoneSubtitle: 'ComeÃ§ar o cabeÃ§alho pelo tÃ­tulo da sessÃ£o.',
	          activeColorTitle: 'Cor ativa do tÃ­tulo',
	          activeColorSubtitle: 'Escolha quais sessÃµes usam a cor ativa do tÃ­tulo.',
	          activeColorActivityAndAttentionTitle: 'Atividade e atenÃ§Ã£o',
	          activeColorActivityAndAttentionSubtitle: 'Use a cor ativa para sessÃµes em andamento e sessÃµes que precisam de atenÃ§Ã£o.',
	          activeColorAttentionOnlyTitle: 'Apenas atenÃ§Ã£o',
	          activeColorAttentionOnlySubtitle: 'Use a cor ativa apenas para sessÃµes que precisam da sua atenÃ§Ã£o.',
	          activeColorAllActiveTitle: 'Todas as sessÃµes ativas',
	          activeColorAllActiveSubtitle: 'Use a cor ativa para cada sessÃ£o ativa e conectada.',
	          folderSortModeTitle: 'Ordem das pastas',
	          folderSortModeSubtitle: 'Escolha como pastas e sessÃµes compartilham a lista.',
	          folderSortModeFoldersFirstTitle: 'Pastas primeiro',
	          folderSortModeFoldersFirstSubtitle: 'Agrupe pastas acima das sessÃµes em cada workspace ou pasta.',
	          folderSortModeMixedTitle: 'Misturado com sessÃµes',
	          folderSortModeMixedSubtitle: 'Permita que pastas e sessÃµes mantenham uma ordem compartilhada exata.',
	          sectionModeTitle: 'SeÃ§Ãµes de sessÃµes',
	          sectionModeActivitySelectedSubtitle: 'Separe sessÃµes ativas e inativas',
	          sectionModeSingleSelectedSubtitle: 'Mostre uma Ãºnica seÃ§Ã£o de sessÃµes agrupada por workspace',
	          sectionModeActivityTitle: 'Ativas e inativas',
	          sectionModeActivitySubtitle: 'Separe sessÃµes por atividade antes de agrupÃ¡-las por workspace.',
	          sectionModeSingleTitle: 'Todas as sessÃµes juntas',
	          sectionModeSingleSubtitle: 'Use uma Ãºnica seÃ§Ã£o de sessÃµes e mantenha o agrupamento por workspace para cada sessÃ£o.',
	          workspacePathDisplayTitle: 'Nomes dos workspaces',
	          workspacePathDisplayNameSelectedSubtitle: 'Mostrar o nome da Ãºltima pasta por padrÃ£o',
	          workspacePathDisplayPathSelectedSubtitle: 'Mostrar o caminho completo do workspace',
	          workspacePathDisplayName: 'Nome da pasta',
	          workspacePathDisplayNameDescription: 'Use o Ãºltimo segmento do caminho, a menos que o workspace tenha sido renomeado.',
	          workspacePathDisplayPath: 'Caminho completo',
	          workspacePathDisplayPathDescription: 'Use o caminho formatado do workspace, a menos que ele tenha sido renomeado.',
	          workspaceFaviconsTitle: 'Favicons dos workspaces',
	          workspaceFaviconsEnabledSubtitle: 'Mostrar favicons detectados do projeto ao lado dos nomes dos workspaces',
	          workspaceFaviconsDisabledSubtitle: 'Ocultar favicons do projeto nos cabeÃ§alhos dos workspaces',
	          workspaceMachineSubtitlesTitle: 'Nomes de mÃ¡quina',
	          workspaceMachineSubtitlesEnabledSubtitle: 'Mostrar o nome da mÃ¡quina abaixo dos workspaces quando necessÃ¡rio',
	          workspaceMachineSubtitlesDisabledSubtitle: 'Ocultar nomes de mÃ¡quina dos cabeÃ§alhos dos workspaces',
	      },
	      mobileWorkspaceExperience: {
	          groupTitle: 'Ãrea de trabalho mÃ³vel',
	          groupFooter: 'Controla como as telas de sessÃ£o sÃ£o organizadas em celulares.',
	          title: 'Modo cockpit',
	          subtitle: 'Escolha o layout de telefone usado dentro das sessÃµes.',
	          options: {
	              cockpitTitle: 'Painel de controle',
	              cockpitSubtitle: 'Use abas inferiores para chat, arquivos, Git, abas e terminal.',
	              classicTitle: 'ClÃ¡ssico',
	              classicSubtitle: 'Use o layout de sessÃ£o anterior.',
	          },
	      },
	      cockpitSwipeNavigation: {
	          title: 'Deslizar entre sessÃµes',
	          enabledSubtitle: 'Deslize sobre a barra inferior para trocar de sessÃ£o',
	          disabledSubtitle: 'Deslizes na barra inferior nÃ£o trocam de sessÃ£o',
	      },
	      input: {
	          title: 'AparÃªncia da entrada',
	          footer: 'Configure a aparÃªncia da barra de entrada do agente.',
	      },
          detailedBehavior: {
              title: 'Comportamento detalhado da sessÃ£o',
              footer: 'Abra pÃ¡ginas focadas para compositor, limites do provedor, retomada e terminal.',
          },
          rootGroups: {
              launchDefaults: { title: 'PadrÃµes de nova sessÃ£o', footer: 'Escolha como novas sessÃµes comeÃ§am e quais escolhas sÃ£o lembradas.' },
              listOrganization: { title: 'OrganizaÃ§Ã£o da lista de sessÃµes', footer: 'Controle ordenaÃ§Ã£o, agrupamento, seÃ§Ãµes, sessÃµes inativas e padrÃµes do painel no desktop.' },
              rowDetails: { title: 'Detalhes das linhas de sessÃ£o', footer: 'Escolha quais rÃ³tulos e detalhes visuais aparecem em cada linha de sessÃ£o.' },
              activitySignals: { title: 'Sinais de atividade e status', footer: 'Controle como sessÃµes ativas, em execuÃ§Ã£o e que precisam de atenÃ§Ã£o sÃ£o destacadas.' },
              mobileLayout: { title: 'Layout mÃ³vel da sessÃ£o', footer: 'Escolha o layout de telefone usado dentro das sessÃµes. No modo cockpit, deslizar para a esquerda ou para a direita sobre a barra inferior vai para a prÃ³xima sessÃ£o ou a anterior, na ordem da lista que vocÃª viu por Ãºltimo.' },
              agentPersonalization: { title: 'InstruÃ§Ãµes de prompt do agente', footer: 'Controle instruÃ§Ãµes que pedem aos agentes para nomear sessÃµes e sugerir respostas.' },
          },
          composer: {
              title: 'Compositor e envio',
              entrySubtitle: 'Enter para enviar, histÃ³rico, aparÃªncia do compositor e envio com agente ocupado.',
          },
          providerLimits: {
              title: 'Limites e uso do provedor',
              entrySubtitle: 'RecuperaÃ§Ã£o de limite de uso e medidor de uso ao lado do compositor.',
          },
          resume: {
              title: 'Retomada e transferÃªncia',
              entrySubtitle: 'Retomada por replay do transcript e padrÃµes para mover sessÃµes entre mÃ¡quinas.',
          },
          runtime: {
              title: 'Runtime e terminal',
              entrySubtitle: 'Tmux, janelas do Windows Terminal e compatibilidade do Terminal Connect.',
          },
      banners: {
          title: 'Avisos',
          footer: 'Os avisos acima do campo de mensagem podem ser recolhidos num emblema de estado. Escolha se isso fica memorizado.',
          rememberVisibilityTitle: 'Memorizar a visibilidade dos avisos',
          rememberVisibilitySubtitle: 'Os avisos que fechar continuam ocultos em todas as sessÃµes neste dispositivo.',
          resetHiddenTitle: 'Mostrar todos os avisos ocultos',
          resetHiddenSubtitle: 'Limpe os avisos ocultos neste dispositivo.',
      },
      inputBehavior: {
          keepFocusTitle: "Manter o editor em foco ao enviar",
          keepFocusSubtitle: "PermaneÃ§a no campo de mensagem para escrever a prÃ³xima em seguida.",
          typeToFocusTitle: "Escrever de qualquer lugar",
          typeToFocusSubtitle: "Comece a digitar fora de um campo de texto para ir ao campo de mensagem.",
          title: 'Comportamento da entrada',
          footer: 'Configure enviar com Enter e o comportamento do histÃ³rico de mensagens.',
          enterToSendEnabledNativeSubtitle: 'Pressione Enter para enviar',
      },
      windows: {
          title: 'Windows',
          defaultModeTitle: 'Modo remoto padrÃ£o do Windows',
          windowNameTitle: 'Nome da janela do Windows Terminal',
          windowNamePlaceholder: 'happier',
          windowNameHint: 'SessÃµes abertas no Windows Terminal usam esta janela nomeada para que novas sessÃµes possam aparecer como abas.',
      },
      advanced: {
          title: 'AvanÃ§ado',
      },
      messageSending: {
        inactiveResumePolicyTitle: "Retomada automÃ¡tica apÃ³s o envio",
        inactiveResumePolicySubtitle: "Escolha o que o Happier deve fazer apÃ³s enviar para uma sessÃ£o inativa.",
        inactiveResumePolicy: {
          whenAvailableTitle: "Agora ou quando a mÃ¡quina voltar",
          whenAvailableSubtitle: "Retomar imediatamente se estiver acessÃ­vel; caso contrÃ¡rio, processar quando o daemon se reconectar.",
          onlineOnlyTitle: "Somente se a mÃ¡quina estiver online",
          onlineOnlySubtitle: "Tentar uma vez ao enviar. Se indisponÃ­vel, manter a mensagem na fila.",
          manualTitle: "Nunca automaticamente",
          manualSubtitle: "Sempre manter as mensagens na fila atÃ© vocÃª retomar a sessÃ£o.",
        },
        title: "Envio de mensagens",
        footer: 'Escolha o que acontece quando vocÃª envia uma mensagem enquanto o agente trabalha.',
        busySend: {
          addToTurnTitle: 'Inserir no turno atual',
          addToTurnSubtitle: 'O agente lÃª na hora e continua trabalhando, como digitar no prÃ³prio terminal dele. Se nÃ£o puder aceitar no meio do turno, a mensagem espera em Pendentes atÃ© o turno terminar.',
          waitForTurnTitle: 'Enfileirar atÃ© o turno terminar',
          waitForTurnSubtitle: 'MantÃ©m a mensagem em Pendentes, onde vocÃª pode editÃ¡-la ou reordenÃ¡-la, e envia quando o turno terminar.',
          interruptTitle: 'Interromper e enviar',
          interruptSubtitle: 'Para o que o agente estÃ¡ fazendo e envia a mensagem na hora.',
        },
        inactiveSessionsTitle: 'SessÃµes inativas',
        inactiveSessionsFooter: 'Vale quando vocÃª envia para uma sessÃ£o cujo agente parou ou cuja mÃ¡quina estÃ¡ offline.',
        pendingDrainModeTitle: "Processamento da fila pendente",
        pendingDrainModeFooter:
          "Escolha se o agente pega uma mensagem por vez quando fica pronto ou agrupa toda a fila pendente.",
        pendingDrainMode: {
          oneAtATimeTitle: "Uma mensagem por vez",
          oneAtATimeSubtitle:
            "Processa apenas a prÃ³xima mensagem pendente sempre que o agente fica pronto.",
          drainAllTitle: "Esvaziar todas as pendentes",
          drainAllSubtitle:
            "Processa todas as mensagens enfileiradas juntas no prÃ³ximo ponto de prontidÃ£o (comportamento legado).",
        },
        pendingDeliveryTimingTitle: "Tempo da fila pendente",
        pendingDeliveryTimingFooter:
          "Escolha se as mensagens pendentes sÃ£o enviadas quando a resposta principal estiver pronta ou aguardam atÃ© toda atividade de runtime acompanhada ficar inativa.",
        pendingDeliveryTiming: {
          afterForegroundReadyTitle: "Depois da resposta principal",
          afterForegroundReadySubtitle:
            "Envia mensagens pendentes assim que o agente puder aceitar o prÃ³ximo turno.",
          afterRuntimeIdleTitle: "Quando o runtime estiver inativo",
          afterRuntimeIdleSubtitle:
            "MantÃ©m mensagens pendentes aguardando enquanto ainda houver atividade de runtime acompanhada.",
        },
        nonSteerablePromptTitle: 'Quando uma mensagem nÃ£o pode direcionar o turno ativo',
        nonSteerablePromptFooter: 'MudanÃ§as do modo de permissÃµes e /clear ou /compact nÃ£o podem ser aplicadas no meio do turno. Escolha o que o Happier faz com essas mensagens enquanto o agente estÃ¡ ocupado.',
        nonSteerablePrompt: {
          askTitle: 'Perguntar sempre',
          askSubtitle: 'Oferecer âInterromper e enviar agoraâ ou âColocar na fila para depois do turnoâ.',
          queueSilentlyTitle: 'Enfileirar silenciosamente',
          queueSilentlySubtitle: 'Colocar a mensagem em Pendentes sem perguntar.',
          offTitle: 'Desativado (legado)',
          offSubtitle: 'Enviar como antes mesmo que a mudanÃ§a nÃ£o possa ser aplicada no meio do turno.',
        },
      },
      usageLimitRecovery: {
        title: "RecuperaÃ§Ã£o de limite de uso",
        footer:
          "Escolha o que o Happier faz quando um provedor pede para esperar antes de continuar.",
        modeTitle: "Quando um limite de uso Ã© atingido",
        askTitle: "Perguntar sempre",
        askSubtitle: "Mostra aÃ§Ãµes da sessÃ£o antes de esperar ou tentar novamente.",
        askSelectedSubtitle: "Perguntar antes de esperar ou tentar novamente.",
        autoWaitTitle: "Continuar automaticamente",
        autoWaitSubtitle:
          "Esperar e retomar quando o provedor informar que o uso estÃ¡ disponÃ­vel novamente.",
        autoWaitSelectedSubtitle: "Esperar e retomar automaticamente.",
        resumePromptTitle: "Prompt de continuaÃ§Ã£o",
        resumePromptStandardTitle: "Enviar prompt de continuaÃ§Ã£o",
        resumePromptStandardSubtitle:
          "ApÃ³s a recuperaÃ§Ã£o, pedir ao provedor que continue a partir do contexto interrompido.",
        resumePromptStandardSelectedSubtitle:
          "Enviar um prompt de continuaÃ§Ã£o apÃ³s a recuperaÃ§Ã£o.",
        resumePromptOffTitle: "NÃ£o enviar automaticamente",
        resumePromptOffSubtitle:
          "Deixar a sessÃ£o aguardando entrada manual apÃ³s a recuperaÃ§Ã£o.",
        resumePromptOffSelectedSubtitle:
          "Aguardar entrada manual apÃ³s a recuperaÃ§Ã£o.",
        resumePromptCustomTitle: "Enviar prompt personalizado",
        resumePromptCustomSubtitle:
          "ApÃ³s a recuperaÃ§Ã£o, enviar seu prÃ³prio prompt de continuaÃ§Ã£o.",
        resumePromptCustomSelectedSubtitle:
          "Enviar um prompt de continuaÃ§Ã£o personalizado apÃ³s a recuperaÃ§Ã£o.",
        customResumePromptTitle: "Prompt de continuaÃ§Ã£o personalizado",
        customResumePromptPlaceholder: "Continue de onde parou.",
      },
      providerUsageGauge: {
          numberTitle: "NÃºmero no centro dos anÃ©is",
          numberSubtitle: "Escolha o limite para o nÃºmero nos anÃ©is. Se indisponÃ­vel, serÃ¡ usado o limite mais restritivo.",
        title: "Uso do provedor",
        footer:
          "Escolha os indicadores do editor para todas as contas. Eles respeitam os limites selecionados em cada pool. Os favoritos adicionam indicadores para a conta ativa.",
        visibilityTitle: "Mostrar medidor de uso do provedor",
        visibilityEnabledSubtitle:
          "Mostra a cota restante do provedor ao lado do compositor quando disponÃ­vel.",
        visibilityHiddenSubtitle: "Oculta a cota do provedor no compositor.",
        windowTitle: "Janelas dos indicadores",
        labelsTitle: 'Mostrar etiquetas de uso',
        labelsSubtitle: 'Identificar os indicadores de contexto e do provedor.',
        windowMostConstrainedTitle: "Mais limitada",
        windowMostConstrainedSubtitle:
          "Mostra a janela de cota confiÃ¡vel com menos cota restante.",
        windowDailyTitle: "DiÃ¡ria",
        windowDailySubtitle: "Prefere a janela de cota diÃ¡ria.",
        windowWeeklyTitle: "Semanal",
        windowWeeklySubtitle: "Prefere a janela de cota semanal.",
        windowSessionTitle: "Janela curta",
        windowSessionSubtitle: "Mostrar janelas curtas de cota, como um limite de cinco horas.",
        windowPrimaryTitle: "PrimÃ¡ria",
        windowPrimarySubtitle: "Prefere a janela de cota primÃ¡ria do provedor.",
        windowSecondaryTitle: "SecundÃ¡ria",
        windowSecondarySubtitle: "Prefere a janela de cota secundÃ¡ria do provedor.",
      },
      thinking: {
        title: "Pensamento",
        footer:
          "Controla como as mensagens de pensamento do agente aparecem na transcriÃ§Ã£o da sessÃ£o.",
          displayModeTitle: "ExibiÃ§Ã£o do pensamento",
          displayMode: {
            inlineSummaryTitle: "Em linha (resumo)",
            inlineSummarySubtitle: "Mostra um resumo de uma linha; toque para expandir.",
            inlineTitle: "Em linha (completo)",
            inlineSubtitle: "Mostra a mensagem de pensamento completa diretamente na transcriÃ§Ã£o.",
            toolTitle: "CartÃ£o de ferramenta",
            toolSubtitle:
              "Mostrar mensagens de pensamento como um cartÃ£o de ferramenta de RaciocÃ­nio.",
            hiddenTitle: "Oculto",
            hiddenSubtitle: "Ocultar mensagens de pensamento da transcriÃ§Ã£o.",
          },
              inlineChromeTitle: "CartÃµes de pensamento",
              inlineChromeSubtitle: "Mostra o pensamento em linha com um fundo de cartÃ£o sutil.",
        },
      toolRendering: {
        title: "RenderizaÃ§Ã£o de ferramentas",
          footer:
            "Controla quanto detalhe de ferramenta Ã© mostrado na linha do tempo da sessÃ£o. Ã uma preferÃªncia de UI; nÃ£o altera o comportamento do agente.",
          defaultToolDetailLevelTitle: "NÃ­vel de detalhe padrÃ£o",
          expandedToolDetailLevelTitle: "NÃ­vel de detalhe ao expandir",
          cardTapActionTitle: "AÃ§Ã£o ao tocar",
          timelineChrome: {
            title: "Estilo de ferramentas na linha do tempo",
            cardsTitle: "CartÃµes",
          cardsSubtitle:
            "CartÃµes de ferramentas com conteÃºdo inline (com base no nÃ­vel de detalhe).",
          activityFeedTitle: "Feed de ferramentas",
          activityFeedSubtitle:
            "Linhas compactas otimizadas para alta densidade de ferramentas.",
        },
        cardDensity: {
          title: "Densidade dos cartÃµes",
          comfortableTitle: "ConfortÃ¡vel",
          comfortableSubtitle: "Mais espaÃ§amento e separaÃ§Ã£o mais clara.",
          compactTitle: "Compacto",
          compactSubtitle: "CabeÃ§alhos mais enxutos e menos padding.",
        },
        activityFeed: {
          defaultDetailTitle: "Detalhe padrÃ£o (feed de ferramentas)",
          expandedDetailTitle: "Detalhe expandido (feed de ferramentas)",
          tapActionTitle: "AÃ§Ã£o ao tocar (feed de ferramentas)",
          tapAction: {
            expandTitle: "Expandir",
            expandSubtitle: "Toque expande ou recolhe detalhes inline.",
            openTitle: "Abrir",
            openSubtitle: "Toque abre a tela de visÃ£o completa da ferramenta.",
          },
          defaultExpandedTitle: "Expandido por padrÃ£o",
          defaultExpandedSubtitle:
            "Expandir linhas de ferramentas por padrÃ£o no feed de ferramentas.",
        },
        localControlDefaultTitle: "PadrÃ£o (controle local)",
        showDebugByDefaultTitle: "Mostrar debug por padrÃ£o",
        showDebugByDefaultSubtitle:
          "Expandir automaticamente payloads brutos na visÃ£o completa da ferramenta.",
      },
      transcript: {
        title: "TranscriÃ§Ã£o",
        entrySubtitle: "Abrir configuraÃ§Ãµes da transcriÃ§Ã£o",
        footer:
          "Personalize como os chats sÃ£o exibidos e como a transcriÃ§Ã£o se comporta.",
        codeDiffs: 'CÃ³digo e diffs',
        codeDiffsFooter: 'Configure como o cÃ³digo e o conteÃºdo de diff sÃ£o exibidos na transcriÃ§Ã£o.',
        layoutTitle: "DisposiÃ§Ã£o",
        layoutFooter:
          "Escolha entre uma transcriÃ§Ã£o linear e o agrupamento por turnos.",
        layoutPickerTitle: "Layout da transcriÃ§Ã£o",
        messageTimestampsTitle: "Mostrar hora e data abaixo das mensagens",
        messageTimestampsSubtitle:
          "Exibe o carimbo de data e hora de cada mensagem do usuÃ¡rio e do assistente abaixo da mensagem.",
        messageTimestamps: {
          hoverWebHiddenMobileTitle: "Ao passar o mouse na web, oculto no celular",
          hoverWebHiddenMobileSubtitle:
            "Mostrar carimbos de data e hora com as aÃ§Ãµes da mensagem na web e ocultÃ¡-los no celular.",
          hoverWebAlwaysMobileTitle: "Ao passar o mouse na web, sempre no celular",
          hoverWebAlwaysMobileSubtitle:
            "Mostrar carimbos de data e hora com as aÃ§Ãµes da mensagem na web e mantÃª-los visÃ­veis no celular.",
          alwaysTitle: "Sempre visÃ­vel",
          alwaysSubtitle: "Sempre mostrar carimbos de data e hora abaixo das mensagens da transcriÃ§Ã£o.",
          neverTitle: "Nunca",
          neverSubtitle: "Ocultar carimbos de data e hora abaixo das mensagens da transcriÃ§Ã£o.",
        },
        messageActions: {
          groupTitle: 'AÃ§Ãµes de mensagem',
          groupFooter: 'Configure a seleÃ§Ã£o de mensagens e as aÃ§Ãµes de encaminhamento na transcriÃ§Ã£o.',
          selectionEnabled: {
            title: 'Ativar seleÃ§Ã£o de mensagens',
            subtitle: 'Mostrar um Ã­cone de seleÃ§Ã£o sob as mensagens para copiar ou encaminhar em lote',
          },
          sendToSessionEnabled: {
            title: 'Ativar Enviar para sessÃ£o',
            subtitle: 'Mostrar uma aÃ§Ã£o de envio em lote que adiciona as mensagens selecionadas ao rascunho de outra sessÃ£o',
          },
          template: {
            title: 'Modelo para enviar Ã  sessÃ£o',
            subtitle: 'Use {{MESSAGES}}, {{SELECTED_COUNT}} e {{SOURCE_SESSION_NAME}} como placeholders',
            placeholder: '{{MESSAGES}}',
            warningMissingPlaceholder: 'Dica: adicione {{MESSAGES}} para controlar onde as mensagens selecionadas aparecem',
          },
          bulkCopyFormat: {
            title: 'Formato de cÃ³pia',
            subtitle: 'Como formatar mensagens copiadas',
            markdownLabeled: 'Markdown com rÃ³tulos de funÃ§Ã£o (recomendado)',
            plain: 'Texto simples',
          },
        },
        layout: {
          linearTitle: "Lista",
          linearSubtitle: "Mostrar mensagens como uma lista plana.",
          turnsTitle: "Turnos",
          turnsSubtitle: "Agrupar mensagens em turnos usuÃ¡rio/assistente.",
        },
        toolCallsGroupTitle: "Agrupar chamadas de ferramenta",
        toolCallsGroupSubtitle:
          "Compactar chamadas de ferramenta em uma seÃ§Ã£o de chamadas de ferramenta dentro de cada turno.",
        toolCallsGroupBackgroundTitle: "Fundo do grupo de chamadas",
        toolCallsGroupBackgroundSubtitle:
          "Mostrar um fundo atrÃ¡s de grupos de chamadas no modo de feed de ferramentas.",
        toolAppearanceTitle: "AparÃªncia das ferramentas",
        toolAppearanceSubtitle:
          "Personalize como as ferramentas aparecem na transcriÃ§Ã£o.",
        motionTitle: "Movimento",
        motionFooter: "Controle animaÃ§Ãµes na transcriÃ§Ã£o.",
        motionPickerTitle: "AnimaÃ§Ãµes",
        motion: {
          offTitle: "Desativado",
          offSubtitle: "Desativar animaÃ§Ãµes da transcriÃ§Ã£o.",
          subtleTitle: "Sutil (padrÃ£o)",
          subtleSubtitle: "Movimento mÃ­nimo e rÃ¡pido para novas atividades.",
          fullTitle: "Completo",
          fullSubtitle: "Movimento e transiÃ§Ãµes mais expressivos.",
        },
        advancedMotionTitle: "Movimento avanÃ§adoâ¦",
        advancedMotionSubtitle:
          "Ajuste janela de frescor e alternÃ¢ncias de animaÃ§Ã£o.",
        scrollTitle: "Rolagem",
        scrollFooter:
          "Controle o fixar no final e o comportamento de pular para o final.",
          scrollPinTitle: "Fixar no final",
          scrollPinSubtitle: "Seguir novas mensagens enquanto vocÃª estiver no final.",
          jumpToBottomTitle: "Pular para o final",
          jumpToBottomButtonLabel: "Pular para o final",
          jumpToBottomButtonNewActivityLabel: ({ count }: { count: number }) => `${count} ${count === 1 ? "novo item de atividade" : "novos itens de atividade"}, pular para o final`,
          jumpToBottomSubtitle:
            "Mostrar um botÃ£o quando vocÃª rolar para cima e novas atividades chegarem.",
            advancedScrollTitle: "Rolagem avanÃ§adaâ¦",
          advancedScrollSubtitle: "Ajuste limites e contadores.",
          advancedTitle: "AvanÃ§adoâ¦",
          advancedSubtitle: "Controles de desempenho e depuraÃ§Ã£o.",
          advanced: {
            turnGroupingTitle: "Agrupamento por turnos",
            turnGroupingFooter:
            "Controla como os grupos de chamadas de ferramenta sÃ£o formados dentro dos turnos.",
            performanceTitle: "Desempenho",
            performanceFooter: "Controles de desempenho para streaming e listas.",
            coalesceEnabledTitle: "Agrupar atualizaÃ§Ãµes em streaming",
            coalesceEnabledSubtitle:
              "Agrupa atualizaÃ§Ãµes de socket para manter a rolagem fluida.",
            coalesceWindowTitle: "Janela de agrupamento",
            coalesceWindowSubtitle: ({ value }: { value: string }) => `Atual: ${value}ms`,
            coalesceWindowPromptTitle: "Janela de agrupamento (ms)",
            coalesceWindowPromptBody:
              "Defina com que frequÃªncia as atualizaÃ§Ãµes agrupadas sÃ£o aplicadas ao store.",
            coalesceMaxBatchTitle: "Tamanho mÃ¡ximo do lote",
            coalesceMaxBatchSubtitle: ({ value }: { value: string }) => `Atual: ${value}`,
            coalesceMaxBatchPromptTitle: "Tamanho mÃ¡ximo do lote",
            coalesceMaxBatchPromptBody:
              "Defina um limite superior de mensagens aplicadas em um Ãºnico flush.",
            streamingPartialOutputTitle: "Mostrar saÃ­da parcial em streaming",
            streamingPartialOutputSubtitle:
              "Quando desativado, as mensagens do assistente sÃ³ aparecem apÃ³s a conclusÃ£o.",
            thinkingPulseStaleTitle: "Janela de expiraÃ§Ã£o do pensamento",
            thinkingPulseStaleSubtitle: ({ value }: { value: string }) => `Atual: ${value}ms`,
            thinkingPulseStalePromptTitle: "Janela de expiraÃ§Ã£o do pensamento (ms)",
            thinkingPulseStalePromptBody:
              "Oculta o pensamento ativo apÃ³s este tempo sem atualizaÃ§Ãµes.",
          toolCallsStrategyTitle: "EstratÃ©gia de agrupamento de chamadas",
          toolCallsStrategy: {
            consecutiveTitle: "Ferramentas consecutivas (padrÃ£o)",
            consecutiveSubtitle:
              "Agrupar apenas chamadas consecutivas em chamadas de ferramenta.",
            allToolsTitle: "Todas as ferramentas no turno",
            allToolsSubtitle:
              "Agrupar todas as ferramentas de um turno em uma Ãºnica seÃ§Ã£o de chamadas de ferramenta.",
          },
            toolCallsCollapsedPreviewCountTitle: "PrÃ©via (recolhido)",
            toolCallsCollapsedPreviewCountSubtitle: ({ value }: { value: string }) => `Mostrar as Ãºltimas ${value} ferramentas quando Chamadas de ferramenta estiver recolhida.`,
            toolCallsCollapsedPreviewCount: {
              offTitle: "Desativado",
              offSubtitle: "Mostrar apenas o cabeÃ§alho de chamadas de ferramenta.",
              oneTitle: "1 ferramenta",
              oneSubtitle: "Mostrar a ferramenta mais recente como linha de prÃ©via.",
              twoTitle: "2 ferramentas",
              twoSubtitle: "Mostrar as 2 ferramentas mais recentes como linhas de prÃ©via.",
              threeTitle: "3 ferramentas",
              threeSubtitle: "Mostrar as 3 ferramentas mais recentes como linhas de prÃ©via.",
              countTitle: ({ value }: { value: string }) => `${value} ferramentas`,
              countSubtitle: ({ value }: { value: string }) =>
                `Mostrar as ${value} ferramentas mais recentes como linhas de prÃ©via.`,
            },
          motionTitle: "Movimento (avanÃ§ado)",
          motionFooter:
            "As animaÃ§Ãµes sÃ£o limitadas pelo frescor para manter o histÃ³rico estÃ¡vel.",
          freshnessTitle: "Janela de frescor",
          freshnessSubtitle: ({ value }: { value: string }) => `Atual: ${value}ms`,
          freshnessPromptTitle: "Janela de frescor (ms)",
          freshnessPromptBody:
            "Defina por quanto tempo novos itens ficam âfrescosâ para animaÃ§Ãµes.",
          animateNewItemsTitle: "Animar novos itens",
          animateNewItemsSubtitle:
            "Animar novas mensagens e ferramentas recebidas por streaming.",
          animateToolExpandCollapseTitle:
            "Animar expandir/recolher ferramentas",
          animateToolExpandCollapseSubtitle:
            "Animar transiÃ§Ãµes inline de expandir/recolher.",
          animateToolExpandCollapseFreshOnlyTitle:
            "Expandir/recolher apenas frescos",
          animateToolExpandCollapseFreshOnlySubtitle:
            "Animar expandir/recolher apenas para ferramentas frescas.",
          animateThinkingTitle: "Animar pensamento",
          animateThinkingSubtitle:
            "Animar mensagens de pensamento em streaming quando visÃ­veis.",
          scrollTitle: "Rolagem (avanÃ§ado)",
          scrollFooter:
            "Ajuste limites de fixaÃ§Ã£o e comportamento de pulo.",
          pinOffsetTitle: "Limite de offset fixado",
          pinOffsetSubtitle: ({ value }: { value: string }) => `Atual: ${value}px`,
          pinOffsetPromptTitle: "Limite de offset fixado (px)",
          pinOffsetPromptBody:
            "Defina a distÃ¢ncia do final que ainda conta como fixado.",
          autoFollowTitle: "Acompanhar automaticamente quando fixado",
          autoFollowSubtitle:
            "Quando fixado, acompanhar automaticamente novas atividades.",
          jumpMinNewCountTitle: "MÃ­nimo de novos para o botÃ£o",
          jumpMinNewCountSubtitle: ({ value }: { value: string }) => `Atual: ${value}`,
          jumpMinNewCountPromptTitle: "MÃ­nimo de novos (botÃ£o)",
          jumpMinNewCountPromptBody:
            "Mostrar o botÃ£o de pular para o final somente apÃ³s este nÃºmero de novos itens.",
          jumpAnimateScrollTitle: "Animar pulo para o final",
          jumpAnimateScrollSubtitle:
            "Animar a rolagem ao pular para o final.",
        },
      },
        toolDetailOverrides: {
          title: "SubstituiÃ§Ãµes de detalhe de ferramenta",
          entrySubtitle: "Substituir ferramentas individuais",
          footer:
            "Substitua o nÃ­vel de detalhe para ferramentas especÃ­ficas. As substituiÃ§Ãµes se aplicam ao nome canÃ´nico da ferramenta (V2) apÃ³s a normalizaÃ§Ã£o legada.",
          expandedTitle: "SubstituiÃ§Ãµes de detalhe expandido",
          expandedFooter: "Substitua o nÃ­vel de detalhe expandido para ferramentas especÃ­ficas.",
        },
      permissions: {
        title: "PermissÃµes",
        entrySubtitle: "Abrir configuraÃ§Ãµes de permissÃµes",
        footer:
          "Configure permissÃµes padrÃ£o e como as mudanÃ§as se aplicam Ã s sessÃµes em execuÃ§Ã£o.",
        promptSurfaceTitle: "SolicitaÃ§Ãµes de permissÃ£o",
        promptSurfaceFooter:
          "Escolha onde os pedidos de aprovaÃ§Ã£o aparecem durante uma sessÃ£o.",
        applyChangesFooter:
          "Escolha quando as mudanÃ§as de permissÃ£o entram em vigor para sessÃµes em execuÃ§Ã£o.",
        backendFooter:
          "Defina o modo de permissÃ£o padrÃ£o usado ao iniciar sessÃµes com este backend.",
        defaultPermissionModeTitle: "Modo de permissÃ£o padrÃ£o",
        promptSurface: {
          composerTitle: "Perto do compositor (recomendado)",
          composerSubtitle: "Mostrar cartÃµes ricos perto do input.",
          transcriptTitle: "Na transcriÃ§Ã£o",
          transcriptSubtitle:
            "Mostrar prompts de permissÃ£o dentro das mensagens de ferramenta.",
          bothTitle: "Ambos",
          bothSubtitle:
            "Mostrar perto do compositor e dentro da transcriÃ§Ã£o.",
        },
        applyTiming: {
          immediateTitle: "Aplicar imediatamente",
          nextPromptTitle: "Aplicar na prÃ³xima mensagem",
        },
      },
      subAgentGuidanceEntry: {
        openSubtitle: "Abrir configuraÃ§Ãµes de sub-agente",
      },
      handoff: settingsSessionHandoffTranslationExtensions.pt,
      sessionCreation: {
        title: "Modal de nova sessÃ£o",
        footer: "Escolha como o modal de nova sessÃ£o abre e como os atalhos do projeto o preparam.",
        modalModeTitle: "Modo do modal de nova sessÃ£o",
        modalModeSimpleTitle: "Simples",
        modalModeSimpleSubtitle: "Abre o modal compacto centrado no compositor.",
        modalModeWizardTitle: "Assistente",
        modalModeWizardSubtitle: "Abre a configuraÃ§Ã£o guiada com seletores separados.",
        wizardModeTitle: "Modo assistente",
        wizardModeEnabledSubtitle: "Abre a configuraÃ§Ã£o guiada com seletores separados.",
        wizardModeDisabledSubtitle: "Usa o modal compacto centrado no compositor.",
        rememberLastProjectSelectionsTitle: "Lembrar as Ãºltimas seleÃ§Ãµes de sessÃ£o do projeto",
        rememberLastProjectSelectionsEnabledSubtitle:
          "Os atalhos do projeto reutilizam a mÃ¡quina, pasta, motor, modelo e opÃ§Ãµes da sessÃ£o mais recente.",
        rememberLastProjectSelectionsDisabledSubtitle:
          "Os atalhos do projeto sÃ³ preselecionam a mÃ¡quina e a pasta do projeto.",
        rememberLastEngineSelectionsTitle: "Lembrar o Ãºltimo modelo e opÃ§Ãµes de cada motor",
        rememberLastEngineSelectionsEnabledSubtitle:
          "Novas sessÃµes restauram o Ãºltimo modelo, modo e opÃ§Ãµes de motor selecionados nesta conta.",
        rememberLastEngineSelectionsDisabledSubtitle:
          "Novas sessÃµes usam os padrÃµes, a menos que um atalho de projeto ou rascunho forneÃ§a uma configuraÃ§Ã£o.",
        wizardSettingsTitle: "Assistente de nova sessÃ£o",
        wizardSettingsSubtitle: "Escolha se cada seletor do assistente aparece como lista ou menu suspenso.",
        wizardDispositionTitle: "DisposiÃ§Ã£o do assistente",
        wizardDispositionSubtitle: "Escolha quais seletores do assistente aparecem como listas ou menus suspensos.",
        wizardLayoutTitle: "Layout do assistente",
        wizardLayoutFooter: "Controla como as seÃ§Ãµes do assistente sÃ£o organizadas em telas largas.",
        wizardColumnsTitle: "Layout em duas colunas",
        wizardColumnsEnabledSubtitle: "Coloca seletores relacionados lado a lado em telas largas.",
        wizardColumnsDisabledSubtitle: "Empilha todos os seletores do assistente em uma coluna.",
        defaultWorktreeTitle: "Criar um worktree para novas sessÃµes",
        defaultWorktreeEnabledSubtitle: "Inicie cada nova sessÃ£o Git em um novo worktree.",
        defaultWorktreeDisabledSubtitle: "Inicie novas sessÃµes Git na pasta selecionada.",
        wizardPresentationTitle: "Layout dos seletores do assistente",
        wizardPresentationFooter:
          "Auto mantÃ©m seÃ§Ãµes curtas como listas e muda seÃ§Ãµes longas para menus suspensos pesquisÃ¡veis.",
        wizardPresentationAutoTitle: "Auto",
        wizardPresentationAutoSubtitle:
          "Deixe o Happier escolher o melhor layout para a quantidade de conteÃºdo.",
        wizardPresentationListTitle: "Lista",
        wizardPresentationListSubtitle: "Mostre todas as linhas diretamente no assistente.",
        wizardPresentationDropdownTitle: "Menu suspenso",
        wizardPresentationDropdownSubtitle: "Mostre uma linha compacta que abre o seletor completo.",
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
        title: "PermissÃµes padrÃ£o",
        footer:
          "Aplica-se ao iniciar uma nova sessÃ£o. Perfis podem sobrescrever opcionalmente.",
        applyPermissionChangesTitle: "Aplicar mudanÃ§as de permissÃ£o",
        applyPermissionChangesImmediateSubtitle:
          "Aplicar imediatamente para sessÃµes em execuÃ§Ã£o (atualiza metadados da sessÃ£o).",
        applyPermissionChangesNextPromptSubtitle: "Aplicar somente na prÃ³xima mensagem.",
      },
          defaultStorage: {
              title: 'Tipo de sessÃ£o padrÃ£o',
              footer: 'Escolha se novas sessÃµes comeÃ§am como sessÃµes do Happier ou sessÃµes diretas apoiadas pelo provedor.',
              globalTitle: 'PadrÃ£o global',
              persistedSubtitle: 'Armazene novas sessÃµes no Happier e sincronize-as entre dispositivos por padrÃ£o.',
              directSubtitle: 'Inicie sessÃµes diretas vinculadas Ã  mÃ¡quina quando o provedor oferecer suporte.',
              globalSubtitle: ({ label }: { label: string }) => `PadrÃ£o global: ${label}`,
              useGlobalDefault: 'Usar padrÃ£o global',
              currently: ({ label }: { label: string }) => `Atual: ${label}`,
          },
      replayResume: {
        title: "Retomada por replay",
        footer:
          "Quando a retomada do fornecedor nÃ£o estiver disponÃ­vel, opcionalmente repita mensagens recentes da transcriÃ§Ã£o em uma nova sessÃ£o como contexto.",
        enabledTitle: "Ativar retomada por replay",
        enabledSubtitleOn:
          "Oferecer retomada por replay quando a retomada do fornecedor nÃ£o estiver disponÃ­vel.",
        enabledSubtitleOff: "NÃ£o oferecer retomada por replay.",
        strategyTitle: "EstratÃ©gia de replay",
        strategy: {
          recentTitle: "Mensagens recentes",
          recentSubtitle: "Usar apenas as mensagens mais recentes da transcriÃ§Ã£o.",
          summaryRecentTitle: "Resumo + recentes (experimental)",
          summaryRecentSubtitle:
            "Incluir um resumo curto e mensagens recentes (melhor esforÃ§o).",
        },
        summaryRunner: {
          title: "Gerador de resumos (sob demanda)",
          backendTitle: "Motor",
          backendPlaceholder: "claude (ex.)",
          searchBackendsPlaceholder: "Buscar backendsâ¦",
          modelTitle: "Modelo (LLM)",
          modelPlaceholder: "default (ex.)",
          searchModelsPlaceholder: "Buscar modelosâ¦",
          notSet: "NÃ£o definido",
          customTitle: "Personalizado",
          customBackendIdSubtitle: "Informe um id de backend (ex.: claude).",
          customModelIdSubtitle: "Informe um id de modelo (ex.: default).",
          requiresModelNotice: "Escolha abaixo um modelo de resumo. Sem ele, o replay usa apenas as mensagens recentes.",
          requiresExecutionRunsNotice: "Resumos precisam de execuÃ§Ãµes, que estÃ£o desativadas nesta conta. O replay usarÃ¡ apenas as mensagens recentes.",
        },
        recentMessagesTitle: "Mensagens recentes a incluir",
        recentMessagesPlaceholder: "16",
        maxSeedCharsTitle: "Limite de seed (caracteres)",
        maxSeedCharsPlaceholder: "50000",
        maxSeedCharsRange: ({ min, max }: { min: number; max: number }) => `Entre ${min} e ${max} caracteres. Um nÃºmero fora deste intervalo Ã© guardado como o limite mais prÃ³ximo.`,
      },
      toolDetailLevel: {
        titleOnlyTitle: "Somente tÃ­tulo",
        titleOnlySubtitle:
          "Mostrar apenas o nome da ferramenta na linha do tempo (sem subtÃ­tulo, sem corpo).",
        compactTitle: "Compacto",
        compactSubtitle: "Mostrar o nome da ferramenta + um subtÃ­tulo curto na mesma linha (sem corpo).",
        summaryTitle: "Resumo",
        summarySubtitle: "Mostrar um resumo compacto e seguro na linha do tempo.",
        fullTitle: "Completo",
        fullSubtitle: "Mostrar detalhes completos em linha na linha do tempo.",
        defaultTitle: "PadrÃ£o",
        defaultSubtitle: "Usar o padrÃ£o global.",
          styleDefaultTitle: "PadrÃ£o (recomendado)",
          styleDefaultSubtitle: "CartÃµes: Resumo. Feed de ferramentas: Compacto.",
          expandedStyleDefaultTitle: "PadrÃ£o (recomendado)",
          expandedStyleDefaultSubtitle: "CartÃµes: Completo. Feed de ferramentas: Resumo.",
      },
      terminalConnect: {
        title: "ConexÃ£o do terminal",
        legacySecretExportTitle: "ExportaÃ§Ã£o de segredo legado (compatibilidade)",
        legacySecretExportEnabledSubtitle:
          "Ativado: exporta seu segredo legado de conta para o terminal para que terminais antigos possam conectar. NÃ£o recomendado.",
        legacySecretExportDisabledSubtitle:
          "Desativado (recomendado): provisione terminais apenas com a chave de conteÃºdo (Terminal Connect V2).",
      },
  },
  windowsRemoteSessionLaunchMode: {
    hidden: "Oculto",
    shortHidden: "Oculto",
    hiddenSubtitle: "Inicia a sessÃ£o em segundo plano sem abrir uma janela de terminal.",
    windowsTerminal: "Windows Terminal",
    shortWindowsTerminal: "WT",
    windowsTerminalSubtitle: "Abre a sessÃ£o como uma aba na janela compartilhada do Windows Terminal.",
    console: "Console",
    shortConsole: "Console",
    consoleSubtitle: "Abre a sessÃ£o em uma janela padrÃ£o do console do Windows.",
  },
  settingsVoice: {
    // Voice settings screen
    modeTitle: "Voz",
    modeDescription:
      "Configure os recursos de voz. VocÃª pode desativar a voz por completo, usar Happier Voice (requer assinatura) ou usar sua prÃ³pria conta ElevenLabs.",
    mode: {
      off: "Desativado",
      offSubtitle: "Desativar todas as funcionalidades de voz",
      happier: "Happier Voice",
      happierSubtitle: "Usar Happier Voice (assinatura necessÃ¡ria)",
      local: "Voz OSS local",
      localSubtitle: "Usar endpoints STT/TTS locais compatÃ­veis com OpenAI",
      byo: "Usar meu ElevenLabs",
      byoSubtitle: "Usar sua chave API e agente do ElevenLabs",
    },
    ui: {
      title: "Superficie de voz",
      footer: "Feed opcional na tela com eventos de voz (nao e escrito na sessao).",
      activityFeedEnabled: "Ativar feed de atividade de voz",
      activityFeedEnabledSubtitle: "Mostrar eventos recentes de voz na tela",
      activityFeedAutoExpandOnStart: "Expandir automaticamente ao iniciar",
      activityFeedAutoExpandOnStartSubtitle: "Expandir o feed automaticamente quando a voz iniciar",
      scopeTitle: "Escopo padrao da voz",
      scopeSubtitle: "Escolha se a voz e global (conta) ou por sessao por padrao.",
      scopeGlobal: "Global (conta)",
      scopeGlobalSubtitle: "A voz continua ativa enquanto voce navega",
      scopeSession: "Sessao",
      scopeSessionSubtitle: "A voz e controlada dentro da sessao onde foi iniciada",
      surfaceLocationTitle: "Local",
      surfaceLocationSubtitle: "Escolha onde a superfÃ­cie de voz aparece.",
      surfaceLocation: {
        autoTitle: "AutomÃ¡tico",
        autoSubtitle: "Escopo global no sidebar; escopo de sessÃ£o na sessÃ£o.",
        sidebarTitle: "Barra lateral",
        sidebarSubtitle: "Mostrar no sidebar.",
        sessionTitle: "SessÃ£o",
        sessionSubtitle: "Mostrar acima do input na sessÃ£o.",
      },
      updates: {
        title: "AtualizaÃ§Ãµes de sessÃ£o",
        footer: "Controle o que o assistente de voz recebe como contexto.",
        activeSessionTitle: "SessÃ£o alvo ativa",
        activeSessionSubtitle: "O que enviar automaticamente para a sessÃ£o alvo.",
        otherSessionsTitle: "Outras sessÃµes",
        otherSessionsSubtitle: "O que enviar automaticamente para sessÃµes nÃ£o alvo.",
        level: {
          noneTitle: "Nenhuma",
          noneSubtitle: "NÃ£o enviar atualizaÃ§Ãµes automÃ¡ticas.",
          activityTitle: "Apenas atividade",
          activitySubtitle: "Apenas contadores e timestamps.",
          summariesTitle: "Resumos",
          summariesSubtitle: "Resumos curtos (sem texto de mensagens).",
          snippetsTitle: "Trechos",
          snippetsSubtitle: "Trechos curtos de mensagens (risco de privacidade).",
        },
        snippetsMaxMessagesTitle: "MÃ¡x. mensagens",
        snippetsMaxMessagesSubtitle: "Limita quantas mensagens sÃ£o incluÃ­das por atualizaÃ§Ã£o.",
        includeUserMessagesInSnippetsTitle: "Incluir suas mensagens",
        includeUserMessagesInSnippetsSubtitle: "Se ativado, trechos podem incluir suas mensagens.",
        otherSessionsSnippetsModeTitle: "Trechos de outras sessÃµes",
        otherSessionsSnippetsModeSubtitle: "Controla quando trechos de outras sessÃµes sÃ£o permitidos.",
        otherSessionsSnippetsMode: {
          neverTitle: "Nunca",
          neverSubtitle: "Desativar trechos para outras sessÃµes.",
          onDemandTitle: "Sob demanda",
          onDemandSubtitle: "Permitir apenas quando o usuÃ¡rio pedir.",
          autoTitle: "AutomÃ¡tico",
          autoSubtitle: "Permitir trechos automÃ¡ticos (barulhento).",
        },
      },
    },
    byo: {
      title: "Usar meu ElevenLabs",
	      agentReuseDialog: {
	        title: "O agente do Happier jÃ¡ existe",
	        messageWithId: ({ name, id }: { name: string; id: string }) =>
	          `Encontramos um agente existente do ElevenLabs (â${name}â, id: ${id}).\n\nVocÃª quer atualizÃ¡-lo ou criar um novo?`,
	        messageNoId: ({ name }: { name: string }) =>
	          `Encontramos um agente existente do ElevenLabs (â${name}â).\n\nVocÃª quer atualizÃ¡-lo ou criar um novo?`,
	        actions: {
	          createNew: "Criar novo",
	          updateExisting: "Atualizar existente",
	        },
	      },
      configured:
        "Configurado. A utilizaÃ§Ã£o de voz serÃ¡ cobrada na sua conta ElevenLabs.",
      notConfigured:
        "Digite sua chave API e o ID do agente do ElevenLabs para usar voz sem assinatura.",
      createAccount: "Criar conta na ElevenLabs",
      createAccountSubtitle:
        "Cadastre-se (ou entre) antes de criar uma chave de API",
      openApiKeys: "Abrir chaves API do ElevenLabs",
      openApiKeysSubtitle: "ElevenLabs â Developers â API Keys â Create API key",
      apiKeyHelp: "Como criar uma chave API",
      apiKeyHelpSubtitle:
        "Ajuda passo a passo para criar e copiar sua chave API do ElevenLabs",
      apiKeyHelpDialogTitle: "Criar uma chave API do ElevenLabs",
      apiKeyHelpDialogBody:
        "Open ElevenLabs â Developers â API Keys â Create API key â Copy the key.",
      autoprovCreate: "Criar agente Happier",
      autoprovCreateSubtitle:
        "Crie e configure um agente Happier na sua conta ElevenLabs usando sua chave API",
      autoprovUpdate: "Atualizar agente",
      autoprovUpdateSubtitle:
        "Atualize seu agente para o template mais recente do Happier",
      autoprovCreated: ({ agentId }: { agentId: string }) =>
        `Agente criado: ${agentId}`,
      autoprovUpdated: "Agente atualizado",
      autoprovFailed: "Falha ao criar/atualizar agente. Tente novamente.",
      agentId: "ID do agente",
      agentIdSet: "Definido",
      agentIdNotSet: "NÃ£o definido",
      agentIdTitle: "ID do agente do ElevenLabs",
      agentIdDescription: "Digite o ID do agente no seu painel do ElevenLabs.",
      agentIdPlaceholder: "agent_...",
      apiKey: "Chave API",
      apiKeySet: "Definida",
      apiKeyNotSet: "NÃ£o definida",
      apiKeyTitle: "Chave API do ElevenLabs",
      apiKeyDescription:
        "Digite sua chave API do ElevenLabs. Ela Ã© armazenada criptografada no dispositivo.",
      apiKeyPlaceholder: "xi-api-key",
      voiceSearchPlaceholder: "Pesquisar vozes",
      speakerBoostTitle: "ReforÃ§o do locutor",
      speakerBoostSubtitle: "Melhora a clareza e a presenÃ§a (opcional).",
      speakerBoostAuto: "AutomÃ¡tico",
      speakerBoostAutoSubtitle: "Usar o padrÃ£o do ElevenLabs.",
      speakerBoostOn: "Ativado",
      speakerBoostOnSubtitle: "ForÃ§ar ativar o reforÃ§o do locutor.",
      speakerBoostOff: "Desativado",
      speakerBoostOffSubtitle: "ForÃ§ar desativar o reforÃ§o do locutor.",
      voiceGroupTitle: "Voz",
      voiceGroupFooter:
        "Escolha como seu agente do ElevenLabs fala. As mudanÃ§as se aplicam quando vocÃª atualiza o agente.",
      provisioningGroupTitle: "Provisionamento do agente",
      provisioningGroupFooter:
        "Se vocÃª mudar voz/ajustes, toque em Atualizar agente para aplicar no ElevenLabs.",
      realtime: {
        call: {
          title: "Chamada",
          welcome: {
            title: "Mensagem de boas-vindas",
            subtitle: "SaudaÃ§Ã£o opcional no inÃ­cio da chamada.",
            detail: {
              off: "Desativado",
              immediate: "Imediato",
              onFirstTurn: "No primeiro turno",
            },
            options: {
              offSubtitle: "Sem saudaÃ§Ã£o.",
              immediateSubtitle:
                "Cumprimente assim que a chamada conectar.",
              onFirstTurnSubtitle:
                "Cumprimente no inÃ­cio da primeira resposta.",
            },
          },
        },
        voicePicker: {
          title: "Voz",
          subtitle: "Escolha a voz do ElevenLabs usada nas respostas.",
          missingApiKeyTitle: "Adicione a chave API para carregar vozes",
          loadingTitle: "Carregando vozesâ¦",
          errorTitle: "Falha ao carregar vozes",
          errorSubtitle: "Verifique sua chave API e tente novamente.",
        },
        modelPicker: {
          title: "Modelo",
          subtitle:
            "Opcional: substituir o id do modelo TTS do ElevenLabs.",
          detailAuto: "AutomÃ¡tico",
          options: {
            autoTitle: "AutomÃ¡tico",
            autoSubtitle: "Use o modelo padrÃ£o do ElevenLabs.",
            multilingualV2Subtitle: "PadrÃ£o comum (multilÃ­ngue).",
            turboV2Subtitle:
              "Menor latÃªncia (se disponÃ­vel no seu plano).",
            turboV25Subtitle: "Turbo 2.5 (se disponÃ­vel).",
            customTitle: "Personalizadoâ¦",
            customSubtitle: "Digite um id de modelo.",
          },
          prompt: {
            title: "Id do modelo",
            body: "Digite um id de modelo do ElevenLabs ou deixe em branco para usar o padrÃ£o.",
          },
        },
        voiceSettings: {
          default: "PadrÃ£o",
          stability: {
            title: "Estabilidade",
            subtitle: "0â1. Deixe em branco para o padrÃ£o.",
            promptTitle: "Estabilidade (0â1)",
            promptBody:
              "Digite um nÃºmero entre 0 e 1. Deixe em branco para usar o padrÃ£o.",
            invalid: "Digite um nÃºmero entre 0 e 1.",
          },
          similarityBoost: {
            title: "Aumento de similaridade",
            subtitle: "0â1. Deixe em branco para o padrÃ£o.",
            promptTitle: "Aumento de similaridade (0â1)",
            promptBody:
              "Digite um nÃºmero entre 0 e 1. Deixe em branco para usar o padrÃ£o.",
            invalid: "Digite um nÃºmero entre 0 e 1.",
          },
          style: {
            title: "Estilo",
            subtitle: "0â1. Deixe em branco para o padrÃ£o.",
            promptTitle: "Estilo (0â1)",
            promptBody:
              "Digite um nÃºmero entre 0 e 1. Deixe em branco para usar o padrÃ£o.",
            invalid: "Digite um nÃºmero entre 0 e 1.",
          },
          speed: {
            title: "Velocidade",
            subtitle: "0.5â2. Deixe em branco para o padrÃ£o.",
            promptTitle: "Velocidade (0.5â2)",
            promptBody:
              "Digite um nÃºmero entre 0.5 e 2. Deixe em branco para usar o padrÃ£o.",
            invalid: "Digite um nÃºmero entre 0.5 e 2.",
          },
        },
        getStartedTitle: "ComeÃ§ar",
      },
      apiKeySaveFailed: "Falha ao salvar a chave API. Tente novamente.",
      disconnect: "Desconectar",
      disconnectSubtitle:
        "Remover as credenciais do ElevenLabs salvas neste dispositivo",
      disconnectTitle: "Desconectar ElevenLabs",
      disconnectDescription:
        "Isso removerÃ¡ sua chave API e o ID do agente do ElevenLabs salvos neste dispositivo.",
      disconnectConfirm: "Desconectar",
    },
    local: {
      title: "Voz OSS local",
      footer:
        "Configure endpoints compatÃ­veis com OpenAI para STT (speech-to-text) e TTS (text-to-speech).",
      localhostWarning:
        'Nota: "localhost" e "127.0.0.1" normalmente nÃ£o funcionam em celulares. Use o IP LAN do computador ou um tÃºnel.',
      notSet: "NÃ£o definido",
      apiKeySet: "Definida",
      apiKeyNotSet: "NÃ£o definida",
      baseUrlPlaceholder: "http://192.168.1.10:8000/v1",
      apiKeyPlaceholder: "Opcional",
      apiKeySaveFailed: "Falha ao salvar a chave API. Tente novamente.",
      googleCloudTts: {
        provider: {
          title: "Google Cloud: Text-to-Speech",
          subtitle:
            "Use sua chave API do Google Cloud para sintetizar Ã¡udio.",
          detail: "Google Cloud (GCP)",
        },
        common: {
          default: "PadrÃ£o",
        },
        apiKey: {
          title: "Chave API do Google Cloud",
          promptTitle: "Chave API do Google Cloud",
          promptBody:
            "Crie uma chave API com a Text-to-Speech API habilitada. Opcional: restrinja a chave a este app (iOS bundle id / Android package+SHA1).",
        },
        androidCertSha1: {
          title: "SHA-1 do certificado Android (opcional)",
          subtitle:
            "SÃ³ Ã© necessÃ¡rio se vocÃª restringir a chave API ao seu app Android.",
          promptTitle: "SHA-1 do certificado Android",
          promptBody:
            "Exemplo: AA:BB:CC:... (do seu certificado de assinatura).",
        },
        language: {
          title: "Idioma",
          subtitle: "Filtro opcional para a lista de vozes.",
          searchPlaceholder: "Buscar idiomas",
          allTitle: "Todos",
          allSubtitle: "Mostrar vozes para todos os idiomas.",
        },
        speakingRate: {
          title: "Taxa de fala",
          subtitle: "0.25â4.0 (em branco = padrÃ£o da voz).",
          promptTitle: "Taxa de fala",
          promptBody:
            "Defina a taxa de fala (0.25â4.0). Deixe em branco para usar o padrÃ£o.",
        },
        pitch: {
          title: "Tom",
          subtitle: "-20â20 (em branco = padrÃ£o da voz).",
          promptTitle: "Tom",
          promptBody:
            "Defina o tom (-20â20). Deixe em branco para usar o padrÃ£o.",
        },
        voice: {
          title: "Voz",
          subtitle: "Selecione uma voz do Google Cloud.",
          searchPlaceholder: "Buscar vozes",
          selectPrompt: "Selecionarâ¦",
          setApiKeyPrompt: "Definir chave API",
          loadingTitle: "Carregando vozesâ¦",
        },
        format: {
          title: "Formato",
          subtitle: "MP3 Ã© menor; WAV nÃ£o Ã© comprimido.",
          mp3Subtitle: "SaÃ­da menor, ampla compatibilidade.",
          wavSubtitle: "SaÃ­da maior, sem compressÃ£o.",
        },
        alerts: {
          missingApiKey: "Falta a chave API do Google Cloud.",
          missingVoice: "Selecione primeiro uma voz do Google Cloud.",
        },
      },
      googleGeminiStt: {
        provider: {
          title: "Google Gemini (Ã¡udio)",
          subtitle: "Transcreva Ã¡udio usando modelos multimodais do Gemini.",
          detail: "Gemini do Google",
        },
        apiKey: {
          title: "Chave de API do Gemini",
          promptTitle: "Chave de API do Gemini",
          promptBody: "Crie uma chave de API no Google AI Studio (Gemini API).",
        },
        model: {
          title: "Modelo do Gemini",
          subtitle: "Escolha qual modelo do Gemini usar para transcriÃ§Ã£o.",
          searchPlaceholder: "Buscar modelos",
          customTitle: "ID de modelo personalizadoâ¦",
          customSubtitle: "Digite um nome de modelo manualmente.",
          loadingModelsTitle: "Carregando modelosâ¦",
          promptTitle: "Modelo do Gemini",
          promptBody: "Exemplo: gemini-2.5-flash",
        },
        language: {
          title: "Idioma",
          subtitle: "Dica opcional para melhorar a precisÃ£o da transcriÃ§Ã£o.",
          searchPlaceholder: "Buscar idiomas",
          autoTitle: "AutomÃ¡tico",
          autoSubtitle: "NÃ£o fornecer uma dica de idioma.",
        },
      },
      kokoro: {
        common: {
          default: "PadrÃ£o",
          none: "N/D",
        },
        runtime: {
          title: "Runtime do Kokoro",
          unsupportedSubtitle: "Kokoro nÃ£o Ã© compatÃ­vel com este dispositivo/runtime.",
          unavailableDetail: "IndisponÃ­vel",
        },
        manifest: {
          title: "Manifesto do pacote de modelo",
          subtitle:
            "Por padrÃ£o usa pacotes de modelo do Happier (substitua via EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS).",
          detailResolved: "Resolvido",
          detailMissing: "Ausente",
        },
        assetPack: {
          title: "Pacote de modelo Kokoro",
          subtitleNative: "Selecione o pacote de recursos para o Kokoro.",
          subtitleWeb: "Selecione a configuraÃ§Ã£o de runtime para o Kokoro.",
        },
        model: {
          title: "Modelo Kokoro",
          subtitleNative:
            "Baixe os arquivos necessÃ¡rios para habilitar a sÃ­ntese no dispositivo.",
          subtitleWeb: "Baixa sob demanda. Usa WebAssembly (beta).",
        },
        modelStatus: {
          downloading: "Baixandoâ¦",
          downloadingPrefix: "Baixando",
          ready: "Pronto",
          error: "Erro",
          notDownloaded: "NÃ£o baixado",
        },
        removeAssets: {
          title: "Remover recursos do Kokoro",
          subtitle: "Libere armazenamento removendo os arquivos do Kokoro baixados.",
          detailRemove: "Remover",
          confirmTitle: "Remover recursos do Kokoro?",
          confirmBody: "Isso remove os arquivos do Kokoro baixados deste dispositivo.",
          confirmButton: "Remover",
        },
        updates: {
          title: "Verificar atualizaÃ§Ãµes do modelo",
          subtitle: "Verifique manualmente se hÃ¡ um pacote de modelo mais novo.",
          check: "Verificar",
          upToDate: "Atualizado",
          updateAvailable: "AtualizaÃ§Ã£o disponÃ­vel",
        },
        alerts: {
          runtimeUnsupported: {
            body: "Kokoro nÃ£o Ã© compatÃ­vel com este dispositivo/runtime.",
          },
          missingManifest: {
            title: "URL do manifesto ausente",
            body: "NÃ£o foi possÃ­vel resolver a URL do manifesto do pacote de modelo. Verifique EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS (ou variÃ¡veis de ambiente antigas do Kokoro).",
          },
          notInstalledTitle: "NÃ£o instalado",
          notInstalledBody:
            "Baixe o pacote de modelo primeiro para habilitar verificaÃ§Ãµes de atualizaÃ§Ã£o.",
          upToDateTitle: "Atualizado",
          upToDateBody:
            "Nenhuma atualizaÃ§Ã£o estÃ¡ disponÃ­vel para este pacote de modelo.",
          updateAvailableTitle: "AtualizaÃ§Ã£o disponÃ­vel",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `Baixar a versÃ£o mais recente deste pacote de modelo agora?${remoteBuild ? `\n\nBuild remoto: ${remoteBuild}` : ""}`,
          updatedTitle: "Atualizado",
          updatedBody: "Pacote de modelo atualizado com sucesso.",
          updateFailedTitle: "Falha na atualizaÃ§Ã£o",
          updateFailedBody: ({ message }: { message: string }) =>
            `NÃ£o foi possÃ­vel atualizar este pacote de modelo.\n\n${message}`,
        },
        voice: {
          title: "Voz",
          subtitleNative: "Selecione a voz do Kokoro.",
          searchPlaceholder: "Pesquisar vozes",
          titleWeb: "Voz do Kokoro",
          subtitleWeb: "Escolha a voz no dispositivo usada nas respostas.",
          loadingVoicesTitle: "Carregando vozesâ¦",
        },
        speed: {
          title: "Velocidade",
          subtitle: "Ajuste a velocidade de fala (0,5â2,0).",
        },
        web: {
          warmingUp: "Preparandoâ¦",
          clearCache: {
            confirmTitle: "Limpar cache do Kokoro?",
            confirmBody:
              "Isso remove do dispositivo os arquivos baixados do modelo e das vozes do Kokoro.",
            confirmButton: "Limpar",
          },
          cacheDetail: {
            modelFiles: "Arquivos do modelo",
            voices: "Vozes",
          },
          cache: {
            title: "Cache do Kokoro",
            subtitle: "Gerencie os arquivos do Kokoro baixados neste dispositivo.",
          },
        },
      },
      modelPackDownload: {
        progress: ({ loaded, total }: { loaded: string; total: string }) => `${loaded} de ${total}`,
        progressWithFiles: ({ loaded, total, filesDone, filesTotal }: { loaded: string; total: string; filesDone: number; filesTotal: number }) =>
          `${loaded} de ${total} Â· ${filesDone} de ${filesTotal} ${filesTotal === 1 ? 'arquivo' : 'arquivos'}`,
        progressAccessibilityLabel: "Progresso do download",
        verifyingDetail: "Verificando",
        verifyingProgress: ({ verified, total, filesDone, filesTotal }: { verified: string; total: string; filesDone: number; filesTotal: number }) =>
          `Verificado ${verified} de ${total} Â· ${filesDone} de ${filesTotal} ${filesTotal === 1 ? 'arquivo' : 'arquivos'}`,
        verifyingAccessibilityLabel: "Progresso da verificaÃ§Ã£o",
        failedDetail: "Falhou",
        failedSubtitle: "NÃ£o foi possÃ­vel preparar o modelo. Toque para tentar novamente.",
        failedResumableSubtitle: ({ size }: { size: string }) => `O download nÃ£o terminou. ${size} foram mantidos; toque para retomar.`,
        incompleteDetail: "Incompleto",
        incompleteSubtitle: ({ size }: { size: string }) => `${size} baixados atÃ© agora. Toque para continuar.`,
        discardSubtitle: "Exclua o download incompleto para liberar espaÃ§o.",
        discardConfirmTitle: "Descartar o download incompleto?",
        discardConfirmBody: ({ size }: { size: string }) => `Isso exclui os ${size} baixados atÃ© agora. VocÃª pode baixar o modelo novamente mais tarde.`,
        insufficientStorage: ({ required, available }: { required: string; available: string }) =>
            `NÃ£o hÃ¡ espaÃ§o livre suficiente. Este download precisa de ${required}, mas sÃ³ hÃ¡ ${available} livres.`,
      },
      localNeuralStt: {
        modelPack: {
          title: "Pacote de modelo",
          subtitle: "Id do pacote de modelo STT em streaming.",
        },
        modelFiles: {
          title: "Arquivos do modelo",
          subtitle:
            "Baixe os arquivos necessÃ¡rios para habilitar STT em streaming no dispositivo.",
        },
        removeModelFiles: {
          title: "Remover arquivos do modelo",
          subtitle: "Libere espaÃ§o removendo os arquivos do modelo baixados.",
          confirmTitle: "Remover arquivos do modelo?",
          confirmBody:
            "Isso removerÃ¡ o pacote de modelo STT baixado deste dispositivo.",
        },
        status: {
          installed: "Instalado",
          installedWithBuild: ({ build }: { build: string }) =>
            `Instalado â¢ ${build}`,
          notInstalled: "NÃ£o instalado",
        },
        alerts: {
          downloadFailedTitle: "Falha no download",
          downloadFailedBody: ({ message }: { message: string }) =>
            `NÃ£o foi possÃ­vel baixar este pacote de modelo.\n\n${message}`,
          notInstalledTitle: "NÃ£o instalado",
          notInstalledBody:
            "Baixe primeiro o pacote de modelo para habilitar a verificaÃ§Ã£o de atualizaÃ§Ãµes.",
          upToDateBody:
            "NÃ£o hÃ¡ atualizaÃ§Ãµes disponÃ­veis para este pacote de modelo.",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `Baixar agora a versÃ£o mais recente deste pacote de modelo?${remoteBuild ? `\n\nBuild remota: ${remoteBuild}` : ""}`,
          updatedTitle: "Atualizado",
          updatedBody: "Pacote de modelo atualizado com sucesso.",
          updateFailedTitle: "Falha ao atualizar",
          updateFailedBody: ({ message }: { message: string }) =>
            `NÃ£o foi possÃ­vel atualizar este pacote de modelo.\n\n${message}`,
        },
      },
      conversationMode: "Modo de conversa",
      conversationModeSubtitle:
        "Direto para a sessÃ£o ou mediador com commit explÃ­cito",
      conversation: {
        mode: {
          voiceAgentSubtitle:
            "Use o agente de voz (commit explÃ­cito, controle de ferramentas).",
          directTitle: "SessÃ£o direta",
          directSubtitle: "Fale diretamente na sessÃ£o ativa.",
        },
        handsFree: {
          title: "MÃ£os livres",
          enableTitle: "Ativar mÃ£os livres",
          silenceTitle: "Tempo de silÃªncio (ms)",
          minSpeechTitle: "Fala mÃ­nima (ms)",
          pushToTalkTitle: "Pressione para falar",
          pushToTalkSubtitle: "Este provedor transcreve uma gravaÃ§Ã£o concluÃ­da; toque no microfone novamente para enviar. Para mÃ£os livres, escolha o reconhecimento de voz do dispositivo ou o neural local.",
        },
        customBackendIdSubtitle: "Digite um id de backend personalizado.",
        searchBackendsPlaceholder: "Buscar backends",
        searchModelsPlaceholder: "Buscar modelos",
        machineAutoSubtitle:
          "Seleciona automaticamente uma mÃ¡quina com base no uso recente.",
        rootSessionPolicy: {
          title: "PolÃ­tica da sessÃ£o raiz",
          fallbackSubtitle: "Escolha uma polÃ­tica.",
          singleTitle: "Ãnica",
          singleSubtitle: "Criar uma nova sessÃ£o raiz a cada vez.",
          keepWarmTitle: "Manter aquecida",
          keepWarmSubtitle:
            "Reutilizar uma sessÃ£o raiz aquecida quando possÃ­vel.",
          maxWarmRootsTitle: "MÃ¡x. raÃ­zes aquecidas",
          maxWarmRootsSubtitle:
            "Limita quantas sessÃµes raiz aquecidas podem ser mantidas.",
        },
        persistence: {
          title: "PersistÃªncia da transcriÃ§Ã£o",
          ephemeralTitle: "EfÃªmera",
          ephemeralSubtitle:
            "NÃ£o salvar o estado do agente de voz entre sessÃµes.",
          persistentTitle: "Persistente",
          persistentSubtitle:
            "Salvar o estado do agente de voz entre sessÃµes (reutilizÃ¡vel).",
        },
        resetVoiceAgent: {
          title: "Redefinir estado do agente de voz",
          subtitle: "Limpa o estado persistente do agente de voz.",
          confirmBody:
            "Isso limparÃ¡ o estado salvo do agente de voz. NÃ£o Ã© possÃ­vel desfazer.",
        },
        agentSettings: {
          title: "Agente de voz",
        },
        backend: {
          daemonSubtitle:
            "Usa o backend do Happier e suporta retomada do provedor.",
          openAiSubtitle:
            "Conectar a endpoints HTTP compatÃ­veis com OpenAI.",
        },
        agentMachine: {
          title: "MÃ¡quina do agente",
          fallbackSubtitle: "Escolha onde executar o agente de voz.",
          stayInVoiceHomeTitle: "Ficar no voice home",
          stayInVoiceHomeEnabledSubtitle:
            "Manter o agente na mÃ¡quina de voice home.",
          stayInVoiceHomeDisabledSubtitle:
            "Permitir que o agente siga a mÃ¡quina da sessÃ£o.",
          allowTeleportTitle: "Permitir teleporte",
          teleportEnabledSubtitle:
            "Permite mover o agente para outra mÃ¡quina quando necessÃ¡rio.",
          teleportDisabledSubtitle: "Teleporte desativado.",
        },
        machineRecovery: {
          switchTitle: "MÃ¡quina de voz indisponÃ­vel",
          switchBody: ({ currentMachine, nextMachine }: { currentMachine: string; nextMachine: string }) =>
            `A mÃ¡quina de voz atual (${currentMachine}) estÃ¡ indisponÃ­vel.\n\nMudar a voz para ${nextMachine}?`,
          switchAction: "Mudar mÃ¡quina",
          replayTitle: "Trazer a conversa?",
          replayBody: ({ nextMachine }: { nextMachine: string }) =>
            `VocÃª pode comeÃ§ar do zero em ${nextMachine} ou mudar e reproduzir o contexto de voz recente da mÃ¡quina anterior.`,
          replayAction: "Mudar e reproduzir o contexto de voz recente",
          startFreshAction: "ComeÃ§ar do zero",
        },
        agentSource: {
          followSessionTitle: "Seguir sessÃ£o",
          followSessionSubtitle:
            "Usar o backend e a configuraÃ§Ã£o da sessÃ£o.",
          fixedAgentTitle: "Agente fixo",
          fixedAgentSubtitle:
            "Sempre usar um backend de agente especÃ­fico.",
        },
        permissionPolicy: {
          readOnlySubtitle:
            "Pode ver o contexto, mas nÃ£o pode executar ferramentas.",
          noToolsSubtitle:
            "Deve evitar pedidos de ferramentas e nunca executÃ¡-las.",
        },
        chatModelSource: {
          sessionSubtitle:
            "Usar a configuraÃ§Ã£o do modelo da sessÃ£o para o chat do agente.",
          customSubtitle:
            "Substituir o id do modelo de chat do agente de voz.",
        },
        chatModelId: {
          title: "Id do modelo de chat do agente de voz",
          subtitle:
            "Usado quando a origem do modelo de chat estÃ¡ definida como Modelo personalizado.",
        },
        commitModelSource: {
          chatSubtitle: "Usar o modelo de chat do agente para commits.",
          sessionSubtitle:
            "Usar a configuraÃ§Ã£o do modelo da sessÃ£o para commits.",
          customSubtitle:
            "Substituir o id do modelo de commit do agente de voz.",
        },
        commitModelId: {
          title: "Id do modelo de commit do agente de voz",
          subtitle:
            "Usado quando a origem do modelo de commit estÃ¡ definida como Modelo personalizado.",
        },
        commitIsolation: {
          title: "Isolamento de commits",
          subtitle:
            "Use uma sessÃ£o do provedor separada para gerar commits (avanÃ§ado).",
        },
        resumability: {
          modeTitle: "Retomada",
          replayTitle: "ReproduÃ§Ã£o",
          replaySubtitle: "Retome reproduzindo mensagens recentes.",
          providerResumeTitle: "Retomada do provedor",
          providerResumeSubtitle:
            "Retome usando o estado da sessÃ£o do provedor (quando suportado).",
          disabledVoiceAgent: "Requer Happier Voice Agent.",
          disabledDaemonBackend: "Requer backend Daemon.",
          disabledAgentNoProviderResume:
            "O agente selecionado nÃ£o suporta retomada do provedor.",
        },
        providerResumeFallback: {
          title: "Fallback para reproduÃ§Ã£o",
          subtitle:
            "Se a retomada do provedor falhar, volte para reproduÃ§Ã£o.",
        },
        replayRecentMessagesPromptBody:
          "Quantas mensagens recentes incluir (1â100).",
        prewarm: {
          title: "PrÃ©-aquecer ao conectar",
          subtitle: "Iniciar o agente de voz imediatamente ao conectar.",
        },
        welcome: {
          title: "Mensagem de boas-vindas",
          offTitle: "Desativado",
          offSubtitle: "NÃ£o enviar mensagem de boas-vindas.",
          immediateTitle: "Imediato",
          immediateSubtitle:
            "Enviar boas-vindas assim que o agente iniciar.",
          onFirstTurnTitle: "No primeiro turno",
          onFirstTurnSubtitle:
            "Enviar boas-vindas quando vocÃª falar pela primeira vez.",
        },
        verbosity: {
          shortSubtitle: "Mantenha as respostas do agente curtas.",
          balancedSubtitle:
            "Permita um pouco mais de detalhe quando necessÃ¡rio.",
        },
        streaming: {
          title: "TransmissÃ£o",
          enableTitle: "Ativar streaming",
          enableSubtitle:
            "Transmita texto parcial do agente conforme Ã© gerado (usado para fala em streaming).",
          enableTtsTitle: "Ativar streaming de TTS",
          enableTtsSubtitle:
            "Fale a resposta enquanto ela estÃ¡ em streaming (requer streaming).",
          ttsChunkCharsTitle: "Caracteres do chunk de TTS",
          ttsChunkCharsPromptBody:
            "Quantos caracteres armazenar antes de solicitar o prÃ³ximo chunk de TTS (32â2000).",
        },
        network: {
          title: "Rede",
          timeoutTitle: "Tempo limite de rede (ms)",
          timeoutPromptBody:
            "Tempo limite para requisiÃ§Ãµes aos seus endpoints (1000â60000).",
        },
      },
      mediatorBackend: "Backend do mediador",
      mediatorBackendSubtitle:
        "Daemon (usa o backend do Happier) ou OpenAI-compatible HTTP",
      mediatorBackendDaemon: "Daemon (serviÃ§o)",
      mediatorBackendOpenAi: "HTTP compatÃ­vel com OpenAI",
      mediatorAgentSource: "Fonte do agente do mediador",
      mediatorAgentSourceSubtitle:
        "Usar o backend da sessÃ£o ou forÃ§ar um agente especÃ­fico",
      mediatorAgentSourceSession: "Backend da sessÃ£o",
      mediatorAgentSourceAgent: "Agente especÃ­fico",
      mediatorAgentId: "Agente do mediador",
      mediatorAgentIdSubtitle:
        "Qual backend de agente usar no mediador (quando nÃ£o usa a sessÃ£o)",
      mediatorPermissionPolicy: "PermissÃµes do mediador",
      mediatorPermissionPolicySubtitle:
        "Restringe o uso de ferramentas durante a mediaÃ§Ã£o",
      mediatorPermissionReadOnly: "Somente leitura",
      mediatorPermissionNoTools: "Sem ferramentas",
      mediatorVerbosity: "Verbosidade do mediador",
      mediatorVerbositySubtitle: "QuÃ£o detalhado o mediador deve ser",
      mediatorVerbosityShort: "Curto",
      mediatorVerbosityBalanced: "Equilibrado",
      mediatorIdleTtl: "TTL de inatividade do mediador",
      mediatorIdleTtlSubtitle:
        "Parar automaticamente apÃ³s inatividade (60â3600s)",
      mediatorIdleTtlTitle: "TTL de inatividade do mediador (segundos)",
      mediatorIdleTtlDescription: "Digite um nÃºmero entre 60 e 3600.",
      mediatorIdleTtlInvalid: "Digite um nÃºmero entre 60 e 3600.",
      mediatorChatModelSource: "Origem do modelo (chat)",
      mediatorChatModelSourceSubtitle:
        "Usar o modelo da sessÃ£o ou um modelo rÃ¡pido personalizado",
      mediatorChatModelSourceSession: "Modelo da sessÃ£o",
      mediatorChatModelSourceCustom: "Modelo personalizado",
      mediatorCommitModelSource: "Origem do modelo (commit)",
      mediatorCommitModelSourceSubtitle:
        "Usar o modelo do chat, da sessÃ£o ou um modelo personalizado",
      mediatorCommitModelSourceChat: "Modelo do chat",
      mediatorCommitModelSourceSession: "Modelo da sessÃ£o",
      mediatorCommitModelSourceCustom: "Modelo personalizado",
      chatBaseUrl: "Base URL Chat",
      chatBaseUrlTitle: "Base URL Chat",
      chatBaseUrlDescription:
        "Base URL para o endpoint de chat completion compatÃ­vel com OpenAI (normalmente termina com /v1).",
      chatApiKey: "Chave API Chat",
      chatApiKeyTitle: "Chave API Chat",
      chatApiKeyDescription:
        "Chave API opcional para o servidor de chat (armazenada criptografada). Deixe em branco para limpar.",
      chatModel: "Modelo de chat",
      chatModelSubtitle: "Modelo rÃ¡pido usado na conversa de voz",
      chatModelTitle: "Modelo de chat",
      chatModelDescription:
        "Nome do modelo a enviar para o servidor de chat (campo compatÃ­vel com OpenAI).",
      modelCustomTitle: "Personalizadoâ¦",
      modelCustomSubtitle: "Digite um ID de modelo",
      commitModel: "Modelo de commit",
      commitModelSubtitle: "Modelo usado para gerar a instruÃ§Ã£o final",
      commitModelTitle: "Modelo de commit",
      commitModelDescription: "Nome do modelo ao gerar a mensagem final.",
      chatTemperature: "Temperatura do chat",
      chatTemperatureSubtitle: "Controla aleatoriedade (0â2)",
      chatTemperatureTitle: "Temperatura do chat",
      chatTemperatureDescription: "Digite um nÃºmero entre 0 e 2.",
      chatTemperatureInvalid: "Digite um nÃºmero entre 0 e 2.",
      chatMaxTokens: "MÃ¡x. tokens (chat)",
      chatMaxTokensSubtitle: "Limita o tamanho da resposta (vazio = padrÃ£o)",
      chatMaxTokensTitle: "MÃ¡x. tokens (chat)",
      chatMaxTokensDescription:
        "Digite um inteiro positivo ou deixe em branco para o padrÃ£o.",
      chatMaxTokensPlaceholder: "Vazio = padrÃ£o",
      chatMaxTokensUnlimited: "PadrÃ£o",
      chatMaxTokensInvalid: "Digite um nÃºmero positivo ou deixe em branco.",
      sttBaseUrl: "Base URL STT",
      sttBaseUrlTitle: "Base URL STT",
      sttBaseUrlDescription:
        "Base URL para o endpoint de transcriÃ§Ã£o compatÃ­vel com OpenAI (normalmente termina com /v1).",
      sttApiKey: "Chave API STT",
      sttApiKeyTitle: "Chave API STT",
      sttApiKeyDescription:
        "Chave API opcional para o servidor STT (armazenada criptografada). Deixe em branco para limpar.",
      sttModel: "Modelo STT",
      sttModelSubtitle:
        "Nome do modelo enviado nas solicitaÃ§Ãµes de transcriÃ§Ã£o",
      sttModelTitle: "Modelo STT",
      sttModelDescription:
        "Nome do modelo a enviar para o servidor STT (campo compatÃ­vel com OpenAI).",
      deviceStt: "STT do dispositivo (experimental)",
      deviceSttSubtitle:
        "Usar reconhecimento de fala no dispositivo em vez de um endpoint compatÃ­vel com OpenAI",
      sttProvider: "Provedor STT",
      neuralStt: {
        title: "STT no dispositivo",
        webFallbackSubtitle: "Funciona apenas no app mÃ³vel. No navegador, a voz usa o reconhecimento de fala do navegador.",
      },
      ttsBaseUrl: "Base URL TTS",
      ttsBaseUrlTitle: "Base URL TTS",
      ttsBaseUrlDescription:
        "Base URL para o endpoint de fala compatÃ­vel com OpenAI (normalmente termina com /v1).",
      ttsApiKey: "Chave API TTS",
      ttsApiKeyTitle: "Chave API TTS",
      ttsApiKeyDescription:
        "Chave API opcional para o servidor TTS (armazenada criptografada). Deixe em branco para limpar.",
      ttsModel: "Modelo TTS",
      ttsModelSubtitle: "Nome do modelo enviado nas solicitaÃ§Ãµes de fala",
      ttsModelTitle: "Modelo TTS",
      ttsModelDescription:
        "Nome do modelo a enviar para o servidor TTS (campo compatÃ­vel com OpenAI).",
      ttsVoice: "Voz TTS",
      ttsVoiceSubtitle: "Nome/ID da voz enviado nas solicitaÃ§Ãµes de fala",
      ttsVoiceTitle: "Voz TTS",
      ttsVoiceDescription:
        "Nome/ID da voz a enviar para o servidor TTS (campo compatÃ­vel com OpenAI).",
      ttsFormat: "Formato TTS",
      ttsFormatSubtitle: "Formato de Ã¡udio retornado pelo TTS",
      ttsFormatOptions: {
        mp3Subtitle: "SaÃ­da menor, amplamente compatÃ­vel.",
        wavSubtitle: "SaÃ­da maior, sem compressÃ£o.",
      },
      testTts: "Testar TTS",
      testTtsSubtitle:
        "Reproduza uma amostra curta usando o TTS local configurado (TTS do dispositivo ou endpoint)",
      testTtsSample: "OlÃ¡ do Happier. Este Ã© um teste do seu TTS local.",
      testTtsMissingBaseUrl: "Defina uma URL base de TTS primeiro.",
      testTtsFailed:
        "TTS test failed. Check your base URL, API key, model, and voice.",
      deviceTts: "TTS do dispositivo (experimental)",
      deviceTtsSubtitle:
        "Usar sÃ­ntese de fala no dispositivo em vez de um endpoint compatÃ­vel com OpenAI",
      ttsProvider: "Provedor de TTS",
      ttsProviderSubtitle:
        "Escolha TTS do dispositivo, um endpoint compatÃ­vel com OpenAI ou Kokoro (web/desktop)",

      autoSpeak: "Auto-reproduzir respostas",
      autoSpeakSubtitle:
        "Reproduz a prÃ³xima resposta do assistente apÃ³s enviar a mensagem de voz",
      bargeIn: "InterrupÃ§Ã£o",
      speaking: "Falandoâ¦",
    },
    privacy: {
      title: "Privacidade",
      footer: "Os provedores de voz recebem o contexto de sessÃ£o selecionado.",
      shareSessionSummary: "Compartilhar resumo da sessÃ£o",
      shareSessionSummarySubtitle:
        "Inclui o resumo da sessÃ£o no contexto de voz",
      shareRecentMessages: "Compartilhar mensagens recentes",
      shareRecentMessagesSubtitle:
        "Inclui mensagens recentes no contexto de voz",
      recentMessagesCount: "Quantidade de mensagens recentes",
      recentMessagesCountSubtitle: "Quantas mensagens recentes incluir (0â50)",
      recentMessagesCountTitle: "Quantidade de mensagens recentes",
      recentMessagesCountDescription: "Digite um nÃºmero entre 0 e 50.",
      recentMessagesCountInvalid: "Digite um nÃºmero entre 0 e 50.",
      shareToolNames: "Compartilhar nomes de ferramentas",
      shareToolNamesSubtitle: "Inclui nomes/descriÃ§Ãµes de ferramentas no contexto de voz",
      shareDeviceInventory: "Compartilhar inventÃ¡rio do dispositivo",
      shareDeviceInventorySubtitle:
        "Permitir que a voz liste workspaces, mÃ¡quinas e servidores recentes",
      shareToolArgs: "Compartilhar argumentos de ferramentas",
      shareToolArgsSubtitle: "Inclui argumentos de ferramentas (pode incluir caminhos ou segredos)",
      sharePermissionRequests: "Compartilhar solicitaÃ§Ãµes de permissÃ£o",
      sharePermissionRequestsSubtitle: "Encaminha solicitaÃ§Ãµes de permissÃ£o para a voz",
      shareFilePaths: "Compartilhar caminhos locais",
      shareFilePathsSubtitle:
        "Inclui caminhos locais no contexto de voz (nÃ£o recomendado)",
    },
    languageTitle: "Idioma",
    languageDescription:
      "Escolha seu idioma preferido para interaÃ§Ãµes com o assistente de voz. Esta configuraÃ§Ã£o sincroniza em todos os seus dispositivos.",
    preferredLanguage: "Idioma preferido",
    preferredLanguageSubtitle:
      "Idioma usado para respostas do assistente de voz",
    language: {
      searchPlaceholder: "Buscar idiomas...",
      title: "Idiomas",
      footer: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "idioma", plural: "idiomas" })} disponÃ­veis`,
      autoDetect: "Detectar automaticamente",
      autoDetectSubtitle: "Deixe o reconhecedor decidir (recomendado).",
      customTitle: "Personalizadoâ¦",
      customSubtitle: "Digite uma tag de idioma BCP-47.",
      options: {
        english: "InglÃªs",
        englishUs: "InglÃªs (EUA)",
        french: "FrancÃªs",
        spanish: "Espanhol",
      },
    },
  },

  settingsAccount: {
    // Account settings screen
    accountInformation: "InformaÃ§Ãµes da conta",
    status: "Estado",
    statusActive: "Ativo",
    statusNotAuthenticated: "NÃ£o autenticado",
    anonymousId: "ID anÃ´nimo",
    publicId: "ID pÃºblico",
    notAvailable: "NÃ£o disponÃ­vel",
    linkNewDevice: "Escanear QR para vincular novo dispositivo",
    linkNewDeviceSubtitle: "Escaneie o cÃ³digo QR exibido no seu novo dispositivo",
    profile: "Perfil",
    name: "Nome",
    github: "GitHub",
    showGitHubOnProfile: "Mostrar no perfil",
    showProviderOnProfile: ({ provider }: { provider: string }) =>
      `Mostrar ${provider} no perfil`,
    tapToDisconnect: "Toque para desconectar",
    server: "Servidor",
    backup: "CÃ³pia de seguranÃ§a",
    backupDescription:
      "Sua chave secreta Ã© a Ãºnica forma de recuperar sua conta. Salve-a em um local seguro como um gerenciador de senhas.",
    secretKey: "Chave secreta",
    tapToReveal: "Toque para revelar",
    tapToHide: "Toque para ocultar",
    secretKeyLabel: "CHAVE SECRETA (TOQUE PARA COPIAR)",
    secretKeyCopied:
      "Chave secreta copiada para a Ã¡rea de transferÃªncia. Guarde-a em um local seguro!",
    secretKeyCopyFailed: "Falha ao copiar chave secreta",
    privacy: "Privacidade",
    privacyDescription:
      "Ajude a melhorar o aplicativo compartilhando dados de uso anÃ´nimos. Nenhuma informaÃ§Ã£o pessoal Ã© coletada.",
    analytics: "AnÃ¡lises",
    analyticsDisabled: "Nenhum dado Ã© compartilhado",
    analyticsEnabled: "Dados de uso anÃ´nimos sÃ£o compartilhados",
    crashReports: "RelatÃ³rios de falhas",
    crashReportsDisabled: "Nenhum relatÃ³rio de falhas Ã© compartilhado",
    crashReportsEnabled: "RelatÃ³rios de falhas sÃ£o compartilhados",
    dangerZone: "Zona perigosa",
    logout: "Sair",
    logoutSubtitle: "Sair e limpar dados locais",
    logoutConfirm:
      "Tem certeza de que quer sair? Certifique-se de ter feito backup da sua chave secreta!",
    encryptionUpdateFailed: "Falha ao atualizar a configuraÃ§Ã£o de criptografia",
    requireE2ee: "Exigir criptografia de ponta a ponta",
    requireE2eeDescription: "Recusa configuraÃ§Ãµes de conta e sessÃµes em texto simples neste dispositivo e nos daemons sincronizados.",
    requireE2eeNeedsEncryptionTitle: "Ative primeiro a criptografia",
    requireE2eeNeedsEncryptionDescription: "Ative a criptografia de ponta a ponta para esta conta antes de exigi-la.",
    secretKeyMissing: "Chave secreta indisponÃ­vel. Restaure sua conta primeiro.",
    restoreRequiredTitle: "RestauraÃ§Ã£o necessÃ¡ria",
    restoreRequiredBody:
      "Esta conta tem histÃ³rico criptografado. Para reativar a criptografia neste dispositivo, restaure sua chave secreta. Se vocÃª perdeu a chave, pode redefinir a conta para comeÃ§ar do zero (o histÃ³rico criptografado antigo nÃ£o pode ser recuperado).",
  },

  settingsLanguage: {
    // Language settings screen
    title: "Idioma",
    description:
      "Escolher o idioma preferido para a interface do aplicativo. Isso vai ser sincronizado em todos os seus dispositivos.",
    currentLanguage: "Idioma atual",
    automatic: "AutomÃ¡tico",
    automaticSubtitle: "Detectar das configuraÃ§Ãµes do dispositivo",
    needsRestart: "Idioma alterado",
    needsRestartMessage:
      "O aplicativo precisa ser reiniciado para aplicar a nova configuraÃ§Ã£o de idioma.",
    restartNow: "Reiniciar agora",
  },

  connectButton: {
    authenticate: "Autenticar terminal",
    authenticateWithUrlPaste: "Autenticar terminal com colagem de URL",
    pasteAuthUrl: "Cole a URL de autenticaÃ§Ã£o do seu terminal",
  },

  updates: {
    title: "AtualizaÃ§Ãµes",
    thisAppTitle: "Happier",
    happierCliTitle: "Happier CLI",
    sections: {
      thisApp: "Este app",
      thisComputer: "Este computador",
      machine: "MÃ¡quina",
    },
    offline: "Offline",
    pill: {
      updates: ({ count }: { count: number }) => plural({ count, singular: "atualizaÃ§Ã£o", plural: "atualizaÃ§Ãµes" }),
      running: "Atualizandoâ¦",
      ready: "Reinicie para atualizar",
      failed: "A atualizaÃ§Ã£o nÃ£o terminou",
      required: "AtualizaÃ§Ã£o necessÃ¡ria",
      completed: "Atualizado",
    },
    a11y: {
      pillAvailable: ({ count }: { count: number }) => plural({ count, singular: `AtualizaÃ§Ãµes, ${count} disponÃ­vel`, plural: `AtualizaÃ§Ãµes, ${count} disponÃ­veis` }),
      pillRunning: "AtualizaÃ§Ãµes, atualizando",
      pillReady: "AtualizaÃ§Ãµes, reinicie para concluir",
      pillFailed: "AtualizaÃ§Ãµes, uma atualizaÃ§Ã£o nÃ£o terminou",
      pillRequired: "AtualizaÃ§Ãµes, atualizaÃ§Ã£o necessÃ¡ria",
      pillCompleted: "AtualizaÃ§Ãµes, concluÃ­do",
      rowOn: ({ title, where }: { title: string; where: string }) => `${title} em ${where}`,
      actionOn: ({ action, title, where }: { action: string; title: string; where: string }) => `${action} ${title} em ${where}`,
      progress: ({ percent }: { percent: number }) => `${percent} por cento`,
    },
    summary: {
      checking: "Procurando atualizaÃ§Ãµesâ¦",
      available: ({ count }: { count: number }) => plural({ count, singular: "1 atualizaÃ§Ã£o disponÃ­vel", plural: `${count} atualizaÃ§Ãµes disponÃ­veis` }),
      updatingBatch: ({ done, total }: { done: number; total: number }) => `Atualizando ${Math.min(done + 1, total)} de ${total}â¦`,
      updating: "Atualizandoâ¦",
      keepWorking: "VocÃª pode continuar trabalhando.",
      ready: "Reinicie para concluir a atualizaÃ§Ã£o do Happier",
      failedCount: ({ count }: { count: number }) => plural({ count, singular: "1 atualizaÃ§Ã£o nÃ£o terminou", plural: `${count} atualizaÃ§Ãµes nÃ£o terminaram` }),
      notCheckedYet: "Ainda nÃ£o verificado",
      required: "Uma atualizaÃ§Ã£o Ã© necessÃ¡ria",
      upToDate: "Tudo estÃ¡ atualizado",
      unknown: "NÃ£o foi possÃ­vel verificar algumas versÃµes",
      unchecked: "Nenhuma atualizaÃ§Ã£o conhecida",
      uncheckedMeta: "Algumas ferramentas ainda nÃ£o foram verificadas.",
      offline: "Algumas mÃ¡quinas estÃ£o offline",
      checkedAt: ({ time }: { time: string }) => `Ãltima verificaÃ§Ã£o: ${time}`,
      upToDateDescription: "O Happier, a linha de comando dele e seus agentes estÃ£o atualizados.",
      unknownDescription: "Algumas informaÃ§Ãµes de atualizaÃ§Ã£o estÃ£o indisponÃ­veis ou em cache. Veja as linhas afetadas para mais detalhes.",
      offlineDescription: "Tudo o que estÃ¡ acessÃ­vel estÃ¡ atualizado. As mÃ¡quinas offline serÃ£o verificadas quando voltarem.",
    },
    settingsSubtitle: {
      upToDate: "Atualizado",
      available: ({ count }: { count: number }) => plural({ count, singular: "1 atualizaÃ§Ã£o disponÃ­vel", plural: `${count} atualizaÃ§Ãµes disponÃ­veis` }),
      running: "Atualizandoâ¦",
      ready: "Reinicie para concluir a atualizaÃ§Ã£o",
      required: "Uma atualizaÃ§Ã£o Ã© necessÃ¡ria",
      failed: "Uma atualizaÃ§Ã£o nÃ£o terminou",
      unknown: "NÃ£o foi possÃ­vel verificar todas as atualizaÃ§Ãµes",
      unchecked: "Algumas ferramentas nÃ£o foram verificadas",
      offline: "Algumas mÃ¡quinas estÃ£o offline",
      checking: "Procurando atualizaÃ§Ãµesâ¦",
    },
    action: {
      update: "Atualizar",
      updateAll: "Atualizar tudo",
      restart: "Reiniciar para atualizar",
      reload: "Recarregar",
      storeIos: "Atualizar na App Store",
      storeAndroid: "Atualizar no Google Play",
      checkNow: "Procurar atualizaÃ§Ãµes",
      stopAfterThis: "Parar depois desta",
      skipVersion: "Pular esta versÃ£o",
      openUpdates: "Abrir AtualizaÃ§Ãµes",
      whatsNew: "Novidades",
      viewLog: "Ver registro",
    },
    row: {
      versionChange: ({ from, to }: { from: string; to: string }) => `${from} â ${to}`,
      upToDateVersion: ({ version }: { version: string }) => `Atualizado Â· ${version}`,
      available: ({ version }: { version: string }) => `${version} disponÃ­vel`,
      downloading: ({ version }: { version: string }) => `Baixando ${version}`,
      downloadingUpdate: "Baixando atualizaÃ§Ã£o",
      updatingTo: ({ version }: { version: string }) => `Atualizando para ${version}â¦`,
      updating: "Atualizandoâ¦",
      restarting: "Reiniciandoâ¦",
      restartingService: "Reiniciando o serviÃ§o em segundo planoâ¦",
      readyVersion: ({ version }: { version: string }) => `${version} estÃ¡ pronta`,
      ready: "AtualizaÃ§Ã£o pronta",
      webNewBuild: "Uma versÃ£o mais recente do Happier estÃ¡ pronta",
      requiredApp: "Esta versÃ£o nÃ£o Ã© mais compatÃ­vel. Atualize para continuar usando o Happier.",
      appCheckFailed: "NÃ£o foi possÃ­vel verificar se hÃ¡ uma versÃ£o mais recente.",
      appDownloadFailed: "O download nÃ£o terminou.",
      appInstallFailed: "NÃ£o foi possÃ­vel instalar a atualizaÃ§Ã£o.",
      cachedRelease: "InformaÃ§Ãµes de versÃ£o em cache; nÃ£o sÃ£o atualizadas aqui",
      cachedReleaseChannel: ({ channel }: { channel: string }) => `InformaÃ§Ãµes de versÃ£o ${channel} em cache; nÃ£o sÃ£o atualizadas aqui`,
      manualUpdateInterruptsSessions: "Atualize nesta mÃ¡quina. Os serviÃ§os podem parar e as sessÃµes em execuÃ§Ã£o podem terminar.",
      latestUnknown: "NÃ£o foi possÃ­vel verificar se hÃ¡ uma versÃ£o mais recente",
      rolledBack: ({ kept, target }: { kept: string; target: string }) => `${target} nÃ£o iniciou nesta mÃ¡quina, entÃ£o ela continua na ${kept}.`,
      installedByYou: "Instalado por vocÃª",
      updateItYourWay: "Atualize do mesmo jeito que vocÃª instalou.",
      offline: "NÃ£o Ã© possÃ­vel atualizar offline",
      skipped: ({ version }: { version: string }) => `${version} ignorada`,
      checking: "Verificandoâ¦",
      failedGeneric: "A atualizaÃ§Ã£o nÃ£o terminou. Tente novamente.",
      remoteUnsupported: "Esta mÃ¡quina nÃ£o pode atualizar a linha de comando remotamente. Atualize diretamente na mÃ¡quina.",
      archiveExpandedByteLimit: "O runtime transferido excede o limite de tamanho de extraÃ§Ã£o. Atualize o Happier antes de tentar novamente.",
      updateNotVerified: "A atualizaÃ§Ã£o foi executada, mas a versÃ£o nÃ£o mudou.",
      rolledBackLocal: "A atualizaÃ§Ã£o nÃ£o iniciou, entÃ£o este computador voltou para a versÃ£o anterior.",
      smokeFailed: "A nova versÃ£o nÃ£o funcionou neste computador, entÃ£o nada mudou.",
      waitingReconnect: "Instalada, aguardando esta mÃ¡quina se reconectar",
      couldNotStart: ({ message }: { message: string }) => `NÃ£o foi possÃ­vel iniciar a atualizaÃ§Ã£o: ${message}`,
      restartsService: 'Reinicia o serviÃ§o em segundo plano; as sessÃµes se reconectam.',
      alreadyCurrent: 'JÃ¡ estÃ¡ atualizado',
      anotherUpdateRunning: 'Outra atualizaÃ§Ã£o estÃ¡ em andamento nesta mÃ¡quina. Tente novamente quando ela terminar.',
      outcomeUnknown: 'NÃ£o foi possÃ­vel confirmar que a atualizaÃ§Ã£o comeÃ§ou. Tente novamente para verificar.',
      othersUpToDate: ({ count }: { count: number }) => plural({ count, singular: "Mais 1 atualizado", plural: `Mais ${count} atualizados` }),
      waitingOffline: ({ count }: { count: number }) => plural({ count, singular: "1 atualizaÃ§Ã£o aguardando a mÃ¡quina voltar a ficar online", plural: `${count} atualizaÃ§Ãµes aguardando a mÃ¡quina voltar a ficar online` }),
    },
    footer: "As atualizaÃ§Ãµes sÃ£o instaladas em cada mÃ¡quina. Depois de uma atualizaÃ§Ã£o da linha de comando, o Happier reinicia o serviÃ§o em segundo plano daquela mÃ¡quina.",
    tray: {
      available: ({ count }: { count: number }) => `AtualizaÃ§Ãµes disponÃ­veis (${count})â¦`,
      running: "Atualizandoâ¦",
      ready: "Reiniciar para atualizar o Happier",
      required: "AtualizaÃ§Ã£o necessÃ¡riaâ¦",
      failed: "Uma atualizaÃ§Ã£o nÃ£o terminouâ¦",
    },
  },

  changelog: {
    // Used by the changelog screen
    version: ({ version }: { version: number }) => `VersÃ£o ${version}`,
    noEntriesAvailable: "Nenhuma entrada de changelog disponÃ­vel.",
  },

  releaseNotes: {
    viewFullChangelog: "Ver notas de versÃ£o completas",
    mediaUnavailable: "MultimÃ©dia indisponÃ­vel",
    storyDeck: {
      dragToDismiss: "Arrasta para fechar",
      letsGo: "Vamos lÃ¡!",
      slideAnnouncement: ({ title, current, total }: { title: string; current: number; total: number }) => `${title} - ${current} / ${total}`,
    },
    defaultTitle: "Novidades",
    onboardingShowcase: {
                "title": "Bem-vindo ao Happier",
                "subtitle": "Seus agentes de IA, em todos os lugares onde vocÃª trabalha.",
                "cards": {
                    "welcome": {
                        "title": "Bem-vindo ao Happier",
                        "everywhereTitle": "Seus agentes de IA, em todos os lugares onde vocÃª trabalha",
                        "everywhereBody": "Claude Code, Codex, OpenCode, Pi e muito mais: no celular, tablet, navegador ou desktop.",
                        "cockpitTitle": "Seu cockpit mÃ³vel",
                        "cockpitBody": "Chat, arquivos, Git, editor, terminal. Tudo o que vocÃª precisa para criar e lanÃ§ar seu prÃ³ximo projeto, na ponta dos dedos.",
                        "existingTitle": "SessÃµes existentes, jÃ¡ disponÃ­veis",
                        "existingBody": "Qualquer sessÃ£o Claude, Codex ou OpenCode rodando na sua mÃ¡quina, abra ao vivo no Happier.",
                        "voiceTitle": "Um assistente de voz para pensar junto",
                        "voiceBody": "Pergunte o que seus agentes estÃ£o fazendo, aprove solicitaÃ§Ãµes de permissÃ£o e envie mensagens. Sem usar as mÃ£os.",
                        "reviewTitle": "Revise diffs e deixe comentÃ¡rios",
                        "reviewBody": "Marque linhas especÃ­ficas em arquivos ou diffs, escolha quais notas enviar e entregue-as diretamente a um agente.",
                        "subagentsTitle": "Subagentes entre provedores",
                        "subagentsBody": "Inicie subagentes Codex a partir de uma sessÃ£o Claude. Divida o trabalho entre agentes. Encaminhe mensagens entre sessÃµes.",
                        "tuisTitle": "Use suas TUIs favoritas",
                        "tuisBody": "Execute Claude Code, Codex ou OpenCode na interface de terminal nativa. O Happier captura e sincroniza tudo em cada dispositivo.",
                        "inboxTitle": "Uma caixa de entrada. Todas as sessÃµes.",
                        "inboxBody": "Todas as aprovaÃ§Ãµes pendentes, solicitaÃ§Ãµes de permissÃ£o e sessÃµes prontas para revisÃ£o, de cada mÃ¡quina, em um sÃ³ lugar.",
                        "mcpTitle": "Uma configuraÃ§Ã£o MCP. Todos os provedores.",
                        "mcpBody": "Defina servidores MCP uma Ãºnica vez. Eles funcionam em todos os backends, inclusive provedores que nÃ£o oferecem suporte nativo a MCP.",
                        "controlTitle": "Enfileire, guie, bifurque, reverta",
                        "controlBody": "Enfileire mensagens enquanto o agente estÃ¡ ocupado. Guie uma execuÃ§Ã£o em andamento. Bifurque a partir de qualquer mensagem. DesfaÃ§a quando necessÃ¡rio.",
                        "automationsTitle": "AutomaÃ§Ãµes",
                        "automationsBody": "Agende sessÃµes recorrentes de agentes para monitorar PRs, verificar issues ou executar qualquer tarefa regularmente.",
                        "accountsTitle": "VÃ¡rias contas e acompanhamento de cota",
                        "accountsBody": "Conecte vÃ¡rias contas Claude ou OpenAI: pessoal, trabalho, equipe. Monitore o uso de cada uma diretamente no app.",
                        "promptsTitle": "Prompts, skills e perfis",
                        "promptsBody": "Prompts reutilizÃ¡veis, pacotes de skills e perfis de backend, sincronizados em todas as sessÃµes e dispositivos.",
                        "privacyTitle": "CÃ³digo aberto. Criptografado de ponta a ponta. Auto-hospedÃ¡vel.",
                        "privacyBody": "Suas sessÃµes ficam privadas. O cÃ³digo Ã© aberto. Hospede vocÃª mesmo com um Ãºnico comando.",
                        "petsTitle": "ConheÃ§a Pets",
                        "petsBody": "Um pequeno companheiro para as sessÃµes longas. Ãtil? Talvez. Charmoso? Com certeza."
                    },
                    "anywhere": {
                        "title": "Comece em qualquer lugar. Continue em todos.",
                        "wideTitle": "Comece em qualquer lugar.\nContinue em todo lugar.",
                        "body": "Inicie uma sessÃ£o de qualquer lugar. Acompanhe ao vivo, envie mensagens e aprove permissÃµes pelo celular, navegador ou desktop.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para sessÃµes de agentes entre dispositivos."
                    },
                    "terminalTuis": {
                        "title": "VocÃª ama o terminal? NÃ³s tambÃ©m!",
                        "wideTitle": "VocÃª ama o terminal?\nNÃ³s tambÃ©m!",
                        "body": "Execute Claude Code, Codex ou OpenCode na interface de terminal nativa. Acompanhe, envie mensagens e aprove permissÃµes pelo celular.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para sincronizaÃ§Ã£o de TUI de terminal."
                    },
                    "cockpit": {
                        "title": "Tudo o que vocÃª precisa. A um toque.",
                        "wideTitle": "Tudo o que vocÃª precisa.\nA um toque",
                        "body": "Chat, arquivos, Git, editor, terminal. Interaja com seu agente, navegue e edite arquivos, revise diffs, gerencie branches Git, abra PRs e abra um terminal ao vivo.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para o cockpit mÃ³vel."
                    },
                    "existingSessions": {
                        "title": "SessÃµes Claude, Codex, OpenCode existentes? JÃ¡ estÃ£o lÃ¡.",
                        "body": "Navegue por qualquer sessÃ£o Claude, Codex ou OpenCode, em execuÃ§Ã£o ou nÃ£o.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para sessÃµes de provedores existentes."
                    },
                    "voiceAssistant": {
                        "title": "Um colega com quem vocÃª pode conversar",
                        "wideTitle": "Assistente de voz: um colega com quem vocÃª pode conversar",
                        "body": "O assistente de voz monitora todas as suas sessÃµes em execuÃ§Ã£o. Pense nas prÃ³ximas mudanÃ§as, aprove permissÃµes e muito mais, sem usar as mÃ£os.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para o assistente de voz."
                    },
                    "reviewComments": {
                        "title": "Revise cÃ³digo e deixe comentÃ¡rios",
                        "body": "Navegue pelas mudanÃ§as e diffs do seu agente. Marque as linhas exatas que vocÃª quer abordar. Envie-as a um agente na sessÃ£o atual ou em uma nova.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para comentÃ¡rios de revisÃ£o."
                    },
                    "subagents": {
                        "title": "Uma sessÃ£o, subagentes multiprovedor",
                        "body": "Inicie Codex, Claude ou qualquer outro subagente em qualquer sessÃ£o. Use a forÃ§a de cada um e faÃ§a todos trabalharem juntos na mesma sessÃ£o.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para subagentes entre provedores."
                    },
                    "inbox": {
                        "title": "Nunca mais perca o fio da conversa",
                        "body": "Rodando 10 sessÃµes ao mesmo tempo e perdendo o que precisa da sua atenÃ§Ã£o? Sua caixa de entrada mostra toda a atividade, de cada sessÃ£o e mÃ¡quina.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para a caixa de entrada global."
                    },
                    "mcp": {
                        "title": "Uma configuraÃ§Ã£o. Todos os provedores.",
                        "wideTitle": "Uma configuraÃ§Ã£o.\nTodos os provedores.",
                        "body": "Defina MCPs uma vez no Happier e eles funcionam em todos os backends, atÃ© mesmo os que nÃ£o oferecem suporte nativo a MCP. Gerencie skills, prompts e mais!",
                        "alt": "Imagem abstrata de espaÃ§o reservado para configuraÃ§Ã£o MCP compartilhada."
                    },
                    "queue": {
                        "title": "Enfileire, guie, bifurque, reverta",
                        "body": "Enfileire mensagens enquanto o agente estÃ¡ ocupado. Guie uma sessÃ£o em execuÃ§Ã£o. Bifurque a partir de qualquer mensagem. Reverta se algo sair do controle.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para ferramentas de controle de sessÃ£o."
                    },
                    "automations": {
                        "title": "Seu agente, agendado",
                        "body": "Agende sessÃµes recorrentes para monitorar pull requests, verificar issues ou executar qualquer tarefa regularmente.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para automaÃ§Ãµes agendadas de agentes."
                    },
                    "accounts": {
                        "title": "VÃ¡rias contas e acompanhamento de cota",
                        "body": "Conecte vÃ¡rias contas OpenAI ou Claude. Monitore uso e cotas de cada uma diretamente no app.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para contas conectadas e cotas."
                    },
                    "privacy": {
                        "title": "CÃ³digo aberto. Criptografado de ponta a ponta.",
                        "wideTitle": "CÃ³digo aberto.\nCriptografado de ponta a ponta.",
                        "body": "Seu cÃ³digo, prompts e conteÃºdo de sessÃ£o sÃ£o criptografados no seu dispositivo antes de chegar a qualquer servidor. Privado por design. Aberto por padrÃ£o.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para privacidade e auto-hospedagem."
                    },
                    "pets": {
                        "title": "Nunca se sinta sozinho. ConheÃ§a Pets.",
                        "wideTitle": "Nunca se sinta sozinho.\nConheÃ§a Pets.",
                        "body": "Um pequeno companheiro que ajuda vocÃª a manter o ritmo entre sessÃµes. Ãtil? Talvez. Charmoso? Com certeza.",
                        "alt": "Imagem abstrata de espaÃ§o reservado para Pets."
                    }
                }
            },
  },

  terminal: {
    // Used by terminal connection screens
    webBrowserRequired: "Navegador web necessÃ¡rio",
    webBrowserRequiredDescription:
      "Links de conexÃ£o de terminal sÃ³ podem ser abertos em um navegador web por questÃµes de seguranÃ§a. Use o leitor de cÃ³digo QR ou abra este link num computador.",
    processingConnection: "Processando conexÃ£o...",
    invalidConnectionLink: "Link de conexÃ£o invÃ¡lido",
    invalidConnectionLinkDescription:
      "O link de conexÃ£o estÃ¡ ausente ou invÃ¡lido. Verifique a URL e tente novamente.",
    connectTerminal: "Conectar terminal",
    terminalRequestDescription:
      "Um terminal estÃ¡ solicitando conexÃ£o Ã  sua conta Happier Coder. Isso permitirÃ¡ que o terminal envie e receba mensagens com seguranÃ§a.",
    connectionDetails: "Detalhes da conexÃ£o",
    publicKey: "Chave pÃºblica",
    encryption: "Criptografia",
    endToEndEncrypted: "Criptografia ponta a ponta",
    acceptConnection: "Aceitar conexÃ£o",
    connecting: "Conectando...",
    reject: "Rejeitar",
    security: "SeguranÃ§a",
    securityFooter:
      "Este link de conexÃ£o foi processado com seguranÃ§a no seu navegador e nunca foi enviado para nenhum servidor. Seus dados privados permanecerÃ£o seguros e apenas vocÃª pode descriptografar as mensagens.",
    securityFooterDevice:
      "Esta conexÃ£o foi processada com seguranÃ§a no seu dispositivo e nunca foi enviada para nenhum servidor. Seus dados privados permanecerÃ£o seguros e apenas vocÃª pode descriptografar as mensagens.",
    clientSideProcessing: "Processamento do lado cliente",
    linkProcessedLocally: "Link processado localmente no navegador",
    linkProcessedOnDevice: "Link processado localmente no dispositivo",
    switchServerToConnectTerminal: ({ serverUrl }: { serverUrl: string }) =>
      `Esta conexÃ£o Ã© para ${serverUrl}. Trocar de servidor e continuar?`,
  },

  terminalEmbedded: {
    dockMenuA11y: "Ancorar terminal",
    settings: {
      locationTitle: "Local do terminal incorporado",
    },
    quickKeys: {
      esc: "ESC",
      tab: "TAB",
      ctrlC: "Ctrl + C",
      ctrlD: "Ctrl + D",
      enter: "Enter âµ",
    },
    location: {
      sidebar: "Barra lateral",
      details: "Painel de detalhes",
      bottom: "Painel inferior",
    },
    errors: {
      missingMachineTarget: "Esta sessÃ£o estÃ¡ sem um destino de mÃ¡quina.",
      rpcTargetUnavailable: "O RPC da mÃ¡quina nÃ£o estÃ¡ disponÃ­vel para esta mÃ¡quina.",
      machineUnreachable: "A mÃ¡quina nÃ£o estÃ¡ acessÃ­vel.",
      disabled: "O suporte a terminal estÃ¡ desativado na configuraÃ§Ã£o do daemon. Ative-o e reinicie o daemon.",
      notFound: "SessÃ£o de terminal nÃ£o encontrada. Tente reiniciar.",
      cwdDenied: "O daemon nÃ£o tem permissÃ£o para usar este diretÃ³rio de trabalho.",
      spawnFailed: "Falha ao iniciar o processo do terminal.",
      invalidRequest: "SolicitaÃ§Ã£o de terminal invÃ¡lida.",
      busy: "O terminal estÃ¡ ocupado. Tente novamente.",
    },
  },

  modals: {
    // Used across connect flows and settings
    authenticateTerminal: "Autenticar terminal",
    pasteUrlFromTerminal: "Cole a URL de autenticaÃ§Ã£o do seu terminal",
    deviceLinkedSuccessfully: "Dispositivo vinculado com sucesso",
    terminalConnectedSuccessfully: "Terminal conectado com sucesso",
    terminalAlreadyConnected: "ConexÃ£o JÃ¡ Utilizada",
    terminalConnectionAlreadyUsedDescription: "Este link de conexÃ£o jÃ¡ foi usado por outro dispositivo. Para conectar vÃ¡rios dispositivos ao mesmo terminal, saia e faÃ§a login na mesma conta em todos os dispositivos.",
    authRequestExpired: "ConexÃ£o Expirada",
    authRequestExpiredDescription: "Este link de conexÃ£o expirou. Por favor, gere um novo link a partir do seu terminal.",
    pleaseSignInFirst: "Por favor, faÃ§a login (ou crie uma conta) primeiro.",
    invalidAuthUrl: "URL de autenticaÃ§Ã£o invÃ¡lida",
    microphoneAccessRequiredTitle: "Ã necessÃ¡rio acesso ao microfone",
    microphoneAccessRequiredRequestPermission:
      "O Happier precisa de acesso ao seu microfone para o chat por voz. Conceda a permissÃ£o quando solicitado.",
    microphoneAccessRequiredEnableInSettings:
      "O Happier precisa de acesso ao seu microfone para o chat por voz. Ative o acesso ao microfone nas configuraÃ§Ãµes do seu dispositivo.",
    microphoneAccessRequiredBrowserInstructions:
      "Permita o acesso ao microfone nas configuraÃ§Ãµes do navegador. Talvez seja necessÃ¡rio clicar no Ã­cone de cadeado na barra de endereÃ§os e habilitar a permissÃ£o do microfone para este site.",
    openSettings: "Abrir configuraÃ§Ãµes",
    developerMode: "Modo desenvolvedor",
    developerModeEnabled: "Modo desenvolvedor ativado",
    developerModeDisabled: "Modo desenvolvedor desativado",
    disconnectGithub: "Desconectar GitHub",
    disconnectGithubConfirm:
      "Ao desconectar, Amigos e o compartilhamento entre amigos ficam desativados atÃ© vocÃª reconectar.",
    disconnectService: ({ service }: { service: string }) =>
      `Desconectar ${service}`,
    disconnectServiceConfirm: ({ service }: { service: string }) =>
      `Tem certeza de que deseja desconectar ${service} da sua conta?`,
    disconnect: "Desconectar",
    failedToConnectTerminal: "Falha ao conectar terminal",
    cameraPermissionsRequiredToConnectTerminal:
      "PermissÃµes de cÃ¢mera sÃ£o necessÃ¡rias para conectar terminal",
    failedToLinkDevice: "Falha ao vincular dispositivo",
    deviceLinkRequestNotFound: "NÃ£o foi encontrado nenhum pedido de vinculaÃ§Ã£o pendente neste relay. Verifique se ambos os dispositivos usam o mesmo relay e gere um novo cÃ³digo QR.",
    cameraPermissionsRequiredToScanQr:
      "PermissÃµes de cÃ¢mera sÃ£o necessÃ¡rias para escanear cÃ³digos QR",
    qrScannerUnavailable:
      "NÃ£o foi possÃ­vel abrir o leitor de QR. Tente novamente ou insira a URL manualmente.",
  },

  navigation: {
    // Navigation titles and screen headers
    connectTerminal: "Conectar terminal",
    linkNewDevice: "Vincular novo dispositivo",
    restoreWithSecretKey: "Restaurar com chave secreta",
    whatsNew: "Novidades",
    friends: "Amigos",
    automations: "AutomaÃ§Ãµes",
    automation: "AutomaÃ§Ã£o",
    newAutomation: "Nova automaÃ§Ã£o",
    sourceControl: "Controle de versÃ£o",
    developerTools: "Ferramentas de desenvolvedor",
    listComponentsDemo: "Demo de componentes de lista",
    typography: "Tipografia",
    colors: "Cores",
    toolViewsDemo: "Demo de visualizaÃ§Ãµes de ferramentas",
    maskedProgress: "Progresso mascarado",
    shimmerViewDemo: "Demo de efeito de brilho",
    multiTextInput: "Entrada de texto mÃºltipla",
    connectClaude: "Conectar ao Claude",
    zenNewTask: "Nova tarefa",
    zenTaskDetails: "Detalhes da tarefa",
  },

  welcome: {
    // Main welcome screen for unauthenticated users
    title: "Cliente mÃ³vel Codex e Claude Code",
    subtitle:
      "Criptografia de ponta a ponta por padrÃ£o, com restauraÃ§Ã£o da conta nos seus outros dispositivos.",
    createAccount: "Criar conta",
    chooseEncryptionTitle: "Escolha a criptografia",
    chooseEncryptionBody: "Este servidor oferece suporte a contas criptografadas e nÃ£o criptografadas. Escolha como vocÃª quer armazenar os dados da sua conta.",
    chooseEncryptionEncrypted: "Continuar com criptografia de ponta a ponta",
    chooseEncryptionPlain: "Continuar sem criptografia",
    signUpWithProvider: ({ provider }: { provider: string }) =>
      `Continuar com ${provider}`,
    signInWithCertificate: "Entrar com certificado",
    linkOrRestoreAccount: "Vincular ou restaurar conta",
    loginWithMobileApp: "Fazer login com aplicativo mÃ³vel",
    serverUnavailableTitle: "NÃ£o Ã© possÃ­vel conectar ao Relay",
    serverUnavailableBody: ({ serverUrl }: { serverUrl: string }) =>
      `NÃ£o conseguimos conectar a ${serverUrl}. Tente novamente ou escolha outro Relay para continuar.`,
    serverIncompatibleTitle: "Relay nÃ£o suportado",
    serverIncompatibleBody: ({ serverUrl }: { serverUrl: string }) =>
      `O Relay em ${serverUrl} retornou uma resposta inesperada. Atualize esse Relay ou escolha outro Relay para continuar.`,

    // Unified onboarding redesign â BrandPanel (left pane / mobile hero)
    brandTaglineLine1: "Comece em qualquer lugar.",
    brandTaglineLine2: "Continue em todo lugar.",
    brandSubTagline: "Um centro de controle para cada agente de programaÃ§Ã£o â em todos os dispositivos que vocÃª tem.",
    brandTrustStrip: "CRIPTOGRAFIA DE PONTA A PONTA Â· CÃDIGO ABERTO Â· AUTO-HOSPEDÃVEL",
    providerMarkRowAccessibilityLabel: "Agentes de programaÃ§Ã£o com IA compatÃ­veis",

    // Unified onboarding redesign â welcome decision (right pane)
    welcomeQuestionTitle: "Bem-vindo.",
    welcomeQuestionSubtitle: "Ã a sua primeira vez aqui?",
    welcomeQuestionBody: "Happier Ã© o centro de controle dos seus agentes de programaÃ§Ã£o com IA. Sem precisar de e-mail. Sua conta Ã© uma chave privada, gerada neste dispositivo.",

    welcomePrimaryButton: "Primeira vez aqui â vamos comeÃ§ar",
    welcomePrimarySubtitle: "Um toque. Sem formulÃ¡rio. Sua chave vive aqui.",

    welcomeSecondaryButton: "Entrar â jÃ¡ uso o Happier",
    welcomeSecondarySubtitle: "Escaneie um cÃ³digo QR ou insira sua chave secreta",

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
    welcomeReturningTitle1: "Bem-vindo de volta.",
    welcomeReturningTitle2: "Que bom te ver.",
    welcomeReturningTitle3: "Que bom que vocÃª veio.",
    welcomeReturningTitle4: "Sinta-se em casa.",
    welcomeReturningSubtitle1: "Vamos retomar de onde paramos.",
    welcomeReturningSubtitle2: "Pronto para comeÃ§ar?",
    welcomeReturningSubtitle3: "O que vamos construir hoje?",

    // Returning-user buttons. For returning users we invert the visual
    // hierarchy: Login becomes the filled primary action (probability of
    // intent is high), Start fresh becomes the bordered secondary action.
    // "I already use Happier" is dropped from the login button title for
    // returning users because â they obviously do already use Happier.
    welcomeReturningLoginButton: "Entrar â vamos retomar de onde paramos",
    welcomeReturningStartFreshButton: "Comece do zero â crie uma nova conta",
    welcomeReturningStartFreshSubtitle: "Gere uma nova chave neste dispositivo.",

    // Welcome step footer links
    welcomeFooterRelay: "Auto-hospedagem?",
    welcomeFooterRelayAction: "Use seu prÃ³prio Relay",
    // Shown in place of welcomeFooterRelay when the active server is a
    // custom (non-Happier-Cloud) relay. The action below the label is the
    // relay's host (optionally with :port) followed by a small pencil
    // icon so the user can tap to edit. Long hostnames are truncated with
    // a tail-ellipsis to avoid colliding with the right-side Docs group.
    welcomeFooterRelayActiveLabel: "Seu relay:",
    welcomeFooterRelayEditAccessibility: "Alterar relay",
    welcomeFooterDocs: "Precisa de ajuda?",
    welcomeFooterDocsAction: "DocumentaÃ§Ã£o",
    welcomeFooterGithubLabel: "RepositÃ³rio do GitHub",
    welcomeFooterDiscordLabel: "Comunidade do Discord",

    // Mobile brand hero CTA
    brandHeroGetStarted: "ComeÃ§ar",
  },

      sessionGettingStarted: {

          title: {

              connectMachine: 'Configura este computador',

              startDaemon: 'Reconecta este computador',

              createSession: 'Cria uma sessÃ£o',

              selectSession: 'Seleciona uma sessÃ£o',

              loading: 'Carregandoâ¦',

          },
        cliFollowUpTitle: 'Alternativa pelo terminal (opcional)',
        manualDisclosure: {
            show: 'Mostrar os passos manuais do terminal',
            hide: 'Ocultar os passos manuais do terminal',
        },

          subtitle: {

              connectMachine: ({ targetLabel }: { targetLabel: string }) =>

                  `Use o fluxo de configuraÃ§Ã£o da Ã¡rea de trabalho para conectar este computador a ${targetLabel}. Abra os passos manuais apenas se preferir o caminho do terminal.`,

              startDaemon: ({ targetLabel }: { targetLabel: string }) =>

                  `Use o fluxo de configuraÃ§Ã£o da Ã¡rea de trabalho para reconectar o serviÃ§o em segundo plano de ${targetLabel}. Abra os passos manuais apenas se vocÃª jÃ¡ estiver nesse computador.`,
              connectMachineElsewhere: ({ targetLabel }: { targetLabel: string }) => `Abra o Happier no computador que vocÃª quer conectar a ${targetLabel}, ou execute nele os passos de terminal abaixo.`,
              startDaemonElsewhere: ({ targetLabel }: { targetLabel: string }) => `Abra o Happier nesse computador para reconectar o serviÃ§o em segundo plano a ${targetLabel}, ou execute nele os passos de terminal abaixo.`,

              createSession: 'Comece uma sessÃ£o nova com o botÃ£o + ou a partir do terminal.',

              selectSession: 'Escolha uma sessÃ£o na barra lateral para vÃª-la aqui.',

              loading: 'Buscando suas mÃ¡quinas e sessÃµesâ¦',

          },

          steps: {

              openSetup: {

                  title: 'Use o fluxo de configuraÃ§Ã£o da Ã¡rea de trabalho',

                  description: 'Este Ã© o caminho recomendado. Ele configura o Relay, instala o serviÃ§o em segundo plano e mantÃ©m o restante da configuraÃ§Ã£o no app.',

              },

              startDaemonOpenSetup: {

                  description: 'Use o fluxo de configuraÃ§Ã£o da Ã¡rea de trabalho para reconectar ou reparar o serviÃ§o em segundo plano neste computador antes de recorrer aos comandos do terminal.',

              },

              installCli: {

                  title: 'Instale a CLI',

                  description: 'Execute isto uma vez na mÃ¡quina que vocÃª quer conectar.',

                  copyLabel: 'Comando de instalaÃ§Ã£o',

              },

              serverSetup: {

                  title: 'Defina o Relay ativo',

                  description: 'Ã uma configuraÃ§Ã£o Ãºnica para que os prÃ³ximos comandos apontem para o Relay correto.',

                  copyLabel: 'ConfiguraÃ§Ã£o do Relay',

              },

              authLogin: {

                  title: 'Entrar',

                  description: 'Isso mostra um QR / link para conectar seu terminal Ã  sua conta.',

                  copyLabel: 'Login de autenticaÃ§Ã£o',

              },

              daemonInstall: {

                  title: 'Instale o serviÃ§o em segundo plano (recomendado)',

                  description: 'MantÃ©m o Happier pronto em segundo plano para inicializaÃ§Ãµes remotas.',

                  copyLabel: 'InstalaÃ§Ã£o do daemon',

              },

              startDaemonInstall: {

                  description: 'Instala um serviÃ§o de usuÃ¡rio sempre ativo e o inicia.',

              },

              daemonStart: {

                  title: 'Inicie o serviÃ§o em segundo plano uma vez',

                  description: 'Use isto se vocÃª sÃ³ precisa que ele esteja em execuÃ§Ã£o agora.',

                  copyLabel: 'InicializaÃ§Ã£o do daemon',

              },

              createSession: {

                  title: 'Crie uma sessÃ£o',

                  description: 'Use o botÃ£o + no app ou execute uma destas opÃ§Ãµes no terminal.',

                  copyLabel: 'Criar sessÃ£o',

              },

              startSession: {

                  title: 'Inicie uma sessÃ£o a partir do seu computador',

                  description: 'Ou use o botÃ£o + no app.',

                  copyLabel: 'Iniciar sessÃ£o',

              },

          },

      },


    setupSurface: {
        acquisitionResolvingReleaseStatus: "Buscando a versÃ£o da linha de comando do Happier.",
        acquisitionDownloadingStatus: "Baixando a linha de comando do Happier.",
        acquisitionVerifyingStatus: "Verificando o download.",
        acquisitionUnpackingStatus: "Descompactando a linha de comando do Happier.",
        acquisitionInstallingStatus: "Instalando a linha de comando do Happier.",
        acquisitionFinalizingStatus: "Finalizando a instalaÃ§Ã£o da linha de comando.",
        acquisitionCheckingCliStatus: "Verificando a linha de comando do Happier.",
        acquisitionCheckingDaemonStatus: "Verificando o serviÃ§o em segundo plano.",
        acquisitionReleaseFailed: "O Happier nÃ£o encontrou a versÃ£o da linha de comando. Tente novamente.",
        acquisitionDownloadFailed: "O download da linha de comando nÃ£o foi concluÃ­do. Tente novamente.",
        acquisitionVerificationFailed: "O Happier nÃ£o conseguiu verificar o download. Tente novamente.",
        acquisitionInstallFailed: "A instalaÃ§Ã£o da linha de comando nÃ£o foi concluÃ­da. Tente novamente.",
        acquisitionDownloadBytes: ({ received }: { received: string }) => `${received} baixados`,
        acquisitionDownloadBytesTotal: ({ received, total }: { received: string; total: string }) => `${received} de ${total} baixados`,
    checkingTitle: 'Verificando este computador',
    checkingStatus: ({ relay }: { relay: string }) => `Estamos vendo o que este computador jÃ¡ tem para ${relay}.`,
    workingTitle: 'Configurando este computador',
    movingTitle: ({ relay }: { relay: string }) => `Movendo este computador para ${relay}`,
    stagePrepareStatus: 'Preparando a linha de comando do Happier neste computador.',
    stageConnectStatus: ({ relay }: { relay: string }) => `Conectando este computador a ${relay}. VocÃª nÃ£o precisa fazer nada.`,
    stageConnectStatusAs: ({ relay, account }: { relay: string; account: string }) => `Conectando este computador a ${relay} como ${account}. VocÃª nÃ£o precisa fazer nada.`,
    stageServiceStatus: 'Instalando o serviÃ§o em segundo plano que mantÃ©m suas sessÃµes acessÃ­veis.',
    stageServiceStartStatus: 'Iniciando o serviÃ§o em segundo plano que mantÃ©m suas sessÃµes acessÃ­veis.',
    stageServiceRestartStatus: 'Reiniciando o serviÃ§o em segundo plano com as novas configuraÃ§Ãµes.',
    stageVerifyStatus: ({ relay }: { relay: string }) => `Verificando se este computador responde em ${relay}.`,
    blockedTitle: 'ConfiguraÃ§Ã£o interrompida',
    blockedStatusFallback: 'A configuraÃ§Ã£o nÃ£o pÃ´de terminar. Sua conta e suas sessÃµes continuam intactas.',
    blockedServiceConflictStatus: 'Primeiro Ã© preciso resolver outro serviÃ§o em segundo plano deste computador. Ele ficou como estava â abra Detalhes para ver qual.',
    blockedServiceManagerUnavailableStatus: 'O Happier nÃ£o pode configurar o serviÃ§o em segundo plano neste computador. Abra Detalhes para obter ajuda ou continue com suas outras mÃ¡quinas.',
    blockedConsentDeclinedStatus: 'A configuraÃ§Ã£o parou. O serviÃ§o em segundo plano que jÃ¡ existia ficou exatamente como estava.',
    blockedAccountKeptStatus: 'A configuraÃ§Ã£o parou. Este computador continua conectado Ã  conta em que estÃ¡ com sessÃ£o iniciada.',
    blockedAccountChangedStatus: 'Este computador entrou em outra conta enquanto a configuraÃ§Ã£o decorria, por isso ela parou antes do emparelhamento. Tente de novo.',
    blockedPairingDeclinedStatus: 'Este computador nÃ£o foi aprovado para se conectar. Sua conta e suas sessÃµes continuam intactas.',
    blockedPairingIncompleteStatus: 'A conexÃ£o deste computador nÃ£o terminou.',
    blockedCliOutdatedStatus: 'A linha de comando do Happier neste computador Ã© mais antiga do que a configuraÃ§Ã£o precisa. Atualize o Happier e tente de novo.',
    blockedCliChannelOutdatedStatus: ({ channel }: { channel: string }) => `Este computador usa a CLI ${channel}, que Ã© mais antiga do que este app precisa.`,
    blockedCliChannelOutdatedVersionStatus: ({ channel, version }: { channel: string; version: string }) => `Este computador usa a CLI ${channel}. A versÃ£o mais recente, ${version}, Ã© mais antiga do que este app precisa.`,
    blockedCliUnresponsiveStatus: 'A linha de comando do Happier parou de responder.',
        blockedCliUnavailableStatus: "O Happier nÃ£o conseguiu iniciar sua linha de comando neste computador.",
    blockedCliFailedStatus: 'O Happier nÃ£o conseguiu terminar de ler a configuraÃ§Ã£o deste computador.',
    blockedStepStatus: ({ step }: { step: string }) => `NÃ£o foi possÃ­vel concluir: ${step}`,
    unreachableStatus: ({ relay }: { relay: string }) => `Este computador ainda nÃ£o responde em ${relay}.`,
    notConvergedStatus: ({ relay }: { relay: string }) => `O serviÃ§o em segundo plano deste computador ainda nÃ£o terminou de iniciar para ${relay}.`,
    canceledTitle: 'ConfiguraÃ§Ã£o cancelada',
    canceledStatus: 'Nada ficou pela metade. Executar a configuraÃ§Ã£o de novo continua daqui.',
    stepOfTotal: ({ step, total }: { step: number; total: number }) => `Etapa ${step} de ${total}`,
    hideDetails: 'Ocultar detalhes',
    consentTitle: 'Substituir o serviÃ§o em segundo plano deste computador?',
    consentBodyFallback: 'JÃ¡ existe um serviÃ§o em segundo plano do Happier neste computador que nÃ£o Ã© gerenciado por este app.',
    consentServicesList: ({ services }: { services: string }) => `ServiÃ§os afetados: ${services}`,
    consentConfirm: 'Substituir',
    consentKeep: 'Manter o serviÃ§o atual',
    relayMoveTitle: 'Mover o serviÃ§o em segundo plano para este Relay?',
    relayMoveBody: ({ relay }: { relay: string }) => `O servi\u00e7o em segundo plano deste computador est\u00e1 noutro Relay. Mov\u00ea-lo para ${relay}?`,
    relayMoveConfirm: 'Mover',
    relayMoveKeep: 'Deixar como estÃ¡',
    relayMoveAlways: 'Mover sempre',
    relayConnectToo: ({ relay }: { relay: string }) => `Conectar tambÃ©m a ${relay}`,
    relayMoveBodyFromTo: ({ from, to }: { from: string; to: string }) => `O serviÃ§o em segundo plano deste computador estÃ¡ conectado a ${from}. MovÃª-lo para ${to}? Ele deixarÃ¡ de responder em ${from}.`,
    accountMoveTitle: ({ account }: { account: string }) => `Mudar este computador para ${account}?`,
    accountMoveBody: ({ from, to, relay }: { from: string; to: string; relay: string }) => `Este computador estÃ¡ conectado a ${relay} como ${from}. Depois de mudar para ${to}, ${from} nÃ£o alcanÃ§arÃ¡ mais este computador.`,
    accountMoveBodyAcrossRelays: ({ from, fromRelay, to, toRelay }: { from: string; fromRelay: string; to: string; toRelay: string }) => `Este computador estÃ¡ conectado a ${fromRelay} como ${from}. Depois de mudar para ${to} em ${toRelay}, ${from} nÃ£o alcanÃ§arÃ¡ mais este computador.`,
    accountMoveConfirm: 'Mudar',
    consentTakeoverTitle: 'Deixar o Happier gerenciar o serviÃ§o em segundo plano aqui?',
    consentTakeoverConfirm: 'Assumir',
    continueWithoutAction: 'Continuar sem este computador',
    updateCliAction: 'Atualizar',
    cliChoiceTitle: ({ version }: { version: string }) => `A CLI do Happier ${version} jÃ¡ estÃ¡ instalada`,
    cliChoiceTitleUnknownVersion: 'A CLI do Happier jÃ¡ estÃ¡ instalada',
    cliChoiceBody: ({ path }: { path: string }) => `Ela estÃ¡ em ${path}. O Happier pode instalar a prÃ³pria cÃ³pia, mantÃª-la atualizada e colocÃ¡-la primeiro no seu PATH, ou vocÃª pode continuar usando esta.`,
    cliChoiceBodyOutdated: ({ path }: { path: string }) => `Ela estÃ¡ em ${path} e Ã© antiga demais para a configuraÃ§Ã£o. O Happier pode instalar a prÃ³pria cÃ³pia atualizada e colocÃ¡-la primeiro no seu PATH, ou vocÃª pode manter a sua e atualizÃ¡-la vocÃª mesmo.`,
    cliChoiceTitleMissing: 'Sua CLI do Happier nÃ£o estÃ¡ mais instalada',
    cliChoiceBodyMissing: ({ path }: { path: string }) => `VocÃª escolheu manter a que estava em ${path}, e ela nÃ£o estÃ¡ mais lÃ¡. O Happier pode instalar a prÃ³pria cÃ³pia e mantÃª-la atualizada, ou vocÃª pode reinstalar a sua e continuar usando-a.`,
    cliChoiceBodyKeepBlocked: ({ path, link }: { path: string; link: string }) => `Ela estÃ¡ em ${path}, mas novos terminais executam primeiro a CLI do Happier por meio de ${link}, que o Happier nÃ£o adicionou. Deixe o Happier gerenciar a linha de comando, ou remova ${link} e execute a configuraÃ§Ã£o de novo para manter a sua.`,
    cliChoiceNotNow: 'Agora nÃ£o',
    cliChoiceManage: 'Deixar o Happier gerenciar',
    cliChoiceKeep: 'Manter a minha',
    blockedCliChoiceStatus: 'A configuraÃ§Ã£o parou antes de alterar qualquer coisa. Escolha quem gerencia a linha de comando para continuar.',
    blockedCliOwnOutdatedStatus: ({ command }: { command: string }) => `Sua linha de comando Ã© antiga demais para a configuraÃ§Ã£o. Atualize-a com ${command}`,
    blockedCliOwnOutdatedUnknownStatus: 'Sua linha de comando Ã© antiga demais para a configuraÃ§Ã£o. Atualize-a onde vocÃª a instalou.',
    blockedCliOwnMissingStatus: 'A linha de comando que vocÃª manteve nÃ£o estÃ¡ mais instalada. Reinstale-a ou deixe o Happier gerenciar a linha de comando.',
    cliTrustTitle: 'Aprovar esta linha de comandos?',
    cliTrustBody: ({ command }: { command: string }) => `O Happier nÃ£o instalou a linha de comandos em ${command}. AprovÃ¡-la permite-lhe ler e escrever as sessÃµes desta conta. Aprove apenas a que colocou vocÃª mesmo.`,
    cliTrustBodyUnknownCommand: 'O Happier nÃ£o instalou esta linha de comandos. AprovÃ¡-la permite-lhe ler e escrever as sessÃµes desta conta. Aprove apenas a que colocou vocÃª mesmo.',
    cliTrustApprove: 'Aprovar',
  },

  setupOnboarding: {
          screenTitle: 'Configura este computador',
          webDesktopOnlyTitle: 'Ã necessÃ¡rio o app de desktop',
          webDesktopOnlyBody: 'Abra o app de desktop para configurar este computador. O app web pode mostrar o status, mas nÃ£o pode instalar ou configurar o serviÃ§o em segundo plano.',
          preAuthTitle: 'Escolha o seu Relay antes de entrar',
          preAuthBody: 'Escolha o Relay que vocÃª quer usar neste computador antes de criar, restaurar ou entrar em uma conta.',
          preAuthContinueHint: 'Quando vocÃª continuar, o Happier o levarÃ¡ de volta para entrar no Relay selecionado e depois retornarÃ¡ aqui para concluir a configuraÃ§Ã£o.',
    currentRelayTitle: 'Relay selecionado',
    currentRelayDescription: ({ relayUrl }: { relayUrl: string }) => `Relay selecionado: ${relayUrl}`,
    savedRelaysTitle: 'Relays salvos',
    customRelayUrlLabel: 'URL do Relay',
    relayNameLabel: 'Nome do Relay',
    addAndUseRelay: 'Adicionar Relay',
    changeRelayAction: 'Usar uma URL de Relay diferente',
          continueToAuth: 'Continuar com o Relay selecionado',
          continueWithLocalRelayAction: 'Continuar com este Relay local',
    postAuthTitle: 'Concluir a configuraÃ§Ã£o deste computador',
    postAuthBody: 'VocÃª entrou. Continue com o fluxo de configuraÃ§Ã£o local para deixar este computador pronto para o Relay selecionado.',
    controlPanelTitle: 'Resumo de prontidÃ£o',
    activeRelaySummaryTitle: 'Relay ativo',
    resumeIntentTitle: 'Continuar a configuraÃ§Ã£o neste computador',
          resumeIntentBody: 'Entre ou crie uma conta para continuar configurando este computador para o Relay selecionado.',
          openSetupAction: 'Configurar este computador',
      },

  review: {
    // Used by utils/requestReview.ts
    enjoyingApp: "Curtindo o aplicativo?",
    feedbackPrompt: "AdorarÃ­amos ouvir seu feedback!",
    yesILoveIt: "Sim, eu amo!",
    notReally: "NÃ£o muito",
  },

	  items: {
	    // Used by Item component for copy toast
	    copiedToClipboard: ({ label }: { label: string }) =>
	      `${label} copiado para a Ã¡rea de transferÃªncia`,
	    failedToCopyToClipboard: "Falha ao copiar para a Ã¡rea de transferÃªncia",
	  },

    machine: {
    offlineUnableToSpawn:
      "Inicializador desativado enquanto a mÃ¡quina estÃ¡ offline",
    offlineHelp:
      "â¢ Verifique se seu computador estÃ¡ online\nâ¢ Execute `happier daemon status` para diagnosticar\nâ¢ VocÃª estÃ¡ usando a versÃ£o mais recente do CLI? Execute `happier self update`",
    launchNewSessionInDirectory: "Iniciar nova sessÃ£o no diretÃ³rio",
    customPathPlaceholder: "Digite um caminho personalizado",
    tools: {
      title: "Ferramentas",
      installablesTitle: "InstalÃ¡veis",
      installablesSubtitle:
        "Gerencie ferramentas instalÃ¡veis para esta mÃ¡quina.",
    },
    installables: {
      screenTitle: "InstalÃ¡veis",
      aboutGroupTitle: "Sobre",
      aboutSubtitle:
        "Gerencie ferramentas que o Happier pode instalar e manter atualizadas nesta mÃ¡quina.",
      experimentalGroupTitle: ({ title }: { title: string }) =>
        `${title} (experimental)`,
      autoInstallTitle: "Auto-instalar quando necessÃ¡rio",
      autoInstallSubtitle:
        "Instala em segundo plano quando necessÃ¡rio para um backend selecionado (best-effort).",
      autoUpdateTitle: "Auto-atualizar",
      autoUpdatePromptTitle: "Auto-atualizar",
      autoUpdatePromptBody:
        "Escolha como o Happier deve lidar com atualizaÃ§Ãµes para este instalÃ¡vel.",
      autoUpdateModes: {
        off: "Desativado",
        notify: "Notificar",
        auto: "AutomÃ¡tico",
      },
    },
    daemon: "Daemon (serviÃ§o)",
    status: "Estado",
    daemonStatus: {
      unknown: "Desconhecido",
      stopped: "Parado",
      likelyAlive: "Provavelmente ativo",
    },
    thisComputer: {
        notSetUp: 'Este computador ainda nÃ£o estÃ¡ configurado.',
        connectedAs: ({ relay, account }: { relay: string; account: string }) => `Conectado a ${relay} como ${account}.`,
        cliTitle: 'Linha de comando',
        cliManaged: ({ version }: { version: string }) => `Happier ${version}, instalado por este app`,
        cliManagedOnChannel: ({ channel, version }: { channel: string; version: string }) => `CLI ${channel} ${version}, instalado por este app`,
        cliChoiceManaged: 'Gerenciada pelo Happier',
        cliChoiceOwn: ({ path }: { path: string }) => `A sua â ${path}`,
        cliChoiceChange: 'Mudar quem gerencia a linha de comando',
        cliOldCopyTitle: 'Linha de comando antiga',
        cliOldCopyRemove: ({ path, command }: { path: string; command: string }) => `Ainda instalada em ${path}. Remova-a com ${command}`,
        cliOldCopyPath: ({ path }: { path: string }) => `Ainda instalada em ${path}.`,
        cliChannelStable: 'EstÃ¡vel',
        cliChannelPreview: 'Preview',
        cliChannelDev: 'Dev',
        cliManagedUnknownVersion: 'Instalada por este app',
        cliFromPath: ({ version, path }: { version: string; path: string }) => `${version} de ${path}`,
        updateCliTitle: 'Atualizar a linha de comando',
        updateCliAvailable: ({ version }: { version: string }) => `Happier ${version} estÃ¡ disponÃ­vel.`,
        updateCliKept: ({ version, command }: { version: string; command: string }) => `Happier ${version} estÃ¡ disponÃ­vel. Atualize-a com ${command}`,
        relayAccount: ({ account }: { account: string }) => `SessÃ£o iniciada como ${account}`,
        updatingCli: 'Atualizando a linha de comando',
        cliNotManaged: 'O Happier nÃ£o instalou esta linha de comando, entÃ£o nÃ£o vai substituÃ­-la.',
        cliUpdateFailed: 'A atualizaÃ§Ã£o nÃ£o terminou. Tente de novo.',
        cliUpdateRestartNotConverged: 'A linha de comando foi atualizada, mas o serviÃ§o em segundo plano ainda executa a versÃ£o anterior. Tente de novo.',
    },
    cliPath: {
      title: "Terminal",
      footer: "O Happier Desktop sÃ³ altera as entradas PATH que criou; as do instalador de shell sÃ£o mantidas.",
      cleanupTitle: "Remover componentes do Desktop",
      cleanupSubtitle: "Remover a linha de comandos e os serviÃ§os do Desktop e sair.",
      cleanupConfirmTitle: "Remover os componentes do Desktop e sair?",
      cleanupConfirmBody: "Isto remove os ficheiros da linha de comandos, as entradas PATH e os serviÃ§os do Desktop quando nenhuma outra aplicaÃ§Ã£o Desktop precisa deles. Os componentes partilhados ou instalados por si sÃ£o mantidos, assim como o histÃ³rico de sessÃµes e os dados da conta. Os serviÃ§os removidos sÃ£o parados, o que pode interromper as sessÃµes em curso e o acesso remoto.\n\nO Desktop serÃ¡ encerrado apÃ³s a limpeza. Depois remova a aplicaÃ§Ã£o pelo sistema operativo; no macOS ou Linux portÃ¡til, remova o pacote ou ficheiro da aplicaÃ§Ã£o. Abrir o Desktop novamente pode configurar os componentes de novo.",
      cleanupConfirmAction: "Remover componentes e sair",
      cleanupBusy: "A remover componentes do Desktopâ¦",
      cleanupFailed: "A limpeza nÃ£o terminou. Tente novamente.",
      cleanupQuitFailed: "A limpeza terminou, mas o Desktop nÃ£o conseguiu sair. Encerre a aplicaÃ§Ã£o antes de a remover.",
      addTitle: "Adicionar happier ao PATH",
      addSubtitle: "Disponibiliza o comando happier em novos terminais.",
      removeTitle: "Remover happier do PATH",
      removeSubtitle: "Remove apenas as entradas do PATH adicionadas pelo Happier Desktop.",
      added: "Adicionado. Abra um novo terminal para usar o happier.",
      alreadyPresent: "O happier jÃ¡ estÃ¡ no seu PATH.",
      existingCommand: ({ path }: { path: string }) => `Outro happier em ${path} jÃ¡ responde no seu terminal, entÃ£o nada foi adicionado.`,
      removed: "As entradas do PATH adicionadas pelo Happier Desktop foram removidas.",
      nothingToRemove: "O Happier Desktop nÃ£o adicionou nenhuma entrada ao PATH.",
    },
    stopDaemon: "Parar daemon",
    stopDaemonConfirmTitle: "Parar daemon?",
    stopDaemonConfirmBody:
      "VocÃª nÃ£o poderÃ¡ iniciar novas sessÃµes nesta mÃ¡quina atÃ© reiniciar o daemon no seu computador. Suas sessÃµes atuais continuarÃ£o ativas.",
    daemonStoppedTitle: "Daemon parado",
    stopDaemonFailed:
      "Falha ao parar o daemon. Talvez ele nÃ£o esteja em execuÃ§Ã£o.",
    renameTitle: "Renomear mÃ¡quina",
    renameDescription:
      "DÃª a esta mÃ¡quina um nome personalizado. Deixe em branco para usar o hostname padrÃ£o.",
      renamePlaceholder: "Digite o nome da mÃ¡quina",
      renamedSuccess: "MÃ¡quina renomeada com sucesso",
      renameFailed: "Falha ao renomear a mÃ¡quina",
      actions: {
        removeMachine: "Remover mÃ¡quina",
        removeMachineSubtitle:
          "Revoga esta mÃ¡quina e a remove da sua conta.",
        removeMachineConfirmBody:
          "Isso revogarÃ¡ o acesso desta mÃ¡quina (incluindo chaves de acesso e atribuiÃ§Ãµes de automaÃ§Ã£o). VocÃª pode reconectÃ¡-la mais tarde entrando novamente pelo CLI.",
        removeMachineAlreadyRemoved:
          "Esta mÃ¡quina jÃ¡ foi removida da sua conta.",
      },
      replacementRepair: {
        replaceWithMachine: "Marcar como substituÃ­da",
        replaceWithMachineSubtitle: ({ machine }: { machine: string }) =>
          `Usar ${machine} como substituiÃ§Ã£o desta mÃ¡quina.`,
        chooseReplacementSubtitle: "Escolha qual mÃ¡quina substitui esta.",
        pickerTitle: "Escolher mÃ¡quina substituta",
        pickerCandidatesTitle: "MÃ¡quinas qualificadas",
        confirmTitle: "Marcar mÃ¡quina como substituÃ­da?",
        confirmBody: ({ machine }: { machine: string }) =>
          `SessÃµes antigas e novos lanÃ§amentos desta mÃ¡quina usarÃ£o ${machine}.`,
        confirmAction: "Substituir",
        undo: "Desfazer substituiÃ§Ã£o",
        undoSubtitle: ({ machine }: { machine: string }) =>
          `Esta mÃ¡quina estÃ¡ substituÃ­da atualmente por ${machine}.`,
        undoConfirmTitle: "Desfazer substituiÃ§Ã£o da mÃ¡quina?",
        undoConfirmBody:
          "Esta mÃ¡quina voltarÃ¡ a aparecer como destino de lanÃ§amento se estiver disponÃ­vel.",
        undoAction: "Desfazer",
        error: "Falha ao atualizar a substituiÃ§Ã£o da mÃ¡quina.",
      },
      lastKnownPid: "Ãltimo PID conhecido",
      lastKnownHttpPort: "Ãltima porta HTTP conhecida",
      startedAt: "Iniciado em",
      cliVersion: "VersÃ£o do CLI",
    daemonStateVersion: "VersÃ£o do estado do daemon",
    activeSessions: ({ count }: { count: number }) =>
      `SessÃµes ativas (${count})`,
    machineGroup: "MÃ¡quina",
    host: "Host (servidor)",
    machineId: "ID da mÃ¡quina",
    username: "Nome de usuÃ¡rio",
    homeDirectory: "DiretÃ³rio home",
    platform: "Plataforma",
    architecture: "Arquitetura",
    lastSeen: "Visto pela Ãºltima vez",
    never: "Nunca",
    metadataVersion: "VersÃ£o dos metadados",
    detectedClis: "CLIs detectados",
    detectedCliDetected: "Detectado",
    detectedCliNotDetected: "NÃ£o detectado",
    detectedCliUnknown: "Desconhecido",
    detectedCliNotSupported: "NÃ£o suportado (atualize o @happier-dev/cli)",
    untitledSession: "SessÃ£o sem tÃ­tulo",
    back: "Voltar",
    notFound: "MÃ¡quina nÃ£o encontrada",
    unknownMachine: "mÃ¡quina desconhecida",
    unknownPath: "caminho desconhecido",
    previousSessionsTitle: "SessÃµes anteriores (atÃ© as 5 mais recentes)",
    tmux: {
      overrideTitle: "Substituir o padrÃ£o da conta",
      overrideEnabledSubtitle: "Esta mÃ¡quina usa seu prÃ³prio host de terminal para novas sessÃµes.",
      overrideDisabledSubtitle: "Novas sessÃµes herdam o host de terminal da sua conta.",
      notDetectedSubtitle: "tmux nÃ£o foi detectado nesta mÃ¡quina.",
      notDetectedMessage:
        "tmux nÃ£o foi detectado nesta mÃ¡quina. Instale o tmux e atualize a detecÃ§Ã£o.",
    },
    windows: {
      title: "Windows",
      remoteSessionConsoleTitle: "Mostrar console para sessÃµes remotas",
      remoteSessionConsoleVisibleSubtitle:
        "SessÃµes remotas abrem em uma janela de console visÃ­vel nesta mÃ¡quina.",
      remoteSessionConsoleHiddenSubtitle:
        "SessÃµes remotas iniciam ocultas para evitar janelas abrindo/fechando.",
      remoteSessionConsoleUpdateFailed:
        "Falha ao atualizar a configuraÃ§Ã£o do console de sessÃ£o no Windows.",
      remoteSessionModeTitle: "Modo de sessÃ£o remota",
      remoteSessionModeOverrideTitle: "Substituir o modo global de sessÃ£o do Windows",
      remoteSessionModeOverrideEnabledSubtitle:
        "Esta mÃ¡quina usa seu prÃ³prio modo de sessÃ£o remota do Windows.",
      remoteSessionModeOverrideDisabledSubtitle:
        "Esta mÃ¡quina segue o seu modo global de sessÃ£o remota do Windows.",
      windowsTerminalUnavailableSuffix: "Windows Terminal nÃ£o foi detectado nesta mÃ¡quina.",
    },
  },

  message: {
    provenanceFrom: ({ source }: { source: string }) => `De ${source}`,
    provenanceSession: 'SessÃ£o',
    sessionReferenceUnavailable: "SessÃ£o indisponÃ­vel",
    sessionReferenceOpen: ({ name }: { name: string }) => `Abrir a sessÃ£o ${name}`,
    switchedToMode: ({ mode }: { mode: string }) => `Mudou para o modo ${mode}`,
    discarded: "Descartado",
    readAloudA11y: "Ler em voz alta",
    stopReadAloudA11y: "Parar leitura em voz alta",
    readAloudFailed: "NÃ£o foi possÃ­vel ler esta mensagem em voz alta. Verifique as configuraÃ§Ãµes de voz.",
    recoveredHistory: "HistÃ³rico recuperado",
    unknownEvent: "Evento desconhecido",
    contextCompactionStarted: "Compactando contexto...",
    contextCompactionCompleted: "Contexto compactado",
    contextCompactionFailed: "Falha ao compactar contexto",
    contextCompactionCancelled: "CompactaÃ§Ã£o de contexto cancelada",
    contextCompactionPaused: "Contexto compactado; envie uma mensagem para continuar",
    usageLimitUntil: ({ time }: { time: string }) =>
      `Limite de uso atingido atÃ© ${time}`,
    connectedServiceDirectAccountSwitch: ({ provider, from, to }: { provider: string; from: string; to: string }) =>
      `Conta de ${provider} trocada de ${from} para ${to}`,
    connectedServiceGroupAccountSwitch: ({ provider, group, from, to }: { provider: string; group: string; from: string; to: string }) =>
      `Grupo ${group} de ${provider} trocado de ${from} para ${to}`,
    providerQuotaWait: ({ time }: { time: string }) =>
      `Aguardando a quota do provedor redefinir Ã s ${time}`,
    providerQuotaRecovered: "Quota do provedor recuperada",
    connectedServiceSwitchDeferred: "Troca de conta adiada atÃ© o limite do turno",
    connectedServiceSwitchDeferredIdle: "Troca de conta adiada atÃ© a sessÃ£o ficar inativa",
    connectedServiceSwitchDeferralCompleted: "Troca de conta pronta",
    connectedServiceSwitchDeferralCancelled: "Troca de conta cancelada",
    connectedServiceSwitchDeferralSuperseded: "Troca de conta substituÃ­da por uma mais recente",
    providerStateSharingDegraded: "Compartilhamento de estado do provedor aplicado parcialmente",
    connectedServiceRuntimeAuthRecoveryRecovered: "AutenticaÃ§Ã£o do provedor recuperada",
    connectedServiceRuntimeAuthRecoveryCancelled: "RecuperaÃ§Ã£o de autenticaÃ§Ã£o do provedor cancelada",
        connectedServiceRuntimeAuthRecoveryStopped: "RecuperaÃ§Ã£o do provedor interrompida; nÃ£o haverÃ¡ nova tentativa automÃ¡tica",
    runtimeConfigOutcomeAppliesBeforeNextMessage: "SerÃ¡ aplicado antes da sua prÃ³xima mensagem",
    runtimeConfigOutcomeQueuedUntilReady: "Na fila atÃ© estar pronto",
    runtimeConfigOutcomeAlreadySet: "JÃ¡ configurado",
    runtimeConfigOutcomeSessionMode: "Modo de sessÃ£o",
    runtimeConfigOutcomeKeyModel: "Modelo",
    runtimeConfigOutcomeKeyFallbackModel: "Modelo alternativo",
    runtimeConfigOutcomeKeyPermissionMode: "Modo de permissÃµes",
    runtimeConfigOutcomeKeyReasoningEffort: "EsforÃ§o de raciocÃ­nio",
    runtimeConfigOutcomeKeyMaxThinkingTokens: "OrÃ§amento de raciocÃ­nio",
    runtimeConfigOutcomeKeyLaunchOption: "OpÃ§Ã£o de inicializaÃ§Ã£o",
    runtimeConfigOutcomeRequiresRestart: "ReinÃ­cio necessÃ¡rio",
    runtimeConfigOutcomeRequiresInteractiveControl: "Requer interaÃ§Ã£o no terminal",
    runtimeConfigOutcomeUnsupported: "NÃ£o suportado",
    runtimeConfigOutcomeFailed: "NÃ£o foi possÃ­vel aplicar",
    unknownTime: "horÃ¡rio desconhecido",
  },

  chatFooter: {
    permissionsTerminalOnly:
      "As permissÃµes sÃ£o mostradas apenas no terminal. Redefina ou envie uma mensagem para controlar pelo app.",
    sessionRunningLocally:
      "Esta sessÃ£o estÃ¡ sendo executada localmente neste computador. VocÃª pode alternar para remoto para controlar pelo app.",
    sessionRunningLocallyAndRemotely:
      "Esta sessÃ£o estÃ¡ conectada localmente e ainda pode ser controlada pelo app.",
    switchingToRemote: "Alternando para o modo remotoâ¦",
    switchToRemote: "Alternar para remoto",
    detachLocalTerminal: "Desconectar terminal",
    directSessionTakeoverAvailable:
      "Esta sessÃ£o direta estÃ¡ disponÃ­vel na sua mÃ¡quina. Assuma o controle no Happier para controlÃ¡-la aqui.",
    directSessionMachineOffline:
      "Esta sessÃ£o direta estÃ¡ indisponÃ­vel no momento porque a mÃ¡quina estÃ¡ offline.",
    switchingToDirectTakeover: "Assumindo o controle desta sessÃ£o diretaâ¦",
    switchingToPersistedTakeover: "Assumindo o controle e importando esta sessÃ£oâ¦",
    takeOverDirect: "Assumir controle",
    takeOverPersist: "Assumir controle + importar",
    directImportPreparing: "Preparando importaÃ§Ã£oâ¦",
    directImportReading: "Lendo histÃ³ricoâ¦",
    directImportImporting: "Importando histÃ³ricoâ¦",
    directImportStarting: "Iniciando sessÃ£oâ¦",
    directImportConverting: "Concluindo tomada de controleâ¦",
    directImportCancelling: "Parando importaÃ§Ã£oâ¦",
    directImportCancelled: "ImportaÃ§Ã£o interrompida. Seu histÃ³rico foi preservado; vocÃª pode tentar novamente.",
    directImportFailed: "Falha na importaÃ§Ã£o. Seu histÃ³rico foi preservado; vocÃª pode tentar novamente.",
    directImportStatusUnavailable: "Progresso indisponÃ­vel. Reconecte ou verifique novamente.",
    directImportRequiresDaemonUpgrade: "Atualize o Happier nesta mÃ¡quina para importar sessÃµes com progresso e opÃ§Ã£o de parar.",
    directImportStop: "Parar importaÃ§Ã£o",
    directImportCount: ({ count }: { count: number }) => `${count} mensagens importadas`,
    directImportCountWithTotal: ({ count, total }: { count: number; total: number }) => `${count} de ${total} mensagens importadas`,
    directTakeoverDialogTitle: "Continuar esta sessÃ£o direta no Happier?",
    directTakeoverDialogBody: "Escolha como o Happier deve assumir o controle. Direto continua usando a transcriÃ§Ã£o do provedor. Importar leva a transcriÃ§Ã£o para o Happier.",
    directTakeoverDialogDirectTitle: "Assumir controle",
    directTakeoverDialogDirectBody: "Controle esta sessÃ£o no Happier sem importar a transcriÃ§Ã£o para o Happier.",
    directTakeoverDialogPersistTitle: "Assumir controle + importar",
    directTakeoverDialogPersistBody: "Importe a transcriÃ§Ã£o para o Happier e continue com todos os recursos de sessÃ£o Happier.",
    directTakeoverDialogForceStopTitle: "Tentar parar primeiro o processo local",
    directTakeoverDialogForceStopBody: "O Happier encontrou um processo local confiÃ¡vel para esta sessÃ£o. Ative isto se quiser que o Happier o pare antes de assumir o controle.",
    directTakeoverForceStopConfirmTitle: "Parar primeiro o processo local?",
    directTakeoverForceStopConfirmBody: "O Happier encontrou um processo local confiÃ¡vel para esta sessÃ£o direta. ParÃ¡-lo antes de assumir o controle aqui?",
    directTakeoverForceStopConfirmAction: "Parar e assumir o controle",
  },

    codex: {
      // Codex permission dialog buttons
      permissions: {
        yesAlwaysAllowCommand: "Sim, permitir globalmente",
        yesForSession: "Sim, e nÃ£o perguntar para esta sessÃ£o",
        stop: "Parar",
        stopAndExplain: "Parar, e explicar o que fazer",
      },
    },

    claude: {
      // Claude permission dialog buttons
      permissions: {
        yesAllowAllEdits: "Sim, permitir todas as ediÃ§Ãµes durante esta sessÃ£o",
        yesForTool: "Sim, nÃ£o perguntar novamente para esta ferramenta",
        yesForCommandPrefix:
          "Sim, nÃ£o perguntar novamente para este prefixo de comando",
        yesForSubcommand: "Sim, nÃ£o perguntar novamente para este subcomando",
        yesForCommandName: "Sim, permitir qualquer comando correspondente nesta sessÃ£o",
        stop: "Parar",
        noTellClaude: "NÃ£o, fornecer feedback",
      },
    },

  textSelection: {
    // Text selection screen
    selectText: "Selecionar intervalo de texto",
    title: "Selecionar texto",
    noTextProvided: "Nenhum texto fornecido",
    textNotFound: "Texto nÃ£o encontrado ou expirado",
    textCopied: "Texto copiado para a Ã¡rea de transferÃªncia",
    failedToCopy: "Falha ao copiar o texto para a Ã¡rea de transferÃªncia",
    noTextToCopy: "Nenhum texto disponÃ­vel para copiar",
    failedToOpen: "Falha ao abrir a seleÃ§Ã£o de texto. Tente novamente.",
  },

    markdown: {
      // Markdown copy functionality
      codeCopied: "CÃ³digo copiado",
      copyFailed: "Falha ao copiar",
      mermaidRenderFailed: "Falha ao renderizar diagrama mermaid",
      table: {
          open: "Abrir tabela",
          copyCsv: "Copiar como CSV",
          copyMarkdown: "Copiar como Markdown",
          csvLabel: "CSV",
          viewerTitle: "Tabela",
      },
      diffLabel: "DiferenÃ§as",
      codeLabel: "CÃ³digo",

      // Slash menu commands (Lane G)
      slash: {
          heading1: { label: 'CabeÃ§alho 1', description: 'CabeÃ§alho grande' },
          heading2: { label: 'CabeÃ§alho 2', description: 'CabeÃ§alho mÃ©dio' },
          heading3: { label: 'CabeÃ§alho 3', description: 'CabeÃ§alho pequeno' },
          bulletList: { label: 'Lista com marcadores', description: 'Lista nÃ£o ordenada' },
          orderedList: { label: 'Lista numerada', description: 'Lista ordenada' },
          taskList: { label: 'Lista de tarefas', description: 'Lista com caixas de seleÃ§Ã£o' },
          blockquote: { label: 'CitaÃ§Ã£o', description: 'Bloco de citaÃ§Ã£o' },
          codeBlock: { label: 'Bloco de cÃ³digo', description: 'Bloco de cÃ³digo delimitado' },
          horizontalRule: { label: 'Divisor', description: 'Linha horizontal' },
          groups: { headings: 'CabeÃ§alhos', lists: 'Listas', blocks: 'Blocos' },
      },

      // Link bubble (Lane H)
      linkBubble: {
          open: 'Abrir',
          edit: 'Editar',
          unlink: 'Desvincular',
          cancel: 'Cancelar',
          save: 'Salvar',
          inputPlaceholder: 'Colar ou digitar um linkâ¦',
      },
    },

    // Accessibility labels for the rich markdown editor formatting toolbar.
    markdownEditorToolbar: {
      bold: "Negrito",
      italic: "Italico",
      strikethrough: "Tachado",
      code: "Codigo em linha",
      heading1: "Titulo 1",
      heading2: "Titulo 2",
      heading3: "Titulo 3",
      bulletList: "Lista com marcadores",
      orderedList: "Lista numerada",
      taskList: "Lista de tarefas",
      blockquote: "Citacao",
      codeBlock: "Bloco de codigo",
      horizontalRule: "Separador",
      openLink: "Abrir link",
      unlink: "Remover link",
    },

    artifacts: {
    title: "Artefatos",
    countSingular: "1 artefato",
    countPlural: ({ count }: { count: number }) => `${count} artefatos`,
    empty: "Ainda nÃ£o hÃ¡ artefatos",
    emptyDescription:
      "Crie seu primeiro artefato para salvar e organizar conteÃºdo",
    new: "Novo artefato",
    edit: "Editar artefato",
    delete: "Excluir",
    updateError: "Falha ao atualizar artefato. Por favor, tente novamente.",
    deleteError: "Falha ao excluir o artefato. Tente novamente.",
    notFound: "Artefato nÃ£o encontrado",
    discardChanges: "Descartar alteraÃ§Ãµes?",
    discardChangesDescription:
      "VocÃª tem alteraÃ§Ãµes nÃ£o salvas. Tem certeza de que deseja descartÃ¡-las?",
    deleteConfirm: "Excluir artefato?",
    deleteConfirmDescription: "Este artefato serÃ¡ excluÃ­do permanentemente.",
    noContent: "Sem conteÃºdo",
    untitled: "Sem tÃ­tulo",
    titlePlaceholder: "TÃ­tulo do artefato",
    bodyPlaceholder: "Digite o conteÃºdo aqui...",
    save: "Salvar",
    saving: "Salvando...",
    loading: "Carregando...",
    error: "Falha ao carregar artefatos",
    titleLabel: "TÃTULO",
    bodyLabel: "CONTEÃDO",
    emptyFieldsError: "Por favor, insira um tÃ­tulo ou conteÃºdo",
    createError: "Falha ao criar artefato. Por favor, tente novamente.",
  },

  friends: {
    // Friends feature
    title: "Amigos",
    sharedSessions: "SessÃµes compartilhadas",
    noSharedSessions: "Ainda nÃ£o hÃ¡ sessÃµes compartilhadas",
    manageFriends: "Gerencie seus amigos e conexÃµes",
    searchTitle: "Buscar amigos",
    pendingRequests: "SolicitaÃ§Ãµes de amizade",
    myFriends: "Meus amigos",
    noFriendsYet: "VocÃª ainda nÃ£o tem amigos",
    findFriends: "Buscar amigos",
    remove: "Remover",
    pendingRequest: "Pendente",
    sentOn: ({ date }: { date: string }) => `Enviado em ${date}`,
    accept: "Aceitar",
    reject: "Rejeitar",
    addFriend: "Adicionar amigo",
    alreadyFriends: "JÃ¡ sÃ£o amigos",
    requestPending: "SolicitaÃ§Ã£o pendente",
    searchInstructions: "Digite um nome de usuÃ¡rio para buscar amigos",
    searchPlaceholder: "Digite o nome de usuÃ¡rio...",
    searching: "Buscando...",
    userNotFound: "UsuÃ¡rio nÃ£o encontrado",
    noUserFound: "Nenhum usuÃ¡rio encontrado com esse nome",
    checkUsername: "Por favor, verifique o nome de usuÃ¡rio e tente novamente",
    howToFind: "Como encontrar amigos",
    findInstructions:
      "Procure amigos pelo nome de usuÃ¡rio. Dependendo do seu servidor, talvez seja necessÃ¡rio conectar um provedor ou escolher um nome de usuÃ¡rio para usar Amigos.",
    emptyTitle: "Sem atividade de amigos",
    emptyDescription: "Adicione amigos para compartilhar sessÃµes e ver atividade aqui.",
    activity: "Atividade",
    requestSent: "SolicitaÃ§Ã£o de amizade enviada!",
    requestAccepted: "SolicitaÃ§Ã£o de amizade aceita!",
    requestRejected: "SolicitaÃ§Ã£o de amizade rejeitada",
    friendRemoved: "Amigo removido",
    confirmRemove: "Remover amigo",
    confirmRemoveMessage: "Tem certeza de que deseja remover este amigo?",
    cannotAddYourself:
      "VocÃª nÃ£o pode enviar uma solicitaÃ§Ã£o de amizade para si mesmo",
    bothMustHaveGithub:
      "Ambos os usuÃ¡rios devem ter o provedor necessÃ¡rio conectado para serem amigos",
    status: {
      none: "NÃ£o conectado",
      requested: "SolicitaÃ§Ã£o enviada",
      pending: "SolicitaÃ§Ã£o pendente",
      friend: "Amigos",
      rejected: "Rejeitada",
    },
    acceptRequest: "Aceitar solicitaÃ§Ã£o",
    removeFriend: "Remover dos amigos",
    removeFriendConfirm: ({ name }: { name: string }) =>
      `Tem certeza de que deseja remover ${name} dos seus amigos?`,
    requestSentDescription: ({ name }: { name: string }) =>
      `Sua solicitaÃ§Ã£o de amizade foi enviada para ${name}`,
    requestFriendship: "Solicitar amizade",
    cancelRequest: "Cancelar solicitaÃ§Ã£o de amizade",
    cancelRequestConfirm: ({ name }: { name: string }) =>
      `Cancelar sua solicitaÃ§Ã£o de amizade para ${name}?`,
    denyRequest: "Recusar solicitaÃ§Ã£o",
    nowFriendsWith: ({ name }: { name: string }) =>
      `Agora vocÃª Ã© amigo de ${name}`,
    disabled: "O recurso Amigos estÃ¡ desativado neste servidor.",
    username: {
      required: "Escolha um nome de usuÃ¡rio para usar Amigos.",
      taken: "Esse nome de usuÃ¡rio jÃ¡ estÃ¡ em uso.",
      invalid: "Esse nome de usuÃ¡rio nÃ£o Ã© permitido.",
      disabled:
        "O recurso Amigos com nome de usuÃ¡rio nÃ£o estÃ¡ habilitado neste servidor.",
      preferredNotAvailable:
        "Seu nome de usuÃ¡rio preferido nÃ£o estÃ¡ disponÃ­vel neste servidor. Escolha outro.",
      preferredNotAvailableWithLogin: ({ login }: { login: string }) =>
        `Seu nome de usuÃ¡rio preferido @${login} nÃ£o estÃ¡ disponÃ­vel neste servidor. Escolha outro.`,
    },
    githubGate: {
      title: "Conecte o GitHub para usar Amigos",
      body: "Amigos usa nomes de usuÃ¡rio do GitHub para descoberta e compartilhamento.",
      connect: "Conectar GitHub",
      notAvailable: "NÃ£o disponÃ­vel?",
      notConfigured: "GitHub OAuth nÃ£o estÃ¡ configurado neste servidor.",
    },
    providerGate: {
      title: ({ provider }: { provider: string }) =>
        `Conecte ${provider} para usar Amigos`,
      body: ({ provider }: { provider: string }) =>
        `Amigos usa nomes de usuÃ¡rio do ${provider} para descoberta e compartilhamento.`,
      connect: ({ provider }: { provider: string }) => `Conectar ${provider}`,
      notAvailable: "NÃ£o disponÃ­vel?",
      notConfigured: ({ provider }: { provider: string }) =>
        `${provider} OAuth nÃ£o estÃ¡ configurado neste servidor.`,
    },
  },

  usage: {
    // Usage panel strings
    today: "Hoje",
    last7Days: "Ãltimos 7 dias",
    last30Days: "Ãltimos 30 dias",
    totalTokens: "Tokens totais",
    totalCost: "Custo total",
    tokens: "Tokens (IA)",
    cost: "Custo",
    usageOverTime: "Uso ao longo do tempo",
    byModel: "Por modelo",
    noData: "Nenhum dado de uso disponÃ­vel",
    errors: {
      notAuthenticated: "Inicie sessÃ£o para ver o uso.",
      failedToLoad: "NÃ£o foi possÃ­vel carregar o uso.",
    },
  },

  profiles: {
    title: "Perfis",
    subtitle: "Gerencie seus perfis de configuraÃ§Ã£o",
    sessionUses: ({ profile }: { profile: string }) =>
      `Esta sessÃ£o usa: ${profile}`,
    profilesFixedPerSession:
      "Os perfis sÃ£o fixos por sessÃ£o. Para usar um perfil diferente, inicie uma nova sessÃ£o.",
    noProfile: "Nenhum perfil",
    noProfileDescription:
      "Crie um perfil para gerenciar sua configuraÃ§Ã£o de ambiente",
    addProfile: "Adicionar perfil",
    addProfileTitle: "TÃ­tulo do perfil de adiÃ§Ã£o",
    editProfile: "Editar perfil",
    profileName: "Nome do perfil",
    enterName: "Digite o nome do perfil",
    baseURL: "URL base",
    authToken: "Token de autenticaÃ§Ã£o",
    enterToken: "Digite o token de autenticaÃ§Ã£o",
    model: "Modelo",
    defaultModel: "Modelo padrÃ£o",
    tmuxSession: "SessÃ£o tmux",
    enterTmuxSession: "Digite o nome da sessÃ£o tmux",
    tmuxTempDir: "DiretÃ³rio temporÃ¡rio tmux",
    enterTmuxTempDir: "Digite o diretÃ³rio temporÃ¡rio tmux",
    tmuxUpdateEnvironment: "Atualizar ambiente tmux",
    deleteConfirm: ({ name }: { name: string }) =>
      `Tem certeza de que deseja excluir o perfil "${name}"?`,
    nameRequired: "O nome do perfil Ã© obrigatÃ³rio",
    invalidProfile: 'Confira o nome do perfil, as variÃ¡veis de ambiente e os valores padrÃ£o antes de salvar.',
    builtIn: "Integrado",
    custom: "Personalizado",
    builtInSaveAsHint:
      "Salvar um perfil integrado cria um novo perfil personalizado.",
    builtInNames: {
      anthropic: "Anthropic (PadrÃ£o)",
      deepseek: "DeepSeek (RaciocÃ­nio)",
      zai: "Z.AI (GLM-4.6)",
      minimax: "MiniMax (M3.1 Flash)",
      minimaxCn: "MiniMax (M3.1 Flash, CN)",
      codex: "Codex (PadrÃ£o)",
      openai: "OpenAI (GPT-5)",
      azureOpenai: "Azure OpenAI",
      gemini: "Gemini (PadrÃ£o)",
      geminiApiKey: "Gemini (Chave de API)",
      geminiVertex: "Gemini (Vertex AI)",
    },
    groups: {
      favorites: "Favoritos",
      custom: "Seus perfis",
      builtIn: "Perfis integrados",
    },
    actions: {
      viewEnvironmentVariables: "VariÃ¡veis de ambiente",
      addToFavorites: "Adicionar aos favoritos",
      removeFromFavorites: "Remover dos favoritos",
      editProfile: "Editar perfil",
      duplicateProfile: "Duplicar perfil",
      deleteProfile: "Excluir perfil",
    },
    copySuffix: "(CÃ³pia)",
    duplicateName: "JÃ¡ existe um perfil com este nome",
    setupInstructions: {
      title: "InstruÃ§Ãµes de configuraÃ§Ã£o",
      viewCloudGuide: "Ver guia oficial de configuraÃ§Ã£o",
    },
    machineLogin: {
      title: "Login necessÃ¡rio na mÃ¡quina",
      subtitle:
        "Este perfil depende do cache de login do CLI na mÃ¡quina selecionada.",
      status: {
        loggedIn: "Logado",
        notLoggedIn: "NÃ£o logado",
      },
      claudeCode: {
        title: "Claude Code",
        instructions: "Execute `claude` e depois digite `/login` para entrar.",
        warning:
          "Obs.: definir `ANTHROPIC_AUTH_TOKEN` substitui o login do CLI.",
      },
      codex: {
        title: "Codex",
        instructions: "Execute `codex login` para entrar.",
      },
      geminiCli: {
        title: "Gemini CLI",
        instructions: "Execute `gemini auth` para entrar.",
      },
    },
    requirements: {
      secretRequired: "Segredo",
      configured: "Configurada na mÃ¡quina",
      notConfigured: "NÃ£o configurada",
      checking: "Verificandoâ¦",
      missingConfigForProfile: ({ env }: { env: string }) =>
        `Este perfil requer que ${env} esteja configurado na mÃ¡quina.`,
      modalTitle: "Segredo necessÃ¡rio",
      modalBody:
        "Este perfil requer um segredo.\n\nOpÃ§Ãµes disponÃ­veis:\nâ¢ Usar ambiente da mÃ¡quina (recomendado)\nâ¢ Usar um segredo salvo nas configuraÃ§Ãµes do app\nâ¢ Inserir um segredo apenas para esta sessÃ£o",
      sectionTitle: "Requisitos",
      sectionSubtitle:
        "Estes campos sÃ£o usados para checar a prontidÃ£o e evitar falhas inesperadas.",
      secretEnvVarPromptDescription:
        "Digite o nome da variÃ¡vel de ambiente secreta necessÃ¡ria (ex.: OPENAI_API_KEY).",
      modalHelpWithEnv: ({ env }: { env: string }) =>
        `Este perfil precisa de ${env}. Escolha uma opÃ§Ã£o abaixo.`,
      modalHelpGeneric:
        "Este perfil precisa de um segredo. Escolha uma opÃ§Ã£o abaixo.",
      chooseOptionTitle: "Escolha uma opÃ§Ã£o",
      machineEnvStatus: {
        theMachine: "a mÃ¡quina",
        checkFor: ({ env }: { env: string }) => `Verificar ${env}`,
        checking: ({ env }: { env: string }) => `Verificando ${env}â¦`,
        found: ({ env, machine }: { env: string; machine: string }) =>
          `${env} encontrado em ${machine}`,
        notFound: ({ env, machine }: { env: string; machine: string }) =>
          `${env} nÃ£o encontrado em ${machine}`,
      },
      machineEnvSubtitle: {
        checking: "Verificando ambiente do daemonâ¦",
        found: "Encontrado no ambiente do daemon na mÃ¡quina.",
        notFound:
          "Defina no ambiente do daemon na mÃ¡quina e reinicie o daemon.",
      },
      options: {
        none: {
          title: "Nenhum",
          subtitle: "NÃ£o requer segredo nem login via CLI.",
        },
        machineLogin: {
          subtitle: "Requer estar logado via um CLI na mÃ¡quina de destino.",
          longSubtitle:
            "Requer estar logado via o CLI do backend de IA escolhido na mÃ¡quina de destino.",
        },
        useMachineEnvironment: {
          title: "Usar ambiente da mÃ¡quina",
          subtitleWithEnv: ({ env }: { env: string }) =>
            `Usar ${env} do ambiente do daemon.`,
          subtitleGeneric: "Usar o segredo do ambiente do daemon.",
        },
        useSavedSecret: {
          title: "Usar um segredo salvo",
          subtitle: "Selecione (ou adicione) um segredo salvo no app.",
        },
        enterOnce: {
          title: "Inserir um segredo",
          subtitle: "Cole um segredo apenas para esta sessÃ£o (nÃ£o serÃ¡ salvo).",
        },
      },
      secretEnvVar: {
        title: "VariÃ¡vel de ambiente do segredo",
        subtitle:
          "Digite o nome da variÃ¡vel de ambiente que este provedor espera para o segredo (ex.: OPENAI_API_KEY).",
        label: "Nome da variÃ¡vel de ambiente",
      },
      sections: {
        machineEnvironment: "Ambiente da mÃ¡quina",
        useOnceTitle: "Usar uma vez",
        useOnceLabel: "Insira um segredo",
        useOnceFooter:
          "Cole um segredo apenas para esta sessÃ£o. Ele nÃ£o serÃ¡ salvo.",
      },
      actions: {
        useMachineEnvironment: {
          subtitle: "ComeÃ§ar com a chave jÃ¡ presente na mÃ¡quina.",
        },
        useOnceButton: "Usar uma vez (apenas sessÃ£o)",
      },
    },
    defaultPermissionMode: {
      title: "Modo de permissÃ£o padrÃ£o",
      descriptions: {
        default: "Solicitar permissÃµes",
        acceptEdits: "Aprovar ediÃ§Ãµes automaticamente",
        plan: "Planejar antes de executar",
        bypassPermissions: "Ignorar todas as permissÃµes",
      },
    },
    defaultBackend: {
        title: 'Backend de IA padrÃ£o',
        footer: 'Inicia novas sessÃµes neste backend quando o perfil estÃ¡ selecionado e nenhum outro backend Ã© escolhido.',
        noneTitle: 'Sem padrÃ£o',
        noneSubtitle: 'O Happier escolhe o backend como de costume.',
        selectedSubtitle: 'Usado ao iniciar uma sessÃ£o com este perfil.',
    },
    defaultPermissions: {
      title: "PermissÃµes padrÃ£o",
      footer:
        "Substitui as permissÃµes padrÃ£o no nÃ­vel da conta para novas sessÃµes quando este perfil estiver selecionado.",
      accountDefaultSubtitle: ({ label }: { label: string }) =>
        `PadrÃ£o da conta: ${label}`,
      useAccountDefault: "Usar padrÃ£o da conta",
      currently: ({ label }: { label: string }) => `Atual: ${label}`,
    },
    defaultStorage: {
      title: 'Tipo de sessÃ£o padrÃ£o',
      footer: 'Substitui o tipo de sessÃ£o padrÃ£o Happier/direto no nÃ­vel da conta para novas sessÃµes quando este perfil estiver selecionado.',
      accountDefaultSubtitle: ({ label }: { label: string }) => `PadrÃ£o da conta: ${label}`,
      useAccountDefault: 'Usar padrÃ£o da conta',
      currently: ({ label }: { label: string }) => `Atual: ${label}`,
    },
    aiBackend: {
      title: "Backend de IA",
      selectAtLeastOneError: "Selecione pelo menos um backend de IA.",
      claudeSubtitle: "CLI do Claude",
      codexSubtitle: "CLI do Codex",
      opencodeSubtitle: "CLI do OpenCode",
      geminiSubtitleExperimental: "CLI do Gemini (experimental)",
      auggieSubtitle: "CLI do Auggie",
      qwenSubtitleExperimental: "CLI do Qwen Code (experimental)",
      kimiSubtitleExperimental: "CLI do Kimi Code (experimental)",
      kiloSubtitleExperimental: "CLI do Kilo (experimental)",
      kiroSubtitleExperimental: "CLI do Kiro (experimental)",
      devinSubtitleExperimental: "CLI do Devin (experimental)",
      agySubtitleExperimental: "CLI do Antigravity (experimental)",
      fxSubtitleExperimental: "CLI do FX (experimental)",
      droidSubtitleExperimental: "CLI do Factory Droid (experimental)",
      codebuddySubtitleExperimental: "CLI do CodeBuddy Code (experimental)",
      customAcpSubtitleExperimental: "CLI de ACP personalizada (experimental)",
      grokSubtitleExperimental: "CLI do Grok Build (experimental)",
      piSubtitleExperimental: "CLI do Pi (experimental)",
      copilotSubtitleExperimental: "GitHub Copilot CLI (em testes)",
      cursorSubtitleExperimental: "Cursor Agent CLI (em testes)",
    },
    tmux: {
      title: "Tmux",
      spawnSessionsTitle: "Iniciar sessÃµes no Tmux",
      spawnSessionsEnabledSubtitle:
        "As sessÃµes sÃ£o iniciadas em novas janelas do tmux.",
      spawnSessionsDisabledSubtitle:
        "As sessÃµes sÃ£o iniciadas no shell comum (sem integraÃ§Ã£o com tmux)",
      isolatedServerTitle: "Servidor tmux isolado",
      isolatedServerEnabledSubtitle:
        "Inicie sessÃµes em um servidor tmux isolado (recomendado).",
      isolatedServerDisabledSubtitle:
        "Inicie sessÃµes no seu servidor tmux padrÃ£o.",
      sessionNamePlaceholder: "Vazio = sessÃ£o atual/mais recente",
      tempDirPlaceholder: "Deixe em branco para gerar automaticamente",
    },
    previewMachine: {
      title: "PrÃ©-visualizar mÃ¡quina",
      itemTitle: "MÃ¡quina de prÃ©-visualizaÃ§Ã£o para variÃ¡veis de ambiente",
      selectMachine: "Selecionar mÃ¡quina",
      resolveSubtitle:
        "Usada apenas para prÃ©-visualizar os valores resolvidos abaixo (nÃ£o altera o que Ã© salvo).",
      selectSubtitle:
        "Selecione uma mÃ¡quina para prÃ©-visualizar os valores resolvidos abaixo.",
    },
    environmentVariables: {
      title: "VariÃ¡veis de ambiente",
      addVariable: "Adicionar variÃ¡vel",
      namePlaceholder: "Nome da variÃ¡vel (e.g., MY_CUSTOM_VAR)",
      valuePlaceholder: "Valor (e.g., my-value ou ${MY_VAR})",
      validation: {
        nameRequired: "Digite um nome de variÃ¡vel.",
        invalidNameFormat:
          "Os nomes das variÃ¡veis devem conter letras maiÃºsculas, nÃºmeros e sublinhados, e nÃ£o podem comeÃ§ar com um nÃºmero.",
        duplicateName: "Essa variÃ¡vel jÃ¡ existe.",
      },
      card: {
        valueLabel: "Valor:",
        fallbackValueLabel: "Valor de fallback:",
        valueInputPlaceholder: "Valor",
        defaultValueInputPlaceholder: "Valor padrÃ£o",
        fallbackDisabledForVault:
          "Fallbacks ficam desativados ao usar o cofre de segredos.",
        secretNotRetrieved: "Valor secreto - nÃ£o Ã© recuperado por seguranÃ§a",
        secretToggleLabel: "Ocultar valor na UI",
        secretToggleSubtitle:
          "Oculta o valor na interface e evita buscÃ¡-lo da mÃ¡quina para prÃ©-visualizaÃ§Ã£o.",
        secretToggleEnforcedByDaemon: "Imposto pelo daemon",
        secretToggleEnforcedByVault: "Imposto pelo cofre de segredos",
        secretToggleResetToAuto: "Redefinir para automÃ¡tico",
        requirementRequiredLabel: "ObrigatÃ³rio",
        requirementRequiredSubtitle:
          "Bloqueia a criaÃ§Ã£o da sessÃ£o quando a variÃ¡vel estÃ¡ ausente.",
        requirementUseVaultLabel: "Usar cofre de segredos",
        requirementUseVaultSubtitle:
          "Usar um segredo salvo (sem valores de fallback).",
        defaultSecretLabel: "Segredo padrÃ£o",
        overridingDefault: ({ expectedValue }: { expectedValue: string }) =>
          `Substituindo o valor padrÃ£o documentado: ${expectedValue}`,
        useMachineEnvToggle: "Usar valor do ambiente da mÃ¡quina",
        resolvedOnSessionStart:
          "Resolvido quando a sessÃ£o comeÃ§a na mÃ¡quina selecionada.",
        sourceVariableLabel: "VariÃ¡vel de origem",
        sourceVariablePlaceholder:
          "Nome da variÃ¡vel de origem (e.g., Z_AI_MODEL)",
        checkingMachine: ({ machine }: { machine: string }) =>
          `Verificando ${machine}...`,
        emptyOnMachine: ({ machine }: { machine: string }) =>
          `Vazio em ${machine}`,
        emptyOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `Vazio em ${machine} (usando fallback)`,
        notFoundOnMachine: ({ machine }: { machine: string }) =>
          `NÃ£o encontrado em ${machine}`,
        notFoundOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `NÃ£o encontrado em ${machine} (usando fallback)`,
        valueFoundOnMachine: ({ machine }: { machine: string }) =>
          `Valor encontrado em ${machine}`,
        differsFromDocumented: ({ expectedValue }: { expectedValue: string }) =>
          `Diferente do valor documentado: ${expectedValue}`,
      },
      preview: {
        secretValueHidden: ({ value }: { value: string }) =>
          `${value} - oculto por seguranÃ§a`,
        hiddenValue: "***oculto***",
        emptyValue: "(vazio)",
        sessionWillReceive: ({
          name,
          value,
        }: {
          name: string;
          value: string;
        }) => `A sessÃ£o receberÃ¡: ${name} = ${value}`,
      },
      previewModal: {
        titleWithProfile: ({ profileName }: { profileName: string }) =>
          `Vars de ambiente Â· ${profileName}`,
        descriptionPrefix:
          "Estas variÃ¡veis de ambiente sÃ£o enviadas ao iniciar a sessÃ£o. Os valores sÃ£o resolvidos usando o daemon em",
        descriptionFallbackMachine: "a mÃ¡quina selecionada",
        descriptionSuffix: ".",
        emptyMessage:
          "Nenhuma variÃ¡vel de ambiente estÃ¡ definida para este perfil.",
        checkingSuffix: "(verificandoâ¦)",
        detail: {
          fixed: "Fixo",
          machine: "MÃ¡quina",
          checking: "Verificando",
          fallback: "Alternativa",
          missing: "Ausente",
        },
      },
    },
    delete: {
      title: "Excluir Perfil",
      message: ({ name }: { name: string }) =>
        `Tem certeza de que deseja excluir "${name}"? Esta aÃ§Ã£o nÃ£o pode ser desfeita.`,
      confirm: "Excluir",
      cancel: "Cancelar",
    },
  },

  secrets: {
    addTitle: "Novo segredo",
    savedTitle: "Segredos salvos",
    badgeReady: "Segredo",
    badgeRequired: "Segredo necessÃ¡rio",
    missingForProfile: ({ env }: { env: string | null }) =>
      `Falta o segredo (${env ?? "segredo"}). Configure na mÃ¡quina ou selecione/insira um segredo.`,
    defaultForProfileTitle: "Segredo padrÃ£o",
    defineDefaultForProfileTitle: "Definir segredo padrÃ£o para este perfil",
    addSubtitle: "Adicionar um segredo salvo",
    noneTitle: "Nenhuma",
    noneSubtitle:
      "Use o ambiente da mÃ¡quina ou insira um segredo para esta sessÃ£o",
    emptyTitle: "Nenhum segredo salvo",
    emptySubtitle:
      "Adicione um para usar perfis com segredo sem configurar variÃ¡veis de ambiente na mÃ¡quina.",
    savedHiddenSubtitle: "Salva (valor oculto)",
    defaultLabel: "PadrÃ£o",
    fields: {
      name: "Nome",
      value: "Valor",
    },
    placeholders: {
      nameExample: "ex.: Work OpenAI",
      valueExample: "sk-...",
    },
    validation: {
      nameRequired: "Nome Ã© obrigatÃ³rio.",
      valueRequired: "Valor Ã© obrigatÃ³rio.",
    },
    actions: {
      replace: "Substituir",
      replaceValue: "Substituir valor",
      setDefault: "Definir como padrÃ£o",
      unsetDefault: "Remover padrÃ£o",
    },
    prompts: {
      renameTitle: "Renomear segredo",
      renameDescription: "Atualize o nome amigÃ¡vel deste segredo.",
      replaceValueTitle: "Substituir valor do segredo",
      replaceValueDescription:
        "Cole o novo valor do segredo. Este valor nÃ£o serÃ¡ mostrado novamente apÃ³s salvar.",
      deleteTitle: "Excluir segredo",
      deleteConfirm: ({ name }: { name: string }) =>
        `Excluir â${name}â? Esta aÃ§Ã£o nÃ£o pode ser desfeita.`,
    },
  },

  feed: {
    // Feed notifications for friend requests and acceptances
    friendRequestFrom: ({ name }: { name: string }) =>
      `${name} enviou-lhe um pedido de amizade`,
    friendRequestGeneric: "Novo pedido de amizade",
    friendAccepted: ({ name }: { name: string }) =>
      `Agora vocÃª Ã© amigo de ${name}`,
    friendAcceptedGeneric: "Pedido de amizade aceito",
  },
} as const;

export type TranslationsPt = typeof pt;
