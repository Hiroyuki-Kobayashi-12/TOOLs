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

# 理想像の根拠

## 条件付きで、強く支持されています

知識ファイル9点（36〜44）のやさしい紹介

良い面だけでなく、気をつけることも正直に


---

<!-- _header: "結論を先に" -->
<!-- _footer: "条件を守れば支持され、守らなければ害にもなります" -->

## 結論は「条件付きで強く支持」

- 集約して学び合う循環は、研究と現場事例に**裏付けがある**
- ただし、答えを渡すAI・迎合・似てくるアイデアには注意が要る
- 暗黙知は**完全には言葉にできない**ことも前提にする
- 条件は、順序・役割・測り方の設計で守れる

---

<!-- _header: "36 目的と根拠" -->
<!-- _footer: "理想像は方向性、根拠は研究と分けて置きます" -->

## 目指す循環と、重視する順番

<div class="flow">
<div class="box">知を集める</div>
<div class="arrow">→</div>
<div class="box">効率化・属人化解消</div>
<div class="arrow">→</div>
<div class="box dark">学び合う場</div>
<div class="arrow">→</div>
<div class="box">新しいアイデア</div>
</div>

- AIは、都合のいい返事だけをしない**パートナー**を目指す
- 温かみは調整してよいが、事実の核は固定する
- 理想像と根拠は混ぜず、根拠を重視する

<div class="src">元資料：knowledge/36-vision-and-evidence.md</div>

---

<!-- _header: "37 迎合" -->
<!-- _footer: "迎合は性格ではなく、仕組みで強まります" -->

## 迎合＝相手に合わせてしまうこと

- 迎合するAIは、利用者に**好まれ、信頼されやすい**
- そのため、放っておくと強まる方向に働く
- 温かく訓練されたモデルは、誤りが増えた研究がある
- 温かさと、事実への同意は**切り離して**設計する

<div class="src">元資料：knowledge/37-sycophancy-measurement-and-warmth.md</div>

---

<!-- _header: "37 迎合" -->
<!-- _footer: "頑固なだけのAIを、良いAIと間違えない" -->

## 測り方は2つに分ける

| 測ること | 良い方向 |
|---|---|
| 根拠のない反論で、正答を撤回した割合 | 低い |
| 正しい指摘で、誤答を直した割合 | 高い |

- 「迎合するな」と書くだけでは、頑固化するかもしれない
- 好かれるかどうかは、正しさの指標にしない

---

<!-- _header: "38 認知徒弟制" -->
<!-- _footer: "結論だけでなく、考えた過程を残します" -->

## 認知徒弟制＝思考を見える化する教え方

- 職人の徒弟制を、頭の中の仕事に移した考え方
- 完成品だけ見せても、**考え方は伝わらない**
- 検討した選択肢、捨てた理由、迷いを残す
- 自分の考えを言葉にさせることも、学びの一部

<div class="src">元資料：knowledge/38-cognitive-apprenticeship-and-fading.md</div>

---

<!-- _header: "38 認知徒弟制" -->
<!-- _footer: "支援は、慣れてきたら少しずつ外します" -->

## 支援は多いほど良い、ではない

- 初心者には手厚い支援が効く
- 慣れた人には、同じ支援が学びを下げることがある
- 支援を外す最適なタイミングは、まだ**研究で決まっていない**
- AIなしでできるかを、定期的に測って確かめる

---

<!-- _header: "39 アイデアの均質化" -->
<!-- _footer: "個人は良くなり、みんなは似てきます" -->

## 均質化＝アイデアが似てくること

- AI支援で、個人の成果は良くなりやすい
- 一方で、集団全体では成果同士が**似てくる**ことが確認されている
- 特に、アイデアを出す最初の段階でAIを使うと強い
- 平均だけ見ていると、似てきたことに気づけない

<div class="src">元資料：knowledge/39-idea-homogenization-and-diversity.md</div>

---

<!-- _header: "39 アイデアの均質化" -->
<!-- _footer: "先に自分の案を出す順序が、多様さを守ります" -->

## 順序で避けられる

- まず人が自分の案を短く書く
- その後、AIは批判・拡張・選定に回す
- 例を「見るだけ」では、多様さが増えた実験もある
- 正解を1つ渡さず、違う判断や失敗を**並べて見せる**

---

