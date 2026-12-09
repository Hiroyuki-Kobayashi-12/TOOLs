# Bonenkai Quiz Builder

エフネット忘年会クイズ2026！をWindows EXE化するためのGitHub用土台です。

## ローカルビルド
Windows 10/11、64bit Python 3.11または3.12で `BUILD_EXE.bat` を実行します。配布物は `dist/BonenkaiQuiz_Distribution.zip` です。

## GitHub Actions
Actionsタブから `Build Quiz Builder EXE` を実行し、ArtifactsからWindows版ZIPを取得できます。

## ルール
- 有効カテゴリーは3〜6件
- 各カテゴリー内の問題数は無制限
- 問題一覧だけ内部スクロール
- 問題は `quiz.json`、写真は `image` で管理

サンプル画像はMicrosoft Copilotで生成した架空のビジュアルです。
