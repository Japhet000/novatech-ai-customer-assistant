// NovaTech bilingual customer assistant — WhatsApp-first contact.
const BUSINESS_ID = "8c35e5ab-83dd-4a05-8682-9b44b1ae2c81";
const WHATSAPP_NUMBER = "16838681080";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const translations = {
  fr: {
    eyebrow:"VOTRE PARTENAIRE NUMÉRIQUE",
    heroTitle:'Faites grandir vos idées.<br><span>Le digital fait le reste.</span>',
    heroText:"Des solutions numériques intelligentes pour aider votre entreprise à attirer, servir et fidéliser ses clients.",
    heroCta:"Parlons de votre projet", heroMicro:"Une réponse humaine, simplement.",
    trust:"Des idées claires. Des solutions utiles. De vrais résultats.",
    b1:"Solutions digitales", b1p:"Des outils pensés pour votre activité.",
    b2:"Expérience client", b2p:"Des échanges simples et efficaces.",
    b3:"Prêt à évoluer", b3p:"Des solutions qui grandissent avec vous.",
    assistantEyebrow:"DISCUTONS ENSEMBLE",
    assistantTitle:'Comment pouvons-nous <span>vous aider ?</span>',
    assistantSubtitle:"Posez votre question. Notre assistant vous oriente.",
    assistantName:"Assistant NovaTech", online:"En ligne · Réponse instantanée",
    first:"Bonjour et bienvenue chez NovaTech ! 👋\nParlez-nous de votre idée. Nous serons ravis de vous aider à la transformer en solution concrète.",
    placeholder:"Écrivez votre message...", services:"Nos services", contact:"Parler à quelqu’un", hours:"Nos horaires",
    serviceAnswer:"Nous créons des solutions numériques pour les entreprises : sites web, automatisation et assistants clients. Dites-nous ce que vous souhaitez améliorer, et voyons comment le réaliser ensemble.",
    contactAnswer:"Avec plaisir ! Écrivez-nous directement sur WhatsApp. Nous serons heureux d’échanger avec vous au sujet de votre projet.",
    hoursAnswer:"Nos horaires habituels : du lundi au vendredi, de 08h00 à 17h00. Vous pouvez aussi nous laisser un message sur WhatsApp.",
    fallback:"Merci pour votre message ! 😊 Pour mieux vous orienter, dites-nous ce que vous souhaitez accomplir. Notre équipe peut aussi vous répondre directement sur WhatsApp.",
    footnote:'Besoin d’une personne ? <a href="https://wa.me/16838681080" target="_blank" rel="noopener noreferrer">Écrivez-nous sur WhatsApp ↗</a>',
    footer:"Turning Ideas Into Digital Solutions.", whatsapp:"WhatsApp"
  },
  en: {
    eyebrow:"YOUR DIGITAL PARTNER",
    heroTitle:'Bring your ideas to life.<br><span>Let digital take you further.</span>',
    heroText:"Smart digital solutions that help your business attract, serve and keep customers.",
    heroCta:"Let's talk about your project", heroMicro:"Real people. Clear conversations.",
    trust:"Clear ideas. Useful solutions. Meaningful results.",
    b1:"Digital solutions", b1p:"Tools designed around your business.",
    b2:"Customer experience", b2p:"Simple, helpful conversations.",
    b3:"Ready to grow", b3p:"Solutions that grow with you.",
    assistantEyebrow:"LET'S TALK",
    assistantTitle:'How can we <span>help you today?</span>',
    assistantSubtitle:"Ask a question. Our assistant will point you in the right direction.",
    assistantName:"NovaTech Assistant", online:"Online · Instant response",
    first:"Welcome to NovaTech! 👋\nTell us about your idea. We'd love to help turn it into a practical digital solution.",
    placeholder:"Type your message...", services:"Our services", contact:"Talk to our team", hours:"Business hours",
    serviceAnswer:"We build digital solutions for businesses: websites, automation and customer assistants. Tell us what you'd like to improve, and let's explore how to make it happen.",
    contactAnswer:"Absolutely! Message us directly on WhatsApp. We'd be happy to discuss your project with you.",
    hoursAnswer:"Our usual hours are Monday to Friday, 08:00–17:00. You can also leave us a message on WhatsApp.",
    fallback:"Thanks for reaching out! 😊 Tell us a little more about what you'd like to achieve so we can guide you. You can also message our team directly on WhatsApp.",
    footnote:'Would you prefer to talk to a person? <a href="https://wa.me/16838681080" target="_blank" rel="noopener noreferrer">Message us on WhatsApp ↗</a>',
    footer:"Turning Ideas Into Digital Solutions.", whatsapp:"WhatsApp"
  }
};

let lang = "fr";
let businessData = null;
let faqs = [];
const $ = id => document.getElementById(id);