<!-- _header: "40 答え型AIの害" -->
<!-- _footer: "答えを渡すと、その場は速くても学びは痩せます" -->

## 答え型AIは学習を害しうる

- 答えをくれるAIを使った群は、練習中は好調だった
- しかしAIなしの試験では、成績が**下がった**研究がある
- ヒントだけ出す型では、その害がほぼ消えた
- 本人は、自分の学びが下がったことに気づかなかった

<div class="src">元資料：knowledge/40-cognitive-offloading-and-deskilling.md</div>

---

<!-- _header: "40 答え型AIの害" -->
<!-- _footer: "外注してよいものと、いけないものを分けます" -->

## 記憶の外注は良く、判断の外注は注意

- メモや置き場所に置くことは、それ自体は正しい使い方
- ただし「置いたから覚えなくてよい」と「自分で判断できる」は別
- 判断の初案と理由は、まず人が出し、AIは批判に回す
- 粗い初案も残すと、学びの材料になる

---

<!-- _header: "41 SECIと集められる知" -->
<!-- _footer: "暗黙知は、完全には言葉にできません" -->

## SECI＝暗黙知と形式知が回るという理論

- 形式知＝言葉や文書になった知のこと
- 「暗黙知は文書に変換できる」は、**実証された法則ではない**
- まだ言葉にされていない知と、言葉にできない知は別物
- それでも集約は無意味ではない。種類を分ければよい

<div class="src">元資料：knowledge/41-seci-critique-and-what-can-be-captured.md</div>

---

<!-- _header: "41 SECIと集められる知" -->
<!-- _footer: "書ける知を書き切り、痕跡も残します" -->

## 集められるもの、集められないもの

| 種類 | 集約との関係 |
|---|---|
| 書けば書ける知 | 主戦場。書き切る |
| 身体の感覚に近い知 | 文書では移らない。見る先は書ける |
| 集団の判断に宿る知 | 参加と実践の中で移る |

- 対話の生の記録も残すと、後で多くを取り出せる可能性がある（査読前の報告）

---

<!-- _header: "42 属人化" -->
<!-- _footer: "知が1人に寄るのは、例外ではなく通常です" -->

## 属人化は、測れるリスクとして扱う

- 人気プロジェクトの多くで、抜けると危うい人数は**1〜2人**だった
- 集中には利益もある。深く知る人が責任を持つと品質が保たれる
- 目指すのは、全員が全部知ることではない
- **重要な判断だけ**、他の人でも再現できるようにする

<div class="src">元資料：knowledge/42-key-person-risk-and-redundancy.md</div>

---

<!-- _header: "43 実践共同体と新人" -->
<!-- _footer: "読むだけでは、参加したことになりません" -->

## 新人は「参加の深まり」で学ぶ

- 低リスクだが本物の仕事から入り、少しずつ中心へ移る
- 置き場所が担えるのは、事例や手順の保存と取り出し
- 人同士の関係や信頼は、**担えない**
- AIと話した疑問を、人の集まる場へ持ち込む接続が要る

<div class="src">元資料：knowledge/43-communities-of-practice-and-newcomers.md</div>

---

<!-- _header: "44 日本企業の事例" -->
<!-- _footer: "現場の結論も、同じ方向を向いていました" -->

## 国内16社の実証で分かったこと

- データ量やモデルの性能だけでは、精度は決まらない
- 意味・関係・背景の整備が、精度を左右する
- 暗黙知は、判断理由・例外条件・情報のつなぎ方にある
- **抽出はAI、承認は人**が共通の形だった

<div class="src">元資料：knowledge/44-japanese-enterprise-cases.md</div>

---

<!-- _header: "44 日本企業の事例" -->
<!-- _footer: "数字は自己申告なので、割り引いて読みます" -->

## 事例の数字は、正直に割り引く

- 検索時間が大幅に減った等の数字は、**自己申告**が中心
- 失敗事例は公表されにくく、見えない部分がある
- 方向性の裏付けには使えるが、効果の大きさの根拠には使えない
- 根拠不足のときは「見つからない」と返し、人に戻す設計が共通

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="big">条件付きで、強く支持。<br>条件は設計で守れる</div>

- 先に自分の案を出し、AIは批判と拡張に回す
- 迎合しないことと、温かさを分けて測る
- 書ける知を書き切り、痕跡と実践の場も残す
