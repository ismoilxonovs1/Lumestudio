import { DatabaseSync } from "node:sqlite";
import { DB_PATH } from "../config/env.js";
import { initSchema } from "./schema.js";

export const db = new DatabaseSync(DB_PATH);
initSchema(db);
