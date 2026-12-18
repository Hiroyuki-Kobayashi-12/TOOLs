# AI活用の第1歩 — 暗黙知の集約とクレジット実証

GitHub Copilot のクレジットを節約しながら、AIと喋って知識を集め、
仕事を速くし、みんなが学べる形にするための資料一式です。

> このフォルダには業務の具体情報は入っていません。
> 考えと気持ちの正本は [VISION.md](VISION.md)、知識の索引は [knowledge/INDEX.md](knowledge/INDEX.md) です。

## まず、考えをやさしい言葉で

- 仕事の中で感じたこと・判断したことを、AIと喋って**言葉にして集める**。
  これが「暗黙知（あんもくち）の集約」です。暗黙知とは、頭の中にあるけれど、
  まだ言葉になっていない知恵のことです。
- 集めた知恵は、AIが取り出して使える形に**整理**する。
- そうすると、仕事が速くなる。特定の人しかできない状態（属人化）が減る。
- さらに、集めた知恵で**人も勉強できる**。新しく入った人もAIと喋って学び、
  その人だけのアイデアが出てくる。知恵がぐるぐる回る形を目指します。
- AIには、上司や相棒のように、**都合のいい返事だけをせず**、
  集めた知恵と事実に基づいて率直に言ってほしい。温かみは人それぞれで調整します。

詳しい考えと気持ちは [VISION.md](VISION.md) に残してあります。
根拠（研究で分かったこと）は理想像と混ぜず、別に集めてあります。
正直な結論は「条件付きで強く支持」です。条件は
[knowledge/36-vision-and-evidence.md](knowledge/36-vision-and-evidence.md) 以降に書いてあります。

## 全体の地図

```mermaid
flowchart TD
    V["VISION.md<br/>考えと気持ちの正本"]
    V --> A["集める<br/>暗黙知の集約・構造化<br/>knowledge 30〜35"]
    V --> B["使う<br/>クレジット節約・エージェント活用<br/>knowledge 00〜29"]
    V --> C["確かめる<br/>理想像の根拠と気をつけること<br/>knowledge 36〜44"]
    A --> D["学習環境<br/>人が学び、アイデアが増える"]
    B --> E["業務の加速<br/>効率化と属人化の解決"]
    C --> F["設計の条件<br/>ヒント型・非迎合・出典明示"]
    D --> V
    E --> V
    F --> A
```

```mermaid
flowchart LR
    subgraph 調査レポート5本
        R1["理論編<br/>research-2026-12-17.md"]
        R2["実践編<br/>research-practical-*.md"]
        R3["解説編<br/>research-hooks-glossary-*.md"]
        R4["知の構造化<br/>research-knowledge-structure-*.md"]
        R5["理想像の根拠<br/>research-vision-evidence-*.md"]
    end
    R1 --> K["knowledge/ 00〜44<br/>単体で読める知識メモ"]
    R2 --> K
    R3 --> K
    R4 --> K
    R5 --> K
    K --> S["slides/ 00〜06<br/>やさしい言葉の紹介スライド"]
    K --> T["template.md / ms365-handoff.md<br/>すり合わせの土台"]
```

## スライドで読む（Marp原稿）

全部をやさしい言葉で紹介したスライドです。まず 00 からどうぞ。

| スライド | 内容 |
|---|---|
| [slides/00-overview.md](slides/00-overview.md) | 全体紹介。考え・理想像・資料の地図 |
| [slides/01-credits-and-roi.md](slides/01-credits-and-roi.md) | クレジット節約と費用対効果 |
| [slides/02-agent-workflow.md](slides/02-agent-workflow.md) | エージェントの使い方、hook・deny・失敗パターン |
| [slides/03-evaluation-and-annotation.md](slides/03-evaluation-and-annotation.md) | モデル評価とアノテーション品質 |
| [slides/04-ms365-and-practice.md](slides/04-ms365-and-practice.md) | MS365 Copilot、用語集、月末報告の型 |
| [slides/05-tacit-knowledge-structure.md](slides/05-tacit-knowledge-structure.md) | 暗黙知の集約と構造化 |
| [slides/06-vision-evidence.md](slides/06-vision-evidence.md) | 理想像の根拠と、気をつけること |

