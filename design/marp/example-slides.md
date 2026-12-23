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
      linear-gradient(90deg, #f2c230, #f2c230),
      repeating-linear-gradient(115deg, rgba(255,255,255,0.05) 0 2px, rgba(255,255,255,0) 2px 14px),
      linear-gradient(115deg, rgba(14,40,65,0.97) 0%, rgba(21,96,130,0.93) 38%, rgba(15,158,213,0.8) 62%, rgba(21,96,130,0.5) 80%, rgba(255,255,255,0) 97%);
    background-size: 100% 5px, 100% 84px, 100% 84px;
    background-position: 0 84px, 0 0, 0 0;
    background-repeat: no-repeat;
    color: #14202e;
    font-family: "Noto Sans JP", "Noto Sans CJK JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif;
    font-size: 28px;
    line-height: 1.65;
    padding: 100px 48px 76px 48px;
    display: flex; flex-direction: column; justify-content: flex-start;
    height: 720px; box-sizing: border-box;
    /* 日本語の折り返し：文節を意識し、助詞や1文字だけが次行に残る形を避ける */
    line-break: strict; overflow-wrap: break-word; text-wrap: pretty;
  }
  /* タイトル領域は固定高さ。1行でも2行でも本文の開始位置は変わらない */
  /* 作業領域は最大高さ360px。結論行の上端より手前で必ず終わる安全領域。
     内容が多い画面では部品側が縮み、結論行・ページ番号に重ねない */
  .body {
    flex: 1 1 auto; min-height: 0; max-height: 360px; width: 100%;
    display: flex; flex-direction: column; justify-content: space-evenly; gap: 16px;
    /* タイトル下端と結論行の間で見た目の真ん中に置くための光学補正 */
    transform: translateY(-18px);
  }
  .body > * { min-height: 0; flex-shrink: 1; }
  .body > :first-child { margin-top: 0; }
  .body > :last-child { margin-bottom: 0; }
  li { margin-bottom: 10px; }
  header {
    position: absolute; top: 20px; left: 44px;
    color: #ffffff; font-size: 29px; font-weight: 800; letter-spacing: 2px;
  }
  footer {
    position: absolute; left: 48px; right: 48px; bottom: 20px;
    border-top: 2px solid transparent;
    border-image: linear-gradient(90deg, #156082, rgba(185,198,214,0.4)) 1;
    padding-top: 9px;
    color: #0033cc; font-size: 23px; font-weight: 700;
  }
  footer::before { content: "■ "; color: #0f9ed5; font-size: 16px; vertical-align: 3px; }
  section::after { color: #333333; font-size: 16px; font-weight: 700; }
  h1 { color: #156082; font-size: 30px; font-weight: 800; text-align: left; letter-spacing: 1px; margin: 0 0 2px 0; }
  h2 {
    color: #14202e; font-size: 40px; font-weight: 800; text-align: left;
    line-height: 1.3; margin: 0; border: none;
    flex: 0 0 184px; height: 184px; box-sizing: border-box; padding-top: 56px;
    display: flex; flex-direction: column; justify-content: flex-start;
  }
  /* タイトル＋リード文の領域。右側の隙間に1〜2行の補足を置ける。
     リード文があってもなくても本文の開始位置は変わらない */
  .title-area {
    flex: 0 0 184px; height: 184px; box-sizing: border-box; padding-top: 56px;
    display: flex; align-items: flex-start; gap: 36px; width: 100%;
  }
  .title-area h2 { flex: 0 1 auto; height: auto; padding-top: 0; max-width: 54%; }
  .lead {
    flex: 1 1 0; min-width: 0;
    font-size: 22px; line-height: 1.5; font-weight: 500; color: #445364;
    border-left: 4px solid #f2c230; padding: 12px 0 0 16px;
    text-wrap: balance;
  }
  h2::after {
    content: ""; display: block; width: 88px; height: 5px; border-radius: 3px;
    background: linear-gradient(90deg, #156082, #0f9ed5 65%, #f2c230);
    margin: 12px 0 0 0; flex: 0 0 auto;
  }
  h3 { font-size: 30px; font-weight: 800; }
  strong { color: #0033cc; }
  .red { color: #c81e3a; font-weight: 800; }
  table { font-size: 23px; line-height: 1.45; margin: 0 auto; border-collapse: separate; border-spacing: 0; width: 1184px; display: table; }
  th { background: #d9e4f2; color: #14202e; font-weight: 800; border-bottom: 2.5px solid #0e2841; }
  td, th { border: 1px solid #b9c6d6; padding: 13px 16px; }
  tr:nth-child(even) td { background: #f4f8fc; }
  code { background: #eef3fa; color: #0e2841; }
  pre { background: #eef3fa; font-size: 21px; line-height: 1.5; border: 1.5px solid #156082; border-radius: 10px; }
  .src {
    font-size: 20px; color: #555f6b; margin-top: 12px;
    border-left: 4px solid #156082; padding-left: 10px; line-height: 1.5;
  }
  .big { font-size: 36px; font-weight: 800; text-align: center; line-height: 1.55; }
  .point {
    background: #f7f0dc; color: #6e5f1e; font-weight: 700; font-size: 26px;
    padding: 14px 22px 14px 18px; margin-top: 0; line-height: 1.5; text-wrap: balance;
    border-left: 7px solid #c9a227; border-radius: 0 12px 12px 0;
  }
  .flow { display: flex; align-items: stretch; gap: 10px; margin: 0; }
  .box {
    flex: 1; border: 2px solid #156082; background: #eaf2fa; color: #0e2841;
    font-weight: 700; text-align: center; padding: 22px 10px; font-size: 27px; line-height: 1.45;
    border-radius: 12px; box-shadow: 0 1.5px 4px rgba(14,40,65,0.13);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
  }
  .box.dark { background: linear-gradient(135deg, #0e2841, #156082); border-color: #0e2841; color: #ffffff; }
  .box.yuzu { background: #fff3d6; border-color: #d9a91f; }
  .box small { font-size: 20px; font-weight: 500; margin-top: 6px; }
  .arrow { align-self: center; color: #156082; font-size: 30px; font-weight: 800; }
  .cols { display: flex; gap: 24px; }
  .col { flex: 1; }
  .col h3 { text-align: center; margin: 4px 0 12px 0; }
  .cards { display: flex; gap: 22px; margin: 0; }
  .card {
    flex: 1; background: #ffffff; border: 2px solid #b9c6d6; border-top: 10px solid #156082;
    border-radius: 16px; padding: 24px 26px; font-size: 26px; line-height: 1.5;
    /* 最小高さは作業領域360pxに流れ図と並んでも収まる168pxまで。
       これ以上大きくしたい画面では、カード単独で置く */
    min-height: 168px; text-wrap: balance;
    box-shadow: 0 2px 6px rgba(14,40,65,0.10);
  }
  .card.yuzu { border-top-color: #f2c230; }
  /* 淡いパレット（Canva試作と共通。面にだけ使い、文字は濃い色） */
  .card.pale-blue { background: #dceff7; border-top-color: #7fb8d8; }
  .card.pale-yuzu { background: #fff0c2; border-top-color: #f2c230; }
  .card.pale-pink { background: #fbe3ea; border-top-color: #e79bb4; }
  .card.pale-mint { background: #dff3e6; border-top-color: #8fc7a5; }
  .card.pale-lavender { background: #e9e4f7; border-top-color: #b3a6dd; }
  /* スポットイラスト：タイトル横・空状態・区切りに置く。本文には重ねない */
  .spot { text-align: center; font-size: 64px; line-height: 1.2; }
  .spot img { max-height: 180px; }
  .card h3 { margin: 0 0 8px 0; font-size: 28px; line-height: 1.35; }
  .lane { display: flex; align-items: stretch; gap: 10px; margin: 0; }
  .tag {
    flex: 0 0 110px; display: flex; align-items: center; justify-content: center;
    background: #0e2841; color: #ffffff; font-size: 21px; font-weight: 800;
    border-radius: 10px; letter-spacing: 1px; text-align: center;
  }
  .tag.llm { background: #156082; }
  .tag.env { background: #5b7a8c; }
  .lane .box { font-size: 25px; padding: 24px 8px; }
  .num {
    display: inline-flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; border-radius: 50%;
    background: #0f9ed5; color: #ffffff; font-size: 19px; font-weight: 800;
    margin-right: 7px; vertical-align: 2px;
  }
  .box.dark .num { background: #f2c230; color: #0e2841; }
  .discard {
    flex: 1; border: 2px dashed #9aa7b4; background: #f4f6f8; color: #5c6672;
    font-weight: 700; text-align: center; padding: 16px 8px; font-size: 24px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
  }
  .loop {
    margin-top: 0; background: #eef6fb; border: 1.5px solid #b9d6ea; border-radius: 12px;
    color: #0e4da4; font-weight: 800; font-size: 24px; text-align: center; padding: 12px;
  }
  .layers { display: flex; flex-direction: column; gap: 12px; margin: 0; }
  .layer {
    display: flex; align-items: center; gap: 18px;
    border: 2px solid #156082; background: #eaf2fa; border-radius: 12px;
    padding: 16px 22px; font-size: 26px; line-height: 1.5; font-weight: 700; color: #0e2841;
  }
  .layer .tag { flex: 0 0 150px; padding: 8px 0; }
  .imgframe {
    border: 2px dashed #9aa7b4; background: #f7fafc; border-radius: 16px;
    min-height: 240px; display: flex; align-items: center; justify-content: center;
    color: #5c6672; font-size: 26px; font-weight: 700; text-align: center; padding: 24px;
  }
  .caption { font-size: 20px; color: #555f6b; text-align: center; margin-top: 10px; }
  section.title {
    background-size: cover;
    background-image:
      radial-gradient(circle at 88% 18%, rgba(242,194,48,0.55) 0 54px, rgba(242,194,48,0) 56px),
      linear-gradient(125deg, #0e2841 0%, #123f6e 34%, #156082 58%, #0f9ed5 82%, #7cc4e8 100%);
    color: #ffffff; text-align: center; padding: 0 48px;
    display: flex; flex-direction: column; justify-content: center; align-items: center;
  }
  section.title h1 { color: #ffffff; font-size: 54px; text-align: center; }
  section.title h2 { color: #eaf6ff; font-size: 31px; text-align: center; flex: 0 0 auto; height: auto; display: block; margin: 10px 0 18px 0; }
  section.title h2::after { display: none; }
  section.title strong { color: #ffd166; }
  section.title header, section.title footer { display: none; }
  section.title ul { list-style: none; padding: 0; text-align: center; font-size: 26px; }
  section.divider {
    background-size: cover;
    background-image:
      radial-gradient(circle at 90% 82%, rgba(242,194,48,0.5) 0 44px, rgba(242,194,48,0) 46px),
      linear-gradient(125deg, #0e2841 0%, #156082 60%, #0f9ed5 100%);
    color: #ffffff; padding: 0 48px;
    display: flex; flex-direction: column; justify-content: center;
  }
  section.divider h1 { color: #ffffff; font-size: 48px; text-align: left; }
  section.divider header, section.divider footer { display: none; }
---

<!-- _class: title -->
<!-- _header: "" -->
<!-- _footer: "" -->

# ゆずデザイン見本

## 大きな文字と図解で、全体を使うスライド

- design/DESIGN.md の見本です
- 2026-12-22

---

<!-- _header: "考え方" -->
<!-- _footer: "読めることが最優先、装飾は文字を隠さない" -->

<div class="title-area">
<h2>読めることが、すべての土台</h2>
<div class="lead">デザインの判断に迷ったら、まず「読めるか」で決める。<br>それがゆずデザインの出発点です。</div>
</div>

<div class="body">

- 白背景に、本文28px・見出し40pxの大きな文字
- フォントは **Noto Sans JP** でそろえる
- 青基調に、ゆず色は面と線で少しだけ足す
- 画面全体を使って、図解を大きく置く

<div class="point">迷ったら「スマホで読めるか」で判断する。読めなければ、文字を減らして図解に変える。</div>

</div>

---

<!-- _header: "流れ" -->
<!-- _footer: "流れは文章ではなく、図に語らせる" -->

<div class="title-area">
<h2>考えを形にする流れ</h2>
<div class="lead">話して終わりにせず、実施して結果を見て、発表までを1セットにします。</div>
</div>

<div class="body">

<div class="flow">
<div class="box">話す<small>意見を出し合う</small></div>
<div class="arrow">→</div>
<div class="box">考える<small>仮説を立てる</small></div>
<div class="arrow">→</div>
<div class="box dark"><span><span class="num">実</span>実施する</span><small>手を動かす</small></div>
<div class="arrow">→</div>
<div class="box">結果を見る<small>影響を確かめる</small></div>
<div class="arrow">→</div>
<div class="box yuzu">発表する<small>知として残す</small></div>
</div>

- 自分で考えたことが影響を与えるから、考える理由になる
- 良くなっても悪くなっても、次を考える材料になる

</div>

---

<!-- _header: "構造" -->
<!-- _footer: "層で分けると、置き場と役割が迷わない" -->

## ナレッジは3層に分ける

<div class="body">

<div class="layers">
<div class="layer"><span class="tag">手順 How</span>読めば再現できる形で残す（README・入口ページ）</div>
<div class="layer"><span class="tag llm">判断 Why</span>なぜそう決めたかを残す（知のカード）</div>
<div class="layer"><span class="tag env">結果 What</span>数値と図で残す（軽量記録）</div>
</div>

- 3層がそろうと、後から来た人が循環に入れる

</div>

---

<!-- _header: "比較" -->
<!-- _footer: "比較はカードで並べ、違いを一目で見せる" -->

## 2つの進め方を比べる

<div class="body">

<div class="cards">
<div class="card">
<h3>講義型</h3>
聞いて理解する形。情報は届くが、<br>発言は一部の人に偏りやすい。
</div>
<div class="card yuzu">
<h3>ワークショップ型</h3>
話して考える形。全員が言語化し、<br>知のカードとして残る。
</div>
</div>

- どちらが正しいかではなく、目的に合う方を選ぶ

</div>

---

<!-- _header: "表" -->
<!-- _footer: "表の見出し行は薄青、数字はそろえて読む" -->

<div class="title-area">
<h2>6か月メソッドの進み方</h2>
<div class="lead">環境構築から最終まとめまで、<br>各時期に「残るもの」を決めて進みます。</div>
</div>

<div class="body">

| 時期 | やること | 残るもの |
|---|---|---|
| 1〜2か月目 | 環境構築、理解、小規模学習 | 調査資料、学習結果 |
| 3〜4か月目 | 評価環境、施策実施、分析 | 評価まとめ、学習・評価 |
| 5〜6か月目 | ONNX化、実装、最終まとめ | ONNXモデル、実装環境 |

<div class="src">環境構築 → 理解 → 実践 → まとめ、という流れです。</div>

</div>

---

<!-- _header: "画像" -->
<!-- _footer: "画像は大きく置き、キャプションで読み方を示す" -->

## 全体像は画像で見せる

<div class="body">

<div class="imgframe">ここに説明画像を置く<br>（画面の半分以上を占める大きさで）</div>

<div class="caption">図：全体の流れ。文字は大きく短く、誤字がないか目で確認する。</div>

</div>

---

<!-- _header: "分担" -->
<!-- _footer: "担当で分ける図はスイムレーンで見せる" -->

<div class="title-area">
<h2>誰が何をするか</h2>
<div class="lead">人は問いと判断、AIは候補と記録。<br>分担を決めると、自分の考えが残ります。</div>
</div>

<div class="body">

<div class="lane">
<div class="tag">人</div>
<div class="box"><span class="num">1</span>問いを決める</div>
<div class="box"><span class="num">3</span>結果を読み解く</div>
<div class="box"><span class="num">5</span>発表する</div>
</div>
<div class="lane">
<div class="tag llm">AI</div>
<div class="box"><span class="num">2</span>候補を出す</div>
<div class="box"><span class="num">4</span>記録を整える</div>
<div class="discard">判断は任せない</div>
</div>

<div class="loop">話す → 考える → 実施 → 結果 → 発表、の循環を回す</div>

</div>

---

<!-- _class: divider -->

# まとめ

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="body">

<div class="big">大きな文字と図解で、<span class="red">楽しい</span>と思える資料に</div>

- 読めることが最優先、白背景と大きな文字
- 青基調にゆず色を少し、図解は大きくふんだんに
- 1画面1メッセージ、下部に1行結論

</div>

---

<!-- _header: "淡い感じ" -->
<!-- _footer: "淡い色は面に、文字は濃く。かわいさはTPOで分ける" -->

## 淡いパレットとスポットイラスト

<div class="body">

<div class="cards">
<div class="card pale-pink"><h3>family・日記</h3>かわいさ濃いめ。飾りとイラスト多めでよい。</div>
<div class="card pale-blue"><h3>勉強会・知識</h3>温かいが読みやすさ優先。白を多めに残す。</div>
<div class="card pale-yuzu"><h3>全体・デザイン</h3>ゆず色は面と線の差し色だけ。</div>
</div>

<div class="spot">🍋 🐑 🐰</div>

</div>
