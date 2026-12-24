export const ptBR = {
  common: {
    appName: "MediaKit",
    backHome: "Início",
    errorStamp: "Erro",
    reasonStamp: "Motivo",
    choose: "Escolher pasta",
    cancel: "Cancelar",
    retry: "Tentar de novo",
    openFolder: "Abrir pasta",
    openFile: "Abrir arquivo",
    remove: "Remover",
    delete: "Excluir",
    copy: "Copiar",
    copied: "Copiado",
    save: "Salvar",
    saving: "Salvando",
    emptyQueue: "Nenhum arquivo na fila",
    queuing: "Preparando...",
    start: "Iniciar",
    clearAll: "Limpar lista",
    recommended: "Recomendado",
    advancedOptions: "Opções avançadas",
    advancedHint: "Ajuste formato técnico, resolução e velocidade se precisar.",
    originalSize: "tamanho original",
    sameAsInputDir: "Mesma pasta do arquivo original",
    outputDirLabel: "Onde salvar",
    qualityLabel: "Qualidade",
    qualityHigh: "Alta qualidade",
    qualityBalanced: "Equilibrado",
    qualitySmaller: "Arquivo menor",
    concurrencyLabel: "Arquivos ao mesmo tempo",
    stepAdjustments: "Onde salvar e qualidade",
    removeItem: (name: string) => `Remover ${name}`,
    filesCount: (count: number) => `${count} arquivo${count === 1 ? "" : "s"}`,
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
    activeJobs: (count: number) => `${count} em andamento`,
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
    highHint: "Visual quase idêntico ao original",
  },
  boardStatus: {
    queued: "Na fila",
    running: "Processando",
    finalizing: "Finalizando",
    completed: "Concluído",
    failed: "Falhou",
    cancelled: "Cancelado",
  },
  titleBar: {
    minimize: "Minimizar",
    maximize: "Maximizar",
    restore: "Restaurar",
    closeToTray: "Minimizar para a bandeja",
    settings: "Configurações",
  },
  home: {
    badge: "Estúdio local pronto · Sem envio para nuvem",
    greeting: "O que você quer fazer hoje?",
    subtitle:
      "Escolha uma ferramenta abaixo. Tudo acontece direto no seu computador, sem enviar arquivos para a internet.",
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
    featureSafeDetail: "Sempre criamos uma cópia nova sem apagar seu arquivo.",
    featureLimitsTitle: "Sem limites",
    featureLimitsDetail:
      "Sem marca d'água, sem cadastro e sem limite de tamanho.",
    tools: [
      {
        id: "video_compress" as const,
        name: "Comprimir vídeo",
        tag: "MP4 · MKV · MOV",
        detail:
          "Diminua o tamanho do arquivo para enviar no WhatsApp ou liberar espaço, mantendo boa imagem.",
      },
      {
        id: "video_convert" as const,
        name: "Converter vídeo",
        tag: "MP4 · WebM · MP3",
        detail:
          "Troque o formato do vídeo para abrir em qualquer celular ou TV, ou extraia apenas o áudio.",
      },
      {
        id: "image_compress" as const,
        name: "Comprimir imagens",
        tag: "JPG · PNG · WebP",
        detail:
          "Reduza o peso das fotos sem perder nitidez, ideal para sites, e-mails e envios rápidos.",
      },
      {
        id: "image_convert" as const,
        name: "Converter imagens",
        tag: "JPG · PNG · WebP · TIFF",
        detail:
          "Transforme fotos HEIC, WebP ou PNG para o formato que você precisa em segundos.",
      },
      {
        id: "youtube" as const,
        name: "Baixar vídeo",
        tag: "YouTube · Vimeo",
        detail:
          "Cole links de vídeos da internet para baixar o filme completo ou só a música em MP3.",
      },
      {
        id: "image_download" as const,
        name: "Baixar imagens",
        tag: "Instagram · Pinterest · Web",
        detail:
          "Cole a URL de um post ou página, escolha as imagens e baixe no original ou já comprimidas.",
      },
      {
        id: "screenshot" as const,
        name: "Print screen",
        tag: "Captura rápida",
        detail:
          "Pressione Print Screen em qualquer tela para recortar, fazer anotações, copiar ou salvar.",
      },
    ],
  },
  dropZone: {
    defaultTitle: "Arraste seus vídeos para cá",
    defaultHint:
      "Ou clique aqui para escolher um ou vários arquivos do computador.",
    probingTitle: "Lendo informações dos arquivos...",
    probingHint: "Conferindo duração, resolução e tamanho de cada vídeo.",
  },
  converter: {
    stepsAriaLabel: "Etapas do processo",
    stepFiles: "Arquivos",
    stepGoal: "Objetivo",
    stepStart: "Iniciar",
    compressTitle: "Comprimir vídeo",
    convertTitle: "Converter vídeo",
    compressDetail: "Escolha os vídeos, defina o objetivo e clique em iniciar",
    convertDetail: "Troque o formato do arquivo ou extraia apenas o som",
    stepChooseFiles: "Escolha os vídeos",
    dropTitle: "Arraste seus vídeos para cá",
    dropCompressHint:
      "Aceita MP4, MKV, MOV, AVI e WebM. Clique para escolher um ou vários.",
    dropConvertHint:
      "Aceita MP4, MKV, MOV, AVI e WebM. Clique para escolher um ou vários.",
    selectedTitle: "Vídeos selecionados",
    noneSelected: "Nenhum vídeo escolhido ainda.",
    stepPreset: "O que você quer fazer?",
    saveAudioAs: "Salvar o áudio como",
    convertTo: "Converter para",
    startSingleCompress: "Comprimir 1 vídeo",
    startManyCompress: (count: number) => `Comprimir ${count} vídeos`,
    startSingleConvert: "Converter 1 vídeo",
    startManyConvert: (count: number) => `Converter ${count} vídeos`,
    startMany: (count: number) => `Iniciar ${count} vídeos`,
    startHint: "Adicione pelo menos um vídeo acima para liberar o botão.",
    queueCompressTitle: "Fila de compressão",
    queueConvertTitle: "Fila de conversão",
    queueCompressEmpty:
      "Quando você iniciar, cada vídeo aparece aqui com o progresso em tempo real.",
    queueConvertEmpty:
      "Quando você iniciar, cada vídeo aparece aqui com o progresso em tempo real.",
    totalSizeSuffix: "no total",
  },
  imageConverter: {
    compressTitle: "Comprimir imagens",
    convertTitle: "Converter imagens",
    compressDetail: "Reduza o peso das suas fotos mantendo boa aparência",
    convertDetail: "Troque o formato para JPEG, PNG, WebP, BMP ou TIFF",
    stepChooseFiles: "Escolha as imagens",
    dropTitle: "Arraste suas imagens para cá",
    dropCompressHint:
      "JPG, PNG, WebP, GIF, BMP, TIFF, HEIC e AVIF. Clique para selecionar.",
    dropConvertHint:
      "JPG, PNG, WebP, GIF, BMP, TIFF, HEIC e AVIF. Clique para selecionar.",
    dropProbingHint: "Conferindo tamanho e dimensões de cada imagem.",
    selectedTitle: "Imagens selecionadas",
    noneSelected: "Nenhuma imagem escolhida ainda.",
    stepCompressPreset: "O que você quer fazer?",
    stepConvertPreset: "Converter para",
    startSingleCompress: "Comprimir 1 imagem",
    startManyCompress: (count: number) => `Comprimir ${count} imagens`,
    startSingleConvert: "Converter 1 imagem",
    startManyConvert: (count: number) => `Converter ${count} imagens`,
    startMany: (count: number) => `Iniciar ${count} imagens`,
    startHint: "Adicione pelo menos uma imagem acima para liberar o botão.",
    queueCompressTitle: "Fila de compressão",
    queueConvertTitle: "Fila de conversão",
    queueCompressEmpty:
      "Quando você iniciar, cada imagem aparece aqui com o progresso em tempo real.",
    queueConvertEmpty:
      "Quando você iniciar, cada imagem aparece aqui com o progresso em tempo real.",
    noImagesRecognized:
      "Nenhuma imagem reconhecida. Use JPG, PNG, WebP, GIF, BMP, TIFF, HEIC ou AVIF.",
    ignoredFiles: (skipped: number) =>
      `${skipped} arquivo${skipped === 1 ? "" : "s"} ignorado${skipped === 1 ? "" : "s"} — só imagens entram nesta fila.`,
  },
  outputSettings: {
    resolutionLabel: "Tamanho da imagem (resolução)",
    maxSizeLabel: "Largura máxima",
    codecLabel: "Padrão de vídeo (codec)",
    formatLabel: "Formato final",
    nvidiaLabel: "Acelerar com placa de vídeo (GPU)",
    nvidiaUnsupportedFormat:
      "Este formato não usa aceleração por placa de vídeo.",
    nvidiaPresetLocked: "Esta opção já usa a placa de vídeo automaticamente.",
    nvidiaAvailable: "Converte mais rápido usando a placa de vídeo.",
    nvidiaUnavailable: "Nenhuma GPU compatível encontrada.",
    audioConcurrencyHint:
      "Números maiores terminam a fila mais rápido, mas usam mais do computador.",
    losslessHint:
      "PNG, BMP e TIFF não perdem qualidade, então o ajuste de compressão não se aplica e o arquivo pode ficar maior.",
    fixedCodecWebm: "VP9 + Opus (padrão exigido pelo WebM)",
    fixedCodecAvi: "MPEG-4 + MP3 (padrão exigido pelo AVI)",
    resOriginal: "Manter original",
    res1080p: "1080p (Full HD)",
    res720p: "720p (HD)",
    res480p: "480p (arquivo menor)",
    imgMax1920: "Até 1920 px",
    imgMax1280: "Até 1280 px",
    imgMax800: "Até 800 px",
    codecH264: "H.264 (abre em qualquer lugar)",
    codecHevc: "H.265 (arquivo menor)",
    fmtJpeg: "JPEG (mais compatível)",
    fmtWebp: "WebP (arquivo menor)",
    fmtPng: "PNG (sem perda)",
    fmtBmp: "BMP (sem compressão)",
    fmtTiff: "TIFF (impressão)",
  },
  youtube: {
    stepsAriaLabel: "Etapas do download",
    stepLinksLabel: "Links",
    stepFormatLabel: "Formato",
    stepDownloadLabel: "Baixar",
    title: "Baixar vídeo",
    detail:
      "Cole um ou vários links para baixar o vídeo completo ou apenas o áudio",
    stepLinks: "Cole os links",
    placeholder: "https://www.youtube.com/watch?v=...\nhttps://vimeo.com/...",
    pasteClipboard: "Colar link",
    searching: "Buscando",
    searchingButton: "Buscando...",
    searchSingle: "Buscar vídeo",
    searchMany: (count: number) => `Buscar ${count} links`,
    linksInList: (count: number) =>
      `${count} link${count === 1 ? "" : "s"} na lista`,
    cookiesHint:
      "Um link por linha — a busca começa automaticamente ao colar. Se o site pedir login, entre na conta pelo Chrome, Edge ou Firefox antes.",
    readyListTitle: "Prontos para baixar",
    probeStatusTitle: "Vídeo encontrado",
    readyBadge: "Pronto",
    removeLink: "Remover link",
    stepMode: "Como você quer salvar?",
    modeVideo: "Vídeo completo",
    modeVideoDetail: "Imagem e som, pronto para assistir.",
    modeAudio: "Só o áudio",
    modeAudioDetail: "Apenas o som, como música ou podcast.",
    videoQualityLabel: "Qualidade do vídeo",
    videoQualityHint:
      "Qualidades menores geram arquivos menores e baixam mais rápido.",
    qualityBest: "Melhor disponível",
    quality1080: "Até 1080p (Full HD)",
    quality720: "Até 720p (HD)",
    quality480: "Até 480p (arquivo menor)",
    audioFormatLabel: "Formato do áudio",
    audioFormatHint:
      "Na dúvida, escolha MP3 — funciona no celular, no carro e no computador.",
    audioM4a: "M4A (boa qualidade)",
    audioMp3: "MP3 (abre em qualquer lugar)",
    windowsVideosDir: "Pasta Vídeos do sistema",
    batchDirHint: "Todos os arquivos desta fila serão salvos nesta pasta.",
    dubbingTracksLabel: "Faixas de dublagem (YouTube)",
    dubbingTracksHint: "Escolha quais idiomas de áudio incluir no MP4.",
    dubbingSelectTracks: "Idiomas selecionados",
    dubbingSelectAll: "Selecionar todas",
    dubbingOriginalOnly: "Só original",
    dubbingOriginalBadge: "Original",
    dubbingCountBadge: (selected: number, total: number) =>
      `${selected}/${total}`,
    downloadSingle: "Baixar vídeo",
    downloadMany: (count: number) => `Baixar ${count} vídeos`,
    downloadHint:
      "Cole um link válido acima. O botão libera assim que o vídeo for carregado.",
    queueTitle: "Fila de download",
    queueEmpty:
      "Cada download aparece aqui com o progresso em tempo real. Você pode cancelar quando quiser.",
    cardDownloading: "Baixando",
    cardFinalizingSpeed: "juntando arquivo",
    cardAudioDetail: (fmt: string) => `Áudio ${fmt}`,
    cardVideoDetail: (quality: string) =>
      `Vídeo ${quality === "best" ? "melhor disponível" : quality}`,
    errNoLinks: "Cole um ou mais links para continuar.",
    errProbeFirst:
      "Primeiro aguarde ou clique em Buscar para carregar os links.",
    errNoDir: "Escolha uma pasta para salvar os arquivos.",
  },
  screenshot: {
    title: "Print screen",
    detail: "Pressione Print Screen para capturar, anotar, copiar ou salvar",
    stepHow: "Como tirar o print",
    howPart1: "Pressione",
    howKey: "Print Screen",
    howPart2:
      "em qualquer lugar. No overlay, anote se quiser e copie ou salve. Cada print entra nesta lista.",
    howHint:
      "Copiar e salvar no overlay não apaga o histórico. O arquivo fica no app para reabrir depois.",
    stepDir: "Pasta de destino",
    windowsPicturesDir: "Pasta Imagens do sistema",
    dirHint:
      "Salvar no overlay e nesta página envia o arquivo para esta pasta.",
    stepHistory: "Prints feitos",
    emptyHistory: "Nenhum print ainda. Use Print Screen para capturar.",
    selectedAlt: "Print selecionado",
    deleteDialogTitle: "Excluir print",
    deleteDialogBody:
      "Este print sai da lista e não dá para desfazer. Quer excluir mesmo?",
    toastCopied: "Imagem copiada para a área de transferência",
    captureNow: "Capturar agora",
  },
  snip: {
    toolFullscreen: "Tela inteira",
    toolSelect: "Ajustar",
    toolPen: "Caneta",
    toolArrow: "Seta",
    toolRect: "Retângulo",
    toolEllipse: "Elipse",
    toolText: "Texto",
    toolPixelate: "Mosaico",
    toolReselect: "Nova seleção",
    hintSelecting:
      "Passe o mouse na janela ou borda da tela · Clique para editar · Arraste para área livre · Esc cancela",
  },
  settings: {
    title: "Configurações",
    detail:
      "Ajuste aparência, pastas padrão e pré-definições para o app abrir do seu jeito.",
    resetDefaults: "Restaurar padrões",
    resetDone: "Configurações restauradas para o padrão.",
    appearanceTitle: "Aparência",
    appearanceDetail: "Escolha o tema visual e o idioma do aplicativo.",
    themeLabel: "Tema do app",
    languageLabel: "Idioma",
    foldersTitle: "Pastas padrão",
    foldersDetail:
      "Defina onde os arquivos processados e downloads serão salvos automaticamente.",
    mediaDirLabel: "Vídeos e imagens processados",
    youtubeDirLabel: "Downloads de vídeo",
    youtubeDirPlaceholder: "Pasta Downloads do sistema",
    useOriginalDir: "Usar pasta original",
    useSystemDownloads: "Usar Downloads do sistema",
    videoTitle: "Pré-definições de vídeo",
    videoDetail:
      "Valores iniciais usados ao abrir as ferramentas de compressão e conversão de vídeo.",
    videoCompressPresetLabel: "Modo padrão ao comprimir",
    videoConvertFormatLabel: "Formato padrão ao converter",
    audioExtractFormatLabel: "Formato padrão ao extrair áudio",
    preferGpuLabel: "Usar GPU por padrão",
    preferGpuHint:
      "Acelera a conversão quando uma placa compatível está disponível.",
    gpuUnavailableHint: "Nenhuma GPU compatível detectada neste PC.",
    imageTitle: "Pré-definições de imagem",
    imageDetail:
      "Valores iniciais usados ao abrir as ferramentas de compressão e conversão de imagem.",
    imageCompressPresetLabel: "Modo padrão ao comprimir",
    imageConvertFormatLabel: "Formato padrão ao converter",
    youtubeTitle: "Pré-definições de download",
    youtubeDetail: "Opções iniciais ao abrir o baixador de vídeos.",
    youtubeModeLabel: "Modo padrão",
    youtubeModeVideo: "Vídeo (MP4)",
    youtubeModeAudio: "Somente áudio",
    youtubeQualityLabel: "Qualidade padrão de vídeo",
    youtubeQualityBest: "Melhor disponível",
    youtubeAudioFormatLabel: "Formato padrão de áudio",
    performanceTitle: "Desempenho",
    performanceDetail:
      "Controle quantas conversões podem rodar ao mesmo tempo na fila.",
  },
  presets: {
    compress_web: {
      label: "Comprimir para enviar",
      description:
        "Deixa o arquivo bem menor, com uma leve perda de qualidade.",
      bestFor: "Bom para WhatsApp, e-mail e upload rápido",
    },
    compress_quality: {
      label: "Comprimir com qualidade",
      description:
        "Reduz bastante o tamanho quase sem perder qualidade visual.",
      bestFor: "Bom para guardar vídeos importantes ocupando pouco espaço",
    },
    convert_mp4: {
      label: "Converter o vídeo",
      description: "Troca o tipo do arquivo: MP4, MKV, MOV, WebM ou AVI.",
      bestFor:
        "Bom quando o vídeo não abre em algum programa ou você precisa de outro formato",
    },
    extract_audio: {
      label: "Extrair só o áudio",
      description: "Gera um arquivo de áudio (.m4a), sem a parte do vídeo.",
      bestFor: "Bom para salvar música, podcast ou uma fala do vídeo",
    },
    gpu_nvenc: {
      label: "Comprimir com GPU (rápido)",
      description: "Usa a placa de vídeo (GPU) para converter bem mais rápido.",
      bestFor: "Bom quando você tem muitos vídeos e pressa",
    },
  },
  videoFormats: {
    mp4: { bestFor: "O mais compatível com celular, WhatsApp e players" },
    mkv: { bestFor: "Bom para guardar o arquivo, aceita quase qualquer codec" },
    mov: { bestFor: "Bom para QuickTime, Final Cut e aparelhos Apple" },
    webm: { bestFor: "Bom para site e navegador" },
    avi: { bestFor: "Bom quando um programa antigo pede AVI" },
  },
  audioFormats: {
    m4a: { bestFor: "Áudio AAC, o mais comum em celular e iTunes" },
    mp3: { bestFor: "O formato que quase qualquer aparelho toca" },
    wav: { bestFor: "Sem perda, arquivo grande — bom para edição" },
    ogg: { bestFor: "Bom para web e programas livres" },
    flac: { bestFor: "Sem perda e menor que WAV" },
  },
  imagePresets: {
    img_compress_web: {
      label: "Comprimir para enviar",
      description: "Deixa o arquivo bem menor, em WebP.",
      bestFor: "Bom para WhatsApp, e-mail e upload rápido",
    },
    img_compress_quality: {
      label: "Comprimir com qualidade",
      description: "Reduz o tamanho quase sem perder nitidez.",
      bestFor: "Bom para guardar fotos ocupando pouco espaço",
    },
    img_convert_jpeg: {
      label: "Converter para JPEG",
      description: "Troca o formato para JPEG, o mais compatível.",
      bestFor: "Bom quando a imagem não abre em algum programa",
    },
    img_convert_png: {
      label: "Converter para PNG",
      description: "Gera um PNG, sem perda e com transparência.",
      bestFor: "Bom para prints, logos e imagens com fundo transparente",
    },
    img_convert_webp: {
      label: "Converter para WebP",
      description:
        "Troca o formato para WebP, menor que JPEG na mesma qualidade.",
      bestFor: "Bom para site, app e envio quando o destino aceita WebP",
    },
  },
  imageFormats: {
    jpeg: { bestFor: "O mais compatível com foto, e-mail e celular" },
    png: { bestFor: "Sem perda, com transparência — prints e logos" },
    webp: { bestFor: "Menor que JPEG na mesma qualidade, bom para web" },
    bmp: { bestFor: "Sem compressão, para programas antigos" },
    tiff: { bestFor: "Bom para impressão e edição profissional" },
  },
  sidecars: {
    bannerTitle: "Componentes ausentes ou bloqueados",
    bannerBody: (names: string) =>
      `Não foi possível executar: ${names}. O antivírus pode ter bloqueado ou removido os arquivos.`,
    repairButton: "Auto-reparar",
    repairingButton: "Reparando...",
    configureButton: "Configurar caminho",
    dismissLabel: "Fechar aviso",
    sectionTitle: "Componentes (FFmpeg e yt-dlp)",
    sectionDetail:
      "Status dos executáveis de mídia. Use o auto-reparo para baixar ou aponte uma pasta ou binário externo.",
    checkButton: "Verificar novamente",
    checkingButton: "Verificando...",
    repairSuccess: "Componentes verificados e reparados com sucesso.",
    sourceBundled: "Integrado",
    sourceRepaired: "Auto-reparado",
    sourceCustom: "Externo",
    sourceMissing: "Indisponível",
    customDirLabel: "Pasta externa de binários",
    customDirHint: "Pasta contendo ffmpeg, ffprobe e yt-dlp (opcional).",
    customDirPlaceholder: "Usando binários padrão do app",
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
      "Baixe e instale a nova versão com assinatura verificada, sem sair do app.",
    releasedOn: (date: string) => `Publicada em ${date}`,
    verifiedLabel: "Assinatura verificada",
    notesToggle: "Ver novidades",
    notesHide: "Ocultar novidades",
    updateButton: "Atualizar e reiniciar",
    retryButton: "Tentar novamente",
    downloadingButton: "Baixando...",
    installingButton: "Instalando...",
    downloading: "Baixando pacote de atualização",
    installing: "Verificando assinatura e reiniciando...",
    dismissLabel: "Fechar aviso de atualização",
  },
  imageDownload: {
    title: "Baixar imagens",
    detail:
      "Analise links do Instagram, Pinterest, outras redes ou sites comuns e baixe as imagens.",
    stepsAriaLabel: "Etapas do download de imagens",
    stepLinkLabel: "Link",
    stepSelectLabel: "Imagens e formato",
    stepDownloadLabel: "Baixar",
    stepLinks: "Cole o link da página ou post",
    pasteClipboard: "Colar link",
    placeholder: "https://www.instagram.com/p/...",
    analyzeButton: "Analisar imagens",
    analyzingButton: "Analisando...",
    cookiesHint:
      "No Windows, Chrome/Brave/Edge bloqueiam cookies enquanto abertos. Use o Firefox logado ou importe um arquivo cookies.txt.",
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
          "Abra o Instagram (ou Pinterest) no navegador e confira se sua conta está logada.",
          "Clique no ícone da extensão na barra do navegador e clique em \"Export\" para baixar o arquivo cookies.txt.",
          "Volte aqui no MediaKit e clique em \"Importar cookies.txt\" selecionando o arquivo salvo.",
        ],
      },
      {
        name: "Firefox",
        steps: [
          "No Firefox, basta estar logado no site — ou, se preferir usar cookies.txt, instale o complemento \"cookies.txt\" nos Add-ons do Firefox.",
          "Com a aba do Instagram/Pinterest aberta e logada, clique no ícone do complemento e salve o arquivo cookies.txt.",
          "Clique em \"Importar cookies.txt\" acima e selecione o arquivo.",
        ],
      },
    ],
    emptyUrlError: "Cole a URL de um post ou página para analisar.",
    noSelectionError: "Selecione pelo menos uma imagem para baixar.",
    missingOutputDirError: "Escolha uma pasta para salvar as imagens.",
    stepSelect: "Escolha as imagens e o formato de saída",
    foundCount: (count: number) =>
      count === 1 ? "1 imagem encontrada" : `${count} imagens encontradas`,
    skippedVideos: (count: number) =>
      count === 1
        ? "1 vídeo do carrossel foi ignorado"
        : `${count} vídeos do carrossel foram ignorados`,
    selectAll: "Selecionar todas",
    clearSelection: "Limpar",
    modeLabel: "Como salvar",
    modeOriginal: "Original",
    modeOriginalHint: "Mantém formato e resolução originais.",
    modeOptimize: "Comprimir / Otimizar",
    modeOptimizeHint: "Reduz peso e redimensiona para web ou envio.",
    presetLabel: "Objetivo rápido",
    formatLabel: "Formato de saída",
    maxSizeLabel: "Tamanho máximo (maior lado)",
    sizeOriginal: "Original (sem redimensionar)",
    size1920: "1920 px (Full HD)",
    size1280: "1280 px (Web / envio)",
    size800: "800 px (Compacto)",
    outputDirLabel: "Salvar imagens em",
    chooseOutputDir: "Escolher pasta",
    downloadSingle: "Baixar 1 imagem",
    downloadMany: (count: number) => `Baixar ${count} imagens`,
    queueTitle: "Fila de imagens",
    queueEmpty: "Cole um link e escolha as imagens para começar.",
    cardDownloading: "Baixando...",
    cardFinalizing: "Comprimindo...",
    cardOriginalDetail: (ext: string) => `Original · ${ext.toUpperCase()}`,
    cardOptimizedDetail: (fmt: string, size: string) =>
      size === "original"
        ? `Otimizada · ${fmt.toUpperCase()}`
        : `Otimizada · ${fmt.toUpperCase()} · ${size}px`,
  },
  backendErrors: {
    videoUnavailable:
      "Este vídeo não está disponível (privado, removido ou restrito).",
    videoBotCheck:
      "O YouTube pediu verificação anti-bot. Feche totalmente o navegador, use o Firefox logado ou importe um arquivo cookies.txt.",
    videoCookiesDpapi:
      "O navegador bloqueou ou criptografou os cookies no Windows (DPAPI). Use o Firefox logado ou importe um arquivo cookies.txt.",
    videoCookiesLocked:
      "Não foi possível ler os cookies porque o navegador está aberto em segundo plano. Feche-o completamente ou importe um arquivo cookies.txt.",
    videoCookiesMissing:
      "O arquivo cookies.txt selecionado não existe.",
    videoLoginRequired:
      "Este vídeo exige login. Entre na conta no Chrome, Edge, Firefox ou outro navegador neste computador e tente de novo.",
    videoAgeRestricted:
      "Este vídeo exige login ou confirmação de idade. Entre na conta no navegador e tente de novo.",
    videoUnsupportedUrl:
      "Este link não foi reconhecido. Confira o endereço ou tente outro site.",
    videoReadFailed:
      "Não foi possível ler este vídeo. Confira o link e tente de novo.",
    videoReadFailedPrefix: (detail: string) =>
      `Não foi possível ler este vídeo: ${detail}`,
    videoIsPlaylist:
      "Este link é uma playlist. Abra um vídeo específico para baixar.",
    videoEmptyUrl: "Cole um link de vídeo para continuar",
    videoInvalidUrl: "URL inválida: use um link http:// ou https://",
    ytdlpInvalidResponse: (detail: string) =>
      `Resposta inválida do yt-dlp: ${detail}`,
    galleryCookiesLocked:
      "O Chrome/Brave/Edge bloqueou ou criptografou os cookies no Windows. Feche o navegador, use o Firefox logado, ou selecione um arquivo cookies.txt.",
    galleryLoginRequired:
      "Este post exige login/cookies. Use o Firefox logado na conta ou selecione um arquivo cookies.txt exportado do navegador.",
    galleryNotFound: "Post não encontrado ou perfil privado.",
    galleryRateLimit:
      "Limite de requisições atingido. Aguarde alguns instantes e tente novamente.",
    galleryAnalyzeFailed: "Falha ao analisar o link.",
    galleryNoImages: "Nenhuma imagem encontrada nesta página.",
    httpClientFailed: (detail: string) =>
      `Erro ao iniciar cliente HTTP: ${detail}`,
    galleryPageAccessFailed: (detail: string) =>
      `Não foi possível acessar a página: ${detail}`,
    galleryPageHttpError: (detail: string) =>
      `A página retornou erro HTTP: ${detail}`,
    galleryPageReadError: (detail: string) =>
      `Erro ao ler conteúdo da página: ${detail}`,
    galleryThumbFailed: (detail: string) =>
      `Falha ao carregar miniatura: ${detail}`,
    galleryThumbHttpError: (detail: string) =>
      `Erro HTTP na miniatura: ${detail}`,
    galleryThumbBytesError: (detail: string) =>
      `Erro ao ler bytes da miniatura: ${detail}`,
    galleryCreateDirError: (detail: string) =>
      `Não foi possível criar a pasta de destino: ${detail}`,
    galleryDownloadHttpError: (detail: string) =>
      `Erro HTTP ao baixar imagem: ${detail}`,
    galleryDownloadNetworkError: (detail: string) =>
      `Falha de rede ao baixar imagem: ${detail}`,
    galleryDownloadReadError: (detail: string) =>
      `Erro ao ler imagem da rede: ${detail}`,
    gallerySaveError: (detail: string) => `Erro ao salvar imagem: ${detail}`,
    galleryTempFileError: (detail: string) =>
      `Erro ao gravar arquivo temporário: ${detail}`,
    galleryFfmpegError: "Falha ao comprimir imagem com FFmpeg.",
  },
};

export type Translations = typeof ptBR;