## 入口別の読み方

| こんなとき | 読む順番 |
|---|---|
| 初めて見る | [VISION.md](VISION.md) → [slides/00-overview.md](slides/00-overview.md) → [knowledge/00-summary.md](knowledge/00-summary.md) |
| クレジットを節約したい | [knowledge/01-credits-and-saving.md](knowledge/01-credits-and-saving.md) → [knowledge/12-credit-saving-practice.md](knowledge/12-credit-saving-practice.md) → [knowledge/05-playbook.md](knowledge/05-playbook.md) |
| 費用対効果を説明したい | [knowledge/02-evidence-roi.md](knowledge/02-evidence-roi.md) → [knowledge/16-roi-measurement.md](knowledge/16-roi-measurement.md) → [knowledge/29-month-end-report.md](knowledge/29-month-end-report.md) |
| 評価を良くしたい | [knowledge/04-model-evaluation.md](knowledge/04-model-evaluation.md) → [knowledge/27-evaluation-statistics.md](knowledge/27-evaluation-statistics.md) → [knowledge/28-annotation-quality.md](knowledge/28-annotation-quality.md) |
| 暗黙知を集めたい | [knowledge/30-tacit-knowledge-repo.md](knowledge/30-tacit-knowledge-repo.md) → [knowledge/31-knowledge-structure-foundation.md](knowledge/31-knowledge-structure-foundation.md) → [knowledge/33-knowledge-elicitation.md](knowledge/33-knowledge-elicitation.md) |
| 根拠と注意点を知りたい | [knowledge/36-vision-and-evidence.md](knowledge/36-vision-and-evidence.md) → [knowledge/37-sycophancy-measurement-and-warmth.md](knowledge/37-sycophancy-measurement-and-warmth.md) → [knowledge/40-cognitive-offloading-and-deskilling.md](knowledge/40-cognitive-offloading-and-deskilling.md) |
| 言葉が分からない | [knowledge/24-glossary.md](knowledge/24-glossary.md) |
| すり合わせを始めたい | [template.md](template.md) → [ms365-handoff.md](ms365-handoff.md) |

## テーマ別 資料一覧

### 土台と調査レポート

| ファイル | 内容 |
|---|---|
| [VISION.md](VISION.md) | 考えと気持ちの正本。やりたいこと・理想像・原体験 |
| [template.md](template.md) | 業務情報を含まない空の土台。すり合わせで埋める用 |
| [ms365-handoff.md](ms365-handoff.md) | Microsoft 365 Copilot へ渡すためのすり合わせ用パッケージ |
| [research-2026-12-17.md](research-2026-12-17.md) | 理論編（公式・論文）の調査レポート全文 |
| [research-practical-2026-12-17.md](research-practical-2026-12-17.md) | 実践編（Qiita・Zenn等）の調査レポート全文 |
| [research-hooks-glossary-2026-12-17.md](research-hooks-glossary-2026-12-17.md) | 解説編（hook・deny・用語集）の調査レポート全文 |
| [research-knowledge-structure-2026-12-17.md](research-knowledge-structure-2026-12-17.md) | 知の構造化の調査レポート全文 |
| [research-vision-evidence-2026-12-17.md](research-vision-evidence-2026-12-17.md) | 理想像の根拠調査レポート全文 |

### クレジット節約と費用対効果（knowledge 00〜02, 10, 12, 16）

