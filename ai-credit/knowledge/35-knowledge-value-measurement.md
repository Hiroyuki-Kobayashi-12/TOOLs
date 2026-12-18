> このファイルは単体で読める知識メモです（2026-12-17調査）。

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
