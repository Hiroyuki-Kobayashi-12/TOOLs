# 知識ベース INDEX

GitHub Copilot のクレジットを節約しながら、深層学習モデルの評価・精度向上に活用するための汎用知識ベース。

> 業務の具体情報は含めていない。実務の文脈でのすり合わせは、Microsoft 365 Copilot 側で行う。向こうにも蓄積された知識があるため、この知識ベースと突き合わせ、食い違いがあれば指摘して確認すること。

## 推奨の読み順

1. `00-summary.md` — 全体の要約。まずここだけ読めば方向性が分かる
2. `01-credits-and-saving.md` — クレジットの仕組みと節約方法
3. `05-playbook.md` — 実践手順・AGENTS.md・記録方法
4. `04-model-evaluation.md` — モデル評価の進め方
5. `03-ml-agent-workflow.md` — ML作業へのエージェント活用と役割分担
6. `02-evidence-roi.md` — 生産性・費用対効果のエビデンス
7. `06-action-recognition-papers.md` — 関連論文の補足
8. `07-uncertainty-and-sources.md` — 不確実な点と出典の確認

時間がない場合は 1 → 2 → 3 の順で読む。

### 実践編（Qiita・Zenn等の実務者ソース、2026-12-17追加）

9. `10-practical-summary.md` — 実践編の結論
10. `11-agent-workflow.md` — agent mode／coding agentの実践ワークフロー
11. `12-credit-saving-practice.md` — 節約ハックと実コスト報告
12. `13-agents-md-examples.md` — AGENTS.md実例の良し悪し
13. `14-ml-agent-practice.md` — MLでの活用実践（Kaggle含む）
14. `15-ms365-copilot-practice.md` — M365 Copilotを計画役に使う実践
15. `16-roi-measurement.md` — ROI測定・日本企業事例
16. `17-failure-patterns.md` — 失敗事例とガード策
17. `18-templates.md` — 再利用テンプレート8点
18. `19-unverified-and-sources.md` — 未検証主張のフラグと出典

### 解説編（hook・deny・用語、2026-12-17追加）

19. `20-hooks.md` — hookとは何か、Copilotでの使い方
20. `21-deny-permissions.md` — deny・権限システム、真の遮断の仕方
21. `22-skills-mcp-etc.md` — Skills／MCP／prompt files／custom agents／instructionsの違い
22. `23-context-engineering.md` — コンテキストの設計とセッション衛生
23. `24-glossary.md` — 用語集22語（MLの具体例つき）
24. `25-enforcement-example.md` — ML評価リポジトリの強制設計ワークドエグザンプル（コードつき）
25. `26-hooks-unverified-sources.md` — 未確認事項と出典

### 深掘り編（評価統計・アノテーション品質・月末報告、2026-12-17追加）

26. `27-evaluation-statistics.md` — 精度差が誤差かの判定、McNemar・対応ブートストラップ・Wilson区間、必要サンプル数、採用/棄却ルール（検算済み数値例・Pythonスニペットつき）
27. `28-annotation-quality.md` — 一致度κ/αの使い分けと限界、gold set、ラベルノイズ検出、裁定フロー、品質とコストの配分
28. `29-month-end-report.md` — クレジット台帳から無制限化判断材料を作る報告書テンプレート（1枚サマリ＋詳細版）、反論想定Q&A、1月以降の運用分岐

## ファイル一覧

| ファイル | 内容 |
|---|---|
| `00-summary.md` | 調査結果の要約と重要な結論 |
| `01-credits-and-saving.md` | クレジット課金、モデル単価、消費要因、節約方法 |
| `02-evidence-roi.md` | Copilot／AIエージェントの生産性と費用対効果の研究 |
| `03-ml-agent-workflow.md` | ML・深層学習ワークフローへのエージェント適用と限界 |
| `04-model-evaluation.md` | 固定評価セット、スライス評価、誤差分析、統計的な見方 |
| `05-playbook.md` | タスク選定、指示テンプレート、AGENTS.md、台帳、報告の型 |
| `06-action-recognition-papers.md` | 行動認識・効率的CNNに関する補足論文 |
| `07-uncertainty-and-sources.md` | 未確認事項、変動しやすい数値、出典一覧 |
| `27-evaluation-statistics.md` | モデル評価の統計（実務編）：検定・区間・必要n・判定ルール |
| `28-annotation-quality.md` | アノテーション品質の測り方：κ/α・gold set・裁定・能動学習 |
| `29-month-end-report.md` | 12月末報告の型：台帳から判断材料を作るテンプレート |
| `../template.md` | 業務情報を含まない空の土台。すり合わせで埋める用 |
| `../research-2026-12-17.md` | 理論編（公式・論文）の調査レポート全文 |
| `../research-practical-2026-12-17.md` | 実践編（Qiita・Zenn等）の調査レポート全文 |
| `../research-hooks-glossary-2026-12-17.md` | 解説編（hook・deny・用語集）の調査レポート全文 |
| `../ms365-handoff.md` | Microsoft 365 Copilot へ渡すためのすり合わせ用パッケージ |

## 注意

- 価格・含みクレジット・割引などの数値は変動が速い。使う直前に公式情報で再確認する。
- 論文・調査の数値は条件付きの結果であり、そのまま実務へ当てはめない。
- この知識ベースにない業務事情を推測で補わない。不明点は質問として出す。