| ファイル | 内容 |
|---|---|
| [knowledge/00-summary.md](knowledge/00-summary.md) | 調査結果の要約と重要な結論 |
| [knowledge/01-credits-and-saving.md](knowledge/01-credits-and-saving.md) | クレジット課金、モデル単価、消費要因、節約方法 |
| [knowledge/02-evidence-roi.md](knowledge/02-evidence-roi.md) | 生産性と費用対効果の研究 |
| [knowledge/10-practical-summary.md](knowledge/10-practical-summary.md) | 実践編の結論 |
| [knowledge/12-credit-saving-practice.md](knowledge/12-credit-saving-practice.md) | 節約ハックと実コスト報告 |
| [knowledge/16-roi-measurement.md](knowledge/16-roi-measurement.md) | ROI測定・日本企業事例 |

### エージェントの使い方（knowledge 03, 05, 11, 13, 17, 18, 20〜23, 25）

| ファイル | 内容 |
|---|---|
| [knowledge/03-ml-agent-workflow.md](knowledge/03-ml-agent-workflow.md) | MLワークフローへのエージェント適用と限界 |
| [knowledge/05-playbook.md](knowledge/05-playbook.md) | タスク選定、指示テンプレート、AGENTS.md、台帳、報告の型 |
| [knowledge/11-agent-workflow.md](knowledge/11-agent-workflow.md) | agent mode／coding agentの実践ワークフロー |
| [knowledge/13-agents-md-examples.md](knowledge/13-agents-md-examples.md) | AGENTS.md実例の良し悪し |
| [knowledge/17-failure-patterns.md](knowledge/17-failure-patterns.md) | 失敗事例とガード策 |
| [knowledge/18-templates.md](knowledge/18-templates.md) | 再利用テンプレート8点 |
| [knowledge/20-hooks.md](knowledge/20-hooks.md) | hookとは何か、Copilotでの使い方 |
| [knowledge/21-deny-permissions.md](knowledge/21-deny-permissions.md) | deny・権限システム、真の遮断の仕方 |
| [knowledge/22-skills-mcp-etc.md](knowledge/22-skills-mcp-etc.md) | Skills／MCP／prompt files等の違い |
| [knowledge/23-context-engineering.md](knowledge/23-context-engineering.md) | コンテキストの設計とセッション衛生 |
| [knowledge/25-enforcement-example.md](knowledge/25-enforcement-example.md) | 強制設計のワークドエグザンプル（コードつき） |

### モデル評価とアノテーション（knowledge 04, 06, 14, 27, 28）

| ファイル | 内容 |
|---|---|
| [knowledge/04-model-evaluation.md](knowledge/04-model-evaluation.md) | 固定評価セット、スライス評価、誤差分析、統計的な見方 |
| [knowledge/06-action-recognition-papers.md](knowledge/06-action-recognition-papers.md) | 行動認識・効率的CNNに関する補足論文 |
| [knowledge/14-ml-agent-practice.md](knowledge/14-ml-agent-practice.md) | MLでの活用実践（Kaggle含む） |
| [knowledge/27-evaluation-statistics.md](knowledge/27-evaluation-statistics.md) | モデル評価の統計：検定・区間・必要サンプル数・判定ルール |
| [knowledge/28-annotation-quality.md](knowledge/28-annotation-quality.md) | アノテーション品質の測り方：一致度・gold set・裁定 |

### MS365と実践・用語・報告（knowledge 07, 15, 19, 24, 26, 29）

| ファイル | 内容 |
|---|---|
| [knowledge/07-uncertainty-and-sources.md](knowledge/07-uncertainty-and-sources.md) | 未確認事項、変動しやすい数値、出典一覧 |
| [knowledge/15-ms365-copilot-practice.md](knowledge/15-ms365-copilot-practice.md) | M365 Copilotを計画役に使う実践 |
| [knowledge/19-unverified-and-sources.md](knowledge/19-unverified-and-sources.md) | 未検証主張のフラグと出典 |
| [knowledge/24-glossary.md](knowledge/24-glossary.md) | 用語集（MLの具体例つき） |
| [knowledge/26-hooks-unverified-sources.md](knowledge/26-hooks-unverified-sources.md) | 解説編の未確認事項と出典 |
| [knowledge/29-month-end-report.md](knowledge/29-month-end-report.md) | 12月末報告の型：台帳から判断材料を作るテンプレート |

