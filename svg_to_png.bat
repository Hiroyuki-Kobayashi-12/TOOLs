@echo off
chcp 65001 >nul
rem SVGをPNGに変換する。使い方: svg_to_png.bat ファイル.svg [幅]
rem 同じフォルダに同じ名前のPNGを作る。Pythonとcairosvgが必要（初回は自動インストール）
set "SVG=%~1"
set "WIDTH=%~2"
if "%SVG%"=="" (
  echo 使い方: svg_to_png.bat ファイル.svg [幅]
  pause
  exit /b 1
)
if "%WIDTH%"=="" set "WIDTH=1100"
python -c "import cairosvg" 2>nul || python -m pip install cairosvg
python -c "import cairosvg,sys; cairosvg.svg2png(url=sys.argv[1], write_to=sys.argv[1].rsplit('.',1)[0]+'.png', output_width=int(sys.argv[2]))" "%SVG%" "%WIDTH%"
echo 変換しました: %SVG:.svg=.png%
pause
