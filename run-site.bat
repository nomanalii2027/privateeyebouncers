@echo off
title Private Eye Bouncers - Local Server
echo ========================================================
echo   PRIVATE EYE BOUNCERS - LOCAL DEVELOPMENT SERVER
echo ========================================================
echo.
echo Starting PHP Development Server on http://127.0.0.1:8000 ...
echo Press Ctrl+C at any time to stop the server.
echo.

start "" "http://127.0.0.1:8000/"
.\.php\php.exe -S 127.0.0.1:8000 router.php
pause

