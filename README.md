# TOOLs

知識・考え・日記・趣味・ツール・勉強会を、公開できる形で
構造化して残す場所です。MD自体はざっくりでよいが、
構造と導線はしっかりと。見返す仕組みを大事にします。

全体を1画面で見渡せる入口ページ：[index.html](index.html)
（タブでカテゴリ分け、検索・絞り込み付き）

AI（Museなど）が作業するときは、まず [AGENTS.md](AGENTS.md) を読んでください。

## 地図

| フォルダ | 中身 |
|---|---|
| [knowledge](knowledge/) | テーマ横断の知識・考えの置き場 |
| [diary](diary/) | 日々の記録の置き場 |
| [hobbies](hobbies/) | 趣味（旅行・グルメ・ゲームなど）の置き場 |
| [family](family/) | 公開して楽しいものだけ（公開ルール厳守） |
| [study-group](study-group/) | 勉強会（DLC26）の土台とナレッジ。ワークショップ型の進め方、来年の顔検出に向けた導線、実験台帳の型 |
| [ai-credit](ai-credit/) | AI活用の第1歩（クレジット実証）と暗黙知集約の資料 |
| [training](training/) | 研修の学びの記録 |
| [design](design/) | ゆずの基本土台デザイン。DESIGN.md（正本）、Webページ用デザイン、Marpテンプレート、図解部品集、説明画像の使い方 |

## ツール一覧

- [quiz-builder](quiz-builder/) — クイズ（問題は `quiz.json`、写真は `image` フォルダで管理）
- [intro-quiz-builder](intro-quiz-builder/) — イントロクイズ（曲データは `songs.json` で管理、YouTube接続が必要）

## ビルド

各ツールとも Windows 10/11、64bit Python 3.11または3.12 で、ツールフォルダ内の `BUILD_EXE.bat` を実行すると配布用ZIPが作られます。

GitHub Actions でもビルドできます。Actionsタブから対象ツールのワークフロー（`Build Quiz Builder EXE` / `Build Intro Quiz Builder EXE`）を手動で実行し、ArtifactsからWindows版ZIPを取得してください。push では自動でビルドされません。

## 配布時の注意（両ツール共通）

- 配布先のPCで初めて実行すると、Windows の警告（SmartScreen）が出ることがあります。「詳細情報」→「実行」で進められます。
- 画面表示に Microsoft Edge WebView2 ランタイムが必要です。最近の Windows 10/11 には通常入っています。起動しない場合は WebView2 をインストールしてください。
- 起動に失敗すると、EXEと同じフォルダに `app_error.log` が残ります。
- 問題・曲データ（JSONと画像）だけの差し替えなら、再ビルドは不要です。配布フォルダ内のファイルを差し替えるだけで反映されます。
