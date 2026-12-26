@echo off
cd /d "%~dp0"
node outils\traductions.mjs preparer
if not exist traductions\a-coller.txt goto fin
powershell -NoProfile -Command "Get-Content -Raw -Encoding UTF8 traductions\a-coller.txt | Set-Clipboard"
echo.
echo Le texte est copie : collez-le dans Claude (Ctrl+V).
echo Utilisez le bouton Copier de la reponse, collez-la dans le Bloc-notes qui s ouvre, enregistrez (Ctrl+S).
start notepad traductions\reponse.txt
pause
node outils\traductions.mjs appliquer
echo S il reste des passages, relancez traduire.bat.
:fin
pause
