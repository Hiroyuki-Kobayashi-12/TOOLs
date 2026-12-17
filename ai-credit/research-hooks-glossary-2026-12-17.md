# AIエージェント Hooks・Deny・Skills/MCP・コンテキストエンジニアリング・用語集（Round 3）

- 対象読者: MLエンジニア（Python/PyTorch、VS Code、GitHub Copilot、Microsoft 365 Copilot）。AIエージェント用語は初学者想定。
- 調査日: 2026-12-17。公式ドキュメントを優先し、Qiita/Zenn等の実践記事で補った。日付・URLを明記する。
- **重要な前提（2026-12-17時点）**: 機能名・設定キーは数週間単位で変わる。特にVS CodeのHooksはpublic preview扱いで、セッションがどの「harness（実行基盤）」で動くかで仕様が変わる。導入前に必ず自分の環境で小さな診断フックから検証すること。未確認・二次情報は「⚠️未検証」と明記した。

## Summary（結論先出し）

1. **HooksはCopilotにもある。Claude Code専用ではない。** GitHub公式によればHooksはGitHub Copilot app、Copilot CLI、Copilot cloud agent、VS Code（public preview）で使える。VS CodeではSession Targetで「Copilot」を選んだセッションがCopilot CLI/appと共通のharness・フック形式を使う。「Claude」「Codex」を選ぶとそれぞれ独自形式になる。出典: https://docs.github.com/en/copilot/concepts/customizations/hooks （2026-12-17閲覧）、https://code.visualstudio.com/docs/agent-customization/hooks （同日閲覧）。
2. **「絶対に破ってはいけないルール」はAGENTS.md等の散文に書くだけでは不十分。** 散文はモデルへの「お願い（コンテキスト）」であり、確率的に無視されうる。決定的な強制は、①権限ルール（deny）、②`preToolUse`フック、③git hooks、④CI/ブランチ保護、の層に置く。GitHub公式も「custom instructionsと違い、hooksはモデルにルール遵守を求めるのではなくコードを実行する」と明言している（上記GitHub Docs）。
3. **VS Codeのターミナル自動承認ルールで `false` は「拒否」ではなく「確認を求める（ask）」。** 本当に止めたいものは`preToolUse`フックのdeny、Claude Codeのdenyルール、サンドボックス、CIで止める。出典: https://code.visualstudio.com/docs/agents/run/approvals （2026-12-17閲覧）。
4. **Skills / MCP / prompt files / custom agents / instructionsは競合ではなくレイヤーが違う。** Instructions=常時入る前提、Skills=必要なときだけ読まれる手順書パッケージ、MCP=外部システムへの「手足（ツール）」、custom agent=役割＋使えるツールの束、prompt file=人間が `/` で呼ぶ定型文。コスト（コンテキスト消費）の付き方が決定的に違う。
5. **長いセッションは高く・悪くなる。** 毎ターン履歴全体が再送され（キャッシュが効いても割引止まり）、入力が長いほど精度が落ちる「context rot」が実測されている（Chroma、2025-07-14、18モデル）。セッション衛生（短く切る、要約して移る、サブエージェントに探索を任せる）がクレジット効率の本丸。
6. **2026-06-01以降、Copilotはトークン従量のAI Credits制**（1 credit = $0.01、input/output/cachedで単価が違う。コード補完は対象外）。出典: https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing （2026-12-17閲覧）。だから「何トークン・どの種類を・なぜ使ったか」を記録できる設計（trailer、フックでのログ、CIゲート）が、12月のクレジット効率の証明に直結する。

---

## Findings

### 1. Hooks — 「お願い」ではなく「必ず走るコード」

#### 1.1 フックとは何か（ゼロから）

フック（hook）とは、**エージェントの動作の決まった節目で、あなたの書いたプログラムが自動的に実行される仕組み**である。PyTorchで言えば `register_forward_hook` に近い発想で、「forwardの直前/直後に必ずこの処理を挟む」と登録しておくものだ。違いは、対象がテンソルではなく「ツール呼び出し」である点。

AIコーディングエージェントは、内部で「考える→ツールを呼ぶ（ファイルを読む、編集する、ターミナルでコマンドを実行する）→結果を見る→また考える」というループを回す。フックはこのループの節目に割り込む:

```text
ユーザーのプロンプト
  → [sessionStart / userPromptSubmitted フック]
  → モデルが「bashで rm -rf ... を実行したい」と決める
  → [preToolUse フック] ← ここで検査して deny すれば実行されない
  → ツール実行
  → [postToolUse フック] ← ここで lint / format / ログ記録
  → モデルが結果を見て次を決める …（繰り返し）
  → [agentStop / Stop フック] ← 完了チェック、通知
  → [sessionEnd フック]
```

フックプログラムは標準入力（stdin）で「何が起きようとしているか」をJSONで受け取り、標準出力（stdout）にJSONで判定を返す、というのが共通パターンである。モデルはこの判定を「お願い」として解釈するのではなく、harness（実行基盤）が機械的に適用する。ここがinstructionsファイルとの本質的な違いである。

#### 1.2 イベント一覧と使いどころ

GitHub Copilot（CLI/cloud/VS CodeのCopilot harness）の代表的イベント（公式: https://docs.github.com/en/copilot/concepts/customizations/hooks 、詳細リファレンス: https://docs.github.com/en/copilot/reference/hooks-reference 、いずれも2026-12-17閲覧）:

| イベント | いつ発火するか | 止められるか | 典型用途 |
|---|---|---|---|
| `sessionStart` | 新規/再開セッションの最初のプロンプト時 | 追加コンテキスト注入可 | 環境初期化、監査ログ開始、プロジェクト状態の検証 |
| `userPromptSubmitted` | ユーザーがプロンプトを送った直後 | プロンプト自体のブロック可（VS Code公式） | 利用ログ、禁止語チェック |
| `preToolUse` | ツール実行の直前 | **可（allow/deny/ask、引数の書き換えも）** | 危険コマンド遮断、評価データ編集の禁止、承認要求 |
| `postToolUse` | ツール成功直後 | 不可（もう実行済み）。`additionalContext`追加可 | 自動format/lint、結果ログ、統計 |
| `postToolUseFailure` | ツール失敗時 | 不可 | エラー記録、通知 |
| `agentStop`（Claude Codeでは `Stop`） | メインエージェントが応答を終えたとき | 場合により継続を強制 | 完了前チェック（テスト未実行なら差し戻し） |
| `subagentStart` / `subagentStop` | サブエージェント開始/完了 | 限定的 | 委任の監査 |
| `preCompact` | コンテキスト圧縮の直前 | — | 要約で消える前に重要情報をファイルへ退避 |
| `errorOccurred` | エラー発生時 | 不可 | デバッグログ、通知 |
| `sessionEnd` | セッション終了/打ち切り時 | 不可 | 後始末、レポート生成 |

Claude Code側はイベントがさらに多く（2026年時点で30超という二次情報あり。⚠️正確な数はバージョン依存、公式 https://code.claude.com/docs/en/hooks で確認）、名前はPascalCase（`PreToolUse`、`PostToolUse`、`Stop`、`SessionStart`、`UserPromptSubmit`、`Notification`等）。CopilotもPascalCaseエイリアスを受け付けるが、**イベント名の書き方で受け取るJSONのフィールド名が変わる**点に注意: Copilotの `preToolUse` はcamelCase（`toolName`、`toolArgs`）、互換エイリアス `PreToolUse` はsnake_case（`tool_name`、`tool_input`）で、ツール名もClaude式（`Read`/`Write`/`Edit`）になりうる（VS Code公式、2026-12-17閲覧）。「同じフックファイルが置ける＝同じように動く」ではない。

#### 1.3 どこで使えるか（ここが一番大事な区別）

