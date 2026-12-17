> このファイルは単体で読める実践知識メモです（Qiita・Zenn等の実務者ソース中心、2026-12-17調査）。逸話・未検証の主張は本文中で区別しています。

### 6. AI ROI の測定・報告実践（日本企業事例含む）

#### 6.1 公式メトリクスで測れること・測れないこと【検証済み実践】

GitHub Copilot usage metrics（2026-02-27 GA）は、usageダッシュボード（採用・エンゲージメント）、code generationダッシュボード（ユーザー/エージェント別生成コード）、impactダッシュボード（採用深度とPRスループット/マージ時間の関連）、repository insights（PR活動とコードレビュー結果）を提供する。カスタム報告にはusage metrics APIとNDJSONエクスポートがあり、enterprise/orgスコープ、リポジトリ・ユーザーレベル詳細が取れる。データは当日分が2営業日（UTC）以内に利用可能になる。

限界も公式に明記されている: usage metricsはIDE/CLI等のテレメトリを組み合わせたもので、全Copilot活動の完全な記録ではない。活動量であってライセンス割当ではない（シート情報は別API）。

出典: https://docs.github.com/en/copilot/concepts/billing-and-usage/copilot-usage-metrics/copilot-metrics?utm_source=openai （index、公式）／ https://blog.github.com/changelog/2026-02-27-copilot-metrics-is-now-generally-available/ （index、公式、2026-02-27）

API運用の実務注意: 旧Copilot metrics APIは2026-04-02に終了し、新APIはデータそのものではなく一時ダウンロードリンク（NDJSON）を返す。利用にはCopilot usage metricsポリシーの有効化とorg owner権限のトークンが必要。レポートはorg/enterprise×1日/28日×ユーザー/合計/チーム/リポジトリの12種。古いガイドをそのまま使うと壊れる。

出典: https://www.worklytics.co/blog/export-analyze-github-copilot-usage-data （index、2026-10-10確認。ベンダー記事）

測るべきフィールドの例: `user_initiated_interaction_count`（明示的プロンプト数）、`code_generation_activity_count`、`loc_added_sum`、`ai_credits_used`（ユーザー別ドル換算の元）、PRの `total_merged` と `median_minutes_to_merge`。ただし包含クレジット枠内では「消費クレジット」と「請求ドル」は別物である点に注意。

出典: https://www.minware.com/blog/github-copilot-usage-tracking-metrics-guide （index、ベンダー記事）

#### 6.2 Git履歴で「マージされた仕事」を測る【実務者報告】

ベンダー横断の成果測定はGit履歴でしかできない、という実務ガイドの主張は説得力がある。要点:

- AIコード検出器（完成コードから推測）は精度不足。書いた時点で記録するのが確実
- 信号: Co-authored-byトレーラー、bot author、ブランチプレフィックス、PRのAI開示、CIでの自動ラベル付け
- Copilot coding agentのコミットは常にCopilot author（割当者がco-author）+ `Agent-Logs-Url` トレーラー。VS Code内Copilotは `git.addAICoAuthor` 設定でトレーラーを付けられる（デフォルトは2026年に2回変わったため明示設定推奨）
- 数え方は下限（floor）になる。信号は消せるため正確な総量ではない
- 追う指標: AI比率（マージされた仕事に占める割合）、マージ率、マージまでの時間、レビュー負荷。チームレベルで見て、個人ランキングにしない
- ベンダーダッシュボードは利用量を測り、成果を測らない。ROIの分母はドル、分子は完了した仕事（ストーリーポイント等）であるべき

出典: https://gitmore.io/blog/track-ai-generated-code （index、2026-12時点）／ https://gitmore.io/blog/how-to-measure-ai-coding-agents （index）

コミットトレーラーの拡張形として、`AI-Agent:` / `AI-Model-Version:` / `AI-Inference-Date:` 等の構造化トレーラーをcopilot-instructionsで要求する案もあるが、モデルが自己申告する値の信頼性は別問題であり、bot authorのような機械的信号を主、自己申告を従とすべきである。

出典: https://crashoverride.com/resources/knowledge-base/ai-code-governance/tag-track-agent-code-in-git （index、ベンダー記事）

#### 6.3 ROI計算の落とし穴

サードパーティダッシュボードのROI計算例では、「1人1日0.5時間節約」「開発者時給$40」というデフォルト仮定でROIを出している。仮定を変えれば結論が変わる典型であり、報告時は仮定（節約時間/人日、時給、シート価格）を必ず併記し、自組織の実測（完了課題数、マージ時間、レビュー時間）で置き換える必要がある【マーケティング注意】。

出典: https://docs.heygarth.ai/g360/copilot-metrics （index、ベンダードキュメント）

#### 6.4 日本企業の公表事例（定義がバラバラであることを含めて読む）

Ninth Codeのまとめ（2026-09-02）経由で、各社公式発表ベース:

- **日立製作所**: 2023-10から約200名で3〜4か月評価、SPACEフレームワーク調査で6指標中5項目が70%以上高評価、「タスクを迅速に完了できる」83%。コーディングと単体テストで平均10〜20%、ケースにより30%の生産性向上。利用者は約2,000名、今後5,000名へ拡大計画。自社フレームワークJustwareとの併用で、検証用アプリのコード生成率がルールベースのみ78%→Copilot併用99%。モデレーター配置のコミュニティで1,000件超ユースケースを約200ナレッジへ体系化
- **東芝テック**: 2023-11導入、約300名で半年PoC。SPACEのwell-beingとコード採用率を継続計測。採用率は2024-02の26.5%→2024-07の35.8%に上昇し、利用期間が長いほどwell-beingと採用率がともに上がる相関が見えた。選定理由にCopilot Copyright Commitment（知財侵害リスクをMicrosoftが負う）を含む
- **楽天グループ**（Claude Code）: 新機能リリース期間を24営業日→5営業日、79%短縮と公式発表。「AIがどれだけ速くコードを書けるかではなく、顧客にどれだけ早く価値を届けられるかで測る」という指標観は§6.2と一致する
- **マネーフォワード**（Cursor）: エンジニアだけでなくPdM/デザイナー/QA含む全職種に開放し開発プロセス全体を効率化

読み方: 日立の「10〜20%」は自己申告+特定工程、東芝テックの採用率は利用習熟の指標、楽天の79%はリードタイムであり、横比較はできない。共通して言えるのは、(1)PoCで測ってから拡大する、(2)採用率/well-beingは時間とともに上がるため短期評価で切らない、(3)ナレッジ共有の仕組み（モデレーター、ユースケース体系化）が定着を左右する、という運用知である【マーケティング含むが運用知は有用】。

出典: https://ninthcode.net/260902-code-generation-ai-case-studies/ （index、2026-09-02）

---
