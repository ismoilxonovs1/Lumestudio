import { db } from "../db/index.js";

const insertBookingStmt = db.prepare(
  `INSERT INTO bookings(tg_id, name, phone, service, price, master, date, time, lang, rem_day, rem_hour, created)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const findByIdStmt = db.prepare("SELECT * FROM bookings WHERE id = ?");
const updateStatusStmt = db.prepare("UPDATE bookings SET status = ? WHERE id = ?");
const findByDateActiveStmt = db.prepare(
  "SELECT * FROM bookings WHERE date = ? AND status != 'cancelled' ORDER BY time"
);
const findAllActiveStmt = db.prepare(
  "SELECT * FROM bookings WHERE status != 'cancelled'"
);
const markRemHourStmt = db.prepare(
  "UPDATE bookings SET rem_hour = 1, rem_day = 1 WHERE id = ?"
);
const markRemDayStmt = db.prepare("UPDATE bookings SET rem_day = 1 WHERE id = ?");

export const bookingRepo = {
  create(params) {
    const info = insertBookingStmt.run(
      params.tg_id,
      params.name,
      params.phone,
      params.service,
      params.price,
      params.master,
      params.date,
      params.time,
      params.lang,
      params.rem_day,
      params.rem_hour,
      params.created
    );
    return findByIdStmt.get(Number(info.lastInsertRowid));
  },

  findById(id) {
    return findByIdStmt.get(id);
  },

  updateStatus(id, status) {
    updateStatusStmt.run(status, id);
  },

  findActiveByDate(date) {
    return findByDateActiveStmt.all(date);
  },

  findAllActive() {
    return findAllActiveStmt.all();
  },

  markHourReminded(id) {
    markRemHourStmt.run(id);
  },

  markDayReminded(id) {
    markRemDayStmt.run(id);
  },
};