### 暗黙知の集約と構造化（knowledge 30〜35）

| ファイル | 内容 |
|---|---|
| [knowledge/30-tacit-knowledge-repo.md](knowledge/30-tacit-knowledge-repo.md) | 暗黙知集約リポジトリのテーマ設計 |
| [knowledge/31-knowledge-structure-foundation.md](knowledge/31-knowledge-structure-foundation.md) | 知の構造化の土台（収納しやすく、取り出しやすく） |
| [knowledge/32-structure-methods.md](knowledge/32-structure-methods.md) | 構造化の方法 |
| [knowledge/33-knowledge-elicitation.md](knowledge/33-knowledge-elicitation.md) | 知識の引き出し方 |
| [knowledge/34-retrieval-design.md](knowledge/34-retrieval-design.md) | 取り出しの設計 |
| [knowledge/35-knowledge-value-measurement.md](knowledge/35-knowledge-value-measurement.md) | 知識の価値の測定 |

### 理想像の根拠と気をつけること（knowledge 36〜44）

| ファイル | 内容 |
|---|---|
| [knowledge/36-vision-and-evidence.md](knowledge/36-vision-and-evidence.md) | 目的と根拠の置き方（ディスカッション記録） |
| [knowledge/37-sycophancy-measurement-and-warmth.md](knowledge/37-sycophancy-measurement-and-warmth.md) | 迎合の測定と対策、温かみと真理性のトレードオフ |
| [knowledge/38-cognitive-apprenticeship-and-fading.md](knowledge/38-cognitive-apprenticeship-and-fading.md) | 認知徒弟制と支援の外し方 |
| [knowledge/39-idea-homogenization-and-diversity.md](knowledge/39-idea-homogenization-and-diversity.md) | アイデアの均質化と多様性の守り方 |
| [knowledge/40-cognitive-offloading-and-deskilling.md](knowledge/40-cognitive-offloading-and-deskilling.md) | 認知オフロードとスキル低下：答え型AIの害とヒント型の設計 |
| [knowledge/41-seci-critique-and-what-can-be-captured.md](knowledge/41-seci-critique-and-what-can-be-captured.md) | SECIモデル批判と集められる知の切り分け |
| [knowledge/42-key-person-risk-and-redundancy.md](knowledge/42-key-person-risk-and-redundancy.md) | 属人化・キーパーソンリスクと判断の冗長性 |
| [knowledge/43-communities-of-practice-and-newcomers.md](knowledge/43-communities-of-practice-and-newcomers.md) | 実践共同体と新人育成 |
| [knowledge/44-japanese-enterprise-cases.md](knowledge/44-japanese-enterprise-cases.md) | 日本企業の暗黙知×AI事例 |

## 正直な注意点

- 価格・含みクレジットなどの数値は変わりやすいです。使う直前に公式情報で確かめてください。
- 研究の数字は、条件がそろったときの結果です。そのまま自分の仕事に当てはめないでください。
- 答えだけをくれるAIは、学びを弱くすることが研究で示されています。ヒント型で使う設計が大事です。
- AIは都合のいい返事に寄りやすい（迎合）ので、出典を出させ、測り続けることが必要です。
- 暗黙知は完全には言葉にできません。集めたものは「痕跡と手がかり」として扱います。
- 事例の数字には自己申告のものが混ざっています。効果の根拠は論文側に置いています。

## 更新の記録

- 2026-12-17: 理論編・実践編・解説編・深掘り編（knowledge 00〜29）と調査レポート、土台テンプレートを作成
- 2026-12-17〜18: 暗黙知集約編（knowledge 30〜44）と VISION.md を追加
- 2026-12-18: 紹介スライド（slides/00〜06）とこのREADMEを作成
