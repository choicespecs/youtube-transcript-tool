# YouTube Transcript Tool

A minimal web app that fetches the transcript of any YouTube video and lets you download it as a `.txt` file.

## Requirements

- Python 3.9+
- pip

## Setup

```bash
# Clone the repo
git clone <repo-url>
cd youtube-transcript-tool

# Install dependencies
pip3 install -r requirements.txt
```

## Running

```bash
python3 app.py
```

Then open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your browser.

## Usage

1. Paste any YouTube URL into the input field and click **Get Transcript** (or press Enter).
2. The transcript appears in the text area below.
3. Click **Download .txt** to save it as a plain-text file.

Supported URL formats:
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/shorts/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`

## Error handling

| Situation | Message shown |
|---|---|
| Blank or malformed URL | "Invalid YouTube URL. Could not find a video ID." |
| Video doesn't exist or is private | "This video is unavailable or does not exist." |
| Creator disabled transcripts | "Transcripts are disabled for this video." |
| No transcript available | "No transcript found for this video." |
