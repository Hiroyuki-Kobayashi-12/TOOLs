> このファイルは単体で読める実践知識メモです（Qiita・Zenn等の実務者ソース中心、2026-12-17調査）。逸話・未検証の主張は本文中で区別しています。

## 逸話・未検証主張のフラグ一覧

| 主張 | 出典 | 状態 |
|---|---|---|
| Agent ModeのNested Subagents / Agent Plugins / `.vscode/agent-skills/*.json` 等の設定形式 | Qiita完全ガイド https://qiita.com/relu_whale/items/56080ee9f1feed583466 | 公式裏付け未確認。コピー前に公式確認必須 |
| Amazon Kiro本番削除・13時間障害・630万件注文喪失 | Qiita半年報告 https://qiita.com/n-nagashima/items/5f4a4d29958516c7535f | 一次報道未確認。事実引用不可 |
| 718社・4,910万PRでマージ時間+49%等 | Qiita https://qiita.com/agdexai/items/3f89d87be3c9f80b791b | 原論文未確認。数値は要原典確認 |
| 実タスクのAI Credits実測値 | 各試算記事 | 多くは単価表からの試算。実測報告は乏しい |
| M365 Copilot Basicの1日上限（2026-11〜） | https://ai-portalize.com/news/ai-knowledge-621 | 単一実務サイト報告。テナント差あり得る |
| Notebooks参照上限50/300/100件 | 公式+整理記事 | 出典間で揺れ。実機表示を正とする |
| 日本企業の生産性数値（10〜20%、79%等） | https://ninthcode.net/260902-code-generation-ai-case-studies/ | 各社定義が異なり横比較不可。マーケティング含む |
| ROIデフォルト仮定（0.5時間/日、$40/時） | https://docs.heygarth.ai/g360/copilot-metrics | ベンダー仮定。自組織実測で置換必須 |
| Willison/Reedの原則集約 | https://github.com/ctoth/claude.md.d/blob/HEAD/reports/real-practitioner-workflows.md | 二次集約。原典確認推奨 |

## Could not verify / 未確認事項

- GitHub Copilot実タスクのクレジット実測（日本語実務者の「1タスクで何クレジット減った」報告）は、検索範囲では試算記事が中心で、実測ログの公開は確認できなかった。自分のAI usage画面での実測が代替になる。
- Microsoft 365 Copilot BasicでMarkdown（.md）ファイルが添付/ノートブック参照として正式対応しているかは、対応形式リストに明示がなく未確認。.txt化・貼付け・Pages化の代替を用意すべきである。
- YouTube/Reddit/HNの実質的議論は今回の調査では主要根拠にできなかった（テキスト取得可能な範囲の制約）。Speaker Deckは1件を深く使った。
- 企業テックブログ（製造業MLチーム等）のCopilot実践は、日立・東芝テック等の導入事例経由では確認できたが、ML開発現場レベルの詳細報告は令和トラベル・NTTテクノクロス（Kaggle）等が中心で、製造業MLの深い実例は薄い。
- 各機能の提供条件・上限・割引（Auto 10%、Fusion 30%等）は変更が速く、2026-12-17時点の報告として扱い、利用前に公式確認が必要である。

## Sources

### 本文確認（ページを開いて読んだもの）
- AIエージェントと組んだら、データサイエンスプロジェクトはどう変わる？実験してみた（後半戦） Qiita 2026-07-28 https://qiita.com/mimocihz/items/f44649fb8babce02567c
- 【Kaggle × Claude Code】Agentを開発チームとして回す Qiita 2026-11-26 https://qiita.com/yuitomo/items/8d19970914996b62ea80
- GitHub Copilot サブエージェントによるオーケストレーター パターンの実践 Zenn https://zenn.dev/openjny/articles/e11450f61d067f
- CLAUDE.md と AGENTS.md の最新の書き方 Zenn（2026-12-07読解版） https://zenn.dev/singularity/articles/claude-md-agents-md-research

