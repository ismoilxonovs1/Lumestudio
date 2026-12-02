import asyncio
import html
import json
import logging
import os
import sqlite3
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from aiogram import Bot, Dispatcher, F
from aiogram.client.default import DefaultBotProperties
from aiogram.enums import ParseMode
from aiogram.filters import Command, CommandStart
from aiogram.types import (CallbackQuery, InlineKeyboardButton, InlineKeyboardMarkup,
                           KeyboardButton, Message, ReplyKeyboardMarkup, WebAppInfo)

BOT_TOKEN = os.environ["BOT_TOKEN"]
WEBAPP_URL = os.environ["WEBAPP_URL"]
# Bir nechta ID vergul bilan: "111,222" (siz va salon egasi)
ADMINS = [int(x) for x in os.environ["ADMIN_ID"].split(",") if x.strip()]
TZ = ZoneInfo("Asia/Tashkent")

logging.basicConfig(level=logging.INFO)
dp = Dispatcher()

db = sqlite3.connect("lume.db", check_same_thread=False)
db.row_factory = sqlite3.Row
db.execute("""CREATE TABLE IF NOT EXISTS bookings(
    id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER, name TEXT, phone TEXT,
    service TEXT, price INTEGER, master TEXT, date TEXT, time TEXT, lang TEXT,
    status TEXT DEFAULT 'new', rem_day INTEGER DEFAULT 0, rem_hour INTEGER DEFAULT 0, created TEXT)""")
db.commit()

TX = {
    "uz": {
        "start": "<b>Lume studio</b>ga xush kelibsiz.\n\nTirnoq, soch, qosh va kiprik xizmatlari.\nVaqtni o‘zingiz tanlang: pastdagi tugmani bosing.",
        "btn": "Online yozilish",
        "got": "<b>Arizangiz qabul qilindi</b>\n\n{d}\n\nAdministrator tasdiqlagach, sizga xabar beramiz.",
        "ok": "<b>Yozilishingiz tasdiqlandi</b>\n\n{d}\n\nKutib qolamiz.",
        "no": "Afsuski, bu vaqt band bo‘lib qoldi.\n\n{d}\n\nIltimos, boshqa vaqtni tanlang.",
        "rday": "Eslatma: ertaga Lume studioda yozilishingiz bor.\n\n{d}",
        "rhour": "Eslatma: bir soatdan keyin Lume studioda kutamiz.\n\n{d}",
        "line": "Xizmat: {service}\nUsta: {master}\nKun: {date}, soat {time}",
    },
    "ru": {
        "start": "Добро пожаловать в <b>Lume studio</b>.\n\nНогти, волосы, брови и ресницы.\nВыберите удобное время: нажмите кнопку ниже.",
        "btn": "Онлайн-запись",
        "got": "<b>Заявка принята</b>\n\n{d}\n\nКак только администратор подтвердит, мы сообщим вам.",
        "ok": "<b>Запись подтверждена</b>\n\n{d}\n\nЖдём вас!",
        "no": "К сожалению, это время уже занято.\n\n{d}\n\nПожалуйста, выберите другое время.",
        "rday": "Напоминание: завтра у вас запись в Lume studio.\n\n{d}",
        "rhour": "Напоминание: через час ждём вас в Lume studio.\n\n{d}",
        "line": "Услуга: {service}\nМастер: {master}\nДата: {date}, {time}",
    },
}


def lang_of(code):
    return "ru" if (code or "").startswith("ru") else "uz"


def keyboard(lang):
    return ReplyKeyboardMarkup(
        keyboard=[[KeyboardButton(text=TX[lang]["btn"], web_app=WebAppInfo(url=WEBAPP_URL))]],
        resize_keyboard=True)


def when(r):
    return datetime.strptime(f"{r['date']} {r['time']}", "%Y-%m-%d %H:%M").replace(tzinfo=TZ)


def details(r, lang):
    e = {k: html.escape(str(r[k])) for k in ("service", "master", "date", "time")}
    return TX[lang]["line"].format(**e)


async def safe_send(bot, chat_id, text, **kw):
    try:
        await bot.send_message(chat_id, text, **kw)
    except Exception:
        logging.exception("send failed to %s", chat_id)


@dp.message(CommandStart())
async def start(message: Message):
    lg = lang_of(message.from_user.language_code)
    await message.answer(TX[lg]["start"], reply_markup=keyboard(lg))


@dp.message(Command("id"))
async def my_id(message: Message):
    await message.answer(f"Sizning ID: <code>{message.from_user.id}</code>")


