@echo off
cd /d "%~dp0"
echo Starting CRUMB & CRAFT at http://localhost:5500
py -m http.server 5500
pause
