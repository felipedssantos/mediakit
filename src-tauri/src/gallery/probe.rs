use std::collections::{HashMap, HashSet};
use std::time::Duration;

use base64::Engine;
use serde_json::Value;
use tauri::{AppHandle, Manager};

use crate::error::{AppError, AppResult};
use crate::gallery::validate_gallery_url;
use crate::sidecar::run_output;
use crate::types::{GalleryImageItem, GalleryProbeResult};
use crate::youtube::cookies::{self, CookieCache};

const IMAGE_EXTENSIONS: &[&str] = &[
    "jpg", "jpeg", "png", "webp", "gif", "avif", "heic", "heif", "bmp", "tif", "tiff",
];
const VIDEO_EXTENSIONS: &[&str] = &["mp4", "mov", "webm", "mkv", "m4v", "avi"];
const MAX_PREVIEW_BYTES: usize = 5 * 1024 * 1024;
const BROWSER_UA: &str =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

/// Probes a page or social-media post URL via `gallery-dl --dump-json`, falling back to HTML scraping.
pub async fn probe_url(
    app: &AppHandle,
    url: &str,
    cookies_path: Option<&str>,
) -> AppResult<GalleryProbeResult> {
    let url = validate_gallery_url(url)?;

    if let Some(path) = cookies_path.map(str::trim).filter(|p| !p.is_empty()) {
        return match probe_gallerydl_once(app, url, None, Some(path)).await {
            Ok(result) if !result.images.is_empty() || result.skipped_videos > 0 => Ok(result),
            Ok(_) => fallback_html_probe(url).await,
            Err(detail) if is_unsupported_error(&detail) => fallback_html_probe(url).await,
            Err(detail) => Err(AppError::message(humanize_gallerydl_error(&detail))),
        };
    }

    let cache = app.state::<CookieCache>();
    let mut last_detail = String::new();

    for browser in cache.attempts() {
        match probe_gallerydl_once(app, url, browser.as_deref(), None).await {
            Ok(result) => {
                cache.remember(browser);
                if !result.images.is_empty() || result.skipped_videos > 0 {
                    return Ok(result);
                }
                break;
            }
            Err(detail) => {
                last_detail = detail;
                if is_unsupported_error(&last_detail) {
                    return fallback_html_probe(url).await;
                }
                if !cookies::should_try_next_browser(&last_detail) {
                    return Err(AppError::message(humanize_gallerydl_error(&last_detail)));
                }
            }
        }
    }

    if last_detail.is_empty() || is_unsupported_error(&last_detail) {
        return fallback_html_probe(url).await;
    }

    Err(AppError::message(humanize_gallerydl_error(&last_detail)))
}

async fn probe_gallerydl_once(
    app: &AppHandle,
    url: &str,
    browser: Option<&str>,
    cookies_path: Option<&str>,
) -> Result<GalleryProbeResult, String> {
    let mut args = vec!["--dump-json".to_string()];
    if let Some(path) = cookies_path {
        args.push("--cookies".to_string());
        args.push(path.to_string());
    } else if let Some(name) = browser {
        args.push("--cookies-from-browser".to_string());
        args.push(name.to_string());
    }
    args.push("--".to_string());
    args.push(url.to_string());

    let output = run_output(app, "gallery-dl", &args)
        .await
        .map_err(|e| e.to_string())?;

    let stderr = String::from_utf8_lossy(&output.stderr);
    let stdout = String::from_utf8_lossy(&output.stdout);

    if !output.status.success() {
        let detail = if !stderr.trim().is_empty() {
            stderr
        } else {
            stdout
        };
        return Err(detail.into_owned());
    }

    parse_gallerydl_json(&stdout, url).map_err(|err| {
        let warn = stderr.trim();
        if warn.is_empty() {
            err.to_string()
        } else {
            format!("{warn}\n{err}")
        }
    })
}

