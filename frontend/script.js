
const BUSINESS_ID = "8c35e5ab-83dd-4a05-8682-9b44b1ae2c81";

const translations = {
  fr: {
    title: "Bonjour ! 👋",
    welcome: "Bienvenue ! Comment puis-je vous aider aujourd'hui ?",
    first: "Bonjour ! Je suis l'assistant virtuel de NovaTech. Posez-moi votre question.",
    placeholder: "Écrivez votre message...",
    services: "Nos services",
    contact: "Contact",
    hours: "Horaires",
    serviceAnswer: "Nous proposons des solutions numériques : création de sites web, automatisation et assistants clients.",
    contactAnswer: "Vous pouvez contacter notre équipe par e-mail.",
    hoursAnswer: "Lundi - Vendredi : 08h00 - 17h00.",
    fallback: "Merci pour votre message ! Pour vous répondre précisément, pourriez-vous donner un peu plus de détails ?"
  },
  en: {
    title: "Hello! 👋",
    welcome: "Welcome! How can I help you today?",
    first: "Hello! I'm NovaTech's virtual assistant. Ask me a question.",
    placeholder: "Type your message...",
    services: "Our services",
    contact: "Contact",
    hours: "Business hours",
    serviceAnswer: "We offer digital solutions: website creation, automation and customer assistants.",
    contactAnswer: "You can contact our team by email.",
    hoursAnswer: "Monday - Friday: 08:00 - 17:00.",
    fallback: "Thank you for your message! Could you provide a little more detail so I can help?"
  }
};

let lang = "fr";
let businessData = null;
let faqs = [];

const $ = id => document.getElementById(id);

function addMessage(text, type) {
  const el = document.createElement("div");
  el.className = `message ${type}-message`;
  el.textContent = text;
  $("messages").appendChild(el);
  $("messages").scrollTop = $("messages").scrollHeight;
}

async function loadBusiness() {
  try {
    const response = await fetch(`/api/business/${BUSINESS_ID}`);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    businessData = data.business;
    faqs = Array.isArray(data.faqs) ? data.faqs : [];

    updateWelcome();
    console.log("NovaTech business data loaded successfully.");
  } catch (error) {
    console.error("Unable to load Supabase data:", error.message);
    console.log("Using local demonstration answers.");
  }
}

function updateWelcome() {
  if (!businessData) return;

  const welcome = lang === "fr"
    ? businessData.welcome_message_fr
    : businessData.welcome_message_en;

  if (welcome) {
    $("welcomeText").textContent = welcome;
  }
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[?!.,]/g, "")
    .trim();
}

function answerFor(text) {
  const t = normalize(text);
  const tr = translations[lang];

  // Search the business FAQ from Supabase first.
  for (const faq of faqs) {
    const question = lang === "fr"
      ? faq.question_fr
      : faq.question_en;

    const answer = lang === "fr"
      ? faq.answer_fr
      : faq.answer_en;

    if (question && answer) {
      const q = normalize(question);

      if (t === q || t.includes(q) || q.includes(t)) {
        return answer;
      }

      const words = q.split(/\s+/).filter(word => word.length > 3);
      const matches = words.filter(word => t.includes(word));

      if (matches.length >= 2) {
        return answer;
      }
    }
  }

  // Local fallback answers if no FAQ matches.
  if (t.includes("service") || t.includes("produit") || t.includes("offer")) {
    return tr.serviceAnswer;
  }

  if (t.includes("contact") || t.includes("email") || t.includes("telephone") || t.includes("phone")) {
    if (businessData && businessData.contact_email) {
      return lang === "fr"
        ? `Vous pouvez nous écrire à : ${businessData.contact_email}`
        : `You can email us at: ${businessData.contact_email}`;
    }
    return tr.contactAnswer;
  }

  if (t.includes("heure") || t.includes("horaire") || t.includes("open") || t.includes("hour")) {
    if (businessData && businessData.hours) {
      return businessData.hours;
    }
    return tr.hoursAnswer;
  }

  if (t.includes("bonjour") || t.includes("hello") || t.includes("hi")) {
    return lang === "fr"
      ? "Bonjour ! Ravi de vous accueillir. Que souhaitez-vous savoir ?"
      : "Hello! Glad to have you here. What would you like to know?";
  }

  return tr.fallback;
}

function send(text) {
  const value = text.trim();
  if (!value) return;

  addMessage(value, "user");
  addMessage(answerFor(value), "bot");
}

$("chatForm").addEventListener("submit", e => {
  e.preventDefault();
  send($("userInput").value);
  $("userInput").value = "";
  $("userInput").focus();
});

document.querySelectorAll(".suggestion").forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.question;
    send(translations[lang][key]);
  });
});

$("languageBtn").addEventListener("click", () => {
  lang = lang === "fr" ? "en" : "fr";

  const tr = translations[lang];

  $("languageBtn").textContent = lang === "fr" ? "EN" : "FR";
  $("welcomeTitle").textContent = tr.title;
  $("welcomeText").textContent = tr.welcome;
  $("firstMessage").textContent = tr.first;
  $("userInput").placeholder = tr.placeholder;

  document.querySelectorAll(".suggestion").forEach(btn => {
    btn.textContent = tr[btn.dataset.question];
  });

  updateWelcome();
});

loadBusiness();
