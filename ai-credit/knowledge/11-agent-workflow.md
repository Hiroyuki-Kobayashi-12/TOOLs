> このファイルは単体で読める実践知識メモです（Qiita・Zenn等の実務者ソース中心、2026-12-17調査）。逸話・未検証の主張は本文中で区別しています。

### 1. Copilot agent mode / coding agent / Copilot CLI の実践ワークフロー

#### 1.1 まず計画を立てさせる（仕様書→TODO→人間修正→実装）【実務者報告】

半年間実務で使ったQiita報告（2026-03-06公開）では、最も効果があったのはいきなり実装させず計画を作らせる流れだった。

- Step1 仕様書・設計書を渡す → Step2 TODOリスト・実装計画を生成させる → Step3 経験・PJ方針・既存コードと照らして人間が修正 → Step4 修正済み計画を元に実装・テスト生成
- 効果: 出力の方向性を人間がコントロールでき、実装フェーズの手戻りが激減
- 注意: 仕様書の丸投げは期待外れになりやすい。1ファイルが肥大化すると精度が低下する
- チーム底上げ: `.github/copilot-instructions.md` にJava/Spring Boot規約を置く。PDCA（Plan=instructions+入力作り込み、Do=投げる、Check=人間が精査、Act=指示改善・良いプロンプト共有）で育てる

出典: https://qiita.com/n-nagashima/items/5f4a4d29958516c7535f （index、2026-03-06公開）

英語圏でも同型が定番である。Harper Reed方式をSimon Willisonが広めた3段階は、(1)Brainstorm: 対話LLMに「ask me one question at a time」で掘り下げ `spec.md` を作る、(2)Plan: 推論モデルで小ステップに割り `prompt_plan.md`/`todo.md` を作る、(3)Execute: 生成プロンプトを順にコーディングエージェントへ渡す。グリーンフィールド個人開発向きで、チーム開発にはそのまま向かないと本人も認めている、という整理がある。

出典: https://nyosegawa.com/en/posts/coding-agent-workflow-2026/ （index、2026-03時点の整理）

Willisonの実践原則として繰り返し引用されるのは、Red/Green TDD、First Run the Tests（まずテストを走らせる）、「自分の仕様から始めたコードはレビューが楽」、検証は交渉不可（「Your job is to deliver code you have proven to work」）である。並列エージェントは調査・PoC・ドキュメント化・非推奨警告修正など、競合しにくいタスク向きとされる。

出典: https://github.com/ctoth/claude.md.d/blob/HEAD/reports/real-practitioner-workflows.md （index、実務者ワークフロー集約。二次集約なので原典確認推奨）

#### 1.2 Issue→PR委任（coding agent）: Issue本文が仕様書でなければ失敗する【実務者報告】

Zennの「Work IQ × Copilot CLI × SkillsでMTGからPRを作る」事例は、会議→課題抽出→人間と対話して実装詳細を詰める→仕様書レベルのIssue作成→Copilotにアサイン、という設計で、要所3か所（課題選択・実装方針決定・Issue下書き承認）は人間が判断する。

重要な運用知見:

- **Copilotはアサイン時点のIssue内容のみを参照する（後からコメントを追加しても反映されない）**。だからIssue本文に「概要・背景・現状・期待する挙動・実装方針・受入条件」を全部詰め込む
- Coding Agentは1 Issueに1 PRを作る。大きい課題はサブIssueに分割してPR肥大化を制御する
- アサイン後はクローン→コードベース分析→実装→テスト→ドラフトPRまで自律実行

出典: https://zenn.dev/takehan_kosuke/articles/c18b91b378b48d （index）

Microsoft .NET MAUIチームの実践（公式ブログ）も同型で、(1)`.github/copilot-instructions.md` にプロジェクト文脈・リポジトリ構成・コーディング標準を置く（生成自体をIssueでCopilotにやらせる例も提示）、(2)ファイアウォール許可ドメインを `COPILOT_AGENT_FIREWALL_ALLOW_LIST` で明示（例: learn.microsoft.com, nuget.org）、(3)`.github/workflows/copilot-setup-steps.yml` でエージェント実行環境を事前構成する、という3点セットである。

出典: https://devblogs.microsoft.com/dotnet/maui-team-copilot-tips/ （index、2025年Build頃）

