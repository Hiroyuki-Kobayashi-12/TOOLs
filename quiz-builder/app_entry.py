"""Windows desktop host for the existing local quiz UI, without pythonnet."""
import http.server
import sys
import threading
import traceback
from pathlib import Path

TITLE = 'クイズ'
PREFERRED_PORT = 18765
REQUIRED = ('index.html', 'app.js', 'style.css', 'quiz.json', 'image')


def app_root():
    return (Path(sys.executable) if getattr(sys, 'frozen', False) else Path(__file__)).resolve().parent


ROOT = app_root()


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

    # Qt WebEngine is Chromium-based and does not import pythonnet / clr.
    from PySide6.QtCore import QUrl
    from PySide6.QtWidgets import QApplication, QMainWindow
    from PySide6.QtWebEngineCore import QWebEngineProfile
    from PySide6.QtWebEngineWidgets import QWebEngineView

    try:
        server = http.server.ThreadingHTTPServer(('127.0.0.1', PREFERRED_PORT), Handler)
    except OSError:
        server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
    port = server.server_address[1]
    threading.Thread(target=server.serve_forever, daemon=True).start()

    try:
        app = QApplication(sys.argv)
        app.setApplicationName('FnetBonenkaiQuiz')
        # Persist localStorage so the existing used-question state survives restarts.
        profile = QWebEngineProfile.defaultProfile()
        storage_root = Path.home() / 'AppData' / 'Local' / 'FnetBonenkaiQuiz'
        (storage_root / 'WebEngineStorage').mkdir(parents=True, exist_ok=True)
        (storage_root / 'WebEngineCache').mkdir(parents=True, exist_ok=True)
        profile.setPersistentStoragePath(str(storage_root / 'WebEngineStorage'))
        profile.setCachePath(str(storage_root / 'WebEngineCache'))
        profile.setPersistentCookiesPolicy(QWebEngineProfile.PersistentCookiesPolicy.AllowPersistentCookies)

        window = QMainWindow()
        window.setWindowTitle(TITLE)
        window.resize(1440, 900)
        window.setMinimumSize(1024, 700)
        view = QWebEngineView(window)
        window.setCentralWidget(view)
        view.setUrl(QUrl(f'http://127.0.0.1:{port}/'))
        window.show()
        return app.exec()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    try:
        sys.exit(main())
    except Exception:
        show_error('起動に失敗しました。\n\n' + traceback.format_exc())
        sys.exit(1)
