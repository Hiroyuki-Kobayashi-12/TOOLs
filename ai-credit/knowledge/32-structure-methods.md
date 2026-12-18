> このファイルは単体で読める知識メモです（2026-12-17調査）。

# 暗黙知をGitHub Markdownリポジトリに構造化し、AIコーディングエージェント（GitHub Copilot）が効率的に蓄積・検索でき、人間の専門家が対話で追加し続けられる仕組み

調査日: 2026-12-17（JST）。全出典は同日にWebインデックス経由で閲覧（`index`）。公式ドキュメントはクロールが当日〜数日前のものを使用。信頼度ラベル: **公式**（GitHub/VS Code等）／**論文**（arXivプレプリント含む、査読有無を明記）／**実践記事**（Zenn/Qiita/note等、自己申告・逸話的）／**二次解説**（ベンダー/個人ブログ、要裏取り）。

## Summary

結論は「新しい発明は要らず、既存部品の組み合わせでよい」である。

1. **骨格はKarpathyのLLM Wiki型3層**（2026-04-04公開のgist）: 不変の生資料 `raw/`、AIが維持する相互リンクMarkdown `wiki/`、運用規約を書くスキーマ `AGENTS.md`。操作は Ingest（取り込み）→ Query（検索・回答をwikiへ還元）→ Lint（健全性検査）の3つ。`index.md`（全ページ1行要約）と `log.md`（追記専用履歴）がナビゲーションを担い、約100ソース・数百ページ規模なら埋め込み検索なしで回るとされる（本人の主張、未検証）。出典: https://dexio.wiki/guides/llm-wiki/ （二次解説、2026-11-20更新）、https://aaif.io/blog/karpathys-llm-wiki-as-agent-memory （AAIF、2026-06-08公開）。
2. **Copilot側の入口は3層**: 常時読み込まれる `.github/copilot-instructions.md`（短く自己完結に。毎チャット送信されるため）／パス条件付き `.github/instructions/*.instructions.md`（`applyTo` glob）／エージェント指示 `AGENTS.md`（対応機能は限定的だが他ツールと共通）。加えて、繰り返し作業は Agent Skills（`.github/skills/<name>/SKILL.md`、必要時のみ読み込まれる段階的開示）に寄せる。出典（公式）: https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions 、https://docs.github.com/en/copilot/reference/customization-cheat-sheet
3. **検索は「索引→grep/意味検索→該当ファイルのみ読む」**。VS Code Copilotは意味検索（`#codebase`、要インデックス）・テキスト検索・grep・ファイル検索・usagesを使い分け、インデックスがあってもワークスペース全体が毎回モデルに渡るわけではない。`.gitignore`/`files.exclude`/`search.exclude` の除外設定が検索精度とAIクレジット消費の両方に効く。出典（公式、ページ日付2026-12-15）: https://code.visualstudio.com/docs/agents/reference/workspace-context#_semantic-search
4. **知識の単位は「1ファイル1判断・1事実」**（Zettelkasten的原子性）＋**型（type）×ファセット（軸）**で分類し、フォルダ階層は浅く保つ。日本の実践記事2件が独立に同じ結論（ノート種別は5種以下、行数上限、索引は1行要約、週次で昇格）に達している。出典（実践記事）: https://zenn.dev/archicraft_dev/articles/ba9b713378d5e8 、https://zenn.dev/minewo/articles/ai-second-brain-multi-agent-memory
5. **引き出しは「説明させる」より「事例を語らせる」**。認知タスク分析（CTA）のCritical Decision Method（非定型の実事例→タイムライン確認→手がかりの深掘り→what-if）が古典的正攻法。LLMインタビュアーの有効性は現時点では合成シミュレーションでのみ示されている（Zuin et al. 2025、94.9%は模擬従業員相手の数値であり実専門家ではない）。出典（論文）: https://arxiv.org/html/2507.03811v1
6. **競馬40年の逸話は原典を特定できなかった**。むしろ反証材料がある: 日本競馬12年分でLLMエージェント28構成を評価したJockeyBench（arXiv、2026-10）では全構成が平均マイナス収支。note上の「回収率100%超」報告も、調べ直すとデータリークのバグだった例が複数記録されている。**逸話は動機づけとしては有効だが、利益の根拠にはならない**。出典: https://arxiv.org/html/2610.19589v1 、https://note.com/lisalisaann/n/ncf0c9c81f0e7 （実践記事・自己申告の集約）
7. **費用対効果は「クレジット台帳＋再利用引用」で示す**。2026-06-01以降Copilotはトークン従量のAI Credits制（1クレジット=$0.01、公式）。コミット時にクレジット消費と参照ノートIDを記録すれば、「いくらかけて何件の知識ができ、後で何回再利用されたか」が後から集計できる。出典（公式）: https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing?format=full

