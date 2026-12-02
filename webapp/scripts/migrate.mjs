// Bir martalik ko'chirish: eski index.html (legacy papkada) dan
// uslub (CSS), ma'lumotlar (narxlar, matnlar) va rasmlarni ajratib oladi.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const legacy = path.resolve(root, "..", "legacy", "index.html");
const src = fs.readFileSync(legacy, "utf8");

const assets = path.join(root, "src", "assets");
fs.mkdirSync(assets, { recursive: true });

// 1) CSS
const css = src.match(/<style>([\s\S]*?)<\/style>/)[1].trim() + "\n";
fs.writeFileSync(path.join(root, "src", "styles.css"), css);

// 2) Rasmlar (hujjatdagi tartibda: jamoa rasmi, keyin 9 ta galereya rasmi)
const imgs = [...src.matchAll(/src="data:image\/jpeg;base64,([^"]+)"/g)].map((m) => m[1]);
const names = ["team", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9"];
if (imgs.length < names.length) throw new Error("Rasmlar yetarli emas: " + imgs.length);
names.forEach((n, i) => fs.writeFileSync(path.join(assets, n + ".jpg"), Buffer.from(imgs[i], "base64")));

// 3) Ma'lumotlar (TX, C, S, M, R, T, WD, MO)
const js = [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((s) => s.includes("var TX="));
let data = js.slice(js.indexOf("var TX="), js.indexOf("var tg="));
data = data.replace(/^var (TX|C|S|M|R|T|WD|MO)=/gm, "export const $1=");
fs.writeFileSync(path.join(root, "src", "data.js"), "// Avtomatik ajratilgan. Narx va matnlarni shu yerda o'zgartiring.\n" + data);

console.log("Tayyor:", imgs.length, "rasm,", css.length, "belgi CSS,", data.length, "belgi ma'lumot");
