> このファイルは単体で読める実践知識メモです（Qiita・Zenn等の実務者ソース中心、2026-12-17調査）。逸話・未検証の主張は本文中で区別しています。

### 3. AGENTS.md / CLAUDE.md / copilot-instructions 実例（良し悪し・ML向け）

#### 3.1 最新の結論: 短く、手書きで、分からないことだけ【検証済み実践】

Zennの論文7本+Anthropic/OpenAI公式文書レビュー（2026-12-07読解版、本文確認）の結論は明快である。

> AIがコードを読んでも分からないことだけを、短く、強調せずに、理由を添えて書く。絶対に守らせたいことは、文章ではなく設定で強制する。

根拠の要点:

- 指示ファイルがあっても成功率はほとんど変わらず、推論コストは平均約2割増（ETH Zurich等のEvaluating AGENTS.md）。自動生成ファイルでは成功率がわずかに下がり、手書きでも+2.4ポイントで統計的に有意でない
- 理由は「無視するから」ではない。書いたことはよく守られ、手数は増えるが正解に結びつかない。指示ファイルで補えるのは知識だけで腕前は補えない
- 書くべき4つ: (1)作業の確かめ方（テスト/型/リントの正確なコマンド、単一テストの流し方）、(2)コードが紛らわしい箇所（真似してほしくない古い書き方、使われていないように見えて使われているディレクトリ）、(3)リポジトリに書かれていない決めごと（エラー処理関数、デプロイ方法、移行で確認が要るもの）、(4)すでに2回直したこと
- 書かなくてよい: プロジェクト構成・ファイル配置の説明（実ファイルの約7割に書かれているが、到達速度に寄与しない）、「テストを書こう」等の一般論
- 長さ: 1ファイル200行未満がAnthropic公式目安。指示500個では最上位モデルでも3割以上守られないという研究もある
- 強調（IMPORTANT/MUST/ALL CAPS）は現行モデルでは不要で、むしろ規則を過剰適用させる。守られないならファイルを短くするか、例外のない規則はhook/deny/管理設定へ移す
- 理由を一言添えると一般化が効く。否定形自体は悪くなく、「代わりにこうして」と書けるものはそう書く
- 矛盾した指示があるとモデルは任意に選ぶ/推論を浪費する。依存規則の18%は書いた日からコードと合っていなかったという調査もあり、定期的な掃除（例: `/doctor prompt-audit`）が必要
- `@path` での別ファイル読込は整理にはなるが量は減らない。逃がし先はpath指定rules（触るときだけ読込）とSkills（普段は名前と説明だけ）

出典: https://zenn.dev/singularity/articles/claude-md-agents-md-research （本文確認）

Qiitaのベストプラクティスガイド（2026-01-20）も概ね一致し、推奨分量60〜300行、最小構成は「プロジェクト一行説明・パッケージマネージャー・ビルド/タイプチェックコマンド」の3点、モノレポはルート+パッケージの二層、Progressive Disclosure（詳細は `docs/*.md` へ参照）、最初から網羅的に書かず段階的に追加、を挙げる。CLAUDE.mdとの互換はシンボリックリンク（`ln -s AGENTS.md CLAUDE.md`）という実務手もある。

出典: https://qiita.com/dai_chi/items/61019c602c2c40dade07 （index、2026-01-20）

英語圏サーベイ（2026-09-29調査）も同結論で、境界を3段階（✅直接やってよい／⚠️先に聞く: スキーマ・新依存・CI／🚫禁止: シークレットのコミット、vendor/本番設定編集）で書く、完了の定義（どのチェックが通れば納品か）を書く、約40行テンプレート、を提示する。OpenAIのメインリポジトリにはAGENTS.mdが88個あるという例も引かれている（ネスト方式）。

出典: https://duangblog-air.pages.dev/posts/agents-md-vibe-coding/ （index）

#### 3.2 良い例・悪い例の対比

良い例（Anthropic公式文書の例として引用されたもの、約10行）:

```markdown
# Commands
- Install: pnpm install
- Run one test file: pnpm vitest run path/to/file.test.ts
- Typecheck: pnpm tsc --noEmit
# Conventions
- Use the error helpers in src/lib/errors.ts, never throw raw strings
- src/legacy/ is still live but don't copy its patterns into new code
# Gotchas
- Integration tests need DATABASE_URL set, see .env.example
```

