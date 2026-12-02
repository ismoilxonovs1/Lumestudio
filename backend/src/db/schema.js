export function initSchema(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS bookings(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tg_id INTEGER,
    name TEXT,
    phone TEXT,
    service TEXT,
    price INTEGER,
    master TEXT,
    date TEXT,
    time TEXT,
    lang TEXT,
    status TEXT DEFAULT 'new',
    rem_day INTEGER DEFAULT 0,
    rem_hour INTEGER DEFAULT 0,
    created TEXT
  )`);
}
