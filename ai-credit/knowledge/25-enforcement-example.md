> このファイルは単体で読める解説メモです（2026-12-17調査、公式ドキュメント中心）。知らない用語は24-glossary.mdを参照してください。

### 6. ワークドエグザンプル: ML評価リポジトリの強制設計

想定: PythonのML評価リポジトリ。守りたいものは、①評価データ `data/eval/` とgolden setをエージェントに書き換えさせない、②危険コマンドを止める、③編集後はlintが自動でかかる、④コミットにtrailer（モデル・クレジット・評価セット版）を必須化する、⑤最終的にはCIが門番になる。以下は汎用で公開可能なサンプルであり、特定組織の内部情報は含まない。⚠️フックのJSONペイロード形式はharness/バージョンで変わりうるため、導入時に診断フックで実ペイロードを確認すること。

#### 6.1 リポジトリ構成

```text
repo/
├── AGENTS.md                        # 短い前提（散文）
├── .github/
│   ├── hooks/project-hooks.json     # Copilot用フック登録
│   ├── hooks/guard.py               # preToolUse: 危険操作の遮断
│   ├── hooks/after_edit.py          # postToolUse: lint + ログ
│   └── workflows/ci.yml             # CIゲート
├── .githooks/
│   ├── pre-commit                   # 評価データ変更・lint検査
│   └── commit-msg                   # trailer必須チェック
├── data/eval/                       # 読み取り専用（golden set含む）
└── src/ tests/ configs/
```

#### 6.2 AGENTS.md（短く保つ）

```markdown
# AGENTS.md
- Python 3.12 / uv / pytest。評価実行: `python -m eval.run --config configs/eval.yaml`
- `data/eval/` は読み取り専用。変更が必要な場合は作業を止めて人間に確認すること。
- 指標報告は全体＋slice別、nが小さい場合はWilson区間を併記すること。
- コミットには trailer（Model / AI-Credits / Eval-Set）を付けること。形式は .githooks/commit-msg 参照。
- 破ってはいけない境界はフックとCIでも強制される。フックに止められたら理由を読み、迂回しないこと。
```

最後の1行が重要で、「強制の存在と、止められたときの振る舞い」を散文で伝える。境界そのものは以下のコードが守る。

#### 6.3 Copilotフック登録 `.github/hooks/project-hooks.json`

```json
{
  "version": 1,
  "hooks": {
    "preToolUse": [
      { "type": "command", "bash": "python3 .github/hooks/guard.py", "timeoutSec": 10 }
    ],
    "postToolUse": [
      { "type": "command", "bash": "python3 .github/hooks/after_edit.py", "timeoutSec": 30 }
    ]
  }
}
```

#### 6.4 遮断フック `.github/hooks/guard.py`（preToolUse）

Copilot形式（`toolName`/`toolArgs`）とClaude互換形式（`tool_name`/`tool_input`）の両方を受ける防御的実装。判定はstdoutにJSON 1個だけ出す。

```python
#!/usr/bin/env python3
"""preToolUse guard: 危険コマンドと評価データ編集を止める。"""
import json
import re
import sys

DANGEROUS = [
    r"\brm\s+-[a-z]*r[a-z]*f\b",          # rm -rf 系
    r"\bgit\s+push\b.*--force",           # force push
    r"\bgit\s+reset\s+--hard\b",
    r"\bDROP\s+(TABLE|DATABASE)\b",
    r">\s*data/eval/",                    # リダイレクトで評価データへ書く
]
PROTECTED_PREFIXES = ("data/eval/",)


def deny(reason: str) -> None:
    print(json.dumps({
        "permissionDecision": "deny",
        "permissionDecisionReason": reason,
    }))
    sys.exit(0)


def main() -> None:
    event = json.load(sys.stdin)
    tool = event.get("toolName") or event.get("tool_name") or ""
    args = event.get("toolArgs") or event.get("tool_input") or {}
    if isinstance(args, str):  # 環境によりJSON文字列で来る場合への備え
        try:
            args = json.loads(args)
        except json.JSONDecodeError:
            args = {"command": args}

    command = str(args.get("command", ""))
    for pattern in DANGEROUS:
        if re.search(pattern, command, re.IGNORECASE):
            deny(f"危険なコマンドのためブロックしました: {command[:120]}。"
                 "安全な代替手段を使うか、人間に確認してください。")

    path = str(args.get("path") or args.get("file_path") or "")
    normalized = path.replace("\\", "/").lstrip("./")
    if tool.lower() in {"edit", "write", "create"} and \
            normalized.startswith(PROTECTED_PREFIXES):
        deny("data/eval/ は読み取り専用です（golden set保護）。"
             "変更が必要なら作業を止めて人間に確認してください。")

    print("{}")  # 判定なし: 通常の権限フローへ


if __name__ == "__main__":
    main()
```

注意: これは第一防衛線であり完全ではない（§1.5レシピA）。`python -c` 経由の書き込み等は文字列検査をすり抜ける。だからこそgitフックとCIで「結果」を検査する。

#### 6.5 編集後フック `.github/hooks/after_edit.py`（postToolUse）

