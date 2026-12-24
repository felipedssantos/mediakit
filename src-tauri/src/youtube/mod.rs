pub mod cookies;
pub mod download;
pub mod manager;
pub mod probe;

use std::collections::{BTreeMap, BTreeSet};

use serde_json::Value;

pub use manager::YoutubeManager;

use crate::error::{AppError, AppResult};
use crate::types::YoutubeAudioTrack;

/// Validates that a user-supplied media URL uses HTTP(S) and is non-empty.
pub(crate) fn validate_media_url(url: &str) -> AppResult<&str> {
    let trimmed = url.trim();
    if trimmed.is_empty() {
        return Err(AppError::validation("Cole um link de vídeo para continuar"));
    }
    if !(trimmed.starts_with("http://") || trimmed.starts_with("https://")) {
        return Err(AppError::validation(
            "URL inválida: use um link http:// ou https://",
        ));
    }
    Ok(trimmed)
}

#[derive(Debug, Clone)]
pub(crate) struct DubbingAudioChoice {
    pub track: YoutubeAudioTrack,
    pub format_id: String,
    score: (u8, u8, u64),
}

/// Extracts one best audio format per distinct language when 2+ dubbed languages exist.
/// Returns tracks sorted with original/default first, then alphabetically by label.
pub(crate) fn extract_dubbing_audio_choices(formats: &[Value]) -> Vec<DubbingAudioChoice> {
    let mut by_language: BTreeMap<String, DubbingAudioChoice> = BTreeMap::new();

    for fmt in formats {
        let vcodec = fmt.get("vcodec").and_then(Value::as_str).unwrap_or("");
        let acodec = fmt.get("acodec").and_then(Value::as_str).unwrap_or("none");
        if vcodec != "none" || acodec == "none" || acodec.is_empty() {
            continue;
        }

        let Some(format_id) = fmt.get("format_id").and_then(Value::as_str) else {
            continue;
        };
        if format_id.is_empty()
            || !format_id
                .chars()
                .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.'))
        {
            continue;
        }

        let Some(language) = fmt
            .get("language")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|lang| !lang.is_empty())
        else {
            continue;
        };

        let ext = fmt.get("ext").and_then(Value::as_str).unwrap_or("");
        let raw_note = fmt
            .get("format_note")
            .and_then(Value::as_str)
            .unwrap_or("")
            .trim();
        let note_lower = raw_note.to_ascii_lowercase();
        let bitrate = fmt
            .get("abr")
            .or_else(|| fmt.get("tbr"))
            .and_then(Value::as_f64)
            .unwrap_or(0.0);

        let is_m4a = u8::from(ext.eq_ignore_ascii_case("m4a"));
        let is_non_drc = u8::from(!format_id.ends_with("-drc") && !note_lower.contains("drc"));
        let bitrate_score = (bitrate.max(0.0) * 1000.0) as u64;
        let is_original = note_lower.contains("original") || note_lower.contains("default");

        let label = clean_track_label(raw_note, language);

        let choice = DubbingAudioChoice {
            track: YoutubeAudioTrack {
                language: language.to_ascii_lowercase(),
                label,
                is_original,
            },
            format_id: format_id.to_string(),
            score: (is_m4a, is_non_drc, bitrate_score),
        };

        let key = language.to_ascii_lowercase();
        if by_language
            .get(&key)
            .is_none_or(|existing| choice.score > existing.score)
        {
            by_language.insert(key, choice);
        }
    }

    if by_language.len() < 2 {
        return Vec::new();
    }

    let mut selected: Vec<DubbingAudioChoice> = by_language.into_values().collect();
    selected.sort_by(|a, b| {
        b.track
            .is_original
            .cmp(&a.track.is_original)
            .then_with(|| a.track.label.cmp(&b.track.label))
    });
    selected
}

fn clean_track_label(raw_note: &str, language: &str) -> String {
    let cleaned = raw_note
        .split(',')
        .map(str::trim)
        .filter(|part| {
            let lower = part.to_ascii_lowercase();
            !part.is_empty()
                && !lower.contains("drc")
                && !lower.contains("kbps")
                && lower != "low"
                && lower != "medium"
                && lower != "high"
        })
        .collect::<Vec<_>>()
        .join(" ");
    if cleaned.is_empty() {
        language.to_string()
    } else {
        cleaned
    }
}

/// Parses a video quality preset like `"2160p"` or `"720p"` into its height in pixels (`1..=16384`).
pub(crate) fn parse_quality_height(quality: &str) -> Option<u32> {
    let digits = quality.trim().strip_suffix('p')?;
    if digits.is_empty() || !digits.bytes().all(|b| b.is_ascii_digit()) {
        return None;
    }
    digits
        .parse::<u32>()
        .ok()
        .filter(|&h| (1..=16384).contains(&h))
}

/// Extracts unique downloadable video heights (in pixels) from `yt-dlp` formats, sorted descending.
pub(crate) fn extract_available_heights(formats: &[Value]) -> Vec<u32> {
    let mut heights = BTreeSet::new();
    for fmt in formats {
        let vcodec = fmt.get("vcodec").and_then(Value::as_str).unwrap_or("");
        if vcodec == "none" {
            continue;
        }
        let ext = fmt.get("ext").and_then(Value::as_str).unwrap_or("");
        let protocol = fmt.get("protocol").and_then(Value::as_str).unwrap_or("");
        if ext.eq_ignore_ascii_case("mhtml") || protocol.eq_ignore_ascii_case("mhtml") {
            continue;
        }
        if fmt.get("has_drm").and_then(Value::as_bool) == Some(true) {
            continue;
        }
        if let Some(h) = fmt
            .get("height")
            .and_then(Value::as_u64)
            .and_then(|val| u32::try_from(val).ok())
            .filter(|&h| h > 0)
        {
            heights.insert(h);
        }
    }
    heights.into_iter().rev().collect()
}
