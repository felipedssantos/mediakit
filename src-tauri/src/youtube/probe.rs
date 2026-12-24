use serde_json::Value;
use tauri::{AppHandle, Manager};

use crate::error::{AppError, AppResult};
use crate::sidecar::run_output;
use crate::types::YoutubeVideo;
use crate::youtube::cookies::{self, CookieCache};

/// Probes a media URL via `yt-dlp`, using an explicit `cookies.txt` file when provided
/// or cycling through cached/installed browser cookies otherwise.
pub async fn probe_url(
    app: &AppHandle,
    url: &str,
    cookies_path: Option<&str>,
) -> AppResult<YoutubeVideo> {
    let url = crate::youtube::validate_media_url(url)?;

    let explicit_cookies = cookies_path.map(str::trim).filter(|p| !p.is_empty());
    if let Some(path) = explicit_cookies {
        if !std::path::Path::new(path).is_file() {
            return Err(AppError::validation(
                "O arquivo cookies.txt selecionado não existe.",
            ));
        }
        return probe_once(app, url, None, Some(path))
            .await
            .map_err(|detail| AppError::message(humanize_ytdlp_error(&detail)));
    }

    let cache = app.state::<CookieCache>();
    let mut last_detail = String::new();
    for browser in cache.attempts() {
        match probe_once(app, url, browser.as_deref(), None).await {
            Ok(video) => {
                cache.remember(browser);
                return Ok(video);
            }
            Err(detail) => {
                last_detail = detail;
                if !cookies::should_try_next_browser(&last_detail) {
                    return Err(AppError::message(humanize_ytdlp_error(&last_detail)));
                }
            }
        }
    }

    Err(AppError::message(humanize_ytdlp_error(&last_detail)))
}

async fn probe_once(
    app: &AppHandle,
    url: &str,
    browser: Option<&str>,
    cookies_path: Option<&str>,
) -> Result<YoutubeVideo, String> {
    let mut args = vec![
        "-J".into(),
        "--no-warnings".into(),
        "--no-playlist".into(),
        "--skip-download".into(),
    ];
    if let Some(path) = cookies_path {
        args.push("--cookies".into());
        args.push(path.to_string());
    } else if let Some(name) = browser {
        args.push("--cookies-from-browser".into());
        args.push(name.to_string());
    }
    args.push("--".into());
    args.push(url.to_string());

    let output = run_output(app, "yt-dlp", &args)
        .await
        .map_err(|e| e.to_string())?;

    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        let stdout = String::from_utf8_lossy(&output.stdout);
        let detail = if !stderr.trim().is_empty() {
            stderr
        } else {
            stdout
        };
        return Err(detail.into_owned());
    }

    let json: Value = serde_json::from_slice(&output.stdout)
        .map_err(|e| format!("Resposta inválida do yt-dlp: {e}"))?;

    parse_video(json).map_err(|e| e.to_string())
}

pub fn parse_video(json: Value) -> AppResult<YoutubeVideo> {
    if json.get("_type").and_then(Value::as_str) == Some("playlist") {
        return Err(AppError::validation(
            "Este link é uma playlist. Abra um vídeo específico para baixar.",
        ));
    }

    let id = json
        .get("id")
        .and_then(Value::as_str)
        .unwrap_or("video")
        .to_string();
    let title = json
        .get("title")
        .and_then(Value::as_str)
        .unwrap_or("Vídeo")
        .to_string();
    let channel = json
        .get("channel")
        .or_else(|| json.get("uploader"))
        .and_then(Value::as_str)
        .unwrap_or("Canal desconhecido")
        .to_string();
    let duration = json.get("duration").and_then(Value::as_f64).unwrap_or(0.0);
    let thumbnail = json
        .get("thumbnail")
        .and_then(Value::as_str)
        .map(str::to_string)
        .or_else(|| {
            json.get("thumbnails")
                .and_then(Value::as_array)
                .and_then(|items| items.last())
                .and_then(|item| item.get("url"))
                .and_then(Value::as_str)
                .map(str::to_string)
        });
    let url = json
        .get("webpage_url")
        .or_else(|| json.get("original_url"))
        .and_then(Value::as_str)
        .unwrap_or("")
        .to_string();

    let source = source_from_json(&json);
    let formats = json.get("formats").and_then(Value::as_array);
    let available_heights = formats
        .map(|list| crate::youtube::extract_available_heights(list))
        .unwrap_or_default();
    let audio_tracks = if source
        .as_deref()
        .is_some_and(|name| name.eq_ignore_ascii_case("youtube"))
    {
        formats
            .map(|list| {
                crate::youtube::extract_dubbing_audio_choices(list)
                    .into_iter()
                    .map(|choice| choice.track)
                    .collect()
            })
            .unwrap_or_default()
    } else {
        Vec::new()
    };

    Ok(YoutubeVideo {
        id,
        title,
        channel,
        duration,
        thumbnail,
        url,
        source,
        audio_tracks,
        available_heights,
    })
}

fn source_from_json(json: &Value) -> Option<String> {
    json.get("extractor_key")
        .or_else(|| json.get("extractor"))
        .and_then(Value::as_str)
        .map(|raw| {
            let trimmed = raw.trim();
            trimmed.strip_suffix("IE").unwrap_or(trimmed).to_string()
        })
        .filter(|name| !name.is_empty() && !name.eq_ignore_ascii_case("generic"))
}