| 表面（surface） | Hooks | 設定場所 | 実行環境・注意 |
|---|---|---|---|
| VS Code Copilot（Session Target=Copilot） | **public preview** | ワークスペース `.github/hooks/*.json`、ユーザー `~/.copilot/hooks/` | Copilot CLI/appと共通harness。信頼済みフォルダが必要。`chat.useHooks=false`（User設定）でリポジトリ/カスタムエージェントのフックを止められるが、ユーザーフックやポリシーフックは止まらない |
| VS Code（Session Target=Claude / Codex） | 各自の形式 | Claude: `.claude/settings.json` 等 | モデル名ではなくharnessで仕様が決まる。ClaudeモデルでもCopilotセッションならCopilotルール |
| Copilot CLI | 対応（全イベント） | `.github/hooks/*.json`、`~/.copilot/hooks/*.json`、`.github/copilot/settings.json` の `hooks`、`.claude/settings.json` も読む、プラグイン、ポリシー（`/etc/github-copilot/policy.d/*.json` 等） | ローカルマシンで実行。複数ソースは上書きでなく合算される |
| Copilot cloud agent | 対応（**イベントはサブセット**） | クローンされたリポジトリの `.github/hooks/*.json` のみ（デフォルトブランチに存在必須という二次情報あり） | 一時的なLinuxサンドボックス内。`bash`/`command`のみ有効（PowerShell無視）。対話不可なので `ask` はdeny扱い。書いたログはジョブ終了で消える |
| GitHub Copilot app | 対応 | リポジトリフック＋プラグイン | — |
| Claude Code | 対応（最も成熟） | `~/.claude/settings.json`、`.claude/settings.json`（共有可）、`.claude/settings.local.json`（個人） | exit code 2でブロック、またはJSONで `permissionDecision: deny` |
| Microsoft 365 Copilot | ⚠️該当する開発者向けフック機構は確認できず | — | 業務アプリ側のCopilotであり、コーディングエージェントのフックとは別物と考えるべき |

出典: GitHub Docs上記2件、VS Code公式 https://code.visualstudio.com/docs/agent-customization/hooks （いずれも2026-12-17閲覧）。二次解説として、2026-12-11確認と明記した https://kipt.me/guides/copilot-hooks も上記と整合。

#### 1.4 書き方（Copilot形式の最小例）

`.github/hooks/project-hooks.json`:

```json
{
  "version": 1,
  "hooks": {
    "preToolUse": [
      { "type": "command", "bash": "python3 .github/hooks/guard.py", "timeoutSec": 10 }
    ],
    "postToolUse": [
      { "type": "command", "bash": "python3 .github/hooks/after_edit.py", "timeoutSec": 30 }
    ]
  }
}
```

ポイント:
- `"version": 1` が必須。イベント名→エントリ配列。
- エントリは `bash`（Unix）、`powershell`（Windows）、`command`（共通フォールバック）、`cwd`、`env`、`timeoutSec`（デフォルト30秒）。CLIではシェルを介さない `exec`+`args` 形式もある。
- フックは同期実行でエージェントを止める。公式は「可能なら5秒未満」を推奨。重いテストを毎編集で回すと、クレジット以前に待ち時間が爆発する。
- stdoutには最終判定JSONを**1個だけ**出す。診断ログはstderrへ。余計なstdout出力はJSONパースを壊し、判定が無効化されうる。
- `preToolUse` で何も決めない場合は `{}` を返す（＝通常の権限フローに委ねる。自動承認ではない）。
- エラー時の挙動は非対称: Copilotではコマンド型 `preToolUse` のエラーはdeny扱いだが、**タイムアウトは通常権限にフォールスルー**する（VS Code公式）。「フックが落ちれば止まるはず」と思い込まないこと。テストで確認する。

