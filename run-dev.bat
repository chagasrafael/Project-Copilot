@echo off
start "backend" cmd /k ".\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --app-dir backend --port 8000"
start "frontend" cmd /k "cd /d frontend && npm run dev -- --host 127.0.0.1 --port 5173"