pub fn parse_gallerydl_json(raw: &str, page_url: &str) -> AppResult<GalleryProbeResult> {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return Ok(GalleryProbeResult {
            source: "gallery-dl".to_string(),
            title: "Galeria".to_string(),
            author: None,
            url: page_url.to_string(),
            images: Vec::new(),
            skipped_videos: 0,
        });
    }

    let entries: Vec<Value> = if trimmed.starts_with('[') {
        match serde_json::from_str::<Vec<Value>>(trimmed) {
            Ok(arr) if arr.first().is_some_and(Value::is_array) => arr,
            Ok(arr) if arr.first().is_some_and(Value::is_u64) => vec![Value::Array(arr)],
            Ok(_) => Vec::new(),
            Err(_) => parse_ndjson_lines(trimmed),
        }
    } else {
        parse_ndjson_lines(trimmed)
    };

    let mut source = String::from("web");
    let mut author: Option<String> = None;
    let mut title = String::from("Post");
    let mut images = Vec::new();
    let mut skipped_videos = 0usize;

    for entry in entries {
        let Some(arr) = entry.as_array() else {
            continue;
        };
        let msg_type = arr.first().and_then(Value::as_i64);
        match msg_type {
            Some(-1) => {
                let err_obj = arr.get(1).and_then(Value::as_object);
                let kind = err_obj
                    .and_then(|o| o.get("error"))
                    .and_then(Value::as_str)
                    .unwrap_or("Error");
                let msg = err_obj
                    .and_then(|o| o.get("message"))
                    .and_then(Value::as_str)
                    .unwrap_or("Falha ao extrair mídia.");
                return Err(AppError::message(format!("{kind}: {msg}")));
            }
            Some(2) => {
                if let Some(meta) = arr.get(1).and_then(Value::as_object) {
                    if let Some(cat) = meta.get("category").and_then(Value::as_str) {
                        if !cat.is_empty() {
                            source = cat.to_string();
                        }
                    }
                    author = meta
                        .get("username")
                        .or_else(|| meta.get("uploader"))
                        .or_else(|| meta.get("author"))
                        .and_then(Value::as_str)
                        .map(str::trim)
                        .filter(|s| !s.is_empty())
                        .map(str::to_string);

                    let raw_title = meta
                        .get("description")
                        .or_else(|| meta.get("title"))
                        .or_else(|| meta.get("post_id"))
                        .or_else(|| meta.get("id"))
                        .and_then(Value::as_str)
                        .map(str::trim)
                        .filter(|s| !s.is_empty());
                    if let Some(t) = raw_title {
                        title = truncate_chars(t, 80);
                    }
                }
            }
            Some(3) => {
                let Some(direct_url) = arr.get(1).and_then(Value::as_str) else {
                    continue;
                };
                let meta = arr.get(2).and_then(Value::as_object);
                let ext = meta
                    .and_then(|m| m.get("extension"))
                    .and_then(Value::as_str)
                    .map(|s| s.trim_start_matches('.').to_ascii_lowercase())
                    .filter(|s| !s.is_empty())
                    .or_else(|| extension_from_url(direct_url))
                    .unwrap_or_else(|| "jpg".to_string());

                if VIDEO_EXTENSIONS.contains(&ext.as_str()) {
                    skipped_videos += 1;
                    continue;
                }
                if !IMAGE_EXTENSIONS.contains(&ext.as_str()) {
                    continue;
                }

                if source == "web" {
                    if let Some(cat) = meta
                        .and_then(|m| m.get("category"))
                        .and_then(Value::as_str)
                        .filter(|s| !s.is_empty())
                    {
                        source = cat.to_string();
                    }
                }

                let idx = images.len() + 1;
                let width = meta
                    .and_then(|m| m.get("width"))
                    .and_then(Value::as_u64)
                    .map(|v| v as u32);
                let height = meta
                    .and_then(|m| m.get("height"))
                    .and_then(Value::as_u64)
                    .map(|v| v as u32);
                let filename = meta
                    .and_then(|m| m.get("filename"))
                    .and_then(Value::as_str)
                    .map(str::trim)
                    .filter(|s| !s.is_empty())
                    .map(str::to_string)
                    .unwrap_or_else(|| format!("imagem_{idx:02}"));

                let http_headers = meta
                    .and_then(|m| m.get("_http_headers"))
                    .and_then(Value::as_object)
                    .map(|map| {
                        map.iter()
                            .filter_map(|(k, v)| v.as_str().map(|s| (k.clone(), s.to_string())))
                            .collect()
                    })
                    .unwrap_or_default();

                images.push(GalleryImageItem {
                    id: format!("img_{idx}"),
                    url: direct_url.to_string(),
                    thumbnail_url: Some(direct_url.to_string()),
                    filename,
                    extension: normalize_image_ext(&ext),
                    width,
                    height,
                    http_headers,
                });
            }
            _ => {}
        }
    }

    Ok(GalleryProbeResult {
        source,
        title,
        author,
        url: page_url.to_string(),
        images,
        skipped_videos,
    })
}