Issueの書き方の実務チェック（英語圏ガイド）: 変更ファイルを特定する、受入条件をチェックリスト化する、既存パターンを参照させる、スコープは1〜3ファイル、エラーメッセージ/スタックトレースを貼る、テスト方法を指定する。「直して」だけのIssueは失敗する。

出典: https://lillytechsystems.com/ai-school/coding-agent/best-practices.html （index。教育サイトのため公式裏付けと併用）

#### 1.3 サブエージェント/オーケストレーター: レビューだけでも分離せよ【実務者報告・本文確認】

VS Code 1.107以降、`agent/runSubagent` でカスタムエージェント（`.agent.md`）を直接呼べることを使ったオーケストレーター実践（Zenn、openjny）が具体的である。

構成:

```
.github/agents/
  orchestrator.agent.md  # 進行管理のみ。実装・技術判断はしない
  issue.agent.md         # 要望解釈・Issue作成/管理
  plan.agent.md          # リポジトリ分析・実装計画（コード生成しない）
  impl.agent.md          # TDD実装（計画策定・レビューしない）
  review.agent.md        # レビュー・品質判定（実装・修正しない）
  pr.agent.md            # PR作成（マージ判定しない）
```

設計のコツ（本文から）:

- 各エージェントに「責任」と「対象外」を明記する。オーケストレーターには `edit` どころか `read` 権限も与えず指揮に専念させる
- 「あなたがユーザー意図を理解する必要はありません」と責任境界を明記しないと、オーケストレーターが曖昧な要望を勝手に補完する
- ツールはフロントマターで最小限に列挙する。不要なツールはコンテキストを消費し判断を曇らせる（tool overload / Context Rot）
- GitHub操作はGitHub MCPより `gh` コマンド派。理由: MCPはツール説明文が毎回コンテキストを圧迫し、パイプライン処理（grep/jqで絞る）ができない。`gh` ならhelpから自力で使える
- コーディング規約やディレクトリ構成はエージェント定義に書かず `docs/`・`CONTRIBUTING.md` に外部化し、AGENTS.md/copilot-instructionsから参照を強制する（lazy loadでコンテキスト節約＋保守性）
- 普段ここまで分割する必要はないが、**少なくともレビューだけはサブエージェント化**を強く推奨。まっさらなコンテキストで中立に見ることが効く
- 限界: ハッピーパス前提。Implがビルドエラーを解消できない、Reviewが承認しない場合の「人間に判断を仰ぐエスケープハッチ」をプロンプトに組み込む必要がある

出典: https://zenn.dev/openjny/articles/e11450f61d067f （本文確認、2026-12-17閲覧。記事内日付は2025-12-15時点の実験的機能に言及）

#### 1.4 Copilot CLI: 3モードと拡張の使い分け【実務者報告】

Copilot CLI（2026-02-25 GAと報告）の入門・実践記事2本から共通する型:

- モード: Interactive（探索・デバッグ）、Plan（`/plan` または Shift+Tab。要件確認と段取り整理→承認後に実行）、Programmatic（`copilot -p "..."` 単発実行、CI/CD組込み向け）
- 文脈の渡し方: `@file`、`@file1 @file2`、`@src/`（ディレクトリ）、画像も可
- 拡張: サブエージェント（Explore=検索特化、Task=実行特化へ委譲）、カスタムエージェント（`.agent.md`、`/agent` や `copilot --agent <name>`）、Custom Instructions（`.github/copilot-instructions.md`）、Skills（手順パッケージ、合致時に自動検出・ロード）、MCP（外部データ接続）
- 整理: 「Agentsは専門性を変える、Skillsは作業手順を定義する、MCPは参照できるデータを拡張する」
- 導入3ステップ: まず起動とファイル参照 → 次に計画とレビュー（`/plan`, `/review`, `/diff`）→ 慣れたら自律実行と拡張（`--autopilot`, `/agent`, `/skills`, `/mcp`）
- 権限: ツール許可は `--allow-tool` / `--deny-tool` で細かく制御でき、denyが優先。非対話モードは後から許可を出せないため事前指定が必要。ホームディレクトリ等、機密ファイルを含む場所での起動は非推奨という公式注意も引用されている
- CLIが参照する指示ファイル: `.github/instructions/**/*.instructions.md`、`.github/copilot-instructions.md`、`**/AGENTS.md`、`CLAUDE.md`、`GEMINI.md`、`$HOME/.copilot/copilot-instructions.md`

