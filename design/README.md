# design — ゆずの基本土台デザイン

ゆずが作るスライド・文書・ページの共通デザインの置き場です。
文字は大きめ、フォントはNoto Sans JP、青基調にゆず色を少し。
読めることを最優先に、図解を大きくふんだんに使います。

## ファイル一覧

- [DESIGN.md](DESIGN.md) — 正本。色・文字・レイアウト・部品・画像・
  やってよいこと／避けること、AIへの指示文
- [marp/template.md](marp/template.md) — Marpテンプレート。
  コピーしてそのまま使えます
- [marp/components.md](marp/components.md) — 図解部品集。
  流れ図、スイムレーン、比較、3層図、表、カードなど
- [marp/example-slides.md](marp/example-slides.md) — 見本スライド（全10枚）
- [images/README.md](images/README.md) — 説明画像の使い方
- [images/prompts.md](images/prompts.md) — 説明画像のプロンプト雛形
- [references.md](references.md) — 企業のDESIGN.mdへのリンクと参考にした点
- [character-image-method.md](character-image-method.md) — キャラクター画像の手法記録。
  アバター参照生成、配置アスペクト比、Canva書き出し後合成、素材一覧

## 使い方

1. 新しいスライドは `marp/template.md` をコピーして作ります
2. 図解は `marp/components.md` から部品を選んで貼ります
3. 迷ったら `DESIGN.md` のDo's and Don'tsを見ます
4. Copilotなどに頼むときは、DESIGN.mdのAgent Prompt Guideの文を添えます

## Marpプレビュー方法（VS Code）

1. 拡張機能「Marp for VS Code」（marp-team）を入れます
2. スライドのMarkdownファイルを開き、プレビューアイコン、
   または `Ctrl + Shift + V` でプレビューします
3. HTMLの有効化を求められたら許可します
   （設定「Markdown > Marp: Enable HTML」）
4. 書き出しはMarpアイコンから「Export slide deck」を選びます

フォントはNoto Sans JPを第一候補にしています。
入っていない環境では、Noto Sans CJK JP、Hiragino Kaku Gothic ProN、
Yu Gothic、Meiryoの順にフォールバックします。