fn parse_ndjson_lines(raw: &str) -> Vec<Value> {
    raw.lines()
        .filter_map(|line| {
            let t = line.trim();
            if t.is_empty() {
                None
            } else {
                serde_json::from_str::<Value>(t).ok()
            }
        })
        .collect()
}

pub async fn fallback_html_probe(url: &str) -> AppResult<GalleryProbeResult> {
    let client = reqwest::Client::builder()
        .user_agent(BROWSER_UA)
        .timeout(Duration::from_secs(15))
        .build()
        .map_err(|e| AppError::message(format!("Erro ao iniciar cliente HTTP: {e}")))?;

    let resp = client
        .get(url)
        .send()
        .await
        .map_err(|e| AppError::message(format!("Não foi possível acessar a página: {e}")))?
        .error_for_status()
        .map_err(|e| AppError::message(format!("A página retornou erro HTTP: {e}")))?;

    let final_url = resp.url().to_string();
    let html = resp
        .text()
        .await
        .map_err(|e| AppError::message(format!("Erro ao ler conteúdo da página: {e}")))?;

    let result = extract_html_images(&html, &final_url);
    if result.images.is_empty() {
        return Err(AppError::message("Nenhuma imagem encontrada nesta página."));
    }
    Ok(result)
}

pub fn extract_html_images(html: &str, base_url: &str) -> GalleryProbeResult {
    let title = extract_html_title(html).unwrap_or_else(|| "Página web".to_string());
    let mut seen = HashSet::new();
    let mut images = Vec::new();

    for meta_url in extract_meta_image_urls(html) {
        push_html_image(&meta_url, base_url, &mut seen, &mut images);
    }

    for tag in iter_tags(html, "img") {
        let candidate = extract_attr(tag, "srcset")
            .as_deref()
            .and_then(pick_largest_srcset)
            .or_else(|| extract_attr(tag, "data-src"))
            .or_else(|| extract_attr(tag, "src"));
        if let Some(raw_url) = candidate {
            push_html_image(&raw_url, base_url, &mut seen, &mut images);
        }
    }

    GalleryProbeResult {
        source: "web".to_string(),
        title,
        author: None,
        url: base_url.to_string(),
        images,
        skipped_videos: 0,
    }
}

fn push_html_image(
    raw: &str,
    base_url: &str,
    seen: &mut HashSet<String>,
    out: &mut Vec<GalleryImageItem>,
) {
    let trimmed = raw.trim();
    if trimmed.is_empty()
        || trimmed.starts_with("data:")
        || trimmed.starts_with("blob:")
        || trimmed.starts_with('#')
    {
        return;
    }

    let Some(resolved) = resolve_url(base_url, trimmed) else {
        return;
    };
    let lower = resolved.to_ascii_lowercase();
    if lower.contains(".svg") || lower.contains(".ico") {
        return;
    }
    if !seen.insert(resolved.clone()) {
        return;
    }

    let idx = out.len() + 1;
    let ext = extension_from_url(&resolved).unwrap_or_else(|| "jpg".to_string());
    let filename = filename_from_url(&resolved).unwrap_or_else(|| format!("imagem_{idx:02}"));

    out.push(GalleryImageItem {
        id: format!("img_{idx}"),
        url: resolved.clone(),
        thumbnail_url: Some(resolved),
        filename,
        extension: normalize_image_ext(&ext),
        width: None,
        height: None,
        http_headers: HashMap::new(),
    });
}

