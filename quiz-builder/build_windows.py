from pathlib import Path
import shutil, subprocess, sys, zipfile, traceback


ROOT = Path(__file__).resolve().parent
LOG = ROOT / "EXE_BUILD_LOG.txt"
ASSETS = ['index.html', 'app.js', 'style.css', 'quiz.json', 'image']
NAME = 'Quiz'


def run(a):
    with LOG.open("a", encoding="utf-8") as f:
        f.write("\n> " + " ".join(map(str, a)) + "\n")
        f.flush()
        p = subprocess.run(
            a,
            cwd=ROOT,
            stdout=f,
            stderr=subprocess.STDOUT,
        )

    if p.returncode:
        raise RuntimeError(f"command failed: {a[0]} ({p.returncode})")


def main():
    LOG.write_text("Build log\nPython: " + sys.version + "\n", encoding="utf-8")

    # Keep build dependencies isolated from the user's Python environment.
    v = ROOT / ".buildvenv"
    if not v.exists():
        run([sys.executable, "-m", "venv", str(v)])

    py = v / "Scripts" / "python.exe"
    run(
        [
            str(py),
            "-m",
            "pip",
            "install",
            "--upgrade",
            "pip",
            "setuptools",
            "wheel",
        ]
    )
    run([str(py), "-m", "pip", "install", "-r", "requirements-build.txt"])

    for n in ["build", "dist"]:
        shutil.rmtree(ROOT / n, ignore_errors=True)

    spec = ROOT / (NAME + ".spec")
    if spec.exists():
        spec.unlink()

    run(
        [
            str(py),
            "-m",
            "PyInstaller",
            "--noconfirm",
            "--clean",
            "--windowed",
            "--onedir",
            "--collect-all",
            "webview",
            "--name",
            NAME,
            "app_entry.py",
        ]
    )

    target = ROOT / "dist" / NAME
    if not (target / (NAME + ".exe")).exists():
        raise RuntimeError("EXE was not generated")

    # The app serves these files from beside the executable.
    for name in ASSETS:
        src = ROOT / name
        dst = target / name
        if not src.exists():
            # 画像フォルダ等が無いリポジトリ状態でもビルドが落ちないようにする
            print(f"[WARN] asset not found, skipped: {name}")
            if "." not in name:
                dst.mkdir(parents=True, exist_ok=True)
            continue
        if src.is_dir():
            shutil.copytree(src, dst, dirs_exist_ok=True)
        else:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)

    shutil.copy2(ROOT / "README.md", target / "README.md")

    z = ROOT / "dist" / (NAME + "_Distribution.zip")
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as f:
        for x in target.rglob("*"):
            if x.is_file():
                f.write(x, arcname=f"{NAME}/{x.relative_to(target)}")


if __name__ == "__main__":
    try:
        main()
    except Exception:
        with LOG.open("a", encoding="utf-8") as f:
            traceback.print_exc(file=f)
        traceback.print_exc()
        sys.exit(1)
