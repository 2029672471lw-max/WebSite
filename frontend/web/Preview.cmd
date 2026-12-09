@echo off
setlocal
cd /d "%~dp0" || goto failed

where npm.cmd >nul 2>&1
if errorlevel 1 (
    echo Node.js and npm are required to run this preview.
    pause
    exit /b 1
)

if not exist "node_modules\.bin\vite.cmd" (
    echo Installing project dependencies for the first preview...
    call npm.cmd ci
    if errorlevel 1 goto failed
)

echo Starting the local website. Press Ctrl+C to stop.
call npm.cmd run dev -- --host 127.0.0.1 --open
if errorlevel 1 goto failed
exit /b 0

:failed
echo The website could not start. See the error above.
pause
exit /b 1
