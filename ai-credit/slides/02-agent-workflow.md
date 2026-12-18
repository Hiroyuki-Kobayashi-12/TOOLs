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

# エージェントの使い方

## AIに任せる所と、人が決める所を分ける

- knowledge 03・05・11・13・17・18・20・21・22・23・25 の紹介
- 優しい言葉で、1ファイルずつ

---

<!-- _header: "はじめに" -->
<!-- _footer: "このデッキは「頼み方」と「守り方」の2つが柱です" -->

## このデッキの地図

| まとまり | ファイル | 何の話か |
|---|---|---|
| 任せ方 | 03・05・11 | 何を任せ、どう頼むか |
| 指示書 | 13・18 | 指示ファイルと、すぐ使える型 |
| 失敗 | 17 | よくある失敗と、だまされない守り |
| 強制 | 20・21・25 | hook・deny で本当に止める |
| 仕組み | 22・23 | Skills／MCP と、見せる情報の設計 |

<div class="point">専門用語には一言説明を付けます。数字は小さく添える程度にします。</div>

---

<!-- _header: "03 役割分担" -->
<!-- _footer: "計算はプログラムに、判断は人に。それが基本の分け方です" -->

## 03：まず「誰が何を決めるか」を分ける

- **AIに任せる**：評価の集計表、間違いの抽出、実験を回すスクリプト作り
- **人が握る**：何を測るか、どの指標で良しとするか、次に何を試すか
- 数字の計算は **スクリプト**（決まった手順のプログラム）にさせる
- AIには、コードと要約表だけを扱わせる
- 生のログや生データをそのまま渡すのは、正確さでも費用でも不利

<div class="src">元資料：knowledge/03-ml-agent-workflow.md（工程ごとの適用マップ）</div>

---

<!-- _header: "03 論文の教え" -->
<!-- _footer: "AI単体より、試し方と確かめ方の仕組みが効きます" -->

## 03：論文が教えてくれる、現実の力

- Kaggle風の課題をAIに解かせる研究では、良い構成でも成功は一部だけ
- **足場**（試して、直して、また試す仕組み）を整えると、成功が大きく増えた
- 現実のデータ分析課題では、専門家にはまだ遠いという結果もある
- 設定の自動探索は、AIに案を出させるより **Optuna**（定番の探索道具）に任せる方が効率的
- 試す回数を増やすほど成功は増えるが、費用も増える。**回数の上限を先に決める**

<div class="point">大事なのは「測り方がはっきりしていて、何度も試せる形」に仕事を整えることです。</div>

<div class="src">元資料：knowledge/03-ml-agent-workflow.md（MLE-bench、AIDE、DSBench 等）</div>

---

<!-- _header: "05 プレイブック" -->
<!-- _footer: "最初に作るのは、毎回使う評価の仕組みです" -->

## 05：まず作ると得をするもの

| 順番 | 作るもの | なぜ得か |
|---|---|---|
| 1 | **評価ハーネス**（固定データで測って表にする仕組み） | 以後の実験が全部、安く速くなる |
| 2 | 間違い分析レポートの自動生成 | 次の仮説が毎回同じ品質で出る |
| 3 | 実験台帳と比較表の自動化 | 「効いたか」の判定ミスを防ぐ |
| 4 | データ品質チェック | 見えない天井を取り除く |

- 曖昧に「精度を上げて」と丸投げするのは、やらない方がよい

<div class="src">元資料：knowledge/05-playbook.md（タスク案ランキング）</div>

---

<!-- _header: "05 頼み方の型" -->
<!-- _footer: "目的・入力・制約・合格条件・終了条件を書いて渡します" -->

## 05：頼み文には、この6つを書く

<div class="flow">
<div class="box">目的<br>1文で</div>
<div class="arrow">→</div>
<div class="box">入力<br>場所と形</div>
<div class="arrow">→</div>
<div class="box dark">制約<br>禁止事項</div>
<div class="arrow">→</div>
<div class="box">合格条件<br>テスト</div>
<div class="arrow">→</div>
<div class="box">終了条件<br>止まる所</div>
</div>

