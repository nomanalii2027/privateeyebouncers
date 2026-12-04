@echo off
title Private Eye Bouncers - Live Public Sync Link
cd /d "%~dp0"

echo ========================================================
echo   Private Eye Bouncers — Live Online Tunnel
echo ========================================================
echo.
echo Starting local WordPress server if not already running...
netstat -aon | findstr ":8000" | findstr "LISTENING" >nul
if %errorlevel% neq 0 (
    start /b "" ".\.php\php.exe" -S localhost:8000 router.php
    timeout /t 2 >nul
)

echo Starting public live link for Private Eye Bouncers...
echo Public URL: https://privateeyebouncers.loca.lt
echo.
& "C:\Program Files\nodejs\npx.cmd" -y localtunnel --port 8000 --subdomain privateeyebouncers
pause