@dp.message(F.web_app_data)
async def booking(message: Message, bot: Bot):
    try:
        d = json.loads(message.web_app_data.data)
        lg = "ru" if d.get("lang") == "ru" else "uz"
        row = (message.from_user.id, str(d["name"])[:80], str(d["phone"])[:30], str(d["service"])[:120],
               int(d.get("price", 0)), str(d["master"])[:40], str(d["date"]), str(d["time"]), lg)
        datetime.strptime(f"{row[6]} {row[7]}", "%Y-%m-%d %H:%M")
    except (ValueError, KeyError, TypeError):
        await message.answer("Ma’lumotni o‘qib bo‘lmadi / Не удалось прочитать данные.")
        return

    left = datetime.strptime(f"{row[6]} {row[7]}", "%Y-%m-%d %H:%M").replace(tzinfo=TZ) - datetime.now(TZ)
    cur = db.execute(
        "INSERT INTO bookings(tg_id,name,phone,service,price,master,date,time,lang,rem_day,rem_hour,created)"
        " VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
        row + (1 if left <= timedelta(hours=24) else 0, 1 if left <= timedelta(hours=1) else 0,
               datetime.now(TZ).isoformat()))
    db.commit()
    bid = cur.lastrowid
    r = db.execute("SELECT * FROM bookings WHERE id=?", (bid,)).fetchone()

    await message.answer(TX[lg]["got"].format(d=details(r, lg)), reply_markup=keyboard(lg))

    username = f"@{message.from_user.username}" if message.from_user.username else "yo‘q"
    text = (f"<b>Yangi bron #{bid}</b>\n\n"
            f"Mijoz: {html.escape(r['name'])}\nTelefon: {html.escape(r['phone'])}\n"
            f"Telegram: {html.escape(username)}\n\n"
            f"Xizmat: {html.escape(r['service'])} ({r['price']:,} so‘m)\n".replace(",", " ") +
            f"Usta: {html.escape(r['master'])}\nKun: {r['date']}, soat {r['time']}")
    kb = InlineKeyboardMarkup(inline_keyboard=[[
        InlineKeyboardButton(text="Tasdiqlash", callback_data=f"ok:{bid}"),
        InlineKeyboardButton(text="Bekor qilish", callback_data=f"no:{bid}")]])
    for a in ADMINS:
        await safe_send(bot, a, text, reply_markup=kb)


@dp.callback_query(F.data.regexp(r"^(ok|no):\d+$"))
async def decide(cb: CallbackQuery, bot: Bot):
    if cb.from_user.id not in ADMINS:
        await cb.answer("Ruxsat yo‘q", show_alert=True)
        return
    act, bid = cb.data.split(":")
    r = db.execute("SELECT * FROM bookings WHERE id=?", (int(bid),)).fetchone()
    if not r:
        await cb.answer("Topilmadi", show_alert=True)
        return
    if r["status"] != "new":
        await cb.answer("Bu bron allaqachon ko‘rib chiqilgan", show_alert=True)
        return
    status = "confirmed" if act == "ok" else "cancelled"
    db.execute("UPDATE bookings SET status=? WHERE id=?", (status, r["id"]))
    db.commit()
    lg = r["lang"]
    await safe_send(bot, r["tg_id"], TX[lg]["ok" if act == "ok" else "no"].format(d=details(r, lg)),
                    reply_markup=keyboard(lg))
    mark = "Tasdiqlandi" if act == "ok" else "Bekor qilindi"
    await cb.message.edit_text(f"{cb.message.html_text}\n\n<b>{mark}</b>")
    await cb.answer(mark)


async def day_list(message: Message, offset: int):
    if message.from_user.id not in ADMINS:
        return
    day = (datetime.now(TZ) + timedelta(days=offset)).strftime("%Y-%m-%d")
    rows = db.execute("SELECT * FROM bookings WHERE date=? AND status!='cancelled' ORDER BY time", (day,)).fetchall()
    if not rows:
        await message.answer(f"{day}: bronlar yo‘q.")
        return
    lines = [f"<b>{day}</b>, jami {len(rows)} ta\n"]
    for r in rows:
        st = "tasdiqlangan" if r["status"] == "confirmed" else "kutilmoqda"
        lines.append(f"{r['time']}  {html.escape(r['name'])}, {html.escape(r['phone'])}\n"
                     f"     {html.escape(r['service'])} ({html.escape(r['master'])}), {st}")
    await message.answer("\n".join(lines))


@dp.message(Command("bugun"))
async def today(message: Message):
    await day_list(message, 0)


@dp.message(Command("ertaga"))
async def tomorrow(message: Message):
    await day_list(message, 1)


async def reminders(bot: Bot):
    while True:
        try:
            now = datetime.now(TZ)
            for r in db.execute("SELECT * FROM bookings WHERE status!='cancelled'").fetchall():
                left = when(r) - now
                if left <= timedelta(0):
                    continue
                lg = r["lang"]
                if not r["rem_hour"] and left <= timedelta(hours=1):
                    db.execute("UPDATE bookings SET rem_hour=1, rem_day=1 WHERE id=?", (r["id"],))
                    db.commit()
                    await safe_send(bot, r["tg_id"], TX[lg]["rhour"].format(d=details(r, lg)))
                elif not r["rem_day"] and left <= timedelta(hours=24):
                    db.execute("UPDATE bookings SET rem_day=1 WHERE id=?", (r["id"],))
                    db.commit()
                    await safe_send(bot, r["tg_id"], TX[lg]["rday"].format(d=details(r, lg)))
        except Exception:
            logging.exception("reminder loop")
        await asyncio.sleep(60)


async def main():
    bot = Bot(BOT_TOKEN, default=DefaultBotProperties(parse_mode=ParseMode.HTML))
    asyncio.create_task(reminders(bot))
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