pub fn humanize_ytdlp_error(detail: &str) -> String {
    let trimmed = detail.trim();
    if trimmed.starts_with("Este ")
        || trimmed.starts_with("Não ")
        || trimmed.starts_with("Cole ")
        || trimmed.starts_with("Falha ")
        || trimmed.starts_with("Resposta ")
        || trimmed.starts_with("yt-dlp ")
    {
        return trimmed.to_string();
    }

    let lower = detail.to_lowercase();
    if lower.contains("video unavailable") || lower.contains("private video") {
        "Este vídeo não está disponível (privado, removido ou restrito).".into()
    } else if lower.contains("not a bot")
        || lower.contains("confirm you're not")
        || lower.contains("confirm you’re not")
    {
        "O YouTube pediu verificação anti-bot. Feche totalmente o navegador, use o Firefox logado ou importe um arquivo cookies.txt.".into()
    } else if lower.contains("dpapi") || lower.contains("failed to decrypt") {
        "O navegador bloqueou ou criptografou os cookies no Windows (DPAPI). Use o Firefox logado ou importe um arquivo cookies.txt.".into()
    } else if lower.contains("could not copy") {
        "Não foi possível ler os cookies porque o navegador está aberto em segundo plano. Feche-o completamente ou importe um arquivo cookies.txt.".into()
    } else if lower.contains("sign in")
        || lower.contains("login required")
        || lower.contains("cookies")
        || lower.contains("failed to load cookies")
    {
        "Este vídeo exige login. Entre na conta no Chrome, Edge, Firefox ou outro navegador neste computador e tente de novo.".into()
    } else if lower.contains("age") {
        "Este vídeo exige login ou confirmação de idade. Entre na conta no navegador e tente de novo.".into()
    } else if lower.contains("unsupported url") || lower.contains("is not a valid url") {
        "Este link não foi reconhecido. Confira o endereço ou tente outro site.".into()
    } else if detail.trim().is_empty() {
        "Não foi possível ler este vídeo. Confira o link e tente de novo.".into()
    } else {
        let relevant = detail
            .lines()
            .rev()
            .map(str::trim)
            .find(|line| line.to_ascii_lowercase().contains("error:"))
            .or_else(|| {
                detail
                    .lines()
                    .rev()
                    .map(str::trim)
                    .find(|line| !line.is_empty() && !line.starts_with("[download]"))
            })
            .or_else(|| {
                detail
                    .lines()
                    .rev()
                    .map(str::trim)
                    .find(|line| !line.is_empty())
            })
            .unwrap_or(detail.trim());
        format!("Não foi possível ler este vídeo: {relevant}")
    }
}

#[cfg(test)]
mod tests {
    use serde_json::json;

    use super::{humanize_ytdlp_error, parse_video};

    #[test]
    fn rejects_playlist_payload() {
        let err = parse_video(json!({ "_type": "playlist" })).unwrap_err();
        assert!(err.to_string().contains("playlist"));
    }

    #[test]
    fn parses_video_with_fallback_thumbnail_and_source() {
        let video = parse_video(json!({
            "id": "abc",
            "title": "Demo",
            "uploader": "UploaderName",
            "duration": 42.0,
            "thumbnails": [{"url": "https://img/1.jpg"}, {"url": "https://img/2.jpg"}],
            "original_url": "https://youtu.be/abc",
            "extractor_key": "YoutubeIE"
        }))
        .unwrap();

        assert_eq!(video.channel, "UploaderName");
        assert_eq!(video.thumbnail.as_deref(), Some("https://img/2.jpg"));
        assert_eq!(video.source.as_deref(), Some("Youtube"));
    }

    #[test]
    fn extracts_unique_video_heights_descending() {
        let video = parse_video(json!({
            "id": "abc",
            "title": "4K Demo",
            "formats": [
                {"vcodec": "none", "acodec": "mp4a", "height": null},
                {"vcodec": "avc1", "acodec": "none", "height": 480},
                {"vcodec": "vp9", "acodec": "none", "height": 2160},
                {"vcodec": "av01", "acodec": "none", "height": 1080},
                {"vcodec": "avc1", "acodec": "none", "height": 1080},
                {"vcodec": "vp9", "acodec": "none", "height": 1440},
                {"vcodec": "avc1", "acodec": "none", "height": 720}
            ]
        }))
        .unwrap();

        assert_eq!(video.available_heights, vec![2160, 1440, 1080, 720, 480]);
    }

    #[test]
    fn filters_drm_and_mhtml_storyboards_from_heights() {
        let video = parse_video(json!({
            "id": "drm",
            "title": "Filtered Demo",
            "formats": [
                {"vcodec": "vp9", "ext": "webm", "protocol": "https", "has_drm": true, "height": 2160},
                {"vcodec": "images", "ext": "mhtml", "protocol": "https", "height": 1440},
                {"vcodec": "images", "ext": "jpg", "protocol": "mhtml", "height": 360},
                {"vcodec": "avc1", "ext": "mp4", "protocol": "https", "has_drm": false, "height": 1080}
            ]
        }))
        .unwrap();

        assert_eq!(video.available_heights, vec![1080]);
    }

    #[test]
    fn humanizes_common_ytdlp_errors() {
        assert!(
            humanize_ytdlp_error("ERROR: Sign in to confirm you're not a bot")
                .contains("anti-bot")
        );
        assert!(
            humanize_ytdlp_error("ERROR: Failed to decrypt with DPAPI").contains("DPAPI")
        );
        assert!(
            humanize_ytdlp_error("ERROR: Could not copy Chrome cookie database")
                .contains("segundo plano")
        );
        assert!(
            humanize_ytdlp_error("ERROR: Login required to view this video").contains("login")
        );
        assert!(humanize_ytdlp_error("ERROR: Video unavailable").contains("não está disponível"));
        let mixed_tail = "[download] 0.0% of 2.18GiB at 2.44MiB/s ETA 15:14\nERROR: Did not get any data blocks";
        assert_eq!(
            humanize_ytdlp_error(mixed_tail),
            "Não foi possível ler este vídeo: ERROR: Did not get any data blocks"
        );
    }
}
