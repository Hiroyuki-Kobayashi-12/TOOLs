# 13 CNNベース骨格行動認識の進展

> **このファイルの結論**
> CNNベースの進展はあるが、座標直接入力の軽量CNN（Ta-CNN系譜）とヒートマップ＋3D-CNN（PoseC3D系譜）に分かれる。
> 精度競争の主戦場は後者とGCN / Transformer系で、計算量条件がTa-CNNとは桁違いに異なる。
> 実用上は軽量GCNにCNNの軽量化技法を持ち込む流れが一番参考になる。

2026-12-27時点の調査メモ。数値は各論文の報告値で、
stream数・clip数・アンサンブル条件は手法ごとに異なる。

## 系統1：座標直接入力の軽量CNN（Ta-CNNの系譜）

- HCN（2018）→ VA-CNN（2019、視点適応）
  → Ta-CNN（AAAI 2022、CAG/VAG/SkeletonMix）。
- Ta-CNN以降、この系統でNTUの精度を大きく更新した
  代表作は見当たらない。研究の重心はGCN系と
  Transformer系に移り、座標CNNは
  「軽量・実装容易」という実用価値で残っている。
- つまり Ta-CNN はこの系統の到達点に近く、
  伸ばすなら自前で要素を足す（[09 精度向上アイデア集](09-accuracy-ideas-backlog.md)）か、
  他系統の要素を移植する形になる。

## 系統2：ヒートマップ＋3D-CNN（PoseC3Dの系譜）

関節座標を2Dヒートマップに描き、時間方向に積んで
3D-CNN（SlowOnly等）で読む方式。

- **PoseC3D / PoseConv3D**（CVPR 2022）
  NTU60 X-Sub 94.1%（joint+limbアンサンブル、10-clip）。
  骨格推定ノイズに強く、クロスデータセット汎化も良いと報告。
  ただし計算量は大きい（SlowOnly-R50系で十数GFLOPs級）。
- **TCTE-Net**（2023）
  PoseC3D系の骨格に、Temporal-Channel Focusと
  Dynamic Channel Topology Attentionを追加。
  NTU60 X-Sub 93.8%、NTU120 X-Sub 86.6% / X-Set 89.9%、
  FineGYM 93.8%（論文値。stream数・clip数の条件は原論文で要確認）。
  「CNNでトポロジーを学ぶ」という問題意識はTa-CNNと共通だが、
  入力はヒートマップ、骨格はSlowOnly 3D-CNN。
- 以降もCBAM等の注意追加、RGB融合で精度を積む研究が続く。

注意：この系統の精度は
「高品質な2D骨格推定＋大きい3D-CNN＋アンサンブル＋多clip評価」
が前提のことが多く、Ta-CNN（0.53M params、0.08 GFLOPs）と
同条件の比較ではない。カメラ搭載の計算量制約では
そのままは使えないことが多い。

## 系統3：GCNにCNNの軽量化技法を持ち込む流れ

境界が曖昧になっている領域。実用上はここが一番参考になる。

- **Shift-GCN / Shift-GCN++**：シフト演算で軽量化。
- **EfficientGCN**：CNNの効率化設計をGCNへ移植。
- **LA-SGCN**（2023）：注意付きShift-GCN、
  0.46M params、2.8 GFLOPs、NTU60 X-Sub 90.5%（論文値。stream条件は原論文で要確認）。
  Ta-CNNと同規模のパラメータで精度は上。
  ただしGFLOPsはTa-CNNより大きい。
- **ASTM-Net**（2025）等、軽量GCNの改良は継続中。

読み方：「純CNN vs GCN」の二択ではなく、
軽量演算（shift、depthwise、group conv）＋注意＋
トポロジー学習をどう組み合わせるかが現在の設計空間。

## 系統4：Mamba等の新系列モデル（CNNではないが近接）

- TSkel-Mamba（2025）、Gamba（CVPR 2026）など、
  状態空間モデルで時間方向を効率よく読む研究が増加。
- 長い系列・ストリーミング推論では将来の候補。
  ただし実装・デプロイの成熟度はCNN/GCNに劣る。

## 自分たちへの含意（考察）

1. Ta-CNNを土台にする判断は今も妥当。
   座標CNN系統の到達点であり、計算量の小ささは別格。
2. 精度をさらに取りに行くなら候補は3つ。
   - Ta-CNNに要素追加（bone/角度/信頼度、時間multi-scale、
     注意追加）。低コスト。
   - 軽量GCN（Shift系）との比較実験。
     同規模パラメータで精度差が出るか実測する価値がある。
   - 教師モデル（大きいGCN/Transformer）からの蒸留。
3. PoseC3D系は精度の上限確認・教師候補としては有用だが、
   ヒートマップ生成＋3D-CNNの計算量が
   カメラ搭載制約に合うか先に見積もること。
4. 論文数値は条件（stream数、clip数、アンサンブル、
   骨格推定器）で大きく変わる。比較表を読むときは
   条件を必ずそろえる。

## 出典

- Ta-CNN: https://arxiv.org/abs/2112.04178
- PoseC3D: http://arxiv.org/pdf/2104.13586v1
- TCTE-Net: https://arxiv.org/abs/2302.12967
- LA-SGCN等の数値は検索結果に基づく。引用前に原論文で再確認すること。
