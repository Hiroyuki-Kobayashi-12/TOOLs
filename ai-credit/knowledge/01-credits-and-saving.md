> このファイルは単体で読める知識メモです。出典と日付は本文中にあります。価格など変動する数値は使う直前に公式で再確認してください。

## 1. GitHub Copilot クレジット／プレミアムリクエストの仕組みと節約

### 1.1 カウント方法・確認方法 (a)

- **現行制度（2026-06-01〜）**: Copilot Chat、Copilot CLI、cloud agent（旧 coding agent）、Spaces、Spark、サードパーティ製コーディングエージェント等のモデル利用は、入力・出力・キャッシュトークン量にモデル別単価を掛け、**1 AI credit = $0.01 USD** で換算される。コード補完と next edit suggestions はクレジット課金されず、有料プランでは無制限のままである。出典: GitHub Docs「Models and pricing for GitHub Copilot」（2026-12-17取得） https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing?format=full
- **旧制度**: 2026-05-31までは「1プロンプト＝1プレミアムリクエスト×モデル倍率」（Pro 300/月、Pro+ 1,500/月、追加 $0.04/リクエスト）。現在も既存年額 Pro/Pro+ のみ倍率表が残る（例: Claude Haiku 4.5 が0.33倍、Claude Sonnet 4.6 が9倍、Claude Opus 4.8 が27倍という2026年12月時点の二次集計）。**旧ブログの「倍率で節約」ノウハウは、年額旧プラン以外ではそのまま使えない**点に注意。移行の経緯は GitHub Blog 2026-04-27発表・2026-06-01施行として複数の二次ソースが一致して報じている（例 https://www.clearly.sh/blog/github-copilot-premium-requests-ai-credits-explained-2026 、2026-12-09確認と明記）。
- **含みクレジット（2026年12月時点）**: Pro $10→1,500（base 1,000+flex 500）、Pro+ $39→7,000（3,900+3,100）、Max $100→20,000（10,000+10,000）、Business $19/席→1,900/人を組織プール、Enterprise $39/席→3,900/人をプール。base は価格と同額で不変、flex は変動し得る。リセットは毎月1日00:00 UTC、繰り越しなし。（二次集計 https://kitdev.ai/guides/github-copilot-pricing-2026/ 2026-12-13に公式ページで確認と明記；価格表自体は上記公式Docsで検証）
- **消費の確認方法**:
  - Business/Enterprise 利用者: GitHub.com 右上プロフィール → **Copilot settings → Usage → Usage this cycle**（ユーザー別予算があれば「450 / 1,000 AI credits used」のように表示）。
  - 個人プラン: https://github.com/settings/billing → **AI usage**（含みクレジット使用量、追加使用量、モデル別内訳とコスト）。
  - IDE内: VS Code はステータスバーの Copilot アイコン、JetBrains は「View quota usage」等。
  - 出典: GitHub Docs「Monitoring your GitHub AI Credits usage」（2026-12-17取得） https://docs.github.com/en/copilot/how-tos/manage-and-track-spending/monitor-ai-usage
- **重要な制約 (a)**: 公式Docsは「AI usage ページはモデル別クレジットとコストを示すが、**通常は特定のプロンプト・セッション・機能単位まで遡って追跡できない**」と明記している。つまり**コミット単位のクレジット記録は公式機能では自動化できず、自前の台帳（5.3節）が必要**である。補完手段として、Copilot CLI の `/usage` やセッション上限（後述）、VS Code のターン別コスト表示（二次情報）があるが、最終的には「セッション開始前後の残量差分」を手動／半自動で記録する運用になる。
- **予算ガードレール (a)**: AI credits budget を $0 に設定し「Stop usage when budget limit is reached」を有効化すると追加課金を止められる（公式価格表ページ）。Copilot CLI / SDK ではセッション上限 `/limits set max-ai-credits NUMBER`（最低30クレジット、soft limit）で1タスクの暴走を止められる。出典: https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit （2026-12-17検索取得）

### 1.2 モデル単価・コスト差 (a)

公式価格表（per 1M tokens、2026-12-17取得）から代表例。クレジット換算は $ 価格×100（例: $2.00/1M入力 = 200 credits/1M入力）。