推奨リポジトリ構成（MLエンジニアの用途に具体化したもの。詳細は各節）:

```text
knowledge-repo/
├── AGENTS.md                      # スキーマ・運用規約（他ツール共通）
├── .github/
│   ├── copilot-instructions.md    # 常時指示（短く。索引へのポインタ中心）
│   ├── instructions/
│   │   └── knowledge.instructions.md  # applyTo: "knowledge/**/*.md"
│   ├── skills/
│   │   ├── elicit/SKILL.md        # インタビューで知識を引き出す手順
│   │   ├── ingest/SKILL.md        # 生資料→ノート化の手順
│   │   └── lint-knowledge/SKILL.md# 孤立・陳腐化・矛盾の検査手順
│   └── workflows/knowledge-ci.yml # frontmatter/link/orphan/stale 検査
├── raw/                           # 不変の生資料（論文メモ原稿、実験ログ、会話書き起こし）
├── knowledge/
│   ├── index.md                   # 全ノート1行要約（自動生成＋手直し）
│   ├── log.md                     # 追記専用: ingest/query/lint/再利用の履歴
│   ├── evaluation/                # モデル評価の判断基準
│   ├── annotation/                # アノテーション基準（決定表・境界事例）
│   ├── architecture/              # モデル構成の考え方（ADR型）
│   ├── papers/                    # 論文読書ノート
│   ├── failures/                  # 失敗事例（CDM型ケース）
│   └── questions/                 # 未解決の問い
├── templates/                     # 型別テンプレート
├── taxonomy.md                    # 統制語彙（タグ・ファセット値の一覧）
└── metrics/
    ├── credits-ledger.md          # コミット別クレジット台帳
    └── reuse-log.md               # ノート再利用の引用記録
```

---

## Findings

### 1. Markdownリポジトリに適用できる知識構造化手法

#### 1.1 手法比較（それぞれ「別の問い」に答える）

複数の比較記事が一致する整理: これらは競合ではなく、答える問いが違う。出典（二次解説）: https://www.bigiron.cc/guides/zettelkasten-vs-para-vs-johnny-decimal-organizing-self-hosted-notes （2026-06-28）、https://scribelet.app/blog/zettelkasten-method 、https://vinodsharma.ai/blog/second-brain-concepts

| 手法 | 答える問い | 単位・構造 | 強み | 失敗モード | 本用途での採用 |
|---|---|---|---|---|---|
| Zettelkasten | どう書くか | 1ノート1アイデア、リンクで構造が創発 | 思考・執筆、再利用可能な原子 | リンクを張らなくなると崩壊。500件未満ではグラフが疎、5,000件超で毛玉化という指摘も（実践記事） | **採用**: ノート粒度の原則として |
| PARA | どこに置くか（行動可能性） | Projects/Areas/Resources/Archives | 開始コスト最小 | プロジェクト終了時の再分類が面倒、再利用概念が埋もれる | 部分採用: `raw/`（未処理）→`knowledge/`（昇格）→アーカイブの流れとして |
| Johnny.Decimal | 住所はどこか | 10領域×10カテゴリ、固定ID（例 11.01） | 探さずに場所が分かる | 複数テーマに属するノートに弱い、事前設計が重い | 不採用（フォルダは浅く、IDはfrontmatterで持つ） |
| Diátaxis | 文書の種類は何か | Tutorial/How-to/Reference/Explanationの4種を混ぜない | 読者の需要ごとに最適化。Canonical等が採用 | 知識ベース全体の分類には不足 | **採用**: `type` 設計の参考（下記） |
| MOC (Map of Content) | どう辿るか | リンクを束ねた索引ノート | フォルダに縛られない俯瞰 | 更新しないと陳腐化 | **採用**: `index.md`＋テーマ別MOC |
| ファセット分類 | どの軸で切るか | 独立な複数軸×統制語彙 | 組み合わせ検索、複製回避 | 軸設計と語彙統制が必要 | **採用**: frontmatterの軸として（1.3） |
| オントロジー | 関係の意味は何か | 型付き関係・制約 | 推論・統合 | 構築コスト大 | 軽量版のみ: リンクに型を持たせる（1.4） |

