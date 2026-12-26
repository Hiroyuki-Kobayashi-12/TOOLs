# 03 モデル動物園（骨格行動認識）

> **このファイルの結論**
> 精度の主流はGCN系とTransformer系で、NTU60 X-Sub 93%前後は4-streamアンサンブル前提の数値。
> 単一streamでは3〜5pt下がるため、stream数をそろえない比較は意味を持たない。
> 軽量・移植性ではTa-CNN、精度最優先ではBlockGCN / SkateFormer系が候補。

骨格情報から行動を分類するモデルの系譜と代表手法のメモ。
精度は公開ベンチマーク NTU RGB+D 60 / 120 の top-1 accuracy（%）。
**stream 数で精度が大きく変わる**ので、比較するときは必ず stream 数をそろえる。

- J = joint（関節座標）、B = bone（骨ベクトル）、JM = joint motion（関節の時間差分）、BM = bone motion
- 1s = J のみ、2s = J+B、4s = J+B+JM+BM、6s = 追加モダリティ含むアンサンブル（論文ごとに定義が異なる）
- X-Sub = Cross-Subject、X-View = Cross-View、X-Set = Cross-Setup（[04-datasets.md](04-datasets.md) 参照）

## 1. 系譜の全体像

| 年 | モデル | 一言でいうと | 何を解決したか |
|---|---|---|---|
| 2018 | HCN | CNNで関節の共起を階層集約 | 手設計特徴→end-to-end CNN |
| 2018 | ST-GCN | 骨格を時空間グラフにしてGCN | グラフ構造を直接モデル化 |
| 2019 | 2s-AGCN | 隣接行列を学習可能に＋bone stream | 固定トポロジーの限界 |
| 2020 | MS-G3D | 空間と時間を分けない3Dグラフ畳み込み＋マルチスケール | 時空間分離の限界 |
| 2021 | CTR-GCN | チャネルごとにトポロジーを精錬 | 全チャネル共通トポロジーの限界 |
| 2022 | InfoGCN | 情報ボトルネック＋attentionでトポロジー推定 | ノイズに強い表現学習 |
| 2022 | Ta-CNN | 純CNNでトポロジーを扱う | GCNでなくてもよい、軽量化 |
| 2023 | HD-GCN | 関節を階層分解したグラフ | 近距離・遠距離の両立 |
| 2024 | BlockGCN | トポロジー認識の再定義（骨の距離表現） | 特徴の減衰（data attenuation） |
| 2024 | SkateFormer | 骨格・時間の分割attention Transformer | GCNの受容野の限界 |
| 2025 | ProtoGCN | プロトタイプでトポロジーと特徴を分離 | 過学習・汎化 |
| 2023〜 | MotionBERT / SkeletonMAE | 自己教師あり事前学習 | ラベル不足 |

## 2. 精度比較表（NTU60 / NTU120）

出典の異なる表では stream 定義や前処理が違うため、数値は目安。
同じ行の中でも出典が混ざる場合は注記した。

| モデル | 発表 | stream | NTU60 X-Sub | NTU60 X-View | NTU120 X-Sub | NTU120 X-Set | 出典 |
|---|---|---|---|---|---|---|---|
| ST-GCN | AAAI 2018 | J（1s） | 81.5 | 88.3 | 70.7 | 73.2 | [1] |
| HCN | IJCAI 2018 | J相当 | 86.5 | 91.1 | 未確認 | 未確認 | [2] |
| 2s-AGCN | CVPR 2019 | 2s | 88.5 | 95.1 | 82.5 | 84.2 | [1] |
| MS-G3D | CVPR 2020 | 2s〜4s※ | 91.5 | 96.2 | 86.9 | 88.4 | [1] |
| Ta-CNN | AAAI 2022 | 単体（骨格+motion融合）※ | 88.8 | 93.6 | 82.4 | 84.0 | [3] |
| CTR-GCN | ICCV 2021 | 4s | 92.4 | 96.8 | 88.9 | 90.6 | [1] |
| InfoGCN | CVPR 2022 | 4s | 92.7 | 96.9 | 89.4 | 90.7 | [4] |
| InfoGCN | CVPR 2022 | 6s | 93.0 | 97.1 | 89.8 | 91.2 | [5] |
| HD-GCN | ICCV 2023 | 4s相当※ | 93.0 | 97.0 | 89.8 | 91.2 | [4] |
| HD-GCN | ICCV 2023 | 6s | 93.4 | 97.2 | 90.1 | 91.6 | [5] |
| BlockGCN | CVPR 2024 | 4s | 93.1 | 97.0 | 90.3 | 91.5 | [4] |
| SkateFormer | ECCV 2024 | 4s | 93.5 | 97.8 | 89.8 | 91.4 | [6] |
| ProtoGCN | CVPR 2025 | 未確認※ | 93.8 | 97.8 | 90.9 | 92.2 | [6] |

