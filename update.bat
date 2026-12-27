@echo off
rem Double-click after changing any invitation. It copies the newest versions into the portfolio.
cd /d "%~dp0"
node build.js
if errorlevel 1 (echo. & echo Something went wrong. The portfolio may not be updated.) else (echo. & echo Done. Refresh the portfolio with Ctrl + F5.)
pause
