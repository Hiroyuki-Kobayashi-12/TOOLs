> このファイルは単体で読める知識メモです。出典と日付は本文中にあります。価格など変動する数値は使う直前に公式で再確認してください。

## 検証できなかったこと／不確実性

- モデル価格・含みクレジット・Fusion割引（2026-12-31まで）・プロモ価格は変動が速く、本レポートは2026-12-17時点の公式価格表と、公式ページ確認日を明記した二次集計に依存する。組織プランのプール運用やユーザー別予算の詳細は契約形態で異なる可能性がある。
- 「10,000クレジット」の出所（個人枠か組織プールか、追加購入か）は不明なため、$100換算とプラン比較で位置づけた。実際の上限・予算設定は管理者確認が必要。
- プロンプト／コミット単位のクレジット追跡は公式に「通常できない」とされており、台帳は差分記録＋概算配分が前提。CLI `/usage` 等の粒度は表面（IDE/CLI/cloud）で異なる。
- 生産性研究はいずれも2022–2025年初頭のツール世代が対象で、2026年末のエージェント性能にはそのまま外挿できない。METR追試（2026）の最終結論も未確定。
- AGENTS.md 研究は対象エージェント・タスクが限られ、Copilot固有の効果量ではない。
- 骨格行動認識の論文は要旨レベルの確認であり、精度数値の再現性は未検証。

## 出典一覧

**公式（2026-12-17取得）**
- GitHub Docs, Models and pricing for GitHub Copilot. https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing?format=full
- GitHub Docs, Optimizing your AI usage to maximize efficiency and reduce cost. https://docs.github.com/en/copilot/tutorials/optimize-ai-usage
- GitHub Docs, Monitoring your GitHub AI Credits usage. https://docs.github.com/en/copilot/how-tos/manage-and-track-spending/monitor-ai-usage
- GitHub Docs, Best practices for using GitHub Copilot to work on tasks. https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results
- GitHub Docs, Prompt files for GitHub Copilot. https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-files
- GitHub Docs, Adding repository custom instructions in your IDE. https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide
- GitHub Docs, Setting an AI credit session limit in Copilot CLI. https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit
- GitHub Blog, How to write a great agents.md (2,500+ repositories). https://blog.github.com/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/

**論文・実証研究**
- Peng et al. (2023). The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. arXiv:2302.06590. https://arxiv.org/abs/2302.06590
- Cui et al. (2026). The Effects of Generative AI on High-Skilled Work. Management Science. https://doi.org/10.1287%2Fmnsc.2025.00535
- Becker et al. / METR (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. arXiv:2507.09089.
- DORA (2024) Accelerate State of DevOps; DORA (2025) State of AI-assisted Software Development（二次要約経由で数値確認）.
- GitClear (2025). AI Copilot Code Quality. https://gitclear-public.s3.us-west-2.amazonaws.com/GitClear-AI-Copilot-Code-Quality-2025.pdf
- Lulla et al. (2026). On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents. arXiv:2601.20404. https://arxiv.org/abs/2601.20404
- Gloaguen et al. (2026). Evaluating AGENTS.md. arXiv:2602.11988（二次要約経由）.
- Chan et al. (2024). MLE-bench. arXiv:2410.07095.
- Jiang et al. (2025). AIDE: AI-Driven Exploration in the Space of Code. arXiv:2502.13138. https://arxiv.org/abs/2502.13138
- Jing et al. (2025). DSBench. ICLR 2025, arXiv:2409.07703. https://arxiv.org/html/2409.07703
- Rodrigues et al. (2026). When Is an LLM Worth It for Hyperparameter Optimization? arXiv:2606.21641. http://arxiv.org/abs/2606.21641v2
- Eyuboglu et al. (2022). Domino. ICLR 2022, arXiv:2203.14960. http://arxiv.org/abs/2203.14960?context=cs
- Bouthillier et al. (2021). Accounting for Variance in Machine Learning Benchmarks. MLSys, arXiv:2103.03098.
- Kapoor & Narayanan (2023). Leakage and the reproducibility crisis in ML-based science. Patterns. https://pmc.ncbi.nlm.nih.gov:443/articles/PMC10499856/
- Koh et al. (2021). WILDS. ICML 2021. http://proceedings.mlr.press/v139/koh21a/koh21a.pdf
- Northcutt, Jiang & Chuang (2021). Confident Learning. JAIR 70. https://arxiv.org/html/1911.00068v2
- Ash et al. (2020). BADGE. ICLR 2020, arXiv:1906.03671. https://arxiv.org/pdf/1906.03671

**二次集計（公式確認日明記のあるもの、課金移行の裏付け）**
- https://kitdev.ai/guides/github-copilot-pricing-2026/ （2026-12-13公式確認と明記）
- https://www.clearly.sh/blog/github-copilot-premium-requests-ai-credits-explained-2026 （2026-12-09確認と明記）
