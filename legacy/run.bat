@echo off
REM Lume studio bot: ishga tushirish fayli.
REM 1) Quyidagi uch qatorni to'ldiring (tokenni BotFather'dan YANGILAB oling).
REM 2) Shu faylni ikki marta bosing.

set BOT_TOKEN=BU_YERGA_YANGI_TOKEN
set WEBAPP_URL=https://BU_YERGA_NETLIFY_HAVOLA
set ADMIN_ID=BU_YERGA_SIZNING_TELEGRAM_ID

cd /d "%~dp0"
python -m pip install -r requirements.txt
python bot.py
pause
