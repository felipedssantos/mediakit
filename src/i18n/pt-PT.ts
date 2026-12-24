import type { Translations } from "./pt-BR";

export const ptPT: Translations = {
  common: {
    appName: "MediaKit",
    backHome: "Início",
    errorStamp: "Erro",
    reasonStamp: "Motivo",
    choose: "Escolher pasta",
    cancel: "Cancelar",
    retry: "Tentar novamente",
    openFolder: "Abrir pasta",
    openFile: "Abrir ficheiro",
    remove: "Remover",
    delete: "Eliminar",
    copy: "Copiar",
    copied: "Copiado",
    save: "Guardar",
    saving: "A guardar",
    emptyQueue: "Nenhum ficheiro na fila",
    queuing: "A preparar...",
    start: "Iniciar",
    clearAll: "Limpar lista",
    recommended: "Recomendado",
    advancedOptions: "Opções avançadas",
    advancedHint: "Ajuste formato técnico, resolução e velocidade se precisar.",
    originalSize: "tamanho original",
    sameAsInputDir: "Mesma pasta do ficheiro original",
    outputDirLabel: "Onde guardar",
    qualityLabel: "Qualidade",
    qualityHigh: "Alta qualidade",
    qualityBalanced: "Equilibrado",
    qualitySmaller: "Ficheiro menor",
    concurrencyLabel: "Ficheiros ao mesmo tempo",
    stepAdjustments: "Onde guardar e qualidade",
    removeItem: (name: string) => `Remover ${name}`,
    filesCount: (count: number) => `${count} ficheiro${count === 1 ? "" : "s"}`,
  },
  theme: {
    lightLabel: "Modo claro",
    darkLabel: "Modo escuro",
    toggleToLight: "Mudar para modo claro",
    toggleToDark: "Mudar para modo escuro",
  },
  sidebar: {
    ariaLabel: "Navegação principal",
    home: "Início",
    groupVideos: "Vídeos",
    groupImages: "Imagens",
    groupInternet: "Internet",
    groupCaptures: "Capturas",
    activeJobs: (count: number) => `${count} em curso`,
    allReady: "Tudo pronto",
    gpuActive: "GPU ativa",
    cpuMode: "Processamento local (CPU)",
  },
  qualitySimple: {
    smaller: "Menor tamanho",
    smallerHint: "Ideal para WhatsApp e e-mail",
    balanced: "Equilibrado",
    balancedHint: "Bom tamanho sem perder nitidez",
    high: "Máxima qualidade",
    highHint: "Aspeto quase idêntico ao original",
  },
  boardStatus: {
    queued: "Na fila",
    running: "A processar",
    finalizing: "A finalizar",
    completed: "Concluído",
    failed: "Falhou",
    cancelled: "Cancelado",
  },
  titleBar: {
    minimize: "Minimizar",
    maximize: "Maximizar",
    restore: "Restaurar",
    closeToTray: "Minimizar para a área de notificação",
    settings: "Definições",
  },
  home: {
    badge: "Estúdio local pronto · Sem envio para a nuvem",
    greeting: "O que pretende fazer hoje?",
    subtitle:
      "Escolha uma ferramenta abaixo. Tudo acontece diretamente no seu computador, sem enviar ficheiros para a internet.",
    privacyLabel: "Privacidade",
    privacyValue: "100% Offline",
    engineLabel: "Motor",
    engineGpu: "Modo GPU",
    engineCpu: "Modo CPU",
    queueLabel: "Fila",
    queueActive: (count: number) => `${count} ativos`,
    queueIdle: "Livre",
    toolsAriaLabel: "Ferramentas disponíveis",
    openTool: "Abrir ferramenta",
    featureBatchTitle: "Vários de uma vez",
    featureBatchDetail: "Arraste uma pasta ou lote inteiro para a fila.",
    featureSafeTitle: "Originais preservados",
    featureSafeDetail:
      "Criamos sempre uma cópia nova sem apagar o seu ficheiro.",
    featureLimitsTitle: "Sem limites",
    featureLimitsDetail:
      "Sem marca d'água, sem registo e sem limite de tamanho.",
    tools: [
      {
        id: "video_compress" as const,
        name: "Comprimir vídeo",
        tag: "MP4 · MKV · MOV",
        detail:
          "Diminua o tamanho do ficheiro para enviar no WhatsApp ou libertar espaço, mantendo boa imagem.",
      },
      {
        id: "video_convert" as const,
        name: "Converter vídeo",
        tag: "MP4 · WebM · MP3",
        detail:
          "Mude o formato do vídeo para abrir em qualquer telemóvel ou TV, ou extraia apenas o áudio.",
      },
      {
        id: "image_compress" as const,
        name: "Comprimir imagens",
        tag: "JPG · PNG · WebP",
        detail:
          "Reduza o tamanho das fotografias sem perder nitidez, ideal para sites, e-mails e envios rápidos.",
      },
      {
        id: "image_convert" as const,
        name: "Converter imagens",
        tag: "JPG · PNG · WebP · TIFF",
        detail:
          "Transforme fotografias HEIC, WebP ou PNG para o formato de que precisa em segundos.",
      },
      {
        id: "youtube" as const,
        name: "Transferir vídeo",
        tag: "YouTube · Vimeo",
        detail:
          "Cole ligações de vídeos da internet para transferir o vídeo completo ou só o áudio em MP3.",
      },
      {
        id: "image_download" as const,
        name: "Transferir imagens",
        tag: "Instagram · Pinterest · Web",
        detail:
          "Cole o URL de uma publicação ou página, escolha as imagens e guarde no original ou comprimidas.",
      },
      {
        id: "screenshot" as const,
        name: "Captura de ecrã",
        tag: "Captura rápida",
        detail:
          "Prima Print Screen em qualquer ecrã para recortar, anotar, copiar ou guardar.",
      },
    ],
  },
  dropZone: {
    defaultTitle: "Arraste os seus vídeos para aqui",
    defaultHint:
      "Ou clique aqui para escolher um ou vários ficheiros do computador.",
    probingTitle: "A ler informações dos ficheiros...",
    probingHint: "A verificar duração, resolução e tamanho de cada vídeo.",
  },
  converter: {
    stepsAriaLabel: "Etapas do processo",
    stepFiles: "Ficheiros",
    stepGoal: "Objetivo",
    stepStart: "Iniciar",
    compressTitle: "Comprimir vídeo",
    convertTitle: "Converter vídeo",
    compressDetail: "Escolha os vídeos, defina o objetivo e clique em iniciar",
    convertDetail: "Mude o formato do ficheiro ou extraia apenas o som",
    stepChooseFiles: "Escolha os vídeos",
    dropTitle: "Arraste os seus vídeos para aqui",
    dropCompressHint:
      "Aceita MP4, MKV, MOV, AVI e WebM. Clique para escolher um ou vários.",
    dropConvertHint:
      "Aceita MP4, MKV, MOV, AVI e WebM. Clique para escolher um ou vários.",
    selectedTitle: "Vídeos selecionados",
    noneSelected: "Nenhum vídeo selecionado ainda.",
    stepPreset: "O que pretende fazer?",
    saveAudioAs: "Guardar o áudio como",
    convertTo: "Converter para",
    startSingleCompress: "Comprimir 1 vídeo",
    startManyCompress: (count: number) => `Comprimir ${count} vídeos`,
    startSingleConvert: "Converter 1 vídeo",
    startManyConvert: (count: number) => `Converter ${count} vídeos`,
    startMany: (count: number) => `Iniciar ${count} vídeos`,
    startHint: "Adicione pelo menos um vídeo acima para ativar o botão.",
    queueCompressTitle: "Fila de compressão",
    queueConvertTitle: "Fila de conversão",
    queueCompressEmpty:
      "Quando iniciar, cada vídeo aparece aqui com o progresso em tempo real.",
    queueConvertEmpty:
      "Quando iniciar, cada vídeo aparece aqui com o progresso em tempo real.",
    totalSizeSuffix: "no total",
  },
  imageConverter: {
    compressTitle: "Comprimir imagens",
    convertTitle: "Converter imagens",
    compressDetail: "Reduza o tamanho das suas fotografias mantendo bom aspeto",
    convertDetail: "Mude o formato para JPEG, PNG, WebP, BMP ou TIFF",
    stepChooseFiles: "Escolha as imagens",
    dropTitle: "Arraste as suas imagens para aqui",
    dropCompressHint:
      "JPG, PNG, WebP, GIF, BMP, TIFF, HEIC e AVIF. Clique para selecionar.",
    dropConvertHint:
      "JPG, PNG, WebP, GIF, BMP, TIFF, HEIC e AVIF. Clique para selecionar.",
    dropProbingHint: "A verificar tamanho e dimensões de cada imagem.",
    selectedTitle: "Imagens selecionadas",
    noneSelected: "Nenhuma imagem selecionada ainda.",
    stepCompressPreset: "O que pretende fazer?",
    stepConvertPreset: "Converter para",
    startSingleCompress: "Comprimir 1 imagem",
    startManyCompress: (count: number) => `Comprimir ${count} imagens`,
    startSingleConvert: "Converter 1 imagem",
    startManyConvert: (count: number) => `Converter ${count} imagens`,
    startMany: (count: number) => `Iniciar ${count} imagens`,
    startHint: "Adicione pelo menos uma imagem acima para ativar o botão.",
    queueCompressTitle: "Fila de compressão",
    queueConvertTitle: "Fila de conversão",
    queueCompressEmpty:
      "Quando iniciar, cada imagem aparece aqui com o progresso em tempo real.",
    queueConvertEmpty:
      "Quando iniciar, cada imagem aparece aqui com o progresso em tempo real.",
    noImagesRecognized:
      "Nenhuma imagem reconhecida. Use JPG, PNG, WebP, GIF, BMP, TIFF, HEIC ou AVIF.",
    ignoredFiles: (skipped: number) =>
      `${skipped} ficheiro${skipped === 1 ? "" : "s"} ignorado${skipped === 1 ? "" : "s"} — só entram imagens nesta fila.`,
  },
  outputSettings: {
    resolutionLabel: "Tamanho da imagem (resolução)",
    maxSizeLabel: "Largura máxima",
    codecLabel: "Padrão de vídeo (codec)",
    formatLabel: "Formato final",
    nvidiaLabel: "Acelerar com placa gráfica (GPU)",
    nvidiaUnsupportedFormat:
      "Este formato não usa aceleração da placa gráfica.",
    nvidiaPresetLocked:
      "Esta opção já utiliza a placa gráfica automaticamente.",
    nvidiaAvailable: "Converte mais rápido usando a placa gráfica.",
    nvidiaUnavailable: "Nenhuma GPU compatível encontrada.",
    audioConcurrencyHint:
      "Números maiores terminam a fila mais depressa, mas consomem mais recursos do computador.",
    losslessHint:
      "PNG, BMP e TIFF não perdem qualidade, pelo que o ajuste de compressão não se aplica e o ficheiro pode ficar maior.",
    fixedCodecWebm: "VP9 + Opus (padrão exigido pelo WebM)",
    fixedCodecAvi: "MPEG-4 + MP3 (padrão exigido pelo AVI)",
    resOriginal: "Manter original",
    res1080p: "1080p (Full HD)",
    res720p: "720p (HD)",
    res480p: "480p (ficheiro menor)",
    imgMax1920: "Até 1920 px",
    imgMax1280: "Até 1280 px",
    imgMax800: "Até 800 px",
    codecH264: "H.264 (abre em qualquer lado)",
    codecHevc: "H.265 (ficheiro menor)",
    fmtJpeg: "JPEG (mais compatível)",
    fmtWebp: "WebP (ficheiro menor)",
    fmtPng: "PNG (sem perda)",
    fmtBmp: "BMP (sem compressão)",
    fmtTiff: "TIFF (impressão)",
  },
  youtube: {
    stepsAriaLabel: "Etapas da transferência",
    stepLinksLabel: "Ligações",
    stepFormatLabel: "Formato",
    stepDownloadLabel: "Transferir",
    title: "Transferir vídeo",
    detail:
      "Cole uma ou várias ligações para transferir o vídeo completo ou apenas o áudio",
    stepLinks: "Cole as ligações",
    placeholder: "https://www.youtube.com/watch?v=...\nhttps://vimeo.com/...",
    pasteClipboard: "Colar ligação",
    searching: "A procurar",
    searchingButton: "A procurar...",
    searchSingle: "Procurar vídeo",
    searchMany: (count: number) => `Procurar ${count} ligações`,
    linksInList: (count: number) =>
      `${count} ligaç${count === 1 ? "ão" : "ões"} na lista`,
    cookiesHint:
      "Uma ligação por linha — a procura começa automaticamente ao colar. Se o site pedir sessão, entre primeiro no Chrome, Edge ou Firefox.",
    readyListTitle: "Prontos para transferir",
    probeStatusTitle: "Vídeo encontrado",
    readyBadge: "Pronto",
    removeLink: "Remover ligação",
    stepMode: "Como pretende guardar?",
    modeVideo: "Vídeo completo",
    modeVideoDetail: "Imagem e som, pronto a ver.",
    modeAudio: "Só o áudio",
    modeAudioDetail: "Apenas o som, como música ou podcast.",
    videoQualityLabel: "Qualidade do vídeo",
    videoQualityHint:
      "Qualidades menores geram ficheiros menores e transferem mais depressa.",
    qualityBest: "Melhor disponível",
    quality1080: "Até 1080p (Full HD)",
    quality720: "Até 720p (HD)",
    quality480: "Até 480p (ficheiro menor)",
    audioFormatLabel: "Formato do áudio",
    audioFormatHint:
      "Na dúvida, escolha MP3 — funciona no telemóvel, no carro e no computador.",
    audioM4a: "M4A (boa qualidade)",
    audioMp3: "MP3 (abre em qualquer lado)",
    windowsVideosDir: "Pasta Vídeos do sistema",
    batchDirHint: "Todos os ficheiros desta fila serão guardados nesta pasta.",
    dubbingTracksLabel: "Faixas de dobragem (YouTube)",
    dubbingTracksHint: "Escolha que idiomas de áudio incluir no MP4.",
    dubbingSelectTracks: "Idiomas selecionados",
    dubbingSelectAll: "Selecionar todas",
    dubbingOriginalOnly: "Só original",
    dubbingOriginalBadge: "Original",
    dubbingCountBadge: (selected: number, total: number) =>
      `${selected}/${total}`,
    downloadSingle: "Transferir vídeo",
    downloadMany: (count: number) => `Transferir ${count} vídeos`,
    downloadHint:
      "Cole uma ligação válida acima. O botão ativa assim que o vídeo for carregado.",
    queueTitle: "Fila de transferências",
    queueEmpty:
      "Cada transferência aparece aqui com o progresso em tempo real. Pode cancelar quando quiser.",
    cardDownloading: "A transferir",
    cardFinalizingSpeed: "a juntar ficheiro",
    cardAudioDetail: (fmt: string) => `Áudio ${fmt}`,
    cardVideoDetail: (quality: string) =>
      `Vídeo ${quality === "best" ? "melhor disponível" : quality}`,
    errNoLinks: "Cole uma ou mais ligações para continuar.",
    errProbeFirst:
      "Primeiro aguarde ou clique em Procurar para carregar as ligações.",
    errNoDir: "Escolha uma pasta para guardar os ficheiros.",
  },
  screenshot: {
    title: "Captura de ecrã",
    detail: "Prima Print Screen para capturar, anotar, copiar ou guardar",
    stepHow: "Como fazer uma captura",
    howPart1: "Prima",
    howKey: "Print Screen",
    howPart2:
      "em qualquer lado. Na sobreposição, anote se quiser e copie ou guarde. Cada captura entra nesta lista.",
    howHint:
      "Copiar e guardar na sobreposição não apaga o histórico. O ficheiro fica na app para reabrir depois.",
    stepDir: "Pasta de destino",
    windowsPicturesDir: "Pasta Imagens do sistema",
    dirHint:
      "Guardar na sobreposição e nesta página envia o ficheiro para esta pasta.",
    stepHistory: "Capturas feitas",
    emptyHistory: "Ainda não há capturas. Use Print Screen para capturar.",
    selectedAlt: "Captura selecionada",
    deleteDialogTitle: "Eliminar captura",
    deleteDialogBody:
      "Esta captura sai da lista e não dá para desfazer. Pretende eliminar mesmo?",
    toastCopied: "Imagem copiada para a área de transferência",
    captureNow: "Capturar agora",
  },
  snip: {
    toolFullscreen: "Ecrã inteiro",
    toolSelect: "Ajustar",
    toolPen: "Caneta",
    toolArrow: "Seta",
    toolRect: "Retângulo",
    toolEllipse: "Elipse",
    toolText: "Texto",
    toolPixelate: "Mosaico",
    toolReselect: "Nova seleção",
    hintSelecting:
      "Passe o rato numa janela ou borda · Clique para editar · Arraste para área livre · Esc cancela",
  },
  settings: {
    title: "Definições",
    detail:
      "Ajuste aparência, pastas predefinidas e predefinições para a app abrir ao seu gosto.",
    resetDefaults: "Repor predefinições",
    resetDone: "Definições repostas para os valores iniciais.",
    appearanceTitle: "Aparência",
    appearanceDetail: "Escolha o tema visual e o idioma da aplicação.",
    themeLabel: "Tema da app",
    languageLabel: "Idioma",
    foldersTitle: "Pastas predefinidas",
    foldersDetail:
      "Defina onde os ficheiros processados e transferências serão guardados automaticamente.",
    mediaDirLabel: "Vídeos e imagens processados",
    youtubeDirLabel: "Transferências de vídeo",
    youtubeDirPlaceholder: "Pasta Transferências do sistema",
    useOriginalDir: "Usar pasta original",
    useSystemDownloads: "Usar Transferências do sistema",
    videoTitle: "Predefinições de vídeo",
    videoDetail:
      "Valores iniciais usados ao abrir as ferramentas de compressão e conversão de vídeo.",
    videoCompressPresetLabel: "Modo predefinido ao comprimir",
    videoConvertFormatLabel: "Formato predefinido ao converter",
    audioExtractFormatLabel: "Formato predefinido ao extrair áudio",
    preferGpuLabel: "Usar GPU por defeito",
    preferGpuHint:
      "Acelera a conversão quando uma placa compatível está disponível.",
    gpuUnavailableHint: "Nenhuma GPU compatível detetada neste PC.",
    imageTitle: "Predefinições de imagem",
    imageDetail:
      "Valores iniciais usados ao abrir as ferramentas de compressão e conversão de imagem.",
    imageCompressPresetLabel: "Modo predefinido ao comprimir",
    imageConvertFormatLabel: "Formato predefinido ao converter",
    youtubeTitle: "Predefinições de transferência",
    youtubeDetail: "Opções iniciais ao abrir o descarregador de vídeos.",
    youtubeModeLabel: "Modo predefinido",
    youtubeModeVideo: "Vídeo (MP4)",
    youtubeModeAudio: "Apenas áudio",
    youtubeQualityLabel: "Qualidade predefinida de vídeo",
    youtubeQualityBest: "Melhor disponível",
    youtubeAudioFormatLabel: "Formato predefinido de áudio",
    performanceTitle: "Desempenho",
    performanceDetail:
      "Controle quantas conversões podem correr ao mesmo tempo na fila.",
  },
  presets: {
    compress_web: {
      label: "Comprimir para enviar",
      description:
        "Deixa o ficheiro bem menor, com uma ligeira perda de qualidade.",
      bestFor: "Bom para WhatsApp, e-mail e envio rápido",
    },
    compress_quality: {
      label: "Comprimir com qualidade",
      description:
        "Reduz bastante o tamanho quase sem perder qualidade visual.",
      bestFor: "Bom para guardar vídeos importantes a ocupar pouco espaço",
    },
    convert_mp4: {
      label: "Converter o vídeo",
      description: "Muda o tipo de ficheiro: MP4, MKV, MOV, WebM ou AVI.",
      bestFor:
        "Bom quando o vídeo não abre nalgum programa ou precisa de outro formato",
    },
    extract_audio: {
      label: "Extrair só o áudio",
      description: "Gera um ficheiro de áudio (.m4a), sem a parte do vídeo.",
      bestFor: "Bom para guardar música, podcast ou uma fala do vídeo",
    },
    gpu_nvenc: {
      label: "Comprimir com GPU (rápido)",
      description:
        "Usa a placa gráfica (GPU) para converter muito mais depressa.",
      bestFor: "Bom quando tem muitos vídeos e pressa",
    },
  },
  videoFormats: {
    mp4: { bestFor: "O mais compatível com telemóvel, WhatsApp e leitores" },
    mkv: {
      bestFor: "Bom para guardar o ficheiro, aceita quase qualquer codec",
    },
    mov: { bestFor: "Bom para QuickTime, Final Cut e equipamentos Apple" },
    webm: { bestFor: "Bom para sites e navegadores" },
    avi: { bestFor: "Bom quando um programa antigo pede AVI" },
  },
  audioFormats: {
    m4a: { bestFor: "Áudio AAC, o mais comum em telemóveis e iTunes" },
    mp3: { bestFor: "O formato que quase qualquer equipamento lê" },
    wav: { bestFor: "Sem perda, ficheiro grande — bom para edição" },
    ogg: { bestFor: "Bom para web e programas livres" },
    flac: { bestFor: "Sem perda e menor que WAV" },
  },
  imagePresets: {
    img_compress_web: {
      label: "Comprimir para enviar",
      description: "Deixa o ficheiro bem menor, em WebP.",
      bestFor: "Bom para WhatsApp, e-mail e envio rápido",
    },
    img_compress_quality: {
      label: "Comprimir com qualidade",
      description: "Reduz o tamanho quase sem perder nitidez.",
      bestFor: "Bom para guardar fotografias a ocupar pouco espaço",
    },
    img_convert_jpeg: {
      label: "Converter para JPEG",
      description: "Muda o formato para JPEG, o mais compatível.",
      bestFor: "Bom quando a imagem não abre nalgum programa",
    },
    img_convert_png: {
      label: "Converter para PNG",
      description: "Gera um PNG, sem perda e com transparência.",
      bestFor: "Bom para capturas, logótipos e imagens com fundo transparente",
    },
    img_convert_webp: {
      label: "Converter para WebP",
      description:
        "Muda o formato para WebP, menor que JPEG na mesma qualidade.",
      bestFor: "Bom para site, app e envio quando o destino aceita WebP",
    },
  },
  imageFormats: {
    jpeg: { bestFor: "O mais compatível com fotografia, e-mail e telemóvel" },
    png: { bestFor: "Sem perda, com transparência — capturas e logótipos" },
    webp: { bestFor: "Menor que JPEG na mesma qualidade, bom para web" },
    bmp: { bestFor: "Sem compressão, para programas antigos" },
    tiff: { bestFor: "Bom para impressão e edição profissional" },
  },
  sidecars: {
    bannerTitle: "Componentes em falta ou bloqueados",
    bannerBody: (names: string) =>
      `Não foi possível executar: ${names}. O antivírus pode ter bloqueado ou removido os ficheiros.`,
    repairButton: "Auto-reparar",
    repairingButton: "A reparar...",
    configureButton: "Configurar caminho",
    dismissLabel: "Fechar aviso",
    sectionTitle: "Componentes (FFmpeg e yt-dlp)",
    sectionDetail:
      "Estado dos executáveis de multimédia. Use o auto-reparo para transferir ou aponte uma pasta ou binário externo.",
    checkButton: "Verificar novamente",
    checkingButton: "A verificar...",
    repairSuccess: "Componentes verificados e reparados com sucesso.",
    sourceBundled: "Integrado",
    sourceRepaired: "Auto-reparado",
    sourceCustom: "Externo",
    sourceMissing: "Indisponível",
    customDirLabel: "Pasta externa de binários",
    customDirHint: "Pasta com ffmpeg, ffprobe e yt-dlp (opcional).",
    customDirPlaceholder: "A usar binários padrão da app",
    pickFolder: "Escolher pasta",
    pickExe: "Escolher binário",
    clearPath: "Limpar",
    customExeSection: "Executáveis individuais (opcional)",
    ffmpegExeLabel: "Caminho do ffmpeg",
    ffprobeExeLabel: "Caminho do ffprobe",
    ytdlpExeLabel: "Caminho do yt-dlp",
    gallerydlExeLabel: "Caminho do gallery-dl",
    withError: "(com erro)",
    restoreDefault: "Restaurar padrão",
    problemLabel: "Problema:",
    solutionLabel: "Como resolver:",
    customPathsToggle: "Caminhos personalizados e executáveis externos",
    customPathsActive: "Ativo",
  },
  updater: {
    badge: "Atualização",
    bannerTitle: (version: string) => `MediaKit v${version} disponível`,
    bannerBody:
      "Transfira e instale a nova versão com assinatura verificada, sem sair da app.",
    releasedOn: (date: string) => `Publicada em ${date}`,
    verifiedLabel: "Assinatura verificada",
    notesToggle: "Ver novidades",
    notesHide: "Ocultar novidades",
    updateButton: "Atualizar e reiniciar",
    retryButton: "Tentar novamente",
    downloadingButton: "A transferir...",
    installingButton: "A instalar...",
    downloading: "A transferir pacote de atualização",
    installing: "A verificar assinatura e reiniciar...",
    dismissLabel: "Fechar aviso de atualização",
  },
  imageDownload: {
    title: "Transferir imagens",
    detail:
      "Analise ligações do Instagram, Pinterest, outras redes ou páginas web e transfira as imagens.",
    stepsAriaLabel: "Etapas da transferência de imagens",
    stepLinkLabel: "Ligação",
    stepSelectLabel: "Imagens e formato",
    stepDownloadLabel: "Transferir",
    stepLinks: "Cole a ligação da página ou publicação",
    pasteClipboard: "Colar ligação",
    placeholder: "https://www.instagram.com/p/...",
    analyzeButton: "Analisar imagens",
    analyzingButton: "A analisar...",
    cookiesHint:
      "No Windows, Chrome/Brave/Edge bloqueiam cookies enquanto abertos. Use o Firefox com sessão iniciada ou importe um ficheiro cookies.txt.",
    cookiesOptional: "Cookies do navegador (opcional: cookies.txt)",
    cookiesFileLabel: "Cookies",
    pickCookiesFile: "Importar cookies.txt",
    howToExportCookies: "Como exportar cookies",
    cookiesGuideTitle: "Como exportar cookies.txt do navegador",
    cookiesGuideClose: "Fechar",
    cookiesGuideBrowsers: [
      {
        name: "Brave / Chrome / Edge",
        steps: [
          "Instale a extensão \"Get cookies.txt LOCALLY\" na Chrome Web Store (funciona no Chrome, Brave e Edge).",
          "Abra o Instagram (ou Pinterest) no navegador e confirme que tem sessão iniciada.",
          "Clique no ícone da extensão na barra do navegador e escolha \"Export\" para guardar o ficheiro cookies.txt.",
          "Volte ao MediaKit e clique em \"Importar cookies.txt\" selecionando o ficheiro guardado.",
        ],
      },
      {
        name: "Firefox",
        steps: [
          "No Firefox, basta ter sessão iniciada — ou, se preferir cookies.txt, instale o extra \"cookies.txt\" nos Add-ons do Firefox.",
          "Com o separador do Instagram/Pinterest aberto e autenticado, clique no ícone do extra e guarde o ficheiro cookies.txt.",
          "Clique em \"Importar cookies.txt\" acima e selecione o ficheiro.",
        ],
      },
    ],
    emptyUrlError: "Cole o URL de uma publicação ou página para analisar.",
    noSelectionError: "Selecione pelo menos uma imagem para transferir.",
    missingOutputDirError: "Escolha uma pasta para guardar as imagens.",
    stepSelect: "Escolha as imagens e o formato de saída",
    foundCount: (count: number) =>
      count === 1 ? "1 imagem encontrada" : `${count} imagens encontradas`,
    skippedVideos: (count: number) =>
      count === 1
        ? "1 vídeo do carrossel foi ignorado"
        : `${count} vídeos do carrossel foram ignorados`,
    selectAll: "Selecionar todas",
    clearSelection: "Limpar",
    modeLabel: "Como guardar",
    modeOriginal: "Original",
    modeOriginalHint: "Mantém o formato e a resolução originais.",
    modeOptimize: "Comprimir / Otimizar",
    modeOptimizeHint: "Reduz o tamanho e redimensiona para web ou envio.",
    presetLabel: "Objetivo rápido",
    formatLabel: "Formato de saída",
    maxSizeLabel: "Tamanho máximo (lado maior)",
    sizeOriginal: "Original (sem redimensionar)",
    size1920: "1920 px (Full HD)",
    size1280: "1280 px (Web / envio)",
    size800: "800 px (Compacto)",
    outputDirLabel: "Guardar imagens em",
    chooseOutputDir: "Escolher pasta",
    downloadSingle: "Transferir 1 imagem",
    downloadMany: (count: number) => `Transferir ${count} imagens`,
    queueTitle: "Fila de imagens",
    queueEmpty: "Cole uma ligação e escolha as imagens para começar.",
    cardDownloading: "A transferir...",
    cardFinalizing: "A comprimir...",
    cardOriginalDetail: (ext: string) => `Original · ${ext.toUpperCase()}`,
    cardOptimizedDetail: (fmt: string, size: string) =>
      size === "original"
        ? `Otimizada · ${fmt.toUpperCase()}`
        : `Otimizada · ${fmt.toUpperCase()} · ${size}px`,
  },
  backendErrors: {
    videoUnavailable:
      "Este vídeo não está disponível (privado, removido ou restrito).",
    videoLoginRequired:
      "Este vídeo exige início de sessão. Inicie sessão no Chrome, Edge, Firefox ou outro navegador neste computador e tente novamente.",
    videoBotCheck:
      "O YouTube pediu verificação anti-bot. Feche totalmente o navegador, use o Firefox com sessão iniciada ou importe um ficheiro cookies.txt.",
    videoCookiesDpapi:
      "O navegador bloqueou ou encriptou os cookies no Windows (DPAPI). Use o Firefox com sessão iniciada ou importe um ficheiro cookies.txt.",
    videoCookiesLocked:
      "Não foi possível ler os cookies porque o navegador está aberto em segundo plano. Feche-o completamente ou importe um ficheiro cookies.txt.",
    videoCookiesMissing:
      "O ficheiro cookies.txt selecionado não existe.",
    videoAgeRestricted:
      "Este vídeo exige início de sessão ou confirmação de idade. Inicie sessão no navegador e tente novamente.",
    videoUnsupportedUrl:
      "Esta ligação não foi reconhecida. Verifique o endereço ou tente outro site.",
    videoReadFailed:
      "Não foi possível ler este vídeo. Verifique a ligação e tente novamente.",
    videoReadFailedPrefix: (detail: string) =>
      `Não foi possível ler este vídeo: ${detail}`,
    videoIsPlaylist:
      "Esta ligação é uma playlist. Abra um vídeo específico para transferir.",
    videoEmptyUrl: "Cole uma ligação de vídeo para continuar",
    videoInvalidUrl: "URL inválida: utilize uma ligação http:// ou https://",
    ytdlpInvalidResponse: (detail: string) =>
      `Resposta inválida do yt-dlp: ${detail}`,
    galleryCookiesLocked:
      "O Chrome/Brave/Edge bloqueou ou encriptou os cookies no Windows. Feche o navegador, utilize o Firefox com sessão iniciada, ou selecione um ficheiro cookies.txt.",
    galleryLoginRequired:
      "Esta publicação exige início de sessão/cookies. Utilize o Firefox com sessão iniciada ou selecione um ficheiro cookies.txt exportado do navegador.",
    galleryNotFound: "Publicação não encontrada ou perfil privado.",
    galleryRateLimit:
      "Limite de pedidos atingido. Aguarde alguns instantes e tente novamente.",
    galleryAnalyzeFailed: "Falha ao analisar a ligação.",
    galleryNoImages: "Nenhuma imagem encontrada nesta página.",
    httpClientFailed: (detail: string) =>
      `Erro ao iniciar cliente HTTP: ${detail}`,
    galleryPageAccessFailed: (detail: string) =>
      `Não foi possível aceder à página: ${detail}`,
    galleryPageHttpError: (detail: string) =>
      `A página devolveu erro HTTP: ${detail}`,
    galleryPageReadError: (detail: string) =>
      `Erro ao ler o conteúdo da página: ${detail}`,
    galleryThumbFailed: (detail: string) =>
      `Falha ao carregar a miniatura: ${detail}`,
    galleryThumbHttpError: (detail: string) =>
      `Erro HTTP na miniatura: ${detail}`,
    galleryThumbBytesError: (detail: string) =>
      `Erro ao ler bytes da miniatura: ${detail}`,
    galleryCreateDirError: (detail: string) =>
      `Não foi possível criar a pasta de destino: ${detail}`,
    galleryDownloadHttpError: (detail: string) =>
      `Erro HTTP ao transferir a imagem: ${detail}`,
    galleryDownloadNetworkError: (detail: string) =>
      `Falha de rede ao transferir a imagem: ${detail}`,
    galleryDownloadReadError: (detail: string) =>
      `Erro ao ler a imagem da rede: ${detail}`,
    gallerySaveError: (detail: string) =>
      `Erro ao guardar a imagem: ${detail}`,
    galleryTempFileError: (detail: string) =>
      `Erro ao gravar o ficheiro temporário: ${detail}`,
    galleryFfmpegError: "Falha ao comprimir a imagem com FFmpeg.",
  },
};
