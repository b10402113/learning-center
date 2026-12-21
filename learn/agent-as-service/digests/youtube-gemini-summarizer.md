---
source: sources/agent-as-service/20261221/supplement/9-Wk8 - Expanding Beyond/3-2️⃣ Learning How to Learn/resources/youtube-gemini-summarizer
source_type: codebase
source_lines: 232
language: JavaScript
file_count: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- A minimal Manifest V3 Chrome extension that adds a "Gemini" button to the YouTube watch page.
- Clicking the button copies `Summarize this video: <current URL>` to the clipboard, swaps the button to a "Copied!" success state, and opens Gemini in a new tab.
- `content.js` handles DOM injection, the click handler, and SPA navigation via `MutationObserver`.
- `manifest.json` declares the content script, CSS, host permissions, and icons; `content.css` styles the pill button and success state.
- `README.md` documents how to load the unpacked extension and what it does.

# L2 detail

- `#L1-L28` — `README.md` — Install/use instructions for loading the unpacked extension in Chrome, the three-step usage flow, and the privacy note that it collects no data.
- `#L1-L30` — `manifest.json` — Manifest V3 config: name/version/description, icons (16/48/128), a content script for `https://www.youtube.com/*` loading `content.js` and `content.css` at `document_idle`, `activeTab` permission, and YouTube host permissions.
- `#L1-L122` — `content.js` — Button constants (`BUTTON_ID`, `GEMINI_URL`), `createGeminiButton()` building the inline-SVG button, `handleGeminiClick()` copying the URL prompt to the clipboard and opening Gemini with visual feedback, `injectButton()` inserting after the Share button inside `ytd-watch-metadata #top-level-buttons-computed`, and a `MutationObserver` that re-injects on SPA navigation and removes the button off watch pages.
- `#L1-L52` — `content.css` — `.yt-gemini-btn` pill styling (Gemini blue tint, YouTube-like typography, hover/active transitions), SVG sizing, and `.yt-gemini-btn--success` green copied state.