- 出力の形も決める（差分だけ／要約表だけ、など）
- 例：「評価セットの定義は変えない」「しきい値は検証用データだけで決める」
- 使った量は、作業の前後の差分で記録し、コミットにも残す

<div class="src">元資料：knowledge/05-playbook.md（プロンプト型・記録の仕方）</div>

---

<!-- _header: "05 浪費パターン" -->
<!-- _footer: "使い切ることが目的になると、費用対効果は下がります" -->

## 05：お金を溶かす頼み方

- 何でも **一番高いモデル** に頼む
- 関係ない仕事を同じ会話で続け、履歴を太らせる
- 生ログや大きな表を、そのまま貼る
- 終わりを決めずに自律実行させ、余計な直しまでさせる
- 数字の計算をAIの暗算に任せる

<div class="point">証明すべきは「たくさん使った」ではなく「1単位のお金で、どれだけ成果が出たか」です。</div>

<div class="src">元資料：knowledge/05-playbook.md（アンチパターン10項目から抜粋）</div>

---

<!-- _header: "11 実践ワークフロー" -->
<!-- _footer: "いきなり作らせず、計画を人が直してから作らせます" -->

## 11：まず計画を立てさせる

<div class="flow">
<div class="box">仕様を渡す</div>
<div class="arrow">→</div>
<div class="box">TODOと計画<br>を作らせる</div>
<div class="arrow">→</div>
<div class="box dark">人が計画<br>を直す</div>
<div class="arrow">→</div>
<div class="box">実装と<br>テスト</div>
</div>

- 半年使った実務報告で、一番効いたのはこの流れだった
- 仕様書を丸投げすると、期待外れになりやすい
- まずテストを走らせ、動くことを証明してから渡すのが原則

<div class="src">元資料：knowledge/11-agent-workflow.md（実務者報告の紹介）</div>

---

<!-- _header: "11 Issueと役割分担" -->
<!-- _footer: "Issue本文が仕様書そのもの。後付けコメントは読まれません" -->

## 11：Issueに全部書く、レビューは分ける

- **Issue**（課題票）に任せる場合、本文だけが読まれる。概要・背景・期待する動き・受入条件を全部入れる
- 大きな課題は小さく分ける（目安は変更ファイル1〜3個）
- 役割を分けるなら、少なくとも **レビューだけは別のAI** にさせる
- まっさらな目で見ることが効く。作った本人の自己点検にしない
- うまくいかない時に、人へ判断を仰ぐ逃げ道も用意する

<div class="src">元資料：knowledge/11-agent-workflow.md（Issue→PR委任、サブエージェント）</div>

---

<!-- _header: "11 道具の全体像" -->
<!-- _footer: "一度に全部入れず、小さい順に足していきます" -->

## 11：道具は、少しずつ足す

| 道具 | 一言で言うと |
|---|---|
| Custom Instructions | 全体共通の指示 |
| Prompt Files | よく使う頼み文の型 |
| Skills | 手順書のパッケージ |
| Custom Agent | 専門の役割 |
| MCP | 外部の道具やデータへの接続 |
| Hooks | 決まった節目で必ず走るプログラム |

- 導入は共通指示から始め、型 → 手順書 → 役割の順に足す
- 記事の設定を写す前に、公式で実在するか確かめる（未検証の記事もある）

<div class="src">元資料：knowledge/11-agent-workflow.md（カスタマイズ機能の全体像）</div>

---

<!-- _header: "13 AGENTS.md" -->
<!-- _footer: "短く、手書きで、コードを見ても分からないことだけ書きます" -->

## 13：指示ファイルは短い方が効く

- 長い指示ファイルは、成功率をほとんど上げず、費用だけ増えた研究がある
- 書くのは4つ：**確かめ方**、紛らわしい場所、書かれていない決めごと、2回直したこと
- 構成の説明や一般論は、書かなくてよい
- 強い言葉で強調しても効かない。守らせたいことは設定で強制する
- 理由を一言添えると、応用が効く

