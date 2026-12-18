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

# 暗黙知の集約

## AIと喋って、自分の知恵をためて、みんなで育つ

全体紹介デッキ（00-overview）
元資料：VISION.md と調査レポート5本

---

<!-- _header: "はじめに" -->
<!-- _footer: "このデッキは、全体の地図です" -->

## このデッキで分かること

- **何をしたいのか**（考えと理想像）
- **なぜそう思うのか**（きっかけと根拠の置き方）
- **資料がどこにあるのか**（全体の地図）
- **気をつけること**（正直な注意点）
- 次に読むデッキ01〜06の案内

<div class="point">細かい話は後のデッキで。ここでは「全体像」だけつかめば十分です。</div>

---

<!-- _header: "考え" -->
<!-- _footer: "暗黙知は、頭の中にある「コツ」のことです" -->

## まず、暗黙知って何？

- **暗黙知**＝言葉にしにくい、経験から身についたコツや判断
- 例：「この結果、なんか変だな」と感じる勘
- 例：どこを見れば原因が分かるか、という目利き
- 頭の中だけにあると、**その人がいないと仕事が止まる**

<div class="point">これを「属人化（ぞくじんか）」と言います。知恵が1人に偏っている状態です。</div>

---

<!-- _header: "考え" -->
<!-- _footer: "喋って、ためて、取り出せる形にする" -->

## やりたいことは、シンプルです

<div class="flow">
<div class="box">AIとたくさん喋る</div>
<div class="arrow">→</div>
<div class="box">感じたこと・思ったことを書く</div>
<div class="arrow">→</div>
<div class="box dark">知恵の置き場（リポジトリ）</div>
</div>

- 評価の中で感じたこと・思ったことを、全部ナレッジ化する
- **ナレッジ**＝あとで使える形に残した知識のこと
- まずは自分の業務の暗黙知集約から始める

<div class="src">根拠：VISION.md「やりたいこと」</div>

---

<!-- _header: "考え" -->
<!-- _footer: "集めるのは人、組み合わせるのはAI" -->

## 人とAIの、役割分担

- いろいろな角度から考える処理は、**AIが得意**
- でも、その元になる知恵を集めるのは、**人にしかできない**
- だから、考えを分けて・並べて、AIが**取り出しやすく、しまいやすい形**にする
- 分け方そのもの（フォルダ分けなど）も、テーマの1つ

<div class="point">「知の構造化」＝知恵に住所をつけて、迷わず見つけられるようにすることです。</div>

---

<!-- _header: "理想像" -->
<!-- _footer: "小さな一歩が、みんなの加速につながる" -->

## 目指す姿は、5つの段階

| 段階 | どうなるか |
|---|---|
| 1 | まず、ナレッジを作る |
| 2 | 企業の価値になる暗黙知集約の第一歩になる |
| 3 | 業務が効率化し、属人化がほぐれる |
| 4 | それを使った学習環境ができる |
| 5 | 業務に携わる人が、学びながら加速できる |

<div class="src">根拠：VISION.md「理想像」</div>

---

<!-- _header: "理想像" -->
<!-- _footer: "ためて終わりではなく、話して増えていく" -->

## 大事なのは「循環」です

<div class="flow">
<div class="box">知恵が集まる</div>
<div class="arrow">→</div>
<div class="box">みんなで話す</div>
<div class="arrow">→</div>
<div class="box">アイデアが溢れる</div>
<div class="arrow">→</div>
<div class="box dark">新しい知恵が増える</div>
</div>

- 集めた知恵で、**人も勉強できる**
- 新しく入った人も、AIと喋ってスキルアップできる
- そして、その人だけのアイデアが出てくる

---

<!-- _header: "理想像" -->
<!-- _footer: "AIは、率直に言ってくれる相棒" -->

## AIには、こんな相棒でいてほしい

- 上司や業務のパートナーのように、**率直に指摘できる**
- 自分に都合のいい返事だけをしない
- たまった知恵を、**事実に基づいて**取り出してくる
- 温かみはあってよい。量は人それぞれ調整できればよい
- 振る舞いは、AGENTS.mdなどの**動作設計**で決められるはず

<div class="point">AGENTS.md＝AIへの「お仕事の約束ごと」を書くファイルです。</div>

---

<!-- _header: "きっかけ" -->
<!-- _footer: "原体験はVISION.mdに、そのまま残してある" -->

## きっかけは、自分の原体験

- 2024年から、AIと喋り続けてスキルアップしてきた
- 難しい課題もAIに渡し、**理解できるまで話し続けた**
- 一緒に喋る並走感があって、諦めずにできた
- 「AIに頼る」のではなく、**実現させて自分の知識にする**のが軸
- この体験を、みんなにも味わってほしい

<div class="point">これは1人の体験談（逸話）です。証明ではなく、出発点としてVISION.mdに入っています。</div>