表の読み方（条件の注記）：

- MS-G3D の表の値は4-stream条件。
- Ta-CNN は joint と motion をネットワーク内部で融合する方式で、
  GCN系の stream 数と単純比較できない。
  4モダリティアンサンブル値は NTU60 90.4 / 94.8、NTU120 85.4 / 86.8
  （SkateFormer論文の比較表による）。表の値は単体モデルのもの。
- HD-GCN の 4s は J+B+J'+B'（プライムは別表現）とする出典がある。
- ProtoGCN は出典により 93.5/97.5/90.4/91.9（4s）と書かれる場合もあり、
  stream 条件の詳細は未確認。原論文で要確認。

単一stream（Jのみ）の目安（NTU120 X-Sub）：
CTR-GCN 84.9、InfoGCN 85.1、HD-GCN 85.7、BlockGCN 86.9 [7]。
**stream を増やすだけで +3〜5pt 程度上がる**ことが分かる。
実運用で単一モデル・単一streamしか使えない場合は、この差を前提に評価する。

## 3. GCN系

### ST-GCN（2018）

- 核心：関節をノード、骨をエッジとする空間グラフ＋同一関節の時間エッジで
  時空間グラフを作り、グラフ畳み込み（空間）と時間畳み込みを交互に積む。
  空間分割は重心からの距離で3分割（spatial configuration partitioning）。
- 長所：骨格構造をそのまま使える。後続研究の共通土台。
- 短所：トポロジーが固定。遠い関節同士の関係は層を重ねないと届かない。
  精度は現在の水準から見ると低い。
- 計算量感：パラメータ約3.1M（出典により差あり、未確認の部分を含む）。

### 2s-AGCN（2019）

- 核心：隣接行列を「固定＋学習可能＋データ依存attention」の3つに分解して
  end-to-endに学習。joint stream と bone stream の2stream融合を定番化した。
- 長所：固定グラフの制約を緩め、大幅に精度向上。bone情報の有効性を示した。
- 短所：学習トポロジーは全チャネル共通。2stream分の計算・学習コスト。
- 計算量感：1streamあたり約1.4Mパラメータ級、2streamで約2倍（目安、未確認）。

### MS-G3D（2020）

- 核心：空間GCNと時間TCNを分離せず、時空間をまたぐ3Dグラフ畳み込み（G3D）と
  マルチスケール集約。離れた関節・時刻の関係を直接つなぐ。
- 長所：時空間の相関を直接モデル化でき精度が高い。
- 短所：計算量が大きい（後続論文では約24 GFLOPs級と引用されることがある。
  条件により異なるため未確認）。軽量化が課題になった。
- 計算量感：パラメータ約3.2M/stream級（目安）。

### CTR-GCN（2021）

- 核心：チャネルごとに異なるトポロジーを学習する
  Channel-wise Topology Refinement。特徴の種類ごとに「どの関節とつながるか」を変える。
  時間方向はマルチスケールTCN（MS-TCN）。
- 長所：少ないパラメータ増で表現力が上がる。実装・再現の土台として広く使われる。
- 短所：4stream前提の精度報告が多く、単一streamでは差が縮む。
- 計算量感：約1.46Mパラメータ/stream、約1.97 GFLOPs/stream（NTU120条件）[7]。

### InfoGCN（2022）

- 核心：情報ボトルネック原理で「行動に必要な情報だけ残す」表現を学習し、
  attentionで内在トポロジーを推定。補助損失で汎化を狙う。
