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
  }
  /* タイトル領域は固定高さ。1行でも2行でも本文の開始位置は変わらない */
  .body {
    flex: 1 1 auto; min-height: 0; width: 100%;
    display: flex; flex-direction: column; justify-content: space-evenly; gap: 20px;
    /* タイトル下端と結論行の間で見た目の真ん中に置くための光学補正 */
    transform: translateY(-18px);
  }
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
    padding: 15px 22px 15px 18px; margin-top: 0;
    border-left: 7px solid #c9a227; border-radius: 0 12px 12px 0;
  }
  .flow { display: flex; align-items: stretch; gap: 10px; margin: 0; }
  .box {
    flex: 1; border: 2px solid #156082; background: #eaf2fa; color: #0e2841;
    font-weight: 700; text-align: center; padding: 28px 10px; font-size: 27px;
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
    border-radius: 16px; padding: 28px 26px; font-size: 26px; min-height: 200px;
    box-shadow: 0 2px 6px rgba(14,40,65,0.10);
  }
  .card.yuzu { border-top-color: #f2c230; }
  .card h3 { margin: 0 0 10px 0; font-size: 28px; }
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
    padding: 18px 22px; font-size: 26px; font-weight: 700; color: #0e2841;
  }
  .layer .tag { flex: 0 0 150px; padding: 8px 0; }
  .imgframe {
    border: 2px dashed #9aa7b4; background: #f7fafc; border-radius: 16px;
    min-height: 280px; display: flex; align-items: center; justify-content: center;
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
  /* この資料だけの微調整：表を作業領域に収める／2x2カード */
  td, th { padding: 8px 14px; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; width: 100%; }
  .grid2 .card { min-height: 0; padding: 16px 24px; font-size: 24px; }
  .grid2 .card h3 { font-size: 27px; margin-bottom: 6px; }
  .lane .box { padding: 18px 8px; }
  .flow5 .box { font-size: 24px; padding: 20px 6px; }
  .flow5 .box small { font-size: 19px; }
---

<!-- _class: title -->
<!-- _header: "" -->
<!-- _footer: "" -->

# 顔検出DLC26リポジトリで
# できること

## 考えを形にする、ワークショップ型の勉強会

- 現状のリポジトリでできることの紹介
- 会社や周りの都合に合わせて調整できます

---

<!-- _header: "目的" -->
<!-- _footer: "1年を通して、3つの力を少しずつ深める" -->

<div class="title-area">
<h2>1年で深めたい3つ</h2>
<div class="lead">テーマは顔検出。ただし育てたいのは、テーマを超えて使える力です。</div>
</div>

<div class="body">

<div class="cards">
<div class="card">
<h3>コミュニケーション</h3>
話して、聞いて、違いを比べる力
</div>
<div class="card yuzu">
<h3>分析</h3>
結果を見て、理由を考え、次を決める力
</div>
<div class="card">
<h3>深層学習への興味</h3>
自分でもっと色々なことをやりたい気持ち
</div>
</div>

<div class="point">知識を入れるだけでなく、考えて、形にして、伝えるまでを体験します。</div>

</div>

---

<!-- _header: "体験の核" -->
<!-- _footer: "影響を与えるから、考える理由になる" -->

<div class="title-area">
<h2>考えがモデルに影響を与える</h2>
<div class="lead">精度が上がるかどうかだけが、実験の価値ではありません。</div>
</div>

<div class="body">

<div class="flow">
<div class="box">自分の考え<small>施策を1つ選ぶ</small></div>
<div class="arrow">→</div>
<div class="box dark">実験する<small>学習して評価する</small></div>
<div class="arrow">→</div>
<div class="box">精度が変わる<small>良くても、悪くても</small></div>
<div class="arrow">→</div>
<div class="box yuzu">なぜ？を考える<small>次の実験につながる</small></div>
</div>

<div class="big">影響を自分の目で見て、<span class="red">楽しい</span>と思えること</div>

</div>

---

<!-- _header: "進め方" -->
<!-- _footer: "考えを形にすることが重要" -->

<div class="title-area">
<h2>考えを形にする流れ</h2>
<div class="lead">その人ならではのアイデアは、AIを使って出してもかまいません。</div>
</div>

<div class="body">

<div class="flow">
<div class="box">話す</div>
<div class="arrow">→</div>
<div class="box">考える</div>
<div class="arrow">→</div>
<div class="box dark">実施する</div>
<div class="arrow">→</div>
<div class="box">結果を出す</div>
<div class="arrow">→</div>
<div class="box yuzu">発表する</div>
</div>

<div class="point">一緒に話して出た結果だから、発表するところまでが1セットです。</div>

</div>

---

<!-- _header: "メソッド" -->
<!-- _footer: "環境構築 → 理解 → 実践 → まとめ" -->

<div class="title-area">
<h2>6か月メソッド</h2>
<div class="lead">実際にやった流れです。やるだけでなく、形にして残すところまでが1セットです。</div>
</div>

<div class="body">

| 時期 | 実施内容 | 提出物 |
|---|---|---|
| 1か月目 | 環境構築、Kaggle起動、Dataset理解 | 環境構築、調査資料 |
| 2か月目 | YOLO理解、小規模学習 | 調査資料、学習結果 |
| 3か月目 | 評価環境構築、モデル分析 | 評価まとめ、学習・評価 |
| 4か月目 | 施策実施、モデル分析 | 学習・評価、アプリ検討 |
| 5か月目 | ONNX化、実装、モデル分析 | 学習結果、ONNXモデル |
| 6か月目 | 最終まとめ、実装 | 最終まとめ、実装環境 |

</div>

---

<!-- _header: "初学者への広げ方" -->
<!-- _footer: "ゴールを下げるのではなく、入口を広げる" -->

<div class="title-area">
<h2>初学者用に優しく広げる</h2>
<div class="lead">詰まったら聞ける場所と、後から追いつける記録を残します。</div>
</div>

<div class="body">

<div class="grid2">
<div class="card">
<h3>用語は図と直感で</h3>
AP、IoU、難易度の意味を絵でつかむ
</div>
<div class="card yuzu">
<h3>評価手法を具体的に</h3>
TP／FP／FN、Precision／Recallの意味から
</div>
<div class="card">
<h3>ハイパーパラメータを示す</h3>
「これをいじったら変わる」が分かれば実験できる
</div>
<div class="card yuzu">
<h3>挑戦課題も選べる</h3>
評価スクリプトなど、自分で必要だと思った技術を実践
</div>
</div>

<div class="point">最初の実験は小さく1つだけ。記録はテンプレートとビューアでそろえます。</div>

</div>

---

<!-- _header: "土台" -->
<!-- _footer: "現状のリポジトリで、ここまでできる" -->

<div class="title-area">
<h2>リポジトリでできること</h2>
<div class="lead">DLC-FaceDetectionに、実験台帳とビューアの土台があります。</div>
</div>

<div class="body">

<div class="lane">
<div class="tag">書く</div>
<div class="box">VS Codeで変更</div>
<div class="arrow">→</div>
<div class="box">GitHubへPush<small>各自の実験Branch</small></div>
</div>
<div class="lane">
<div class="tag llm">学ぶ</div>
<div class="box">Kaggleで学習<small>冒頭確認 → Save Version</small></div>
<div class="arrow">→</div>
<div class="box dark">ローカルで評価・記録</div>
</div>
<div class="lane">
<div class="tag env">比べる</div>
<div class="box">ビューアで比較</div>
<div class="arrow">→</div>
<div class="box yuzu">ディスカッション</div>
</div>

</div>

---

<!-- _header: "実験の回し方" -->
<!-- _footer: "実験1回＝1コミット、記録が自動で残る" -->

<div class="title-area">
<h2>実験の回し方</h2>
<div class="lead">GitHubとKaggleを扱うこと自体も、学びの一部です。</div>
</div>

<div class="body">

<div class="flow">
<div class="box">GitHub<small>実験BranchにPush</small></div>
<div class="arrow">→</div>
<div class="box">Kaggle<small>冒頭確認して本学習</small></div>
<div class="arrow">→</div>
<div class="box dark">評価・記録<small>EXP自動採番</small></div>
<div class="arrow">→</div>
<div class="box yuzu">比較・考察<small>ビューアで見る</small></div>
</div>

<div class="loop">変えるのは1つずつ。影響が見えるから、次に試すことが考えられます。</div>

</div>

---

<!-- _header: "評価・分析" -->
<!-- _footer: "評価は採点ではなく、自分の考えの影響を見ること" -->

<div class="title-area">
<h2>評価・分析に重きを置く理由</h2>
<div class="lead">答えはAIが出してくれる時代だからこそ、問いの立て方と結果の読み方が残ります。</div>
</div>

<div class="body">

<div class="cards">
<div class="card">
<h3>考える力</h3>
AI時代に重要になるのは、考えること
</div>
<div class="card yuzu">
<h3>その人の知</h3>
考えたことが、これからの価値になる
</div>
<div class="card">
<h3>実現する力</h3>
答えのない取り組みで、手を動かして形にする
</div>
</div>

<div class="point">自分で評価する仕組みも作ることになります。それ自体が実現力の訓練です。</div>

</div>

---

<!-- _header: "実験台帳" -->
<!-- _footer: "影響が見えるから、次を考えたくなる" -->

<div class="title-area">
<h2>実験台帳とビューア</h2>
<div class="lead">「どこで、どう影響が出たか」まで分かる形にしています。</div>
</div>

<div class="body">

<div class="layers">
<div class="layer"><span class="tag">GitHub</span>軽量記録だけを共有（EXP001、EXP002と自動採番）</div>
<div class="layer"><span class="tag llm">ローカル</span>詳細分析とモデルは手元に置く</div>
<div class="layer"><span class="tag env">ビューア</span>行列ビューで全体・難易度別／カテゴリ別を切り替えて比較</div>
</div>

<div class="point">カテゴリ別評価は場面61種 × 難易度。PR曲線は難易度3本同時、苦手画像と差分も見られます。</div>

</div>

---

<!-- _header: "ディスカッション" -->
<!-- _footer: "比較で共有すると、意見の違いが見える" -->

<div class="title-area">
<h2>ディスカッションの手法</h2>
<div class="lead">講義ではなく、毎回テーマを決めて話すワークショップ型です。60分の型を決めておきます。</div>
</div>

<div class="body">

<div class="flow flow5">
<div class="box">問い共有<small>5分・問いを1つ</small></div>
<div class="arrow">→</div>
<div class="box">グループ討議<small>25分・3〜4人</small></div>
<div class="arrow">→</div>
<div class="box dark">比較共有<small>15分・何が違ったか</small></div>
<div class="arrow">→</div>
<div class="box">カード化<small>10分・1枚書く</small></div>
<div class="arrow">→</div>
<div class="box yuzu">締め<small>5分・次を1つ決める</small></div>
</div>

<div class="point">発表ではなく比較で共有します。「うちはこう考えた」ではなく「あっちと何が違ったか」を話すと、判断の理由が見えます。</div>

</div>

---

<!-- _header: "ナレッジ化" -->
<!-- _footer: "残すことで、見返して学び、次に試せる" -->

<div class="title-area">
<h2>ナレッジ化とAI活用</h2>
<div class="lead">話し合った内容や実験の判断を、短い「知のカード」にして残します。</div>
</div>

<div class="body">

<div class="flow flow5">
<div class="box">知のカード<small>決まったこと<br>割れた意見</small></div>
<div class="arrow">→</div>
<div class="box">索引に載せる<small>次に試すこと<br>根拠も一緒に</small></div>
<div class="arrow">→</div>
<div class="box dark">後から見返す<small>判断を振り返る</small></div>
<div class="arrow">→</div>
<div class="box">AIと整理する<small>アイデア出しも</small></div>
<div class="arrow">→</div>
<div class="box yuzu">新しい問い<small>次の実験につながる</small></div>
</div>

<div class="loop">残しておくと、参加者自身が後から見返して学べます。次に試すことにもつながります。</div>

</div>

---

<!-- _header: "土台づくり" -->
<!-- _footer: "土台がしっかりしていると、参加者が迷わない" -->

<div class="title-area">
<h2>リポジトリをしっかり作る</h2>
<div class="lead">勉強会の質は、置き場と導線の作り込みでも決まります。入口から辿れる形にします。</div>
</div>

<div class="body">

<div class="layers">
<div class="layer"><span class="tag">手順 How</span>入口ページ（README）から、GitHub・Kaggle・評価の手順へ辿れる</div>
<div class="layer"><span class="tag llm">判断 Why</span>知のカードに、なぜそう決めたか・割れた意見を残す</div>
<div class="layer"><span class="tag env">結果 What</span>実験台帳とビューアで、数値と影響を比べられる</div>
</div>

<div class="point">テンプレートと置き場がそろうと、来年以降のテーマにも同じ型を転用できます。</div>

</div>

---

<!-- _header: "運用の提案" -->
<!-- _footer: "権限・公開範囲を、会社として管理できる形に" -->

<div class="title-area">
<h2>GitHub運用の提案</h2>
<div class="lead">現状は個人のGitHubでオープンに実施しています。勉強会として続けるなら、持ち方も相談したいところです。</div>
</div>

<div class="body">

<div class="cards">
<div class="card">
<h3>現状</h3>
個人アカウントで公開実施。管理は個人に寄ります
</div>
<div class="card yuzu">
<h3>提案</h3>
会社としてのGitHub（Organization）を持つと、権限と公開範囲を管理しやすくなります
</div>
<div class="card">
<h3>費用</h3>
無料版で問題ないと考えています。privateも含め必要な範囲はまかなえます
</div>
</div>

<div class="point">公開でよい議論と、社内に閉じる議論の境界も、ここで決められます。</div>

</div>

---

<!-- _header: "締め" -->
<!-- _footer: "会社や周りの都合に合わせて調整できます" -->

<div class="title-area">
<h2>調整相談</h2>
<div class="lead">これは要望ではなく、現状のリポジトリでできることの提示です。</div>
</div>

<div class="body">

<div class="cards">
<div class="card">
<h3>時期・人数</h3>
開始時期と間隔、グループ分けを相談できます
</div>
<div class="card yuzu">
<h3>進め方</h3>
6か月メソッドと60分の型を土台に、入口を広げます
</div>
<div class="card">
<h3>GitHubの持ち方</h3>
会社としてのGitHubと、公開範囲の決め方を相談できます
</div>
</div>

<div class="big">まずは、どう進めるか一緒に相談させてください</div>

</div>
