@echo off
chcp 65001 >nul
rem Marp原稿からPDFをローカル生成する（PDF自体はGitHubへ上げない）
rem 使い方: build_pdf.bat design\marp\example-slides.md
cd /d %~dp0
if "%~1"=="" (
  echo 使い方: build_pdf.bat ^<Marp原稿.md^>
  pause
  exit /b 1
)
call npx --yes @marp-team/marp-cli "%~1" --pdf --allow-local-files --no-stdin
pause
