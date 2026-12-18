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

# MS365と実践

## 計画は相談相手に、作るのは実装役に分ける

知識ファイル8点のやさしい紹介

2026年12月時点の調査メモが元です


---

<!-- _header: "全体像" -->
<!-- _footer: "8点は「使う・渡す・確かめる・伝える」の道具です" -->

## このデッキで紹介する8点

| 役割 | ファイル |
|---|---|
| 使う | `15-ms365-copilot-practice.md` |
| 渡す | `template.md` / `ms365-handoff.md` |
| 確かめる | `07` / `19` / `26`（未確認と出典） |
| 言葉を知る | `24-glossary.md` |
| 伝える | `29-month-end-report.md` |

<div class="point">全部を一度に読まなくて大丈夫です。必要な場面で開くための地図です。</div>

---

<!-- _header: "15 MS365の実践" -->
<!-- _footer: "無料版は、資料を渡して初めて読んでくれます" -->

## 無料版は「渡した資料だけ」を読む

- 無料版は、社内のメールやファイルを**自分では探しに行かない**
- 聞きたい資料は、**添付するか貼り付けて**渡す
- 1日に使える回数に上限がある、という報告もある
- 上限は環境で変わりうるので、**自分の画面が正解**

<div class="src">元資料：knowledge/15-ms365-copilot-practice.md（実務者の報告を含む）</div>

---

<!-- _header: "15 MS365の実践" -->
<!-- _footer: "ノートブックは、決めた資料だけを根拠に答えます" -->

## 資料をまとめる「ノートブック」

- 決めたファイルだけを根拠に答える、**専用の棚**のような仕組み
- 棚に入れた資料の外は、勝手に探さない
- 入れられる数には上限がある（目安は数十件から）
- Markdown（.md）が正式対応かは**未確認**。貼り付け等の代替を用意する

<div class="point">大事なファイルは、フォルダごとではなく1つずつ直接入れると確実です。</div>

---

<!-- _header: "15 MS365の実践" -->
<!-- _footer: "往復を減らすコツは、1回で全部渡すことです" -->

## 計画役と実装役を分ける

<div class="flow">
<div class="box">相談相手<br>計画・整理</div>
<div class="arrow">→</div>
<div class="box">人が確認</div>
<div class="arrow">→</div>
<div class="box dark">実装役<br>作る・確かめる</div>
</div>

- 1回の送信に、資料・出力の形・判定基準を**全部入れる**
- 「資料にないことは、決めずに未決へ分けて」と頼む
- 成果はチャットではなく**ファイルに残して**渡す

---

<!-- _header: "template 空の土台" -->
<!-- _footer: "最初に決めるのは、目的と測り方です" -->

## 空の土台は、決めることのリスト

- 目的・期間・何を判断したいかを、**すり合わせて埋める**型
- 最初に聞く質問が8つ用意されている
- 例：報告は誰に何枚で見せるか／人が必ず判断する部分はどこか
- 推測で埋めず、**答えをもらってから**作業に入る

<div class="src">元資料：template.md（業務の具体は書かれていない空の土台）</div>

---

<!-- _header: "template 空の土台" -->
<!-- _footer: "記録は、始める前に見積もりを書くのがコツです" -->

## 節約と記録の約束ごと

- 大きく試す前に、**小さい範囲で試して**から広げる
- 調査は強いモデル、定型作業は安いモデルに分ける
- 作業前に「AIなしなら何時間か」を書いておく
- 終わったら、変更・確認・使った量を短く残す

<div class="point">後から思い出す見積もりは、速くなった気がして膨らみやすいからです。</div>

---

<!-- _header: "ms365-handoff 引き継ぎ" -->
<!-- _footer: "全部渡さず、3段階に分けて渡します" -->

## 知識ファイルは3段階で渡す

| 段階 | 渡すもの |
|---|---|
| まず6点 | 引き継ぎ文・索引・要約2点・手順・空の土台 |
| 話題が出たら | 節約／強制の仕組み／評価／報告など |
| 参照用 | 出典・未確認・調査レポート全文 |

- 全部一度に渡すと、**回数制限と文脈**を圧迫する
- 必要な話題ごとに、番号で指定してもらう

<div class="src">元資料：ms365-handoff.md</div>

---

<!-- _header: "ms365-handoff 引き継ぎ" -->
<!-- _footer: "決まったことと未決定を、毎回分けて残します" -->

## すり合わせの返事の形

- **決まったこと**／**未決定（番号付き質問）**
- **次アクション**（誰が・何を・いつまでに）
- **食い違い・要確認**（2つの知識が違うとき）
- 質問は小出しにせず、1回にまとめる

