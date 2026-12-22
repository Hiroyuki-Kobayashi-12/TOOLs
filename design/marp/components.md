# components — 図解部品集

Marpスライドで使う図解部品です。
[template.md](template.md) のCSSが入っている前提で、
HTMLをコピーして貼るだけで使えます。
図解は大きく置き、画面全体を使うのが基本です。

## 配置の約束（タイトル固定位置）

通常スライドは、見出し（`##`）の後に本文全体を
`<div class="body">` で囲みます。タイトル＋リード文は上部の真ん中あたりに固定し、
タイトル領域は固定高さなので、
タイトルが1行でも2行でも本文の開始位置はそろいます。

メイン（本文・図解）は固定の作業領域の真ん中に置きます。
判断するときは作業領域だけではなく、タイトル下端と結論行の間という
全体の位置と相対的に見てください。内容が少ない画面でメインが下がって
見えないよう、`.body` は上下の余白を均等に配り、見た目の真ん中へ
少し上へ補正します。部品側に上下marginを足して位置を調整せず、
中央配置に任せてください。

```markdown
## 見出しは結論の形で書く

<div class="body">

本文や図解をここに置く

</div>
```

## リード文（lead）

タイトル右側〜図解の上の隙間に置く、1〜2行の補足文です。
このページの問い・前提・一言説明を置くときに使います。
タイトル領域の高さは固定なので、リード文があってもなくても
本文・図解の開始位置は変わりません。
文字は22px・やや薄い色で、タイトルより目立たせません。
結論や本文の繰り返しには使わず、読み手の入口になる一言に留めます。

```html
<div class="title-area">
<h2>誰が何をするか</h2>
<div class="lead">人は問いと判断、AIは候補と記録。分担を決めると、AIを使っても自分の考えが残ります。</div>
</div>

<div class="body">

本文や図解をここに置く

</div>
```

## 流れ図（flow）

手順や循環を見せるとき。核の箱だけ濃紺、最後の箱はゆず色地も選べます。

```html
<div class="flow">
<div class="box">入力<small>何を受け取るか</small></div>
<div class="arrow">→</div>
<div class="box dark"><span><span class="num">核</span>核となる処理</span><small>一番伝えたい所</small></div>
<div class="arrow">→</div>
<div class="box yuzu">出力<small>何が残るか</small></div>
</div>
```

## スイムレーン＋番号チップ（lane）

担当や工程で分けて見せるとき。残らないものは破線グレーの箱（discard）。

```html
<div class="lane">
<div class="tag">人</div>
<div class="box"><span class="num">1</span>問いを決める</div>
<div class="box"><span class="num">3</span>結果を読み解く</div>
</div>
<div class="lane">
<div class="tag llm">AI</div>
<div class="box"><span class="num">2</span>候補を出す</div>
<div class="discard">判断は任せない</div>
</div>
<div class="loop">話す → 考える → 実施 → 結果 → 発表、の循環を回す</div>
```

## 比較2列（cards）

2つの方式や考え方を並べて比べるとき。上帯の色で区別します。

```html
<div class="cards">
<div class="card">
<h3>方式A</h3>
特徴を短く。対応する項目は同じ高さにそろえる。
</div>
<div class="card yuzu">
<h3>方式B</h3>
特徴を短く。違いが一目で分かるようにする。
</div>
</div>
```

## 3層図（layers）

層や段階の構造を見せるとき。ラベルの色で層を区別します。

```html
<div class="layers">
<div class="layer"><span class="tag">手順 How</span>読めば再現できる形で残す</div>
<div class="layer"><span class="tag llm">判断 Why</span>なぜそう決めたかを残す</div>
<div class="layer"><span class="tag env">結果 What</span>数値と図で残す</div>
</div>
```

## 表（table）

数値や項目の比較。見出し行は薄青、偶数行はゼブラ。
表は横幅いっぱいに広がります。

```markdown
| 項目 | 方式A | 方式B |
|---|---|---|
| 特徴 | ここに短く | ここに短く |
| 数値 | 0.00 | **0.00** |
```

## 2列テキスト（cols）

表の読み方や、左右で対になる説明を置くとき。

```html
<div class="cols">
<div class="col"><h3>左の読み</h3>

- 解釈をここに
</div>
<div class="col"><h3>右の読み</h3>

- 解釈をここに
</div>
</div>
```

## 結論行（footer）

各スライドの下部に置く青字1行。スライド冒頭のコメントで差し替えます。

```markdown
<!-- _footer: "このスライドの結論を1行で" -->
```

## 補足ボックス（point）

前提・注意・補足を本文と分けて置くとき。クリーム地＋金の左帯。

```html
<div class="point">補足・注意・前提はここに入れる。本文と混ぜない。</div>
```

## 根拠・参考（src）

根拠やリンクを小さく明示するとき。

```html
<div class="src">根拠・参考：資料名やリンクをここに置く</div>
```

## 画像の配置枠（imgframe）とキャプション

説明画像を置く場所。実際は画像ファイルに差し替え、
キャプションで読み方を示します。

```html
<div class="imgframe">ここに説明画像を置く</div>
<div class="caption">図：何の図か、どう読むかを1行で。</div>
```

## 大きな1文（big）

まとめや見せ場で、最後に残す1文を大きく中央に置くとき。

```html
<div class="big">最後に残す1文を、大きく中央に置く</div>
```
