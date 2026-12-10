from pathlib import Path
import shutil
import subprocess
import sys
import traceback
import zipfile

ROOT = Path(__file__).resolve().parent
LOG = ROOT / 'EXE_BUILD_LOG.txt'
ASSETS = ['index.html', 'app.js', 'style.css', 'quiz.json', 'image']
NAME = 'Quiz'


def run(args):
    with LOG.open('a', encoding='utf-8') as stream:
        stream.write('\n> ' + ' '.join(map(str, args)) + '\n')
        stream.flush()
        result = subprocess.run(args, cwd=ROOT, stdout=stream, stderr=subprocess.STDOUT)
    if result.returncode:
        raise RuntimeError(f'Command failed ({result.returncode}): {args[0]}')


def main():
    LOG.write_text('Build log\nPython: ' + sys.version + '\n', encoding='utf-8')
    if sys.platform != 'win32':
        raise RuntimeError('Windows用EXEはWindows上でビルドしてください。')

    venv = ROOT / '.buildvenv'
    # Rebuild the isolated environment to avoid stale pythonnet/runtime DLLs.
    shutil.rmtree(venv, ignore_errors=True)
    run([sys.executable, '-m', 'venv', str(venv)])
    python = venv / 'Scripts' / 'python.exe'
    run([str(python), '-m', 'pip', 'install', '--upgrade', 'pip', 'setuptools', 'wheel'])
    requirements = ROOT / 'requirements-build_fixed.txt'
    if not requirements.exists():
        requirements = ROOT / 'requirements-build.txt'
    run([str(python), '-m', 'pip', 'install', '-r', str(requirements)])
    run([str(python), '-m', 'pip', 'freeze'])

    for directory in ['build', 'dist']:
        shutil.rmtree(ROOT / directory, ignore_errors=True)
    (ROOT / f'{NAME}.spec').unlink(missing_ok=True)

    run([
        str(python), '-m', 'PyInstaller', '--noconfirm', '--clean',
        '--windowed', '--onedir', '--name', NAME,
        '--collect-all', 'webview',
        '--collect-all', 'pythonnet',
        '--collect-all', 'clr_loader',
        'app_entry.py',
    ])
    target = ROOT / 'dist' / NAME
    if not (target / f'{NAME}.exe').exists():
        raise RuntimeError('EXEが生成されませんでした。')

    for name in ASSETS:
        source = ROOT / name
        destination = target / name
        if not source.exists():
            if name == 'image':
                destination.mkdir(exist_ok=True)
                continue
            raise FileNotFoundError(f'配布に必要なファイルがありません: {name}')
        if source.is_dir():
            shutil.copytree(source, destination, dirs_exist_ok=True)
        else:
            shutil.copy2(source, destination)

    if (ROOT / 'README.md').exists():
        shutil.copy2(ROOT / 'README.md', target / 'README.md')
    output = ROOT / 'dist' / f'{NAME}_Distribution.zip'
    with zipfile.ZipFile(output, 'w', zipfile.ZIP_DEFLATED) as archive:
        for file in target.rglob('*'):
            if file.is_file():
                archive.write(file, arcname=f'{NAME}/{file.relative_to(target)}')
    with LOG.open('a', encoding='utf-8') as stream:
        stream.write(f'\nSUCCESS: {output}\n')


if __name__ == '__main__':
    try:
        main()
    except Exception:
        with LOG.open('a', encoding='utf-8') as stream:
            traceback.print_exc(file=stream)
        traceback.print_exc()
        sys.exit(1)
