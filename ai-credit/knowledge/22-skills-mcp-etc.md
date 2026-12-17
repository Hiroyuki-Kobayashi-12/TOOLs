> このファイルは単体で読める解説メモです（2026-12-17調査、公式ドキュメント中心）。知らない用語は24-glossary.mdを参照してください。

### 3. Skills vs MCP vs prompt files vs custom agents vs instructions

まず全体像。比喩で言うと、新入社員（モデル）に対して: instructions=社員手帳の常時携帯ページ、Skills=必要なときだけ開く業務マニュアル＋付属スクリプト、MCP=社内システムへのアクセス権と操作手段、custom agent=配属先の役割定義、prompt file=よく使う依頼文のテンプレート。

| 仕組み | 正体 | いつ読まれるか | 置き場所（Copilot） | コンテキストコスト |
|---|---|---|---|---|
| Instructions | 常時前提の散文 | **毎リクエスト自動** | `.github/copilot-instructions.md`、`AGENTS.md`、`.github/instructions/*.instructions.md`（ファイル種別ごと） | 全文が毎回。長いほど毎回高い |
| Agent Skills | 手順書パッケージ（フォルダ） | 説明文だけ常時、本文は該当時のみ | `.github/skills/<name>/SKILL.md`（`.agents/skills`、`.claude/skills`も可）、個人用 `~/.copilot/skills/` | メタデータ約100トークン/個＋発動時に本文 |
| MCPサーバー | 外部ツール/データへの接続 | ツール定義が常時、結果は呼んだとき | `.vscode/mcp.json` 等 | ツール定義が毎回。多いほど重く、誤選択も増える |
| Custom agents | 役割＋ツール束の定義 | ユーザーが選んだセッション中 | `.github/agents/*.agent.md`、個人用 `~/.copilot/agents/` | 定義文がセッション中常時 |
| Prompt files | 定型プロンプト | 人間が `/名前` で呼んだときだけ | `.github/prompts/*.prompt.md` | 呼んだときだけ。⚠️VS CodeではLocal harness廃止（2027-02予定とされる二次情報）に伴いSkillsへの移行が推奨されている |

出典: Zenn（Microsoft）「Skills？MCP？インストラクション？」https://zenn.dev/microsoft/articles/91e88d7914e5bc?redirected=1 、Zenn全体像記事 https://zenn.dev/iwatos/articles/55aed4f8c6d39d （いずれも2026-12-17閲覧）。Skillsは2025-12-18にCopilotへ提供開始とされる。

#### 3.1 Instructions（常時前提）

`.github/copilot-instructions.md` や `AGENTS.md` は、毎回のリクエストに自動で差し込まれる。「このリポジトリはPython 3.12、パッケージ管理はuv、テストはpytest、評価データは `data/eval/` で読み取り専用」といった、**全タスクに共通する短い前提**を書く場所。逆に、長い手順書をここに書くと、関係ないタスクでも毎回トークンを払い、しかも注意が薄まる（§4）。目安として「短く・具体的・検証可能に」。ファイル種別ごとの指示は `.github/instructions/*.instructions.md` に分け、`applyTo` で対象を絞る（⚠️frontmatter仕様は公式で要確認）。

#### 3.2 Agent Skills（必要なときだけ読まれる手順書）

Skillはフォルダで、必須ファイルは `SKILL.md`（YAML frontmatterに `name` と `description`、本文に手順）。任意で `scripts/`（実行用コード）、`references/`（詳細資料）、`assets/`（テンプレート）を同梱できる。

核心は**段階的開示（progressive disclosure）**というコスト設計:

1. **レベル1（常時）**: 全Skillの `name`+`description` だけがシステムプロンプトに入る。約100トークン/個。だから40個入れても約4,000トークン。
2. **レベル2（発動時）**: タスクがdescriptionに合致すると本文が読まれる。本文は5,000トークン/500行未満が推奨。
3. **レベル3（必要時）**: `references/` のファイルは読まれたときだけコストになる。`scripts/` のコードは実行されるだけで、コンテキストに入るのは出力だけ。

出典: AnthropicのSkills説明を要約した二次記事群（https://www.utilix.tech/blog/agent-skills-skill-md-progressive-disclosure 等、2026-12-17閲覧）。数値はAnthropic公称値の要約であり、Copilotでの実測ではない点に注意⚠️。

