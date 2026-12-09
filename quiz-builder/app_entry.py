import contextlib
import http.server
import socket
import sys
import threading
from pathlib import Path

import webview


def root_dir():
    return Path(sys.executable).resolve().parent if getattr(sys, "frozen", False) else Path(__file__).resolve().parent


ROOT = root_dir()


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def end_headers(self):
        self.send_header(
            "Cache-Control",
            "no-store, no-cache, must-revalidate, max-age=0",
        )
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, *a):
        pass


def free_port():
    with contextlib.closing(socket.socket()) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def main():
    required = ['index.html', 'app.js', 'style.css', 'quiz.json', 'image']
    missing = [x for x in required if not (ROOT / x).exists()]

    if missing:
        raise SystemExit("Missing files: " + ", ".join(missing))

    port = free_port()
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()

    try:
        webview.create_window(
            'エフネット忘年会クイズ2026！',
            f"http://127.0.0.1:{port}/?release=github",
            width=1440,
            height=900,
            min_size=(1024, 700),
            resizable=True,
            text_select=False,
        )
        webview.start(gui="edgechromium", debug=False)
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