- 長所：ノイズや見た目の差に強い表現。6streamで当時の最高水準。
- 短所：補助損失・ハイパラが増え、学習の調整がやや複雑。
- 計算量感：約1.6Mパラメータ/stream、約1.7〜1.84 GFLOPs/stream [4][7]。

### HD-GCN（2023）

- 核心：各関節を複数の集合に分解する階層分解グラフ（HD-Graph）で、
  近い関節と遠い関節の両方への辺を明示的に作る。attentionで階層集約。
- 長所：局所と大域の両立。単一streamでも強い。
- 短所：グラフ構築が複雑で、関節定義が変わると再設計が要る。
- 計算量感：約1.7Mパラメータ/stream、約1.6〜1.77 GFLOPs/stream [4][7]。

### BlockGCN（2024）

- 核心：トポロジー認識の再定義。骨の接続をグラフ距離で符号化し、
  従来GCNで起きる特徴の減衰（data attenuation）に対処する。
  持続ホモロジー（persistent homology）の考え方も使われる。
- 長所：軽量（約1.3Mパラメータ/stream）でNTU120単一streamでも強い。
- 短所：FineGYMなど細粒度タスクでは他手法に劣る報告もある（出典依存、未確認）。
- 計算量感：約1.63 GFLOPs/stream（4stream合計の表記と混在する出典があるので注意）[4]。

### ProtoGCN（2025）

- 核心：プロトタイプ（代表パターン）を使ってトポロジー学習と特徴学習を分離し、
  過学習を抑える方向の手法とされる。詳細は未確認、原論文で要確認。
- 長所：NTU60/120、Kinetics-Skeleton、FineGYMで高い報告値 [6]。
- 短所：新しいため再現実装・知見が少ない。stream条件の確認が必要。

## 4. CNN系

### HCN（2018）

- 核心：関節の共起（co-occurrence）特徴を、局所→大域へ階層的に集約するCNN。
  物理的に離れた関節同士の組み合わせも直接学習する。
- 長所：軽量（約0.78Mパラメータ、約0.06 GFLOPs）[3]。当時のCNN系で高精度。
- 短所：関節の並び順に依存しやすく、骨格トポロジーの明示的利用は弱い。

### Ta-CNN（2022）

正式名は Topology-aware CNN。「Temporal Aggregation」ではない点に注意。

- 核心：純CNNで骨格トポロジーを扱う。関節次元をチャネルとみなすと
  グラフ畳み込みは通常畳み込みの特殊ケースになる、という理論的橋渡しを示した。
  cross-channel feature augmentation（map-attend-group-map）を
  座標レベル（CAG）と関節レベル（VAG、仮想部位）に順に適用する。
  2人の上半身・下半身を混ぜる SkeletonMix 拡張も提案。
- 入力：骨格系列と motion（時間差分）情報を融合する方式。
- 精度（単体）：NTU60 X-Sub 88.8 / X-View 93.6、NTU120 X-Sub 82.4 / X-Set 84.0。
  4モダリティアンサンブルでは NTU60 90.4 / 94.8、NTU120 85.4 / 86.8。
  NW-UCLA 96.1 は条件（単体かアンサンブルか）が出典表で判別できないため要確認 [3]。
- 長所：極めて軽量。約0.53Mパラメータ、約0.08 GFLOPs [3]。
  通常のCNN演算なので最適化・移植（ONNX等）がしやすい。
- 短所：GCN最新手法と比べると精度は数pt低い。関節順序・定義への依存は残る。
- 向いている場面：計算資源が限られる、推論速度・モデルサイズ優先、
  CNN基盤の既存パイプラインに載せたい場合。

## 5. Transformer系

### SkateFormer（2024）

- 核心：骨格方向と時間方向で分割したattention（skeletal-temporal）で、
  全関節・全時刻の関係を直接見る。部位（part）単位の分割も使う。
- 長所：NTU60/120、NW-UCLA（98.3）で高い精度 [6]。受容野の制約がない。
- 短所：データ量が少ないと過学習しやすい。計算量はGCNより重め
  （約2.0Mパラメータ、約3.6 GFLOPsという引用あり、条件は未確認）。
