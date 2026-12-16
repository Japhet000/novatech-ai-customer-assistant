const express = require("express");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND = path.join(__dirname, "..", "frontend");
app.use(express.json({ limit: "1mb" }));
app.use(express.static(FRONTEND, { etag: true, maxAge: "1h" }));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "NovaTech AI Customer Assistant", supabase: supabase ? "configured" : "not_configured", version: "1.2.0" });
});

app.get("/api/business/:id", async (req, res) => {
  if (!supabase) return res.status(503).json({ error: "Supabase is not configured" });
  try {
    const { data: business, error: businessError } = await supabase
      .from("businesses").select("id,business_name,welcome_message_fr,welcome_message_en,hours")
      .eq("id", req.params.id).maybeSingle();
    if (businessError) throw businessError;
    if (!business) return res.status(404).json({ error: "Business not found" });
    const { data: faqs, error: faqError } = await supabase
      .from("faqs").select("question_fr,question_en,answer_fr,answer_en")
      .eq("business_id", req.params.id);
    if (faqError) throw faqError;
    res.set("Cache-Control", "no-store");
    res.json({ business, faqs: faqs || [] });
  } catch (err) {
    console.error("Business lookup failed:", err.message);
    res.status(500).json({ error: "Unable to load business information" });
  }
});

app.get("*", (req, res) => {
  if (req.path.startsWith("/api/")) return res.status(404).json({ error: "API route not found" });
  res.sendFile(path.join(FRONTEND, "index.html"));
});

app.listen(PORT, () => console.log(`NovaTech v1.2.0 listening on ${PORT}`));
