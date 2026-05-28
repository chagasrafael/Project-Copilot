@echo off
cd /d "%~dp0frontend"
call npm run build
cd /d "%~dp0"
