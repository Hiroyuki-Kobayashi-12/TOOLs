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

### 2. LLMによる専門家知識の引き出し（elicitation）

#### 2.1 古典的手法: CTA / Critical Decision Method / ACTA

- 認知タスク分析（CTA）は、観察可能な行動の背後にある知識・手がかり・判断を引き出す手法群。中心技法のCritical Decision Method（CDM）は、専門家の**非定型で困難だった実事例1件**を軸に、(1)自由に語らせる、(2)タイムラインと判断点を確認、(3)何に気づいたか・何を見ていたかを深掘り、(4)what-if（もし条件が違ったら）を問う、という複数回のスイープで進める。専門家は状況認識で動くため（Recognition-Primed Decision）、抽象的な説明を求めても出てこない。出典（二次解説、原典Sieck & Klein 2007等を引用）: https://www.linkedin.com/pulse/tacit-knowledge-ai-capture-incident-explanation-samer-salhi-apdac
- CTAは高コストなため、簡略版ACTA（Applied CTA）が作られた経緯がある。AI併用CTAのレビュー（MODSIM World 2025）でも、置換でなく人間＋AIのハイブリッドが有望とされる。出典（学会論文）: http://www.modsimworld.com/papers/2025/MODSIM_2025_paper_11.pdf
- 「説明でなく事例を捕まえる」方向の最新動向として、解決の瞬間に記録する方式（トレーディング会社のSlackボタン、PagerDuty SRE Agent等）が紹介されているが、出典はLinkedIn記事経由の二次情報であり**逸話的**。同上LinkedIn記事。
- エネルギー分野のExpert Mind（arXiv、2026-03）は、CTA式構造化インタビュー（60〜90分）＋think-aloud＋書き起こしをLLMで「事実／判断基準・ヒューリスティクス／異常認識パターン／ベストプラクティスと教訓」の4種に抽出する構成を提案。実験的システムの提案論文であり効果検証は限定的。出典（論文・プレプリント）: https://arxiv.org/pdf/2603.14541v1.pdf

#### 2.2 LLMインタビュアーの研究状況

- Zuin et al.（2025、arXiv:2507.03811、IJCNN採択とされる）: LLMエージェントが組織内を巡回インタビューしてデータセット説明を再構成する枠組み。864回の**合成シミュレーション**（従業員もLLM）で94.9%の完全知識再現率、自己批判スコアが外部評価と強く相関。**実在の専門家相手の検証ではない**点が重要。ただし設計要素（自己批判による不足検出→次の質問生成、終了条件）は実務に転用できる。出典（論文）: https://arxiv.org/html/2507.03811v1
- SECIモデル（野中・竹内）の外部化（Externalization）にLLMインタビューを位置づける整理や、HAC-SECI等の拡張提案が2024〜2026年に複数あるが、多くは概念提案段階。出典（二次解説）: https://bhaskarjitsarmah.github.io/visual-summary/51-institutional-memory/
- エージェントパターン集にも「Tacit-Knowledge Elicitation Agent」（事例に紐づけた開放質問→判断基準の抽出・分類）が新興パターンとして登録されている。出典: https://github.com/agentpatternscatalog/patterns/blob/HEAD/patterns/tacit-knowledge-elicitation-agent.md

#### 2.3 実践事例（競馬・トレーディング等）と、その信頼度

- **競馬40年の原典は特定できなかった**（日本語で複数クエリ検索）。類似の公開事例は多数あるが、note集約記事（2026-09観測、16主体）によれば馬券成績は投稿者の自己申告で独立検証なし。「複勝回収率100%超」が調べ直すとバグ（未来情報混入）だった例、バックテスト単勝回収率113.8%の自己申告などが混在する。出典（実践記事）: https://note.com/lisalisaann/n/ncf0c9c81f0e7
- 反証: JockeyBench（arXiv:2610.19589、2026-10、プレプリント）はJRDBの日本競馬2015〜2026年・40,357レースで、情報カットオフと有料データツールを制御し28構成を評価。**全構成が平均マイナス**（控除率20%込み）。「多角的推論はAIの強み」という前提自体は否定されないが、知識集約だけで市場に勝てる根拠にはならない。出典（論文）: https://arxiv.org/html/2610.19589v1
- 教訓の転用: ①評価はリーク制御とコスト込みで（知識ベースのROI測定でも同じ、5節）、②「うまくいった事例」だけでなく失敗・反証を同格に記録する（`failures/`）、③自己申告の成功談は `confidence: low` で入れる。

