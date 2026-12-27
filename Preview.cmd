@echo off
setlocal
cd /d "%~dp0"
title Portfolio preview - keep this window open
node -e "fetch('http://127.0.0.1:4287/',{signal:AbortSignal.timeout(2000)}).then(r=>r.text()).then(html=>process.exit(html.includes('CodeMate') && html.includes('GAZE') ? 0 : 1)).catch(()=>process.exit(1))"
if not errorlevel 1 (
    start "" "http://127.0.0.1:4287/#ideas"
    exit /b 0
)
echo Keep this window open while viewing the portfolio. Press Ctrl+C to stop.
node "node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 4287 --strictPort --open "/#ideas"
if errorlevel 1 pause