/// Fetches a remote image server-side and returns a `data:<mime>;base64,...` URI for WebView previews.
pub async fn proxy_image_preview(url: &str, headers: HashMap<String, String>) -> AppResult<String> {
    let url = validate_gallery_url(url)?;
    let client = reqwest::Client::builder()
        .user_agent(BROWSER_UA)
        .timeout(Duration::from_secs(15))
        .build()
        .map_err(|e| AppError::message(format!("Erro ao iniciar cliente HTTP: {e}")))?;

    let mut req = client.get(url);
    for (key, value) in headers {
        if matches!(
            key.to_ascii_lowercase().as_str(),
            "referer" | "origin" | "user-agent" | "accept"
        ) {
            req = req.header(key, value);
        }
    }

    let resp = req
        .send()
        .await
        .map_err(|e| AppError::message(format!("Falha ao carregar miniatura: {e}")))?
        .error_for_status()
        .map_err(|e| AppError::message(format!("Erro HTTP na miniatura: {e}")))?;

    let content_type = resp
        .headers()
        .get(reqwest::header::CONTENT_TYPE)
        .and_then(|v| v.to_str().ok())
        .map(|s| {
            s.split(';')
                .next()
                .unwrap_or("")
                .trim()
                .to_ascii_lowercase()
        })
        .unwrap_or_default();

    if !content_type.starts_with("image/") {
        return Err(AppError::validation("Recurso não é uma imagem."));
    }

    if let Some(len) = resp.content_length() {
        if len > MAX_PREVIEW_BYTES as u64 {
            return Err(AppError::validation("Miniatura excede o limite de 5 MB."));
        }
    }

    let bytes = resp
        .bytes()
        .await
        .map_err(|e| AppError::message(format!("Erro ao ler bytes da miniatura: {e}")))?;

    if bytes.len() > MAX_PREVIEW_BYTES {
        return Err(AppError::validation("Miniatura excede o limite de 5 MB."));
    }

    let encoded = base64::engine::general_purpose::STANDARD.encode(&bytes);
    Ok(format!("data:{content_type};base64,{encoded}"))
}

fn is_unsupported_error(detail: &str) -> bool {
    let lower = detail.to_ascii_lowercase();
    lower.contains("unsupported url")
        || lower.contains("no suitable extractor")
        || lower.contains("unrecognized url")
}

fn humanize_gallerydl_error(detail: &str) -> String {
    let lower = detail.to_ascii_lowercase();
    if lower.contains("permission denied") || lower.contains("dpapi") || lower.contains("decrypt") {
        return "O Chrome/Brave/Edge bloqueou ou criptografou os cookies no Windows. Feche o navegador, use o Firefox logado, ou selecione um arquivo cookies.txt.".to_string();
    }
    if lower.contains("login")
        || lower.contains("sign in")
        || lower.contains("cookie")
        || lower.contains("401")
        || lower.contains("403")
        || lower.contains("unauthorized")
    {
        return "Este post exige login/cookies. Use o Firefox logado na conta ou selecione um arquivo cookies.txt exportado do navegador.".to_string();
    }
    if lower.contains("404") || lower.contains("not found") || lower.contains("private") {
        return "Post não encontrado ou perfil privado.".to_string();
    }
    if lower.contains("429") || lower.contains("rate limit") {
        return "Limite de requisições atingido. Aguarde alguns instantes e tente novamente."
            .to_string();
    }
    let first_line = detail
        .lines()
        .rev()
        .find(|l| !l.trim().is_empty())
        .unwrap_or("Falha ao analisar o link.");
    truncate_chars(first_line.trim(), 220)
}

fn normalize_image_ext(ext: &str) -> String {
    match ext.to_ascii_lowercase().as_str() {
        "jpeg" => "jpg".to_string(),
        other => other.to_string(),
    }
}

fn extension_from_url(url: &str) -> Option<String> {
    let clean = url.split(['?', '#']).next()?;
    let last_segment = clean.rsplit('/').next()?;
    let (_, ext) = last_segment.rsplit_once('.')?;
    let lower = ext.to_ascii_lowercase();
    if IMAGE_EXTENSIONS.contains(&lower.as_str()) || VIDEO_EXTENSIONS.contains(&lower.as_str()) {
        Some(lower)
    } else {
        None
    }
}

