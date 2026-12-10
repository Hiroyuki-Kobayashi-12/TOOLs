"""Build an onedir Windows IntroQuiz.exe using Qt WebEngine."""
from pathlib import Path
import shutil
import subprocess
import sys
import traceback
import zipfile

ROOT = Path(__file__).resolve().parent
LOG = ROOT / 'EXE_BUILD_LOG.txt'
ASSETS = ('index.html', 'app.js', 'style.css', 'songs.json')
NAME = 'IntroQuiz'


def run(args):
    with LOG.open('a', encoding='utf-8') as output:
        output.write('\n> ' + ' '.join(map(str, args)) + '\n')
        output.flush()
        result = subprocess.run(args, cwd=ROOT, stdout=output, stderr=subprocess.STDOUT)
    if result.returncode:
        raise RuntimeError(f'Command failed ({result.returncode}): {args[0]}')


def main():
    LOG.write_text('IntroQuiz Qt WebEngine build\nPython: ' + sys.version + '\n', encoding='utf-8')
    if sys.platform != 'win32':
        raise RuntimeError('Windows用EXEはWindowsでビルドしてください。')

    venv = ROOT / '.buildvenv'
    shutil.rmtree(venv, ignore_errors=True)
    run([sys.executable, '-m', 'venv', str(venv)])
    python = venv / 'Scripts' / 'python.exe'
    run([str(python), '-m', 'pip', 'install', '--upgrade', 'pip', 'setuptools', 'wheel'])
    run([str(python), '-m', 'pip', 'install', '-r', 'requirements-build.txt'])
    run([str(python), '-c',
         'from PySide6.QtWebEngineWidgets import QWebEngineView; '
         'from PySide6.QtWebEngineCore import QWebEngineProfile; print("Qt WebEngine OK")'])
    run([str(python), '-m', 'pip', 'freeze'])

    for folder in ('build', 'dist'):
        shutil.rmtree(ROOT / folder, ignore_errors=True)
    (ROOT / (NAME + '.spec')).unlink(missing_ok=True)
    run([
        str(python), '-m', 'PyInstaller', '--noconfirm', '--clean',
        '--windowed', '--onedir', '--name', NAME,
        '--collect-all', 'PySide6', '--collect-all', 'shiboken6',
        'app_entry.py',
    ])
    target = ROOT / 'dist' / NAME
    if not (target / (NAME + '.exe')).is_file():
        raise RuntimeError('IntroQuiz.exeが生成されませんでした。')
    for name in ASSETS:
        source = ROOT / name
        if not source.is_file():
            raise FileNotFoundError(f'必要な配布ファイルがありません: {name}')
        shutil.copy2(source, target / name)
    if (ROOT / 'README.md').is_file():
        shutil.copy2(ROOT / 'README.md', target / 'README.md')

    destination = ROOT / 'dist' / (NAME + '_Distribution.zip')
    with zipfile.ZipFile(destination, 'w', zipfile.ZIP_DEFLATED) as archive:
        for file in target.rglob('*'):
            if file.is_file():
                archive.write(file, arcname=f'{NAME}/{file.relative_to(target)}')
    with LOG.open('a', encoding='utf-8') as output:
        output.write(f'\nSUCCESS: {destination}\n')


if __name__ == '__main__':
    try:
        main()
    except Exception:
        with LOG.open('a', encoding='utf-8') as output:
            traceback.print_exc(file=output)
        traceback.print_exc()
        sys.exit(1)
