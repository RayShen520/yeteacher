@echo off
chcp 65001 >nul
cd /d %~dp0
echo [INFO] Starting Vite dev server on http://127.0.0.1:5173
npm.cmd run dev -- --host --port 5173