| モデル（カテゴリ） | 入力 $/1M | キャッシュ入力 $/1M | 出力 $/1M | 入力 credits/1M | 出力 credits/1M |
|---|---:|---:|---:|---:|---:|
| MAI Code 2 Flash（Lightweight, promo） | 0.05 | 0.005 | 0.25 | 5 | 25 |
| GPT-6 Luna（Lightweight） | 0.10 | 0.01 | 0.50 | 10 | 50 |
| Claude Haiku 5.5（Lightweight, ≤100K） | 0.10 | 0.01 | 0.50 | 10 | 50 |
| GPT-5.4 nano（Lightweight） | 0.20 | 0.02 | 1.25 | 20 | 125 |
| MAI Code 2（Powerful, promo） | 0.50 | 0.025 | 2.50 | 50 | 250 |
| GPT-6.1 Terra（Versatile） | 1.00 | 0.05 | 5.00 | 100 | 500 |
| Claude Sonnet 5.5（Versatile） | 2.00 | 0.10 | 10.00 | 200 | 1,000 |
| GPT-5.3-Codex（Powerful） | 1.75 | 0.175 | 14.00 | 175 | 1,400 |
| Claude Opus 5.5（Powerful） | 4.00 | 0.20 | 20.00 | 400 | 2,000 |
| GPT-6 Astra（Powerful, ≤272K） | 10.00 | 1.00 | 50.00 | 1,000 | 5,000 |

- **価格差は最大で入力200倍・出力200倍**（Flash系 vs 最上位）。モデル選択が最大の節約レバーであることは公式ガイドも「Model choice is one of the fastest ways to improve cost efficiency」と明言している（後述）。
- **出力は入力の約5倍単価**（多くのモデルで共通）。長大な説明・全ファイル再出力は割高。差分だけ出させる、要約形式を指定する、が効く。
- **キャッシュ入力は通常入力の約10%**（公式ガイド: "cached tokens are typically billed at 10% of the normal input price"）。ただし Anthropic 系・新しい OpenAI 系には cache write 費用（入力の1.25倍程度）が別途かかる。
- **長文脈ティア**: 一部モデルは入力が閾値（100K〜272K）を超えると単価が2倍になる。1M文脈ウィンドウの常用は割高。
- **コードレビューは別建て**: モデル非公開で、effort 別に Lite 平均$0.25／Balanced 平均$1.50／Max 平均$10 程度（=25／150／1,000クレジット）＋GitHub Actions 分。PRが大きいほど増える（公式価格表）。

**(c) 試算例**（非キャッシュ入力200K＋出力20Kの1セッション）: Flash系 ≈1.5クレジット、Sonnet 5.5 ≈60、Opus 5.5 ≈120、GPT-6 Astra ≈300。逆に10,000クレジットでは、Sonnet級セッション約160回、Opus級約80回、最上位級約30回が目安（キャッシュが効けば入力分は約1/10になり、回数は大きく増える）。**「10,000クレジット使い切る」には、安いモデル中心だと相当な作業量が必要**であり、使い切ること自体を目標にすると浪費に傾く。目標は「$100で買えた成果」で測るべきである。

### 1.3 何が最も消費するか (a)+(c)

公式最適化ガイド「Optimizing your AI usage to maximize efficiency and reduce cost」（2026-12-17取得） https://docs.github.com/en/copilot/tutorials/optimize-ai-usage が挙げる消費要因を、ML評価ワークフローに引き寄せて整理する。

1. **文脈の蓄積（最大要因）**: 長いスレッドは全履歴を毎リクエスト再送する。開いているタブ、添付ファイル、ツール出力（ログ、ファイル内容、コマンド結果）が全て入力トークンになる。agent mode は自律的にファイルを読み・コマンドを実行し、その出力が文脈に積み上がるため、**ターン数が増えるほど1ターン単価が上がる**（概ね二次関数的に効く）。
2. **モデル単価と推論レベル**: 高推論レベルはトークン消費増。公式推奨は「regular を既定にし、難しいタスクだけ上げる」。過剰な推論モデルは実行中心タスクでは品質を下げることすらある、と公式が警告している。
3. **キャッシュ破壊**: セッション途中のモデル切替、推論レベル／文脈サイズ／有効ツール・MCPの変更、長時間の放置（キャッシュ失効。モデルにより数分〜）で全履歴が新規入力として再課金される。
4. **ツール定義の常時搭載**: 大きなMCPツールセットは毎リクエスト文脈を食う。タスクに関係する toolset だけ有効化する。
5. **曖昧なプロンプトによる探索・手戻り**: 指示が曖昧だとエージェントは意図を推測し、余分に探索し、範囲が漂流し、再実行が増える。公式は「明確なタスク定義／関連文脈を最初に渡す／終了条件の明示」の3点を挙げる。
6. **(c) ML固有の浪費**: 巨大な学習ログ・予測CSV・画像をそのまま文脈に入れること。要約統計（スライス別集計表、誤差上位N件）にしてから渡すだけで桁違いに安くなる。数値計算はLLMにやらせず、**スクリプトを書かせて実行結果の要約だけ読ませる**のが原則。

