@echo off
title Private Eye Bouncers - Local WordPress Server
cd /d "%~dp0"

echo =======================================================
echo     Private Eye Bouncers - Local WordPress Site
echo =======================================================
echo.
echo  Website URL:   http://localhost:8000
echo  Admin URL:     http://localhost:8000/wp-admin
echo  Username:      admin
echo  Password:      admin12345
echo.
echo  Starting server...
echo.

start "" "http://localhost:8000"

".\.php\php.exe" -S 127.0.0.1:8000 router.php
pause
