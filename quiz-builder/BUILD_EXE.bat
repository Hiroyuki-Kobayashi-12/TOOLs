@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title BonenkaiQuiz EXE Builder
set "LOG=BUILD_START_LOG.txt"
echo ==== BonenkaiQuiz EXE Builder ==== > "%LOG%"
echo Date: %DATE% %TIME% >> "%LOG%"
set "PY_CMD="
where py.exe >nul 2>nul
if not errorlevel 1 set "PY_CMD=py.exe -3"
if not defined PY_CMD (
  where python.exe >nul 2>nul
  if not errorlevel 1 set "PY_CMD=python.exe"
)
if not defined PY_CMD (
  echo [ERROR] Python 3 was not found.
  goto END
)
%PY_CMD% build_windows.py
if errorlevel 1 (
  echo [ERROR] Build failed. Check EXE_BUILD_LOG.txt.
  goto END
)
echo [SUCCESS] Distribution ZIP was created in dist.
:END
pause
endlocal
