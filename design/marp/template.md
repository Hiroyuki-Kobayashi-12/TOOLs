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

# タイトルをここに

## サブタイトル（1行で何の資料か）

- 発表者（役割名でも大丈夫です）
- 日付

---

<!-- _header: "目的" -->
<!-- _footer: "1スライド1メッセージ、下部に結論を1行" -->

<div class="title-area">
<h2>見出しは「結論の形」で書く</h2>
<div class="lead">右側の隙間にはリード文を1〜2行置けます。<br>問い・前提・一言説明用です。</div>
</div>

<div class="body">

本文は28px、見出しは40px。文字は大きめが基本です。

- 重要な語は **青字** で拾えるようにする
- 本当に強調したい1語だけ <span class="red">赤字</span> にする
- ゆず色は面と線の差し色だけに使う

<div class="point">補足・注意・前提はクリーム色ボックスに入れる。本文と混ぜない。</div>

<div class="src">根拠・参考：資料名やリンクをここに置く</div>

</div>

---

<!-- _header: "手順" -->
<!-- _footer: "図は大きく置き、画面全体を使う" -->

## 流れは図で見せる

<div class="body">

<div class="flow">
<div class="box">入力<small>何を受け取るか</small></div>
<div class="arrow">→</div>
<div class="box">処理<small>何をするか</small></div>
<div class="arrow">→</div>
<div class="box dark"><span><span class="num">核</span>核となる処理</span><small>一番伝えたい所</small></div>
<div class="arrow">→</div>
<div class="box yuzu">出力<small>何が残るか</small></div>
</div>

- 箱は薄青＋青枠、核の箱だけ濃紺＋白字
- 矢印は文章で説明し直さない（図が説明を担う）

</div>

---

<!-- _class: divider -->

# 第X部：セクションの区切り

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="body">

<div class="big">最後に残す1文を、大きく中央に置く</div>

- 持ち帰りは3点まで
- 次に議論したい問いを置いて終える

</div>
