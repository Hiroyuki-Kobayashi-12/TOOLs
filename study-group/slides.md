---
marp: true
theme: default
paginate: true
size: 16:9
header: "DLC26 勉強会"
footer: ""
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

# DLC26 勉強会の土台

## 考えを形にする、ワークショップ型の勉強会

現状のリポジトリでできることの紹介

---

<!-- _header: "目的" -->
<!-- _footer: "1年を通して、3つの力を少しずつ深める" -->

## 1年で深めたい3つ

<div class="cols">
<div class="col">

### コミュニケーション

話して、聞いて、違いを比べる力

</div>
<div class="col">

### 分析

結果を見て、理由を考え、次を決める力

</div>
<div class="col">

### 深層学習への興味

自分でもっと色々なことをやりたい気持ち

</div>
</div>

<div class="point">テーマは顔検出。ただし育てたいのは、テーマを超えて使える力です。</div>

---

<!-- _header: "体験の核" -->
<!-- _footer: "影響を与えるから、考える理由になる" -->

## 自分で考えたことが、モデルに影響を与える

- 自分で考えた結果は、モデルの精度に**しっかり影響を与えます**
- 良くなるかもしれないし、悪くなるかもしれません。でも、それは**悪くありません**
- 影響を与えるということは、**考える理由になる**からです

<div class="big">その影響を自分の目で見て、<span class="red">楽しい</span>と思えること</div>

- 自分でもっと色々なことをやりたい、と思える体験を目指します

---

<!-- _header: "進め方" -->
<!-- _footer: "考えを形にすることが重要" -->

## 考えを形にする流れ

<div class="flow">
<div class="box">話す</div>
<div class="arrow">→</div>
<div class="box">考える</div>
<div class="arrow">→</div>
<div class="box dark">実施する</div>
<div class="arrow">→</div>
<div class="box">結果を出す</div>
<div class="arrow">→</div>
<div class="box">発表する</div>
</div>

- その人ならではのアイデアは、**AIを使って出してもかまいません**
- 一緒に話して出た結果だからです
- 大事なのは、実施して、結果を出して、**発表するところまで**が1セット

---

<!-- _header: "メソッド" -->
<!-- _footer: "環境構築 → 理解 → 実践 → まとめ" -->

## 6か月メソッド（実際にやった流れ）

| 時期 | 実施内容 | 提出物 |
|---|---|---|
| 1か月目 | 環境構築、Kaggle起動、Dataset理解 | 環境構築、調査資料 |
| 2か月目 | YOLO理解、小規模学習 | 調査資料、学習結果 |
| 3か月目 | 評価環境構築、モデル分析 | 評価まとめ、学習・評価 |
| 4か月目 | 施策実施、モデル分析 | 学習・評価、アプリ検討 |
| 5か月目 | ONNX化、実装、モデル分析 | 学習結果、ONNXモデル |
| 6か月目 | 最終まとめ、実装 | 最終まとめ、実装環境 |

- やるだけでなく、**形にして残す**ところまでが1セットです

---

<!-- _header: "初学者への広げ方" -->
<!-- _footer: "ゴールを下げるのではなく、入口を広げる" -->

## 初学者用に優しく広げる

- **用語は図と直感でそろえる**：AP、IoU、難易度の意味を絵でつかむ
- **評価手法を具体的に**：TP／FP／FN、Precision／Recallの意味から
- **ハイパーパラメータを示す**：「これをいじったら変わる」が分かれば実験できる
- **最初の実験は小さく1つだけ変える**。記録と見方はテンプレートとビューアでそろえる
- **挑戦課題**：評価スクリプトなど、自分で必要だと思った技術を実践してもよい

<div class="point">詰まったら聞ける場所と、後から追いつける記録を残します。</div>

---

<!-- _header: "土台" -->
<!-- _footer: "現状のリポジトリで、ここまでできる" -->

## 現状のリポジトリでできること

<div class="lane">
<div class="tag">書く</div>
<div class="box">VS Codeで変更</div>
<div class="arrow">→</div>
<div class="box">GitHubへPush</div>
</div>

<div class="lane">
<div class="tag llm">学ぶ</div>
<div class="box">Kaggleで学習</div>
<div class="arrow">→</div>
<div class="box dark">ローカルで評価・記録</div>
</div>

<div class="lane">
<div class="tag env">比べる</div>
<div class="box">ビューアで比較</div>
<div class="arrow">→</div>
<div class="box">ディスカッション</div>
</div>

- DLC-FaceDetectionに、実験台帳とビューアの土台があります

---

<!-- _header: "評価・分析" -->
<!-- _footer: "評価は採点ではなく、自分の考えの影響を見ること" -->

## 評価・分析に重きを置く理由

- AI時代において、**考えることが重要**になります
- その考えたこと、その人の知が、**これからの価値**になります
- 手を動かして実現させる力を身につけるにも、深層学習の精度向上という
  **答えのない研究的な取り組み**は効果的です
- 自分で評価する仕組みも作ることになります

<div class="point">だから、評価と分析に重きを置きます。</div>

---

<!-- _header: "ディスカッション" -->
<!-- _footer: "全員が話せる環境と、残る記録" -->

## ディスカッションの仕組み

- 毎回テーマを決め、**人数次第でグループ分け**して全員が話せる環境にする
- 別々のチームの考えは、発表ではなく**比較で共有**する
  （「あっちと何が違ったか」を話す）
- 出力は**知のカード**に残す：決まったこと・割れた意見・次に試すこと・根拠
- GitHubでナレッジ管理し、Teamsでも随時展開する
  （Teamsは入口、GitHubが正本）

<div class="loop">話す → 言語化される → カードに残る → 次の人が引ける</div>

---

<!-- _header: "実験台帳" -->
<!-- _footer: "影響が見えるから、次を考えたくなる" -->

## 実験台帳とビューア

- 実験は **EXP001、EXP002** と自動採番。実験1回＝1コミット
- GitHubには軽量記録、ローカルには詳細分析とモデル
- **カテゴリ別評価**：場面61種 × 難易度で AP／Precision／Recall／TP／FP／FN
- ビューアの**行列ビュー**で、全体・難易度別／カテゴリ別を切り替えて比較
- PR曲線は難易度3本を同時に表示。苦手画像と差分も見られます

<div class="point">「どこで、どう影響が出たか」まで分かるから、次に試すことが考えられます。</div>

---

<!-- _header: "締め" -->
<!-- _footer: "会社や周りの都合に合わせて調整できます" -->

## 調整相談

- これは「これをやりたい」という要望ではなく、
  **現状のリポジトリでできること**の提示です
- 時期、人数、進め方は、会社や周りの都合で**調整できます**
- 6か月メソッドを土台に、初学者用に優しく広げる形を考えています

<div class="big">まずは、どう進めるか一緒に相談させてください</div>
