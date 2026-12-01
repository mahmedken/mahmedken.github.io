"""Local preview server: python3 serve.py [port]   (default port 8000)

Same as `python3 -m http.server`, except it tells the browser to check for newer
files on every load, so edited JS and CSS show up on a normal refresh.
"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
handler = partial(NoCacheHandler, directory=str(Path(__file__).resolve().parent))

with ThreadingHTTPServer(("127.0.0.1", port), handler) as server:
    print(f"Serving http://localhost:{port}  (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