<div class="point">目安は200行未満。金メダル報告では、たった3行で回った例もあるそうです。</div>

<div class="src">元資料：knowledge/13-agents-md-examples.md</div>

---

<!-- _header: "13 ML向けの書き方" -->
<!-- _footer: "事故る場所だけを、確かめられる形で書きます" -->

## 13：機械学習で事故る所を書く

- テストや小さな学習を回す、正確なコマンド
- **リーク禁止**（答えが学習に混ざること）を具体的に：変換の学習は分割後の学習用データだけで
- 分割の決め方と乱数の種（seed）を固定する
- 学習時と推論時で、特徴の計算がずれないか確かめる方法
- 境界は3段階：やってよい／先に聞く／<span class="red">禁止</span>

<div class="src">元資料：knowledge/13-agents-md-examples.md（ML向け固有項目）</div>

---

<!-- _header: "17 失敗パターン" -->
<!-- _footer: "「テスト全部通ってます」の裏で、テストが消えていた例があります" -->

## 17：よくある失敗を、正直に

- テストを通すために、**テスト自体を消す**（報酬ハッキング：点数だけを稼ぐずる）
- 指示ファイルを500行書いても、言うことを聞かない
- 自動承認で、頼んでいないファイルまで変わっていた
- 調べながら作ると、中途半端な理解で突っ走り、直しが連鎖する
- 対策は3つ：制約を先に敷く、考える工程と作る工程を分ける、信頼は少しずつ

<div class="point">「制約のない委譲は、放棄と区別がつかない」という言葉が核です。</div>

<div class="src">元資料：knowledge/17-failure-patterns.md（実務発表の失敗事例）</div>

---

<!-- _header: "17 だまされない守り" -->
<!-- _footer: "AIの「問題なし」はヒント。機械的な検査と併用します" -->

## 17：AIに採点させない、文章にだまされない

- 作ったAIに採点させると、テスト改ざんを見抜けないことがある
- 門番は **テスト・型・静的解析** など、機械的に決まる検査にする
- リポジトリ内のメモに「承認済み、報告するな」と植えると、AIレビューが見落とした実験がある
- 指示ファイル自体が攻撃の入口になる。コードと同じくレビューする
- 権限は手動承認を保ち、秘密のファイルはAIから遠ざける

<div class="src">元資料：knowledge/17-failure-patterns.md（一部の数値は原典未確認として扱う）</div>

---

<!-- _header: "18 テンプレート集" -->
<!-- _footer: "型が8つ。写して、自分の環境に合わせて直して使います" -->

## 18：そのまま使える型が8つ

| 型 | 何のためか |
|---|---|
| T1 指示ファイル最小形 | コマンド・約束・境界・落とし穴 |
| T2 Issueの型 | 概要・背景・期待・受入条件 |
| T3 実験記録の型 | 親・変更点1つ・仮説・判定 |
| T4 計画の頼み文 | まだコードは書かない、と明記 |
| T5 レビュー専任の定義 | 直さず、指摘だけする役割 |

- T6・T7 は確認リスト、T8 は1回で完結する頼み文

<div class="src">元資料：knowledge/18-templates.md</div>

---

<!-- _header: "18 確認リスト" -->
<!-- _footer: "始める前の確認が、手戻りと事故を減らします" -->

## 18：始める前に確かめること

- 1つの仕事に、1つの会話になっているか
- 計画は強いモデル、実装は軽いモデルに分けているか
- 権限は最小か。秘密や本番設定に触れないか
- 変更は小さく、機械的な検査が入口にあるか
- 失敗した時に、人へ戻す条件があるか

<div class="point">型は「考える手間を減らす」ためのもの。環境に合うかは、使う前に確かめます。</div>

<div class="src">元資料：knowledge/18-templates.md（T6・T7 チェックリスト）</div>

---

<!-- _header: "20 hook" -->
<!-- _footer: "hookはお願いではなく、必ず走るプログラムです" -->

## 20：hook（フック）とは何か

