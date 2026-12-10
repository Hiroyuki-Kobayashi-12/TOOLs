import contextlib
import http.server
import socket
import sys
import threading
import traceback
from pathlib import Path

TITLE = 'クイズ'
PREFERRED_PORT = 18765
REQUIRED = ['index.html', 'app.js', 'style.css', 'quiz.json', 'image']


def root_dir():
    return Path(sys.executable).resolve().parent if getattr(sys, 'frozen', False) else Path(__file__).resolve().parent


ROOT = root_dir()


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, *args):
        pass


def show_error(message):
    try:
        (ROOT / 'app_error.log').write_text(message, encoding='utf-8')
    except OSError:
        pass
    try:
        import ctypes
        ctypes.windll.user32.MessageBoxW(0, message, TITLE, 0x10)
    except Exception:
        print(message, file=sys.stderr)


def main():
    missing = [name for name in REQUIRED if not (ROOT / name).exists()]
    if missing:
        raise FileNotFoundError('必要なファイルが見つかりません: ' + ', '.join(missing))

    # Bind once, rather than probing a port and racing another process.
    try:
        server = http.server.ThreadingHTTPServer(('127.0.0.1', PREFERRED_PORT), Handler)
    except OSError:
        server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)

    port = server.server_address[1]
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        import webview
        webview.create_window(
            TITLE, f'http://127.0.0.1:{port}/',
            width=1440, height=900, min_size=(1024, 700),
            resizable=True, text_select=False,
        )
        webview.start(gui='edgechromium', debug=False)
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    try:
        main()
    except Exception:
        show_error('起動に失敗しました。\n\n' + traceback.format_exc())