Diátaxisの4分類（学習/作業 × 行動/認知）は、知識ノートの `type` 設計に転用できる: 手順（how-to）・基準表（reference）・理由と背景（explanation）・事例（tutorial的ケース）を**1ファイルに混ぜない**ことが、AIが検索結果の断片だけ読んでも誤解しない条件になる。出典: https://ubuntu.com/blog/diataxis-a-new-foundation-for-canonical-documentation （Canonical公式ブログ、2026-06-16更新）

#### 1.2 Obsidian / Foam / Dendron の実践から得られる規約

- 事実上の標準は「プレーンMarkdown＋YAML frontmatter＋`[[wikilinks]]`」で、ツール間で移植可能。Obsidianの第一級キーは複数形リストの `tags` / `aliases` / `cssclasses`（単数形は1.9で廃止）。それ以外（`type`、status、dates、links）は慣習。出典（実践的調査ノート）: https://github.com/muslewski/memory-atlas/blob/HEAD/.claude/research/2026-07-17/r2-obsidian-dev-vaults.md
- FoamはVS Code＋GitHub前提のPKMで、wikilink・グラフ・バックリンク・テンプレートを持つ。公式の考え方は「ノートは原子的に、1トピックに限定し、wikilinkで繋ぐ」。テンプレートリポジトリから開始できる。出典: https://github.com/foambubble/foam/
- Dendronはドット階層＋スキーマ強制（`id`/`title`/`desc`/`created`/`updated`）で開発者向けに最も厳格だったが、保守は鈍化。教訓（厳格なID、doctor的検査、段階的構造化）は残る。同上memory-atlas調査。
- 日本の実践例（Zenn、archicraft_dev）: ノートは5種類だけ（作業/構成要素/環境/制約/課題）、本文上限10〜30行、構成要素ノートは空でもバックリンクで機能する、環境は「モノ」でなく「次元（別軸）」として複製を避ける（10サービス×18環境=180→28ノート）、`aliases` で表記ゆれ吸収、Markdownは正本でなく索引（地図）という割り切り。出典: https://zenn.dev/archicraft_dev/articles/ba9b713378d5e8
- 日本の実践例（Zenn、minewo）: PARA参考の番号付きフォルダ、索引 `MEMORY.md` は1行1記憶のポインタ、本体は「1ファイル1事実」、feedback/project型には Why / How to apply を必須化、週次でInbox→長期記憶へ「昇格」、記録しないもの（認証情報、コードから導出できる事実、セッション限りの状態）の明示が品質を決めた。出典: https://zenn.dev/minewo/articles/ai-second-brain-multi-agent-memory

**注意**: `[[wikilinks]]` はGitHub上ではリンクとして描画されず、Copilotのgrepでも相対パスリンクより辿りにくい。Obsidian併用ならwikilink、GitHub/Copilot中心なら標準Markdown相対リンク `[title](../evaluation/xxx.md)` が安全。両立させるなら「frontmatterの `links:` にIDを列挙＋本文は相対リンク」が落とし所（本レポートの推奨）。

#### 1.3 frontmatterメタデータ・スキーマ（推奨）

タクソノミー（階層・統制語彙）／シソーラス（広義・狭義・関連）／オントロジー（型付き関係・制約）は表現力のスペクトラムであり、ファセットは「独立な軸ごとの小さな語彙を組み合わせる」方式。SKOSはW3C勧告（2009）で統制語彙の標準だが、個人リポジトリでは `taxonomy.md` に許可値を列挙しCIで検証する軽量版で十分。出典（二次解説）: https://information-architecture-playbook.vercel.app/articles/taxonomies-ontologies-and-controlled-vocabularies

```yaml
---
id: eval-20261217-threshold-tuning   # 不変ID。ファイル移動・改名に耐える引用キー
title: 閾値調整はF1最大でなく運用コストで決める
type: criterion        # criterion|case|decision|paper|failure|question|howto|reference
status: active         # draft|active|superseded|deprecated|parked
confidence: high       # high|medium|low（根拠の強さ。statusとは別軸）
summary: 1行要約。index.mdと検索結果でそのまま使える文にする
domain: [evaluation]   # ファセット軸1: evaluation|annotation|architecture|data|training|ops
applies_to: [classification]  # ファセット軸2: 適用対象
tags: [threshold, cost-sensitive]  # 統制語彙のみ（taxonomy.mdに無い値はCIエラー）
aliases: [閾値最適化, operating-point]  # 表記ゆれ・同義語。grepヒット率を上げる
created: 2026-12-17
updated: 2026-12-17
review_by: 2027-03-17  # 陳腐化検査の期限（4節）
source: raw/2026-12-17-interview-eval.md  # 生資料への参照
links: [eval-20261210-metric-choice]     # 関連ノートID
supersedes: []         # 置換した旧ノートID
superseded_by: null
---
```

