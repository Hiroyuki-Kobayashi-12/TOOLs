> このファイルは単体で読める知識メモです。出典と日付は本文中にあります。価格など変動する数値は使う直前に公式で再確認してください。

## 6. （補足）骨格ベース行動認識／効率的CNNの最近の論文 (b、概要のみ)

主眼ではないため方向性のみ。いずれも「軽量化しても精度を保つ」設計が主題で、評価時はパラメータ数・FLOPs・FPSと精度のトレードオフ表を固定評価セットで作ることが重要 (c)。

- Lightweight Multiscale Spatio-Temporal GCN (LMSTGCN), Big Data Mining and Analytics 2025（DOI 10.26599/bdma.2024.9020095） https://doaj.org/article/f8a4eb0e6df34a72904c3f68ed2cdca3 : チャネル分割による多階層空間GCN＋膨張畳み込みの時間TCN＋時空間位置注意。公開3データセットで有効性を主張。
- Factorized 3D-CNN for Real-Time Fall Detection and Action Recognition on Embedded System, IEEE Access 2024（DOI 10.1109/ACCESS.2024.3443618）: 2D畳み込み（空間）＋1D畳み込み（時間）に分解し、組込み向けに軽量化。
- Key Frame-Based Skeleton Extraction for Lightweight HAR Networks, Informatica 2025 https://informatica.vu.lt/journal/INFORMATICA/article/1394/text : キーフレーム抽出＋軽量CNN、625 FPSを主張。UTKinect-Action3D / Florence-3D 等で評価。
- 注意 (c): 小規模データセット（UTKinect等）での高精度は過適合・分割依存の疑いが強く、自前評価セットでのスライス別・条件別評価なしに採用判断しないこと。

---
