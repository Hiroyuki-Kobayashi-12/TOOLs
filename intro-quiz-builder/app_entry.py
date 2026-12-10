"""Intro quiz Windows desktop host. No pywebview/pythonnet dependency."""
import http.server
import sys
import threading
import traceback
from pathlib import Path

TITLE = 'イントロクイズ'
PREFERRED_PORT = 18766
REQUIRED = ('index.html', 'app.js', 'style.css', 'songs.json')


def root_dir():
    return (Path(sys.executable) if getattr(sys, 'frozen', False) else Path(__file__)).resolve().parent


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
    missing = [name for name in REQUIRED if not (ROOT / name).is_file()]
    if missing:
        raise FileNotFoundError('必要なファイルがありません: ' + ', '.join(missing))

    from PySide6.QtCore import QUrl
    from PySide6.QtWidgets import QApplication, QMainWindow
    from PySide6.QtWebEngineCore import QWebEngineProfile, QWebEngineSettings
    from PySide6.QtWebEngineWidgets import QWebEngineView

    try:
        server = http.server.ThreadingHTTPServer(('127.0.0.1', PREFERRED_PORT), Handler)
    except OSError:
        server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
    port = server.server_address[1]
    threading.Thread(target=server.serve_forever, daemon=True).start()

    try:
        app = QApplication(sys.argv)
        app.setApplicationName('FnetIntroQuiz')
        storage = Path.home() / 'AppData' / 'Local' / 'FnetIntroQuiz'
        (storage / 'WebEngineStorage').mkdir(parents=True, exist_ok=True)
        (storage / 'WebEngineCache').mkdir(parents=True, exist_ok=True)
        profile = QWebEngineProfile.defaultProfile()
        profile.setPersistentStoragePath(str(storage / 'WebEngineStorage'))
        profile.setCachePath(str(storage / 'WebEngineCache'))
        profile.setPersistentCookiesPolicy(QWebEngineProfile.PersistentCookiesPolicy.AllowPersistentCookies)

        window = QMainWindow()
        window.setWindowTitle(TITLE)
        window.resize(1440, 900)
        window.setMinimumSize(1024, 700)
        view = QWebEngineView(window)
        # The quiz controls call YouTube IFrame API playVideo() via postMessage.
        # Chromium does not always treat this cross-frame call as a user gesture.
        # Allow script-controlled playback for this local, trusted quiz UI.
        view.settings().setAttribute(QWebEngineSettings.WebAttribute.PlaybackRequiresUserGesture, False)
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
