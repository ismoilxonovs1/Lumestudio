export const TX = {
  uz: {
    start:
      "<b>Lume studio</b>ga xush kelibsiz.\n\nTirnoq, soch, qosh va kiprik xizmatlari.\nVaqtni o‘zingiz tanlang: pastdagi tugmani bosing.",
    btn: "Online yozilish",
    got: "<b>Arizangiz qabul qilindi</b>\n\n{d}\n\nAdministrator tasdiqlagach, sizga xabar beramiz.",
    ok: "<b>Yozilishingiz tasdiqlandi</b>\n\n{d}\n\nKutib qolamiz.",
    no: "Afsuski, bu vaqt band bo‘lib qoldi.\n\n{d}\n\nIltimos, boshqa vaqtni tanlang.",
    rday: "Eslatma: ertaga Lume studioda yozilishingiz bor.\n\n{d}",
    rhour: "Eslatma: bir soatdan keyin Lume studioda kutamiz.\n\n{d}",
    line: "Xizmat: {service}\nUsta: {master}\nKun: {date}, soat {time}",
  },
  ru: {
    start:
      "Добро пожаловать в <b>Lume studio</b>.\n\nНогти, волосы, брови и ресницы.\nВыберите удобное время: нажмите кнопку ниже.",
    btn: "Онлайн-запись",
    got: "<b>Заявка принята</b>\n\n{d}\n\nКак только администратор подтвердит, мы сообщим вам.",
    ok: "<b>Запись подтверждена</b>\n\n{d}\n\nЖдём вас!",
    no: "К сожалению, это время уже занято.\n\n{d}\n\nПожалуйста, выберите другое время.",
    rday: "Напоминание: завтра у вас запись в Lume studio.\n\n{d}",
    rhour: "Напоминание: через час ждём вас в Lume studio.\n\n{d}",
    line: "Услуга: {service}\nМастер: {master}\nДата: {date}, {time}",
  },
};

export function langOf(code) {
  return (code || "").startsWith("ru") ? "ru" : "uz";
}
