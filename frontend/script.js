const translations = {
  fr: {
    title:"Bonjour ! 👋", welcome:"Bienvenue ! Comment puis-je vous aider aujourd'hui ?",
    first:"Bonjour ! Je suis l'assistant virtuel de NovaTech. Posez-moi votre question.",
    placeholder:"Écrivez votre message...", services:"Nos services", contact:"Contact", hours:"Horaires",
    serviceAnswer:"Nous proposons des solutions numériques : création de sites web, automatisation et assistants clients. Dites-nous ce qui vous intéresse.",
    contactAnswer:"Vous pouvez contacter l'équipe de démonstration NovaTech en utilisant le formulaire ou les coordonnées que votre entreprise ajoutera ici.",
    hoursAnswer:"Les horaires d'ouverture doivent être configurés par l'entreprise. Veuillez nous préciser votre demande.",
    fallback:"Merci pour votre message ! Pour vous répondre précisément, pourriez-vous donner un peu plus de détails ?"
  },
  en: {
    title:"Hello! 👋", welcome:"Welcome! How can I help you today?",
    first:"Hello! I'm NovaTech's virtual assistant. Ask me a question.",
    placeholder:"Type your message...", services:"Our services", contact:"Contact", hours:"Business hours",
    serviceAnswer:"We offer digital solutions: website creation, automation and customer assistants. Tell us what you're interested in.",
    contactAnswer:"You can contact the NovaTech demo team using the form or contact details your business adds here.",
    hoursAnswer:"Business hours must be configured by the company. Please tell us what you need.",
    fallback:"Thank you for your message! Could you provide a little more detail so I can help?"
  }
};
let lang = "fr";
const $ = id => document.getElementById(id);
function addMessage(text, type) {
  const el = document.createElement("div");
  el.className = `message ${type}-message`;
  el.textContent = text;
  $("messages").appendChild(el);
  $("messages").scrollTop = $("messages").scrollHeight;
}
function answerFor(text) {
  const t = text.toLowerCase();
  const tr = translations[lang];
  if (t.includes("service") || t.includes("produit") || t.includes("offer")) return tr.serviceAnswer;
  if (t.includes("contact") || t.includes("email") || t.includes("téléphone") || t.includes("phone")) return tr.contactAnswer;
  if (t.includes("heure") || t.includes("horaire") || t.includes("open") || t.includes("hour")) return tr.hoursAnswer;
  if (t.includes("bonjour") || t.includes("hello") || t.includes("hi")) return lang === "fr" ? "Bonjour ! Ravi de vous accueillir. Que souhaitez-vous savoir ?" : "Hello! Glad to have you here. What would you like to know?";
  return tr.fallback;
}
function send(text) {
  const value = text.trim();
  if (!value) return;
  addMessage(value, "user");
  addMessage(answerFor(value), "bot");
}
$("chatForm").addEventListener("submit", e => {
  e.preventDefault(); send($("userInput").value); $("userInput").value = ""; $("userInput").focus();
});
document.querySelectorAll(".suggestion").forEach(btn => btn.addEventListener("click", () => {
  const key = btn.dataset.question; send(translations[lang][key]);
}));
$("languageBtn").addEventListener("click", () => {
  lang = lang === "fr" ? "en" : "fr";
  const tr = translations[lang];
  $("languageBtn").textContent = lang === "fr" ? "EN" : "FR";
  $("welcomeTitle").textContent = tr.title;
  $("welcomeText").textContent = tr.welcome;
  $("firstMessage").textContent = tr.first;
  $("userInput").placeholder = tr.placeholder;
  document.querySelectorAll(".suggestion").forEach(btn => btn.textContent = tr[btn.dataset.question]);
});
