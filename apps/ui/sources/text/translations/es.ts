import type { TranslationStructure } from "../_types";

const mcpServersUxTranslationExtension = {
  mcpServersConfiguredEmptySubtitle: 'Crea un servidor, importa JSON del host o instala un preajuste recomendado.',
  mcpServersHeroSubtitle: ({ configuredCount }: { configuredCount: number }) => `${configuredCount} configurados en Happier`,
  mcpServersHeroSubtitleEmpty: 'Crea servidores una vez, previsualiza dÃ³nde se aplican e importa lo que ya usan otras herramientas.',
  mcpServersSegmentConfigured: 'Configurado',
  mcpServersSegmentConfiguredSubtitle: 'Tu catÃ¡logo de Happier',
  mcpServersSegmentDetected: 'Detectado',
  mcpServersSegmentDetectedSubtitle: 'Encontrado en archivos de configuraciÃ³n del proveedor',
  mcpServersSegmentPreview: 'Vista previa',
  mcpServersSegmentPreviewSubtitle: 'Lo que recibirÃ¡ esta sesiÃ³n',
  mcpServersAdvancedTitle: 'Avanzado',
  mcpServersAdvancedSubtitle: 'Modo estricto y comportamiento de validaciÃ³n',
  mcpServersDetectedDirectoryTitle: 'Directorio del proyecto',
  mcpServersDetectedDirectorySubtitle: 'Ruta opcional del workspace para configuraciones a nivel de proyecto',
  mcpServersDetectedDirectoryPlaceholder: '/ruta/al/proyecto',
  mcpServersPreviewAgentTitle: 'Servidor',
  mcpServersPreviewMachineTitle: 'MÃ¡quina',
  mcpServersPreviewDeliveryTitle: 'Entrega de herramientas',
  mcpServersPreviewDirectoryTitle: 'Directorio del workspace',
  mcpServersPreviewDirectorySubtitle: 'Elige la carpeta en la que piensas iniciar la sesiÃ³n',
  mcpServersPreviewDirectoryPlaceholder: '/ruta/al/workspace',
  mcpServersPreviewRefreshTitle: 'Actualizar vista previa',
  mcpServersPreviewRefreshSubtitle: 'Resolver los servidores MCP de Happier y los nativos del proveedor para este contexto',
  mcpServersPreviewEmptyTitle: 'AÃºn no hay vista previa',
  mcpServersPreviewEmptySubtitle: 'Elige un backend, una mÃ¡quina y un directorio, y luego actualiza para inspeccionar el conjunto MCP efectivo.',
  mcpServersPreviewDirectoryRequired: 'Elige un directorio para previsualizar esta sesiÃ³n.',
  mcpServersBuiltInDescription: 'Siempre disponible en sesiones de Happier.',
  mcpServersSourceHappier: 'Happier',
  mcpServersSourceBuiltIn: 'Integrado',
  mcpServersSourceDetected: 'Detectado',
  mcpServersQuickInstallTitle: 'InstalaciÃ³n rÃ¡pida',
  mcpServersQuickInstallSubtitle: 'Instala servidores MCP comunes para desarrollo en un solo paso.',
  mcpServersQuickInstallAction: 'Instalar',
  mcpServersQuickInstallEmptyTitle: 'Elige un preajuste',
  mcpServersQuickInstallEmptySubtitle: 'Selecciona uno de los servidores MCP recomendados para continuar.',
  mcpServersEditAction: 'Editar',
  mcpServersDeleteAction: 'Eliminar',
  mcpServersAddServerFlowSubtitle: 'Configura un servidor manualmente, importa JSON del host o empieza desde un preajuste seleccionado.',
  mcpServersAddFlowConfigureTitle: 'Configurar',
  mcpServersAddFlowConfigureSubtitle: 'ConfiguraciÃ³n manual',
  mcpServersAddFlowImportJsonTitle: 'Importar JSON',
  mcpServersAddFlowImportJsonSubtitle: 'Pega la configuraciÃ³n del host',
  mcpServersAddFlowQuickInstallTitle: 'InstalaciÃ³n rÃ¡pida',
  mcpServersAddFlowQuickInstallSubtitle: 'Preajustes seleccionados',
  mcpServersFieldCommandLine: 'LÃ­nea de comandos',
  mcpServersFieldCommandLinePlaceholder: 'npx -y @modelcontextprotocol/server-playwright',
  mcpServersTransportLocalTitle: 'Comando local',
  mcpServersTransportLocalSubtitle: 'Se ejecuta en la mÃ¡quina seleccionada',
  mcpServersTransportHttpTitle: 'HTTP remoto',
  mcpServersTransportHttpSubtitle: 'Puente desde un endpoint HTTP',
  mcpServersTransportSseTitle: 'SSE remoto',
  mcpServersTransportSseSubtitle: 'Puente desde eventos enviados por el servidor',
  mcpServersAdvancedCommandEditorTitle: 'Editor avanzado de comandos',
  mcpServersAdvancedCommandEditorSubtitle: 'Divide el comando y los argumentos manualmente',
  mcpServersCancelSubtitle: 'Salir sin guardar este borrador',
  mcpServersImportJsonTitle: 'Pega JSON del host MCP',
  mcpServersImportJsonSubtitle: 'Admitimos formatos comunes usados en README y hosts de escritorio.',
  mcpServersImportJsonPlaceholder: '{"mcpServers":{"prueba":{"command":"npx","args":["-y","@playwright/mcp@latest"]}}}',
  mcpServersImportJsonErrorTitle: 'Error de importaciÃ³n',
  mcpServersImportJsonWarningsTitle: 'Advertencias de importaciÃ³n',
  mcpServersImportJsonEmptyTitle: 'TodavÃ­a no hay servidores analizados',
  mcpServersImportJsonEmptySubtitle: 'Pega JSON MCP del host para previsualizar los servidores antes de importarlos.',
  mcpServersImportJsonAction: 'Importar servidores',
  mcpServersImportMappingSavedSecret: 'Usar secreto guardado',
  mcpServersImportMappingMachineEnv: 'Usar variables de entorno de la mÃ¡quina',
  mcpServersImportSecretNamePlaceholder: 'Nombre del secreto guardado',
  mcpServersImportSecretValuePlaceholder: 'Valor del secreto guardado',
  mcpServersImportMachineEnvPlaceholder: 'ENV_VAR_NAME',
  mcpServersImportMappingMissingSecretName: ({ input }: { input: string }) => `Introduce un nombre de secreto guardado para ${input}.`,
  mcpServersImportMappingMissingSecretValue: ({ input }: { input: string }) => `Introduce un valor de secreto guardado para ${input} o cambia a variables de entorno de la mÃ¡quina.`,
  mcpServersImportMappingMissingMachineEnvName: ({ input }: { input: string }) => `Introduce un nombre de variable de entorno de la mÃ¡quina para ${input}.`,
  mcpServersAuthSavedSecret: 'Secreto guardado',
  mcpServersAuthMachineEnv: 'Variables de entorno de la mÃ¡quina',
  mcpServersAuthPlainText: 'Texto plano',
  mcpServersAuthUnknown: 'AutenticaciÃ³n desconocida',
  mcpServersAuthNone: 'Sin autenticaciÃ³n',
  mcpServersScopeAllMachines: 'Todas las mÃ¡quinas',
  mcpServersScopeMachine: 'MÃ¡quina',
  mcpServersScopeWorkspace: 'Espacio de trabajo',
  mcpServersScopeProviderProject: 'ConfiguraciÃ³n de proyecto del proveedor',
  mcpServersScopeProviderUser: 'ConfiguraciÃ³n de usuario del proveedor',
  mcpServersScopeBuiltIn: 'Integrado',
  mcpServersStatusActive: 'Activo',
  mcpServersStatusAvailable: 'Disponible',
  mcpServersStatusUnavailable: 'No disponible',
  mcpServersStatusDetected: ({ provider }: { provider: string }) => `Habilitado en ${provider}`,
  mcpServersStatusDisabledInProvider: ({ provider }: { provider: string }) => `Deshabilitado en ${provider}`,
  mcpServersEditorAppliesTo: 'Se aplica a',
  mcpServersEditorAppliesToSubtitle: 'Elige dÃ³nde debe aÃ±adir Happier este servidor de forma predeterminada.',
  mcpServersAddApplyRule: 'AÃ±adir regla de aplicaciÃ³n',
  mcpServersAddApplyRuleSubtitle: 'Elige dÃ³nde debe aplicarse este servidor de forma predeterminada.',
  mcpServersAddApplyRuleHelp: 'Guarda esta regla de aplicaciÃ³n para incluirla en esta configuraciÃ³n de servidor.',
  mcpServersAddApplyRuleSave: 'Guardar regla de aplicaciÃ³n',
  mcpServersDeliveryNativeTitle: 'MCP nativo',
  mcpServersDeliveryNativeSubtitle: 'Este backend recibe las herramientas de Happier como servidores MCP nativos.',
  mcpServersDeliveryShellBridgeTitle: 'Puente de shell de Happier',
  mcpServersDeliveryShellBridgeSubtitle: 'Este backend llama a las herramientas de Happier a travÃ©s del puente `happier tools`.',
  mcpServersDeliveryUnsupportedTitle: 'No compatible',
  mcpServersDeliveryUnsupportedSubtitle: 'Este backend todavÃ­a no recibe herramientas de Happier.',
} as const;

const newSessionMcpTranslationExtension = {
  mcpChipLabel: 'MCP',
  mcpChipLabelWithCount: ({ count }: { count: number }) => `MCP ${count}`,
  mcpModalTitle: 'Servidores MCP',
  mcpModalSubtitle: ({ machineName, directory }: { machineName: string; directory: string }) =>
    `Vista previa de los servidores MCP disponibles en ${machineName} para ${directory}.`,
  mcpManagedToggleTitle: 'Servidores MCP administrados',
  mcpManagedToggleSubtitle: 'Incluye los servidores MCP administrados cuando estÃ©n disponibles para esta sesiÃ³n.',
  mcpOpenSettingsTitle: 'Abrir ajustes de MCP',
  mcpOpenSettingsSubtitle: 'Administra los servidores configurados, las vinculaciones y las opciones de importaciÃ³n.',
  mcpUnavailableNoContextTitle: 'Elige primero una mÃ¡quina y un directorio',
  mcpUnavailableNoContextSubtitle: 'La vista previa de MCP necesita tanto una mÃ¡quina de destino como un directorio de trabajo.',
  mcpSelectedSectionTitle: 'Seleccionados',
  mcpAvailableSectionTitle: 'Disponibles',
  mcpUnavailableSectionTitle: 'No disponibles',
  mcpDetectedSectionTitle: 'Detectados en configuraciones del proveedor',
  mcpDetectedSectionTitleForAgent: ({ agentName }: { agentName: string }) => `Detectados en la configuraciÃ³n de ${agentName}`,
  mcpDetectedEmptyTitle: 'No se detectaron servidores MCP',
  mcpDetectedEmptySubtitle: 'Actualiza para escanear los archivos de configuraciÃ³n del proveedor en esta mÃ¡quina.',
  mcpDetectedUnsupportedTitle: 'Los servidores MCP detectados no estÃ¡n disponibles',
  mcpDetectedUnsupportedSubtitle: 'Actualiza Happier en esta mÃ¡quina para habilitar el escaneo de la configuraciÃ³n del proveedor.',
  mcpHappierSectionTitle: 'Servidores MCP de Happier',
  mcpHappierEmptyTitle: 'No hay servidores MCP definidos en Happier',
  mcpHappierEmptySubtitle: 'Define servidores MCP en los ajustes para usarlos en las sesiones.',
  mcpReasonActiveByDefault: 'Incluidos por defecto',
  mcpReasonForcedIncluded: 'Requeridos por la configuraciÃ³n',
  mcpReasonForcedExcluded: 'Excluidos por la configuraciÃ³n',
  mcpReasonManagedDisabled: 'Los servidores MCP administrados estÃ¡n deshabilitados',
  mcpReasonBindingDisabled: 'Deshabilitados por la vinculaciÃ³n del servidor',
  mcpReasonAvailablePortable: 'Compatibles con esta sesiÃ³n',
  mcpReasonNotPortable: 'No compatibles con esta sesiÃ³n',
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
    title: 'Densidad de la lista de sesiones',
    subtitle: 'Elige cÃ³mo se muestran las sesiones en la barra lateral',
    detailed: 'Detallada',
    detailedDescription: 'Filas de tamaÃ±o completo con avatares y estado',
    cozy: 'Intermedia',
    cozyDescription: 'Filas mÃ¡s pequeÃ±as con avatares',
    narrow: 'Estrecha',
    narrowDescription: 'Filas estrechas con microavatares',
  },
} as const;

const acpCatalogTranslationExtension = {
  settings: {
    acpCatalog: 'Backends ACP',
    acpCatalogSubtitle: 'Gestiona los backends ACP integrados y personalizados',
    acpCatalogBuiltIn: 'ACP integrado',
    acpCatalogBuiltInFooter:
      'Los agentes ACP genÃ©ricos integrados se definen en el catÃ¡logo compartido y se ejecutan mediante el entorno de ejecuciÃ³n ACP compartido.',
    acpCatalogBackends: 'Backends personalizados',
    acpCatalogBackendsFooter:
      'Cada backend personalizado es una definiciÃ³n CLI compatible con ACP seleccionable, con su propio lanzador, valores predeterminados y configuraciÃ³n de autenticaciÃ³n.',
    acpCatalogBackendsEmptyTitle: 'No hay backends ACP personalizados',
    acpCatalogBackendsEmptySubtitle: 'AÃ±ade un backend para crear una opciÃ³n de backend ACP personalizado seleccionable.',
    acpCatalogAddBackend: 'AÃ±adir backend ACP',
    acpCatalogAddBackendSubtitle: 'Crear una opciÃ³n de backend ACP personalizado',
    acpCatalogBackendEditorTitle: 'Backend ACP',
    acpCatalogBasics: 'BÃ¡sicos',
    acpCatalogLauncher: 'Lanzador',
    acpCatalogEnv: 'Entorno',
    acpCatalogAddEnv: 'AÃ±adir variable de entorno',
    acpCatalogAddEnvSubtitle: 'Guarda valores literales o vincula Secretos guardados',
    acpCatalogEnvEmptyTitle: 'No hay variables de entorno',
    acpCatalogEnvEmptySubtitle: 'AÃ±ade variables de inicio para este backend.',
    acpCatalogAuth: 'AutenticaciÃ³n',
    acpCatalogAuthSupport: 'Compatibilidad con autenticaciÃ³n',
    acpCatalogAuthParser: 'Analizador de estado',
    acpCatalogCapabilities: 'Capacidades',
    acpCatalogTransportProfile: 'Perfil de transporte',
    acpCatalogSupportsLoadSession: 'Admite reanudar sesiones',
    acpCatalogSupportsModes: 'Admite modos',
    acpCatalogSupportsModels: 'Admite modelos',
    acpCatalogSupportsConfigOptions: 'Admite opciones de configuraciÃ³n',
    acpCatalogPromptImageSupport: 'Compatibilidad con imÃ¡genes en prompts',
    acpCatalogFieldId: 'ID',
    acpCatalogFieldName: 'Nombre',
    acpCatalogFieldTitle: 'TÃ­tulo',
    acpCatalogFieldDescription: 'DescripciÃ³n',
    acpCatalogFieldCommand: 'Comando',
    acpCatalogFieldArgs: 'Argumentos (uno por lÃ­nea)',
    acpCatalogMachineLoginKey: 'Clave de inicio de sesiÃ³n de la mÃ¡quina',
    acpCatalogDocsUrl: 'URL de documentaciÃ³n',
    acpCatalogLoginCommand: 'Comando de inicio de sesiÃ³n',
    acpCatalogLoginArgs: 'Argumentos de inicio de sesiÃ³n (uno por lÃ­nea)',
    acpCatalogStatusCommand: 'Tokens del comando de estado (uno por lÃ­nea)',
    acpCatalogDefaultMode: 'Modo predeterminado',
    acpCatalogDefaultModel: 'Modelo predeterminado',
    acpCatalogDeleteBackendTitle: 'Â¿Eliminar backend ACP?',
    acpCatalogDeleteBackendConfirm: ({ name }: { name: string }) => `Â¿Eliminar "${name}"?`,
    acpCatalogValidationFailed: 'La configuraciÃ³n del catÃ¡logo ACP no es vÃ¡lida.',
  },
  newSession: {},
} as const;

const memoryEmbeddingsTranslationExtension = {
  status: {
    embeddingsTitle: 'Tiempo de ejecuciÃ³n de embeddings',
    embeddingsProviderTitle: 'Proveedor de embeddings',
    embeddingsModelTitle: 'Modelo de embeddings',
    embeddingsDisabled: 'Los embeddings estÃ¡n desactivados',
    embeddingsReady: 'Los embeddings estÃ¡n listos',
    embeddingsDownloading: 'El modelo de embeddings se estÃ¡ descargando',
    embeddingsFallback: 'Embeddings no disponibles, usando reserva de solo texto',
    embeddingsUnavailable: 'Embeddings no disponibles',
    embeddingsError: 'No se pudieron inicializar los embeddings',
    embeddingsProviderLocal: 'Modelo local',
    embeddingsProviderOpenAiCompatible: 'Punto final compatible con OpenAI',
  },
  embeddings: {
    groupTitle: 'Vectores',
    groupFooter:
      'Opcional: mejora la clasificaciÃ³n de bÃºsqueda profunda con un modelo local o con tu propio punto final compatible con OpenAI.',
    mode: {
      title: 'Modo de embeddings',
      options: {
        disabledTitle: 'Desactivado',
        disabledSubtitle: 'Usar clasificaciÃ³n solo de texto para bÃºsqueda profunda',
        balancedTitle: 'Equilibrado',
        balancedSubtitle: 'Ajuste local rÃ¡pido y validado',
        longContextTitle: 'Contexto largo',
        longContextSubtitle: 'Mejor para fragmentos de conversaciÃ³n mÃ¡s grandes',
        qualityTitle: 'Calidad',
        qualitySubtitle: 'Ajuste local de mayor coste para evaluaciÃ³n',
        customTitle: 'Personalizado',
        customSubtitle: 'Elige tu propio proveedor y modelo',
      },
    },
    provider: {
      title: 'Proveedor',
      options: {
        localTitle: 'Modelo local',
        localSubtitle: 'Gestionado por Happier y descargado en el primer uso',
        openAiCompatibleTitle: 'Punto final compatible con OpenAI',
        openAiCompatibleSubtitle: 'Usa tu propio servidor de embeddings y tu clave de API',
      },
    },
    notSet: 'No establecido',
    secretSet: 'Establecido',
    secretNotSet: 'No establecido',
    queryPrefixTitle: 'Prefijo de consulta',
    queryPrefixPromptBody: 'Prefijo opcional que se antepone a las bÃºsquedas del usuario antes de generar embeddings.',
    documentPrefixTitle: 'Prefijo de documento',
    documentPrefixPromptBody: 'Prefijo opcional que se antepone a los fragmentos de memoria indexados antes de generar embeddings.',
    openAi: {
      baseUrlTitle: 'URL base',
      baseUrlPromptBody: 'Introduce la URL base de tu punto final de embeddings compatible con OpenAI.',
      modelTitle: 'Modelo remoto',
      modelPromptBody: 'Introduce el id del modelo de embeddings que se pedirÃ¡ al punto final remoto.',
      apiKeyTitle: 'Clave de API',
      apiKeyPromptBody: 'Introduce la clave de API usada para el punto final remoto de embeddings.',
      dimensionsTitle: 'Dimensiones',
      dimensionsPromptBody: 'AnulaciÃ³n opcional de la dimensiÃ³n de salida para puntos finales que la admitan.',
    },
    advanced: {
      ftsWeightTitle: 'Peso de clasificaciÃ³n de texto',
      ftsWeightPromptBody: 'Peso relativo de la clasificaciÃ³n full-text de SQLite al combinar resultados.',
      embeddingWeightTitle: 'Peso de clasificaciÃ³n de embeddings',
      embeddingWeightPromptBody: 'Peso relativo de la similitud de embeddings al combinar resultados.',
    },
  },
} as const;

const promptLibraryUxRefinementTranslationExtension = {
  es: {
    promptsSubtitle: 'Documentos de prompt reutilizables',
    skillsSubtitle: 'Paquetes de habilidades reutilizables',
    addPrompt: 'AÃ±adir nuevo prompt',
    addPromptSubtitle: 'Crear un nuevo documento de prompt',
    addSkill: 'AÃ±adir nueva habilidad',
    addSkillSubtitle: 'Crear un nuevo paquete de habilidad',
    newTemplateSubtitle: 'Crea una plantilla slash reutilizable',
    noPrompts: 'AÃºn no hay prompts',
    noPromptsSubtitle: 'Crea un prompt para empezar a construir plantillas y aÃ±adidos al prompt del sistema.',
    noSkills: 'AÃºn no hay habilidades',
    noSkillsSubtitle: 'Crea un paquete de habilidad para reutilizar instrucciones de SKILL.md.',
    imported: 'Importado',
    builtIn: 'Integrado',
    general: 'General de la biblioteca',
    promptNameLabel: 'Nombre del prompt',
    promptContent: 'Contenido del prompt',
    skillNameLabel: 'Nombre de la habilidad',
    skillContent: 'Contenido de SKILL.md',
    supportingFiles: 'Archivos de apoyo',
    supportingFilesEmptyTitle: 'AÃºn no hay archivos de apoyo',
    supportingFilesEmptySubtitle: 'AÃ±ade archivos reutilizables para exportarlos junto con esta habilidad.',
    supportingFilesSaveFirstTitle: 'Guarda primero esta habilidad',
    supportingFilesSaveFirstSubtitle: 'Crea la habilidad antes de aÃ±adir archivos de apoyo.',
    addSupportingFile: 'AÃ±adir archivo de apoyo',
    addSupportingFileSubtitle: 'Crear otro archivo dentro de este paquete de habilidad',
    editSupportingFile: 'Editar archivo de apoyo',
    newSupportingFile: 'Nuevo archivo de apoyo',
    supportingFilePathLabel: 'Ruta del archivo',
    supportingFilePathPlaceholder: 'templates/review.md',
    supportingFileContent: 'Contenido del archivo',
    supportingFileTextSubtitle: 'Archivo de texto',
    supportingFileBinarySubtitle: 'Archivo binario Â· solo exportaciÃ³n',
    deleteSupportingFileTitle: 'Â¿Eliminar archivo de apoyo?',
    deleteSupportingFileConfirm: 'Esto elimina el archivo del paquete de habilidad.',
    linkedAssetsCount: ({ count }: { count: number }) => `${count} exportaciÃ³n${count === 1 ? '' : 'es'}`,
    manageExternalAssets: 'Gestionar recursos externos',
    deleteLibraryItemTitle: 'Â¿Eliminar elemento de la biblioteca?',
    deleteLibraryItemBody:
      'Esto elimina el elemento de tu biblioteca y desvincula cualquier plantilla o aÃ±adido al prompt del sistema que lo use.',
    folders: 'Carpetas',
    foldersSubtitle: 'Organiza prompts y habilidades en carpetas con nombre',
    addFolder: 'AÃ±adir carpeta',
    addFolderSubtitle: 'Crea una carpeta reutilizable para elementos de la biblioteca',
    foldersEmptyTitle: 'AÃºn no hay carpetas',
    foldersEmptySubtitle: 'Crea una carpeta para organizar prompts y habilidades.',
    renameFolder: 'Renombrar carpeta',
    deleteFolderTitle: 'Â¿Eliminar carpeta?',
    deleteFolderBody: 'Esto quitarÃ¡ la carpeta de los prompts y habilidades que la estÃ©n usando.',
    folderUsageCount: ({ count }: { count: number }) => `${count} elemento${count === 1 ? '' : 's'}`,
    folderLabel: 'Carpeta',
    folderPlaceholder: 'Nombre de la carpeta',
    tagsLabel: 'Etiquetas',
    tagsPlaceholder: 'tag-uno, tag-dos',
    addToStackSubtitle: 'Elige un prompt o una habilidad para aÃ±adir aquÃ­',
    externalAssetsImportAction: 'Importar',
    externalAssetsLinkedTo: ({ title }: { title: string }) => `Vinculado a ${title}`,
    externalAssetsExportTarget: 'Destino',
    externalAssetsInstallMethod: 'MÃ©todo de instalaciÃ³n',
    externalAssetsInstallMethodCopy: 'Copiar archivos',
    externalAssetsInstallMethodCopySubtitle: 'Escribe una copia independiente en el destino seleccionado',
    externalAssetsInstallMethodSymlink: 'Enlace simbÃ³lico (recomendado)',
    externalAssetsInstallMethodSymlinkSubtitle:
      'Vincula el destino a una copia gestionada por Happier para facilitar las actualizaciones',
    registriesAddGitSourceSubtitle: 'AÃ±ade un repositorio Git o una copia local como fuente de registro',
    registriesSourceTitleLabel: 'TÃ­tulo de la fuente',
    registriesSourceUrlLabel: 'URL del repositorio o ruta local',
    registriesSearchLabel: 'Buscar en el registro',
    registriesSearchPlaceholder: 'Busca habilidades (por ejemplo: design)',
    registriesItemSource: 'Repositorio fuente',
    registriesItemPath: 'Ruta del registro',
    registriesItemFiles: 'Archivos de apoyo',
    registriesItemPreview: 'Vista previa de SKILL.md',
    registriesItemPreviewUnavailable:
      'No hay una vista previa de SKILL.md disponible para este elemento del registro.',
    registriesItemImportSubtitle: 'Importa este paquete de habilidad a la biblioteca de Happier',
    registriesItemInstallAction: 'Instalar en la mÃ¡quina',
    registriesItemInstallConfirmTitle: 'Â¿Instalar elemento del registro?',
    registriesItemInstallConfirmBody:
      'Esto importa la habilidad a tu biblioteca y la instala en el destino de mÃ¡quina seleccionado.',
    templateTargetPromptLabel: 'Prompt objetivo',
    templateTargetPromptPlaceholder: 'Selecciona un prompt',
    editSelectedPrompt: 'Editar el prompt seleccionado',
    editSelectedPromptDisabled: 'Selecciona primero un prompt',
    templateNameLabel: 'Nombre de la plantilla',
    templateTokenLabel: 'Comando slash',
    templatesEmptyTitle: 'AÃºn no hay plantillas',
    templatesEmptySubtitle: 'Crea una plantilla slash para insertar prompts rÃ¡pidamente.',
    librarySearchPlaceholder: 'Buscar en la biblioteca',
  },
} as const;

const sessionHandoffTranslationExtensions = {
  es: {
    transferSessionData: {
      title: "Transferir datos de la sesiÃ³n",
      subtitle: "Copia el historial de conversaciÃ³n de esta sesiÃ³n a la otra mÃ¡quina. DesactÃ­valo si ya estÃ¡ allÃ­.",
      checking: "Comprobando la compatibilidad de ambas mÃ¡quinasâ¦",
      agentRequiresTransfer: "Este Agente requiere transferir los datos de la sesiÃ³n entre mÃ¡quinas.",
      updateRequired: "Actualiza Happier en ambas mÃ¡quinas para desactivar esta opciÃ³n.",
      sessionMissing: "El historial de esta sesiÃ³n no estÃ¡ en la mÃ¡quina de destino. Activa Â«Transferir datos de la sesiÃ³nÂ» e intÃ©ntalo de nuevo.",
      workspaceRequiresTransfer: "Activa Â«Transferir datos de la sesiÃ³nÂ» para copiar o sincronizar archivos del espacio de trabajo.",
    },
    activeWarning: {
      title: 'Esta sesiÃ³n sigue ejecutÃ¡ndose aquÃ­',
      message: 'La transferencia detendrÃ¡ esta sesiÃ³n en esta mÃ¡quina antes de transferirla a la mÃ¡quina seleccionada.',
      confirm: 'Transferir y detener aquÃ­',
    },
    progress: {
      title: 'Transfiriendo sesion',
      message: 'Preparando la maquina de destino y moviendo el estado de la sesion.',
      planned: 'Planificado',
      transferred: 'Transferido',
      remaining: 'Restante',
      timeline: {
        scanSource: 'Escaneando origen',
        plan: 'Planificando cambios',
        transferBlobs: 'Transfiriendo archivos',
        stageTarget: 'Preparando destino',
        apply: 'Aplicando cambios',
        importSession: 'Importando sesiÃ³n',
        finalize: 'Finalizando',
      },
    },
    failure: {
      title: 'No se pudo transferir la sesion',
      message: 'No se pudo completar la transferencia. Puedes volver a intentarlo.',
    },
    recovery: {
      title: 'La sesiÃ³n se detuvo aquÃ­ antes de completar la transferencia',
      messageAfterSourceStop:
        'Happier ya detuvo esta sesiÃ³n en esta mÃ¡quina, pero no pudo terminar de iniciarla en la mÃ¡quina de destino. ReinÃ­ciala aquÃ­ o mantenla detenida mientras recuperas la mÃ¡quina de destino.',
      restartOnSource: 'Reiniciar en el origen',
      keepStopped: 'Mantener detenida',
    },
  },
} as const;

const settingsSessionHandoffTranslationExtensions = {
  es: {
    title: 'Transferencia de sesion',
    groupTitle: 'Transferencia de sesion',
    groupFooter: 'Elige las opciones predeterminadas para mover una sesion entre maquinas.',
    entrySubtitle: 'Abrir valores predeterminados de transferencia',
    workspaceTransfer: {
      groupTitle: 'Transferencia del espacio de trabajo',
      groupFooter: 'Decide si la transferencia debe copiar el espacio de trabajo y como manejar los conflictos de forma predeterminada.',
      title: 'Transferir espacio de trabajo',
      enabledSubtitle: 'Copiar el espacio de trabajo a la maquina de destino de forma predeterminada.',
      disabledSubtitle: 'Mantener sin cambios el espacio de trabajo de destino de forma predeterminada.',
      strategy: {
        title: 'Estrategia de transferencia del espacio de trabajo',
        subtitle: 'Elige entre transferir una instantanea completa o sincronizar solo los cambios.',
        transferSnapshotTitle: 'Transferir instantanea',
        transferSnapshotSubtitle: 'Exporta y mueve una instantanea completa del espacio de trabajo.',
        syncChangesTitle: 'Sincronizar cambios',
        syncChangesSubtitle: 'Compara origen y destino y aplica solo los cambios unidireccionales necesarios.',
      },
    },
    conflictPolicy: {
      title: 'Politica de conflictos del espacio de trabajo',
      subtitle: 'Elige que sucede cuando la ruta de destino ya existe.',
      createSiblingCopyTitle: 'Crear copia hermana',
      createSiblingCopySubtitle: 'Conserva la ruta de destino existente y crea una copia hermana para la transferencia.',
      replaceExistingTitle: 'Reemplazar ruta existente',
      replaceExistingSubtitle: 'Reemplaza la ruta de destino existente despues de confirmar.',
    },
    includeIgnoredMode: {
      title: 'Archivos ignorados',
      subtitle: 'Elige como tratar los archivos ignorados por git durante la transferencia del espacio de trabajo.',
      excludeTitle: 'Excluir archivos ignorados',
      excludeSubtitle: 'Omitir los archivos ignorados de forma predeterminada.',
      includeSelectedTitle: 'Incluir archivos ignorados seleccionados',
      includeSelectedSubtitle: 'Copiar solo las rutas ignoradas que coincidan con los globos configurados.',
      globsTitle: 'Globos de inclusion de ignorados',
      globsPlaceholder: 'dist/**, .env.local',
    },
    directTargetMode: {
      title: 'Modo de destino para sesion directa',
      subtitle: 'Elige que debe pasar al transferir una sesion directa.',
      groupTitle: 'Transferencia de sesion directa',
      groupFooter: 'Solo se aplica cuando la sesion de origen es actualmente directa.',
      keepDirectTitle: 'Mantener directa',
      keepDirectSubtitle: 'Reanuda el destino como una sesion directa cuando el proveedor lo permita.',
      convertToPersistedTitle: 'Convertir a Happier',
      convertToPersistedSubtitle: 'Importa la transcripciÃ³n y continÃºa como una sesiÃ³n de Happier.',
    },
  },
} as const;

/**
 * Spanish plural helper function
 * Spanish has 2 plural forms: singular, plural
 * @param options - Object containing count, singular, and plural forms
 * @returns The appropriate form based on Spanish plural rules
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
 * Spanish translations for the Happier app
 * Must match the exact structure of the English translations
 */
export const es: TranslationStructure = {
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
            composerAbortConfirm: 'Confirmar cancelaciÃ³n',
            composerFocus: 'Enfocar el compositor',
            composerSendImmediate: 'EnvÃ­o alternativo (cola / dirigir)',
            composerSendInterrupt: 'Interrumpir y enviar',
            composerSendAlternateAfterSend: "Enviar y empezar otra / abrir",
            composerSendPending: 'Enviar a la cola pendiente',
            commandPaletteOpen: 'Abrir paleta de comandos',
            modeCycle: 'Cambiar modo',
            shortcutsHelpOpen: 'Abrir ayuda de atajos',
            sessionNew: 'Crear nueva sesiÃ³n',
            sessionMruNext: 'Siguiente sesiÃ³n reciente',
            sessionMruPrevious: 'SesiÃ³n reciente anterior',
            sessionVisibleNext: 'Siguiente sesiÃ³n visible',
            sessionVisiblePrevious: 'SesiÃ³n visible anterior',
            sessionsRowMoveUp: 'Move selected row up',
            sessionsRowMoveDown: 'Move selected row down',
            sessionsRowMoveToFolder: 'Move selected row to folder',
            sessionsRowMoveToWorkspaceRoot: 'Move selected row to workspace root',
            sessionsSelectionToggleFocused: 'Seleccionar la sesiÃ³n enfocada',
            sessionsSelectionExtendUp: 'Ampliar la selecciÃ³n de sesiones hacia arriba',
            sessionsSelectionExtendDown: 'Ampliar la selecciÃ³n de sesiones hacia abajo',
            sessionsSelectionSelectAll: 'Seleccionar todas las sesiones visibles',
            sessionsSelectionClear: 'Borrar la selecciÃ³n de sesiones',
            settingsOpen: 'Abrir ajustes',
            transcriptScrollBottom: 'Ir al final de la transcripciÃ³n',
            transcriptScrollPageDown: 'Bajar una pÃ¡gina de la transcripciÃ³n',
            transcriptScrollPageUp: 'Subir una pÃ¡gina de la transcripciÃ³n',
            transcriptScrollTop: 'Ir al inicio de la transcripciÃ³n',
        },
    },

  tabs: {
    // Tab navigation labels
    inbox: "Bandeja",
    friends: "Amigos",
    sessions: "Sesiones",
    settings: "ConfiguraciÃ³n",
  },

  transcript: {

    quote: {

      action: 'Citar',

      actionA11y: 'Citar el texto seleccionado en tu mensaje',

    },

    selection: {

      enterA11y: 'Entrar en modo de selecciÃ³n',

      exitA11y: 'Salir del modo de selecciÃ³n',

      rowA11y: ({ role, preview }: { role: string; preview: string }) => `${role}: ${preview}`,

      selectedCount: ({ count }: { count: number }) => count === 1 ? '1 mensaje seleccionado' : `${count} mensajes seleccionados`,

      selectAll: 'Seleccionar todo',

      deselectAll: 'Deseleccionar todo',

      cancel: 'Cancelar',

      copy: 'Copiar',

      copyA11y: ({ count }: { count: number }) => count === 1 ? 'Copiar 1 mensaje' : `Copiar ${count} mensajes`,

      send: 'Enviar',

      sendA11y: ({ count }: { count: number }) => count === 1 ? 'Enviar 1 mensaje a otra sesiÃ³n' : `Enviar ${count} mensajes a otra sesiÃ³n`,

      copySuccess: 'Copiado',

      copyFailed: 'Error al copiar',

      sendTo: {

        modalTitle: 'Enviar a sesiÃ³n',

        modalSubtitle: 'AÃ±adir los mensajes seleccionados al borrador de otra sesiÃ³n',

        newSession: 'Nueva sesiÃ³n',

        newSessionSubtitle: 'AÃ±adir al borrador de nueva sesiÃ³n',

        searchPlaceholder: 'Buscar sesiones...',

        noResults: 'No hay sesiones coincidentes',

        currentExcluded: 'La sesiÃ³n actual no se muestra',

        preview: 'Vista previa',

        previewNote: 'Esto aparecerÃ¡ en el compositor de destino',

        addNote: 'AÃ±adir una nota (opcional)',

        addNotePlaceholder: 'Escribe una nota para anteponer...',

        send: 'Enviar',

        cancel: 'Cancelar',

        sendFailed: 'No se pudo enviar',

        sendSuccessNavigating: 'Enviado â abriendo sesiÃ³n',

      },

    },

    progress: {

      catchingUp: 'PoniÃ©ndose al dÃ­aâ¦',

    },

    unsupportedContent: {
      unparsedUserMessage: 'Mensaje de usuario no analizado',
      unparsedAgentMessage: 'Mensaje de asistente no analizado',
      unsupportedAgentOutput: 'Salida no compatible',
      unsupportedTranscriptRecord: 'Registro no compatible',
    },

  },


  inbox: {
    // Inbox screen
    emptyTitle: "EstÃ¡s al dÃ­a",
    emptyDescription: "No hay solicitudes ni actualizaciones pendientes ahora mismo.",
    approvals: "Aprobaciones",
    permissions: "Permisos",
    errors: "Errores",
    markAllRead: "Marcar todo como leÃ­do",
    openInbox: "Abrir bandeja de entrada",
    updates: "Actividad",
    actionOperations: {
      sections: { inProgress: "En curso", needsAttention: "Requiere atenciÃ³n", recent: "Recientes" },
      clearRecent: "Borrar recientes",
      status: { accepted: "Aceptada", running: "En curso", succeeded: "Completada", failed: "Fallida", cancelled: "Cancelada", reconnecting: "Reconectando", unavailable: "Estado no disponible", setupNeedsAttention: "SesiÃ³n creada; la configuraciÃ³n requiere atenciÃ³n" },
      empty: "Las acciones de larga duraciÃ³n aparecerÃ¡n aquÃ­.",
      openHint: "Abre los detalles de la acciÃ³n",
      stop: "Detener",
      dismiss: "Descartar",
      stopFailed: "No se pudo detener esta operaciÃ³n. Puede que siga en curso.",
      detail: { status: "Estado", progress: "Progreso", error: "Fallo", warning: "Advertencia", result: "Resultado", recoveryReference: "Referencia de recuperaciÃ³n" },
    },
  },

  approvals: {
    title: "AprobaciÃ³n",
    untitled: "AprobaciÃ³n sin tÃ­tulo",
    details: "Detalles",
    fieldStatus: "Estado",
    fieldAction: "AcciÃ³n",
    fieldFailureReason: "Motivo del fallo",
    approve: "Aprobar",
    reject: "Rechazar",
    loadError: "No se pudo cargar la aprobaciÃ³n.",
    decisionError: "No se pudo actualizar la aprobaciÃ³n.",
    confirmApproveTitle: "Â¿Aprobar solicitud?",
    confirmApproveBody: "Esto ejecutarÃ¡ la acciÃ³n solicitada.",
    confirmRejectTitle: "Â¿Rechazar solicitud?",
    confirmRejectBody: "Esto rechazarÃ¡ la solicitud.",
    status: {
      open: "Pendiente",
      approved: "Aprobada",
      rejected: "Rechazada",
      executed: "Ejecutada",
      failed: "Fallida",
      canceled: "Cancelada",
    },
  },

  promptLibrary: {
    sections: "Secciones",
    library: "Biblioteca",
    librarySubtitle: "Gestiona prompts y habilidades",
    create: "Crear",
	    newPrompt: "Nuevo prompt",
	    templates: "Plantillas",
	    templatesSubtitle: "Crea y gestiona plantillas /slash",
	    newTemplate: "Nueva plantilla",
	    newSkill: "Nueva habilidad",
    prompts: "Indicaciones",
    skills: "Habilidades",
    untitledPrompt: "Prompt sin tÃ­tulo",
    untitledSkill: "Habilidad sin tÃ­tulo",
    origin: "Origen",
    schema: "Esquema",
    editPrompt: "Editar prompt",
    editSkill: "Editar habilidad",
    titlePlaceholder: "TÃ­tulo",
	    saveError: "No se pudo guardar.",
	    stacks: "Pilas",
	    stacksSubtitle: "Adjunta prompts y habilidades a sesiones y perfiles",
        externalAssets: "Recursos externos",
        externalAssetsSubtitle: "Importa habilidades y recursos de prompts desde mÃ¡quinas conectadas",
        externalAssetsContext: "Contexto de descubrimiento",
        externalAssetsMachine: "MÃ¡quina",
        externalAssetsScope: "Ãmbito",
        externalAssetsProjectScope: "Proyecto",
        externalAssetsProjectScopeSubtitle: "Descubre recursos dentro de la ruta de un espacio de trabajo",
        externalAssetsUserScope: "Usuario",
        externalAssetsUserScopeSubtitle: "Descubre recursos en carpetas de nivel de usuario",
        externalAssetsProjectDirectory: "Directorio del proyecto",
        externalAssetsProjectDirectoryRequired: "Elige un directorio del proyecto antes de importar o exportar recursos con Ã¡mbito de proyecto.",
        externalAssetsRefresh: "Actualizar recursos externos",
        externalAssetsRefreshSubtitle: "Descubre recursos de prompts para la mÃ¡quina y el Ã¡mbito seleccionados",
        externalAssetsTypes: "Tipos de recursos",
        externalAssetsNoMachine: "Selecciona una mÃ¡quina para continuar.",
        externalAssetsNoTypes: "No hay tipos de recursos externos",
        externalAssetsNoTypesSubtitle: "Esta mÃ¡quina aÃºn no expone adaptadores de recursos de prompts.",
        externalAssetsNoItems: "No se encontraron recursos externos",
        externalAssetsNoItemsSubtitle: "Actualiza despuÃ©s de elegir una mÃ¡quina, un Ã¡mbito o un directorio.",
        externalAssetsUnsupportedImport: "AquÃ­ solo se pueden importar recursos de prompts basados en bundles.",
        externalAssetsExportTitle: "Exportar recurso externo",
        externalAssetsExportOptions: "Opciones de exportaciÃ³n",
        externalAssetsExportType: "Tipo de recurso",
        externalAssetsExportAction: "Exportar",
        externalAssetsExportConfirmTitle: "Â¿Exportar recurso externo?",
        externalAssetsExportConfirmBody: "Esto escribirÃ¡ el recurso de prompt seleccionado en la ubicaciÃ³n externa.",
        externalAssetsExportTargetPathPlaceholder: "Ruta de destino (p. ej., review/code.md)",
        externalAssetsExportTargetNamePlaceholder: "Nombre de destino (p. ej., reviewer)",
        externalAssetsDeleteConfirmTitle: "Â¿Eliminar recurso externo?",
        externalAssetsDeleteConfirmBody: "Esto eliminarÃ¡ del disco el recurso externo vinculado.",
        externalAssetsLinkedTitle: "Recurso externo vinculado",
        registries: "Registros",
        registriesSubtitle: "Explora registros de habilidades e importa bundles a la biblioteca",
        registriesContext: "Contexto del registro",
        registriesNoMachine: "Selecciona una mÃ¡quina para continuar.",
        registriesRefresh: "Actualizar registros",
        registriesRefreshSubtitle: "Carga las fuentes de registro integradas y configuradas para la mÃ¡quina seleccionada",
        registriesAddGitSource: "Agregar fuente Git",
        registriesAddGitSourceAction: "Guardar fuente Git",
        registriesAddGitSourceActionSubtitle: "Guardar este repositorio como fuente de registro",
        registriesAddGitSourceError: "Agrega tanto un tÃ­tulo como una URL del repositorio.",
        registriesSourceTitlePlaceholder: "TÃ­tulo de la fuente",
        registriesSourceUrlPlaceholder: "URL del repositorio o ruta local",
        registriesSources: "Fuentes",
        registriesNoSources: "No se cargaron fuentes de registro",
        registriesNoSourcesSubtitle: "Agrega una fuente Git o actualiza para cargar las fuentes integradas.",
        registriesItems: "Elementos del registro",
        registriesNoItems: "No hay elementos del registro",
        registriesNoItemsSubtitle: "Selecciona una fuente para escanear las habilidades disponibles.",
	    editTemplate: "Editar plantilla",
    tokenPlaceholder: "Token (p. ej. /daily)",
    codingStack: "Pila de cÃ³digo",
    codingStackSubtitle: "Se aplica a las sesiones de cÃ³digo",
    voiceStack: "Pila de voz",
    voiceStackSubtitle: "Se aplica a Happier Voice",
    profileStacks: "Pilas de perfil",
    profileStacksSubtitle: ({ count }: { count: number }) => `${count} perfil${count === 1 ? "" : "es"}`,
    profileStackCount: ({ count }: { count: number }) => `${count} elemento${count === 1 ? "" : "s"}`,
    noProfilesTitle: "Sin perfiles",
    noProfilesSubtitle: "Crea un perfil para usar pilas de perfil.",
    stackEntries: "Elementos de la pila",
    stackPlacementSkill: "Instrucciones de habilidad",
    stackPlacementComposer: "InserciÃ³n en el compositor",
    stackPlacementSystem: "AÃ±adir al sistema",
    stackEmptyTitle: "Nada en esta pila",
    stackEmptySubtitle: "AÃ±ade prompts o habilidades para empezar.",
    actions: "Acciones",
    addToStack: "AÃ±adir a la pila",
    stackAlreadyContainsPrompt: "Esta pila ya contiene ese elemento.",
    stackPickerNoPrompts: "AÃºn no hay prompts.",
    stackPickerNoSkills: "AÃºn no hay habilidades.",
    removeFromStack: "Â¿Quitar de la pila?",
    removeFromStackConfirm: "Esto quitarÃ¡ el elemento de la pila.",
    deleteTemplate: "Â¿Eliminar plantilla?",
    deleteTemplateConfirm: "Esto eliminarÃ¡ la plantilla.",
    templateTokenReserved: "Ese token estÃ¡ reservado.",
    templateTokenConflictsWithAction: "Ese token entra en conflicto con una acciÃ³n integrada.",
    templateTokenDuplicate: "Ese token ya estÃ¡ en uso.",
    templateTarget: "Prompt objetivo",
    templateBehavior: "Comportamiento",
    templateBehaviorInsert: "Insertar",
    templateBehaviorInsertOnSend: "Insertar al enviar",
    templateBehaviorInsertAndSend: "Insertar y enviar",
    templateAllowArgs: "Permitir argumentos",
    templateAllowArgsSubtitle: "Si estÃ¡ habilitado, el texto extra tras el token se pasa como $args.",
        ...promptLibraryUxRefinementTranslationExtension.es,
  },

  runs: {
    title: "Ejecuciones",
    empty: "AÃºn no hay ejecuciones.",
    groupLabel: ({ groupId }: { groupId: string }) => `Grupo ${groupId}`,
    showFinished: "Mostrar finalizadas",
    unknownMachine: "MÃ¡quina desconocida",
    failedToLoad: "No se pudieron cargar las ejecuciones",
    noMachinesAvailable: "No hay mÃ¡quinas disponibles.",
    serverTitle: ({ serverId }: { serverId: string }) => `Servidor ${serverId}`,
    machinesSubtitle: "MÃ¡quinas",
    openMachine: "Abrir mÃ¡quina",
    a11y: {
      toggleFinished: "Alternar ejecuciones finalizadas",
      refresh: "Actualizar ejecuciones",
    },
    openSession: "Abrir sesiÃ³n",
    sessionTitle: ({ sessionId }: { sessionId: string }) => `SesiÃ³n ${sessionId}`,
    runLabel: ({ runId }: { runId: string }) => `ejecuciÃ³n ${runId}`,
    detail: {
      pid: ({ pid }: { pid: number }) => `pid ${pid}`,
      cpu: ({ percent }: { percent: string }) => `${percent}% CPU`,
      memory: ({ megabytes }: { megabytes: number }) => `${megabytes} MB`,
    },
    runDetails: {
      failedToLoad: "No se pudo cargar la ejecuciÃ³n",
      latestToolResultTitle: "Ãltimo resultado de la herramienta",
      a11y: {
        refreshRun: "Actualizar ejecuciÃ³n",
      },
    },
    stop: {
      stopRunA11y: "Detener ejecuciÃ³n",
      stopLabel: "Detener ejecuciÃ³n",
      stoppingLabel: "Deteniendoâ¦",
      stopRunFailedTitle: "No se pudo detener la ejecuciÃ³n",
      stopRunFailedBody:
        "Detener esta ejecuciÃ³n mediante RPC de la sesiÃ³n fallÃ³. Â¿Quieres detener el proceso completo de la sesiÃ³n? Esto es destructivo y detendrÃ¡ todas las ejecuciones de esa sesiÃ³n.",
      stopSession: "Detener sesiÃ³n",
      failedToStopRun: "No se pudo detener la ejecuciÃ³n",
      failedToStopSession: "No se pudo detener la sesiÃ³n",
    },
    send: {
      placeholder: "Enviar a la ejecuciÃ³nâ¦",
      a11y: {
        sendToRun: "Enviar a la ejecuciÃ³n",
      },
      sendLabel: "Enviar",
      sendingLabel: "Enviandoâ¦",
      failedToSend: "No se pudo enviar",
    },
    delivery: {
      title: "Entrega",
      cardDelivery: ({ label }: { label: string }) => `Entrega: ${label}`,
      steerLabel: "Guiar",
      steerHelp:
        "EnvÃ­a un mensaje de direcciÃ³n mientras la ejecuciÃ³n estÃ¡ ocupada (si es compatible).",
      interruptLabel: "Interrumpir",
      interruptHelp:
        "Cancela el turno actual y luego envÃ­a tu mensaje como un turno nuevo.",
      promptLabel: "InstrucciÃ³n",
    },
  },

  sessionLog: {
    title: "Registro de sesiÃ³n",
    devModeRequiredTitle: "Se requiere el modo desarrollador",
    devModeRequiredBody:
      "Activa el modo desarrollador en la configuraciÃ³n para ver los registros de sesiÃ³n.",
    logPathTitle: "Ruta del registro",
    unavailable: "No disponible",
    logPathCopyLabel: "Ruta del registro de sesiÃ³n",
    refreshTailTitle: "Actualizar final del registro",
    refreshTailSubtitle: ({ maxBytes }: { maxBytes: string }) =>
      `Leer los Ãºltimos ${maxBytes} bytes`,
    copyVisibleTitle: "Copiar registro visible",
    copyVisibleSubtitleLoaded:
      "Copiar el fragmento actual al portapapeles",
    copyVisibleSubtitleEmpty: "No hay contenido de registro cargado",
    copyLogLabel: "Registro de sesiÃ³n",
    statusTitle: "Estado del registro",
    readErrorTitle: "Error de lectura",
    tailTitle: "Final del registro",
    tailTitleTruncated: "Final del registro (truncado)",
    noOutputYet: "(AÃºn no hay salida de registro)",
    readFailed: "No se pudo leer el registro de la sesiÃ³n",
  },

  automations: {
    openA11y: "Abrir automatizaciones",
    gate: {
      disabledTitle: "Las automatizaciones estÃ¡n desactivadas",
      disabledBody:
        "ActÃ­valas en Ajustes y luego activa Experimentos y Automatizaciones.",
    },
    edit: {
      title: "Editar automatizaciÃ³n",
      saveAutomationLabel: "Guardar automatizaciÃ³n",
      messageLabel: "MENSAJE",
      messagePlaceholder: "Mensaje para enviar",
      messageHelpText:
        "Este mensaje se pondrÃ¡ en cola en la sesiÃ³n como un mensaje de usuario pendiente.",
      updateFailed: "No se pudo actualizar la automatizaciÃ³n.",
      loadTemplateFailed: "No se pudo cargar la plantilla de automatizaciÃ³n.",
    },
    form: {
      groupAutomationTitle: "AutomatizaciÃ³n",
      groupScheduleTitle: "ProgramaciÃ³n",
      toggleEnableTitle: "Habilitar automatizaciÃ³n",
      toggleEnableSubtitle:
        "Crea esta nueva plantilla de sesiÃ³n como una automatizaciÃ³n programada en lugar de iniciar inmediatamente.",
      toggleEnabledTitle: "Habilitada",
      toggleEnabledSubtitle:
        "Cuando estÃ¡ deshabilitada, no se ejecutarÃ¡n las ejecuciones programadas.",
      labels: {
        name: "NOMBRE",
        descriptionOptional: "DESCRIPCIÃN (OPCIONAL)",
        everyMinutes: "CADA (MINUTOS)",
        cronExpression: "EXPRESIÃN CRON",
        timezoneOptional: "ZONA HORARIA (OPCIONAL)",
      },
      placeholders: {
        name: "Resumir la actividad reciente",
        description: "Notas para ti",
        everyMinutes: "60",
        cronExpression: "*/5 * * * *",
        timezone: "UTC o America/New_York",
      },
      schedule: {
        intervalTitle: "Intervalo",
        intervalSubtitle: "Ejecutar cada N minutos.",
        cronTitle: "ExpresiÃ³n cron",
        cronSubtitle: "ExpresiÃ³n de programaciÃ³n avanzada.",
        manualTitle: "Manual",
        manualSubtitle: "Ejecutar solo cuando se active desde la aplicaciÃ³n, la API o la CLI.",
        cronHelpText:
          "Cron estÃ¡ndar de 5 campos: minuto hora dÃ­a-del-mes mes dÃ­a-de-la-semana.",
      },
      sentence: {
        run: "Ejecutar",
        every: "cada",
        onSchedule: "segÃºn programaciÃ³n",
        runEvery: "Ejecutar cada",
        minutes: "minutos",
        presets: "Preajustes",
        intervalUnits: {
          minutes: "Minutos",
          hours: "Horas",
          days: "DÃ­as",
        },
        cronFieldGuide: {
          minute: "Minuto",
          hour: "Hora",
          dayOfMonth: "DÃ­a",
          month: "Mes",
          weekday: "Semana",
        },
        useCron: "Usar expresiÃ³n cron",
        useInterval: "Cambiar a intervalo",
        addNotes: "AÃ±adir notas",
        notes: "NOTAS",
        localTimezone: "hora local",
        scheduleControlA11y: "Editar programaciÃ³n de la automatizaciÃ³n",
        intervalValue: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `${minutes / (24 * 60)} dÃ­a${minutes === 24 * 60 ? "" : "s"}`;
          if (minutes === 60) return "1 hora";
          if (minutes % 60 === 0) return `${minutes / 60} horas`;
          return `${minutes} minuto${minutes === 1 ? "" : "s"}`;
        },
        intervalCadence: ({ minutes }: { minutes: number }) => {
          if (minutes % (24 * 60) === 0) return `cada ${minutes / (24 * 60)} dÃ­a${minutes === 24 * 60 ? "" : "s"}`;
          if (minutes === 60) return "cada hora";
          if (minutes % 60 === 0) return `cada ${minutes / 60} horas`;
          return `cada ${minutes} minuto${minutes === 1 ? "" : "s"}`;
        },
        cronPresets: {
          weekdays9am: "DÃ­as laborables a las 9:00",
          hourly: "Cada hora",
          monday9am: "Lunes a las 9:00",
          dailyMidnight: "Cada dÃ­a a medianoche",
        },
        cronCadences: {
          weekdays9am: "los dÃ­as laborables a las 9:00",
          hourly: "cada hora",
          monday9am: "los lunes a las 9:00",
          dailyMidnight: "cada dÃ­a a medianoche",
        },
        cronCadenceExpression: ({ expression }: { expression: string }) => `con programaciÃ³n cron ${expression}`,
        timezone: ({ timezone }: { timezone: string }) => `Zona horaria: ${timezone}`,
      },
    },
    session: {
      emptyTitle: "Sin automatizaciones",
      emptyBody:
        "AÃ±ade una automatizaciÃ³n para poner en cola mensajes programados en esta sesiÃ³n.",
      addAutomation: "AÃ±adir automatizaciÃ³n",
      failedToLoad: "No se pudieron cargar las automatizaciones.",
    },
    screen: {
      emptyTitle: "AÃºn no hay automatizaciones",
      emptyBody:
        "Crea una desde el flujo de Nueva sesiÃ³n para ejecutar sesiones programadas en tus mÃ¡quinas.",
      createAutomationA11y: "Crear automatizaciÃ³n",
    },
    detail: {
      invalidId: "ID de automatizaciÃ³n no vÃ¡lido.",
      notFound: "No se encontrÃ³ la automatizaciÃ³n.",
      unknownDate: "Desconocido",
      notScheduled: "No programada",
      overviewGroupTitle: "Resumen",
      overview: {
        nameTitle: "Nombre",
        scheduleTitle: "ProgramaciÃ³n",
        statusTitle: "Estado",
        nextRunTitle: "PrÃ³xima ejecuciÃ³n",
      },
      status: {
        active: "Activa",
        paused: "Pausada",
      },
      actionsGroupTitle: "Acciones",
      runNowTitle: "Ejecutar ahora",
      runNowQueuedBadge: "En cola",
      runNowQueuedLine: "En cola.",
      runNowQueuedSubtitle:
        "En cola. El daemon asignado la ejecutarÃ¡ cuando estÃ© disponible.",
      pauseAutomation: "Pausar automatizaciÃ³n",
      resumeAutomation: "Reanudar automatizaciÃ³n",
      editAutomation: "Editar automatizaciÃ³n",
      deleteAutomation: "Eliminar automatizaciÃ³n",
      deleteConfirmTitle: "Eliminar automatizaciÃ³n",
      deleteConfirmMessage: "Esta automatizaciÃ³n y su programaciÃ³n se eliminarÃ¡n.",
      deleteConfirmButton: "Eliminar",
      machineAssignmentsTitle: "Asignaciones de mÃ¡quina",
      machineAssignmentsFooter:
        "Habilita al menos una mÃ¡quina para que esta automatizaciÃ³n se ejecute.",
      refreshFailed: "No se pudo actualizar la automatizaciÃ³n.",
      runFailed: "No se pudo ejecutar la automatizaciÃ³n.",
      deleteFailed: "No se pudo eliminar la automatizaciÃ³n.",
      assignmentsUpdateFailed:
        "No se pudieron actualizar las asignaciones de mÃ¡quina.",
      recentRunsTitle: "Ejecuciones recientes",
      runMeta: {
        scheduled: ({ time }: { time: string }) => `Programada: ${time}`,
        updated: ({ time }: { time: string }) => `Actualizada: ${time}`,
        error: ({ message }: { message: string }) => `Error: ${message}`,
      },
    },
    create: {
      defaultName: "Mensaje programado",
      createFailed: "No se pudo crear la automatizaciÃ³n.",
      unavailableGroupTitle: "No disponible",
      cannotCreateForSession: "No se puede crear una automatizaciÃ³n para esta sesiÃ³n",
      sessionNotFound: "No se encontrÃ³ la sesiÃ³n.",
      missingMachineId: "A esta sesiÃ³n le falta un ID de mÃ¡quina.",
      missingResumeKey:
        "Esta sesiÃ³n aÃºn no tiene cargada una clave de cifrado de reanudaciÃ³n.",
      createButtonTitle: "Crear automatizaciÃ³n",
    },
  },

  appCrash: {
      saveDiagnostics: "Guardar diagnÃ³sticos",
      diagnosticsSaveFailed: "No se pudieron guardar los diagnÃ³sticos. Los detalles del error siguen disponibles. IntÃ©ntalo de nuevo o cÃ³pialos.",
    copyFailed: "No se pudieron copiar los detalles del fallo. IntÃ©ntalo de nuevo.",
    discardFailed: "No se pudo descartar el fallo guardado. IntÃ©ntalo de nuevo.",
    restartWithoutReport: "Reiniciar sin guardar",
    reportSaveFailed: "No se pudieron guardar los detalles del fallo. CÃ³pialos antes de reiniciar o vuelve a intentar enviar el informe.",
    savedReportNotice: "El fallo guardado se muestra abajo. RevÃ­salo y edÃ­talo antes de enviarlo. Permanece en este dispositivo hasta enviarlo o descartarlo.",
    discardSavedReport: "Descartar fallo guardado",
    stackTruncated: "Pila abreviada para este campo. El fallo completo sigue guardado en este dispositivo.",
    title: "Algo saliÃ³ mal",
    subtitle:
      "Happier tuvo un error inesperado. Puedes reiniciar la interfaz de la app o copiar los detalles para soporte.",
    detailsTitle: "Detalles del error",
    restart: "Reiniciar app",
    restartAndReportIssue: "Reiniciar y abrir informe de error",
    copyDetails: "Copiar detalles del error",
  },

  webCryptoGate: {
    title: "Se requiere una conexiÃ³n segura",
    subtitle:
      "Esta pÃ¡gina necesita WebCrypto para mantener tus datos seguros. WebCrypto no estÃ¡ disponible en este origen porque los navegadores requieren un contexto seguro.",
    howToFix: "CÃ³mo solucionarlo",
    fixHttps: "Abre la UI con HTTPS (recomendado).",
    fixTunnel:
      "Si necesitas acceso por LAN, usa un tÃºnel HTTPS o un proxy inverso con TLS.",
    fixLocalhost:
      "Si estÃ¡s en la misma mÃ¡quina, usa http://localhost (el loopback se trata como seguro).",
    currentOrigin: "Origen actual",
    secureContext: "Contexto seguro",
    copyDetails: "Copiar detalles",
    reload: "Recargar",
  },

  common: {
    // Simple string constants
    add: "AÃ±adir",
    edit: "Editar",
    duplicate: "Duplicar",
    actions: "Acciones",
    moreActions: "MÃ¡s acciones",
    moreActionsHint: "Abre un menÃº con mÃ¡s acciones",
    cancel: "Cancelar",
    close: "Cerrar",
    minimizeWindow: "Minimizar ventana",
    maximizeWindow: "Maximizar ventana",
    restoreWindow: "Restaurar ventana",
    closeWindow: "Cerrar ventana",
    dismissKeyboard: 'Ocultar teclado',
      open: "Abrir",
      done: "Hecho",
      reorder: "Reordenar",
      moveUp: "Mover arriba",
      moveDown: "Mover abajo",
      authenticate: "Autenticar",
      save: "Guardar",
    saveAs: "Guardar como",
		    error: "Error",
		    success: "Ãxito",
		    info: "InformaciÃ³n",
		    comingSoon: "PrÃ³ximamente",
		    ok: "OK",
		    continue: "Continuar",
		    back: "AtrÃ¡s",
        previous: "Anterior",
        next: "Siguiente",
	    start: "Iniciar",
	    create: "Crear",
    rename: "Renombrar",
    remove: "Eliminar",
    update: "Actualizar",
    commit: "Confirmar",
    history: "Historial",
    applied: "Aplicado",
    signOut: "Cerrar sesiÃ³n",
    keep: "Conservar",
    use: "Usar",
    reset: "Restablecer",
    logout: "Cerrar sesiÃ³n",
    yes: "SÃ­",
    no: "No",
    on: "Activado",
    off: "Desactivado",
    discard: "Descartar",
    discardChanges: "Descartar cambios",
    unsavedChangesWarning: "Tienes cambios sin guardar.",
    keepEditing: "Seguir editando",
    version: "VersiÃ³n",
    details: "Detalles",
    copied: "Copiado",
    copy: "Copiar",
    copyWithLabel: ({ label }: { label: string }) => `Copiar ${label}`,
    paste: "Pegar",
    pasteImage: "Pegar imagen",
    expand: "Expandir",
    collapse: "Colapsar",
    command: "Comando",
    scanning: "Escaneando...",
    urlPlaceholder: "https://ejemplo.com",
    home: "Inicio",
    message: "Mensaje",
    send: "Enviar",
    attach: "Adjuntar",
    addImage: "Agregar imagen",
    takePhoto: "Tomar foto",
    addFile: "Agregar archivo",
    linkFile: "Vincular archivo",
    files: "Archivos",
    path: "Ruta",
    fileViewer: "Visor de archivos",
    loading: "Cargando...",
    none: "â",
    unavailable: "No disponible",
    dialog: "DiÃ¡logo",
    retry: "Reintentar",
    or: "o",
    delete: "Eliminar",
    deleted: "Eliminado",
    optional: "opcional",
    noMatches: "Sin coincidencias",
    all: "Todo",
    machine: "mÃ¡quina",
    clearSearch: "Limpiar bÃºsqueda",
    refresh: "Actualizar",
    default: "Predeterminado",
    enabled: "Habilitado",
    disabled: "Deshabilitado",
    requestFailed: "La solicitud fallÃ³.",
  },

  ui: {
    resizableDockedPane: {
      resizeA11y: "Redimensionar panel",
      resizeHint: "Usa las flechas izquierda y derecha para redimensionar",
    },
  },

  dropdown: {
    category: {
      general: "Generales",
      results: "Resultados",
    },
    createItem: {
      prefix: "Agregar",
    },
  },

  profile: {
    userProfile: "Perfil de usuario",
    details: "Detalles",
    firstName: "Nombre",
    lastName: "Apellido",
    username: "Nombre de usuario",
    status: "Estado",
  },

  status: {
    connected: "conectado",
    connecting: "conectando",
    disconnected: "desconectado",
    error: "error",
    online: "en lÃ­nea",
    working: "trabajando...",
    workingRetained: "trabajando, esperando actualizacionesâ¦",
    keptInAttention: "mantenida en atenciÃ³n",
    archiving: "archivandoâ¦",
    backgroundActive: ({ count }: { count: number }) => `${count} en ejecuciÃ³n en segundo plano`,
    activityUnknown: "estado de actividad no disponible",
    readyForReview: "listo para revisiÃ³n",
    offline: "desconectado",
    lastSeen: ({ time }: { time: string }) => `visto por Ãºltima vez ${time}`,
    actionRequired: "acciÃ³n requerida",
    waitingForYourResponse: "Esperando tu respuesta",
    permissionRequired: "permiso requerido",
    activeNow: "Activo ahora",
    unknown: "desconocido",
  },

  connectionStatus: {
    title: "ConexiÃ³n",
    thisComputerConnectedTo: ({ relay }: { relay: string }) => `Este ordenador estÃ¡ conectado a ${relay}`,
    thisComputerRelayConnected: 'Conectado',
    thisComputerRelayOffline: 'Sin conexiÃ³n',
    thisComputerRelayNeedsAttention: 'Requiere atenciÃ³n',
    thisComputerSetUpFor: ({ relay }: { relay: string }) => `Configurado para ${relay}`,
    labels: {
      server: "Servidor",
      socket: "WebSocket",
      authenticated: "Autenticado",
      lastSync: "Ãltima sincronizaciÃ³n",
      nextRetry: "PrÃ³ximo reintento",
      lastError: "Ãltimo error",
      thisComputer: 'Este ordenador',
    },
  },

  time: {
    justNow: "ahora mismo",
    minutesAgo: ({ count }: { count: number }) =>
      `hace ${count} minuto${count !== 1 ? "s" : ""}`,
    hoursAgo: ({ count }: { count: number }) =>
      `hace ${count} hora${count !== 1 ? "s" : ""}`,
    nowShort: "ahora",
    minutesAgoShort: ({ count }: { count: number }) => `hace ${count}m`,
    hoursAgoShort: ({ count }: { count: number }) => `hace ${count}h`,
    daysAgoShort: ({ count }: { count: number }) => `hace ${count}d`,
  },

  commandMenu: {
    empty: 'Sin resultados',
  },

  selectionList: {
    emptyMatch: "Sin coincidencias",
    clearInput: "Borrar",
    backTo: ({ label }: { label: string }) => `Volver a ${label}`,
    dynamicSectionError: "Algo saliÃ³ mal",
    pathNotFound: "Ruta no encontrada",
    backShortcut: "atrÃ¡s",
  },

  connect: {
    restoreAccount: "Restaurar cuenta",
    enterSecretKey: "Ingresa tu clave secreta",
    invalidSecretKey: "Clave secreta invÃ¡lida. Verifica e intenta de nuevo.",
    enterUrlManually: "Ingresar URL manualmente",
    scanComputerQrUnavailableTitle: "Escaneo de QR del ordenador no disponible",
    scanComputerQrUnavailableBody:
      "Este mÃ©todo de inicio de sesiÃ³n estÃ¡ deshabilitado en este servidor. Usa otra opciÃ³n a continuaciÃ³n para restaurar tu cuenta.",
    scanComputerQrInstructions: "Escanea el cÃ³digo QR que se muestra en Happier en tu computadora (ConfiguraciÃ³n â AÃ±ade tu telÃ©fono).",
    scanComputerQrButton: "Escanear QR para iniciar sesiÃ³n",
    waitingForApproval: "Esperando aprobaciÃ³nâ¦",
    showQrInstead: "Mostrar un cÃ³digo QR en su lugar",
    addPhoneQrInstructions: "Escanea este cÃ³digo QR con la app mÃ³vil de Happier para iniciar sesiÃ³n en tu telÃ©fono.",
    serverUrlNotEmbeddedTitle: "Configura el servidor en tu telÃ©fono",
    serverUrlNotEmbeddedBody:
      "Este cÃ³digo QR no puede incluir la direcciÃ³n del servidor porque estÃ¡ configurada como localhost. En tu telÃ©fono, ve a ConfiguraciÃ³n â Servidores y agrega una URL a la que el telÃ©fono pueda acceder (IP de la LAN o Tailscale) y luego vuelve a escanear.",
    pairingRequestTitle: "Solicitud de vinculaciÃ³n",
    pairingRequestBody: "Verifica que este cÃ³digo coincida con el que ves en tu telÃ©fono y luego aprueba.",
    pairingAlreadyRequestedTitle: "CÃ³digo ya usado",
    pairingAlreadyRequestedBody:
      "Este cÃ³digo QR ya se escaneÃ³ en otro telÃ©fono. Pide a la computadora que genere uno nuevo.",
    deviceLabel: "Dispositivo",
    confirmCodeLabel: "CÃ³digo de confirmaciÃ³n",
    approveButton: "Aprobar",
    generateNewQrCode: "Generar nuevo cÃ³digo QR",
    pairingQrExpired: "Este cÃ³digo QR ha caducado. Genera uno nuevo.",
    openMachine: "Abrir mÃ¡quina",
    terminalUrlPlaceholder: "happier://terminal?...",
    accountUrlPlaceholder: "happier:///account?...",
    restoreQrInstructions:
      "En un dispositivo que ya haya iniciado sesiÃ³n, ve a ConfiguraciÃ³n â Cuenta y escanea este cÃ³digo QR.",
    externalAuthVerifiedTitle: ({ provider }: { provider: string }) =>
      `${provider} verificado`,
    externalAuthVerifiedBody: ({ provider }: { provider: string }) =>
      `Encontramos una cuenta existente de Happier vinculada a ${provider}. Para terminar de iniciar sesiÃ³n en este dispositivo, restaura tu clave de cuenta con el cÃ³digo QR o tu clave secreta.`,
    restoreWithSecretKeyInstead: "Restaurar con clave secreta",
    restoreWithSecretKeyDescription:
      "Ingresa tu clave secreta para recuperar el acceso a tu cuenta.",
    lostAccessLink: "Â¿Sin acceso?",
    lostAccessTitle: "Â¿Perdiste el acceso a tu cuenta?",
    lostAccessBody:
      "Si ya no tienes ningÃºn dispositivo vinculado a esta cuenta y perdiste tu clave secreta, puedes restablecer tu cuenta con tu proveedor de identidad. Esto crea una nueva cuenta de Happier. No se puede recuperar tu historial cifrado anterior.",
    lostAccessContinue: ({ provider }: { provider: string }) =>
      `Continuar con ${provider}`,
    lostAccessConfirmTitle: "Â¿Restablecer cuenta?",
    lostAccessConfirmBody:
      "Esto crearÃ¡ una nueva cuenta y volverÃ¡ a vincular tu identidad del proveedor. No se puede recuperar tu historial cifrado anterior.",
    lostAccessConfirmButton: "Restablecer y continuar",
    secretKeyPlaceholder: "XXXXX-XXXXX-XXXXX...",
    linkNewDeviceTitle: "Vincular Nuevo Dispositivo",
    linkNewDeviceSubtitle: "Escanea el cÃ³digo QR que se muestra en tu nuevo dispositivo para vincularlo a esta cuenta",
    pairingConnectionWarningTitle: "Servidor desconectado",
    pairingConnectionWarningBody: "Para vincular un dispositivo, el servidor debe ser accesible. Comprueba tu conexiÃ³n o escanea un cÃ³digo de otro servidor.",
    linkNewDeviceQrInstructions: "Abre Happier en tu nuevo dispositivo y muestra el cÃ³digo QR",
    scanQrCodeOnDevice: "Escanear CÃ³digo QR",
    unsupported: {
      connectTitle: ({ name }: { name: string }) => `Conectar ${name}`,
      runCommandInTerminal: "Ejecuta el siguiente comando en tu terminal:",
      runCommandInTerminalWithCommand: ({ command }: { command: string }) =>
        `Ejecuta el siguiente comando en tu terminal:\n\n${command}`,
      command: ({ name }: { name: string }) => `happier connect ${name}`,
    },
  },

  bugReports: {
    reportSession: "Informar de un problema con esta sesiÃ³n",
    sessionPickerTitle: "SesiÃ³n relacionada",
    sessionPickerSubtitle: "Elige la sesiÃ³n a la que se refiere este informe.",
    sessionPickerSearchPlaceholder: "Buscar sesiones",
    sessionPickerNoResults: "No hay sesiones coincidentes",
    noRelatedSession: "Ninguna sesiÃ³n relacionada",
    composer: {
      scopeChanged: "La cuenta seleccionada ha cambiado. Vuelve a elegir la sesiÃ³n antes de adjuntar los diagnÃ³sticos.",
      addMoreDetails: "AÃ±adir mÃ¡s detalles (opcional)",
      technicalInformation: "InformaciÃ³n tÃ©cnica",
      relatedSession: "SesiÃ³n relacionada (opcional)",
      chooseSession: "Elegir una sesiÃ³n",
      changeSession: "Cambiar sesiÃ³n",
      removeSession: "Quitar sesiÃ³n",
      selectedSession: "SesiÃ³n seleccionada",
      logOptions: {
        daemonTitle: "Registros de la app y del daemon",
        daemonDetail: "Actividad de la app y registros de conexiÃ³n del ordenador y el servidor seleccionados.",
        sessionTitle: "Registros de sesiÃ³n de Happier",
        sessionDetail: "Actividad de la sesiÃ³n que nos ayuda a investigar este problema.",
        providerTitle: "TranscripciÃ³n del proveedor",
        providerDetail: "TranscripciÃ³n de la sesiÃ³n del proveedor, cuando sea necesario.",
        technicalOnly: "Solo informaciÃ³n tÃ©cnica",
        technicalOnlyDetail: "Excluir todos los registros sin procesar de este informe.",
      },
      collection: {
        collected: "Adjuntos",
        unavailable: "No disponibles",
        disabled: "No incluidos",
        unsupported: "Actualiza la CLI para adjuntar estos registros",
        skipped: "Omitidos",
        error: "No se pudieron recopilar",
      },
      alerts: {
        previewUnavailableTitle: "Vista previa no disponible",
        previewUnavailableBody: "No se pudo generar la vista previa de diagnÃ³sticos.",
        submittedTitle: "Informe de error enviado",
        submittedExistingIssueBody: ({ issueNumber, reportId }: { issueNumber: number; reportId: string }) =>
          `Se publicÃ³ un comentario en el issue #${issueNumber}.\n\nID del informe: ${reportId}`,
        submittedNewIssueBody: ({ issueNumber, reportId }: { issueNumber: number; reportId: string }) =>
          `Se creÃ³ el issue #${issueNumber}.\n\nID del informe: ${reportId}`,
        submitFailedTitle: "El envÃ­o fallÃ³",
        submitFailedFallbackMessage: "No se pudo enviar este informe.",
        submitFailedBody: ({ message }: { message: string }) =>
          `${message}\n\nÂ¿Quieres abrir un issue de GitHub prellenado en su lugar?`,
        openFallbackIssueButton: "Abrir issue alternativa",
      },
      diagnostics: {
        title: "DiagnÃ³stico",
        subtitle: "Elige quÃ© incluir y revisa antes de enviar.",
        includeTitle: "Incluir diagnÃ³stico",
        includeSubtitle:
          "Adjunta artefactos de depuraciÃ³n saneados para acelerar el diagnÃ³stico.",
        disabledByServerSuffix: " (deshabilitado por el servidor)",
        pasteDoctorJson: {
          title: "CLI doctor JSON (opcional)",
          subtitle:
            "Si tu mÃ¡quina no es accesible desde la UI, ejecuta `happier doctor --json` en tu ordenador y pÃ©galo aquÃ­.",
          placeholder: '{ "capturedAt": "...", ... }',
          invalid: ({ error }: { error: string }) => `Doctor JSON invÃ¡lido: ${error}`,
          valid: "El doctor JSON parece vÃ¡lido y se adjuntarÃ¡ al reporte.",
        },
        previewButton: "Previsualizar diagnÃ³stico",
        preview: {
          title: "Vista previa de diagnÃ³sticos",
          helper:
            "Estos artefactos se cargarÃ¡n con tu informe (sanitizados y con tamaÃ±o limitado). Toca un elemento para ver su contenido completo.",
          empty: "No se enviarÃ­a ningÃºn artefacto de diagnÃ³stico.",
          openArtifactA11y: ({ filename }: { filename: string }) =>
            `Abrir ${filename}`,
        },
        kinds: {
          app: {
            title: "DiagnÃ³stico de la app",
            detail:
              "Logs de la app, acciones recientes del usuario y resumen de la sesiÃ³n.",
          },
          daemon: {
            title: "DiagnÃ³stico del daemon",
            detail:
              "Resumen del daemon y logs recientes del daemon de las mÃ¡quinas seleccionadas.",
          },
          stackService: {
            title: "DiagnÃ³stico del servicio Stack",
            detail:
              "Contexto del stack y logs recientes del stack (si estÃ¡n disponibles).",
          },
          server: {
            title: "DiagnÃ³stico del servidor",
            detail: "Snapshot del servidor actualmente activo.",
          },
        },
      },
      issueDetails: {
        title: "Describe el problema",
        subtitle: "Un tÃ­tulo y una breve descripciÃ³n bastan para empezar.",
        titleLabel: "TÃ­tulo (obligatorio)",
        titlePlaceholder: "TÃ­tulo corto",
        githubUsernameLabel: "Usuario de GitHub (opcional)",
        githubUsernamePlaceholder:
          "Se usa como contacto en el cuerpo del issue",
        summaryLabel: "Â¿QuÃ© ha pasado? (obligatorio)",
        summaryPlaceholder: "CuÃ©ntanos quÃ© ha fallado.",
        currentBehaviorLabel: "Comportamiento actual (opcional)",
        currentBehaviorPlaceholder: "Â¿QuÃ© ocurre realmente?",
        expectedBehaviorLabel: "Comportamiento esperado (opcional)",
        expectedBehaviorPlaceholder: "Â¿QuÃ© deberÃ­a ocurrir en su lugar?",
        reproductionStepsLabel: "Pasos de reproducciÃ³n (opcional)",
        reproductionStepsPlaceholder:
          "1. Abre Happier\n2. Inicia una sesiÃ³n\n3. ...",
        whatChangedLabel: "QuÃ© cambiÃ³ recientemente (opcional)",
        whatChangedPlaceholder:
          "Actualizaciones, cambios de configuraciÃ³n, nuevos pasos de configuraciÃ³n...",
      },
      similarIssues: {
        title: "Posibles duplicados",
        subtitle:
          "Si alguno coincide, puedes publicar tu informe como comentario en lugar de abrir una incidencia nueva.",
        searching: "Buscando incidenciasâ¦",
        selectedTitle: ({ number }: { number: number }) =>
          `Usando la incidencia #${number}`,
        selectedSubtitle: "Toca para volver a crear una incidencia nueva.",
        useIssueA11y: ({ number }: { number: number }) =>
          `Usar la incidencia #${number}`,
        issueState: {
          open: "Incidencia abierta",
          closed: "Incidencia cerrada",
        },
      },
      frequencySeverity: {
        title: "Frecuencia y gravedad",
        frequencyLabel: "Frecuencia",
        severityLabel: "Gravedad",
        frequency: {
          always: "Siempre",
          often: "A menudo",
          sometimes: "A veces",
          once: "Una vez",
        },
        severity: {
          blocker: "Bloqueante",
          high: "Alta",
          medium: "Media",
          low: "Baja",
        },
      },
      environment: {
        title: "Entorno (editable)",
        appVersionLabel: "VersiÃ³n de la app",
        platformLabel: "Plataforma",
        osVersionLabel: "VersiÃ³n del SO",
        deviceModelLabel: "Modelo del dispositivo",
        serverUrlLabel: "URL del servidor",
        serverVersionLabel: "VersiÃ³n del servidor (opcional)",
        deploymentTypeLabel: "Tipo de despliegue",
        deploymentType: {
          cloud: "Nube",
          selfHosted: "Autohospedado",
          enterprise: "Empresarial",
        },
      },
      consent: {
        title: "Antes de enviar",
        understandTitle: "Compartir este informe y los diagnÃ³sticos seleccionados",
        understandSubtitle: "El texto del informe es pÃºblico. Los adjuntos de diagnÃ³stico se envÃ­an de forma privada a los responsables de Happier. Los registros de sesiÃ³n pueden incluir fragmentos de conversaciones.",
      },
      submit: {
        requiredFieldsHint:
          "Completa los campos obligatorios para habilitar el envÃ­o.",
        submitting: "Enviando informeâ¦",
        addToIssue: ({ number }: { number: number }) =>
          `AÃ±adir al issue #${number}`,
        submitNew: "Enviar reporte de error",
      },
    },
  },

  memorySearchSettings: {
    disabled: {
      footer:
        "Activa la bÃºsqueda de memoria en CaracterÃ­sticas para configurar la indexaciÃ³n local.",
      title: "La bÃºsqueda de memoria estÃ¡ deshabilitada",
      subtitle: "Abre ConfiguraciÃ³n â CaracterÃ­sticas para habilitar memory.search",
      openFeatureSettings: "Abrir ajustes de funciones",
      alertTitle: "BÃºsqueda de memoria deshabilitada",
      alertBody: "Habilita memory.search en ConfiguraciÃ³n â CaracterÃ­sticas.",
    },
    enabled: {
      title: "Activado",
      subtitle: "Crear y mantener un Ã­ndice local en esta mÃ¡quina",
      footer:
        "Cuando estÃ¡ activado, Happier crea un Ã­ndice local en el dispositivo a partir de transcripciones descifradas para facilitar el recuerdo y la bÃºsqueda.",
    },
    budgets: {
      groupTitle: "Presupuesto de disco",
      groupFooter:
        "Limita el espacio en disco que puede usar el Ã­ndice de memoria local (evicciÃ³n por mejor esfuerzo).",
      mbLabel: ({ mb }: { mb: number }) => `${mb} MB`,
      lightTitle: "Presupuesto de Ã­ndice ligero",
      lightPromptTitle: "Presupuesto de Ã­ndice ligero",
      lightPromptBody:
        "MB mÃ¡ximos para el Ã­ndice ligero (fragmentos de resumen) en esta mÃ¡quina.",
      deepTitle: "Presupuesto de Ã­ndice profundo",
      deepPromptTitle: "Presupuesto de Ã­ndice profundo",
      deepPromptBody:
        "MB mÃ¡ximos para el Ã­ndice profundo (fragmentos) en esta mÃ¡quina.",
    },
    privacy: {
      groupTitle: "Privacidad",
      groupFooter:
        "Elimina Ã­ndices derivados locales y cachÃ©s del modelo al desactivar la bÃºsqueda de memoria.",
      deleteOnDisableTitle: "Eliminar al desactivar",
      deleteOnDisableSubtitle:
        "Elimina Ã­ndices y cachÃ©s locales cuando la bÃºsqueda de memoria estÃ¡ desactivada",
    },
    screen: {
      machineLabel: ({ machine }: { machine: string }) => `MÃ¡quina: ${machine}`,
      searchPlaceholder: "Buscar en la memoria",
      enableLocalSearch: "Activar bÃºsqueda de memoria local",
      emptyResults: 'TodavÃ­a no hay resultados de memoria',
    },
        status: {
            title: 'Estado del Ã­ndice local',
            diskUsageTitle: 'Uso de disco',
            disabled: 'La bÃºsqueda de memoria local estÃ¡ deshabilitada en esta mÃ¡quina',
            empty: 'La bÃºsqueda de memoria local estÃ¡ activada, pero aÃºn no se ha indexado contenido buscable',
            indexing: 'La bÃºsqueda de memoria local estÃ¡ indexando el contenido de las transcripciones',
            waiting: 'La bÃºsqueda de memoria local estÃ¡ esperando antes de la prÃ³xima indexaciÃ³n',
            error: 'La bÃºsqueda de memoria local requiere atenciÃ³n',
            readyLight: 'El Ã­ndice ligero estÃ¡ listo en esta mÃ¡quina',
            readyDeep: 'El Ã­ndice profundo estÃ¡ listo en esta mÃ¡quina',
            unavailableLight: 'El Ã­ndice ligero todavÃ­a no estÃ¡ listo en esta mÃ¡quina',
            unavailableDeep: 'El Ã­ndice profundo todavÃ­a no estÃ¡ listo en esta mÃ¡quina',
            diskUsage: ({ lightMb, deepMb }: { lightMb: number; deepMb: number }) => `Light ${lightMb} MB Â· Deep ${deepMb} MB`,
            diskUsageFormatted: ({ light, deep }: { light: string; deep: string }) => `Light ${light} Â· Deep ${deep}`,
            diskUsageUnavailable: 'Uso de disco no disponible',
            ...memoryEmbeddingsTranslationExtension.status,
        },
    machine: {
      title: "MÃ¡quina",
      changeTitle: "Cambiar mÃ¡quina",
      noMachine: "Sin mÃ¡quina",
    },
    indexMode: {
      title: "Modo de indexaciÃ³n",
      footer:
        "El modo ligero guarda pequeÃ±os fragmentos de resumen. El modo profundo puede encontrar mÃ¡s, pero usa mÃ¡s disco.",
      triggerTitle: "Modo",
      options: {
        lightTitle: "Ligero (recomendado)",
        lightSubtitle: "Solo fragmentos de resumen",
        deepTitle: "Profundo",
        deepSubtitle: "Indexar fragmentos de mensajes localmente",
      },
    },
    backfill: {
      title: "Relleno",
      footer:
        "Controla cuÃ¡nta historia se indexa al habilitar la memoria local.",
      triggerTitle: "PolÃ­tica",
      options: {
        newOnlyTitle: "Solo nuevo (recomendado)",
        newOnlySubtitle: "Indexar solo contenido creado despuÃ©s de habilitar",
        last30DaysTitle: "Ãltimos 30 dÃ­as",
        last30DaysSubtitle: "Rellenar sesiones recientes",
        allHistoryTitle: "Todo el historial",
        allHistorySubtitle: "Rellenar todo (puede tardar)",
      },
    },
    indexContents: {
      groupTitle: "Contenido del Ã­ndice",
      title: "Contenido buscable",
      subtitle: ({ sessions, lightShards, deepChunks }: { sessions: number; lightShards: number; deepChunks: number }) =>
        `${sessions} sesiones Â· ${lightShards} fragmentos ligeros Â· ${deepChunks} fragmentos profundos`,
    },
    queue: {
      groupTitle: "Relleno y cola",
      title: "Cola de indexaciÃ³n",
      subtitle: ({ selected, queued, indexing, indexed, empty, failed, waiting }: { selected: number; queued: number; indexing: number; indexed: number; empty: number; failed: number; waiting: number }) =>
        `${selected} seleccionadas Â· ${queued} en cola Â· ${indexing} indexando Â· ${indexed} indexadas Â· ${empty} vacÃ­as Â· ${failed} fallidas Â· ${waiting} en espera`,
      workerPhase: ({ phase }: { phase: string }) => `Fase actual: ${phase}`,
    },
    lastRun: {
      groupTitle: "Ãltima indexaciÃ³n",
      title: "Ãltima ejecuciÃ³n",
      subtitle: ({ considered, processed, semanticRows, failures }: { considered: number; processed: number; semanticRows: number; failures: number }) =>
        `${considered} considerados Â· ${processed} procesados Â· ${semanticRows} filas semÃ¡nticas Â· ${failures} errores`,
    },
    coverage: {
      title: "Cobertura de contenido",
      footer: "Controla quÃ© contenido semÃ¡ntico de las transcripciones se indexa en las sesiones seleccionadas.",
      triggerTitle: "Cobertura",
      options: {
        fullTitle: "Todo el historial seleccionado",
        fullSubtitle: "Indexar todos los mensajes seleccionados del usuario y del asistente",
        latestMessagesTitle: "Mensajes mÃ¡s recientes",
        latestMessagesSubtitle: "Indexar una cantidad limitada de mensajes semÃ¡nticos recientes por sesiÃ³n",
        latestDaysTitle: "DÃ­as recientes",
        latestDaysSubtitle: "Indexar mensajes semÃ¡nticos de un intervalo reciente de dÃ­as",
        sinceEnabledTitle: "Desde que se activÃ³",
        sinceEnabledSubtitle: "Indexar el contenido creado despuÃ©s de activar la memoria local",
      },
    },
    contentPolicy: {
      title: "Contenido indexado",
      footer: "Los mensajes del usuario y del asistente se indexan de forma predeterminada. Los datos sensibles del proveedor permanecen desactivados salvo que se activen explÃ­citamente.",
      userMessagesTitle: "Mensajes del usuario",
      userMessagesSubtitle: "Incluir prompts y respuestas escritos por ti",
      assistantMessagesTitle: "Mensajes del asistente",
      assistantMessagesSubtitle: "Incluir respuestas finales del asistente",
      reasoningTitle: "Razonamiento",
      reasoningSubtitle: "Incluir resÃºmenes de razonamiento solo cuando el daemon los admita",
      toolSummariesTitle: "ResÃºmenes de herramientas",
      toolSummariesSubtitle: "Incluir resÃºmenes saneados de la actividad de herramientas",
      toolOutputsTitle: "Salidas sin procesar de herramientas",
      toolOutputsSubtitle: "MantÃ©n esto desactivado salvo que quieras que los Ã­ndices locales incluyan texto sin procesar de salidas de herramientas",
    },
    hints: {
      title: "GeneraciÃ³n de pistas de memoria",
      footer:
        "Controla cÃ³mo se generan los fragmentos de resumen para la bÃºsqueda de memoria ligera.",
      backend: {
        title: "Backend del resumidor",
        promptTitle: "Backend del resumidor",
        promptBody:
          "Introduce un id de backend de execution-run (por ejemplo, claude, codex).",
      },
      model: {
        title: "Modelo del resumidor",
        promptTitle: "Modelo del resumidor",
        promptBody:
          "Introduce un id de modelo para pasar al backend.",
      },
      permissions: {
        triggerTitle: "Permisos del resumidor",
        options: {
          noToolsTitle: "Sin herramientas (recomendado)",
          noToolsSubtitle: "Solo resumir texto",
          readOnlyTitle: "Solo lectura",
          readOnlySubtitle:
            "Permitir herramientas no mutantes cuando se admitan",
        },
      },
    },
    embeddings: {
      modelTitle: "Modelo de embeddings",
      promptBody: "Introduce un id de modelo local de transformers.",
      modelPlaceholder: "Xenova/all-MiniLM-L6-v2",
      ...memoryEmbeddingsTranslationExtension.embeddings,
    },
  },

  subAgentGuidance: {
    ruleEditor: {
      header: {
        newRule: "Nueva regla",
        editRule: "Editar regla",
      },
      enabled: {
        title: "Activado",
      },
      enabledState: {
        enabled: "Activado",
        disabled: "Desactivado",
      },
      common: {
        noPreference: "Sin preferencia",
      },
      titleField: {
        label: "TÃ­tulo (opcional)",
        placeholder: "p. ej., trabajo de UI",
      },
      descriptionField: {
        label: "Â¿CuÃ¡ndo deberÃ­a el agente delegar?",
        placeholder: "Describe cuÃ¡ndo/cÃ³mo delegarâ¦",
      },
      backendPicker: {
        title: "Backend objetivo (opcional)",
        searchPlaceholder: "Buscar backends",
        noPreference: {
          subtitle: "Deja que el agente elija un backend.",
        },
      },
      modelPicker: {
        title: "Modelo objetivo (opcional)",
        searchPlaceholder: "Buscar modelos",
        noPreference: {
          subtitle: "Deja que el backend elija un modelo predeterminado.",
        },
      },
      intent: {
        title: "IntenciÃ³n sugerida (opcional)",
        noPreference: {
          subtitle: "Deja que el agente decida la intenciÃ³n.",
        },
        options: {
          review: {
            title: "RevisiÃ³n",
            subtitle: "RevisiÃ³n de cÃ³digo / hallazgos.",
          },
          plan: {
            title: "PlanificaciÃ³n",
            subtitle: "PlanificaciÃ³n / arquitectura.",
          },
          delegate: {
            title: "Delegar",
            subtitle: "DelegaciÃ³n / ejecuciÃ³n.",
          },
        },
      },
      exampleToolCalls: {
        label: "Ejemplos de llamadas a herramientas (opcional, una por lÃ­nea)",
        placeholder: "p. ej., execution.run.start â¦",
      },
    },
        settings: {
      groupTitle: "Subagentes",
      disabled: {
        footer:
          "Execution runs estÃ¡ deshabilitado. Habilita Execution Runs en ConfiguraciÃ³n â CaracterÃ­sticas para usar la guÃ­a de delegaciÃ³n.",
        enableExecutionRuns: {
          title: "Habilitar Execution Runs",
          subtitle: "Abrir configuraciÃ³n de CaracterÃ­sticas",
        },
      },
      footer:
        "Las reglas se aÃ±aden al prompt del sistema para que el agente principal sepa cuÃ¡ndo y cÃ³mo prefieres lanzar ejecuciones de subagentes.",
      overview: {
        groupTitle: "Resumen",
        footer:
          "Usa esta pÃ¡gina para configurar la guÃ­a de subagentes y saltar a ajustes relacionados de proveedor, backend y sesiÃ³n.",
        explainerTitle: "QuÃ© controla esta pÃ¡gina",
        explainerSubtitle:
          "OrientaciÃ³n de delegaciÃ³n para los subagentes, con enlaces a ajustes de subagentes especÃ­ficos del proveedor.",
        happierStatusTitle: "Subagentes",
        happierStatusEnabledSubtitle:
          "Activado. Puedes lanzar subagentes desde sesiones compatibles.",
        happierStatusDisabledSubtitle:
          "Desactivado. Abre Ajustes de caracterÃ­sticas para habilitar los subagentes.",
      },
      related: {
        groupTitle: "Ajustes relacionados",
        footer:
          "El lanzamiento y control de subagentes tambiÃ©n depende del comportamiento de la sesiÃ³n, de los proveedores y de los backends configurados.",
        sessionTitle: "Comportamiento de la sesiÃ³n",
        sessionSubtitle:
          "EnvÃ­o de mensajes, direcciÃ³n mientras estÃ¡ ocupado y comportamiento de repeticiÃ³n/reanudaciÃ³n.",
        providersTitle: "Proveedores",
        providersSubtitle:
          "AutenticaciÃ³n, runtime y ajustes de agente especÃ­ficos del proveedor.",
        backendsTitle: "CatÃ¡logo ACP",
        backendsSubtitle: "Backends configurados y destinos de lanzamiento personalizados.",
      },
      enableInjection: {
        title: "Instrucciones de ejecuciones de Happier",
        subtitle: "Al desactivarlas, se eliminan el enrutamiento nativo primero y la mecÃ¡nica de ejecuciones de Happier de los prompts del sistema del agente de cÃ³digo.",
      },
      notifyParentOnCompletion: { title: 'Notificar al agente principal al finalizar', subtitle: 'EnvÃ­a al agente principal un evento de finalizaciÃ³n estructurado.' },
      characterBudget: {
        title: "LÃ­mite para reglas personalizadas",
        subtitle: ({ value }: { value: string }) => `${value} caracteres`,
        promptTitle: "LÃ­mite para reglas personalizadas",
        promptBody: "MÃ¡ximo de caracteres para reglas de ejecuciÃ³n personalizadas en el prompt del sistema.",
      },
      rules: {
        groupTitle: "Reglas de guÃ­a",
        footerEnabled:
          "Toca una regla para editar. El agente las usa como pistas de delegaciÃ³n.",
        footerDisabled: "Habilita la inyecciÃ³n para activar las reglas.",
        emptyTitle: "AÃºn no hay reglas",
        emptySubtitle: "AÃ±ade una regla para guiar la delegaciÃ³n.",
        addRuleTitle: "AÃ±adir regla",
        addRuleSubtitle: "Crear una nueva regla de guÃ­a",
        untitled: "Regla sin tÃ­tulo",
        descriptionFallback: "Describe cuÃ¡ndo delegar.",
        tapToEdit: "Toca para editar",
        meta: {
          target: ({ value }: { value: string }) => `Objetivo: ${value}`,
          model: ({ value }: { value: string }) => `Modelo: ${value}`,
          intent: ({ value }: { value: string }) => `IntenciÃ³n: ${value}`,
        },
      },
      preview: {
        title: "Vista previa",
        footer:
          "Este es el texto (truncado) que se aÃ±ade al prompt del sistema.",
        systemPromptLabel: "Prompt del sistema (aÃ±adido)",
      },
      providers: {
        claude: {
          title: "Agentes de equipo de Claude",
          footer: "El comportamiento de subagentes especÃ­fico del proveedor sigue perteneciendo a la pantalla de ajustes del proveedor.",
          openTitle: "Opciones de subagente de Claude",
          openSubtitle: "Gestiona Agent Teams y otro comportamiento de subagentes especÃ­fico de Claude.",
        },
      },
    },
  },

  settings: {
    title: "ConfiguraciÃ³n",

    // Main settings hub category groups
    profileAndAccount: 'Perfil y cuenta',
    aiAndAgents: 'IA y agentes',
    sessionsBehavior: 'Sesiones y comportamiento',
    general: 'Generales',
    filesAndSourceControl: 'Archivos y control de cÃ³digo fuente',
    system: 'Sistema',

    // Renamed / promoted items
    sessions: 'Sesiones',
    transcript: 'TranscripciÃ³n',
    transcriptSubtitle: 'Pensamiento, renderizado de herramientas y visualizaciÃ³n de cÃ³digo',
    permissions: 'Permisos',
    permissionsSubtitle: 'Modo de permisos y comportamiento de aprobaciÃ³n',
    filesSourceControl: 'Archivos y control de cÃ³digo fuente',
    filesSourceControlSubtitle: 'Editor, diffs e integraciÃ³n con el control de cÃ³digo fuente',
    workspaces: 'Espacios de trabajo',
    workspacesSubtitle: 'Gestiona espacios de trabajo vinculados, ubicaciones y copias de trabajo',

    connectedAccounts: "Cuentas conectadas",
    connectedAccountsDisabled: "Los servicios conectados estÃ¡n deshabilitados.",
    connectAccount: "Conectar cuenta",
    github: "GitHub",
    machines: "MÃ¡quinas",
    features: "CaracterÃ­sticas",
    social: "Redes sociales",
    account: "Cuenta",
    accountSubtitle: "Gestiona los detalles de tu cuenta",
    addYourPhone: "AÃ±ade tu telÃ©fono",
    addYourPhoneSubtitle: "Muestra un cÃ³digo QR para iniciar sesiÃ³n en tu telÃ©fono",
    addMachine: "Agregar una mÃ¡quina",
    machineSetupCurrentMachineTitle: "Esta computadora",
    machineSetupCurrentMachineSubtitle: "Inicializa Happier directamente en este dispositivo",
    machineSetupAdoptExistingTitle: "Adoptar instalaciÃ³n existente",
    machineSetupAdoptExistingSubtitle: "Usa una configuraciÃ³n existente del daemon/servicio en esta computadora",
    machineSetupAdoptExistingProgressTitle: "Comprobando instalaciÃ³n existente",
    machineSetupAdoptExistingNotReady: "No se encontrÃ³ ninguna instalaciÃ³n lista. Inicia la configuraciÃ³n en esta computadora.",
    machineSetupSshMachineTitle: "MÃ¡quina remota por SSH",
    machineSetupSshMachineSubtitle: "Conecta un equipo de desarrollo, una VM o un servidor mediante SSH",
    machineSetupStagesTitle: "QuÃ© ocurre",
    machineSetupStageConnect: "Conectar y validar el acceso",
    machineSetupStageInstall: "Instalar Happier y emparejar la mÃ¡quina",
    machineSetupStageFinish: "Finalizar la configuraciÃ³n en la terminal integrada",
    machineSetupComingSoon: "La inicializaciÃ³n de mÃ¡quinas llegarÃ¡ pronto.",
    machineSetupTaskWaitingForInput: "Esperando entrada",
    machineSetupRemoteSshTargetLabel: "Destino SSH",
    machineSetupRemoteSshAgentAuthLabel: "Usar agente SSH",
    machineSetupRemoteSshKeyFileAuthLabel: "Usar archivo de identidad",
    machineSetupRemoteSshIdentityFileLabel: "Ruta del archivo de identidad",
    machineSetupRemoteRelayRuntimeLabel: "Instalar tambiÃ©n el runtime de Relay en la mÃ¡quina remota",
    machineSetupRemoteRelayRuntimeTitle: "Runtime de Relay remoto",
    machineSetupRemoteRelayRuntimeReadyTitle: "Listo en la mÃ¡quina remota",
    machineSetupRemoteRelayRuntimeReadySubtitle: "El runtime de Relay se instalÃ³ durante la configuraciÃ³n por SSH. Usa la URL del Relay remoto en los siguientes pasos de red de esa mÃ¡quina.",
    machineSetupRemoteRelayRuntimeUrlTitle: "URL del Relay remoto",
    machineSetupRemoteRelayKeepCurrentTitle: "Mantener el Relay actual",
    machineSetupRemoteRelayKeepCurrentSubtitle: "Guarda esta URL de Relay sin cambiar.",
    machineSetupRemoteRelaySwitchTitle: "Cambiar a este Relay",
    machineSetupRemoteRelaySwitchSubtitle: "Cambia ahora y continÃºa la configuraciÃ³n con el nuevo Relay.",
    machineSetupRemoteRelaySwitchConfirmTitle: "Â¿Cambiar de Relay?",
    machineSetupRemoteRelaySwitchConfirmBody: ({ relayUrl }: { relayUrl: string }) =>
      `Cambiar Happier a ${relayUrl} y continuar la configuraciÃ³n?`,
    machineSetupRemotePromptTrustAction: "Confiar en la clave del host",
    machineSetupRemotePromptReplaceAction: "Reemplazar la clave guardada",
    machineSetupRemotePromptApproveAction: "Aprobar emparejamiento",
    localRelayRuntime: {
      title: 'Runtime local de Relay',
      statusTitle: 'Estado',
      statusChecking: 'Comprobando el runtime local de Relay',
      statusNotInstalled: 'AÃºn no estÃ¡ instalado en este ordenador',
      statusStopped: 'Instalado, pero ahora mismo no se estÃ¡ ejecutando',
      statusRunningHealthy: 'En ejecuciÃ³n y respondiendo con normalidad',
      statusRunningNeedsAttention: 'En ejecuciÃ³n, pero las comprobaciones de salud necesitan atenciÃ³n',
      versionTitle: 'VersiÃ³n instalada',
      relayUrlTitle: 'URL local de Relay',
      installOrUpdateAction: 'Instalar o actualizar el runtime de Relay',
      startAction: 'Iniciar el runtime de Relay',
      stopAction: 'Detener el runtime de Relay',
      refreshAction: 'Actualizar el estado de Relay',
      footer: 'Gestiona el Relay autohospedado que se ejecuta en este ordenador antes de conectar otros dispositivos.',
      progressTitle: 'Actualizando el runtime local de Relay',
      progressStepInspect: 'Inspeccionar el runtime local de Relay',
      progressStepHealth: 'Comprobar la salud de Relay',
      progressStepInstall: 'Instalar el runtime de Relay',
      progressStepStart: 'Iniciar el runtime de Relay',
      progressStepStop: 'Detener el runtime de Relay',
    },
    localTailscale: {
      title: 'Acceso privado con Tailscale',
      statusTitle: 'Estado',
      statusUnavailable: 'Primero inicia el runtime local de Relay',
      statusIdle: 'AÃºn no estÃ¡ activado',
      statusWorking: 'Configurando acceso privado seguro',
      statusReady: 'Listo para usarse desde otros dispositivos del tailnet',
      statusInstallRequired: 'Instala Tailscale para continuar',
      statusLoginRequired: 'Inicia sesiÃ³n en Tailscale para continuar',
      statusNeedsApproval: 'Esperando la aprobaciÃ³n de Tailscale',
      shareableUrlTitle: 'URL privada compartible',
      approvalTitle: 'Se requiere aprobaciÃ³n',
      approvalSubtitle: 'Termina el flujo de aprobaciÃ³n de Tailscale y vuelve aquÃ­.',
      installTitle: 'InstalaciÃ³n requerida',
      installSubtitle: 'Instala Tailscale y luego vuelve aquÃ­.',
      loginTitle: 'Se requiere iniciar sesiÃ³n',
      loginSubtitle: 'Completa el inicio de sesiÃ³n en Tailscale y luego vuelve aquÃ­.',
      enableAction: 'Activar acceso privado con Tailscale',
      refreshAction: 'Volver a comprobar el acceso privado',
      openApprovalAction: 'Abrir la aprobaciÃ³n de Tailscale',
      openInstallAction: 'Abrir descarga de Tailscale',
      openLoginAction: 'Abrir inicio de sesiÃ³n de Tailscale',
      footer: 'Esto mantiene el acceso privado dentro del tailnet. Tu telÃ©fono u otro ordenador tambiÃ©n deben unirse al mismo tailnet.',
      progressTitle: 'Configurando el acceso seguro con Tailscale',
      progressStepDetect: 'Comprobar la disponibilidad de Tailscale',
      progressStepInstall: 'Instalar Tailscale',
      progressStepLogin: 'Iniciar sesiÃ³n en Tailscale',
      progressStepServeEnable: 'Activar el acceso privado a Relay',
      progressStepVerifyUrl: 'Verificar la URL compartible',
    },
    systemTaskStepPrepare: "Preparar tarea",
    systemTaskStepInstallRuntime: "Instalar runtime",
    systemTaskStepFinish: "Finalizar configuraciÃ³n",
    systemTaskCurrentStepLabel: "Paso actual",
    systemTaskLatestUpdateLabel: "Ãltima actualizaciÃ³n",
    systemTaskBridgeUnavailable: "Las tareas del sistema aÃºn no estÃ¡n disponibles en esta compilaciÃ³n.",
    systemTaskStartFailed: "No se pudo iniciar la tarea del sistema.",
    appearance: "Apariencia",
    appearanceSubtitle: "Personaliza como se ve la app",
      voiceAssistant: "Asistente de voz",
      voiceAssistantSubtitle: "Configura las preferencias de voz",
      memorySearch: "BÃºsqueda de memoria local",
      memorySearchSubtitle: "Busca en conversaciones anteriores (en el dispositivo)",
      notifications: "Notificaciones",
      notificationsSubtitle: "Preferencias de notificaciones push",
      attachments: "Adjuntos",
      attachmentsSubtitle: "Preferencias de subida de archivos",
      sourceControl: "Control de versiones",
      sourceControlSubtitle: "Estrategia de commits y comportamiento del backend",
      automations: "Automatizaciones",
      automationsSubtitle: "Gestiona sesiones programadas y ejecuciones recurrentes",
      executionRunsSubtitle: "Ejecuciones en distintas mÃ¡quinas",
      connectedServices: "Servicios conectados",
      connectedServicesSubtitle: "Suscripciones de Claude/Codex y perfiles OAuth",
      channelBridges: "Puentes de canales",
      channelBridgesSubtitle: "Conecta chats externos (Telegram) a las sesiones",
      featuresTitle: "CaracterÃ­sticas",
      featuresSubtitle: "Habilitar o deshabilitar funciones de la aplicaciÃ³n",
      pets: "Mascotas",
      petsSubtitle: "Elige Blink y las mascotas compaÃ±eras del dispositivo",
    developer: "Desarrollador",
    developerTools: "Herramientas de desarrollador",
    about: "Acerca de",
    actionsSettingsAboutSubtitle:
      "Habilita o deshabilita acciones globalmente, por superficie (UI/voz/MCP) y por ubicaciÃ³n (dÃ³nde aparecen en la interfaz). Las acciones deshabilitadas se bloquean de forma segura en tiempo de ejecuciÃ³n.",
    aboutFooter:
      "Happier Coder es un cliente mÃ³vil para Codex y Claude Code. Usa cifrado de extremo a extremo por defecto, con restauraciÃ³n de la cuenta en tus otros dispositivos. No estÃ¡ afiliado con Anthropic.",
    whatsNew: "Novedades",
    whatsNewSubtitle: "Ve las Ãºltimas actualizaciones y mejoras",
    reportIssue: "Reportar un problema",
    privacyPolicy: "PolÃ­tica de privacidad",
    termsOfService: "TÃ©rminos de servicio",
    rateUs: "Califica Happier",
    rateUsSubtitle: "Si te gusta la app, una calificaciÃ³n rÃ¡pida nos ayuda mucho",
    eula: "EULA",
    supportUs: "ApÃ³yanos",
    supportUsSubtitlePro: "Â¡Gracias por su apoyo!",
    supportUsSubtitle: "Apoya el desarrollo del proyecto",
    scanQrCodeToAuthenticate: "Escanea el cÃ³digo QR para conectar el terminal",
    githubConnected: ({ login }: { login: string }) =>
      `Conectado como @${login}`,
    connectGithubAccount: "Conecta tu cuenta de GitHub",
    claudeAuthSuccess: "Conectado exitosamente con Claude",
    exchangingTokens: "Intercambiando tokens...",
    usage: "Uso",
    usageSubtitle: "Ver tu uso de API y costos",
    profiles: "Perfiles",
    profilesSubtitle:
      "Gestionar perfiles de variables de entorno para sesiones",
    secrets: "Secretos",
    secretsSubtitle:
      "Gestiona los secretos guardados (no se vuelven a mostrar despuÃ©s de ingresarlos)",
    terminal: "Terminal (CLI)",
    session: "SesiÃ³n",
    sessionSubtitleTmuxEnabled: "Tmux activado",
    sessionSubtitleMessageSendingAndTmux: "EnvÃ­o de mensajes y tmux",
        actionsSubtitle: 'Elige dÃ³nde aparece cada acciÃ³n en la app, la voz y las integraciones.',
    prompts: "Prompts y habilidades",
    promptsSubtitle: "Biblioteca de prompts, plantillas y pilas",
    servers: "RelÃ©s",
    serversSubtitle: "Relays guardados, grupos y valores predeterminados",
		    systemStatus: "Estado del sistema",
		    systemStatusSubtitle: "Relays, cuenta, mÃ¡quinas, daemon",
		    mcpServers: "Servidores MCP",
		    mcpServersSubtitle: "Gestiona servidores MCP y vinculaciones",
		    mcpServersComingSoon: "La configuraciÃ³n de servidores MCP llegarÃ¡ pronto.",
		    mcpServersStrictMode: "Modo estricto",
		    mcpServersStrictModeSubtitle: "Falla de forma cerrada cuando la configuraciÃ³n del servidor MCP no sea vÃ¡lida.",
		    mcpServersCatalogTitle: "CatÃ¡logo",
		    mcpServersUnnamed: "Servidor sin nombre",
		    mcpServersEmptyTitle: "AÃºn no hay servidores MCP",
		    mcpServersEmptySubtitle: "AÃ±ade servidores MCP para usarlos en sesiones.",
		    mcpServersAddServer: "AÃ±adir servidor",
		    mcpServersAddServerSubtitle: "Crear una nueva entrada de servidor MCP",
		    mcpServersEditorTitle: "Servidor MCP",
		    mcpServersPickSecretTitle: "Elegir un secreto",
		    mcpServersPickSecretNoneSubtitle: "No se seleccionÃ³ ningÃºn secreto",
		    mcpServersEditorBasics: "BÃ¡sicos",
		    mcpServersEditorStdio: "Entrada/salida estÃ¡ndar",
		    mcpServersEditorRemote: "Remoto",
		    mcpServersEditorBindings: "Vinculaciones",
		    mcpServersFieldName: "Nombre",
		    mcpServersFieldTitle: "TÃ­tulo",
		    mcpServersFieldTitlePlaceholder: "TÃ­tulo de visualizaciÃ³n opcional",
		    mcpServersFieldTransport: "Transporte",
		    mcpServersFieldCommand: "Comando",
		    mcpServersFieldArgs: "Argumentos",
		    mcpServersFieldUrl: "URL",
		    mcpServersBindingTitle: "VinculaciÃ³n",
		    mcpServersBindingEnabled: "Habilitado",
		    mcpServersBindingEnabledSubtitle: "Activa o desactiva esta vinculaciÃ³n",
		    mcpServersBindingTarget: "Destino",
		    mcpServersBindingTargetSubtitle: "DÃ³nde estÃ¡ disponible este servidor",
		    mcpServersBindingMachine: "MÃ¡quina",
		    mcpServersBindingMachineSubtitle: "Selecciona una mÃ¡quina",
		    mcpServersBindingDeleteSubtitle: "Eliminar esta vinculaciÃ³n",
		    mcpServersBindingTargetAllMachines: "Todas las mÃ¡quinas",
		    mcpServersBindingTargetMachine: ({ machine }: { machine: string }) => `MÃ¡quina: ${machine}`,
		    mcpServersBindingTargetWorkspace: ({ machine, path }: { machine: string; path: string }) =>
		      `Workspace: ${machine} â¢ ${path}`,
		    mcpServersBindingTargetAllMachinesSubtitle: "Habilitar en todas las mÃ¡quinas",
		    mcpServersBindingTargetMachineTitle: "MÃ¡quina",
		    mcpServersBindingTargetMachineSubtitle: "Habilitar en una sola mÃ¡quina",
		    mcpServersBindingTargetWorkspaceTitle: "Espacio de trabajo",
		    mcpServersBindingTargetWorkspaceSubtitle: "Habilitar solo para una ruta de espacio de trabajo especÃ­fica",
		    mcpServersValidationFailed: "La configuraciÃ³n del servidor MCP no es vÃ¡lida.",
		    mcpServersServerNotFound: "Servidor no encontrado.",
		    mcpServersBindingsEmptyTitle: "AÃºn no hay vinculaciones",
		    mcpServersBindingsEmptySubtitle: "AÃ±ade una vinculaciÃ³n para usar este servidor.",
		    mcpServersAddBinding: "AÃ±adir vinculaciÃ³n",
		    mcpServersAddBindingSubtitle: "Habilita este servidor para mÃ¡quinas o espacios de trabajo",
		    mcpServersSaveDisabledSubtitle: "No hay cambios que guardar.",
			    mcpServersDeleteTitle: "Â¿Eliminar servidor MCP?",
			    mcpServersDeleteConfirm: ({ name }: { name: string }) => `Delete "${name}"?`,
			    mcpServersDeleteSubtitle: "Elimina este servidor de tu catÃ¡logo",
			    mcpServersNoMachineSelected: "No se seleccionÃ³ ninguna mÃ¡quina",
			    mcpServersDetectedTitle: "Detectados a partir de configuraciones del proveedor",
			    mcpServersDetectedMachineTitle: "MÃ¡quina",
			    mcpServersDetectedRefreshTitle: "Actualizar servidores detectados",
			    mcpServersDetectedRefreshSubtitle: "Escanear archivos de configuraciÃ³n del proveedor en esta mÃ¡quina",
			    mcpServersDetectedWarningsTitle: "Advertencias de detecciÃ³n",
			    mcpServersDetectedEmptyTitle: "No se detectaron servidores MCP",
			    mcpServersDetectedEmptySubtitle: "Pulsa actualizar para escanear las configuraciones de Claude/Codex/OpenCode.",
			    mcpServersImportTitle: "Â¿Importar servidor MCP?",
			    mcpServersImportConfirm: ({ provider, name }: { provider: string; name: string }) =>
			      `Import "${name}" from ${provider}?`,
			    mcpServersImportAction: "Importar",
			    mcpServersBindingSummaryAllMachines: "Todas las mÃ¡quinas",
			    mcpServersBindingSummaryMachines: ({ count }: { count: number }) =>
			      `${count} machine${count === 1 ? "" : "s"}`,
			    mcpServersBindingSummaryWorkspaces: ({ count }: { count: number }) =>
			      `${count} workspace${count === 1 ? "" : "s"}`,
			    mcpServersBindingSummaryNone: "Sin vinculaciÃ³n",
			    mcpServersPickWorkspaceTitle: "Elige la raÃ­z del espacio de trabajo",
			    mcpServersBindingWorkspaceRootTitle: "RaÃ­z del espacio de trabajo",
			    mcpServersBindingOverridesTitle: "Anulaciones",
			    mcpServersBindingOverridesNone: "Sin anulaciones",
			    mcpServersBindingOverridesCount: ({ count }: { count: number }) =>
			      `${count} override${count === 1 ? "" : "s"}`,
			    mcpServersEditorEnv: "Entorno",
			    mcpServersEnvAdd: "AÃ±adir variable de entorno",
			    mcpServersEnvAddSubtitle: "Establece variables de entorno para este servidor",
			    mcpServersEnvEmptyTitle: "Sin variables de entorno",
			    mcpServersEnvEmptySubtitle: "AÃ±ade variables de entorno o usa Secretos guardados.",
			    mcpServersEditorHeaders: "Cabeceras",
			    mcpServersHeadersAdd: "AÃ±adir cabecera",
			    mcpServersHeadersAddSubtitle: "Establece cabeceras HTTP/SSE para este servidor",
			    mcpServersHeadersEmptyTitle: "Sin cabeceras",
			    mcpServersHeadersEmptySubtitle: "AÃ±ade cabeceras si tu servidor requiere autenticaciÃ³n.",
			    mcpServersEnvEditorTitle: "Editar variable de entorno",
			    mcpServersHeadersEditorTitle: "Editar cabecera",
			    mcpServersEnvKeyLabel: "Nombre de la variable de entorno",
			    mcpServersEnvKeyPlaceholder: "API_KEY",
			    mcpServersHeaderKeyLabel: "Nombre de la cabecera",
			    mcpServersHeaderKeyPlaceholder: "Authorization",
			    mcpServersValueSourceTitle: "Origen del valor",
			    mcpServersArgsPlaceholder: "--flag\nvalue",
			    mcpServersValueSourceLiteral: "Valor literal",
			    mcpServersValueSourceLiteralSubtitle: "Almacena un valor (admite plantillas ${VAR})",
			    mcpServersValueSourceSavedSecret: "Secreto guardado",
			    mcpServersValueSourceSavedSecretNamed: ({ name }: { name: string }) => `Secreto guardado: ${name}`,
			    mcpServersValueSourceSavedSecretSubtitle: "Referencia un secreto guardado",
			    mcpServersValueLiteralLabel: "Valor",
			    mcpServersValueLiteralPlaceholder: "Valor o ${ENV_VAR}",
			    mcpServersValueSecretLabel: "Secreto guardado",
			    mcpServersValueSecretSelect: "Seleccionar secreto",
			    mcpServersValueSecretSelectSubtitle: "Elige un secreto guardado",
			    mcpServersKeyInvalid: "La clave no es vÃ¡lida.",
			    mcpServersKeyAlreadyExists: "La clave ya existe.",
			    mcpServersOverridesStdioTitle: "Anulaciones de Stdio",
			    mcpServersOverridesCommandTitle: "Anular comando",
			    mcpServersOverridesCommandSubtitle: "Usa un comando distinto para esta vinculaciÃ³n",
			    mcpServersOverridesArgsTitle: "Anular argumentos",
			    mcpServersOverridesArgsSubtitle: "Usa argumentos distintos para esta vinculaciÃ³n (en blanco = sin argumentos)",
			    mcpServersOverridesRemoteTitle: "Anulaciones remotas",
			    mcpServersOverridesUrlTitle: "Anular URL",
			    mcpServersOverridesUrlSubtitle: "Usa una URL distinta para esta vinculaciÃ³n",
			    mcpServersOverridesEnvPatchTitle: "Parche de entorno",
			    mcpServersOverridesEnvPatchEmptyTitle: "Sin anulaciones de entorno",
			    mcpServersOverridesEnvPatchEmptySubtitle: "AÃ±ade anulaciones o eliminaciones para variables de entorno.",
			    mcpServersOverridesHeadersPatchTitle: "Parche de cabeceras",
			    mcpServersOverridesHeadersPatchEmptyTitle: "Sin anulaciones de cabeceras",
			    mcpServersOverridesHeadersPatchEmptySubtitle: "AÃ±ade anulaciones o eliminaciones para cabeceras.",
			    mcpServersOverridesDeleteValue: "Elimina esta clave para esta vinculaciÃ³n",
			    mcpServersOverridesEnvPatchAddTitle: "AÃ±adir anulaciÃ³n de entorno",
			    mcpServersOverridesEnvPatchAddSubtitle: "Define o anula una variable de entorno para esta vinculaciÃ³n",
			    mcpServersOverridesEnvPatchDeleteTitle: "Eliminar clave de entorno",
			    mcpServersOverridesEnvPatchDeleteSubtitle: "Elimina una variable de entorno para esta vinculaciÃ³n",
			    mcpServersOverridesHeadersPatchAddTitle: "AÃ±adir anulaciÃ³n de cabecera",
			    mcpServersOverridesHeadersPatchAddSubtitle: "Define o anula una cabecera para esta vinculaciÃ³n",
			    mcpServersOverridesHeadersPatchDeleteTitle: "Eliminar clave de cabecera",
			    mcpServersOverridesHeadersPatchDeleteSubtitle: "Elimina una cabecera para esta vinculaciÃ³n",
			    mcpServersOverridesDeleteEnvTitle: "Eliminar clave de entorno",
			    mcpServersOverridesDeleteEnvPrompt: "Introduce el nombre de la variable de entorno que deseas eliminar para esta vinculaciÃ³n.",
			    mcpServersOverridesDeleteHeaderTitle: "Eliminar clave de cabecera",
			    mcpServersOverridesDeleteHeaderPrompt: "Introduce el nombre de la cabecera que deseas eliminar para esta vinculaciÃ³n.",
			    mcpServersOverridesCommandRequired: "La anulaciÃ³n del comando estÃ¡ habilitada pero vacÃ­a.",
			    mcpServersOverridesUrlRequired: "La anulaciÃ³n de URL estÃ¡ habilitada pero vacÃ­a.",
			    mcpServersTestTitle: "Probar",
			    mcpServersTestFooter: "Se ejecuta en la mÃ¡quina seleccionada. No se muestran secretos en los resultados.",
			    mcpServersTestMachineTitle: "Probar en la mÃ¡quina",
			    mcpServersTestBindingTitle: "Usar vinculaciÃ³n",
			    mcpServersTestNoBinding: "Sin vinculaciÃ³n",
			    mcpServersTestNoBindingSubtitle: "Probar sin anulaciones de vinculaciÃ³n",
			    mcpServersTestDirectoryTitle: "Directorio de trabajo",
			    mcpServersTestDirectorySubtitle: "Toca para elegir un directorio",
			    mcpServersTestDirectoryPrompt: "Introduce el directorio de trabajo para la prueba.",
			    mcpServersTestRunTitle: "Probar servidor",
			    mcpServersTestRunSubtitle: "Conectar y listar herramientas",
			    mcpServersTestResultOkTitle: "La prueba se completÃ³ correctamente",
			    mcpServersTestResultOkSubtitle: ({
			      toolCount,
			      durationMs,
			    }: {
			      toolCount: number;
			      durationMs: number;
			    }) => `${toolCount} tools Â· ${durationMs}ms`,
			    mcpServersTestResultErrorTitle: "La prueba fallÃ³",
        ...mcpServersUxTranslationExtension,
        ...acpCatalogTranslationExtension.settings,

			    // Dynamic settings messages
			    accountConnected: ({ service }: { service: string }) =>
			      `Cuenta de ${service} conectada`,
    machineStatus: ({
      name,
      status,
    }: {
      name: string;
      status: "online" | "offline";
    }) => `${name} estÃ¡ ${status === "online" ? "en lÃ­nea" : "desconectado"}`,
  featureToggled: ({
      feature,
      enabled,
    }: {
      feature: string;
      enabled: boolean;
    }) => `${feature} ${enabled ? "habilitada" : "deshabilitada"}`,
  },

  systemStatus: {
    sections: {
      application: "AplicaciÃ³n",
      updates: "Actualizaciones",
      appHealth: "Salud de la app y sincronizaciÃ³n",
      currentServer: "Relay actual",
      identity: "Identidad conectada",
      configuredServers: "Relays configurados",
      machinesActiveServer: "MÃ¡quinas (relay activo)",
      machinesOtherServer: ({ server }: { server: string }) => `MÃ¡quinas (${server})`,
      actions: "Acciones",
    },
    application: {
      appVersion: "VersiÃ³n de la app",
      nativeVersion: "VersiÃ³n nativa",
      buildNumber: "NÃºmero de compilaciÃ³n",
      applicationId: "ID de la aplicaciÃ³n",
      updateChannel: "Canal de actualizaciÃ³n",
      updateId: "ID de la actualizaciÃ³n actual",
      runtimeVersion: "VersiÃ³n de runtime",
      updateCreatedAt: "Fecha de la actualizaciÃ³n actual",
      launchSource: "Origen del inicio",
      launchSourceEmbedded: "Binario nativo integrado",
      launchSourceOta: "ActualizaciÃ³n OTA descargada",
      launchSourceUnknown: "Desconocido",
    },
    updates: {
      otaStatus: "Estado OTA",
      lastChecked: "Ãltima comprobaciÃ³n",
      openStore: "Abrir actualizaciÃ³n de la tienda",
      available: "Disponible",
      checkNow: "Comprobar ahora",
      checkNowSubtitle: "Comprobar manualmente si hay una OTA nueva en el canal actual.",
      applyNow: "Aplicar actualizaciÃ³n ahora",
      disabled: "Desactivado",
      applying: "Aplicando actualizaciÃ³n",
      readyToApply: "Lista para aplicar",
      downloading: "Descargando",
      downloadingProgress: ({ progress }: { progress: string }) => `Descargando (${progress})`,
      checking: "Comprobando",
      error: "Fallo",
      upToDate: "Actualizado",
      unknown: "Desconocido",
    },
    ui: {
      dataReady: "Datos listos",
      realtime: "Tiempo real",
      socket: "Socket (WebSocket)",
      socketLastError: ({ error }: { error: string }) => `Ãltimo error: ${error}`,
      lastSync: "Ãltima sincronizaciÃ³n",
    },
    server: {
      activeServer: "Relay activo",
    },
    identity: {
      accountId: "ID de cuenta",
      username: "Nombre de usuario",
    },
    servers: {
      noneConfigured: "No hay relays configurados",
      active: "Activo",
    },
    machines: {
      none: "No hay mÃ¡quinas",
      status: ({ status }: { status: string }) => `Estado: ${status}`,
    },
    machine: {
      unknownHost: "MÃ¡quina desconocida",
      online: "En lÃ­nea",
      offline: "Sin conexiÃ³n",
      fetchDoctorSnapshot: {
        loading: "Obteniendo relay/cuenta del daemonâ¦",
        invalid: "No se pudo leer el doctor snapshot desde la mÃ¡quina",
      },
      daemonAttributionUnknown: "Relay/cuenta del daemon: desconocido",
      daemonAttribution: ({ serverUrl, accountId }: { serverUrl: string; accountId: string }) =>
        `Daemon: ${serverUrl} â¢ ${accountId}`,
      daemonAttributionAge: ({ age }: { age: string }) => `Ãltima comprobaciÃ³n: ${age}`,
      cliVersionBullet: ({ version }: { version: string }) => ` â¢ v${version}`,
    },
    mismatch: "Desajuste",
    time: {
      secondsAgo: ({ count }: { count: number }) => `hace ${count}s`,
      minutesAgo: ({ count }: { count: number }) => `hace ${count}m`,
      hoursAgo: ({ count }: { count: number }) => `hace ${count}h`,
      daysAgo: ({ count }: { count: number }) => `hace ${count}d`,
    },
    actions: {
      runDiagnosis: "Ejecutar diagnÃ³stico",
      runDiagnosisSubtitle: "Detecta desajustes de relay/cuenta/daemon",
      refreshMachineAttribution: "Actualizar atribuciÃ³n del daemon",
      refreshMachineAttributionSubtitle: "ObtÃ©n relay/cuenta del daemon para algunas mÃ¡quinas en lÃ­nea",
      copyJson: "Copiar JSON de Estado del sistema",
      copyJsonSubtitle: "Comparte una instantÃ¡nea redactada para soporte",
    },
  },

  diagnosis: {
    title: "DiagnÃ³stico",
    sections: {
      overview: "Resumen",
      actions: "Acciones",
      pasteDoctorJson: "Pegar doctor JSON del CLI",
      machineRuns: "Ejecuciones en mÃ¡quinas",
      serverProbe: "Prueba del servidor",
      findings: "Hallazgos",
    },
    overview: {
      activeServer: "Relay activo",
      account: "Cuenta",
      onlineMachines: "MÃ¡quinas en lÃ­nea (servidor activo)",
      cachedAttribution: ({ count }: { count: number }) => `${count} doctor snapshot(s) en cachÃ© disponible(s)`,
    },
    actions: {
      run: "Ejecutar diagnÃ³stico",
      runSubtitle: "Comprueba servidor, cuenta, mÃ¡quinas y el objetivo del daemon",
      copyReport: "Copiar informe de diagnÃ³stico",
      copyReportSubtitle: "Copia un informe JSON redactado para soporte",
    },
    pasteDoctorJson: {
      footer: "Consejo: ejecuta `happier doctor --json` en tu ordenador y pÃ©galo aquÃ­.",
      placeholder: '{ "capturedAt": "...", ... }',
      parse: "Validar JSON pegado",
      ok: "El doctor JSON pegado parece vÃ¡lido.",
      helper: "Opcional: pega doctor JSON para diagnosticar desajustes cuando tu mÃ¡quina no es accesible.",
      error: ({ error }: { error: string }) => `Doctor JSON invÃ¡lido: ${error}`,
    },
    machine: {
      invalidDoctorSnapshot: "La mÃ¡quina devolviÃ³ un doctor snapshot invÃ¡lido",
    },
    machineRuns: {
      none: "No hay mÃ¡quinas en lÃ­nea disponibles",
      idle: "Inactivo",
      loading: "Ejecutandoâ¦",
      ready: "Listo",
      error: "Fallo",
    },
    serverProbe: {
      title: "DiagnÃ³sticos del servidor",
      httpError: ({ status }: { status: string }) => `HTTP ${status}`,
    },
    findings: {
      notRun: "Ejecuta el diagnÃ³stico para ver resultados",
      notRunSubtitle: "Esto ejecuta comprobaciones seguras y redactadas (sin logs salvo que incluyas diagnÃ³sticos en un informe).",
      none: "No se detectaron problemas",
      noneSubtitle: "Si el problema persiste, envÃ­a un reporte con diagnÃ³sticos.",
      code: ({ code }: { code: string }) => `CÃ³digo: ${code}`,
      generic: {
        subtitle: ({ code }: { code: string }) => `Detalles para ${code}`,
        steps: {
          reportIssue: "EnvÃ­a un reporte e incluye este informe de diagnÃ³stico.",
        },
      },
      serverMismatch: {
        title: "Desajuste de servidor (UI vs daemon)",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ Daemon: ${machine}`,
        steps: {
          chooseAccount: "Decide quÃ© servidor/cuenta quieres usar.",
          switchUiServer: "Cambia la UI al mismo servidor que el daemon (o viceversa).",
          restartDaemon: "Reinicia el daemon apuntando al servidor correcto y vuelve a intentar.",
        },
      },
      serverMismatchPasted: {
        title: "Desajuste de servidor (UI vs doctor pegado)",
        subtitle: ({ ui, pasted }: { ui: string; pasted: string }) => `UI: ${ui} â¢ Pegado: ${pasted}`,
      },
      settingsMismatch: {
        title: "Desajuste entre settings del CLI y servidor resuelto",
        subtitle: ({ settings, resolved }: { settings: string; resolved: string }) => `settings.json: ${settings} â¢ resuelto: ${resolved}`,
      },
      accountMismatch: {
        title: "Desajuste de cuenta (UI vs daemon)",
        subtitle: ({ ui, machine }: { ui: string; machine: string }) => `UI: ${ui} â¢ Daemon: ${machine}`,
        steps: {
          signInSameAccount: "AsegÃºrate de que UI y CLI estÃ©n en la misma cuenta y servidor.",
          cliReauth: "En CLI: cierra sesiÃ³n y autentica de nuevo en el servidor correcto.",
        },
      },
      machineMissingAccount: {
        title: "La mÃ¡quina no tiene informaciÃ³n de cuenta",
      },
      noOnlineMachines: {
        title: "No hay mÃ¡quinas en lÃ­nea",
        steps: {
          startDaemon: "Inicia el daemon (y asegÃºrate de que siga ejecutÃ¡ndose).",
          checkNetwork: "Comprueba la red e intÃ©ntalo de nuevo.",
        },
      },
      serverDiagnosticsDisabled: {
        title: "DiagnÃ³sticos del servidor deshabilitados",
        steps: {
          ok: "Esto es normal si tu servidor tiene los diagnÃ³sticos deshabilitados.",
        },
      },
      serverAuthError: {
        title: "Error de autenticaciÃ³n del servidor (401)",
      },
      serverUnreachable: {
        title: "Servidor inaccesible",
        steps: {
          checkServerUrl: "Verifica la URL del servidor y tu red.",
          tryAgain: "IntÃ©ntalo de nuevo en un momento.",
        },
      },
      serverHttpError: {
        title: "Error HTTP en diagnÃ³sticos del servidor",
        subtitle: ({ status }: { status: string }) => `El servidor respondiÃ³ con ${status}`,
      },
      activeServerNotInProfiles: {
        title: "El servidor activo no estÃ¡ en los perfiles guardados",
      },
      multipleServers: {
        title: "Se detectaron varios servidores entre mÃ¡quinas",
      },
    },
  },

  connectedServices: {
    importAccounts: {
        unknownResult: "El resultado de la importaciÃ³n es desconocido. Actualiza la lista de cuentas y revisa este perfil antes de reintentar.",
        title: "Importar inicio de sesiÃ³n existente",
        failed: "No se pudo importar. Comprueba que has iniciado sesiÃ³n en el equipo seleccionado y reintÃ©ntalo.",
        actionDescription: "Copiar una sesiÃ³n de una de tus mÃ¡quinas",
        description: "Copia la sesiÃ³n al perfil cifrado. Los tokens de renovaciÃ³n compartidos pueden rotar y la app local puede pedirte que inicies sesiÃ³n de nuevo.",
        unsupported: "ImportaciÃ³n no disponible. Elige otra mÃ¡quina o actualiza su CLI.",
        credentialsUnavailable: "No se encontrÃ³ una sesiÃ³n vÃ¡lida. Inicia sesiÃ³n en la app local y vuelve a intentarlo.",
        profileConflict: "El perfil pertenece a otra cuenta o cambiÃ³ durante la importaciÃ³n. Elige un nombre nuevo.",
        reauthorizationRequired: "Inicia sesiÃ³n de nuevo en la app local y vuelve a intentarlo.",
        imported: "SesiÃ³n importada",
        refreshFailed: "La sesiÃ³n se importÃ³, pero la lista de cuentas no se actualizÃ³. Abre de nuevo los servicios conectados.",
    },
      subscription: {
          title: "SuscripciÃ³n",
          currentPeriod: "PerÃ­odo actual",
          renewal: "RenovaciÃ³n",
          renewalOn: "Activada",
          renewalOff: "Desactivada",
          active: "Activa",
          renews: ({ date }: { date: string }) => `Se renueva el ${date}`,
          ends: ({ date }: { date: string }) => `Finaliza el ${date}`,
          renewsInDays: ({ days }: { days: number }) => `Se renueva en ${days} dÃ­a${days === 1 ? '' : 's'}`,
          endsInDays: ({ days }: { days: number }) => `Finaliza en ${days} dÃ­a${days === 1 ? '' : 's'}`,
          periodEnds: ({ date }: { date: string }) => `El perÃ­odo actual finaliza el ${date}`,
          period: ({ start, end }: { start: string; end: string }) => `${start} â ${end}`,
          periodStarted: ({ date }: { date: string }) => `ComenzÃ³ el ${date}`,
          accessUntil: ({ date }: { date: string }) => `El acceso continÃºa hasta el ${date}`,
          checked: ({ time }: { time: string }) => `Comprobado a las ${time}`,
          lastKnown: ({ summary }: { summary: string }) => `Ãltima informaciÃ³n: ${summary}`,
          unavailable: "Detalles de la suscripciÃ³n no disponibles",
          refreshFailed: "No se pudieron actualizar los detalles de la suscripciÃ³n. Se muestra la Ãºltima informaciÃ³n conocida.",
          outdated: "Los detalles de la suscripciÃ³n pueden estar desactualizados.",
          none: "Sin suscripciÃ³n",
      },
    fallbackName: "Servicio conectado",
    serviceNames: {
      claudeSubscription: "SuscripciÃ³n de Claude",
      openaiCodex: "Codex de OpenAI",
      openai: "Clave API de OpenAI",
      anthropic: "Clave API de Anthropic",
      gemini: "Gemini de Google",
      antigravity: 'Google Antigravity',
      github: "GitHub",
    },
    title: "Servicios conectados",
    authChip: {
      label: "AutenticaciÃ³n",
      labelWithCount: ({ count }: { count: number }) => `AutenticaciÃ³n: ${count}`,
      nativeLabel: "Auth CLI",
      connectedCountLabel: ({ count }: { count: number }) => `${count} conectados`,
      pendingStartLabel: ({ pool, account }: { pool: string; account: string }) => `${pool} (iniciando en ${account}â¦)`,
    },
    authSwitch: {
      activeTurnDisabled:
        "Termina o detÃ©n el turno actual antes de cambiar la autenticaciÃ³n.",
      readOnlyDisabled: "Necesitas acceso de ediciÃ³n para cambiar la autenticaciÃ³n.",
      switchFailed: "No se pudo cambiar la autenticaciÃ³n de esta sesiÃ³n.",
            errors: {
                groupGenerationConflict: 'El Pool de cuentas cambiÃ³ antes de que se completara el cambio. Actualiza la lista de cuentas e intÃ©ntalo de nuevo.',
                providerStateSharingUnavailable: 'No se pudieron comprobar los ajustes de uso compartido del estado del proveedor en esta mÃ¡quina. Actualiza la conexiÃ³n del daemon e intÃ©ntalo de nuevo.',
                profileDisconnected: 'La cuenta conectada seleccionada debe volver a autenticarse antes de poder usarse.',
                profileMissing: 'La cuenta conectada seleccionada ya no estÃ¡ disponible. Actualiza la lista de cuentas y elige otra.',
                groupMissing: 'El Pool de cuentas seleccionado ya no estÃ¡ disponible. Actualiza la lista de cuentas y elige otro Pool.',
                metadataUpdateFailed: 'La sesiÃ³n no pudo guardar la nueva selecciÃ³n de autenticaciÃ³n. IntÃ©ntalo de nuevo cuando termine de sincronizarse.',
                restartDisallowedByExecutionPolicy: 'Este cambio de autenticaciÃ³n requiere un reinicio que no estÃ¡ permitido mientras la sesiÃ³n estÃ¡ en ejecuciÃ³n. DetÃ©n la sesiÃ³n antes de cambiar su autenticaciÃ³n.',
                restartFailed: 'La sesiÃ³n no pudo reiniciarse con la nueva selecciÃ³n de autenticaciÃ³n. DetÃ©n la sesiÃ³n e intÃ©ntalo de nuevo.',
                hotApplyFailed: 'La sesiÃ³n en ejecuciÃ³n rechazÃ³ la nueva selecciÃ³n de autenticaciÃ³n. Reinicia la sesiÃ³n e intÃ©ntalo de nuevo.',
                agentMismatch: 'Esta selecciÃ³n de autenticaciÃ³n no coincide con el backend de la sesiÃ³n.',
                sessionNotFound: 'Esta sesiÃ³n ya no estÃ¡ disponible en la mÃ¡quina seleccionada.',
                unsupportedService: 'Este backend no admite el servicio conectado seleccionado.',
                accountSettingsRefreshFailed: 'El daemon no pudo actualizar los ajustes de la cuenta antes de cambiar la autenticaciÃ³n. Vuelve a conectarte e intÃ©ntalo de nuevo.',
            },
      confirmTitle: "Â¿Cambiar la autenticaciÃ³n de la sesiÃ³n?",
      confirmBody:
        "La sesiÃ³n se reiniciarÃ¡ o actualizarÃ¡ sus credenciales del servicio conectado antes del siguiente turno.",
      confirmAction: "Cambiar autenticaciÃ³n",
      status: {
        liveApplied: "AutenticaciÃ³n cambiada en la sesiÃ³n en ejecuciÃ³n",
        credentialsRefreshed: "AutenticaciÃ³n actualizada",
        restarting: "Reiniciando sesiÃ³n",
        appliesOnNextResume: "Se aplica al reanudar la prÃ³xima vez",
        partialApplication: "AutenticaciÃ³n cambiada parcialmente",
        partialApplicationForService: ({ service }: { service: string }) => `AutenticaciÃ³n de ${service} no cambiada por completo`,
      },
      partialApply: {
        title: 'AutenticaciÃ³n cambiada parcialmente',
        body: 'La cuenta nueva se guardÃ³, pero aplicarla a esta sesiÃ³n en ejecuciÃ³n no se completÃ³ del todo. Reintenta o revierte para mantener esta sesiÃ³n en la cuenta anterior.',
        retry: 'Reintentar aplicar a esta sesiÃ³n',
        revert: 'Revertir a la cuenta anterior',
      },
    },
    diagnostics: {
      title: {
        provider_session_state_unavailable_for_resume: "Cambio no disponible",
        connected_service_materialization_identity_missing: "Falta la identidad del servicio conectado",
        resume_reachability_inputs_missing: "No se puede verificar la reanudaciÃ³n de la sesiÃ³n",
        metadata_update_failed: "La selecciÃ³n de autenticaciÃ³n no se guardÃ³",
        no_eligible_group_member: "No hay cuenta de respaldo disponible",
        recovery_retry_scheduled: "La recuperaciÃ³n del proveedor estÃ¡ programada",
        recovery_dead_lettered: "La recuperaciÃ³n del proveedor requiere atenciÃ³n",
        runtime_auth_recovery_superseded: "La recuperaciÃ³n del proveedor fue reemplazada",
        runtime_auth_generation_stale: "La recuperaciÃ³n del proveedor estÃ¡ obsoleta",
        hot_apply_unavailable: "El cambio de cuenta en caliente no estÃ¡ disponible",
        app_server_unavailable: "El servidor de la app del proveedor no estÃ¡ disponible",
        provider_account_adoption_mismatch: "El proveedor no cambiÃ³ de cuenta",
        provider_account_identity_unverified: "La identidad de la cuenta del proveedor no estÃ¡ verificada",
        post_switch_verification_failed: "No se pudo verificar la cuenta del proveedor",
        quota_snapshot_stale: "Los datos de cuota estÃ¡n obsoletos",
        quota_fetch_disabled: "Las comprobaciones de cuota estÃ¡n desactivadas",
        quota_fetch_backoff: "Las comprobaciones de cuota estÃ¡n en espera",
        auth_surface_weakly_verified: "Reescritura de autenticaciÃ³n verificada",
        connected_service_restart_requested: "Se solicitÃ³ reiniciar la sesiÃ³n",
        connected_service_credential_reconnect_required: "La cuenta conectada necesita reconexiÃ³n",
        claude_subscription_missing_claude_code_scope: "El acceso a Claude Code necesita reconexiÃ³n",
        claude_subscription_native_auth_materialization_failed: "No se pudieron preparar las credenciales de Claude Code",
        claude_subscription_setup_token_not_supported_for_unified: "El token de configuraciÃ³n de Claude no puede iniciar el modo Unified",
      },
      status: {
        providerSessionStateUnavailableForResume: "No se pudo trasladar el estado de la sesiÃ³n",
        providerAccountAdoptionMismatch: "El proveedor permaneciÃ³ en otra cuenta",
        postSwitchVerificationFailed: "No se pudo verificar la cuenta del proveedor",
        recoveryRetryScheduled: "Reintento de recuperaciÃ³n del proveedor programado",
        metadataUpdateFailed: "No se pudo guardar la selecciÃ³n de autenticaciÃ³n",
        noEligibleGroupMember: "No hay una cuenta alternativa elegible",
        provider_session_state_unavailable_for_resume: "No se pudo transferir el estado de la sesiÃ³n",
        connected_service_materialization_identity_missing: "Falta la identidad del servicio conectado",
        resume_reachability_inputs_missing: "No se puede verificar la reanudaciÃ³n de la sesiÃ³n",
        metadata_update_failed: "No se pudo guardar la selecciÃ³n de autenticaciÃ³n de la sesiÃ³n",
        no_eligible_group_member: "Ninguna cuenta de respaldo es apta",
        recovery_retry_scheduled: "Reintento de recuperaciÃ³n del proveedor programado",
        recovery_dead_lettered: "La recuperaciÃ³n del proveedor alcanzÃ³ su lÃ­mite de reintentos",
        runtime_auth_recovery_superseded: "La recuperaciÃ³n del proveedor fue reemplazada",
        runtime_auth_generation_stale: "La generaciÃ³n de recuperaciÃ³n del proveedor estÃ¡ obsoleta",
        hot_apply_unavailable: "Cambio de cuenta en caliente no disponible",
        app_server_unavailable: "Servidor de la app del proveedor no disponible",
        provider_account_adoption_mismatch: "El proveedor permaneciÃ³ en otra cuenta",
        provider_account_identity_unverified: "Identidad de la cuenta del proveedor no verificada",
        post_switch_verification_failed: "No se pudo verificar la cuenta del proveedor",
        quota_snapshot_stale: "Los datos de cuota estÃ¡n obsoletos",
        quota_fetch_disabled: "Comprobaciones de cuota desactivadas",
        quota_fetch_backoff: "Comprobaciones de cuota temporalmente en espera",
        auth_surface_weakly_verified: "Reescritura de autenticaciÃ³n verificada dÃ©bilmente",
        connected_service_restart_requested: "Se solicitÃ³ reiniciar la sesiÃ³n",
        connected_service_credential_reconnect_required: "La cuenta conectada necesita reconexiÃ³n",
        claude_subscription_missing_claude_code_scope: "Vuelve a conectar la suscripciÃ³n de Claude para Claude Code",
        claude_subscription_native_auth_materialization_failed: "No se pudo preparar la autenticaciÃ³n nativa de Claude Code",
        claude_subscription_setup_token_not_supported_for_unified: "Vuelve a conectar Claude con OAuth para el modo Unified",
      },
      body: {
        default: "Revisa las cuentas conectadas e intÃ©ntalo de nuevo.",
        provider_session_state_unavailable_for_resume: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `Review connected accounts, then start fresh under the selected account or continue with the current account. ${agentId} reported: ${reason}.`,
        connected_service_materialization_identity_missing: "A esta sesiÃ³n le falta la identidad del servicio conectado necesaria para reutilizar el estado materializado del proveedor. Inicia una sesiÃ³n nueva con la cuenta seleccionada o continÃºa con la cuenta actual.",
        resume_reachability_inputs_missing: ({ reason, agentId }: { reason: string; agentId: string }) =>
            `The daemon could not verify ${agentId} resume state because required resume inputs were missing. Reported reason: ${reason}. Start fresh under the selected account or continue with the current account.`,
        metadata_update_failed: "La sesiÃ³n no pudo guardar la nueva selecciÃ³n de autenticaciÃ³n. Vuelve a intentarlo cuando la sesiÃ³n termine de sincronizar.",
        no_eligible_group_member: "Ninguna cuenta de este Pool es apta actualmente para respaldo. Revisa las cuentas conectadas y reconecta un perfil si es necesario.",
        recovery_retry_scheduled: "Happier programÃ³ un reintento de recuperaciÃ³n del proveedor. Puedes reintentar ahora o revisar las cuentas conectadas.",
        recovery_dead_lettered: "Happier agotÃ³ los reintentos automÃ¡ticos de recuperaciÃ³n del proveedor. Revisa las cuentas conectadas o reconecta el perfil seleccionado.",
        runtime_auth_recovery_superseded: "Este intento de recuperaciÃ³n del proveedor fue reemplazado por un estado mÃ¡s reciente del servicio conectado. Happier no seguirÃ¡ reintentando la cuenta obsoleta.",
        runtime_auth_generation_stale: "Este intento de recuperaciÃ³n del proveedor pertenece a una generaciÃ³n anterior del servicio conectado. Espera el Ãºltimo cambio o revisa las cuentas conectadas.",
        hot_apply_unavailable: "Este proveedor no puede cambiar la autenticaciÃ³n de forma segura en la sesiÃ³n en curso. Happier esperarÃ¡ un reinicio seguro o la siguiente ruta de recuperaciÃ³n elegible.",
        app_server_unavailable: "El servidor de la app del proveedor no estaba disponible para verificar o aplicar el cambio de autenticaciÃ³n. Vuelve a intentarlo cuando la sesiÃ³n estÃ© lista.",
        provider_account_adoption_mismatch: "El proveedor permaneciÃ³ en otra cuenta despuÃ©s del cambio. Revisa las cuentas conectadas o reintenta el cambio.",
        provider_account_identity_unverified: "Happier no pudo comprobar la identidad de la cuenta activa del proveedor. EvitarÃ¡ distribuir al mismo tipo de cuenta hasta que haya una prueba mÃ¡s sÃ³lida.",
        post_switch_verification_failed: "Happier no pudo verificar que el proveedor adoptara la cuenta seleccionada. Revisa las cuentas conectadas o reintenta el cambio.",
        quota_snapshot_stale: "La Ãºltima instantÃ¡nea de cuota es demasiado antigua para impulsar un cambio proactivo. Happier seguirÃ¡ usando recuperaciÃ³n reactiva hasta que haya una cuota actualizada.",
        quota_fetch_disabled: "Las comprobaciones de cuota estÃ¡n desactivadas actualmente para este proveedor. Happier seguirÃ¡ usando recuperaciÃ³n reactiva.",
        quota_fetch_backoff: "Las comprobaciones de cuota estÃ¡n temporalmente en espera tras una respuesta del proveedor o de la red. Happier volverÃ¡ a actualizar la cuota mÃ¡s tarde.",
        auth_surface_weakly_verified: "Happier verificÃ³ que los archivos de autenticaciÃ³n seleccionados se reescribieron, pero este proveedor no expone la identidad exacta de la cuenta activa.",
        connected_service_restart_requested: "Happier solicitÃ³ un reinicio seguro de la sesiÃ³n para aplicar la cuenta conectada seleccionada.",
        connected_service_credential_reconnect_required: "La cuenta conectada seleccionada debe volver a conectarse antes de poder reanudar esta sesiÃ³n. Vuelve a conectar el perfil y vuelve a intentarlo.",
        claude_subscription_missing_claude_code_scope: "Este perfil de Claude se conectÃ³ antes de que se concedieran los permisos de Claude Code. Vuelve a conectarlo y reintenta la sesiÃ³n o el cambio de Pool.",
        claude_subscription_native_auth_materialization_failed: "Happier no pudo crear el archivo de credenciales nativas de Claude Code para este perfil. Vuelve a conectar el perfil o elige otro miembro del Pool.",
        claude_subscription_setup_token_not_supported_for_unified: "El modo Claude Unified debe iniciar la CLI de Claude con credenciales OAuth nativas. Vuelve a conectar este perfil con OAuth en lugar de un token de configuraciÃ³n.",
      },
      actions: {
        viewLatestFork: "Ver Ãºltima bifurcaciÃ³n",
        viewNativeFork: "Ver bifurcaciÃ³n nativa",
      },
    },
    reconnect: {
      identityMismatchTitle: "Â¿Reemplazar cuenta conectada?",
      identityMismatchBody: "Las credenciales nuevas pertenecen a una cuenta de proveedor diferente. Confirma para mantener el mismo id de perfil y reemplazar la cuenta vinculada.",
      identityMismatchConfirm: "Reemplazar cuenta",
      targetMismatch: "Esta reconexiÃ³n devolviÃ³ credenciales para otro perfil conectado. Inicia la reconexiÃ³n de nuevo desde el perfil de destino.",
    },
    defaultAuth: {
      title: "ConfiguraciÃ³n predeterminada del backend",
      footer:
        "Elige quÃ© cuenta conectada debe usar cada backend cuando empieza una sesiÃ³n nueva.",
      agentDetailTitle: "AutenticaciÃ³n predeterminada",
      agentDetailFooter:
        "Esto escribe el mismo valor predeterminado que se usa desde la configuraciÃ³n de servicios conectados.",
      rowDetail: "Predeterminado",
      warning: {
        connected_profile_unavailable:
          "La cuenta conectada predeterminada no estÃ¡ disponible; se usa la autenticaciÃ³n nativa.",
        connected_group_unavailable:
          "El Pool conectado predeterminado no estÃ¡ disponible; se usa la autenticaciÃ³n nativa.",
        connected_group_disabled:
          "Los Pools conectados estÃ¡n desactivados aquÃ­; se usa la autenticaciÃ³n nativa.",
        connected_service_unsupported:
          "Este backend no admite ese servicio conectado; se usa la autenticaciÃ³n nativa.",
      },
      poolSuggestion: {
        body: ({ pool }: { pool: string }) => `Usa el grupo ${pool} para que las sesiones roten y eviten los lÃ­mites de uso.`,
        accept: "Usar grupo",
        dismiss: "Descartar",
      },
    },
    list: {
      empty: "No hay servicios conectados todavÃ­a.",
      connectedCount: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "conectado", plural: "conectados" })}`,
      needsReauth: "requiere reautenticaciÃ³n",
      notConnected: "no conectado",
      addServiceTitle: "Conectar un servicio",
      addServiceMessage: "Elige un servicio para conectar una cuenta.",
    },
    providerStateSharing: {
      title: "Uso compartido del estado del proveedor",
      footer: "La autenticaciÃ³n de servicios conectados siempre permanece aislada. El estado de sesiÃ³n se comparte entre tus cuentas conectadas de forma predeterminada para que los proveedores compatibles reanuden las mismas sesiones; desactÃ­valo para mantener las sesiones separadas.",
      configTitle: "Compartir configuraciÃ³n del proveedor",
      agentConfigTitle: ({ agent }: { agent: string }) => `Compartir configuraciÃ³n de ${agent}`,
      configLinkedTitle: "Vincular configuraciÃ³n activa",
      configLinkedSubtitle: "Usa enlaces cuando sea compatible para que las sesiones conectadas lean la configuraciÃ³n actual del proveedor.",
      configCopiedTitle: "Copiar instantÃ¡nea de configuraciÃ³n",
      configCopiedSubtitle: "Copia la configuraciÃ³n del proveedor cada vez que se materializa la autenticaciÃ³n.",
      configIsolatedTitle: "Mantener configuraciÃ³n aislada",
      configIsolatedSubtitle: "No compartas la configuraciÃ³n nativa del proveedor con los homes de servicios conectados.",
      stateTitle: "Compartir sesiones y estado del proveedor",
      agentStateTitle: ({ agent }: { agent: string }) => `Compartir sesiones y estado de ${agent}`,
      stateEnabledSubtitle: "Permite que los proveedores compatibles reanuden las mismas sesiones entre autenticaciÃ³n nativa y conectada.",
      stateDisabledSubtitle: "MantÃ©n separadas las sesiones y el estado local del proveedor salvo que un flujo especÃ­fico active el uso compartido.",
      sharedStatePrivacyTitle: "Compartir estado del proveedor",
      sharedStatePrivacyBody: ({ agent }: { agent: string }) =>
        `${agent} puede leer archivos locales de sesiÃ³n del proveedor desde homes de servicios conectados. ActÃ­valo solo para cuentas que aceptes vincular.`,
      sharedStateActiveNoteTitle: "Las sesiones se comparten entre las cuentas conectadas",
      sharedStateActiveNoteBody: "Los proveedores compatibles pueden leer tus archivos locales de sesiÃ³n del proveedor en todas las cuentas que conectes. Desactiva \"Compartir sesiones y estado del proveedor\" para mantener separadas las sesiones de cada cuenta.",
      unavailable: {
        notImplemented: "El uso compartido aÃºn no estÃ¡ disponible para este proveedor.",
        dynamicDiagnosticsRequired: "El uso compartido necesita una comprobaciÃ³n de disponibilidad en tiempo de ejecuciÃ³n antes de activarse.",
      },
    },
    quota: {
      refreshing: "Actualizando usoâ¦",
      loading: "Cargandoâ¦",
      error: ({ message }: { message: string }) => `Error: ${message}`,
      lastUpdated: ({ time }: { time: string }) =>
        `Ãltima actualizaciÃ³n: ${time}`,
      lastUpdatedStale: ({ time }: { time: string }) =>
        `Ãltima actualizaciÃ³n: ${time} â¢ desactualizado`,
      noData: "AÃºn no hay datos de cuota",
      planLabel: ({ plan }: { plan: string }) => `Plan: ${plan}`,
      recoveryCreditTitle: ({ count }: { count: number }) => count === 1 ? "1 reset available" : `${count} resets available`,
      recoveryCreditSubtitle: "Aplica un restablecimiento de uso para recuperar cuota ahora.",
      recoveryCreditExpires: ({ time }: { time: string }) => `Expires: ${time}`,
      recoveryCreditApplying: "Aplicando restablecimientoâ¦",
      recoveryCreditMachineUnavailable: "No hay ninguna mÃ¡quina activa disponible para aplicar este restablecimiento.",
      recoveryCreditNothingToReset: "Actualmente no hay ninguna ventana de uso agotada que necesite restablecerse.",
      recoveryCreditBadge: ({ count }: { count: number }) => count === 1 ? "1 reset" : `${count} resets`,
      remaining: ({ percent }: { percent: string }) => `${percent} restante`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `${percent} restante Â· se restablece en ${reset}`,
      usageCount: ({ used, limit }: { used: number; limit: number }) =>
        `${used}/${limit} usado`,
      duration: {
        seconds: ({ seconds }: { seconds: number }) => `${seconds} s`,
        now: "ahora",
        outdated: "desactualizado",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}d ${hours}h`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}h ${minutes}m`,
        hours: ({ hours }: { hours: number }) => `${hours}h`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}m`,
      },
    },
    account: {
      refreshA11y: "Actualizar uso y lÃ­mites",
      usageCaption: "Uso",
      resetsCaption: "Reinicios de cuota",
      credits: {
        title: "CrÃ©ditos",
        balance: ({ balance }: { balance: string }) => `${balance} crÃ©ditos`,
        spent: "No quedan",
        includedUsed: "LÃ­mites incluidos agotados Â· crÃ©ditos disponibles",
      },
      usedDetail: ({ used, limit }: { used: string; limit: string }) => `${used}/${limit} usado`,
      capacity: ({ percent }: { percent: number }) => `${percent}% de capacidad`,
      memberEnabledLabel: "Habilitado en el Pool",
      poolsLabel: "Pools",
      planEmailSubtitle: ({ plan, email }: { plan: string; email: string }) => `${plan} Â· ${email}`,
      poolsCount: ({ count }: { count: number }) => count === 1 ? "1 pool" : `${count} pools`,
      defaultStarA11y: "Cuenta predeterminada",
      setActiveA11y: "Establecer como cuenta activa",
      activeMemberA11y: "Cuenta activa",
      resets: {
        use: "Usar",
        available: "Reinicio disponible",
        remainingCount: ({ count }: { count: number }) => `Reinicios guardados: ${count}`,
        appliesTo: ({ limits }: { limits: string }) => `Se aplica a: ${limits}`,
        fiveHourLimit: "LÃ­mite de 5 horas",
        weeklyLimit: "LÃ­mite semanal",
        unavailableReasons: {
          paused: "En pausa",
          cooldown: "Esperando el periodo de espera",
          ineligible: "No elegible",
          not_selected: "No seleccionado",
          provider_unavailable: "Proveedor no disponible",
          not_started: "AÃºn no ha comenzado",
          expired: "Caducado",
          consumed: "Ya usado",
          unknown: "No disponible ahora",
        },
        rowLabel: ({ date, countdown }: { date: string; countdown: string }) => `Caduca ${date} Â· ${countdown}`,
        now: "ahora",
        inDays: ({ days }: { days: number }) => `en ${days}d`,
        confirmTitle: "Â¿Usar este reinicio?",
        confirmMessage: "Esto aplica un reinicio de uso para recuperar cuota ahora. No se puede deshacer.",
        confirmCta: "Usar reinicio",
      },
    },
    requestErrors: {
      unreachable: "No se puede conectar con el servidor de Happier. Revisa tu red o tu conexiÃ³n VPN e intÃ©ntalo de nuevo.",
      timeout: "El servidor de Happier no respondiÃ³ a tiempo.",
      serverHttp: ({ status }: { status: string }) => `El servidor de Happier devolviÃ³ un error (${status}). IntÃ©ntalo de nuevo en un momento.`,
    },
    oauthPaste: {
      invalidConfig: "ConfiguraciÃ³n de servicio conectado no vÃ¡lida.",
      connectWebGroupTitle: "Conectar (web)",
      connectWebDescription:
        "Abre la URL de autorizaciÃ³n, completa OAuth en tu navegador y luego copia/pega la URL final redirigida de vuelta en Happier.",
      openAuthorizationUrl: "Abrir URL de autorizaciÃ³n",
      opensInNewTab: "Se abre en una nueva pestaÃ±a",
      preparing: "Preparandoâ¦",
      pasteRedirectUrl: "Pegar URL de redirecciÃ³n",
      pasteRedirectUrlPlaceholder: "Pegar URL de redirecciÃ³n",
      pasteRedirectUrlPromptBody:
        "DespuÃ©s de completar OAuth, copia la URL final redirigida desde la barra de direcciones del navegador y pÃ©gala aquÃ­.",
      providerOverrides: {
        antigravity: {
          connectWebDescription: "Siguiente paso: inicia sesiÃ³n con Google. Antigravity muestra un cÃ³digo de autorizaciÃ³n para copiar.",
          pasteRedirectUrlPromptBody: "1) Inicia sesiÃ³n con Google. 2) Copia el cÃ³digo de autorizaciÃ³n que aparece en antigravity.google. 3) PÃ©galo abajo y mantÃ©n abierto este inicio de sesiÃ³n.",
          pasteRedirectUrlPlaceholder: "Pega el cÃ³digo de autorizaciÃ³n de Antigravity",
          pasteRedirectUrlTitle: "Pegar cÃ³digo de autorizaciÃ³n",
        },
        claudeSubscription: {
          connectWebDescription:
            "Siguiente paso: inicia sesiÃ³n en la pÃ¡gina que se abre. Claude puede mostrar un cÃ³digo en lugar de redirigir automÃ¡ticamente.",
          pasteRedirectUrlPromptBody:
            "1) Inicia sesiÃ³n en la pÃ¡gina que se abre. 2) Copia la URL final o el valor completo \"code#state\" que muestra Claude. 3) PÃ©galo en el campo de abajo.",
          pasteRedirectUrlPlaceholder: "Pegar URL de redirecciÃ³n o code#state",
          errors: {
            missingState:
              "Falta el estado OAuth. Si Claude muestra un cÃ³digo, copia el valor completo \"code#state\", no solo el cÃ³digo.",
          },
        },
      },
      tryDeviceInstead: "Probar autenticaciÃ³n por dispositivo",
      tryEmbeddedInstead: "Probar navegador integrado",
      working: "Trabajandoâ¦",
      alerts: {
        connectedTitle: "Conectado",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId} (${profileId}) estÃ¡ conectado.`,
        failedToOpenUrl: "No se pudo abrir la URL",
        failedToConnect: "No se pudo conectar",
      },
      errors: {
        missingState: "Falta el estado OAuth en la URL de redirecciÃ³n.",
        stateMismatch: "Esta respuesta de autorizaciÃ³n no coincide con el intento actual. Inicia una autorizaciÃ³n nueva.",
        rejected: ({ reason }: { reason: string }) => `El proveedor rechazÃ³ la autorizaciÃ³n: ${reason}`,
        rejectedGeneric: "El proveedor rechazÃ³ la autorizaciÃ³n.",
        exchangeOutcomeUnknown: "No se pudo confirmar si se completÃ³ el inicio de sesiÃ³n. Revisa tus cuentas conectadas y, si hace falta, vuelve a iniciar sesiÃ³n con un cÃ³digo nuevo.",
        responseKept: "La solicitud no se enviÃ³. Comprueba tu conexiÃ³n y pulsa Continuar para usar la respuesta que ya pegaste.",
      },
    },
    oauthEmbedded: {
      title: "Conectar (navegador en la app)",
      description:
        "Inicia sesiÃ³n en un navegador integrado. Si falla, usa el mÃ©todo de pegar la redirecciÃ³n.",
      startButton: "Iniciar sesiÃ³n",
    },
    deviceAuth: {
      invalidConfig: "ConfiguraciÃ³n del servicio conectado no vÃ¡lida.",
      title: "Conectar (dispositivo)",
      description:
        "Abre la pÃ¡gina de verificaciÃ³n, introduce el cÃ³digo y mantÃ©n esta pantalla abierta hasta que se complete la conexiÃ³n.",
      openVerificationUrl: "Abrir pÃ¡gina de verificaciÃ³n",
      userCode: "CÃ³digo de usuario",
      securityHint:
        "Consejo: toca Copiar para copiar el cÃ³digo. IntrodÃºcelo solo en auth.openai.com. No lo compartas con nadie.",
      deviceAuthDisabledHint:
        "Si la pÃ¡gina de verificaciÃ³n indica que la autorizaciÃ³n por cÃ³digo de dispositivo estÃ¡ desactivada, activa âHabilita la autorizaciÃ³n por cÃ³digo de dispositivo para Codexâ en la configuraciÃ³n de ChatGPT e intÃ©ntalo de nuevo.",
      preparing: "Preparandoâ¦",
      waiting: "Esperando aprobaciÃ³nâ¦",
      polling: "Comprobando aprobaciÃ³nâ¦",
      usePasteInstead: "Usar URL de redirecciÃ³n pegada",
      useBrowserInstead: "Usar navegador integrado",
      alerts: {
        connectedTitle: "Conectado",
        connectedBody: ({ serviceId, profileId }: { serviceId: string; profileId: string }) =>
          `${serviceId} (${profileId}) estÃ¡ conectado.`,
        failedToConnect: "No se pudo conectar",
        failedToStart: "No se pudo iniciar la autenticaciÃ³n del dispositivo",
      },
    },
    detail: {
      unknownService: "Servicio conectado desconocido.",
      actionsGroupTitle: "Acciones",
      actions: {
        setDefault: "Establecer como predeterminado",
        unsetDefault: "Quitar predeterminado",
        editLabel: "Editar etiqueta",
        reconnect: "Reconectar",
        replaceToken: "Reemplazar token",
        openAccount: "Abrir cuenta",
      },
      segments: {
        accounts: "Cuentas",
        pools: "Pools",
      },
      setDefaultProfileTitle: "Establecer perfil predeterminado",
      setDefaultProfileSubtitleDefault: ({ profileId }: { profileId: string }) =>
        `Predeterminado: ${profileId}`,
      setDefaultProfileSubtitleChoose:
        "Elige quÃ© perfil se selecciona de forma predeterminada",
      setProfileLabelTitle: "Establecer etiqueta del perfil",
      setProfileLabelSubtitle:
        "Etiqueta opcional mostrada en los selectores de autenticaciÃ³n",
      addOauthProfileTitle: "AÃ±adir perfil OAuth",
      addOauthProfileSubtitle: "Conectar un perfil de cuenta nuevo",
      addOauthProfileDeviceTitle: "AÃ±adir con autenticaciÃ³n del dispositivo",
      addOauthProfileDeviceSubtitle: "Recomendado para web/entornos remotos",
      addOauthProfilePasteTitle: "AÃ±adir pegando redirecciÃ³n",
      signInWithGoogle: 'Iniciar sesiÃ³n con Google',
      addOauthProfilePasteSubtitle: "Flujo manual de copiar/pegar URL de redirecciÃ³n",
      addOauthProfileBrowserTitle: "AÃ±adir con navegador en la app",
      addOauthProfileBrowserSubtitle: "Usa un navegador integrado cuando sea compatible",
      connectApiKeyTitle: "Conectar con clave API",
      connectApiKeySubtitle: "Pega una clave API de Anthropic",
      connectSetupTokenTitle: "Conectar con setup-token",
      connectSetupTokenSubtitle: "Pega un setup-token de Claude (de claude setup-token)",
      connectAccessTokenTitle: "Conectar con token de acceso",
      connectAccessTokenSubtitle: "Pega un token de acceso personal de GitHub",
      openGithubTokenTemplateTitle: "Crear token de GitHub",
      openGithubTokenTemplateSubtitle: "Abre GitHub con los permisos que Happier necesita ya rellenados",
      disconnectConfirmBody: ({ service, profileId }: { service: string; profileId: string }) =>
        `Â¿Desconectar ${service} (${profileId})?`,
      disconnectGroupCleanupConfirmBody: ({ service, profileId, groups }: { service: string; profileId: string; groups: string }) =>
        `Â¿Desconectar ${service} (${profileId}) y quitarlo de ${groups}?`,
      prompts: {
        profileIdTitle: "ID de perfil",
        profileIdBody: "Usa una etiqueta corta como work, personal o alt.",
        profileIdPlaceholder: "trabajo",
        apiKeyTitle: "Clave API",
        apiKeyBody: "Pega tu clave API de Anthropic.",
        apiKeyPlaceholder: "p. ej. sk-ant-â¦",
        setupTokenTitle: "Token de configuraciÃ³n",
        setupTokenBody: "Pega tu setup-token de Claude (de claude setup-token).",
        setupTokenPlaceholder: "p. ej. sk-ant-oat01-â¦",
        accessTokenTitle: "Token de acceso",
        accessTokenBody: "Pega tu token de acceso personal de GitHub. Usa un token de permisos detallados con Contenidos, Pull requests y AdministraciÃ³n en lectura y escritura para que los flujos de PR y publicaciÃ³n de repositorios puedan ejecutarse.",
        accessTokenPlaceholder: "github_pat_â¦",
        profileLabelTitle: "Etiqueta de perfil",
        profileLabelBody: "Opcional. Se muestra en los selectores de autenticaciÃ³n.",
        profileLabelPlaceholder: "Cuenta de trabajo",
      },
      alerts: {
        invalidProfileIdTitle: "ID de perfil no vÃ¡lido",
        invalidProfileIdBody: "Usa letras, nÃºmeros, guion o guion bajo (mÃ¡x. 64).",
        unknownProfileTitle: "Perfil desconocido",
        unknownProfileBody: ({ profileId, service }: { profileId: string; service: string }) =>
          `No existe un perfil llamado \"${profileId}\" para ${service}.`,
        failedToOpenTokenSetupUrl: "No se pudo abrir la configuraciÃ³n del token de GitHub.",
      },
      errors: {
        credentialReferencedByGroup: "Esta cuenta todavÃ­a se usa en un Pool de cuentas. QuÃ­tala del Pool y vuelve a intentarlo.",
        credentialNotFound: "Esta cuenta conectada ya se eliminÃ³.",
        serviceUnsupportedServer: 'Este relay no admite este servicio conectado. Actualiza el relay para conectarlo.',
        credentialRequestFailed: "La solicitud de la cuenta conectada fallÃ³. Actualiza los servicios conectados y vuelve a intentarlo.",
        groupRequestFailed: "La solicitud del Pool de cuentas fallÃ³. Actualiza los servicios conectados y vuelve a intentarlo.",
        generationConflict: "Este Pool de cuentas cambiÃ³ antes de que terminara la acciÃ³n. Actualiza los servicios conectados y vuelve a intentarlo.",
        groupNotFound: "Este Pool de cuentas ya no existe. Actualiza los servicios conectados y vuelve a intentarlo.",
        memberNotFound: "Esta cuenta ya no es miembro del Pool. Actualiza los servicios conectados y vuelve a intentarlo.",
        profileNotFound: "Esta cuenta conectada ya no existe. Actualiza los servicios conectados y vuelve a intentarlo.",
        fallbackDisabled: "Este servidor desactivÃ³ el cambio manual de Pool.",
        requestFailed: "La solicitud del servicio conectado fallÃ³. Actualiza los servicios conectados y vuelve a intentarlo.",
        runtimeCooldown: ({ reset }: { reset: string }) =>
          `Esta cuenta estÃ¡ en espera hasta ${reset}.`,
        runtimeCooldownWithoutReset: "Esta cuenta estÃ¡ temporalmente en espera.",
        runtimeCooldownOverrideTitle: "Â¿Cambiar a una cuenta en espera?",
        runtimeCooldownOverrideBody: ({ reset }: { reset: string }) =>
          `Esta cuenta estÃ¡ en espera hasta ${reset}. Â¿Cambiar a ella de todos modos?`,
        runtimeCooldownOverrideBodyWithoutReset: "Esta cuenta estÃ¡ temporalmente en espera. Â¿Cambiar a ella de todos modos?",
        runtimeCooldownOverrideConfirm: "Cambiar de todos modos",
        disconnectGroupCleanupRetryTitle: "Â¿Quitar de los Pools?",
        disconnectGroupCleanupRetryBody: ({ service, profileId }: { service: string; profileId: string }) =>
          `${service} (${profileId}) todavÃ­a se usa en un Pool de cuentas. Â¿Quitarla de los Pools y desconectarla?`,
        disconnectGroupCleanupRetryConfirm: "Quitar y desconectar",
      },
      profiles: {
        empty: "AÃºn no hay perfiles.",
        connected: "Conectado",
        defaultBadge: "Predeterminado",
        needsReauth: "Requiere reautenticaciÃ³n",
        refreshing: "Actualizando",
        refreshFailedRetryable: "La actualizaciÃ³n fallÃ³; se reintentarÃ¡",
      },
      groups: {
        title: "Pools",
        empty: "AÃºn no hay pools.",
        activeMember: ({ member }: { member: string }) => `Activo ${member}`,
        memberIdentity: ({ label, id }: { label: string; id: string }) => `${label} (${id})`,
        enabledMembers: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} habilitados`,
        autoFallbackEnabled: "Respaldo automÃ¡tico activado",
        autoFallbackDisabled: "Respaldo automÃ¡tico desactivado",
        strategyPriority: "Orden de prioridad",
        strategyLeastLimited: "Menos limitado primero",
        strategyExpiryFirst: "Primero la cuota que caduca antes",
        strategyPerSessionSoftmax: "Por sesiÃ³n (aleatorio ponderado)",
        strategyPerSessionUniform: "Por sesión (aleatorio)",
        strategyManual: "Cambio manual",
        priority: ({ priority }: { priority: string }) => `Prioridad ${priority}`,
        statusReady: "Listo",
        statusExhausted: "Agotado",
        statusNeedsMembers: "Necesita miembros habilitados",
        cooldown: ({ time }: { time: string }) => `En espera hasta ${time}`,
        memberActive: "Miembro activo",
        memberEnabled: "Habilitado",
        memberDisabled: "Deshabilitado",
        memberPriority: ({ priority }: { priority: number }) => `Prioridad ${priority}`,
        memberExhaustedUntil: ({ time }: { time: string }) => `Agotado hasta ${time}`,
        memberQuotaExhaustedUntil: ({ time }: { time: string }) => `Uso limitado hasta ${time}`,
        memberRateLimitedUntil: ({ time }: { time: string }) => `LÃ­mite de frecuencia hasta ${time}`,
        memberCapacityLimitedUntil: ({ time }: { time: string }) => `Capacidad limitada hasta ${time}`,
        memberAuthInvalidUntil: ({ time }: { time: string }) => `AutenticaciÃ³n no vÃ¡lida hasta ${time}`,
        memberPlanUnavailableUntil: ({ time }: { time: string }) => `Plan no disponible hasta ${time}`,
        memberValidationBlockedUntil: ({ time }: { time: string }) => `ValidaciÃ³n bloqueada hasta ${time}`,
        memberLastFailure: ({ reason }: { reason: string }) => `Ãltimo problema: ${reason}`,
        memberAutoDisabledModelNotEntitled: "Desactivada automÃ¡ticamente: modelo seleccionado no disponible",
        warningNoEnabledMembers: "No hay miembros habilitados disponibles para el respaldo.",
        warningNoFallbackMember: "Agrega o habilita otro miembro antes de que el respaldo automÃ¡tico pueda cambiar de cuenta.",
      },
      groupActions: {
        title: "Acciones del Pool",
        createTitle: "Crear Pool",
        createSubtitle: "Agrega un Pool de respaldo para este servicio conectado.",
        groupIdTitle: "ID del Pool",
        groupIdBody: "Elige un ID corto para este Pool de servicio conectado.",
        groupIdPlaceholder: "pool-equipo",
        invalidGroupIdTitle: "ID de Pool no vÃ¡lido",
        invalidGroupIdBody: "Usa letras, nÃºmeros, punto, guion o guion bajo (mÃ¡x. 64).",
        displayNameTitle: "Nombre visible del Pool",
        displayNameBody: "Opcional. Se muestra en selectores de autenticaciÃ³n y ajustes.",
        displayNamePlaceholder: "Pool del equipo",
        editTitle: "Editar nombre visible",
        deleteTitle: "Eliminar Pool",
        deleteConfirmTitle: "Eliminar Pool",
        deleteConfirmBody: ({ group }: { group: string }) => `Â¿Eliminar "${group}"? Las sesiones que usen este Pool necesitarÃ¡n otra selecciÃ³n de cuenta.`,
        enableFallback: "Habilitar respaldo automÃ¡tico",
        disableFallback: "Deshabilitar respaldo automÃ¡tico",
        accountFallbackDisabled: "Este servidor deshabilitÃ³ el respaldo automÃ¡tico.",
        runtimeFallbackUnsupported: "Este servicio no se puede usar como cuenta de respaldo en tiempo de ejecuciÃ³n.",
        useManualStrategy: "Usar cambio manual",
        usePriorityStrategy: "Usar orden de prioridad",
        addMember: "Agregar miembro",
        addMemberSubtitle: "Agrega un perfil conectado existente a este Pool.",
        noProfilesAvailable: "Todos los perfiles conectados ya son miembros.",
        memberProfileTitle: "Perfil del miembro",
        memberProfileBody: "Ingresa el ID del perfil que quieres agregar a este Pool.",
        makeActive: "Marcar como activo",
        activeMember: "Miembro activo",
        enableMember: "Habilitar miembro",
        disableMember: "Deshabilitar miembro",
        editPriority: "Editar prioridad",
        priorityTitle: "Prioridad del miembro",
        priorityBody: "Los nÃºmeros mÃ¡s bajos se prueban primero.",
        invalidPriorityTitle: "Prioridad no vÃ¡lida",
        invalidPriorityBody: "Ingresa un nÃºmero entero.",
        removeMember: "Quitar miembro",
        removeMemberConfirmTitle: "Quitar miembro",
        removeMemberConfirmBody: ({ profileId }: { profileId: string }) => `Â¿Quitar "${profileId}" de este Pool?`,
        removeMembersConfirmBody: ({ count, members }: { count: number; members: string }) => `Â¿Quitar ${count === 1 ? "este miembro" : `estos ${count} miembros`} de este Pool?\n\n${members}`,
        manageMembersTitle: 'Gestionar miembros',
        manageMembersSubtitle: ({ count, total }: { count: number; total: number }) => `${count} de ${total} cuentas`,
        searchMembersPlaceholder: "Buscar perfiles",
        membersTitle: "Miembros",
        membersSubtitle: "Marca los perfiles que quieres incluir en este Pool.",
      },
      groupDetail: {
        routeTitle: "Pool",
        nameTitle: "Nombre del Pool",
        namePromptBody: "Elige el nombre que se mostrarÃ¡ en ajustes y selectores de autenticaciÃ³n.",
        groupIdTitle: "ID del Pool",
        membersTitle: "Miembros",
        membersSubtitle: ({ enabled, total }: { enabled: number; total: number }) => `${enabled}/${total} habilitados`,
        optionsTitle: "Opciones",
        autoSwitchTitle: "Respaldo automÃ¡tico",
        claudeCodeAutoContinueAtUsageLimitTitle: "Permitir que Claude espere al alcanzar lÃ­mites",
        claudeCodeAutoContinueAtUsageLimitSubtitle: "En las sesiones nuevas, Claude espera y continÃºa automÃ¡ticamente cuando se restablece el lÃ­mite. DesactÃ­valo para que Happier gestione la recuperaciÃ³n.",
        autoQuotaResetTitle: "Usar restablecimientos de cuota automÃ¡ticamente",
        autoQuotaResetSubtitle: "Consume un restablecimiento disponible solo cuando ninguna cuenta del grupo estÃ¡ lista y se puede restablecer la cuota agotada. Desactivado de forma predeterminada.",
        autoDisablePlanInvalidTitle: "Desactivar cuentas que no pueden usar el modelo seleccionado",
        autoDisablePlanInvalidSubtitle: "Desactiva automÃ¡ticamente una cuenta del grupo cuando su plan no puede usar el modelo seleccionado. Puedes volver a activarla manualmente. Desactivado de forma predeterminada.",
        autoSwitchEnabledSubtitle: "Cambia a otro miembro cuando la cuenta activa necesita recuperaciÃ³n.",
        autoSwitchDisabledSubtitle: "Sigue usando el miembro activo hasta que lo cambies manualmente.",
        strategyTitle: "Estrategia de selecciÃ³n",
        strategyPriorityTitle: "Orden de prioridad",
        strategyPrioritySubtitle: "Prueba primero los nÃºmeros de prioridad mÃ¡s bajos.",
        strategyLeastLimitedTitle: "Menos limitado primero",
        strategyLeastLimitedSubtitle: "Prefiere el miembro con mÃ¡s cuota utilizable.",
        strategyExpiryFirstSubtitle: "Prioriza la cuota utilizable que se reinicia o caduca antes, manteniendo suficiente margen.",
        strategyPerSessionSoftmaxTitle: "Por sesiÃ³n (aleatorio ponderado)",
        strategyPerSessionSoftmaxSubtitle: "Cada sesiÃ³n nueva elige su propia cuenta al azar, favoreciendo las cuentas con mÃ¡s cuota restante.",
        strategyPerSessionUniformTitle: "Por sesión (aleatorio)",
        strategyPerSessionUniformSubtitle: "Cada sesión nueva elige su propia cuenta al azar, de forma uniforme entre las cuentas disponibles, sin importar la cuota.",
        softmaxTemperatureTitle: "Temperatura (Ï)",
        softmaxTemperatureSubtitle: ({ value }: { value: string }) => `Ï = ${value}. MÃ¡s alta reparte las sesiones de forma mÃ¡s uniforme; mÃ¡s baja favorece la cuenta con mÃ¡s cuota restante.`,
        softmaxTemperaturePromptBody: "Introduce una temperatura de 0,25 a 10. El valor predeterminado es 1,5; de 1 a 3 funciona bien.",
        softmaxOffsetTitle: "Desplazamiento (Î´)",
        softmaxOffsetSubtitle: ({ value }: { value: string }) => `Î´ = ${value} puntos porcentuales. Evita que una cuenta nueva se lleve todas las sesiones.`,
        softmaxOffsetPromptBody: "Introduce un desplazamiento en puntos porcentuales de 0,1 a 100. El valor predeterminado es 10; de 5 a 20 funciona bien.",
        invalidSoftmaxValueTitle: "Valor no vÃ¡lido",
        invalidSoftmaxTemperatureBody: "Introduce un nÃºmero de 0,25 a 10.",
        invalidSoftmaxOffsetBody: "Introduce un nÃºmero de 0,1 a 100.",
        softmaxFormulaTitle: "CÃ³mo se ponderan las cuentas",
        softmaxFormulaBody: "w = (sâ² / (100 â sâ² + Î´))^(1/Ï), donde sâ² = % restante / (1 + reservas).",
        strategyManualTitle: "Cambio manual",
        strategyManualSubtitle: "Usa solo el miembro activo hasta que se cambie manualmente.",
        softSwitchThresholdTitle: "Umbral de cambio suave",
        softSwitchThresholdSubtitle: ({ percent }: { percent: string }) => `Cambiar por debajo del ${percent}% restante cuando este Pool tenga otro miembro con cuota utilizable mÃ¡s reciente.`,
        softSwitchThresholdPromptTitle: "Umbral de cambio suave",
        softSwitchThresholdPromptBody: "Introduce el porcentaje restante en el que Happier deberÃ­a preferir un miembro mÃ¡s seguro de este Pool con varias cuentas. Usa 0 para desactivar el cambio preventivo.",
        invalidSoftSwitchThresholdTitle: "Umbral no vÃ¡lido",
        invalidSoftSwitchThresholdBody: "Introduce un nÃºmero de 0 a 100.",
        staleProbeTitle: "Comprobar cuota antigua despuÃ©s de",
        staleProbeSubtitle: ({ minutes }: { minutes: string }) => `Volver a comprobar cuando los datos de cuota tengan mÃ¡s de ${minutes} min.`,
        staleProbePromptTitle: "Comprobar cuota antigua despuÃ©s de",
        staleProbePromptBody: "Introduce cuÃ¡ntos minutos se pueden reutilizar los datos de cuota antes de que Happier vuelva a comprobar.",
        invalidStaleProbeTitle: "Intervalo de comprobaciÃ³n no vÃ¡lido",
        invalidStaleProbeBody: "Introduce al menos 1 minuto.",
        switchBudgetTitle: "LÃ­mites de cambio automÃ¡tico",
        switchBudgetSubtitle: ({ perTurn, perHour }: { perTurn: string; perHour: string }) => `Hasta ${perTurn} cambios automÃ¡ticos por turno y ${perHour} por hora de sesiÃ³n.`,
        recoveryModeTitle: "Modo de recuperaciÃ³n",
        recoveryModeOffSubtitle: "No recuperar este Pool automÃ¡ticamente.",
        recoveryModeWaitUntilResetSubtitle: "Espera a que se restablezca el lÃ­mite y luego reanuda.",
        recoveryModeSwitchThenResumeSubtitle: "Cambia a otro miembro y luego reanuda.",
        recoveryModeSwitchOrWaitSubtitle: "Cambia a otro miembro cuando sea posible; si no, espera el restablecimiento.",
        recoveryPromptTitle: "Mensajes de recuperaciÃ³n",
        recoveryPromptSubtitle: "Usa los mensajes estÃ¡ndar de recuperaciÃ³n y reanudaciÃ³n para este Pool.",
        missingTitle: "Pool no encontrado",
        missingBody: ({ service, groupId }: { service: string; groupId: string }) =>
          `No existe ningÃºn Pool llamado "${groupId}" para ${service}.`,
      },
    },
    pools: {
      title: "Pools",
      autoBadge: "AutomÃ¡tico",
      manualBadge: "A mano",
      capacity: ({ percent }: { percent: number }) => `${percent}% de capacidad`,
      avatarOverflowA11y: ({ count }: { count: number }) => `${count} miembros mÃ¡s`,
      memberWarningsA11y: ({ count }: { count: number }) => `${count} miembros necesitan atenciÃ³n`,
      create: {
        title: "Crear Pool",
        subtitle: "Agrega un Pool de respaldo para este servicio conectado.",
      },
      empty: {
        title: "AÃºn no hay pools",
        subtitle: "Crea un Pool para alternar entre cuentas automÃ¡ticamente.",
      },
      loadError: {
        title: "No se pudieron cargar los pools",
        subtitle: "No se pudieron cargar los pools de cuentas. Comprueba tu conexiÃ³n e intÃ©ntalo de nuevo.",
        staleTitle: "Mostrando los Ãºltimos pools conocidos",
        staleSubtitle: "No se pudo actualizar la lista de pools mÃ¡s reciente. IntÃ©ntalo de nuevo para actualizarla.",
        retry: "Intentar de nuevo",
      },
      detail: {
        summaryTitle: "Resumen",
        serverActiveStatusTitle: "Guardado en el servidor",
        serverActiveStatusSubtitle: "Esta es la cuenta activa duradera. Las mÃ¡quinas sin conexiÃ³n la aplicarÃ¡n cuando vuelvan a conectarse; esta pantalla no afirma que todas las mÃ¡quinas hayan convergido.",
        summary: ({ count, strategy }: { count: number; strategy: string }) => `${count} cuentas Â· ${strategy}`,
        membersTitle: "Miembros",
        moveUp: "Subir",
        moveDown: "Bajar",
        activeBadge: "Activo",
        noMembersTitle: "AÃºn no hay miembros",
        noMembersSubtitle: "Agrega una cuenta conectada a este Pool.",
        behaviorTitle: "Comportamiento",
        quotaLimitsTitle: "LÃ­mites de uso",
        quotaLimitsAll: "Todos los lÃ­mites informados",
        quotaLimitsAllDescription: "Usa todos los lÃ­mites informados por las cuentas habilitadas del grupo; los nuevos lÃ­mites se incluyen automÃ¡ticamente.",
        quotaLimitsRefreshing: ({ count }: { count: number }) => `Actualizando ${count} ${count === 1 ? 'cuenta habilitada' : 'cuentas habilitadas'}; la lista puede estar incompleta.`,
        quotaLimitsSelected: ({ count }: { count: number }) => `${count} ${count === 1 ? 'lÃ­mite seleccionado' : 'lÃ­mites seleccionados'}`,
        quotaLimitsUnavailable: "Los lÃ­mites aparecen despuÃ©s de actualizar las cuentas.",
        quotaLimitsSearch: "Buscar lÃ­mites de uso",
        quotaLimitNotReportedWithId: ({ id }: { id: string }) => `No informado actualmente por una cuenta habilitada Â· ID del proveedor: ${id}`,
        quotaLimitProviderTitle: "LÃ­mite del proveedor",
        quotaLimitDetails: ({ windowCount, windowSummary, accountCount, totalAccountCount }: { windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} ventanas Â· ` : ''}${accountCount} de ${totalAccountCount} cuentas habilitadas`,
        quotaLimitModelDetails: ({ model, windowCount, windowSummary, accountCount, totalAccountCount }: { model: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${model} Â· ${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} ventanas Â· ` : ''}${accountCount} de ${totalAccountCount} cuentas habilitadas`,
        quotaLimitProviderDetails: ({ id, windowCount, windowSummary, accountCount, totalAccountCount }: { id: string; windowCount: number; windowSummary: string | null; accountCount: number; totalAccountCount: number }) => `${windowSummary ? `${windowSummary} Â· ` : windowCount > 1 ? `${windowCount} ventanas Â· ` : ''}${accountCount} de ${totalAccountCount} cuentas habilitadas Â· ID: ${id}`,
        advancedTitle: "Avanzado",
        advancedSubtitle: "Ajusta cuÃ¡ndo y cÃ³mo este Pool cambia de cuenta.",
                manualApplyDivergenceTitle: "Cambiado en el servidor, no en las sesiones activas",
                manualApplyDivergenceSubtitle: ({ detail }: { detail: string }) => `La cuenta activa cambiÃ³ en el servidor, pero no se pudo aplicar a las sesiones activas (${detail}). ReintÃ©ntalo o revierte para mantener todo en la cuenta anterior.`,
                manualApplyRetry: "Reintentar aplicar a las sesiones activas",
                manualApplyRevert: "Volver a la cuenta anterior",
                machineTarget: {
                  title: "No se puede aplicar a una sesiÃ³n en ejecuciÃ³n",
                  noBoundSession: "Ninguna sesiÃ³n en ejecuciÃ³n estÃ¡ usando este pool ahora mismo, asÃ­ que el cambio no se puede aplicar en vivo. Inicia una sesiÃ³n en este pool e intÃ©ntalo de nuevo.",
                  offline: "La mÃ¡quina que ejecuta la sesiÃ³n de este pool estÃ¡ desconectada, asÃ­ que el cambio no puede llegar a ella. Vuelve a conectar la mÃ¡quina e intÃ©ntalo de nuevo.",
                },
      },
      behavior: {
        autoRestorePrimaryTitle: "Restaurar la principal al reiniciarse",
        autoRestorePrimarySubtitle: "Vuelve al miembro principal cuando su cuota se reinicie.",
        switchOnGroupSubtitle: "Cambia a otro miembro cuando ocurra esto.",
        switchOn: {
          usageLimit: "LÃ­mite de uso alcanzado",
          authExpired: "AutenticaciÃ³n caducada",
          accountChanged: "Cuenta cambiada",
          refreshFailure: "Error al actualizar",
        },
      },
      delete: {
        title: "Eliminar Pool",
        subtitle: "Elimina este Pool. Las cuentas miembro siguen conectadas.",
        confirmTitle: "Eliminar Pool",
        confirmMessage: ({ name }: { name: string }) => `Â¿Eliminar "${name}"? Las sesiones que usen este Pool necesitarÃ¡n otra selecciÃ³n de cuenta.`,
      },
    },
    profile: {
      profileId: "ID de perfil",
      status: "Estado",
      email: "Correo",
      accountId: "ID de cuenta",
      quotaTitle: "Cuotas",
      defaultSubtitle: "Este perfil estÃ¡ seleccionado por defecto",
      setDefaultSubtitle: "Usar este perfil por defecto",
      disconnectSubtitle: "Eliminar credenciales de este perfil",
      reconnectSubtitle: "Reautenticar este perfil",
      replaceTokenSubtitle: "Reemplazar credenciales de este perfil",
      connectionGroupTitle: "ConexiÃ³n",
      connectedVia: "Conectado mediante",
      connectedViaToken: "Token de acceso",
      connectedViaOauth: "OAuth",
      lastRefreshed: "Ãltima actualizaciÃ³n",
      refreshQuotaNow: "Actualizar cuota ahora",
      refreshQuotaNowSubtitle: "ObtÃ©n el uso mÃ¡s reciente de esta cuenta.",
      poolsGroupTitle: "Pools",
      pools: {
        emptyTitle: "En ningÃºn Pool",
        emptySubtitle: "Agrega esta cuenta a un Pool para el respaldo automÃ¡tico.",
      },
      addToPool: "Agregar a un Pool",
      addToPoolSubtitle: "Usa esta cuenta como respaldo en un Pool.",
      settingsGroupTitle: "Ajustes",
      setDefaultRowTitle: "Establecer como predeterminada",
      removeGroupTitle: "Eliminar",
    },
    authModal: {
      nativeAuthTitle: "AutenticaciÃ³n nativa del backend",
      nativeAuthSubtitle: "Usa tu login local del CLI / claves API",
      groupReadySubtitle: "Usa el miembro activo, con respaldo disponible",
      groupExhaustedSubtitle: "Todos los miembros habilitados estÃ¡n esperando cuota",
      groupNeedsMembersSubtitle: "Agrega o habilita un miembro antes de usar este Pool",
      groupSwitchingSubtitle: "Cambiando miembro del Pool",
      startOnMember: "Empezar en",
      groupErrorSubtitle: "Este Pool necesita atenciÃ³n",
      groupUnknownSubtitle: "La disponibilidad aÃºn se estÃ¡ sincronizando",
      groupUnsupportedSubtitle: "Este runtime no puede cambiar Pools de cuentas",
      connectedServicesTitle: "Usar servicios conectados",
      connectedServicesSubtitle: "Obtener y materializar desde la nube de Happier",
      notConnectedTitle: "No hay servicios conectados",
      notConnectedSubtitle: "Toca para abrir configuraciÃ³n",
      profileLabel: "Perfil",
    },
  },

  attachments: {
    alerts: {
      fileTooLargeTitle: "Archivo demasiado grande",
      fileTooLargeBody: ({ count }: { count: number }) =>
        `Se omitieron ${count} ${plural({ count, singular: "archivo", plural: "archivos" })} que superan el tamaÃ±o mÃ¡ximo de adjunto.`,
      noClipboardImageTitle: "No hay imagen en el portapapeles",
      noClipboardImageBody: "Copia una imagen y pÃ©gala como adjunto.",
      cameraPermissionDeniedTitle: "Se necesita acceso a la cÃ¡mara",
      cameraPermissionDeniedBody: "Permite el acceso a la cÃ¡mara en los ajustes del dispositivo para tomar una foto.",
    },
  },

  settingsAttachments: {
    disabled: {
      title: "Adjuntos",
      footer:
        "Esta funciÃ³n estÃ¡ deshabilitada por tu servidor o por la polÃ­tica de compilaciÃ³n.",
    },
    fileUploads: {
      title: "Subidas de archivos",
    },
    uploadLocation: {
      title: "UbicaciÃ³n de subida",
      footer:
        "Las subidas en el espacio de trabajo son la opciÃ³n mÃ¡s compatible. Las subidas al directorio temporal del sistema pueden ser Ãºtiles para evitar artefactos en el repositorio, pero pueden no ser legibles en sandboxes mÃ¡s estrictos.",
      options: {
        workspace: {
          title: "Directorio del espacio de trabajo (recomendado)",
          subtitle:
            "Las subidas se escriben en un directorio relativo al espacio de trabajo para que el sandbox del agente pueda leerlas de forma fiable.",
        },
        osTemp: {
          title: "Directorio temporal del sistema",
          subtitle:
            "Las subidas se escriben en el directorio temporal del sistema. Esto puede fallar en sandboxes mÃ¡s estrictos.",
        },
      },
    },
    workspaceDirectory: {
      title: "Directorio del espacio de trabajo",
      footer:
        "Solo se usa cuando la ubicaciÃ³n de subida estÃ¡ configurada como Directorio del espacio de trabajo.",
      uploadsDirectory: {
        title: "Directorio de subidas",
        promptTitle: "Directorio de subidas",
        promptMessage:
          "Introduce un directorio relativo al espacio de trabajo (sin rutas absolutas, sin ..).",
        invalidDirectoryTitle: "Directorio no vÃ¡lido",
        invalidDirectoryMessage: "Usa una ruta relativa como `.happier/uploads`.",
      },
    },
    sourceControlIgnore: {
      title: "Ignorar en control de versiones",
      footer:
        "Los ignorados solo locales evitan commits accidentales. Si eliges .gitignore, esto puede modificar un archivo rastreado.",
      options: {
        gitInfoExclude: {
          title: "Ignorar localmente (.git/info/exclude) (recomendado)",
          subtitle:
            "Evita commits accidentales sin modificar archivos del repositorio.",
        },
        gitignore: {
          title: "Ignorar mediante .gitignore",
          subtitle:
            "Escribe una entrada en el archivo .gitignore del espacio de trabajo (puede confirmarse).",
        },
        none: {
          title: "No escribir reglas de ignorado",
          subtitle:
            "Las subidas pueden ser detectadas por el control de versiones segÃºn la configuraciÃ³n del repositorio.",
        },
      },
      writeIgnoreRules: {
        title: "Escribir reglas de ignorado",
      },
    },
    limits: {
      title: "LÃ­mites",
      footer:
        "Estos lÃ­mites los aplica el manejador local de subidas del CLI (mejor esfuerzo).",
      invalidValueTitle: "Valor no vÃ¡lido",
      maxAttachmentSize: {
        title: "TamaÃ±o mÃ¡ximo del adjunto (bytes)",
        promptTitle: "TamaÃ±o mÃ¡ximo del adjunto (bytes)",
        promptMessage: "Ejemplo: 26214400 para 25MB.",
        invalidValueMessage: "Introduce un nÃºmero entre 1024 y 1073741824.",
      },
    },
  },

  settingsSourceControl: {
    title: 'Archivos y control de cÃ³digo fuente',
    editor: 'Editor de archivos',
    editorFooter: 'Configura el comportamiento del editor de archivos.',
    editorAutoSave: 'Guardado automÃ¡tico',
    editorAutoSaveDescription: 'Guarda los archivos automÃ¡ticamente despuÃ©s de editarlos.',
    markdownEditMode: {
      title: 'Modo de ediciÃ³n Markdown predeterminado',
      footer: 'Elige cÃ³mo se abren los archivos Markdown para editar. El modo enriquecido ofrece un editor WYSIWYG; el modo sin formato edita el cÃ³digo Markdown directamente. Los archivos que no se pueden convertir de forma segura en ambos sentidos siempre se abren sin formato.',
      options: {
        rich: {
          title: 'Enriquecido (WYSIWYG)',
          subtitle: 'Edita Markdown visualmente con formato en vivo.',
        },
        raw: {
          title: 'Texto sin formato',
          subtitle: 'Edita el cÃ³digo Markdown directamente.',
        },
      },
      disabledReason: {
        mdx: 'Editando como texto sin formato porque es un archivo MDX.',
        tooLarge: 'Editando como texto sin formato porque este archivo es demasiado grande para el editor enriquecido.',
        referenceLinks: 'Editando como texto sin formato porque este archivo contiene enlaces de tipo referencia.',
        footnotes: 'Editando como texto sin formato porque este archivo contiene notas al pie.',
        htmlOrJsx: 'Editando como texto sin formato porque este archivo contiene HTML o JSX.',
      },
    },
    commitStrategy: {
      title: "Estrategia de commit",
      footer:
        "El commit atÃ³mico evita interferencias entre agentes en el Ã­ndice. El staging de Git habilita flujos interactivos de incluir/excluir.",
      options: {
        atomic: {
          title: "Commit atÃ³mico (recomendado)",
          subtitle:
            "Sin staging en vivo en el Ã­ndice del repositorio. Confirma todos los cambios pendientes en una sola operaciÃ³n RPC.",
        },
        gitStaging: {
          title: "Flujo de staging de Git",
          subtitle:
            "Habilita incluir/excluir y staging parcial por lÃ­neas para repositorios Git.",
        },
      },
    },
    gitRoutingPreference: {
      title: "Preferencia de enrutamiento para .git",
      footer:
        "Selecciona quÃ© backend preferir cuando el modo del repositorio es .git.",
      options: {
        git: {
          title: "Los repositorios .git usan Git",
          subtitle: "Predeterminado y recomendado por compatibilidad.",
        },
        sapling: {
          title: "Los repositorios .git prefieren Sapling",
          subtitle:
            "Usa Sapling cuando estÃ©n disponibles tanto Git como Sapling.",
        },
      },
    },
    remoteConfirmation: {
      title: "ConfirmaciÃ³n remota",
      footer: "Controla si las operaciones pull/push requieren confirmaciÃ³n.",
      pull: {
        title: "Preguntar antes de hacer pull",
        subtitle: "Muestra una confirmaciÃ³n antes de traer cambios remotos.",
      },
      push: {
        title: "Preguntar antes de hacer push",
        subtitle: "Muestra una confirmaciÃ³n antes de subir commits locales.",
      },
    },
    pushRejectionRecovery: {
      title: "RecuperaciÃ³n ante rechazo de push",
      footer:
        "Comportamiento cuando el push se rechaza porque la rama estÃ¡ detrÃ¡s del upstream.",
      options: {
        promptFetch: {
          title: "Pedir confirmaciÃ³n para fetch",
          subtitle:
            "Pregunta antes de ejecutar fetch cuando el push no fast-forward es rechazado.",
        },
        autoFetch: {
          title: "Fetch automÃ¡tico",
          subtitle:
            "Ejecuta fetch automÃ¡ticamente tras un rechazo no fast-forward.",
        },
        manual: {
          title: "RecuperaciÃ³n manual",
          subtitle: "No ejecutar fetch automÃ¡ticamente tras el rechazo del push.",
        },
      },
    },
    commitMessageGenerator: {
      title: "Generador de mensajes de commit",
      footer:
        "Opcional: genera sugerencias de mensajes de commit usando una tarea LLM de una sola ejecuciÃ³n. Requiere soporte de execution runs en el daemon.",
      backendItemTitle: ({ backendId }: { backendId: string }) =>
        `Backend del generador: ${backendId}`,
      backendItemSubtitle:
        "ID de backend usado para la generaciÃ³n puntual de mensajes de commit.",
      backendPromptTitle: "Backend de mensajes de commit",
      backendPromptMessage: "Introduce el ID del backend",
      instructionsPlaceholder: "Instrucciones del mensaje de commit",
    },
    commitAttribution: {
      title: "AtribuciÃ³n del commit",
      footer:
        "Cuando estÃ¡ habilitado, los mensajes de commit generados por IA incluirÃ¡n crÃ©ditos Co-Authored-By.",
      includeCoAuthoredBy: {
        title: "Incluir Co-Authored-By",
      },
    },
    filesDisplay: {
      title: "VisualizaciÃ³n de archivos",
      footer:
        "El resaltado de sintaxis es experimental y puede deshabilitarse para diffs muy grandes.",
      diffRenderer: {
        options: {
          pierre: {
            title: "Renderizador de diff: Pierre",
            subtitle:
              "Mejor renderizado de diffs en web/escritorio. Usa una canalizaciÃ³n con worker y hace fallback de forma segura si no estÃ¡ disponible.",
          },
          happier: {
            title: "Renderizador de diff: Happier",
            subtitle:
              "Renderizador de respaldo para compatibilidad y soluciÃ³n de problemas.",
          },
        },
      },
      diffPresentation: {
        options: {
          unified: {
            title: "DiseÃ±o de diff: Unificado",
            subtitle:
              "Vista en lÃ­nea (una columna). Mejor para pantallas estrechas y lectura rÃ¡pida.",
          },
          split: {
            title: "DiseÃ±o de diff: Lado a lado",
            subtitle:
              "Vista dividida (dos columnas). Mejor para pantallas grandes y comparaciones precisas.",
          },
        },
      },
      syntaxHighlighting: {
        options: {
          off: {
            title: "Resaltado de sintaxis: Desactivado",
            subtitle:
              "Renderiza diffs y archivos como texto monoespaciado plano.",
          },
          simple: {
            title: "Resaltado de sintaxis: Simple",
            subtitle:
              "Resaltado rÃ¡pido basado en tokens para lenguajes comunes.",
          },
          advanced: {
            title: "Resaltado de sintaxis: Avanzado",
            subtitle:
              "Resaltado de mayor fidelidad en web/escritorio; vuelve a simple en nativo.",
          },
        },
      },
      changedFilesDensity: {
        options: {
          comfortable: {
            title: "Densidad de archivos cambiados: CÃ³moda",
            subtitle:
              "Filas mÃ¡s grandes con subtÃ­tulos y estado mÃ¡s claros.",
          },
          compact: {
            title: "Densidad de archivos cambiados: Compacta",
            subtitle:
              "Filas mÃ¡s pequeÃ±as para escanear mÃ¡s fÃ¡cilmente cuando cambian muchos archivos.",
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
      }) => `Diff predeterminado de ${backendTitle}: ${diffModeTitle}`,
      defaultDiffItemSubtitle:
        "Modo predeterminado al ver archivos con cambios incluidos y pendientes.",
    },
    diffMode: {
      pending: "Pendiente",
      combined: "Combinado",
      included: "Incluido",
    },
  },

  settingsDesktop: {
    nativeTitleBarTitle: "Usar la barra de tÃ­tulo de Windows",
    nativeTitleBarSubtitle: "Mostrar el marco y los controles de ventana estÃ¡ndar de Windows.",
    nativeTitleBarChangeFailed: "No se pudo cambiar la barra de tÃ­tulo. IntÃ©ntalo de nuevo.",
    nativeTitleBarPersistenceFailed: "No se pudo cargar o guardar la preferencia de la barra de tÃ­tulo. CÃ¡mbiala de nuevo para reintentarlo.",
    title: 'Escritorio',
    footer: 'Controla cÃ³mo se comporta Happier en este ordenador.',
    backgroundServiceTitle: 'Seguir disponible en segundo plano',
    backgroundServiceSubtitle: 'Este ordenador sigue respondiendo despuÃ©s de que salgas de Happier, en cada relay al que estÃ¡ conectado: Happier se inicia al acceder y se queda en la barra de menÃºs o en la bandeja del sistema. Si lo desactivas, salir de Happier detiene el servicio en segundo plano, y tu telÃ©fono y tu navegador no podrÃ¡n alcanzar este ordenador hasta que vuelvas a abrir la app.',
    backgroundServiceUnknown: 'La lÃ­nea de comandos de Happier de este ordenador no indica si el servicio en segundo plano se inicia al acceder.',
    backgroundServiceNotSetUp: 'Disponible cuando este ordenador estÃ© configurado.',
    backgroundServiceChangeFailed: 'No se pudo aplicar el cambio. IntÃ©ntalo de nuevo.',
    trayOpen: 'Abrir Happier',
    trayQuit: 'Salir de Happier',
    trayQuitKeepServices: 'Salir de Happier (los servicios en segundo plano siguen en marcha)',
    trayQuitStopServices: 'Salir de Happier y detener los servicios en segundo plano',
    trayOpenInHappier: 'Abrir en Happier',
    traySettings: 'Ajustesâ¦',
    trayStartAtLogin: 'Iniciar al acceder',
    trayStopAndQuit: 'Salir de Happier (detener los servicios en segundo plano)',
    trayStart: 'Iniciar',
    trayRestart: 'Reiniciar',
    trayStop: 'Detener',
    trayUserOwned: 'Configurado fuera de Happier',
    trayChecking: 'Comprobando los servicios en segundo planoâ¦',
    trayReadFailed: 'No se pudieron leer los servicios en segundo plano',
    trayIncomplete: 'Algunos servicios en segundo plano no se pudieron leer',
    trayNoServices: 'Este ordenador aÃºn no estÃ¡ configurado',
    trayWorking: 'Trabajandoâ¦',
    trayStopConfirmTitle: ({ relay }: { relay: string }) => `Â¿Detener el servicio en segundo plano de Happier para ${relay}?`,
    trayStopConfirmBody: ({ relay }: { relay: string }) => `Las sesiones de agentes que se ejecutan en este ordenador para ${relay} terminarÃ¡n, y tu telÃ©fono y tu navegador no podrÃ¡n alcanzarlo allÃ­ hasta que se vuelva a iniciar.`,
    trayStopAllConfirmTitle: 'Â¿Detener los servicios en segundo plano de Happier y salir?',
    trayStopAllConfirmBody: 'Las sesiones de agentes que se ejecutan en este ordenador terminarÃ¡n, y tu telÃ©fono y tu navegador no podrÃ¡n alcanzarlo hasta que vuelvas a abrir Happier.',
    trayStopConfirmAction: 'Detener',
    trayActionFailedTitle: 'No se ha podido hacer',
    trayQuitWaitForSystemTasks: "Happier sigue configurando o eliminando componentes. Espera a que termine y vuelve a intentar salir.",
    trayLoginItemFailed: 'No se pudo actualizar el elemento de inicio de Happier',
    traySessions: ({ count }: { count: string }) => `Sesiones: ${count}`,
    closeStopTitle: 'TodavÃ­a hay sesiones de agente en curso',
    closeStopBody: 'Cerrar Happier detiene el servicio en segundo plano de este ordenador y termina las sesiones que se ejecutan aquÃ­.',
    closeStopUnknownTitle: 'Â¿Detener el servicio en segundo plano?',
    closeStopUnknownBody: 'Happier no puede ver quÃ© sesiones se estÃ¡n ejecutando en este ordenador. Al cerrarlo se detiene el servicio en segundo plano y terminan las que haya.',
    closeStopConfirm: 'Detener de todos modos',
    closeStopKeep: 'Dejarlo en marcha',
    closeStopFailedBody: 'Happier no pudo detener los servicios en segundo plano, asÃ­ que se queda en la barra de menÃºs o en la bandeja del sistema, donde puedes volver a intentarlo.',
  },

  settingsPets: {
    title: 'Mascotas',
    previewTitle: 'Blink compaÃ±ero',
    previewSubtitle: 'Un pequeÃ±o compaÃ±ero para el estado de la sesiÃ³n y las revisiones pendientes.',
    disabledTitle: 'Las mascotas estÃ¡n desactivadas',
    disabledSubtitle: 'Activa Mascotas en Funciones para usar compaÃ±eros en este dispositivo.',
    disabledByServerTitle: 'Este servidor ha desactivado las mascotas',
    disabledByServerSubtitle: 'Tu administrador ha desactivado los compaÃ±eros de mascota para este servidor.',
    accountTitle: 'Valor predeterminado de la cuenta',
    enabledTitle: 'Activar mascotas',
    enabledSubtitle: 'Muestra superficies de compaÃ±Ã­a para esta cuenta.',
    companionSizeTitle: 'TamaÃ±o de la mascota',
    companionSizeSubtitle: 'Ajusta el tamaÃ±o del compaÃ±ero en este dispositivo.',
    companionSizeValue: ({ percent }: { percent: number }) => `${percent}%`,
    deviceOverrideTitle: 'Usar en este dispositivo',
    deviceOverrideSubtitle: 'Reemplaza localmente el ajuste de mascota de la cuenta.',
    sourceTitle: 'Origen de la mascota',
    builtInSubtitle: 'Incluido en Happier.',
    builtInBlinkSubtitle: 'Convierte seÃ±ales de sesiÃ³n en pequeÃ±as luces de estado tranquilas.',
    builtInFurySubtitle: 'Prueba flujos complicados antes de que lleguen a producciÃ³n.',
    builtInMiloSubtitle: 'Mantiene la UI ordenada y duerme sobre tests fallidos.',
    builtInOliSubtitle: 'EnvÃ­a arreglos sigilosos antes de que el build se entere.',
    builtInTitiSubtitle: 'Clasifica notas de release con enfoque de staff sÃ©nior.',
    localLibraryTitle: 'Este dispositivo',
    localLibraryFooter: 'Las mascotas locales permanecen en este dispositivo salvo que las importes a tu cuenta.',
    helpDocsTitle: 'Ayuda de mascotas',
    helpDocsSubtitle: 'Abre la documentaciÃ³n de Happier para configuraciÃ³n y soluciÃ³n de problemas.',
    detectCodexPetsTitle: 'Detectar mascotas de Codex',
    detectCodexPetsSubtitle: 'Busca mascotas compatibles en los Codex homes locales.',
    detectedCodexPetsTileSubtitle: 'Encontrada en Codex y lista para unirse a este dispositivo.',
    detectedCodexPetsEmptyTitle: 'No se encontraron mascotas de Codex',
    detectedCodexPetsEmptySubtitle: 'Crea una en Codex y vuelve a ejecutar la detecciÃ³n.',
    detectedCodexPetsErrorTitle: 'No se pudieron detectar mascotas de Codex',
    detectedCodexPetsErrorSubtitle: 'Comprueba que el daemon estÃ© conectado e intÃ©ntalo de nuevo.',
    detectedCodexPetsNoTargetTitle: 'No hay ningÃºn daemon disponible',
    detectedCodexPetsNoTargetSubtitle: 'Inicia Happier en este ordenador y vuelve a detectar mascotas de Codex.',
    detectedCodexPetsDaemonMismatchTitle: 'Actualiza el daemon para detectar mascotas',
    detectedCodexPetsDaemonMismatchSubtitle: 'Este daemon aÃºn no expone la detecciÃ³n de mascotas. Actualiza el stack e intÃ©ntalo de nuevo.',
    useOnThisDeviceTitle: 'Usar en este dispositivo',
    useOnThisDeviceSubtitle: 'Selecciona una mascota local sin cambiar el valor predeterminado de la cuenta.',
    importedLocalSubtitle: 'Importada desde Codex en este dispositivo.',
    removeFromDeviceTitle: 'Eliminar del dispositivo',
    removeFromDeviceSubtitle: 'Elimina esta mascota local de este dispositivo.',
    accountLibraryTitle: 'Biblioteca de la cuenta',
    accountLibraryFooter: 'Las mascotas sincronizadas estÃ¡n disponibles en tus dispositivos conectados.',
    accountPetTileSubtitle: 'Sincronizada desde tu cuenta.',
    removeFromDeviceDaemonErrorTitle: 'Eliminada localmente; fallÃ³ la limpieza del daemon',
    removeFromDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `La mascota se eliminÃ³ de la lista de este dispositivo, pero la limpieza del daemon devolviÃ³ ${code}.`,
    importToDeviceDaemonErrorTitle: 'No se pudo importar la mascota',
    importToDeviceDaemonErrorSubtitle: ({ code }: { code: string }) => `El daemon no pudo importar esta mascota. Vuelve a detectar las mascotas de Codex e intÃ©ntalo otra vez. (${code})`,
    importToAccountTitle: 'Importar a la cuenta',
    importToAccountSubtitle: 'Sube una mascota local compatible para usarla entre dispositivos.',
    desktopOverlayTitle: 'SuperposiciÃ³n de escritorio',
    overlayTrayTitle: 'Actividad de la mascota',
    overlayStatusWaiting: 'En espera',
    overlayStatusFailed: 'Error',
    overlayStatusReview: 'RevisiÃ³n',
    overlayStatusRunning: 'En ejecuciÃ³n',
    overlayQuickReplyPlaceholder: 'Respuesta rÃ¡pida',
    overlayReplyAction: 'Responder',
    overlayQuickReplyAction: 'Enviar respuesta rÃ¡pida',
    overlayDismissAction: 'Descartar actividad',
    overlayTuckAction: 'Ocultar',
    overlayClosePetAction: 'Cerrar mascota',
    desktopOverlayEnabledTitle: 'Activar superposiciÃ³n de escritorio',
    desktopOverlayEnabledSubtitle: 'Muestra la mascota en una ventana transparente de compaÃ±Ã­a de escritorio.',
    desktopOverlayDeviceOverrideTitle: 'SuperposiciÃ³n de escritorio en este dispositivo',
    desktopOverlayVisibilityModeTitle: 'Visibilidad de la superposiciÃ³n en este dispositivo',
    desktopOverlayVisibilityModeSubtitle: 'Elige cuÃ¡ndo aparece la mascota de escritorio localmente.',
    desktopOverlayResetPositionTitle: 'Restablecer posiciÃ³n',
    desktopOverlayResetPositionSubtitle: 'Devuelve la superposiciÃ³n a la esquina inferior derecha.',
    overrideInherit: 'Valor de la cuenta',
    overrideEnabled: 'Activado',
    overrideDisabled: 'Desactivado',
    visibilityModeInherit: 'Valor de la cuenta',
    visibilityModeAlwaysWhenEnabled: 'Siempre que estÃ© activada',
    visibilityModeAttentionOrActive: 'AtenciÃ³n o activo',
    visibilityModeAttentionOnly: 'Solo atenciÃ³n',
  },

  settingsNotifications: {
        mutePhoneWhenComputerFocusedTitle: "Silenciar el telÃ©fono al usar el ordenador",
        mutePhoneWhenComputerFocusedSubtitle: "Silencia las notificaciones de sesiÃ³n lista y las solicitudes de permiso o acciÃ³n mientras alguna ventana de Happier en un ordenador tiene el foco. Se reanudan cuando ninguna ventana del ordenador tiene el foco.",
    badges: {
      title: 'Insignias en este dispositivo',
      footer: 'Elige quÃ© actividad contribuye a la insignia del icono de la app en este dispositivo.',
      enabledTitle: 'Habilitar insignias',
      enabledSubtitle: 'Mostrar una insignia en el icono de la app cuando la actividad requiera atenciÃ³n',
      unreadTitle: 'Sesiones sin leer',
      unreadSubtitle: 'Contar las sesiones que tienen actividad de transcripciÃ³n sin leer',
      permissionRequestsTitle: 'Solicitudes de permiso',
      permissionRequestsSubtitle: 'Contar las sesiones que esperan aprobaciÃ³n',
      userActionsTitle: 'Solicitudes de acciÃ³n',
      userActionsSubtitle: 'Contar las sesiones que esperan una respuesta o confirmaciÃ³n',
      queuedTitle: 'Entrada de usuario en cola',
      queuedSubtitle: 'Contar las sesiones con trabajo en cola que aÃºn tienes que enviar',
      friendRequestsTitle: 'Solicitudes de amistad',
      friendRequestsSubtitle: 'AÃ±adir las solicitudes de amistad entrantes a la insignia numÃ©rica',
      desktopDotTitle: 'Punto en el dock de escritorio',
      desktopDotSubtitle: 'En escritorio, mostrar un punto cuando solo exista actividad no numÃ©rica en la bandeja de entrada',
    },
    local: {
      title: 'Notificaciones locales en este dispositivo',
      footer: 'Estos controles afectan a cÃ³mo aparecen las notificaciones en este dispositivo concreto.',
      enabledSubtitle: 'Permitir que este dispositivo muestre notificaciones locales',
      readyTitle: 'Listo',
      readySubtitle: 'Muestra una notificaciÃ³n local cuando termina un turno',
      readyPreviewTitle: 'Vista previa de mensajes listos',
      readyPreviewSubtitle: 'Incluye el Ãºltimo mensaje del asistente en las notificaciones de listo de este dispositivo',
      requestPreviewTitle: "Vista previa de solicitudes",
      requestPreviewSubtitle: "Incluye comandos que requieren permiso, preguntas y opciones de respuesta. Pueden aparecer en la pantalla de bloqueo.",
      permissionRequestsTitle: 'Solicitudes de permiso',
      permissionRequestsSubtitle: 'Muestra una notificaciÃ³n local cuando una sesiÃ³n necesita aprobaciÃ³n',
      userActionsTitle: 'Solicitudes de acciÃ³n',
      userActionsSubtitle: 'Muestra una notificaciÃ³n local cuando una sesiÃ³n necesita tu intervenciÃ³n',
    },
    desktop: {
      title: 'Notificaciones de escritorio',
      footer: 'Comprueba la entrega de notificaciones locales para esta app de escritorio.',
      permission: {
        title: 'Permiso del sistema',
        checkingSubtitle: 'Comprobando el permiso de notificaciones de macOS',
        grantedSubtitle: 'macOS permite que esta app envÃ­e notificaciones',
        notGrantedSubtitle: 'Toca para solicitar el permiso de notificaciones de macOS',
        errorSubtitle: 'No se pudo leer el permiso de notificaciones de macOS',
      },
    },
    push: {
      title: "Notificaciones push",
      footer:
        "Estas notificaciones se envÃ­an desde tu CLI mediante Expo cuando tu sesiÃ³n necesita atenciÃ³n.",
      enabledSubtitle: "Permitir notificaciones push en esta cuenta",
      troubleshootTitle: "Solucionar problemas",
      troubleshootSubtitle: "Ver permisos y dispositivos registrados",
    },
    connectedServices: {
      title: "RecuperaciÃ³n del proveedor",
      footer: "Controla las notificaciones de cambio de cuenta y recuperaciÃ³n de cuota.",
      accountSwitch: {
        title: "Cambios de cuenta",
        subtitle: "Notificar cuando Happier cambie automÃ¡ticamente un proveedor a otra cuenta conectada",
      },
      quotaBlocked: {
        title: "Cuota bloqueada",
        subtitle: "Notificar cuando un proveedor no pueda continuar porque la cuota se agotÃ³",
      },
      quotaRecovered: {
        title: "Cuota recuperada",
        subtitle: "Notificar cuando un proveedor bloqueado pueda continuar de nuevo",
      },
    },
    pushPriming: {
        title: 'Â¿Activar las notificaciones?',
        body: 'Happier puede avisarte cuando un agente termina, necesita una decisiÃ³n de permiso o estÃ¡ esperÃ¡ndote. Puedes cambiarlo cuando quieras en Ajustes.',
        accept: 'Activar',
        decline: 'Ahora no',
        blockedTitle: 'Las notificaciones estÃ¡n bloqueadas',
        blockedBody: 'Las notificaciones estÃ¡n desactivadas para esta app en los ajustes del sistema. Abre los ajustes para permitirlas.',
        openSettings: 'Abrir ajustes',
        openSettingsFailed: 'No se pudieron abrir los ajustes del sistema.',
    },
    pushTroubleshooting: {
            remoteTest: {
                title: "Enviar prueba remota",
                subtitle: "EnvÃ­a una notificaciÃ³n push real a este telÃ©fono mediante una mÃ¡quina conectada a este Home.",
                notRegistered: "Registra el token de este telÃ©fono y vuelve a intentarlo.",
                noMachine: "Conecta una mÃ¡quina a este Home para enviar una prueba remota.",
                accepted: "El servicio push aceptÃ³ la prueba. Esto no confirma que el telÃ©fono la haya recibido o mostrado. Revisa tus notificaciones.",
                rejected: "El servicio push no confirmÃ³ la aceptaciÃ³n. Revisa tus notificaciones y el registro antes de intentarlo de nuevo.",
                invalidCredentials: "El proveedor push rechazÃ³ las credenciales de esta app. Revisa la configuraciÃ³n de APNs o FCM.",
                unsupported: "Actualiza la CLI de Happier de la mÃ¡quina conectada para enviar pruebas remotas.",
                unconfirmed: "No se pudo confirmar el resultado. La solicitud aÃºn puede completarse; revisa tus notificaciones antes de intentarlo de nuevo.",
            },
      status: {
        title: "Estado",
        footer:
          "Comprueba el ajuste de la cuenta, el permiso del sistema y el estado de registro en el servidor.",
        accountSettingTitle: "Ajuste de la cuenta",
        accountSettingEnabledSubtitle:
          "Las notificaciones push estÃ¡n habilitadas en esta cuenta",
        accountSettingDisabledSubtitle:
          "Las notificaciones push estÃ¡n deshabilitadas en esta cuenta",
      },
      permission: {
        title: "Permiso",
        loading: "Cargandoâ¦",
        loadingSubtitle: "Comprobando permisos de notificaciones",
        runtimeUnavailable: 'No disponible',
        runtimeUnavailableSubtitle: 'No se pudo acceder al servicio de notificaciones en este dispositivo.',
        runtimeTimeoutSubtitle: 'El servicio de notificaciones no respondiÃ³. Revisa la conexiÃ³n con el servidor de desarrollo y reintÃ©ntalo.',
        unsupported: "No compatible",
        unsupportedSubtitle: "Los permisos push no estÃ¡n disponibles en la web.",
        allowed: "Permitido",
        allowedSubtitle: "Las notificaciones estÃ¡n permitidas para esta app.",
        denied: "Denegado",
        notRequested: "No solicitado",
        canAskAgainSubtitle: "Toca para solicitar permiso.",
        openSettingsSubtitle: "Toca para abrir la configuraciÃ³n del sistema.",
      },
      token: {
        title: "Este dispositivo",
        subtitle: ({ fingerprint }: { fingerprint: string }) =>
          `Token actual: ${fingerprint}`,
        unavailableSubtitle: "No se pudo leer un token push de Expo.",
        checkingSubtitle: 'Leyendo el token de este dispositivoâ¦',
        runtimeUnavailableSubtitle: 'No se pudo acceder al servicio de notificaciones en este dispositivo.',
        runtimeTimeoutSubtitle: 'El servicio de notificaciones no respondiÃ³ a tiempo.',
        deviceUnavailableSubtitle: 'Esta compilaciÃ³n no puede proporcionar un token push. Comprueba que las notificaciones push estÃ©n habilitadas para esta compilaciÃ³n.',
        registered: "Registrado",
      },
      actions: {
        title: "Acciones",
        footer: "Usa estos pasos si las notificaciones push no estÃ¡n llegando.",
        requestPermissionTitle: "Solicitar permiso",
        requestPermissionSubtitle: "Pide al sistema el permiso de notificaciones.",
        reregisterTitle: "Volver a registrar el token",
        reregisterSubtitle:
          "Enviar de nuevo el token de este dispositivo al servidor.",
        refreshTitle: "Actualizar",
        refreshSubtitle: "Recargar permiso, token y dispositivos del servidor.",
      },
      devices: {
        title: "Dispositivos registrados",
        footer: ({ count, serverUrl }: { count: string; serverUrl: string }) =>
          `${count} token${Number(count) === 1 ? "" : "s"} en ${serverUrl}`,
        emptyTitle: "Sin dispositivos",
        emptySubtitle:
          "No hay tokens push registrados en el servidor para esta cuenta.",
        clientServerUrl: ({ url }: { url: string }) => `Servidor: ${url}`,
        registeredAt: ({ at }: { at: string }) => `Registrado: ${at}`,
        lastSeenAt: ({ at }: { at: string }) => `Visto por Ãºltima vez: ${at}`,
        thisDevice: "Este dispositivo",
      },
      loadError: "No se pudo cargar el estado de las notificaciones push.",
      authRequired: "Inicia sesiÃ³n para gestionar las notificaciones push.",
      remove: {
        confirmTitle: "Eliminar dispositivo",
        confirmBody: ({ fingerprint }: { fingerprint: string }) =>
          `Â¿Eliminar el token push ${fingerprint}?`,
        error: "No se pudo eliminar el token push.",
      },
    },
    webhooks: {
      title: 'Notificaciones por webhook',
      footer: 'EnvÃ­a notificaciones de actividad remota a endpoints webhook adicionales en esta cuenta.',
      addTitle: 'AÃ±adir webhook',
      addSubtitle: 'Enviar notificaciones a otro endpoint',
      emptyTitle: 'No hay canales webhook',
      emptySubtitle: 'AÃ±ade un webhook para entregar eventos de actividad remota fuera de Expo push.',
      enabledTitle: 'Habilitar webhook',
      enabledSubtitle: 'Las notificaciones por webhook estÃ¡n habilitadas',
      disabledSubtitle: 'Las notificaciones por webhook estÃ¡n deshabilitadas',
      channelEnabledSubtitle: 'Permite que este endpoint reciba notificaciones de actividad',
      urlPromptTitle: 'URL del webhook',
      urlPromptSubtitle: 'Introduce la URL de destino para este webhook de notificaciones.',
      urlPromptPlaceholder: 'https://hooks.example.test/notify',
      invalidUrlTitle: 'URL de webhook no vÃ¡lida',
            invalidUrlSubtitle: 'Introduce una URL HTTP o HTTPS vÃ¡lida.',
            deleteTitle: 'Eliminar webhook',
            deleteConfirm: ({ url }: { url: string }) => `Â¿Dejar de enviar notificaciones a ${url}?`,
            signingSecretTitle: 'Secreto de firma',
            signingSecretEmptySubtitle: 'AÃ±ade un secreto compartido para firmar los payloads del webhook',
            signingSecretConfiguredSubtitle: 'Los payloads del webhook se firman con un secreto compartido',
            signingSecretPromptTitle: 'Secreto de firma del webhook',
            signingSecretPromptSubtitleAdd: 'Introduce un secreto compartido para firmar este payload del webhook.',
            signingSecretPromptSubtitleReplace: 'Introduce un nuevo secreto compartido para reemplazar el secreto de firma existente.',
            signingSecretPromptPlaceholder: 'shared-secret',
            signingSecretClearAction: 'Borrar secreto',
            readyTitle: 'Listo',
      readySubtitle: 'Enviar cuando termina un turno y el agente estÃ¡ esperando tu instrucciÃ³n',
      readyPreviewTitle: 'Vista previa de mensajes listos',
      readyPreviewSubtitle: 'Incluir el texto del Ãºltimo mensaje del asistente en las notificaciones de listo de este webhook',
      requestPreviewTitle: "Vista previa de solicitudes",
      requestPreviewSubtitle: "Incluye comandos que requieren permiso, preguntas y opciones de respuesta en los datos de este webhook.",
      permissionRequestsTitle: 'Solicitudes de permiso',
      permissionRequestsSubtitle: 'Enviar cuando una sesiÃ³n estÃ¡ bloqueada esperando aprobaciÃ³n',
      userActionsTitle: 'Solicitudes de acciÃ³n',
      userActionsSubtitle: 'Enviar cuando una sesiÃ³n necesita una respuesta o confirmaciÃ³n',
    },
    foregroundBehavior: {
      title: "Notificaciones en la app",
      footer:
        "Controla las notificaciones mientras usas la app. Las notificaciones de la sesiÃ³n que estÃ¡s viendo siempre se silencian.",
      full: "Completas",
      fullDescription: "Mostrar banner y reproducir sonido",
      silent: "Silenciosas",
      silentDescription: "Mostrar banner sin sonido",
      off: "Desactivadas",
      offDescription: "Solo insignia, sin banner",
    },
    types: {
      title: "Tipos",
      footer:
        "Desactiva tipos individuales si solo quieres ciertas alertas.",
      ready: {
        title: "Listo",
        subtitle:
          "Notificar cuando un turno termina y el agente estÃ¡ esperando tu comando",
      },
      readyPreview: {
        title: 'Vista previa de mensajes listos',
        subtitle: 'Incluir el texto del Ãºltimo mensaje del asistente en las notificaciones push de turnos listos',
      },
      requestPreview: {
          title: "Vista previa de solicitudes",
          subtitle: "Incluye comandos que requieren permiso, preguntas y opciones de respuesta. Pueden aparecer en la pantalla de bloqueo.",
      },
      permissionRequests: {
        title: "Solicitudes de permiso",
        subtitle:
          "Notificar cuando una sesiÃ³n estÃ¡ bloqueada esperando una aprobaciÃ³n",
      },
      userActions: {
        title: "Solicitudes de acciÃ³n",
        subtitle: "Notificar cuando una sesiÃ³n necesita una respuesta o confirmaciÃ³n",
      },
    },
  },

    notifications: {
        permissionActionNeedsReview: "No se pudo confirmar la respuesta enviada desde la notificaciÃ³n. Revisa las solicitudes pendientes antes de volver a responder.",
        permissionActionReviewUnavailable: "No se pudieron abrir el Home y la cuenta de esta respuesta. Revisa la conexiÃ³n y el inicio de sesiÃ³n en Ajustes y, despuÃ©s, las solicitudes pendientes.",
      actions: {
            reviewPendingRequests: "Revisar solicitudes pendientes",
            questionReply: "Responder",
            questionPlaceholder: "Tu respuesta",
        allow: 'Permitir',
        deny: 'Denegar',
        answer: 'Responder',
      },
      activity: {
        defaultSessionTitle: 'SesiÃ³n',
        readyFallbackBody: 'El turno terminÃ³. Abre la sesiÃ³n para continuar.',
        permissionFallbackBody: 'Se requiere aprobaciÃ³n.',
        userActionFallbackBody: 'Esta sesiÃ³n necesita tu intervenciÃ³n.',
        requestLabels: {
            command: "Comando",
            file: "Archivo",
            selectOne: "Selecciona una opciÃ³n",
            selectMultiple: "Selecciona varias opciones",
            customAnswer: "Se permite una respuesta personalizada",
            localMessages: "Mensajes locales",
            remoteMessages: "Mensajes remotos",
        },
      },
      channels: {
        default: 'Predeterminado',
        permissionRequests: 'Solicitudes de permisos',
        userActionRequests: 'Solicitudes de acciÃ³n',
      },
    },

  settingsProviders: {
        sessionRetention: {
            invalidSettings: "Repara el JSON de los ajustes de Claude y vuelve a conectar este equipo para reintentar.",
            permissionDenied: "Permite el acceso al archivo de ajustes de Claude y vuelve a conectar este equipo.",
            writeFailed: "No se pudieron guardar los ajustes de Claude. Comprueba el acceso al archivo y vuelve a conectar el equipo.",
            managedUnreadable: "No se pudieron leer los ajustes de la organizaciÃ³n. Comprueba los permisos en Claude antes de cambiar la conservaciÃ³n.",
            group: "Grupo",
            title: "ConservaciÃ³n de sesiones",
            footer: "Configura la retenciÃ³n de Claude a nivel de usuario en tus mÃ¡quinas. Los ajustes del proyecto, de la organizaciÃ³n o de inicio explÃ­cito pueden reemplazarla.",
            policy: "Conservar historial local",
            unmanaged: "Mantener ajustes existentes",
            unmanagedHint: "Dejar de gestionar la conservaciÃ³n; se mantienen los cambios anteriores.",
            providerDefault: "Predeterminado de Claude",
            providerDefaultHint: "Eliminar el plazo del usuario y usar el predeterminado de Claude.",
            year: "1 aÃ±o (365 dÃ­as)",
            century: "100 aÃ±os (36.500 dÃ­as)",
            custom: "DÃ­as personalizados",
            customDays: "NÃºmero de dÃ­as",
            invalidDays: "Introduce un nÃºmero entero positivo de dÃ­as.",
            machines: "Estado de los equipos",
            noMachines: "Los equipos vinculados aparecerÃ¡n aquÃ­.",
            native: "Claude nativo",
            profile: "Perfil",
            applied: "Configurado",
            unmanagedStatus: "Sin gestionar",
            pending: "Esperando al equipo",
            unknown: "Actualiza el daemon para ver el estado",
            error: "No se pudo aplicar la conservaciÃ³n",
            managed: "La polÃ­tica de la organizaciÃ³n puede sustituir la conservaciÃ³n",
            offline: "Sin conexiÃ³n Â· Ãºltimo estado confirmado",
            confirmTitle: "Â¿Reducir la conservaciÃ³n de Claude?",
            confirmBody: "Un plazo mÃ¡s corto puede permitir que Claude elimine el historial local antiguo. El historial eliminado no se puede recuperar. Los ajustes del proyecto o la organizaciÃ³n pueden sustituir este ajuste.",
            confirmAction: "Aplicar conservaciÃ³n",
        },
    title: "ConfiguraciÃ³n del proveedor de IA",
    entrySubtitle: "Configura opciones especÃ­ficas del proveedor",
    footer:
        "Configura opciones especÃ­ficas del proveedor. Estos ajustes pueden afectar el comportamiento de la sesiÃ³n.",
      configuration: 'ConfiguraciÃ³n',
      cliConnection: 'ConexiÃ³n CLI',
      capabilities: 'Capacidades',
      models: 'Modelos',
      providerSubtitle: "Ajustes especÃ­ficos del proveedor",
      stateEnabled: "Habilitado",
      stateDisabled: "Deshabilitado",
      channelStable: "Estable",
      channelExperimental: "En pruebas",
      supported: "Compatible",
      notSupported: "No compatible",
      allowed: "Permitido",
      notAllowed: "No permitido",
      notAvailable: "No disponible",
      enabledTitle: "Habilitado",
      enabledSubtitle: "Usa este backend en selectores, perfiles y sesiones",
      releaseChannelTitle: "Canal de lanzamiento",
      capabilitiesTitle: "Capacidades",
      resumeSupportTitle: "Soporte de reanudaciÃ³n",
      sessionModeSupportTitle: "Soporte de modo de sesiÃ³n",
      runtimeModeSwitchingTitle: "Cambio de modo en tiempo de ejecuciÃ³n",
      localControlTitle: "Control local",
      resumeSupportSupported: "Compatible",
      resumeSupportSupportedExperimental: "Compatible (en pruebas)",
      resumeSupportNotSupported: "No compatible",
      sessionModeNone: "Sin modos ACP",
      sessionModeAcpPolicyPresets: "Preajustes de polÃ­ticas ACP",
      sessionModeAcpAgentModes: "Modos de agente ACP",
      sessionModeDynamicPolicyModes: "Modos dinÃ¡micos de polÃ­tica",
      sessionModeDynamicAgentModes: "Modos dinÃ¡micos de agente",
      sessionModeStaticAgentModes: "Modos de agente estÃ¡ticos",
      runtimeSwitchNone: "Sin cambio en tiempo de ejecuciÃ³n",
      runtimeSwitchMetadataGating: "Controlado por metadatos",
      runtimeSwitchAcpSetSessionMode: "ACP: setSessionMode",
      runtimeSwitchSessionModeApi: "API de modo de sesiÃ³n",
      runtimeSwitchProviderNative: "Nativo del proveedor",
      modelsTitle: "Modelos",
      modelSelectionTitle: "SelecciÃ³n de modelo",
      freeformModelIdsTitle: "IDs de modelo libres",
      defaultModelTitle: "Modelo predeterminado",
      catalogModelListTitle: "Lista de modelos del catÃ¡logo",
      catalogModelListEmpty: "No hay modelos de catÃ¡logo disponibles",
      dynamicModelProbeTitle: "Sondeo dinÃ¡mico de modelos",
      dynamicModelProbeAuto: "AutomÃ¡tico",
      dynamicModelProbeStaticOnly: "Solo estÃ¡tico",
      nonAcpApplyScopeTitle: "Ãmbito de aplicaciÃ³n del modelo (sin ACP)",
      nonAcpApplyScopeSpawnOnly: "Aplicar al iniciar la sesiÃ³n",
      nonAcpApplyScopeNextPrompt: "Aplicar en el prÃ³ximo mensaje",
      acpApplyBehaviorTitle: "Comportamiento de aplicaciÃ³n del modelo (ACP)",
      acpApplyBehaviorSetModel: "Cambiar modelo en vivo",
      acpApplyBehaviorRestartSession: "Reiniciar sesiÃ³n",
        acpConfigOptionTitle: "ID de opciÃ³n de configuraciÃ³n del modelo ACP",
        cliConnectionTitle: "CLI y conexiÃ³n",
        targetMachineTitle: "MÃ¡quina de destino",
        detectedCliTitle: "CLI detectado",
        installSetupTitle: "InstalaciÃ³n / configuraciÃ³n",
        installInfoSeeSetupGuide: "Ver guÃ­a de configuraciÃ³n",
      installInfoUseProviderCliInstaller: "Usa el instalador CLI del proveedor",
      setup: {
        selectionFooter: "Elige uno o mÃ¡s proveedores y complÃ©talos uno por uno en la mÃ¡quina seleccionada.",
        startTitle: "Configurar proveedores",
        startDescription: "Pon los proveedores seleccionados en cola y completa la instalaciÃ³n y el inicio de sesiÃ³n en un Ãºnico flujo canÃ³nico.",
        queueTitle: "Cola de configuraciÃ³n de proveedores",
        queueDescription: ({ provider }: { provider: string }) => `Termina ${provider} y luego continÃºa con el siguiente proveedor de la cola.`,
        activeDescription: "Proveedor actual en la cola de configuraciÃ³n",
        activeStatus: "En curso",
        completedStatus: "Completado",
        skippedStatus: "Omitido",
        skipAction: "Omitir este proveedor",
        completedTitle: "ConfiguraciÃ³n del proveedor completada",
        completedDescription: "Has llegado al final de la cola de proveedores seleccionados.",
      },
      cliSourcePreference: {
        title: "Preferencia del origen de la CLI",
        subtitle:
          "Elige si Happier debe priorizar la CLI del sistema o la instalaciÃ³n gestionada cuando ambas existan.",
        options: {
          systemFirst: {
            title: "Priorizar instalaciÃ³n del sistema",
            subtitle: "Prioriza la CLI ya instalada en esta mÃ¡quina.",
          },
          managedFirst: {
            title: "Priorizar instalaciÃ³n gestionada",
            subtitle: "Prioriza la CLI instalada por Happier para este proveedor.",
          },
        },
      },
      cliInstaller: {
        installTitle: ({ provider }: { provider: string }) => `Instalar CLI de ${provider}`,
        reinstallTitle: ({ provider }: { provider: string }) => `Reinstalar CLI de ${provider}`,
        autoInstallUnavailable: "La instalaciÃ³n automÃ¡tica no estÃ¡ disponible para esta mÃ¡quina.",
        installSubtitle: "Instala la CLI del proveedor en la mÃ¡quina seleccionada (mejor esfuerzo).",
        reinstallSubtitle: "Vuelve a ejecutar el instalador del proveedor aunque la CLI ya estÃ© presente.",
        confirmInstallTitle: ({ provider }: { provider: string }) => `Â¿Instalar la CLI de ${provider}?`,
        confirmReinstallTitle: ({ provider }: { provider: string }) => `Â¿Reinstalar la CLI de ${provider}?`,
        confirmBody: ({ provider }: { provider: string }) =>
          `Esto ejecutarÃ¡ los comandos del instalador de ${provider} en la mÃ¡quina seleccionada. ContinÃºa solo si confÃ­as en el proveedor.`,
        confirmInstallConfirm: "Instalar",
        confirmReinstallConfirm: "Reinstalar",
        noMachineSelected: "No se seleccionÃ³ ninguna mÃ¡quina.",
        installNotSupported: "La instalaciÃ³n no estÃ¡ soportada en esta mÃ¡quina.",
        installFailed: "La instalaciÃ³n fallÃ³.",
        installed: "Instalado.",
        logPath: ({ logPath }: { logPath: string }) => `Log: ${logPath}`,
      },
      setupGuideUrlTitle: "URL de la guÃ­a de configuraciÃ³n",
      authentication: {
        title: "AutenticaciÃ³n",
        footer: "Revisa el estado de autenticaciÃ³n del CLI local e inicia sesiÃ³n cuando estÃ© disponible.",
        terminalTitle: "Terminal de inicio de sesiÃ³n del proveedor",
        logInTitle: "Iniciar sesiÃ³n",
        logInSubtitle: "Abre un terminal y ejecuta el flujo de inicio de sesiÃ³n del proveedor en esta mÃ¡quina.",
        reauthenticateTitle: "Volver a autenticar",
        reauthenticateSubtitle: "Abre un terminal y renueva el inicio de sesiÃ³n del proveedor en esta mÃ¡quina.",
        deviceCodeTitle: "Usar cÃ³digo de dispositivo",
        deviceCodeSubtitle: "AutentÃ­cate en una mÃ¡quina remota o sin interfaz mediante un cÃ³digo de dispositivo.",
        checkNowTitle: "Comprobar ahora",
        checkNowSubtitle: "Actualiza el estado de autenticaciÃ³n local detectado.",
        statusTitle: "Estado",
        loggedInAsTitle: "SesiÃ³n iniciada como",
        methodTitle: "MÃ©todo de autenticaciÃ³n",
        sourceTitle: "Origen de las credenciales",
        reasonTitle: "Problema",
        lastCheckedTitle: "Ãltima comprobaciÃ³n",
        stateUnknown: "Desconocido",
        stateLoggedIn: "Con sesiÃ³n iniciada",
        stateLoggedOut: "Con sesiÃ³n cerrada",
        methods: {
          apiKeyEnv: "Variable de entorno de clave API",
          authTokenEnv: "Variable de entorno del token de autenticaciÃ³n",
          credentialsFile: "Archivo de credenciales",
          oauthCli: "Inicio de sesiÃ³n OAuth del CLI",
          configFile: "Archivo de configuraciÃ³n",
          gcloudAdc: "Credenciales predeterminadas de la aplicaciÃ³n de Google Cloud",
          unknown: "Desconocido",
        },
        reasons: {
          missingCredentials: "Faltan credenciales",
          expired: "Credenciales caducadas",
          cliMissing: "CLI no instalado",
          probeFailed: "FallÃ³ la comprobaciÃ³n de estado",
          timeout: "La comprobaciÃ³n de estado agotÃ³ el tiempo",
          unsupported: "La autenticaciÃ³n local no es compatible",
          interactiveBlocked: "El inicio de sesiÃ³n interactivo estÃ¡ bloqueado",
          notConfigured: "No configurado",
        },
        sources: {
          environment: "Entorno",
          file: "Archivo",
          command: "Comando",
          mixed: "Mixto",
        },
      },
      connectedServiceTitle: "Servicio conectado",
      notFoundTitle: "Proveedor no encontrado",
	      notFoundSubtitle: "Este proveedor no tiene pantalla de configuraciÃ³n.",
	      noOptionsAvailable: "No hay opciones disponibles",
	      invalidNumber: "NÃºmero invÃ¡lido",
	    invalidJson: "JSON invÃ¡lido",
	    plugins: {
            claude: {
                title: "Claude Code",
                responseLocationOptions: {
                    app_and_terminal: { title: "App y terminal", subtitle: "Responde en la app Happier o en el terminal de Claude Code." },
                    app_only: { title: "Solicitudes en la app", subtitle: "Usa el flujo habitual de solicitudes de la app. Claude puede seguir aceptando respuestas en su terminal." },
                    terminal_only: { title: "Solo terminal", subtitle: "Responde en el terminal de Claude Code." },
                },
                sections: {
                    claudeModelDiscovery: {
                        title: "DetecciÃ³n de modelos",
                        footer: "Controla si Happier consulta a Anthropic quÃ© modelos estÃ¡n disponibles para la cuenta de Claude seleccionada."
                    },
                    claudeUnifiedTerminal: {
                        title: "Runtime de terminal unificado",
                        footer: "Cuando estÃ¡ activado, Happier envÃ­a los prompts a la misma sesiÃ³n de terminal de Claude Code en lugar de iniciar un ejecutor Agent SDK separado."
                    },
                    claudeCodeExperiments: {
                        title: "Experimentos de Claude Code",
                        footer: "Estos ajustes se aplican tanto a Claude local (terminal) como a Claude remoto (Agent SDK) iniciados por Happier."
                    },
                    claudeIdleReclaim: {
                        title: "Sesiones inactivas",
                        footer: "Tu prÃ³ximo prompt reanuda la misma sesiÃ³n de Claude y puede tardar un poco mÃ¡s. Se libera el estado en memoria. Las tareas en segundo plano, el trabajo programado y los puntos de control de archivos la mantienen activa. Las sesiones de terminal unificado siguen activas."
                    },
                    claudeRemoteSdk: {
                        title: "Runtime clÃ¡sico (respaldo Agent SDK)",
                        footer: "Usa la ruta Agent SDK cuando el runtime de terminal unificado estÃ© desactivado o no disponible."
                    }
                },
                fields: {
                    claudeDynamicModelProbeEnabled: {
                        title: "Detectar modelos disponibles",
                        subtitle: "Permite que Happier consulte a Anthropic con la cuenta de Claude seleccionada. DesactÃ­valo para usar el catÃ¡logo integrado de Happier sin leer las credenciales nativas de Claude Code."
                    },
                    claudeUnifiedTerminalEnabled: {
                        title: "Usar runtime de terminal unificado",
                        subtitle: "Controla Claude mediante la sesiÃ³n de terminal para que la UI y el terminal compartan una ejecuciÃ³n de Claude Code."
                    },
                    claudeUnifiedTerminalHost: {
                        title: "Host de terminal",
                        subtitle: "Elige cÃ³mo Happier aloja la sesiÃ³n de terminal compartida de Claude.",
                        options: {
                            auto: {
                                title: "AutomÃ¡tico",
                                subtitle: "Usa tmux cuando estÃ© disponible; si no, usa el zellij incluido."
                            },
                            tmux: {
                                title: "tmux",
                                subtitle: "Usa la instalaciÃ³n de tmux del sistema."
                            },
                            zellij: {
                                title: "zellij",
                                subtitle: "Usa el host zellij incluido con Happier."
                            }
                        }
                    },
                    claudeUnifiedTerminalQuestionResponseLocation: {
                        title: "Responder preguntas",
                        subtitle: "Elige dÃ³nde responder preguntas durante las sesiones de terminal unificado."
                    },
                    claudeUnifiedTerminalPermissionResponseLocation: {
                        title: "Aprobar solicitudes de permiso",
                        subtitle: "Elige dÃ³nde aprobar solicitudes de permiso durante las sesiones de terminal unificado."
                    },
                    claudeUnifiedTerminalResumeChoice: {
                        title: "Reanudacion de sesiones grandes",
                        subtitle: "Elige como responde Happier cuando Claude pregunta como reanudar una sesion grande.",
                        options: {
                            ask_every_time: {
                                title: "Preguntar cada vez",
                                subtitle: "Muestra una accion de usuario en la sesion cada vez que Claude lo pida."
                            },
                            resume_from_summary: {
                                title: "Reanudar desde el resumen",
                                subtitle: "Usa el resumen de Claude para reanudar sesiones grandes mas rapido."
                            },
                            resume_full_session: {
                                title: "Reanudar sesion completa",
                                subtitle: "Carga todo el contexto de la sesion cuando Claude ofrezca la opcion."
                            }
                        }
                    },
                    claudeUnifiedTerminalWorkspaceTrust: {
                        title: "Confianza del espacio de trabajo",
                        subtitle: "Elige cÃ³mo responde Happier cuando Claude pregunta si debe confiar en un espacio de trabajo.",
                        options: {
                            ask_every_time: {
                                title: "Preguntar siempre",
                                subtitle: "Muestra en la sesiÃ³n la pregunta exacta sobre la confianza del espacio de trabajo."
                            },
                            always_trust_happier_workspaces: {
                                title: "Confiar siempre en los espacios de trabajo de Happier",
                                subtitle: "ConfÃ­a en la solicitud actual de Claude recuperada para los espacios de trabajo abiertos por Happier."
                            },
                            always_reject_happier_workspaces: {
                                title: "Rechazar siempre los espacios de trabajo de Happier",
                                subtitle: "Rechaza la solicitud actual de Claude recuperada para los espacios de trabajo abiertos por Happier."
                            }
                        }
                    },
                    claudeCodeIncludeInNativeHistory: {
                        title: "Mostrar sesiones en Claude Code",
                        subtitle: "Usar la atribuciÃ³n de Happier para nuevas sesiones de Claude, incluidas las del Agent SDK. Desactivado conserva los valores predeterminados."
                    },
                    claudeCodeExperimentalAgentTeamsEnabled: {
                        title: "Forzar activaciÃ³n de Agent Teams",
                        subtitle: "Activa Agent Teams experimental de Claude Code (enjambre de agentes) en todas las sesiones de Claude iniciadas por Happier."
                    },
                    claudeRemoteIdleReclaimEnabled: {
                        title: "Liberar procesos inactivos de Claude",
                        subtitle: "Libera memoria tras un periodo sin actividad. Desactivado por defecto."
                    },
                    claudeRemoteIdleReclaimTimeoutMinutes: {
                        title: "Tiempo de inactividad (minutos)",
                        subtitle: "Elige cuÃ¡nto tiempo permanece preparada una sesiÃ³n remota de Claude con esta opciÃ³n activada."
                    },
                    claudeRemoteAgentSdkEnabled: {
                        title: "Usar respaldo Agent SDK",
                        subtitle: "Cuando el runtime de terminal unificado estÃ¡ desactivado, enruta las sesiones de Claude controladas por Happier a travÃ©s del Agent SDK."
                    },
                    claudeRemoteDebugEnabled: {
                        title: "Modo debug",
                        subtitle: "Activa los logs de depuraciÃ³n de Claude Code (equivalente a --debug)."
                    },
                    claudeRemoteVerboseEnabled: {
                        title: "Detallado",
                        subtitle: "Activa el registro verboso (equivalente a --verbose)."
                    },
                    claudeRemoteDebugCategories: {
                        title: "CategorÃ­as de debug",
                        subtitle: "Filtro opcional de categorÃ­as. Si estÃ¡ vacÃ­o, Claude registra todas las categorÃ­as de debug.",
                        options: {
                            api: {
                                title: "API",
                                subtitle: "Solicitudes y respuestas HTTP/API."
                            },
                            mcp: {
                                title: "MCP",
                                subtitle: "Conexiones de servidores MCP y trÃ¡fico de herramientas."
                            },
                            hooks: {
                                title: "Hooks",
                                subtitle: "Ciclo de vida de hooks y ejecuciÃ³n de comandos."
                            },
                            file: {
                                title: "Archivos",
                                subtitle: "Operaciones del sistema de archivos y helpers."
                            },
                            '1p': {
                                title: "1p",
                                subtitle: "CategorÃ­a interna first-party."
                            }
                        }
                    },
                    claudeRemoteSettingSourcesV2: {
                        title: "Fuentes de ajustes",
                        subtitle: "Controla quÃ© ajustes de Claude se cargan.",
                        options: {
                            user: {
                                title: "Usuario",
                                subtitle: "Carga la configuraciÃ³n global de usuario de Claude."
                            },
                            project: {
                                title: "Proyecto",
                                subtitle: "Carga la configuraciÃ³n del repositorio (incluido CLAUDE.md)."
                            },
                            local: {
                                title: "Local",
                                subtitle: "Carga anulaciones solo locales."
                            }
                        }
                    },
                    claudeLocalPermissionBridgeEnabled: {
                        title: "Experimental: puente de permisos local",
                        subtitle: "EnvÃ­a a Happier las solicitudes de permiso de las sesiones locales clÃ¡sicas de Claude. Las sesiones de terminal unificado usan las opciones de respuesta anteriores."
                    },
                    claudeLocalPermissionBridgeWaitIndefinitely: {
                        title: "Mantener solicitudes abiertas hasta responder",
                        subtitle: "Cuando estÃ¡ activado, Happier mantiene las solicitudes de permiso local de Claude pendientes hasta que las apruebes o rechaces desde la interfaz."
                    },
                    claudeLocalPermissionBridgeTimeoutSeconds: {
                        title: "Tiempo de espera opcional de permisos (segundos)",
                        subtitle: "Solo se usa cuando la espera indefinida estÃ¡ desactivada. Tras este tiempo, Happier vuelve al prompt del terminal de Claude."
                    },
                    claudeRemoteEnableFileCheckpointing: {
                        title: "Checkpoints de archivos + /rewind",
                        subtitle: "Activa checkpoints de archivos y /rewind (solo archivos; no rebobina la conversaciÃ³n). Usa /checkpoints para listar y /rewind --confirm para aplicar (mÃ¡s sobrecarga)."
                    },
                    claudeRemoteMaxThinkingTokens: {
                        title: "MÃ¡ximo de tokens de razonamiento",
                        subtitle: "Limita el presupuesto interno de razonamiento de Claude (null = predeterminado)."
                    },
                    claudeRemoteDisableTodos: {
                        title: "Desactivar TODOs",
                        subtitle: "Evita que Claude cree elementos TODO en modo remoto."
                    },
                    claudeRemoteStrictMcpServerConfig: {
                        title: "ConfiguraciÃ³n estricta de servidor MCP",
                        subtitle: "Falla si alguna configuraciÃ³n de servidor MCP no es vÃ¡lida."
                    },
                    claudeRemoteAdvancedOptionsJson: {
                        title: "Opciones avanzadas (JSON)",
                        subtitle: "Anulaciones avanzadas del Agent SDK para usuarios expertos (validadas en cliente)."
                    }
                }
            },
            opencode: {
                title: "OpenCode",
                sections: {
                    cliGeneration: {
                        title: "VersiÃ³n de OpenCode",
                        footer: "AutomÃ¡tico prefiere opencode, recurre a opencode2 y detecta la API del servidor despuÃ©s del inicio. Estable siempre selecciona opencode, pero igualmente detecta V1 o V2. V2 prefiere opencode2 y, si no estÃ¡ disponible, usa opencode con V2 seleccionado. Las herramientas MCP de Happier funcionan con V2 en modo ACP; su API de servidor aÃºn no admite registro MCP dinÃ¡mico."
                    },
                    backendMode: {
                        title: "Modo de backend",
                        footer: "El modo servidor desbloquea preguntas y bifurcaciÃ³n nativa. El modo ACP es una alternativa heredada."
                    },
                    server: {
                        title: "ConexiÃ³n del servidor",
                        footer: "DÃ©jalo vacÃ­o para usar el ciclo de vida del servidor OpenCode gestionado por Happier. Define una URL http(s) absoluta para conectarte a un servidor OpenCode existente."
                    }
                },
                fields: {
                    opencodeCliGeneration: {
                        title: "GeneraciÃ³n de CLI",
                        subtitle: "Elige quÃ© comando de OpenCode instalado inicia Happier.",
                        options: {
                            auto: { title: "AutomÃ¡tico (recomendado)", subtitle: "Prefiere opencode y recurre a opencode2." },
                            stable: { title: "Estable", subtitle: "Inicia siempre opencode y detecta la API despuÃ©s del inicio." },
                            v2: { title: "V2", subtitle: "Prefiere opencode2; si no estÃ¡ disponible, inicia opencode con V2 seleccionado." }
                        }
                    },
                    opencodeBackendMode: {
                        title: "Modo de backend de OpenCode",
                        subtitle: "Elige el backend de integraciÃ³n.",
                        options: {
                            server: {
                                title: "Servidor (recomendado)",
                                subtitle: "Usa las API de servidor de OpenCode para obtener mÃ¡s funciones y fiabilidad."
                            },
                            acp: {
                                title: "ACP (heredado)",
                                subtitle: "Enruta OpenCode mediante ACP; ofrece menos funciones."
                            }
                        }
                    },
                    opencodeServerBaseUrl: {
                        title: "URL de servidor OpenCode existente",
                        subtitle: "AnulaciÃ³n opcional para un servidor OpenCode gestionado por el usuario."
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
                        title: "CLI de Cursor",
                        footer: "Usa un binario de Cursor especÃ­fico cuando la detecciÃ³n automÃ¡tica no sea suficiente. Happier prefiere cursor-agent y puede usar agent como alternativa cuando estÃ© activado."
                    }
                },
                fields: {
                    cursorBinaryPath: {
                        title: "Ruta del binario de Cursor",
                        subtitle: "Ruta absoluta opcional a cursor-agent o agent."
                    },
                    cursorApiEndpoint: {
                        title: "Endpoint de la API de Cursor",
                        subtitle: "AnulaciÃ³n opcional del endpoint de la API de Cursor Agent."
                    },
                    cursorAgentFallbackEnabled: {
                        title: "Permitir alternativa agent",
                        subtitle: "Usa el comando agent cuando cursor-agent no estÃ© disponible."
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
	            title: "Modo de enrutamiento",
	            footer: "Elige cÃ³mo se enruta Codex. App Server es la opciÃ³n predeterminada recomendada. El cambio local/remoto y la reanudaciÃ³n funcionan con App Server; ACP sigue disponible como fallback heredado.",
	          },
	          installOverrides: {
	            title: "Anulaciones de la fuente de instalaciÃ³n",
	            footer: "Opcional. DÃ©jalo vacÃ­o para usar las fuentes de instalaciÃ³n predeterminadas.",
	          },
	        },
	        fields: {
	          codexReasoningSummaries: {
	              title: "ResÃºmenes del razonamiento",
	              footer: "Controla si Codex genera resÃºmenes, independientemente de su visualizaciÃ³n en la conversaciÃ³n. Se aplica al iniciar o reanudar una sesiÃ³n. La disponibilidad depende del modelo.",
	              generation: "GeneraciÃ³n",
	              options: {
	                  default: "Usa tu configuraciÃ³n de Codex o el valor predeterminado del modelo.",
	                  enabled: "Solicita resÃºmenes si el modelo los admite.",
	                  disabled: "No generes resÃºmenes del razonamiento.",
	              },
	          },
	          codexBackendMode: {
	            title: "Modo de enrutamiento de Codex",
	            subtitle: "Selecciona App Server, ACP o MCP.",
	            options: {
	              appServer: {
	                title: "Servidor de la app",
	                subtitle: "Modo oficial recomendado de Codex app-server",
	              },
	              acp: {
	                title: "ACP",
	                subtitle: "Enruta Codex a travÃ©s de ACP (codex-acp)",
	              },
	              mcp: {
	                title: "MCP",
	                subtitle: "Modo MCP predeterminado de Codex",
	              },
	            },
	          },
	        },
	      },
	    },
	  },

  workspaceCockpit: {
    openCockpit: 'Abrir cockpit',
    openClassicView: 'Abrir vista clÃ¡sica',
    tabs: 'PestaÃ±as',
    previousSession: 'SesiÃ³n anterior',
    nextSession: 'SesiÃ³n siguiente',
    sessionPosition: ({ position, total }: { position: number; total: number }) => position + ' de ' + total,
    switchedToSession: ({ name, position, total }: { name: string; position: number; total: number }) => 'Has cambiado a ' + name + ', ' + position + ' de ' + total,
  },

  settingsAppearance: {
    tabBarAppearance: {
      sideRailTitle: "PestaÃ±as en la barra lateral",
      sideRailSubtitle: "Desactiva esta opciÃ³n para usar la barra de pestaÃ±as de Happier y sus gestos de deslizamiento.",
      title: 'Barra de pestaÃ±as',
      footer: 'Personaliza la barra de pestaÃ±as inferior.',
      showLabels: 'Mostrar etiquetas de pestaÃ±as',
      size: 'TamaÃ±o de la barra de pestaÃ±as',
      sizeCompact: 'Compacto',
      sizeRegular: 'Normal',
      sizeLarge: 'Grande',
    },
    glass: {
      title: 'Superficies de vidrio',
      footer: 'Usa un material de desenfoque translÃºcido para las superficies de vidrio flotantes: la barra de pestaÃ±as, el botÃ³n para ir al final y mÃ¡s.',
      enable: 'Desenfoque de vidrio',
      intensity: 'Intensidad del desenfoque',
      intensityLight: 'Ligera',
      intensityRegular: 'Normal',
      intensityStrong: 'Fuerte',
      composer: 'Compositor de vidrio',
      composerHint: 'Combina con la barra de pestaÃ±as â usa su color de superficie y proyecta una sombra para el compositor de mensajes.',
    },
    tabBarBadges: {
      title: 'Insignias de la barra de pestaÃ±as',
      footer: 'Elige quÃ© insignias aparecen en la barra de pestaÃ±as inferior.',
      gitTitle: 'Insignia de la pestaÃ±a Git',
      gitChangedFiles: 'Archivos modificados',
      gitDiffLines: 'LÃ­neas aÃ±adidas y eliminadas',
      gitOff: 'Desactivado',
    },
    ...settingsAppearanceTranslationExtension,
    // Appearance settings screen
    theme: "Tema",
    themeDescription: "Elige tu esquema de colores preferido",
    themeOptions: {
      adaptive: "Adaptativo",
      light: "Claro",
      dark: "Oscuro",
    },
    themeDescriptions: {
      adaptive: "Seguir configuraciÃ³n del sistema",
      light: "Usar siempre tema claro",
      dark: "Usar siempre tema oscuro",
    },
    display: "Pantalla",
    displayDescription: "Controla diseÃ±o y espaciado",
    contentWidth: "Ancho del contenido",
    contentWidthDescription:
      "Elige hasta quÃ© ancho puede crecer el contenido principal",
    contentWidthOptions: {
      compact: "Compacto",
      compactDescription: "MantÃ©n el contenido principal limitado a 850 px",
      medium: "Medio",
      mediumDescription: "Permite que el contenido principal llegue a 960 px",
      full: "Ancho completo",
      fullDescription: "Usa el ancho disponible de la ventana",
    },
    feedback: "Respuesta",
    haptics: "Respuesta hÃ¡ptica",
    hapticsDescription: "Usa la respuesta tÃ¡ctil para las acciones y la reordenaciÃ³n en este dispositivo.",
    backdropBlur: "Desenfoque de fondo",
    backdropBlurDescription:
      "Usa desenfoque de fondo detrÃ¡s de modales y menÃºs. DesactÃ­valo para mejorar el rendimiento del navegador.",
    multiPanePanels: "Paneles derechos",
    multiPanePanelsDescription:
      "Muestra paneles laterales redimensionables para archivos y control de cÃ³digo fuente (web/tablet)",
    sessionsRightPaneDefaultOpen:
      "Mostrar siempre la barra lateral derecha en las sesiones",
    sessionsRightPaneDefaultOpenDescription:
      "Abrir automÃ¡ticamente la barra lateral derecha al entrar en una sesiÃ³n (web/tablet)",
    detailsPaneTabsBehavior: "PestaÃ±as del editor",
    detailsPaneTabsBehaviorDescription:
      "Elige cÃ³mo se comportan las pestaÃ±as de archivos en el panel del editor",
    detailsPaneTabsBehaviorOptions: {
      preview: "PestaÃ±a de vista previa",
      persistent: "PestaÃ±as persistentes",
    },
    inlineToolCalls: "Llamadas a herramientas en lÃ­nea",
    inlineToolCallsDescription:
      "Mostrar llamadas a herramientas directamente en mensajes de chat",
    expandTodoLists: "Expandir listas de tareas",
    expandTodoListsDescription:
      "Mostrar todas las tareas en lugar de solo cambios",
    showLineNumbersInDiffs: "Mostrar nÃºmeros de lÃ­nea en diferencias",
    showLineNumbersInDiffsDescription:
      "Mostrar nÃºmeros de lÃ­nea en diferencias de cÃ³digo",
    showLineNumbersInToolViews:
      "Mostrar nÃºmeros de lÃ­nea en vistas de herramientas",
    showLineNumbersInToolViewsDescription:
      "Mostrar nÃºmeros de lÃ­nea en diferencias de vistas de herramientas",
    chatCodeBlocks: {
        title: 'Bloques de cÃ³digo del chat',
        showWrapControls: 'Mostrar controles de ajuste de lÃ­nea',
        showWrapControlsDescription: 'Mostrar un botÃ³n de ajuste de lÃ­nea en cada bloque de cÃ³digo del chat',
        wrapByDefault: 'Ajustar lÃ­neas de forma predeterminada',
        wrapByDefaultDescription: 'Ajustar las lÃ­neas largas del cÃ³digo del chat, salvo que elijas otra opciÃ³n para un bloque',
    },
    wrapLinesInDiffs: "Ajustar lÃ­neas en vistas de cÃ³digo",
    wrapLinesInDiffsDescription:
      "Ajustar lÃ­neas largas en vistas previas de cÃ³digo y editores en lugar de desplazarse horizontalmente",
    alwaysShowContextSize: "Mostrar siempre tamaÃ±o del contexto",
    alwaysShowContextSizeDescription:
      "Mostrar uso del contexto incluso cuando no estÃ© cerca del lÃ­mite",
    agentInputActionBarLayout: "Barra de acciones de entrada",
    agentInputActionBarLayoutDescription:
      "Elige cÃ³mo se muestran los chips de acciÃ³n encima del campo de entrada",
    agentInputActionBarLayoutOptions: {
      auto: "AutomÃ¡tico",
      wrap: "Ajustar",
      scroll: "Desplazable",
      collapsed: "ContraÃ­do",
    },
    agentInputChipDensity: "Densidad de chips de acciÃ³n",
    agentInputChipDensityDescription:
      "Elige si los chips de acciÃ³n muestran etiquetas o Ã­conos",
    agentInputChipDensityOptions: {
      auto: "AutomÃ¡tico",
      labels: "Etiquetas",
      icons: "Solo Ã­conos",
    },
    loadingIndicator: "Indicador de carga",
    loadingIndicatorStyle: "Estilo",
    loadingIndicatorDescription: "CÃ³mo se ven los indicadores mientras hay trabajo en curso",
    loadingIndicatorFooter: "Con Reducir movimiento activado, los estilos de puntos se quedan quietos y se desvanecen suavemente, y el Anillo clÃ¡sico deja de girar.",
    loadingIndicatorOptions: {
      wave: "Ola",
      handwritten: "Manuscrito",
      buildAndRelease: "Construir y soltar",
      relay: "Relevo",
      twinStems: "Tallos gemelos",
      slowBreath: "RespiraciÃ³n lenta",
      starfield: "Campo de estrellas",
      sweep: "Barrido",
      radar: "Radar",
      ripple: "Onda",
      aurora: "Aurora",
      hWave: "H Â· Ola",
      hHandwritten: "H Â· Manuscrito",
      hBuildAndRelease: "H Â· Construir y soltar",
      hRelay: "H Â· Relevo",
      hTwinStems: "H Â· Tallos gemelos",
      hSlowBreath: "H Â· RespiraciÃ³n lenta",
      hStarfield: "H Â· Campo de estrellas",
      hSweep: "H Â· Barrido",
      hRadar: "H Â· Radar",
      hRipple: "H Â· Onda",
      hAurora: "H Â· Aurora",
      classicRing: "Anillo clÃ¡sico",
    },
    loadingIndicatorSpeed: "Velocidad",
    loadingIndicatorSpeedDescription: "Lo rÃ¡pido que la luz recorre los puntos",
    loadingIndicatorSpeedOptions: {
      slow: "Lenta",
      normal: "Normal",
      fast: "RÃ¡pida",
    },
    loadingIndicatorPause: "Pausa",
    loadingIndicatorPauseDescription: "CuÃ¡nto descansan los puntos antes de cada ciclo",
    loadingIndicatorPauseOptions: {
      none: "Ninguna",
      short: "Corta",
      long: "Larga",
    },
    loadingIndicatorPauseUnavailable: "Este estilo se repite sin descanso.",
    loadingIndicatorSpeedUnavailable: "El anillo clÃ¡sico gira a su propio ritmo fijo.",
    avatarStyle: "Estilo de avatar",
    avatarStyleDescription: "Elige la apariencia del avatar de sesiÃ³n",
    avatarOptions: {
      pixelated: "Pixelado",
      gradient: "Gradiente",
      brutalist: "Brutalista",
      meshGradient: "Degradado de malla",
      meshGradientOrganic: "Degradado de malla: orgÃ¡nico",
      meshGradientRows: "Degradado de malla: filas",
      meshGradientColumns: "Degradado de malla: columnas",
      meshGradientDiagonal: "Degradado de malla: diagonal",
      meshGradientOval: "Degradado de malla: ovalado",
      meshGradientWaves: "Degradado de malla: ondas",
      meshGradientSoftNoise: "Degradado de malla: ruido suave",
      photoGradient: "Degradado en capas",
      photoGradientRows: "Degradado en capas: filas",
      photoGradientColumns: "Degradado en capas: columnas",
      photoGradientDiagonal: "Degradado en capas: diagonal",
      photoGradientWaves: "Degradado en capas: ondas",
      photoGradientOval: "Degradado en capas: Ã³valo",
      photoGradientValueNoise: "Degradado en capas: ruido suave",
      photoGradientVoronoi: "Degradado en capas: celdas",
      photoGradientMeshGrid: "Degradado en capas: cuadrÃ­cula",
    },
    showFlavorIcons: "Mostrar Ã­conos de proveedor de IA",
    showFlavorIconsDescription:
      "Mostrar Ã­conos del proveedor de IA en los avatares de sesiÃ³n",
    compactSessionView: "Vista compacta de sesiones",
    compactSessionViewDescription:
      "Mostrar sesiones activas en un diseÃ±o mÃ¡s compacto",
    compactSessionViewMinimal: "Vista compacta mÃ­nima",
    compactSessionViewMinimalDescription:
      "Usa el diseÃ±o de fila de sesiÃ³n mÃ¡s estrecho",
    text: "Texto",
    textDescription: "Ajusta el tamaÃ±o del texto en la app",
    textSize: "TamaÃ±o del texto",
    textSizeDescription: "Haz el texto mÃ¡s grande o mÃ¡s pequeÃ±o",
    textSizeOptions: {
      xxsmall: "Muy muy pequeÃ±o",
      xsmall: "Muy pequeÃ±o",
      small: "PequeÃ±o",
      default: "Predeterminado",
      large: "Grande",
      xlarge: "Muy grande",
      xxlarge: "Muy muy grande",
    },
    itemDensity: "Densidad de elementos",
    itemDensityDescription: "Elige el tamaÃ±o de las filas de listas y ajustes en toda la app",
    itemDensityOptions: {
      comfortable: "Predeterminada",
      comfortableDescription: "Usa el tamaÃ±o y espaciado estÃ¡ndar de las filas",
      cozy: "Intermedia",
      cozyDescription: "Usa filas un poco mÃ¡s compactas sin llegar al diseÃ±o compacto",
      compact: "Compacta",
      compactDescription: "Muestra mÃ¡s filas en pantalla con menos espaciado",
    },
  },

  settingsChannelBridges: {
    unsupported: "Los puentes de canales no estÃ¡n disponibles en este entorno.",
    enableInFeatures: "Activar puentes de canales",
    enableInFeaturesSubtitle: "Los puentes de canales son experimentales y estÃ¡n desactivados por defecto.",
    description: "Los puentes de canales te permiten adjuntar chats externos (Telegram) a las sesiones y reenviar mensajes al agente.",
    telegramTitle: "Telegram",
    telegramFooter: "Configura Telegram mediante la CLI y luego gestiona las vinculaciones en Telegram con /sessions, /attach, /detach, /help.",
  },

  settingsFeatures: {
    // Features settings screen
    experiments: "Experimentos",
    experimentsDescription:
      "Habilitar caracterÃ­sticas experimentales que aÃºn estÃ¡n en desarrollo. Estas caracterÃ­sticas pueden ser inestables o cambiar sin aviso.",
    experimentalFeatures: "CaracterÃ­sticas experimentales",
    experimentalFeaturesEnabled: "CaracterÃ­sticas experimentales habilitadas",
    experimentalFeaturesDisabled: "Usando solo caracterÃ­sticas estables",
    experimentalOptions: "Opciones experimentales",
    experimentalOptionsDescription:
      "Elige quÃ© funciones experimentales estÃ¡n activadas.",
    localTogglesTitle: "Funciones",
    localTogglesFooter:
      "Interruptores locales por funciÃ³n (independientes del soporte del servidor).",
    featureDiagnostics: {
      title: "DiagnÃ³sticos de funciones",
      footer:
        "Decisiones de funciones resueltas (polÃ­tica de build, polÃ­tica local, sondeos de daemon/servidor y alcance).",
      decisionUnknown: "desconocido",
      decisionEnabled: "habilitado",
      decisionBlocked: ({
        state,
        blockedBy,
        code,
      }: {
        state: string;
        blockedBy: string | null;
        code: string;
      }) => `${state} (bloqueadoPor=${blockedBy ?? "null"}, cÃ³digo=${code})`,
    },
        expAutomations: "Automatizaciones",
        expAutomationsSubtitle: "Habilitar interfaz de automatizaciones y programaciÃ³n",
        expExecutionRuns: "Ejecuciones",
      expExecutionRunsSubtitle:
        "Habilitar superficies de control para ejecuciones (subagentes / revisiones)",
      expAttachmentsUploads: "Subida de adjuntos",
      expAttachmentsUploadsSubtitle:
        "Habilitar la subida de archivos/imÃ¡genes para que el agente pueda leerlos desde el disco",
      expUsageReporting: "Informe de uso",
    expUsageReportingSubtitle: "Habilitar pantallas de uso y reporte de tokens",
    expScmOperations: "Operaciones de control de versiones",
    expScmOperationsSubtitle:
      "Habilitar operaciones de escritura experimentales de control de versiones (stage/commit/push/pull)",
      expFilesReviewComments: "Comentarios de revisiÃ³n de archivos",
      expFilesReviewCommentsSubtitle:
        "AÃ±ade comentarios de revisiÃ³n por lÃ­nea desde las vistas de archivo y diff, y luego envÃ­alos como un mensaje estructurado",
      expFilesDiffSyntaxHighlighting: "Resaltado de sintaxis en diffs",
      expFilesDiffSyntaxHighlightingSubtitle:
        "Habilita el resaltado de sintaxis en diffs y vistas de cÃ³digo (con lÃ­mites de rendimiento)",
      expFilesAdvancedSyntaxHighlighting: "Resaltado de sintaxis avanzado",
      expFilesAdvancedSyntaxHighlightingSubtitle:
        "Usa un resaltado mÃ¡s pesado y de mayor fidelidad (solo web, puede ser mÃ¡s lento)",
      expFilesEditor: "Editor de archivos integrado",
      expFilesEditorSubtitle:
        "Habilita editar archivos directamente desde el explorador de archivos (Monaco en web/escritorio, CodeMirror en nativo)",
      expMarkdownRichEditor: "Editor Markdown enriquecido",
      expMarkdownRichEditorSubtitle:
        "Habilita un editor enriquecido (WYSIWYG) para archivos Markdown en el editor de archivos, con respaldo sin formato cuando sea necesario",
      expEmbeddedTerminal: "Terminal integrado",
      expEmbeddedTerminalSubtitle:
        "Abre un terminal real dentro de las sesiones.",
      expSessionType: "Selector de tipo de sesiÃ³n",
    expSessionTypeSubtitle:
      "Mostrar el selector de tipo de sesiÃ³n (simple vs worktree)",
      expZen: "Modo Zen",
    expZenSubtitle: "Habilitar la entrada de navegaciÃ³n Zen",
      expVoiceAuthFlow: "Flujo de autenticaciÃ³n de voz",
    expVoiceAuthFlowSubtitle:
      "Usar flujo autenticado de token de voz (con paywall)",
    voice: "Voz",
    voiceSubtitle: "Activar funciones de voz",
      expVoiceAgent: "Agente de voz",
      expVoiceAgentSubtitle:
        "Habilitar superficies de agente de voz respaldadas por daemon (requiere ejecuciones)",
      expConnectedServices: "Servicios conectados",
      expConnectedServicesSubtitle:
        "Habilitar configuraciÃ³n de servicios conectados y vinculaciones de sesiÃ³n",
      expConnectedServicesQuotas: "Cuotas de servicios conectados",
      expConnectedServicesQuotasSubtitle:
        "Mostrar insignias de cuota y medidores de uso para servicios conectados",
      expChannelBridges: "Puentes de canal",
      expChannelBridgesSubtitle: "Conecta Telegram y otros canales de chat a sesiones de Happier (experimental)",
      expMemorySearch: "BÃºsqueda de memoria",
      expMemorySearchSubtitle:
        "Habilitar pantallas y ajustes de bÃºsqueda de memoria local",
    expSessionsDirect: "Sesiones directas",
    expSessionsDirectSubtitle: "Muestra y abre en la barra lateral sesiones directas respaldadas por el proveedor",
    expSessionsFolders: "Carpetas de sesiones",
    expSessionsFoldersSubtitle: "Organiza las sesiones Happier de la barra lateral en carpetas de espacio de trabajo",
    expPetsCompanion: "Mascotas",
    expPetsCompanionSubtitle: "Activa las superficies de compaÃ±Ã­a de Blink y la selecciÃ³n local de mascotas",
    expFriends: "Amigos",
    expFriendsSubtitle: "Activa las funciones de amigos (pestaÃ±a Bandeja de entrada y compartir sesiones)",
    webFeatures: "CaracterÃ­sticas web",
    webFeaturesDescription:
      "CaracterÃ­sticas disponibles solo en la versiÃ³n web de la aplicaciÃ³n.",
    enterToSend: "Enter para enviar",
    enterToSendEnabled:
      "Presiona Enter para enviar (Shift+Enter para una nueva lÃ­nea)",
    enterToSendDisabled: "Enter inserta una nueva lÃ­nea",
      historyScope: "Historial de mensajes",
      historyScopePerSession: "Recorrer el historial por sesiÃ³n",
      historyScopeGlobal: "Recorrer el historial en todas las sesiones",
      historyScopeModalTitle: "Historial de mensajes",
      historyScopeModalMessage:
        "Elige si Flecha arriba/Flecha abajo recorre solo los mensajes enviados en esta sesiÃ³n, o en todas las sesiones.",
      historyScopePerSessionOption: "Por sesiÃ³n",
      historyScopeGlobalOption: "Global (todos)",
      commandPalette: "Paleta de comandos",
      commandPaletteEnabled: "Usa el atajo para abrir",
      commandPaletteDisabled: "Acceso rÃ¡pido a comandos deshabilitado",
      hideInactiveSessions: "Ocultar sesiones inactivas",
      hideInactiveSessionsSubtitle: "Muestra solo los chats activos en tu lista",
      hiddenInactiveSessionsEmptyStateTitle: "No hay sesiones activas ahora mismo",
      hiddenInactiveSessionsEmptyStateSubtitle: "Las sesiones inactivas estÃ¡n ocultas en esta lista",
      hiddenInactiveSessionsSectionTitle: "Sesiones inactivas",
      hiddenInactiveSessionsSectionSubtitle: "Ocultas en la lista principal porque allÃ­ solo se muestran los chats activos",
    sessionListGroupGitWorktrees: "Agrupar worktrees de Git por repositorio",
    sessionListGroupGitWorktreesSubtitle: "MantÃ©n juntas las sesiones del mismo repositorio. Desactiva esta opciÃ³n para agrupar por directorio.",
    sessionListActiveGrouping: "AgrupaciÃ³n de sesiones activas",
    sessionListActiveGroupingSubtitle:
      "Elige cÃ³mo se agrupan las sesiones activas en la barra lateral",
    sessionListInactiveGrouping: "AgrupaciÃ³n de sesiones inactivas",
    sessionListInactiveGroupingSubtitle:
      "Elige cÃ³mo se agrupan las sesiones inactivas en la barra lateral",
    sessionListGrouping: {
      projectTitle: "Proyecto",
      projectSubtitle: "Agrupa sesiones por mÃ¡quina + ruta",
      dateTitle: "Fecha",
      dateSubtitle: "Agrupa sesiones por la fecha de la Ãºltima actividad",
    },
    groupInactiveSessionsByProject: "Agrupar sesiones inactivas por proyecto",
    groupInactiveSessionsByProjectSubtitle:
      "Organiza los chats inactivos por proyecto",
      environmentBadge: "Insignia de entorno",
      environmentBadgeSubtitle:
        "Mostrar una pequeÃ±a insignia junto al tÃ­tulo Happier indicando el entorno actual de la app",
    enhancedSessionWizard: "Asistente de sesiÃ³n mejorado",
    enhancedSessionWizardEnabled: "Lanzador de sesiÃ³n con perfil activo",
    enhancedSessionWizardDisabled: "Usando el lanzador de sesiÃ³n estÃ¡ndar",
    profiles: "Perfiles de IA",
    profilesEnabled: "SelecciÃ³n de perfiles habilitada",
    profilesDisabled: "SelecciÃ³n de perfiles deshabilitada",
    pickerSearch: "BÃºsqueda en selectores",
    pickerSearchSubtitle:
      "Mostrar un campo de bÃºsqueda en los selectores de mÃ¡quina y ruta",
    machinePickerSearch: "BÃºsqueda de mÃ¡quinas",
    machinePickerSearchSubtitle:
      "Mostrar un campo de bÃºsqueda en los selectores de mÃ¡quinas",
    pathPickerSearch: "BÃºsqueda de rutas",
    pathPickerSearchSubtitle:
      "Mostrar un campo de bÃºsqueda en los selectores de rutas",
  },

  errors: {
    quotaRefreshFailed: "No se pudo actualizar el uso. Vuelve a intentarlo.",
    quotaRefreshRetryAt: ({ time }: { time: string }) => `No se pudo actualizar el uso. IntÃ©ntalo de nuevo despuÃ©s de ${time}.`,
    machineRpcDecryptionFailed: "No se pueden descifrar los datos de esta mÃ¡quina. Inicia sesiÃ³n con la clave de cuenta correspondiente e intÃ©ntalo de nuevo.",
    machineRpcContextUnavailable: "La conexiÃ³n con esta mÃ¡quina no estÃ¡ disponible. Actualiza tus mÃ¡quinas e intÃ©ntalo de nuevo.",
    networkError: "Error de conexiÃ³n",
    serverError: "Error del servidor",
    unknownError: "Error desconocido",
    connectionTimeout: "Se agotÃ³ el tiempo de conexiÃ³n",
    authenticationFailed: "FallÃ³ la autenticaciÃ³n",
    permissionDenied: "Permiso denegado",
    permissionDeniedReadOnlyMode: "Denegado por el modo Solo lectura (las acciones de escritura estÃ¡n denegadas).",
    permissionCanceled: "Permiso cancelado",
    permissionCanceledSessionInactive: "La sesiÃ³n estÃ¡ inactiva â no se puede aprobar esta solicitud de permiso.",
      fileNotFound: "Archivo no encontrado",
      invalidFormat: "Formato invÃ¡lido",
      operationFailed: "OperaciÃ³n fallÃ³",
      signupDisabled: "Este servidor tiene desactivada la creaciÃ³n de cuentas nuevas. Inicia sesiÃ³n con una cuenta existente o pide al administrador del servidor que active los registros.",
      failedToForkSession: "No se pudo bifurcar la sesiÃ³n",
      daemonUnavailableTitle: "Daemon no disponible",
      daemonUnavailableBody:
        "Happier no puede comunicarse con el daemon en esta mÃ¡quina. Puede estar sin conexiÃ³n, iniciÃ¡ndose o desconectado del servidor.",
      tryAgain: "Intenta de nuevo",
      contactSupport: "Contacta soporte si el problema persiste",
      sessionNotFound: "SesiÃ³n no encontrada",
      voiceSessionFailed: "FallÃ³ al iniciar sesiÃ³n de voz",
      voiceServiceUnavailable:
      "El servicio de voz no estÃ¡ disponible temporalmente",
      voiceSessionLimitStarted: ({ duration }: { duration: string }) =>
      `LÃ­mite de sesiÃ³n de voz: aproximadamente ${duration}.`,
      voiceSessionLimitExpiring: ({ duration }: { duration: string }) =>
      `La sesiÃ³n de voz terminarÃ¡ en aproximadamente ${duration}.`,
      voiceSessionLimitExpired:
      "La sesiÃ³n de voz alcanzÃ³ el lÃ­mite de tiempo actual y terminÃ³.",
    voiceAlreadyStarting: "La voz ya se estÃ¡ iniciando en otra sesiÃ³n",
    oauthInitializationFailed: "FallÃ³ al inicializar el flujo OAuth",
    tokenStorageFailed: "FallÃ³ al almacenar los tokens de autenticaciÃ³n",
    oauthStateMismatch: "FallÃ³ la validaciÃ³n de seguridad. IntÃ©ntalo de nuevo",
    providerAlreadyLinked: ({ provider }: { provider: string }) =>
      `${provider} ya estÃ¡ vinculado a una cuenta de Happier existente. Para iniciar sesiÃ³n en este dispositivo, vincÃºlalo desde un dispositivo que ya haya iniciado sesiÃ³n.`,
    tokenExchangeFailed: "FallÃ³ al intercambiar el cÃ³digo de autorizaciÃ³n",
    oauthAuthorizationDenied: "La autorizaciÃ³n fue denegada",
    webViewLoadFailed: "FallÃ³ al cargar la pÃ¡gina de autenticaciÃ³n",
    failedToLoadProfile: "No se pudo cargar el perfil de usuario",
    userNotFound: "Usuario no encontrado",
    sessionDeleted: "La sesiÃ³n no estÃ¡ disponible",
    sessionDeletedDescription:
      "Es posible que se haya eliminado o que ya no tengas acceso.",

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
    }) => `${field} debe estar entre ${min} y ${max}`,
    retryIn: ({ seconds }: { seconds: number }) =>
      `Intenta en ${seconds} ${seconds === 1 ? "segundo" : "segundos"}`,
    errorWithCode: ({
      message,
      code,
    }: {
      message: string;
      code: number | string;
    }) => `${message} (Error ${code})`,
    disconnectServiceFailed: ({ service }: { service: string }) =>
      `FallÃ³ al desconectar ${service}`,
    connectServiceFailed: ({ service }: { service: string }) =>
      `No se pudo conectar ${service}. Por favor, intÃ©ntalo de nuevo.`,
    failedToLoadFriends: "No se pudo cargar la lista de amigos",
    failedToAcceptRequest: "No se pudo aceptar la solicitud de amistad",
    failedToRejectRequest: "No se pudo rechazar la solicitud de amistad",
    failedToRemoveFriend: "No se pudo eliminar al amigo",
    searchFailed: "La bÃºsqueda fallÃ³. Por favor, intenta de nuevo.",
    failedToSendRequest: "No se pudo enviar la solicitud de amistad",
    failedToResumeSession: "No se pudo reanudar la sesiÃ³n",
    failedToSendMessage: "No se pudo enviar el mensaje",
    failedToSwitchControl: "No se pudo cambiar el modo de control",
    cannotShareWithSelf: "No puedes compartir contigo mismo",
    canOnlyShareWithFriends: "Solo puedes compartir con amigos",
    shareNotFound: "Compartido no encontrado",
    publicShareNotFound: "Enlace pÃºblico no encontrado o expirado",
    consentRequired: "Se requiere consentimiento para acceder",
    maxUsesReached: "Se alcanzÃ³ el mÃ¡ximo de usos",
    invalidShareLink: "Enlace de compartir invÃ¡lido o expirado",
    missingPermissionId: "Falta el id de permiso",
    codexResumeNotInstalledTitle:
      "El servidor de reanudaciÃ³n de Codex no estÃ¡ instalado en esta mÃ¡quina",
    codexResumeNotInstalledMessage:
      "Para reanudar una conversaciÃ³n de Codex, instala el servidor de reanudaciÃ³n de Codex en la mÃ¡quina de destino (Detalles de la mÃ¡quina â Installables).",
    codexAcpNotInstalledTitle: "Codex ACP no estÃ¡ instalado en esta mÃ¡quina",
    codexAcpNotInstalledMessage:
      "Para usar el experimento de Codex ACP, instala codex-acp en la mÃ¡quina de destino (Detalles de la mÃ¡quina â Installables) o desactiva el experimento.",
  },

  deps: {
    installNotSupported:
      "Actualiza Happier CLI para instalar esta dependencia.",
    installFailed: "InstalaciÃ³n fallida",
    installed: "Instalado",
    installLog: ({ path }: { path: string }) =>
      `Registro de instalaciÃ³n: ${path}`,
    installable: {
        downloading: "Descargandoâ¦ Toca para actualizar.",
        install: "Instalar",
        update: "Actualizar",
        reinstall: "Reinstalar",
        localEmbeddings: {
            title: "Motor de embeddings local",
            description: "Solo instala el motor. Para la bÃºsqueda semÃ¡ntica sin conexiÃ³n, carga tambiÃ©n el modelo local seleccionado mientras tengas conexiÃ³n.",
        },
        difftastic: {
            title: "Difftastic",
            description: "Instala Difftastic para comparar cÃ³digo segÃºn su sintaxis antes de desconectarte.",
        },
      codexResume: {
        title: "Servidor de reanudaciÃ³n de Codex",
      },
      codexAcp: {
        title: "Adaptador ACP de Codex",
      },
      agyAcpServer: {
          title: "Servidor ACP de Agy",
      },
      githubCli: {
        title: "CLI de GitHub",
      },
    },
    ui: {
      notAvailable: "No disponible",
      notAvailableUpdateCli: "No disponible (actualiza la CLI)",
      errorRefresh: "Error (actualizar)",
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
        `Instalado (v${installedVersion}) â actualizaciÃ³n disponible (v${latestVersion})`,
      notInstalled: "No instalado",
      latest: "Ãltima",
      latestSubtitle: ({ version, tag }: { version: string; tag: string }) =>
        `${version} (etiqueta: ${tag})`,
      registryCheck: "ComprobaciÃ³n del registro",
      registryCheckFailed: ({ error }: { error: string }) => `FallÃ³: ${error}`,
      installSource: "Origen de instalaciÃ³n",
      installSourceDefault: "(predeterminado)",
      lastInstallLog: "Ãltimo registro de instalaciÃ³n",
      installLogTitle: "Registro de instalaciÃ³n",
    },
  },

  newSession: {
    terminalHostUnavailableTitle: "Host de terminal no disponible",
    terminalHostUnavailableBody: ({ host }: { host: string }) => `Instala o actualiza ${host} y reinicia su servidor en esta mÃ¡quina, o elige otro host de terminal. Se conserva tu borrador.`,
    ...newSessionMcpTranslationExtension,
    ...acpCatalogTranslationExtension.newSession,
    // Used by new-session screen and launch flows
    title: "Iniciar nueva sesiÃ³n",
    selectAiProfileTitle: "Seleccionar perfil de IA",
    selectAiProfileDescription:
      "Selecciona un perfil de IA para aplicar variables de entorno y valores predeterminados a tu sesiÃ³n.",
    changeProfile: "Cambiar perfil",
    aiBackendSelectedByProfile:
      "El backend de IA lo selecciona tu perfil. Para cambiarlo, selecciona un perfil diferente.",
    selectAiBackendTitle: "Seleccionar backend de IA",
    aiBackendLimitedByProfileAndMachineClis:
      "Limitado por tu perfil seleccionado y los CLI disponibles en esta mÃ¡quina.",
    aiBackendSelectWhichAiRuns: "Selecciona quÃ© IA ejecuta tu sesiÃ³n.",
    aiBackendNotCompatibleWithSelectedProfile:
      "No es compatible con el perfil seleccionado.",
    aiBackendCliNotDetectedOnMachine: ({ cli }: { cli: string }) =>
      `No se detectÃ³ el CLI de ${cli} en esta mÃ¡quina.`,
    selectMachineTitle: "Seleccionar mÃ¡quina",
    selectMachineDescription: "Elige dÃ³nde se ejecuta esta sesiÃ³n.",
    selectPathTitle: "Seleccionar ruta",
    selectWorkingDirectoryTitle: "Seleccionar directorio de trabajo",
    selectWorkingDirectoryDescription:
      "Elige la carpeta usada para comandos y contexto.",
    selectPermissionModeTitle: "Seleccionar modo de permisos",
    selectPermissionModeDescription:
      "Controla quÃ© tan estrictamente las acciones requieren aprobaciÃ³n.",
    selectModelTitle: "Seleccionar modelo de IA",
    selectModelDescription: "Elige el modelo usado por esta sesiÃ³n.",
    checkout: {
      selectTitle: "Seleccionar copia de trabajo",
      noWorktree: "Carpeta actual",
      noWorktreeSubtitle:
        "Usa la carpeta ya seleccionada sin vincular una copia de trabajo del espacio de trabajo.",
      noWorktreeSectionTitle: "Carpeta actual",
      existingWorktreesSectionTitle: "Copias de trabajo vinculadas",
      actionsSectionTitle: "Acciones",
      newWorktree: "Nuevo worktree",
      newWorktreeSubtitle: "Crea y usa un nuevo worktree de Git para esta sesiÃ³n.",
      pendingWorktreeSubtitle: ({ branch, path }: { branch: string; path: string }) => `Desde ${branch} Â· ${path}`,
      existingWorktree: "Worktree existente",
      existingWorktreeSubtitle: "Elige un worktree Git existente para esta sesiÃ³n.",
      existingWorktreeEmptyTitle: "No hay worktrees existentes",
      existingWorktreeEmptySubtitle:
        "Crea un worktree de Git primero o elige Nuevo worktree.",
      newWorktreeDetailWorkspace:
        "Crea una nueva copia de trabajo vinculada dentro de este espacio de trabajo.",
      newWorktreeDetailBranch:
        "Parte del estado actual del repositorio y elige un nuevo nombre de rama/worktree.",
      branchPickerTitle: "Empezar desde",
      branchPickerCurrentHead: "Rama actual",
      branchPickerCurrentHeadDescription: "Empieza desde la rama que estÃ¡ actualmente comprobada en este repositorio.",
      branchPickerEmpty: "No hay ramas disponibles para este repositorio.",
      branchPickerSearchPlaceholder: "Buscar ramasâ¦",
      branchPickerRefreshA11y: "Actualizar ramas",
      branchPickerLoadingA11y: "Cargando ramas",
      branchPickerRefreshingA11y: "Actualizando ramas",
      primaryDetailDescription:
        "Usa la copia de trabajo principal vinculada de este espacio de trabajo en la mÃ¡quina seleccionada.",
      gitWorktreeDetailDescription:
        "Usa un worktree de Git ya vinculado para esta sesiÃ³n.",
      existingBranchWorktreeDescription:
        "Esta rama ya tiene un worktree. Puedes reutilizarlo directamente o crear una nueva rama a partir de Ã©l.",
      existingBranchDescription:
        "Esta rama puede usarse directamente en un nuevo worktree, o puedes crear una nueva rama a partir de ella.",
      createNewBranchFromBranchHint:
        "Usa Aplicar para crear una nueva rama y un worktree a partir de esta rama.",
      useExistingBranchAction: "Usar rama existente",
      useExistingWorktreeAction: "Usar worktree existente",
      detailBranch: ({ branch }: { branch: string }) => `Rama: ${branch}`,
      detailPath: ({ path }: { path: string }) => `Ruta: ${path}`,
      detailLinkedWorkspace: "Vinculado al espacio de trabajo actual.",
    },
    selectSessionTypeTitle: "Seleccionar tipo de sesiÃ³n",
    selectSessionTypeDescription:
      "Elige una sesiÃ³n simple o una vinculada a un worktree de Git.",
    searchPathsPlaceholder: "Buscar rutas...",
    noMachinesFound:
      "No se encontraron mÃ¡quinas. Inicia una sesiÃ³n de Happier en tu computadora primero.",
    allMachinesOffline: "Todas las mÃ¡quinas estÃ¡n desconectadas",
    machineOfflineInlineTitle: "La mÃ¡quina estÃ¡ sin conexiÃ³n",
    machineOfflineInlineBody:
      "Inicia el daemon en esta mÃ¡quina o elige otra antes de crear una sesiÃ³n.",
    machineOfflineCannotStartStatus:
      "sin conexiÃ³n (no se puede iniciar la sesiÃ³n)",
    automationChip: {
      default: "Automatizar",
      interval: ({ minutes }: { minutes: number }) => `Cada ${minutes} min`,
      cron: "ProgramaciÃ³n cron",
    },
    machineDetails: "Ver detalles de la mÃ¡quina â",
    directoryDoesNotExist: "Directorio no encontrado",
    createDirectoryConfirm: ({ directory }: { directory: string }) =>
      `El directorio ${directory} no existe. Â¿Deseas crearlo?`,
    sessionStarted: "SesiÃ³n iniciada",
    sessionStartedMessage: "La sesiÃ³n se ha iniciado correctamente.",
    sessionSpawningFailed:
      "FallÃ³ la creaciÃ³n de sesiÃ³n - no se devolviÃ³ ID de sesiÃ³n.",
    failedToStart:
      "FallÃ³ al iniciar sesiÃ³n. AsegÃºrate de que el daemon estÃ© ejecutÃ¡ndose en la mÃ¡quina objetivo.",
    sessionTimeout:
      "El inicio de sesiÃ³n expirÃ³. La mÃ¡quina puede ser lenta o el daemon puede no estar respondiendo.",
    notConnectedToServer:
      "No conectado al servidor. Verifica tu conexiÃ³n a internet.",
    daemonRpcUnavailableTitle: "Daemon no disponible",
    daemonRpcUnavailableBody:
      "Happier no puede comunicarse con el daemon en esta mÃ¡quina. Puede estar sin conexiÃ³n, iniciÃ¡ndose o desconectado del servidor.",
    launchStillPendingTitle: "El inicio sigue en curso",
    createdWithSetupIssueTitle: "SesiÃ³n creada",
    createdWithSetupIssueBody: "La sesiÃ³n se creÃ³, pero la configuraciÃ³n inicial no terminÃ³. Puedes volver a intentarlo desde esta pantalla sin crear otra sesiÃ³n.",
    launchStillPendingBody:
      "Happier aÃºn no ha confirmado la nueva sesiÃ³n. La solicitud de inicio sigue guardada. Vuelve a intentarlo para continuar el mismo inicio sin crear una sesiÃ³n duplicada.",
    connectedServiceSwitchUnavailable: {
      title: "Cambio no disponible",
      body: ({ reason, agentId }: { reason: string; agentId: string }) =>
        `Esta sesiÃ³n no puede continuar con la nueva cuenta porque no se pudo trasladar la conversaciÃ³n anterior de ${agentId} (${reason}).\n\nEn su lugar, puedes empezar de cero con la nueva cuenta: esto inicia una nueva conversaciÃ³n sin el historial anterior.`,
      startFreshAction: "Empezar de cero con la nueva cuenta",
    },
    startingSession: "Iniciando sesiÃ³n...",
    startNewSessionInFolder: "Nueva sesiÃ³n aquÃ­",
    noMachineSelected:
      "Por favor, selecciona una mÃ¡quina para iniciar la sesiÃ³n",
    noPathSelected:
      "Por favor, selecciona un directorio para iniciar la sesiÃ³n",
    machinePicker: {
      searchPlaceholder: "Buscar mÃ¡quinas...",
      recentTitle: "Recientes",
      favoritesTitle: "Favoritos",
      allTitle: "Todas",
      emptyMessage: "No hay mÃ¡quinas disponibles",
    },
    pathPicker: {
      enterPathTitle: "Ingresar ruta",
      enterPathPlaceholder: "Ingresa una ruta...",
      customPathTitle: "Ruta personalizada",
      truncatedDirectoryInfo: ({ count }: { count: number }) => `Mostrando los primeros ${count} elementos`,
      recentTitle: "Recientes",
      favoritesTitle: "Favoritos",
      suggestedTitle: "Sugeridas",
      allTitle: "Todas",
      emptyRecent: "No hay rutas recientes",
      emptyFavorites: "No hay rutas favoritas",
      emptySuggested: "No hay rutas sugeridas",
      emptyAll: "No hay rutas",
      inThisFolderTitle: "En esta carpeta",
      openInTreeBrowserLabel: "Abrir en el navegador de Ã¡rbol",
      openFolderLabel: "Mostrar contenido de la carpeta",
      emptyInThisFolder: "Sin coincidencias en esta carpeta",
      favoriteAdd: "AÃ±adir a favoritos",
      favoriteRemove: "Quitar de favoritos",
      hints: {
        navigate: "navegar",
        commit: "confirmar ruta",
        autocomplete: "autocompletar",
        walkUp: "subir un nivel",
      },
    },
    sessionType: {
      title: "Tipo de sesiÃ³n",
      simple: "Sencilla",
      worktree: "Worktree (git)",
      comingSoon: "PrÃ³ximamente",
    },
    profileAvailability: {
      requiresAgent: ({ agent }: { agent: string }) => `Requiere ${agent}`,
      cliNotDetected: ({ cli }: { cli: string }) => `${cli} CLI no detectado`,
    },
    profileSelection: {
      workspaceDefault: "Predeterminado del espacio de trabajo",
    },
    cliBanners: {
      cliNotDetectedTitle: ({ cli }: { cli: string }) =>
        `${cli} CLI no detectado`,
      dontShowFor: "No mostrar este aviso para",
      thisMachine: "esta mÃ¡quina",
      anyMachine: "cualquier mÃ¡quina",
      installCommand: ({ command }: { command: string }) =>
        `Instalar: ${command} â¢`,
      installCliIfAvailable: ({ cli }: { cli: string }) =>
        `Instala ${cli} CLI si estÃ¡ disponible â¢`,
      viewInstallationGuide: "Ver guÃ­a de instalaciÃ³n â",
      viewGeminiDocs: "Ver documentaciÃ³n de Gemini â",
    },
    worktree: {
      creating: ({ name }: { name: string }) => `Creando worktree '${name}'...`,
      notGitRepo: "Los worktrees requieren un repositorio git",
      failed: ({ error }: { error: string }) =>
        `Error al crear worktree: ${error}`,
      success: "Worktree creado exitosamente",
      createTitle: "Nuevo worktree desde una rama",
      backToRoot: "Worktrees",
      searchPlaceholder: "Buscar worktrees",
      searchBranchPlaceholder: "Buscar ramas",
      sections: {
        localBranches: "RAMAS LOCALES",
        remoteBranches: "RAMAS REMOTAS",
      },
      statusPill: {
        clean: "limpio",
        idle: "inactivo",
        // FR4-10: StatusPill renders the count separately; suffix-only.
        changesSuffix: ({ count }: { count: number }) =>
          count === 1 ? "cambio" : "cambios",
      },
      branchRow: {
        reuseLabel: "Tiene worktree",
        reuseSubtitle: ({ path }: { path: string }) => path,
      },
      nameStep: {
        title: "Nombra tu worktree",
        backLabel: "Ramas",
        placeholder: "Nombra este worktree",
        emptyHint: "Este serÃ¡ el nombre de la nueva rama y del worktree.",
        suggestedSectionTitle: "Sugerido",
        suggestedSubtitle: "Usar el nombre generado",
        useSuggested: ({ name }: { name: string }) => `Usar nombre sugerido: ${name}`,
        createNamed: ({ name }: { name: string }) => `Crear worktree: ${name}`,
        customHint: "O escribe un nombre arriba para un worktree personalizado",
        hints: {
          create: "crear",
          back: "atrÃ¡s",
        },
      },
      reuseOrCreate: {
        title: "La rama ya tiene un worktree",
        useExisting: "Usar worktree existente",
        createNew: "Crear nuevo worktree desde esta rama",
        createNewSubtitle: "Deriva en un nuevo worktree con nombre",
      },
      hints: {
        navigate: "navegar",
        select: "seleccionar",
        back: "atrÃ¡s",
      },
    },
    resume: {
      title: "Reanudar sesiÃ³n",
      optional: "Reanudar: Opcional",
      chipOptional: ({ agent }: { agent: string }) => `Reanudar sesiÃ³n de ${agent}`,
      pickerTitle: "Reanudar sesiÃ³n",
      subtitle: ({ agent }: { agent: string }) =>
        `Pega un ID de sesiÃ³n de ${agent} para reanudar`,
      placeholder: ({ agent }: { agent: string }) =>
        `Pega el ID de sesiÃ³n de ${agent}â¦`,
      browse: "Explorar sesiones",
      paste: "Pegar",
      save: "Guardar",
      clearAndRemove: "Borrar",
      helpText:
        "Puedes encontrar los IDs de sesiÃ³n en la pantalla de informaciÃ³n de sesiÃ³n.",
      cannotApplyBody:
        "Este ID de reanudaciÃ³n no se puede aplicar ahora. Happier iniciarÃ¡ una nueva sesiÃ³n en su lugar.",
    },
    codexResumeBanner: {
      title: "Servidor de reanudaciÃ³n de Codex",
      updateAvailable: "ActualizaciÃ³n disponible",
      systemCodexVersion: ({ version }: { version: string }) =>
        `Codex del sistema: ${version}`,
      resumeServerVersion: ({ version }: { version: string }) =>
        `Servidor de Codex resume: ${version}`,
      notInstalled: "no instalado",
      latestVersion: ({ version }: { version: string }) =>
        `(Ãºltima ${version})`,
      registryCheckFailed: ({ error }: { error: string }) =>
        `La comprobaciÃ³n del registro fallÃ³: ${error}`,
      install: "Instalar",
      update: "Actualizar",
      reinstall: "Reinstalar",
    },
    codexResumeInstallModal: {
      installTitle: "Â¿Instalar el servidor de reanudaciÃ³n de Codex?",
      updateTitle: "Â¿Actualizar el servidor de reanudaciÃ³n de Codex?",
      reinstallTitle: "Â¿Reinstalar el servidor de reanudaciÃ³n de Codex?",
      description:
        "Esto instala un wrapper experimental de servidor MCP de Codex usado solo para operaciones de reanudaciÃ³n.",
    },
    codexAcpBanner: {
      title: "Codex ACP",
      install: "Instalar",
      update: "Actualizar",
      reinstall: "Reinstalar",
    },
    codexAcpInstallModal: {
      installTitle: "Â¿Instalar Codex ACP?",
      updateTitle: "Â¿Actualizar Codex ACP?",
      reinstallTitle: "Â¿Reinstalar Codex ACP?",
      description:
        "Esto instala un adaptador ACP experimental alrededor de Codex que admite cargar/reanudar hilos.",
    },
    agyAcpBanner: {
        title: "Servidor ACP de Agy",
        install: "Instalar",
        update: "Actualizar",
        reinstall: "Reinstalar",
    },
    agyAcpInstallModal: {
        installTitle: "Â¿Instalar el servidor ACP de Agy?",
        updateTitle: "Â¿Actualizar el servidor ACP de Agy?",
        reinstallTitle: "Â¿Reinstalar el servidor ACP de Agy?",
        description: "Esto instala el servidor ACP oficial y fijado de Agy que se usa en las sesiones de Agy. La CLI interactiva agy se instala por separado.",
    },
        githubCliBanner: {
            title: 'GitHub CLI',
            install: 'Instalar',
            update: 'Actualizar',
            reinstall: 'Reinstalar',
        },
    githubCliInstallModal: {
      installTitle: "Â¿Instalar GitHub CLI?",
      updateTitle: "Â¿Actualizar GitHub CLI?",
      reinstallTitle: "Â¿Reinstalar GitHub CLI?",
      description:
        "Esto instala GitHub CLI para que Happier pueda usar tu autenticaciÃ³n local de GitHub en flujos de pull request.",
    },
  },

  sessionHistory: {
    // Used by session history screen
    title: "Historial de sesiones",
    empty: "No se encontraron sesiones",
    today: "Hoy",
    yesterday: "Ayer",
    daysAgo: ({ count }: { count: number }) =>
      `hace ${count} ${count === 1 ? "dÃ­a" : "dÃ­as"}`,
    viewAll: "Ver todas las sesiones",
  },

  sessionHandoff: sessionHandoffTranslationExtensions.es,

  session: {
    inputPlaceholder: "Escriba un mensaje ...",
    transcriptNavigation: {
      title: "Navegar",
      modeAll: "Todo",
      modePinned: "Fijados",
      entryCount: ({ count }: { count: number }) => `${count} ${count === 1 ? "entrada" : "entradas"}`,
      pinnedCount: ({ count }: { count: number }) => `${count} fijados`,
      emptyPinnedTitle: "No hay mensajes fijados",
      emptyPinnedBody: "Fija mensajes para guardar aquÃ­ los turnos importantes.",
      emptyAllTitle: "No hay entradas de navegaciÃ³n",
      emptyAllBody: "Los turnos de usuario y mensajes fijados aparecerÃ¡n aquÃ­.",
      entryA11y: ({ label }: { label: string }) => `Saltar a ${label}`,
      entryPinnedA11y: ({ label }: { label: string }) => `Saltar al mensaje fijado: ${label}`,
      fallbackPinnedAssistant: "Mensaje de asistente fijado",
      fallbackPinnedTool: "Mensaje de herramienta fijado",
      fallbackPinnedMessage: "Mensaje fijado",
      pinMessageA11y: "Fijar mensaje",
      unpinMessageA11y: "Desanclar mensaje",
      pinToolCallA11y: "Fijar llamada de herramienta",
      unpinToolCallA11y: "Desanclar llamada de herramienta",
      jumpFailed: "No se pudo saltar a este mensaje.",
      emptyPinnedHint: "Pasa el cursor sobre un mensaje y elige el icono de fijar para fijarlo.",
      emptyPinnedPrivacy: "Los mensajes fijados solo se guardan en este dispositivo.",
      awaitingReply: "Esperando la respuesta",
      replyNotLoaded: "Respuesta aÃºn no cargada",
      loadingBody: "Creando la cronologÃ­a de esta sesiÃ³n",
      railScrollUpA11y: "Desplazar la navegaciÃ³n hacia arriba",
      railScrollDownA11y: "Desplazar la navegaciÃ³n hacia abajo",
    },
    usageLimitRecovery: {
        overloadTitle: "Modelo sobrecargado",
        overloadWaiting: "Esperando para reintentar.",
        overloadDispatching: "Reintentando ahora.",
        overloadAwaiting: "Esperando una respuesta del modelo.",
        overloadStopped: "Los reintentos automÃ¡ticos se detuvieron. Puedes reintentar.",
        overloadExhausted: "Se agotaron los reintentos automÃ¡ticos. Puedes reintentar.",
        overloadOffline: "Reconecta con la mÃ¡quina de la sesiÃ³n para comprobar los reintentos.",
        stopRetrying: "Detener reintentos",
        overloadCountdown: ({ seconds, attempt }: { seconds: number; attempt: number }) => `Modelo sobrecargado â reintento en ${seconds} segundos Â· intento ${attempt}`,
        overloadAttempt: ({ attempt }: { attempt: number }) => `Intento ${attempt}`,
      title: "LÃ­mite de uso alcanzado",
      readyTitle: "El lÃ­mite de uso se restableciÃ³",
      resetBody: ({ time, duration }: { time: string; duration?: string }) =>
        `Este proveedor pide esperar hasta ${time}${duration ? ` (${duration})` : ''} antes de continuar.`,
      genericBody: "Este proveedor pide esperar antes de continuar.",
      stoppedBody: "La recuperaciÃ³n automÃ¡tica se detuvo y no se reintentarÃ¡ sola. Vuelve a intentarlo abajo.",
      resetCreditBody: ({ count }: { count: number }) =>
        `${count} ${count === 1 ? "restablecimiento de uso disponible" : "restablecimientos de uso disponibles"}.`,
      resetCreditExpiresBody: ({ count, time }: { count: number; time: string }) =>
        `${count} ${count === 1 ? "restablecimiento de uso disponible" : "restablecimientos de uso disponibles"}; el prÃ³ximo vence ${time}.`,
      readyBody: "Ya puedes reanudar esta sesiÃ³n.",
      enableAction: "Reanudar cuando se restablezca el lÃ­mite",
      cancelAction: "Dejar de esperar",
      checkNowAction: "Comprobar lÃ­mite ahora",
      consumeResetCreditAction: "Aplicar restablecimiento",
      resumeNowAction: "Reanudar ahora",
      switchFallbackNowAction: "Cambiar a alternativa ahora",
      switchAccountNowAction: "Cambiar cuenta ahora",
      retryTemporaryThrottleAction: "Reintentar ahora",
      rememberAction: "Esperar y reanudar siempre",
      forgetAction: "Preguntar cada vez",
      hideBannerAction: "Ocultar banner de lÃ­mite de uso",
      showBannerAction: "Mostrar banner de lÃ­mite de uso",
      statusLimitReached: "LÃ­mite alcanzado",
      statusTemporaryThrottle: "Limitado temporalmente",
      statusReady: "Listo para reanudar",
      statusWaiting: "Esperando a que se restablezca el lÃ­mite",
      statusWaitingUntil: ({ time }: { time: string }) => `Esperando hasta ${time}`,
      statusWaitingResetUntil: ({ time }: { time: string }) => `Esperando el restablecimiento de la cuota (se restablece a las ${time})`,
      statusAccountRotationPending: "RotaciÃ³n de cuenta pendiente",
      statusChecking: "Comprobando lÃ­mite",
      statusPaused: "Espera pausada",
      statusExhausted: "Grupo agotado",
    },
    workState: {
      commandDescription: "Definir o consultar el objetivo de la sesiÃ³n",
      unsupportedTitle: "Objetivo no disponible",
      unsupportedMessage:
        "Este backend aÃºn no admite objetivos de sesiÃ³n editables.",
      notReadyTitle: "Los controles del objetivo aÃºn no estÃ¡n listos",
      notReadyMessage:
        "Esta sesiÃ³n todavÃ­a se estÃ¡ iniciando. Vuelve a definir el objetivo en un momento.",
      noCurrentGoalTitle: "No hay ningÃºn objetivo que actualizar",
      noCurrentGoalMessage:
        "Define un objetivo antes de pausarlo o reanudarlo.",
      dirtyCloseTitle: "Â¿Descartar cambios del objetivo?",
      dirtyCloseBody: "Se perderÃ¡n los cambios del objetivo sin guardar.",
      emptyPlaceholder: "AÃºn no hay nada aquÃ­",
      badge: {
        goal: ({ title }: { title: string }) => `Objetivo: ${title}`,
        goalPaused: "Objetivo en pausa",
        goalBlocked: "Objetivo bloqueado",
        goalBudgetLimited: "Objetivo limitado por presupuesto",
        goalComplete: "Objetivo completado",
        item: ({ title }: { title: string }) => title,
      },
      group: {
        active: "Activo",
        pending: "Pendiente",
        blockedPaused: "Bloqueado o en pausa",
        done: "Completado o cancelado",
      },
    activity: {
        sectionTitle: "En ejecuciÃ³n ahora",
        openFullRoster: "Abrir todos los agentes",
    },
    workflow: {
        join: ({ left, right }: { left: string; right: string }) => `${left} Â· ${right}`,
    },
      goal: {
        title: "Objetivo",
        placeholder: "Â¿En quÃ© deberÃ­a centrarse esta sesiÃ³n?",
        set: "Definir objetivo",
        setTitle: "Define un objetivo",
        setSubtitle: "Da un enfoque a esta sesiÃ³n para que el agente no se desvÃ­e.",
        addBudget: "+ AÃ±adir un lÃ­mite de presupuesto (opcional)",
        removeBudget: "Quitar presupuesto",
        noUsageYet: "Sin uso todavÃ­a",
        tokensSuffix: ({ count }: { count: string }) => `${count} tokens`,
        pause: "Pausar",
        resume: "Reanudar",
        clear: "Limpiar",
        clearTitle: "Â¿Borrar objetivo?",
        clearBody: "Esto elimina el objetivo editable de esta sesiÃ³n.",
        statusActive: "Activo",
        statusPaused: "En pausa",
        statusComplete: "Completado",
        statusBudgetLimited: "Limitado por presupuesto",
        budgetReachedBody: "Este objetivo ha alcanzado su presupuesto de tokens. Quita el presupuesto para continuar.",
        removeBudgetAndResume: "Quitar presupuesto y continuar",
        statusInterrupted: "Interrumpido",
        tokenBudget: "Presupuesto de tokens",
        budgetProgress: ({ used, budget }: { used: string; budget: string }) => `${used} / ${budget}`,
        budgetCaption: ({ budget }: { budget: string }) => `de ${budget} de presupuesto`,
        budgetPlaceholder: "LÃ­mite de tokens",
        invalidBudget: "Introduce un presupuesto de tokens positivo.",
        pending: "Estableciendo objetivoâ¦",
        stillWaiting: "Esperando la confirmaciÃ³nâ¦",
        accessibilityCurrent: ({ objective }: { objective: string }) => `Objetivo actual: ${objective}`,
        errorUnsupportedResponse: "Respuesta no compatible del RPC de sesiÃ³n",
        errorUnknown: "Error desconocido",
        errorCannotResume: "No se puede reanudar la sesiÃ³n para actualizar el objetivo nativo",
      },
    },
    rightPanel: {
      tabs: {
        git: "Git",
      },
    },
    toolCalls: "Llamadas de herramientas",
    toolCallsCollapsedPreviewMore: ({ count }: { count: number }) => `+${count} mÃ¡sâ¦`,
    agentContinuation: {
      currentAgentAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Ejecutando esta sesiÃ³n.`,
      currentAgentLastUsedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Usado por Ãºltima vez en esta sesiÃ³n.`,
      currentAgentLastReportedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Ãltimo informado para esta sesiÃ³n.`,
      armedAccessibilityLabel: ({ agent }: { agent: string }) => `${agent}. Seleccionado para tu prÃ³ximo mensaje.`,
      detailTitle: ({ agent }: { agent: string }) => `Continuar con ${agent}`,
      sendLabel: ({ agent }: { agent: string }) => `Continuar con ${agent}`,
      detailDescription: 'Tu conversaciÃ³n reciente se mantiene como texto; las imÃ¡genes y los archivos no. No se envÃ­a nada hasta tu prÃ³ximo mensaje.',
      detailDescriptionEmpty: 'TodavÃ­a no hay ninguna conversaciÃ³n que mantener. No se envÃ­a nada hasta tu prÃ³ximo mensaje.',
      announcement: ({ agent }: { agent: string }) => `${agent} seleccionado para el prÃ³ximo mensaje. No se ha enviado nada.`,
      dividerTitle: ({ from: from_, to }: { from: string; to: string }) => `Esta sesiÃ³n continuÃ³ de ${from_} a ${to}`,
      handedOver: {
          open: "Mostrar el contexto transferido aquÃ­",
          title: "Contexto transferido",
          reconstructed: "Reconstruido ahora a partir de la transcripciÃ³n de esta sesiÃ³n, no guardado en su momento, asÃ­ que puede diferir de lo que se enviÃ³. Lo que el Agente anterior estaba siguiendo, y su propio registro, no se pueden reconstruir, asÃ­ que se omiten.",
          loading: "Reconstruyendoâ¦",
          empty: "No se transfiriÃ³ nada. No habÃ­a conversaciÃ³n anterior que reproducir.",
          unavailableOperation: "Actualiza o reconecta la CLI en esta mÃ¡quina para reconstruirlo.",
          notRebuildable: "AquÃ­ se transfiriÃ³ contexto, pero la transcripciÃ³n de esta sesiÃ³n ya no lo contiene, asÃ­ que no se puede reconstruir.",
          unavailableSource: "Happier no pudo leer la transcripciÃ³n de esta sesiÃ³n, asÃ­ que no se puede reconstruir.",
          unreachable: "Happier no pudo contactar con la mÃ¡quina que aloja esta sesiÃ³n.",
          retryAction: "Reintentar",
          jumpAction: "Ir al Ãºltimo mensaje incluido",
      },
      checking: "Comprobando disponibilidadâ¦",
      unavailable: {
        unsupportedSession: ({ agent }: { agent: string }) => `Esta sesiÃ³n no puede continuar con ${agent}.`,
        updateCli: "Actualiza la CLI de esta mÃ¡quina para cambiar de agente.",
        updateOrReconnect: "Actualiza o vuelve a conectar la CLI para cambiar de agente.",
        targetNotProven: ({ agent }: { agent: string }) => `TodavÃ­a no se puede cambiar a ${agent}.`,
        targetUnavailable: ({ agent }: { agent: string }) => `${agent} no estÃ¡ disponible en esta mÃ¡quina.`,
      },
      transition: {
        rejected: {
          unsupportedOperation: 'Esta sesiÃ³n no admite el cambio de agente. No se ha enviado nada.',
          forbidden: 'No tienes permiso para cambiar el agente de esta sesiÃ³n. No se ha enviado nada.',
          sameTarget: ({ agent }: { agent: string }) => `Esta sesiÃ³n ya se ejecuta con ${agent}. No se ha enviado nada.`,
          staleSelection: 'La sesiÃ³n cambiÃ³ mientras elegÃ­as. No se ha enviado nada: intÃ©ntalo de nuevo.',
          targetUnavailable: ({ agent }: { agent: string }) => `${agent} no estÃ¡ disponible en esta mÃ¡quina. No se ha enviado nada.`,
          sourceNotIdle: ({ agent }: { agent: string }) => `${agent} sigue trabajando. No se ha enviado nada: intÃ©ntalo cuando termine.`,
          sourceStopFailed: ({ agent }: { agent: string }) => `No se pudo detener ${agent}, asÃ­ que nada ha cambiado. No se ha enviado nada.`,
        },
        conflictingDestination: ({ agent }: { agent: string }) => `No se ha enviado nada. Este mensaje ya tiene otro destino, asÃ­ que no puede cambiar ademÃ¡s esta sesiÃ³n a ${agent}. Quita uno de los dos y vuelve a enviar.`,
        sourceStopped: ({ source, agent }: { source: string; agent: string }) => `${source} se detuvo, pero el cambio a ${agent} no se completÃ³. Tu mensaje no se enviÃ³.`,
        switched: ({ agent }: { agent: string }) => `Esta sesiÃ³n ahora es ${agent}, pero tu mensaje no se enviÃ³. Vuelve a enviarlo.`,
        /** Compact status for the collapsed composer banner badge. */
        badgeLabel: 'Cambio de Agente',
        /** Delegates to the Sessionâs existing resume owner; never a second start path. */
        resumeAction: 'Reanudar sesiÃ³n',
        unknown: 'Happier no pudo confirmar quÃ© ocurriÃ³. Revisa esta sesiÃ³n antes de volver a enviar.',
      },
    },
    sourceContext: {
        chipLabel: ({ session }: { session: string }) => `De ${session}`,
        unknownSession: "otra sesiÃ³n",
        detailTitle: "Continuando desde otra sesiÃ³n",
        detailBodyLatest: ({ session }: { session: string }) => `La conversaciÃ³n de ${session} se llevarÃ¡ como contexto de esta nueva sesiÃ³n.`,
        detailBodyAtMessage: ({ session }: { session: string }) => `La conversaciÃ³n de ${session}, hasta el mensaje que elegiste, se llevarÃ¡ como contexto de esta nueva sesiÃ³n.`,
        carriedOver: "La conversaciÃ³n se llevarÃ¡",
        removeAction: "Quitar",
        removeA11y: "Quitar la conversaciÃ³n de origen",
        keepAction: "Mantenerla",
        serverMismatch: "Esa conversaciÃ³n estÃ¡ en otro servidor de Happier. Vuelve a Ã©l o quita la conversaciÃ³n de origen para empezar de cero.",
    },
    forking: {
      dividerTitle: "Bifurcado desde un contexto anterior",
      dividerTitleWithParent: ({ parent }: { parent: string }) => `Bifurcado desde ${parent}`,
      dividerSubtitle: "Contexto anterior (solo lectura)",
      openParent: "Abrir",
      openParentA11y: "Abrir sesiÃ³n padre",
      forkFromMessageA11y: "Bifurcar desde este mensaje",
      strategy: {
          title: "Bifurcar esta sesiÃ³n",
          subtitleLatest: "Crear una rama desde donde estÃ¡ ahora esta conversaciÃ³n.",
          subtitleFromMessage: "Crear una rama desde este punto de la conversaciÃ³n.",
          recommended: "Recomendado",
          native: {
              title: "BifurcaciÃ³n nativa",
              subtitle: "El agente bifurca su propia conversaciÃ³n. Lo mÃ¡s fiel al original.",
          },
          replay: {
              title: "BifurcaciÃ³n con Replay",
              subtitle: "Happier reproduce la conversaciÃ³n hasta ahora como contexto de la nueva sesiÃ³n.",
          },
          configure: {
              title: "Configurar una sesiÃ³n nueva",
              subtitle: "Elige otro agente, modelo, mÃ¡quina o carpeta y lleva esta conversaciÃ³n contigo.",
          },
          unavailable: {
              nativeAgent: "Este agente no puede bifurcar su propia conversaciÃ³n.",
              nativeFromMessage: "Este agente puede bifurcar toda la conversaciÃ³n, pero no desde un mensaje anterior.",
              replayOff: "Replay estÃ¡ desactivado en ConfiguraciÃ³n.",
              replaySettingsAction: "ConfiguraciÃ³n de Replay",
          },
          progress: {
              creatingNative: "Creando la bifurcaciÃ³n nativaâ¦",
              creatingReplay: "Creando la bifurcaciÃ³n con Replayâ¦",
              opening: "Abriendo tu bifurcaciÃ³nâ¦",
              stalledTitle: "Tu bifurcaciÃ³n se creÃ³",
              stalledBody: "TodavÃ­a no aparece aquÃ­. Intenta abrirla de nuevo.",
              openAction: "Abrir bifurcaciÃ³n",
          },
          unknown: {
              title: "Happier no pudo confirmar la bifurcaciÃ³n",
              body: "La solicitud saliÃ³, asÃ­ que puede que ya exista una bifurcaciÃ³n. CompruÃ©balo en lugar de volver a bifurcar, porque un segundo intento podrÃ­a crear un duplicado.",
              checkAction: "Buscar la bifurcaciÃ³n",
              checking: "Buscando tu bifurcaciÃ³nâ¦",
              noneFound: "TodavÃ­a no hay ninguna bifurcaciÃ³n coincidente. Puede que siga iniciÃ¡ndose, asÃ­ que puedes volver a comprobarlo.",
              ambiguous: "ApareciÃ³ mÃ¡s de una bifurcaciÃ³n coincidente. Abre tu lista de sesiones para elegir la correcta.",
          },
          failure: {
              updateRequired: "Actualiza o reconecta la CLI de esta mÃ¡quina para bifurcar esta sesiÃ³n.",
              generic: "Happier no pudo crear la bifurcaciÃ³n.",
          },
      },
	    },
	    transcriptGap: {
	      earlierMessages: "Mensajes anteriores",
	      laterMessages: "Mensajes posteriores",
	    },
	    rollback: {
	      latestTurnA11y: 'Revertir el ultimo turno',
	      beforeUserMessageA11y: 'Revertir antes de este mensaje',
	    },
	    resuming: "Reanudando...",
	    resumeFailed: "No se pudo reanudar la sesiÃ³n",
        pendingActivation: {
            waiting_offline: { title: 'Mensaje en cola para esta mÃ¡quina', body: 'Se procesarÃ¡ cuando esta mÃ¡quina y su daemon vuelvan a estar en lÃ­nea.' },
            waiting: { title: 'Esperando para reanudar', body: 'Tu mensaje estÃ¡ seguro en la cola mientras el daemon reanuda esta sesiÃ³n.' },
            failed: { title: 'No se pudo reanudar la sesiÃ³n', body: 'Tu mensaje sigue seguro en la cola. Vuelve a intentarlo cuando quieras.' },
            queued: { title: 'Mensaje en cola', body: 'Esta sesiÃ³n inactiva tiene un mensaje en cola. ReanÃºdala cuando quieras.' },
            queued_offline: { title: 'Mensaje pendiente de reanudaciÃ³n manual', body: 'SeguirÃ¡ en cola hasta que reanudes esta sesiÃ³n.' },
            actions: { retry: 'Reintentar', resume: 'Reanudar', process_when_online: 'Procesar cuando estÃ© en lÃ­nea', keepQueued: 'Mantener en cola', autoResumeOptions: 'Opciones de reanudaciÃ³n automÃ¡tica' },
        },
        composerBanners: {
            showBannerAction: 'Mostrar aviso',
            hideBannerAction: 'Ocultar aviso',
	    },
	    runnerRestartBackgroundWork: {
	        title: 'Hay trabajo en segundo plano en ejecuciÃ³n',
	        body: ({ count }: { count: number }) => `Hay trabajo en segundo plano en ejecuciÃ³n (${count}). Reiniciar lo detendrÃ¡.`,
	        confirmAction: 'Detener y reiniciar',
	    },
	    staleRunner: {
	      title: "La sesiÃ³n sigue ejecutÃ¡ndose con una CLI anterior",
	      body: "Reinicia el runner de esta sesiÃ³n para continuar con la CLI actualizada del daemon. La sesiÃ³n de Happier se mantiene.",
	      busyBody: "El runner de la sesiÃ³n estÃ¡ ocupado. Reintenta cuando termine la actividad actual.",
	      failureBody: "Happier no pudo reiniciar este runner de sesiÃ³n. Reintenta despuÃ©s de que la sesiÃ³n se actualice.",
	      identityChangedBody: "El runner de la sesiÃ³n cambiÃ³ mientras se solicitaba el reinicio. Actualiza la sesiÃ³n y reintenta.",
	      ineligibleBody: "Este runner de sesiÃ³n ya no es apto para un reinicio planificado.",
	      unsupportedBody: "Este daemon todavÃ­a no expone la operaciÃ³n de reinicio del runner de sesiÃ³n.",
	      versionUnknownBody: "Happier todavÃ­a no puede confirmar quÃ© versiÃ³n de la CLI usa este runner.",
	      restartAction: "Reiniciar runner",
	      restartPendingAction: "Reiniciando...",
	      statusBadge: "CLI anterior",
	      showBannerAction: "Mostrar aviso de CLI anterior",
	      hideBannerAction: "Ocultar aviso de CLI anterior",
	      errorTitle: "Reinicio del runner no disponible",
	      errorBody: "El daemon no pudo reiniciar este runner de sesiÃ³n. La sesiÃ³n sigue disponible.",
	    },
	    mcpRestartRequired: {
	        title: "Reinicia para aplicar los cambios de MCP",
	        body: "Los servidores MCP se aplican al iniciar una sesiÃ³n. Reinicia este ejecutor para usar la selecciÃ³n actualizada.",
	        failureBody: "Happier no pudo reiniciar este ejecutor. Tu selecciÃ³n de MCP estÃ¡ guardada y se aplicarÃ¡ la prÃ³xima vez que se inicie.",
	        restartAction: "Reiniciar sesiÃ³n",
	        restartPendingAction: "Reiniciandoâ¦",
	        badgeLabel: "Cambios de MCP",
	        showBannerAction: "Mostrar aviso de reinicio de MCP",
	        hideBannerAction: "Ocultar aviso de reinicio de MCP",
	        errorTitle: "Reinicio de sesiÃ³n no disponible",
	        errorBody: "No se pudo reiniciar el ejecutor. Tu selecciÃ³n de MCP estÃ¡ guardada y se aplicarÃ¡ al prÃ³ximo inicio de la sesiÃ³n.",
	    },
	    invalidLinkTitle: "Enlace de sesiÃ³n no vÃ¡lido",
	    invalidLinkDescription: "Falta el enlace de la sesiÃ³n o no es vÃ¡lido. Comprueba la URL y vuelve a intentarlo.",
	    resumeSupportNoteChecking:
	      "Nota: Happier todavÃ­a estÃ¡ comprobando si esta mÃ¡quina puede reanudar la sesiÃ³n del proveedor.",
	    resumeSupportNoteUnverified:
	      "Nota: Happier no pudo verificar la compatibilidad de reanudaciÃ³n para esta mÃ¡quina.",
    resumeSupportDetails: {
      cliNotDetected: "No se detectÃ³ la CLI en la mÃ¡quina.",
      capabilityProbeFailed: "FallÃ³ la comprobaciÃ³n de capacidades.",
      acpProbeFailed: "FallÃ³ la comprobaciÃ³n ACP.",
      loadSessionFalse: "El agente no admite cargar sesiones.",
    },
    inactiveResumable: "Inactiva (reanudable)",
    inactiveMachineOffline: "Inactiva (mÃ¡quina sin conexiÃ³n)",
    inactiveNotResumable: "Inactiva",
    inactiveNotResumableNoticeTitle: "Esta sesiÃ³n no se puede reanudar",
    inactiveNotResumableNoticeBody: ({ provider }: { provider: string }) =>
      `Esta sesiÃ³n terminÃ³ y no se puede reanudar porque ${provider} no admite restaurar su contexto aquÃ­. Inicia una nueva sesiÃ³n para continuar.`,
    machineOfflineNoticeTitle: "La mÃ¡quina estÃ¡ sin conexiÃ³n",
    machineOfflineNoticeBody: ({ machine }: { machine: string }) =>
      `â${machine}â estÃ¡ sin conexiÃ³n. Puedes poner un mensaje en cola ahora; Happier continuarÃ¡ cuando la mÃ¡quina vuelva a conectarse.`,
      machineOfflineCannotResume:
        "La mÃ¡quina estÃ¡ sin conexiÃ³n. Vuelve a conectarla para reanudar esta sesiÃ³n.",
          openRuns: "Abrir ejecuciones de la sesiÃ³n",
          openAutomations: "Abrir automatizaciones de la sesiÃ³n",
          openSubagents: ({ count }: { count: number }) => (count > 0 ? `Abrir agentes (${count})` : 'Abrir agentes'),
          openTranscriptNavigation: "Abrir navegaciÃ³n de la transcripciÃ³n",
          participants: {
            to: 'A',
            lead: 'Principal',
            sendToTitle: 'Enviar a',
            broadcast: ({ teamId }: { teamId: string }) => `DifusiÃ³n: ${teamId}`,
            executionRun: ({ runId }: { runId: string }) => `EjecuciÃ³n ${runId}`,
            cardTo: ({ label }: { label: string }) => `A: ${label}`,
            unsupportedAttachmentsOrReviewComments: 'Enviar a un destinatario aÃºn no admite adjuntos ni comentarios de revisiÃ³n.',
          },
          // Agent-activity row vocabulary. Status is rendered as a translated word, never as a raw
          // enum, so colour is never the only carrier of an abnormal state.
          agentActivity: {
              composer: {
                  workflowsWithAgents: ({ workflows, agents }: { workflows: number; agents: number }) =>
                    `${workflows} ${workflows === 1 ? 'flujo de trabajo' : 'flujos de trabajo'}, ${agents} ${agents === 1 ? 'agente' : 'agentes'}`,
                  workflowsRunning: ({ count }: { count: number }) => (count === 1 ? '1 flujo de trabajo en curso' : `${count} flujos de trabajo en curso`),
                  subagentsWorking: ({ count }: { count: number }) => (count === 1 ? '1 subagente trabajando' : `${count} subagentes trabajando`),
                  backgroundTasksRunning: ({ count }: { count: number }) => (count === 1 ? '1 comando en segundo plano en curso' : `${count} comandos en segundo plano en curso`),
              },
            untitled: "Agente sin nombre",
            screenTitle: "Agentes",
            transcriptScreenTitle: "TranscripciÃ³n del agente",
            menuTitle: "Acciones del agente",
            row: {
              a11yLabel: ({ title, status }: { title: string; status: string }) => `${title}, ${status}`,
                expand: ({ title }: { title: string }) => `Mostrar la actividad reciente de ${title}`,
                collapse: ({ title }: { title: string }) => `Ocultar la actividad reciente de ${title}`,
            },
            staleness: {
              quiet: "Sin actualizaciones recientes",
              stale: ({ minutes }: { minutes: number }) => `Sin actualizaciones desde hace mÃ¡s de ${minutes} min`,
            },
            sessionNotice: {
              stopped: "Esta sesiÃ³n se detuvo: puede que lo que se muestra ya no estÃ© en ejecuciÃ³n.",
              stoppedAuth: "Esta sesiÃ³n se detuvo porque caducÃ³ el inicio de sesiÃ³n: puede que lo que se muestra ya no estÃ© en ejecuciÃ³n.",
              unobserved: "Esta sesiÃ³n ya no se estÃ¡ observando: puede que lo que se muestra ya no estÃ© en ejecuciÃ³n.",
            },
            backgroundTask: {
                title: "Comando en segundo plano",
                statusWithDuration: ({ status, duration }: { status: string; duration: string }) => `${status} Â· ${duration}`,
                openCommand: "Abrir el comando en la transcripciÃ³n",
            },
            preview: {
                openDetails: 'Abrir detalles',
                empty: 'TodavÃ­a no hay nada registrado',
            },
            status: {
              queued: "En cola",
              starting: "Iniciando",
              running: "En ejecuciÃ³n",
              waiting: "Esperando aprobaciÃ³n",
              blocked: "Bloqueado",
              succeeded: "Completado",
              failed: "Ha fallado",
              timedOut: "Tiempo agotado",
              cancelled: "Cancelado",
              unknown: "Desconocido",
            },
            time: {
              staleA11y: ({ duration }: { duration: string }) => `${duration} transcurridos, sin actualizaciones recientes`,
              hoursMinutes: ({ hours, minutes }: { hours: number; minutes: string }) => `${hours} h ${minutes} min`,
              elapsedA11y: ({ duration }: { duration: string }) => `En ejecuciÃ³n desde hace ${duration}`,
              totalA11y: ({ duration }: { duration: string }) => `TardÃ³ ${duration}`,
            },
            action: {
              openFull: "Abrir vista completa",
              openAdvanced: "Detalles avanzados",
              send: "Enviar mensaje",
              stop: "Detener",
              delete: "Eliminar",
              deleteConfirmTitle: "Â¿Eliminar este agente?",
              deleteConfirmMessage: ({ title }: { title: string }) => `${title} se eliminarÃ¡ de esta sesiÃ³n.`,
              deleteConfirmAction: "Eliminar",
              deleteTeam: "Eliminar equipo",
              deleteTeamConfirmTitle: "Â¿Eliminar este equipo?",
              deleteTeamConfirmMessage: "Se detendrÃ¡n todos los compaÃ±eros de este equipo. Esta acciÃ³n no se puede deshacer.",
              deleteTeamConfirmAction: "Eliminar equipo",
            },
            section: {
              working: "En curso",
              finished: "Finalizados",
            },
            list: {
              showAllFinished: ({ count }: { count: number }) => `Ver todos (${count})`,
            },
            empty: {
              firstUseTitle: "Tus agentes aparecerÃ¡n aquÃ­",
              firstUseSubtitle: "Inicia uno y podrÃ¡s seguir quÃ© estÃ¡ haciendo, cuÃ¡nto ha tardado y el momento en que te necesita.",
            },
          },
          subagents: {
            messages: {
              teamLabel: ({ teamId }: { teamId: string }) => `Team: ${teamId}`,
              memberLabel: ({ memberLabel, teamId }: { memberLabel: string; teamId: string }) =>
                `${memberLabel} Â· ${teamId}`,
              launch: {
                createTeamTitle: "Crear equipo",
                createMemberTitle: "Iniciar compaÃ±ero",
              },
              command: {
                deleteTeamTitle: "Eliminar equipo",
                deleteMemberTitle: "Detener compaÃ±ero",
              },
            },
                        panel: {
              title: "Agentes",
              active: "Activos",
              recent: "Recientes",
              emptyActive: "No hay agentes activos.",
              emptyRecent: "TodavÃ­a no hay agentes recientes.",
              tabWithRunningCount: ({ count }: { count: number }) => `Agentes, ${count} en ejecuciÃ³n`,
              openFull: "Abrir vista completa",
              openAdvancedRun: "Detalles de la ejecuciÃ³n",
              send: "Enviar mensaje",
              delete: "Eliminar",
              launchSectionTitle: "Iniciar",
              launchSectionSubtitle: "Inicia nuevos agentes y ejecuciones desde esta sesiÃ³n.",
              sectionCount: ({ count }: { count: number }) => `${count}`,
              groupCount: ({ count }: { count: number }) => `${count} agentes`,
              launchExecutionRunsTitle: "Iniciar ejecuciones",
              launchExecutionRunsSubtitle: "Abre el lanzador de ejecuciones con preajustes de revisiÃ³n, plan o delegaciÃ³n.",
              launchExecutionRunsAdvanced: "Avanzadoâ¦",
              launchClaudeTeamsTitle: "Iniciar equipos Claude",
              launchClaudeTeamsSubtitle: "Crea un equipo o lanza un compaÃ±ero con comandos estructurados de equipos Claude.",
              teamIdLabel: "ID del equipo",
              teamIdPlaceholder: "id-del-equipo",
              teamDescriptionPlaceholder: "Â¿De quÃ© se encarga este equipo?",
              launchClaudeTeamA11y: "Crear equipo Claude",
              launchClaudeTeamAction: "Crear equipo",
              teammateTeamIdLabel: "Equipo del compaÃ±ero",
              teammateLabelPlaceholder: "Etiqueta del compaÃ±ero",
              teammateInstructionsPlaceholder: "Â¿QuÃ© debe hacer este compaÃ±ero?",
              launchTeammateA11y: "Lanzar compaÃ±ero",
              launchTeammateAction: "Lanzar compaÃ±ero",
            typeFact: ({ value }: { value: string }) => `Tipo: ${value}`,
            nativeTypeFact: ({ value }: { value: string }) => `Tipo nativo: ${value}`,
            modelFact: ({ value }: { value: string }) => `Modelo: ${value}`,
            agentIdFact: ({ value }: { value: string }) => `ID del agente: ${value}`,
            durationFact: ({ value }: { value: string }) => `DuraciÃ³n: ${value}`,
              providerFact: ({ value }: { value: string }) => `Proveedor: ${value}`,
              backendFact: ({ value }: { value: string }) => `Backend: ${value}`,
              intentFact: ({ value }: { value: string }) => `IntenciÃ³n: ${value}`,
              errors: {
                teamIdRequired: "Primero introduce un ID de equipo.",
                memberTeamIdRequired: "Primero introduce el ID del equipo del compaÃ±ero.",
                memberLabelRequired: "Primero introduce una etiqueta para el compaÃ±ero.",
                memberInstructionsRequired: "Primero introduce las instrucciones del compaÃ±ero.",
              },
            },
            details: {
              unavailable: "Esta transcripciÃ³n del agente ya no estÃ¡ disponible.",
            },
            kind: {
              execution_run: "EjecuciÃ³n",
              agent_team_member: "Agente de equipo",
              subagent_sidechain: "Subagente",
            },
            intent: {
              review: "RevisiÃ³n",
              plan: "PlanificaciÃ³n",
              delegate: "DelegaciÃ³n",
            },
          },
          actionMenu: {
            openA11y: "Abrir acciones de la sesiÃ³n",
          },
        detailsPanel: {
            emptyHint: "Abre un archivo o un diff desde el panel derecho.",
            unsupportedTab: "PestaÃ±a de detalles no compatible.",
            transcriptFromOtherSession: "Esta transcripciÃ³n pertenece a otra sesiÃ³n.",
            closeA11y: "Cerrar detalles",
                openRightSidebarA11y: "Abrir barra lateral derecha",
                closeRightSidebarA11y: "Cerrar barra lateral derecha",
                openTabA11y: ({ title }: { title: string }) => `Abrir pestaÃ±a ${title}`,
                pinTabA11y: "Fijar pestaÃ±a",
                unpinTabA11y: "Desanclar pestaÃ±a",
                pinnedTabA11y: "PestaÃ±a fijada",
                closeTabA11y: "Cerrar pestaÃ±a",
                enterFocusModeA11y: "Entrar en modo de enfoque del panel",
                exitFocusModeA11y: "Salir del modo de enfoque del panel",
        },
  
      actionsDraft: {
        noInputHints: "Esta acciÃ³n no tiene sugerencias de entrada.",
        validation: {
          requiredField: ({ field }: { field: string }) =>
            `${field} es obligatorio.`,
        },
      },

    planOutput: {
      title: "Plan de trabajo",
      recommendedBackend: "Backend recomendado",
      risks: "Riesgos",
      milestones: "Hitos",
      adoptPlan: "Adoptar plan",
      sending: "Enviandoâ¦",
      failedToAdopt: "No se pudo adoptar el plan",
      a11y: {
        adoptPlan: "Adoptar plan",
      },
    },

    reviewFindings: {
      title: ({ count }: { count: number }) => `Hallazgos de revisiÃ³n (${count})`,
      questionsTitle: "Preguntas del revisor",
      assumptionsTitle: "Suposiciones",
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
        untriaged: "Pendiente",
        accept: "Implementar correcciÃ³n",
        reject: "Ignorar",
        defer: "Decidir mÃ¡s tarde",
        needsRefinement: "Pedir aclaraciÃ³n",
      },
      refinementPlaceholder: "Â¿QuÃ© necesita aclaraciÃ³n?",
      actions: {
        applyTriage: "Aplicar acciones de revisiÃ³n",
        applying: "Aplicandoâ¦",
        askReviewer: "Preguntar al revisor",
        answerQuestion: "Responder al revisor",
        applyAcceptedFindings: "Implementar correcciones seleccionadas",
        sendFollowUp: "Enviar seguimiento",
        sending: "Enviandoâ¦",
      },
      errors: {
        applyTriageFailed: "No se pudieron aplicar las acciones de revisiÃ³n.",
        followUpFailed: "No se pudo enviar el seguimiento de la revisiÃ³n.",
        applyAcceptedFailed: "No se pudieron enviar las correcciones seleccionadas.",
      },
    },

        pendingMessages: {
          title: "Mensajes pendientes",
          indicator: ({ count }: { count: number }) => `Pendiente (${count})`,
          badgeLabel: ({ count }: { count: number }) => (count > 0 ? `Pendiente (+${count})` : "Pendiente"),
          deliveryStatus: {
            blocked: "Bloqueado",
            deliveryUncertain: 'Estado de entrega incierto',
            delivering: "Entregando",
            queuedInClaude: "En cola en Claude",
            queued: 'En cola',
            sending: 'Enviandoâ¦',
            sendFailed: 'No enviado',
            waitingForTurn: 'Esperando',
          },
          deliveryBlockedReasons: {
            terminalComposerDraft: "Un borrador del terminal bloquea la entrega",
            runtimeConfigBlocked: "La configuracion del runtime bloquea la entrega",
            unsupportedAction: "Este mensaje usa una acciÃ³n de entrega no compatible",
            providerUnavailableBeforeAcceptance: "El proveedor no estÃ¡ disponible temporalmente",
            ambiguousTerminalDelivery: "El estado de entrega es ambiguo",
            terminalHostUnreachable: "No se puede acceder al host del terminal",
            runtimeDisposedBeforeDelivery: "El runtime se cerrÃ³ antes de la entrega",
            invalidPromptText: "El texto del mensaje no se puede entregar",
            manualUserHandled: "Marcado como gestionado",
            attemptExpiredBeforeWrite: "El intento de entrega caducÃ³ antes de escribir",
            providerRejectedBeforeAcceptance: "El proveedor rechazÃ³ el mensaje",
            steeringUnavailable: "No se puede dirigir el turno activo",
            payloadTooLarge: "El mensaje es demasiado grande",
            unknown: "Hay que revisar el estado de entrega",
          },
          empty: "No hay mensajes pendientes.",
          decryptFailed: "No se pudo descifrar este mensaje pendiente.",
          sendFailedNotice: 'Mensaje no enviado. Comprueba tu conexiÃ³n y vuelve a intentarlo.',
          waitingForTurnNotice: ({ minutes }: { minutes: number }) =>
              minutes > 0
                  ? `Esperando a que termine la tarea actual Â· ${minutes} min en curso`
                  : 'Esperando a que termine la tarea actual',
          waitingForPredecessorNotice: 'Esperando un mensaje pendiente anterior',
          waitingForRuntimeActivityNotice: 'Esperando a que termine la actividad del runtime',
          runtimeActivityUnknownNotice: 'Esperando el estado de actividad del runtime',
          waitingForRuntimeNotice: 'Esperando a que el runtime se vuelva a conectar',
          steerUnavailableWaitingForTurnNotice: 'No se puede insertar en este turno ahora Â· se enviarÃ¡ cuando termine',
          nonSteerableNotice: "El turno actual no puede aceptar inserciones despuÃ©s de este cambio de modo. Se ejecutarÃ¡ despuÃ©s, o usa Enviar ahora para interrumpir.",
          steerBlockedTerminalDraftNotice: 'En espera: un borrador en el compositor del terminal bloquea la entrega. BÃ³rralo en el terminal o interrumpe el turno.',
          clearTerminalComposer: {
            action: "Borrar compositor",
            confirmTitle: "Â¿Borrar el compositor del terminal?",
            confirmBody: "Esto descarta el texto sin enviar que estÃ¡ escrito en el terminal. Los mensajes en cola podrÃ¡n continuar despuÃ©s.",
            confirmButton: "Borrar compositor",
          },
          actions: {
            up: "Arriba",
            down: "Abajo",
          edit: "Editar",
            viewMore: "Ver mÃ¡s",
            viewLess: "Ver menos",
          steerNow: "Insertar ahora",
          sendNow: "Enviar ahora",
          sendToAgentNow: "Enviar al agente ahora",
          sendNowInterrupt: "Enviar ahora (interrumpir)",
          interruptAndRunNow: "Interrumpir y ejecutar ahora",
          continueWaiting: "Seguir esperando",
          dismiss: "Descartar",
          sendAsNew: "Enviar como nuevo",
          retryDelivery: "Reintentar",
          retrySend: 'Reintentar envÃ­o',
          markHandled: "Marcar como gestionado",
          requeue: "Reencolar",
        },
        editPrompt: {
          title: "Editar mensaje pendiente",
        },
        removeConfirm: {
          title: "Â¿Eliminar mensaje pendiente?",
          body: "Esto eliminarÃ¡ el mensaje pendiente.",
        },
        discardConfirm: {
          title: "Â¿Descartar mensaje pendiente?",
          body: "Esto conserva una copia descartada e impide que Happier entregue este mensaje pendiente.",
        },
        markHandledConfirm: {
          title: "Â¿Marcar el mensaje pendiente como gestionado?",
          body: "Ãsalo solo si el proveedor ya gestionÃ³ el mensaje o ya no quieres que Happier lo entregue.",
        },
        dismissDeliveryConfirm: {
          title: "Â¿Descartar la entrega incierta?",
          body: "Esto archiva el mensaje original sin volver a enviarlo. Si el proveedor confirma la entrega mÃ¡s adelante, Happier aÃºn puede aÃ±adir el mensaje original a la transcripciÃ³n.",
        },
        sendAsNewConfirm: {
          title: "Â¿Enviar este mensaje como nuevo?",
          body: "Esto archiva la entrega incierta y pone en cola una copia nueva. Es posible que el proveedor ya haya recibido el original, por lo que podrÃ­a gestionarse dos veces.",
        },
        sendConfirm: {
          title: "Â¿Enviar ahora?",
          interruptTitle: "Â¿Enviar ahora (interrumpir)?",
          backgroundTitle: "Â¿Enviar al agente ahora?",
          body: "Esto detendrÃ¡ el turno actual y enviarÃ¡ este mensaje inmediatamente.",
          backgroundBody: "El agente recibirÃ¡ este mensaje ahora. El trabajo en segundo plano continuarÃ¡.",
          resumeBody: "Esto reanudarÃ¡ la sesiÃ³n y enviarÃ¡ este mensaje inmediatamente.",
        },
        discarded: {
          title: "Mensajes descartados",
          subtitle:
            "Estos mensajes ya no estÃ¡n en la cola. La entrega puede ser incierta; revisa la transcripciÃ³n antes de volver a enviarlos.",
          label: "Descartado",
          removeConfirm: {
            title: "Â¿Eliminar mensaje descartado?",
            body: "Esto eliminarÃ¡ el mensaje descartado.",
          },
        },
        errors: {
          updateFailed: "No se pudo actualizar el mensaje pendiente",
          deleteFailed: "No se pudo eliminar el mensaje pendiente",
          discardFailed: "No se pudo descartar el mensaje pendiente",
          sendFailed: "No se pudo enviar el mensaje pendiente",
          restoreFailed: "No se pudo restaurar el mensaje descartado",
          deleteDiscardedFailed: "No se pudo eliminar el mensaje descartado",
          sendDiscardedFailed: "No se pudo enviar el mensaje descartado",
          reorderFailed: "No se pudo reordenar los mensajes pendientes",
          retryDeliveryFailed: "No se pudo reintentar la entrega pendiente",
          actionConflict: "Este mensaje pendiente cambiÃ³ mientras se aplicaba la acciÃ³n. Revisa su estado actual y vuelve a intentarlo.",
          retrySendFailed: 'No se pudo reintentar el envÃ­o del mensaje',
          markHandledFailed: "No se pudo marcar la entrega pendiente como gestionada",
          clearTerminalComposerFailed: "No se pudo borrar el compositor del terminal",
          clearTerminalComposerUnsupported: "Esta sesiÃ³n no permite borrar el compositor del terminal desde Happier.",
          clearTerminalComposerUnsafe: "El compositor del terminal no se puede borrar con seguridad ahora mismo.",
        },
      },

      sharing: {
        title: "Compartir",
        directSharing: "Compartir directamente",
        addShare: "Compartir con un amigo",
      accessLevel: "Nivel de acceso",
      shareWith: "Compartir con",
      sharedWith: "Compartido con",
      noShares: "No compartido",
      viewOnly: "Solo ver",
      viewOnlyDescription: "Puede ver la sesiÃ³n, pero no enviar mensajes.",
      viewOnlyMode: "Solo ver (sesiÃ³n compartida)",
      noEditPermission: "Tienes acceso de solo lectura a esta sesiÃ³n.",
      canEdit: "Puede editar",
      canEditDescription: "Puede enviar mensajes.",
      canManage: "Puede administrar",
      canManageDescription:
        "Puede administrar la configuraciÃ³n de uso compartido.",
      manageSharingDenied:
        "No tienes permiso para administrar la configuraciÃ³n de uso compartido de esta sesiÃ³n.",
      stopSharing: "Dejar de compartir",
      stopSharingDescription: "Revoca el acceso directo de esta persona.",
      recipientMissingKeys:
        "Este usuario aÃºn no ha registrado claves de cifrado.",
      permissionApprovals: "Puede aprobar permisos",
      allowPermissionApprovals: "Permitir aprobar permisos",
      allowPermissionApprovalsDescription:
        "Permite que este usuario apruebe solicitudes de permiso y ejecute herramientas en tu mÃ¡quina.",
      permissionApprovalsDisabledTitle:
        "La aprobaciÃ³n de permisos estÃ¡ deshabilitada",
      permissionApprovalsDisabledPublic:
        "Los enlaces pÃºblicos son de solo lectura. No se pueden aprobar permisos.",
      permissionApprovalsDisabledReadOnly:
        "Tienes acceso de solo lectura a esta sesiÃ³n.",
      permissionApprovalsDisabledInactive:
        "Esta sesiÃ³n estÃ¡ inactiva. No se pueden aprobar permisos.",
      permissionApprovalsDisabledNotGranted:
        "El propietario no te permitiÃ³ aprobar permisos para esta sesiÃ³n.",
      publicReadOnlyTitle: "Enlace pÃºblico (solo lectura)",
      publicReadOnlyBody:
        "Esta sesiÃ³n se comparte mediante un enlace pÃºblico. Puedes ver mensajes y resultados de herramientas, pero no puedes interactuar ni aprobar permisos.",

      publicLink: "Enlace pÃºblico",
      publicLinkActive: "El enlace pÃºblico estÃ¡ activo",
      publicLinkDescription:
        "Cualquiera con este enlace puede ver la sesiÃ³n de forma anÃ³nima. ElimÃ­nalo o regÃ©nÃ©ralo para revocar el acceso de todos.",
      createPublicLink: "Crear enlace pÃºblico",
      regeneratePublicLink: "Regenerar enlace pÃºblico",
      deletePublicLink: "Eliminar enlace pÃºblico",
      linkToken: "Token del enlace",
      tokenNotRecoverable: "Token no disponible",
      tokenNotRecoverableDescription:
        "Por seguridad, los tokens de enlace pÃºblico se almacenan con hash y no se pueden recuperar. Regenera el enlace para crear un nuevo token.",

      expiresIn: "Expira en",
      expiresOn: "Expira el",
      days7: "7 dÃ­as",
      days30: "30 dÃ­as",
      never: "Nunca",

      maxUsesLabel: "Usos mÃ¡ximos",
      unlimited: "Ilimitado",
      uses10: "10 usos",
      uses50: "50 usos",
      usageCount: "NÃºmero de usos",
      usageCountWithMax: ({ used, max }: { used: number; max: number }) =>
        `${used}/${max} usos`,
      usageCountUnlimited: ({ used }: { used: number }) => `${used} usos`,

      requireConsent: "Requerir consentimiento",
      requireConsentDescription:
        "Pide consentimiento antes de registrar el acceso.",
      consentRequired: "Se requiere consentimiento",
      consentDescription:
        "Este enlace requiere tu consentimiento para registrar tu IP y agente de usuario.",
      acceptAndView: "Aceptar y ver",
      sharedBy: ({ name }: { name: string }) => `Compartido por ${name}`,

      shareNotFound: "El enlace compartido no existe o ha caducado",
      failedToDecrypt: "No se pudo descifrar la sesiÃ³n",
      noMessages: "AÃºn no hay mensajes",
      session: "SesiÃ³n",
    },
  },

  commandPalette: {
    placeholder: "Escriba un comando o busque...",
    noCommandsFound: "No se encontraron comandos",
        shortcutsHelpTitle: 'Atajos de teclado',
        shortcutsHelpBody: ({ shortcuts }: { shortcuts: string }) => `Atajos activos:\n${shortcuts}`,
        shortcutsHelpEmpty: 'No hay atajos activos en este dispositivo.',
        shortcutsHelpCommandPalette: 'Abrir paleta de comandos',
        shortcutsHelpHelp: 'Abrir atajos de teclado',
        shortcutsHelpNewSession: 'Nueva sesiÃ³n',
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
      category: "Mascotas",
      wakeTitle: "Despertar mascota",
      wakeSubtitle: "Muestra la compaÃ±era en esta superficie.",
      tuckTitle: "Guardar mascota",
      tuckSubtitle: "Oculta la compaÃ±era en esta superficie.",
      resetPositionTitle: "Restablecer posiciÃ³n de la mascota",
      resetPositionSubtitle: "Devuelve la compaÃ±era a su lugar predeterminado.",
      chooseTitle: "Elegir mascota",
      chooseSubtitle: "Abre la configuraciÃ³n de mascotas.",
      refreshCodexTitle: "Actualizar mascotas de Codex",
      refreshCodexSubtitle: "Abre la configuraciÃ³n y detecta mascotas locales de Codex.",
    },
  },

  commandView: {
    completedWithNoOutput: "[Comando completado sin salida]",
  },

  delegation: {
    output: {
      title: "DelegaciÃ³n",
      deliverablesTitle: "Entregables",
    },
  },

  modelPickerOverlay: {
    refreshModelsA11y: "Actualizar modelos",
    loadingModelsA11y: "Cargando modelosâ¦",
    refreshingModelsA11y: "Actualizando modelosâ¦",
    searchPlaceholder: "Buscar modelosâ¦",
    customTitle: "Personalizadoâ¦",
    effectiveLabel: ({ label }: { label: string }) => `Efectivo: ${label}`,
  },

  voiceAssistant: {
    connecting: "Conectando...",
    active: "Asistente de voz activo",
    connectionError: "Error de conexiÃ³n",
    label: "Asistente de voz",
    tapToEnd: "Toca para finalizar",
  },

  voiceSurface: {
    start: "Iniciar",
    stop: "Detener",
    selectSessionToStart: "Selecciona una sesiÃ³n para iniciar la voz",
    targetSession: "SesiÃ³n objetivo",
    noTarget: "Ninguna sesiÃ³n seleccionada",
    clearTarget: "Limpiar objetivo",
    errors: {
        sendFailed: "No se pudo enviar tu mensaje a la sesiÃ³n.",
        sttFailed: "No se pudo transcribir lo que dijiste. IntÃ©ntalo de nuevo.",
        sttTimeout: "El reconocimiento de voz agotÃ³ el tiempo de espera. Revisa tu conexiÃ³n e intÃ©ntalo de nuevo.",
        sttAuthFailed: "El reconocimiento de voz rechazÃ³ la clave API. Revisa la clave y sus restricciones en Ajustes â Voz.",
        sttRateLimited: "El reconocimiento de voz tiene lÃ­mite de solicitudes. Espera un momento e intÃ©ntalo de nuevo.",
        missingSttBaseUrl: "Configura la URL del servidor de reconocimiento de voz en Ajustes â Voz.",
        missingSttApiKey: "AÃ±ade una clave API de reconocimiento de voz en Ajustes â Voz.",
        recordingStartFailed: "No se pudo iniciar el micrÃ³fono. Comprueba que ninguna otra app lo estÃ© usando.",
        recordingStopFailed: "No se pudo terminar la grabaciÃ³n. IntÃ©ntalo de nuevo.",
        deviceSttUnavailable: "El reconocimiento de voz no estÃ¡ disponible en este dispositivo. Elige otro proveedor de reconocimiento de voz en Ajustes â Voz.",
        speechPermissionDenied: "Se denegÃ³ el acceso al micrÃ³fono o al reconocimiento de voz. PermÃ­telo en los ajustes del dispositivo.",
        deviceSttStartFailed: "No se pudo iniciar el reconocimiento de voz. IntÃ©ntalo de nuevo.",
        localNeuralSttUnavailable: "El reconocimiento de voz en el dispositivo no estÃ¡ disponible en esta versiÃ³n. Elige otro proveedor de reconocimiento de voz en Ajustes â Voz.",
        localNeuralPackNotInstalled: "Descarga el modelo de voz en Ajustes â Voz.",
        localNeuralSttStartFailed: "No se pudo iniciar el reconocimiento de voz en el dispositivo. IntÃ©ntalo de nuevo.",
        localNeuralAudioCaptureFailed: "El micrÃ³fono se detuvo inesperadamente. IntÃ©ntalo de nuevo.",
        ttsFailed: "No se pudo reproducir la respuesta hablada. Revisa la sÃ­ntesis de voz en Ajustes â Voz.",
        voiceAgentRequiresFeature: ({ feature }: { feature: string }) => `El modo agente necesita activar Â«${feature}Â» en Ajustes â Funciones.`,
        voiceAgentUnavailable: "El agente de voz no estÃ¡ disponible en este servidor.",
        generic: "La voz tuvo un problema.",
    },
    a11y: {
      teleport: "Teletransportar agente de voz",
      toggleActivity: "Mostrar/ocultar actividad de voz",
      clearActivity: "Borrar actividad de voz",
      bargeIn: "Interrumpir",
      cancelTurn: "Cancelar respuesta",
    },
  },

  voiceActivity: {
    title: "Actividad de voz",
    empty: "AÃºn no hay actividad de voz.",
    clear: "Limpiar",
    format: {
      voiceAgent: "Agente de voz",
      you: "TÃº",
      assistant: "Asistente",
      assistantStreaming: "Asistenteâ¦",
      action: "AcciÃ³n",
      error: "Fallo",
      status: "Estado",
      started: "Iniciado",
      stopped: "Detenido",
      errorFallback: "fallo",
      eventFallback: "evento",
    },
  },

  devVoiceQa: {
    menuTitle: "Banco de pruebas QA de voz",
    menuSubtitle: "Controla el agente de voz real con prompts de texto",
    title: "Banco de pruebas QA de voz",
    subtitle: "Inicia el runtime de voz configurado y envÃ­a prompts sin usar el micrÃ³fono.",
    instructions: "Usa esta pantalla para probar el agente de voz local real o una sesiÃ³n de ElevenLabs con prompts de texto deterministas. Deja vacÃ­o el ID de sesiÃ³n para usar el objetivo de voz actual o la sesiÃ³n global del agente de voz.",
    configurationTitle: "ConfiguraciÃ³n",
    configuredProvider: "Proveedor configurado",
    qaProvider: "Proveedor QA activo",
    qaStatus: "Estado de QA",
    targetSession: "SesiÃ³n de destino actual",
    runtimeSession: "SesiÃ³n activa del runtime",
    inputsTitle: "Entradas",
    sessionIdLabel: "AnulaciÃ³n del ID de sesiÃ³n",
    sessionIdPlaceholder: "DÃ©jalo vacÃ­o para usar el objetivo de voz actual",
    initialContextLabel: "Contexto inicial",
    initialContextPlaceholder: "Contexto opcional enviado cuando se inicia la sesiÃ³n de QA",
    promptLabel: "InstrucciÃ³n",
    promptPlaceholder: "Escribe el texto que quieras enviar al agente de voz",
    contextUpdateLabel: "ActualizaciÃ³n de contexto",
    contextUpdatePlaceholder: "ActualizaciÃ³n de contexto opcional de seguimiento",
    actionsTitle: "Acciones",
    sendContext: "Enviar contexto",
    usesCurrentProvider: "Este banco de pruebas siempre usa tu configuraciÃ³n de voz actual y las integraciones reales del runtime.",
    localModeHint: "El QA local requiere Local voice con el modo de conversaciÃ³n configurado como Agent.",
    elevenLabsHint: "El QA de ElevenLabs requiere que tu proveedor de ElevenLabs estÃ© configurado y que la sesiÃ³n en tiempo real se conecte correctamente.",
    transcriptTitle: "TranscripciÃ³n QA",
    transcriptEmpty: "AÃºn no hay transcripciÃ³n QA.",
    activityTitle: "Actividad de voz",
    activityEmpty: "AÃºn no se ha capturado actividad de voz para la sesiÃ³n QA activa.",
  },

  server: {
    // Used by Server Configuration screen (app/(app)/server.tsx)
    serverConfiguration: "ConfiguraciÃ³n del Relay",
    enterServerUrl: "Ingresa una URL de Relay",
    notValidHappyServer: "No es un Relay Happier vÃ¡lido",
    changeServer: "Cambiar Relay",
    continueWithServer: "Â¿Continuar con este Relay?",
    resetToDefault: "Restablecer por defecto",
    resetServerDefault: "Â¿Restablecer Relay por defecto?",
    validating: "Validando...",
    validatingServer: "Validando Relay...",
    serverReturnedError: "El Relay devolviÃ³ un error",
    failedToConnectToServer: "FallÃ³ al conectar con el Relay",
    currentlyUsingCustomServer: "Actualmente usando Relay personalizado",
    customServerUrlLabel: "URL del Relay personalizado",
    advancedFeatureFooter:
      "Esta es una caracterÃ­stica avanzada. Solo cambia el Relay si sabes lo que haces. NecesitarÃ¡s cerrar sesiÃ³n e iniciarla nuevamente despuÃ©s de cambiar de Relays.",
    useThisServer: "Usar este Relay",
    autoConfigHint:
      "Si alojas tu propio Relay: configÃºralo primero, luego inicia sesiÃ³n (o crea una cuenta) y, por Ãºltimo, conecta tu terminal.",
    renameServer: "Renombrar Relay",
    renameServerPrompt: "Introduce un nuevo nombre para este Relay.",
    renameServerGroup: "Renombrar grupo de Relays",
    renameServerGroupPrompt:
      "Introduce un nuevo nombre para este grupo de Relays.",
    serverNamePlaceholder: "Nombre del Relay",
    cannotRenameCloud: "No puedes renombrar el Relay en la nube.",
    removeServer: "Eliminar Relay",
    removeServerConfirm: ({ name }: { name: string }) =>
      `Â¿Eliminar "${name}" de los Relays guardados?`,
    removeServerDisconnectsThisComputer: ({ name }: { name: string }) => `Este ordenador tambiÃ©n se desconectarÃ¡ de "${name}" y se detendrÃ¡n las sesiones de agente que se ejecuten aquÃ­ para Ã©l.`,
    removeServerMayDisconnectThisComputer: ({ name }: { name: string }) => `Si este ordenador estÃ¡ conectado a "${name}", tambiÃ©n se desconectarÃ¡ y se detendrÃ¡n las sesiones de agente que se ejecuten aquÃ­ para Ã©l.`,
    removeServerEndsSessions: ({ count }: { count: number }) => count === 1 ? 'Ahora hay 1 sesiÃ³n de agente en curso aquÃ­.' : `Ahora hay ${count} sesiones de agente en curso aquÃ­.`,
    removeServerKeepsUserService: ({ name }: { name: string }) => `El servicio en segundo plano de este ordenador para "${name}" se configurÃ³ fuera de Happier, asÃ­ que se queda como estÃ¡.`,
    removeServerDisconnectFailed: 'Este ordenador no pudo desconectarse de este relay, asÃ­ que se conservÃ³. IntÃ©ntalo de nuevo.',
    removeServerAnywayTitle: 'Â¿Eliminar de todos modos?',
    removeServerAnywayBody: ({ name }: { name: string }) => `No se pudieron comprobar los servicios en segundo plano de este ordenador, asÃ­ que un servicio para "${name}" podrÃ­a seguir funcionando aquÃ­ despuÃ©s de eliminarlo. Puedes quitarlo mÃ¡s tarde con la CLI de Happier.`,
    removeServerAnywayConfirm: 'Eliminar de todos modos',
    removeServerGroup: "Eliminar grupo de Relays",
    removeServerGroupConfirm: ({ name }: { name: string }) =>
      `Â¿Eliminar "${name}" de los grupos de Relays guardados?`,
    cannotRemoveCloud: "No puedes eliminar el Relay en la nube.",
    signOutThisServer: "Â¿Cerrar sesiÃ³n tambiÃ©n en este Relay?",
    signOutThisServerPrompt:
      "Se encontraron credenciales guardadas para este Relay en este dispositivo.",
    savedServersTitle: "Relays guardados",
    signedIn: "Con sesiÃ³n iniciada",
    signedOut: "SesiÃ³n cerrada",
    authStatusUnknown: "Estado de autenticaciÃ³n desconocido",
    switchToServer: "Cambiar a este Relay",
    active: "Activo",
    default: "Predeterminado",
    addServerTitle: "AÃ±adir Relay",
    switchForThisTab: "Cambiar para esta pestaÃ±a",
    makeDefaultOnDevice: "Hacer predeterminado en este dispositivo",
    serverNameLabel: "Nombre del Relay",
    addAndUse: "AÃ±adir y usar",
      addTargetsTitle: "AÃ±adir",
      addServerSubtitle: "AÃ±ade un Relay nuevo y cÃ¡mbiate a Ã©l",
      notificationAddServerHint: "Este Relay aÃºn no estÃ¡ guardado en este dispositivo. AÃ±Ã¡delo abajo para continuar.",
      serverCount: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "Relay", plural: "Relays" })}`,
      useCanonicalServerUrlTitle: "Â¿Usar la URL canÃ³nica del Relay?",
    useCanonicalServerUrlBody:
      "Este Relay anuncia una URL canÃ³nica que deberÃ­a funcionar desde otros dispositivos. Â¿Quieres usarla en lugar de la que ingresaste?",
    insecureHttpUrlTitle: "URL del Relay insegura",
    insecureHttpUrlBody:
      "Esta URL usa http:// y puede que no funcione desde tu telÃ©fono o fuera de tu LAN. Usa HTTPS si es posible. Â¿Continuar de todos modos?",
    signedOutSwitchConfirmTitle: "No estÃ¡s conectado",
    signedOutSwitchConfirmBody:
      "Â¿Cambiar a este Relay y continuar a la pantalla de inicio para que puedas iniciar sesiÃ³n o crear una cuenta?",
    addServerGroupTitle: "AÃ±adir grupo de Relays",
    addServerGroupSubtitle: "Crea un grupo reutilizable de Relays",
    serverGroupNameLabel: "Nombre del grupo",
    serverGroupNamePlaceholder: "Mi grupo de Relays",
    serverGroupServersLabel: "RelÃ©s",
    saveServerGroup: "Guardar grupo",
    serverGroupMustHaveServer:
      "Un grupo de Relays debe incluir al menos un Relay.",
    relayDrift: {
        bannerDifferentRelayTitle: 'El servicio en segundo plano estÃ¡ conectado a otro Relay',
        bannerNeedsAuthTitle: 'El servicio en segundo plano debe iniciar sesiÃ³n en este Relay',
        bannerNeedsAuthDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `La aplicaciÃ³n usa ${activeRelayUrl}, pero el servicio en segundo plano todavÃ­a necesita aprobaciÃ³n o inicio de sesiÃ³n.`,
        bannerAccountMismatchTitle: 'El servicio en segundo plano tiene la sesiÃ³n iniciada con otra cuenta',
        bannerAccountMismatchDescription: ({ relay, account, appAccount }: { relay: string; account: string; appAccount: string }) => `Este ordenador estÃ¡ conectado a ${relay} como ${account}, no como ${appAccount}.`,
        bannerNotConfiguredTitle: 'El servicio en segundo plano aÃºn no estÃ¡ conectado a este Relay',
        bannerNotConfiguredDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `La aplicaciÃ³n usa ${activeRelayUrl}, pero este ordenador todavÃ­a no ha terminado de conectar el servicio en segundo plano.`,
        bannerNotInstalledTitle: 'El servicio en segundo plano no estÃ¡ instalado para este Relay',
        bannerNotInstalledDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `La aplicaciÃ³n usa ${activeRelayUrl}, pero este ordenador todavÃ­a necesita instalar el servicio en segundo plano para Ã©l.`,
        bannerNotRunningTitle: 'El servicio en segundo plano estÃ¡ instalado pero no se estÃ¡ ejecutando',
        bannerNotRunningDescription: ({ activeRelayUrl }: { activeRelayUrl: string }) =>
            `La aplicaciÃ³n usa ${activeRelayUrl}, pero el servicio en segundo plano estÃ¡ detenido y debe iniciarse de nuevo.`,
        repairAction: 'Conectar el servicio en segundo plano a este Relay',
        connectHereAction: 'Conectar este ordenador aquÃ­',
        connectedElsewhere: ({ relay }: { relay: string }) => `Este ordenador estÃ¡ conectado a ${relay}.`,
        connectedElsewhereAs: ({ relay, account }: { relay: string; account: string }) => `Este ordenador estÃ¡ conectado a ${relay} como ${account}.`,
        serviceConnectedElsewhere: ({ relay }: { relay: string }) => `El servicio en segundo plano estÃ¡ conectado a ${relay}.`,
        progressTitle: 'Conectando el servicio en segundo plano a este Relay',
        progressStepPrepare: 'Preparar el servicio en segundo plano',
        progressStepAuthenticate: 'Finalizar el inicio de sesiÃ³n y la aprobaciÃ³n',
        statusUnknown: 'Desconocido',
    },
    retention: {
      title: "Politica de retencion",
      summary: "Resumen",
      keepForever: "Sin eliminacion automatica",
      automaticDeletionEnabled: "La eliminaciÃ³n automÃ¡tica estÃ¡ activada",
      detailsUnavailable: "La eliminaciÃ³n automÃ¡tica estÃ¡ activada, pero este cliente no puede mostrar todas las polÃ­ticas activas",
      singlePolicySummary: ({ domain, policy }: { domain: string; policy: string }) => `${domain}: ${policy}`,
      relayCleanupSummary: ({ policies }: { policies: string }) => `Este relay limpia ${policies}.`,
      relayCleanupAfterDays: ({ domain, count }: { domain: string; count: number }) => `${domain} despuÃ©s de ${count} ${plural({ count, singular: 'dÃ­a', plural: 'dÃ­as' })}`,
      relayCleanupInactiveSessionsAfterDays: ({ count }: { count: number }) => `sesiones inactivas despuÃ©s de ${count} ${plural({ count, singular: 'dÃ­a', plural: 'dÃ­as' })}`,
      deleteInactiveSessionsDays: ({ count }: { count: number }) => `Elimina sesiones inactivas despues de ${count} ${plural({ count, singular: 'dia', plural: 'dias' })}.`,
      deleteOlderThanDays: ({ count }: { count: number }) => `Elimina datos despues de ${count} ${plural({ count, singular: 'dia', plural: 'dias' })}.`,
      sessionNotice: ({ count }: { count: number }) => `Este servidor elimina sesiones inactivas despues de ${count} ${plural({ count, singular: 'dia', plural: 'dias' })} de inactividad.`,
      sessions: "Sesiones",
      sessionMessages: "Transcripciones de sesiÃ³n",
      sidechainMessages: "Transcripciones de subagentes",
      accountChanges: "Cambios de la cuenta",
      voiceSessionLeases: "Arrendamientos de sesiones de voz",
      feedItems: "Elementos del feed",
      sessionShareAccessLogs: "Registros de acceso a sesiones compartidas",
      publicShareAccessLogs: "Registros de acceso a enlaces publicos",
      terminalAuthRequests: "Solicitudes de autenticacion del terminal",
      accountAuthRequests: "Solicitudes de autenticacion de la cuenta",
      authPairingSessions: "Sesiones de emparejamiento de autenticacion",
      repeatKeys: "Claves de repeticion",
      globalLocks: "Bloqueos globales",
      automationRuns: "Ejecuciones de automatizacion",
      automationRunEvents: "Eventos de ejecucion de automatizacion",
    },
    multiServerView: {
      title: "Vista concurrente de mÃºltiples Relays",
      footer:
        "Elige si quieres combinar varios Relays en una sola lista de sesiones.",
      enableTitle: "Habilitar vista concurrente",
      enableSubtitle:
        "Mostrar juntas las sesiones de los Relays seleccionados",
      presentationTitle: "Modo de presentaciÃ³n",
      presentation: {
        flatWithBadges: "Lista plana con insignias de Relay",
        groupedByServer: "Agrupado por Relay",
      },
    },
  },

  sessionTags: {
    searchOrAddPlaceholder: "Buscar o aÃ±adir etiquetas",
    editTagsLabel: "Editar etiquetas",
    noTagsFound: "No se encontraron etiquetas",
    newTagItem: "Nueva etiquetaâ¦",
    newTagTitle: "Nueva etiqueta",
    newTagMessage: "Introduce un nombre para la nueva etiqueta.",
    newTagConfirm: "AÃ±adir",
  },

  sessionDrafts: {
    sectionTitle: 'Borradores', badge: 'Borrador', untitled: 'Borrador sin tÃ­tulo', continueEditing: 'Continuar editando', startAnother: 'Empezar otro', startedOpen: "SesiÃ³n iniciada Â· Abrir",
    status: { offline: 'Sin conexiÃ³n', syncing: 'Sincronizando', conflict: 'Conflicto', machineUnavailable: 'MÃ¡quina no disponible', attachmentNeedsAttention: 'El archivo adjunto requiere atenciÃ³n', starting: 'Iniciando', startFailed: 'No se pudo iniciar' },
    error: { title: 'Error del borrador', storageDescription: 'No se pudo guardar este borrador en este dispositivo. Copia el texto en un lugar seguro antes de salir; se volverÃ¡ a intentar guardar en la prÃ³xima ediciÃ³n.', encryptionDescription: "Este dispositivo no pudo sincronizar el borrador.", showDetailsHint: 'Muestra por quÃ© este borrador tiene un error' },
    new: { action: 'Nuevo borrador' }, delete: { action: 'Eliminar borrador', confirmTitle: 'Â¿Eliminar borrador?', confirmDescription: 'Este borrador se eliminarÃ¡ de tus dispositivos.' },
    conflict: { title: 'Conflicto de borrador', description: 'Este campo cambiÃ³ en otro dispositivo.', mine: 'En este dispositivo', synced: 'Sincronizado', useSynced: 'Usar sincronizado', keepDevice: 'Conservar dispositivo', copyMine: 'Copiar el mÃ­o', copied: 'Copiado', copyFailed: 'No se pudo copiar', field: { text: 'Texto', mentions: 'Menciones', attachments: 'Adjuntos', recipient: 'Destinatario', agentContinuation: 'ContinuaciÃ³n del agente', executionRunDelivery: 'Entrega de ejecuciÃ³n' } },
  },
  sessionsList: {
    serverHeader: ({ server }: { server: string }) => `Servidor: ${server}`,
    storagePersistedTab: "Happier",
    storageDirectTab: "Directas",
    renameWorkspace: 'Renombrar espacio de trabajo',
    renameWorkspacePromptTitle: 'Renombrar espacio de trabajo',
    renameWorkspacePromptPlaceholder: 'Introduce un nombre...',
    resetWorkspaceName: 'Restablecer nombre',
    viewOptions: 'Opciones de vista',
    searchSessions: 'Buscar sesiones',
    searchSessionsPlaceholder: 'Buscar sesiones...',
    filterByTags: 'Filtrar por etiquetas',
    folders: 'Carpetas',
    addFolder: 'AÃ±adir carpeta',
    addFolderPromptTitle: 'AÃ±adir carpeta',
    addSubfolder: 'AÃ±adir subcarpeta',
    addSubfolderPromptTitle: 'AÃ±adir subcarpeta',
    folderNamePlaceholder: 'Nombre de carpeta',
    renameFolder: 'Renombrar carpeta',
    renameFolderPromptTitle: 'Renombrar carpeta',
    moveFolder: 'Mover carpeta',
    deleteFolder: 'Eliminar carpeta',
    deleteFolderPromptTitle: 'Eliminar carpeta',
    deleteFolderPromptDescription: 'Las sesiones de esta carpeta permanecerÃ¡n en el espacio de trabajo.',
    newSessionInFolder: 'Nueva sesiÃ³n en carpeta',
    clearFolderFocus: 'Borrar foco de carpeta',
    folderVisibility: 'Visibilidad de carpetas',
    folderViewTree: 'Vista de carpetas',
    folderViewOff: 'Ocultar carpetas',
    folderSortMode: 'Orden de carpetas',
    folderSortFoldersFirst: 'Carpetas primero',
    folderSortFoldersFirstDescription: 'Muestra las carpetas antes de las sesiones en cada grupo.',
    folderSortMixed: 'Mezcladas con sesiones',
    folderSortMixedDescription: 'MantÃ©n carpetas y sesiones en orden personalizado.',
    folderSortMixedDisabledInDateMode: 'El orden mixto de carpetas estÃ¡ disponible en el orden personalizado.',
    filters: 'Filtros',
    moveToFolder: 'Mover a carpeta',
    moveToWorkspaceRoot: 'RaÃ­z del espacio de trabajo',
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
        dragA11yBlockedDateOrderingMode: 'El orden de las sesiones lo controla la ordenaciÃ³n por fecha actual.',
        selectionSelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionA11ySelectedCount: ({ count }: { count: number }) => count === 1 ? '1 session selected' : `${count} sessions selected`,
        selectionCheckboxA11yLabel: 'Seleccionar sesiÃ³n',
        selectionSelectAction: 'Seleccionar',
        selectionSelectAllVisible: 'Seleccionar todo',
        selectionSelectAllVisibleA11yLabel: 'Seleccionar todas las sesiones visibles',
        selectionAddTags: 'AÃ±adir etiquetas',
        selectionRemoveTags: 'Quitar etiquetas',
        selectionSetTags: 'Definir etiquetas',
        selectionKeepInAttention: 'Mantener en Requiere atenciÃ³n',
        selectionRemoveFromAttention: 'Quitar de Requiere atenciÃ³n',
        selectionAddTagsPromptTitle: 'AÃ±adir etiquetas',
        selectionRemoveTagsPromptTitle: 'Quitar etiquetas',
        selectionSetTagsPromptTitle: 'Definir etiquetas',
        selectionTagsPromptMessage: 'Separa las etiquetas con comas.',
        selectionTagsPlaceholder: 'tag-uno, tag-dos',
        selectionCancelA11yLabel: 'Cancelar selecciÃ³n de sesiones',
        selectionProgress: ({ completed, total }: { completed: number; total: number }) => `${completed} of ${total} complete`,
        selectionCancelRunningA11yLabel: 'Cancelar la acciÃ³n sobre las sesiones seleccionadas',
        selectionResult: ({ succeeded, failed, skipped }: { succeeded: number; failed: number; skipped: number }) => `${succeeded} succeeded, ${failed} failed, ${skipped} skipped`,
        selectionDismissResultA11yLabel: 'Descartar el resultado de la acciÃ³n sobre las sesiones seleccionadas',
        selectionConfirm: ({ action, count }: { action: string; count: number }) => `${action} ${count} selected ${count === 1 ? 'session' : 'sessions'}?`,
        selectionConfirmA11yLabel: ({ action }: { action: string }) => `Confirm ${action}`,
        selectionMoveSheetSourceLabel: ({ count }: { count: number }) => `${count} selected ${count === 1 ? 'session' : 'sessions'}`,
        orderingMode: {
            title: 'Orden de sesiones',
            description: 'Elige el orden manual o una ordenaciÃ³n estable por fecha.',
            custom: 'Custom order',
            created: 'Sort by created date',
            updated: 'Sort by last activity',
        },
    attentionSectionTitle: 'Requiere atenciÃ³n',
    reminders: {
      due: 'Recordatorio pendiente',
      title: 'Recordarme', inOneHour: 'En 1 hora', inThreeHours: 'En 3 horas',
      tomorrowMorning: 'MaÃ±ana por la maÃ±ana', nextWeek: 'La prÃ³xima semana', custom: 'Elegir fecha y horaâ¦',
      customTitle: 'Elegir fecha y hora', customMessage: 'Introduce una fecha y hora locales',
      customPlaceholder: '2026-09-08 09:00', futureTimeRequired: 'Elige una hora futura.',
      dateLabel: 'Fecha', timeLabel: 'Hora', addToPresets: 'AÃ±adir a preajustes',
      datePlaceholder: 'AAAA-MM-DD', hourLabel: 'h', minuteLabel: 'min',
      setReminder: 'Establecer recordatorio',
      remove: 'Eliminar recordatorio',
      presetPreviewUnavailable: 'Elige una hora futura vÃ¡lida para previsualizar el preajuste.',
      managePresets: 'Gestionar preajustes', managePresetsMessage: 'Renombra, reordena o elimina tus recordatorios guardados.',
      presetName: 'Nombre del preajuste', movePresetUp: 'Mover hacia arriba', movePresetDown: 'Mover hacia abajo',
      noPresets: 'No hay preajustes guardados', noPresetsMessage: 'Guarda uno la prÃ³xima vez que elijas un recordatorio personalizado.',
    },
    appearance: {
      setColor: 'Definir color',
      customColor: 'Color personalizadoâ¦',
      customColorTitle: 'Color personalizado',
      customColorMessage: 'Elige un tono o introduce un valor hexadecimal.',
      invalidColor: 'Usa un valor hexadecimal como #3A7BD5.',
      removeColor: 'Quitar color',
      inheritedFromProject: 'Del proyecto',
      customColorLabel: ({ hex }: { hex: string }) => `Color personalizado ${hex}`,
      colors: { blue: 'Azul', green: 'Verde', orange: 'Naranja', yellow: 'Amarillo', red: 'Rojo', indigo: 'Ãndigo', purple: 'Morado' },
    },
    workingSectionTitle: 'Trabajando',
    hideInactiveSessions: 'Ocultar sesiones inactivas',
    showInactiveSessions: 'Mostrar sesiones inactivas',
  },

  directSessions: {
    browseTitle: "Explorar sesiones del proveedor",
    browseOpenExisting: "Explorar sesiones del proveedor",
    browseActionSubtitle: "Elige una mÃ¡quina, un proveedor y una sesiÃ³n para abrirla aquÃ­.",
    browseFiltersTitle: "Seleccionar origen",
    browseMachines: "MÃ¡quinas",
    browseProviders: "Proveedores",
    browseSources: "Fuentes",
    browseSourceCodexUserHome: "Mi directorio Codex",
    browseSourceCodexConnectedServices: ({ service }: { service: string }) => `${service} connected services`,
    browseSourceClaudeDefault: "ConfiguraciÃ³n predeterminada de Claude",
    browseSourceOpenCodeDefault: "Servidor predeterminado de OpenCode",
    browseSourceAcpAgentSessions: 'Sesiones del agente',
    browseSourcePiDefault: "Directorio predeterminado del agente Pi",
    browseCandidates: "Sesiones disponibles",
    browseNoMachines: "AÃºn no hay mÃ¡quinas disponibles para sesiones directas.",
    browseNoCandidates: "No se encontraron sesiones del proveedor para esta mÃ¡quina y este proveedor.",
    browseActivityRunning: "En ejecuciÃ³n",
        browseActivityRunningNow: "En ejecuciÃ³n",
    browseActivityRecent: "Reciente",
    browseActivityIdle: "Inactiva",
    browseActivityUnknown: "Desconocida",
        browseSearchPlaceholder: "Buscar sesionesâ¦",
        browseNoSearchResults: "Ninguna sesiÃ³n coincide todavÃ­a con esta bÃºsqueda.",
    browseLoadMore: "Cargar mÃ¡s sesiones",
    browseFailedToLoad: "No se pudieron cargar las sesiones del proveedor.",
    browseLinkFailed: "No se pudo vincular la sesiÃ³n del proveedor seleccionada.",
    deleteCandidateActionsAccessibilityLabel: ({ title }: { title: string }) => `MÃ¡s acciones para ${title}`,
    deleteCandidateConfirmTitle: "Â¿Eliminar la sesiÃ³n del proveedor?",
    deleteCandidateConfirmMessage: ({ title, provider }: { title: string; provider: string }) => `Â¿Eliminar â${title}â de ${provider}? Esta acciÃ³n no se puede deshacer.`,
    deleteCandidateFailed: "No se pudo eliminar la sesiÃ³n del proveedor.",
  },

    workspacePresentation: {
        checkoutKinds: {
            primary: 'Copia de trabajo principal',
            git_worktree: 'Ã¡rbol de trabajo de Git',
        },
    },
    sourceControlWorkspace: {
        createTitle: 'Crear espacio de trabajo vinculado',
        createSubtitle: 'Agrega esta copia de trabajo a un espacio de trabajo vinculado y abre su configuraciÃ³n.',
        otherCheckoutsTitle: 'Otras copias de trabajo',
        unlinkedWorktreesTitle: 'Ãrboles de trabajo sin vincular',
        createSessionInWorktreeTitle: 'Crear sesiÃ³n aquÃ­',
        adoptWorktreeTitle: 'AÃ±adir worktree al espacio de trabajo',
    },

	  sessionInfo: {
	    // Used by Session Info screen (app/(app)/session/[id]/info.tsx)
	    title: "InformaciÃ³n de la sesiÃ³n",
	    killSession: "Terminar sesiÃ³n",
    killSessionConfirm: "Â¿Seguro que quieres terminar esta sesiÃ³n?",
    stopSession: "Detener sesiÃ³n",
    stopSessionConfirm: "Â¿Seguro que quieres detener esta sesiÃ³n?",
    stopSessionControlUnavailable: "Happier no pudo acceder a los controles de la sesiÃ³n. AsegÃºrate de que la mÃ¡quina de la sesiÃ³n y el daemon estÃ©n conectados e intÃ©ntalo de nuevo.",
    archiveSession: "Archivar sesiÃ³n",
    archiveSessionConfirm: "Â¿Seguro que quieres archivar esta sesiÃ³n?",
    workspaceTitle: "Espacio de trabajo",
    workspaceLabel: "Espacio de trabajo",
    linkWorkspaceTitle: "Vincular este espacio de trabajo",
    linkWorkspaceSubtitle: "Crea un espacio de trabajo vinculado desde esta ruta de sesiÃ³n y abre su configuraciÃ³n.",
    openWorkspaceTitle: "Abrir espacio de trabajo",
    openWorkspaceSubtitle: "Abre los detalles y la configuraciÃ³n del espacio de trabajo vinculado.",
    createWorktreeTitle: "Crear worktree",
    createWorktreeSubtitle: "Inicia una nueva sesiÃ³n que crearÃ¡ un worktree de Git en este espacio de trabajo vinculado.",
    locationLabel: "UbicaciÃ³n",
    checkoutLabel: "Copia de trabajo",
    happySessionIdCopied: "ID de sesiÃ³n de Happier copiado al portapapeles",
    failedToCopySessionId: "FallÃ³ al copiar ID de sesiÃ³n de Happier",
    happySessionId: "ID de sesiÃ³n de Happier",
    claudeCodeSessionId: "ID de sesiÃ³n de Claude Code",
    claudeCodeSessionIdCopied:
      "ID de sesiÃ³n de Claude Code copiado al portapapeles",
    aiProfile: "Perfil de IA",
    aiProvider: "Proveedor de IA",
    failedToCopyClaudeCodeSessionId:
      "FallÃ³ al copiar ID de sesiÃ³n de Claude Code",
    codexSessionId: "ID de sesiÃ³n de Codex",
    codexSessionIdCopied: "ID de sesiÃ³n de Codex copiado al portapapeles",
    failedToCopyCodexSessionId: "FallÃ³ al copiar ID de sesiÃ³n de Codex",
    opencodeSessionId: "ID de sesiÃ³n de OpenCode",
    opencodeSessionIdCopied: "ID de sesiÃ³n de OpenCode copiado al portapapeles",
    auggieSessionId: "ID de sesiÃ³n de Auggie",
    auggieSessionIdCopied: "ID de sesiÃ³n de Auggie copiado al portapapeles",
    geminiSessionId: "ID de sesiÃ³n de Gemini",
    geminiSessionIdCopied: "ID de sesiÃ³n de Gemini copiado al portapapeles",
    qwenSessionId: "ID de sesiÃ³n de Qwen Code",
    qwenSessionIdCopied: "ID de sesiÃ³n de Qwen Code copiado al portapapeles",
    kimiSessionId: "ID de sesiÃ³n de Kimi",
    kimiSessionIdCopied: "ID de sesiÃ³n de Kimi copiado al portapapeles",
    kiloSessionId: "ID de sesiÃ³n de Kilo",
    kiloSessionIdCopied: "ID de sesiÃ³n de Kilo copiado al portapapeles",
    kiroSessionId: "ID de sesiÃ³n de Kiro",
    kiroSessionIdCopied: "ID de sesiÃ³n de Kiro copiado al portapapeles",
    devinSessionId: "ID de sesiÃ³n de Devin",
    devinSessionIdCopied: "ID de sesiÃ³n de Devin copiado al portapapeles",
    agySessionId: "ID de sesiÃ³n de Agy",
    agySessionIdCopied: "ID de sesiÃ³n de Agy copiado al portapapeles",
    fxSessionId: "ID de sesiÃ³n de FX",
    fxSessionIdCopied: "ID de sesiÃ³n de FX copiado al portapapeles",
    droidSessionId: "ID de sesiÃ³n de Factory Droid",
    codebuddySessionId: "ID de sesiÃ³n de CodeBuddy",
    droidSessionIdCopied: "ID de sesiÃ³n de Factory Droid copiado al portapapeles",
    codebuddySessionIdCopied: "ID de sesiÃ³n de CodeBuddy copiado al portapapeles",
    customAcpSessionId: "ID de sesiÃ³n de ACP personalizado",
    grokSessionId: "ID de sesiÃ³n de Grok",
    grokSessionIdCopied: "ID de sesiÃ³n de Grok copiado al portapapeles",
    customAcpSessionIdCopied: "ID de sesiÃ³n de ACP personalizado copiado al portapapeles",
    piSessionId: "ID de sesiÃ³n de Pi",
    piSessionIdCopied: "ID de sesiÃ³n de Pi copiado al portapapeles",
    copilotSessionId: "ID de sesiÃ³n de Copilot",
    copilotSessionIdCopied: "ID de sesiÃ³n de Copilot copiado al portapapeles",
    cursorSessionId: "ID de sesiÃ³n de Cursor",
    cursorSessionIdCopied: "ID de sesiÃ³n de Cursor copiado al portapapeles",
    metadataCopied: "Metadatos copiados al portapapeles",
    failedToCopyMetadata: "FallÃ³ al copiar metadatos",
    failedToKillSession: "FallÃ³ al terminar sesiÃ³n",
    failedToStopSession: "FallÃ³ al detener sesiÃ³n",
    failedToArchiveSession: "FallÃ³ al archivar sesiÃ³n",
    connectionStatus: "Estado de conexiÃ³n",
    created: "Creado",
    lastUpdated: "Ãltima actualizaciÃ³n",
    sequence: "Secuencia",
    quickActions: "Acciones rÃ¡pidas",
    markSessionRead: "Marcar como leÃ­da",
    markSessionReadSubtitle: "Quitar la atenciÃ³n no leÃ­da de esta sesiÃ³n",
    markSessionUnread: "Marcar como no leÃ­da",
    markSessionUnreadSubtitle: "Mantener esta sesiÃ³n en tu lista de no leÃ­das",
    keepInAttention: "Mantener en Requiere atenciÃ³n",
    keepInAttentionSubtitle: "La mantiene aquÃ­ incluso despuÃ©s de leerla",
    removeFromAttention: "Quitar de Requiere atenciÃ³n",
    removeFromAttentionSubtitle: "Deja que vuelva a bajar en la lista al leerla",
    executionRunsSubtitle: "Ver ejecuciones de esta sesiÃ³n",
    automationsTitle: "Automatizaciones",
    automationsSubtitle: "Gestiona mensajes programados para esta sesiÃ³n",
    viewSessionLogTitle: "Ver registro de sesiÃ³n",
    viewSessionLogSubtitle: "Abrir el final del registro en vivo para esta sesiÃ³n",
    pinSession: "Fijar sesiÃ³n",
        unpinSession: "Desfijar sesiÃ³n",
        pinLimitExceeded: ({ count }: { count: number }) => `Puedes fijar hasta ${count.toLocaleString()} sesiones. Desfija otra sesiÃ³n y vuelve a intentarlo.`,
    copyResumeCommand: "Copiar comando de reanudaciÃ³n",
    resumeCommand: ({ sessionId }: { sessionId: string }) => `happier resume ${sessionId}`,
    viewMachine: "Ver mÃ¡quina",
    viewMachineSubtitle: "Ver detalles de mÃ¡quina y sesiones",
    killSessionSubtitle: "Terminar inmediatamente la sesiÃ³n",
    stopSessionSubtitle: "Detener el proceso de la sesiÃ³n",
    archiveSessionSubtitle: "Mover esta sesiÃ³n a Archivadas",
    archivedSessions: "Sesiones archivadas",
    inactiveAndArchivedSessions: "Sesiones inactivas y archivadas",
    unarchiveSession: "Desarchivar sesiÃ³n",
    unarchiveSessionConfirm: "Â¿Seguro que quieres desarchivar esta sesiÃ³n?",
    unarchiveSessionSubtitle: "Mover esta sesiÃ³n de vuelta a Inactivas",
    failedToUnarchiveSession: "FallÃ³ al desarchivar sesiÃ³n",
    metadata: "Metadatos",
    host: "Host (servidor)",
    path: "Ruta",
    operatingSystem: "Sistema operativo",
    processId: "ID del proceso",
    happyHome: "Directorio de Happier",
    attachFromTerminal: "Adjuntar desde la terminal",
    tmuxTarget: "Destino de tmux",
    tmuxFallback: "Fallback de tmux",
    copyMetadata: "Copiar metadatos",
    copyDebugInformation: "Copiar informaciÃ³n",
    sessionInformation: "InformaciÃ³n de la sesiÃ³n",
    happierSessionId: "ID de sesiÃ³n de Happier",
    providerSessionId: ({ provider }: { provider: string }) => `ID de sesiÃ³n de ${provider}`,
    debugInformationCopyLabel: "InformaciÃ³n",
    providerSessionLogs: ({ provider }: { provider: string }) => `Registros de sesiÃ³n de ${provider}`,
    agentState: "Estado del agente",
    rawJsonDevMode: "JSON sin procesar (modo desarrollador)",
    sessionStatus: "Estado de la sesiÃ³n",
    fullSessionObject: "Objeto de sesiÃ³n completo",
    controlledByUser: "Controlado por el usuario",
    pendingRequests: "Solicitudes pendientes",
    activity: "Actividad",
    thinking: "Pensando",
    thinkingSince: "Pensando desde",
    thinkingLevel: "Nivel de pensamiento",
    peerReportFrom: ({ name }: { name: string }) => `Informe de ${name}`,
    peerMessageFrom: ({ name }: { name: string }) => `Mensaje de ${name}`,
    peerUnnamedSender: "otro agente",
    cliVersion: "VersiÃ³n del CLI",
    cliVersionOutdated: "ActualizaciÃ³n de CLI requerida",
    cliVersionOutdatedMessage: ({
      currentVersion,
      requiredVersion,
    }: {
      currentVersion: string;
      requiredVersion: string;
    }) =>
      `VersiÃ³n ${currentVersion} instalada. Actualice a ${requiredVersion} o posterior`,
    updateCliInstructions:
      "Por favor ejecute happier self update",
    deleteSession: "Eliminar sesiÃ³n",
    deleteSessionSubtitle: "Eliminar permanentemente esta sesiÃ³n",
    deleteSessionConfirm: "Â¿Eliminar sesiÃ³n permanentemente?",
    deleteSessionWarning:
      "Esta acciÃ³n no se puede deshacer. Todos los mensajes y datos asociados con esta sesiÃ³n se eliminarÃ¡n permanentemente.",
    stopAndDeleteSession: "Detener y eliminar",
    stopAndDeleteSessionWarning: "Esto detendrÃ¡ la sesiÃ³n y eliminarÃ¡ permanentemente todos sus mensajes y datos. Esta acciÃ³n no se puede deshacer.",
    failedToDeleteSession: "Error al eliminar la sesiÃ³n",
    sessionDeleted: "SesiÃ³n eliminada exitosamente",
    manageSharing: "Gestionar acceso",
    manageSharingSubtitle:
      "Comparte esta sesiÃ³n con amigos o crea un enlace pÃºblico",
    renameSession: "Renombrar SesiÃ³n",
    renameSessionSubtitle: "Cambiar el nombre de visualizaciÃ³n de esta sesiÃ³n",
    renameSessionPlaceholder: "Introduce el nombre de la sesiÃ³n...",
    forkSession: "Bifurcar sesiÃ³n",
    forkSessionSubtitle: "Crear una nueva sesiÃ³n desde el contexto mÃ¡s reciente",
    newSessionSameSetup: "Nueva sesiÃ³n con la misma configuraciÃ³n",
    newSessionSameSetupSubtitle: "Reutiliza la mÃ¡quina, la carpeta, el motor, el modelo y las opciones de esta sesiÃ³n.",
    failedToRenameSession: "Error al renombrar la sesiÃ³n",
    failedToMarkSessionRead: "Error al marcar la sesiÃ³n como leÃ­da",
    failedToMarkSessionUnread: "Error al marcar la sesiÃ³n como no leÃ­da",
    sessionRenamed: "SesiÃ³n renombrada exitosamente",
  },

  components: {
    emptyMainScreen: {
      // Used by SessionGettingStartedGuidance component
      readyToCode: "Â¿Listo para programar?",
      installCli: "Instale el Happier CLI",
      runIt: "EjecÃºtelo",
      scanQrCode: "Escanee el cÃ³digo QR",
      openCamera: "Abrir cÃ¡mara",
      runCommand: "$ happier",
    },
    emptyMessages: {
      noMessagesYet: "AÃºn no hay mensajes",
      created: ({ time }: { time: string }) => `Creado ${time}`,
    },
    emptySessionsTablet: {
      noActiveSessions: "No hay sesiones activas",
      startNewSessionDescription:
        "Inicia una nueva sesiÃ³n en cualquiera de tus mÃ¡quinas conectadas.",
      startNewSessionButton: "Iniciar nueva sesiÃ³n",
      openTerminalToStart:
        "Abre un nuevo terminal en tu computadora para iniciar una sesiÃ³n.",
    },
  },

  zen: {
    title: "Zen",
    add: {
      placeholder: "Â¿QuÃ© hay que hacer?",
    },
    home: {
      noTasksYet: "AÃºn no hay tareas. Toca + para aÃ±adir una.",
    },
    view: {
      workOnTask: "Trabajar en la tarea",
      clarify: "Aclarar",
      delete: "Eliminar",
      linkedSessions: "Sesiones vinculadas",
      tapTaskTextToEdit: "Toca el texto de la tarea para editar",
    },
  },

  agentInput: {
      keepKeyboard: { label: "Mantener el teclado abierto al enviar" },
      historyPosition: ({ index, total }: { index: number; total: number }) => `${index} de ${total}`,
      sendOptions: {
          title: "Opciones de envÃ­o",
          sendAndStartAnother: "Enviar y empezar otra",
          sendAndOpen: "Enviar y abrir sesiÃ³n",
          queue: "Poner en cola",
          hint: "MantÃ©n pulsado para elegir cÃ³mo enviar",
      },
      chipPicker: {
          selectedOptionAccessibilityLabel: ({ option }: { option: string }) => `${option}. Seleccionado.`,
      },
    suggestionGroups: {
      files: 'Archivos',
      plugins: 'Complementos',
      sessions: 'Sesiones',
      skills: 'Habilidades',
      commands: 'Comandos',
    },
    nonSteerableSend: {
      title: 'El agente estÃ¡ ocupado',
      modeChangeMessage: 'El cambio de modo de permisos no puede aplicarse al turno en curso.',
      providerConfigMessage: 'El cambio de este ajuste del proveedor no puede aplicarse al turno en curso.',
      specialCommandMessage: 'Este comando no puede ejecutarse durante el turno activo.',
      interruptAndSend: 'Interrumpir y enviar ahora',
      applySettingAndSteer: 'Aplicar el ajuste y dirigir ahora',
      applyNamedSettingAndSteer: ({ setting, value }: { setting: string; value: string }) => `Aplicar ${setting} â ${value} y dirigir ahora`,
      steerWithoutApplying: 'Dirigir ahora sin aplicar (se aplicarÃ¡ en el prÃ³ximo mensaje)',
      queueForAfterTurn: 'Poner en cola para despuÃ©s del turno',
    },
    dropToAttach: "Suelta para adjuntar archivos",
    providerUsage: {
      title: "Uso del proveedor",
      titleForProvider: ({ provider }: { provider: string }) => `Uso de ${provider}`,
      activeAccount: ({ account }: { account: string }) => `Cuenta: ${account}`,
      accessibilityLabel: ({ value }: { value: string }) =>
        `Uso del proveedor: ${value}`,
      remaining: ({ percent }: { percent: string }) => `queda ${percent}`,
      remainingWithReset: ({ percent, reset }: { percent: string; reset: string }) =>
        `queda ${percent} Â· se restablece en ${reset}`,
      usedCount: ({ used, limit }: { used: string; limit: string }) =>
        `${used}/${limit} usado`,
      duration: {
        now: "ahora",
        outdated: "desactualizado",
        daysHours: ({ days, hours }: { days: number; hours: number }) =>
          `${days}d ${hours}h`,
        hoursMinutes: ({ hours, minutes }: { hours: number; minutes: number }) =>
          `${hours}h ${minutes}m`,
        hours: ({ hours }: { hours: number }) => `${hours}h`,
        minutes: ({ minutes }: { minutes: number }) => `${minutes}m`,
      },
    },
    usageOverflow: {
      accessibilityLabel: "Mostrar detalles de uso ocultos",
    },
    envVars: {
      title: "Variables de entorno",
      titleWithCount: ({ count }: { count: number }) =>
        `Variables de entorno (${count})`,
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
      title: "MODO DE PERMISOS",
      effectiveLabel: ({ label }: { label: string }) => `Efectivo: ${label}`,
      nativeModeOverrides: ({ mode }: { mode: string }) => `El modo del agente ${mode} tiene prioridad sobre este permiso. Borra la selecciÃ³n de Modo para usar el permiso.`,
            usePermissionSetting: 'Usar el ajuste de permisos',
      default: "Por defecto",
      readOnly: "Solo lectura",
      acceptEdits: "Aceptar ediciones",
      safeYolo: "Auto",
      yolo: "YOLO",
      plan: "Modo de planificaciÃ³n",
      bypassPermissions: "Modo Yolo",
      badgeAccept: "Aceptar",
      badgePlan: "Plan",
      badgeReadOnly: "Solo lectura",
      badgeSafeYolo: "Auto",
      badgeYolo: "YOLO",
      badgeAcceptAllEdits: "Aceptar todas las ediciones",
      badgeBypassAllPermissions: "Omitir todos los permisos",
      badgePlanMode: "Modo de planificaciÃ³n",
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
      customAcp: "ACP personalizado",
      pi: "Pi",
      copilot: "Copilot",
      cursor: "Cursor",
      grok: "Grok",
    },
    auggieIndexingChip: {
      on: "IndexaciÃ³n activada",
      off: "IndexaciÃ³n desactivada",
    },
      model: {
        title: "MODELO",
        useCliSettings: "Usar la configuraciÃ³n del CLI",
        configureInCli: "Configurar modelos en la configuraciÃ³n del CLI",
        running: ({ model }: { model: string }) => `En ejecuciÃ³n: ${model}`,
        lastUsed: ({ model }: { model: string }) => `Ãltimo usado: ${model}`,
        lastReported: ({ model }: { model: string }) => `Ãltimo informado: ${model}`,
        applyTimingNextMessage: "Se aplica a partir de tu prÃ³ximo mensaje",
        applyTimingNewSession: "Se aplica al iniciar una sesiÃ³n nueva",
        selectedForResume: "El modelo seleccionado se usarÃ¡ cuando se reanude esta sesiÃ³n.",
        extendedContextToggleLabel: 'Contexto de 1M',
        extendedContextToggleDescription: 'Usa la ventana de contexto ampliada de 1M de tokens para este modelo.',
        extendedContextLabel: ({ model }: { model: string }) => `${model} (1M)`,
        customDescription: "Usa un id de modelo que no estÃ© en la lista.",
        customPromptBody: "Introduce un id de modelo",
        customPlaceholder: "p. ej., claude-3.5-sonnet",
      },
    codexPermissionMode: {
      title: "MODO DE PERMISOS",
      default: "ConfiguraciÃ³n del CLI",
      plan: "Modo de planificaciÃ³n",
      readOnly: "Modo de solo lectura",
      safeYolo: "Auto",
      yolo: "YOLO",
      badgePlan: "Plan",
      badgeReadOnly: "Solo lectura",
      badgeSafeYolo: "Auto",
      badgeYolo: "YOLO",
    },
    codexModel: {
      title: "MODELO CODEX",
      gpt5CodexLow: "gpt-5-codex bajo",
      gpt5CodexMedium: "gpt-5-codex medio",
      gpt5CodexHigh: "gpt-5-codex alto",
      gpt5Minimal: "GPT-5 MÃ­nimo",
      gpt5Low: "GPT-5 Bajo",
      gpt5Medium: "GPT-5 Medio",
      gpt5High: "GPT-5 Alto",
    },
    geminiPermissionMode: {
      title: "MODO DE PERMISOS GEMINI",
      default: "Por defecto",
      readOnly: "Solo lectura",
      safeYolo: "YOLO seguro",
      yolo: "YOLO",
      badgeReadOnly: "Solo lectura",
      badgeSafeYolo: "YOLO seguro",
      badgeYolo: "YOLO",
    },
    geminiModel: {
      title: "MODELO GEMINI",
      gemini25Pro: {
        label: "Gemini 2.5 Pro",
        description: "MÃ¡s capaz",
      },
      gemini25Flash: {
        label: "Gemini 2.5 Flash",
        description: "RÃ¡pido y eficiente",
      },
      gemini25FlashLite: {
        label: "Gemini 2.5 Flash Lite",
        description: "MÃ¡s rÃ¡pido",
      },
    },
    context: {
      remaining: ({ percent }: { percent: number }) => `${percent}% restante`,
      badgeLabel: "Contexto",
      windowTitle: "Ventana de contexto",
      usedDetail: ({
        percent,
        used,
        total,
      }: {
        percent: string;
        used: string;
        total: string;
      }) => `${percent} â¢ ${used}/${total} de contexto usado`,
      description: "Compacta automÃ¡ticamente su contexto cuando es necesario.",
    },
    suggestion: {
      fileLabel: "ARCHIVO",
      folderLabel: "CARPETA",
    },
    mode: {
      sectionTitle: "Modo",
      badge: ({ name }: { name: string }) => `Modo: ${name}`,
      badgePending: ({ name }: { name: string }) => `Modo: ${name} (pendiente)`,
      refreshModesA11y: "Actualizar modos",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `Pendiente: cambiando de ${from} a ${to}`,
      currentMode: ({ name }: { name: string }) => `Actual: ${name}`,
      loadingModes: "Cargando modosâ¦",
      refreshingModes: "Actualizando modosâ¦",
      useDefaultModeHint: "Usa el modo predeterminado para este agente.",
      startIn: ({ name }: { name: string }) => `Iniciar en: ${name}`,
      build: "Construir",
      buildDescription: "Comportamiento predeterminado",
      plan: "PlanificaciÃ³n",
      planDescription: "Pensar primero",
    },
    acp: {
      modeSectionTitle: "Modo",
      refreshModesA11y: "Actualizar modos",
      pendingSwitching: ({ from, to }: { from: string; to: string }) =>
        `Pendiente: cambiando de ${from} a ${to}`,
      currentMode: ({ name }: { name: string }) => `Actual: ${name}`,
      loadingModes: "Cargando modosâ¦",
      refreshingModes: "Actualizando modosâ¦",
      useDefaultModeHint: "Usa el modo predeterminado para este agente.",
      startIn: ({ name }: { name: string }) => `Iniciar en: ${name}`,
      optionsSectionTitle: "Opciones",
      currentValue: ({ value }: { value: string }) => `Actual: ${value}`,
      optionOverriddenBy: ({ name }: { name: string }) => `Anulado por ${name}`,
      pendingValue: ({
        current,
        requested,
      }: {
        current: string;
        requested: string;
      }) => `Pendiente: ${current} â ${requested}`,
    },
    actionMenu: {
      title: "ACCIONES",
      files: "Archivos",
      stop: "Detener",
    },
    noMachinesAvailable: "Sin mÃ¡quinas",
  },

  machineLauncher: {
    showLess: "Mostrar menos",
    showAll: ({ count }: { count: number }) => `Mostrar todos (${count} rutas)`,
    enterCustomPath: "Ingresar ruta personalizada",
    offlineUnableToSpawn: "No se puede crear nueva sesiÃ³n, desconectado",
  },

  sidebar: {
    sessionsTitle: "Happier",
  },

  toolView: {
    open: "Abrir detalles",
    expand: "Expandir/contraer",
    input: "Entrada",
    output: "Salida",
    payloadTruncated: "Carga grande truncada por rendimiento.",
    showFullPayload: "Mostrar carga completa",
    showLessPayload: "Mostrar menos",
  },

    tools: {
      common: {
        more: ({ count }: { count: number }) => `+${count} mÃ¡s`,
        elapsedSeconds: ({ seconds }: { seconds: string }) => `${seconds}s`,
        unknownToolTitle: "Herramienta",
      },
    taskOutputView: {
        waitingForTask: "Esperando a que termine la tarea en segundo plano.",
    },
    taskStopView: {
        stoppedCommandLabel: "Comando detenido",
    },
    bashView: {
        backgroundNotice: "Enviado a segundo plano: este paso no espera a que termine.",
        commandDiffTitle: "Comando sin procesar",
        commandDiffHint:
          "La vista previa del comando oculta un prefijo corto de limpieza del entorno para mantenerlo legible. El comando sin procesar completo se muestra a continuaciÃ³n.",
    },
      webFetch: {
        httpStatus: ({ status }: { status: number }) => `HTTP ${status}`,
      },
      codeSearch: {
        aggregateMatchUnavailable: '1 coincidencia; no se proporcionaron detalles.',
        aggregateMatchesUnavailable: ({ count }: { count: number }) => `${count} coincidencias; no se proporcionaron detalles.`,
        aggregateFilesUnavailable: ({ count }: { count: number }) => `${count} archivos; no se proporcionaron detalles.`,
        detailsUnavailable: "La bÃºsqueda terminÃ³; no se proporcionaron detalles.",
        truncated: "Los resultados pueden estar truncados.",
      },
    fullView: {
      description: "DescripciÃ³n",
      inputParams: "ParÃ¡metros de entrada",
      output: "Salida",
      error: "Error",
      completed: "Herramienta completada exitosamente",
      noOutput: "No se produjo salida",
      running: "La herramienta estÃ¡ ejecutÃ¡ndose...",
      debug: "DepuraciÃ³n",
      show: "Mostrar",
      hide: "Ocultar",
      rawJsonDevMode: "JSON crudo (modo desarrollador)",
    },
    agentTeamView: {
      team: "Equipo",
      member: "Miembro",
      type: "Tipo",
      content: "Contenido",
      status: "Estado",
      description: "DescripciÃ³n",
    },
    subAgentRunView: {
      planTitle: "Plan de trabajo",
      delegateTitle: "DelegaciÃ³n",
      reviewDigestTitle: "Resumen de revisiÃ³n",
    },
  workflowActivityView: {
      untitled: "Flujo de trabajo",
      loading: "Cargandoâ¦",
      unavailable: "Detalles no disponibles",
      noDetail: "Sin mÃ¡s detalles",
      statusActive: "En ejecuciÃ³n",
      statusComplete: "Completado",
      statusFailed: "Fallido",
      statusStopped: "Detenido",
      statusInterrupted: "Interrumpido",
      statusBlocked: "Bloqueado",
      statusCancelled: "Cancelado",
      statusUnknown: "Desconocido",
      phaseUntitled: "Fase",
      phaseActivity: "Actividad",
      phaseComplete: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} completados`,
      phaseActive: ({ count }: { count: number }) => `${count} activos`,
      phaseFailed: ({ count }: { count: number }) => `${count} fallidos`,
      phaseBlocked: ({ count }: { count: number }) => `${count} bloqueados`,
      phasePending: ({ count }: { count: number }) => `${count} pendientes`,
      phaseSummary: ({ index, total, complete, agents }: { index: number; total: number; complete: number; agents: number }) => `Fase ${index} de ${total} Â· ${complete}/${agents} agentes`,
      agentFraction: ({ complete, total }: { complete: number; total: number }) => `${complete}/${total} agentes`,
      agentsCount: ({ count }: { count: number }) => `${count} agentes`,
      tokens: ({ tokens }: { tokens: string }) => `${tokens} tokens`,
      toolCalls: ({ count }: { count: number }) => `${count} herramientas`,
      showMore: ({ count }: { count: number }) => `Mostrar ${count}`,
      detailShowMore: 'Mostrar mÃ¡s',
      detailShowLess: 'Mostrar menos',
  },
    changeTitleView: {
      titleLabel: "TÃ­tulo",
    },
    enterPlanMode: {
      title: "Se activÃ³ el modo plan",
      body:
        "Ahora el agente proporcionarÃ¡ un plan estructurado antes de actuar. Puedes salir del modo plan o solicitar cambios cuando estÃ©s listo.",
    },
    structuredResult: {
      exit: "CÃ³digo de salida",
      stdout: "Salida estÃ¡ndar",
      stderr: "Error estÃ¡ndar",
      diff: "Diferencias",
      result: "Resultado",
      items: "Elementos",
      more: ({ count }: { count: number }) => `+${count} mÃ¡s`,
    },
    taskLikeSummary: {
      createTaskWithSubject: ({ subject }: { subject: string }) => `Crear subagente: ${subject}`,
      createTask: "Crear subagente",
      listTasks: "Listar subagentes",
      updateTaskWithIdStatus: ({ id, status }: { id: string; status: string }) => `Actualizar subagente ${id} â ${status}`,
      updateTaskWithId: ({ id }: { id: string }) => `Actualizar subagente ${id}`,
      updateTask: "Actualizar subagente",
    },
    taskView: {
      moreTools: ({ count }: { count: number }) => `+${count} herramientas mÃ¡s`,
    },
    workspaceIndexingPermission: {
      defaultTitle: "IndexaciÃ³n del espacio de trabajo",
      description:
        "La indexaciÃ³n ayuda al agente a buscar en tu base de cÃ³digo mÃ¡s rÃ¡pido y a dar respuestas mÃ¡s precisas. Puede escanear archivos de tu espacio de trabajo.",
      optionFallback: "OpciÃ³n",
      chooseOptionHint: "Elige una opciÃ³n a continuaciÃ³n para continuar.",
    },
    acpHistoryImport: {
      title: "Â¿Importar historial de la sesiÃ³n?",
      defaultNote:
        "Este historial de la sesiÃ³n difiere de lo que ya estÃ¡ en Happier. Importarlo puede crear duplicados.",
      counts: {
        local: ({ count }: { count: number }) => `Local: ${count}`,
        remote: ({ count }: { count: number }) => `Remoto: ${count}`,
      },
      preview: {
        localTail: "Local (final)",
        remoteTail: "Remoto (final)",
        unknownRole: "desconocido",
      },
      actions: {
        import: "Importar",
        skip: "Omitir",
      },
    },
    multiEdit: {
      editNumber: ({ index, total }: { index: number; total: number }) =>
        `EdiciÃ³n ${index} de ${total}`,
      replaceAll: "Reemplazar todo",
      summaryEdits: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "ediciÃ³n", plural: "ediciones" })}`,
    },
    subAgentTitle: ({ label }: { label: string }) => `${label} Agente`,
    names: {
      task: "Tarea",
      subAgent: "Subagente",
      terminal: "Consola",
      searchFiles: "Buscar archivos",
      search: "Buscar",
      searchContent: "Buscar contenido",
      listFiles: "Listar archivos",
      planProposal: "Propuesta de plan",
      readFile: "Leer archivo",
      editFile: "Editar archivo",
      writeFile: "Escribir archivo",
      fetchUrl: "Obtener URL",
      readNotebook: "Leer cuaderno",
      editNotebook: "Editar cuaderno",
      todoList: "Lista de tareas",
      webSearch: "BÃºsqueda web",
      reasoning: "Razonamiento",
      applyChanges: "Actualizar archivo",
      viewDiff: "Diferencias",
      turnDiff: "Diferencias del turno",
      question: "Pregunta",
      changeTitle: "Cambiar tÃ­tulo",
      switchMode: "Cambiar modo",
      taskOutput: "Salida de la tarea",
      taskStop: "Detener tarea",
    },
    geminiExecute: {
      cwd: ({ cwd }: { cwd: string }) => `ð ${cwd}`,
    },
    desc: {
      terminalCmd: ({ cmd }: { cmd: string }) => `Terminal(cmd: ${cmd})`,
      searchPattern: ({ pattern }: { pattern: string }) =>
        `Buscar(patrÃ³n: ${pattern})`,
      searchPath: ({ basename }: { basename: string }) =>
        `Buscar(ruta: ${basename})`,
      fetchUrlHost: ({ host }: { host: string }) => `Obtener URL(url: ${host})`,
      editNotebookMode: ({ path, mode }: { path: string; mode: string }) =>
        `Editar cuaderno(archivo: ${path}, modo: ${mode})`,
      todoListCount: ({ count }: { count: number }) =>
        `Lista de tareas(cantidad: ${count})`,
      webSearchQuery: ({ query }: { query: string }) =>
        `BÃºsqueda web(consulta: ${query})`,
      grepPattern: ({ pattern }: { pattern: string }) =>
        `grep(patrÃ³n: ${pattern})`,
      multiEditEdits: ({ path, count }: { path: string; count: number }) =>
        `${path} (${count} ediciones)`,
      readingFile: ({ file }: { file: string }) => `Leyendo ${file}`,
      writingFile: ({ file }: { file: string }) => `Escribiendo ${file}`,
      modifyingFile: ({ file }: { file: string }) => `Modificando ${file}`,
      modifyingFiles: ({ count }: { count: number }) =>
        `Modificando ${count} archivos`,
      modifyingMultipleFiles: ({
        file,
        count,
      }: {
        file: string;
        count: number;
      }) => `${file} y ${count} mÃ¡s`,
      showingDiff: "Mostrando cambios",
      turnDiffRecap: "Resumen de los cambios de este turno",
    },
    askUserQuestion: {
        submit: "Enviar respuesta",
        dismiss: 'Descartar pregunta',
        dismissed: 'Pregunta descartada',
        submissionFailures: {
            unconfirmed: "Happier no pudo confirmar tu respuesta. Vuelve a intentarlo o abre el terminal de Claude para revisarla.",
            update: "Actualiza Happier CLI y vuelve a intentarlo.",
            reconnect: "Vuelve a conectar esta sesiÃ³n e intÃ©ntalo de nuevo.",
            retry: "No se pudo aceptar la respuesta. RevÃ­sala y vuelve a intentarlo.",
        },
      claudeDialogNotice: {
        header: "DiÃ¡logo de Claude",
        question: "Claude muestra un diÃ¡logo. Abre la terminal para revisarlo y elegir cÃ³mo continuar.",
        openTerminal: "Abrir terminal",
        description: "Revisa y responde el diÃ¡logo en la terminal de Claude.",
      },
      multipleQuestions: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "pregunta", plural: "preguntas" })}`,
      other: "Otro",
      otherDescription: "Escribe tu propia respuesta",
      otherPlaceholder: "Escribe tu respuesta...",
    },
    exitPlanMode: {
    selectionLimit: ({ count }: { count: number }) => `Selecciona hasta ${count} respuestas. Anula una selecciÃ³n para elegir otra.`,
      approve: "Aprobar plan",
      reject: "Rechazar",
      requestChanges: "Solicitar cambios",
      planMissing:
        "No se proporcionÃ³ el texto del plan. Consulta el plan en el mensaje anterior o pide al agente que lo incluya en la solicitud de aprobaciÃ³n.",
      requestChangesPlaceholder:
        "Dile a Claude quÃ© quieres cambiar de este planâ¦",
      requestChangesSend: "Enviar comentarios",
      requestChangesEmpty: "Escribe quÃ© quieres cambiar.",
      requestChangesFailed:
        "No se pudieron solicitar cambios. IntÃ©ntalo de nuevo.",
      responded: "Respuesta enviada",
      approvalMessage:
        "Apruebo este plan. Por favor, continÃºa con la implementaciÃ³n.",
      rejectionMessage:
        "No apruebo este plan. Por favor, revÃ­salo o pregÃºntame quÃ© cambios me gustarÃ­a.",
    },
  },

  files: {
            revealInFiles: "Mostrar en Archivos",
            openChanges: "Abrir cambios",
    searchPlaceholder: "Buscar archivos...",
    clearSearchA11y: "Borrar bÃºsqueda",
    createFileA11y: "Crear archivo",
    createFolderA11y: "Crear carpeta",
    createFilePromptTitle: "Crear archivo",
    createFilePromptBody: "Introduce una ruta relativa a la raÃ­z del proyecto.",
    createFileInvalidPath:
      "Ruta de archivo no vÃ¡lida. Usa una ruta relativa al workspace como src/new-file.ts.",
    createFileFailed: "No se pudo crear el archivo.",
    createFolderPromptTitle: "Crear carpeta",
	    createFolderPromptBody: "Introduce una ruta de carpeta relativa a la raÃ­z del proyecto.",
	    createFolderInvalidPath:
	      "Ruta de carpeta no vÃ¡lida. Usa una ruta relativa al workspace como src/new-folder.",
	    createFolderFailed: "No se pudo crear la carpeta.",
	    repositoryTree: {
	      actions: {
	        copyPath: "Copiar ruta",
	        download: "Descargar",
	        downloadAsZip: "Descargar como ZIP",
	        openWith: 'Abrir con',
	        share: 'Compartir',
	      },
	      dropToUpload: "Suelta archivos para subir",
	      rename: {
	        title: "Renombrar",
	        body: "Introduce una nueva ruta relativa a la raÃ­z del proyecto.",
	        invalidPath:
	          "Ruta no vÃ¡lida. Usa una ruta relativa al workspace como src/new-file.ts.",
	        failed: "No se pudo renombrar.",
	        conflicts: {
	          title: "El destino ya existe",
	          body: ({ path }: { path: string }) => `"${path}" ya existe. Â¿QuÃ© quieres hacer?`,
	        },
	      },
	      deleteFolder: {
	        title: "Â¿Eliminar carpeta?",
	        body: ({ path }: { path: string }) =>
	          `Â¿Eliminar la carpeta ${path} y todo su contenido?`,
	        confirm: "Eliminar carpeta",
	      },
	      deleteFile: {
	        title: "Â¿Eliminar archivo?",
	        body: ({ path }: { path: string }) => `Â¿Eliminar el archivo ${path}?`,
	      },
	      delete: {
	        failed: "No se pudo eliminar.",
	      },
	      download: {
	        notReady: "La descarga todavÃ­a no estÃ¡ disponible.",
	      },
	    },
	    changeRow: {
	      viewDiffA11y: ({ file }: { file: string }) => `Ver diff de ${file}`,
	      status: {
	        untracked: "Archivo no rastreado",
        added: "Archivo nuevo",
        deleted: "Archivo eliminado",
        renamed: "Archivo renombrado",
        copied: "Archivo copiado",
        conflicted: "Archivo en conflicto",
        modified: "Archivo modificado",
      },
    },
    projectLinkPicker: {
      title: "Vincular archivo del proyecto",
      searchFailed: "La bÃºsqueda fallÃ³. IntÃ©ntalo de nuevo.",
    },
    detachedHead: "HEAD separado",
    branchSwitchDialog: {
      title: "Cambiar de rama",
      body: "Tienes cambios sin confirmar. Â¿CÃ³mo quieres manejarlos?",
      leaveTitle: ({ branch }: { branch: string }) => `Dejar mis cambios en ${branch}`,
      leaveSubtitle: "Crea un stash en la rama actual y cambia.",
      bringTitle: ({ branch }: { branch: string }) => `Llevar mis cambios a ${branch}`,
      bringSubtitle: "Intenta cambiar y mantener tus cambios en la nueva rama.",
    },
    branchMenu: {
      openA11y: "Abrir menÃº de ramas",
      failedToLoad: "No se pudieron cargar las ramas.",
      unavailable: "Lista de ramas no disponible",
      empty: "No se encontraron ramas",
      searchPlaceholder: "Buscar ramas...",
      category: {
        actions: "Acciones",
        branches: "Ramas",
        worktrees: "Ãrboles de trabajo",
        remote: "Remotas",
        local: "Locales",
        options: "Opciones",
      },
      publish: {
        title: "Publicar rama",
        subtitle: "Sube la rama actual a una rama remota upstream",
        short: "Publicar",
        failed: "No se pudo publicar la rama.",
      },
      create: {
        title: "Crear rama",
        subtitle: ({ name }: { name: string }) => `Crear "${name}"`,
        failed: "No se pudo crear la rama.",
      },
      switch: {
        failed: "No se pudo cambiar de rama.",
      },
      branch: {
        upstream: ({ upstream }: { upstream: string }) => `Upstream: ${upstream}`,
      },
      remotes: {
        show: "Mostrar ramas remotas",
        hide: "Ocultar ramas remotas",
        subtitle: "Incluir ramas remotas en la lista",
      },
      worktrees: {
        createFromCurrentBranchTitle: "Nuevo worktree desde la rama actual",
        createFromCurrentBranchSubtitle: ({ branch }: { branch: string }) =>
          `Crea un nuevo worktree a partir de ${branch} e inicia una sesiÃ³n allÃ­.`,
        createFromCurrentBranchDetachedSubtitle:
          "Cambia a una rama antes de crear un worktree desde la rama actual.",
        createFromAnotherBranchTitle: "Nuevo worktree desde otra rama",
        createFromAnotherBranchSubtitle:
          "Abre el flujo de nueva sesiÃ³n para elegir otra rama o reutilizar un worktree existente.",
        removeTitle: "Eliminar worktree",
        removeSubtitle: ({ target }: { target: string }) =>
          `Elimina ${target} de este repositorio.`,
        removeConfirmTitle: "Â¿Eliminar worktree?",
        removeConfirmBody: ({ path }: { path: string }) =>
          `Â¿Eliminar el worktree en ${path}? Esto no se puede deshacer.`,
        removeConfirmButton: "Eliminar worktree",
        pruneTitle: "Purgar worktrees obsoletos",
        pruneSubtitle: "Limpia los metadatos obsoletos de worktrees para este repositorio.",
        createFailed: "No se pudo crear el worktree.",
        removeFailed: "No se pudo eliminar el worktree.",
        pruneFailed: "No se pudieron purgar los worktrees.",
      },
      pullRequests: {
        checkoutLocalTitle: "Extraer pull request",
        checkoutLocalSubtitle: "Pega una URL de PR o merge request, un nÃºmero o un comando de checkout.",
        openWorktreeTitle: "Abrir pull request en un worktree",
        openWorktreeSubtitle: "Prepara el pull request en un worktree separado e inicia una sesiÃ³n allÃ­.",
        promptTitle: "Referencia de pull request",
        promptBody: "Pega una URL de pull request o merge request, un nÃºmero o un comando de checkout.",
        promptPlaceholder: "https://github.com/owner/repo/pull/123",
        invalidReferenceBody: "Introduce una referencia vÃ¡lida de pull request o merge request.",
        checkoutFailed: "No se pudo extraer el pull request.",
        worktreeFailed: "No se pudo preparar el worktree del pull request.",
      },
      indexLock: {
        title: "Â¿Eliminar bloqueo de Git obsoleto?",
        body: "Git informÃ³ de un bloqueo del Ã­ndice. Si no hay otro comando de Git ejecutÃ¡ndose, Happier puede eliminar el bloqueo obsoleto y reintentar.",
        confirm: "Eliminar bloqueo y reintentar",
        recoveryFailed: "No se pudo eliminar el bloqueo del Ã­ndice de Git.",
      },
      stashOverwrite: {
        title: "Â¿Sobrescribir el stash de la rama?",
        body: ({ branch }: { branch: string }) =>
          `Ya existe un stash para ${branch}. Â¿Sobrescribirlo?`,
        confirm: "Sobrescribir stash",
      },
    },
    stash: {
      summaryA11y: "Abrir detalles del stash",
      summaryTitle: "Stashes gestionados",
      detailsTitle: "Stashes gestionados",
      empty: "No hay stashes gestionados.",
      failedToLoad: "No se pudieron cargar los stashes.",
      failedToLoadDiff: "No se pudo cargar el diff del stash.",
      diffTruncated: "Diff truncado (lÃ­mite de salida).",
      writeDisabled: "Las operaciones de escritura de control de cÃ³digo fuente estÃ¡n deshabilitadas.",
      noSelection: "Selecciona un stash para continuar.",
      selectA11y: ({ stash }: { stash: string }) => `Seleccionar stash ${stash}`,
      restore: "Restaurar",
      discard: "Descartar",
      restoreFailed: "No se pudo restaurar el stash.",
      discardFailed: "No se pudo descartar el stash.",
      restoreConfirm: {
        title: "Â¿Restaurar cambios del stash?",
        body: "AplicarÃ¡ los cambios guardados a tu Ã¡rbol de trabajo. Los conflictos pueden requerir resoluciÃ³n manual.",
        confirm: "Restaurar",
      },
      discardConfirm: {
        title: "Â¿Descartar cambios del stash?",
        body: "Esto eliminarÃ¡ permanentemente este stash.",
        confirm: "Descartar",
      },
    },
    summary: ({ staged, unstaged }: { staged: number; unstaged: number }) =>
      `${staged} preparados â¢ ${unstaged} sin preparar`,
    branchSummary: {
      ahead: "Por delante",
      behind: "Por detrÃ¡s",
      included: "Incluido",
      staged: "Preparado",
      pending: "Pendiente",
      unstaged: "Sin preparar",
      upstreamLabel: ({ upstream }: { upstream: string }) => `Upstream ${upstream}`,
      noUpstream: "Sin upstream",
    },
    stageActions: {
      selectPendingDiffMode:
        "Selecciona el modo de diff Pendiente para elegir lÃ­neas para el commit.",
      unableToBuildPatchFromSelection:
        "No se pudo crear un parche a partir de las lÃ­neas seleccionadas.",
      diffChangedRefreshAndReselect:
        "El diff cambiÃ³; actualiza y vuelve a seleccionar las lÃ­neas.",
    },
    discardChangesFor: ({ path }: { path: string }) => `Descartar cambios de ${path}`,
    commitSelection: {
      addToCommit: "Agregar al commit",
      removeFromCommit: "Quitar del commit",
    },
    sourceControlStatus: {
      changedFilesLabel: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "archivo", plural: "archivos" })}`,
    },
    repositoryChangedFiles: ({ count }: { count: number }) =>
      `Repository changed files (${count})`,
    sessionAttributedChanges: ({ count }: { count: number }) =>
      `Cambios atribuidos a la sesiÃ³n (${count})`,
    latestTurnChanges: ({ count }: { count: number }) =>
      `Cambios del Ãºltimo turno (${count})`,
    selectedForCommitChanges: ({ count }: { count: number }) =>
      `Seleccionados para el commit (${count})`,
    latestTurnDescription:
      "Cambios respaldados por el proveedor del turno completado mÃ¡s reciente.",
    otherRepositoryChanges: ({ count }: { count: number }) =>
      `Otros cambios del repositorio (${count})`,
    attributionReliabilityHigh:
      "AtribuciÃ³n de mejor esfuerzo. La vista del repositorio sigue siendo la fuente de verdad.",
    attributionReliabilityLimited:
      "Fiabilidad limitada: hay varias sesiones activas para este repositorio. Mostrando solo atribuciÃ³n directa.",
    attributionLegendFull:
      "direct = de las operaciones de esta sesiÃ³n, inferred = atribuciÃ³n basada en instantÃ¡nea",
    attributionLegendDirectOnly: "direct = de las operaciones de esta sesiÃ³n",
    inferredSuppressed: ({ count }: { count: number }) =>
      `${count} archivo${count === 1 ? "" : "s"} inferido${count === 1 ? "" : "s"} mantenido${count === 1 ? "" : "s"} en cambios solo del repositorio.`,
    noSessionAttributedChanges:
      "No se detectaron cambios atribuidos a la sesiÃ³n.",
    noLatestTurnChanges:
      "No se detectaron cambios del Ãºltimo turno.",
    notRepo: "No es un repositorio de control de versiones",
    notUnderSourceControl: "Este directorio no estÃ¡ bajo control de versiones",
    repositoryInit: {
      initialize: "Inicializar repositorio",
      initializing: "Inicializandoâ¦",
      confirmTitle: "Â¿Inicializar repositorio?",
      confirmBody: "Crea un repositorio Git en esta carpeta. Los archivos existentes no se prepararÃ¡n ni se confirmarÃ¡n.",
      errors: {
        failed: "No se pudo inicializar el repositorio.",
      },
    },
    searching: "Buscando archivos...",
      noFilesFound: "No se encontraron archivos",
      noFilesInProject: "No hay archivos en el proyecto",
      repositoryFolderLoadFailed: "No se pudo cargar la carpeta",
      repositoryCollapseAll: "Contraer todo",
    commitCreated: "Commit creado",
    commitRefreshFailed: ({ sha }: { sha: string }) => `Se creÃ³ el commit ${sha}, pero no se pudo actualizar el repositorio. Vuelve a actualizar el estado del control de versiones.`,
    refreshingRepository: "Actualizando el repositorioâ¦",
    retryRefresh: "Reintentar actualizaciÃ³n",
    sourceControlOperationsLog: {
      title: "Operaciones recientes de control de versiones",
      allSessions: "Todas las sesiones",
      thisSession: "Esta sesiÃ³n",
      emptyThisSession: "No hay operaciones recientes para esta sesiÃ³n.",
    },
    operationsHistory: {
      recentCommits: "Commits recientes",
      noCommitsAvailable: "No hay commits disponibles.",
      loadMore: "Cargar mÃ¡s commits",
    },
      reviewFilterPlaceholder: "Filtrar archivos...",
      reviewNoMatches: "Sin coincidencias",
      reviewLargeDiffOneAtATime: "Diff grande detectado; los diffs se cargarÃ¡n al desplazarte.",
      reviewDiffRequestFailed: "No se pudo cargar el diff",
      reviewPreviousHunk: "Bloque anterior",
      reviewNextHunk: "Bloque siguiente",
      reviewUnableToLoadDiff: "No se pudo cargar el diff",
      tryDifferentTerm: "Intente un tÃ©rmino de bÃºsqueda diferente",
      previousSearchResults: "Resultados de la bÃºsqueda anterior",
      searchResults: ({ count }: { count: number }) =>
        `Resultados de bÃºsqueda (${count})`,
    projectRoot: "RaÃ­z del proyecto",
    stagedChanges: ({ count }: { count: number }) =>
      `Cambios preparados (${count})`,
      unstagedChanges: ({ count }: { count: number }) =>
        `Cambios sin preparar (${count})`,
      // File viewer strings
      fileReadFailed: "No se pudo leer el archivo",
      androidFileActionsUnavailable: "Las acciones de archivos de Android no estÃ¡n disponibles en esta versiÃ³n de la app. Actualiza Happier e intÃ©ntalo de nuevo.",
      fileSharingUnavailable: "No se pueden compartir archivos en este dispositivo.",
      fileCleanupFailed: "No se pudo eliminar el archivo temporal",
      fileTooLargeToPreview: "El archivo es demasiado grande para previsualizarlo",
      fileWriteFailed: "No se pudo escribir el archivo",
    fileEditor: {
      experimentalHint:
        "La ediciÃ³n es experimental. Guarda para escribir los cambios en el worktree de la sesiÃ³n.",
      frontmatterReadOnly: "Frontmatter (solo lectura)",
    },
      fileEditingUnsupported:
        "La ediciÃ³n de archivos no es compatible con el daemon conectado. Actualiza Happier en la mÃ¡quina para habilitar operaciones de escritura.",
      fileChangedExternally:
        "Este archivo cambiÃ³ en disco mientras lo editabas. Tu borrador se mantuvo sin cambios; revisa el archivo mÃ¡s reciente antes de guardar.",
      selectionFailed: "No se pudo actualizar la selecciÃ³n",
      openReviewCommentsFailed: "No se pudieron abrir los comentarios de revisiÃ³n",
          reviewPreviousFile: "Archivo anterior",
                  reviewNextFile: "Archivo siguiente",
                  reviewComments: {
          title: ({ count }: { count: number }) =>
            `Comentarios de revisiÃ³n (${count})`,
            placeholder: "AÃ±ade un comentario de revisiÃ³nâ¦",
          jump: "Saltar",
          addCommentA11y: "AÃ±adir comentario",
          closeCommentA11y: "Cerrar comentario",
          draftsChipLabel: ({ count }: { count: number }) => `RevisiÃ³n (${count})`,
          modalSubtitle: "Revisa quÃ© comentarios se enviarÃ¡n con tu prÃ³ximo mensaje.",
          modalSummary: ({ included, count }: { included: number; count: number }) =>
            `${included} de ${count} seleccionados para el prÃ³ximo prompt`,
          goToComposer: 'Ir al mensaje',
          detachOrDiscardTitle: "Â¿Quitar comentarios de revisiÃ³n?",
          detachOrDiscardBody:
            "Desvincular los mantiene guardados pero los excluye del prÃ³ximo prompt. Descartar los elimina.",
          detachFromPrompt: "Desvincular del prompt",
            errors: {
              empty: "El comentario no puede estar vacÃ­o",
              couldNotMapSelection: "No se pudo asignar la selecciÃ³n a una lÃ­nea del diff",
            },
          },
        commitDetails: {
          missingContext: "Falta el contexto del commit",
          failedToLoadDiff: "No se pudo cargar el diff del commit",
          diffUnavailableTitle: "Diff del commit no disponible",
          diffUnavailableHint:
            "Intenta abrir el commit de nuevo desde la pantalla Archivos.",
          commitLabel: "Commit (Git)",
          running: ({ operation }: { operation: string }) =>
            `En ejecuciÃ³n: ${operation}`,
          revert: {
            title: "Revertir commit",
            button: "Revertir commit",
            confirm: "Revertir",
            success: "El commit se revirtiÃ³ correctamente",
            failed: "No se pudo revertir el commit",
          },
        },
        commitRevertUnavailable: "Revertir no estÃ¡ disponible para este commit.",
	        commitMessageEditor: {
	          placeholder: "Mensaje de commit",
	          generate: "Generar",
	          generating: "Generandoâ¦",
	          applySuggestion: "Aplicar sugerencia",
	          suggestionReady: "Hay una sugerencia lista. Â¿Aplicarla?",
	          commit: "Hacer commit",
	          generateFailed: "No se pudo generar el mensaje de commit",
	          generatorDisabled: "El generador de mensajes de commit estÃ¡ deshabilitado",
	        },
      commitAdjacentPush: {
        accessibilityLabel: ({ target }: { target: string }) => `Push a ${target}`,
        confirm: {
          title: "Â¿Hacer push de los commits locales?",
          body: ({ target }: { target: string }) =>
            `Sube tus commits locales a ${target}.`,
          push: "SÃ­",
          notNow: "Ahora no",
          pushAndDontAskAgain: "Push y no volver a preguntar",
        },
      },
      loadingFile: ({ fileName }: { fileName: string }) =>
        `Cargando ${fileName}...`,
        binaryFile: "Archivo binario",
        videoPreview: 'Vista previa del vÃ­deo',
        imagePreviewTooLarge: "La vista previa de la imagen es demasiado grande para mostrarse",
        sessionMedia: {
          generatedImageA11y: ({ name }: { name: string }) => `Abrir imagen generada ${name}`,
          attachmentImageA11y: ({ name }: { name: string }) => `Abrir imagen adjunta ${name}`,
          toolArtifactImageA11y: ({ name }: { name: string }) => `Abrir imagen de artefacto de herramienta ${name}`,
          imageUnavailable: 'La imagen no estÃ¡ disponible',
        },
        cannotDisplayBinary: "No se puede mostrar el contenido del archivo binario",
        diff: "Diferencias",
      file: "Archivo",
      markdown: "Markdown",
    diffModes: {
      pending: "Pendiente",
      included: "Incluido",
      combined: "Combinado",
    },
    fileActions: {
      selectEntireFileForCommit: 'Seleccionar todo el archivo para el commit',
      selectLines: 'Seleccionar lÃ­neas',
      selectForCommit: "Seleccionar para el commit",
      selectFilesToCommit: "Seleccionar archivos para el commit",
      stageFile: "Preparar archivo",
      removeFromSelection: "Quitar de la selecciÃ³n",
      removeFromCommitSelection: "Quitar de la selecciÃ³n del commit",
      unstageFile: "Quitar de preparaciÃ³n",
      selectionHint:
        "Selecciona Incluido o Pendiente para habilitar la selecciÃ³n de lÃ­neas.",
      selectedLines: {
        selectLinesForCommit: "Seleccionar lÃ­neas para el commit",
        stageSelectedLines: "Preparar lÃ­neas seleccionadas",
        unstageSelectedLines:
          "Quitar preparaciÃ³n de las lÃ­neas seleccionadas",
      },
      clearSelection: "Limpiar selecciÃ³n",
    },
    toolbar: {
      changedFiles: "Archivos modificados",
      projectFiles: "Proyecto",
      allFiles: "Todos los archivos",
      projectFilesUnavailable: "El filtro del proyecto no estÃ¡ disponible aquÃ­. Se muestran todos los archivos.",
      hiddenFiles: "Mostrar archivos ocultos",
      details: "Detalles",
      upload: "Subir",
      uploadFiles: "Subir archivos",
      uploadFolder: "Subir carpeta",
      allRepositoryFiles: "Todos los archivos del repositorio",
      repositoryView: "Vista del repositorio",
      selectedForCommitView: "Seleccionados para el commit",
      turnView: "Vista del turno",
      sessionView: "Vista de la sesiÃ³n",
      view: "Vista",
      review: "RevisiÃ³n",
      list: "Lista",
      scm: "Git",
    },
    transfers: {
      preparingUpload: ({ count }: { count: number }) =>
        `Preparando la subida (${count} archivos)â¦`,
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
      }) => `Subiendo ${completed}/${total} Â· ${uploaded} / ${totalBytes}`,
      downloading: ({
        name,
        downloaded,
        totalBytes,
      }: {
        name: string;
        downloaded: string;
        totalBytes: string;
      }) => `Descargando ${name} Â· ${downloaded} / ${totalBytes}`,
    },
    upload: {
      conflicts: {
        title: "Conflictos al subir",
        body: ({
          conflictCount,
          totalCount,
        }: {
          conflictCount: number;
          totalCount: number;
        }) =>
          `${conflictCount} de ${totalCount} archivos ya existen. Â¿QuÃ© quieres hacer?`,
        keepBoth: {
          title: "Conservar ambos",
          subtitle:
            "AÃ±ade â (1)â, â (2)â, â¦ a los nombres en conflicto.",
        },
        replace: {
          title: "Reemplazar",
          subtitle: "Sobrescribir archivos existentes.",
        },
        skip: {
          title: "Omitir",
          subtitle: "Subir solo los archivos que no existan.",
        },
      },
    },
    fileEmpty: "El archivo estÃ¡ vacÃ­o",
    noChanges: "No hay cambios que mostrar",
    sourceControlOperations: {
      title: "Control de versiones",
      actorThisSession: "esta sesiÃ³n",
      actorSession: ({ sessionIdPrefix }: { sessionIdPrefix: string }) =>
        `sesiÃ³n ${sessionIdPrefix}`,
      running: ({ operation, actor }: { operation: string; actor: string }) =>
        `En ejecuciÃ³n: ${operation} Â· ${actor}`,
      lockedBy: ({ actor }: { actor: string }) =>
        `Las operaciones de control de versiones estÃ¡n bloqueadas por ${actor}.`,
      globalLock:
        "Las operaciones estÃ¡n bloqueadas temporalmente porque otra sesiÃ³n estÃ¡ ejecutando un comando de control de versiones.",
      selection: ({ count }: { count: number }) =>
        count === 1
          ? "1 archivo seleccionado para el prÃ³ximo commit."
          : `${count} archivos seleccionados para el prÃ³ximo commit.`,
      clear: "Limpiar",
      conflictsDetected:
        "Conflictos detectados. Commit, pull y push estÃ¡n bloqueados hasta que se resuelvan los conflictos.",
      actions: {
        fetch: "Obtener",
        pull: "Traer",
        push: "Enviar",
      },
      blockedHints: {
        lock: "Bloqueo",
        commitBlocked: "Commit bloqueado",
        pullBlocked: "Pull bloqueado",
        pushBlocked: "Push bloqueado",
      },
      update: {
        remotes: {
          title: "Remotos",
          empty: "No hay remotos configurados para este repositorio.",
          addTitle: "AÃ±adir remoto",
          editTitle: ({ name }: { name: string }) => `Editar ${name}`,
          add: "AÃ±adir remoto",
          remove: "Eliminar",
          nameLabel: "Nombre del remoto",
          fetchUrlLabel: "URL de fetch",
          pushUrlLabel: "URL de push",
          namePlaceholder: "origin",
          fetchUrlPlaceholder: "URL de fetch",
          pushUrlPlaceholder: "URL de push (opcional)",
          noFetchUrl: "Sin URL de fetch",
          removeConfirmTitle: "Â¿Eliminar remoto?",
          removeConfirmBody: ({ name }: { name: string }) =>
            `Â¿Eliminar ${name} de este repositorio?`,
          errors: {
            nameRequired: "Introduce un nombre de remoto.",
            fetchUrlRequired: "Introduce una URL de fetch.",
            addFailed: "No se pudo aÃ±adir el remoto.",
            saveFailed: "No se pudo actualizar el remoto.",
            removeFailed: "No se pudo eliminar el remoto.",
          },
        },
        publishRepository: {
          title: "Publicar en GitHub",
          body: "Crea un repositorio de GitHub y aÃ±Ã¡delo como origin.",
          ownerLabel: "Propietario",
          repositoryNameLabel: "Nombre del repositorio",
          repositoryNamePlaceholder: "nombre-del-repositorio",
          visibilityLabel: "Visibilidad",
          private: "Privado",
          public: "PÃºblico",
          internal: "Interno",
          remoteKindLabel: "URL remota",
          httpsRemote: "Remoto HTTPS",
          sshRemote: "Remoto SSH",
          originConflictLabel: "Origin existente",
          keepOrigin: "No reemplazar",
          setOriginUrl: "Establecer URL de origin",
          pushCurrentBranch: "Subir rama actual",
          publish: "Publicar repositorio",
          publishing: "Publicandoâ¦",
          noTargets: "Conecta GitHub o inicia sesiÃ³n con gh CLI para publicar este repositorio.",
          errors: {
            targetRequired: "Elige una cuenta u organizaciÃ³n de GitHub.",
            nameRequired: "Introduce un nombre de repositorio.",
            loadTargetsFailed: "No se pudieron cargar los destinos de publicaciÃ³n de GitHub.",
            publishFailed: "No se pudo publicar el repositorio.",
          },
        },
        branchIntegration: {
          title: "Merge y rebase",
          sourceLabel: "Rama de origen",
          sourcePlaceholder: "Rama o referencia remota",
          merge: "Fusionar",
          rebase: "Rebasar",
          continue: "Continuar",
          abort: "Abortar",
          operationInProgress: ({ operation, source }: { operation: string; source: string }) =>
            `${operation} en curso desde ${source}`,
          errors: {
            sourceRequired: "Introduce una rama o referencia de origen.",
            mergeFailed: "No se pudo hacer merge de la rama.",
            rebaseFailed: "No se pudo hacer rebase de la rama.",
            continueFailed: "No se pudo continuar la operaciÃ³n.",
            abortFailed: "No se pudo abortar la operaciÃ³n.",
          },
        },
        pullRequests: {
          title: "Solicitud de extracciÃ³n",
          readyTitle: "Listo para abrir una pull request",
          view: "Ver PR",
          openOrReuse: "Abrir o reutilizar PR",
          pushAndOpen: "Publicar y abrir PR",
          createFeatureBranch: "Crear rama de funcionalidad",
          createFeatureBranchAndOpen: "Crear rama y abrir PR",
          featureBranchPromptTitle: "Nombre de la rama de funcionalidad",
          featureBranchPromptBody: "Happier cambiarÃ¡ a esta rama antes de continuar.",
          defaultBranchRequiresFeature: "Crea una rama de funcionalidad antes de abrir una pull request desde la rama predeterminada.",
          defaultBranchDenied: "No se pueden abrir pull requests directamente desde la rama predeterminada.",
          states: {
            ready: "Listo",
            open: "Abierta",
            closed: "Cerrada",
            merged: "Fusionada",
          },
          status: {
            creating: "Abriendo pull requestâ¦",
            creatingFeatureBranch: "Creando rama de funcionalidadâ¦",
            creatingFeatureBranchPullRequest: "Creando rama de funcionalidad y abriendo pull requestâ¦",
            pushingAndCreating: "Publicando rama y abriendo pull requestâ¦",
          },
          unavailable: {
            notRepositoryTitle: "No se detectÃ³ ningÃºn repositorio",
            notRepositoryBody: "Las acciones de pull request aparecen cuando esta sesiÃ³n estÃ¡ asociada a un repositorio de control de versiones.",
            unknownProviderTitle: "No se detectÃ³ ningÃºn proveedor de alojamiento",
            unknownProviderBody: "AÃ±ade un remoto de GitHub, GitLab o Bitbucket para activar las acciones de pull request.",
            noBranchTitle: "No hay ninguna rama seleccionada",
            noBranchBody: "Cambia a una rama antes de abrir una pull request.",
            detachedHeadTitle: "HEAD separado",
            detachedHeadBody: "Cambia a una rama antes de abrir una pull request.",
          },
          errors: {
            featureBranchRequired: "Crea una rama de funcionalidad antes de abrir una pull request.",
            openFailed: "No se pudo abrir la pull request.",
            branchNameRequired: "Introduce un nombre de rama de funcionalidad.",
            createBranchFailed: "No se pudo crear la rama de funcionalidad.",
            stackedFailed: "No se pudo completar el flujo de pull request.",
          },
        },
      },
    },
  },

  executionRuns: {
    newRun: {
      headerTitle: "Iniciar ejecuciÃ³n",
      sections: {
        intent: "IntenciÃ³n",
        permissions: "Permisos",
        backends: "Motores",
        instructions: "Instrucciones",
      },
      intents: {
        review: "RevisiÃ³n",
        plan: "PlanificaciÃ³n",
        delegate: "Delegar",
      },
      permissionModes: {
        readOnly: "Solo lectura",
        default: "Predeterminado",
      },
      instructionsPlaceholder: "Â¿QuÃ© debe hacer el subagente?",
      actions: {
        start: "Iniciar",
      },
      guidancePreview: "Vista previa de la guÃ­a",
      a11y: {
        startRun: "Iniciar ejecuciÃ³n",
        cancel: "Cancelar",
        selectIntent: ({ intent }: { intent: string }) =>
          `Seleccionar intenciÃ³n ${intent}`,
        selectPermissionMode: ({ mode }: { mode: string }) =>
          `Seleccionar permisos ${mode}`,
        toggleBackend: ({ backendId }: { backendId: string }) =>
          `Alternar backend ${backendId}`,
      },
    },
    details: {
      titles: {
        executionRun: "EjecuciÃ³n",
        executionRunWithIntent: ({ intent }: { intent: string }) => `${intent} Â· ejecuciÃ³n`,
      },
      labels: {
        status: "Estado",
        statusValue: ({ value }: { value: string }) => `Status: ${value}`,
        runId: ({ value }: { value: string }) => `Run ID: ${value}`,
        backend: ({ value }: { value: string }) => `Backend: ${value}`,
        permissions: ({ value }: { value: string }) => `Permissions: ${value}`,
        mode: ({ value }: { value: string }) => `Mode: ${value}`,
        intent: "IntenciÃ³n",
        backendId: "ID de backend",
        permissionMode: "Modo de permisos",
        retentionPolicy: "PolÃ­tica de retenciÃ³n",
        runClass: "Clase de ejecuciÃ³n",
        ioMode: "Modo E/S",
      },
      launchOrigin: {
        crossSession: ({ sessionId }: { sessionId: string }) => `Iniciado desde la sesiÃ³n ${sessionId}`,
        externalCli: "Iniciado externamente desde la CLI",
        externalMcp: "Iniciado externamente mediante MCP",
        externalAction: "Iniciado externamente mediante una acciÃ³n de Happier",
        externalUnknown: "Iniciado externamente (origen desconocido)",
        legacyUnknown: "Origen de inicio desconocido",
      },
      timestamps: {
        started: "Iniciado",
        finished: "Finalizado",
      },
    },
  },

        settingsActions: {
        aboutSubtitle: 'Elige dÃ³nde se muestra cada acciÃ³n en la app, la voz y las integraciones. Los elementos no disponibles siguen visibles para que entiendas quÃ© bloquean las funciones, la privacidad o el soporte en tiempo de ejecuciÃ³n.',
        aboutFooter: 'Estos ajustes se aplican globalmente a los valores predeterminados de tu cuenta. Los elementos no disponibles explican por quÃ© un destino estÃ¡ bloqueado actualmente.',
        searchPlaceholder: 'Buscar acciones',
        detailSearchPlaceholder: 'Buscar superficies',
        noResults: 'Ninguna acciÃ³n coincide con tu bÃºsqueda actual.',
        noTargetsMatch: 'Ninguna superficie coincide con tu bÃºsqueda actual.',
        noDescription: 'TodavÃ­a no hay descripciÃ³n disponible.',
        requireApproval: 'Requerir aprobaciÃ³n',
        invalidActionTitle: 'AcciÃ³n no encontrada',
        invalidActionSubtitle: 'Esta acciÃ³n ya no estÃ¡ disponible en esta compilaciÃ³n.',
        configureActionAccessibilityLabel: 'Configurar acciÃ³n',
        approvalHelpTitle: 'Modos de aprobaciÃ³n',
        approvalHelpBody: "âPreguntar primeroâ requiere aprobaciÃ³n antes de ejecutar esta acciÃ³n desde esa superficie. Los controles de la aplicaciÃ³n pueden mostrar un diÃ¡logo de confirmaciÃ³n. Para las sesiones de IA, la solicitud queda en la superficie de aprobaciones existente y no espera en un modal. âPermitidoâ deja ejecutar la acciÃ³n sin una solicitud de aprobaciÃ³n.",
        toolExposure: {
            title: 'ExposiciÃ³n de herramienta',
            footer: 'Controla si las acciones compatibles aparecen como herramientas directas o solo quedan disponibles mediante descubrimiento de acciones.',
            subtitle: 'Controla el registro de herramienta directa para esta superficie.',
            disabledSubtitle: 'Activa esta superficie antes de cambiar la exposiciÃ³n de herramienta.',
            options: {
                default: {
                    subtitle: 'Usa el valor predeterminado del producto para esta superficie.',
                },
                defaultDiscoverableOnly: {
                    title: 'Usar predeterminado (solo descubrible)',
                },
                defaultDirect: {
                    title: 'Usar predeterminado (herramienta directa)',
                },
                discoverableOnly: {
                    title: 'Solo descubrible',
                    subtitle: 'Disponible mediante descubrimiento de acciones sin aÃ±adir una herramienta directa.',
                },
                direct: {
                    title: 'Herramienta directa',
                    subtitle: 'Registra esta acciÃ³n como una herramienta invocable directamente.',
                },
            },
        },
        spawnPolicy: {
            title: 'PolÃ­tica de creaciÃ³n de sesiones de IA',
            footer: 'Estos controles solo se aplican cuando un asistente dentro de una sesiÃ³n de Happier crea otra sesiÃ³n. La configuraciÃ³n heredada de la sesiÃ³n padre sigue permitida; los elementos denegados rechazan sustituciones explÃ­citas con un error claro.',
            toggles: {
                allowCustomDirectory: { title: 'Directorio personalizado', subtitle: 'Permite que el asistente elija otro directorio de trabajo.' },
                allowCrossMachine: { title: 'Destinos entre mÃ¡quinas', subtitle: 'Permite crear la sesiÃ³n en otra mÃ¡quina disponible.' },
                allowBackendTargetOverride: { title: 'Destino de backend', subtitle: 'Permite elegir otro agente o destino de backend.' },
                allowModelOverride: { title: 'Modelo', subtitle: 'Permite elegir un modelo en lugar de heredar el modelo padre.' },
                allowPermissionModeOverride: { title: 'Modo de permisos', subtitle: 'Permite sustituciones iguales o inferiores. Las escaladas se siguen rechazando.' },
                allowAgentModeOverride: { title: 'Modo de agente', subtitle: 'Permite elegir un modo de agente o sesiÃ³n.' },
                allowConfigOptionOverrides: { title: 'Opciones de configuraciÃ³n', subtitle: 'Permite opciones del proveedor como esfuerzo de razonamiento y flujos de trabajo.' },
                allowProfileOverride: { title: 'Perfil', subtitle: 'Permite seleccionar un perfil por id sin exponer secretos.' },
                allowEnvironmentVariables: { title: 'Variables de entorno', subtitle: 'Permite variables de entorno explÃ­citas en sesiones nuevas.' },
                allowConnectedServicesOverride: { title: 'Servicios conectados', subtitle: 'Permite seleccionar vinculaciones de servicios conectados por referencia.' },
                allowMcpSelectionOverride: { title: 'SelecciÃ³n MCP', subtitle: 'Permite sustituir la selecciÃ³n heredada de servidores MCP.' },
                allowTranscriptStorageOverride: { title: 'Almacenamiento de transcripciÃ³n', subtitle: 'Permite elegir un modo de almacenamiento compatible.' },
            },
            permissionCeiling: {
                title: 'Techo de permisos',
                subtitle: 'Techo adicional opcional por debajo del permiso del llamador.',
                options: {
                    inherit: { title: 'Sin techo adicional', subtitle: 'Usa el permiso del llamador como Ãºnico techo.' },
                    default: { title: 'Predeterminado', subtitle: 'Requiere el comportamiento normal de aprobaciÃ³n o inferior.' },
                    acceptEdits: { title: 'Aceptar ediciones', subtitle: 'Permite ediciones automÃ¡ticas, pero no omisiÃ³n total.' },
                    bypassPermissions: { title: 'Omitir permisos', subtitle: 'Permite hasta omisiÃ³n total solo si el llamador tambiÃ©n la tiene.' },
                    plan: { title: 'PlanificaciÃ³n', subtitle: 'Limita las sesiones creadas a planificaciÃ³n o solo lectura.' },
                    'read-only': { title: 'Solo lectura', subtitle: 'Limita las sesiones creadas a comportamiento de solo lectura.' },
                    'safe-yolo': { title: 'Yolo seguro', subtitle: 'Permite escrituras automÃ¡ticas seguras en el espacio de trabajo.' },
                    yolo: { title: 'Modo yolo', subtitle: 'Permite hasta yolo solo si el llamador tambiÃ©n lo tiene.' },
                },
            },
        },
        status: {
            allowed: ({ count }: { count: number }) => `${count} permitidos`,
            askFirst: ({ count }: { count: number }) => `${count} preguntar primero`,
            off: ({ count }: { count: number }) => `${count} desactivados`,
            unavailable: ({ count }: { count: number }) => `${count} no disponibles`,
        },
        modes: {
            off: 'Desactivado',
            askFirst: 'Preguntar primero',
            allowed: 'Permitido',
        },
        sections: {
            app: 'En la app',
            voice: 'Voz',
            integrations: 'Integraciones',
        },
        badges: {
            unavailable: 'No disponible',
        },
        reasons: {
            voiceFeature: 'Habilita los ajustes del Asistente de voz para usar este destino.',
            voiceInventoryPrivacy: 'Activa Compartir inventario del dispositivo en los ajustes de privacidad del Asistente de voz para usar este destino.',
            mcpFeature: 'Habilita los servidores MCP para mostrar esta acciÃ³n a travÃ©s de MCP.',
            executionRunsFeature: 'Habilita las ejecuciones para usar esta acciÃ³n o destino.',
            memorySearchFeature: 'Habilita la BÃºsqueda de memoria local para usar esta acciÃ³n.',
            sessionHandoffFeature: 'Habilita el soporte de traspaso de sesiÃ³n para usar esta acciÃ³n.',
            notAvailableInThisApp: 'Este destino aÃºn no se muestra en este cliente.',
        },
        targets: {
            session_header: {
                title: 'Encabezado de sesiÃ³n',
                subtitle: 'Visible en la barra de herramientas del encabezado de sesiÃ³n.',
            },
            session_action_menu: {
                title: 'MenÃº de sesiÃ³n',
                subtitle: 'Visible en el menÃº de acciones de la sesiÃ³n.',
            },
            session_info: {
                title: 'Detalles de la sesiÃ³n',
                subtitle: 'Visible en la pantalla de informaciÃ³n de la sesiÃ³n.',
            },
            command_palette: {
                title: 'Paleta de comandos',
                subtitle: 'Visible en la paleta de comandos global.',
            },
            slash_command: {
                title: 'Comando slash',
                subtitle: 'Disponible desde selectores de acciones estilo comando slash.',
            },
            agent_input_chips: {
                title: 'Chips del compositor',
                subtitle: 'Se muestran como chips rÃ¡pidos junto a la entrada del agente.',
            },
            voice_panel: {
                title: 'Panel de voz',
                subtitle: 'Se muestran en el panel del asistente de voz.',
            },
            run_list: {
                title: 'Lista de ejecuciones',
                subtitle: 'Visible en las listas de ejecuciones.',
            },
            run_card: {
                title: 'Tarjetas de ejecuciÃ³n',
                subtitle: 'Visible en las tarjetas de ejecuciÃ³n.',
            },
            voice_tool: {
                title: 'Herramienta de voz',
                subtitle: 'Disponible para el agente de voz como una herramienta invocable.',
            },
            voice_action_block: {
                title: 'Bloque de acciÃ³n de voz',
                subtitle: 'Se muestra dentro de bloques de acciÃ³n de voz y sus elementos de interacciÃ³n.',
            },
            session_agent: {
                title: 'SesiÃ³n de IA',
                subtitle: 'Controla las herramientas disponibles para el asistente que se ejecuta dentro de una sesiÃ³n de Happier.',
            },
            mcp: {
                title: 'MCP',
                subtitle: 'Controla los clientes MCP externos que usan el catÃ¡logo de acciones MCP de Happier.',
            },
            cli: {
                title: 'CLI de control de sesiÃ³n',
                subtitle: 'Disponible a travÃ©s de la superficie de CLI de control de sesiÃ³n.',
            },
            contextual_ui: {
                title: 'UI contextual',
                subtitle: 'Se muestra en superficies de UI contextual que no tienen una ubicaciÃ³n dedicada.',
            },
        },
    },

settingsSession: {
    terminalHostTitle: 'Terminal para nuevas sesiones',
    terminalHostNone: 'Sin terminal',
    newSessionAfterSend: { title: "DespuÃ©s de enviar", footer: "Elige quÃ© ocurre al enviar desde el editor de nueva sesiÃ³n. MantÃ©n pulsado Enviar para elegir la otra opciÃ³n en un solo mensaje.", openTitle: "Abrir la sesiÃ³n", openSubtitle: "Ir a la sesiÃ³n en cuanto empiece.", startAnotherTitle: "Quedarse y empezar otra", startAnotherSubtitle: "Seguir iniciÃ¡ndola en segundo plano y abrir un borrador nuevo." },
    newSessionDraftEntry: {
        title: 'Borradores de sesiÃ³n nueva',
        footer: 'Elige si Nueva sesiÃ³n continÃºa el borrador de este dispositivo o abre uno nuevo.',
        resumeTitle: 'Reanudar el borrador anterior',
        resumeSubtitle: 'ContinÃºa el borrador iniciado desde Nueva sesiÃ³n en este dispositivo.',
        freshTitle: 'Empezar siempre desde cero',
        freshSubtitle: 'Abre un borrador nuevo cada vez que elijas Nueva sesiÃ³n.',
    },
	      sessionList: {
	          title: 'Lista de sesiones',
	          footer: 'Personaliza lo que aparece en cada fila de sesiÃ³n.',
	          tagsTitle: 'Etiquetas de sesiÃ³n',
	          tagsEnabledSubtitle: 'Controles de etiquetas visibles en la lista de sesiones',
	          tagsDisabledSubtitle: 'Controles de etiquetas ocultos',
           agentActivityCountTitle: 'Recuento de agentes en las filas',
           agentActivityCountEnabledSubtitle: 'Muestra cuÃ¡ntos agentes trabajan en cada sesiÃ³n',
           agentActivityCountDisabledSubtitle: 'MantÃ©n las filas sin recuentos de agentes',
	          workingStatusAnimatedTextTitle: 'Texto de trabajo animado',
	          workingStatusAnimatedTextEnabledSubtitle: 'Alterna verbos de trabajo mientras una sesiÃ³n se ejecuta',
	          workingStatusAnimatedTextDisabledSubtitle: 'Muestra una etiqueta fija de trabajando... mientras una sesiÃ³n se ejecuta',
	          backgroundWorkAttentionModeTitle: "Respuestas sin leer durante el trabajo en segundo plano",
	          backgroundWorkAttentionModeSubtitle: "Elige dÃ³nde aparecen las respuestas sin leer mientras continÃºa el trabajo en segundo plano. Las solicitudes dirigidas a ti siguen requiriendo atenciÃ³n.",
	          backgroundWorkAttentionKeepWorkingTitle: "Mantener el estado de trabajo",
	          backgroundWorkAttentionKeepWorkingSubtitle: "Mantener el estado de trabajo y mostrar un punto central azul para las respuestas sin leer",
	          backgroundWorkAttentionKeepWorkingUnreadTitle: "Mostrar el estado sin leer en Trabajando",
	          backgroundWorkAttentionKeepWorkingUnreadSubtitle: "Mantener las sesiones en Trabajando y mostrar el estado sin leer hasta que leas la respuesta",
	          backgroundWorkAttentionShowUnreadTitle: "Mover sesiones sin leer a Requiere atenciÃ³n",
	          backgroundWorkAttentionShowUnreadSubtitle: "Mover las sesiones con respuestas sin leer a Requiere atenciÃ³n mientras continÃºa el trabajo en segundo plano",
	          attentionPromotionModeTitle: 'Sesiones que requieren atenciÃ³n',
	          attentionPromotionModeSubtitle: 'Elige dÃ³nde aparecen las sesiones que esperan tu acciÃ³n o estÃ¡n listas para revisar',
	          attentionPromotionModeOffTitle: 'Dejar en su posiciÃ³n normal',
	          attentionPromotionModeOffSubtitle: 'MantÃ©n la lista exactamente como estÃ¡ agrupada y ordenada',
	          attentionPromotionModeGlobalTitle: 'Agrupar arriba',
	          attentionPromotionModeGlobalSubtitle: 'Muestra una secciÃ³n de atenciÃ³n por encima del resto',
	          attentionPromotionModeWithinGroupsTitle: 'Mover arriba del grupo actual',
	          attentionPromotionModeWithinGroupsSubtitle: 'MantÃ©n las sesiones dentro de su carpeta o espacio de trabajo',
	          reminderAutoClearOnOpenTitle: "Borrar recordatorios al abrir",
	          reminderAutoClearOnOpenSubtitle: "Desactiva para quitar manualmente los recordatorios vencidos. Los futuros siguen programados.",
	          attentionStandingDefaultTitle: 'Mantener sesiones en Requiere atenciÃ³n',
	          attentionStandingDefaultEnabledSubtitle: 'Cada sesiÃ³n se queda hasta que la quites',
	          attentionStandingDefaultDisabledSubtitle: 'MantÃ©n las sesiones de una en una',
	          attentionStandingDefaultUnavailableSubtitle: 'Elige primero una ubicaciÃ³n en Sesiones que requieren atenciÃ³n',
	          workingPlacementModeTitle: 'Sesiones trabajando',
	          workingPlacementModeSubtitle: 'Elige dÃ³nde aparecen las sesiones que estÃ¡n trabajando ahora',
	          workingPlacementModeOffTitle: 'Dejar en la posiciÃ³n normal',
	          workingPlacementModeOffSubtitle: 'MantÃ©n las sesiones trabajando exactamente como estÃ¡n agrupadas y ordenadas',
	          workingPlacementModeGlobalTitle: 'Agrupar arriba',
	          workingPlacementModeGlobalSubtitle: 'Muestra una secciÃ³n de trabajo debajo de las sesiones que requieren atenciÃ³n',
	          workingPlacementModeWithinGroupsTitle: 'Mover arriba del grupo actual',
	          workingPlacementModeWithinGroupsSubtitle: 'MantÃ©n las sesiones trabajando dentro de su carpeta o espacio de trabajo',
	          narrowWorkingIndicatorTitle: 'Indicador de trabajo estrecho',
	          narrowWorkingIndicatorSpinnerSelectedSubtitle: 'Muestra un indicador giratorio pequeÃ±o y neutro en las filas estrechas',
	          narrowWorkingIndicatorPulseSelectedSubtitle: 'Muestra un punto pulsante en las filas estrechas',
	          narrowWorkingIndicatorSpinnerTitle: 'Indicador giratorio',
	          narrowWorkingIndicatorSpinnerSubtitle: 'Un indicador giratorio compacto y neutro mientras la sesiÃ³n trabaja.',
	          narrowWorkingIndicatorPulseTitle: 'Punto pulsante',
	          narrowWorkingIndicatorPulseSubtitle: 'Un punto animado compacto mientras la sesiÃ³n trabaja.',
	          workingIndicatorTitle: 'Indicador de trabajo',
	          workingIndicatorSpinnerSelectedSubtitle: 'Mostrar un indicador giratorio pequeÃ±o y neutro mientras las sesiones trabajan',
	          workingIndicatorPulseSelectedSubtitle: 'Mostrar un punto pulsante mientras las sesiones trabajan',
	          workingIndicatorSpinnerTitle: 'Indicador giratorio',
	          workingIndicatorSpinnerSubtitle: 'Un indicador giratorio compacto y neutro mientras la sesiÃ³n trabaja.',
	          workingIndicatorPulseTitle: 'Punto pulsante',
	          workingIndicatorPulseSubtitle: 'Un punto animado compacto mientras la sesiÃ³n trabaja.',
	          identityDisplayTitle: 'Identidad de sesiÃ³n',
	          identityDisplaySubtitle: 'Elige quÃ© aparece antes de los nombres de sesiÃ³n en la lista.',
	          identityDisplayAvatarTitle: 'Avatar',
	          identityDisplayAvatarSubtitle: 'Muestra el avatar generado de cada sesiÃ³n.',
	          identityDisplayAgentLogoTitle: 'Logotipo del agente',
	          identityDisplayAgentLogoSubtitle: 'Muestra el logotipo del agente de cada sesiÃ³n.',
	          identityDisplayNoneTitle: 'Ninguno',
	          identityDisplayNoneSubtitle: 'Oculta el marcador de identidad en las filas de sesiÃ³n.',
	          headerIdentityDisplayTitle: 'Identidad del encabezado',
	          headerIdentityDisplaySubtitle: 'Elige quÃ© aparece antes del tÃ­tulo dentro de una sesiÃ³n.',
	          headerIdentityDisplayAvatarTitle: 'Avatar',
	          headerIdentityDisplayAvatarSubtitle: 'Muestra el avatar generado de la sesiÃ³n.',
	          headerIdentityDisplayAgentLogoTitle: 'Logotipo del agente',
	          headerIdentityDisplayAgentLogoSubtitle: 'Muestra el logotipo del agente que ejecuta la sesiÃ³n.',
	          headerIdentityDisplayNoneTitle: 'Ninguno',
	          headerIdentityDisplayNoneSubtitle: 'Empieza el encabezado con el tÃ­tulo de la sesiÃ³n.',
	          activeColorTitle: 'Color activo del tÃ­tulo',
	          activeColorSubtitle: 'Elige quÃ© sesiones usan el color activo del tÃ­tulo.',
	          activeColorActivityAndAttentionTitle: 'Actividad y atenciÃ³n',
	          activeColorActivityAndAttentionSubtitle: 'Usa el color activo para sesiones en curso y sesiones que necesitan atenciÃ³n.',
	          activeColorAttentionOnlyTitle: 'Solo atenciÃ³n',
	          activeColorAttentionOnlySubtitle: 'Usa el color activo solo para sesiones que necesitan tu atenciÃ³n.',
	          activeColorAllActiveTitle: 'Todas las sesiones activas',
	          activeColorAllActiveSubtitle: 'Usa el color activo para cada sesiÃ³n activa y conectada.',
	          folderSortModeTitle: 'Orden de carpetas',
	          folderSortModeSubtitle: 'Elige cÃ³mo comparten la lista las carpetas y las sesiones.',
	          folderSortModeFoldersFirstTitle: 'Carpetas primero',
	          folderSortModeFoldersFirstSubtitle: 'Agrupa las carpetas por encima de las sesiones en cada espacio de trabajo o carpeta.',
	          folderSortModeMixedTitle: 'Mezclado con sesiones',
	          folderSortModeMixedSubtitle: 'Permite que carpetas y sesiones mantengan un orden compartido exacto.',
	          sectionModeTitle: 'Secciones de sesiones',
	          sectionModeActivitySelectedSubtitle: 'Separa las sesiones activas e inactivas',
	          sectionModeSingleSelectedSubtitle: 'Muestra una sola seccion de sesiones agrupada por espacio de trabajo',
	          sectionModeActivityTitle: 'Activas e inactivas',
	          sectionModeActivitySubtitle: 'Separa las sesiones por actividad antes de agruparlas por espacio de trabajo.',
	          sectionModeSingleTitle: 'Todas las sesiones juntas',
	          sectionModeSingleSubtitle: 'Usa una sola seccion de sesiones y conserva la agrupacion por espacio de trabajo para cada sesion.',
	          workspacePathDisplayTitle: 'Nombres de espacios de trabajo',
	          workspacePathDisplayNameSelectedSubtitle: 'Mostrar el Ãºltimo nombre de carpeta por defecto',
	          workspacePathDisplayPathSelectedSubtitle: 'Mostrar la ruta completa del espacio de trabajo',
	          workspacePathDisplayName: 'Nombre de carpeta',
	          workspacePathDisplayNameDescription: 'Usa el Ãºltimo segmento de la ruta salvo que hayas renombrado el espacio de trabajo.',
	          workspacePathDisplayPath: 'Ruta completa',
	          workspacePathDisplayPathDescription: 'Usa la ruta formateada del espacio de trabajo salvo que lo hayas renombrado.',
	          workspaceFaviconsTitle: 'Favicons de espacios de trabajo',
	          workspaceFaviconsEnabledSubtitle: 'Mostrar favicons detectados del proyecto junto a los nombres de espacios de trabajo',
	          workspaceFaviconsDisabledSubtitle: 'Ocultar favicons del proyecto en las cabeceras de espacios de trabajo',
	          workspaceMachineSubtitlesTitle: 'Nombres de mÃ¡quina',
	          workspaceMachineSubtitlesEnabledSubtitle: 'Mostrar el nombre de la mÃ¡quina debajo de los espacios de trabajo cuando haga falta',
	          workspaceMachineSubtitlesDisabledSubtitle: 'Ocultar los nombres de mÃ¡quina de las cabeceras de espacios de trabajo',
	      },
	      mobileWorkspaceExperience: {
	          groupTitle: 'Espacio de trabajo mÃ³vil',
	          groupFooter: 'Controla cÃ³mo se organizan las pantallas de sesiÃ³n en telÃ©fonos.',
	          title: 'Modo cockpit',
	          subtitle: 'Elige el diseÃ±o de telÃ©fono usado dentro de las sesiones.',
	          options: {
	              cockpitTitle: 'Panel de control',
	              cockpitSubtitle: 'Usa pestaÃ±as inferiores para chat, archivos, Git, pestaÃ±as y terminal.',
	              classicTitle: 'ClÃ¡sico',
	              classicSubtitle: 'Usa el diseÃ±o de sesiÃ³n anterior.',
	          },
	      },
	      cockpitSwipeNavigation: {
	          title: 'Deslizar entre sesiones',
	          enabledSubtitle: 'Desliza sobre la barra inferior para cambiar de sesiÃ³n',
	          disabledSubtitle: 'Los deslizamientos en la barra inferior no cambian de sesiÃ³n',
	      },
	      input: {
	          title: 'Apariencia de la entrada',
	          footer: 'Configura la apariencia de la barra de entrada del agente.',
	      },
          detailedBehavior: {
              title: 'Comportamiento detallado de sesiÃ³n',
              footer: 'Abre pÃ¡ginas especÃ­ficas para el compositor, lÃ­mites del proveedor, reanudaciÃ³n y terminal.',
          },
          rootGroups: {
              launchDefaults: {
                  title: 'Valores predeterminados de sesiÃ³n nueva',
                  footer: 'Elige cÃ³mo empiezan las sesiones nuevas y quÃ© opciones se recuerdan.',
              },
              listOrganization: {
                  title: 'OrganizaciÃ³n de la lista de sesiones',
                  footer: 'Controla el orden, la agrupaciÃ³n, las secciones, las sesiones inactivas y el panel de escritorio predeterminado.',
              },
              rowDetails: {
                  title: 'Detalles de las filas de sesiÃ³n',
                  footer: 'Elige quÃ© etiquetas y detalles visuales aparecen en cada fila de sesiÃ³n.',
              },
              activitySignals: {
                  title: 'SeÃ±ales de actividad y estado',
                  footer: 'Controla cÃ³mo se destacan las sesiones activas, en ejecuciÃ³n y que necesitan atenciÃ³n.',
              },
              mobileLayout: {
                  title: 'DiseÃ±o mÃ³vil de sesiÃ³n',
                  footer: 'Elige el diseÃ±o de telÃ©fono que se usa dentro de las sesiones. En modo cockpit, deslizar a izquierda o derecha sobre la barra inferior pasa a la sesiÃ³n siguiente o anterior, en el orden de la lista que viste por Ãºltima vez.',
              },
              agentPersonalization: {
                  title: 'Instrucciones de prompt para el agente',
                  footer: 'Controla las instrucciones que piden a los agentes nombrar sesiones y sugerir respuestas.',
              },
          },
          composer: {
              title: 'Compositor y envÃ­o',
              entrySubtitle: 'Enter para enviar, historial, apariencia del compositor y envÃ­o cuando el agente estÃ¡ ocupado.',
          },
          providerLimits: {
              title: 'LÃ­mites y uso del proveedor',
              entrySubtitle: 'RecuperaciÃ³n de lÃ­mites de uso y medidor de uso junto al compositor.',
          },
          resume: {
              title: 'ReanudaciÃ³n y traspaso',
              entrySubtitle: 'ReanudaciÃ³n por repeticiÃ³n del transcript y opciones para mover sesiones entre mÃ¡quinas.',
          },
          runtime: {
              title: 'Runtime y terminal',
              entrySubtitle: 'Tmux, ventanas de Windows Terminal y compatibilidad de Terminal Connect.',
          },
      banners: {
          title: 'Avisos',
          footer: 'Los avisos sobre el campo de mensaje pueden plegarse en una insignia de estado. Elige si se recuerda.',
          rememberVisibilityTitle: 'Recordar la visibilidad de los avisos',
          rememberVisibilitySubtitle: 'Los avisos que cierres seguirÃ¡n ocultos en todas las sesiones de este dispositivo.',
          resetHiddenTitle: 'Mostrar todos los avisos ocultos',
          resetHiddenSubtitle: 'Borra los avisos ocultos en este dispositivo.',
      },
      inputBehavior: {
          keepFocusTitle: "Mantener el editor enfocado al enviar",
          keepFocusSubtitle: "Permanece en el campo de mensaje para escribir el siguiente enseguida.",
          typeToFocusTitle: "Escribir desde cualquier lugar",
          typeToFocusSubtitle: "Empieza a escribir fuera de un campo de texto para ir al campo de mensaje.",
          title: 'Comportamiento de la entrada',
          footer: 'Configura Enviar con Intro y el comportamiento del historial de mensajes.',
          enterToSendEnabledNativeSubtitle: 'Pulsa Intro para enviar',
      },
      windows: {
          title: 'Windows',
          defaultModeTitle: 'Modo remoto predeterminado de Windows',
          windowNameTitle: 'Nombre de la ventana de Windows Terminal',
          windowNamePlaceholder: 'happier',
          windowNameHint: 'Las sesiones abiertas en Windows Terminal usan esta ventana con nombre para que las nuevas sesiones puedan aparecer como pestaÃ±as.',
      },
      advanced: {
          title: 'Avanzado',
      },
      messageSending: {
        inactiveResumePolicyTitle: "ReanudaciÃ³n automÃ¡tica despuÃ©s de enviar",
        inactiveResumePolicySubtitle: "Elige quÃ© debe hacer Happier despuÃ©s de enviar a una sesiÃ³n inactiva.",
        inactiveResumePolicy: {
          whenAvailableTitle: "Ahora o cuando vuelva la mÃ¡quina",
          whenAvailableSubtitle: "Reanudar de inmediato si estÃ¡ disponible; si no, procesar cuando el daemon se reconecte.",
          onlineOnlyTitle: "Solo si la mÃ¡quina estÃ¡ en lÃ­nea",
          onlineOnlySubtitle: "Intentarlo una vez al enviar. Si no estÃ¡ disponible, mantener el mensaje en cola.",
          manualTitle: "Nunca automÃ¡ticamente",
          manualSubtitle: "Mantener siempre los mensajes en cola hasta que reanudes la sesiÃ³n.",
        },
        title: "EnvÃ­o de mensajes",
        footer: 'Elige quÃ© ocurre cuando envÃ­as un mensaje mientras el agente trabaja.',
        busySend: {
          addToTurnTitle: 'Insertar en el turno actual',
          addToTurnSubtitle: 'El agente lo lee al momento y sigue trabajando, como si escribieras en su propio terminal. Si no puede aceptarlo a mitad de turno, el mensaje espera en Pendientes hasta que termine el turno.',
          waitForTurnTitle: 'Poner en cola hasta que termine el turno',
          waitForTurnSubtitle: 'Deja el mensaje en Pendientes, donde puedes editarlo o reordenarlo, y lo envÃ­a cuando termine el turno.',
          interruptTitle: 'Interrumpir y enviar',
          interruptSubtitle: 'Detiene lo que hace el agente y envÃ­a el mensaje de inmediato.',
        },
        inactiveSessionsTitle: 'Sesiones inactivas',
        inactiveSessionsFooter: 'Se aplica cuando envÃ­as a una sesiÃ³n cuyo agente se detuvo o cuya mÃ¡quina estÃ¡ sin conexiÃ³n.',
        pendingDrainModeTitle: "Procesamiento de pendientes",
        pendingDrainModeFooter:
          "Elige si el agente toma un mensaje por cada punto de disponibilidad o agrupa toda la cola pendiente.",
        pendingDrainMode: {
          oneAtATimeTitle: "Un mensaje a la vez",
          oneAtATimeSubtitle:
            "Procesa solo el siguiente mensaje pendiente cada vez que el agente queda listo.",
          drainAllTitle: "Vaciar todos los pendientes",
          drainAllSubtitle:
            "Procesa juntos todos los mensajes en cola en el prÃ³ximo punto de disponibilidad (comportamiento heredado).",
        },
        pendingDeliveryTimingTitle: "Momento de la cola pendiente",
        pendingDeliveryTimingFooter:
          "Elige si los mensajes pendientes se envÃ­an cuando la respuesta principal estÃ¡ lista o esperan a que se detenga toda la actividad de runtime seguida.",
        pendingDeliveryTiming: {
          afterForegroundReadyTitle: "DespuÃ©s de la respuesta principal",
          afterForegroundReadySubtitle:
            "EnvÃ­a mensajes pendientes en cuanto el agente pueda aceptar el siguiente turno.",
          afterRuntimeIdleTitle: "Cuando el runtime estÃ© inactivo",
          afterRuntimeIdleSubtitle:
            "MantÃ©n los mensajes pendientes esperando mientras siga activa la actividad de runtime seguida.",
        },
        nonSteerablePromptTitle: 'Cuando un mensaje no puede dirigir el turno activo',
        nonSteerablePromptFooter: 'Los cambios de modo de permisos y /clear o /compact no pueden aplicarse a mitad de turno. Elige quÃ© hace Happier con esos mensajes mientras el agente estÃ¡ ocupado.',
        nonSteerablePrompt: {
          askTitle: 'Preguntar cada vez',
          askSubtitle: 'Ofrecer âInterrumpir y enviar ahoraâ o âPoner en cola para despuÃ©s del turnoâ.',
          queueSilentlyTitle: 'Poner en cola en silencio',
          queueSilentlySubtitle: 'Colocar el mensaje en Pendientes sin preguntar.',
          offTitle: 'Desactivado (heredado)',
          offSubtitle: 'Enviar como antes aunque el cambio no pueda aplicarse a mitad de turno.',
        },
      },
      usageLimitRecovery: {
        title: "RecuperaciÃ³n del lÃ­mite de uso",
        footer:
          "Elige quÃ© hace Happier cuando un proveedor pide esperar antes de continuar.",
        modeTitle: "Cuando se alcanza un lÃ­mite de uso",
        askTitle: "Preguntar cada vez",
        askSubtitle: "Muestra acciones de sesiÃ³n antes de esperar o reintentar.",
        askSelectedSubtitle: "Preguntar antes de esperar o reintentar.",
        autoWaitTitle: "Continuar automÃ¡ticamente",
        autoWaitSubtitle:
          "Esperar y reanudar cuando el proveedor indique que el uso vuelve a estar disponible.",
        autoWaitSelectedSubtitle: "Esperar y reanudar automÃ¡ticamente.",
        resumePromptTitle: "Prompt de continuaciÃ³n",
        resumePromptStandardTitle: "Enviar prompt de continuaciÃ³n",
        resumePromptStandardSubtitle:
          "Tras la recuperaciÃ³n, pedir al proveedor que continÃºe desde el contexto interrumpido.",
        resumePromptStandardSelectedSubtitle:
          "Enviar un prompt de continuaciÃ³n tras la recuperaciÃ³n.",
        resumePromptOffTitle: "No enviar automÃ¡ticamente",
        resumePromptOffSubtitle:
          "Dejar la sesiÃ³n esperando entrada manual tras la recuperaciÃ³n.",
        resumePromptOffSelectedSubtitle:
          "Esperar entrada manual tras la recuperaciÃ³n.",
        resumePromptCustomTitle: "Enviar prompt personalizado",
        resumePromptCustomSubtitle:
          "Tras la recuperaciÃ³n, enviar tu propio prompt de continuaciÃ³n.",
        resumePromptCustomSelectedSubtitle:
          "Enviar un prompt de continuaciÃ³n personalizado tras la recuperaciÃ³n.",
        customResumePromptTitle: "Prompt de continuaciÃ³n personalizado",
        customResumePromptPlaceholder: "ContinÃºa desde donde lo dejaste.",
      },
      providerUsageGauge: {
          numberTitle: "NÃºmero en el centro de los anillos",
          numberSubtitle: "Elige el lÃ­mite para el nÃºmero dentro de los anillos. Si no estÃ¡ disponible, se usa el mÃ¡s restrictivo.",
        title: "Uso del proveedor",
        footer:
          "Elige los indicadores del editor para todas las cuentas. Respetan los lÃ­mites de uso seleccionados en cada grupo. Los favoritos aÃ±aden indicadores para la cuenta activa.",
        visibilityTitle: "Mostrar indicador de uso del proveedor",
        visibilityEnabledSubtitle:
          "Muestra la cuota restante del proveedor junto al compositor cuando estÃ© disponible.",
        visibilityHiddenSubtitle: "Oculta la cuota del proveedor en el compositor.",
        windowTitle: "Ventanas de los indicadores",
        labelsTitle: 'Mostrar etiquetas de uso',
        labelsSubtitle: 'Etiqueta los indicadores de contexto y del proveedor.',
        windowMostConstrainedTitle: "MÃ¡s limitada",
        windowMostConstrainedSubtitle:
          "Muestra la ventana de cuota fiable con menos cuota restante.",
        windowDailyTitle: "Diaria",
        windowDailySubtitle: "Prefiere la ventana de cuota diaria.",
        windowWeeklyTitle: "Semanal",
        windowWeeklySubtitle: "Prefiere la ventana de cuota semanal.",
        windowSessionTitle: "Ventana corta",
        windowSessionSubtitle: "Mostrar ventanas cortas de cuota, como un lÃ­mite de cinco horas.",
        windowPrimaryTitle: "Primaria",
        windowPrimarySubtitle: "Prefiere la ventana de cuota primaria del proveedor.",
        windowSecondaryTitle: "Secundaria",
        windowSecondarySubtitle: "Prefiere la ventana de cuota secundaria del proveedor.",
      },
      thinking: {
        title: "Pensamiento",
        footer:
          "Controla cÃ³mo aparecen los mensajes de pensamiento del agente en la transcripciÃ³n de la sesiÃ³n.",
          displayModeTitle: "VisualizaciÃ³n del pensamiento",
          displayMode: {
            inlineSummaryTitle: "En lÃ­nea (resumen)",
            inlineSummarySubtitle: "Muestra un resumen de una lÃ­nea; toca para expandir.",
            inlineTitle: "En lÃ­nea (completo)",
            inlineSubtitle: "Muestra el mensaje de pensamiento completo directamente en la transcripciÃ³n.",
            toolTitle: "Tarjeta de herramienta",
            toolSubtitle: "Muestra los mensajes de pensamiento como una tarjeta de herramienta de razonamiento.",
            hiddenTitle: "Oculto",
            hiddenSubtitle: "Oculta los mensajes de pensamiento de la transcripciÃ³n.",
          },
              inlineChromeTitle: "Tarjetas de pensamiento",
              inlineChromeSubtitle: "Muestra el pensamiento en lÃ­nea con un fondo de tarjeta sutil.",
        },
      toolRendering: {
        title: "Renderizado de herramientas",
          footer:
            "Controla cuÃ¡ntos detalles de herramientas se muestran en la lÃ­nea de tiempo de la sesiÃ³n. Es una preferencia de UI; no cambia el comportamiento del agente.",
          defaultToolDetailLevelTitle: "Nivel de detalle predeterminado",
          expandedToolDetailLevelTitle: "Nivel de detalle expandido",
          cardTapActionTitle: "AcciÃ³n al tocar",
          timelineChrome: {
            title: "Estilo de herramientas en la lÃ­nea de tiempo",
            cardsTitle: "Tarjetas",
          cardsSubtitle:
            "Tarjetas de herramientas con contenido en lÃ­nea (segÃºn el nivel de detalle).",
          activityFeedTitle: "Feed de herramientas",
          activityFeedSubtitle:
            "Filas compactas optimizadas para alta densidad de herramientas.",
        },
        cardDensity: {
          title: "Densidad de tarjetas",
          comfortableTitle: "CÃ³modo",
          comfortableSubtitle: "MÃ¡s espacio y separaciÃ³n mÃ¡s clara.",
          compactTitle: "Compacto",
          compactSubtitle: "Encabezados mÃ¡s ajustados y menos padding.",
        },
        activityFeed: {
          defaultDetailTitle: "Detalle predeterminado (feed de herramientas)",
          expandedDetailTitle: "Detalle expandido (feed de herramientas)",
          tapActionTitle: "AcciÃ³n al tocar (feed de herramientas)",
          tapAction: {
            expandTitle: "Expandir",
            expandSubtitle: "Tocar expande o contrae detalles en lÃ­nea.",
            openTitle: "Abrir",
            openSubtitle: "Tocar abre la vista completa de la herramienta.",
          },
          defaultExpandedTitle: "Expandido por defecto",
          defaultExpandedSubtitle:
            "Expandir filas por defecto en el feed de herramientas.",
        },
        localControlDefaultTitle: "Predeterminado (control local)",
        showDebugByDefaultTitle: "Mostrar depuraciÃ³n por defecto",
        showDebugByDefaultSubtitle:
          "Expande automÃ¡ticamente las cargas Ãºtiles sin procesar en la vista completa de herramientas.",
      },
      transcript: {
        title: "TranscripciÃ³n",
        entrySubtitle: "Abrir ajustes de transcripciÃ³n",
        footer:
          "Personaliza cÃ³mo se muestran los chats y cÃ³mo se comporta la transcripciÃ³n.",
        codeDiffs: 'CÃ³digo y diffs',
        codeDiffsFooter: 'Configura cÃ³mo se muestra el cÃ³digo y el contenido de diff en la transcripciÃ³n.',
        layoutTitle: "DiseÃ±o",
        layoutFooter:
          "Elige entre una transcripciÃ³n lineal y el agrupamiento por turnos.",
        layoutPickerTitle: "DiseÃ±o de transcripciÃ³n",
        messageTimestampsTitle: "Mostrar hora y fecha debajo de los mensajes",
        messageTimestampsSubtitle:
          "Muestra la marca de tiempo de cada mensaje de usuario y asistente debajo del mensaje.",
        messageTimestamps: {
          hoverWebHiddenMobileTitle: "Al pasar el cursor en web, oculto en mÃ³vil",
          hoverWebHiddenMobileSubtitle:
            "Muestra marcas de tiempo con las acciones del mensaje en web y ocÃºltalas en mÃ³vil.",
          hoverWebAlwaysMobileTitle: "Al pasar el cursor en web, siempre en mÃ³vil",
          hoverWebAlwaysMobileSubtitle:
            "Muestra marcas de tiempo con las acciones del mensaje en web y mantenlas visibles en mÃ³vil.",
          alwaysTitle: "Siempre visible",
          alwaysSubtitle: "Muestra siempre marcas de tiempo debajo de los mensajes de la transcripciÃ³n.",
          neverTitle: "Nunca",
          neverSubtitle: "Oculta marcas de tiempo debajo de los mensajes de la transcripciÃ³n.",
        },
        messageActions: {
          groupTitle: 'Acciones de mensajes',
          groupFooter: 'Configura la selecciÃ³n de mensajes y las acciones de reenvÃ­o en la transcripciÃ³n.',
          selectionEnabled: {
            title: 'Activar selecciÃ³n de mensajes',
            subtitle: 'Mostrar un icono de selecciÃ³n bajo los mensajes para copiarlos o reenviarlos en bloque',
          },
          sendToSessionEnabled: {
            title: 'Activar Enviar a sesiÃ³n',
            subtitle: 'Mostrar una acciÃ³n de envÃ­o en bloque que aÃ±ade los mensajes seleccionados al borrador de otra sesiÃ³n',
          },
          template: {
            title: 'Plantilla para enviar a sesiÃ³n',
            subtitle: 'Usa {{MESSAGES}}, {{SELECTED_COUNT}} y {{SOURCE_SESSION_NAME}} como marcadores de posiciÃ³n',
            placeholder: '{{MESSAGES}}',
            warningMissingPlaceholder: 'Consejo: aÃ±ade {{MESSAGES}} para controlar dÃ³nde aparecen los mensajes seleccionados',
          },
          bulkCopyFormat: {
            title: 'Formato de copia',
            subtitle: 'CÃ³mo formatear los mensajes copiados',
            markdownLabeled: 'Markdown con etiquetas de rol (recomendado)',
            plain: 'Texto sin formato',
          },
        },
        layout: {
          linearTitle: "Lineal",
          linearSubtitle: "Muestra los mensajes como una lista plana.",
          turnsTitle: "Turnos",
          turnsSubtitle: "Agrupa mensajes en turnos usuario/asistente.",
        },
        toolCallsGroupTitle: "Agrupar llamadas de herramientas",
        toolCallsGroupSubtitle:
          "Compacta llamadas de herramientas en una secciÃ³n de llamadas de herramientas dentro de cada turno.",
        toolCallsGroupBackgroundTitle: "Fondo del grupo de llamadas",
        toolCallsGroupBackgroundSubtitle:
          "Muestra un fondo detrÃ¡s de los grupos de llamadas en el modo de feed de herramientas.",
        toolAppearanceTitle: "Apariencia de herramientas",
        toolAppearanceSubtitle:
          "Personaliza cÃ³mo se ven las herramientas en la transcripciÃ³n.",
        motionTitle: "Movimiento",
        motionFooter: "Controla las animaciones en la transcripciÃ³n.",
        motionPickerTitle: "Animaciones",
        motion: {
          offTitle: "Desactivado",
          offSubtitle: "Desactiva animaciones de la transcripciÃ³n.",
          subtleTitle: "Sutil (predeterminado)",
          subtleSubtitle: "Movimiento mÃ­nimo y rÃ¡pido para actividad nueva.",
          fullTitle: "Completo",
          fullSubtitle: "Movimiento y transiciones mÃ¡s expresivos.",
        },
        advancedMotionTitle: "Movimiento avanzadoâ¦",
        advancedMotionSubtitle:
          "Ajusta ventana de frescura y toggles de animaciÃ³n.",
        scrollTitle: "Desplazamiento",
        scrollFooter: "Controla el anclaje y el salto al final.",
        scrollPinTitle: "Anclar al final",
          scrollPinSubtitle:
            "Seguir mensajes nuevos mientras estÃ¡s al final.",
          jumpToBottomTitle: "Ir al final",
          jumpToBottomButtonLabel: "Ir al final",
          jumpToBottomButtonNewActivityLabel: ({ count }: { count: number }) => `${count} ${count === 1 ? "elemento nuevo de actividad" : "elementos nuevos de actividad"}, ir al final`,
            jumpToBottomSubtitle:
              "Mostrar un botÃ³n cuando subes y llega actividad nueva.",
            advancedScrollTitle: "Desplazamiento avanzadoâ¦",
          advancedScrollSubtitle: "Ajusta umbrales y contadores.",
          advancedTitle: "Avanzadoâ¦",
          advancedSubtitle: "Controles de rendimiento y depuraciÃ³n.",
          advanced: {
            turnGroupingTitle: "AgrupaciÃ³n por turnos",
            turnGroupingFooter:
            "Controla cÃ³mo se forman los grupos de llamadas de herramientas dentro de los turnos.",
            performanceTitle: "Rendimiento",
            performanceFooter: "Controles de rendimiento para streaming y listas.",
            coalesceEnabledTitle: "Agrupar actualizaciones en streaming",
            coalesceEnabledSubtitle:
              "Agrupa actualizaciones del socket para mantener el desplazamiento fluido.",
            coalesceWindowTitle: "Ventana de agrupaciÃ³n",
            coalesceWindowSubtitle: ({ value }: { value: string }) => `Actual: ${value}ms`,
            coalesceWindowPromptTitle: "Ventana de agrupaciÃ³n (ms)",
            coalesceWindowPromptBody:
              "Define cada cuÃ¡nto se aplican al store las actualizaciones agrupadas.",
            coalesceMaxBatchTitle: "TamaÃ±o mÃ¡ximo del lote",
            coalesceMaxBatchSubtitle: ({ value }: { value: string }) => `Actual: ${value}`,
            coalesceMaxBatchPromptTitle: "TamaÃ±o mÃ¡ximo del lote",
            coalesceMaxBatchPromptBody:
              "Define un lÃ­mite superior de mensajes aplicados en una sola pasada.",
            streamingPartialOutputTitle: "Mostrar salida parcial en streaming",
            streamingPartialOutputSubtitle:
              "Cuando estÃ¡ desactivado, los mensajes del asistente aparecen solo al finalizar.",
            thinkingPulseStaleTitle: "Ventana de caducidad del pensamiento",
            thinkingPulseStaleSubtitle: ({ value }: { value: string }) => `Actual: ${value}ms`,
            thinkingPulseStalePromptTitle: "Ventana de caducidad del pensamiento (ms)",
            thinkingPulseStalePromptBody:
              "Oculta el pensamiento activo tras este tiempo sin actualizaciones.",
          toolCallsStrategyTitle: "Estrategia de agrupaciÃ³n de llamadas",
          toolCallsStrategy: {
            consecutiveTitle: "Herramientas consecutivas (predeterminado)",
            consecutiveSubtitle:
              "Agrupa solo llamadas consecutivas en llamadas de herramientas.",
            allToolsTitle: "Todas las herramientas del turno",
            allToolsSubtitle:
              "Agrupa todas las herramientas del turno en una sola secciÃ³n de llamadas de herramientas.",
          },
            toolCallsCollapsedPreviewCountTitle: "Vista previa (colapsado)",
            toolCallsCollapsedPreviewCountSubtitle: ({ value }: { value: string }) => `Muestra las Ãºltimas ${value} herramientas cuando Llamadas de herramientas estÃ¡ colapsado.`,
            toolCallsCollapsedPreviewCount: {
              offTitle: "Desactivado",
              offSubtitle: "Muestra solo el encabezado de llamadas de herramientas.",
              oneTitle: "1 herramienta",
              oneSubtitle: "Muestra la herramienta mÃ¡s reciente como fila de vista previa.",
              twoTitle: "2 herramientas",
              twoSubtitle: "Muestra las 2 herramientas mÃ¡s recientes como filas de vista previa.",
              threeTitle: "3 herramientas",
              threeSubtitle: "Muestra las 3 herramientas mÃ¡s recientes como filas de vista previa.",
              countTitle: ({ value }: { value: string }) => `${value} herramientas`,
              countSubtitle: ({ value }: { value: string }) =>
                `Muestra las ${value} herramientas mÃ¡s recientes como filas de vista previa.`,
            },
          motionTitle: "Movimiento (avanzado)",
          motionFooter:
            "Las animaciones estÃ¡n limitadas por frescura para mantener estable el historial.",
          freshnessTitle: "Ventana de frescura",
          freshnessSubtitle: ({ value }: { value: string }) => `Actual: ${value}ms`,
          freshnessPromptTitle: "Ventana de frescura (ms)",
          freshnessPromptBody:
            "Define cuÃ¡nto tiempo los elementos nuevos se consideran âfrescosâ para animaciones.",
          animateNewItemsTitle: "Animar elementos nuevos",
          animateNewItemsSubtitle:
            "Animar mensajes y herramientas que llegan en streaming.",
          animateToolExpandCollapseTitle:
            "Animar expandir/contraer herramientas",
          animateToolExpandCollapseSubtitle:
            "Animar las transiciones de expandir/contraer en lÃ­nea.",
          animateToolExpandCollapseFreshOnlyTitle:
            "Expandir/contraer solo frescos",
          animateToolExpandCollapseFreshOnlySubtitle:
            "Animar expandir/contraer solo para herramientas frescas.",
          animateThinkingTitle: "Animar pensamiento",
          animateThinkingSubtitle:
            "Animar mensajes de pensamiento en streaming cuando sean visibles.",
          scrollTitle: "Desplazamiento (avanzado)",
          scrollFooter:
            "Ajusta umbrales de anclaje y comportamiento del salto.",
          pinOffsetTitle: "Umbral de offset anclado",
          pinOffsetSubtitle: ({ value }: { value: string }) => `Actual: ${value}px`,
          pinOffsetPromptTitle: "Umbral de offset anclado (px)",
          pinOffsetPromptBody:
            "Define quÃ© distancia del final cuenta como anclado.",
          autoFollowTitle: "Auto-seguir mientras estÃ¡ anclado",
          autoFollowSubtitle:
            "Cuando estÃ¡ anclado, seguir actividad nueva automÃ¡ticamente.",
          jumpMinNewCountTitle: "MÃ­nimo de nuevos para el botÃ³n",
          jumpMinNewCountSubtitle: ({ value }: { value: string }) => `Actual: ${value}`,
          jumpMinNewCountPromptTitle: "MÃ­nimo de nuevos (botÃ³n)",
          jumpMinNewCountPromptBody:
            "Mostrar el botÃ³n de ir al final solo despuÃ©s de este nÃºmero de elementos nuevos.",
          jumpAnimateScrollTitle: "Animar salto al final",
          jumpAnimateScrollSubtitle:
            "Animar el desplazamiento al ir al final.",
        },
      },
        toolDetailOverrides: {
          title: "Anulaciones del detalle de herramientas",
          entrySubtitle: "Sobrescribir herramientas individuales",
          footer:
            "Sobrescribe el nivel de detalle para herramientas especÃ­ficas. Las anulaciones se aplican al nombre canÃ³nico (V2), tras la normalizaciÃ³n heredada.",
          expandedTitle: "Anulaciones de detalle expandido",
          expandedFooter: "Sobrescribe el nivel de detalle expandido para herramientas especÃ­ficas.",
        },
      permissions: {
        title: "Permisos",
        entrySubtitle: "Abrir ajustes de permisos",
        footer:
          "Configura los permisos predeterminados y cÃ³mo se aplican los cambios a las sesiones en curso.",
        promptSurfaceTitle: "Solicitudes de permisos",
        promptSurfaceFooter:
          "Elige dÃ³nde aparecen las solicitudes de aprobaciÃ³n durante una sesiÃ³n.",
        applyChangesFooter:
          "Elige cuÃ¡ndo los cambios de permisos surten efecto en las sesiones en curso.",
        backendFooter:
          "Establece el modo de permisos predeterminado al iniciar sesiones con este backend.",
        defaultPermissionModeTitle: "Modo de permisos predeterminado",
        promptSurface: {
          composerTitle: "Cerca del compositor (recomendado)",
          composerSubtitle: "Mostrar tarjetas ricas cerca del input.",
          transcriptTitle: "En la transcripciÃ³n",
          transcriptSubtitle:
            "Mostrar solicitudes de permisos dentro de mensajes de herramientas.",
          bothTitle: "Ambos",
          bothSubtitle:
            "Mostrar solicitudes cerca del compositor y dentro de la transcripciÃ³n.",
        },
        applyTiming: {
          immediateTitle: "Aplicar de inmediato",
          nextPromptTitle: "Aplicar en el prÃ³ximo mensaje",
        },
      },
      subAgentGuidanceEntry: {
        openSubtitle: "Abrir ajustes de subagente",
      },
      replayResume: {
        title: "Reanudar con reproducciÃ³n",
        footer:
          "Cuando la reanudaciÃ³n del proveedor no estÃ¡ disponible, opcionalmente reproduce mensajes recientes de la transcripciÃ³n en una nueva sesiÃ³n como contexto.",
        enabledTitle: "Habilitar reanudaciÃ³n con reproducciÃ³n",
        enabledSubtitleOn:
          "Ofrece reanudaciÃ³n basada en reproducciÃ³n cuando la reanudaciÃ³n del proveedor no estÃ© disponible.",
        enabledSubtitleOff: "No ofrezcas reanudaciÃ³n basada en reproducciÃ³n.",
        strategyTitle: "Estrategia de reproducciÃ³n",
        strategy: {
          recentTitle: "Mensajes recientes",
          recentSubtitle: "Usa solo los mensajes mÃ¡s recientes de la transcripciÃ³n.",
          summaryRecentTitle: "Resumen + recientes (experimental)",
          summaryRecentSubtitle:
            "Incluye un resumen breve y mensajes recientes (mejor esfuerzo).",
        },
        summaryRunner: {
          title: "Generador de resÃºmenes (a demanda)",
          backendTitle: "Motor",
          backendPlaceholder: "claude (ej.)",
          searchBackendsPlaceholder: "Buscar backendsâ¦",
          modelTitle: "Modelo (LLM)",
          modelPlaceholder: "default (ej.)",
          searchModelsPlaceholder: "Buscar modelosâ¦",
          notSet: "No configurado",
          customTitle: "Personalizado",
          customBackendIdSubtitle: "Introduce un id de backend (p. ej. claude).",
          customModelIdSubtitle: "Introduce un id de modelo (p. ej. default).",
          requiresModelNotice: "Elige abajo un modelo de resumen. Sin Ã©l, la reproducciÃ³n vuelve solo a los mensajes recientes.",
          requiresExecutionRunsNotice: "Los resÃºmenes necesitan ejecuciones, que estÃ¡n desactivadas en esta cuenta. La reproducciÃ³n usarÃ¡ solo los mensajes recientes.",
        },
        recentMessagesTitle: "Mensajes recientes a incluir",
        recentMessagesPlaceholder: "16",
        maxSeedCharsTitle: "LÃ­mite del seed (caracteres)",
        maxSeedCharsPlaceholder: "50000",
        maxSeedCharsRange: ({ min, max }: { min: number; max: number }) => `Entre ${min} y ${max} caracteres. Un nÃºmero fuera de este rango se guarda como el lÃ­mite mÃ¡s cercano.`,
      },
      handoff: settingsSessionHandoffTranslationExtensions.es,
      sessionCreation: {
        title: "Modal de nueva sesiÃ³n",
        footer: "Elige cÃ³mo se abre el modal de nueva sesiÃ³n y cÃ³mo lo preparan los atajos de proyecto.",
        modalModeTitle: "Modo del modal de nueva sesiÃ³n",
        modalModeSimpleTitle: "Simple",
        modalModeSimpleSubtitle: "Abre el modal compacto centrado en el compositor.",
        modalModeWizardTitle: "Asistente",
        modalModeWizardSubtitle: "Abre la configuraciÃ³n guiada con selectores separados.",
        wizardModeTitle: "Modo asistente",
        wizardModeEnabledSubtitle: "Abre la configuraciÃ³n guiada con selectores separados.",
        wizardModeDisabledSubtitle: "Usa el modal compacto centrado en el compositor.",
        rememberLastProjectSelectionsTitle: "Recordar las Ãºltimas selecciones de sesiÃ³n del proyecto",
        rememberLastProjectSelectionsEnabledSubtitle:
          "Los atajos de proyecto reutilizan la mÃ¡quina, la carpeta, el motor, el modelo y las opciones de la sesiÃ³n mÃ¡s reciente.",
        rememberLastProjectSelectionsDisabledSubtitle:
          "Los atajos de proyecto solo preseleccionan la mÃ¡quina y la carpeta del proyecto.",
        rememberLastEngineSelectionsTitle: "Recordar el Ãºltimo modelo y opciones de cada motor",
        rememberLastEngineSelectionsEnabledSubtitle:
          "Las nuevas sesiones restauran el Ãºltimo modelo, modo y opciones de motor que seleccionaste en esta cuenta.",
        rememberLastEngineSelectionsDisabledSubtitle:
          "Las nuevas sesiones usan los valores predeterminados salvo que un atajo de proyecto o borrador indique una configuraciÃ³n.",
        wizardSettingsTitle: "Asistente de nueva sesiÃ³n",
        wizardSettingsSubtitle: "Elige si cada selector del asistente aparece como lista o desplegable.",
        wizardDispositionTitle: "DisposiciÃ³n del asistente",
        wizardDispositionSubtitle: "Elige quÃ© selectores del asistente aparecen como listas o desplegables.",
        wizardLayoutTitle: "DiseÃ±o del asistente",
        wizardLayoutFooter: "Controla cÃ³mo se organizan las secciones del asistente en pantallas anchas.",
        wizardColumnsTitle: "DiseÃ±o en dos columnas",
        wizardColumnsEnabledSubtitle: "Coloca selectores relacionados uno al lado del otro en pantallas anchas.",
        wizardColumnsDisabledSubtitle: "Apila todos los selectores del asistente en una columna.",
        defaultWorktreeTitle: "Crear un worktree para las sesiones nuevas",
        defaultWorktreeEnabledSubtitle: "Inicia cada sesiÃ³n de Git nueva en un worktree nuevo.",
        defaultWorktreeDisabledSubtitle: "Inicia las sesiones de Git nuevas en la carpeta seleccionada.",
        wizardPresentationTitle: "DiseÃ±o de selectores del asistente",
        wizardPresentationFooter:
          "Auto mantiene las secciones cortas como listas y cambia las largas a desplegables con bÃºsqueda.",
        wizardPresentationAutoTitle: "Auto",
        wizardPresentationAutoSubtitle:
          "Deja que Happier elija el mejor diseÃ±o segÃºn la cantidad de contenido.",
        wizardPresentationListTitle: "Lista",
        wizardPresentationListSubtitle: "Muestra todas las filas directamente en el asistente.",
        wizardPresentationDropdownTitle: "Desplegable",
        wizardPresentationDropdownSubtitle: "Muestra una fila compacta que abre el selector completo.",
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
        title: "Permisos predeterminados",
        footer:
          "Se aplica al iniciar una nueva sesiÃ³n. Los perfiles pueden anularlo opcionalmente.",
        applyPermissionChangesTitle: "Aplicar cambios de permisos",
        applyPermissionChangesImmediateSubtitle:
          "Aplicar de inmediato a las sesiones en curso (actualiza los metadatos de la sesiÃ³n).",
        applyPermissionChangesNextPromptSubtitle: "Aplicar solo en el prÃ³ximo mensaje.",
      },
          defaultStorage: {
              title: 'Tipo de sesiÃ³n predeterminado',
              footer: 'Elige si las nuevas sesiones comienzan como sesiones de Happier o como sesiones directas respaldadas por el proveedor.',
              globalTitle: 'Predeterminado global',
              persistedSubtitle: 'Guarda las nuevas sesiones en Happier y sincronÃ­zalas entre dispositivos de forma predeterminada.',
              directSubtitle: 'Inicia sesiones directas vinculadas a la mÃ¡quina cuando el proveedor lo admita.',
              globalSubtitle: ({ label }: { label: string }) => `Predeterminado global: ${label}`,
              useGlobalDefault: 'Usar el predeterminado global',
              currently: ({ label }: { label: string }) => `Actualmente: ${label}`,
          },
      toolDetailLevel: {
        titleOnlyTitle: "Solo tÃ­tulo",
        titleOnlySubtitle:
          "Muestra solo el nombre de la herramienta en la lÃ­nea de tiempo (sin subtÃ­tulo, sin cuerpo).",
        compactTitle: "Compacto",
        compactSubtitle: "Muestra el nombre de la herramienta + un subtÃ­tulo corto en la misma lÃ­nea (sin cuerpo).",
        summaryTitle: "Resumen",
        summarySubtitle: "Muestra un resumen compacto y seguro en la lÃ­nea de tiempo.",
        fullTitle: "Completo",
        fullSubtitle: "Muestra todos los detalles en lÃ­nea en la lÃ­nea de tiempo.",
        defaultTitle: "Predeterminado",
        defaultSubtitle: "Usa el valor predeterminado global.",
          styleDefaultTitle: "Predeterminado (recomendado)",
          styleDefaultSubtitle: "Tarjetas: Resumen. Feed de herramientas: Compacto.",
          expandedStyleDefaultTitle: "Predeterminado (recomendado)",
          expandedStyleDefaultSubtitle: "Tarjetas: Completo. Feed de herramientas: Resumen.",
      },
      terminalConnect: {
        title: "ConexiÃ³n del terminal",
        legacySecretExportTitle: "ExportaciÃ³n de secreto heredada (compatibilidad)",
        legacySecretExportEnabledSubtitle:
          "Activado: exporta el secreto heredado de tu cuenta al terminal para que terminales antiguos puedan conectarse. No recomendado.",
        legacySecretExportDisabledSubtitle:
          "Desactivado (recomendado): aprovisiona terminales solo con la clave de contenido (Terminal Connect V2).",
      },
  },
  windowsRemoteSessionLaunchMode: {
    hidden: "Oculto",
    shortHidden: "Oculto",
    hiddenSubtitle: "Inicia la sesiÃ³n en segundo plano sin abrir una ventana de terminal.",
    windowsTerminal: "Windows Terminal",
    shortWindowsTerminal: "WT",
    windowsTerminalSubtitle: "Abre la sesiÃ³n como una pestaÃ±a en la ventana compartida de Windows Terminal.",
    console: "Consola",
    shortConsole: "Consola",
    consoleSubtitle: "Abre la sesiÃ³n en una ventana estÃ¡ndar de consola de Windows.",
  },
  settingsVoice: {
    // Voice settings screen
    modeTitle: "Voz",
    modeDescription:
      "Configura las funciones de voz. Puedes desactivar la voz por completo, usar Happier Voice (requiere suscripciÃ³n) o usar tu propia cuenta de ElevenLabs.",
    mode: {
      off: "Desactivado",
      offSubtitle: "Desactivar todas las funciones de voz",
      happier: "Happier Voice",
      happierSubtitle: "Usar Happier Voice (requiere suscripciÃ³n)",
      local: "Voz local OSS",
      localSubtitle: "Usar endpoints STT/TTS locales compatibles con OpenAI",
      byo: "Usar mi ElevenLabs",
      byoSubtitle: "Usar tu propia clave API y agente de ElevenLabs",
    },
    ui: {
      title: "Superficie de voz",
      footer: "Feed opcional en pantalla de eventos de voz (no se escribe en la sesion).",
      activityFeedEnabled: "Habilitar feed de actividad de voz",
      activityFeedEnabledSubtitle: "Mostrar eventos recientes de voz en pantalla",
      activityFeedAutoExpandOnStart: "Expandir automaticamente al iniciar",
      activityFeedAutoExpandOnStartSubtitle: "Expandir el feed automaticamente cuando inicia la voz",
      scopeTitle: "Ambito predeterminado de voz",
      scopeSubtitle: "Elige si la voz es global (cuenta) o por sesion por defecto.",
      scopeGlobal: "Global (cuenta)",
      scopeGlobalSubtitle: "La voz sigue visible mientras navegas",
      scopeSession: "Sesion",
      scopeSessionSubtitle: "La voz se controla desde la sesion donde se inicio",
      surfaceLocationTitle: "UbicaciÃ³n",
      surfaceLocationSubtitle: "Elige dÃ³nde aparece la superficie de voz.",
      surfaceLocation: {
        autoTitle: "AutomÃ¡tico",
        autoSubtitle: "Ãmbito global en la barra lateral; Ã¡mbito de sesiÃ³n en la sesiÃ³n.",
        sidebarTitle: "Barra lateral",
        sidebarSubtitle: "Mostrar en la barra lateral.",
        sessionTitle: "SesiÃ³n",
        sessionSubtitle: "Mostrar encima del input en la sesiÃ³n.",
      },
      updates: {
        title: "Actualizaciones de sesiÃ³n",
        footer: "Controla quÃ© recibe el asistente de voz como contexto.",
        activeSessionTitle: "SesiÃ³n objetivo activa",
        activeSessionSubtitle: "QuÃ© enviar automÃ¡ticamente para la sesiÃ³n objetivo.",
        otherSessionsTitle: "Otras sesiones",
        otherSessionsSubtitle: "QuÃ© enviar automÃ¡ticamente para sesiones no objetivo.",
        level: {
          noneTitle: "Ninguna",
          noneSubtitle: "No enviar actualizaciones automÃ¡ticas.",
          activityTitle: "Solo actividad",
          activitySubtitle: "Solo contadores y marcas de tiempo.",
          summariesTitle: "ResÃºmenes",
          summariesSubtitle: "ResÃºmenes cortos (sin texto de mensajes).",
          snippetsTitle: "Fragmentos",
          snippetsSubtitle: "Fragmentos cortos de mensajes (riesgo de privacidad).",
        },
        snippetsMaxMessagesTitle: "MÃ¡x. mensajes en fragmentos",
        snippetsMaxMessagesSubtitle: "Limita cuÃ¡ntos mensajes se incluyen por actualizaciÃ³n.",
        includeUserMessagesInSnippetsTitle: "Incluir tus mensajes",
        includeUserMessagesInSnippetsSubtitle: "Si estÃ¡ activado, los fragmentos pueden incluir tus mensajes.",
        otherSessionsSnippetsModeTitle: "Fragmentos de otras sesiones",
        otherSessionsSnippetsModeSubtitle: "Controla cuÃ¡ndo se permiten fragmentos de otras sesiones.",
        otherSessionsSnippetsMode: {
          neverTitle: "Nunca",
          neverSubtitle: "Deshabilitar fragmentos para otras sesiones.",
          onDemandTitle: "Bajo demanda",
          onDemandSubtitle: "Permitir solo cuando el usuario lo pida.",
          autoTitle: "AutomÃ¡tico",
          autoSubtitle: "Permitir fragmentos automÃ¡ticos (ruidoso).",
        },
      },
    },
    byo: {
      title: "Usar mi ElevenLabs",
	      agentReuseDialog: {
	        title: "El agente de Happier ya existe",
	        messageWithId: ({ name, id }: { name: string; id: string }) =>
	          `Encontramos un agente de ElevenLabs existente (â${name}â, id: ${id}).\n\nÂ¿Quieres actualizarlo o crear uno nuevo?`,
	        messageNoId: ({ name }: { name: string }) =>
	          `Encontramos un agente de ElevenLabs existente (â${name}â).\n\nÂ¿Quieres actualizarlo o crear uno nuevo?`,
	        actions: {
	          createNew: "Crear nuevo",
	          updateExisting: "Actualizar existente",
	        },
	      },
      configured:
        "Configurado. El uso de voz se facturarÃ¡ a tu cuenta de ElevenLabs.",
      notConfigured:
        "Introduce tu clave API de ElevenLabs y el ID del Agente para usar voz sin una suscripciÃ³n.",
      createAccount: "Crear cuenta de ElevenLabs",
      createAccountSubtitle:
        "RegÃ­strate (o inicia sesiÃ³n) antes de crear una clave API",
      openApiKeys: "Abrir claves API de ElevenLabs",
      openApiKeysSubtitle: "ElevenLabs â Developers â API Keys â Create API key",
      apiKeyHelp: "CÃ³mo crear una clave API",
      apiKeyHelpSubtitle:
        "Ayuda paso a paso para crear y copiar tu clave API de ElevenLabs",
      apiKeyHelpDialogTitle: "Crear una clave API de ElevenLabs",
      apiKeyHelpDialogBody:
        "Open ElevenLabs â Developers â API Keys â Create API key â Copy the key.",
      autoprovCreate: "Crear agente Happier",
      autoprovCreateSubtitle:
        "Crea y configura un agente Happier en tu cuenta de ElevenLabs usando tu clave API",
      autoprovUpdate: "Actualizar agente",
      autoprovUpdateSubtitle:
        "Actualiza tu agente al Ãºltimo template de Happier",
      autoprovCreated: ({ agentId }: { agentId: string }) =>
        `Agente creado: ${agentId}`,
      autoprovUpdated: "Agente actualizado",
      autoprovFailed:
        "No se pudo crear/actualizar el agente. IntÃ©ntalo de nuevo.",
      agentId: "ID del agente",
      agentIdSet: "Establecido",
      agentIdNotSet: "No establecido",
      agentIdTitle: "ID del Agente de ElevenLabs",
      agentIdDescription:
        "Introduce el ID del Agente desde tu panel de ElevenLabs.",
      agentIdPlaceholder: "agent_...",
      apiKey: "Clave API",
      apiKeySet: "Establecida",
      apiKeyNotSet: "No establecida",
      apiKeyTitle: "Clave API de ElevenLabs",
      apiKeyDescription:
        "Introduce tu clave API de ElevenLabs. Se almacena cifrada en el dispositivo.",
      apiKeyPlaceholder: "xi-api-key",
      voiceSearchPlaceholder: "Buscar voces",
      speakerBoostTitle: "Refuerzo del hablante",
      speakerBoostSubtitle: "Mejora la claridad y la presencia (opcional).",
      speakerBoostAuto: "AutomÃ¡tico",
      speakerBoostAutoSubtitle: "Usar el valor predeterminado de ElevenLabs.",
      speakerBoostOn: "Activado",
      speakerBoostOnSubtitle: "Forzar el refuerzo activado.",
      speakerBoostOff: "Desactivado",
      speakerBoostOffSubtitle: "Forzar el refuerzo desactivado.",
      voiceGroupTitle: "Voz",
      voiceGroupFooter:
        "Elige cÃ³mo habla tu agente de ElevenLabs. Los cambios se aplican cuando actualizas el agente.",
      provisioningGroupTitle: "Aprovisionamiento del agente",
      provisioningGroupFooter:
        "Si cambias voz/ajustes, toca Actualizar agente para aplicarlo en ElevenLabs.",
      realtime: {
        call: {
          title: "Llamada",
          welcome: {
            title: "Mensaje de bienvenida",
            subtitle: "Saludo opcional al inicio de la llamada.",
            detail: {
              off: "Desactivado",
              immediate: "Inmediato",
              onFirstTurn: "En el primer turno",
            },
            options: {
              offSubtitle: "Sin saludo.",
              immediateSubtitle:
                "Saluda en cuanto se conecte la llamada.",
              onFirstTurnSubtitle:
                "Saluda al inicio de la primera respuesta.",
            },
          },
        },
        voicePicker: {
          title: "Voz",
          subtitle: "Elige la voz de ElevenLabs que se usa en las respuestas.",
          missingApiKeyTitle: "AÃ±ade una clave API para cargar voces",
          loadingTitle: "Cargando vocesâ¦",
          errorTitle: "No se pudieron cargar las voces",
          errorSubtitle: "Comprueba tu clave API e intÃ©ntalo de nuevo.",
        },
        modelPicker: {
          title: "Modelo",
          subtitle:
            "Opcional: sobrescribe el id del modelo TTS de ElevenLabs.",
          detailAuto: "AutomÃ¡tico",
          options: {
            autoTitle: "AutomÃ¡tico",
            autoSubtitle: "Usa el modelo predeterminado de ElevenLabs.",
            multilingualV2Subtitle: "Predeterminado comÃºn (multilingÃ¼e).",
            turboV2Subtitle:
              "Menor latencia (si estÃ¡ disponible en tu plan).",
            turboV25Subtitle: "Turbo 2.5 (si estÃ¡ disponible).",
            customTitle: "Personalizadoâ¦",
            customSubtitle: "Introduce un id de modelo.",
          },
          prompt: {
            title: "Id de modelo",
            body: "Introduce un id de modelo de ElevenLabs o dÃ©jalo en blanco para usar el predeterminado.",
          },
        },
        voiceSettings: {
          default: "Predeterminado",
          stability: {
            title: "Estabilidad",
            subtitle: "0â1. DÃ©jalo en blanco para el predeterminado.",
            promptTitle: "Estabilidad (0â1)",
            promptBody:
              "Introduce un nÃºmero entre 0 y 1. DÃ©jalo en blanco para usar el predeterminado.",
            invalid: "Introduce un nÃºmero entre 0 y 1.",
          },
          similarityBoost: {
            title: "Aumento de similitud",
            subtitle: "0â1. DÃ©jalo en blanco para el predeterminado.",
            promptTitle: "Aumento de similitud (0â1)",
            promptBody:
              "Introduce un nÃºmero entre 0 y 1. DÃ©jalo en blanco para usar el predeterminado.",
            invalid: "Introduce un nÃºmero entre 0 y 1.",
          },
          style: {
            title: "Estilo",
            subtitle: "0â1. DÃ©jalo en blanco para el predeterminado.",
            promptTitle: "Estilo (0â1)",
            promptBody:
              "Introduce un nÃºmero entre 0 y 1. DÃ©jalo en blanco para usar el predeterminado.",
            invalid: "Introduce un nÃºmero entre 0 y 1.",
          },
          speed: {
            title: "Velocidad",
            subtitle: "0.5â2. DÃ©jalo en blanco para el predeterminado.",
            promptTitle: "Velocidad (0.5â2)",
            promptBody:
              "Introduce un nÃºmero entre 0.5 y 2. DÃ©jalo en blanco para usar el predeterminado.",
            invalid: "Introduce un nÃºmero entre 0.5 y 2.",
          },
        },
        getStartedTitle: "Primeros pasos",
      },
      apiKeySaveFailed: "No se pudo guardar la clave API. IntÃ©ntalo de nuevo.",
      disconnect: "Desconectar",
      disconnectSubtitle:
        "Eliminar las credenciales de ElevenLabs guardadas en este dispositivo",
      disconnectTitle: "Desconectar ElevenLabs",
      disconnectDescription:
        "Esto eliminarÃ¡ tu clave API de ElevenLabs y el ID del Agente guardados en este dispositivo.",
      disconnectConfirm: "Desconectar",
    },
    local: {
      title: "Voz local OSS",
      footer:
        "Configura endpoints compatibles con OpenAI para STT (speech-to-text) y TTS (text-to-speech).",
      localhostWarning:
        'Nota: "localhost" y "127.0.0.1" normalmente no funcionan en mÃ³viles. Usa la IP LAN de tu ordenador o un tÃºnel.',
      notSet: "No establecido",
      apiKeySet: "Establecida",
      apiKeyNotSet: "No establecida",
      baseUrlPlaceholder: "http://192.168.1.10:8000/v1",
      apiKeyPlaceholder: "Opcional",
      apiKeySaveFailed: "No se pudo guardar la clave API. IntÃ©ntalo de nuevo.",
      googleCloudTts: {
        provider: {
          title: "Google Cloud: Text-to-Speech",
          subtitle:
            "Usa tu propia clave API de Google Cloud para sintetizar audio.",
          detail: "Google Cloud (GCP)",
        },
        common: {
          default: "Predeterminado",
        },
        apiKey: {
          title: "Clave API de Google Cloud",
          promptTitle: "Clave API de Google Cloud",
          promptBody:
            "Crea una clave API con Text-to-Speech API habilitada. Opcional: restringe la clave a esta app (iOS bundle id / Android package+SHA1).",
        },
        androidCertSha1: {
          title: "SHA-1 del certificado Android (opcional)",
          subtitle:
            "Solo es necesario si restringes la clave API a tu app de Android.",
          promptTitle: "SHA-1 del certificado Android",
          promptBody:
            "Ejemplo: AA:BB:CC:... (de tu certificado de firma).",
        },
        language: {
          title: "Idioma",
          subtitle: "Filtro opcional para la lista de voces.",
          searchPlaceholder: "Buscar idiomas",
          allTitle: "Todos",
          allSubtitle: "Mostrar voces de todos los idiomas.",
        },
        speakingRate: {
          title: "Velocidad de habla",
          subtitle: "0.25â4.0 (en blanco = valor predeterminado de la voz).",
          promptTitle: "Velocidad de habla",
          promptBody:
            "Establece la velocidad de habla (0.25â4.0). DÃ©jalo vacÃ­o para usar el predeterminado.",
        },
        pitch: {
          title: "Tono",
          subtitle: "-20â20 (en blanco = valor predeterminado de la voz).",
          promptTitle: "Tono",
          promptBody:
            "Establece el tono (-20â20). DÃ©jalo vacÃ­o para usar el predeterminado.",
        },
        voice: {
          title: "Voz",
          subtitle: "Selecciona una voz de Google Cloud.",
          searchPlaceholder: "Buscar voces",
          selectPrompt: "Seleccionarâ¦",
          setApiKeyPrompt: "Establecer clave API",
          loadingTitle: "Cargando vocesâ¦",
        },
        format: {
          title: "Formato",
          subtitle: "MP3 ocupa menos; WAV no estÃ¡ comprimido.",
          mp3Subtitle: "Menor tamaÃ±o, compatible ampliamente.",
          wavSubtitle: "Mayor tamaÃ±o, sin compresiÃ³n.",
        },
        alerts: {
          missingApiKey: "Falta la clave API de Google Cloud.",
          missingVoice: "Selecciona primero una voz de Google Cloud.",
        },
      },
      googleGeminiStt: {
        provider: {
          title: "Gemini de Google (audio)",
          subtitle: "Transcribe audio usando modelos multimodales de Gemini.",
          detail: "Gemini de Google",
        },
        apiKey: {
          title: "Clave API de Gemini",
          promptTitle: "Clave API de Gemini",
          promptBody: "Crea una clave API en Google AI Studio (Gemini API).",
        },
        model: {
          title: "Modelo de Gemini",
          subtitle: "Elige quÃ© modelo de Gemini usar para la transcripciÃ³n.",
          searchPlaceholder: "Buscar modelos",
          customTitle: "ID de modelo personalizadoâ¦",
          customSubtitle: "Introduce un nombre de modelo manualmente.",
          loadingModelsTitle: "Cargando modelosâ¦",
          promptTitle: "Modelo de Gemini",
          promptBody: "Ejemplo: gemini-2.5-flash",
        },
        language: {
          title: "Idioma",
          subtitle:
            "Sugerencia opcional para mejorar la precisiÃ³n de la transcripciÃ³n.",
          searchPlaceholder: "Buscar idiomas",
          autoTitle: "AutomÃ¡tico",
          autoSubtitle: "No proporcionar una sugerencia de idioma.",
        },
      },
      kokoro: {
        common: {
          default: "Predeterminado",
          none: "N/D",
        },
        runtime: {
          title: "Entorno de Kokoro",
          unsupportedSubtitle: "Kokoro no es compatible con este dispositivo/entorno.",
          unavailableDetail: "No disponible",
        },
        manifest: {
          title: "Manifiesto del paquete de modelo",
          subtitle:
            "Por defecto usa paquetes de modelos de Happier (se puede sobrescribir con EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS).",
          detailResolved: "Resuelto",
          detailMissing: "Falta",
        },
        assetPack: {
          title: "Paquete de modelo Kokoro",
          subtitleNative: "Selecciona el paquete de recursos para Kokoro.",
          subtitleWeb: "Selecciona la configuraciÃ³n de runtime para Kokoro.",
        },
        model: {
          title: "Modelo Kokoro",
          subtitleNative:
            "Descarga los archivos necesarios para habilitar sÃ­ntesis en el dispositivo.",
          subtitleWeb: "Descarga bajo demanda. Usa WebAssembly (beta).",
        },
        modelStatus: {
          downloading: "Descargandoâ¦",
          downloadingPrefix: "Descargando",
          ready: "Listo",
          error: "Fallo",
          notDownloaded: "No descargado",
        },
        removeAssets: {
          title: "Eliminar recursos de Kokoro",
          subtitle:
            "Libera almacenamiento eliminando los archivos descargados de Kokoro.",
          detailRemove: "Eliminar",
          confirmTitle: "Â¿Eliminar los recursos de Kokoro?",
          confirmBody:
            "Esto eliminarÃ¡ los archivos de Kokoro descargados de este dispositivo.",
          confirmButton: "Eliminar",
        },
        updates: {
          title: "Buscar actualizaciones del modelo",
          subtitle: "Comprueba manualmente si hay un paquete de modelo mÃ¡s nuevo.",
          check: "Buscar",
          upToDate: "Actualizado",
          updateAvailable: "ActualizaciÃ³n disponible",
        },
        alerts: {
          runtimeUnsupported: {
            body: "Kokoro no es compatible con este dispositivo/entorno.",
          },
          missingManifest: {
            title: "Falta la URL del manifiesto",
            body: "No se pudo resolver la URL del manifiesto del paquete de modelo. Revisa EXPO_PUBLIC_HAPPIER_MODEL_PACK_MANIFESTS (o variables de entorno antiguas de Kokoro).",
          },
          notInstalledTitle: "No instalado",
          notInstalledBody:
            "Descarga primero el paquete de modelos para habilitar la comprobaciÃ³n de actualizaciones.",
          upToDateTitle: "Actualizado",
          upToDateBody: "No hay actualizaciones disponibles para este paquete de modelos.",
          updateAvailableTitle: "ActualizaciÃ³n disponible",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `Â¿Descargar ahora la versiÃ³n mÃ¡s reciente de este paquete de modelos?${remoteBuild ? `\n\nBuild remoto: ${remoteBuild}` : ""}`,
          updatedTitle: "Actualizado",
          updatedBody: "Paquete de modelos actualizado correctamente.",
          updateFailedTitle: "La actualizaciÃ³n fallÃ³",
          updateFailedBody: ({ message }: { message: string }) =>
            `No se pudo actualizar este paquete de modelos.\n\n${message}`,
        },
        voice: {
          title: "Voz",
          subtitleNative: "Selecciona la voz de Kokoro.",
          searchPlaceholder: "Buscar voces",
          titleWeb: "Voz de Kokoro",
          subtitleWeb: "Elige la voz del dispositivo usada para las respuestas.",
          loadingVoicesTitle: "Cargando vocesâ¦",
        },
        speed: {
          title: "Velocidad",
          subtitle: "Ajusta la velocidad de voz (0,5â2,0).",
        },
        web: {
          warmingUp: "Preparandoâ¦",
          clearCache: {
            confirmTitle: "Â¿Borrar la cachÃ© de Kokoro?",
            confirmBody:
              "Esto elimina los archivos descargados del modelo y de las voces de Kokoro de este dispositivo.",
            confirmButton: "Borrar",
          },
          cacheDetail: {
            modelFiles: "Archivos del modelo",
            voices: "Voces",
          },
          cache: {
            title: "CachÃ© de Kokoro",
            subtitle: "Gestiona los archivos descargados de Kokoro en este dispositivo.",
          },
        },
      },
      modelPackDownload: {
        progress: ({ loaded, total }: { loaded: string; total: string }) => `${loaded} de ${total}`,
        progressWithFiles: ({ loaded, total, filesDone, filesTotal }: { loaded: string; total: string; filesDone: number; filesTotal: number }) =>
          `${loaded} de ${total} Â· ${filesDone} de ${filesTotal} ${filesTotal === 1 ? 'archivo' : 'archivos'}`,
        progressAccessibilityLabel: "Progreso de la descarga",
        verifyingDetail: "Verificando",
        verifyingProgress: ({ verified, total, filesDone, filesTotal }: { verified: string; total: string; filesDone: number; filesTotal: number }) =>
          `Verificado ${verified} de ${total} Â· ${filesDone} de ${filesTotal} ${filesTotal === 1 ? 'archivo' : 'archivos'}`,
        verifyingAccessibilityLabel: "Progreso de la verificaciÃ³n",
        failedDetail: "FallÃ³",
        failedSubtitle: "No se pudo preparar el modelo. Toca para volver a intentarlo.",
        failedResumableSubtitle: ({ size }: { size: string }) => `La descarga no terminÃ³. Se conservan ${size}; toca para reanudarla.`,
        incompleteDetail: "Incompleta",
        incompleteSubtitle: ({ size }: { size: string }) => `${size} descargados hasta ahora. Toca para continuar.`,
        discardSubtitle: "Elimina la descarga sin terminar para liberar espacio.",
        discardConfirmTitle: "Â¿Descartar la descarga sin terminar?",
        discardConfirmBody: ({ size }: { size: string }) => `Se eliminarÃ¡n los ${size} descargados hasta ahora. PodrÃ¡s volver a descargar el modelo mÃ¡s adelante.`,
        insufficientStorage: ({ required, available }: { required: string; available: string }) =>
            `No hay suficiente espacio libre. Esta descarga necesita ${required}, pero solo hay ${available} libres.`,
      },
      localNeuralStt: {
        modelPack: {
          title: "Paquete de modelos",
          subtitle: "ID del paquete de modelos STT en streaming.",
        },
        modelFiles: {
          title: "Archivos del modelo",
          subtitle:
            "Descarga los archivos necesarios para habilitar STT en streaming en el dispositivo.",
        },
        removeModelFiles: {
          title: "Eliminar archivos del modelo",
          subtitle:
            "Libera almacenamiento eliminando los archivos del modelo descargados.",
          confirmTitle: "Â¿Eliminar archivos del modelo?",
          confirmBody:
            "Esto eliminarÃ¡ el paquete de modelo STT descargado de este dispositivo.",
        },
        status: {
          installed: "Instalado",
          installedWithBuild: ({ build }: { build: string }) =>
            `Instalado â¢ ${build}`,
          notInstalled: "No instalado",
        },
        alerts: {
          downloadFailedTitle: "La descarga fallÃ³",
          downloadFailedBody: ({ message }: { message: string }) =>
            `No se pudo descargar este paquete de modelos.\n\n${message}`,
          notInstalledTitle: "No instalado",
          notInstalledBody:
            "Descarga primero el paquete de modelos para habilitar la comprobaciÃ³n de actualizaciones.",
          upToDateBody:
            "No hay actualizaciones disponibles para este paquete de modelos.",
          updateAvailableBody: ({ remoteBuild }: { remoteBuild: string | null }) =>
            `Â¿Descargar ahora la Ãºltima versiÃ³n de este paquete de modelos?${remoteBuild ? `\n\nCompilaciÃ³n remota: ${remoteBuild}` : ""}`,
          updatedTitle: "Actualizado",
          updatedBody: "El paquete de modelos se actualizÃ³ correctamente.",
          updateFailedTitle: "La actualizaciÃ³n fallÃ³",
          updateFailedBody: ({ message }: { message: string }) =>
            `No se pudo actualizar este paquete de modelos.\n\n${message}`,
        },
      },
      conversationMode: "Modo de conversaciÃ³n",
      conversationModeSubtitle:
        "Directo a la sesiÃ³n, o mediador con commit explÃ­cito",
      conversation: {
        mode: {
          voiceAgentSubtitle:
            "Usa el agente de voz (commit explÃ­cito, control de herramientas).",
          directTitle: "SesiÃ³n directa",
          directSubtitle: "Habla directamente en la sesiÃ³n activa.",
        },
        handsFree: {
          title: "Manos libres",
          enableTitle: "Activar manos libres",
          silenceTitle: "Tiempo de silencio (ms)",
          minSpeechTitle: "Habla mÃ­nima (ms)",
          pushToTalkTitle: "Pulsar para hablar",
          pushToTalkSubtitle: "Este proveedor transcribe una grabaciÃ³n terminada; toca el micrÃ³fono otra vez para enviar. Para manos libres, elige el reconocimiento de voz del dispositivo o el neuronal local.",
        },
        customBackendIdSubtitle: "Introduce un id de backend personalizado.",
        searchBackendsPlaceholder: "Buscar backends",
        searchModelsPlaceholder: "Buscar modelos",
        machineAutoSubtitle:
          "Selecciona automÃ¡ticamente una mÃ¡quina segÃºn tu uso reciente.",
        rootSessionPolicy: {
          title: "PolÃ­tica de sesiÃ³n raÃ­z",
          fallbackSubtitle: "Elige una polÃ­tica.",
          singleTitle: "Ãnica",
          singleSubtitle: "Crear una nueva sesiÃ³n raÃ­z cada vez.",
          keepWarmTitle: "Mantener caliente",
          keepWarmSubtitle:
            "Reutilizar una sesiÃ³n raÃ­z caliente cuando sea posible.",
          maxWarmRootsTitle: "MÃ¡x. raÃ­ces calientes",
          maxWarmRootsSubtitle:
            "Limita cuÃ¡ntas sesiones raÃ­z calientes se conservan.",
        },
        persistence: {
          title: "Persistencia de la transcripciÃ³n",
          ephemeralTitle: "EfÃ­mera",
          ephemeralSubtitle:
            "No guardar el estado del agente de voz entre sesiones.",
          persistentTitle: "Persistente",
          persistentSubtitle:
            "Guardar el estado del agente de voz entre sesiones (reanudable).",
        },
        resetVoiceAgent: {
          title: "Restablecer estado del agente de voz",
          subtitle: "Borra el estado persistente del agente de voz.",
          confirmBody:
            "Esto borrarÃ¡ el estado guardado del agente de voz. No se puede deshacer.",
        },
        agentSettings: {
          title: "Agente de voz",
        },
        backend: {
          daemonSubtitle:
            "Usa tu backend de Happier y admite reanudaciÃ³n del proveedor.",
          openAiSubtitle: "Conecta a endpoints HTTP compatibles con OpenAI.",
        },
        agentMachine: {
          title: "MÃ¡quina del agente",
          fallbackSubtitle: "Elige dÃ³nde ejecutar el agente de voz.",
          stayInVoiceHomeTitle: "Mantener en voice home",
          stayInVoiceHomeEnabledSubtitle:
            "Mantener el agente en la mÃ¡quina de voice home.",
          stayInVoiceHomeDisabledSubtitle:
            "Permitir que el agente siga la mÃ¡quina de la sesiÃ³n.",
          allowTeleportTitle: "Permitir teletransporte",
          teleportEnabledSubtitle:
            "Permite mover el agente a otra mÃ¡quina cuando sea necesario.",
          teleportDisabledSubtitle: "Teletransporte desactivado.",
        },
        machineRecovery: {
          switchTitle: "MÃ¡quina de voz no disponible",
          switchBody: ({ currentMachine, nextMachine }: { currentMachine: string; nextMachine: string }) =>
            `La mÃ¡quina de voz actual (${currentMachine}) no estÃ¡ disponible.\n\nÂ¿Cambiar la voz a ${nextMachine}?`,
          switchAction: "Cambiar mÃ¡quina",
          replayTitle: "Â¿Traer la conversaciÃ³n?",
          replayBody: ({ nextMachine }: { nextMachine: string }) =>
            `Puedes empezar de cero en ${nextMachine} o cambiar y reproducir el contexto de voz reciente desde la mÃ¡quina anterior.`,
          replayAction: "Cambiar y reproducir el contexto de voz reciente",
          startFreshAction: "Empezar de cero",
        },
        agentSource: {
          followSessionTitle: "Seguir sesiÃ³n",
          followSessionSubtitle:
            "Usar el backend y la configuraciÃ³n de la sesiÃ³n.",
          fixedAgentTitle: "Agente fijo",
          fixedAgentSubtitle:
            "Usar siempre un backend de agente especÃ­fico.",
        },
        permissionPolicy: {
          readOnlySubtitle:
            "Puede ver el contexto, pero no puede ejecutar herramientas.",
          noToolsSubtitle:
            "Debe evitar solicitudes de herramientas y nunca ejecutarlas.",
        },
        chatModelSource: {
          sessionSubtitle:
            "Usar la configuraciÃ³n del modelo de la sesiÃ³n para el chat del agente.",
          customSubtitle:
            "Sobrescribir el id del modelo de chat del agente de voz.",
        },
        chatModelId: {
          title: "Id del modelo de chat del agente de voz",
          subtitle:
            "Se usa cuando el origen del modelo de chat estÃ¡ en Modelo personalizado.",
        },
        commitModelSource: {
          chatSubtitle: "Usar el modelo de chat del agente para los commits.",
          sessionSubtitle:
            "Usar la configuraciÃ³n del modelo de la sesiÃ³n para los commits.",
          customSubtitle:
            "Sobrescribir el id del modelo de commit del agente de voz.",
        },
        commitModelId: {
          title: "Id del modelo de commit del agente de voz",
          subtitle:
            "Se usa cuando el origen del modelo de commit estÃ¡ en Modelo personalizado.",
        },
        commitIsolation: {
          title: "Aislamiento de commits",
          subtitle:
            "Usa una sesiÃ³n del proveedor separada para generar commits (avanzado).",
        },
        resumability: {
          modeTitle: "ReanudaciÃ³n",
          replayTitle: "Reproducir",
          replaySubtitle: "Reanuda reproduciendo mensajes recientes.",
          providerResumeTitle: "ReanudaciÃ³n del proveedor",
          providerResumeSubtitle:
            "Reanuda usando el estado de la sesiÃ³n del proveedor (si se admite).",
          disabledVoiceAgent: "Requiere Happier Voice Agent.",
          disabledDaemonBackend: "Requiere backend Daemon.",
          disabledAgentNoProviderResume:
            "El agente seleccionado no admite reanudaciÃ³n del proveedor.",
        },
        providerResumeFallback: {
          title: "Alternativa: reproducir",
          subtitle:
            "Si falla la reanudaciÃ³n del proveedor, usar reproducir.",
        },
        replayRecentMessagesPromptBody:
          "CuÃ¡ntos mensajes recientes incluir (1â100).",
        prewarm: {
          title: "Precalentar al conectar",
          subtitle: "Inicia el agente de voz inmediatamente al conectar.",
        },
        welcome: {
          title: "Mensaje de bienvenida",
          offTitle: "Desactivado",
          offSubtitle: "No enviar mensaje de bienvenida.",
          immediateTitle: "Inmediato",
          immediateSubtitle:
            "Enviar un mensaje de bienvenida en cuanto el agente se inicie.",
          onFirstTurnTitle: "En el primer turno",
          onFirstTurnSubtitle:
            "Enviar bienvenida cuando hables por primera vez.",
        },
        verbosity: {
          shortSubtitle: "MantÃ©n las respuestas del agente breves.",
          balancedSubtitle:
            "Permite un poco mÃ¡s de detalle cuando sea necesario.",
        },
        streaming: {
          title: "TransmisiÃ³n",
          enableTitle: "Activar streaming",
          enableSubtitle:
            "Transmite el texto parcial del agente a medida que se genera (se usa para voz en streaming).",
          enableTtsTitle: "Activar streaming de TTS",
          enableTtsSubtitle:
            "Habla la respuesta mientras se transmite (requiere streaming).",
          ttsChunkCharsTitle: "Caracteres por bloque de TTS",
          ttsChunkCharsPromptBody:
            "CuÃ¡ntos caracteres almacenar antes de pedir el siguiente bloque de TTS (32â2000).",
        },
        network: {
          title: "Red",
          timeoutTitle: "Tiempo de espera de red (ms)",
          timeoutPromptBody:
            "Tiempo de espera para solicitudes a tus endpoints (1000â60000).",
        },
      },
      mediatorBackend: "Backend del mediador",
      mediatorBackendSubtitle:
        "Daemon (usa tu backend de Happier) u OpenAI-compatible HTTP",
      mediatorBackendDaemon: "Demonio",
      mediatorBackendOpenAi: "HTTP compatible con OpenAI",
      mediatorAgentSource: "Fuente del agente del mediador",
      mediatorAgentSourceSubtitle:
        "Usar el backend de la sesiÃ³n o forzar un agente especÃ­fico",
      mediatorAgentSourceSession: "Backend de la sesiÃ³n",
      mediatorAgentSourceAgent: "Agente especÃ­fico",
      mediatorAgentId: "Agente del mediador",
      mediatorAgentIdSubtitle:
        "QuÃ© agente backend usar para el mediador (cuando no se usa la sesiÃ³n)",
      mediatorPermissionPolicy: "Permisos del mediador",
      mediatorPermissionPolicySubtitle:
        "Restringe el uso de herramientas durante la mediaciÃ³n",
      mediatorPermissionReadOnly: "Solo lectura",
      mediatorPermissionNoTools: "Sin herramientas",
      mediatorVerbosity: "Verbosidad del mediador",
      mediatorVerbositySubtitle: "QuÃ© tan detallado debe ser el mediador",
      mediatorVerbosityShort: "Corto",
      mediatorVerbosityBalanced: "Equilibrado",
      mediatorIdleTtl: "TTL de inactividad del mediador",
      mediatorIdleTtlSubtitle:
        "Detener automÃ¡ticamente tras inactividad (60â3600s)",
      mediatorIdleTtlTitle: "TTL de inactividad del mediador (segundos)",
      mediatorIdleTtlDescription: "Introduce un nÃºmero entre 60 y 3600.",
      mediatorIdleTtlInvalid: "Introduce un nÃºmero entre 60 y 3600.",
      mediatorChatModelSource: "Origen del modelo (chat)",
      mediatorChatModelSourceSubtitle:
        "Usar el modelo de la sesiÃ³n o un modelo rÃ¡pido personalizado",
      mediatorChatModelSourceSession: "Modelo de la sesiÃ³n",
      mediatorChatModelSourceCustom: "Modelo personalizado",
      mediatorCommitModelSource: "Origen del modelo (commit)",
      mediatorCommitModelSourceSubtitle:
        "Usar el modelo de chat, el de la sesiÃ³n o un modelo personalizado",
      mediatorCommitModelSourceChat: "Modelo de chat",
      mediatorCommitModelSourceSession: "Modelo de la sesiÃ³n",
      mediatorCommitModelSourceCustom: "Modelo personalizado",
      chatBaseUrl: "Base URL Chat",
      chatBaseUrlTitle: "Base URL Chat",
      chatBaseUrlDescription:
        "Base URL para el endpoint de chat completion compatible con OpenAI (normalmente termina en /v1).",
      chatApiKey: "Clave API Chat",
      chatApiKeyTitle: "Clave API Chat",
      chatApiKeyDescription:
        "Clave API opcional para tu servidor de chat (almacenada cifrada). DÃ©jalo en blanco para borrar.",
      chatModel: "Modelo de chat",
      chatModelSubtitle: "Modelo rÃ¡pido usado para la conversaciÃ³n de voz",
      chatModelTitle: "Modelo de chat",
      chatModelDescription:
        "Nombre del modelo a enviar a tu servidor de chat (campo compatible con OpenAI).",
      modelCustomTitle: "Personalizadoâ¦",
      modelCustomSubtitle: "Introduce un ID de modelo",
      commitModel: "Modelo de commit",
      commitModelSubtitle:
        "Modelo usado para generar el mensaje final de instrucciones",
      commitModelTitle: "Modelo de commit",
      commitModelDescription:
        "Nombre del modelo a usar al generar el mensaje final.",
      chatTemperature: "Temperatura del chat",
      chatTemperatureSubtitle: "Controla la aleatoriedad (0â2)",
      chatTemperatureTitle: "Temperatura del chat",
      chatTemperatureDescription: "Introduce un nÃºmero entre 0 y 2.",
      chatTemperatureInvalid: "Introduce un nÃºmero entre 0 y 2.",
      chatMaxTokens: "MÃ¡x. tokens (chat)",
      chatMaxTokensSubtitle: "Limita la longitud (en blanco = por defecto)",
      chatMaxTokensTitle: "MÃ¡x. tokens (chat)",
      chatMaxTokensDescription:
        "Introduce un entero positivo o deja en blanco para el valor por defecto.",
      chatMaxTokensPlaceholder: "En blanco = por defecto",
      chatMaxTokensUnlimited: "Por defecto",
      chatMaxTokensInvalid: "Introduce un nÃºmero positivo o deja en blanco.",
      sttBaseUrl: "Base URL STT",
      sttBaseUrlTitle: "Base URL STT",
      sttBaseUrlDescription:
        "Base URL para el endpoint de transcripciÃ³n compatible con OpenAI (normalmente termina en /v1).",
      sttApiKey: "Clave API STT",
      sttApiKeyTitle: "Clave API STT",
      sttApiKeyDescription:
        "Clave API opcional para tu servidor STT (almacenada cifrada). DÃ©jalo en blanco para borrar.",
      sttModel: "Modelo STT",
      sttModelSubtitle:
        "Nombre del modelo enviado en solicitudes de transcripciÃ³n",
      sttModelTitle: "Modelo STT",
      sttModelDescription:
        "Nombre del modelo a enviar a tu servidor STT (campo compatible con OpenAI).",
      deviceStt: "STT del dispositivo (experimental)",
      deviceSttSubtitle:
        "Usar reconocimiento de voz en el dispositivo en lugar de un endpoint compatible con OpenAI",
      sttProvider: "Proveedor de STT",
      neuralStt: {
        title: "STT en el dispositivo",
        webFallbackSubtitle: "Solo funciona en la app mÃ³vil. En el navegador, la voz usa el reconocimiento de voz del navegador.",
      },
      ttsBaseUrl: "Base URL TTS",
      ttsBaseUrlTitle: "Base URL TTS",
      ttsBaseUrlDescription:
        "Base URL para el endpoint de voz compatible con OpenAI (normalmente termina en /v1).",
      ttsApiKey: "Clave API TTS",
      ttsApiKeyTitle: "Clave API TTS",
      ttsApiKeyDescription:
        "Clave API opcional para tu servidor TTS (almacenada cifrada). DÃ©jalo en blanco para borrar.",
      ttsModel: "Modelo TTS",
      ttsModelSubtitle: "Nombre del modelo enviado en solicitudes de voz",
      ttsModelTitle: "Modelo TTS",
      ttsModelDescription:
        "Nombre del modelo a enviar a tu servidor TTS (campo compatible con OpenAI).",
      ttsVoice: "Voz TTS",
      ttsVoiceSubtitle: "Nombre/ID de la voz enviado en solicitudes de voz",
      ttsVoiceTitle: "Voz TTS",
      ttsVoiceDescription:
        "Nombre/ID de la voz a enviar a tu servidor TTS (campo compatible con OpenAI).",
      ttsFormat: "Formato TTS",
      ttsFormatSubtitle: "Formato de audio devuelto por TTS",
      ttsFormatOptions: {
        mp3Subtitle: "Salida mÃ¡s pequeÃ±a, ampliamente compatible.",
        wavSubtitle: "Salida mÃ¡s grande, sin compresiÃ³n.",
      },
      testTts: "Probar TTS",
      testTtsSubtitle:
        "Reproduce una muestra corta usando tu TTS local configurado (TTS del dispositivo o endpoint)",
      testTtsSample: "Hola desde Happier. Esta es una prueba de tu TTS local.",
      testTtsMissingBaseUrl: "Primero configura una URL base de TTS.",
      testTtsFailed:
        "TTS test failed. Check your base URL, API key, model, and voice.",
      deviceTts: "TTS del dispositivo (experimental)",
      deviceTtsSubtitle:
        "Usar sÃ­ntesis de voz en el dispositivo en lugar de un endpoint compatible con OpenAI",
      ttsProvider: "Proveedor de TTS",
      ttsProviderSubtitle:
        "Elige TTS del dispositivo, un endpoint compatible con OpenAI o Kokoro (web/escritorio)",

      autoSpeak: "Auto-reproducir respuestas",
      autoSpeakSubtitle:
        "Reproduce la siguiente respuesta del asistente despuÃ©s de enviar tu mensaje de voz",
      bargeIn: "InterrupciÃ³n (barge-in)",
      speaking: "Hablandoâ¦",
    },
    privacy: {
      title: "Privacidad",
      footer:
        "Los proveedores de voz reciben el contexto de sesiÃ³n seleccionado.",
      shareSessionSummary: "Compartir resumen de sesiÃ³n",
      shareSessionSummarySubtitle:
        "Incluye el resumen de sesiÃ³n en el contexto de voz",
      shareRecentMessages: "Compartir mensajes recientes",
      shareRecentMessagesSubtitle:
        "Incluye mensajes recientes en el contexto de voz",
      recentMessagesCount: "Cantidad de mensajes recientes",
      recentMessagesCountSubtitle: "CuÃ¡ntos mensajes recientes incluir (0â50)",
      recentMessagesCountTitle: "Cantidad de mensajes recientes",
      recentMessagesCountDescription: "Introduce un nÃºmero entre 0 y 50.",
      recentMessagesCountInvalid: "Introduce un nÃºmero entre 0 y 50.",
      shareToolNames: "Compartir nombres de herramientas",
      shareToolNamesSubtitle: "Incluye nombres/descripciones de herramientas en el contexto de voz",
      shareDeviceInventory: "Compartir inventario del dispositivo",
      shareDeviceInventorySubtitle:
        "Permitir que la voz liste espacios de trabajo, mÃ¡quinas y servidores recientes",
      shareToolArgs: "Compartir argumentos de herramientas",
      shareToolArgsSubtitle: "Incluye argumentos de herramientas (puede incluir rutas o secretos)",
      sharePermissionRequests: "Compartir solicitudes de permisos",
      sharePermissionRequestsSubtitle: "ReenvÃ­a solicitudes de permisos a voz",
      shareFilePaths: "Compartir rutas locales",
      shareFilePathsSubtitle:
        "Incluye rutas locales en el contexto de voz (no recomendado)",
    },
    languageTitle: "Idioma",
    languageDescription:
      "Elige tu idioma preferido para las interacciones con el asistente de voz. Esta configuraciÃ³n se sincroniza en todos tus dispositivos.",
    preferredLanguage: "Idioma preferido",
    preferredLanguageSubtitle:
      "Idioma usado para respuestas del asistente de voz",
    language: {
      searchPlaceholder: "Buscar idiomas...",
      title: "Idiomas",
      footer: ({ count }: { count: number }) =>
        `${count} ${plural({ count, singular: "idioma", plural: "idiomas" })} disponibles`,
      autoDetect: "Detectar automÃ¡ticamente",
      autoDetectSubtitle: "Deja que el reconocedor decida (recomendado).",
      customTitle: "Personalizadoâ¦",
      customSubtitle: "Introduce una etiqueta de idioma BCP-47.",
      options: {
        english: "InglÃ©s",
        englishUs: "InglÃ©s (EE. UU.)",
        french: "FrancÃ©s",
        spanish: "EspaÃ±ol",
      },
    },
  },

  settingsAccount: {
    // Account settings screen
    accountInformation: "InformaciÃ³n de la cuenta",
    status: "Estado",
    statusActive: "Activo",
    statusNotAuthenticated: "No autenticado",
    anonymousId: "ID anÃ³nimo",
    publicId: "ID pÃºblico",
    notAvailable: "No disponible",
    linkNewDevice: "Escanear QR para vincular un nuevo dispositivo",
    linkNewDeviceSubtitle: "Escanea el cÃ³digo QR que se muestra en tu nuevo dispositivo",
    profile: "Perfil",
    name: "Nombre",
    github: "GitHub",
    showGitHubOnProfile: "Mostrar en el perfil",
    showProviderOnProfile: ({ provider }: { provider: string }) =>
      `Mostrar ${provider} en el perfil`,
    tapToDisconnect: "Toque para desconectar",
    server: "Servidor",
    backup: "Copia de seguridad",
    backupDescription:
      "Tu clave secreta es la Ãºnica forma de recuperar tu cuenta. GuÃ¡rdala en un lugar seguro como un administrador de contraseÃ±as.",
    secretKey: "Clave secreta",
    tapToReveal: "Toca para revelar",
    tapToHide: "Toca para ocultar",
    secretKeyLabel: "CLAVE SECRETA (TOCA PARA COPIAR)",
    secretKeyCopied:
      "Clave secreta copiada al portapapeles. Â¡GuÃ¡rdala en un lugar seguro!",
    secretKeyCopyFailed: "FallÃ³ al copiar la clave secreta",
    privacy: "Privacidad",
    privacyDescription:
      "Ayude a mejorar la aplicaciÃ³n compartiendo datos de uso anÃ³nimos. No se recopila informaciÃ³n personal.",
    analytics: "AnalÃ­ticas",
    analyticsDisabled: "No se comparten datos",
    analyticsEnabled: "Se comparten datos de uso anÃ³nimos",
    crashReports: "Informes de fallos",
    crashReportsDisabled: "No se comparten informes de fallos",
    crashReportsEnabled: "Se comparten informes de fallos",
    dangerZone: "Zona peligrosa",
    logout: "Cerrar sesiÃ³n",
    logoutSubtitle: "Cerrar sesiÃ³n y limpiar datos locales",
    logoutConfirm:
      "Â¿Seguro que quieres cerrar sesiÃ³n? Â¡AsegÃºrate de haber guardado tu clave secreta!",
    encryptionUpdateFailed: "No se pudo actualizar la configuraciÃ³n de cifrado.",
    requireE2ee: "Exigir cifrado de extremo a extremo",
    requireE2eeDescription: "Rechaza ajustes de cuenta y sesiones en texto plano en este dispositivo y en los daemons sincronizados.",
    requireE2eeNeedsEncryptionTitle: "Activa primero el cifrado",
    requireE2eeNeedsEncryptionDescription: "Activa el cifrado de extremo a extremo para esta cuenta antes de exigirlo.",
    secretKeyMissing: "Clave secreta no disponible. Primero restaura tu cuenta.",
    restoreRequiredTitle: "Se requiere restauraciÃ³n",
    restoreRequiredBody:
      "Esta cuenta tiene historial cifrado. Para volver a activar el cifrado en este dispositivo, restaura tu clave secreta. Si perdiste la clave, puedes restablecer la cuenta para empezar de cero (el historial cifrado anterior no se puede recuperar).",
  },

  settingsLanguage: {
    // Language settings screen
    title: "Idioma",
    description:
      "Elige tu idioma preferido para la interfaz de la aplicaciÃ³n. Esto se sincronizarÃ¡ en todos tus dispositivos.",
    currentLanguage: "Idioma actual",
    automatic: "AutomÃ¡tico",
    automaticSubtitle: "Detectar desde configuraciÃ³n del dispositivo",
    needsRestart: "Idioma cambiado",
    needsRestartMessage:
      "La aplicaciÃ³n necesita reiniciarse para aplicar la nueva configuraciÃ³n de idioma.",
    restartNow: "Reiniciar ahora",
  },

  connectButton: {
    authenticate: "Autenticar terminal",
    authenticateWithUrlPaste: "Autenticar terminal con pegado de URL",
    pasteAuthUrl: "Pega la URL de autenticaciÃ³n de tu terminal",
  },

  updates: {
    title: "Actualizaciones",
    thisAppTitle: "Happier",
    happierCliTitle: "Happier CLI",
    sections: {
      thisApp: "Esta app",
      thisComputer: "Este ordenador",
      machine: "MÃ¡quina",
    },
    offline: "Sin conexiÃ³n",
    pill: {
      updates: ({ count }: { count: number }) => plural({ count, singular: "actualizaciÃ³n", plural: "actualizaciones" }),
      running: "Actualizandoâ¦",
      ready: "Reinicia para actualizar",
      failed: "La actualizaciÃ³n no terminÃ³",
      required: "ActualizaciÃ³n necesaria",
      completed: "Actualizado",
    },
    a11y: {
      pillAvailable: ({ count }: { count: number }) => plural({ count, singular: `Actualizaciones, ${count} disponible`, plural: `Actualizaciones, ${count} disponibles` }),
      pillRunning: "Actualizaciones, actualizando",
      pillReady: "Actualizaciones, reinicia para terminar",
      pillFailed: "Actualizaciones, una actualizaciÃ³n no terminÃ³",
      pillRequired: "Actualizaciones, actualizaciÃ³n necesaria",
      pillCompleted: "Actualizaciones, completado",
      rowOn: ({ title, where }: { title: string; where: string }) => `${title} en ${where}`,
      actionOn: ({ action, title, where }: { action: string; title: string; where: string }) => `${action} ${title} en ${where}`,
      progress: ({ percent }: { percent: number }) => `${percent} por ciento`,
    },
    summary: {
      checking: "Buscando actualizacionesâ¦",
      available: ({ count }: { count: number }) => plural({ count, singular: "1 actualizaciÃ³n disponible", plural: `${count} actualizaciones disponibles` }),
      updatingBatch: ({ done, total }: { done: number; total: number }) => `Actualizando ${Math.min(done + 1, total)} de ${total}â¦`,
      updating: "Actualizandoâ¦",
      keepWorking: "Puedes seguir trabajando.",
      ready: "Reinicia para terminar de actualizar Happier",
      failedCount: ({ count }: { count: number }) => plural({ count, singular: "1 actualizaciÃ³n no terminÃ³", plural: `${count} actualizaciones no terminaron` }),
      notCheckedYet: "AÃºn sin comprobar",
      required: "Se necesita una actualizaciÃ³n",
      upToDate: "Todo estÃ¡ al dÃ­a",
      unknown: "No se pudieron comprobar algunas versiones",
      unchecked: "No hay actualizaciones conocidas",
      uncheckedMeta: "Algunas herramientas aÃºn no se han comprobado.",
      offline: "Algunas mÃ¡quinas estÃ¡n sin conexiÃ³n",
      checkedAt: ({ time }: { time: string }) => `Ãltima comprobaciÃ³n: ${time}`,
      upToDateDescription: "Happier, su lÃ­nea de comandos y tus agentes estÃ¡n al dÃ­a.",
      unknownDescription: "Parte de la informaciÃ³n de actualizaciÃ³n no estÃ¡ disponible o estÃ¡ en cachÃ©. Consulta las filas afectadas.",
      offlineDescription: "Todo lo accesible estÃ¡ al dÃ­a. Las mÃ¡quinas sin conexiÃ³n se comprobarÃ¡n cuando vuelvan.",
    },
    settingsSubtitle: {
      upToDate: "Al dÃ­a",
      available: ({ count }: { count: number }) => plural({ count, singular: "1 actualizaciÃ³n disponible", plural: `${count} actualizaciones disponibles` }),
      running: "Actualizandoâ¦",
      ready: "Reinicia para terminar la actualizaciÃ³n",
      required: "Se necesita una actualizaciÃ³n",
      failed: "Una actualizaciÃ³n no terminÃ³",
      unknown: "No se pudieron comprobar todas las actualizaciones",
      unchecked: "Algunas herramientas no se han comprobado",
      offline: "Algunas mÃ¡quinas estÃ¡n sin conexiÃ³n",
      checking: "Buscando actualizacionesâ¦",
    },
    action: {
      update: "Actualizar",
      updateAll: "Actualizar todo",
      restart: "Reiniciar para actualizar",
      reload: "Recargar",
      storeIos: "Actualizar en App Store",
      storeAndroid: "Actualizar en Google Play",
      checkNow: "Buscar actualizaciones",
      stopAfterThis: "Parar despuÃ©s de esta",
      skipVersion: "Omitir esta versiÃ³n",
      openUpdates: "Abrir Actualizaciones",
      whatsNew: "Novedades",
      viewLog: "Ver registro",
    },
    row: {
      versionChange: ({ from, to }: { from: string; to: string }) => `${from} â ${to}`,
      upToDateVersion: ({ version }: { version: string }) => `Al dÃ­a Â· ${version}`,
      available: ({ version }: { version: string }) => `${version} disponible`,
      downloading: ({ version }: { version: string }) => `Descargando ${version}`,
      downloadingUpdate: "Descargando actualizaciÃ³n",
      updatingTo: ({ version }: { version: string }) => `Actualizando a ${version}â¦`,
      updating: "Actualizandoâ¦",
      restarting: "Reiniciandoâ¦",
      restartingService: "Reiniciando el servicio en segundo planoâ¦",
      readyVersion: ({ version }: { version: string }) => `${version} estÃ¡ lista`,
      ready: "ActualizaciÃ³n lista",
      webNewBuild: "Hay una versiÃ³n mÃ¡s reciente de Happier lista",
      requiredApp: "Esta versiÃ³n ya no es compatible. Actualiza para seguir usando Happier.",
      appCheckFailed: "No se pudo comprobar si hay una versiÃ³n mÃ¡s reciente.",
      appDownloadFailed: "La descarga no terminÃ³.",
      appInstallFailed: "No se pudo instalar la actualizaciÃ³n.",
      cachedRelease: "InformaciÃ³n de versiÃ³n en cachÃ©; no se actualiza aquÃ­",
      cachedReleaseChannel: ({ channel }: { channel: string }) => `InformaciÃ³n de versiÃ³n ${channel} en cachÃ©; no se actualiza aquÃ­`,
      manualUpdateInterruptsSessions: "Actualiza en esta mÃ¡quina. Los servicios pueden detenerse y las sesiones activas pueden finalizar.",
      latestUnknown: "No se pudo comprobar si hay una versiÃ³n mÃ¡s reciente",
      rolledBack: ({ kept, target }: { kept: string; target: string }) => `${target} no arrancÃ³ en esta mÃ¡quina, asÃ­ que sigue en ${kept}.`,
      installedByYou: "Instalado por ti",
      updateItYourWay: "ActualÃ­zalo de la misma forma en que lo instalaste.",
      offline: "No se puede actualizar sin conexiÃ³n",
      skipped: ({ version }: { version: string }) => `${version} omitida`,
      checking: "Comprobandoâ¦",
      failedGeneric: "La actualizaciÃ³n no terminÃ³. IntÃ©ntalo de nuevo.",
      remoteUnsupported: "Esta mÃ¡quina no puede actualizar su lÃ­nea de comandos a distancia. ActualÃ­zala en la propia mÃ¡quina.",
      archiveExpandedByteLimit: "El entorno descargado supera el lÃ­mite de tamaÃ±o de extracciÃ³n. Actualiza Happier antes de volver a intentarlo.",
      updateNotVerified: "La actualizaciÃ³n se ejecutÃ³, pero la versiÃ³n no cambiÃ³.",
      rolledBackLocal: "La actualizaciÃ³n no arrancÃ³, asÃ­ que este ordenador volviÃ³ a la versiÃ³n anterior.",
      smokeFailed: "La nueva versiÃ³n no funcionÃ³ en este ordenador, asÃ­ que no cambiÃ³ nada.",
      waitingReconnect: "Instalada, esperando a que esta mÃ¡quina se vuelva a conectar",
      couldNotStart: ({ message }: { message: string }) => `La actualizaciÃ³n no pudo iniciarse: ${message}`,
      restartsService: 'Reinicia el servicio en segundo plano; las sesiones se reconectan.',
      alreadyCurrent: 'Ya estÃ¡ actualizado',
      anotherUpdateRunning: 'Hay otra actualizaciÃ³n en curso en esta mÃ¡quina. Vuelve a intentarlo cuando termine.',
      outcomeUnknown: 'No se pudo confirmar que la actualizaciÃ³n empezara. Vuelve a intentarlo para comprobarlo.',
      othersUpToDate: ({ count }: { count: number }) => plural({ count, singular: "1 mÃ¡s estÃ¡ al dÃ­a", plural: `${count} mÃ¡s estÃ¡n al dÃ­a` }),
      waitingOffline: ({ count }: { count: number }) => plural({ count, singular: "1 actualizaciÃ³n esperando a que vuelva a estar en lÃ­nea", plural: `${count} actualizaciones esperando a que vuelva a estar en lÃ­nea` }),
    },
    footer: "Las actualizaciones se instalan en cada mÃ¡quina. Tras actualizar la lÃ­nea de comandos, Happier reinicia el servicio en segundo plano de esa mÃ¡quina.",
    tray: {
      available: ({ count }: { count: number }) => `Actualizaciones disponibles (${count})â¦`,
      running: "Actualizandoâ¦",
      ready: "Reiniciar para actualizar Happier",
      required: "ActualizaciÃ³n necesariaâ¦",
      failed: "Una actualizaciÃ³n no terminÃ³â¦",
    },
  },

  changelog: {
    // Used by the changelog screen
    version: ({ version }: { version: number }) => `VersiÃ³n ${version}`,
    noEntriesAvailable: "No hay entradas de registro de cambios disponibles.",
  },

  releaseNotes: {
    viewFullChangelog: "Ver todas las notas de la versiÃ³n",
    mediaUnavailable: "Contenido multimedia no disponible",
    storyDeck: {
      dragToDismiss: "Arrastra para cerrar",
      letsGo: "Â¡Vamos!",
      slideAnnouncement: ({ title, current, total }: { title: string; current: number; total: number }) => `${title} - ${current} / ${total}`,
    },
    defaultTitle: "Novedades",
    onboardingShowcase: {
                "title": "Bienvenido a Happier",
                "subtitle": "Tus agentes de IA, dondequiera que trabajes.",
                "cards": {
                    "welcome": {
                        "title": "Bienvenido a Happier",
                        "everywhereTitle": "Tus agentes de IA, dondequiera que trabajes",
                        "everywhereBody": "Claude Code, Codex, OpenCode, Pi y mucho mÃ¡s: en tu telÃ©fono, tablet, navegador o escritorio.",
                        "cockpitTitle": "Tu cockpit mÃ³vil",
                        "cockpitBody": "Chat, archivos, Git, editor, terminal. Todo lo que necesitas para crear y lanzar tu prÃ³ximo proyecto, al alcance de la mano.",
                        "existingTitle": "Sesiones existentes, ya disponibles",
                        "existingBody": "Cualquier sesiÃ³n de Claude, Codex u OpenCode que se estÃ© ejecutando en tu mÃ¡quina, Ã¡brela en Happier en directo.",
                        "voiceTitle": "Un asistente de voz para pensar juntos",
                        "voiceBody": "Pregunta quÃ© estÃ¡n haciendo tus agentes, aprueba solicitudes de permiso y envÃ­a mensajes. Sin manos.",
                        "reviewTitle": "Revisa diffs y deja comentarios",
                        "reviewBody": "Marca lÃ­neas concretas en archivos o diffs, elige quÃ© notas enviar y pÃ¡salas directamente a un agente.",
                        "subagentsTitle": "Subagentes entre proveedores",
                        "subagentsBody": "Lanza subagentes de Codex desde una sesiÃ³n de Claude. Divide el trabajo entre agentes. Enruta mensajes entre sesiones.",
                        "tuisTitle": "Usa tus TUI favoritas",
                        "tuisBody": "Ejecuta Claude Code, Codex u OpenCode en su interfaz de terminal nativa. Happier lo captura y lo sincroniza con todos tus dispositivos.",
                        "inboxTitle": "Una bandeja. Todas las sesiones.",
                        "inboxBody": "Todas las aprobaciones pendientes, solicitudes de permiso y sesiones listas para revisar, de cada mÃ¡quina, en un solo lugar.",
                        "mcpTitle": "Una configuraciÃ³n MCP. Todos los proveedores.",
                        "mcpBody": "Define servidores MCP una sola vez. Funcionan en todos los backends, incluso con proveedores que no admiten MCP de forma nativa.",
                        "controlTitle": "Encola, guÃ­a, bifurca, revierte",
                        "controlBody": "Encola mensajes mientras el agente estÃ¡ ocupado. GuÃ­a un turno en curso. Bifurca desde cualquier mensaje. Deshaz si hace falta.",
                        "automationsTitle": "Automatizaciones",
                        "automationsBody": "Programa sesiones recurrentes de agentes para vigilar PRs, revisar issues o ejecutar cualquier tarea con regularidad.",
                        "accountsTitle": "Varias cuentas y seguimiento de cuota",
                        "accountsBody": "Conecta varias cuentas de Claude u OpenAI: personal, trabajo, equipo. Supervisa el uso de cada una directamente en la app.",
                        "promptsTitle": "Prompts, skills y perfiles",
                        "promptsBody": "Prompts reutilizables, paquetes de skills y perfiles de backend, sincronizados en cada sesiÃ³n y dispositivo.",
                        "privacyTitle": "CÃ³digo abierto. Cifrado de extremo a extremo. Autoalojable.",
                        "privacyBody": "Tus sesiones se mantienen privadas. El cÃ³digo es abierto. AutoalÃ³jalo con un solo comando.",
                        "petsTitle": "Conoce Pets",
                        "petsBody": "Un pequeÃ±o compaÃ±ero para las sesiones largas. Â¿Ãtil? QuizÃ¡. Â¿Encantador? Sin duda."
                    },
                    "anywhere": {
                        "title": "Empieza donde quieras. ContinÃºa en todas partes.",
                        "wideTitle": "Empieza donde quieras.\nContinÃºa en todas partes.",
                        "body": "Lanza una sesiÃ³n desde cualquier lugar. SÃ­guela en directo, envÃ­a mensajes y aprueba permisos desde tu telÃ©fono, navegador o escritorio.",
                        "alt": "Abstract placeholder image for cross-device agent sessions."
                    },
                    "terminalTuis": {
                        "title": "Â¿Te encanta el terminal? Â¡A nosotros tambiÃ©n!",
                        "wideTitle": "Â¿Te encanta el terminal?\nÂ¡A nosotros tambiÃ©n!",
                        "body": "Ejecuta Claude Code, Codex u OpenCode en su interfaz de terminal nativa. SÃ­guelo, envÃ­a mensajes y aprueba permisos desde tu telÃ©fono.",
                        "alt": "Abstract placeholder image for terminal UI syncing."
                    },
                    "cockpit": {
                        "title": "Todo lo que necesitas. A un toque.",
                        "wideTitle": "Todo lo que necesitas.\nA un toque",
                        "body": "Chat, archivos, Git, editor, terminal. InteractÃºa con tu agente, navega y edita archivos, revisa diffs, gestiona ramas Git, abre PRs y abre un terminal en vivo.",
                        "alt": "Abstract placeholder image for the mobile cockpit."
                    },
                    "existingSessions": {
                        "title": "Â¿Sesiones de Claude, Codex, OpenCode? Ya estÃ¡n ahÃ­.",
                        "body": "Explora cualquier sesiÃ³n de Claude, Codex u OpenCode, estÃ© ejecutÃ¡ndose o no.",
                        "alt": "Abstract placeholder image for existing provider sessions."
                    },
                    "voiceAssistant": {
                        "title": "Un colega con quien hablar",
                        "wideTitle": "Asistente de voz: un colega con quien hablar",
                        "body": "El asistente de voz supervisa todas tus sesiones en ejecuciÃ³n. Piensa tus prÃ³ximos cambios en voz alta, aprueba permisos y mucho mÃ¡s, sin manos.",
                        "alt": "Abstract placeholder image for the voice assistant."
                    },
                    "reviewComments": {
                        "title": "Revisa cÃ³digo y deja comentarios",
                        "body": "Explora los cambios y diffs de tu agente. Marca las lÃ­neas exactas que quieres abordar. EnvÃ­alas a un agente en la sesiÃ³n actual o en una nueva.",
                        "alt": "Abstract placeholder image for review comments."
                    },
                    "subagents": {
                        "title": "Una sesiÃ³n, subagentes multiproveedor",
                        "body": "Inicia Codex, Claude o cualquier otro subagente en cualquier sesiÃ³n. Usa la fortaleza de cada uno y haz que todos trabajen juntos en la misma sesiÃ³n.",
                        "alt": "Abstract placeholder image for cross-provider subagents."
                    },
                    "inbox": {
                        "title": "No pierdas el hilo nunca mÃ¡s",
                        "body": "Â¿Tienes 10 sesiones a la vez y pierdes de vista quÃ© necesita tu atenciÃ³n? Tu bandeja muestra toda la actividad, de cada sesiÃ³n y mÃ¡quina.",
                        "alt": "Abstract placeholder image for the global inbox."
                    },
                    "mcp": {
                        "title": "Una configuraciÃ³n. Todos los proveedores.",
                        "wideTitle": "Una configuraciÃ³n.\nTodos los proveedores.",
                        "body": "Define MCPs una vez en Happier y funcionan en todos los backends, incluso los que no admiten MCP de forma nativa. Gestiona skills, prompts y mÃ¡s.",
                        "alt": "Abstract placeholder image for shared MCP configuration."
                    },
                    "queue": {
                        "title": "Encola, guÃ­a, bifurca, revierte",
                        "body": "Encola mensajes mientras el agente estÃ¡ ocupado. GuÃ­a una sesiÃ³n en curso. Bifurca desde cualquier mensaje. Revierte si algo se tuerce.",
                        "alt": "Abstract placeholder image for session control tools."
                    },
                    "automations": {
                        "title": "Tu agente, programado",
                        "body": "Programa sesiones recurrentes para vigilar pull requests, revisar issues o ejecutar cualquier tarea con regularidad.",
                        "alt": "Abstract placeholder image for scheduled agent automations."
                    },
                    "accounts": {
                        "title": "Varias cuentas y seguimiento de cuota",
                        "body": "Conecta varias cuentas de OpenAI o Claude. Monitoriza uso y cuotas de cada una directamente en la app.",
                        "alt": "Abstract placeholder image for connected accounts and quotas."
                    },
                    "privacy": {
                        "title": "CÃ³digo abierto. Cifrado de extremo a extremo.",
                        "wideTitle": "CÃ³digo abierto.\nCifrado de extremo a extremo.",
                        "body": "Tu cÃ³digo, prompts y contenido de sesiÃ³n se cifran en tu dispositivo antes de llegar a cualquier servidor. Privado por diseÃ±o. Abierto por defecto.",
                        "alt": "Abstract placeholder image for privacy and self-hosting."
                    },
                    "pets": {
                        "title": "No te sientas solo. Conoce Pets.",
                        "wideTitle": "No te sientas solo.\nConoce Pets.",
                        "body": "Un pequeÃ±o compaÃ±ero que te ayuda a mantener el rumbo entre sesiones. Â¿Ãtil? QuizÃ¡. Â¿Encantador? Sin duda.",
                        "alt": "Abstract placeholder image for Pets."
                    }
                }
            },
  },

  terminal: {
    // Used by terminal connection screens
    webBrowserRequired: "Se requiere navegador web",
    webBrowserRequiredDescription:
      "Los enlaces de conexiÃ³n de terminal solo pueden abrirse en un navegador web por razones de seguridad. Usa el escÃ¡ner de cÃ³digo QR o abre este enlace en una computadora.",
    processingConnection: "Procesando conexiÃ³n...",
    invalidConnectionLink: "Enlace de conexiÃ³n invÃ¡lido",
    invalidConnectionLinkDescription:
      "El enlace de conexiÃ³n falta o es invÃ¡lido. Verifica la URL e intenta nuevamente.",
    connectTerminal: "Conectar terminal",
    terminalRequestDescription:
      "Un terminal estÃ¡ solicitando conectarse a tu cuenta de Happier Coder. Esto permitirÃ¡ al terminal enviar y recibir mensajes de forma segura.",
    connectionDetails: "Detalles de conexiÃ³n",
    publicKey: "Clave pÃºblica",
    encryption: "Cifrado",
    endToEndEncrypted: "Cifrado de extremo a extremo",
    acceptConnection: "Aceptar conexiÃ³n",
    connecting: "Conectando...",
    reject: "Rechazar",
    security: "Seguridad",
    securityFooter:
      "Este enlace de conexiÃ³n fue procesado de forma segura en tu navegador y nunca fue enviado a ningÃºn servidor. Tus datos privados permanecerÃ¡n seguros y solo tÃº puedes descifrar los mensajes.",
    securityFooterDevice:
      "Esta conexiÃ³n fue procesada de forma segura en tu dispositivo y nunca fue enviada a ningÃºn servidor. Tus datos privados permanecerÃ¡n seguros y solo tÃº puedes descifrar los mensajes.",
    clientSideProcessing: "Procesamiento del lado del cliente",
    linkProcessedLocally: "Enlace procesado localmente en el navegador",
    linkProcessedOnDevice: "Enlace procesado localmente en el dispositivo",
    switchServerToConnectTerminal: ({ serverUrl }: { serverUrl: string }) =>
      `This connection is for ${serverUrl}. Switch servers and continue?`,
  },

  terminalEmbedded: {
    dockMenuA11y: "Acoplar terminal",
    settings: {
      locationTitle: "UbicaciÃ³n del terminal incrustado",
    },
    quickKeys: {
      esc: "ESC",
      tab: "TAB",
      ctrlC: "Ctrl + C",
      ctrlD: "Ctrl + D",
      enter: "Intro",
    },
    location: {
      sidebar: "Barra lateral",
      details: "Panel de detalles",
      bottom: "Panel inferior",
    },
    errors: {
      missingMachineTarget: "A esta sesiÃ³n le falta un destino de mÃ¡quina.",
      rpcTargetUnavailable: "El RPC de la mÃ¡quina no estÃ¡ disponible para esta mÃ¡quina.",
      machineUnreachable: "No se puede acceder a la mÃ¡quina.",
      disabled: "El soporte de terminal estÃ¡ deshabilitado en la configuraciÃ³n del daemon. ActÃ­valo y reinicia el daemon.",
      notFound: "No se encontrÃ³ la sesiÃ³n de terminal. Intenta reiniciar.",
      cwdDenied: "El daemon no tiene permiso para usar este directorio de trabajo.",
      spawnFailed: "No se pudo iniciar el proceso de terminal.",
      invalidRequest: "Solicitud de terminal invÃ¡lida.",
      busy: "El terminal estÃ¡ ocupado. IntÃ©ntalo de nuevo.",
    },
  },

  modals: {
    // Used across connect flows and settings
    authenticateTerminal: "Autenticar terminal",
    pasteUrlFromTerminal: "Pega la URL de autenticaciÃ³n de tu terminal",
    deviceLinkedSuccessfully: "Dispositivo vinculado exitosamente",
    terminalConnectedSuccessfully: "Terminal conectado exitosamente",
    terminalAlreadyConnected: "ConexiÃ³n Ya Utilizada",
    terminalConnectionAlreadyUsedDescription: "Este enlace de conexiÃ³n ya fue utilizado por otro dispositivo. Para conectar mÃºltiples dispositivos al mismo terminal, cierra sesiÃ³n e inicia sesiÃ³n en la misma cuenta en todos los dispositivos.",
    authRequestExpired: "ConexiÃ³n Expirada",
    authRequestExpiredDescription: "Este enlace de conexiÃ³n ha expirado. Por favor genera un nuevo enlace desde tu terminal.",
    pleaseSignInFirst: "Please sign in (or create an account) first.",
    invalidAuthUrl: "URL de autenticaciÃ³n invÃ¡lida",
    microphoneAccessRequiredTitle: "Se requiere acceso al micrÃ³fono",
    microphoneAccessRequiredRequestPermission:
      "Happier necesita acceso a tu micrÃ³fono para el chat de voz. Concede el permiso cuando se te solicite.",
    microphoneAccessRequiredEnableInSettings:
      "Happier necesita acceso a tu micrÃ³fono para el chat de voz. Activa el acceso al micrÃ³fono en la configuraciÃ³n de tu dispositivo.",
    microphoneAccessRequiredBrowserInstructions:
      "Permite el acceso al micrÃ³fono en la configuraciÃ³n del navegador. Puede que debas hacer clic en el icono de candado en la barra de direcciones y habilitar el permiso del micrÃ³fono para este sitio.",
    openSettings: "Abrir configuraciÃ³n",
    developerMode: "Modo desarrollador",
    developerModeEnabled: "Modo desarrollador habilitado",
    developerModeDisabled: "Modo desarrollador deshabilitado",
    disconnectGithub: "Desconectar GitHub",
    disconnectGithubConfirm:
      "Al desconectar se desactivan Amigos y el uso compartido entre amigos hasta que vuelvas a conectar.",
    disconnectService: ({ service }: { service: string }) =>
      `Desconectar ${service}`,
    disconnectServiceConfirm: ({ service }: { service: string }) =>
      `Â¿Seguro que quieres desconectar ${service} de tu cuenta?`,
    disconnect: "Desconectar",
    failedToConnectTerminal: "FallÃ³ al conectar terminal",
    cameraPermissionsRequiredToConnectTerminal:
      "Se requieren permisos de cÃ¡mara para conectar terminal",
    failedToLinkDevice: "FallÃ³ al vincular dispositivo",
    deviceLinkRequestNotFound: "No se encontrÃ³ ninguna solicitud de vinculaciÃ³n pendiente en este relay. Comprueba que ambos dispositivos usen el mismo relay y genera un nuevo cÃ³digo QR.",
    cameraPermissionsRequiredToScanQr:
      "Se requieren permisos de cÃ¡mara para escanear cÃ³digos QR",
    qrScannerUnavailable:
      "No se pudo abrir el escÃ¡ner de QR. IntÃ©ntalo de nuevo o introduce la URL manualmente.",
  },

  navigation: {
    // Navigation titles and screen headers
    connectTerminal: "Conectar terminal",
    linkNewDevice: "Vincular nuevo dispositivo",
    restoreWithSecretKey: "Restaurar con clave secreta",
    whatsNew: "Novedades",
    friends: "Amigos",
    automations: "Automatizaciones",
    automation: "AutomatizaciÃ³n",
    newAutomation: "Nueva automatizaciÃ³n",
    sourceControl: "Control de versiones",
    developerTools: "Herramientas de desarrollo",
    listComponentsDemo: "Demo de componentes de lista",
    typography: "TipografÃ­a",
    colors: "Colores",
    toolViewsDemo: "Demo de vistas de herramientas",
    maskedProgress: "Progreso enmascarado",
    shimmerViewDemo: "Demo de efecto de brillo",
    multiTextInput: "Entrada de texto mÃºltiple",
    connectClaude: "Conectar con Claude",
    zenNewTask: "Nueva tarea",
    zenTaskDetails: "Detalles de la tarea",
  },

  welcome: {
    // Main welcome screen for unauthenticated users
    title: "Cliente mÃ³vil de Codex y Claude Code",
    subtitle:
      "Cifrado de extremo a extremo por defecto, con restauraciÃ³n de la cuenta en tus otros dispositivos.",
    createAccount: "Crear cuenta",
    chooseEncryptionTitle: "Elige el cifrado",
    chooseEncryptionBody: "Este servidor admite cuentas cifradas y no cifradas. Elige cÃ³mo quieres almacenar los datos de tu cuenta.",
    chooseEncryptionEncrypted: "Continuar con cifrado de extremo a extremo",
    chooseEncryptionPlain: "Continuar sin cifrado",
    signUpWithProvider: ({ provider }: { provider: string }) =>
      `Continuar con ${provider}`,
    signInWithCertificate: "Iniciar sesiÃ³n con certificado",
    linkOrRestoreAccount: "Vincular o restaurar cuenta",
    loginWithMobileApp: "Iniciar sesiÃ³n con aplicaciÃ³n mÃ³vil",
    serverUnavailableTitle: "No se puede conectar al Relay",
    serverUnavailableBody: ({ serverUrl }: { serverUrl: string }) =>
      `No podemos conectarnos a ${serverUrl}. Reintenta o elige otro Relay para continuar.`,
    serverIncompatibleTitle: "Relay no compatible",
    serverIncompatibleBody: ({ serverUrl }: { serverUrl: string }) =>
      `El Relay en ${serverUrl} devolviÃ³ una respuesta inesperada. Actualiza ese Relay o elige otro Relay para continuar.`,

    // Unified onboarding redesign â BrandPanel (left pane / mobile hero)
    brandTaglineLine1: "Empieza en cualquier lugar.",
    brandTaglineLine2: "ContinÃºa en todas partes.",
    brandSubTagline: "Un centro de control para todos tus agentes de codificaciÃ³n con IA, en cada dispositivo que tengas.",
    brandTrustStrip: "CIFRADO DE EXTREMO A EXTREMO Â· CÃDIGO ABIERTO Â· AUTOALOJABLE",
    providerMarkRowAccessibilityLabel: "Agentes de codificaciÃ³n con IA compatibles",

    // Unified onboarding redesign â welcome decision (right pane)
    welcomeQuestionTitle: "Te damos la bienvenida.",
    welcomeQuestionSubtitle: "Â¿Es tu primera vez aquÃ­?",
    welcomeQuestionBody: "Happier es el centro de control de tus agentes de codificaciÃ³n con IA. No hace falta correo electrÃ³nico. Tu cuenta es una clave privada que se genera en este dispositivo.",

    welcomePrimaryButton: "Primera vez aquÃ­ â empecemos",
    welcomePrimarySubtitle: "Un toque. Sin formulario. Tu clave vive aquÃ­.",

    welcomeSecondaryButton: "Iniciar sesiÃ³n â ya uso Happier",
    welcomeSecondarySubtitle: "Escanea un cÃ³digo QR o introduce tu clave secreta",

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
    welcomeReturningTitle1: "Hola de nuevo.",
    welcomeReturningTitle2: "QuÃ© bueno verte.",
    welcomeReturningTitle3: "QuÃ© bien que estÃ©s aquÃ­.",
    welcomeReturningTitle4: "Bienvenido a casa.",
    welcomeReturningSubtitle1: "Sigamos donde lo dejamos.",
    welcomeReturningSubtitle2: "Â¿Listo para empezar?",
    welcomeReturningSubtitle3: "Â¿QuÃ© construimos hoy?",

    // Returning-user buttons. For returning users we invert the visual
    // hierarchy: Login becomes the filled primary action (probability of
    // intent is high), Start fresh becomes the bordered secondary action.
    // "I already use Happier" is dropped from the login button title for
    // returning users because â they obviously do already use Happier.
    welcomeReturningLoginButton: "Iniciar sesiÃ³n â sigamos donde lo dejamos",
    welcomeReturningStartFreshButton: "Empieza de nuevo â crea una cuenta nueva",
    welcomeReturningStartFreshSubtitle: "Genera una clave nueva en este dispositivo.",

    // Welcome step footer links
    welcomeFooterRelay: "Â¿Autoalojado?",
    welcomeFooterRelayAction: "Usa tu propio Relay",
    // Shown in place of welcomeFooterRelay when the active server is a
    // custom (non-Happier-Cloud) relay. The action below the label is the
    // relay's host (optionally with :port) followed by a small pencil
    // icon so the user can tap to edit. Long hostnames are truncated with
    // a tail-ellipsis to avoid colliding with the right-side Docs group.
    welcomeFooterRelayActiveLabel: "Tu relay:",
    welcomeFooterRelayEditAccessibility: "Cambiar relay",
    welcomeFooterDocs: "Â¿Necesitas ayuda?",
    welcomeFooterDocsAction: "DocumentaciÃ³n",
    welcomeFooterGithubLabel: "Repositorio de GitHub",
    welcomeFooterDiscordLabel: "Comunidad de Discord",

    // Mobile brand hero CTA
    brandHeroGetStarted: "Empezar",
  },

      sessionGettingStarted: {

          title: {

              connectMachine: 'Configura este ordenador',

              startDaemon: 'Reconecta este ordenador',

              createSession: 'Crea una sesiÃ³n',

              selectSession: 'Selecciona una sesiÃ³n',

              loading: 'Cargandoâ¦',

          },
        cliFollowUpTitle: 'Alternativa por terminal (opcional)',
        manualDisclosure: {
            show: 'Mostrar los pasos manuales del terminal',
            hide: 'Ocultar los pasos manuales del terminal',
        },

          subtitle: {

              connectMachine: ({ targetLabel }: { targetLabel: string }) =>

                  `Usa el flujo de configuraciÃ³n de escritorio para conectar este ordenador a ${targetLabel}. Abre los pasos manuales solo si prefieres la ruta del terminal.`,

              startDaemon: ({ targetLabel }: { targetLabel: string }) =>

                  `Usa el flujo de configuraciÃ³n de escritorio para reconectar el servicio en segundo plano de ${targetLabel}. Abre los pasos manuales solo si ya estÃ¡s en ese ordenador.`,
              connectMachineElsewhere: ({ targetLabel }: { targetLabel: string }) => `Abre Happier en el ordenador que quieres conectar a ${targetLabel}, o ejecuta en Ã©l los pasos de terminal de abajo.`,
              startDaemonElsewhere: ({ targetLabel }: { targetLabel: string }) => `Abre Happier en ese ordenador para volver a conectar su servicio en segundo plano a ${targetLabel}, o ejecuta en Ã©l los pasos de terminal de abajo.`,

              createSession: 'Inicia una sesiÃ³n nueva con el botÃ³n + o desde tu terminal.',

              selectSession: 'Elige una sesiÃ³n en la barra lateral para verla aquÃ­.',

              loading: 'Obteniendo tus mÃ¡quinas y sesionesâ¦',

          },

          steps: {

              openSetup: {

                  title: 'Usa el flujo de configuraciÃ³n de escritorio',

                  description: 'Esta es la ruta recomendada. Configura el Relay, instala el servicio en segundo plano y mantiene el resto de la configuraciÃ³n en la app.',

              },

              startDaemonOpenSetup: {

                  description: 'Usa el flujo de configuraciÃ³n de escritorio para reconectar o reparar el servicio en segundo plano en este ordenador antes de recurrir a comandos de terminal.',

              },

              installCli: {

                  title: 'Instala la CLI',

                  description: 'Ejecuta esto una vez en la mÃ¡quina que quieres conectar.',

                  copyLabel: 'Comando de instalaciÃ³n',

              },

              serverSetup: {

                  title: 'Establece el Relay activo',

                  description: 'Es un paso Ãºnico para que los siguientes comandos apunten al Relay correcto.',

                  copyLabel: 'ConfiguraciÃ³n de Relay',

              },

              authLogin: {

                  title: 'Inicia sesiÃ³n',

                  description: 'Esto muestra un QR o enlace para conectar tu terminal a tu cuenta.',

                  copyLabel: 'Inicio de sesiÃ³n',

              },

              daemonInstall: {

                  title: 'Instala el servicio en segundo plano (recomendado)',

                  description: 'Mantiene Happier listo en segundo plano para inicios remotos.',

                  copyLabel: 'InstalaciÃ³n del daemon',

              },

              startDaemonInstall: {

                  description: 'Instala un servicio de usuario siempre activo y lo inicia.',

              },

              daemonStart: {

                  title: 'Inicia el servicio en segundo plano una vez',

                  description: 'Ãsalo si solo lo necesitas en ejecuciÃ³n ahora mismo.',

                  copyLabel: 'Inicio del daemon',

              },

              createSession: {

                  title: 'Crea una sesiÃ³n',

                  description: 'Usa el botÃ³n + de la app o ejecuta una de estas opciones desde tu terminal.',

                  copyLabel: 'Crear sesiÃ³n',

              },

              startSession: {

                  title: 'Inicia una sesiÃ³n desde tu ordenador',

                  description: 'O usa el botÃ³n + de la app.',

                  copyLabel: 'Iniciar sesiÃ³n',

              },

          },

      },


    setupSurface: {
        acquisitionResolvingReleaseStatus: "Buscando la versiÃ³n de la lÃ­nea de comandos de Happier.",
        acquisitionDownloadingStatus: "Descargando la lÃ­nea de comandos de Happier.",
        acquisitionVerifyingStatus: "Verificando la descarga.",
        acquisitionUnpackingStatus: "Descomprimiendo la lÃ­nea de comandos de Happier.",
        acquisitionInstallingStatus: "Instalando la lÃ­nea de comandos de Happier.",
        acquisitionFinalizingStatus: "Finalizando la instalaciÃ³n de la lÃ­nea de comandos.",
        acquisitionCheckingCliStatus: "Comprobando la lÃ­nea de comandos de Happier.",
        acquisitionCheckingDaemonStatus: "Comprobando el servicio en segundo plano.",
        acquisitionReleaseFailed: "Happier no pudo encontrar la versiÃ³n de la lÃ­nea de comandos. IntÃ©ntalo de nuevo.",
        acquisitionDownloadFailed: "La descarga de la lÃ­nea de comandos no terminÃ³. IntÃ©ntalo de nuevo.",
        acquisitionVerificationFailed: "Happier no pudo verificar la descarga. IntÃ©ntalo de nuevo.",
        acquisitionInstallFailed: "La instalaciÃ³n de la lÃ­nea de comandos no terminÃ³. IntÃ©ntalo de nuevo.",
        acquisitionDownloadBytes: ({ received }: { received: string }) => `${received} descargados`,
        acquisitionDownloadBytesTotal: ({ received, total }: { received: string; total: string }) => `${received} de ${total} descargados`,
    checkingTitle: 'Comprobando este ordenador',
    checkingStatus: ({ relay }: { relay: string }) => `Estamos viendo quÃ© tiene ya este ordenador para ${relay}.`,
    workingTitle: 'Configurando este ordenador',
    movingTitle: ({ relay }: { relay: string }) => `Moviendo este ordenador a ${relay}`,
    stagePrepareStatus: 'Preparando la lÃ­nea de comandos de Happier en este ordenador.',
    stageConnectStatus: ({ relay }: { relay: string }) => `Conectando este ordenador a ${relay}. No tienes que hacer nada.`,
    stageConnectStatusAs: ({ relay, account }: { relay: string; account: string }) => `Conectando este ordenador a ${relay} como ${account}. No tienes que hacer nada.`,
    stageServiceStatus: 'Instalando el servicio en segundo plano que mantiene tus sesiones accesibles.',
    stageServiceStartStatus: 'Iniciando el servicio en segundo plano que mantiene tus sesiones accesibles.',
    stageServiceRestartStatus: 'Reiniciando el servicio en segundo plano con su nueva configuraciÃ³n.',
    stageVerifyStatus: ({ relay }: { relay: string }) => `Comprobando que este ordenador responde en ${relay}.`,
    blockedTitle: 'ConfiguraciÃ³n detenida',
    blockedStatusFallback: 'La configuraciÃ³n no pudo terminar. Tu cuenta y tus sesiones siguen intactas.',
    blockedServiceConflictStatus: 'Primero hay que resolver otro servicio en segundo plano de este ordenador. Se dejÃ³ tal cual: abre Detalles para ver cuÃ¡l es.',
    blockedServiceManagerUnavailableStatus: 'Happier no puede configurar el servicio en segundo plano en este ordenador. Abre Detalles para obtener ayuda o continÃºa con tus otras mÃ¡quinas.',
    blockedConsentDeclinedStatus: 'La configuraciÃ³n se detuvo. El servicio en segundo plano que ya habÃ­a en este ordenador se dejÃ³ tal cual.',
    blockedAccountKeptStatus: 'La configuraciÃ³n se detuvo. Este ordenador sigue conectado a la cuenta con la que tiene la sesiÃ³n iniciada.',
    blockedAccountChangedStatus: 'Este ordenador iniciÃ³ sesiÃ³n en otra cuenta mientras se configuraba, asÃ­ que la configuraciÃ³n se detuvo antes de vincularlo. IntÃ©ntalo de nuevo.',
    blockedPairingDeclinedStatus: 'Este ordenador no se aprobÃ³ para conectarse. Tu cuenta y tus sesiones siguen intactas.',
    blockedPairingIncompleteStatus: 'La conexiÃ³n de este ordenador no terminÃ³.',
    blockedCliOutdatedStatus: 'La lÃ­nea de comandos de Happier en este ordenador es mÃ¡s antigua de lo que necesita la configuraciÃ³n. Actualiza Happier e intÃ©ntalo de nuevo.',
    blockedCliChannelOutdatedStatus: ({ channel }: { channel: string }) => `Este ordenador usa la CLI ${channel}, que es mÃ¡s antigua de lo que necesita esta app.`,
    blockedCliChannelOutdatedVersionStatus: ({ channel, version }: { channel: string; version: string }) => `Este ordenador usa la CLI ${channel}. Su versiÃ³n mÃ¡s reciente, ${version}, es mÃ¡s antigua de lo que necesita esta app.`,
    blockedCliUnresponsiveStatus: 'La lÃ­nea de comandos de Happier dejÃ³ de responder.',
        blockedCliUnavailableStatus: "Happier no pudo iniciar su lÃ­nea de comandos en este ordenador.",
    blockedCliFailedStatus: 'Happier no pudo terminar de leer la configuraciÃ³n de este ordenador.',
    blockedStepStatus: ({ step }: { step: string }) => `No se pudo completar: ${step}`,
    unreachableStatus: ({ relay }: { relay: string }) => `Este ordenador todavÃ­a no responde en ${relay}.`,
    notConvergedStatus: ({ relay }: { relay: string }) => `El servicio en segundo plano de este ordenador aÃºn no ha terminado de arrancar para ${relay}.`,
    canceledTitle: 'ConfiguraciÃ³n cancelada',
    canceledStatus: 'No quedÃ³ nada a medias. Al ejecutar la configuraciÃ³n de nuevo se continÃºa desde aquÃ­.',
    stepOfTotal: ({ step, total }: { step: number; total: number }) => `Paso ${step} de ${total}`,
    hideDetails: 'Ocultar detalles',
    consentTitle: 'Â¿Sustituir el servicio en segundo plano de este ordenador?',
    consentBodyFallback: 'Ya existe un servicio en segundo plano de Happier en este ordenador y esta aplicaciÃ³n no lo gestiona.',
    consentServicesList: ({ services }: { services: string }) => `Servicios afectados: ${services}`,
    consentConfirm: 'Sustituirlo',
    consentKeep: 'Mantener el servicio existente',
    relayMoveTitle: 'Â¿Mover el servicio en segundo plano a este Relay?',
    relayMoveBody: ({ relay }: { relay: string }) => `El servicio en segundo plano de este ordenador se ejecuta en otro Relay. \u00bfMoverlo a ${relay}?`,
    relayMoveConfirm: 'Moverlo',
    relayMoveKeep: 'Dejarlo como estÃ¡',
    relayMoveAlways: 'Moverlo siempre',
    relayConnectToo: ({ relay }: { relay: string }) => `Conectar tambiÃ©n a ${relay}`,
    relayMoveBodyFromTo: ({ from, to }: { from: string; to: string }) => `El servicio en segundo plano de este ordenador estÃ¡ conectado a ${from}. Â¿Moverlo a ${to}? DejarÃ¡ de responder en ${from}.`,
    accountMoveTitle: ({ account }: { account: string }) => `Â¿Cambiar este ordenador a ${account}?`,
    accountMoveBody: ({ from, to, relay }: { from: string; to: string; relay: string }) => `Este ordenador tiene la sesiÃ³n iniciada en ${relay} como ${from}. Al cambiar a ${to}, ${from} ya no podrÃ¡ acceder a este ordenador.`,
    accountMoveBodyAcrossRelays: ({ from, fromRelay, to, toRelay }: { from: string; fromRelay: string; to: string; toRelay: string }) => `Este ordenador tiene la sesiÃ³n iniciada en ${fromRelay} como ${from}. Al cambiar a ${to} en ${toRelay}, ${from} ya no podrÃ¡ acceder a este ordenador.`,
    accountMoveConfirm: 'Cambiar',
    consentTakeoverTitle: 'Â¿Dejar que Happier gestione aquÃ­ el servicio en segundo plano?',
    consentTakeoverConfirm: 'Hacerse cargo',
    continueWithoutAction: 'Continuar sin este ordenador',
    updateCliAction: 'Actualizar',
    cliChoiceTitle: ({ version }: { version: string }) => `La CLI de Happier ${version} ya estÃ¡ instalada`,
    cliChoiceTitleUnknownVersion: 'La CLI de Happier ya estÃ¡ instalada',
    cliChoiceBody: ({ path }: { path: string }) => `EstÃ¡ en ${path}. Happier puede instalar su propia copia, mantenerla al dÃ­a y ponerla primera en tu PATH, o puedes seguir usando esta.`,
    cliChoiceBodyOutdated: ({ path }: { path: string }) => `EstÃ¡ en ${path} y es demasiado antigua para la configuraciÃ³n. Happier puede instalar su propia copia actualizada y ponerla primera en tu PATH, o puedes conservar la tuya y actualizarla tÃº.`,
    cliChoiceTitleMissing: 'Tu CLI de Happier ya no estÃ¡ instalada',
    cliChoiceBodyMissing: ({ path }: { path: string }) => `Elegiste conservar la que estaba en ${path}, y ya no estÃ¡ ahÃ­. Happier puede instalar su propia copia y mantenerla al dÃ­a, o puedes reinstalar la tuya y seguir usÃ¡ndola.`,
    cliChoiceBodyKeepBlocked: ({ path, link }: { path: string; link: string }) => `EstÃ¡ en ${path}, pero los terminales nuevos ejecutan primero la CLI de Happier a travÃ©s de ${link}, que Happier no aÃ±adiÃ³. Deja que Happier gestione la lÃ­nea de comandos, o elimina ${link} y vuelve a ejecutar la configuraciÃ³n para conservar la tuya.`,
    cliChoiceNotNow: 'Ahora no',
    cliChoiceManage: 'Deja que Happier la gestione',
    cliChoiceKeep: 'Conservar la mÃ­a',
    blockedCliChoiceStatus: 'La configuraciÃ³n se detuvo antes de cambiar nada. Elige quiÃ©n gestiona la lÃ­nea de comandos para continuar.',
    blockedCliOwnOutdatedStatus: ({ command }: { command: string }) => `Tu lÃ­nea de comandos es demasiado antigua para la configuraciÃ³n. ActualÃ­zala con ${command}`,
    blockedCliOwnOutdatedUnknownStatus: 'Tu lÃ­nea de comandos es demasiado antigua para la configuraciÃ³n. ActualÃ­zala donde la instalaste.',
    blockedCliOwnMissingStatus: 'La lÃ­nea de comandos que conservaste ya no estÃ¡ instalada. ReinstÃ¡lala o deja que Happier gestione la lÃ­nea de comandos.',
    cliTrustTitle: 'Â¿Aprobar esta lÃ­nea de comandos?',
    cliTrustBody: ({ command }: { command: string }) => `Happier no instalÃ³ la lÃ­nea de comandos en ${command}. Aprobarla le permite leer y escribir las sesiones de esta cuenta. Aprueba solo la que hayas puesto tÃº.`,
    cliTrustBodyUnknownCommand: 'Happier no instalÃ³ esta lÃ­nea de comandos. Aprobarla le permite leer y escribir las sesiones de esta cuenta. Aprueba solo la que hayas puesto tÃº.',
    cliTrustApprove: 'Aprobar',
  },

  setupOnboarding: {
          screenTitle: 'Configura este ordenador',
          webDesktopOnlyTitle: 'Se requiere la app de escritorio',
          webDesktopOnlyBody: 'Abre la app de escritorio para configurar este ordenador. La app web puede mostrar el estado, pero no puede instalar ni configurar el servicio en segundo plano.',
          preAuthTitle: 'Elige tu Relay antes de iniciar sesiÃ³n',
          preAuthBody: 'Elige el Relay que quieres usar en este ordenador antes de crear, restaurar o iniciar sesiÃ³n en una cuenta.',
          preAuthContinueHint: 'Cuando continÃºes, Happier te devolverÃ¡ a iniciar sesiÃ³n contra el Relay seleccionado y luego volverÃ¡ aquÃ­ para terminar la configuraciÃ³n.',
    currentRelayTitle: 'Relay seleccionado',
    currentRelayDescription: ({ relayUrl }: { relayUrl: string }) => `Relay seleccionado: ${relayUrl}`,
    savedRelaysTitle: 'Relays guardados',
    customRelayUrlLabel: 'URL de Relay',
    relayNameLabel: 'Nombre de Relay',
    addAndUseRelay: 'Agregar Relay',
    changeRelayAction: 'Usar otra URL de Relay',
          continueToAuth: 'Continuar con el Relay seleccionado',
          continueWithLocalRelayAction: 'Usar este Relay local y continuar',
    postAuthTitle: 'Termina de configurar este ordenador',
    postAuthBody: 'Has iniciado sesiÃ³n. ContinÃºa con el flujo de configuraciÃ³n local para dejar este ordenador listo para el Relay seleccionado.',
    controlPanelTitle: 'Resumen de preparaciÃ³n',
    activeRelaySummaryTitle: 'Relay activo',
    resumeIntentTitle: 'Continuar la configuraciÃ³n en este ordenador',
          resumeIntentBody: 'Inicia sesiÃ³n o crea una cuenta para seguir configurando este ordenador para el Relay seleccionado.',
    openSetupAction: 'Configura este ordenador',
      },

  review: {
    // Used by utils/requestReview.ts
    enjoyingApp: "Â¿Disfrutando la aplicaciÃ³n?",
    feedbackPrompt: "Â¡Nos encantarÃ­a escuchar tus comentarios!",
    yesILoveIt: "Â¡SÃ­, me encanta!",
    notReally: "No realmente",
  },

	  items: {
	    // Used by Item component for copy toast
	    copiedToClipboard: ({ label }: { label: string }) =>
	      `${label} copiado al portapapeles`,
	    failedToCopyToClipboard: "No se pudo copiar al portapapeles",
	  },

    machine: {
    offlineUnableToSpawn:
      "El lanzador estÃ¡ deshabilitado mientras la mÃ¡quina estÃ¡ desconectada",
    offlineHelp:
      "â¢ AsegÃºrate de que tu computadora estÃ© en lÃ­nea\nâ¢ Ejecuta `happier daemon status` para diagnosticar\nâ¢ Â¿EstÃ¡s usando la Ãºltima versiÃ³n del CLI? Ejecuta `happier self update`",
    launchNewSessionInDirectory: "Iniciar nueva sesiÃ³n en directorio",
    customPathPlaceholder: "Ingresa una ruta personalizada",
    tools: {
      title: "Herramientas",
      installablesTitle: "Instalables",
      installablesSubtitle:
        "Gestiona las herramientas instalables para esta mÃ¡quina.",
    },
    installables: {
      screenTitle: "Instalables",
      aboutGroupTitle: "Acerca de",
      aboutSubtitle:
        "Gestiona las herramientas que Happier puede instalar y mantener actualizadas en esta mÃ¡quina.",
      experimentalGroupTitle: ({ title }: { title: string }) =>
        `${title} (experimental)`,
      autoInstallTitle: "Auto-instalar cuando sea necesario",
      autoInstallSubtitle:
        "Se instala en segundo plano cuando es necesario para un backend seleccionado (mejor esfuerzo).",
      autoUpdateTitle: "Auto-actualizar",
      autoUpdatePromptTitle: "Auto-actualizar",
      autoUpdatePromptBody:
        "Elige cÃ³mo debe gestionar Happier las actualizaciones de este instalable.",
      autoUpdateModes: {
        off: "Desactivado",
        notify: "Notificar",
        auto: "AutomÃ¡tico",
      },
    },
    daemon: "Demonio",
    status: "Estado",
    daemonStatus: {
      unknown: "Desconocido",
      stopped: "Detenido",
      likelyAlive: "Probablemente activo",
    },
    thisComputer: {
        notSetUp: 'Este ordenador aÃºn no estÃ¡ configurado.',
        connectedAs: ({ relay, account }: { relay: string; account: string }) => `Conectado a ${relay} como ${account}.`,
        cliTitle: 'LÃ­nea de comandos',
        cliManaged: ({ version }: { version: string }) => `Happier ${version}, instalado por esta app`,
        cliManagedOnChannel: ({ channel, version }: { channel: string; version: string }) => `CLI ${channel} ${version}, instalado por esta app`,
        cliChoiceManaged: 'Gestionada por Happier',
        cliChoiceOwn: ({ path }: { path: string }) => `La tuya â ${path}`,
        cliChoiceChange: 'Cambiar quiÃ©n gestiona la lÃ­nea de comandos',
        cliOldCopyTitle: 'LÃ­nea de comandos antigua',
        cliOldCopyRemove: ({ path, command }: { path: string; command: string }) => `Sigue instalada en ${path}. ElimÃ­nala con ${command}`,
        cliOldCopyPath: ({ path }: { path: string }) => `Sigue instalada en ${path}.`,
        cliChannelStable: 'Estable',
        cliChannelPreview: 'Preview',
        cliChannelDev: 'Dev',
        cliManagedUnknownVersion: 'Instalada por esta app',
        cliFromPath: ({ version, path }: { version: string; path: string }) => `${version} desde ${path}`,
        updateCliTitle: 'Actualizar la lÃ­nea de comandos',
        updateCliAvailable: ({ version }: { version: string }) => `Happier ${version} estÃ¡ disponible.`,
        updateCliKept: ({ version, command }: { version: string; command: string }) => `Happier ${version} estÃ¡ disponible. ActualÃ­zala con ${command}`,
        relayAccount: ({ account }: { account: string }) => `SesiÃ³n iniciada como ${account}`,
        updatingCli: 'Actualizando la lÃ­nea de comandos',
        cliNotManaged: 'Happier no instalÃ³ esta lÃ­nea de comandos, asÃ­ que no la sustituirÃ¡.',
        cliUpdateFailed: 'La actualizaciÃ³n no terminÃ³. IntÃ©ntalo de nuevo.',
        cliUpdateRestartNotConverged: 'La lÃ­nea de comandos se actualizÃ³, pero el servicio en segundo plano sigue ejecutando la versiÃ³n anterior. IntÃ©ntalo de nuevo.',
    },
    cliPath: {
      title: "Terminal",
      footer: "Happier Desktop solo modifica las entradas PATH que creÃ³; conserva las del instalador de shell.",
      cleanupTitle: "Eliminar componentes de Desktop",
      cleanupSubtitle: "Eliminar la lÃ­nea de comandos y los servicios propios de Desktop y salir.",
      cleanupConfirmTitle: "Â¿Eliminar los componentes de Desktop y salir?",
      cleanupConfirmBody: "Esto elimina los archivos de lÃ­nea de comandos, las entradas PATH y los servicios propios de Desktop cuando ninguna otra aplicaciÃ³n Desktop los necesita. Se conservan los componentes compartidos o instalados por ti, el historial de sesiones y los datos de la cuenta. Los servicios eliminados se detienen, lo que puede interrumpir las sesiones en curso y el acceso remoto.\n\nDesktop se cerrarÃ¡ tras la limpieza. DespuÃ©s elimina la aplicaciÃ³n con tu sistema operativo; en macOS o Linux portÃ¡til, elimina el paquete o archivo de la aplicaciÃ³n. Al abrir Desktop de nuevo, sus componentes pueden volver a instalarse.",
      cleanupConfirmAction: "Eliminar componentes y salir",
      cleanupBusy: "Eliminando componentes de Desktopâ¦",
      cleanupFailed: "La limpieza no terminÃ³. IntÃ©ntalo de nuevo.",
      cleanupQuitFailed: "La limpieza terminÃ³, pero Desktop no pudo cerrarse. Cierra la aplicaciÃ³n antes de eliminarla.",
      addTitle: "AÃ±adir happier al PATH",
      addSubtitle: "Haz que el comando happier estÃ© disponible en los terminales nuevos.",
      removeTitle: "Quitar happier del PATH",
      removeSubtitle: "Quita solo las entradas del PATH que Happier Desktop aÃ±adiÃ³.",
      added: "AÃ±adido. Abre un terminal nuevo para usar happier.",
      alreadyPresent: "happier ya estÃ¡ en tu PATH.",
      existingCommand: ({ path }: { path: string }) => `Otro happier en ${path} ya responde en tu terminal, asÃ­ que no se aÃ±adiÃ³ nada.`,
      removed: "Se quitaron las entradas del PATH que Happier Desktop habÃ­a aÃ±adido.",
      nothingToRemove: "Happier Desktop no ha aÃ±adido ninguna entrada al PATH.",
    },
    stopDaemon: "Detener daemon",
    stopDaemonConfirmTitle: "Â¿Detener daemon?",
    stopDaemonConfirmBody:
      "No podrÃ¡s crear nuevas sesiones en esta mÃ¡quina hasta que reinicies el daemon en tu computadora. Tus sesiones actuales seguirÃ¡n activas.",
    daemonStoppedTitle: "Daemon detenido",
    stopDaemonFailed:
      "No se pudo detener el daemon. Puede que no estÃ© en ejecuciÃ³n.",
    renameTitle: "Renombrar mÃ¡quina",
    renameDescription:
      "Dale a esta mÃ¡quina un nombre personalizado. DÃ©jalo vacÃ­o para usar el hostname predeterminado.",
      renamePlaceholder: "Ingresa el nombre de la mÃ¡quina",
      renamedSuccess: "MÃ¡quina renombrada correctamente",
      renameFailed: "No se pudo renombrar la mÃ¡quina",
      actions: {
        removeMachine: "Eliminar mÃ¡quina",
        removeMachineSubtitle:
          "Revoca esta mÃ¡quina y la elimina de tu cuenta.",
        removeMachineConfirmBody:
          "Esto revocarÃ¡ el acceso de esta mÃ¡quina (incluidas las claves de acceso y asignaciones de automatizaciÃ³n). Puedes volver a conectarla iniciando sesiÃ³n de nuevo desde el CLI.",
        removeMachineAlreadyRemoved:
          "Esta mÃ¡quina ya se ha eliminado de tu cuenta.",
      },
      replacementRepair: {
        replaceWithMachine: "Marcar como reemplazada",
        replaceWithMachineSubtitle: ({ machine }: { machine: string }) =>
          `Usar ${machine} como reemplazo de esta mÃ¡quina.`,
        chooseReplacementSubtitle: "Elige quÃ© mÃ¡quina reemplaza a esta.",
        pickerTitle: "Elegir mÃ¡quina de reemplazo",
        pickerCandidatesTitle: "MÃ¡quinas elegibles",
        confirmTitle: "Â¿Marcar mÃ¡quina como reemplazada?",
        confirmBody: ({ machine }: { machine: string }) =>
          `Los lanzamientos futuros y las sesiones antiguas de esta mÃ¡quina usarÃ¡n ${machine}.`,
        confirmAction: "Reemplazar",
        undo: "Deshacer reemplazo",
        undoSubtitle: ({ machine }: { machine: string }) =>
          `Esta mÃ¡quina estÃ¡ reemplazada actualmente por ${machine}.`,
        undoConfirmTitle: "Â¿Deshacer reemplazo de mÃ¡quina?",
        undoConfirmBody:
          "Esta mÃ¡quina volverÃ¡ a aparecer como destino de lanzamiento si estÃ¡ disponible.",
        undoAction: "Deshacer",
        error: "No se pudo actualizar el reemplazo de la mÃ¡quina.",
      },
      lastKnownPid: "Ãltimo PID conocido",
      lastKnownHttpPort: "Ãltimo puerto HTTP conocido",
      startedAt: "Iniciado en",
      cliVersion: "VersiÃ³n del CLI",
    daemonStateVersion: "VersiÃ³n del estado del daemon",
    activeSessions: ({ count }: { count: number }) =>
      `Sesiones activas (${count})`,
    machineGroup: "MÃ¡quina",
    host: "Host (servidor)",
    machineId: "ID de mÃ¡quina",
    username: "Nombre de usuario",
    homeDirectory: "Directorio principal",
    platform: "Plataforma",
    architecture: "Arquitectura",
    lastSeen: "Visto por Ãºltima vez",
    never: "Nunca",
    metadataVersion: "VersiÃ³n de metadatos",
    detectedClis: "CLI detectados",
    detectedCliDetected: "Detectado",
    detectedCliNotDetected: "No detectado",
    detectedCliUnknown: "Desconocido",
    detectedCliNotSupported: "No compatible (actualiza @happier-dev/cli)",
    untitledSession: "SesiÃ³n sin tÃ­tulo",
    back: "AtrÃ¡s",
    notFound: "MÃ¡quina no encontrada",
    unknownMachine: "mÃ¡quina desconocida",
    unknownPath: "ruta desconocida",
    previousSessionsTitle: "Sesiones anteriores (hasta las 5 mÃ¡s recientes)",
    tmux: {
      overrideTitle: "Sobrescribir el valor del perfil",
      overrideEnabledSubtitle: "Esta mÃ¡quina usa su propio host de terminal para las sesiones nuevas.",
      overrideDisabledSubtitle: "Las sesiones nuevas heredan el host de terminal de tu cuenta.",
      notDetectedSubtitle: "tmux no se detecta en esta mÃ¡quina.",
      notDetectedMessage:
        "tmux no se detecta en esta mÃ¡quina. Instala tmux y actualiza la detecciÃ³n.",
    },
    windows: {
      title: "Windows",
      remoteSessionConsoleTitle: "Mostrar consola para sesiones remotas",
      remoteSessionConsoleVisibleSubtitle:
        "Las sesiones remotas se abren en una ventana de consola visible en esta mÃ¡quina.",
      remoteSessionConsoleHiddenSubtitle:
        "Las sesiones remotas se inician ocultas para evitar ventanas que se abren/cierran.",
      remoteSessionConsoleUpdateFailed:
        "No se pudo actualizar la configuraciÃ³n de consola de sesiÃ³n en Windows.",
      remoteSessionModeTitle: "Modo de sesiÃ³n remota",
      remoteSessionModeOverrideTitle: "Anular el modo global de sesiÃ³n remota de Windows",
      remoteSessionModeOverrideEnabledSubtitle:
        "Esta mÃ¡quina usa su propio modo de sesiÃ³n remota de Windows.",
      remoteSessionModeOverrideDisabledSubtitle:
        "Esta mÃ¡quina sigue tu modo global de sesiÃ³n remota de Windows.",
      windowsTerminalUnavailableSuffix: "Windows Terminal no se detecta en esta mÃ¡quina.",
    },
  },

  message: {
    provenanceFrom: ({ source }: { source: string }) => `De ${source}`,
    provenanceSession: 'SesiÃ³n',
    sessionReferenceUnavailable: "SesiÃ³n no disponible",
    sessionReferenceOpen: ({ name }: { name: string }) => `Abrir la sesiÃ³n ${name}`,
    switchedToMode: ({ mode }: { mode: string }) => `Cambiado al modo ${mode}`,
    discarded: "Descartado",
    readAloudA11y: "Leer en voz alta",
    stopReadAloudA11y: "Detener la lectura en voz alta",
    readAloudFailed: "No se pudo leer este mensaje en voz alta. Revisa tu configuraciÃ³n de voz.",
    recoveredHistory: "Historial recuperado",
    unknownEvent: "Evento desconocido",
    contextCompactionStarted: "Compactando contexto...",
    contextCompactionCompleted: "Contexto compactado",
    contextCompactionFailed: "Error al compactar el contexto",
    contextCompactionCancelled: "CompactaciÃ³n de contexto cancelada",
    contextCompactionPaused: "Contexto compactado; envÃ­a un mensaje para continuar",
    usageLimitUntil: ({ time }: { time: string }) =>
      `LÃ­mite de uso alcanzado hasta ${time}`,
    connectedServiceDirectAccountSwitch: ({ provider, from, to }: { provider: string; from: string; to: string }) =>
      `Cuenta de ${provider} cambiada de ${from} a ${to}`,
    connectedServiceGroupAccountSwitch: ({ provider, group, from, to }: { provider: string; group: string; from: string; to: string }) =>
      `Grupo ${group} de ${provider} cambiado de ${from} a ${to}`,
    providerQuotaWait: ({ time }: { time: string }) =>
      `Esperando a que la cuota del proveedor se restablezca a las ${time}`,
    providerQuotaRecovered: "Cuota del proveedor recuperada",
    connectedServiceSwitchDeferred: "Cambio de cuenta aplazado hasta el lÃ­mite de turno",
    connectedServiceSwitchDeferredIdle: "Cambio de cuenta aplazado hasta que la sesiÃ³n estÃ© inactiva",
    connectedServiceSwitchDeferralCompleted: "Cambio de cuenta listo",
    connectedServiceSwitchDeferralCancelled: "Cambio de cuenta cancelado",
    connectedServiceSwitchDeferralSuperseded: "Cambio de cuenta reemplazado por uno mÃ¡s reciente",
    providerStateSharingDegraded: "ComparticiÃ³n de estado del proveedor aplicada parcialmente",
    connectedServiceRuntimeAuthRecoveryRecovered: "AutenticaciÃ³n del proveedor recuperada",
    connectedServiceRuntimeAuthRecoveryCancelled: "RecuperaciÃ³n de autenticaciÃ³n del proveedor cancelada",
        connectedServiceRuntimeAuthRecoveryStopped: "La recuperaciÃ³n del proveedor se detuvo; no se reintentarÃ¡ automÃ¡ticamente",
    runtimeConfigOutcomeAppliesBeforeNextMessage: "Se aplicarÃ¡ antes de tu prÃ³ximo mensaje",
    runtimeConfigOutcomeQueuedUntilReady: "En cola hasta que estÃ© listo",
    runtimeConfigOutcomeAlreadySet: "Ya estÃ¡ configurado",
    runtimeConfigOutcomeSessionMode: "Modo de sesiÃ³n",
    runtimeConfigOutcomeKeyModel: "Modelo",
    runtimeConfigOutcomeKeyFallbackModel: "Modelo alternativo",
    runtimeConfigOutcomeKeyPermissionMode: "Modo de permisos",
    runtimeConfigOutcomeKeyReasoningEffort: "Esfuerzo de razonamiento",
    runtimeConfigOutcomeKeyMaxThinkingTokens: "Presupuesto de razonamiento",
    runtimeConfigOutcomeKeyLaunchOption: "OpciÃ³n de inicio",
    runtimeConfigOutcomeRequiresRestart: "Requiere reinicio",
    runtimeConfigOutcomeRequiresInteractiveControl: "Requiere interacciÃ³n en la terminal",
    runtimeConfigOutcomeUnsupported: "No compatible",
    runtimeConfigOutcomeFailed: "No se pudo aplicar",
    unknownTime: "tiempo desconocido",
  },

  chatFooter: {
    permissionsTerminalOnly:
      "Los permisos se muestran solo en el terminal. Restablece o envÃ­a un mensaje para controlar desde la app.",
    sessionRunningLocally:
      "Esta sesiÃ³n se estÃ¡ ejecutando localmente en este ordenador. Puedes cambiar a remoto para controlarla desde la app.",
    sessionRunningLocallyAndRemotely:
      "Esta sesiÃ³n estÃ¡ conectada localmente y sigue siendo controlable desde la app.",
    switchingToRemote: "Cambiando al modo remotoâ¦",
    switchToRemote: "Cambiar a remoto",
    detachLocalTerminal: "Desconectar terminal",
    directSessionTakeoverAvailable:
      "Esta sesiÃ³n directa estÃ¡ disponible en tu mÃ¡quina. TÃ³mala en Happier para controlarla aquÃ­.",
    directSessionMachineOffline:
      "Esta sesiÃ³n directa no estÃ¡ disponible en este momento porque la mÃ¡quina estÃ¡ sin conexiÃ³n.",
    switchingToDirectTakeover: "Tomando esta sesiÃ³n directaâ¦",
    switchingToPersistedTakeover: "Tomando el control e importando esta sesiÃ³nâ¦",
    takeOverDirect: "Tomar control",
    takeOverPersist: "Tomar control + importar",
    directImportPreparing: "Preparando importaciÃ³nâ¦",
    directImportReading: "Leyendo historialâ¦",
    directImportImporting: "Importando historialâ¦",
    directImportStarting: "Iniciando sesiÃ³nâ¦",
    directImportConverting: "Finalizando toma de controlâ¦",
    directImportCancelling: "Deteniendo importaciÃ³nâ¦",
    directImportCancelled: "ImportaciÃ³n detenida. Tu historial se conserva; puedes reintentar.",
    directImportFailed: "La importaciÃ³n fallÃ³. Tu historial se conserva; puedes reintentar.",
    directImportStatusUnavailable: "Progreso no disponible. Reconecta o vuelve a comprobar.",
    directImportRequiresDaemonUpgrade: "Actualiza Happier en esta mÃ¡quina para importar sesiones con progreso y opciÃ³n de detener.",
    directImportStop: "Detener importaciÃ³n",
    directImportCount: ({ count }: { count: number }) => `${count} mensajes importados`,
    directImportCountWithTotal: ({ count, total }: { count: number; total: number }) => `${count} de ${total} mensajes importados`,
    directTakeoverDialogTitle: "Â¿Continuar esta sesiÃ³n directa en Happier?",
    directTakeoverDialogBody: "Elige cÃ³mo quieres que Happier tome el control. Directo sigue usando la transcripciÃ³n del proveedor. Importar lleva la transcripciÃ³n a Happier.",
    directTakeoverDialogDirectTitle: "Tomar control",
    directTakeoverDialogDirectBody: "Controla esta sesiÃ³n en Happier sin importar la transcripciÃ³n a Happier.",
    directTakeoverDialogPersistTitle: "Tomar control + importar",
    directTakeoverDialogPersistBody: "Importa la transcripciÃ³n a Happier y continÃºa con todas las funciones de una sesiÃ³n Happier.",
    directTakeoverDialogForceStopTitle: "Intentar detener primero el proceso local",
    directTakeoverDialogForceStopBody: "Happier encontrÃ³ un proceso local de confianza para esta sesiÃ³n. Activa esto si quieres que Happier lo detenga antes de tomar el control.",
    directTakeoverForceStopConfirmTitle: "Â¿Detener primero el proceso local?",
    directTakeoverForceStopConfirmBody: "Happier encontrÃ³ un proceso local de confianza para esta sesiÃ³n directa. Â¿Detenerlo antes de tomar el control aquÃ­?",
    directTakeoverForceStopConfirmAction: "Detener y tomar control",
  },

    codex: {
      // Codex permission dialog buttons
      permissions: {
        yesAlwaysAllowCommand: "SÃ­, permitir globalmente",
        yesForSession: "SÃ­, y no preguntar por esta sesiÃ³n",
        stop: "Detener",
        stopAndExplain: "Detener, y explicar quÃ© hacer",
      },
    },

    claude: {
      // Claude permission dialog buttons
      permissions: {
        yesAllowAllEdits: "SÃ­, permitir todas las ediciones durante esta sesiÃ³n",
        yesForTool: "SÃ­, no volver a preguntar para esta herramienta",
        yesForCommandPrefix:
          "SÃ­, no volver a preguntar para este prefijo de comando",
        yesForSubcommand: "SÃ­, no volver a preguntar para este subcomando",
        yesForCommandName: "SÃ­, permitir cualquier comando coincidente en esta sesiÃ³n",
        stop: "Detener",
        noTellClaude: "No, proporcionar comentarios",
      },
    },

  textSelection: {
    // Text selection screen
    selectText: "Seleccionar rango de texto",
    title: "Seleccionar texto",
    noTextProvided: "No se proporcionÃ³ texto",
    textNotFound: "Texto no encontrado o expirado",
    textCopied: "Texto copiado al portapapeles",
    failedToCopy: "Error al copiar el texto al portapapeles",
    noTextToCopy: "No hay texto disponible para copiar",
    failedToOpen: "No se pudo abrir la selecciÃ³n de texto. Intenta de nuevo.",
  },

    markdown: {
      // Markdown copy functionality
      codeCopied: "CÃ³digo copiado",
      copyFailed: "Error al copiar",
      mermaidRenderFailed: "Error al renderizar el diagrama mermaid",
      table: {
          open: "Abrir tabla",
          copyCsv: "Copiar como CSV",
          copyMarkdown: "Copiar como Markdown",
          csvLabel: "CSV",
          viewerTitle: "Tabla",
      },
      diffLabel: "Diferencias",
      codeLabel: "CÃ³digo",

      // Slash menu commands (Lane G)
      slash: {
          heading1: { label: 'Encabezado 1', description: 'Encabezado grande' },
          heading2: { label: 'Encabezado 2', description: 'Encabezado mediano' },
          heading3: { label: 'Encabezado 3', description: 'Encabezado pequeÃ±o' },
          bulletList: { label: 'Lista con viÃ±etas', description: 'Lista no ordenada' },
          orderedList: { label: 'Lista numerada', description: 'Lista ordenada' },
          taskList: { label: 'Lista de tareas', description: 'Lista con casillas' },
          blockquote: { label: 'Cita', description: 'Bloque de cita' },
          codeBlock: { label: 'Bloque de cÃ³digo', description: 'Bloque de cÃ³digo delimitado' },
          horizontalRule: { label: 'Divisor', description: 'LÃ­nea horizontal' },
          groups: { headings: 'Encabezados', lists: 'Listas', blocks: 'Bloques' },
      },

      // Link bubble (Lane H)
      linkBubble: {
          open: 'Abrir',
          edit: 'Editar',
          unlink: 'Desvincular',
          cancel: 'Cancelar',
          save: 'Guardar',
          inputPlaceholder: 'Pegar o escribir un enlaceâ¦',
      },
    },

    // Accessibility labels for the rich markdown editor formatting toolbar.
    markdownEditorToolbar: {
      bold: "Negrita",
      italic: "Cursiva",
      strikethrough: "Tachado",
      code: "CÃ³digo en linea",
      heading1: "Titulo 1",
      heading2: "Titulo 2",
      heading3: "Titulo 3",
      bulletList: "Lista con vinetas",
      orderedList: "Lista numerada",
      taskList: "Lista de tareas",
      blockquote: "Cita",
      codeBlock: "Bloque de codigo",
      horizontalRule: "Separador",
      openLink: "Abrir enlace",
      unlink: "Quitar enlace",
    },

    artifacts: {
    // Artifacts feature
    title: "Artefactos",
    countSingular: "1 artefacto",
    countPlural: ({ count }: { count: number }) => `${count} artefactos`,
    empty: "No hay artefactos aÃºn",
    emptyDescription: "Crea tu primer artefacto para comenzar",
    new: "Nuevo artefacto",
    edit: "Editar artefacto",
    delete: "Eliminar",
    updateError:
      "No se pudo actualizar el artefacto. Por favor, intenta de nuevo.",
    deleteError: "No se pudo eliminar el artefacto. Intenta de nuevo.",
    notFound: "Artefacto no encontrado",
    discardChanges: "Â¿Descartar cambios?",
    discardChangesDescription:
      "Tienes cambios sin guardar. Â¿EstÃ¡s seguro de que quieres descartarlos?",
    deleteConfirm: "Â¿Eliminar artefacto?",
    deleteConfirmDescription: "Esta acciÃ³n no se puede deshacer",
    noContent: "Sin contenido",
    untitled: "Sin tÃ­tulo",
    titleLabel: "TÃTULO",
    titlePlaceholder: "Ingresa un tÃ­tulo para tu artefacto",
    bodyLabel: "CONTENIDO",
    bodyPlaceholder: "Escribe tu contenido aquÃ­...",
    emptyFieldsError: "Por favor, ingresa un tÃ­tulo o contenido",
    createError: "No se pudo crear el artefacto. Por favor, intenta de nuevo.",
    save: "Guardar",
    saving: "Guardando...",
    loading: "Cargando artefactos...",
    error: "Error al cargar el artefacto",
  },

  friends: {
    // Friends feature
    title: "Amigos",
    sharedSessions: "Sesiones compartidas",
    noSharedSessions: "AÃºn no hay sesiones compartidas",
    manageFriends: "Administra tus amigos y conexiones",
    searchTitle: "Buscar amigos",
    pendingRequests: "Solicitudes de amistad",
    myFriends: "Mis amigos",
    noFriendsYet: "AÃºn no tienes amigos",
    findFriends: "Buscar amigos",
    remove: "Eliminar",
    pendingRequest: "Pendiente",
    sentOn: ({ date }: { date: string }) => `Enviado el ${date}`,
    accept: "Aceptar",
    reject: "Rechazar",
    addFriend: "Agregar amigo",
    alreadyFriends: "Ya son amigos",
    requestPending: "Solicitud pendiente",
    searchInstructions: "Ingresa un nombre de usuario para buscar amigos",
    searchPlaceholder: "Ingresa nombre de usuario...",
    searching: "Buscando...",
    userNotFound: "Usuario no encontrado",
    noUserFound: "No se encontrÃ³ ningÃºn usuario con ese nombre",
    checkUsername:
      "Por favor, verifica el nombre de usuario e intenta de nuevo",
    howToFind: "CÃ³mo encontrar amigos",
    findInstructions:
      "Busca amigos por su nombre de usuario. Dependiendo de tu servidor, puede que necesites conectar un proveedor o elegir un nombre de usuario para usar Amigos.",
    emptyTitle: "Sin actividad de amigos",
    emptyDescription: "AÃ±ade amigos para compartir sesiones y ver actividad aquÃ­.",
    activity: "Actividad",
    requestSent: "Â¡Solicitud de amistad enviada!",
    requestAccepted: "Â¡Solicitud de amistad aceptada!",
    requestRejected: "Solicitud de amistad rechazada",
    friendRemoved: "Amigo eliminado",
    confirmRemove: "Eliminar amigo",
    confirmRemoveMessage: "Â¿EstÃ¡s seguro de que quieres eliminar a este amigo?",
    cannotAddYourself: "No puedes enviarte una solicitud de amistad a ti mismo",
    bothMustHaveGithub:
      "Ambos usuarios deben tener conectado el proveedor requerido para ser amigos",
    status: {
      none: "No conectado",
      requested: "Solicitud enviada",
      pending: "Solicitud pendiente",
      friend: "Amigos",
      rejected: "Rechazada",
    },
    acceptRequest: "Aceptar solicitud",
    removeFriend: "Eliminar de amigos",
    removeFriendConfirm: ({ name }: { name: string }) =>
      `Â¿EstÃ¡s seguro de que quieres eliminar a ${name} de tus amigos?`,
    requestSentDescription: ({ name }: { name: string }) =>
      `Tu solicitud de amistad ha sido enviada a ${name}`,
    requestFriendship: "Solicitar amistad",
    cancelRequest: "Cancelar solicitud de amistad",
    cancelRequestConfirm: ({ name }: { name: string }) =>
      `Â¿Cancelar tu solicitud de amistad a ${name}?`,
    denyRequest: "Rechazar solicitud",
    nowFriendsWith: ({ name }: { name: string }) =>
      `Ahora eres amigo de ${name}`,
    disabled: "Amigos estÃ¡ desactivado en este servidor.",
    username: {
      required: "Elige un nombre de usuario para usar Amigos.",
      taken: "Ese nombre de usuario ya estÃ¡ en uso.",
      invalid: "Ese nombre de usuario no estÃ¡ permitido.",
      disabled:
        "Amigos con nombre de usuario no estÃ¡ habilitado en este servidor.",
      preferredNotAvailable:
        "Tu nombre de usuario preferido no estÃ¡ disponible en este servidor. Por favor, elige otro.",
      preferredNotAvailableWithLogin: ({ login }: { login: string }) =>
        `Tu nombre de usuario preferido @${login} no estÃ¡ disponible en este servidor. Por favor, elige otro.`,
    },
    githubGate: {
      title: "Conecta GitHub para usar Amigos",
      body: "Amigos usa nombres de usuario de GitHub para descubrir y compartir.",
      connect: "Conectar GitHub",
      notAvailable: "Â¿No estÃ¡ disponible?",
      notConfigured: "GitHub OAuth no estÃ¡ configurado en este servidor.",
    },
    providerGate: {
      title: ({ provider }: { provider: string }) =>
        `Conecta ${provider} para usar Amigos`,
      body: ({ provider }: { provider: string }) =>
        `Amigos usa nombres de usuario de ${provider} para descubrir y compartir.`,
      connect: ({ provider }: { provider: string }) => `Conectar ${provider}`,
      notAvailable: "Â¿No estÃ¡ disponible?",
      notConfigured: ({ provider }: { provider: string }) =>
        `${provider} OAuth no estÃ¡ configurado en este servidor.`,
    },
  },

  usage: {
    // Usage panel strings
    today: "Hoy",
    last7Days: "Ãltimos 7 dÃ­as",
    last30Days: "Ãltimos 30 dÃ­as",
    totalTokens: "Tokens totales",
    totalCost: "Costo total",
    tokens: "Tokens (IA)",
    cost: "Costo",
    usageOverTime: "Uso a lo largo del tiempo",
    byModel: "Por modelo",
    noData: "No hay datos de uso disponibles",
    errors: {
      notAuthenticated: "Necesitas iniciar sesiÃ³n para ver el uso.",
      failedToLoad: "No se pudo cargar el uso.",
    },
  },

  feed: {
    // Feed notifications for friend requests and acceptances
    friendRequestFrom: ({ name }: { name: string }) =>
      `${name} te enviÃ³ una solicitud de amistad`,
    friendRequestGeneric: "Nueva solicitud de amistad",
    friendAccepted: ({ name }: { name: string }) =>
      `Ahora eres amigo de ${name}`,
    friendAcceptedGeneric: "Solicitud de amistad aceptada",
  },

  secrets: {
    addTitle: "Nuevo secreto",
    savedTitle: "Secretos guardados",
    badgeReady: "Secreto",
    badgeRequired: "Se requiere secreto",
    missingForProfile: ({ env }: { env: string | null }) =>
      `Falta el secreto (${env ?? "secreto"}). ConfigÃºralo en la mÃ¡quina o selecciona/introduce un secreto.`,
    defaultForProfileTitle: "Secreto predeterminado",
    defineDefaultForProfileTitle:
      "Definir secreto predeterminado para este perfil",
    addSubtitle: "Agregar un secreto guardado",
    noneTitle: "Ninguna",
    noneSubtitle:
      "Usa el entorno de la mÃ¡quina o ingresa un secreto para esta sesiÃ³n",
    emptyTitle: "No hay secretos guardados",
    emptySubtitle:
      "Agrega uno para usar perfiles con secreto sin configurar variables de entorno en la mÃ¡quina.",
    savedHiddenSubtitle: "Guardada (valor oculto)",
    defaultLabel: "Predeterminada",
    fields: {
      name: "Nombre",
      value: "Valor",
    },
    placeholders: {
      nameExample: "p. ej., Work OpenAI",
      valueExample: "sk-...",
    },
    validation: {
      nameRequired: "El nombre es obligatorio.",
      valueRequired: "El valor es obligatorio.",
    },
    actions: {
      replace: "Reemplazar",
      replaceValue: "Reemplazar valor",
      setDefault: "Establecer como predeterminada",
      unsetDefault: "Quitar como predeterminada",
    },
    prompts: {
      renameTitle: "Renombrar secreto",
      renameDescription: "Actualiza el nombre descriptivo de este secreto.",
      replaceValueTitle: "Reemplazar valor del secreto",
      replaceValueDescription:
        "Pega el nuevo valor del secreto. Este valor no se mostrarÃ¡ de nuevo despuÃ©s de guardarlo.",
      deleteTitle: "Eliminar secreto",
      deleteConfirm: ({ name }: { name: string }) =>
        `Â¿Eliminar â${name}â? Esto no se puede deshacer.`,
    },
  },

  profiles: {
    // Profile management feature
    title: "Perfiles",
    subtitle: "Gestionar perfiles de variables de entorno para sesiones",
    sessionUses: ({ profile }: { profile: string }) =>
      `Esta sesiÃ³n usa: ${profile}`,
    profilesFixedPerSession:
      "Los perfiles son fijos por sesiÃ³n. Para usar un perfil diferente, inicia una nueva sesiÃ³n.",
    noProfile: "Sin Perfil",
    noProfileDescription: "Usar configuraciÃ³n de entorno predeterminada",
    defaultModel: "Modelo Predeterminado",
    addProfile: "Agregar Perfil",
    profileName: "Nombre del Perfil",
    enterName: "Ingrese el nombre del perfil",
    baseURL: "URL Base",
    authToken: "Token de AutenticaciÃ³n",
    enterToken: "Ingrese el token de autenticaciÃ³n",
    model: "Modelo",
    tmuxSession: "SesiÃ³n Tmux",
    enterTmuxSession: "Ingrese el nombre de la sesiÃ³n tmux",
    tmuxTempDir: "Directorio Temporal de Tmux",
    enterTmuxTempDir: "Ingrese la ruta del directorio temporal",
    tmuxUpdateEnvironment: "Actualizar entorno automÃ¡ticamente",
    nameRequired: "El nombre del perfil es requerido",
    invalidProfile: 'Revisa el nombre del perfil, las variables de entorno y los valores predeterminados antes de guardar.',
    deleteConfirm: ({ name }: { name: string }) =>
      `Â¿EstÃ¡s seguro de que quieres eliminar el perfil "${name}"?`,
    editProfile: "Editar Perfil",
    addProfileTitle: "Agregar Nuevo Perfil",
    builtIn: "Integrado",
    custom: "Personalizado",
    builtInSaveAsHint:
      "Guardar un perfil integrado crea un nuevo perfil personalizado.",
    builtInNames: {
      anthropic: "Anthropic (Predeterminado)",
      deepseek: "DeepSeek (Razonamiento)",
      zai: "Z.AI (GLM-4.6)",
      minimax: "MiniMax (M3.1 Flash)",
      minimaxCn: "MiniMax (M3.1 Flash, CN)",
      codex: "Codex (Predeterminado)",
      openai: "OpenAI (GPT-5)",
      azureOpenai: "Azure OpenAI",
      gemini: "Gemini (Predeterminado)",
      geminiApiKey: "Gemini (clave API)",
      geminiVertex: "Gemini (Vertex AI)",
    },
    groups: {
      favorites: "Favoritos",
      custom: "Tus perfiles",
      builtIn: "Perfiles integrados",
    },
    actions: {
      viewEnvironmentVariables: "Variables de entorno",
      addToFavorites: "Agregar a favoritos",
      removeFromFavorites: "Quitar de favoritos",
      editProfile: "Editar perfil",
      duplicateProfile: "Duplicar perfil",
      deleteProfile: "Eliminar perfil",
    },
    copySuffix: "(Copia)",
    duplicateName: "Ya existe un perfil con este nombre",
    setupInstructions: {
      title: "Instrucciones de configuraciÃ³n",
      viewCloudGuide: "Ver la guÃ­a oficial de configuraciÃ³n",
    },
    machineLogin: {
      title: "Se requiere iniciar sesiÃ³n en la mÃ¡quina",
      subtitle:
        "Este perfil depende de una cachÃ© de inicio de sesiÃ³n del CLI en la mÃ¡quina seleccionada.",
      status: {
        loggedIn: "SesiÃ³n iniciada",
        notLoggedIn: "No has iniciado sesiÃ³n",
      },
      claudeCode: {
        title: "Claude Code",
        instructions:
          "Ejecuta `claude` y luego escribe `/login` para iniciar sesiÃ³n.",
        warning:
          "Nota: establecer `ANTHROPIC_AUTH_TOKEN` sobrescribe el inicio de sesiÃ³n del CLI.",
      },
      codex: {
        title: "Codex",
        instructions: "Ejecuta `codex login` para iniciar sesiÃ³n.",
      },
      geminiCli: {
        title: "Gemini CLI",
        instructions: "Ejecuta `gemini auth` para iniciar sesiÃ³n.",
      },
    },
    requirements: {
      secretRequired: "Secreto",
      configured: "Configurada en la mÃ¡quina",
      notConfigured: "No configurada",
      checking: "Comprobandoâ¦",
      missingConfigForProfile: ({ env }: { env: string }) =>
        `Este perfil requiere que ${env} estÃ© configurado en la mÃ¡quina.`,
      modalTitle: "Se requiere secreto",
      modalBody:
        "Este perfil requiere un secreto.\n\nOpciones disponibles:\nâ¢ Usar entorno de la mÃ¡quina (recomendado)\nâ¢ Usar un secreto guardado en la configuraciÃ³n de la app\nâ¢ Ingresar un secreto solo para esta sesiÃ³n",
      sectionTitle: "Requisitos",
      sectionSubtitle:
        "Estos campos se usan para comprobar el estado y evitar fallos inesperados.",
      secretEnvVarPromptDescription:
        "Ingresa el nombre de la variable de entorno secreta requerida (p. ej., OPENAI_API_KEY).",
      modalHelpWithEnv: ({ env }: { env: string }) =>
        `Este perfil necesita ${env}. Elige una opciÃ³n abajo.`,
      modalHelpGeneric:
        "Este perfil necesita un secreto. Elige una opciÃ³n abajo.",
      chooseOptionTitle: "Elige una opciÃ³n",
      machineEnvStatus: {
        theMachine: "la mÃ¡quina",
        checkFor: ({ env }: { env: string }) => `Comprobar ${env}`,
        checking: ({ env }: { env: string }) => `Comprobando ${env}â¦`,
        found: ({ env, machine }: { env: string; machine: string }) =>
          `${env} encontrado en ${machine}`,
        notFound: ({ env, machine }: { env: string; machine: string }) =>
          `${env} no encontrado en ${machine}`,
      },
      machineEnvSubtitle: {
        checking: "Comprobando el entorno del daemonâ¦",
        found: "Encontrado en el entorno del daemon en la mÃ¡quina.",
        notFound:
          "ConfigÃºralo en el entorno del daemon en la mÃ¡quina y reinicia el daemon.",
      },
      options: {
        none: {
          title: "Ninguna",
          subtitle: "No requiere secreto ni inicio de sesiÃ³n por CLI.",
        },
        machineLogin: {
          subtitle:
            "Requiere iniciar sesiÃ³n mediante un CLI en la mÃ¡quina de destino.",
          longSubtitle:
            "Requiere haber iniciado sesiÃ³n mediante el CLI para el backend de IA que elijas en la mÃ¡quina de destino.",
        },
        useMachineEnvironment: {
          title: "Usar entorno de la mÃ¡quina",
          subtitleWithEnv: ({ env }: { env: string }) =>
            `Usar ${env} del entorno del daemon.`,
          subtitleGeneric: "Usar el secreto del entorno del daemon.",
        },
        useSavedSecret: {
          title: "Usar un secreto guardado",
          subtitle: "Selecciona (o agrega) un secreto guardado en la app.",
        },
        enterOnce: {
          title: "Ingresar un secreto",
          subtitle: "Pega un secreto solo para esta sesiÃ³n (no se guardarÃ¡).",
        },
      },
      secretEnvVar: {
        title: "Variable de entorno del secreto",
        subtitle:
          "Ingresa el nombre de la variable de entorno que este proveedor espera para su secreto (p. ej., OPENAI_API_KEY).",
        label: "Nombre de la variable de entorno",
      },
      sections: {
        machineEnvironment: "Entorno de la mÃ¡quina",
        useOnceTitle: "Usar una vez",
        useOnceLabel: "Ingresa un secreto",
        useOnceFooter: "Pega un secreto solo para esta sesiÃ³n. No se guardarÃ¡.",
      },
      actions: {
        useMachineEnvironment: {
          subtitle: "Comenzar con la clave ya presente en la mÃ¡quina.",
        },
        useOnceButton: "Usar una vez (solo sesiÃ³n)",
      },
    },
    defaultPermissionMode: {
      title: "Modo de permisos predeterminado",
      descriptions: {
        default: "Pedir permisos",
        acceptEdits: "Aprobar ediciones automÃ¡ticamente",
        plan: "Planificar antes de ejecutar",
        bypassPermissions: "Omitir todos los permisos",
      },
    },
    defaultBackend: {
        title: 'Backend de IA predeterminado',
        footer: 'Inicia nuevas sesiones en este backend cuando el perfil estÃ¡ seleccionado y no se elige otro backend.',
        noneTitle: 'Sin predeterminado',
        noneSubtitle: 'Happier elige el backend como de costumbre.',
        selectedSubtitle: 'Se usa al iniciar una sesiÃ³n con este perfil.',
    },
    defaultPermissions: {
      title: "Permisos predeterminados",
      footer:
        "Sobrescribe los permisos predeterminados a nivel de cuenta para nuevas sesiones cuando se selecciona este perfil.",
      accountDefaultSubtitle: ({ label }: { label: string }) =>
        `Predeterminado de la cuenta: ${label}`,
      useAccountDefault: "Usar predeterminado de la cuenta",
      currently: ({ label }: { label: string }) => `Actualmente: ${label}`,
    },
    defaultStorage: {
      title: 'Tipo de sesiÃ³n predeterminado',
      footer: 'Anula el tipo de sesiÃ³n predeterminado Happier/directo de la cuenta para las nuevas sesiones cuando se selecciona este perfil.',
      accountDefaultSubtitle: ({ label }: { label: string }) => `Predeterminado de la cuenta: ${label}`,
      useAccountDefault: 'Usar el valor predeterminado de la cuenta',
      currently: ({ label }: { label: string }) => `Actualmente: ${label}`,
    },
    aiBackend: {
      title: "Backend de IA",
      selectAtLeastOneError: "Selecciona al menos un backend de IA.",
      claudeSubtitle: "CLI de Claude",
      codexSubtitle: "CLI de Codex",
      opencodeSubtitle: "CLI de OpenCode",
      geminiSubtitleExperimental: "CLI de Gemini (experimental)",
      auggieSubtitle: "CLI de Auggie",
      qwenSubtitleExperimental: "CLI de Qwen Code (experimental)",
      kimiSubtitleExperimental: "CLI de Kimi Code (experimental)",
      kiloSubtitleExperimental: "CLI de Kilo (experimental)",
      kiroSubtitleExperimental: "CLI de Kiro (experimental)",
      devinSubtitleExperimental: "CLI de Devin (experimental)",
      agySubtitleExperimental: "CLI de Antigravity (experimental)",
      fxSubtitleExperimental: "CLI de FX (experimental)",
      droidSubtitleExperimental: "CLI de Factory Droid (experimental)",
      codebuddySubtitleExperimental: "CLI de CodeBuddy Code (experimental)",
      customAcpSubtitleExperimental: "CLI de ACP personalizado (experimental)",
      grokSubtitleExperimental: "CLI de Grok Build (experimental)",
      piSubtitleExperimental: "CLI de Pi (experimental)",
      copilotSubtitleExperimental: "GitHub Copilot CLI (en pruebas)",
      cursorSubtitleExperimental: "Cursor Agent CLI (en pruebas)",
    },
    tmux: {
      title: "Tmux",
      spawnSessionsTitle: "Iniciar sesiones en Tmux",
      spawnSessionsEnabledSubtitle:
        "Las sesiones se abren en nuevas ventanas de tmux.",
      spawnSessionsDisabledSubtitle:
        "Las sesiones se abren en una shell normal (sin integraciÃ³n con tmux)",
      isolatedServerTitle: "Servidor tmux aislado",
      isolatedServerEnabledSubtitle:
        "Inicia sesiones en un servidor tmux aislado (recomendado).",
      isolatedServerDisabledSubtitle:
        "Inicia sesiones en tu servidor tmux predeterminado.",
      sessionNamePlaceholder: "VacÃ­o = sesiÃ³n actual/mÃ¡s reciente",
      tempDirPlaceholder: "Dejar vacÃ­o para generar automÃ¡ticamente",
    },
    previewMachine: {
      title: "Vista previa de la mÃ¡quina",
      itemTitle: "MÃ¡quina de vista previa para variables de entorno",
      selectMachine: "Seleccionar mÃ¡quina",
      resolveSubtitle:
        "Se usa solo para previsualizar los valores resueltos abajo (no cambia lo que se guarda).",
      selectSubtitle:
        "Selecciona una mÃ¡quina para previsualizar los valores resueltos abajo.",
    },
    environmentVariables: {
      title: "Variables de entorno",
      addVariable: "AÃ±adir variable",
      namePlaceholder: "Nombre de variable (p. ej., MY_CUSTOM_VAR)",
      valuePlaceholder: "Valor (p. ej., mi-valor o ${MY_VAR})",
      validation: {
        nameRequired: "Introduce un nombre de variable.",
        invalidNameFormat:
          "Los nombres de variables deben ser letras mayÃºsculas, nÃºmeros y guiones bajos, y no pueden empezar por un nÃºmero.",
        duplicateName: "Esa variable ya existe.",
      },
      card: {
        valueLabel: "Valor:",
        fallbackValueLabel: "Valor de respaldo:",
        valueInputPlaceholder: "Valor",
        defaultValueInputPlaceholder: "Valor predeterminado",
        fallbackDisabledForVault:
          "Los valores de respaldo estÃ¡n deshabilitados al usar el almacÃ©n de secretos.",
        secretNotRetrieved: "Valor secreto: no se recupera por seguridad",
        secretToggleLabel: "Ocultar el valor en la UI",
        secretToggleSubtitle:
          "Oculta el valor en la UI y evita obtenerlo de la mÃ¡quina para la vista previa.",
        secretToggleEnforcedByDaemon: "Impuesto por el daemon",
        secretToggleEnforcedByVault: "Impuesto por el almacÃ©n de secretos",
        secretToggleResetToAuto: "Restablecer a automÃ¡tico",
        requirementRequiredLabel: "Obligatorio",
        requirementRequiredSubtitle:
          "Bloquea la creaciÃ³n de la sesiÃ³n si falta la variable.",
        requirementUseVaultLabel: "Usar almacÃ©n de secretos",
        requirementUseVaultSubtitle:
          "Usar un secreto guardado (sin valores de respaldo).",
        defaultSecretLabel: "Secreto predeterminado",
        overridingDefault: ({ expectedValue }: { expectedValue: string }) =>
          `Sobrescribiendo el valor documentado: ${expectedValue}`,
        useMachineEnvToggle: "Usar valor del entorno de la mÃ¡quina",
        resolvedOnSessionStart:
          "Se resuelve al iniciar la sesiÃ³n en la mÃ¡quina seleccionada.",
        sourceVariableLabel: "Variable de origen",
        sourceVariablePlaceholder:
          "Nombre de variable de origen (p. ej., Z_AI_MODEL)",
        checkingMachine: ({ machine }: { machine: string }) =>
          `Verificando ${machine}...`,
        emptyOnMachine: ({ machine }: { machine: string }) =>
          `VacÃ­o en ${machine}`,
        emptyOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `VacÃ­o en ${machine} (usando respaldo)`,
        notFoundOnMachine: ({ machine }: { machine: string }) =>
          `No encontrado en ${machine}`,
        notFoundOnMachineUsingFallback: ({ machine }: { machine: string }) =>
          `No encontrado en ${machine} (usando respaldo)`,
        valueFoundOnMachine: ({ machine }: { machine: string }) =>
          `Valor encontrado en ${machine}`,
        differsFromDocumented: ({ expectedValue }: { expectedValue: string }) =>
          `Difiere del valor documentado: ${expectedValue}`,
      },
      preview: {
        secretValueHidden: ({ value }: { value: string }) =>
          `${value} - oculto por seguridad`,
        hiddenValue: "***oculto***",
        emptyValue: "(vacÃ­o)",
        sessionWillReceive: ({
          name,
          value,
        }: {
          name: string;
          value: string;
        }) => `La sesiÃ³n recibirÃ¡: ${name} = ${value}`,
      },
      previewModal: {
        titleWithProfile: ({ profileName }: { profileName: string }) =>
          `Vars de entorno Â· ${profileName}`,
        descriptionPrefix:
          "Estas variables de entorno se envÃ­an al iniciar la sesiÃ³n. Los valores se resuelven usando el daemon en",
        descriptionFallbackMachine: "la mÃ¡quina seleccionada",
        descriptionSuffix: ".",
        emptyMessage:
          "No hay variables de entorno configuradas para este perfil.",
        checkingSuffix: "(verificandoâ¦)",
        detail: {
          fixed: "Fijo",
          machine: "MÃ¡quina",
          checking: "Verificando",
          fallback: "Respaldo",
          missing: "Falta",
        },
      },
    },
    delete: {
      title: "Eliminar Perfil",
      message: ({ name }: { name: string }) =>
        `Â¿EstÃ¡s seguro de que quieres eliminar "${name}"? Esta acciÃ³n no se puede deshacer.`,
      confirm: "Eliminar",
      cancel: "Cancelar",
    },
  },
} as const;

export type TranslationsEs = typeof es;
