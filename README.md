# YouTube Transcript Exporter (Firefox Extension)

![Privacy: 100% Local](https://img.shields.io/badge/privacy-100%25%20local-2ea44f)
![Data Collection: None](https://img.shields.io/badge/data%20collection-none-blue)
![Firefox 140+](https://img.shields.io/badge/firefox-140%2B-FF7139)
![License: MIT](https://img.shields.io/badge/license-MIT-lightgrey)

Search, copy, and export YouTube video transcripts with or without timestamps — **100% locally in Firefox**, with zero tracking, zero external servers, and zero dependencies.

![YouTube Transcript Exporter Preview](docs/screenshot-1-main.png)

## Features

- **Native YouTube integration**: discreet **Transcript** button right below the video (next to Like / Share / Download), a subtle **TXT** button in the player controls, and 1-click access from the Firefox toolbar icon.
- **Fast keyword search**: debounced accent-insensitive search with live highlights and an **Only matches** toggle.
- **Clickable timestamps**: click any `[MM:SS]` badge to jump the YouTube player straight to that exact second.
- **Multi-language track switcher**: switch between manual captions and auto-generated tracks.
- **Clean Copy & 3 Export Formats** (with live hover explanations):
  - **Copy Clean** — line-by-line or joined into readable paragraphs, each with or without its timestamp.
  - **TXT (`.txt`)** — lightweight plain text.
  - **Markdown (`.md`)** — Obsidian & Notion ready, with video metadata and clickable timestamp links.
  - **SRT (`.srt`)** — standard `00:00:00,000 --> 00:00:04,500` subtitle file for video editors.
  - **VTT (`.vtt`)** — subtitles for web players.
- **Resilient 4-layer local extractor**: reads live player data, watch HTML, Innertube, and falls back to YouTube's built-in transcript panel if needed.

## Privacy & Security

- Zero telemetry, zero analytics, zero remote calls (`data_collection_permissions: { required: ["none"] }`).
- Zero `innerHTML` usage — every DOM node is built safely via `document.createElement` and `textContent`.
- Runs only on `youtube.com`. `activeTab` opens the window when you click the toolbar icon.

## Load Locally in Firefox

1. Clone or download this repository.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on…** and select `manifest.json`.

## Support

Built by **SaudaLabs** — 100% free & open source.
If it saved you time or you'd like to request a new feature, tweak, or new app: [☕ Support on Ko-fi](https://ko-fi.com/saudalabs)

**Install on Firefox Add-ons (AMO):** https://addons.mozilla.org/en-US/firefox/addon/youtube-transcript-exporter/

## More Free Open-Source Tools by SaudaLabs

- [Top Posts for Instagram – Sort & Search](https://addons.mozilla.org/en-US/firefox/addon/top-posts-for-instagram/)
- [YouTube Transcript Exporter – Copy & SRT](https://addons.mozilla.org/en-US/firefox/addon/youtube-transcript-exporter/)
- [Bookmarks Search & Export for X (Twitter)](https://addons.mozilla.org/en-US/firefox/addon/x-bookmarks-search-export/)
- [AI Chat Exporter – ChatGPT, Claude & Gemini](https://addons.mozilla.org/en-US/firefox/addon/ai-chat-exporter-saudalabs/)
- [Full Page Capture – PNG, JPG & PDF](https://addons.mozilla.org/en-US/firefox/addon/full-page-capture-png-jpg-pdf/)

Built by **SaudaLabs** — 100% free, local, zero-tracking tools that let you own your data.
Want a new feature, tweak, or new app? [Support or request on Ko-fi](https://ko-fi.com/saudalabs) · [Free DMCA-safe music (WAV + MIDI) on Gumroad](https://saudalabs.gumroad.com)
