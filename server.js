import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const RESPONSE_FILE = path.join(__dirname, "responses.ndjson");
let writeQueue = Promise.resolve();

app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});
app.use(express.json({ limit: "2kb", strict: true }));
app.use(express.static(path.join(__dirname, "public"), {
  extensions: ["html"],
  etag: true,
  maxAge: process.env.NODE_ENV === "production" ? "1h" : 0
}));

app.post("/api/response", (req, res) => {
  const choice = req.body?.choice;
  if (!["yes", "no"].includes(choice)) {
    return res.status(400).json({ ok: false, message: "Invalid response." });
  }

  // Store only the selected answer and timestamp; no visitor identity or IP.
  const entry = JSON.stringify({ choice, at: new Date().toISOString() }) + "\n";
  writeQueue = writeQueue.then(() => fs.appendFile(RESPONSE_FILE, entry, { encoding: "utf8", mode: 0o600 }));
  writeQueue.then(
    () => res.status(201).json({ ok: true }),
    () => res.status(500).json({ ok: false, message: "Could not save response." })
  );
});

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "letters" }));
app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, "0.0.0.0", () => console.log(`letters listening on ${PORT}`));
