import type { Translations } from "./pt-BR";

type BackendErrors = Translations["backendErrors"];

const EXACT_ERROR_KEYS: Readonly<Record<string, keyof BackendErrors>> = {
  "Este vídeo não está disponível (privado, removido ou restrito).":
    "videoUnavailable",
  "O YouTube pediu verificação anti-bot. Feche totalmente o navegador, use o Firefox logado ou importe um arquivo cookies.txt.":
    "videoBotCheck",
  "O navegador bloqueou ou criptografou os cookies no Windows (DPAPI). Use o Firefox logado ou importe um arquivo cookies.txt.":
    "videoCookiesDpapi",
  "Não foi possível ler os cookies porque o navegador está aberto em segundo plano. Feche-o completamente ou importe um arquivo cookies.txt.":
    "videoCookiesLocked",
  "O arquivo cookies.txt selecionado não existe.":
    "videoCookiesMissing",
  "Este vídeo exige login. Entre na conta no Chrome, Edge, Firefox ou outro navegador neste computador e tente de novo.":
    "videoLoginRequired",
  "Este vídeo exige login ou confirmação de idade. Entre na conta no navegador e tente de novo.":
    "videoAgeRestricted",
  "Este link não foi reconhecido. Confira o endereço ou tente outro site.":
    "videoUnsupportedUrl",
  "Não foi possível ler este vídeo. Confira o link e tente de novo.":
    "videoReadFailed",
  "Este link é uma playlist. Abra um vídeo específico para baixar.":
    "videoIsPlaylist",
  "Cole um link de vídeo para continuar": "videoEmptyUrl",
  "URL inválida: use um link http:// ou https://": "videoInvalidUrl",
  "O Chrome/Brave/Edge bloqueou ou criptografou os cookies no Windows. Feche o navegador, use o Firefox logado, ou selecione um arquivo cookies.txt.":
    "galleryCookiesLocked",
  "Este post exige login/cookies. Use o Firefox logado na conta ou selecione um arquivo cookies.txt exportado do navegador.":
    "galleryLoginRequired",
  "Post não encontrado ou perfil privado.": "galleryNotFound",
  "Limite de requisições atingido. Aguarde alguns instantes e tente novamente.":
    "galleryRateLimit",
  "Falha ao analisar o link.": "galleryAnalyzeFailed",
  "Nenhuma imagem encontrada nesta página.": "galleryNoImages",
  "Falha ao comprimir imagem com FFmpeg.": "galleryFfmpegError",
};

const PREFIX_ERROR_FORMATTERS: ReadonlyArray<
  readonly [string, (errors: BackendErrors, detail: string) => string]
> = [
  ["Não foi possível ler este vídeo: ", (e, d) => e.videoReadFailedPrefix(d)],
  ["Resposta inválida do yt-dlp: ", (e, d) => e.ytdlpInvalidResponse(d)],
  ["Erro ao iniciar cliente HTTP: ", (e, d) => e.httpClientFailed(d)],
  ["Não foi possível acessar a página: ", (e, d) => e.galleryPageAccessFailed(d)],
  ["A página retornou erro HTTP: ", (e, d) => e.galleryPageHttpError(d)],
  ["Erro ao ler conteúdo da página: ", (e, d) => e.galleryPageReadError(d)],
  ["Falha ao carregar miniatura: ", (e, d) => e.galleryThumbFailed(d)],
  ["Erro HTTP na miniatura: ", (e, d) => e.galleryThumbHttpError(d)],
  ["Erro ao ler bytes da miniatura: ", (e, d) => e.galleryThumbBytesError(d)],
  [
    "Não foi possível criar a pasta de destino: ",
    (e, d) => e.galleryCreateDirError(d),
  ],
  ["Erro HTTP ao baixar imagem: ", (e, d) => e.galleryDownloadHttpError(d)],
  [
    "Falha de rede ao baixar imagem: ",
    (e, d) => e.galleryDownloadNetworkError(d),
  ],
  ["Erro ao ler imagem da rede: ", (e, d) => e.galleryDownloadReadError(d)],
  ["Erro ao salvar imagem: ", (e, d) => e.gallerySaveError(d)],
  ["Erro ao gravar arquivo temporário: ", (e, d) => e.galleryTempFileError(d)],
];

/** Translates known Portuguese backend error strings into the active UI locale. */
export function translateBackendError(
  message: string,
  t: Translations,
): string {
  const trimmed = message.trim();
  const exactKey = EXACT_ERROR_KEYS[trimmed];
  if (exactKey) {
    const entry = t.backendErrors[exactKey];
    if (typeof entry === "string") return entry;
  }

  for (const [prefix, format] of PREFIX_ERROR_FORMATTERS) {
    if (trimmed.startsWith(prefix)) {
      return format(t.backendErrors, trimmed.slice(prefix.length));
    }
  }

  return message;
}