<div class="point">食い違いを勝手に決めず、確認事項として出すのが約束です。</div>

---

<!-- _header: "07 不確実性と出典" -->
<!-- _footer: "分からないことは、分からないと書いてあります" -->

## 価格と効果は、使う直前に確かめる

- 価格や割引は**変わるのが速い**。公式で再確認する
- 使える量の出所（個人枠か共有か）は、管理者確認が要る
- 1回ごとの使用量は公式には通常追えない。台帳は**概算が前提**
- 生産性の研究は古い世代の道具が対象で、そのまま当てはまらない

<div class="src">元資料：knowledge/07-uncertainty-and-sources.md</div>

---

<!-- _header: "19 未検証の主張" -->
<!-- _footer: "うわさと確認済みを分けるための一覧です" -->

## まだ信じてはいけない話の一覧

- 設定形式や障害の話など、**公式の裏付けがない**主張を表で明示
- 数字の原典が未確認なものは、そのまま引用しない
- 実際の使用量の実測報告は乏しく、多くは**試算**
- 企業の生産性の数字は、定義が違い**横に比べられない**

<div class="point">「未確認」と書くこと自体が、後で困らないための守りです。</div>

---

<!-- _header: "24 用語集" -->
<!-- _footer: "知らない言葉は、ここで1つずつ引けます" -->

## 用語集は「意味・例・なぜ大事か」の3点セット

- 例：**ハーネス**＝モデルを囲んで動かす仕組み全体
- 例：**報酬ハッキング**＝点数だけ上げて、本来の目的を外すこと
- 例：**プロンプトインジェクション**＝読んだ文章の中の指示に、AIが従ってしまうこと
- どれも、機械学習の身近な例つきで説明されている

<div class="src">元資料：knowledge/24-glossary.md</div>

---

<!-- _header: "24 用語集" -->
<!-- _footer: "数字の言葉も、やさしく引けます" -->

## 評価と報告の言葉も入っている

- **p値**＝差がないとしたら、偶然でこれだけ偏る確率
- **ゴールデンセット**＝正解が確定した、品質の高い評価データ
- **反事実**＝「AIがなかったらどうだったか」という比べる相手
- **損益分岐**＝費用と価値がちょうど釣り合う点

<div class="point">小さい差は誤差かもしれない、と気づくための言葉集です。</div>

---

<!-- _header: "26 フックの未確認" -->
<!-- _footer: "自動で守る仕組みにも、未確認が残っています" -->

## フック周りの注意点

- フック＝決まった場面で**自動で走る小さな仕組み**
- 提供状況は版で変わるので、小さく試して確かめる
- 「指示を無視する」研究の数字は、原典未読のため引用注意
- 使用量を自動で取る方法は**確認できていない**。当面は自己申告＋照合

<div class="src">元資料：knowledge/26-hooks-unverified-sources.md</div>

---

<!-- _header: "29 月末報告の型" -->
<!-- _footer: "主役は使った量ではなく、残った価値です" -->

## 報告は「判断してもらう」ための資料

- 決めてもらうのは、**上限を緩める価値があるか**どうか
- 1枚目に、結論と根拠の数字を置く
- 示すのは、費用・浮いた時間・使われた成果・失敗
- 詳細は後ろに回し、忙しい人でも1枚で判断できる形に

<div class="src">元資料：knowledge/29-month-end-report.md</div>

---

<!-- _header: "29 月末報告の型" -->
<!-- _footer: "良い数字と悪い数字を、同じ場所に置きます" -->

## 数字は保守的に、正直に出す

- 浮いた時間は、見積もりが**半分でも成り立つか**を併記する
- 失敗と手戻りも、自分から開示する
- 成果は「作ったもの」ではなく**使われたもの**だけ数える
- 割合（ROI％）は大きく見えるので主役にしない

<div class="point">感覚は測定の代わりになりません。事前の記録が根拠になります。</div>

---

<!-- _header: "29 月末報告の型" -->
<!-- _footer: "型が2つ用意されているので、埋めるだけです" -->

## 1枚サマリと詳細版の型

- **1枚サマリ**：結論・数字・成果・失敗・次の提案
- **詳細版**：目的・測り方・内訳・感度分析・限界
- 反論への答え方も、質問と答えの形で用意されている
- 緩める場合／緩めない場合、**両方の進み方**が書いてある

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="big">分けて渡し、確かめて、<br>正直に伝える</div>

- 計画と実装を分け、資料は段階的に渡す
- 未確認は未確認と書き、使う直前に確かめる
- 報告は、失敗も含めて判断材料にする
