import contextlib
import http.server
import socket
import sys
import threading
import traceback
from pathlib import Path
import webview

TITLE = "クイズ"
PREFERRED_PORT = 18765
REQUIRED = ['index.html', 'app.js', 'style.css', 'quiz.json', 'image']

def root_dir():
    return Path(sys.executable).resolve().parent if getattr(sys, "frozen", False) else Path(__file__).resolve().parent
ROOT = root_dir()

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=str(ROOT), **k)
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()
    def log_message(self, *a): pass

def show_error(message):
    # ウィンドウ表示のEXEでもエラーが見えるように、メッセージボックスとログの両方へ出す
    try:
        (ROOT / "app_error.log").write_text(message, encoding="utf-8")
    except Exception:
        pass
    try:
        import ctypes
        ctypes.windll.user32.MessageBoxW(0, message, TITLE, 0x10)
    except Exception:
        print(message, file=sys.stderr)

def pick_port():
    # 優先ポートを固定すると、使用済みの記録（localStorage）が再起動後も残る
    for port in (PREFERRED_PORT, 0):
        try:
            with contextlib.closing(socket.socket()) as s:
                s.bind(("127.0.0.1", port))
                return s.getsockname()[1]
        except OSError:
            continue
    raise RuntimeError("ポートを確保できませんでした")

def main():
    missing = [x for x in REQUIRED if not (ROOT / x).exists()]
    if missing:
        show_error("必要なファイルが見つかりません: " + ", ".join(missing))
        return
    port = pick_port()
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        webview.create_window(TITLE, f"http://127.0.0.1:18765/", width=1440, height=900, min_size=(1024, 700), resizable=True, text_select=False)
        webview.start(gui="edgechromium", debug=False)
    finally:
        server.shutdown(); server.server_close()

if __name__ == "__main__":
    try:
        main()
    except Exception:
        show_error("起動に失敗しました。\n\n" + traceback.format_exc())