---

<!-- _header: "根拠の置き方" -->
<!-- _footer: "願いと根拠は、混ぜない" -->

## 大事な約束：願いと根拠を分ける

- **理想像**は、要望・方向性として置く
- **根拠**は、論文や実践知の調査で集める
- 調査で集めた根拠の方を、重視する
- だから資料は「気持ちの正本」と「根拠データ」に分かれている

<div class="point">VISION.md＝考えと気持ちの正本。根拠は別ファイルに集め、要点だけリンクします。</div>

---

<!-- _header: "資料の地図" -->
<!-- _footer: "迷ったら、まずこの地図に戻る" -->

## 資料全体の地図

| 置き場所 | 中身 |
|---|---|
| VISION.md | 考え・理想像・原体験の正本 |
| research-*.md（5本） | 調査レポート全文 |
| knowledge/（00〜44） | 1テーマ1ファイルの知識メモ |
| knowledge/INDEX.md | 知識メモの目次と読む順番 |
| template.md など | すり合わせて埋める空の土台 |

---

<!-- _header: "調査レポート" -->
<!-- _footer: "理論と実践、両方から調べた" -->

## 調査レポート① 理論編と実践編

- **research-2026-12-17.md（理論編）**
  - 公式情報と論文が中心。クレジットの仕組み、生産性の研究、モデル評価の基本
- **research-practical-2026-12-17.md（実践編）**
  - Qiita・Zennなど、実務者のやり方と失敗談が中心
- 理論だけでも、体験談だけでも決めないための2本立て

<div class="point">実践編の話は「誰かの体験」が混ざります。実証とは区別して読みます。</div>

---

<!-- _header: "調査レポート" -->
<!-- _footer: "言葉の意味と、知恵の並べ方を調べた" -->

## 調査レポート② 解説編と構造化編

- **research-hooks-glossary-2026-12-17.md（解説編）**
  - hook・denyなどの知らない言葉を、用語集つきで解説
- **research-knowledge-structure-2026-12-17.md（知の構造化）**
  - 知恵をどう分けて、どう取り出すかの設計
  - 結論は「新しい発明は要らず、既存部品の組み合わせでよい」

<div class="point">hook＝決まったタイミングで必ず走る小さなプログラム。deny＝「これは禁止」という設定です。</div>

---

<!-- _header: "調査レポート" -->
<!-- _footer: "理想像は、条件付きで強く支持された" -->

## 調査レポート③ 理想像の根拠調査

- **research-vision-evidence-2026-12-17.md**
- 結論は「**条件付きで強く支持**」
- 問い方・置き場・ヒント型の対話などを**セットにしたとき**に、属人化がほぐれ、学習が進むと期待できる
- 無条件に「AIと話せば育つ」とは、証拠は言っていない
- 詳しい深掘りは knowledge/37〜44 に続く

---

<!-- _header: "気をつけること" -->
<!-- _footer: "答えをくれるAIは、学びを弱くすることがある" -->

## 正直な注意① 答え型AIの害

- 答えをすぐくれるAIは、その場の成績は上がっても、**AIなしの力は下がる**ことが研究で示された
- 本人はその低下に、気づきにくい
- 逆に、**ヒント型**（答えを言わず手がかりを出す）なら害は消えた
- だから「自分の初案を先に出す」順序が大事

<div class="point">「頼るのではなく実現させる」は、どこまで任せるかの線引きの話です。</div>

---

<!-- _header: "気をつけること" -->
<!-- _footer: "優しい返事と、似たアイデアに注意" -->

## 正直な注意② 迎合と均質化

- **迎合**＝AIが相手に合わせて、同意ばかりしてしまうこと
  - 温かくするほど、誤りや迎合が増えるという研究もある
- **アイデアの均質化**＝みんなの案が似てきてしまうこと
  - AIは個人の質を上げるが、集団の案は似てくる
- 対策は、人が先に案を出し、AIは選ぶ・批判する・広げる役に回すこと

---

<!-- _header: "デッキ案内" -->
<!-- _footer: "01から順に読めば、全体がつながる" -->

## この先のデッキ01〜06

| デッキ | テーマ |
|---|---|
| 01 | クレジット節約とROI（お金と効果の話） |
| 02 | エージェントの使い方（hook・deny・失敗パターン） |
| 03 | モデル評価とアノテーション |
| 04 | MS365 Copilot・用語集・月末報告の型 |
| 05 | 暗黙知の集約と構造化（並べ方と取り出し方） |
| 06 | 理想像の根拠と、気をつけること |

<div class="point">01〜06は全部用意できています。気になる所から読んでも大丈夫です。</div>

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="big">喋ってためた知恵が、みんなの加速になる</div>

- 集めるのは人、組み合わせるのはAI
- 理想像と根拠は分けて置き、根拠を重視する
- 次はデッキ01「クレジット節約とROI」へ
