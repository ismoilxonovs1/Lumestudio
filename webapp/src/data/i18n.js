// UI matnlari, hafta kunlari va oylar tarjimalari (uz / ru)
export const TX = {
  uz: {
    hero: "Murakkab soch bo‘yash, toza manikyur va tinch muhit. Vaqtni telefondan o‘zingiz tanlang.",
    h1: "Tirnoq, soch va kiprik. Bir joyda.",
    cta: "Online yozilish",
    ch: "Qulay vaqtni hoziroq band qiling",
    pb: "Birinchi tashrifga 10% chegirma",
    ps: "Telegram orqali birinchi marta yozilgan mijozlar uchun",
    th: "Bir joyda uchta yo‘nalish",
    ts: "Tirnoq, kiprik va soch. Muqimiy ko‘chasidagi studiyada sizni kutamiz.",
    sh: "Xizmatlar",
    ss: "Narxlar so‘mda. Bosib tanlang, yozilish formasi o‘zi to‘ldiriladi.",
    mh: "Ustalar",
    ms: "O‘zingizga ma’qul ustani tanlang.",
    wh: "Ish namunalari",
    ws: "Tirnoq, soch va kiprik ishlarimizni Instagramda ko‘ring.",
    tb: "Qosh",
    tn: "Tirnoq",
    tha: "Soch",
    tl: "Kiprik",
    rh: "Mijozlar fikri",
    rs: "Google xaritadagi haqiqiy izohlar. Surib ko‘ring.",
    bh: "Yozilish",
    bs: "Xizmat, usta, kun va vaqtni tanlang.",
    s0: "Yo‘nalish",
    s1: "Xizmat",
    s2: "Usta",
    s3: "Kun",
    s4: "Vaqt",
    go: "Yozilish",
    ah: "Manzil va aloqa",
    as: "Bizni topish oson.",
    hrs: "Soat 21:00 gacha ochiq",
    map: "Xaritada ochish",
    ft: "Demo versiya. Narxlar salonning Instagram’dagi narxlar ro‘yxatidan olingan.",
    dh: "Yozildingiz",
    dn: "Tasdiq xabari Telegramga yuboriladi. Bir kun oldin eslatib qo‘yamiz.",
    ig: "Instagram’da ko‘proq",
    cl: "Yopish",
    nm: "Ismingiz",
    ph: "Telefon: +998",
    today: "Bugun",
    som: " so‘m",
    e: [
      "Xizmatni tanlang.",
      "Ustani tanlang.",
      "Kunni tanlang.",
      "Vaqtni tanlang.",
      "Ismingizni yozing.",
      "Telefon raqamini to‘liq yozing.",
    ],
    f1: function (n) {
      return "Bugun " + n + " ta bo‘sh vaqt bor";
    },
    f0: "Ertaga bo‘sh vaqtlar bor",
    ok: function (n, s, d, t, m) {
      return (
        n +
        ", " +
        s +
        " uchun " +
        d +
        " kuni soat " +
        t +
        " da " +
        (m === "Istalgan usta" ? "ustamiz" : m) +
        " sizni kutadi."
      );
    },
  },
  ru: {
    hero: "Сложное окрашивание, чистый маникюр и спокойная атмосфера. Выберите удобное время прямо в телефоне.",
    h1: "Ногти, волосы и ресницы. В одном месте.",
    cta: "Онлайн-запись",
    ch: "Займите удобное время прямо сейчас",
    pb: "Скидка 10% на первое посещение",
    ps: "Для тех, кто записался через Telegram впервые",
    th: "Три направления в одном месте",
    ts: "Ногти, ресницы и волосы. Ждём вас в студии на улице Мукими.",
    sh: "Услуги",
    ss: "Цены в сумах. Нажмите на услугу, и форма записи заполнится сама.",
    mh: "Мастера",
    ms: "Выберите мастера, который вам подходит.",
    wh: "Наши работы",
    ws: "Смотрите работы по ногтям, волосам и ресницам в Instagram.",
    tb: "Брови",
    tn: "Ногти",
    tha: "Волосы",
    tl: "Ресницы",
    rh: "Отзывы клиентов",
    rs: "Настоящие отзывы с Google Карт. Листайте.",
    bh: "Запись",
    bs: "Выберите услугу, мастера, день и время.",
    s0: "Направление",
    s1: "Услуга",
    s2: "Мастер",
    s3: "День",
    s4: "Время",
    go: "Записаться",
    ah: "Адрес и контакты",
    as: "Нас легко найти.",
    hrs: "Открыто до 21:00",
    map: "Открыть на карте",
    ft: "Демо-версия. Цены взяты из прайс-листа салона в Instagram.",
    dh: "Вы записаны",
    dn: "Подтверждение придёт в Telegram. Напомним за день до визита.",
    ig: "Больше в Instagram",
    cl: "Закрыть",
    nm: "Ваше имя",
    ph: "Телефон: +998",
    today: "Сегодня",
    som: " сум",
    e: [
      "Выберите услугу.",
      "Выберите мастера.",
      "Выберите день.",
      "Выберите время.",
      "Напишите ваше имя.",
      "Введите номер телефона полностью.",
    ],
    f1: function (n) {
      return "Сегодня свободно окон: " + n;
    },
    f0: "Завтра есть свободные окна",
    ok: function (n, s, d, t, m) {
      return (
        n +
        ", " +
        s +
        ": " +
        d +
        " в " +
        t +
        ", вас ждёт " +
        (m === "Любой мастер" ? "мастер студии" : "мастер " + m) +
        "."
      );
    },
  },
};

export const WD = {
  uz: ["Yak", "Dush", "Sesh", "Chor", "Pay", "Jum", "Shan"],
  ru: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
};

export const MO = {
  uz: ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"],
  ru: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
};
