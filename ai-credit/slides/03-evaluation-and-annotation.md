---
marp: true
theme: default
paginate: true
size: 16:9
header: "セクション名"
footer: "このスライドの結論を1行で（青字）"
style: |
  section {
    background-color: #fdfdfe;
    background-image:
      repeating-linear-gradient(115deg, rgba(255,255,255,0.05) 0 2px, rgba(255,255,255,0) 2px 14px),
      linear-gradient(115deg, rgba(14,40,65,0.97) 0%, rgba(21,96,130,0.93) 38%, rgba(15,158,213,0.8) 62%, rgba(21,96,130,0.5) 80%, rgba(255,255,255,0) 97%);
    background-size: 100% 84px, 100% 84px;
    background-repeat: no-repeat;
    color: #14202e;
    font-family: "Yu Gothic", "Meiryo", "Hiragino Kaku Gothic ProN", sans-serif;
    font-size: 25px;
    line-height: 1.7;
    padding: 90px 56px 70px 56px;
  }
  li { margin-bottom: 8px; }
  header {
    position: absolute; top: 20px; left: 44px;
    color: #ffffff; font-size: 27px; font-weight: 800; letter-spacing: 2px;
  }
  footer {
    position: absolute; left: 56px; right: 56px; bottom: 20px;
    border-top: 2px solid transparent;
    border-image: linear-gradient(90deg, #156082, rgba(185,198,214,0.4)) 1;
    padding-top: 9px;
    color: #0033cc; font-size: 21px; font-weight: 700;
  }
  footer::before { content: "■ "; color: #0f9ed5; font-size: 15px; vertical-align: 3px; }
  section::after { color: #333333; font-size: 16px; font-weight: 700; }
  h1 { color: #156082; font-size: 27px; font-weight: 800; text-align: left; letter-spacing: 1px; margin: 0 0 2px 0; }
  h2 { color: #14202e; font-size: 36px; font-weight: 800; text-align: left; margin: 2px 0 20px 0; border: none; }
  h2::after {
    content: ""; display: block; width: 64px; height: 4px; border-radius: 2px;
    background: linear-gradient(90deg, #156082, #0f9ed5);
    margin: 12px 0 0 0;
  }
  strong { color: #0033cc; }
  .red { color: #c81e3a; font-weight: 800; }
  table { font-size: 21px; line-height: 1.45; margin: 0 auto; border-collapse: separate; border-spacing: 0; }
  th { background: #d9e4f2; color: #14202e; font-weight: 800; border-bottom: 2.5px solid #0e2841; }
  td, th { border: 1px solid #b9c6d6; padding: 5px 12px; }
  tr:nth-child(even) td { background: #f4f8fc; }
  code { background: #eef3fa; color: #0e2841; }
  pre { background: #eef3fa; font-size: 20px; line-height: 1.5; border: 1.5px solid #156082; border-radius: 8px; }
  .src {
    font-size: 15px; color: #666666; margin-top: 18px;
    border-left: 3.5px solid #156082; padding-left: 9px; line-height: 1.5;
  }
  .big { font-size: 31px; font-weight: 800; text-align: center; }
  .point {
    background: #f7f0dc; color: #6e5f1e; font-weight: 700;
    padding: 13px 20px 13px 16px; margin-top: 18px;
    border-left: 6px solid #c9a227; border-radius: 0 10px 10px 0;
  }
  .flow { display: flex; align-items: stretch; gap: 10px; margin: 18px 0; }
  .box {
    flex: 1; border: 2px solid #156082; background: #eaf2fa; color: #0e2841;
    font-weight: 700; text-align: center; padding: 13px 8px; font-size: 22px;
    border-radius: 10px; box-shadow: 0 1.5px 4px rgba(14,40,65,0.13);
  }
  .box.dark { background: linear-gradient(135deg, #0e2841, #156082); border-color: #0e2841; color: #ffffff; }
  .arrow { align-self: center; color: #156082; font-size: 26px; font-weight: 800; }
  .cols { display: flex; gap: 22px; }
  .col { flex: 1; }
  .col h3 { font-size: 24px; font-weight: 800; text-align: center; margin: 4px 0 12px 0; }
  .lane { display: flex; align-items: stretch; gap: 9px; margin: 19px 0; }
  .tag {
    flex: 0 0 96px; display: flex; align-items: center; justify-content: center;
    background: #0e2841; color: #ffffff; font-size: 18px; font-weight: 800;
    border-radius: 8px; letter-spacing: 1px; text-align: center;
  }
  .tag.llm { background: #156082; }
  .tag.env { background: #5b7a8c; }
  .lane .box { font-size: 21px; padding: 13px 6px; }
  .num {
    display: inline-flex; align-items: center; justify-content: center;
    width: 25px; height: 25px; border-radius: 50%;
    background: #0f9ed5; color: #ffffff; font-size: 16px; font-weight: 800;
    margin-right: 6px; vertical-align: 2px;
  }
  .box.dark .num { background: #ffd166; color: #0e2841; }
  .discard {
    flex: 1; border: 2px dashed #9aa7b4; background: #f4f6f8; color: #66707c;
    font-weight: 700; text-align: center; padding: 13px 6px; font-size: 21px; border-radius: 10px;
  }
  .loop {
    margin-top: 20px; background: #eef6fb; border: 1.5px solid #b9d6ea; border-radius: 10px;
    color: #0e4da4; font-weight: 800; font-size: 21px; text-align: center; padding: 9px 10px;
  }
  section.title {
    background-size: cover;
    background-image: linear-gradient(125deg, #0e2841 0%, #123f6e 34%, #156082 58%, #0f9ed5 82%, #7cc4e8 100%);
    color: #ffffff; text-align: center; padding-top: 170px;
  }
  section.title h1 { color: #ffffff; font-size: 46px; text-align: center; }
  section.title h2 { color: #eaf6ff; font-size: 28px; text-align: center; }
  section.title h2::after { display: none; }
  section.title strong { color: #ffd166; }
  section.title header, section.title footer { display: none; }
  section.divider {
    background-size: cover;
    background-image: linear-gradient(125deg, #0e2841 0%, #156082 60%, #0f9ed5 100%);
    color: #ffffff; padding-top: 250px;
  }
  section.divider h1 { color: #ffffff; font-size: 44px; text-align: left; }
  section.divider header, section.divider footer { display: none; }
---

<!-- _class: title -->
<!-- _header: "" -->
<!-- _footer: "" -->

# モデル評価とアノテーション

## 「良くなった」と言える測り方と、正解ラベルの守り方

- knowledge 04・06・14・27・28 の紹介
- 優しい言葉で、1ファイルずつ

---

<!-- _header: "はじめに" -->
<!-- _footer: "測る物差しと、正解ラベル。その両方を守る話です" -->

## このデッキの地図

| ファイル | 何の話か |
|---|---|
| 04 | 評価の基本：固定セット、部分ごとの評価、リーク |
| 06 | 軽い行動認識モデルの論文メモ |
| 14 | AIチームで評価と改善を回した実践 |
| 27 | 精度差が本物かを見分ける統計 |
| 28 | 人が付ける正解ラベルの品質の測り方 |

<div class="point">専門用語には一言説明を付けます。数字は小さく添える程度にします。</div>

---

<!-- _header: "04 評価の基本" -->
<!-- _footer: "物差しを固定しないと、良くなったかどうか分かりません" -->

## 04：物差しを固定し、部分ごとにも見る

- **固定評価セット**：測るデータを版で管理し、変えたら新しい版として並べて測る
- 繰り返し見る開発用と、滅多に見ない最終確認用を分ける
- **スライス評価**：属性で切った部分ごとに測る。全体が良くても、特定の部分で失敗し続けることがある
- 部分ごとに、件数・指標・不確かさの幅・全体との差を並べる
- 件数が小さい部分は「参考」とし、結論を引かない

<div class="src">元資料：knowledge/04-model-evaluation.md</div>

---

<!-- _header: "04 間違いの分け方" -->
<!-- _footer: "間違いを種類で数えると、直す順番が見えます" -->

## 04：間違いを種類に分け、混ざりを防ぐ

- 間違いの種類：ラベルの誤り、入力の悪さ、珍しい条件、似たクラスとの混同、条件の違い、前処理の不具合、学習不足
- 件数と直しやすさで、直す順番を決める
- **リーク**（答えが学習に混ざること）：同じ対象が学習と評価に跨っていないか確かめる
- 正規化やしきい値決めが、評価データを見ていないかも確かめる
- **分布シフト**（実運用の条件が評価と違うこと）では、平均だけでなく一番悪い部分も報告する

<div class="src">元資料：knowledge/04-model-evaluation.md</div>

---

<!-- _header: "04 ラベルとデータ" -->
<!-- _footer: "モデルより先に、ラベルとデータが天井になっていることがあります" -->

## 04：ラベルの誤りを見つけ、足りない所を足す

- モデルが自信を持って反対する例は、ラベル誤りの候補として先に目で見る
- ただし自動で消さない。難しい正例を消す危険がある
- **能動学習**（迷う例を優先して人に付けてもらう方法）で、追加の手間を効く所へ使う
- 評価用データは、能動学習の対象に混ぜない
- AIの使い所は候補出しと集計。判定は人

<div class="point">精度の天井がラベル品質にある時は、モデル改変よりデータ修正が効きます。</div>

<div class="src">元資料：knowledge/04-model-evaluation.md</div>

---

<!-- _header: "06 論文メモ" -->
<!-- _footer: "軽くしても精度を保つ設計が主題。採用は自分の物差しで決めます" -->

## 06：軽い行動認識モデルの論文3本

| 論文の方向 | 工夫 |
|---|---|
| 骨格のグラフを軽くする | チャネル分割、多階層、注意の仕組み |
| 3Dの畳み込みを分ける | 空間は2D、時間は1Dに分解して組込み向けに |
| 大事なフレームだけ使う | キーフレーム抽出＋軽いCNN |

- 評価では、精度だけでなく大きさ・計算量・速さの表を同じ物差しで作る
- 小さい公開データでの高精度は、分割に依存している疑いが強い
- 自分の評価セットで部分ごとに確かめずに、採用を決めない

<div class="src">元資料：knowledge/06-action-recognition-papers.md（概要のみのメモ）</div>

---

<!-- _header: "14 実践報告" -->
<!-- _footer: "AIが検証を回し、人は結果を見て次の一手を決めます" -->

## 14：AIチームで回した実践と、品質事故

- 役割を分けた5つのAIで、予測の仕事を進めた報告
- 事故も起きた：「11月」が「1月」にも部分一致して値を上書き、0を欠損とみなしてずれ、単位が100倍ずれる、など
- 別の役割のAIが元データとの食い違いを見つけ、直して再検証した
- 教訓：単独のAIは間違える。役割を分けて相互確認させると発見が速い
- 精度が悪い結果も、隠さず判断できる形に変えることに価値がある

<div class="src">元資料：knowledge/14-ml-agent-practice.md（実務者報告）</div>

---

<!-- _header: "14 改善ループ" -->
<!-- _footer: "1回の実験で変えるのは1つだけ。悪化も記録します" -->

## 14：改善ループの8つの約束

<div class="flow">
<div class="box">変更は<br>1つだけ</div>
<div class="arrow">→</div>
<div class="box">親と変更点<br>を記録</div>
<div class="arrow">→</div>
<div class="box dark">全体と部分<br>で評価</div>
<div class="arrow">→</div>
<div class="box">採用か棄却か<br>理由付きで</div>
</div>

- 入力と設定を固定し、保存・再読込で同じ予測になるか確かめる
- 改善だけでなく、悪化と副作用も考える
- 採用した変更だけを次へ引き継ぐ
- 大胆な前提の疑いはAIから出にくく、人の提案で初めて改善した例もある

<div class="src">元資料：knowledge/14-ml-agent-practice.md</div>

---

<!-- _header: "14 型と再現性" -->
<!-- _footer: "地味な繰り返しをAIに、仮説と優先順位を人に" -->

## 14：間違い分析の型と、再現性の最低ライン

- 間違いを100件読み、種類で数え、直しても最大どれだけ減るかを見て優先順位を付ける
- 全体の平均は、部分の失敗を隠す。平均だけ見ない
- ラベル付けをAIにさせる時は、手順書と出力の形を与え、人の監督を組み込む
- **ONNX**（モデルを別環境で動かす形式）変換は、変換→読込→前処理→推論→検証の5段で確かめる
- 再現性：入力の指紋（ハッシュ）、設定、乱数の種、分割、実験ログを残す

<div class="src">元資料：knowledge/14-ml-agent-practice.md</div>

---

<!-- _header: "27 精度差の統計" -->
<!-- _footer: "何ポイント上がったかだけでは、判定できません" -->

## 27：精度差は「勝ち負けの内訳」で決まる

- 同じ評価セットで新旧を比べる時、両方正解・両方不正解の例は、どちらが良いか語らない
- 情報を持つのは **不一致ペア**（片方だけ正解した例）だけ
- 同じ少しの差でも、「勝ちが一方的」な場合と「大きく入れ替わって差し引き小さい」場合では、証拠の強さが全く違う
- 大きく入れ替わっている時は、精度が同じでも挙動の安定性を確かめる
- 別々の評価セットで比べると、不確かさは大きくなる。同じセットで対応を取るのが最大の工夫

<div class="src">元資料：knowledge/27-evaluation-statistics.md</div>

---

<!-- _header: "27 区間と検定" -->
<!-- _footer: "区間が重なるかではなく、差そのものを見ます" -->

## 27：不確かさの幅と、差の判定

- **Wilson区間**：1つのモデルの精度の不確かさの幅。件数が少ないと、見た目よりずっと広い
- 例えば200件で85%でも、本当の精度はおおむね79〜89%の幅でしか分からない（小さく添える数字）
- **McNemar検定**：同じセットでの新旧比較で、不一致の勝ち負けが偶然の範囲かを見る方法
- 旧と新の区間が重なっていても、「差がない」とは言えない
- **p値**（偶然でこれだけ偏る確率）は、「新が本当に良い確率」ではない

<div class="point">500件で1ポイント少しの差は、勝ちが極端に一方的でない限り、改善と言い切れないことが多いです。</div>

<div class="src">元資料：knowledge/27-evaluation-statistics.md</div>

---

<!-- _header: "27 揺れと偶然" -->
<!-- _footer: "たくさん比べると、偶然の「有意」が紛れ込みます" -->

## 27：引き直し、学習の揺れ、比べ過ぎ

- **対応ブートストラップ**：手元の例を引き直すことを何千回も繰り返し、差の幅を近似する方法
- 学習の揺れも別にある。乱数の種（seed）やデータ分割を変えると結果が動く
- 一番良い種の結果だけ載せるのは、系統的に高く出る
- **多重比較**：20回比べると、偶然の「有意」が少なくとも1回出る確率はかなり高い
- 主要な比較を先に決め、それ以外は探索的と明記する

<div class="src">元資料：knowledge/27-evaluation-statistics.md</div>

---

<!-- _header: "27 採用の決め方" -->
<!-- _footer: "判定ルールは、結果を見る前に決めて記録します" -->

## 27：採用するかは、先に決めた物差しで

- 先に決める4点：意味のある最小の差、許せる悪化幅、重要部分の守るライン、証拠の水準
- 「有意でない」は「差がない」ではない
- 速さや軽さで採用する時は、「悪くないこと」を示す判定が合う
- 小さい部分の悪化は、件数と幅を並べ、まず間違いを全件目で見る
- 1ポイントの改善を主張するには、数千件規模か、入れ替わりの少ない比較が要る

<div class="point">件数を増やせない時は、主張を弱めるか、判定基準を切り替えます。</div>

<div class="src">元資料：knowledge/27-evaluation-statistics.md</div>

---

<!-- _header: "27 道具と確認" -->
<!-- _footer: "計算の型と確認リストが、そのまま使える形で入っています" -->

## 27：コピペできる計算と、報告の確認

- 依存なしで動くPythonの型：Wilson区間、McNemar検定、ブートストラップ、多重比較の補正
- ライブラリ版の型もあるが、作成環境で実行確認が済んでいないものは未確認と明記されている
- 報告では、正解数と件数、勝ち負けの内訳、差の幅をセットで出す
- 試した案の総数も記録する（勝者の呪い：一番良い結果は偶然分だけ水増しされる）
- 同じ対象の似た例が多い時は、グループ単位で扱う

<div class="src">元資料：knowledge/27-evaluation-statistics.md</div>

---

<!-- _header: "28 アノテーション品質" -->
<!-- _footer: "一致していることと、正しいことは別物です" -->

## 28：一致と正しさを分けて見る

- **アノテーション**：人がデータに正解ラベルを付ける作業
- **一致度**：複数人が同じラベルを付けた度合い。課題の定義が安定しているかを測る
- 全員が同じ誤解をしていれば、一致が高くても全員間違っている
- 分けて持つ3系統：ガイドライン、一致度の測定、正解が確定した参照と裁定
- 1つを直しても、他は直らない

<div class="flow">
<div class="box">ガイドライン<br>境界の決め方</div>
<div class="arrow">+</div>
<div class="box">一致度<br>安定しているか</div>
<div class="arrow">+</div>
<div class="box dark">参照と裁定<br>本当に正しいか</div>
</div>

<div class="src">元資料：knowledge/28-annotation-quality.md</div>

---

<!-- _header: "28 κ係数" -->
<!-- _footer: "偶然でも一致する分を差し引いたのが、κ係数です" -->

## 28：κ（カッパ）係数とは何か

- **κ係数**：偶然でも一致する分を差し引いた一致度。1で完全一致、0で偶然と同程度
- 単純な一致率は、多数派ラベルを付けるだけでも高くなる
- 2人なら Cohen κ、人数や欠けが変動するなら Krippendorff α（アルファ）が実務の既定
- 順序のある段階ラベルでは、遠い不一致を重く罰する重み付き版を使う
- 目安の区切りは任意のもので、普遍的な合格ラインではない

<div class="point">閾値は、誤ラベルが後でいくら損するかから先に決めます。</div>

<div class="src">元資料：knowledge/28-annotation-quality.md</div>

---

<!-- _header: "28 κの落とし穴" -->
<!-- _footer: "一致率97%でも、肝心の珍しいクラスで一致していないことがあります" -->

## 28：一致率が高くても安心できない例

- 珍しい陽性が2%の例では、一致率97%でもκは低く、陽性の一致は4件に1件だけだった
- 補助の指標に取り替えると、この失敗が見えなくなる
- 正しい報告は、一致率・κ・クラス別の一致・ラベルの分布のセット
- 件数が少ないとκ自体が大きく振れる（20件では目安を跨いで動く例）
- 対処は指標の取り替えではなく、珍しい側を厚く測り直し、定義を見直すこと

<div class="src">元資料：knowledge/28-annotation-quality.md（数値例は検算済み）</div>

---

<!-- _header: "28 gold set" -->
<!-- _footer: "物差し用の参照と、作業に混ぜる参照は、役割が違います" -->

## 28：gold set（正解が確定した参照）の2種類

| 種類 | 役割 |
|---|---|
| 評価用 gold set | モデルやガイドラインを測る物差し。凍結して版管理 |
| 混入用 gold task | 作業列に密かに混ぜ、各人を継続的に測る |

- 評価用には、代表性と難所の両方を入れる。学習や調整には使わない
- 100件の参照で、90%と92%の差は論じられない
- ラベルに少し誤りがあるだけで、改善幅は圧縮され、天井も下がる
- 混入用は易しい側に寄る弱点がある。不一致の監査と併用する

<div class="src">元資料：knowledge/28-annotation-quality.md</div>

---

<!-- _header: "28 ラベル誤りと裁定" -->
<!-- _footer: "候補は機械に出させ、直すかどうかは人が決めます" -->

## 28：ラベル誤りの候補出しと、裁定

- **cleanlab**：モデルの予測確率で「ラベルが誤りらしい例」を順位付けする道具
- 予測は、対象自身を学習に使っていないモデルで作る（覚えた誤りは検出できない）
- 自動削除・自動置換はしない。難しい正例や珍しい正例が混ざる
- **裁定**：不一致を上位判定者が決める手続き。理由を1文残すことが本質
- 同じ境界で繰り返されたら、個別裁定ではなくガイドライン改訂へ

<div class="src">元資料：knowledge/28-annotation-quality.md</div>

---

<!-- _header: "28 ガイドライン" -->
<!-- _footer: "辞書ではなく、迷った時に答えが決まる手順書にします" -->

## 28：ガイドラインの作り方

- 目的を1段落、確認の順序を固定した判定手順
- ラベルごとに、該当例と「該当しそうで該当しない例」を理由付きで
- 両方に当てはまる時の優先順位を、名前付きで決める
- 段階ラベルは、全段階に目安の記述と例を置く
- 本番前に小さく試し、不一致の理由で直し、新しい対象で測り直す

<div class="point">初めて見る人が文書だけで同じ結論に着けなければ、欠陥は人ではなく文書にあります。</div>

<div class="src">元資料：knowledge/28-annotation-quality.md</div>

---

<!-- _header: "28 配分と優先順位" -->
<!-- _footer: "全件を何重にも付けるより、難しい所に集中させます" -->

## 28：手間の配分と、付け直しの優先順位

- 人数を増やす効果は逓減する。腕前が低い時は、人数よりガイドラインと訓練が安い
- 全員が同じ誤解をするなら、人数を増やしても同じ誤りが確定するだけ
- 優先順位：モデルが強く反対、人同士の不一致、モデルの迷い、珍しいクラス
- 無作為に監査する枠を必ず残す（選ばれなかった領域の品質が分からなくなる）
- 評価用の参照は、付け直しの対象から外す

<div class="src">元資料：knowledge/28-annotation-quality.md</div>

---

<!-- _header: "28 報告の型" -->
<!-- _footer: "数値1個ではなく、セットで報告します" -->

## 28：報告はセットで、未確認は未確認と

- 指標名、件数と抽出方法、人数と設計、ガイドラインの版
- 一致率、ラベル分布、クラス別の一致、参照に対する正解率
- クラス別・人別・属性別・時間別に分けて見る（全体の1個では壊れた所が分からない）
- ライブラリ版の計算型は実行未確認。使う前に公式で引数とデータの向きを確かめる
- 混入率などの慣行値は、一実践記事の目安で普遍的基準ではない

<div class="src">元資料：knowledge/28-annotation-quality.md</div>

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="big">物差しを固定し、差の内訳を見て、<br>正解ラベルを守る</div>

- 全体だけでなく部分ごとに、件数と不確かさの幅を並べる
- 精度差は不一致の勝ち負けで判定し、ルールは先に決める
- 一致と正しさは別。κ係数はクラス別の一致とセットで読む
- 次に決めること：主要な比較と、守るべき重要部分はどれか

<div class="src">元資料：knowledge 04・06・14・27・28</div>
