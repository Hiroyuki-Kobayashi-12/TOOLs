# 骨格行動認識 — 知識集約

骨格情報（関節座標の時系列）をもとにした行動認識について、
論文・手法・データ・学習・評価・軽量化を集約する場所。
中心モデルは Ta-CNN（Topology-aware CNN）で、
「精度を上げるために次に何を試すか」を決める材料として使う。

作成開始：2026-12-27。公開リポジトリのため、
業務の具体的内容・数値、勤務先を特定できる情報は入れない。
一般論・公開論文の知見・自分で考えた仮説として書く。

![パイプライン図](pipeline.svg)

## 結論を先に（いまの見立て）

1. **精度の天井はモデルより入力品質で決まることが多い。**
   骨格推定のノイズ・欠損・視点の偏りが残ったまま
   モデルだけ大きくしても伸びは鈍る。
   前処理（正規化・平滑化・信頼度の活用）と
   欠損に強い学習（関節dropout等）が先。
2. **Ta-CNNは「小さいのに強い」位置づけ。**
   NTU RGB+D X-Sub 88.8%、0.53M params、0.08 GFLOPs
   （論文値）。GCN系の最新（93%前後、数M〜十数M params、
   multi-stream）とは精度差があるが、計算量は桁違いに小さい。
   カメラ搭載を狙うなら Ta-CNN 系を土台に、
   multi-stream化・蒸留・入力表現の追加で詰めるのが現実的。
3. **伸びしろの順番（仮説）**
   データの質と分割の正しさ ＞ Augmentation ＞ 入力表現
   （bone / motion / 角度）＞ 学習レシピ ＞ モデル微改変
   ＞ 大型モデルへの置換。
   詳細は [09-accuracy-ideas-backlog.md](09-accuracy-ideas-backlog.md)。
4. **評価を先に固める。**
   被写体・セッション単位の分割、クラス別・条件別の内訳、
   信頼区間（seed違い）がないと、改善が本物か判定できない。

## ファイル一覧

| ファイル | 中身 |
|---|---|
| [00-study-roadmap.md](00-study-roadmap.md) | 勉強ロードマップ：3か月の進め方と後回しリスト |
| [01-overview.md](01-overview.md) | 全体像：タスク定義、入力表現、手法の分類 |
| [02-ta-cnn.md](02-ta-cnn.md) | Ta-CNN精読：CAG / VAG / SkeletonMix、数値、弱点、改変案 |
| [03-model-zoo.md](03-model-zoo.md) | モデル系譜と精度・計算量の比較表 |
| [04-datasets.md](04-datasets.md) | 公開データセットと転移学習への使い道 |
| [05-data-engineering.md](05-data-engineering.md) | データセットの作り方、分割、骨格品質管理 |
| [06-augmentation.md](06-augmentation.md) | Augmentation網羅と効く／壊す条件 |
| [07-training-recipes.md](07-training-recipes.md) | 学習レシピの推奨値と根拠 |
| [08-evaluation-error-analysis.md](08-evaluation-error-analysis.md) | 評価設計と誤り分析の型 |
| [09-accuracy-ideas-backlog.md](09-accuracy-ideas-backlog.md) | 精度向上アイデア集（優先度・仮説・コスト付き） |
| [10-lightweight-deployment.md](10-lightweight-deployment.md) | 軽量化・ONNX・カメラ搭載の考え方 |
| [11-sports-swing.md](11-sports-swing.md) | スポーツ動作（スイング等）特有の論点 |
| [12-experiment-plan.md](12-experiment-plan.md) | 実験計画：ablation行列と進め方 |
| [13-cnn-progress.md](13-cnn-progress.md) | CNNベースの進展：座標CNN／ヒートマップ3D-CNN／軽量GCN |
| [14-glossary.md](14-glossary.md) | 用語集 |
| [15-verification-and-coding.md](15-verification-and-coding.md) | 検証・信頼性・説得力とAI時代のコーディング |
| [references.md](references.md) | 出典一覧 |

## 使い方

- 新しい論文を読んだら、まず 03 の表に1行足し、
  使えそうな要素を 09 のバックログに仮説として入れる。
- 実験をしたら 12 の行列に結果を書き、
  「効いた／効かなかった／条件付き」を明記する。
- 数値は必ず出典か測定条件を添える。未確認は未確認と書く。
