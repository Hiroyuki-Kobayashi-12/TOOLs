> このファイルは単体で読める解説メモです（2026-12-17調査、公式ドキュメント中心）。知らない用語は24-glossary.mdを参照してください。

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
