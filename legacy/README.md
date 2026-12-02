# Lume studio: Telegram bot + Mini App

## Fayllar
- `webapp/index.html` Mini App (internetga joylanadi)
- `bot.py` Telegram bot
- `run.bat` Windows'da ishga tushirish fayli
- `requirements.txt`

## Bot nima qiladi
- Mijoz "Online yozilish" tugmasini bosadi va ilovada vaqt tanlaydi (o'zbekcha yoki ruscha).
- Adminga "Yangi bron" xabari keladi, ostida Tasdiqlash va Bekor qilish tugmalari bor.
- Tugma bosilsa, mijozga avtomatik xabar boradi.
- `/bugun` va `/ertaga`: kunlik bronlar ro'yxati (faqat adminlarga).
- Mijozga 24 soat va 1 soat oldin eslatma boradi.
- Bronlar `lume.db` faylida saqlanadi.

## Ishga tushirish (Windows)
1. Python o'rnating: python.org, o'rnatishda "Add Python to PATH" ni belgilang.
2. @BotFather: /mybots, botingiz, API Token, Revoke current token (yangi token oling).
3. `webapp/index.html` ni Netlify Drop (app.netlify.com/drop) ga tashlab, HTTPS havola oling. Papkani emas, `webapp` papkasini sudrab tashlang.
4. Botga /id yozib, Telegram ID'ingizni bilib oling. Salon egasi ham shuni qilsin. Ikkalasini vergul bilan yozing: 111,222
5. `run.bat` ni VS Code'da oching, uch qatorni to'ldiring, saqlang va ikki marta bosing.
6. Botga /start yozing, "Online yozilish" ni bosib bron qiling.

## Muhim
- Tokenni hech kimga yubormang va internetga qo'ymang.
- Ilovadan botga bron faqat botdagi "Online yozilish" tugmasi orqali boradi.
- Egasi xabar olishi uchun botga avval bir marta /start yozgan bo'lishi kerak.
- Bot ishlab turmasa, eslatmalar ham ketmaydi. Kompyuter o'chsa, bot ham to'xtaydi.