具体例（ML評価用Skill）:

```text
.github/skills/run-eval/
├── SKILL.md
├── scripts/summarize.py     # 結果JSONを集計して表を出す（コードは読まれない）
└── references/metrics.md    # 指標定義の詳細（必要なときだけ読まれる）
```

```markdown
---
name: run-eval
description: 評価セットでモデルを評価し、slice別指標と信頼区間を報告するときに使う。
  「評価して」「スコアを出して」と言われたら発動する。
---

# 手順
1. `data/eval/` は読み取り専用。変更が必要なら止めて人間に確認する。
2. `python -m eval.run --config configs/eval.yaml --out results/` を実行する。
3. `python .github/skills/run-eval/scripts/summarize.py results/latest.json` で集計する。
4. 全体指標だけでなく slice 別に報告し、n が小さい slice は Wilson 区間を併記する。
```

descriptionが発動判定の全てなので、「何をするか」だけでなく「いつ使うか」を書くのがコツ。手動で `/run-eval` と呼ぶこともできる。

#### 3.3 MCP（外部への手足）

MCP（Model Context Protocol）は、AIアプリ（host）が外部のサーバー（server）の提供する**tools（モデルが呼ぶ関数）／resources（アプリが添付するデータ）／prompts（人間が選ぶテンプレート）**を標準化された方法で使うためのプロトコル。MLで言えば、モデル本体ではなく「データローダーや外部APIへのインターフェース仕様」。

```jsonc
// .vscode/mcp.json（例。サーバー名・コマンドは環境に合わせる）
{
  "servers": {
    "experiment-tracker": {
      "type": "stdio",
      "command": "python",
      "args": ["-m", "my_mcp_server"]
    }
  }
}
```

使いどころ: 実験管理システム、社内ドキュメント検索、DB、ブラウザ操作など、**モデルが自力では触れない外部状態**へのアクセス。逆に、単なる手順知識（「評価はこう回す」）はMCPではなくSkillの仕事。Zenn（Microsoft）記事の指針も「MCPとSkillsはレイヤーが違い、比較対象ではない」「CLIコマンドでできることはコマンド/スクリプトが良い（ツール定義の常時コストと誤選択を避けられる）」というもの。

コストとリスク: 登録した全ツールの名前・説明・スキーマが毎回コンテキストに入る。サーバーを増やすほど固定費が上がり、似たツール同士で誤選択が増える。またツール説明文自体が攻撃面になる（悪意あるサーバーが説明文に指示を埋める「tool poisoning」。§5 prompt injection参照）。組織ポリシーでMCPが制限されていることも多い（§2.4）。

#### 3.4 Custom agents（役割の定義）

`.github/agents/eval-reviewer.agent.md` のように、名前・説明・使えるツール・振る舞いを定義し、チャットで選んで使う。「評価レビュー専任: 読み取りと集計スクリプト実行のみ可、ファイル編集不可」のように、**権限を絞った役割**を作れるのが価値。サブエージェントとして委任先にもなる。カスタムエージェント単位でフックを付けることもできる（Copilot CLI、公式hooks reference）。

#### 3.5 Prompt files（定型文）と使い分けの判断手順

Prompt fileは `.github/prompts/*.prompt.md` に定型依頼を書いて `/名前` で呼ぶもの。単純で分かりやすいが、⚠️VS CodeではLocal harnessの廃止に伴い、Copilot harnessではprompt fileが読まれず、Skillsへの変換が案内されているという二次情報が複数ある（2027-02廃止予定とされる）。新規作成はSkill形式（手動呼び出し専用にしたい場合は `disable-model-invocation: true` 等のfrontmatter。⚠️VS Code固有フィールドは公式で要確認）が安全。

判断手順:

```text
Q1. 外部システムへのアクセス手段そのものが足りない？ → MCP（ただしCLIで済むならスクリプト）
Q2. 全タスクに共通する短い前提？ → Instructions / AGENTS.md（短く保つ）
Q3. 特定タスクの手順・知識・付属スクリプト？ → Skill
Q4. 役割と権限の束を切り替えたい？ → Custom agent
Q5. 人間が毎回同じ依頼文を打っている？ → Skill（手動呼び出し）/ prompt file
Q6. 絶対に破らせたくない？ → どれでもない。Hooks / deny / CI（§2.5）
```
