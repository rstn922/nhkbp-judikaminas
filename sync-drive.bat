@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================================
echo   Spatial Feed — Sinkronisasi Foto Google Drive
echo ============================================================
echo.
if "%~1"=="" (
  set /p DRIVE_LINK=Tempel link/ID folder Google Drive (atau tekan Enter untuk folder default): 
) else (
  set "DRIVE_LINK=%~1"
)
if "%DRIVE_LINK%"=="" (
  node sync-drive.js
) else (
  node sync-drive.js "%DRIVE_LINK%"
)
echo.
pause
