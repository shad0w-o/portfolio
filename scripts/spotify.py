"""Authorize the portfolio locally. Save credentials in a git-ignored local env file."""
from base64 import urlsafe_b64encode
from hashlib import sha256
import os
from pathlib import Path
import sys
import tempfile
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import secrets
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import Request, urlopen
import webbrowser

redirect = "http://127.0.0.1:19872/login"
redirect_url = urlsplit(redirect)
state = secrets.token_urlsafe(32)


class Callback(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass  # Keep the authorization code out of logs.

    def do_GET(self):
        url = urlsplit(self.path)
        params = parse_qs(url.query)
        if url.path != redirect_url.path or params.get("state") != [state]:
            self.send_error(400)
            return
        self.server.code = params.get("code", [None])[0]
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(b"Return to your terminal. You can close this tab.")


def main():
    client = sys.argv[1] if len(sys.argv) > 1 else input("Spotify client ID: ").strip()
    if not client.isalnum():
        raise SystemExit("Enter the public Spotify client ID.")
    verifier = secrets.token_urlsafe(64)
    challenge = urlsafe_b64encode(sha256(verifier.encode()).digest()).decode().rstrip("=")
    url = "https://accounts.spotify.com/authorize?" + urlencode({
        "code_challenge": challenge, "code_challenge_method": "S256",
        "client_id": client, "response_type": "code", "redirect_uri": redirect,
        "scope": "user-read-currently-playing user-read-recently-played", "state": state,
    })
    with HTTPServer((redirect_url.hostname, redirect_url.port), Callback) as server:
        print("Authorize in your browser. If it doesn't open, visit", url)
        webbrowser.open(url)
        while not hasattr(server, "code"):
            server.handle_request()
        if not server.code:
            raise SystemExit("Authorization declined.")
    request = Request("https://accounts.spotify.com/api/token", data=urlencode({
        "client_id": client, "code_verifier": verifier,
        "grant_type": "authorization_code", "code": server.code, "redirect_uri": redirect,
    }).encode())
    with urlopen(request, timeout=15) as response:
        token = json.load(response)["refresh_token"]
    path = Path(__file__).resolve().parents[1] / ".env.development.local"
    lines = path.read_text().splitlines() if path.exists() else []
    with tempfile.NamedTemporaryFile("w", dir=path.parent, suffix=".local", delete=False) as out:
        for line in lines:
            if not line.startswith(("SPOTIFY_CLIENT_ID=", "SPOTIFY_REFRESH_TOKEN=", "SPOTIFY_CLIENT_SECRET=")):
                print(line, file=out)
        print(f"SPOTIFY_CLIENT_ID={client}\nSPOTIFY_REFRESH_TOKEN={token}", file=out)
    os.replace(out.name, path)
    print("Connected. Restart Vite to load the local credentials.")


if __name__ == "__main__":
    main()