設計原則:
- **必須は少なく**（id/title/type/status/summary/created）。必須が多いと対話での追加が止まる。残りはCIが警告に留める。
- `summary` は検索・索引・段階的開示の要。AIはまずsummaryだけ見て開くか決める（3節）。
- `aliases` は同義語辞書として機能し、grepと意味検索の両方の再現率を上げる。日本語ノートに英語キーワードを1つ入れておくと、英語クエリでも当たる。
- 日付は `created`/`updated`/`review_by` の3種。「最終編集日」を鮮度の代理にしない（誤字修正で鮮度が回復したことになるため）。出典（二次解説）: https://www.docsie.io/blog/glossary/knowledge-decay/

#### 1.4 プレーンテキストの知識グラフ

- リンクは「関連」一種類にせず、frontmatterで型を持たせるとAIの辿り方が安定する: `supports`（裏付け）/`contradicts`（反証・矛盾）/`supersedes`（置換）/`derived_from`（生資料）/`example_of`（事例）。本文中リンクは相対パス、frontmatterはID参照、と役割分担する。
- バックリンクは保存せず**生成**する（スクリプトで `index.md` とMOCを再生成）。手書きの双方向リンクは必ず腐る。
- 未作成リンク（プレースホルダ）は「まだ書いていない領域の地図」として意図的に残す実践がある（archicraft_dev）。ただしCIのリンク検査では警告扱いにし、エラーにしない。

#### 1.5 llms.txt / AGENTS.md を索引として使う

- `llms.txt`（Jeremy Howard提案、2024-09-03）はWebサイト用: H1＋要約blockquote＋H2リンク一覧で、外部の読み取りエージェントにクリーンなMarkdownへの地図を渡す。リポジトリ内のコーディングエージェント用ではない。出典（二次解説）: https://agenticweb.wiki/compare/llms-txt-vs-agents-md/ 、https://seoprocheck.com/research/ai-search/agents-md-vs-llms-txt/
- `AGENTS.md`（2025-08公開、現在はLinux Foundation傘下Agentic AI Foundation管理）はリポジトリ用: 必須フィールドなしのプレーンMarkdown、ネスト可で「最も近いファイルが優先」。Copilotも対応するが全機能ではない（公式ドキュメントで要確認）。出典: https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions 、https://gustavogarcia.tech/en/articles/agents-md-and-skills-that-work （二次解説、2026-12確認）
- 本用途では、知識リポジトリのルートに `AGENTS.md`（スキーマ＋運用手順）＋ `.github/copilot-instructions.md`（Copilot常時指示。内容はAGENTS.mdへのポインタ＋最重要ルールのみで二重管理を避ける）＋ `knowledge/index.md`（全ノート索引）の3点が入口になる。Web公開する場合のみ `llms.txt` を追加。

#### 1.6 RAGフレンドリーなMarkdown（見出し・サイズ・自己完結性）

Copilotの意味検索インデックスの内部チャンク仕様は公開されていないため、一般のRAG知見を「検索断片が単独で意味を持つ」ための保険として適用する。

- 見出し階層で切るのが固定長分割より良い、という評価が複数ある。ある知識ベース評価（50問、hybrid検索、MRR@10）では「1見出し1チャンク」が0.889で、約512トークン詰め込み0.864、見出しサブツリー一括0.793を上回った（対象は契約・目論見書。ドメイン依存に注意）。出典（実践記事）: https://aitip.tech/en/posts/pdf-to-markdown-chunking/
- 出発点として300〜800トークン/チャンク、見出しパス（文書タイトル＋見出し連鎖）を各断片に前置、表は分割時にヘッダ行を繰り返す、コードブロックは割らない。最適値は自コーパスの質問セットでrecall@k/MRRを測って決める。出典（二次解説）: http://dev.to/who_ai/chunking-strategies-for-rag-matching-split-rules-to-document-types-3na8 、https://www.engineer-atlas.dev/agentic/learn/ingestion-parsing-chunking
- ノート執筆への翻訳: **H1は結論を含むタイトル**（「閾値について」でなく「閾値は運用コストで決める」）、冒頭3行に結論（summaryと重複してよい）、各H2セクションは単独で読めるよう主語を省略しない（「この場合は」→「分類閾値の場合は」）、代名詞と指示語を減らす。ファイルは原則30〜80行、長くなる場合は分割してリンクする（archicraft_devの行数上限の実践と整合）。

---
