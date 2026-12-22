@echo off
chcp 65001 >nul
rem MDから見返し用HTMLを再生成する（要: pip install markdown）
cd /d %~dp0
python scripts\build_pages.py
pause
