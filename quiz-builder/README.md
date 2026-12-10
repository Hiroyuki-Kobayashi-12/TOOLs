# エフネット忘年会クイズ2026！ 作成者向けREADME（関連画像対応）

## 変更したファイルと修正箇所

| ファイル | 修正対象 | 変更内容 |
|---|---|---|
| `index.html` | `#question`内 | `#questionMessage`を追加。問題文・中央画像・下部メッセージの3段構成 |
| `style.css` | 問題画面のスタイル | 回答型の画像を中央いっぱいに表示。画像なしではメッセージを拡大。4択は従来の配置を維持 |
| `app.js` | `openQuiz()` | `question_message`と`media.question_image`を読み込み、画像有無による表示を切り替え |
| `README.md` | このファイル | 設定方法と運用手順を追記 |

`quiz.json`、イントロクイズ、EXEビルダーは変更していません。

## 回答型クイズの画面構成

1. **上部**：問題文とカテゴリー名
2. **中央**：問題に関連する画像（日本地図など）
3. **下部**：問題ごとのメッセージと「答えを発表」ボタン

ページ全体はスクロールさせません。画像がない場合は、中央の画像枠を隠してメッセージを大きく表示します。

## JSON設定例

既存の`quizzes`内の1問に、以下の項目を追加・設定します。

```json
{
  "id": "hrbrain-04",
  "type": "open",
  "question": "社員の出身地で3番目に多い都道府県はどこでしょう？",
  "question_message": "日本地図をヒントに、みんなで考えてみよう！",
  "answer": "静岡県",
  "explanation": "HRBrainの集計結果を確認してから解説を記入してください。",
  "media": {
    "question_image": "image/japan_map.png",
    "question_image_alt": "日本列島の地図",
    "answer_image": "image/shizuoka.png",
    "answer_image_alt": "静岡県を示す画像",
    "fit": "contain",
    "position": "center"
  }
}
```

上記は説明用の部分例です。実際の問題では、`panel_name`、`order`、`enabled`など既存の必須項目も残してください。

- `question_message`：問題画面下部のメッセージ。省略時は「みんなで相談して答えてみよう！」
- `media.question_image`：問題画面中央に表示する画像
- `media.answer_image`：正解発表画面に表示する画像
- `media.fit`：`contain`（画像全体を表示）または`cover`（枠いっぱいに表示）
- `media.position`：画像の位置。通常は`center`
- `media: null`：画像なし

画像は4択・回答型のどちらでも指定可能です。4択では選択肢を優先して、画像と選択肢を左右に表示します。`question_message`は回答型のみ表示します。

## 画像の保存方法

アプリの`image`フォルダーへ、JPG・PNG・WebP・GIFを保存してください。

```text
BonenkaiQuiz/
├─ BonenkaiQuiz.exe
├─ quiz.json
├─ image/
│  ├─ japan_map.png
│  └─ shizuoka.png
├─ index.html
├─ app.js
└─ style.css
```

JSONでは`image/japan_map.png`のような**相対パス**を指定します。`C:\Users\...`などの絶対パスは使わないでください。

## 既存機能の維持

- ランダム出題・カテゴリー選択
- 4択・回答型
- 使用済み記録と再出題防止
- 正解発表・解説・正解画像
- プレゼンリモコン操作
- カテゴリー内のクイズ数無制限、一覧のみスクロール

## 反映方法

1. 既存の`index.html`、`style.css`、`app.js`をバックアップします。
2. 3ファイルを**セットで**置き換えます。
3. `quiz.json`へ画像とメッセージの設定を追加します。
4. 画像ファイルを`image`フォルダーへ保存します。
5. EXEを再起動して表示を確認します。

配布用EXEが外部のHTML・CSS・JS・JSONを読み込む構成なら、通常はEXEの再ビルドなしで反映できます。

## 本番前チェック

- [ ] 回答型＋画像ありで「問題→画像→メッセージ」が上下に表示される
- [ ] 回答型＋画像なしでメッセージが大きく表示される
- [ ] 4択＋画像ありで選択肢が押せる
- [ ] 4択＋画像なしで2×2表示される
- [ ] 正解発表と解説が従来どおり動く
- [ ] 1366×768と1920×1080でボタンが画面外へ出ない
