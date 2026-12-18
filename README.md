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
  - **Copy Clean** — with timestamps, line-by-line, or merged into readable paragraphs.
  - **TXT (`.txt`)** — lightweight plain text.
  - **Markdown (`.md`)** — Obsidian & Notion ready, with video metadata and clickable timestamp links.
  - **SRT (`.srt`)** — standard `00:00:00,000 --> 00:00:04,500` subtitle file for video editors.
- **Resilient 4-layer local extractor**: reads live player data, watch HTML, Innertube, and falls back to YouTube's built-in transcript panel if needed.

## Privacy & Security

- Zero telemetry, zero analytics, zero remote calls (`data_collection_permissions: { required: ["none"] }`).
- Zero `innerHTML` usage — every DOM node is built safely via `document.createElement` and `textContent`.
- Minimal permission: only `activeTab` so clicking the toolbar icon opens the modal on the current video.

## Load Locally in Firefox

1. Clone or download this repository.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on…** and select `manifest.json`.

## Support

Built by **SaudaLabs** — 100% free & open source.
If it saved you time or you'd like to request a tweak: [☕ Support on Ko-fi](https://ko-fi.com/saudalabs)