#### 2.4 教えた知識の形式（型別テンプレート）

専門家知識の表現形式は、エキスパートシステム以来「事実・ルール（IF-THEN）・ヒューリスティクス・決定表・事例・制約」の組み合わせが定番で、優先度・確信度・例外・有効日・出典を付けられる。出典（二次解説）: https://eztoolset.com/expert-systems-in-ai-how-they-work-examples-benefits-limitations-and-modern-uses/

アノテーション基準の知見が特に転用しやすい: ラベル定義は「概念の説明」でなく「判定テスト」として書き、包含条件・除外条件・優先順位（両方当てはまる場合）・境界事例（near-miss）とその理由・逃げ道（判定不能時の扱い）を揃える。詳細ガイドラインで一致率が72.5%→93.7%に上がった実験（2022、二値ラベル200件）の紹介もある。出典（二次解説）: https://frontierdatareview.com/guides/annotation-guidelines 、https://rillor.com/insights/writing-annotation-guidelines （2026-11-09）

型別テンプレート（`templates/` に置く）:

```markdown
<!-- type: criterion（判断基準） -->
# {結論を含むタイトル}
## 結論（3行以内）
## 適用条件（いつ使うか / いつ使わないか）
## 判定手順（番号付きチェックリスト or 決定表）
| 条件A | 条件B | 判断 | 理由 |
## 例（当てはまる例1つ）／反例（似ているが当てはまらない例1つと理由）
## 例外・境界事例
## 根拠（事例・実験・論文へのリンク）と確信度
```

```markdown
<!-- type: case / failure（CDM型事例） -->
# {事例名と結末}
## 状況（いつ・何が起きていたか）
## タイムラインと判断点（何に気づき、何を選んだか／選ばなかったか）
## 手がかり（熟練者だけが見る信号）
## what-if（条件が違えばどう判断が変わるか）
## 教訓（一般化できる基準へのリンク）
```

```markdown
<!-- type: decision（ADR型。モデル構成の判断） -->
# {決定}
## 文脈と制約 / ## 検討した選択肢と却下理由 / ## 決定 / ## 結果（良し悪し両方） / ## 見直し条件
```

ADRは「1決定1ファイル、採択後は編集せず置換（supersede）で更新、番号は再利用しない、索引READMEに1行ずつ」が確立した運用。MADR 4.0.0（2024-09-17）が代表テンプレート。出典: https://mozilla.github.io/addons/adr/README.html （Mozilla実例）、https://fenbs.ai/blog/architecture-decision-record-template （二次解説）

#### 2.5 インタビュー運用プロトコル（Copilotに持たせる手順）

`.github/skills/elicit/SKILL.md` に以下を書き、専門家は「今日は評価基準について話す」と言うだけで開始できるようにする。

1. 開始前に `index.md` と対象ドメインの既存ノートsummaryだけ読み、**既知を聞き直さない**。不足・矛盾・`confidence: low` を質問候補にする（Zuin型の自己批判ループの転用）。
2. 質問は**事例起点**: 「最近、判断に迷った評価結果は？」「そのとき最初に何を見た？」「逆に、数字は良いのに採用しなかった例は？」抽象質問（「評価で大事なことは？」）は最後に回す。
3. 1セッションの質問は最大5〜8問、1問ずつ。archicraft_devの実践では「資料から読めない項目は最大3つまで質問、それ以上聞かない」「答えられない項目は空にせず `#未確認`」が継続のコツとされる。
4. 回答はまず `raw/` に書き起こしとして保存（不変）、次に型別テンプレートでノート化し、既存ノートとの重複・矛盾を提示してから確定する。
5. 終了時に「今日得た知識の要約・新規/更新ノート一覧・未解決の問い」を提示し、専門家が承認してからコミット（クレジット記録は5節）。

---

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

### 5. 価値の測定

#### 5.1 費用側: クレジット台帳

