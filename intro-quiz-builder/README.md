# Intro Quiz Builder

イントロクイズ／音なしMVクイズをWindows EXE化するためのGitHub用土台です。

## ローカルビルド
Windows 10/11、64bit Python 3.11または3.12で `BUILD_EXE.bat` を実行します。配布物は `dist/IntroQuiz_Distribution.zip` です。

## GitHub Actions
Actionsタブから `Build Intro Quiz Builder EXE` を実行し、ArtifactsからWindows版ZIPを取得できます。

## 編集
`songs.json`でYouTube動画ID、通常区間、延長区間、サビ区間、曲名、アーティストを変更します。YouTube接続が必要です。
