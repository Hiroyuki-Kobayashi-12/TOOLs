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

# 暗黙知の集約と構造化

## 頭の中の知恵を、取り出せる形にする

知識ファイル6点（30〜35）のやさしい紹介

暗黙知＝言葉にしにくい、経験で身についた知恵


---

<!-- _header: "全体像" -->
<!-- _footer: "集める・置く・引き出す・取り出す・測る、の6点です" -->

## このデッキで紹介する6点

| 役割 | ファイル |
|---|---|
| 集める | `30-tacit-knowledge-repo.md` |
| 置く土台 | `31-knowledge-structure-foundation.md` |
| 置き方の型 | `32-structure-methods.md` |
| 引き出す | `33-knowledge-elicitation.md` |
| 取り出す | `34-retrieval-design.md` |
| 測る | `35-knowledge-value-measurement.md` |

---

<!-- _header: "30 集約のテーマ" -->
<!-- _footer: "喋って外に出すことが、集約の始まりです" -->

## テーマは「暗黙知の集約」

- AIと喋って、自分の知識を詰めた**置き場所**を作る
- 集める例：判断の理由、実験の記録、失敗と手戻り
- 言葉にしにくい**判断基準**（境界の見分け方など）も対象
- 個人の知が、他の人もAIも使える資産になる

<div class="src">元資料：knowledge/30-tacit-knowledge-repo.md</div>

---

<!-- _header: "30 集約のテーマ" -->
<!-- _footer: "感じたことを消さないのが、大事な約束です" -->

## 進め方の型は5ステップ

<div class="flow">
<div class="box">喋る</div>
<div class="arrow">→</div>
<div class="box">言葉にする</div>
<div class="arrow">→</div>
<div class="box dark">構造化する</div>
<div class="arrow">→</div>
<div class="box">確かめる</div>
</div>

- 断片メモを投げ、AIが番号付きで質問する
- 自分の言葉を残し、AIの言い換えで**上書きしない**
- 疑問は「未解決」と明示して、後で確かめる

---

<!-- _header: "31 構造化の土台" -->
<!-- _footer: "人は知を出し、AIは組み合わせる分担です" -->

## 人とAIの役割分担

- 人：経験・判断・感覚を、喋って**外に出す**（AIには代われない）
- AI：出てきた知を組み合わせ、分類し、必要な場面で取り出す
- 置き場所：人とAIの接点。収納と取り出しの**型を両方決める**

<div class="point">競馬の話は、原典が見つからなかった逸話です。根拠には使いません。</div>

---

<!-- _header: "31 構造化の土台" -->
<!-- _footer: "置き場所は1つ、切り口はたくさん" -->

## 構造は3つの層で考える

- **フォルダ**：置き場所は1つだけに決める（迷わないため）
- **タグ**：工程・対象・確からしさなど、切り口を増やす
- **リンク**：ノート同士を繋ぐ。孤立したノートは取り出されない
- 1ノート1テーマ。結論を冒頭に置く

<div class="src">元資料：knowledge/31-knowledge-structure-foundation.md</div>

---

<!-- _header: "32 置き方の型" -->
<!-- _footer: "新しい発明は要らず、部品の組み合わせでよい" -->

## 骨格は3層の組み合わせ

<div class="flow">
<div class="box">生資料<br>そのまま保存</div>
<div class="arrow">→</div>
<div class="box dark">ノート<br>繋がった知識</div>
<div class="arrow">→</div>
<div class="box">運用ルール<br>決めごと</div>
</div>

- 操作は、取り込む・検索して還元する・健全性を検査する、の3つ
- 索引と履歴が、全体を見渡す地図になる
- 規模が小さいうちは、難しい検索なしでも回るという主張がある（未検証）

---

<!-- _header: "32 置き方の型" -->
<!-- _footer: "1ファイルに、1つの判断だけを書きます" -->

## ノートの書き方の約束

