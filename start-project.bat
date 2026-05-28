@echo off
setlocal
cd /d "%~dp0"

:menu
cls
echo ==========================================
echo         17 - Status Report Launcher
echo ==========================================
echo.
echo [1] Desenvolvimento (frontend + backend)
echo [2] App consolidado
echo [3] Build do frontend
echo [4] Sair
echo.
set /p choice=Escolha uma opcao: 

if "%choice%"=="1" goto dev
if "%choice%"=="2" goto app
if "%choice%"=="3" goto build
if "%choice%"=="4" goto end

echo.
echo Opcao invalida.
pause
goto menu

:check_python
if exist ".\.venv\Scripts\python.exe" goto :eof
echo.
echo Ambiente Python nao encontrado em .venv.
echo Crie com: python -m venv .venv
pause
goto menu

:check_node
if exist ".\frontend\node_modules" goto :eof
echo.
echo Dependencias do frontend nao encontradas em frontend\node_modules.
echo Instale com: cd frontend ^&^& npm install
pause
goto menu

:dev
call :check_python
call :check_node
call "%~dp0run-dev.bat"
goto end

:app
call :check_python
call :check_node
call "%~dp0run-app.bat"
goto end

:build
call :check_node
call "%~dp0build-app.bat"
echo.
echo Build concluido.
pause
goto menu

:end
endlocal
