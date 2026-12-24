import type { Translations } from "./pt-BR";

export const fr: Translations = {
  common: {
    appName: "MediaKit",
    backHome: "Accueil",
    errorStamp: "Erreur",
    reasonStamp: "Motif",
    choose: "Choisir un dossier",
    cancel: "Annuler",
    retry: "Réessayer",
    openFolder: "Ouvrir le dossier",
    openFile: "Ouvrir le fichier",
    remove: "Retirer",
    delete: "Supprimer",
    copy: "Copier",
    copied: "Copié",
    save: "Enregistrer",
    saving: "Enregistrement",
    emptyQueue: "Aucun fichier en file",
    queuing: "Préparation...",
    start: "Démarrer",
    clearAll: "Vider la liste",
    recommended: "Recommandé",
    advancedOptions: "Options avancées",
    advancedHint:
      "Ajustez le format technique, la résolution et la vitesse si besoin.",
    originalSize: "taille d'origine",
    sameAsInputDir: "Même dossier que le fichier d'origine",
    outputDirLabel: "Où enregistrer",
    qualityLabel: "Qualité",
    qualityHigh: "Haute qualité",
    qualityBalanced: "Équilibré",
    qualitySmaller: "Fichier plus léger",
    concurrencyLabel: "Fichiers en simultané",
    stepAdjustments: "Emplacement et qualité",
    removeItem: (name: string) => `Retirer ${name}`,
    filesCount: (count: number) => `${count} fichier${count === 1 ? "" : "s"}`,
  },
  theme: {
    lightLabel: "Mode clair",
    darkLabel: "Mode sombre",
    toggleToLight: "Passer en mode clair",
    toggleToDark: "Passer en mode sombre",
  },
  sidebar: {
    ariaLabel: "Navigation principale",
    home: "Accueil",
    groupVideos: "Vidéos",
    groupImages: "Images",
    groupInternet: "Internet",
    groupCaptures: "Captures",
    activeJobs: (count: number) => `${count} en cours`,
    allReady: "Tout est prêt",
    gpuActive: "GPU actif",
    cpuMode: "Traitement local (CPU)",
  },
  qualitySimple: {
    smaller: "Taille minimale",
    smallerHint: "Idéal pour WhatsApp et l'e-mail",
    balanced: "Équilibré",
    balancedHint: "Bonne taille sans perte de netteté",
    high: "Qualité maximale",
    highHint: "Rendu quasi identique à l'original",
  },
  boardStatus: {
    queued: "En file",
    running: "En cours",
    finalizing: "Finalisation",
    completed: "Terminé",
    failed: "Échec",
    cancelled: "Annulé",
  },
  titleBar: {
    minimize: "Réduire",
    maximize: "Agrandir",
    restore: "Restaurer",
    closeToTray: "Réduire dans la zone de notification",
    settings: "Paramètres",
  },
  home: {
    badge: "Studio local prêt · Aucun envoi dans le cloud",
    greeting: "Que voulez-vous faire aujourd'hui ?",
    subtitle:
      "Choisissez un outil ci-dessous. Tout s'exécute localement sur votre ordinateur, sans envoyer de fichiers sur internet.",
    privacyLabel: "Confidentialité",
    privacyValue: "100% Hors ligne",
    engineLabel: "Moteur",
    engineGpu: "Mode GPU",
    engineCpu: "Mode CPU",
    queueLabel: "File",
    queueActive: (count: number) => `${count} actifs`,
    queueIdle: "Libre",
    toolsAriaLabel: "Outils disponibles",
    openTool: "Ouvrir l'outil",
    featureBatchTitle: "Plusieurs à la fois",
    featureBatchDetail: "Glissez un dossier ou tout un lot dans la file.",
    featureSafeTitle: "Originaux préservés",
    featureSafeDetail:
      "Nous créons toujours une copie sans supprimer votre fichier.",
    featureLimitsTitle: "Sans limites",
    featureLimitsDetail:
      "Sans filigrane, sans inscription et sans limite de taille.",
    tools: [
      {
        id: "video_compress" as const,
        name: "Compresser une vidéo",
        tag: "MP4 · MKV · MOV",
        detail:
          "Réduisez la taille du fichier pour l'envoyer sur WhatsApp ou libérer de l'espace tout en gardant une belle image.",
      },
      {
        id: "video_convert" as const,
        name: "Convertir une vidéo",
        tag: "MP4 · WebM · MP3",
        detail:
          "Changez le format vidéo pour le lire sur tout téléphone ou TV, ou extrayez uniquement l'audio.",
      },
      {
        id: "image_compress" as const,
        name: "Compresser des images",
        tag: "JPG · PNG · WebP",
        detail:
          "Allégez vos photos sans perdre en netteté, idéal pour le web, les e-mails et les envois rapides.",
      },
      {
        id: "image_convert" as const,
        name: "Convertir des images",
        tag: "JPG · PNG · WebP · TIFF",
        detail:
          "Transformez des photos HEIC, WebP ou PNG vers le format souhaité en quelques secondes.",
      },
      {
        id: "youtube" as const,
        name: "Télécharger une vidéo",
        tag: "YouTube · Vimeo",
        detail:
          "Collez des liens vidéo pour télécharger le film complet ou seulement la piste audio en MP3.",
      },
      {
        id: "image_download" as const,
        name: "Télécharger des images",
        tag: "Instagram · Pinterest · Web",
        detail:
          "Collez l'URL d'un post ou d'une page, choisissez les images et enregistrez-les originales ou compressées.",
      },
      {
        id: "screenshot" as const,
        name: "Capture d'écran",
        tag: "Capture rapide",
        detail:
          "Appuyez sur Impr écran partout pour recadrer, annoter, copier ou enregistrer.",
      },
    ],
  },
  dropZone: {
    defaultTitle: "Glissez vos vidéos ici",
    defaultHint:
      "Ou cliquez ici pour choisir un ou plusieurs fichiers sur votre ordinateur.",
    probingTitle: "Lecture des informations...",
    probingHint:
      "Vérification de la durée, de la résolution et de la taille de chaque vidéo.",
  },
  converter: {
    stepsAriaLabel: "Étapes du traitement",
    stepFiles: "Fichiers",
    stepGoal: "Objectif",
    stepStart: "Démarrer",
    compressTitle: "Compresser une vidéo",
    convertTitle: "Convertir une vidéo",
    compressDetail:
      "Choisissez vos vidéos, définissez l'objectif et cliquez sur démarrer",
    convertDetail: "Changez le format du fichier ou extrayez uniquement le son",
    stepChooseFiles: "Choisir les vidéos",
    dropTitle: "Glissez vos vidéos ici",
    dropCompressHint:
      "Accepte MP4, MKV, MOV, AVI et WebM. Cliquez pour en choisir une ou plusieurs.",
    dropConvertHint:
      "Accepte MP4, MKV, MOV, AVI et WebM. Cliquez pour en choisir une ou plusieurs.",
    selectedTitle: "Vidéos sélectionnées",
    noneSelected: "Aucune vidéo sélectionnée.",
    stepPreset: "Que voulez-vous faire ?",
    saveAudioAs: "Enregistrer l'audio en",
    convertTo: "Convertir en",
    startSingleCompress: "Compresser 1 vidéo",
    startManyCompress: (count: number) => `Compresser ${count} vidéos`,
    startSingleConvert: "Convertir 1 vidéo",
    startManyConvert: (count: number) => `Convertir ${count} vidéos`,
    startMany: (count: number) => `Lancer ${count} vidéos`,
    startHint: "Ajoutez au moins une vidéo ci-dessus pour activer le bouton.",
    queueCompressTitle: "File de compression",
    queueConvertTitle: "File de conversion",
    queueCompressEmpty:
      "Une fois lancé, chaque vidéo apparaît ici avec la progression en temps réel.",
    queueConvertEmpty:
      "Une fois lancé, chaque vidéo apparaît ici avec la progression en temps réel.",
    totalSizeSuffix: "au total",
  },
  imageConverter: {
    compressTitle: "Compresser des images",
    convertTitle: "Convertir des images",
    compressDetail: "Allégez vos photos tout en conservant un beau rendu",
    convertDetail: "Changez le format vers JPEG, PNG, WebP, BMP ou TIFF",
    stepChooseFiles: "Choisir les images",
    dropTitle: "Glissez vos images ici",
    dropCompressHint:
      "JPG, PNG, WebP, GIF, BMP, TIFF, HEIC et AVIF. Cliquez pour sélectionner.",
    dropConvertHint:
      "JPG, PNG, WebP, GIF, BMP, TIFF, HEIC et AVIF. Cliquez pour sélectionner.",
    dropProbingHint:
      "Vérification de la taille et des dimensions de chaque image.",
    selectedTitle: "Images sélectionnées",
    noneSelected: "Aucune image sélectionnée.",
    stepCompressPreset: "Que voulez-vous faire ?",
    stepConvertPreset: "Convertir en",
    startSingleCompress: "Compresser 1 image",
    startManyCompress: (count: number) => `Compresser ${count} images`,
    startSingleConvert: "Convertir 1 image",
    startManyConvert: (count: number) => `Convertir ${count} images`,
    startMany: (count: number) => `Lancer ${count} images`,
    startHint: "Ajoutez au moins une image ci-dessus pour activer le bouton.",
    queueCompressTitle: "File de compression",
    queueConvertTitle: "File de conversion",
    queueCompressEmpty:
      "Une fois lancé, chaque image apparaît ici avec la progression en temps réel.",
    queueConvertEmpty:
      "Une fois lancé, chaque image apparaît ici avec la progression en temps réel.",
    noImagesRecognized:
      "Aucune image reconnue. Utilisez JPG, PNG, WebP, GIF, BMP, TIFF, HEIC ou AVIF.",
    ignoredFiles: (skipped: number) =>
      `${skipped} fichier${skipped === 1 ? "" : "s"} ignoré${skipped === 1 ? "" : "s"} — seules les images sont acceptées ici.`,
  },
  outputSettings: {
    resolutionLabel: "Taille de l'image (résolution)",
    maxSizeLabel: "Largeur maximale",
    codecLabel: "Standard vidéo (codec)",
    formatLabel: "Format final",
    nvidiaLabel: "Accélérer avec carte graphique (GPU)",
    nvidiaUnsupportedFormat: "Ce format n'utilise pas l'accélération GPU.",
    nvidiaPresetLocked:
      "Cette option utilise déjà la carte graphique automatiquement.",
    nvidiaAvailable: "Convertit plus vite grâce à votre carte graphique.",
    nvidiaUnavailable: "Aucun GPU compatible détecté.",
    audioConcurrencyHint:
      "Des valeurs plus élevées terminent la file plus vite mais utilisent davantage de ressources.",
    losslessHint:
      "PNG, BMP et TIFF sont sans perte : la compression ne s'applique pas et le fichier peut être plus volumineux.",
    fixedCodecWebm: "VP9 + Opus (standard requis par WebM)",
    fixedCodecAvi: "MPEG-4 + MP3 (standard requis par AVI)",
    resOriginal: "Conserver l'original",
    res1080p: "1080p (Full HD)",
    res720p: "720p (HD)",
    res480p: "480p (fichier plus léger)",
    imgMax1920: "Jusqu'à 1920 px",
    imgMax1280: "Jusqu'à 1280 px",
    imgMax800: "Jusqu'à 800 px",
    codecH264: "H.264 (lisible partout)",
    codecHevc: "H.265 (fichier plus léger)",
    fmtJpeg: "JPEG (le plus compatible)",
    fmtWebp: "WebP (fichier plus léger)",
    fmtPng: "PNG (sans perte)",
    fmtBmp: "BMP (non compressé)",
    fmtTiff: "TIFF (impression)",
  },
  youtube: {
    stepsAriaLabel: "Étapes du téléchargement",
    stepLinksLabel: "Liens",
    stepFormatLabel: "Format",
    stepDownloadLabel: "Télécharger",
    title: "Télécharger une vidéo",
    detail:
      "Collez un ou plusieurs liens pour télécharger la vidéo complète ou l'audio seul",
    stepLinks: "Collez les liens",
    placeholder: "https://www.youtube.com/watch?v=...\nhttps://vimeo.com/...",
    pasteClipboard: "Coller le lien",
    searching: "Recherche",
    searchingButton: "Recherche...",
    searchSingle: "Rechercher la vidéo",
    searchMany: (count: number) => `Rechercher ${count} liens`,
    linksInList: (count: number) =>
      `${count} lien${count === 1 ? "" : "s"} dans la liste`,
    cookiesHint:
      "Un lien par ligne — la recherche démarre automatiquement au collage. Si le site demande une connexion, connectez-vous d'abord dans Chrome, Edge ou Firefox.",
    readyListTitle: "Prêts à télécharger",
    probeStatusTitle: "Vidéo trouvée",
    readyBadge: "Prêt",
    removeLink: "Retirer le lien",
    stepMode: "Comment voulez-vous enregistrer ?",
    modeVideo: "Vidéo complète",
    modeVideoDetail: "Image et son, prêt à regarder.",
    modeAudio: "Audio uniquement",
    modeAudioDetail: "Uniquement le son, comme musique ou podcast.",
    videoQualityLabel: "Qualité vidéo",
    videoQualityHint:
      "Une qualité moindre génère des fichiers plus légers et télécharge plus vite.",
    qualityBest: "Meilleure disponible",
    quality1080: "Jusqu'à 1080p (Full HD)",
    quality720: "Jusqu'à 720p (HD)",
    quality480: "Jusqu'à 480p (fichier plus léger)",
    audioFormatLabel: "Format audio",
    audioFormatHint:
      "En cas de doute, choisissez MP3 — compatible téléphone, voiture et ordinateur.",
    audioM4a: "M4A (bonne qualité)",
    audioMp3: "MP3 (lisible partout)",
    windowsVideosDir: "Dossier Vidéos du système",
    batchDirHint:
      "Tous les fichiers de cette file seront enregistrés dans ce dossier.",
    dubbingTracksLabel: "Pistes de doublage (YouTube)",
    dubbingTracksHint: "Choisissez les langues audio à inclure dans le MP4.",
    dubbingSelectTracks: "Langues sélectionnées",
    dubbingSelectAll: "Tout sélectionner",
    dubbingOriginalOnly: "Original seul",
    dubbingOriginalBadge: "Original",
    dubbingCountBadge: (selected: number, total: number) =>
      `${selected}/${total}`,
    downloadSingle: "Télécharger la vidéo",
    downloadMany: (count: number) => `Télécharger ${count} vidéos`,
    downloadHint:
      "Collez un lien valide ci-dessus. Le bouton s'active dès le chargement de la vidéo.",
    queueTitle: "File de téléchargement",
    queueEmpty:
      "Chaque téléchargement apparaît ici en temps réel. Vous pouvez annuler à tout moment.",
    cardDownloading: "Téléchargement",
    cardFinalizingSpeed: "assemblage du fichier",
    cardAudioDetail: (fmt: string) => `Audio ${fmt}`,
    cardVideoDetail: (quality: string) =>
      `Vidéo ${quality === "best" ? "meilleure disponible" : quality}`,
    errNoLinks: "Collez un ou plusieurs liens pour continuer.",
    errProbeFirst:
      "Attendez la fin de l'analyse ou cliquez sur Rechercher pour charger les liens.",
    errNoDir: "Choisissez un dossier pour enregistrer les fichiers.",
  },
  screenshot: {
    title: "Capture d'écran",
    detail:
      "Appuyez sur Impr écran pour capturer, annoter, copier ou enregistrer",
    stepHow: "Comment faire une capture",
    howPart1: "Appuyez sur",
    howKey: "Print Screen",
    howPart2:
      "n'importe où. Dans l'overlay, annotez si besoin puis copiez ou enregistrez. Chaque capture rejoint cette liste.",
    howHint:
      "Copier ou enregistrer dans l'overlay conserve l'historique. Le fichier reste dans l'app pour le rouvrir plus tard.",
    stepDir: "Dossier de destination",
    windowsPicturesDir: "Dossier Images du système",
    dirHint:
      "Enregistrer dans l'overlay et sur cette page place le fichier dans ce dossier.",
    stepHistory: "Captures effectuées",
    emptyHistory:
      "Aucune capture pour le moment. Utilisez Print Screen pour capturer.",
    selectedAlt: "Capture sélectionnée",
    deleteDialogTitle: "Supprimer la capture",
    deleteDialogBody:
      "Cette capture sera retirée de la liste de façon irréversible. Supprimer quand même ?",
    toastCopied: "Image copiée dans le presse-papiers",
    captureNow: "Capturer",
  },
  snip: {
    toolFullscreen: "Plein écran",
    toolSelect: "Ajuster",
    toolPen: "Stylo",
    toolArrow: "Flèche",
    toolRect: "Rectangle",
    toolEllipse: "Ellipse",
    toolText: "Texte",
    toolPixelate: "Mosaïque",
    toolReselect: "Nouvelle zone",
    hintSelecting:
      "Survolez une fenêtre ou un bord · Cliquez pour éditer · Glissez pour zone libre · Échap annule",
  },
  settings: {
    title: "Paramètres",
    detail:
      "Ajustez l'apparence, les dossiers par défaut et les préréglages selon vos préférences.",
    resetDefaults: "Rétablir par défaut",
    resetDone: "Paramètres rétablis par défaut.",
    appearanceTitle: "Apparence",
    appearanceDetail:
      "Choisissez le thème visuel et la langue de l'application.",
    themeLabel: "Thème de l'app",
    languageLabel: "Langue",
    foldersTitle: "Dossiers par défaut",
    foldersDetail:
      "Définissez où les fichiers traités et téléchargements sont enregistrés automatiquement.",
    mediaDirLabel: "Vidéos et images traitées",
    youtubeDirLabel: "Téléchargements vidéo",
    youtubeDirPlaceholder: "Dossier Téléchargements du système",
    useOriginalDir: "Utiliser le dossier d'origine",
    useSystemDownloads: "Utiliser Téléchargements du système",
    videoTitle: "Préréglages vidéo",
    videoDetail:
      "Valeurs initiales lors de l'ouverture des outils de compression et conversion vidéo.",
    videoCompressPresetLabel: "Mode par défaut en compression",
    videoConvertFormatLabel: "Format par défaut en conversion",
    audioExtractFormatLabel: "Format par défaut en extraction audio",
    preferGpuLabel: "Utiliser le GPU par défaut",
    preferGpuHint:
      "Accélère la conversion lorsqu'une carte compatible est disponible.",
    gpuUnavailableHint: "Aucun GPU compatible détecté sur ce PC.",
    imageTitle: "Préréglages image",
    imageDetail:
      "Valeurs initiales lors de l'ouverture des outils de compression et conversion d'image.",
    imageCompressPresetLabel: "Mode par défaut en compression",
    imageConvertFormatLabel: "Format par défaut en conversion",
    youtubeTitle: "Préréglages de téléchargement",
    youtubeDetail: "Options initiales à l'ouverture du téléchargeur de vidéos.",
    youtubeModeLabel: "Mode par défaut",
    youtubeModeVideo: "Vidéo (MP4)",
    youtubeModeAudio: "Audio seul",
    youtubeQualityLabel: "Qualité vidéo par défaut",
    youtubeQualityBest: "Meilleure disponible",
    youtubeAudioFormatLabel: "Format audio par défaut",
    performanceTitle: "Performances",
    performanceDetail:
      "Contrôlez le nombre de conversions simultanées dans la file.",
  },
  presets: {
    compress_web: {
      label: "Compresser pour envoyer",
      description:
        "Réduit fortement le fichier avec une légère perte de qualité.",
      bestFor: "Idéal pour WhatsApp, e-mail et envoi rapide",
    },
    compress_quality: {
      label: "Compresser avec qualité",
      description:
        "Réduit nettement la taille presque sans perte de qualité visuelle.",
      bestFor:
        "Idéal pour archiver des vidéos importantes en occupant peu d'espace",
    },
    convert_mp4: {
      label: "Convertir la vidéo",
      description: "Change le type de fichier : MP4, MKV, MOV, WebM ou AVI.",
      bestFor:
        "Utile quand la vidéo ne s'ouvre pas ou qu'il faut un autre format",
    },
    extract_audio: {
      label: "Extraire l'audio seul",
      description: "Génère un fichier audio (.m4a), sans la piste vidéo.",
      bestFor: "Idéal pour garder une musique, un podcast ou une voix",
    },
    gpu_nvenc: {
      label: "Compresser avec GPU (rapide)",
      description:
        "Utilise la carte graphique (GPU) pour convertir bien plus vite.",
      bestFor: "Idéal si vous avez beaucoup de vidéos et êtes pressé",
    },
  },
  videoFormats: {
    mp4: { bestFor: "Le plus compatible mobile, WhatsApp et lecteurs" },
    mkv: { bestFor: "Idéal pour archiver, accepte presque tout codec" },
    mov: { bestFor: "Idéal pour QuickTime, Final Cut et appareils Apple" },
    webm: { bestFor: "Idéal pour sites web et navigateurs" },
    avi: { bestFor: "Utile quand un ancien logiciel exige AVI" },
  },
  audioFormats: {
    m4a: { bestFor: "Audio AAC, le plus courant sur mobile et iTunes" },
    mp3: { bestFor: "Le format lu par presque tous les appareils" },
    wav: { bestFor: "Sans perte, fichier lourd — idéal pour le montage" },
    ogg: { bestFor: "Idéal pour le web et les logiciels libres" },
    flac: { bestFor: "Sans perte et plus léger que WAV" },
  },
  imagePresets: {
    img_compress_web: {
      label: "Compresser pour envoyer",
      description: "Rend le fichier beaucoup plus léger, en WebP.",
      bestFor: "Idéal pour WhatsApp, e-mail et envoi rapide",
    },
    img_compress_quality: {
      label: "Compresser avec qualité",
      description: "Réduit la taille presque sans perdre en netteté.",
      bestFor: "Idéal pour conserver des photos en économisant de l'espace",
    },
    img_convert_jpeg: {
      label: "Convertir en JPEG",
      description: "Passe au format JPEG, le plus compatible.",
      bestFor: "Utile quand l'image ne s'ouvre pas dans un autre logiciel",
    },
    img_convert_png: {
      label: "Convertir en PNG",
      description: "Génère un PNG sans perte et avec transparence.",
      bestFor: "Idéal pour captures, logos et fonds transparents",
    },
    img_convert_webp: {
      label: "Convertir en WebP",
      description: "Passe au format WebP, plus léger que JPEG à qualité égale.",
      bestFor: "Idéal pour le web, les apps et l'envoi si WebP est accepté",
    },
  },
  imageFormats: {
    jpeg: { bestFor: "Le plus compatible pour photo, e-mail et mobile" },
    png: { bestFor: "Sans perte avec transparence — captures et logos" },
    webp: { bestFor: "Plus léger que JPEG à qualité égale, idéal pour le web" },
    bmp: { bestFor: "Sans compression, pour anciens logiciels" },
    tiff: { bestFor: "Idéal pour l'impression et l'édition professionnelle" },
  },
  sidecars: {
    bannerTitle: "Composants manquants ou bloqués",
    bannerBody: (names: string) =>
      `Impossible d'exécuter : ${names}. L'antivirus a peut-être bloqué ou supprimé les fichiers.`,
    repairButton: "Auto-réparer",
    repairingButton: "Réparation...",
    configureButton: "Configurer le chemin",
    dismissLabel: "Fermer l'avis",
    sectionTitle: "Composants (FFmpeg et yt-dlp)",
    sectionDetail:
      "État des exécutables multimédias. Utilisez l'auto-réparation ou indiquez un dossier ou binaire externe.",
    checkButton: "Vérifier à nouveau",
    checkingButton: "Vérification...",
    repairSuccess: "Composants vérifiés et réparés.",
    sourceBundled: "Intégré",
    sourceRepaired: "Réparé",
    sourceCustom: "Externe",
    sourceMissing: "Indisponible",
    customDirLabel: "Dossier externe des binaires",
    customDirHint: "Dossier contenant ffmpeg, ffprobe et yt-dlp (optionnel).",
    customDirPlaceholder: "Binaires par défaut utilisés",
    pickFolder: "Choisir dossier",
    pickExe: "Choisir binaire",
    clearPath: "Effacer",
    customExeSection: "Exécutables individuels (optionnel)",
    ffmpegExeLabel: "Chemin de ffmpeg",
    ffprobeExeLabel: "Chemin de ffprobe",
    ytdlpExeLabel: "Chemin de yt-dlp",
    gallerydlExeLabel: "Chemin de gallery-dl",
    withError: "(en erreur)",
    restoreDefault: "Restaurer par défaut",
    problemLabel: "Problème :",
    solutionLabel: "Comment résoudre :",
    customPathsToggle: "Chemins personnalisés et exécutables externes",
    customPathsActive: "Actif",
  },
  updater: {
    badge: "Mise à jour",
    bannerTitle: (version: string) => `MediaKit v${version} disponible`,
    bannerBody:
      "Téléchargez et installez la mise à jour signée directement depuis l'application.",
    releasedOn: (date: string) => `Publiée le ${date}`,
    verifiedLabel: "Signature vérifiée",
    notesToggle: "Nouveautés",
    notesHide: "Masquer",
    updateButton: "Mettre à jour et redémarrer",
    retryButton: "Réessayer",
    downloadingButton: "Téléchargement...",
    installingButton: "Installation...",
    downloading: "Téléchargement de la mise à jour",
    installing: "Vérification de la signature et redémarrage...",
    dismissLabel: "Fermer l'avis de mise à jour",
  },
  imageDownload: {
    title: "Télécharger des images",
    detail:
      "Analysez des liens Instagram, Pinterest, réseaux sociaux ou pages web et téléchargez leurs images.",
    stepsAriaLabel: "Étapes de téléchargement d'images",
    stepLinkLabel: "Lien",
    stepSelectLabel: "Images et format",
    stepDownloadLabel: "Télécharger",
    stepLinks: "Collez l'URL de la page ou du post",
    pasteClipboard: "Coller le lien",
    placeholder: "https://www.instagram.com/p/...",
    analyzeButton: "Analyser les images",
    analyzingButton: "Analyse...",
    cookiesHint:
      "Sous Windows, Chrome/Brave/Edge verrouillent les cookies ouverts. Utilisez Firefox connecté ou importez un fichier cookies.txt.",
    cookiesOptional: "Cookies du navigateur (optionnel : cookies.txt)",
    cookiesFileLabel: "Cookies",
    pickCookiesFile: "Importer cookies.txt",
    howToExportCookies: "Comment exporter les cookies",
    cookiesGuideTitle: "Comment exporter cookies.txt depuis votre navigateur",
    cookiesGuideClose: "Fermer",
    cookiesGuideBrowsers: [
      {
        name: "Brave / Chrome / Edge",
        steps: [
          "Installez l'extension « Get cookies.txt LOCALLY » depuis le Chrome Web Store (compatible Chrome, Brave et Edge).",
          "Ouvrez Instagram (ou Pinterest) dans ce navigateur et vérifiez que vous êtes connecté.",
          "Cliquez sur l'icône de l'extension puis sur « Export » pour enregistrer le fichier cookies.txt.",
          "Revenez dans MediaKit, cliquez sur « Importer cookies.txt » et sélectionnez le fichier.",
        ],
      },
      {
        name: "Firefox",
        steps: [
          "Sous Firefox, rester connecté suffit généralement — sinon installez le module « cookies.txt » depuis Firefox Add-ons.",
          "Avec l'onglet Instagram/Pinterest ouvert et connecté, cliquez sur l'icône du module et enregistrez cookies.txt.",
          "Cliquez sur « Importer cookies.txt » ci-dessus et choisissez le fichier.",
        ],
      },
    ],
    emptyUrlError: "Collez l'URL d'un post ou d'une page à analyser.",
    noSelectionError: "Sélectionnez au moins une image à télécharger.",
    missingOutputDirError: "Choisissez un dossier pour enregistrer les images.",
    stepSelect: "Choisissez les images et le format de sortie",
    foundCount: (count: number) =>
      count === 1 ? "1 image trouvée" : `${count} images trouvées`,
    skippedVideos: (count: number) =>
      count === 1
        ? "1 vidéo du carrousel ignorée"
        : `${count} vidéos du carrousel ignorées`,
    selectAll: "Tout sélectionner",
    clearSelection: "Effacer",
    modeLabel: "Mode de sortie",
    modeOriginal: "Original",
    modeOriginalHint: "Conserve le format et la résolution d'origine.",
    modeOptimize: "Compresser / Optimiser",
    modeOptimizeHint: "Réduit la taille et redimensionne pour le web ou l'envoi.",
    presetLabel: "Objectif rapide",
    formatLabel: "Format de sortie",
    maxSizeLabel: "Taille maximale (grand côté)",
    sizeOriginal: "Original (sans redimensionner)",
    size1920: "1920 px (Full HD)",
    size1280: "1280 px (Web / partage)",
    size800: "800 px (Compact)",
    outputDirLabel: "Enregistrer les images dans",
    chooseOutputDir: "Choisir un dossier",
    downloadSingle: "Télécharger 1 image",
    downloadMany: (count: number) => `Télécharger ${count} images`,
    queueTitle: "File d'images",
    queueEmpty: "Collez un lien et choisissez des images pour commencer.",
    cardDownloading: "Téléchargement...",
    cardFinalizing: "Compression...",
    cardOriginalDetail: (ext: string) => `Original · ${ext.toUpperCase()}`,
    cardOptimizedDetail: (fmt: string, size: string) =>
      size === "original"
        ? `Optimisée · ${fmt.toUpperCase()}`
        : `Optimisée · ${fmt.toUpperCase()} · ${size}px`,
  },
  backendErrors: {
    videoUnavailable:
      "Cette vidéo n'est pas disponible (privée, supprimée ou restreinte).",
    videoLoginRequired:
      "Cette vidéo nécessite une connexion. Connectez-vous dans Chrome, Edge, Firefox ou un autre navigateur sur cet ordinateur et réessayez.",
    videoBotCheck:
      "YouTube a demandé une vérification anti-bot. Fermez complètement votre navigateur, utilisez Firefox connecté ou importez un fichier cookies.txt.",
    videoCookiesDpapi:
      "Le navigateur a bloqué ou chiffré les cookies sous Windows (DPAPI). Utilisez Firefox connecté ou importez un fichier cookies.txt.",
    videoCookiesLocked:
      "Impossible de lire les cookies car le navigateur tourne en arrière-plan. Fermez-le complètement ou importez un fichier cookies.txt.",
    videoCookiesMissing:
      "Le fichier cookies.txt sélectionné n'existe pas.",
    videoAgeRestricted:
      "Cette vidéo nécessite une connexion ou une confirmation d'âge. Connectez-vous dans votre navigateur et réessayez.",
    videoUnsupportedUrl:
      "Ce lien n'a pas été reconnu. Vérifiez l'adresse ou essayez un autre site.",
    videoReadFailed:
      "Impossible de lire cette vidéo. Vérifiez le lien et réessayez.",
    videoReadFailedPrefix: (detail: string) =>
      `Impossible de lire cette vidéo : ${detail}`,
    videoIsPlaylist:
      "Ce lien est une playlist. Ouvrez une vidéo spécifique pour la télécharger.",
    videoEmptyUrl: "Collez un lien vidéo pour continuer",
    videoInvalidUrl: "URL invalide : utilisez un lien http:// ou https://",
    ytdlpInvalidResponse: (detail: string) =>
      `Réponse invalide de yt-dlp : ${detail}`,
    galleryCookiesLocked:
      "Chrome/Brave/Edge a verrouillé ou chiffré les cookies sur Windows. Fermez le navigateur, utilisez Firefox connecté ou importez un fichier cookies.txt.",
    galleryLoginRequired:
      "Cette publication nécessite une connexion/des cookies. Utilisez Firefox connecté ou importez un fichier cookies.txt exporté depuis votre navigateur.",
    galleryNotFound: "Publication introuvable ou profil privé.",
    galleryRateLimit:
      "Limite de requêtes atteinte. Patientez quelques instants et réessayez.",
    galleryAnalyzeFailed: "Échec de l'analyse du lien.",
    galleryNoImages: "Aucune image trouvée sur cette page.",
    httpClientFailed: (detail: string) =>
      `Erreur lors du démarrage du client HTTP : ${detail}`,
    galleryPageAccessFailed: (detail: string) =>
      `Impossible d'accéder à la page : ${detail}`,
    galleryPageHttpError: (detail: string) =>
      `La page a renvoyé une erreur HTTP : ${detail}`,
    galleryPageReadError: (detail: string) =>
      `Erreur lors de la lecture du contenu de la page : ${detail}`,
    galleryThumbFailed: (detail: string) =>
      `Échec du chargement de la miniature : ${detail}`,
    galleryThumbHttpError: (detail: string) =>
      `Erreur HTTP sur la miniature : ${detail}`,
    galleryThumbBytesError: (detail: string) =>
      `Erreur lors de la lecture de la miniature : ${detail}`,
    galleryCreateDirError: (detail: string) =>
      `Impossible de créer le dossier de destination : ${detail}`,
    galleryDownloadHttpError: (detail: string) =>
      `Erreur HTTP lors du téléchargement de l'image : ${detail}`,
    galleryDownloadNetworkError: (detail: string) =>
      `Erreur réseau lors du téléchargement de l'image : ${detail}`,
    galleryDownloadReadError: (detail: string) =>
      `Erreur lors de la lecture de l'image depuis le réseau : ${detail}`,
    gallerySaveError: (detail: string) =>
      `Erreur lors de l'enregistrement de l'image : ${detail}`,
    galleryTempFileError: (detail: string) =>
      `Erreur lors de l'écriture du fichier temporaire : ${detail}`,
    galleryFfmpegError: "Échec de la compression de l'image avec FFmpeg.",
  },
};