fn filename_from_url(url: &str) -> Option<String> {
    let clean = url.split(['?', '#']).next()?;
    let last = clean.rsplit('/').next()?;
    let stem = last.rsplit_once('.').map(|(s, _)| s).unwrap_or(last);
    let trimmed = stem.trim();
    if trimmed.is_empty() {
        None
    } else {
        Some(truncate_chars(trimmed, 60))
    }
}

fn truncate_chars(s: &str, max: usize) -> String {
    if s.chars().count() <= max {
        s.to_string()
    } else {
        let mut out: String = s.chars().take(max.saturating_sub(1)).collect();
        out.push('…');
        out
    }
}

fn resolve_url(base: &str, href: &str) -> Option<String> {
    if href.starts_with("http://") || href.starts_with("https://") {
        return Some(href.to_string());
    }
    let scheme_end = base.find("://")?;
    let scheme = &base[..scheme_end];
    if href.starts_with("//") {
        return Some(format!("{scheme}:{href}"));
    }
    let after_scheme = &base[scheme_end + 3..];
    let authority_end = after_scheme.find('/').unwrap_or(after_scheme.len());
    let origin = &base[..scheme_end + 3 + authority_end];
    if href.starts_with('/') {
        return Some(format!("{origin}{href}"));
    }
    let path_base = match base.rfind('/') {
        Some(idx) if idx > scheme_end + 2 => &base[..=idx],
        _ => return Some(format!("{origin}/{href}")),
    };
    Some(format!("{path_base}{href}"))
}

fn extract_html_title(html: &str) -> Option<String> {
    let lower = html.to_ascii_lowercase();
    let start = lower.find("<title")?;
    let gt = html[start..].find('>')?;
    let content_start = start + gt + 1;
    let end = lower[content_start..].find("</title>")?;
    let title = html[content_start..content_start + end].trim();
    if title.is_empty() {
        None
    } else {
        Some(truncate_chars(title, 80))
    }
}

fn extract_meta_image_urls(html: &str) -> Vec<String> {
    let mut urls = Vec::new();
    for tag in iter_tags(html, "meta") {
        let prop = extract_attr(tag, "property")
            .or_else(|| extract_attr(tag, "name"))
            .unwrap_or_default()
            .to_ascii_lowercase();
        if prop == "og:image" || prop == "og:image:secure_url" || prop == "twitter:image" {
            if let Some(content) = extract_attr(tag, "content") {
                urls.push(content);
            }
        }
    }
    urls
}

fn iter_tags<'a>(html: &'a str, tag_name: &str) -> Vec<&'a str> {
    let lower = html.to_ascii_lowercase();
    let needle = format!("<{tag_name}");
    let mut out = Vec::new();
    let mut offset = 0;
    while let Some(pos) = lower[offset..].find(&needle) {
        let abs = offset + pos;
        let after = abs + needle.len();
        let next_char = lower.as_bytes().get(after).copied();
        if !matches!(next_char, Some(b' ' | b'\t' | b'\r' | b'\n' | b'/' | b'>')) {
            offset = after;
            continue;
        }
        if let Some(end_rel) = html[abs..].find('>') {
            out.push(&html[abs..=abs + end_rel]);
            offset = abs + end_rel + 1;
        } else {
            break;
        }
    }
    out
}

fn extract_attr(tag: &str, attr_name: &str) -> Option<String> {
    let lower = tag.to_ascii_lowercase();
    let needle = format!("{attr_name}=");
    let mut search_from = 0;
    while let Some(pos) = lower[search_from..].find(&needle) {
        let abs = search_from + pos;
        if abs > 0 {
            let prev = lower.as_bytes()[abs - 1];
            if !prev.is_ascii_whitespace() {
                search_from = abs + needle.len();
                continue;
            }
        }
        let val_start = abs + needle.len();
        let rest = &tag[val_start..];
        let trimmed = rest.trim_start();
        if let Some(quote) = trimmed.chars().next().filter(|c| *c == '"' || *c == '\'') {
            let inner = &trimmed[1..];
            if let Some(end) = inner.find(quote) {
                return Some(inner[..end].replace("&amp;", "&"));
            }
            return None;
        } else {
            let end = trimmed
                .find(|c: char| c.is_ascii_whitespace() || c == '>')
                .unwrap_or(trimmed.len());
            return Some(trimmed[..end].replace("&amp;", "&"));
        }
    }
    None
}

