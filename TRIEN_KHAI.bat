@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js LTS from https://nodejs.org/ first. & pause & exit /b 1)
node -e "global.window={}; require('./public/firebase-config.js'); const c=window.DOAN_FIREBASE_CONFIG; if(!c||!c.apiKey||!c.projectId||!c.authDomain||!c.appId)process.exit(1)"
if errorlevel 1 (echo Fill public\firebase-config.js using your Firebase Web App config first. & pause & exit /b 1)
set "PROJECT=hodoanchuancach"
echo Target project: %PROJECT%
node -e "global.window={};require('./public/firebase-config.js');if(window.DOAN_FIREBASE_CONFIG.projectId!==process.env.PROJECT)process.exit(1)"
if errorlevel 1 (echo Project ID does not match config. & pause & exit /b 1)
echo This deploys Firestore rules and Hosting to the dedicated project.
choice /M "Continue"
if errorlevel 2 exit /b 1
call npx --yes firebase-tools login
if errorlevel 1 goto fail
call npx --yes firebase-tools deploy --only firestore:rules --project "%PROJECT%"
if errorlevel 1 goto fail
call npx --yes firebase-tools deploy --only hosting --project "%PROJECT%"
if errorlevel 1 goto fail
echo Done. See Hosting URL above. Test guest and admin access.
pause
exit /b 0
:fail
echo Deployment failed. See errors above.
pause
exit /b 1