出典: https://zenn.dev/poipoionigiri/articles/a1c5bd10206c93 （index）／ https://zenn.dev/10q89s/articles/4a42fb779fde89 （index、2025-09-25 preview時点）

#### 1.5 カスタマイズ機能の全体像（どれをいつ使うか）【実務者報告】

| 機能 | 設定ファイル | 用途 |
|---|---|---|
| Custom Instructions | `.github/copilot-instructions.md` | 全体共通の指示 |
| Instructions | `.github/instructions/*.instructions.md` | 言語・用途別（path指定） |
| Prompt Files | `.github/prompts/*.prompt.md` | 再利用プロンプト。`/コマンド名` で呼ぶ |
| Custom Agent | `.github/agents/*.agent.md` | 専門ロール（セキュリティレビュー専門等） |
| Skills | `.github/skills/*/SKILL.md` | 専門知識・手順書パッケージ |
| MCP Servers | `.vscode/mcp.json`（CLIは `~/.copilot/mcp-config.json`） | 外部ツール・API連携 |
| Hooks | `.github/hooks/*.json` | ライフサイクルへの介入（強制） |

導入順序の推奨は Custom Instructions から始め、Prompt Files → Skills → Custom Agent の順に足すこと。一度に全部入れるとコンテキストと保守が破綻する。

出典: https://zenn.dev/iwatos/articles/55aed4f8c6d39d （index）

#### 1.6 小さいMLプロジェクトをAgent Modeで立ち上げる型【実務者報告】

QiitaのMLプロジェクト試行（2025-04-30）では、空リポジトリから一括指示でPR #1まで作る型が示されている。要点は「テストの生成と実行を必ず含める」こと。

一括指示の骨子: README/.gitignore/pyproject.toml生成、前処理・学習・推論を `src/`、pytestを `tests/` に生成してパスさせる、`docs/architecture.md` を書く、devブランチにコミットしてmainへPR。反復改善でも「ブランチ→実装+テスト→テスト実行→docs反映→コミット→PR」を1セットにする。GitHub MCPサーバー追加時はスコープ最小限（public_repo、必要ならworkflow）という注意もある。

出典: https://qiita.com/nokoxxx1212/items/ab52f7b9d4f03a637e1a （index、2025-04-30）

#### 1.7 Ralphループ（外側ループ）: セッションを捨てる設計【実務者報告】

Geoffrey Huntley（2025-07-14公開）のRalphは、同じプロンプトファイルをエージェントに繰り返し食わせるシェルループである。每回フレッシュなコンテキストで開始し、状態はディスク（コード、git履歴、`specs/`、`fix_plan.md`、`AGENT.md`）だけに残る。

- 鉄則は「one item per loop」。コンテキストを使うほど結果が悪くなるという観察が根拠
- 主コンテキストはスケジューラーに徹し、広い検索やファイル書きはサブエージェントへ。ビルド/テストを走らせるサブエージェントは1つだけ
- backpressure（背圧）: コンパイラ・型チェック・テスト・静的解析など、悪い出力を次工程へ進ませない仕組み。速度が必須
- 実運用では上限（回数・時間・トークン・支出）、停滞検知、同一失敗の繰り返し停止、stopファイル等のガバナーを付ける。無制限ループはコスト暴走と同義

Copilotにそのまま移植するなら、Copilot CLIのProgrammaticモード（`copilot -p`）+回数上限+予算上限+テストゲート、という形になる。ただしクレジット制では毎回spec再読込がそのまま課金になるため、specは短く保つことが前提になる。

出典: https://wiki.bitsy.services/wiki/ai/loop-engineering/ralph-loop/ （index）／ https://stevekinney.com/courses/agentic-engineering-playbook/the-ralph-loop （index）

#### 1.8 注意: 「完全実践ガイド」系記事の信頼度

検索で当たるQiitaのAgent Mode完全ガイド（2026年、Nested Subagents / Agent Skills / Agent Plugins / Configurable Thinking Effort等を断定的に解説）は、機能名・設定ファイル形式（例: `.vscode/agent-skills/*.json`）の公式裏付けを確認できなかった。実践の雰囲気把握には使えても、設定をそのままコピーする前にVS Code/GitHub公式ドキュメントで実在を確認すべきである【逸話・未検証】。

出典: https://qiita.com/relu_whale/items/56080ee9f1feed583466 （index）

---
