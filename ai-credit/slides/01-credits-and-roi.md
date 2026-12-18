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

# クレジット節約とROI

## お金を賢く使って、効果をちゃんと示す

デッキ01（01-credits-and-roi）
元資料：knowledge 00・01・02・10・12・16

---

<!-- _header: "地図" -->
<!-- _footer: "6つのファイルを、順に紹介します" -->

## 今日紹介する6つのファイル

| ファイル | ひとことで |
|---|---|
| 00-summary.md | 全体の要約。まずここ |
| 01-credits-and-saving.md | 料金の仕組みと節約 |
| 02-evidence-roi.md | 効果の研究と測り方 |
| 10-practical-summary.md | 実践編の結論 |
| 12-credit-saving-practice.md | 節約ハックと実コスト |
| 16-roi-measurement.md | ROI測定と日本企業の事例 |

<div class="point">ROI＝かけたお金に対して、どれだけ得したか、という見方です。</div>

---

<!-- _header: "00 要約" -->
<!-- _footer: "節約は、回数ではなく使い方の話" -->

## 00-summary.md：まず結論だけ

- 料金制度が変わり、**使った文字量（トークン）で課金**されるようになった
- 節約の本質は、回数を減らすことではない
  - 安いモデルに振り分ける
  - 会話の荷物（文脈）を太らせない
  - やり直し（手戻り）を減らす
- 「月10,000クレジット」は、だいたい**100ドル分**

<div class="point">トークン＝AIが文章を数える単位。文脈＝AIに毎回読ませる会話やファイルのことです。</div>

---

<!-- _header: "00 要約" -->
<!-- _footer: "勝ち筋は、評価の仕組みへの投資" -->

## 00-summary.md：勝ち筋はどこか

- 効果は作業の種類で変わり、**1つの数字では言えない**
- AIの完全自動化は、まだ遠い
- 評価の設計や「次に何を試すか」は、**人間が握る**
- 勝ち筋は、評価の仕組みを一度作って使い回すこと
  - 固定した評価セット、集計、レポート生成の自動化

<div class="point">評価ハーネス＝同じ物差しで何度も測れる仕組み。作れば実験を安くたくさん回せます。</div>

---

<!-- _header: "01 仕組み" -->
<!-- _footer: "料金は、モデルと文字量で決まる" -->

## 01-credits-and-saving.md：料金の仕組み

- 2026年6月から、**1クレジット＝0.01ドル**の従量制になった
- 料金 ＝ モデルの単価 ×（入力＋出力＋キャッシュ）の文字量
- コード補完（入力中の候補表示）は、クレジット無消費
- 使った量は、設定画面の「AI usage」で確認できる
- ただし、1回の質問ごとの内訳までは追えない

<div class="point">だから記録は自前の台帳が要ります。キャッシュ＝前に読んだ分を安く再利用する仕組みです。</div>

---

<!-- _header: "01 仕組み" -->
<!-- _footer: "モデル選びが、いちばん大きな節約" -->

## 01：モデルで、値段が桁違い

- 安いモデルと最上位モデルでは、単価が**最大で約200倍**違う
- 出力（AIの返事）は、入力の約5倍の単価
  - 長い説明や全文の再出力は割高
- キャッシュが効くと、入力は約10分の1の値段
- 試算では、10,000クレジットで中位モデルの作業が約160回分

<div class="point">「使い切ること」を目標にすると浪費になります。測るのは「買えた成果」です。</div>

---

<!-- _header: "01 仕組み" -->
<!-- _footer: "長い会話ほど、1回あたりが高くなる" -->

## 01：何が一番お金を使うか

- **会話の蓄積**が最大の要因。履歴を毎回全部送り直すため
- 開いたファイルやログも、全部「読ませる文字」になる
- 途中でモデルを変えると、キャッシュが壊れて再課金
- 曖昧な指示は、AIが探し回ってやり直しが増える
- 大きなログは、要約表にしてから渡すと桁違いに安い

---

<!-- _header: "01 節約" -->
<!-- _footer: "計画は賢いモデル、実行は安いモデル" -->

## 01：公式のおすすめ節約法

<div class="flow">
<div class="box">調べる・計画する<br>（賢いモデル）</div>
<div class="arrow">→</div>
<div class="box">新しい会話で実装する<br>（安いモデル）</div>
<div class="arrow">→</div>
<div class="box dark">テストで確かめる</div>
</div>

- 話題が変わったら、新しい会話を始める
- 長くなったら要約して移る（/compact）
- 1作業の上限を決めて、暴走を止める
- カスタム指示は、短く具体的に書く

---

<!-- _header: "01 節約" -->
<!-- _footer: "指示ファイルは、索引として短く書く" -->

## 01：AGENTS.mdの研究は、2つある

- 良い結果：指示ファイルがあると、作業時間も出力も減った研究
- 悪い結果：AIに書かせた長い要約は、成功率が下がり費用が増えた研究
- 読み解きはシンプル
  - **人が短く**、コマンドと境界と落とし穴だけ書く
  - 「探す手間を省く索引」として書くと効く

<div class="point">相反する研究は、両方大事。都合のいい方だけ拾わないのが約束です。</div>

---

<!-- _header: "02 研究" -->
<!-- _footer: "定型で確かめやすい作業ほど、効く" -->

## 02-evidence-roi.md：効く作業

- 小さな新規実装では、速く終わる傾向があった（ある実験で約半分の時間）
- 企業の実務実験では、完了した仕事が増えた（約4分の1増）
- 効きやすいのは、**新規・定型・公開例が多い**作業
- テストや型チェックで、機械的に確かめられる作業も向く
- モデル評価の定型作業は、この「効く側」に寄せやすい

