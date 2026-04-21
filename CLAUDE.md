# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
pip3 install -r requirements.txt

# Run the dev server (http://127.0.0.1:5000)
python3 app.py
```

## Architecture

Single-file Flask backend (`app.py`) with a Jinja template frontend — no build step.

- `app.py` — two routes: `GET /` serves the page, `POST /transcript` accepts `{ url }` JSON and returns `{ transcript }` or `{ error }`.
- `templates/index.html` — markup only; all interactivity is in `static/main.js`.
- `static/main.js` — fetches `/transcript`, renders output, handles the client-side `.txt` download via Blob URL.
- `static/style.css` — dark theme, no framework.

Video ID extraction uses a single regex covering `?v=`, `youtu.be/`, `embed/`, and `shorts/` URL forms. The `youtube-transcript-api` library handles fetching; its exceptions (`TranscriptsDisabled`, `NoTranscriptFound`, `VideoUnavailable`) are mapped to user-facing error messages.
