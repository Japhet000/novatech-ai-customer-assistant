
const express = require("express");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "NovaTech AI Customer Assistant",
    supabase: supabase ? "configured" : "not_configured"
  });
});

app.get("/api/business/:id", async (req, res) => {
  if (!supabase) {
    return res.status(503).json({ error: "Database not configured" });
  }

  const { id } = req.params;

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return res.status(400).json({ error: "Invalid business ID" });
  }

  try {
    const { data: business, error: businessError } = await supabase
      .from("businesses")
      .select("id, business_name, welcome_message_fr, welcome_message_en, contact_email, hours")
      .eq("id", id)
      .maybeSingle();

    if (businessError) throw businessError;
    if (!business) return res.status(404).json({ error: "Business not found" });

    const { data: faqs, error: faqError } = await supabase
      .from("faqs")
      .select("id, question_fr, question_en, answer_fr, answer_en")
      .eq("business_id", id);

    if (faqError) throw faqError;

    res.json({ business, faqs });
  } catch (error) {
    console.error("Supabase error:", error.message);
    res.status(500).json({ error: "Unable to load business information" });
  }
});

app.listen(PORT, () => {
  console.log(`NovaTech server listening on ${PORT}`);
});
