(() => {
  "use strict";
  const WHATSAPP_NUMBER = "16838681080";
  const WHATSAPP_DISPLAY = "+1 683-868-1080";
  const dict = {
    fr: {
      navServices:"Services",navAssistant:"Assistant",navContact:"Contact",talkUs:"Parlons ensemble",
      eyebrow:"DES SOLUTIONS QUI FONT AVANCER VOTRE ENTREPRISE",
      heroTitle:'Vos clients méritent une réponse. <em>À tout moment.</em>',
      heroText:"Offrez à vos visiteurs un accueil chaleureux, des réponses rapides et un moyen simple de vous joindre. NovaTech vous aide à transformer chaque question en opportunité.",
      tryAssistant:"Essayer l’assistant",contactWhatsApp:"Nous contacter sur WhatsApp",trustLine:"Simple à utiliser · Accueil bilingue · Contact direct",
      instantHelp:"Une aide accessible",instantHelpSub:"Quand vos clients en ont besoin",humanContact:"Un contact humain",humanContactSub:"WhatsApp, en un clic",
      feature1Title:"Un accueil soigné",feature1Text:"Faites bonne impression dès le premier message.",feature2Title:"Des réponses utiles",feature2Text:"Présentez vos services et les informations essentielles.",feature3Title:"Un contact direct",feature3Text:"Permettez à vos clients de vous joindre facilement.",
      assistantEyebrow:"DÉCOUVREZ L’EXPÉRIENCE",assistantTitle:"Un assistant qui accueille vos visiteurs.",assistantText:"Posez une question ci-dessous et découvrez comment NovaTech guide vos clients.",online:"En ligne pour vous aider",
      welcome:"Bonjour et bienvenue chez NovaTech ! 👋 Comment pouvons-nous vous aider aujourd’hui ?",quickServices:"Vos services",quickLanguages:"Langues disponibles",quickContact:"Vous contacter",placeholder:"Écrivez votre message...",
      chatFoot:"Une question particulière ?",chatFootLink:"Écrivez-nous sur WhatsApp",
      contactEyebrow:"FAISONS GRANDIR VOS IDÉES",contactTitle:"Parlons de ce que nous pouvons créer ensemble.",contactText:"Un projet, une question ou une idée ? Nous serons heureux d’échanger avec vous.",contactCta:"Discuter sur WhatsApp",rights:"Tous droits réservés.",
      servicesAnswer:"NovaTech propose des solutions numériques pour aider les entreprises à mieux servir leurs clients, notamment des assistants de questions fréquentes et des expériences web simples.",
      languagesAnswer:"L’expérience NovaTech est disponible en français et en anglais. Choisissez EN ou FR en haut de la page.",
      contactAnswer:`Vous pouvez nous joindre directement sur WhatsApp au ${WHATSAPP_DISPLAY}.\nCliquez sur le bouton WhatsApp de cette page pour nous écrire.`,
      hoursAnswer:"Nos horaires habituels sont du lundi au vendredi, de 08h00 à 17h00.",
      fallback:"Merci pour votre message ! Pour obtenir une réponse personnalisée, écrivez-nous directement sur WhatsApp."
    },
    en: {
      navServices:"Services",navAssistant:"Assistant",navContact:"Contact",talkUs:"Let's talk",
      eyebrow:"DIGITAL SOLUTIONS THAT MOVE YOUR BUSINESS FORWARD",
      heroTitle:'Your customers deserve an answer. <em>Anytime.</em>',
      heroText:"Give your visitors a warm welcome, helpful answers and an easy way to reach you. NovaTech helps turn every question into an opportunity.",
      tryAssistant:"Try the assistant",contactWhatsApp:"Contact us on WhatsApp",trustLine:"Easy to use · Bilingual welcome · Direct contact",
      instantHelp:"Help within reach",instantHelpSub:"Whenever your customers need it",humanContact:"A real human connection",humanContactSub:"WhatsApp, one click away",
      feature1Title:"A warm welcome",feature1Text:"Make a great first impression with every message.",feature2Title:"Helpful answers",feature2Text:"Present your services and the information that matters.",feature3Title:"Direct contact",feature3Text:"Make it easy for customers to reach your team.",
      assistantEyebrow:"SEE HOW IT WORKS",assistantTitle:"An assistant that welcomes your visitors.",assistantText:"Ask a question below and see how NovaTech guides your customers.",online:"Online and ready to help",
      welcome:"Hello and welcome to NovaTech! 👋 How can we help you today?",quickServices:"Your services",quickLanguages:"Available languages",quickContact:"Contact you",placeholder:"Type your message...",
      chatFoot:"Have a specific question?",chatFootLink:"Message us on WhatsApp",
      contactEyebrow:"LET'S GROW YOUR IDEAS",contactTitle:"Let's talk about what we can create together.",contactText:"Have a project, a question or an idea? We'd be happy to hear from you.",contactCta:"Chat on WhatsApp",rights:"All rights reserved.",
      servicesAnswer:"NovaTech provides digital solutions that help businesses serve customers better, including FAQ assistants and simple web experiences.",
      languagesAnswer:"The NovaTech experience is available in French and English. Choose EN or FR at the top of the page.",
      contactAnswer:`You can reach us directly on WhatsApp at ${WHATSAPP_DISPLAY}.\nTap any WhatsApp button on this page to message us.`,
      hoursAnswer:"Our usual hours are Monday to Friday, 8:00 AM to 5:00 PM.",
      fallback:"Thanks for your message! For a personal response, contact us directly on WhatsApp."
    }
  };
  let lang = "fr";
  const $ = (id) => document.getElementById(id);
  function applyLanguage(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (dict[lang][key] !== undefined) el.textContent = dict[lang][key];
    });
    const title = $("heroTitle");
    if (title) title.innerHTML = dict[lang].heroTitle;
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => el.placeholder = dict[lang][el.dataset.i18nPlaceholder] || "");
    $("langToggle").textContent = lang === "fr" ? "EN" : "FR";
    $("chatLang").textContent = lang.toUpperCase();
    $("welcomeBubble").textContent = dict[lang].welcome;
  }
  function addMessage(text, who) {
    const row = document.createElement("div");
    row.className = "message " + (who === "user" ? "user-message" : "bot-message");
    if (who !== "user") {
      const avatar = document.createElement("span"); avatar.className = "message-avatar"; avatar.textContent = "N"; row.appendChild(avatar);
    }
    const bubble = document.createElement("div"); bubble.className = "bubble"; bubble.textContent = text; row.appendChild(bubble);
    $("chatMessages").appendChild(row); $("chatMessages").scrollTop = $("chatMessages").scrollHeight;
  }
  function answerFor(message) {
    const q = message.toLocaleLowerCase();
    // Contact questions are deliberately handled first; no email fallback exists.
    if (/whatsapp|contact|joindre|contacter|reach|email|e-mail|mail/.test(q)) return dict[lang].contactAnswer;
    if (/service|offrez|propose|do you do|what do you|help with/.test(q)) return dict[lang].servicesAnswer;
    if (/langue|language|english|français|french/.test(q)) return dict[lang].languagesAnswer;
    if (/horaire|heure|ouvert|opening|hours|open/.test(q)) return dict[lang].hoursAnswer;
    return dict[lang].fallback;
  }
  function send(text) {
    const clean = text.trim(); if (!clean) return;
    addMessage(clean, "user"); addMessage(answerFor(clean), "bot");
  }
  $("langToggle").addEventListener("click", () => applyLanguage(lang === "fr" ? "en" : "fr"));
  $("chatForm").addEventListener("submit", e => { e.preventDefault(); send($("chatInput").value); $("chatInput").value = ""; });
  document.querySelectorAll("[data-question]").forEach(btn => btn.addEventListener("click", () => {
    const key = btn.dataset.question;
    const prompts = {fr:{services:"Quels sont vos services ?",languages:"Quelles langues sont disponibles ?",contact:"Comment vous contacter ?"},en:{services:"What services do you offer?",languages:"Which languages are available?",contact:"How can I contact you?"}};
    send(prompts[lang][key]);
  }));
  $("year").textContent = new Date().getFullYear();
  applyLanguage("fr");
})();