- 2026-06-01以降、CopilotのChat/CLI/クラウドエージェント等はトークン従量のGitHub AI Creditsで課金され、1クレジット=$0.01。コストはモデルとトークン数で決まる。コード補完は対象外。出典（公式）: https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing?format=full 、https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing （Business 1,900/Enterprise 3,900クレジット/人/月をプール）
- コミット規約: コミットメッセージにトレーラーを付ける。

```text
knowledge(evaluation): 閾値判断基準を追加

Credits: 42
Model: <使用モデル名>
Notes-Added: eval-20261217-threshold-tuning
Notes-Updated: eval-20261210-metric-choice
Session-Minutes: 35
```

- `metrics/credits-ledger.md` に「日付/コミット/クレジット/追加・更新ノート数/所要時間」を1行ずつ追記（AIが自動記録）。これで「1ノートあたり何クレジット・何分」が後から出せる。クレジット実測値がセッション単位で取れない場合は、開始/終了時の残高差分を記録する運用でもよい（正確さより継続性）。

#### 5.2 効果側: 再利用の引用を数える

- ノートを判断に使ったら、使う側（コードのPR、実験レポート、別ノート）に `Refs: eval-20261217-threshold-tuning` と書く規約にする。`git log --grep` とgrepで再利用回数が集計できる。AIには「知識ベースを参照して回答したら、参照ノートIDを末尾に列挙する」とL0指示で義務づける。
- `knowledge/log.md` に Query操作（質問→参照ノート→役立ったか）を追記すると、検索成功率と「見つからなかった質問（＝知識の穴）」が蓄積される。

#### 5.3 ROIの枠組み（ベンダー主張は割り引く）

知識管理ROIの一般式は (帰属可能な価値 − 総コスト) ÷ 総コスト。指標候補として、検索所要時間の中央値、検索成功率、繰り返し質問の件数、オンボーディング期間、問い合わせ削減が挙げられる。出典（ベンダー記事、枠組みとしてのみ採用）: https://www.golinks.com/blog/knowledge-management-roi/

個人・小チーム向けに翻訳した測定セット:

| 指標 | 測り方 | ベースライン |
|---|---|---|
| 知識生産コスト | クレジット＋専門家時間 ÷ 追加ノート数 | 開始1か月目 |
| 再利用率 | 引用されたノート数 ÷ 全ノート数、引用総回数 | 月次 |
| 検索成功率 | log.mdのQueryで「役立った」割合 | 月次 |
| 回答時間短縮 | 同種の質問への回答時間（前後比較、サンプルで可） | 開始前に5〜10問を計測 |
| 判断の再現性 | 基準ノート適用前後で判断がぶれた件数（アノテーション一致率等） | 適用前 |
| 陳腐化率 | review_by超過ノート割合 | 月次 |

注意: 「検索時間35〜70%削減」のような数値はベンダー白書の主張であり根拠として使わない。出典（ベンダー白書）: https://askmaisy.com/wp-content/uploads/2026/07/Measuring_the_ROI_of_Institutional_Knowledge_Management.pdf 。自リポジトリのlogと台帳から出した実測だけを費用対効果の証拠にする。競馬事例の教訓（リークと自己申告）と同じ規律である。

---

### 6. 具体的なリポジトリテンプレート・実例