```python
#!/usr/bin/env python3
"""postToolUse: .py 編集後に高速lintを回し、失敗だけをモデルへ返す。"""
import json
import subprocess
import sys


def main() -> None:
    event = json.load(sys.stdin)
    args = event.get("toolArgs") or event.get("tool_input") or {}
    if isinstance(args, str):
        try:
            args = json.loads(args)
        except json.JSONDecodeError:
            args = {}
    path = str(args.get("path") or args.get("file_path") or "")

    # 監査ログ: ツール名のみ記録（引数・結果は記録しない）
    tool = event.get("toolName") or event.get("tool_name") or "unknown"
    with open(".github/hooks/tool-use.log", "a", encoding="utf-8") as f:
        f.write(json.dumps({"tool": tool}) + "\n")

    if not path.endswith(".py"):
        print("{}")
        return
    result = subprocess.run(
        [sys.executable, "-m", "ruff", "check", path],
        capture_output=True, text=True, timeout=25,
    )
    if result.returncode != 0:
        print(json.dumps({
            "additionalContext": "ruff check が失敗しました。修正してください:\n"
                                 + result.stdout[:2000]
        }))
    else:
        print("{}")


if __name__ == "__main__":
    main()
```

`.github/hooks/tool-use.log` は `.gitignore` に入れる。出力は2000文字で切る（コンテキスト節約。§4.4）。

#### 6.6 VS Code側の承認設定（User settings.json）

```jsonc
{
  "chat.tools.terminal.autoApprove": {
    "python -m pytest tests/unit": true,
    "/^git (status|diff|log)\\b/": true,
    "git push": false,        // 必ず確認（拒否ではない）
    "pip install": false      // 依存追加は必ず確認
  }
}
```

#### 6.7 gitフック（人間・エージェント共通）

有効化: `git config core.hooksPath .githooks`（クローン後に1回。READMEに明記する）。

`.githooks/pre-commit`（評価データ変更の検出＋lint）:

```sh
#!/bin/sh
set -eu
# 評価データの変更は、明示的な許可環境変数がない限り止める
if git diff --cached --name-only | grep -q '^data/eval/'; then
  if [ "${ALLOW_EVAL_CHANGE:-}" != "1" ]; then
    echo "data/eval/ の変更が含まれています。golden set変更は人間レビュー必須です。" >&2
    echo "意図的な変更なら ALLOW_EVAL_CHANGE=1 git commit ... としてください。" >&2
    exit 1
  fi
fi
# stagedなPythonファイルにlint
files=$(git diff --cached --name-only --diff-filter=ACM | grep '\.py$' || true)
if [ -n "$files" ]; then
  # shellcheck disable=SC2086
  python3 -m ruff check $files
fi
```

`.githooks/commit-msg`（trailer必須チェック）:

```sh
#!/bin/sh
set -eu
msg_file="$1"
# mergeコミットは対象外
if grep -q '^Merge ' "$msg_file"; then exit 0; fi
missing=""
for key in Model AI-Credits Eval-Set; do
  if ! git interpret-trailers --parse < "$msg_file" | grep -qi "^$key:"; then
    missing="$missing $key"
  fi
done
if [ -n "$missing" ]; then
  echo "必須trailerが不足しています:$missing" >&2
  echo "例:" >&2
  echo "  Model: <使用モデルID または human>" >&2
  echo "  AI-Credits: <このコミットまでの概算クレジット。手作業なら 0>" >&2
  echo "  Eval-Set: golden-v3" >&2
  exit 1
fi
```

コミット例:

```text
fix(eval): slice別集計で空sliceを除外する

Model: <model-id>
AI-Credits: 142
Eval-Set: golden-v3
```

`git commit --trailer "Model: ..."` のように `--trailer` オプションで付けるのが確実（手で末尾に書くとtrailerブロックとして認識されないことがある）。クレジット数の取得方法は環境依存（Copilotの利用状況画面/レポート等）であり、フックで自動取得できる保証はない⚠️。まずは「自己申告＋後日レポートと照合」で始め、記録する習慣自体を強制するのが現実的である。

#### 6.8 CIゲート `.github/workflows/ci.yml`（最終防衛線）

```yaml
name: ci
on: [pull_request]
jobs:
  gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - name: Install (lint/test only)
        run: pip install ruff pytest
      - name: Lint
        run: python -m ruff check src tests
      - name: Unit tests
        run: python -m pytest tests/unit -q
      - name: Block eval-data changes without label
        env:
          GH_TOKEN: ${{ github.token }}
        run: |
          if git diff --name-only "origin/${{ github.base_ref }}...HEAD" | grep -q '^data/eval/'; then
            labels=$(gh pr view "${{ github.event.pull_request.number }}" --json labels -q '.labels[].name')
            echo "$labels" | grep -qx 'eval-data-change' || {
              echo "::error::data/eval/ の変更には eval-data-change ラベルと人間レビューが必要です"
              exit 1
            }
          fi
      - name: Check trailers on PR commits
        run: |
          for sha in $(git rev-list "origin/${{ github.base_ref }}..HEAD"); do
            msg=$(git log -1 --format=%B "$sha")
            case "$msg" in Merge\ *) continue;; esac
            for key in Model AI-Credits Eval-Set; do
              echo "$msg" | git interpret-trailers --parse | grep -qi "^$key:" || {
                echo "::error::commit $sha に trailer $key がありません"; exit 1; }
            done
          done
```

このCIをブランチ保護のrequired checkにすれば、`--no-verify` でローカルフックを飛ばしてもマージできない。ここまで来て初めて「強制」と呼べる。

#### 6.9 層の対応表（この設計の要点）

| ルール | AGENTS.md（散文） | preToolUse | gitフック | CI/ブランチ保護 |
|---|---|---|---|---|
| 評価データを書き換えない | 理由を説明 | 編集をdeny | コミットを止める | ラベルなしPRを落とす |
| 危険コマンド禁止 | 方針を説明 | deny | —（push前検査も可） | — |
| lintを通す | 手順を説明 | —（postで自動実行） | pre-commitで検査 | 必須チェック |
| trailerを付ける | 形式を説明 | — | commit-msgで検査 | 全コミット検査 |
| クレジットを記録する | 意義を説明 | ツール名ログ | trailer必須化 | trailer必須化 |

---