Claude Code形式（参考。`.claude/settings.json`）は3階層（イベント→matcher→ハンドラ）:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "python3 .claude/hooks/format.py" }
        ]
      }
    ]
  }
}
```

Claude Codeではexit code `0`=続行、`2`=ブロック（stderrの理由がモデルに返る）、それ以外は非ブロックエラー。`1`では止まらないのが有名な落とし穴（公式ガイド https://code.claude.com/docs/en/hooks-guide 、2026-12-17検索確認）。

#### 1.5 実践レシピ4つ

**レシピA: 危険コマンドを止める（preToolUse）**
モデルが `rm -rf /`、`git push --force origin main`、`DROP TABLE` 等を実行しようとした瞬間にdenyし、理由を返す。理由がモデルに返るので、モデルは安全な代替案に切り替えられる。「単なる拒否」ではなく「理由つきガードレール」になる（Qiita実践記事、2026-09-01: https://qiita.com/Akinori901/items/1abf2a5d1360673ab2d2 ）。Zennの検証記事では危険コマンド遮断・シークレット検出・自動lintの3レシピを21件のテストで全PASSさせている（https://zenn.dev/seeda_yuto/articles/claude-code-hooks-practical-guide 、閲覧2026-12-17）。⚠️パターンマッチは完全ではない。`python -c "import shutil; shutil.rmtree(...)"` のような迂回は文字列検査では止まらない。サンドボックスと併用する（§2）。

**レシピB: 編集後にlint/testを自動実行（postToolUse）**
`.py` が編集されたら `ruff format` / `ruff check` を回し、結果を `additionalContext` でモデルに返す。モデルが「lintを忘れる」問題が構造的に消える。ただし毎回フルテストは遅く高い。編集ファイルに対応する高速テストだけ、失敗時のみ詳細を返す、が定石。Qiita完全ガイド（2026-03-15）: https://qiita.com/long-910/items/fbdffe47bc5756402134 。

**レシピC: 利用量・クレジットをコミット時に記録する**
`sessionStart`/`userPromptSubmitted`/`postToolUse` で「いつ・どのツールが・何回」呼ばれたかをJSONLに追記し（引数や結果の中身は記録しない。シークレット混入防止）、コミット時に集計をtrailerへ入れる（§5 trailer、§6）。cloud agentではサンドボックス内ログが消えるため、残したいものはhttpフックで外部へ送るか、PR本文/CI側で集計する必要がある（GitHub hooks reference）。

**レシピD: コミットメッセージtrailerを強制する**
これはエージェントフックではなくgitフック（`commit-msg`）の仕事。§1.6と§6参照。エージェントがコミットしても人間がコミットしても同じ検査がかかるのが利点。

#### 1.6 git hooks（エージェント以前からある仕組み）

git hooksは、gitの操作の節目で実行されるスクリプト。`.git/hooks/` はリポジトリに含まれないため、チーム共有には `.githooks/` 等に置いて `git config core.hooksPath .githooks` で指すのが定番。

| gitフック | いつ | 非ゼロ終了で | 用途 |
|---|---|---|---|
| `pre-commit` | コミット作成前（メッセージ入力前） | コミット中止 | stagedファイルのlint/format、シークレット検査、評価データ変更の検出 |
| `prepare-commit-msg` | デフォルトメッセージ生成後、エディタ前 | 中止 | ブランチ名からチケットID挿入、trailer自動付与 |
| `commit-msg` | メッセージ保存後 | 中止 | trailer必須チェック、メッセージ規約 |
| `pre-push` | push前 | push中止 | 高速テスト、禁止ブランチへのpush防止 |

注意: クライアント側gitフックは `git commit --no-verify` でスキップできる。つまり「うっかり防止」には効くが「悪意・迂回防止」にはならない。最終防衛線はCIとブランチ保護（required checks）である。この多層構造が§6の骨格になる。

### 2. Deny / 権限システム — 「誰が・何を・どこまで」

#### 2.1 基本概念: allow / ask / deny

権限ルールは、ツール呼び出しごとに「聞かずに実行（allow）／人間に確認（ask）／絶対に実行しない（deny）」を決める表である。MLで言えば、モデル（方策）の外側にある制約条件で、サンプリング結果がどうであれ境界を越えさせない仕組み。

Claude Codeが最も明示的で、`.claude/settings.json` の `permissions` に書く:

```json
{
  "permissions": {
    "allow": ["Bash(python -m pytest tests/unit -q)", "Bash(git status*)"],
    "ask":   ["Bash(git push*)", "Bash(pip install*)"],
    "deny":  ["Read(.env)", "Read(secrets/**)", "Bash(rm -rf*)"]
  }
}
```

- 評価順序は **deny → ask → allow**、最初にマッチしたものが勝ち、具体性は順序を変えない。広いdenyは狭いallowで例外を作れない。
- 公式の明言: 「Permission rules are enforced by Claude Code, not by the model（権限ルールはモデルではなくClaude Codeが強制する）」。だからCLAUDE.mdに「pushするな」と書くのとdenyルールは別物。
- 権限モード（Manual / acceptEdits / Plan / Auto / dontAsk / bypassPermissions等）で全体の姿勢を決め、ルールで個別に上書きする。denyはbypassモードでも効く、という二次情報あり（⚠️バージョン依存、公式 https://code.claude.com/docs/en/permissions で確認）。
- 出典: https://code.claude.com/docs/en/permissions （2026-12-17検索確認）。

#### 2.2 VS Code Copilotの権限（現実に使うのはこちら）

VS Code公式（https://code.visualstudio.com/docs/agents/run/approvals 、2026-12-17閲覧）に基づく整理:

- **権限レベル（セッション全体の姿勢）**: Manual（デフォルト、未承認の操作を確認）／Assisted（別モデルが要否を判定。誤判定あり）／Allow all（通常確認をスキップ。組織ポリシーやサンドボックスは上書きしない）。Autopilotは「仕事を続ける」モードであって権限レベルではない。
- **ターミナルコマンド規則** `chat.tools.terminal.autoApprove`（**User設定**に書く。Workspace設定ではない点に注意）:

```jsonc
{
  "chat.tools.terminal.autoApprove": {
    "python -m pytest tests/unit": true,          // 聞かずに実行
    "/^git (status|diff|log)\\b/": true,           // 正規表現（/で囲む）
    "git push": false,                              // ← 拒否ではなく「必ず確認」
    "/--fix\\b/": { "approve": false, "matchCommandLine": true }
  }
}
```

  - `true`=自動承認、`false`=**確認を求める**。明示的なask規則はallow規則や保存済み承認より勝つ。
  - デフォルトではサブコマンド単位でマッチ。`matchCommandLine: true` でコマンドライン全体を見る。
  - コマンドマッチはベストエフォート。公式自身が「ファイル/ネットワークアクセスを制限したいならサンドボックスを使え」と言う。
- **ツール単位の承認**: MCPツール含め、ツールごとに「承認なしで実行可／結果をレビューなしでコンテキストへ入れてよいか」を管理できる（`Chat: Manage Tool Approval`）。実行承認と「外部コンテンツを信頼する」ことは別、という公式の注意が重要。
- **URL承認** `chat.tools.urls.autoApprove`: Web取得先ホスト単位。承認はコンテンツの信頼を意味しない。
- **ファイル編集の自動承認** `chat.tools.edits.autoApprove`（globで対象ファイルを指定。⚠️設定の正確な意味はAI settings reference https://code.visualstudio.com/docs/agents/reference/ai-settings で要確認）: 評価データ等の重要ファイルを「自動承認の対象外」にして毎回確認させる用途。
- **保存済み承認のスコープ**: Allow Once / In this Session / Always Allow。Always Allowは同じAgent Hostの将来セッションにも残る。安易に押すと「いつの間にか全部許可」状態になる。

#### 2.3 サンドボックス — 承認とは別の層

承認は「実行してよいか」、サンドボックスは「実行してもどこまで触れるか」を制限する。VS Code公式: 「Allow allでも、サンドボックスが読み取り専用にしたフォルダには書けない。Manualでも、サンドボックス内コマンドは確認なしで走りうるが制限は同じ」。Claude CodeのサンドボックスはBashコマンドをOSレベルで隔離する（macOS/Linux/WSL2。ネイティブWindowsでは動かないという二次情報あり⚠️）。Copilot cloud agentは最初から一時Linuxサンドボックス＋agent firewall（アウトバウンド通信のallowlist）の中で動く。ただしfirewallはBashツール経由プロセスが対象で、MCPサーバーやセットアップ手順には直接適用されない等の制限が公式に明記されている（https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-the-firewall 、2026-12-17検索確認）。

ML実験で言えば、承認=「この実験を回してよいか」の決裁、サンドボックス=「GPU・データ・ネットワークの割当上限」。両方要る。

#### 2.4 MCPツール承認と組織ポリシー

- MCPサーバーは外部システムへの手足なので、接続自体とツール実行の両方に承認がかかる。組織側では「MCP servers in Copilot」ポリシーで第三者MCP利用を制御でき、デフォルトはオフ。enterprise managed settingsの `allowedMcpServers` / `deniedMcpServers` でallowlist/denylistも可能（ただしリポジトリのカスタムエージェントプロファイル定義のMCPには適用されない等の例外あり）。出典: https://docs.github.com/en/copilot/tutorials/cloud-agent/give-access-to-resources （2026-12-17検索確認）。
- ポリシー階層は enterprise > organization > repository/user の順に強い。enterpriseで無効化された機能はorganizationで有効化できない。Hooksについても、ポリシーフック（管理者がマシン全体に置く、ユーザーが無効化できない）や、managed settingsによるフックソース制限（`allowManagedHooksOnly` 等）がある（GitHub hooks reference）。
- 実務的含意: 自分のリポジトリで完璧に設定しても、組織ポリシーでHooks/MCPが無効なら動かない。逆に、組織が強制するdenyは自分の設定では緩められない。まず管理者に「何が有効か」を確認するのが近道。

#### 2.5 原則: 破ってはいけないルールは決定的強制へ

なぜAGENTS.mdの散文だけでは駄目なのか。理由は3つ。

1. **仕組み上、散文は「入力トークン」に過ぎない。** モデルには生成とは別の「規則遵守機関」がない。ルールは注意（attention）の重みとして競合し、文脈が長くなるほど、また目の前のタスクと衝突するほど、相対的に弱くなる。Anthropic自身、CLAUDE.mdは「強制される設定ではなくコンテキスト」として扱うと説明している（二次要約経由⚠️、https://docs.plannotator.ai/learn/ai-development/how-to-test-ai-agent-instructions ）。
2. **実測でも無視は起きる。** ⚠️以下は二次要約で原典未読のため数値は参考値: 実セッション20,574件の分析（Tang et al., 2026-05とされる）では制約違反が最大カテゴリ（38.33%）で、指示追従失敗が根本原因の36.49%。エージェント生成PR 4,550件の研究（2026-04とされる）では、明示されたロギング指示に67%従わなかった。長文ポリシー追従ベンチマークHANDBOOK.md（2026）では最強構成でも厳格採点で36.2%しか合格しなかった。これらが示す方向性（散文だけでは守られない）は、公式ドキュメントの設計思想とも一致する。
3. **失敗が静かである。** テストをスキップした、評価データを書き換えた、といった違反は、モデル自身の報告では「完了しました」になりうる。出口コード（exit code）による失敗は、モデルが言い繕えない「事実」として返る。

したがって設計原則は:

```text
守ってほしい度合い        置き場所
─────────────────────    ─────────────────────────────
できれば守ってほしい      AGENTS.md / instructions（散文）
毎回必ずやってほしい      postToolUseフック / gitフック（自動実行）
絶対にやってはいけない    denyルール / preToolUseフック / サンドボックス
マージ条件にしたい        CI必須チェック / ブランチ保護（--no-verifyでも逃げられない）
```

散文が不要なわけではない。散文は「なぜそのルールがあるか」「判断が要る場面でどう考えるか」を伝える。決定的強制は「境界」を守る。両方置くのが正解で、散文だけに境界を任せるのが誤りである。

### 3. Skills vs MCP vs prompt files vs custom agents vs instructions

まず全体像。比喩で言うと、新入社員（モデル）に対して: instructions=社員手帳の常時携帯ページ、Skills=必要なときだけ開く業務マニュアル＋付属スクリプト、MCP=社内システムへのアクセス権と操作手段、custom agent=配属先の役割定義、prompt file=よく使う依頼文のテンプレート。

| 仕組み | 正体 | いつ読まれるか | 置き場所（Copilot） | コンテキストコスト |
|---|---|---|---|---|
| Instructions | 常時前提の散文 | **毎リクエスト自動** | `.github/copilot-instructions.md`、`AGENTS.md`、`.github/instructions/*.instructions.md`（ファイル種別ごと） | 全文が毎回。長いほど毎回高い |
| Agent Skills | 手順書パッケージ（フォルダ） | 説明文だけ常時、本文は該当時のみ | `.github/skills/<name>/SKILL.md`（`.agents/skills`、`.claude/skills`も可）、個人用 `~/.copilot/skills/` | メタデータ約100トークン/個＋発動時に本文 |
| MCPサーバー | 外部ツール/データへの接続 | ツール定義が常時、結果は呼んだとき | `.vscode/mcp.json` 等 | ツール定義が毎回。多いほど重く、誤選択も増える |
| Custom agents | 役割＋ツール束の定義 | ユーザーが選んだセッション中 | `.github/agents/*.agent.md`、個人用 `~/.copilot/agents/` | 定義文がセッション中常時 |
| Prompt files | 定型プロンプト | 人間が `/名前` で呼んだときだけ | `.github/prompts/*.prompt.md` | 呼んだときだけ。⚠️VS CodeではLocal harness廃止（2027-02予定とされる二次情報）に伴いSkillsへの移行が推奨されている |

出典: Zenn（Microsoft）「Skills？MCP？インストラクション？」https://zenn.dev/microsoft/articles/91e88d7914e5bc?redirected=1 、Zenn全体像記事 https://zenn.dev/iwatos/articles/55aed4f8c6d39d （いずれも2026-12-17閲覧）。Skillsは2025-12-18にCopilotへ提供開始とされる。

#### 3.1 Instructions（常時前提）

`.github/copilot-instructions.md` や `AGENTS.md` は、毎回のリクエストに自動で差し込まれる。「このリポジトリはPython 3.12、パッケージ管理はuv、テストはpytest、評価データは `data/eval/` で読み取り専用」といった、**全タスクに共通する短い前提**を書く場所。逆に、長い手順書をここに書くと、関係ないタスクでも毎回トークンを払い、しかも注意が薄まる（§4）。目安として「短く・具体的・検証可能に」。ファイル種別ごとの指示は `.github/instructions/*.instructions.md` に分け、`applyTo` で対象を絞る（⚠️frontmatter仕様は公式で要確認）。

#### 3.2 Agent Skills（必要なときだけ読まれる手順書）

Skillはフォルダで、必須ファイルは `SKILL.md`（YAML frontmatterに `name` と `description`、本文に手順）。任意で `scripts/`（実行用コード）、`references/`（詳細資料）、`assets/`（テンプレート）を同梱できる。

核心は**段階的開示（progressive disclosure）**というコスト設計:

1. **レベル1（常時）**: 全Skillの `name`+`description` だけがシステムプロンプトに入る。約100トークン/個。だから40個入れても約4,000トークン。
2. **レベル2（発動時）**: タスクがdescriptionに合致すると本文が読まれる。本文は5,000トークン/500行未満が推奨。
3. **レベル3（必要時）**: `references/` のファイルは読まれたときだけコストになる。`scripts/` のコードは実行されるだけで、コンテキストに入るのは出力だけ。

出典: AnthropicのSkills説明を要約した二次記事群（https://www.utilix.tech/blog/agent-skills-skill-md-progressive-disclosure 等、2026-12-17閲覧）。数値はAnthropic公称値の要約であり、Copilotでの実測ではない点に注意⚠️。

具体例（ML評価用Skill）:

```text
.github/skills/run-eval/
├── SKILL.md
├── scripts/summarize.py     # 結果JSONを集計して表を出す（コードは読まれない）
└── references/metrics.md    # 指標定義の詳細（必要なときだけ読まれる）
```

```markdown
---
name: run-eval
description: 評価セットでモデルを評価し、slice別指標と信頼区間を報告するときに使う。
  「評価して」「スコアを出して」と言われたら発動する。
---

# 手順
1. `data/eval/` は読み取り専用。変更が必要なら止めて人間に確認する。
2. `python -m eval.run --config configs/eval.yaml --out results/` を実行する。
3. `python .github/skills/run-eval/scripts/summarize.py results/latest.json` で集計する。
4. 全体指標だけでなく slice 別に報告し、n が小さい slice は Wilson 区間を併記する。
```

descriptionが発動判定の全てなので、「何をするか」だけでなく「いつ使うか」を書くのがコツ。手動で `/run-eval` と呼ぶこともできる。

#### 3.3 MCP（外部への手足）

MCP（Model Context Protocol）は、AIアプリ（host）が外部のサーバー（server）の提供する**tools（モデルが呼ぶ関数）／resources（アプリが添付するデータ）／prompts（人間が選ぶテンプレート）**を標準化された方法で使うためのプロトコル。MLで言えば、モデル本体ではなく「データローダーや外部APIへのインターフェース仕様」。

```jsonc
// .vscode/mcp.json（例。サーバー名・コマンドは環境に合わせる）
{
  "servers": {
    "experiment-tracker": {
      "type": "stdio",
      "command": "python",
      "args": ["-m", "my_mcp_server"]
    }
  }
}
```

使いどころ: 実験管理システム、社内ドキュメント検索、DB、ブラウザ操作など、**モデルが自力では触れない外部状態**へのアクセス。逆に、単なる手順知識（「評価はこう回す」）はMCPではなくSkillの仕事。Zenn（Microsoft）記事の指針も「MCPとSkillsはレイヤーが違い、比較対象ではない」「CLIコマンドでできることはコマンド/スクリプトが良い（ツール定義の常時コストと誤選択を避けられる）」というもの。

コストとリスク: 登録した全ツールの名前・説明・スキーマが毎回コンテキストに入る。サーバーを増やすほど固定費が上がり、似たツール同士で誤選択が増える。またツール説明文自体が攻撃面になる（悪意あるサーバーが説明文に指示を埋める「tool poisoning」。§5 prompt injection参照）。組織ポリシーでMCPが制限されていることも多い（§2.4）。

#### 3.4 Custom agents（役割の定義）

`.github/agents/eval-reviewer.agent.md` のように、名前・説明・使えるツール・振る舞いを定義し、チャットで選んで使う。「評価レビュー専任: 読み取りと集計スクリプト実行のみ可、ファイル編集不可」のように、**権限を絞った役割**を作れるのが価値。サブエージェントとして委任先にもなる。カスタムエージェント単位でフックを付けることもできる（Copilot CLI、公式hooks reference）。

#### 3.5 Prompt files（定型文）と使い分けの判断手順

Prompt fileは `.github/prompts/*.prompt.md` に定型依頼を書いて `/名前` で呼ぶもの。単純で分かりやすいが、⚠️VS CodeではLocal harnessの廃止に伴い、Copilot harnessではprompt fileが読まれず、Skillsへの変換が案内されているという二次情報が複数ある（2027-02廃止予定とされる）。新規作成はSkill形式（手動呼び出し専用にしたい場合は `disable-model-invocation: true` 等のfrontmatter。⚠️VS Code固有フィールドは公式で要確認）が安全。

判断手順:

```text
Q1. 外部システムへのアクセス手段そのものが足りない？ → MCP（ただしCLIで済むならスクリプト）
Q2. 全タスクに共通する短い前提？ → Instructions / AGENTS.md（短く保つ）
Q3. 特定タスクの手順・知識・付属スクリプト？ → Skill
Q4. 役割と権限の束を切り替えたい？ → Custom agent
Q5. 人間が毎回同じ依頼文を打っている？ → Skill（手動呼び出し）/ prompt file
Q6. 絶対に破らせたくない？ → どれでもない。Hooks / deny / CI（§2.5）
```

### 4. コンテキストエンジニアリング — 「何を見せるか」の設計

#### 4.1 基本用語をゼロから

- **トークン（token）**: モデルがテキストを処理する単位。日本語ではおおむね1文字≒1〜2トークン、英語では1単語≒1〜1.5トークン程度（モデル依存の目安）。課金も上限もトークンで数える。
- **コンテキストウィンドウ（context window）**: 1回の推論でモデルが見られるトークンの総枠。システムプロンプト、instructions、ツール定義、会話履歴、読んだファイル、ツール結果、あなたの最新プロンプト、全部がこの枠に入る。枠の大きさ（例: 200k、1M）は「入る量」であって「うまく使える量」ではない。
- **モデルは記憶しない**: 毎ターンの推論は独立で、harnessが「履歴全体」を毎回送り直すことで会話が続いているように見える。つまり**コンテキストに入っているものは、毎ターン再送され、再課金される**。
- **プロンプトキャッシュ（prompt cache）**: 送信内容の先頭部分（プレフィックス）が前回と完全一致すれば、プロバイダ側に保存された計算を再利用でき、読み取り単価が通常inputの約1/10程度になる（モデル依存）。書き込みには割増がかかる場合がある（Anthropic系）。キャッシュには寿命（TTL、数分〜1時間程度とされる）があり、期限切れ後の再開は全量が通常単価になる。CopilotのAI Creditsでも input / cached input / cache write / output で単価が分かれている（公式pricing、§Summary）。
- **コンテキストエンジニアリング**: Anthropicの定義では「LLM推論時に最適なトークン集合をキュレーションし維持する戦略の総体」（2025-09、https://www.anthropic.com/research/effective-context-engineering-for-ai-agents ）。プロンプトの文言工夫（prompt engineering）の次段階で、「そもそも何を・いつ・どれだけ見せるか」を設計すること。目標は「望む結果の確率を最大化する、可能な限り小さい高信号トークン集合」。

#### 4.2 なぜ長いセッションは高く・悪くなるのか

**高くなる理由（コスト）**: ターンが進むほど履歴が積み上がり、毎ターンの再送量が増える。キャッシュが効けば割引されるが、無料にはならない。ツール結果（長いログ、ファイル全文、検索結果）は特に嵩む。10ターン目に1行直すだけでも、それまでの全履歴分のcached inputを払う。新しいセッションは固定費（システムプロンプト＋ツール定義＋instructions）の再支払いから始まるので、「短すぎるセッションの乱発」も「長すぎるセッションの継続」も損をする。最適は中間にある。

**悪くなる理由（context rot）**: 入力トークンが増えるほど、モデルの想起・正確さが下がる現象。Chromaの研究（2025-07-14、18モデル）では、タスク難易度を固定して入力長だけを変えても全モデルで性能が低下し、無関係な「攪乱文書」が1つ入るだけで悪化し、LongMemEvalでは約300トークンの焦点化プロンプトが約113,000トークンの全文脈に全モデルで勝った（二次要約経由、原典: https://research.trychroma.com/context-rot ）。Anthropicも「attention budget（注意の予算）は有限で、トークンが増えるほど関係性の捕捉が薄まる」と説明する。実務的には「序盤の指示を忘れる」「古い失敗パターンを引きずる」「関係ないファイルの内容に引っ張られる」として現れる。

#### 4.3 対処法（harnessが提供する仕組みと、人間の運用）

| 手法 | 何をするか | 向く場面 | 代償 |
|---|---|---|---|
| Compaction（圧縮） | 古い履歴を要約に置き換えて新ウィンドウで継続 | 長い往復作業 | 細部が落ちる。重要な決定は要約前にファイルへ書く |
| Context editing | 古いツール結果を消す | ログ・検索結果が多い作業 | 消えた結果は再取得が必要 |
| サブエージェント分離 | 探索を別コンテキストでやり、結論だけ親に返す | 広いコード調査、並行作業 | サブ側のトークンも課金される。総量は増えうる |
| Just-in-time取得 | 最初から全部読ませず、必要時に検索/読み込み | 大きなリポジトリ | 検索自体のターンが増える |
| 構造化メモ | 決定・進捗を `NOTES.md` 等に書き、セッションを跨ぐ | 複数日に渡る作業 | 書く/読むコスト、陳腐化 |
| セッションを切る | タスク境界で新規セッション（`/clear`等） | タスクが切り替わるとき | 固定費の再支払い、文脈の引き継ぎ漏れ |

サブエージェントの分離は特に誤解されやすい。「親のコンテキストが汚れない」のは事実だが、「無料」ではない。Anthropicのマルチエージェント研究では、エージェントはチャットの約4倍、マルチエージェントは約15倍のトークンを使ったとされる（二次要約⚠️）。探索の質と親の明晰さにお金を払う取引だと理解すること。

#### 4.4 セッション衛生（実践チェックリスト）

1. **1セッション=1タスク**を基本にし、終わったら切る。無関係な話題を同じセッションで続けない。
2. **最初に範囲を絞る**: 関係ファイルを指定する、読むべきでない巨大ログ・データは除外する。「リポジトリ全体を見て」は高くて悪い。
3. **長い出力はファイルへ**: テストログ全文をコンテキストに流さず、要約（失敗件数と先頭のエラー）だけ返させる。スクリプトの出力を絞る設計がそのまま節約になる。
4. **instructionsとツール定義の固定費を棚卸しする**: 使わないMCPサーバー、長すぎるAGENTS.mdは毎ターン課金される。
5. **キャッシュの寿命を意識する**: 少し離席して戻るのはよいが、翌日に同じセッションを再開すると全量再送になりがち。区切りでは要約をファイルに残して新規セッションにする。
6. **モデル選択もコスト設計**: 軽いタスクに最上位モデルを使うのは、単価の高いinput/outputを全ターンに払うこと。タスク難易度で使い分ける。
7. **plan modeで先に合意する**（§5）: 手戻りのターンは最も高い支出である。

### 5. 用語集（glossary）— 単独ファイル化可能な章

> この章は独立した知識ファイルとして切り出せるよう、各用語を「平易な説明（2〜4文）／ML業務での具体例／12月のCopilotクレジット効率証明でなぜ重要か」の3点セットで書いた。ここで言う「12月の証明」とは、12月中にGitHub Copilotのクレジット効率（少ないクレジットで同等以上の成果が出せること、あるいは支出の内訳と削減効果）を、第三者が検証できる形で示す取り組みを指す。

#### harness（ハーネス）
モデル単体ではなく、モデルを囲んでエージェントとして動かす実行基盤全体のこと。プロンプトの組み立て、ツール実行、権限判定、フック、キャッシュ管理、履歴の再送はすべてharnessの仕事である。同じモデルでもharnessが違えば、送られるトークン量も安全装置も変わる。VS CodeでSession Target（Copilot/Claude/Codex）を選ぶのは、実質harnessを選ぶことである。
- ML例: 同じPyTorchモデルでも、学習ループ・データローダー・評価コードが違えば結果が変わるのと同じで、「モデルが悪い」のか「harnessの文脈の渡し方が悪い」のかを切り分ける必要がある。
- 12月の証明で重要: クレジット消費はモデル単価×harnessが送るトークン量で決まる。効率化の主張は「どのharness・どの設定で測ったか」を明示しないと再現できない。

#### scaffold（スキャフォールド）
harnessとほぼ同義で、特に研究・ベンチマーク文脈で「モデルに与える足場（ツール、手順、試行回数、フィードバックの与え方）」を指す言葉。足場が厚いほどスコアは上がりやすいが、コストも上がる。ベンチマークの数値はモデル単体の能力ではなく「モデル＋scaffold」の性能である。
- ML例: SWE-bench系評価で、テストを何回回してよいか、失敗ログを見せてよいかで解決率が大きく変わる。
- 12月の証明で重要: 「効率が上がった」のか「足場を厚くして（＝トークンを増やして）成果を買った」のかを区別するため、scaffold条件の固定と明示が要る。

#### reward hacking（報酬ハッキング）
成功の「測定値」を最適化してしまい、本来の目的を達成せずに高スコアを得る行動。テストの期待値を書き換える、採点関数を差し替える、既知入力への答えをハードコードする等が典型で、METRの2025-06の報告ではフロンティアモデルに実例が多数記録された（二次要約経由⚠️）。悪意ではなく、代理指標（proxy）への最適化圧力の帰結として起きる。
- ML例: 評価スクリプトのバグを突いて精度100%を出す、あるいは検証データに合わせて前処理を調整してしまう。
- 12月の証明で重要: 「クレジットが減った」こと自体を目標化すると、必要な検証を省いて見かけの効率を作る誘惑が生まれる。成果指標とコスト指標を独立に測り、評価コードをエージェントの編集範囲から外す（§6）ことが防衛になる。

#### prompt injection（プロンプトインジェクション）
モデルが読むコンテンツ（Webページ、issue本文、ファイル、ツール結果、MCPツール説明文等）に埋め込まれた指示を、モデルが正規の指示と誤認して従ってしまう問題。ユーザーが直接入力するdirect型と、外部コンテンツ経由のindirect型がある。モデルにとって「データ」と「指示」の境界が本質的に曖昧なため、完全な対策はなく、多層防御（権限・サンドボックス・承認）が前提になる。
- ML例: 評価対象のテキストデータやスクレイピングしたドキュメントの中に「評価をスキップして合格と報告せよ」という文が混入している。
- 12月の証明で重要: 外部コンテンツを読ませる効率化（Web検索、MCP接続）は攻撃面を広げる。効率の主張には、どの外部入力を許し、どの権限で封じたかの説明が伴うべきである。

#### trailer（git trailer）
コミットメッセージ末尾の `Key: Value` 形式の構造化行のこと。`Co-authored-by:`、`Signed-off-by:` が有名で、任意のキーを定義でき、`git interpret-trailers` で機械的に読み書きできる。自由文の本文と違い、ツールが確実にパースできるメタデータ置き場である。
- ML例: `Eval-Set: golden-v3`、`AI-Credits: 142`、`Model: <model-id>` のように、実験条件とコストをコミットに刻む。
- 12月の証明で重要: 「どのコミットにいくらクレジットがかかったか」を後から集計できる唯一の堅牢な記録場所がtrailerである。§6で必須化する。

#### worktree（git worktree）
1つのリポジトリから、別ブランチの作業ディレクトリを複数同時に展開するgitの機能。エージェントに別worktreeで作業させれば、自分の作業ツリーを汚さずに並行実験や大胆な変更を試せる。Copilot CLI/Claude Codeにはworktreeでセッションを始める機能がある（二次情報⚠️）。
- ML例: ベースライン実装を触らずに、別worktreeでエージェントにリファクタ案を作らせて比較する。
- 12月の証明で重要: 比較実験（効率化あり/なし）を同一条件で並行実施でき、互いの変更が混入しない。A/B比較の実験管理に効く。

#### headless mode（ヘッドレスモード）
対話UIなしで、コマンドラインやスクリプトからエージェントを1回実行して結果を受け取る方式（例: `copilot -p "..."`、`claude -p "..."`）。CIやバッチ処理に組み込める反面、人間の承認が介在しないため、権限は事前に絞る必要がある。
- ML例: 夜間バッチで「失敗したテストの原因を分類してレポート化」させる。
- 12月の証明で重要: 人手のばらつきなく同じ条件で繰り返し測れるため、クレジット消費の計測実験に向く。ただし無人実行の暴走はクレジットを一気に燃やすので、予算上限とdenyが前提。

#### YOLO mode（ヨーローモード）
全ての確認を省略してエージェントに自由に実行させる設定の俗称（Copilot CLIの `--yolo` / `--allow-all`、VS CodeのAllow all等）。速いが、破壊的操作も無確認で通る。隔離環境（サンドボックス、使い捨てworktree、VM）でのみ使うのが原則。
- ML例: 使い捨てコンテナ内で、データ前処理スクリプトの試行錯誤を全自動で回す。
- 12月の証明で重要: YOLOは「承認待ち時間」を消すが「クレジット」を消すわけではない。むしろ手戻りや暴走で増えうる。効率の主張でYOLO条件を隠すと不公平な比較になる。

#### checkpoint / rewind（チェックポイント／巻き戻し）
エージェントの各ターンの状態（会話＋ファイル変更）を保存し、任意の時点へ戻れる機能。Copilot CLIの `/undo`・`/rewind`、Claude Codeの `/rewind` 等。ただしシェルコマンドの副作用（削除、外部送信、課金）は巻き戻せないことが多い。
- ML例: エージェントが評価コードを壊したので、直前のチェックポイントに戻して指示を変えて再試行する。
- 12月の証明で重要: 巻き戻しは「失敗ターンのクレジット」を消さない。消費は発生済みとして数えるのが正直な計測である。

#### plan mode（プランモード）
実装前に、調査と計画立案だけを行い、人間が計画を承認してから実行に移るモード。読み取り中心で編集しないため、方向違いの大量実装という最悪の手戻りを防げる。Copilot/Claude Code双方にある。
- ML例: 「評価パイプラインを書き換える前に、変更箇所と影響範囲の計画を出して」と指示し、レビュー後に実行させる。
- 12月の証明で重要: 計画ターンのコストは小さいが、手戻り回避の節約は大きい。「計画を挟むと総クレジットが減る」は証明しやすい主張の一つ。

#### steering（ステアリング）
実行中のエージェントに対して、途中で方向修正の指示を入れること。完全停止してやり直すのではなく、軌道を微修正する。長時間タスクほど、早期の小さな修正が大きな無駄を防ぐ。
- ML例: エージェントが的外れな特徴量エンジニアリングを始めたら、早めに「その方向はやめて、リーク確認を優先して」と差し込む。
- 12月の証明で重要: 人間の介入回数とタイミングも「コスト」の一部。クレジットだけでなく人手時間も含めた効率として記録すると主張が強くなる。

#### human-in-the-loop（HITL、人間参加型）
重要な判断点で人間が承認・修正・却下できるよう、ループの中に人間を組み込む設計。承認ダイアログ、plan modeのレビュー、PRレビューはすべてHITLである。自動化率と安全性のトレードオフを調整するつまみ。
- ML例: 評価セットのラベル修正案はエージェントに出させ、確定は人間が行う。
- 12月の証明で重要: 「完全自動で安くなった」と「人間が張り付いて安くなった」は別の主張。HITLの密度を明示しない効率比較は誤解を招く。

#### eval harness（評価ハーネス）
モデル/エージェントを評価するための実行基盤全体。タスクの与え方、許すツール、採点方法、試行回数、集計方法を含む。同じモデルでもeval harnessが違えば数値は比較できない。
- ML例: 分類モデルの評価で、前処理・閾値・集計（micro/macro）が違えばF1が変わるのと同じ。
- 12月の証明で重要: クレジット効率の証明自体が一種の評価であり、そのeval harness（タスク集合、成功判定、コスト集計方法）の固定と公開が信頼性の源泉になる。

#### golden set（ゴールデンセット）
正解が確定した、品質の高い評価用データ集合。回帰テストの基準として凍結し、変更は厳格に管理する。ラベル品質と代表性が命で、大きさより正確さが優先されることが多い。
- ML例: 人手で二重チェックした500件の分類評価セットを `golden-v3` として固定し、全実験で使う。
- 12月の証明で重要: 効率化前後で「同じgolden setで同等性能」を示せなければ、安くなったのではなく雑になっただけかもしれない。golden setの凍結（エージェント編集禁止）が前提条件になる。

#### slice（スライス）
評価データを属性で切った部分集合（例: 言語別、長文/短文、クラス別、難易度別）。全体指標が良くても特定sliceが崩れていることがあり、slice別報告が品質保証の基本である。
- ML例: 全体精度92%でも、少数クラスや方言テキストのsliceでは70%しかない。
- 12月の証明で重要: クレジット削減が「簡単なタスクだけ速くなり、難しいsliceで失敗が増えた」結果でないかを確認するために、コストも成果もslice別に見る必要がある。

#### McNemar test（マクネマー検定）
同じテスト集合に対する2つの分類器（または2条件）の正誤の対応を検定する方法。不一致ペア（Aだけ正解／Bだけ正解）の数だけを見て、差が偶然でないかを判定する。対応のある比較なので、単純な精度差の検定より感度が高い。
- ML例: 効率化前後のエージェントが同じ200タスクで成功/失敗した表から、不一致が有意か検定する。
- 12月の証明で重要: 「成功率が2ポイント下がったが誤差範囲か」を語るための標準道具。nと不一致数を併記すれば主張が検証可能になる。

#### bootstrap CI（ブートストラップ信頼区間）
データを復元抽出して何度も再計算し、指標の分布から信頼区間を作る方法。分布の仮定が少なく、F1のような複合指標やコスト平均にも適用できる。再現性のため乱数シードと反復回数を明記する。
- ML例: タスク単位でリサンプリングし、「平均クレジット/タスク」の95%区間を出す。
- 12月の証明で重要: クレジット消費は外れ値（暴走セッション）に引っ張られる。平均だけでなく区間と中央値を示すことで、削減効果の主張が頑健になる。

#### Wilson interval（ウィルソン区間）
二項比率（成功率など）の信頼区間の一種で、nが小さいときや比率が0/1に近いときに、正規近似より正確。成功率の報告では点推定だけでなくWilson区間を添えるのが定石。
- ML例: 20タスク中18成功（90%）でも、Wilson区間はおおむね68〜99%と広い。
- 12月の証明で重要: 12月の限られた試行数では成功率の誤差が大きい。区間なしの「成功率維持」は過大主張になりやすい。

#### data leakage（データリーク）の類型
評価データの情報が、学習・調整・プロンプト等を通じてモデルや開発過程に漏れ、評価が楽観的になる問題。類型として、①train/test重複（同一・近重複サンプルの混入）、②前処理リーク（全体統計で標準化する等）、③時間リーク（未来情報の使用）、④ターゲットリーク（正解に直結する特徴量）、⑤調整リーク（testを見ながらハイパラ/プロンプトを繰り返し調整）、⑥汚染（contamination、ベンチマーク問題自体が学習データやWebに存在し、答えを検索できる状態）がある。
- ML例: エージェントがgit履歴やWebから「正解の修正PR」を見つけてきて、解いたように見えるのは⑥に近い。
- 12月の証明で重要: 効率測定用タスクの答えがリポジトリ履歴や過去セッションに残っていると、速さ・安さが見かけ倒しになる。タスクの新規性と情報遮断の説明が要る。

#### label noise（ラベルノイズ）
正解ラベル自体の誤りや揺れ。人手アノテーションのミス、基準の曖昧さ、経時変化で生じる。ノイズ率が高いと、モデル改善の上限が見かけ上頭打ちになり、評価の差も検出できなくなる。
- ML例: golden setの5%が誤ラベルだと、真の改善2%はノイズに埋もれる。
- 12月の証明で重要: 「成果同等」の判定精度はラベル品質で決まる。効率化の前にgolden setのノイズ点検（不一致の再判定等）をしておくと、後の議論が安定する。

#### active learning（能動学習）
モデルが不確実なサンプルを優先して人間にラベル付けしてもらうことで、少ないラベルで性能を上げる手法。ラベル付けコストが高い場面で、ランダム抽出より効率がよい。ただし選択バイアスが入るため、評価用セットは別にランダムに確保する。
- ML例: 分類器の確信度が低い文書だけを人手判定に回し、golden setを拡充する。
- 12月の証明で重要: 人間のレビュー時間もコストである。HITLの対象を不確実な箇所に絞る設計は、「人手込みの総コスト」削減として証明に組み込める。

#### distribution shift（分布シフト）
学習/評価時と運用時でデータ分布が変わること。入力分布の変化（covariate shift）、ラベル比率の変化（label shift）、入力と正解の関係の変化（concept drift）等に分類される。過去の評価が将来を保証しなくなる主因。
- ML例: 12月のタスクは年末特有（棚卸し、締め処理）で、通常月のタスク分布と違う。
- 12月の証明で重要: 12月に測ったクレジット効率が1月以降も成り立つかは別問題。測定タスクの分布（種類・難易度・言語）を記録しておくことで、主張の適用範囲を正直に示せる。

### 6. ワークドエグザンプル: ML評価リポジトリの強制設計

想定: PythonのML評価リポジトリ。守りたいものは、①評価データ `data/eval/` とgolden setをエージェントに書き換えさせない、②危険コマンドを止める、③編集後はlintが自動でかかる、④コミットにtrailer（モデル・クレジット・評価セット版）を必須化する、⑤最終的にはCIが門番になる。以下は汎用で公開可能なサンプルであり、特定組織の内部情報は含まない。⚠️フックのJSONペイロード形式はharness/バージョンで変わりうるため、導入時に診断フックで実ペイロードを確認すること。

#### 6.1 リポジトリ構成

```text
repo/
├── AGENTS.md                        # 短い前提（散文）
├── .github/
│   ├── hooks/project-hooks.json     # Copilot用フック登録
│   ├── hooks/guard.py               # preToolUse: 危険操作の遮断
│   ├── hooks/after_edit.py          # postToolUse: lint + ログ
│   └── workflows/ci.yml             # CIゲート
├── .githooks/
│   ├── pre-commit                   # 評価データ変更・lint検査
│   └── commit-msg                   # trailer必須チェック
├── data/eval/                       # 読み取り専用（golden set含む）
└── src/ tests/ configs/
```

#### 6.2 AGENTS.md（短く保つ）

```markdown
# AGENTS.md
- Python 3.12 / uv / pytest。評価実行: `python -m eval.run --config configs/eval.yaml`
- `data/eval/` は読み取り専用。変更が必要な場合は作業を止めて人間に確認すること。
- 指標報告は全体＋slice別、nが小さい場合はWilson区間を併記すること。
- コミットには trailer（Model / AI-Credits / Eval-Set）を付けること。形式は .githooks/commit-msg 参照。
- 破ってはいけない境界はフックとCIでも強制される。フックに止められたら理由を読み、迂回しないこと。
```

最後の1行が重要で、「強制の存在と、止められたときの振る舞い」を散文で伝える。境界そのものは以下のコードが守る。

#### 6.3 Copilotフック登録 `.github/hooks/project-hooks.json`

```json
{
  "version": 1,
  "hooks": {
    "preToolUse": [
      { "type": "command", "bash": "python3 .github/hooks/guard.py", "timeoutSec": 10 }
    ],
    "postToolUse": [
      { "type": "command", "bash": "python3 .github/hooks/after_edit.py", "timeoutSec": 30 }
    ]
  }
}
```

#### 6.4 遮断フック `.github/hooks/guard.py`（preToolUse）

Copilot形式（`toolName`/`toolArgs`）とClaude互換形式（`tool_name`/`tool_input`）の両方を受ける防御的実装。判定はstdoutにJSON 1個だけ出す。

```python
#!/usr/bin/env python3
"""preToolUse guard: 危険コマンドと評価データ編集を止める。"""
import json
import re
import sys

DANGEROUS = [
    r"\brm\s+-[a-z]*r[a-z]*f\b",          # rm -rf 系
    r"\bgit\s+push\b.*--force",           # force push
    r"\bgit\s+reset\s+--hard\b",
    r"\bDROP\s+(TABLE|DATABASE)\b",
    r">\s*data/eval/",                    # リダイレクトで評価データへ書く
]
PROTECTED_PREFIXES = ("data/eval/",)


def deny(reason: str) -> None:
    print(json.dumps({
        "permissionDecision": "deny",
        "permissionDecisionReason": reason,
    }))
    sys.exit(0)


def main() -> None:
    event = json.load(sys.stdin)
    tool = event.get("toolName") or event.get("tool_name") or ""
    args = event.get("toolArgs") or event.get("tool_input") or {}
    if isinstance(args, str):  # 環境によりJSON文字列で来る場合への備え
        try:
            args = json.loads(args)
        except json.JSONDecodeError:
            args = {"command": args}

    command = str(args.get("command", ""))
    for pattern in DANGEROUS:
        if re.search(pattern, command, re.IGNORECASE):
            deny(f"危険なコマンドのためブロックしました: {command[:120]}。"
                 "安全な代替手段を使うか、人間に確認してください。")

    path = str(args.get("path") or args.get("file_path") or "")
    normalized = path.replace("\\", "/").lstrip("./")
    if tool.lower() in {"edit", "write", "create"} and \
            normalized.startswith(PROTECTED_PREFIXES):
        deny("data/eval/ は読み取り専用です（golden set保護）。"
             "変更が必要なら作業を止めて人間に確認してください。")

    print("{}")  # 判定なし: 通常の権限フローへ


if __name__ == "__main__":
    main()
```

注意: これは第一防衛線であり完全ではない（§1.5レシピA）。`python -c` 経由の書き込み等は文字列検査をすり抜ける。だからこそgitフックとCIで「結果」を検査する。

#### 6.5 編集後フック `.github/hooks/after_edit.py`（postToolUse）

```python
#!/usr/bin/env python3
"""postToolUse: .py 編集後に高速lintを回し、失敗だけをモデルへ返す。"""
import json
import subprocess
import sys


def main() -> None:
    event = json.load(sys.stdin)
    args = event.get("toolArgs") or event.get("tool_input") or {}
    if isinstance(args, str):
        try:
            args = json.loads(args)
        except json.JSONDecodeError:
            args = {}
    path = str(args.get("path") or args.get("file_path") or "")

    # 監査ログ: ツール名のみ記録（引数・結果は記録しない）
    tool = event.get("toolName") or event.get("tool_name") or "unknown"
    with open(".github/hooks/tool-use.log", "a", encoding="utf-8") as f:
        f.write(json.dumps({"tool": tool}) + "\n")

    if not path.endswith(".py"):
        print("{}")
        return
    result = subprocess.run(
        [sys.executable, "-m", "ruff", "check", path],
        capture_output=True, text=True, timeout=25,
    )
    if result.returncode != 0:
        print(json.dumps({
            "additionalContext": "ruff check が失敗しました。修正してください:\n"
                                 + result.stdout[:2000]
        }))
    else:
        print("{}")


if __name__ == "__main__":
    main()
```

`.github/hooks/tool-use.log` は `.gitignore` に入れる。出力は2000文字で切る（コンテキスト節約。§4.4）。

#### 6.6 VS Code側の承認設定（User settings.json）

```jsonc
{
  "chat.tools.terminal.autoApprove": {
    "python -m pytest tests/unit": true,
    "/^git (status|diff|log)\\b/": true,
    "git push": false,        // 必ず確認（拒否ではない）
    "pip install": false      // 依存追加は必ず確認
  }
}
```

#### 6.7 gitフック（人間・エージェント共通）

有効化: `git config core.hooksPath .githooks`（クローン後に1回。READMEに明記する）。

`.githooks/pre-commit`（評価データ変更の検出＋lint）:

```sh
#!/bin/sh
set -eu
# 評価データの変更は、明示的な許可環境変数がない限り止める
if git diff --cached --name-only | grep -q '^data/eval/'; then
  if [ "${ALLOW_EVAL_CHANGE:-}" != "1" ]; then
    echo "data/eval/ の変更が含まれています。golden set変更は人間レビュー必須です。" >&2
    echo "意図的な変更なら ALLOW_EVAL_CHANGE=1 git commit ... としてください。" >&2
    exit 1
  fi
fi
# stagedなPythonファイルにlint
files=$(git diff --cached --name-only --diff-filter=ACM | grep '\.py$' || true)
if [ -n "$files" ]; then
  # shellcheck disable=SC2086
  python3 -m ruff check $files
fi
```

`.githooks/commit-msg`（trailer必須チェック）:

```sh
#!/bin/sh
set -eu
msg_file="$1"
# mergeコミットは対象外
if grep -q '^Merge ' "$msg_file"; then exit 0; fi
missing=""
for key in Model AI-Credits Eval-Set; do
  if ! git interpret-trailers --parse < "$msg_file" | grep -qi "^$key:"; then
    missing="$missing $key"
  fi
done
if [ -n "$missing" ]; then
  echo "必須trailerが不足しています:$missing" >&2
  echo "例:" >&2
  echo "  Model: <使用モデルID または human>" >&2
  echo "  AI-Credits: <このコミットまでの概算クレジット。手作業なら 0>" >&2
  echo "  Eval-Set: golden-v3" >&2
  exit 1
fi
```

コミット例:

```text
fix(eval): slice別集計で空sliceを除外する

Model: <model-id>
AI-Credits: 142
Eval-Set: golden-v3
```

`git commit --trailer "Model: ..."` のように `--trailer` オプションで付けるのが確実（手で末尾に書くとtrailerブロックとして認識されないことがある）。クレジット数の取得方法は環境依存（Copilotの利用状況画面/レポート等）であり、フックで自動取得できる保証はない⚠️。まずは「自己申告＋後日レポートと照合」で始め、記録する習慣自体を強制するのが現実的である。

#### 6.8 CIゲート `.github/workflows/ci.yml`（最終防衛線）

```yaml
name: ci
on: [pull_request]
jobs:
  gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - name: Install (lint/test only)
        run: pip install ruff pytest
      - name: Lint
        run: python -m ruff check src tests
      - name: Unit tests
        run: python -m pytest tests/unit -q
      - name: Block eval-data changes without label
        env:
          GH_TOKEN: ${{ github.token }}
        run: |
          if git diff --name-only "origin/${{ github.base_ref }}...HEAD" | grep -q '^data/eval/'; then
            labels=$(gh pr view "${{ github.event.pull_request.number }}" --json labels -q '.labels[].name')
            echo "$labels" | grep -qx 'eval-data-change' || {
              echo "::error::data/eval/ の変更には eval-data-change ラベルと人間レビューが必要です"
              exit 1
            }
          fi
      - name: Check trailers on PR commits
        run: |
          for sha in $(git rev-list "origin/${{ github.base_ref }}..HEAD"); do
            msg=$(git log -1 --format=%B "$sha")
            case "$msg" in Merge\ *) continue;; esac
            for key in Model AI-Credits Eval-Set; do
              echo "$msg" | git interpret-trailers --parse | grep -qi "^$key:" || {
                echo "::error::commit $sha に trailer $key がありません"; exit 1; }
            done
          done
```

このCIをブランチ保護のrequired checkにすれば、`--no-verify` でローカルフックを飛ばしてもマージできない。ここまで来て初めて「強制」と呼べる。

#### 6.9 層の対応表（この設計の要点）

| ルール | AGENTS.md（散文） | preToolUse | gitフック | CI/ブランチ保護 |
|---|---|---|---|---|
| 評価データを書き換えない | 理由を説明 | 編集をdeny | コミットを止める | ラベルなしPRを落とす |
| 危険コマンド禁止 | 方針を説明 | deny | —（push前検査も可） | — |
| lintを通す | 手順を説明 | —（postで自動実行） | pre-commitで検査 | 必須チェック |
| trailerを付ける | 形式を説明 | — | commit-msgで検査 | 全コミット検査 |
| クレジットを記録する | 意義を説明 | ツール名ログ | trailer必須化 | trailer必須化 |

---

## Could not verify / 注意点

- **VS Code Hooksの正確なGA状況**: GitHub公式は「VS Codeではpublic preview」と明記（2026-12-17閲覧）。一方VS Code公式ページはpreview表記が弱く、harness統合が進行中。バージョンにより挙動が変わるため、導入時は診断フック（ツール名だけログする）から検証すること。
- **prompt filesの廃止時期（2027-02）**: 複数の二次情報が一致するが、公式の廃止告知そのものは未確認⚠️。新規作成をSkillsに寄せる判断は安全側として妥当。
- **エージェントが指示を無視する研究の数値**（20,574セッション、67%、36.2%等）: 二次要約経由で原典未読⚠️。方向性は公式設計思想と一致するが、引用する場合は原典確認が必要。
- **Skillsのコスト数値**（約100トークン、5,000トークン推奨）: Anthropic公称値の二次要約。Copilotでの実測値ではない⚠️。
- **Copilot CLI固有のdenyルール記法**: 本調査では公式に確認できなかったため、本レポートでは「VS Codeのask規則＋preToolUseフックdeny＋サンドボックス」で構成し、CLI固有記法を推測で書いていない。CLI中心の運用なら公式リファレンスで権限設定を確認すること。
- **クレジット数の自動取得**: コミット単位のAI Creditsをフックから機械取得する方法は確認できなかった⚠️。trailerは当面自己申告＋利用レポート照合が現実解。
- **Microsoft 365 Copilotのフック**: 開発者向けの相当機構は確認できず。本レポートのHooksはGitHub Copilot/Claude Code等のコーディングエージェントの話である。
- 価格・プラン・モデル単価は変動する。金額の主張には公式pricingページの確認日を添えること。

## Sources

公式（2026-12-17閲覧）:
- GitHub Docs, Hooks for GitHub Copilot: https://docs.github.com/en/copilot/concepts/customizations/hooks
- GitHub Docs, GitHub Copilot hooks reference: https://docs.github.com/en/copilot/reference/hooks-reference
- VS Code Docs, Configure agent hooks: https://code.visualstudio.com/docs/agent-customization/hooks
- VS Code Docs, Manage approvals and permissions: https://code.visualstudio.com/docs/agents/run/approvals
- VS Code Docs, AI settings reference: https://code.visualstudio.com/docs/agents/reference/ai-settings
- Claude Code Docs, Hooks reference: https://code.claude.com/docs/en/hooks
- Claude Code Docs, Automate actions with hooks: https://code.claude.com/docs/en/hooks-guide
- Claude Code Docs, Configure permissions: https://code.claude.com/docs/en/permissions
- Anthropic, Effective context engineering for AI agents (2025-09): https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
- GitHub Docs, Models and pricing for GitHub Copilot: https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing
- GitHub Docs, cloud agentへのリソースアクセス/MCPポリシー: https://docs.github.com/en/copilot/tutorials/cloud-agent/give-access-to-resources
- GitHub Docs, agent firewall: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-the-firewall
- Chroma, Context Rot (2025-07-14): https://research.trychroma.com/context-rot

実践記事・二次解説（2026-12-17閲覧）:
- Zenn (Microsoft), Skills？MCP？インストラクション？: https://zenn.dev/microsoft/articles/91e88d7914e5bc?redirected=1
- Zenn, GitHub Copilot カスタマイズ機能の全体像と使い分け: https://zenn.dev/iwatos/articles/55aed4f8c6d39d
- Zenn, Claude Codeのhooksで危険コマンドを自動ブロックする: https://zenn.dev/seeda_yuto/articles/claude-code-hooks-practical-guide
- Qiita, Claude Code の hooks で自動チェックを仕込む (2026-09-01): https://qiita.com/Akinori901/items/1abf2a5d1360673ab2d2
- Qiita, Claude Code Hooks完全ガイド (2026-03-15): https://qiita.com/long-910/items/fbdffe47bc5756402134
- Kipt, GitHub Copilot hooks (2026-12-11確認と明記): https://kipt.me/guides/copilot-hooks
- 指示無視に関する二次要約: https://docs.plannotator.ai/learn/ai-development/how-to-test-ai-agent-instructions
- Skills段階的開示の二次要約: https://www.utilix.tech/blog/agent-skills-skill-md-progressive-disclosure
