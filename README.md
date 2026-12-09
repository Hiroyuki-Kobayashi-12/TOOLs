# TOOLs

自作ツールの置き場所です。

## ツール一覧

- [quiz-builder](quiz-builder/) — 忘年会クイズ（問題は `quiz.json`、写真は `image` フォルダで管理）
- [intro-quiz-builder](intro-quiz-builder/) — イントロクイズ／音なしMVクイズ（曲データは `songs.json` で管理）

## ビルド

各ツールとも Windows 10/11、64bit Python 3.11または3.12 で、ツールフォルダ内の `BUILD_EXE.bat` を実行すると配布用ZIPが作られます。

GitHub Actions でもビルドできます。Actionsタブから対象ツールのワークフロー（`Build Quiz Builder EXE` / `Build Intro Quiz Builder EXE`）を実行し、ArtifactsからWindows版ZIPを取得してください。対象フォルダを変更して main へ push したときも自動でビルドされます。