fn pick_largest_srcset(srcset: &str) -> Option<String> {
    let mut best: Option<(u32, String)> = None;
    for part in srcset.split(',') {
        let tokens: Vec<&str> = part.split_whitespace().collect();
        let Some(url) = tokens.first().copied() else {
            continue;
        };
        let weight = tokens
            .get(1)
            .and_then(|d| {
                if let Some(w) = d.strip_suffix('w') {
                    w.parse::<u32>().ok()
                } else if let Some(x) = d.strip_suffix('x') {
                    x.parse::<f32>().ok().map(|v| (v * 1000.0) as u32)
                } else {
                    None
                }
            })
            .unwrap_or(1);
        if best.as_ref().is_none_or(|(best_w, _)| weight > *best_w) {
            best = Some((weight, url.to_string()));
        }
    }
    best.map(|(_, url)| url)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn validate_gallery_url_rejects_unsafe_inputs() {
        assert!(validate_gallery_url("").is_err());
        assert!(validate_gallery_url("file:///etc/passwd").is_err());
        assert!(validate_gallery_url("-o /tmp/x").is_err());
        assert!(validate_gallery_url("https://instagram.com/p/abc def").is_err());
        assert_eq!(
            validate_gallery_url("  https://www.instagram.com/p/ABC123/  ").unwrap(),
            "https://www.instagram.com/p/ABC123/"
        );
    }

    #[test]
    fn parse_gallerydl_json_handles_mixed_carousel() {
        let json = r#"[
            [2, {"category": "instagram", "username": "nasa", "description": "Nebula photo"}],
            [3, "https://cdn.example.com/1.jpg", {"width": 1080, "height": 1350, "extension": "jpg", "filename": "post_1"}],
            [3, "https://cdn.example.com/2.mp4", {"width": 1080, "height": 1920, "extension": "mp4", "filename": "post_2"}]
        ]"#;

        let res = parse_gallerydl_json(json, "https://www.instagram.com/p/test/").unwrap();
        assert_eq!(res.source, "instagram");
        assert_eq!(res.author.as_deref(), Some("nasa"));
        assert_eq!(res.title, "Nebula photo");
        assert_eq!(res.skipped_videos, 1);
        assert_eq!(res.images.len(), 1);
        assert_eq!(res.images[0].width, Some(1080));
        assert_eq!(res.images[0].height, Some(1350));
        assert_eq!(res.images[0].extension, "jpg");
    }

    #[test]
    fn parse_gallerydl_json_surfaces_error_tuples() {
        let json = r#"[[-1, {"error": "HttpError", "message": "'401 Unauthorized' for 'https://www.instagram.com/api/v1/media/123/info/'"}]]"#;
        let err = parse_gallerydl_json(json, "https://www.instagram.com/p/test/").unwrap_err();
        assert!(err.to_string().contains("401 Unauthorized"));
    }

    #[test]
    fn extract_html_images_picks_largest_srcset_and_skips_data_and_svg() {
        let html = r#"
            <html>
              <head>
                <title>Galeria Teste</title>
                <meta property="og:image" content="https://site.com/cover.jpg" />
              </head>
              <body>
                <img src="data:image/png;base64,AAAA" />
                <img src="/assets/logo.svg" />
                <img src="/img/small.jpg" srcset="/img/small.jpg 400w, /img/big.jpg 1600w" />
                <img src="/img/photo.png" />
              </body>
            </html>
        "#;

        let res = extract_html_images(html, "https://site.com/posts/1");
        assert_eq!(res.title, "Galeria Teste");
        let urls: Vec<&str> = res.images.iter().map(|i| i.url.as_str()).collect();
        assert_eq!(
            urls,
            vec![
                "https://site.com/cover.jpg",
                "https://site.com/img/big.jpg",
                "https://site.com/img/photo.png",
            ]
        );
    }
}
