> このファイルは単体で読める解説メモです（2026-12-17調査、公式ドキュメント中心）。知らない用語は24-glossary.mdを参照してください。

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