- **1ファイル1判断**。長くなったら分ける
- 手順・基準表・理由・事例を、1ファイルに混ぜない
- 冒頭に結論と要約を置き、開くかどうか決められるように
- 必須項目は少なく。多いと、書くことが止まってしまう

<div class="src">元資料：knowledge/32-structure-methods.md</div>

---

<!-- _header: "32 置き方の型" -->
<!-- _footer: "リンクに意味を持たせると、辿りやすくなります" -->

## 繋ぎ方にも意味を持たせる

- リンクは「関連」だけでなく、裏付け・反証・置き換えと区別する
- 逆向きのリンクは手書きせず、**自動で作る**
- まだ書いていない領域へのリンクは、地図として残してよい
- 入口は、運用ルール＋索引の3点セット

<div class="point">題名は「〜について」ではなく、結論を含む文にすると探しやすくなります。</div>

---

<!-- _header: "33 引き出し方" -->
<!-- _footer: "説明させるより、事例を語らせる方が出てきます" -->

## 知恵は「事例」から引き出す

- 抽象的に「大事なことは？」と聞いても、出てきにくい
- 難しかった**実事例1件**を軸に、順に聞く型がある
- 何に気づいたか、何を見ていたかを深掘りする
- 「もし条件が違ったら？」も聞く

<div class="src">元資料：knowledge/33-knowledge-elicitation.md</div>

---

<!-- _header: "33 引き出し方" -->
<!-- _footer: "聞く側のAIも、まだ検証の途中です" -->

## AIインタビュアーは未検証の部分が多い

- 模擬の相手では高い再現率が出たが、**実在の専門家では未検証**
- 質問は1回に数問まで。答えられない項目は「未確認」と残す
- まず生の記録を保存し、それから型に整える
- 最後に要約を見せ、**承認してから**確定する

<div class="point">競馬で儲かった話は自己申告が中心で、反証もあります。逸話として扱います。</div>

---

<!-- _header: "34 取り出し方" -->
<!-- _footer: "索引から入り、必要なものだけ読みます" -->

## 探し方は「索引→検索→該当だけ」

- AIは意味検索・文字検索・ファイル名検索を使い分ける
- 全部が毎回渡るわけではない。大事なものは**明示して渡す**
- 関係ない生成物やログは、検索から外しておく
- 常時読む指示は短く。知識そのものではなく**場所の案内**だけ

<div class="src">元資料：knowledge/34-retrieval-design.md</div>

---

<!-- _header: "34 取り出し方" -->
<!-- _footer: "守る部分は機械に、判断は人に" -->

## 古くなった知識の扱い

- 必須項目・リンク切れ・孤立ノートは、機械が点検する
- 見直し期限は、知識の種類ごとに変える
- 新旧が食い違ったら、古い方を消さず**置き換えとして残す**
- 週に少し、月に一度、棚卸しの時間を決めておく

---

<!-- _header: "35 価値の測り方" -->
<!-- _footer: "かけた量と、再利用された回数を並べます" -->

## 価値は「再利用」で測る

- 費用側：使った量と時間を、記録に残す
- 効果側：ノートが判断に**使われた回数**を数える
- 見つからなかった質問も記録する（知識の穴が分かる）
- 検索が速くなった等の宣伝数字は、根拠に使わない

<div class="src">元資料：knowledge/35-knowledge-value-measurement.md</div>

---

<!-- _header: "35 価値の測り方" -->
<!-- _footer: "実例はあるが、効果の保証ではありません" -->

## 実例と、始めるときの確認リスト

- 公開されている実例が表で整理されている（型の参考になる）
- 始める前に、代表的な質問への回答時間を測っておく
- 最初の1件は、失敗事例の聞き取りから始める提案
- 週15分の棚卸しを、予定に固定する

<div class="point">「索引だけで足りる」等の主張は未検証です。自分の記録で判断します。</div>

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="big">喋って出し、型に置き、<br>使われた回数で測る</div>

- 人は知を出し、AIは組み合わせて取り出す
- 置き場所は1つ、切り口はタグとリンクで増やす
- 逸話と実証を分け、未検証は未検証と書く
