# 骨格行動認識 — ロードマップと知識集約

骨格情報（関節座標の時系列）をもとにした行動認識について、
「やりたいこと全部」を1か所にまとめた入口。
中心モデルは Ta-CNN（Topology-aware CNN）。
GitHubでも、MS Copilot / GitHub Copilotに読ませても
そのまま使えるよう、Markdownと相対リンクだけで構成する。

作成開始：2026-12-27。公開リポジトリのため、
業務の具体的内容・数値、勤務先を特定できる情報は入れない。
一般論・公開論文の知見・自分で考えた仮説として書く。

![パイプライン図](pipeline.svg)

## やりたいこと（全体像）

1. **Ta-CNNを最適化して精度を上げる。**
   学習方法、データセットの作り方、入力表現、Augmentationを
   順番に詰める。
2. **検証方法と説得力を身につける。**
   「精度が上がった」ではなく「疑いを先に潰した記録」で
   説明できるようになる。コードにテストを組み込む。
3. **AI時代のコーディングと向き合う。**
   AIの生成量に圧倒されず、境界とテストで支配し、
   自分の言葉で説明できる範囲を広げる。
4. **勉強を実験とセットで進める。**
   知識量ではなく判断の質を上げる。後回しリストを守る。
5. **Rustを第2言語として小さく育てる。**
   学習はPython、推論・デプロイはRustという分担で、
   軽量モデルを製品に届ける軸を太くする（[16](16-career-and-rust.md)）。

## 結論を先に（いまの見立て）

1. **精度の天井はモデルより入力品質で決まることが多い。**
   骨格推定のノイズ・欠損・視点の偏りが残ったまま
   モデルだけ大きくしても伸びは鈍る。
2. **Ta-CNNは「小さいのに強い」位置づけ。**
   NTU RGB+D X-Sub 88.8%、0.53M params、0.08 GFLOPs（論文値）。
   最新GCN系（93%前後）とは精度差があるが計算量は桁違いに小さい。
   カメラ搭載を狙うなら土台として妥当。
3. **伸びしろの順番（仮説）**
   データの質と分割の正しさ ＞ Augmentation ＞ 入力表現
   （bone / motion / 角度 / 信頼度）＞ 学習レシピ
   ＞ モデル微改変 ＞ 大型モデルへの置換。
4. **評価と検証を先に固める。**
   分割、条件別内訳、seed違い、テストがないと
   改善が本物か判定できない。説得力はここから生まれる。

## ロードマップ（3か月）

詳細は [00-study-roadmap.md](00-study-roadmap.md)。

### フェーズ1（1か月目）：判定基盤と検証

- 評価設計：被写体・セッション単位分割、条件別評価（[08](08-evaluation-error-analysis.md)）
- 統計の最低限：平均±sd、差があると言えるかの判定
- 誤り分析：誤りを分類して数え、主因を特定する
- テストの型：評価指標と分割のテストを書く（[15](15-verification-and-coding.md)）
- 実験記録の型を環境に組み込む（[12](12-experiment-plan.md)）

到達条件：結果を見て「本物の改善か、ノイズか、条件依存か」を
根拠付きで言える。

### フェーズ2（2か月目）：入力とデータ

- 骨格品質：信頼度、欠損、平滑化のablation（[05](05-data-engineering.md)）
- 正規化と入力表現の比較（[01](01-overview.md)、[05](05-data-engineering.md)）
- Augmentationを1つずつ検証（[06](06-augmentation.md)）
- データのカバレッジ表を作り、空白を特定（[05](05-data-engineering.md)、[11](11-sports-swing.md)）

到達条件：「上がらない理由はデータ側かモデル側か」を
誤り内訳から切り分けて言える。

### フェーズ3（3か月目）：モデルと比較