- その他：Hyperformer、ST-TR、STEP-CATFormer なども同系統。
  一般に「データが十分あるか」が成否を分ける。

## 6. 自己教師あり・事前学習

ラベル付きデータが少ない場面で効く。骨格は座標列なので、
マスク復元・対照学習・未来予測などの前置タスクが作りやすい。

| 手法 | 年 | 核心 | 使い道 |
|---|---|---|---|
| MotionBERT | 2023 | ノイズ付き部分2D観測から3Dモーションを復元する事前学習。DSTformer（双流時空間Transformer）。Human3.6M、AMASS、PoseTrack等で学習 | 2D骨格入力の行動認識、3D骨格推定への転移。one-shotで強い報告 |
| SkeletonMAE | 2023 | グラフ版MAE。身体を6領域に分け、領域ごとマスクして復元。GINベースの非対称encoder-decoder | NTU60 X-Sub 92.8、FineGYM 91.8等の報告（条件は原論文で要確認） |
| 対照学習系（CrosSCLR、AimCLR等） | 2021〜 | 拡張した骨格同士を近づける | ラベルなし骨格の活用、線形評価・少数ラベル |
| 基盤モデル系（USDRL等） | 2024〜 | 多タスク統一事前学習 | 複数データセット横断の転移（発展途上、未確認が多い） |

注意：事前学習の効果は「下流データが少ないほど大きい」。
十分なラベルがある場合は、良い教師ありモデル＋拡張の方が単純で強いことも多い。

## 7. 選び方の目安

| 状況 | 候補 | 理由 |
|---|---|---|
| まず基準を作る | CTR-GCN（1〜2stream） | 再現しやすく、知見が多い |
| 精度最優先・計算資源あり | BlockGCN / SkateFormer / ProtoGCN（4stream） | 報告精度が高い |
| 軽量・高速・移植性 | Ta-CNN | 0.53M級、通常CNN演算 |
| ラベルが少ない | MotionBERT / SkeletonMAE事前学習＋fine-tune | 少数ラベルで効く |
| 2D骨格しかない | MotionBERT、Kinetics系で学習したモデル | 2D入力前提の設計 |
| 関節定義が特殊 | HCN / Ta-CNN / Transformer系 | グラフ再設計の手間が少ない |

## 出典

- [1] 比較表（ST-GCN、2s-AGCN、MS-G3D、CTR-GCN の stream と精度）:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC13608578/table/jimaging-12-00420-t002/
- [2] HCN 原論文（arXiv:1804.06055）: https://arxiv.org/pdf/1804.06055
- [3] Ta-CNN 原論文（AAAI 2022）: https://cdn.aaai.org/ojs/20191/20191-13-24204-1-2-20220628.pdf
  精度表の引用: https://www.ijcai.org/proceedings/2023/0184.pdf
- [4] BlockGCN 原論文（CVPR 2024、InfoGCN/HD-GCN/BlockGCN の4stream比較）:
  https://openaccess.thecvf.com/content/CVPR2024/papers/Zhou_BlockGCN_Redefine_Topology_Awareness_for_Skeleton-Based_Action_Recognition_CVPR_2024_paper.pdf
- [5] InfoGCN/HD-GCN の6stream値の引用表: https://arxiv.org/html/2411.12560v1
- [6] SkateFormer/ProtoGCN の引用表: https://arxiv.org/html/2511.22433v3
- [7] 単一stream比較表: https://arxiv.org/html/2411.12560v1
- 系譜・核心アイデアの整理: https://arxiv.org/pdf/2312.15144
- MotionBERT 概要: https://www.alphaxiv.org/audio/2210.06551
- SkeletonMAE 概要: https://lacuna.dev.tiptreesystems.com/work/skeletonmae-graph-based-masked-autoencoder-for-skeleton

未確認事項：ProtoGCN の stream 条件と詳細機構、MS-G3D の GFLOPs 条件、
各モデルのパラメータ数の正確な条件（streamあたりか合計か）。
使う前に原論文・公式実装で確認すること。

---

## 関連ファイル

前：[02 Ta-CNN](02-ta-cnn.md) ／ 次：[04 データセット](04-datasets.md) ／ 入口：[README](README.md)