function addMessage(text, type) {
  const row = document.createElement("div");
  row.className = `message-row ${type === "user" ? "user-row" : "bot-row"}`;
  if (type !== "user") {
    const avatar = document.createElement("div");
    avatar.className = "mini-avatar";
    avatar.textContent = "N";
    row.appendChild(avatar);
  }
  const bubble = document.createElement("div");
  bubble.className = `message ${type}-message`;
  bubble.textContent = text;
  row.appendChild(bubble);
  $("messages").appendChild(row);
  $("messages").scrollTop = $("messages").scrollHeight;
}

function normalize(value) {
  return String(value || "").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[?!.,'’]/g, " ").replace(/\s+/g, " ").trim();
}

function isContactQuestion(text) {
  const t = normalize(text);
  return /(contact|contacter|joindre|whatsapp|email|e mail|mail|telephone|phone|talk to|speak to|reach|message|someone|team)/.test(t);
}

function answerFor(text) {
  const t = normalize(text);
  const tr = translations[lang];

  // Contact is deliberately handled before Supabase FAQs so an old email answer
  // can never override the current WhatsApp contact.
  if (isContactQuestion(text)) return tr.contactAnswer;

  if (/(service|services|produit|products|offer|offre|website|site web|automation|automatisation)/.test(t)) {
    const faq = faqs.find(item => {
      const q = normalize(lang === "fr" ? item.question_fr : item.question_en);
      return q && (t.includes(q) || q.includes(t));
    });
    return faq ? (lang === "fr" ? faq.answer_fr : faq.answer_en) : tr.serviceAnswer;
  }

  if (/(heure|horaire|open|hour|hours|when are you|ouvert)/.test(t)) {
    if (businessData && businessData.hours) return businessData.hours;
    return tr.hoursAnswer;
  }

  if (/(bonjour|salut|hello|hi|good morning|good afternoon)/.test(t)) {
    return lang === "fr"
      ? "Bonjour ! Ravi de vous accueillir chez NovaTech. 😊 Que pouvons-nous faire pour vous aujourd’hui ?"
      : "Hello! Welcome to NovaTech. 😊 What can we help you with today?";
  }

  return tr.fallback;
}

function applyLanguage() {
  const tr = translations[lang];
  document.documentElement.lang = lang;
  $("languageBtn").innerHTML = `${lang === "fr" ? "EN" : "FR"} <span>↗</span>`;
  $("eyebrowText").textContent = tr.eyebrow;
  $("heroTitle").innerHTML = tr.heroTitle;
  $("heroText").textContent = tr.heroText;
  $("heroCtaText").textContent = tr.heroCta;
  $("heroMicro").textContent = tr.heroMicro;
  $("trustText").textContent = tr.trust;
  $("benefitOneTitle").textContent = tr.b1; $("benefitOneText").textContent = tr.b1p;
  $("benefitTwoTitle").textContent = tr.b2; $("benefitTwoText").textContent = tr.b2p;
  $("benefitThreeTitle").textContent = tr.b3; $("benefitThreeText").textContent = tr.b3p;
  $("assistantEyebrow").textContent = tr.assistantEyebrow;
  $("assistantTitle").innerHTML = tr.assistantTitle;
  $("assistantSubtitle").textContent = tr.assistantSubtitle;
  $("assistantName").textContent = tr.assistantName;
  $("onlineText").textContent = tr.online;
  $("firstMessage").textContent = tr.first;
  $("userInput").placeholder = tr.placeholder;
  $("chatFootnote").innerHTML = tr.footnote;
  $("footerText").textContent = tr.footer;
  document.querySelectorAll(".suggestion").forEach(btn => {
    btn.textContent = tr[btn.dataset.question];
  });
  updateWelcome();
}

function updateWelcome() {
  // Keep the marketing copy in the selected language; business-specific greeting
  // can be used later when a business profile is configured for each client.
}

async function loadBusiness() {
  try {
    const response = await fetch(`/api/business/${BUSINESS_ID}`);
    if (!response.ok) throw new Error(`API error: ${response.status}`);
    const data = await response.json();
    businessData = data.business || null;
    faqs = Array.isArray(data.faqs) ? data.faqs : [];
    console.info("NovaTech: business FAQs loaded.");
  } catch (error) {
    console.warn("NovaTech: using built-in demo answers.", error.message);
  }
}

$("chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const value = $("userInput").value.trim();
  if (!value) return;
  addMessage(value, "user");
  addMessage(answerFor(value), "bot");
  $("userInput").value = "";
  $("userInput").focus();
});

document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.question;
    addMessage(translations[lang][key], "user");
    addMessage(answerFor(key === "contact" ? "contact" : translations[lang][key]), "bot");
  });
});

$("languageBtn").addEventListener("click", () => {
  lang = lang === "fr" ? "en" : "fr";
  applyLanguage();
});

applyLanguage();
loadBusiness();
