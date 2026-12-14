@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js bulunamadi. Once https://nodejs.org adresinden LTS surumunu kur.
  pause
  exit /b
)
if not exist node_modules (
  echo Ilk kurulum yapiliyor, biraz bekle...
  call npm install
)
node kopru.js %*
pause