| 実例 | 構成の要点 | 学べる点 | 出典・信頼度 |
|---|---|---|---|
| Karpathy LLM Wiki（gist、2026-04-04） | `raw/`（不変）＋`wiki/`（AI維持）＋`AGENTS.md`/`CLAUDE.md`（スキーマ）、`index.md`＋`log.md`、Ingest/Query/Lint | 本レポートの骨格。ObsidianはIDE、LLMはプログラマ、wikiはコードベースという比喩 | https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f （原典。解説: https://dexio.wiki/guides/llm-wiki/ ） |
| Foam（foambubble/foam）＋foam-template | VS Code＋GitHub、wikilink、グラフ、バックリンク、テンプレート | GitHub完結で始める最小構成。原子ノートの規約 | https://github.com/foambubble/foam/ （公式リポジトリ） |
| Zenn archicraft_dev事例 | 5種ノート、行数上限、軸分離（構成要素×環境）、`_inbox` のtype振り分け、rg優先のトークン規約、質問最大3つ | Copilot×エージェント分担と「量を増やさない」設計の具体例 | https://zenn.dev/archicraft_dev/articles/ba9b713378d5e8 （実践記事） |
| Zenn minewo事例 | PARA型フォルダ、MEMORY.md索引（1行1記憶）、1ファイル1事実、Why/How to apply必須、週次昇格、記録しないものの明示 | エージェント長期記憶としての正本設計 | https://zenn.dev/minewo/articles/ai-second-brain-multi-agent-memory （実践記事） |
| Mozilla Add-ons ADR | MADR 4.0.0、索引表、status運用、採択後不変・置換方式 | `architecture/`（判断記録）の運用手本 | https://mozilla.github.io/addons/adr/README.html （実組織の公開運用） |
| github/awesome-copilot（create-agentsmdスキル等） | AGENTS.md生成スキル、指示ファイルの実例集 | 入口ファイルの書き方の実例 | https://skillhub.build/github/awesome-copilot/create-agentsmd/ （二次紹介） |
| memory-atlas調査ノート | Obsidian/Foam/Dendron比較、frontmatter慣習、型付きノート | ツール選定とスキーマ慣習の俯瞰 | https://github.com/muslewski/memory-atlas/blob/HEAD/.claude/research/2026-07-17/r2-obsidian-dev-vaults.md （個人の調査ノート） |

開始チェックリスト（12月の運用開始用）:

- [ ] リポジトリ作成、上記ディレクトリ構成と `templates/`（criterion/case/decision/paper/failure/question）を配置
- [ ] `AGENTS.md` にスキーマ（frontmatter定義、型一覧、検索手順、インタビュー手順、禁止事項）を記述
- [ ] `.github/copilot-instructions.md` は短く（索引の場所、参照ID列挙の義務、クレジット記録の義務のみ）
- [ ] `.github/skills/elicit/SKILL.md`（2.5のプロトコル）、`ingest`、`lint-knowledge` を作成
- [ ] `taxonomy.md` に初期統制語彙（domain/applies_to/tags）を定義
- [ ] CI（markdownlint＋lychee内部リンク＋frontmatter検査）を有効化。警告中心で開始し、慣れたら必須項目だけエラー化
- [ ] ベースライン計測: 代表質問5〜10問への回答時間と、現状の「思い出せない判断」の件数を記録
- [ ] 最初のセッションは失敗事例1件のCDMインタビューから（抽象論より事例が知識を引き出す）
- [ ] コミットトレーラー（Credits/Notes-Added）と台帳・log.mdの運用開始
- [ ] 週次15分の昇格・棚卸しをカレンダーに固定

---

## Could not verify

- **競馬40年の実践者の原典**: 特定できなかった。類似事例は自己申告中心で、独立検証のある成功例は確認できず、むしろJockeyBench（全構成マイナス）という反証がある。動機づけの逸話として扱い、効果の根拠にしないこと。
- **Karpathy LLM Wikiの「100ソース・数百ページなら埋め込み不要」**: 本人の主張で、統制された評価は見つからなかった。索引方式の限界は自リポジトリの検索成功率（log.md）で判断すること。
- **LLMインタビュアーの実専門家への有効性**: Zuin et al.は合成シミュレーション。実務での効果は未検証であり、質問設計（CDM）と専門家の承認ステップで補う前提。
- **Copilot意味検索の内部チャンク仕様・Markdownの扱いの詳細**: 公式ドキュメントは「テキストファイルが対象、バイナリ除外」までで、チャンク粒度は非公開。RAG一般知見は保険として適用した。
- **AGENTS.mdのCopilot対応範囲**: 機能・クライアントで差があり、公式の対応表で都度確認が必要。`copilot-instructions.md` を併置するのが安全。
- **知識管理ROIの業界数値**（検索時間削減率等）: ベンダー主張が中心で、独立した根拠を確認できなかった。自リポジトリの実測で代替すること。
- 料金・クレジット単価は2026-12-17時点の公式ドキュメントに基づく。プラン別の付与量は変更されうる。

## Sources

