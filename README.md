# TOOLs

自作ツールの置き場所です。

## ツール一覧

- [quiz-builder](quiz-builder/) — クイズ（問題は `quiz.json`、写真は `image` フォルダで管理）
- [intro-quiz-builder](intro-quiz-builder/) — イントロクイズ（曲データは `songs.json` で管理、YouTube接続が必要）

## ビルド

各ツールとも Windows 10/11、64bit Python 3.11または3.12 で、ツールフォルダ内の `BUILD_EXE.bat` を実行すると配布用ZIPが作られます。

GitHub Actions でもビルドできます。Actionsタブから対象ツールのワークフロー（`Build Quiz Builder EXE` / `Build Intro Quiz Builder EXE`）を実行し、ArtifactsからWindows版ZIPを取得してください。対象フォルダを変更して main へ push したときも自動でビルドされます。

## 配布時の注意（両ツール共通）

- 配布先のPCで初めて実行すると、Windows の警告（SmartScreen）が出ることがあります。「詳細情報」→「実行」で進められます。
- 画面表示に Microsoft Edge WebView2 ランタイムが必要です。最近の Windows 10/11 には通常入っています。起動しない場合は WebView2 をインストールしてください。
- 起動に失敗すると、EXEと同じフォルダに `app_error.log` が残ります。
- 問題・曲データ（JSONと画像）だけの差し替えなら、再ビルドは不要です。配布フォルダ内のファイルを差し替えるだけで反映されます。