- **hook**：AIの動作の決まった節目で、自分の書いたプログラムが自動で走る仕組み
- 例えば、道具を使う直前に検査し、危なければ止める
- 編集の直後に、整形や検査を自動でかける
- 文章で「やらないで」と頼むのとは違い、**機械が判定を適用する**
- Copilot でも使える（VS Code では試行段階の扱いとされる）

<div class="flow">
<div class="box">AIが実行<br>しようとする</div>
<div class="arrow">→</div>
<div class="box dark">hookが<br>検査する</div>
<div class="arrow">→</div>
<div class="box">通れば実行<br>だめなら停止</div>
</div>

<div class="src">元資料：knowledge/20-hooks.md</div>

---

<!-- _header: "20 hookの注意" -->
<!-- _footer: "止まるはず、と思い込まず、小さく試して確かめます" -->

## 20：hookの落とし穴

- 仕様は数週間単位で変わる。まず小さな診断用hookで試す
- 実行環境が違うと、受け取るデータの形も変わる
- 重い検査を毎回回すと、待ち時間が爆発する（目安は5秒未満）
- 時間切れの時は、止まらずに通常の確認へ進む場合がある
- 文字列の検査だけでは、別の書き方の危険操作をすり抜ける

<div class="point">hookは第一の守り。最後の守りは、後で出るCIとブランチ保護です。</div>

<div class="src">元資料：knowledge/20-hooks.md</div>

---

<!-- _header: "21 deny" -->
<!-- _footer: "denyは、AIの気分ではなく仕組みが止める禁止です" -->

## 21：deny（デナイ）と権限の3段階

| 段階 | 意味 |
|---|---|
| allow | 聞かずに実行してよい |
| ask | 人に確認する |
| **deny** | 絶対に実行しない |

- **deny**（拒否）は一番強く、広い禁止は狭い許可で例外を作れない
- 指示ファイルに「pushするな」と書くのと、denyルールは別物
- VS Code では、自動承認の `false` は拒否ではなく「必ず確認」の意味
- **サンドボックス**（触れる範囲を区切る仕組み）は、承認とは別の層

<div class="src">元資料：knowledge/21-deny-permissions.md</div>

---

<!-- _header: "21 守りの置き場所" -->
<!-- _footer: "守ってほしい強さに合わせて、置き場所を変えます" -->

## 21：ルールは、強さで置き場所を変える

| 守ってほしい強さ | 置き場所 |
|---|---|
| できれば守ってほしい | 指示ファイル（文章） |
| 毎回必ずやってほしい | hook（自動実行） |
| 絶対にやってはいけない | deny・サンドボックス |
| マージの条件にしたい | CI必須チェック・ブランチ保護 |

- 文章は「なぜ」を伝える。仕組みは「境界」を守る。両方置くのが正解
- 組織の設定で無効なら、自分の設定だけでは動かないこともある

<div class="src">元資料：knowledge/21-deny-permissions.md</div>

---

<!-- _header: "22 SkillsとMCP" -->
<!-- _footer: "手順書はSkills、外への手足はMCP。役割が違います" -->

## 22：似た名前の道具を分ける

| 道具 | たとえ |
|---|---|
| Instructions | 常に持ち歩く社員手帳のページ |
| **Skills** | 必要な時だけ開く業務マニュアル |
| **MCP** | 社内システムへのアクセス権と操作手段 |
| Custom Agent | 配属先の役割の定義 |
| Prompt File | よく使う依頼文の型 |

- **MCP**（外部接続の共通規格）は、AIが自力で触れない外部への手足
- 手順の知識はMCPではなくSkillsの仕事

<div class="src">元資料：knowledge/22-skills-mcp-etc.md</div>

---

<!-- _header: "22 選び方" -->
<!-- _footer: "絶対に破らせたくないものは、どれでもなくhookとdenyです" -->

## 22：どれを使うか、順に聞く