公式ドキュメント:
- https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions （2026-12-17閲覧）
- https://docs.github.com/en/copilot/reference/customization-cheat-sheet （2026-12-17閲覧）
- https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing?format=full （2026-12-17閲覧）
- https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing （2026-12-17閲覧）
- https://code.visualstudio.com/docs/agents/reference/workspace-context#_semantic-search （ページ日付2026-12-15、2026-12-17閲覧）
- https://ubuntu.com/blog/diataxis-a-new-foundation-for-canonical-documentation （2026-06-16更新）
- https://github.com/foambubble/foam/
- https://mozilla.github.io/addons/adr/README.html

論文（プレプリント含む）:
- https://arxiv.org/html/2507.03811v1 （Zuin et al. 2025、合成シミュレーション）
- https://arxiv.org/html/2610.19589v1 （JockeyBench、2026-10、プレプリント）
- https://arxiv.org/pdf/2603.14541v1.pdf （Expert Mind、2026-03、提案論文）
- http://www.modsimworld.com/papers/2025/MODSIM_2025_paper_11.pdf （CTA×AI、MODSIM World 2025）

原典・実践記事（自己申告を含む）:
- https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f （2026-04-04）
- https://zenn.dev/archicraft_dev/articles/ba9b713378d5e8
- https://zenn.dev/minewo/articles/ai-second-brain-multi-agent-memory
- https://note.com/lisalisaann/n/ncf0c9c81f0e7 （競馬×AI事例の集約、自己申告の明記あり）
- https://github.com/muslewski/memory-atlas/blob/HEAD/.claude/research/2026-07-17/r2-obsidian-dev-vaults.md
- https://github.com/agentpatternscatalog/patterns/blob/HEAD/patterns/tacit-knowledge-elicitation-agent.md
- https://markata.dev/docs/guides/quality-assurance/github-actions/
- https://github.com/craftos-dev/craftbot-agent-bundles/blob/HEAD/agents/knowledge-base-manager/skills/content-audit-stale-inaccurate-redundant/SKILL.md
- https://aitip.tech/en/posts/pdf-to-markdown-chunking/

二次解説（枠組み・比較の参考。数値は要割り引き）:
- https://dexio.wiki/guides/llm-wiki/ 、https://aaif.io/blog/karpathys-llm-wiki-as-agent-memory 、https://sharedbrain.fyi/articles/karpathy-llm-wiki-tools-2026
- https://www.bigiron.cc/guides/zettelkasten-vs-para-vs-johnny-decimal-organizing-self-hosted-notes 、https://scribelet.app/blog/zettelkasten-method 、https://vinodsharma.ai/blog/second-brain-concepts
- https://agenticweb.wiki/compare/llms-txt-vs-agents-md/ 、https://seoprocheck.com/research/ai-search/agents-md-vs-llms-txt/ 、https://gustavogarcia.tech/en/articles/agents-md-and-skills-that-work
- https://www.utilix.tech/blog/agent-skills-skill-md-progressive-disclosure 、https://www.llms.blog/posts/how-agent-skills-work
- http://dev.to/who_ai/chunking-strategies-for-rag-matching-split-rules-to-document-types-3na8 、https://www.engineer-atlas.dev/agentic/learn/ingestion-parsing-chunking
- https://information-architecture-playbook.vercel.app/articles/taxonomies-ontologies-and-controlled-vocabularies
- https://frontierdatareview.com/guides/annotation-guidelines 、https://rillor.com/insights/writing-annotation-guidelines
- https://eztoolset.com/expert-systems-in-ai-how-they-work-examples-benefits-limitations-and-modern-uses/
- https://fenbs.ai/blog/architecture-decision-record-template
- https://www.zesto.dev/learn/knowledge-base/knowledge-base-review 、https://www.docsie.io/blog/glossary/knowledge-decay/
- https://www.golinks.com/blog/knowledge-management-roi/ 、https://askmaisy.com/wp-content/uploads/2026/07/Measuring_the_ROI_of_Institutional_Knowledge_Management.pdf
- https://www.linkedin.com/pulse/tacit-knowledge-ai-capture-incident-explanation-samer-salhi-apdac
- https://bhaskarjitsarmah.github.io/visual-summary/51-institutional-memory/
- https://skillhub.build/github/awesome-copilot/create-agentsmd/
