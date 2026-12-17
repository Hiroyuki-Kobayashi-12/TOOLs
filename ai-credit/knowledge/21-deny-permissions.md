> このファイルは単体で読める解説メモです（2026-12-17調査、公式ドキュメント中心）。知らない用語は24-glossary.mdを参照してください。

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