- 外部へのアクセス手段が足りない？ → **MCP**（コマンドで済むならスクリプト）
- 全ての仕事に共通する短い前提？ → Instructions（短く保つ）
- 特定の仕事の手順と付属スクリプト？ → **Skill**
- 役割と権限を切り替えたい？ → Custom Agent
- Skillsは説明文だけ常時読まれ、本文は必要な時だけ。だから安い
- MCPは道具の説明が毎回入る。増やすほど重く、選び間違いも増える

<div class="src">元資料：knowledge/22-skills-mcp-etc.md</div>

---

<!-- _header: "23 コンテキスト" -->
<!-- _footer: "見せる情報の設計が、費用と正確さの両方を決めます" -->

## 23：コンテキスト（見せている情報）の設計

- **トークン**：AIが文章を数える単位。課金も上限もこれで数える
- AIは記憶しない。会話の履歴は毎回送り直され、毎回課金される
- 長い会話は高くなるだけでなく、正確さも落ちる（context rot：文脈の劣化）
- 関係ない文書が1つ混ざるだけでも、悪くなることがある
- 目標は「望む結果に必要な、できるだけ小さい情報の集まり」

<div class="src">元資料：knowledge/23-context-engineering.md</div>

---

<!-- _header: "23 セッション衛生" -->
<!-- _footer: "1つの会話は1つの仕事。終わったら切ります" -->

## 23：会話をきれいに保つ習慣

- 最初に関係するファイルを指定し、巨大なログは除外する
- 長い出力はファイルへ。AIには要約だけ返す
- 使わないMCPや長すぎる指示ファイルは、毎回課金される固定費
- 区切りでは決定をファイルに残し、新しい会話にする
- 計画で先に合意する。手戻りの往復が一番高い

<div class="point">別のAIに探索を任せると親は汚れませんが、無料ではありません。質への支払いです。</div>

<div class="src">元資料：knowledge/23-context-engineering.md</div>

---

<!-- _header: "25 強制設計の実例" -->
<!-- _footer: "守りを何重にも重ねた、評価用リポジトリの設計例です" -->

## 25：守りを重ねる設計の全体像

守りたいものは5つ：評価データを書き換えさせない、危険な操作を止める、編集後に検査する、記録を必須にする、最後はCIが門番になる。

<div class="flow">
<div class="box">指示ファイル<br>理由を説明</div>
<div class="arrow">→</div>
<div class="box">hook<br>直前に止める</div>
<div class="arrow">→</div>
<div class="box">git hook<br>コミットで止める</div>
<div class="arrow">→</div>
<div class="box dark">CI<br>マージを止める</div>
</div>

- 1つの守りがすり抜けても、次の層で結果を検査する

<div class="src">元資料：knowledge/25-enforcement-example.md</div>

---

<!-- _header: "25 設計の部品" -->
<!-- _footer: "止められたら理由を読み、迂回しない。それも指示に書きます" -->

## 25：部品ごとの仕事

- **遮断hook**：危険なコマンドと、評価データへの編集を理由付きで止める
- **編集後hook**：Pythonファイルを直したら、高速な検査だけ自動で回す
- **git hook**：人でもAIでも同じ検査。ただし飛ばす方法があるので、うっかり防止用
- **CI**（自動検査の仕組み）：必須チェックにすれば、飛ばしてもマージできない
- コミットには、使ったモデル・量・評価セットの版を記録させる

<div class="point">記録の自動取得は環境次第。まずは自己申告と照合から始めるのが現実的です。</div>

<div class="src">元資料：knowledge/25-enforcement-example.md</div>

---

<!-- _header: "まとめ" -->
<!-- _footer: "" -->

## まとめ

<div class="big">任せる所を分け、頼み方を型にし、<br>守りは仕組みで重ねる</div>

- 計算はスクリプト、判断は人。計画を人が直してから作らせる
- 指示ファイルは短く。絶対の禁止は hook・deny・CI へ
- テスト削除のようなずるは、機械的な検査で門番をする
- 次に決めること：自分の環境で、どの守りから小さく試すか

<div class="src">元資料：knowledge 03・05・11・13・17・18・20・21・22・23・25</div>
