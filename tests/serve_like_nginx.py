"""Локальный сервер для тестов: gzip, кэш и заголовки как у nginx на проде.
Запуск: python3 tests/serve_like_nginx.py [port]"""
import gzip, io, os, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8081
GZ_TYPES = (".html", ".css", ".js", ".svg", ".txt", ".xml", ".json")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def send_head(self):
        # как nginx: try_files $uri.html $uri $uri/index.html
        raw = self.translate_path(self.path)
        cands = [raw.rstrip("/") + ".html", raw, os.path.join(raw, "index.html")]
        path = next((c for c in cands if os.path.isfile(c)), raw)
        if not os.path.isfile(path):
            self.send_error(404)
            return None
        data = open(path, "rb").read()
        gz = path.endswith(GZ_TYPES) and "gzip" in self.headers.get("Accept-Encoding", "")
        body = gzip.compress(data, 6) if gz else data
        self.send_response(200)
        self.send_header("Content-Type", self.guess_type(path))
        if gz:
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        if self.path.startswith("/_next/static/"):
            self.send_header("Cache-Control", "public, max-age=31536000, immutable")
        else:
            self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        return io.BytesIO(body)


ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
