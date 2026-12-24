import type { Translations } from "./pt-BR";

export const es: Translations = {
  common: {
    appName: "MediaKit",
    backHome: "Inicio",
    errorStamp: "Error",
    reasonStamp: "Motivo",
    choose: "Elegir carpeta",
    cancel: "Cancelar",
    retry: "Reintentar",
    openFolder: "Abrir carpeta",
    openFile: "Abrir archivo",
    remove: "Quitar",
    delete: "Eliminar",
    copy: "Copiar",
    copied: "Copiado",
    save: "Guardar",
    saving: "Guardando",
    emptyQueue: "Ningún archivo en la cola",
    queuing: "Preparando...",
    start: "Iniciar",
    clearAll: "Limpiar lista",
    recommended: "Recomendado",
    advancedOptions: "Opciones avanzadas",
    advancedHint:
      "Ajusta formato técnico, resolución y velocidad si hace falta.",
    originalSize: "tamaño original",
    sameAsInputDir: "Misma carpeta del archivo original",
    outputDirLabel: "Dónde guardar",
    qualityLabel: "Calidad",
    qualityHigh: "Alta calidad",
    qualityBalanced: "Equilibrado",
    qualitySmaller: "Archivo más pequeño",
    concurrencyLabel: "Archivos al mismo tiempo",
    stepAdjustments: "Dónde guardar y calidad",
    removeItem: (name: string) => `Quitar ${name}`,
    filesCount: (count: number) => `${count} archivo${count === 1 ? "" : "s"}`,
  },
  theme: {
    lightLabel: "Modo claro",
    darkLabel: "Modo oscuro",
    toggleToLight: "Cambiar a modo claro",
    toggleToDark: "Cambiar a modo oscuro",
  },
  sidebar: {
    ariaLabel: "Navegación principal",
    home: "Inicio",
    groupVideos: "Vídeos",
    groupImages: "Imágenes",
    groupInternet: "Internet",
    groupCaptures: "Capturas",
    activeJobs: (count: number) => `${count} en curso`,
    allReady: "Todo listo",
    gpuActive: "GPU activa",
    cpuMode: "Procesamiento local (CPU)",
  },
  qualitySimple: {
    smaller: "Menor tamaño",
    smallerHint: "Ideal para WhatsApp y correo",
    balanced: "Equilibrado",
    balancedHint: "Buen tamaño sin perder nitidez",
    high: "Máxima calidad",
    highHint: "Aspecto casi idéntico al original",
  },
  boardStatus: {
    queued: "En cola",
    running: "Procesando",
    finalizing: "Finalizando",
    completed: "Completado",
    failed: "Falló",
    cancelled: "Cancelado",
  },
  titleBar: {
    minimize: "Minimizar",
    maximize: "Maximizar",
    restore: "Restaurar",
    closeToTray: "Minimizar a la bandeja",
    settings: "Configuración",
  },
  home: {
    badge: "Estudio local listo · Sin envío a la nube",
    greeting: "¿Qué quieres hacer hoy?",
    subtitle:
      "Elige una herramienta abajo. Todo ocurre directamente en tu equipo, sin subir archivos a internet.",
    privacyLabel: "Privacidad",
    privacyValue: "100% Offline",
    engineLabel: "Motor",
    engineGpu: "Modo GPU",
    engineCpu: "Modo CPU",
    queueLabel: "Cola",
    queueActive: (count: number) => `${count} activos`,
    queueIdle: "Libre",
    toolsAriaLabel: "Herramientas disponibles",
    openTool: "Abrir herramienta",
    featureBatchTitle: "Varios a la vez",
    featureBatchDetail: "Arrastra una carpeta o lote entero a la cola.",
    featureSafeTitle: "Originales intactos",
    featureSafeDetail: "Siempre creamos una copia nueva sin borrar tu archivo.",
    featureLimitsTitle: "Sin límites",
    featureLimitsDetail:
      "Sin marca de agua, sin registro y sin límite de tamaño.",
    tools: [
      {
        id: "video_compress" as const,
        name: "Comprimir vídeo",
        tag: "MP4 · MKV · MOV",
        detail:
          "Reduce el tamaño del archivo para enviarlo por WhatsApp o liberar espacio manteniendo buena imagen.",
      },
      {
        id: "video_convert" as const,
        name: "Convertir vídeo",
        tag: "MP4 · WebM · MP3",
        detail:
          "Cambia el formato del vídeo para abrirlo en cualquier móvil o TV, o extrae solo el audio.",
      },
      {
        id: "image_compress" as const,
        name: "Comprimir imágenes",
        tag: "JPG · PNG · WebP",
        detail:
          "Reduce el peso de las fotos sin perder nitidez, ideal para webs, correos y envíos rápidos.",
      },
      {
        id: "image_convert" as const,
        name: "Convertir imágenes",
        tag: "JPG · PNG · WebP · TIFF",
        detail:
          "Convierte fotos HEIC, WebP o PNG al formato que necesites en segundos.",
      },
      {
        id: "youtube" as const,
        name: "Descargar vídeo",
        tag: "YouTube · Vimeo",
        detail:
          "Pega enlaces de vídeos de internet para descargar el vídeo completo o solo el audio en MP3.",
      },
      {
        id: "image_download" as const,
        name: "Descargar imágenes",
        tag: "Instagram · Pinterest · Web",
        detail:
          "Pega el enlace de una publicación o página, elige las imágenes y descárgalas originales o comprimidas.",
      },
      {
        id: "screenshot" as const,
        name: "Captura de pantalla",
        tag: "Captura rápida",
        detail:
          "Pulsa Impr Pant en cualquier pantalla para recortar, anotar, copiar o guardar.",
      },
    ],
  },
  dropZone: {
    defaultTitle: "Arrastra tus vídeos aquí",
    defaultHint:
      "O haz clic aquí para elegir uno o varios archivos de tu equipo.",
    probingTitle: "Leyendo información de los archivos...",
    probingHint: "Comprobando duración, resolución y tamaño de cada vídeo.",
  },
  converter: {
    stepsAriaLabel: "Pasos del proceso",
    stepFiles: "Archivos",
    stepGoal: "Objetivo",
    stepStart: "Iniciar",
    compressTitle: "Comprimir vídeo",
    convertTitle: "Convertir vídeo",
    compressDetail:
      "Elige los vídeos, define el objetivo y haz clic en iniciar",
    convertDetail: "Cambia el formato del archivo o extrae solo el sonido",
    stepChooseFiles: "Elige los vídeos",
    dropTitle: "Arrastra tus vídeos aquí",
    dropCompressHint:
      "Acepta MP4, MKV, MOV, AVI y WebM. Haz clic para elegir uno o varios.",
    dropConvertHint:
      "Acepta MP4, MKV, MOV, AVI y WebM. Haz clic para elegir uno o varios.",
    selectedTitle: "Vídeos seleccionados",
    noneSelected: "Ningún vídeo elegido aún.",
    stepPreset: "¿Qué quieres hacer?",
    saveAudioAs: "Guardar el audio como",
    convertTo: "Convertir a",
    startSingleCompress: "Comprimir 1 vídeo",
    startManyCompress: (count: number) => `Comprimir ${count} vídeos`,
    startSingleConvert: "Convertir 1 vídeo",
    startManyConvert: (count: number) => `Convertir ${count} vídeos`,
    startMany: (count: number) => `Iniciar ${count} vídeos`,
    startHint: "Añade al menos un vídeo arriba para habilitar el botón.",
    queueCompressTitle: "Cola de compresión",
    queueConvertTitle: "Cola de conversión",
    queueCompressEmpty:
      "Al iniciar, cada vídeo aparecerá aquí con el progreso en tiempo real.",
    queueConvertEmpty:
      "Al iniciar, cada vídeo aparecerá aquí con el progreso en tiempo real.",
    totalSizeSuffix: "en total",
  },
  imageConverter: {
    compressTitle: "Comprimir imágenes",
    convertTitle: "Convertir imágenes",
    compressDetail: "Reduce el peso de tus fotos manteniendo buena apariencia",
    convertDetail: "Cambia el formato a JPEG, PNG, WebP, BMP o TIFF",
    stepChooseFiles: "Elige las imágenes",
    dropTitle: "Arrastra tus imágenes aquí",
    dropCompressHint:
      "JPG, PNG, WebP, GIF, BMP, TIFF, HEIC y AVIF. Haz clic para seleccionar.",
    dropConvertHint:
      "JPG, PNG, WebP, GIF, BMP, TIFF, HEIC y AVIF. Haz clic para seleccionar.",
    dropProbingHint: "Comprobando tamaño y dimensiones de cada imagen.",
    selectedTitle: "Imágenes seleccionadas",
    noneSelected: "Ninguna imagen elegida aún.",
    stepCompressPreset: "¿Qué quieres hacer?",
    stepConvertPreset: "Convertir a",
    startSingleCompress: "Comprimir 1 imagen",
    startManyCompress: (count: number) => `Comprimir ${count} imágenes`,
    startSingleConvert: "Convertir 1 imagen",
    startManyConvert: (count: number) => `Convertir ${count} imágenes`,
    startMany: (count: number) => `Iniciar ${count} imágenes`,
    startHint: "Añade al menos una imagen arriba para habilitar el botón.",
    queueCompressTitle: "Cola de compresión",
    queueConvertTitle: "Cola de conversión",
    queueCompressEmpty:
      "Al iniciar, cada imagen aparecerá aquí con el progreso en tiempo real.",
    queueConvertEmpty:
      "Al iniciar, cada imagen aparecerá aquí con el progreso en tiempo real.",
    noImagesRecognized:
      "Ninguna imagen reconocida. Usa JPG, PNG, WebP, GIF, BMP, TIFF, HEIC o AVIF.",
    ignoredFiles: (skipped: number) =>
      `${skipped} archivo${skipped === 1 ? "" : "s"} ignorado${skipped === 1 ? "" : "s"} — solo entran imágenes en esta cola.`,
  },
  outputSettings: {
    resolutionLabel: "Tamaño de la imagen (resolución)",
    maxSizeLabel: "Ancho máximo",
    codecLabel: "Estándar de vídeo (códec)",
    formatLabel: "Formato final",
    nvidiaLabel: "Acelerar con tarjeta gráfica (GPU)",
    nvidiaUnsupportedFormat: "Este formato no usa aceleración por GPU.",
    nvidiaPresetLocked:
      "Esta opción ya usa la tarjeta gráfica automáticamente.",
    nvidiaAvailable: "Convierte más rápido usando la tarjeta gráfica.",
    nvidiaUnavailable: "No se encontró ninguna GPU compatible.",
    audioConcurrencyHint:
      "Números mayores terminan la cola más rápido, pero usan más recursos del equipo.",
    losslessHint:
      "PNG, BMP y TIFF no pierden calidad, por lo que el ajuste de compresión no aplica y el archivo puede ser mayor.",
    fixedCodecWebm: "VP9 + Opus (estándar requerido por WebM)",
    fixedCodecAvi: "MPEG-4 + MP3 (estándar requerido por AVI)",
    resOriginal: "Mantener original",
    res1080p: "1080p (Full HD)",
    res720p: "720p (HD)",
    res480p: "480p (archivo más pequeño)",
    imgMax1920: "Hasta 1920 px",
    imgMax1280: "Hasta 1280 px",
    imgMax800: "Hasta 800 px",
    codecH264: "H.264 (abre en cualquier lugar)",
    codecHevc: "H.265 (archivo más pequeño)",
    fmtJpeg: "JPEG (más compatible)",
    fmtWebp: "WebP (archivo más pequeño)",
    fmtPng: "PNG (sin pérdida)",
    fmtBmp: "BMP (sin compresión)",
    fmtTiff: "TIFF (impresión)",
  },
  youtube: {
    stepsAriaLabel: "Pasos de la descarga",
    stepLinksLabel: "Enlaces",
    stepFormatLabel: "Formato",
    stepDownloadLabel: "Descargar",
    title: "Descargar vídeo",
    detail:
      "Pega uno o varios enlaces para descargar el vídeo completo o solo el audio",
    stepLinks: "Pega los enlaces",
    placeholder: "https://www.youtube.com/watch?v=...\nhttps://vimeo.com/...",
    pasteClipboard: "Pegar enlace",
    searching: "Buscando",
    searchingButton: "Buscando...",
    searchSingle: "Buscar vídeo",
    searchMany: (count: number) => `Buscar ${count} enlaces`,
    linksInList: (count: number) =>
      `${count} enlace${count === 1 ? "" : "s"} en la lista`,
    cookiesHint:
      "Un enlace por línea — la búsqueda empieza automáticamente al pegar. Si el sitio pide inicio de sesión, entra antes en Chrome, Edge o Firefox.",
    readyListTitle: "Listos para descargar",
    probeStatusTitle: "Vídeo encontrado",
    readyBadge: "Listo",
    removeLink: "Quitar enlace",
    stepMode: "¿Cómo quieres guardarlo?",
    modeVideo: "Vídeo completo",
    modeVideoDetail: "Imagen y sonido, listo para ver.",
    modeAudio: "Solo el audio",
    modeAudioDetail: "Solo el sonido, como música o pódcast.",
    videoQualityLabel: "Calidad del vídeo",
    videoQualityHint:
      "Calidades menores generan archivos más pequeños y descargan más rápido.",
    qualityBest: "Mejor disponible",
    quality1080: "Hasta 1080p (Full HD)",
    quality720: "Hasta 720p (HD)",
    quality480: "Hasta 480p (archivo más pequeño)",
    audioFormatLabel: "Formato de audio",
    audioFormatHint:
      "En caso de duda, elige MP3 — funciona en móviles, coches y ordenadores.",
    audioM4a: "M4A (buena calidad)",
    audioMp3: "MP3 (abre en cualquier lugar)",
    windowsVideosDir: "Carpeta Vídeos del sistema",
    batchDirHint:
      "Todos los archivos de esta cola se guardarán en esta carpeta.",
    dubbingTracksLabel: "Pistas de doblaje (YouTube)",
    dubbingTracksHint: "Elige qué idiomas de audio incluir en el MP4.",
    dubbingSelectTracks: "Idiomas seleccionados",
    dubbingSelectAll: "Seleccionar todas",
    dubbingOriginalOnly: "Solo original",
    dubbingOriginalBadge: "Original",
    dubbingCountBadge: (selected: number, total: number) =>
      `${selected}/${total}`,
    downloadSingle: "Descargar vídeo",
    downloadMany: (count: number) => `Descargar ${count} vídeos`,
    downloadHint:
      "Pega un enlace válido arriba. El botón se habilita en cuanto se cargue el vídeo.",
    queueTitle: "Cola de descargas",
    queueEmpty:
      "Cada descarga aparece aquí con progreso en tiempo real. Puedes cancelar cuando quieras.",
    cardDownloading: "Descargando",
    cardFinalizingSpeed: "uniendo archivo",
    cardAudioDetail: (fmt: string) => `Audio ${fmt}`,
    cardVideoDetail: (quality: string) =>
      `Vídeo ${quality === "best" ? "mejor disponible" : quality}`,
    errNoLinks: "Pega uno o más enlaces para continuar.",
    errProbeFirst: "Espera o haz clic en Buscar para cargar los enlaces.",
    errNoDir: "Elige una carpeta para guardar los archivos.",
  },
  screenshot: {
    title: "Captura de pantalla",
    detail: "Pulsa Impr Pant para capturar, anotar, copiar o guardar",
    stepHow: "Cómo hacer una captura",
    howPart1: "Pulsa",
    howKey: "Print Screen",
    howPart2:
      "en cualquier lugar. En el overlay, anota si quieres y copia o guarda. Cada captura aparece en esta lista.",
    howHint:
      "Copiar y guardar en el overlay no borra el historial. El archivo queda en la app para reabrirlo después.",
    stepDir: "Carpeta de destino",
    windowsPicturesDir: "Carpeta Imágenes del sistema",
    dirHint:
      "Guardar en el overlay y en esta página envía el archivo a esta carpeta.",
    stepHistory: "Capturas hechas",
    emptyHistory: "Aún no hay capturas. Usa Print Screen para capturar.",
    selectedAlt: "Captura seleccionada",
    deleteDialogTitle: "Eliminar captura",
    deleteDialogBody:
      "Esta captura saldrá de la lista y no se puede deshacer. ¿Seguro que quieres eliminarla?",
    toastCopied: "Imagen copiada al portapapeles",
    captureNow: "Capturar ahora",
  },
  snip: {
    toolFullscreen: "Pantalla completa",
    toolSelect: "Ajustar",
    toolPen: "Lápiz",
    toolArrow: "Flecha",
    toolRect: "Rectángulo",
    toolEllipse: "Elipse",
    toolText: "Texto",
    toolPixelate: "Mosaico",
    toolReselect: "Nueva selección",
    hintSelecting:
      "Pasa el ratón por ventana o borde · Clic para editar · Arrastra para área libre · Esc cancela",
  },
  settings: {
    title: "Configuración",
    detail:
      "Ajusta apariencia, carpetas predeterminadas y preajustes para que la app abra a tu gusto.",
    resetDefaults: "Restaurar valores",
    resetDone: "Configuración restaurada a los valores predeterminados.",
    appearanceTitle: "Apariencia",
    appearanceDetail: "Elige el tema visual y el idioma de la aplicación.",
    themeLabel: "Tema de la app",
    languageLabel: "Idioma",
    foldersTitle: "Carpetas predeterminadas",
    foldersDetail:
      "Define dónde se guardarán automáticamente los archivos procesados y descargas.",
    mediaDirLabel: "Vídeos e imágenes procesados",
    youtubeDirLabel: "Descargas de vídeo",
    youtubeDirPlaceholder: "Carpeta Descargas del sistema",
    useOriginalDir: "Usar carpeta original",
    useSystemDownloads: "Usar Descargas del sistema",
    videoTitle: "Preajustes de vídeo",
    videoDetail:
      "Valores iniciales al abrir las herramientas de compresión y conversión de vídeo.",
    videoCompressPresetLabel: "Modo predeterminado al comprimir",
    videoConvertFormatLabel: "Formato predeterminado al convertir",
    audioExtractFormatLabel: "Formato predeterminado al extraer audio",
    preferGpuLabel: "Usar GPU por defecto",
    preferGpuHint:
      "Acelera la conversión cuando hay una tarjeta compatible disponible.",
    gpuUnavailableHint: "No se detectó ninguna GPU compatible en este PC.",
    imageTitle: "Preajustes de imagen",
    imageDetail:
      "Valores iniciales al abrir las herramientas de compresión y conversión de imagen.",
    imageCompressPresetLabel: "Modo predeterminado al comprimir",
    imageConvertFormatLabel: "Formato predeterminado al convertir",
    youtubeTitle: "Preajustes de descarga",
    youtubeDetail: "Opciones iniciales al abrir el descargador de vídeos.",
    youtubeModeLabel: "Modo predeterminado",
    youtubeModeVideo: "Vídeo (MP4)",
    youtubeModeAudio: "Solo audio",
    youtubeQualityLabel: "Calidad predeterminada de vídeo",
    youtubeQualityBest: "Mejor disponible",
    youtubeAudioFormatLabel: "Formato predeterminado de audio",
    performanceTitle: "Rendimiento",
    performanceDetail:
      "Controla cuántas conversiones pueden ejecutarse a la vez en la cola.",
  },
  presets: {
    compress_web: {
      label: "Comprimir para enviar",
      description:
        "Hace el archivo mucho menor con una ligera pérdida de calidad.",
      bestFor: "Ideal para WhatsApp, correo y subida rápida",
    },
    compress_quality: {
      label: "Comprimir con calidad",
      description: "Reduce bastante el tamaño casi sin perder calidad visual.",
      bestFor: "Ideal para guardar vídeos importantes ocupando poco espacio",
    },
    convert_mp4: {
      label: "Convertir vídeo",
      description: "Cambia el tipo de archivo: MP4, MKV, MOV, WebM o AVI.",
      bestFor:
        "Útil cuando el vídeo no abre en algún programa o necesitas otro formato",
    },
    extract_audio: {
      label: "Extraer solo el audio",
      description: "Genera un archivo de audio (.m4a), sin la pista de vídeo.",
      bestFor: "Ideal para guardar música, pódcast o voz del vídeo",
    },
    gpu_nvenc: {
      label: "Comprimir con GPU (rápido)",
      description:
        "Usa la tarjeta gráfica (GPU) para convertir mucho más rápido.",
      bestFor: "Ideal cuando tienes muchos vídeos y prisa",
    },
  },
  videoFormats: {
    mp4: { bestFor: "El más compatible con móvil, WhatsApp y reproductores" },
    mkv: { bestFor: "Ideal para archivar, acepta casi cualquier códec" },
    mov: { bestFor: "Ideal para QuickTime, Final Cut y dispositivos Apple" },
    webm: { bestFor: "Ideal para webs y navegadores" },
    avi: { bestFor: "Útil cuando un programa antiguo pide AVI" },
  },
  audioFormats: {
    m4a: { bestFor: "Audio AAC, el más común en móviles e iTunes" },
    mp3: { bestFor: "El formato que casi cualquier dispositivo reproduce" },
    wav: { bestFor: "Sin pérdida, archivo grande — ideal para edición" },
    ogg: { bestFor: "Ideal para web y software libre" },
    flac: { bestFor: "Sin pérdida y más pequeño que WAV" },
  },
  imagePresets: {
    img_compress_web: {
      label: "Comprimir para enviar",
      description: "Hace el archivo mucho menor, en WebP.",
      bestFor: "Ideal para WhatsApp, correo y subida rápida",
    },
    img_compress_quality: {
      label: "Comprimir con calidad",
      description: "Reduce el tamaño casi sin perder nitidez.",
      bestFor: "Ideal para guardar fotos ocupando poco espacio",
    },
    img_convert_jpeg: {
      label: "Convertir a JPEG",
      description: "Cambia el formato a JPEG, el más compatible.",
      bestFor: "Útil cuando la imagen no abre en algún programa",
    },
    img_convert_png: {
      label: "Convertir a PNG",
      description: "Genera un PNG sin pérdida y con transparencia.",
      bestFor: "Ideal para capturas, logos e imágenes con fondo transparente",
    },
    img_convert_webp: {
      label: "Convertir a WebP",
      description: "Cambia el formato a WebP, menor que JPEG a igual calidad.",
      bestFor: "Ideal para web, app y envío cuando el destino acepta WebP",
    },
  },
  imageFormats: {
    jpeg: { bestFor: "El más compatible con foto, correo y móvil" },
    png: { bestFor: "Sin pérdida, con transparencia — capturas y logos" },
    webp: { bestFor: "Menor que JPEG a la misma calidad, ideal para web" },
    bmp: { bestFor: "Sin compresión, para programas antiguos" },
    tiff: { bestFor: "Ideal para impresión y edición profesional" },
  },
  sidecars: {
    bannerTitle: "Componentes ausentes o bloqueados",
    bannerBody: (names: string) =>
      `No se pudo ejecutar: ${names}. El antivirus puede haber bloqueado o eliminado los archivos.`,
    repairButton: "Auto-reparar",
    repairingButton: "Reparando...",
    configureButton: "Configurar ruta",
    dismissLabel: "Cerrar aviso",
    sectionTitle: "Componentes (FFmpeg y yt-dlp)",
    sectionDetail:
      "Estado de los ejecutables multimedia. Usa la auto-reparación para descargar o señala una carpeta o binario externo.",
    checkButton: "Verificar de nuevo",
    checkingButton: "Verificando...",
    repairSuccess: "Componentes verificados y reparados.",
    sourceBundled: "Integrado",
    sourceRepaired: "Auto-reparado",
    sourceCustom: "Externo",
    sourceMissing: "No disponible",
    customDirLabel: "Carpeta externa de binarios",
    customDirHint: "Carpeta con ffmpeg, ffprobe y yt-dlp (opcional).",
    customDirPlaceholder: "Usando binarios predeterminados",
    pickFolder: "Elegir carpeta",
    pickExe: "Elegir binario",
    clearPath: "Limpiar",
    customExeSection: "Ejecutables individuales (opcional)",
    ffmpegExeLabel: "Ruta de ffmpeg",
    ffprobeExeLabel: "Ruta de ffprobe",
    ytdlpExeLabel: "Ruta de yt-dlp",
    gallerydlExeLabel: "Ruta de gallery-dl",
    withError: "(con error)",
    restoreDefault: "Restaurar predeterminado",
    problemLabel: "Problema:",
    solutionLabel: "Cómo resolverlo:",
    customPathsToggle: "Rutas personalizadas y ejecutables externos",
    customPathsActive: "Activo",
  },
  updater: {
    badge: "Actualización",
    bannerTitle: (version: string) => `MediaKit v${version} disponible`,
    bannerBody:
      "Descarga e instala la nueva versión con firma verificada sin salir de la app.",
    releasedOn: (date: string) => `Publicada el ${date}`,
    verifiedLabel: "Firma verificada",
    notesToggle: "Ver novedades",
    notesHide: "Ocultar novedades",
    updateButton: "Actualizar y reiniciar",
    retryButton: "Reintentar",
    downloadingButton: "Descargando...",
    installingButton: "Instalando...",
    downloading: "Descargando paquete de actualización",
    installing: "Verificando firma y reiniciando...",
    dismissLabel: "Cerrar aviso de actualización",
  },
  imageDownload: {
    title: "Descargar imágenes",
    detail:
      "Analiza enlaces de Instagram, Pinterest, redes sociales o sitios web y descarga sus imágenes.",
    stepsAriaLabel: "Pasos de descarga de imágenes",
    stepLinkLabel: "Enlace",
    stepSelectLabel: "Imágenes y formato",
    stepDownloadLabel: "Descargar",
    stepLinks: "Pega el enlace de la página o publicación",
    pasteClipboard: "Pegar enlace",
    placeholder: "https://www.instagram.com/p/...",
    analyzeButton: "Analizar imágenes",
    analyzingButton: "Analizando...",
    cookiesHint:
      "En Windows, Chrome/Brave/Edge bloquean las cookies cuando están abiertos. Usa Firefox con sesión iniciada o importa un archivo cookies.txt.",
    cookiesOptional: "Cookies del navegador (opcional: cookies.txt)",
    cookiesFileLabel: "Cookies",
    pickCookiesFile: "Importar cookies.txt",
    howToExportCookies: "Cómo exportar cookies",
    cookiesGuideTitle: "Cómo exportar cookies.txt desde tu navegador",
    cookiesGuideClose: "Cerrar",
    cookiesGuideBrowsers: [
      {
        name: "Brave / Chrome / Edge",
        steps: [
          "Instala la extensión \"Get cookies.txt LOCALLY\" desde Chrome Web Store (funciona en Chrome, Brave y Edge).",
          "Abre Instagram (o Pinterest) en el navegador y verifica que hayas iniciado sesión.",
          "Haz clic en el icono de la extensión y pulsa \"Export\" para guardar el archivo cookies.txt.",
          "Vuelve a MediaKit, haz clic en \"Importar cookies.txt\" y selecciona el archivo guardado.",
        ],
      },
      {
        name: "Firefox",
        steps: [
          "En Firefox suele bastar con tener la sesión iniciada; o instala el complemento \"cookies.txt\" en Firefox Add-ons.",
          "Con la pestaña de Instagram/Pinterest abierta y logueada, pulsa el icono del complemento y guarda cookies.txt.",
          "Haz clic arriba en \"Importar cookies.txt\" y elige el archivo.",
        ],
      },
    ],
    emptyUrlError: "Pega la URL de una publicación o página para analizar.",
    noSelectionError: "Selecciona al menos una imagen para descargar.",
    missingOutputDirError: "Elige una carpeta para guardar las imágenes.",
    stepSelect: "Elige las imágenes y el formato de salida",
    foundCount: (count: number) =>
      count === 1 ? "1 imagen encontrada" : `${count} imágenes encontradas`,
    skippedVideos: (count: number) =>
      count === 1
        ? "Se omitió 1 vídeo del carrusel"
        : `Se omitieron ${count} vídeos del carrusel`,
    selectAll: "Seleccionar todas",
    clearSelection: "Limpiar",
    modeLabel: "Modo de salida",
    modeOriginal: "Original",
    modeOriginalHint: "Mantiene el formato y la resolución originales.",
    modeOptimize: "Comprimir / Optimizar",
    modeOptimizeHint: "Reduce el peso y redimensiona para web o envío.",
    presetLabel: "Objetivo rápido",
    formatLabel: "Formato de salida",
    maxSizeLabel: "Tamaño máximo (lado mayor)",
    sizeOriginal: "Original (sin redimensionar)",
    size1920: "1920 px (Full HD)",
    size1280: "1280 px (Web / envío)",
    size800: "800 px (Compacto)",
    outputDirLabel: "Guardar imágenes en",
    chooseOutputDir: "Elegir carpeta",
    downloadSingle: "Descargar 1 imagen",
    downloadMany: (count: number) => `Descargar ${count} imágenes`,
    queueTitle: "Cola de imágenes",
    queueEmpty: "Pega un enlace y elige las imágenes para empezar.",
    cardDownloading: "Descargando...",
    cardFinalizing: "Comprimiendo...",
    cardOriginalDetail: (ext: string) => `Original · ${ext.toUpperCase()}`,
    cardOptimizedDetail: (fmt: string, size: string) =>
      size === "original"
        ? `Optimizada · ${fmt.toUpperCase()}`
        : `Optimizada · ${fmt.toUpperCase()} · ${size}px`,
  },
  backendErrors: {
    videoUnavailable:
      "Este video no está disponible (privado, eliminado o restringido).",
    videoLoginRequired:
      "Este video requiere iniciar sesión. Inicia sesión en Chrome, Edge, Firefox u otro navegador en este equipo y vuelve a intentarlo.",
    videoBotCheck:
      "YouTube solicitó verificación anti-bot. Cierra por completo tu navegador, usa Firefox con sesión iniciada o importa un archivo cookies.txt.",
    videoCookiesDpapi:
      "El navegador bloqueó o cifró las cookies en Windows (DPAPI). Usa Firefox con sesión iniciada o importa un archivo cookies.txt.",
    videoCookiesLocked:
      "No se pudieron leer las cookies porque el navegador sigue abierto en segundo plano. Ciérralo por completo o importa un archivo cookies.txt.",
    videoCookiesMissing:
      "El archivo cookies.txt seleccionado no existe.",
    videoAgeRestricted:
      "Este video requiere iniciar sesión o verificación de edad. Inicia sesión en tu navegador y vuelve a intentarlo.",
    videoUnsupportedUrl:
      "No se reconoció este enlace. Revisa la dirección o prueba otro sitio.",
    videoReadFailed:
      "No se pudo leer este video. Revisa el enlace y vuelve a intentarlo.",
    videoReadFailedPrefix: (detail: string) =>
      `No se pudo leer este video: ${detail}`,
    videoIsPlaylist:
      "Este enlace es una lista de reproducción. Abre un video específico para descargarlo.",
    videoEmptyUrl: "Pega un enlace de video para continuar",
    videoInvalidUrl: "URL no válida: usa un enlace http:// o https://",
    ytdlpInvalidResponse: (detail: string) =>
      `Respuesta no válida de yt-dlp: ${detail}`,
    galleryCookiesLocked:
      "Chrome/Brave/Edge bloqueó o cifró las cookies en Windows. Cierra el navegador, usa Firefox con sesión iniciada o selecciona un archivo cookies.txt.",
    galleryLoginRequired:
      "Esta publicación requiere inicio de sesión/cookies. Usa Firefox con sesión iniciada o selecciona un archivo cookies.txt exportado del navegador.",
    galleryNotFound: "Publicación no encontrada o perfil privado.",
    galleryRateLimit:
      "Límite de solicitudes alcanzado. Espera unos instantes y vuelve a intentarlo.",
    galleryAnalyzeFailed: "Error al analizar el enlace.",
    galleryNoImages: "No se encontraron imágenes en esta página.",
    httpClientFailed: (detail: string) =>
      `Error al iniciar el cliente HTTP: ${detail}`,
    galleryPageAccessFailed: (detail: string) =>
      `No se pudo acceder a la página: ${detail}`,
    galleryPageHttpError: (detail: string) =>
      `La página devolvió un error HTTP: ${detail}`,
    galleryPageReadError: (detail: string) =>
      `Error al leer el contenido de la página: ${detail}`,
    galleryThumbFailed: (detail: string) =>
      `Error al cargar la miniatura: ${detail}`,
    galleryThumbHttpError: (detail: string) =>
      `Error HTTP en la miniatura: ${detail}`,
    galleryThumbBytesError: (detail: string) =>
      `Error al leer los bytes de la miniatura: ${detail}`,
    galleryCreateDirError: (detail: string) =>
      `No se pudo crear la carpeta de destino: ${detail}`,
    galleryDownloadHttpError: (detail: string) =>
      `Error HTTP al descargar la imagen: ${detail}`,
    galleryDownloadNetworkError: (detail: string) =>
      `Error de red al descargar la imagen: ${detail}`,
    galleryDownloadReadError: (detail: string) =>
      `Error al leer la imagen de la red: ${detail}`,
    gallerySaveError: (detail: string) => `Error al guardar la imagen: ${detail}`,
    galleryTempFileError: (detail: string) =>
      `Error al escribir el archivo temporal: ${detail}`,
    galleryFfmpegError: "Error al comprimir la imagen con FFmpeg.",
  },
};
