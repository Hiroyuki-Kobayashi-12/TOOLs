# TOOLs

自作ツールの置き場所です。

## ツール一覧

- [quiz-builder](quiz-builder/) — クイズ（問題は `quiz.json`、写真は `image` フォルダで管理）
- [intro-quiz-builder](intro-quiz-builder/) — イントロクイズ（曲データは `songs.json` で管理、YouTube接続が必要）

## 資料

- [study-group](study-group/) — 勉強会（DLC26）の土台とナレッジ。ワークショップ型の進め方、来年の顔検出に向けた導線、実験台帳の型
- [ai-credit](ai-credit/) — AI活用の第1歩（クレジット実証）と暗黙知集約の資料
- [design](design/) — ゆずの基本土台デザイン。DESIGN.md、Marpテンプレート、図解部品集、説明画像の使い方

## ビルド

各ツールとも Windows 10/11、64bit Python 3.11または3.12 で、ツールフォルダ内の `BUILD_EXE.bat` を実行すると配布用ZIPが作られます。

GitHub Actions でもビルドできます。Actionsタブから対象ツールのワークフロー（`Build Quiz Builder EXE` / `Build Intro Quiz Builder EXE`）を手動で実行し、ArtifactsからWindows版ZIPを取得してください。push では自動でビルドされません。

## 配布時の注意（両ツール共通）

- 配布先のPCで初めて実行すると、Windows の警告（SmartScreen）が出ることがあります。「詳細情報」→「実行」で進められます。
- 画面表示に Microsoft Edge WebView2 ランタイムが必要です。最近の Windows 10/11 には通常入っています。起動しない場合は WebView2 をインストールしてください。
- 起動に失敗すると、EXEと同じフォルダに `app_error.log` が残ります。
- 問題・曲データ（JSONと画像）だけの差し替えなら、再ビルドは不要です。配布フォルダ内のファイルを差し替えるだけで反映されます。
