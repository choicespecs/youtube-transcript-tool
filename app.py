import re
from typing import Optional
from flask import Flask, render_template, request, jsonify
from youtube_transcript_api import YouTubeTranscriptApi, NoTranscriptFound, VideoUnavailable, TranscriptsDisabled

app = Flask(__name__)
_api = YouTubeTranscriptApi()


def extract_video_id(url: str) -> Optional[str]:
    patterns = [
        r"(?:v=|youtu\.be/|embed/|shorts/)([A-Za-z0-9_-]{11})",
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    return None


def fetch_transcript(video_id: str) -> str:
    transcript = _api.fetch(video_id)
    return " ".join(snippet.text for snippet in transcript)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/transcript", methods=["POST"])
def transcript():
    url = request.json.get("url", "").strip()
    if not url:
        return jsonify({"error": "Please enter a YouTube URL."}), 400

    video_id = extract_video_id(url)
    if not video_id:
        return jsonify({"error": "Invalid YouTube URL. Could not find a video ID."}), 400

    try:
        text = fetch_transcript(video_id)
        return jsonify({"transcript": text, "video_id": video_id})
    except TranscriptsDisabled:
        return jsonify({"error": "Transcripts are disabled for this video."}), 422
    except NoTranscriptFound:
        return jsonify({"error": "No transcript found for this video."}), 422
    except VideoUnavailable:
        return jsonify({"error": "This video is unavailable or does not exist."}), 422
    except Exception as e:
        return jsonify({"error": f"Could not fetch transcript: {str(e)}"}), 500


if __name__ == "__main__":
    app.run(debug=True)
