import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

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
  maxAge: process.env.NODE_ENV === "production" ? "1h" : 0,
  setHeaders: (res, filePath) => {
    // Revalidate HTML and SVG so visitors don't keep seeing an older page or artwork.
    if (/\.(?:html|svg|js|css)$/i.test(filePath)) {
      res.setHeader("Cache-Control", "no-cache, must-revalidate");
    }
  }
}));

app.post("/api/response", async (req, res) => {
  const choice = req.body?.choice;
  if (!["yes", "no"].includes(choice)) {
    return res.status(400).json({ ok: false, message: "Invalid response." });
  }
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    return res.status(503).json({ ok: false, message: "Response storage is not configured." });
  }

  try {
    const saved = await fetch(`${SUPABASE_URL}/rest/v1/letter_responses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_PUBLISHABLE_KEY,
        "Authorization": `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({ choice })
    });
    if (!saved.ok) {
      console.error("Supabase response insert failed:", saved.status);
      return res.status(502).json({ ok: false, message: "Could not save response." });
    }
    return res.status(201).json({ ok: true });
  } catch (error) {
    console.error("Response storage request failed:", error.message);
    return res.status(502).json({ ok: false, message: "Could not save response." });
  }
});

app.get("/api/health", (_req, res) => res.json({
  ok: true,
  service: "letters",
  responseStorageConfigured: Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY)
}));
app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, "0.0.0.0", () => console.log(`letters listening on ${PORT}`));
