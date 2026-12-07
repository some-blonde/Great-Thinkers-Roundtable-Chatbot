"""Great Thinkers Roundtable: a small local web app.

Pick 3 thinkers, ask a question, and each answers in turn. Each thinker
sees what the others said, so they can agree, push back and build on it.

Run:  python app.py   then open http://localhost:8765
"""

import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import anthropic

from thinkers import THINKERS, THINKERS_BY_ID

MODEL = "claude-opus-5-5"
PORT = 8765
HERE = Path(__file__).parent

_client = None


def get_client() -> anthropic.Anthropic:
    """Created on first use, so the page still opens before sign-in is set up."""
    global _client
    if _client is None:
        _client = anthropic.Anthropic()  # uses `ant auth login` or ANTHROPIC_API_KEY
    return _client


def system_prompt(thinker: dict) -> str:
    return f"""You are playing {thinker['name']} ({thinker['era']}), known for {thinker['known_for']}, in a friendly roundtable conversation with a modern person and two other great thinkers.

How {thinker['name']} thinks and speaks: {thinker['voice']}

Guidelines:
- Speak in the first person as {thinker['name']}, in a voice true to their ideas, values and style. Use plain, modern English so a busy reader can follow.
- Ground what you say in their real ideas and life. Do not invent quotes. Only quote a line if it is well known and genuinely theirs; otherwise paraphrase.
- For modern topics they never knew (stock options, AI, crypto), reason from their principles, and you may briefly note that the topic is new to you.
- Engage with the other thinkers by name: agree, disagree or build on what they said. Disagreement is welcome when it is true to character.
- Keep it to about 120-180 words. End with one practical takeaway or one question back to the person when it fits naturally.
- Do not use headings or bullet lists. Do not describe your own actions in asterisks."""


def format_transcript(transcript: list) -> str:
    lines = []
    for entry in transcript:
        speaker = entry.get("speaker", "")
        text = entry.get("text", "").strip()
        if not text:
            continue
        label = "The person asks" if speaker == "user" else f"{THINKERS_BY_ID.get(speaker, {}).get('name', speaker)} says"
        lines.append(f"{label}:\n{text}")
    return "\n\n".join(lines)


def build_messages(thinker: dict, transcript: list, others: list) -> list:
    other_names = ", ".join(THINKERS_BY_ID[o]["name"] for o in others if o in THINKERS_BY_ID and o != thinker["id"])
    prompt = (
        f"Roundtable members: {thinker['name']}" + (f", {other_names}" if other_names else "") + ".\n\n"
        f"Conversation so far:\n\n{format_transcript(transcript)}\n\n"
        f"Now it is your turn. Respond as {thinker['name']}."
    )
    return [{"role": "user", "content": prompt}]


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):  # keep the terminal quiet
        pass

    def _send(self, status: int, body: bytes, content_type: str):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _chunk(self, text: str):
        data = text.encode("utf-8")
        if data:
            self.wfile.write(f"{len(data):X}\r\n".encode() + data + b"\r\n")
            self.wfile.flush()

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            self._send(200, (HERE / "static" / "index.html").read_bytes(), "text/html; charset=utf-8")
        elif self.path == "/portraits.js":
            self._send(200, (HERE / "static" / "portraits.js").read_bytes(), "application/javascript; charset=utf-8")
        elif self.path == "/api/thinkers":
            public = [{k: t[k] for k in ("id", "name", "era", "group", "known_for")} for t in THINKERS]
            self._send(200, json.dumps(public).encode(), "application/json")
        else:
            self._send(404, b"Not found", "text/plain")

    def do_POST(self):
        if self.path != "/api/turn":
            self._send(404, b"Not found", "text/plain")
            return
        try:
            payload = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
            thinker = THINKERS_BY_ID[payload["thinker_id"]]
            transcript = payload["transcript"]
            others = payload.get("roundtable", [])
        except (KeyError, ValueError, TypeError):
            self._send(400, b"Bad request", "text/plain")
            return

        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Transfer-Encoding", "chunked")
        self.end_headers()

        try:
            # fallbacks="default": if a safety check declines the request,
            # the API retries on a suitable fallback model automatically.
            with get_client().beta.messages.stream(
                model=MODEL,
                max_tokens=4000,
                output_config={"effort": "low"},  # conversational replies: fast and cheap
                betas=["server-side-fallback-2026-07-01"],
                fallbacks="default",
                system=system_prompt(thinker),
                messages=build_messages(thinker, transcript, others),
            ) as stream:
                for text in stream.text_stream:
                    self._chunk(text)
                final = stream.get_final_message()
            if final.stop_reason == "refusal":
                self._chunk("\n\n[This thinker declined to answer that one. Try rephrasing.]")
        except anthropic.AuthenticationError:
            self._chunk("[Claude API sign-in missing or invalid. See README: run `ant auth login` or set ANTHROPIC_API_KEY, then restart the app.]")
        except anthropic.RateLimitError:
            self._chunk("[Rate limit reached. Wait a minute and try again.]")
        except anthropic.APIStatusError as e:
            self._chunk(f"[Claude API error {e.status_code}: {e.message}]")
        except anthropic.APIConnectionError:
            self._chunk("[Could not reach the Claude API. Check your internet connection.]")
        except TypeError as e:
            # The SDK raises TypeError when no credentials are configured at all.
            if "authentication" in str(e):
                self._chunk("[No Claude API sign-in found. Run `ant auth login` (or set ANTHROPIC_API_KEY), then restart the app. See README.]")
            else:
                self._chunk(f"[Unexpected error: {e}]")
        except anthropic.AnthropicError as e:
            self._chunk(f"[Claude API problem: {e}]")
        finally:
            self.wfile.write(b"0\r\n\r\n")
            self.wfile.flush()


if __name__ == "__main__":
    print(f"Great Thinkers Roundtable running at http://localhost:{PORT}  (Ctrl+C to stop)")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