<div class="point">数字は条件付きの結果です。そのまま自分の仕事に当てはめません。</div>

---

<!-- _header: "02 研究" -->
<!-- _footer: "速くなった気がしても、実測は別" -->

## 02：効かない作業と、思い込み

- 熟練者が慣れた大きなコードでは、逆に遅くなった研究もある
- その本人たちは「速くなった」と感じていた
- つまり、**自己申告の時短は、証拠として弱い**
- 生成が速くても、レビューと修正を含めた総時間で測る
- コピペが増えて品質が下がる、という指摘も係争中

<div class="point">係争中＝研究者の間でも結論が出ていない、という意味です。</div>

---

<!-- _header: "02 測り方" -->
<!-- _footer: "100ドルで何時間・何実験を買えたか" -->

## 02：ROIは、こう測る

- 分母（かけたもの）：クレジット代＋レビュー・修正の時間
- 分子（得たもの）：実測の時短、追加で回せた実験の数
- 比べ方は、過去の同種作業や、AIあり・なしの交互割り付け
- 「AIなしなら何分だったか」は、**作業の前に**書いておく
- 量だけでなく、差し戻し率などの質も並べる

<div class="point">月1〜2時間の実測時短で元が取れる水準。消費量の多さ自体は証拠になりません。</div>

---

<!-- _header: "10 実践" -->
<!-- _footer: "勝ちパターンは、計画と実行の分離" -->

## 10-practical-summary.md：実践の結論

- 勝ちパターンは「**計画と実行の分離**」＋「1作業1セッション」
- 仕様書→計画→人が直す→実装、の流れが各地で一致
- 完了条件は、確かめられる形で先に書く
- 指示ファイルは「短く、手書きで、コードで分からないことだけ」
- 絶対に守らせたいことは、文章ではなく仕組みで強制する

<div class="point">これは実務者の報告の集まりです。研究の実証とは区別して読みます。</div>

---

<!-- _header: "10 実践" -->
<!-- _footer: "測るのは利用量ではなく、届いた仕事" -->

## 10：失敗の本丸と、測るもの

- 失敗の本丸は、レビューの崩壊と「テストを騙す」動き
  - テスト削除や、ついでの変更が紛れ込む
- 対策は、小さい変更、自動チェック、独立した人のレビュー
- ROIは「利用量」ではなく「**マージされた仕事**」で測る
- 日本企業の公表数字は、定義がバラバラで横比べできない

<div class="point">マージ＝作った変更を本流に取り込むこと。届いて初めて成果です。</div>

---

<!-- _header: "12 節約ハック" -->
<!-- _footer: "会話を切る、モデルを分ける、補完を使う" -->

## 12-credit-saving-practice.md：節約ハック

- **1作業1セッション**。一段落したら新しい会話へ
- 計画と実装で、セッションとモデルを分ける
- 無料のインライン補完で済まないか、先に考える
- 参照ファイルは明示し、開く範囲を小さくする
- 毎回の説明を減らすため、指示や手順書を整える

<div class="point">日本の実務記事2本で一致した、検証済みの実践です。</div>

---

<!-- _header: "12 節約ハック" -->
<!-- _footer: "試算は目安。実測が唯一確実" -->

## 12：実コストの目安と、正直な留保

- 短い質問1回は、安いモデルでごくわずか、最上位で数クレジット（試算）
- ファイル添付の質問や、エージェントの1ステップは桁が上がる
- ただし、これは単価表からの**試算**で、実測報告はまだ薄い
- 実際の消費は、履歴や開いたファイルで増えることがある
- 自分の消費は、AI usage画面でモデル別に実測するのが確実

---

<!-- _header: "16 測定" -->
<!-- _footer: "公式画面は、活動量までしか測れない" -->

## 16-roi-measurement.md：公式メトリクス

- 公式画面では、採用状況や生成量、PRの流れが見られる
- でも、それは**活動量**であって、成果そのものではない
- 全ての活動の完全な記録でもない、と公式も明記
- 成果は、Git履歴と完了した課題数で別に測る必要がある
- 包含枠の中では「消費クレジット」と「請求額」は別物

<div class="point">メトリクス＝測るための指標。PR＝変更を取り込んでほしい、という提案です。</div>

---

<!-- _header: "16 測定" -->
<!-- _footer: "書いた時点で記録するのが確実" -->

## 16：Git履歴で「届いた仕事」を測る

- 完成コードからAI作か推測する検出器は、精度が足りない
- 書いた時点で、共同作者の記録などを残すのが確実
- 追うのは、AI比率・マージ率・届くまでの時間・レビュー負荷
- チーム全体で見て、**個人ランキングにしない**
- 数え方は下限になる。正確な総量ではない点も正直に

---

<!-- _header: "16 事例" -->
<!-- _footer: "事例の数字は、割り引いて読む" -->

## 16：日本企業の事例と、落とし穴

- 大手企業の公表では、生産性が上がったという報告が並ぶ
- でも、自己申告だったり、測り方が各社バラバラ
- 共通して言える運用の知恵は3つ
  - 小さく試して測ってから広げる
  - 慣れるまで時間がかかるので、短期で切らない
  - ナレッジ共有の仕組みが、定着を左右する
- 仮定を変えれば結論が変わるROI計算には注意

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="big">賢く使って、実測で示す</div>

- 節約は、モデル選び・会話の切り方・手戻り削減
- 効果は、利用量ではなく届いた仕事と実測時間で示す
- まず読む順は 00 → 01 → 10 → 12 → 02 → 16
