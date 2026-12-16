# NovaTech AI Customer Assistant — refreshed prototype

## Included
- Responsive dark navy / cyan landing page and customer chat interface.
- French / English interface toggle.
- WhatsApp-first contact using the supplied number.
- Contact questions are answered locally before Supabase FAQs are checked, so an old email FAQ cannot override WhatsApp.
- Existing Express + Supabase backend retained.

## Deployment
This ZIP is a source package, not an automatic deployment. Copy the files into the matching paths in the GitHub repository:
- `frontend/index.html`
- `frontend/style.css`
- `frontend/script.js`
- `backend/server.js`
- `package.json`

Keep the existing Render environment variables:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

Render should deploy from the repository root and run `npm start`.

## Important
- The WhatsApp link is `https://wa.me/16838681080`, based on the number provided.
- The chat is a bilingual scripted FAQ prototype, not a generative AI model.
- Google Fonts are optional; the page uses fallback system fonts if they are unavailable.