### 1.4 公式の節約ガイダンス、AGENTS.md／カスタム指示／プロンプトファイル、文脈管理 (a)+(b)

公式最適化ガイドの要旨（上記URL）:

- **モデルをタスクに合わせる**: 推論モデル＝アーキテクチャ判断・複雑なデバッグ・設計／中位＝計画が明確な実行／軽量＝リファクタ・整形・ドキュメント等の定型作業。「必要なだけの能力を、必要最小限に」。
- **Copilot Fusion／auto model selection を既定に**: タスクごとに効率的な実行パターンを選ぶ。2026-12-31まで有料プランで Fusion のモデル費用30%割引（公式ガイド注記。期限付きなので要確認）。サブエージェントは安いモデルで回す（メインのキャッシュを壊さない）。
- **Research → Plan → Implement を分離**: 強い推論モデルで計画（CLI `/plan`、VS Code の Plan）し、新セッションで安いモデルに実装させる。フェーズ間で文脈を持ち越さない。
- **文脈を痩せさせる**: 問題が変わったら新会話（CLI `/new`・`/clear`、Chat は新セッション）。長くなったら `/compact`（焦点指定可）。`/context` で使用量確認。
- **キャッシュを守る**: モデル・推論レベル・文脈サイズ・ツール構成をセッション開始時に決めて変えない。
- **セッション上限と予算**: 1タスク上限で暴走防止。`/chronicle cost-tips`（CLI）で自分の消費パターン分析。
- **決定論的ガードレール**: ユニットテスト・リンタ・セキュリティスキャンで pass/fail を即時フィードバックし、誤りの連鎖（最大のトークン浪費要因）を断つ。
- **カスタム指示は短く具体的に**: 必須フレームワーク、繰り返す落とし穴、出力形式、ビルド／テスト／lint コマンド。長い汎用ドキュメント、実態と合わないAI生成文、一回限りの好みは避ける。指示は毎回文脈に入るので、短さ自体が節約になる。

指示ファイルの体系 (a):

| 種類 | パス | 適用 |
|---|---|---|
| リポジトリ全体指示 | `.github/copilot-instructions.md` | 全リクエストに自動適用 |
| パス別指示 | `.github/instructions/**/*.instructions.md`（frontmatter `applyTo`） | 対象ファイル種別に自動適用 |
| エージェント指示 | `**/AGENTS.md`（他に `/CLAUDE.md`, `/GEMINI.md`） | cloud agent 等が読む。近い階層が優先 |
| プロンプトファイル | `.github/prompts/*.prompt.md` | 手動起動の再利用テンプレート（入力変数可）。VS Code/Visual Studio/JetBrains/Xcode 対応（2026年時点、public preview含む） |
| カスタムエージェント | `.github/agents/*.md` | 役割特化ペルソナ（frontmatter＋指示） |

出典: GitHub Docs「Adding repository custom instructions…in your IDE」 https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide 、「Prompt files for GitHub Copilot」 https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-files 、「Best practices for using GitHub Copilot to work on tasks」 https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results （いずれも2026-12-17検索取得）。cloud agent 向け公式ベストプラクティスは「明確で範囲の絞れたタスク、完全な受け入れ基準、変更すべきファイルの指示」を理想とし、複雑・広範囲／機密・重大／曖昧なタスクは人間がやるべきだと明記している。

GitHub Blog「How to write a great agents.md: Lessons from over 2,500 repositories」（2025年頃、2026-12-17取得） https://blog.github.com/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/ : 成功する AGENTS.md は「特化した役割、実行コマンドを早い位置に（フラグ付き）、説明よりコード例、明確な境界（Never touch…）、バージョン付き技術スタック、6領域（コマンド／テスト／構造／スタイル／gitワークフロー／境界）を網羅」。

**(b) AGENTS.md の実証研究（相反する2結果、両方重要）**:
- Lulla et al. (2026, ICSE JAWs, arXiv:2601.20404) https://arxiv.org/abs/2601.20404 : 10リポジトリ・124 PRで AGENTS.md 有無を比較し、中央値ランタイム **−28.64%**、出力トークン **−16.58%**、タスク完了挙動は同等。
- Gloaguen et al. (2026, ETH Zurich, arXiv:2602.11988、二次要約経由）: 人間が書いた文脈ファイルは成功率 **約+4pt** だが推論コスト **約+19〜20%**、**LLM生成の文脈ファイルは成功率 −0.5〜−3pt でコスト +20〜23%**。
- 解釈 (c): AGENTS.md は「探索を省く索引」として書けば効くが、「リポジトリの要約文」をAIに生成させて貼ると、毎回読むコストだけ増えて逆効果。**人間が短く、コマンドと境界と落とし穴だけを書く**のが両研究と整合する。

---
