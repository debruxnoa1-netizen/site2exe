@echo off
cd /d "%~dp0"
if not exist node_modules\electron-builder call npm install -D electron electron-builder || goto erreur
call npm start || goto erreur
exit /b
:erreur
echo Echec. Verifie que Node.js est installe.
pause
