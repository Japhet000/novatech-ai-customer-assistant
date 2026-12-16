# NovaTech Customer Assistant — version 1.2.0

## Ce que cette version corrige
- Remplace le contact par e-mail par WhatsApp comme contact principal.
- Utilise le numéro WhatsApp fourni : **+1 683-868-1080** (`https://wa.me/16838681080`).
- Le chatbot répond WhatsApp lorsqu'un visiteur demande comment contacter NovaTech. Il ne renvoie plus l'adresse e-mail.
- Refonte visuelle complète : fond bleu nuit, cyan/bleu lumineux, cartes, sections services, assistant et contact.
- Bascule français / anglais fonctionnelle.
- Ajoute des paramètres de version aux fichiers CSS et JavaScript pour éviter de garder l'ancien design en cache.
- Conserve le serveur Express et les routes de santé / Supabase.

## IMPORTANT — emplacement des fichiers
Extraire le ZIP, puis remplacer les fichiers aux chemins EXACTS du dépôt principal `Japhet000/novatech-ai-customer-assistant` :

| Fichier du ZIP | Chemin dans GitHub |
|---|---|
| `frontend/index.html` | `frontend/index.html` |
| `frontend/style.css` | `frontend/style.css` |
| `frontend/script.js` | `frontend/script.js` |
| `backend/server.js` | `backend/server.js` |
| `package.json` | `package.json` |
| `README-FR.md` | `README-FR.md` |
| `supabase-contact-whatsapp.sql` | `supabase-contact-whatsapp.sql` |

Ne placez PAS ces fichiers dans le dossier en double `novatech-ai-customer-assistant/` s'il existe à l'intérieur du dépôt. Render doit déployer le dossier racine du dépôt.

## Déploiement Render
1. Téléverser/remplacer les fichiers dans GitHub et valider avec **Commit changes**.
2. Vérifier dans Render que le service utilise le bon dépôt et la branche mise à jour.
3. Laisser le déploiement se terminer. Si le déploiement automatique est désactivé, lancer **Manual Deploy → Deploy latest commit**.
4. Ouvrir le site et faire un rechargement forcé / vider le cache du navigateur si l'ancien affichage persiste.

Les variables Render existantes `SUPABASE_URL` et `SUPABASE_ANON_KEY` doivent rester configurées. Ne publiez jamais une clé `service_role`.

## Tests après déploiement
- La page doit afficher un design bleu nuit/cyan.
- Le bouton de langue doit passer de FR à EN et inversement.
- Dans le chatbot, demander « Comment vous contacter ? » : la réponse doit afficher le numéro WhatsApp.
- Les boutons WhatsApp doivent ouvrir `https://wa.me/16838681080`.
- `/api/health` doit afficher la version `1.2.0`.

## Limite fonctionnelle
Ce prototype utilise des réponses FAQ prédéfinies dans le navigateur. Ce n'est pas encore un modèle d'IA générative connecté à une API. Le branchement d'une IA réelle nécessitera une configuration et peut entraîner des coûts.