悪い例（Speaker Deck実務発表、2026-03-23、3-SHAKE社内勉強会）: 「CLAUDE.mdを500行書いたのに全然言うことを聞かない」。プロジェクトの歴史・技術スタック詳細・コーディング規約全文を書けば書くほど注意が希釈される。効く書き方は「NEVER/MUSTは具体的で検証可能に」（「セキュリティに気をつけろ」は効かず「APIキーをハードコードするな」は効く）、否定より肯定（「console.logを使うな」より「loggerを使え」）、path指定なしのrulesは無関係な編集時にも読み込まれ浪費、ルール間の矛盾は任意選択を招く、3回以上無視されるルールはhooksへ昇格、である。

出典: https://files.speakerdeck.com/presentations/d3dcbda4fb2d438dac7e6f5c5aab34c6/2026-mastering-coding-agents-new-fiscal-year.pdf （index、2026-03-23）

#### 3.3 ML/DSリポジトリの実例

- **Feast（feature store、OSS）**: AGENTS.mdにプロジェクト概要、開発コマンド（setup/品質/テスト、Go含む）、主要技術、Agent Skills表（feast-user-guide / feast-dev / feast-architecture の使い分け）、コードスタイル、「ブログ記事は `/infra/website/docs/blog/` に置く。`docs/blog/` ではない」という具体的落とし穴。Skillsへの振り分け表が実務的である。出典: https://github.jiemi.workers.dev/feast-dev/feast/blob/master/AGENTS.md （index。ミラー経由のため原リポジトリ確認推奨）
- **ML-MLOps-Portfolio**: 546行・約8,452トークン/セッションと計測された例。スタック（Python 3.13、uv、scikit-learn/XGBoost/LightGBM、FastAPI、K8s、Terraform）、データ（DVC、Pandera検証）、専門エージェント分担（EDAProfiler=リーク事前監査、DataValidator=Pandera/DVC/リークチェック、MLTrainer=学習/Optuna）まで書かれている。内容は参考になるが、546行は「短く」の原則から外れ、毎セッションの課金も重い。良い素材の悪い置き方、として読むべき例である。出典: https://agentmods.dev/instructions/duqueom/ml-mlops-portfolio/agents-md （index）
- **neurarch-mcp（PyTorchモデル構造MCP）**: 213行。「学習ジョブを投げる前に必ず `size_training_job` を呼ぶこと」という、コードから読み取れない運用規則を冒頭に置く型が良い。出典: https://agentmods.dev/instructions/neurarch-ai/neurarch-mcp/agents-md （index）
- **Kaggle金メダル報告のAGENTS.mdは3行だけ**: (1)Issueごとにworktreeを切る、(2)設計・実装で迷えばCodex CLIに相談する、(3)調査と実測は自律的に進めてよいが、実装前に案を出しユーザーと合意してから書く。これで一通り動いた、という報告は「短い指示ファイル」の強い実例である。出典: https://qiita.com/yuitomo/items/8d19970914996b62ea80 （本文確認、2026-11-26公開）

#### 3.4 ML向けAGENTS.mdに書くべき固有項目（実例からの抽出）

一般論ではなく、MLで事故る箇所だけを書く:

- 検証コマンド: 単体テスト、データ検証（Pandera等）、学習スモークテスト（小データ/1エポック）、推論再現性確認の正確なコマンド
- リーク禁止の具体: 「特徴量生成はTrain/Validation/Test分割後にfitすること。全体でfitしたスケーラーを保存しない」等、検証可能な形で
- 分割の固定: 分割キー・seed・期間分割の境界日。Testを使っていないことの監査方法
- 学習と推論で特徴量計算がずれないことのテスト方法（学習時/推論時パリティ）
- 0と欠損の区別、単位・通貨・タイムゾーンの落とし穴（§4の品質事故参照）
- 実験記録の置き場所と形式（親シナリオ、変更点、入力ハッシュ、採用/棄却）
- GPUジョブの投げ方と上限（同時実行数、課金が膨らむ操作の禁止）
- モデル保存・再読込・同一予測確認の手順

---