- Ta-CNN再精読と自分の言葉での図解（[02](02-ta-cnn.md)）
- 軽量GCNとの同条件比較（[03](03-model-zoo.md)、[13](13-cnn-progress.md)）
- 学習レシピのablation（[07](07-training-recipes.md)）
- 蒸留と軽量化、レイテンシ実測（[07](07-training-recipes.md)、[10](10-lightweight-deployment.md)）

到達条件：「なぜこの構成なのか」を計算量・精度・
デプロイ制約の3点で説明できる。

### 後回し（今はやらない）

- 最新モデルの網羅追跡、証明の追跡、NLP深掘り、資格の並行開始。
- Transformer / PoseC3D / 自己教師あり / Mambaは
  必要になった時点で着手する。

## 精度向上の優先順位

詳細は [09-accuracy-ideas-backlog.md](09-accuracy-ideas-backlog.md)、
実験の順番は [12-experiment-plan.md](12-experiment-plan.md)。

| 優先 | やること | 仮説 |
|---|---|---|
| P0 | 分割と評価の固定、誤り分析 | 判定基盤がないと改善が分からない |
| P0 | 骨格品質の前処理、正規化見直し | 入力品質が天井を決めている |
| P1 | 関節dropout、幾何・時間Aug | 欠損・視点・速度への頑健化 |
| P1 | bone / 角度 / 信頼度の入力追加 | 座標だけでは形が取りにくい |
| P1 | 学習レシピ標準化、TTA | レシピ不足で損している可能性 |
| P2 | multi-stream、時間モデリング、不均衡対策 | 表現とフェーズ構造の補完 |
| P2 | 事前学習、転移 | ラベル不足を補う |
| P3 | 蒸留、モデル置換、物体情報融合、データ拡大 | 大きい手。必要性を見てから |

## 検証とコーディングの約束

詳細は [15-verification-and-coding.md](15-verification-and-coding.md)。

- 仮説を先に書く。1実験1変更。seed違い3回以上、平均±sd。
- 条件別に割り、誤りを見せ、限界を書く。
- テストは5種類：shape・値域、不変条件、ゴールデン、
  データ、過学習。まず評価指標と分割から。
- AIのコードは1ファイル・1機能ずつ小さく受け取る。
  検証方法が思いつかないコードは受け取らない。
- 核心部分（評価指標、分割、前処理の要）は自分の手で書くか
  行単位で読み直す。周辺はAIに任せてよい。
- 週1回、説明メモを書く：
  「分かったこと、判断したこと、まだ分からないこと」。

## 資料一覧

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
| [16-career-and-rust.md](16-career-and-rust.md) | キャリアの進め方とRustの位置づけ |
| [17-rust-learning-plan.md](17-rust-learning-plan.md) | Rust学習計画：保証範囲とスキル水準 |
| [COPILOT.md](COPILOT.md) | MS Copilot / GitHub Copilotに読ませるための文脈と指示 |
| [references.md](references.md) | 出典一覧 |

## 読み方

| 時間 | 読む順 |
|---|---|
| 30分 | このREADME → [02](02-ta-cnn.md) → [09](09-accuracy-ideas-backlog.md)のP0〜P1 |
| 2時間 | [01](01-overview.md) → [02](02-ta-cnn.md) → [08](08-evaluation-error-analysis.md) → [12](12-experiment-plan.md) → [15](15-verification-and-coding.md) |
| 深掘り | テーマごとに [03](03-model-zoo.md)〜[07](07-training-recipes.md)、[10](10-lightweight-deployment.md)、[11](11-sports-swing.md)、[13](13-cnn-progress.md) |

## 運用ルール

- 新しい論文を読んだら [03](03-model-zoo.md) の表に1行足し、
  使えそうな要素を [09](09-accuracy-ideas-backlog.md) に仮説として入れる。
- 実験をしたら [12](12-experiment-plan.md) の行列に結果を書き、
  「効いた／効かなかった／条件付き」を明記する。
- 数値は必ず出典か測定条件を添える。未確認は未確認と書く。
- 業務の具体的内容・数値、勤務先を特定できる情報、
  他人の名前は入れない。
