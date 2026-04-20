@echo off
title PhishGuard Neural Link Deployment
echo [SYSTEM] Initiating PhishGuard Prototype...

:: Start Backend in a new window
echo [SYSTEM] Starting AI Neural Engine (Backend)...
start cmd /k "cd /d D:\Detection\backend && python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"

:: Wait 3 seconds for backend to warm up
timeout /t 3 /nobreak > nul

:: Start Frontend in a new window
echo [SYSTEM] Starting War Room Interface (Frontend)...
start cmd /k "cd /d D:\Detection\frontend && npm run dev"

echo [SUCCESS] Prototype is now LIVE.
echo Dashboard: http://localhost:5173
echo API Docs: http://localhost:8000/docs
pause