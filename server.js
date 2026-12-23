/*
 * Server — runs the API locally and serves the built app.
 * Run:  npm run dev  (with Vite)  or  npm run build && npm start
 */

import express from "express";
import { fileURLToPath } from "node:url";
import app from "./src/server/app.js";

const PORT = process.env.PORT || 3001;
const DIST_DIR = fileURLToPath(new URL("./dist", import.meta.url));

app.use(express.static(DIST_DIR));

app.listen(PORT, () => console.log(`Dictionary server running at http://localhost:${PORT}`));
