@echo off
setlocal
cd /d "%~dp0"
echo Updating Hosting only: hodoanchuancach
echo Export a JSON backup and close old website tabs before continuing.
call firebase login:list
if errorlevel 1 goto fail
set /p "EMAIL=Google account managing this project: "
if not defined EMAIL goto fail
call firebase projects:list --account "%EMAIL%"
if errorlevel 1 goto fail
choice /M "Confirm hodoanchuancach appears in this list"
if errorlevel 2 exit /b 1
call firebase deploy --only hosting --project hodoanchuancach --account "%EMAIL%"
if errorlevel 1 goto fail
echo Done. Press Ctrl+F5 in your browser.
pause
exit /b 0
:fail
echo Update failed. Check the error above.
pause
exit /b 1
