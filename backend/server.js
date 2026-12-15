// NovaTech backend starter. The first prototype runs in the browser.
// We will connect this server to Supabase in a later step.
const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));
app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "NovaTech AI Customer Assistant" }));
app.listen(PORT, () => console.log(`NovaTech server listening on ${PORT}`));
