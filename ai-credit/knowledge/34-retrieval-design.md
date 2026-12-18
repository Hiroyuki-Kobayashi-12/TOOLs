> このファイルは単体で読める知識メモです（2026-12-17調査）。

### 3. コーディングエージェント向け検索設計

#### 3.1 Copilotが実際にどう探すか（公式）

- VS Code Copilotエージェントは意味検索（`#codebase`、ワークスペースインデックス必須）・テキスト検索・grep（インデックス不要）・ファイル検索（名前/glob）・usages・ディレクトリ一覧・ファイル読み取りを使い分け、複数ツールを反復実行する。インデックスは「関連断片を見つける」もので、ワークスペース全体が毎リクエストに入るわけではない。関連ファイルが全て見つかる保証はないため、重要ファイルは明示参照が推奨される。出典（公式）: https://code.visualstudio.com/docs/agents/reference/workspace-context#_semantic-search
- 意味検索インデックスはGitHubホストのリポジトリではGitHub側で構築・更新され、`.gitignore`/`files.exclude` の除外対象とバイナリ（画像・PDF）は含まれない。同上。
- 検索のヒットは、ファイルを開かなくても会話コンテキストに入る。生成物・ログ・大容量データのノイズはコンテキストとクレジットを圧迫するため、除外設定（`.gitignore`、`files.exclude`、`search.exclude`）の整備が公式に推奨されている。同上。
- カスタム指示は「短く自己完結した文」が最も効き、毎チャット送信されるため広く当てはまるものだけに絞る。パス限定指示でリポジトリ全体用を太らせない。出典（公式）: https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions

#### 3.2 段階的開示（progressive disclosure）の設計

Agent Skillsの3層（メタデータ約100トークン常時→本文5,000トークン未満/500行未満を発動時→参照ファイルは必要時のみ）は、知識ベース全体にもそのまま適用できる。出典（二次解説、Anthropic仕様の要約）: https://www.utilix.tech/blog/agent-skills-skill-md-progressive-disclosure 、https://www.llms.blog/posts/how-agent-skills-work

| 層 | 実体 | 常時コスト | 役割 |
|---|---|---|---|
| L0 常時 | `.github/copilot-instructions.md`＋`AGENTS.md` | 毎リクエスト | 運用ルール、索引の場所、検索手順（「まずindex.md→grep→該当のみ読む」） |
| L1 索引 | `knowledge/index.md`（ID・タイトル・summary・type・statusを1行ずつ） | 質問時に読む | 開くべきノートの選別。数百件まではこれで足りる（Karpathyの主張） |
| L2 本文 | 個別ノート（30〜80行） | 該当時のみ | 判断基準・事例の本体 |
| L3 生資料 | `raw/`（書き起こし、論文、実験ログ） | 明示時のみ | 根拠確認。全文読み込み禁止を規約化 |

実践記事のトークン節約ルール（archicraft_dev）が具体的: 起動時に読むのは規約ファイルとindexのみ／`sources/` は全文読まず `rg` で該当箇所＋前後だけ／新規作成前に `rg` で重複確認／3ファイル以上開くときは事前確認／報告時にノート本文を再掲せずパスだけ伝える。出典: https://zenn.dev/archicraft_dev/articles/ba9b713378d5e8

#### 3.3 ファイル名・索引・タグの規約

- ファイル名: `{type}-{slug}.md` または日付入り `{YYYY-MM-DD}-{slug}.md`（事例・失敗）。slugは英語ケバブケース（grep・URL安定性）、日本語タイトルはfrontmatterとH1に。IDはファイル名と一致させ、改名時はIDを変えない。
- 索引 `index.md` はスクリプト生成（frontmatterから）＋MOC部分だけ手書き。手書き索引は必ず腐る。
- タグは統制語彙のみ（`taxonomy.md` に定義と許可値）。自由タグは表記ゆれで検索を壊す。新しいタグは「3件以上のノートで使う見込み」で追加。
- 同義語・旧名称・英語訳は `aliases` に集約し、本文に散らさない。
- 要約（summary）と全文の分担: summaryは「判断の結論＋適用条件」を1文で。本文は根拠・例・反例。summaryだけ読んで誤判断しない文にする（条件を落とした断定は危険）。

