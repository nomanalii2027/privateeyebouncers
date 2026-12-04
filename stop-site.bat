@echo off
title Stop Private Eye Bouncers Server
cd /d "%~dp0"

echo Stopping local WordPress PHP server...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8000" ^| findstr "LISTENING"') do (
    taskkill /f /pid %%a >nul 2>&1
)
echo Server stopped.
timeout /t 2 >nul