### index（検索結果経由で読んだもの、主要）
- GitHub Copilotを半年間実務で使ってわかったこと Qiita 2026-03-06 https://qiita.com/n-nagashima/items/5f4a4d29958516c7535f
- GitHub Copilot Agent Mode完全実践ガイド Qiita https://qiita.com/relu_whale/items/56080ee9f1feed583466
- GitHub Copilotを試してみた（MLプロジェクト） Qiita 2025-04-30 https://qiita.com/nokoxxx1212/items/ab52f7b9d4f03a637e1a
- Work IQ × Copilot CLI × SkillsでMTGからPRを作る Zenn https://zenn.dev/takehan_kosuke/articles/c18b91b378b48d
- GitHub Copilot CLIをはじめよう Zenn https://zenn.dev/poipoionigiri/articles/a1c5bd10206c93
- ターミナル派待望の GitHub Copilot CLI 使い方まとめ Zenn https://zenn.dev/10q89s/articles/4a42fb779fde89
- GitHub Copilot カスタマイズ機能の全体像と使い分け Zenn https://zenn.dev/iwatos/articles/55aed4f8c6d39d
- AIクレジット時代のコスト節約術まとめ Qiita https://qiita.com/shahin0809/items/9c7ec8c7661272c63001
- Github Copilot のトークン消費を抑えるコツ Qiita https://qiita.com/dachshund129/items/8d02580a4488f38e5553
- GitHub CopilotのAIクレジットは1回で何クレジット？ masablog https://masablog.net/github-copilot-ai-credits/
- Copilot Premium Requests vs AI Credits clearly.sh https://www.clearly.sh/blog/github-copilot-premium-requests-ai-credits-explained-2026
- GitHub Copilot credits kipt.me https://kipt.me/guides/copilot-ai-credits
- GitHub CopilotでClaudeを使う方法 issoh https://www.issoh.co.jp/tech/details/17837/
- Copilot Cowork実測 aiandwill https://aiandwill.com/microsoft-365-copilot-cowork-guide/
- AGENTS.mdベストプラクティス完全ガイド Qiita 2026-01-20 https://qiita.com/dai_chi/items/61019c602c2c40dade07
- Writing AGENTS.md and Vibe/Agentic Coding from Scratch https://duangblog-air.pages.dev/posts/agents-md-vibe-coding/
- Feast AGENTS.md https://github.jiemi.workers.dev/feast-dev/feast/blob/master/AGENTS.md
- ML-MLOps-Portfolio AGENTS.md https://agentmods.dev/instructions/duqueom/ml-mlops-portfolio/agents-md
- neurarch-mcp AGENTS.md https://agentmods.dev/instructions/neurarch-ai/neurarch-mcp/agents-md
- [Claude Code] Kaggle完全自動化で金メダルは獲れるのか Zenn https://zenn.dev/lluminai_tech/articles/7bd423768740a0
- 実践におけるLLMデータアノテーション 令和トラベル 2025-04-09 https://engineering.reiwatravel.co.jp/blog/Advent-Calendar-20250409
- Data-centric AI: error analysis https://three-doctors.com/?page_id=10039
- PyTorchモデルをONNXに変換 Qiita https://qiita.com/GeneLab_999/items/a092082b68eacdd21a4e
- WindowsローカルAI実践 ONNX Runtime Zenn https://zenn.dev/headwaters/articles/d28770bcd5ba3d
- ONNX変換でラズパイを高速化 Qiita 2026-06-07 https://qiita.com/Toshiaki0315/items/97a141a425ee8d96dca5
- Copilot Chatの利用上限と制限 ai-portalize https://ai-portalize.com/news/ai-knowledge-621
- How Microsoft Copilot Notebooks works（公式） https://support.microsoft.com/en-us/Microsoft-365-Copilot/how-microsoft-365-copilot-notebooks-works
- What Is a Copilot Notebook? https://learn.larely.com/office/microsoft-copilot-notebooks-explained/
- Copilot Notebook reference size limit https://learn.microsoft.com/en-us/answers/questions/5806559/copilot-notebook-reference-size-limit
- 私のMicrosoft 365 Copilot 実践的仕事術 note https://note.com/tkizawa/n/n3581dc70324b
- Copilotに「書いて」で終わらせない note https://note.com/just_mimosa3473/n/n3f8a4917acf2
- GitHub Copilot usage metrics（公式） https://docs.github.com/en/copilot/concepts/billing-and-usage/copilot-usage-metrics/copilot-metrics?utm_source=openai
- Copilot metrics is now generally available（公式）2026-02-27 https://blog.github.com/changelog/2026-02-27-copilot-metrics-is-now-generally-available/
- Export GitHub Copilot Metrics API Data Worklytics https://www.worklytics.co/blog/export-analyze-github-copilot-usage-data
- GitHub Copilot Usage Tracking & Metrics minware https://www.minware.com/blog/github-copilot-usage-tracking-metrics-guide
- How to Track AI-Generated Code in Git https://gitmore.io/blog/track-ai-generated-code
- Measuring AI Coding Agents https://gitmore.io/blog/how-to-measure-ai-coding-agents
- 生成AIによるコード生成｜楽天・日立・東芝テック・マネーフォワード Ninth Code 2026-09-02 https://ninthcode.net/260902-code-generation-ai-case-studies/
- 新年度からコーディングエージェントを使いこなす Speaker Deck 2026-03-23 https://files.speakerdeck.com/presentations/d3dcbda4fb2d438dac7e6f5c5aab34c6/2026-mastering-coding-agents-new-fiscal-year.pdf
- AIエージェントがコードレビューを崩壊させた理由 Qiita 2026-11-19 https://qiita.com/agdexai/items/3f89d87be3c9f80b791b
- LeadDev 2026年調査分析 https://www.nexusai-tech.com/ja/ai-insights/ai-code-review-survey-2026
- Can a note in your repo fool an AI security review? PatchLabs https://patchlabs.dev/learn/prompt-injection-ai-security-review
- How repository prompt injection misdirects coding agents https://oleg.is/blog/repository-prompt-injection-agents
- Agent.md（指示ファイル検査ツール） https://github.com/Aaditya1273/Agent.md
- How to set up GitHub Copilot safely https://vibecodingsecurityrisks.com/assistants/github-copilot/
- How the .NET MAUI Team uses GitHub Copilot https://devblogs.microsoft.com/dotnet/maui-team-copilot-tips/
- A Survey of Development Workflows in the Coding Agent Era https://nyosegawa.com/en/posts/coding-agent-workflow-2026/
- Real Practitioner AI Coding Workflows https://github.com/ctoth/claude.md.d/blob/HEAD/reports/real-practitioner-workflows.md
- The Ralph Loop https://wiki.bitsy.services/wiki/ai/loop-engineering/ralph-loop/
- The Ralph Loop（Steve Kinney） https://stevekinney.com/courses/agentic-engineering-playbook/the-ralph-loop