#### 3.4 コンテキスト予算の目安

- 常時指示（L0）は合計で数百〜1,000トークン程度に抑える。知識そのものをL0に入れない（ポインタだけ）。
- 1回の質問で読むノートは3〜5件を目安に規約化し、超える場合は索引/MOCの不足として記録する（検索設計の改善材料になる）。
- 除外設定: `raw/` の大容量ファイル、生成された索引の重複、バイナリは検索対象から外すか、少なくとも意味検索のノイズ源にしない。ただし `raw/` を完全除外すると根拠確認ができなくなるため、「grep対象には残すが、全文読み込み禁止」の規約で制御するのが現実的。

---

### 4. 検証・保守

#### 4.1 CIで機械的に守るもの

docs-as-codeの定番構成: markdownlint（見出し階層MD001、コードフェンス言語MD040、H1必須MD041等）＋lychee（リンク検査。内部リンクのみに絞るとネットワーク起因の不安定さを避けられる）＋frontmatter検証（必須キー、許可値、日付形式）。出典（実践記事）: https://markata.dev/docs/guides/quality-assurance/github-actions/ 、https://github.com/curdriceaurora/Local-File-Organizer/pull/595

知識ベース固有の検査（自作スクリプト、数十行で足りる）:

- [ ] frontmatter必須キー（id/title/type/status/summary/created）と許可値（type/status/tagsがtaxonomy内）
- [ ] id重複なし、ファイル名とidの対応
- [ ] `links`/`supersedes` の参照先IDが存在する
- [ ] 孤立ノート（被リンク0かつindex未掲載）を警告
- [ ] `review_by` 超過を警告（エラーにしない。ブロックすると追加が止まる）
- [ ] summaryが空・長すぎ（例: 120字超）を警告
- [ ] `status: superseded` なのに `superseded_by` が空、等の整合性
- [ ] index.mdがfrontmatterから再生成したものと一致（生成漏れ検出）

#### 4.2 陳腐化・知識の減衰

- 技術文書の「半減期90日」という主張や、90日ごとの監査（KEEP/REVISE/RETIRE）提案があるが、これはサポート記事向けのベンダー系コンテンツであり数値の根拠は弱い。**方向性（定期監査）だけ採用し、周期は知識の種類で変える**: 評価基準・アノテーション基準は3か月、論文ノートは12か月、失敗事例は原則不変（歴史的事実）。出典（二次解説・要割り引き）: https://www.zesto.dev/learn/knowledge-base/knowledge-base-review 、https://www.docsie.io/blog/glossary/knowledge-decay/
- `review_by` は作成時に「この知識が変わりうる速さ」で決める。期限超過は即削除でなく「未検証」フラグとして検索結果で分かるようにする（AIが引用時に注記できる）。
- 矛盾の扱い: 新旧が食い違ったら古い方を消さず、`status: superseded`＋置換リンクで履歴を残す（ADR方式）。矛盾したまま両方activeな状態をLintで検出するのがAIの役目（KarpathyのLint操作）。

#### 4.3 定期レビューワークフロー

- 週次（15分）: Inbox/rawの未処理をノート化または破棄、MOC更新、未解決の問いの棚卸し（minewoの週次昇格）。
- 月次: `review_by` 超過リストをAIに提示させ、専門家が「維持/改訂/引退」を判定。孤立ノートと被リンク上位（＝重要ノート）を確認。
- 四半期: タグ・ファセット語彙の見直し（使われていない値、増えすぎた値）、索引と検索の失敗事例（見つけられなかった質問）を集めてaliases・summaryを改善。
- GitHub Actionsのscheduleで月次監査レポートをIssue化する構成例がある（lychee＋frontmatter鮮度＋重複検出）。出典（実践的スキル定義）: https://github.com/craftos-dev/craftbot-agent-bundles/blob/HEAD/agents/knowledge-base-manager/skills/content-audit-stale-inaccurate-redundant/SKILL.md

---
