"""TOOLsのMDを、洗練されたHTMLページへ変換する生成スクリプト。

使い方: python scripts/build_pages.py
- 対象フォルダ配下の *.md ごとに、同じ場所へ *.html を生成する
- MDが正本。HTMLは見返し用の生成物なので、手で編集しない
- 依存: pip install markdown
"""
import html
import re
import sys
from pathlib import Path

try:
    import markdown
except ImportError:
    sys.exit("markdown が必要です: pip install markdown")

ROOT = Path(__file__).resolve().parent.parent
TARGET_DIRS = ["knowledge", "diary", "hobbies", "kaori", "family", "study-group",
               "design", "training", "ai-credit", "quiz-builder", "intro-quiz-builder"]
ROOT_MDS = ["README.md", "AGENTS.md"]

MASCOT = """<svg class="mascot" width="40" height="40" viewBox="0 0 64 64" aria-hidden="true">
<circle cx="32" cy="36" r="24" fill="#F2C230"/>
<circle cx="32" cy="36" r="24" fill="none" stroke="#D9A91F" stroke-width="3"/>
<path d="M32 12 Q40 2 50 6 Q46 16 34 15 Z" fill="#1C9B62"/>
<circle cx="24" cy="34" r="3" fill="#14202E"/><circle cx="40" cy="34" r="3" fill="#14202E"/>
<path d="M26 43 Q32 48 38 43" fill="none" stroke="#14202E" stroke-width="3" stroke-linecap="round"/>
<circle cx="18" cy="41" r="4" fill="#F6A8B8" opacity=".8"/>
<circle cx="46" cy="41" r="4" fill="#F6A8B8" opacity=".8"/></svg>"""

PAGE = """<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} — TOOLs</title>
<link rel="stylesheet" href="{prefix}assets/tools.css">
<link rel="stylesheet" href="{prefix}assets/article.css">
</head>
<body>
<nav class="glass-nav">
  <a class="brand" href="{prefix}index.html">{mascot}<span>TOOLs</span></a>
  <span class="crumb">{crumb}</span>
  <button class="theme-btn" id="themeBtn" type="button">ダーク／ライト</button>
</nav>
<header class="band article-band">
  <div class="yuzu-dots" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
  <div class="wrap">
    <h1>{title}</h1>
    <p>{source} を見返し用に整えたページです。正本はMDです。</p>
  </div>
</header>
<div class="wrap article-layout">
  <aside class="toc"><h2>目次</h2>{toc}</aside>
  <main class="article reveal">{body}
    <div class="point">このページは生成物です。直すときは <a href="{source}">{source}</a>（MD）を直して、
    <code>python scripts/build_pages.py</code> で再生成してください。</div>
  </main>
</div>
<div class="wrap"><footer>TOOLs は公開リポジトリです。個人情報・勤務先を特定できる情報・他人の名前は入れません。</footer></div>
<script src="{prefix}assets/tools.js"></script>
<script src="{prefix}assets/article.js"></script>
</body>
</html>
"""


def rewrite_links(body: str) -> str:
    """MDリンクをHTMLリンクへ寄せる"""
    def sub(m):
        href = m.group(1)
        if href.startswith(("http://", "https://", "#", "mailto:")):
            return m.group(0)
        path, _, frag = href.partition("#")
        if path.endswith(".md"):
            path = path[:-3] + ".html"
        elif path.endswith("/"):
            path = path + "index.html"
        return f'href="{path}{"#" + frag if frag else ""}"'
    return re.sub(r'href="([^"]+)"', sub, body)


def title_of(text: str, fallback: str) -> str:
    m = re.search(r"^#\s+(.+)$", text, re.M)
    return m.group(1).strip() if m else fallback


def build(md_path: Path) -> Path:
    text = md_path.read_text(encoding="utf-8")
    # frontmatterは表示しない
    text = re.sub(r"^---\n.*?\n---\n", "", text, flags=re.S)
    md = markdown.Markdown(extensions=["tables", "fenced_code", "toc", "sane_lists"],
                           extension_configs={"toc": {"permalink": False}})
    body = rewrite_links(md.convert(text))
    toc = md.toc if md.toc_tokens else '<p class="toc-empty">見出しはまだありません</p>'
    rel = md_path.relative_to(ROOT)
    depth = len(rel.parts) - 1
    prefix = "../" * depth
    out = md_path.with_suffix(".html")
    out.write_text(PAGE.format(
        title=html.escape(title_of(text, md_path.stem)),
        prefix=prefix, mascot=MASCOT,
        crumb=html.escape(" / ".join(rel.parts[:-1]) or "TOOLs"),
        source=md_path.name, toc=toc, body=body,
    ), encoding="utf-8")
    return out


def main():
    targets = [ROOT / name for name in ROOT_MDS if (ROOT / name).exists()]
    for d in TARGET_DIRS:
        targets += sorted((ROOT / d).rglob("*.md"))
    for md_path in targets:
        build(md_path)
    print(f"generated {len(targets)} pages")


if __name__ == "__main__":
    main()
