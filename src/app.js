// Interactive Voting Assistant - Main Application Engine (SPA)
// Coordinates client-side routing, full bilingual transitions, voice narrations, forms, interactive widgets, and chatbot flows

import { cvkDatabase } from "./data.js";
import Chart from 'chart.js/auto';

window.currentChart = null;

// Global App State
const state = {
  lang: localStorage.getItem("cvk_lang") || "uk",
  accMode: localStorage.getItem("cvk_acc_mode") === "true",
  accFontScale: parseInt(localStorage.getItem("cvk_acc_font_scale")) || 1, // 1: normal, 2: medium, 3: large
  accContrast: localStorage.getItem("cvk_acc_contrast") === "true",
  accSpeakEnabled: localStorage.getItem("cvk_acc_speak") === "true",
  checklist: JSON.parse(localStorage.getItem("cvk_checklist")) || [
    { id: "c1", textUk: "Перевірити себе у списку виборців", textEn: "Verify registration in voter list", checked: false },
    { id: "c2", textUk: "Знайти свою виборчу дільницю", textEn: "Locate designated polling station", checked: false },
    { id: "c3", textUk: "Перевірити документи для голосування", textEn: "Verify ID documents are ready", checked: false },
    { id: "c4", textUk: "Дізнатися дату і час проведення голосування", textEn: "Verify election date and hours", checked: false },
    { id: "c5", textUk: "Побудувати маршрут до дільниці", textEn: "Plan travel route to station", checked: false },
    { id: "c6", textUk: "Ознайомитися з офіційними правилами голосування", textEn: "Read official voting procedures", checked: false },
    { id: "c7", textUk: "Зберегти контакти ДРВ для екстрених звернень", textEn: "Save registry contacts for inquiries", checked: false },
    { id: "c8", textUk: "Повідомити про виборчі порушення, якщо вони є", textEn: "Report election violations if witnessed", checked: false }
  ],
  voterRoute: JSON.parse(localStorage.getItem("cvk_voter_route")) || {
    step1: "not-started", // status: not-started, in-progress, completed
    step2: "not-started",
    step3: "not-started",
    step4: "not-started",
    step5: "not-started",
    step6: "not-started",
    step7: "not-started",
    step8: "not-started"
  },
  activeVoice: null,
  currentUtterance: null
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  initGlobalEvents();
  applyAccessibilitySettings();
  translateLayout();
  handleRouting();
  
  // Start AI chatbot initial stream
  resetChatbot();
});

// Watch hash changes for Client Router
window.addEventListener("hashchange", handleRouting);

// ----------------------------------------------------
// 1. TRANSLATION ENGINE & DICTIONARY PIPELINE
// ----------------------------------------------------
function translateLayout() {
  const dict = cvkDatabase.dictionary[state.lang];
  localStorage.setItem("cvk_lang", state.lang);

  // Update HTML Lang Tag
  document.documentElement.setAttribute("lang", state.lang === "uk" ? "uk" : "en");
  document.title = `${dict.siteTitle} | ${dict.siteSubtitle}`;

  // Translation Helper for elements with ID
  const translateEl = (id, dictKey, attribute = "textContent") => {
    const el = document.getElementById(id);
    if (el && dict[dictKey]) {
      el[attribute] = dict[dictKey];
    }
  };

  // Main UI Texts
  translateEl("txt-logo-title", "siteTitle");
  translateEl("txt-logo-subtitle", "siteSubtitle");
  translateEl("txt-top-alert", "testModeAlert");
  translateEl("top-alert-tooltip", "testModeTooltip");
  translateEl("txt-acc-toggle-btn", "accessibilityModeBtn");
  translateEl("txt-voter-route-btn", "voterRouteBtn");
  translateEl("site-search-input", "searchPlaceholder", "placeholder");
  translateEl("txt-footer-logo-title", "siteTitle");
  translateEl("txt-footer-logo-subtitle", "siteSubtitle");
  translateEl("txt-footer-disclaimer", "footerDisclaimer");
  translateEl("txt-footer-contact-title", "footerContactTitle");
  translateEl("txt-footer-address-title", "footerAddressTitle");
  translateEl("txt-footer-address", "footerAddress");
  translateEl("txt-footer-phone-title", "footerPhoneTitle");
  translateEl("txt-footer-email-title", "footerEmailTitle");
  translateEl("txt-footer-copyright", "footerCopyright");
  translateEl("txt-footer-official-site", "officialWebsiteCvc");
  translateEl("txt-ai-bubble-title", "aiBubbleTitle");
  translateEl("ai-chat-hint", "aiBubblePrompt");
  translateEl("ai-chat-text-input", "aiSendPlaceholder", "placeholder");

  // Update active lang button underline
  document.querySelectorAll(".lang-btn").forEach(btn => {
    if (btn.dataset.lang === state.lang) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Re-translate main nav menu points
  translateEl("menu-home", "menuHome");
  translateEl("menu-about-elections", "cardAboutTitle");
  
  // Custom translatable parts
  const textNavElections = document.getElementById("menu-elections");
  if (textNavElections) {
    textNavElections.innerHTML = `${dict.menuElections} <i class="fa-solid fa-chevron-down" style="font-size: 0.7rem;"></i>`;
  }
  const textNavNormative = document.getElementById("menu-normative");
  if (textNavNormative) {
    textNavNormative.innerHTML = `${dict.menuNormative} <i class="fa-solid fa-chevron-down" style="font-size: 0.7rem;"></i>`;
  }
  const textNavActivities = document.getElementById("menu-activities");
  if (textNavActivities) {
    textNavActivities.innerHTML = `${dict.menuActivities} <i class="fa-solid fa-chevron-down" style="font-size: 0.7rem;"></i>`;
  }
  const textNavPublic = document.getElementById("menu-public");
  if (textNavPublic) {
    textNavPublic.innerHTML = `${dict.menuPublic} <i class="fa-solid fa-chevron-down" style="font-size: 0.7rem;"></i>`;
  }

  // Dropdowns
  translateEl("drop-check", "cardRightCheckTitle");
  translateEl("drop-station", "cardStationTitle");
  translateEl("drop-prez", "electionPrez");
  translateEl("drop-parl", "electionParl");
  translateEl("drop-local", "electionLocal");
  translateEl("drop-ref", "electionRef");
  translateEl("drop-education", "learningTitle");
  translateEl("drop-checklist", "cardChecklistTitle");

  // Accessibility Bar Translation
  translateEl("acc-title-text", "accessibilityModeBtn");
  translateEl("acc-btn-contrast", "acc-btn-contrast");
  translateEl("acc-btn-speak", "acc-btn-speak");
  translateEl("acc-btn-speak-stop", "acc-btn-speak-stop");
  translateEl("acc-btn-reset", "acc-btn-reset");
}

// Translate Helper Inside dynamic templates
function t(key) {
  const dict = cvkDatabase.dictionary[state.lang];
  return dict[key] || key;
}

// Premium Smooth Scroll with Custom Top Offset Helper
function smoothScrollTo(element, offset = 100) {
  if (!element) return;
  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = elementPosition - offset;
  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth"
  });
}

// ----------------------------------------------------
// 2. ACCESSIBILITY COMPONENT CONTROLLER (TTS & Styles)
// ----------------------------------------------------
function applyAccessibilitySettings() {
  const body = document.body;
  const html = document.documentElement;
  const accBar = document.getElementById("acc-bar");

  // A. Toggle Main Bar View
  if (state.accMode) {
    accBar.style.display = "block";
    html.classList.add("font-scale-" + state.accFontScale);
    if (state.accContrast) {
      body.classList.add("accessibility-contrast");
    } else {
      body.classList.remove("accessibility-contrast");
    }
  } else {
    accBar.style.display = "none";
    body.classList.remove("accessibility-contrast");
    html.classList.remove("font-scale-1", "font-scale-2", "font-scale-3");
  }

  // Update control button state highlights
  const contrastBtn = document.getElementById("acc-btn-contrast");
  if (contrastBtn) {
    if (state.accContrast) contrastBtn.classList.add("active");
    else contrastBtn.classList.remove("active");
  }

  const speakBtn = document.getElementById("acc-btn-speak");
  if (speakBtn) {
    if (state.accSpeakEnabled) speakBtn.classList.add("active");
    else speakBtn.classList.remove("active");
  }

  // Save states
  localStorage.setItem("cvk_acc_mode", state.accMode);
  localStorage.setItem("cvk_acc_font_scale", state.accFontScale);
  localStorage.setItem("cvk_acc_contrast", state.accContrast);
  localStorage.setItem("cvk_acc_speak", state.accSpeakEnabled);
}

// Text-to-Speech Engine
function speakText(text) {
  if (!state.accSpeakEnabled) return;
  stopSpeaking();

  const synth = window.speechSynthesis;
  if (!synth) return;

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set correct voice language
  utterance.lang = state.lang === "uk" ? "uk-UA" : "en-US";
  
  // Try to find a matching installed system voice
  const voices = synth.getVoices();
  const voice = voices.find(v => v.lang.startsWith(state.lang === "uk" ? "uk" : "en"));
  if (voice) utterance.voice = voice;

  utterance.onend = () => {
    document.getElementById("acc-btn-speak").style.display = "inline-flex";
    document.getElementById("acc-btn-speak-stop").style.display = "none";
  };

  state.currentUtterance = utterance;
  
  document.getElementById("acc-btn-speak").style.display = "none";
  document.getElementById("acc-btn-speak-stop").style.display = "inline-flex";

  synth.speak(utterance);
}

function stopSpeaking() {
  const synth = window.speechSynthesis;
  if (synth && synth.speaking) {
    synth.cancel();
  }
  const speakBtn = document.getElementById("acc-btn-speak");
  const stopBtn = document.getElementById("acc-btn-speak-stop");
  if (speakBtn && stopBtn) {
    speakBtn.style.display = "inline-flex";
    stopBtn.style.display = "none";
  }
}

// ----------------------------------------------------
// 3. CLIENT-SIDE ROUTER & TEMPLATE RENDERING
// ----------------------------------------------------
function handleRouting() {
  const hash = window.location.hash || "#/";
  const viewport = document.getElementById("app-viewport");
  
  // Stop any active SpeechSynthesis when moving pages
  stopSpeaking();

  // Route Mapping Table
  if (hash === "#/") {
    renderHome(viewport);
  } else if (hash === "#/voting-right-check") {
    renderVotingRightCheck(viewport);
  } else if (hash === "#/polling-station") {
    renderPollingStation(viewport);
  } else if (hash === "#/about-elections") {
    renderAboutElections(viewport);
  } else if (hash.startsWith("#/elections/")) {
    const type = hash.split("/")[2];
    renderElectionType(viewport, type);
  } else if (hash.startsWith("#/normative/")) {
    const type = hash.split("/")[2];
    renderNormativeBase(viewport, type);
  } else if (hash.startsWith("#/activity/")) {
    const type = hash.split("/")[2];
    renderActivity(viewport, type);
  } else if (hash === "#/under-construction") {
    renderUnderConstruction(viewport);
  } else if (hash === "#/learning-platform") {
    renderLearningPlatform(viewport);
  } else if (hash === "#/checklist") {
    renderChecklist(viewport);
  } else if (hash === "#/route") {
    renderRouteTracker(viewport);
  } else if (hash.startsWith("#/search")) {
    renderSearchResults(viewport);
  } else {
    // Fallback 404/Home
    window.location.hash = "#/";
  }

  // Update active main nav menu link classes
  document.querySelectorAll(".menu-link").forEach(link => {
    if (link.getAttribute("href") === hash) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// --- INDIVIDUAL PAGE RENDERS ---

// A. HOME PAGE
function renderHome(container) {
  container.innerHTML = `
    <!-- 1. Hero Block -->
    <section class="hero-block">
      <div class="hero-content">
        <h1 id="home-hero-title">${t("heroTitle")}</h1>
        <p id="home-hero-desc">${t("heroSubtitle")}</p>
        <div class="hero-buttons">
          <button class="btn btn-accent" id="btn-hero-start">${t("btnStart")} <i class="fa-solid fa-circle-play"></i></button>
          <button class="btn btn-secondary" id="btn-hero-learn">${t("btnLearnMore")} <i class="fa-solid fa-arrow-down"></i></button>
        </div>
      </div>
      <div class="hero-illustration">
        <!-- SVG election scene -->
        <svg class="hero-ill-svg" viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg">
          <!-- Background Grid & Elements -->
          <circle cx="250" cy="200" r="160" fill="none" stroke="rgba(30, 58, 138, 0.05)" stroke-width="8" stroke-dasharray="10 10"/>
          <!-- Flag of Ukraine (flowing) -->
          <path d="M 300,100 Q 340,80 380,100 T 460,90 L 460,160 Q 420,170 380,150 T 300,170 Z" fill="#f59e0b" opacity="0.85"/>
          <path d="M 300,30 Q 340,10 380,30 T 460,20 L 460,90 Q 420,100 380,80 T 300,100 Z" fill="#1e3a8a" opacity="0.85"/>
          <line x1="300" y1="30" x2="300" y2="300" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
          
          <!-- Ballot Box Glassmorphic -->
          <rect x="120" y="160" width="160" height="180" rx="16" fill="rgba(30, 58, 138, 0.08)" stroke="var(--primary)" stroke-width="4"/>
          <!-- Box Top Slot -->
          <path d="M 100,160 L 300,160 L 260,140 L 140,140 Z" fill="var(--primary-light)"/>
          <rect x="170" y="145" width="60" height="8" rx="4" fill="#0f172a"/>
          
          <!-- Golden Coat of Arms emblem on box -->
          <path d="M 180,220 C 180,210 200,208 200,208 C 200,208 220,210 220,220 C 220,240 200,260 200,260 C 200,260 180,240 180,220 Z" fill="none" stroke="var(--accent)" stroke-width="2"/>
          <path d="M 200,215 L 200,240 M 190,225 L 210,225" stroke="var(--accent)" stroke-width="2"/>
          
          <!-- Ballot Paper slotting in -->
          <g>
            <rect x="175" y="70" width="50" height="75" rx="4" fill="#fff" stroke="var(--primary-light)" stroke-width="2" transform="rotate(-15 200 100)"/>
            <line x1="185" y1="85" x2="215" y2="77" stroke="var(--border)" stroke-width="2"/>
            <line x1="182" y1="97" x2="212" y2="89" stroke="var(--border)" stroke-width="2"/>
            <!-- Checkmark SVG on Ballot -->
            <path d="M 190,120 L 195,125 L 205,115" stroke="var(--success)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,15; 0,0" dur="4s" repeatCount="indefinite"/>
          </g>
        </svg>
      </div>
    </section>

    <!-- Interactive Start CTA Container (Triggered by button click) -->
    <div id="hero-wizard-container" style="display:none; margin-bottom:60px;"></div>

    <!-- 2. Fast Access Cards Section -->
    <section class="cards-grid">
      <a href="#/voting-right-check" class="fast-card">
        <div class="card-icon"><i class="fa-solid fa-address-card"></i></div>
        <h4>${t("cardRightCheckTitle")}</h4>
        <p>${t("cardRightCheckDesc")}</p>
        <span class="arrow-icon"><i class="fa-solid fa-arrow-right"></i></span>
      </a>
      <a href="#/polling-station" class="fast-card">
        <div class="card-icon" style="color:var(--accent);"><i class="fa-solid fa-location-dot"></i></div>
        <h4>${t("cardStationTitle")}</h4>
        <p>${t("cardStationDesc")}</p>
        <span class="arrow-icon"><i class="fa-solid fa-arrow-right"></i></span>
      </a>
      <a href="#/about-elections" class="fast-card">
        <div class="card-icon"><i class="fa-solid fa-book-open"></i></div>
        <h4>${t("cardAboutTitle")}</h4>
        <p>${t("cardAboutDesc")}</p>
        <span class="arrow-icon"><i class="fa-solid fa-arrow-right"></i></span>
      </a>
      <a href="#/learning-platform" class="fast-card">
        <div class="card-icon"><i class="fa-solid fa-graduation-cap"></i></div>
        <h4>${t("cardLearnTitle")}</h4>
        <p>${t("cardLearnDesc")}</p>
        <span class="arrow-icon"><i class="fa-solid fa-arrow-right"></i></span>
      </a>
      <a href="#/checklist" class="fast-card">
        <div class="card-icon"><i class="fa-solid fa-list-check"></i></div>
        <h4>${t("cardChecklistTitle")}</h4>
        <p>${t("cardChecklistDesc")}</p>
        <span class="arrow-icon"><i class="fa-solid fa-arrow-right"></i></span>
      </a>
    </section>

    <!-- 3. How it works Section -->
    <section class="how-it-works" id="how-it-works-section">
      <h2><i class="fa-solid fa-circle-info"></i> ${t("howItWorksTitle")}</h2>
      <div class="how-grid">
        <div class="how-step">
          <div class="how-num">1</div>
          <p>${t("howItWorksStep1")}</p>
        </div>
        <div class="how-step">
          <div class="how-num">2</div>
          <p>${t("howItWorksStep2")}</p>
        </div>
        <div class="how-step">
          <div class="how-num">3</div>
          <p>${t("howItWorksStep3")}</p>
        </div>
        <div class="how-step">
          <div class="how-num">4</div>
          <p>${t("howItWorksStep4")}</p>
        </div>
      </div>
    </section>
  `;

  // Start Click -> Render Wizard Flow
  const startBtn = container.querySelector("#btn-hero-start");
  const wizardDiv = container.querySelector("#hero-wizard-container");
  
  startBtn.addEventListener("click", () => {
    wizardDiv.innerHTML = `
      <div class="wizard-box">
        <div class="wizard-title">${state.lang === "uk" ? "Що ви хочете зробити?" : "What would you like to do?"}</div>
        <div class="wizard-options">
          <button class="wizard-btn" data-route="voting-right-check">
            <strong>${t("cardRightCheckTitle")}</strong>
            <span>${state.lang === "uk" ? "Перевірити громадянство та вік" : "Verify citizenship & age restrictions"}</span>
          </button>
          <button class="wizard-btn" data-route="polling-station">
            <strong>${t("cardStationTitle")}</strong>
            <span>${state.lang === "uk" ? "Пошук за виборчою адресою" : "Search via registered address"}</span>
          </button>
          <button class="wizard-btn" data-route="about-elections">
            <strong>${state.lang === "uk" ? "Дізнатися потрібні документи" : "Learn required documents"}</strong>
            <span>${state.lang === "uk" ? "Порядок в день виборів" : "Procedures on election day"}</span>
          </button>
          <button class="wizard-btn" data-route="learning-platform">
            <strong>${state.lang === "uk" ? "Пройти тест про вибори" : "Take short educational test"}</strong>
            <span>${state.lang === "uk" ? "Виграти іменний сертифікат" : "Win custom named certificate"}</span>
          </button>
          <button class="wizard-btn" id="wizard-btn-ask-bot">
            <strong>${state.lang === "uk" ? "Поставити питання AI-помічнику" : "Ask questions to AI Bot"}</strong>
            <span>${state.lang === "uk" ? "Миттєва автоматична відповідь" : "Instant automated feedback"}</span>
          </button>
        </div>
      </div>
    `;
    wizardDiv.style.display = "block";
    smoothScrollTo(wizardDiv, 120);

    // Bind wizard buttons
    wizardDiv.querySelectorAll(".wizard-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.id === "wizard-btn-ask-bot") {
          toggleChatbot(true);
        } else {
          window.location.hash = "#/" + btn.dataset.route;
        }
      });
    });
  });

  // Learn More Scroll Click
  container.querySelector("#btn-hero-learn").addEventListener("click", () => {
    container.querySelector("#how-it-works-section").scrollIntoView({ behavior: "smooth" });
  });
}

// B. VOTING RIGHT CHECK WIZARD
function renderVotingRightCheck(container) {
  container.innerHTML = `
    <div class="form-card">
      <h2><i class="fa-solid fa-address-card" style="color:var(--primary-light);"></i> ${t("rightCheckTitle")}</h2>
      <p style="margin-bottom: 24px;">${t("rightCheckSubtitle")}</p>

      <form id="right-check-form">
        <!-- Q1: Citizenship -->
        <div class="form-group">
          <label for="rc-citizenship">${t("formCitizenship")}</label>
          <select id="rc-citizenship" required>
            <option value="ua">${t("citizenshipUa")}</option>
            <option value="non-ua">${t("citizenshipNonUa")}</option>
            <option value="unsure">${t("citizenshipUnsure")}</option>
          </select>
          <div class="form-alert danger" id="rc-citizenship-warn" style="display:none;">
            ${t("nonUaWarning")}
            <button type="button" class="btn btn-secondary" style="margin-top:8px; padding:4px 8px; font-size:0.8rem;" id="rc-citizenship-learn-more">
              ${t("btnLearnMore")}
            </button>
          </div>
        </div>

        <!-- Q2: Date of Birth -->
        <div class="form-group">
          <label for="rc-dob">${t("formDOB")}</label>
          <input type="date" id="rc-dob" required>
          <div class="form-alert danger" id="rc-age-error" style="display:none;"></div>
        </div>

        <!-- Q3: Election Type -->
        <div class="form-group">
          <label for="rc-election-type">${t("formElectionType")}</label>
          <select id="rc-election-type" required>
            <option value="prez">${t("electionPrez")}</option>
            <option value="parl">${t("electionParl")}</option>
            <option value="local">${t("electionLocal")}</option>
            <option value="ref">${t("electionRef")}</option>
            <option value="unsure">${t("electionUnsure")}</option>
          </select>
          <div class="form-alert warning" id="rc-election-warn" style="display:none;">
            ${state.lang === "uk" ? "Пояснення типів виборів доступно у розділі «Про вибори»." : "Detailed election types described inside 'About Elections'."}
            <button type="button" class="btn btn-secondary" id="rc-election-go-about" style="margin-top:8px; padding:4px 8px; font-size:0.8rem;">
              ${t("cardAboutTitle")}
            </button>
          </div>
        </div>

        <!-- Q4: Voting Address Autocomplete -->
        <div class="form-group">
          <label for="rc-address">${t("formVotingAddress")}</label>
          <div class="autocomplete-box" style="position: relative;">
            <input type="text" id="rc-address" placeholder="${state.lang === 'uk' ? 'Почніть вводити: область, місто...' : 'Start typing: region, city...'}" required autocomplete="off">
            <i class="fa-solid fa-spinner fa-spin" id="rc-address-spinner" style="display:none; position:absolute; right:10px; top:12px; color:var(--primary);"></i>
            <ul class="autocomplete-results" id="rc-autocomplete-list" style="display:none;"></ul>
          </div>
          <div class="form-alert danger" id="rc-address-error" style="display:none;">
            ${t("addressNotFoundError")}
          </div>
        </div>

        <!-- Q5: Change of Residence -->
        <div class="form-group">
          <label>${t("formChangedResidence")}</label>
          <div class="radio-group">
            <label class="radio-label">
              <input type="radio" name="rc-residence" value="yes" required> ${t("yes")}
            </label>
            <label class="radio-label">
              <input type="radio" name="rc-residence" value="no" checked> ${t("no")}
            </label>
            <label class="radio-label">
              <input type="radio" name="rc-residence" value="unsure"> ${t("unsure")}
            </label>
          </div>
          <div class="form-alert warning" id="rc-residence-warn" style="display:none;">
            ${t("residenceWarning")}
          </div>
        </div>

        <!-- Q6: Accessibility assistance -->
        <div class="form-group">
          <label class="radio-label">
            <input type="checkbox" id="rc-accessibility"> ${t("formAccessibilityRequired")}
          </label>
          <div id="rc-accessibility-options" style="display:none; margin-top: 10px; padding-left: 24px;">
            <label style="font-size:0.85rem; margin-bottom:5px; display:block; color:var(--text);">${t("formAccessOptions")}</label>
            <select id="rc-access-type" style="width:100%; padding:8px; border-radius:var(--radius-sm); border:1px solid var(--border); font-family:inherit;">
              <option value="ramp">${t("accessRamp")}</option>
              <option value="braille">${t("accessBraille")}</option>
              <option value="signLang">${t("accessSignLang")}</option>
              <option value="other">${t("accessOther")}</option>
            </select>
          </div>
        </div>

        <p style="font-size:0.78rem; color:var(--text-muted); margin-bottom: 20px;">
          <i class="fa-solid fa-user-shield"></i> ${t("privacyDisclaimer")}
        </p>

        <button type="submit" class="btn btn-primary" style="width:100%;">
          ${t("btnVerify")} <i class="fa-solid fa-circle-check"></i>
        </button>
      </form>

      <!-- Dynamic Result Pane -->
      <div class="result-pane" id="rc-result-pane" style="display:none;"></div>
    </div>
  `;

  const form = container.querySelector("#right-check-form");
  const citizenshipSelect = container.querySelector("#rc-citizenship");
  const citizenshipWarn = container.querySelector("#rc-citizenship-warn");
  const ageInput = container.querySelector("#rc-dob");
  const ageError = container.querySelector("#rc-age-error");
  const electionSelect = container.querySelector("#rc-election-type");
  const electionWarn = container.querySelector("#rc-election-warn");
  const addressInput = container.querySelector("#rc-address");
  const addressError = container.querySelector("#rc-address-error");
  const autocompleteList = container.querySelector("#rc-autocomplete-list");
  const residenceRadios = container.querySelectorAll("[name='rc-residence']");
  const resultPane = container.querySelector("#rc-result-pane");

  // Conditional Citizenship Trigger
  citizenshipSelect.addEventListener("change", () => {
    if (citizenshipSelect.value === "non-ua") {
      citizenshipWarn.style.display = "block";
    } else {
      citizenshipWarn.style.display = "none";
    }
  });

  container.querySelector("#rc-citizenship-learn-more").addEventListener("click", () => {
    window.location.hash = "#/about-elections";
  });

  // Age input validator (on keyup/change)
  const validateAge = () => {
    const dobValue = ageInput.value;
    if (!dobValue) {
      ageError.textContent = t("ageLettersError");
      ageError.style.display = "block";
      return false;
    }
    
    const dob = new Date(dobValue);
    const electionDate = new Date('2026-10-25'); // Target mock election date
    
    if (isNaN(dob.getTime()) || dob > new Date() || dob.getFullYear() < 1900) {
      ageError.textContent = t("ageLimitError");
      ageError.style.display = "block";
      return false;
    }

    let age = electionDate.getFullYear() - dob.getFullYear();
    const m = electionDate.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && electionDate.getDate() < dob.getDate())) {
      age--;
    }

    if (age < 18) {
      ageError.className = "form-alert danger";
      ageError.textContent = t("under18Warning");
      ageError.style.display = "block";
      return false;
    } else {
      ageError.className = "form-alert success";
      ageError.textContent = t("over18Success");
      ageError.style.display = "block";
    }
    return true;
  };

  ageInput.addEventListener("input", validateAge);

  // Election unsure warning
  electionSelect.addEventListener("change", () => {
    if (electionSelect.value === "unsure") {
      electionWarn.style.display = "block";
    } else {
      electionWarn.style.display = "none";
    }
  });
  
  container.querySelector("#rc-election-go-about").addEventListener("click", () => {
    window.location.hash = "#/about-elections";
  });

  // Address Autocompletion (Mocking an API call)
  let addressTimeout;
  const addressSpinner = container.querySelector("#rc-address-spinner");
  addressInput.addEventListener("input", () => {
    clearTimeout(addressTimeout);
    const val = addressInput.value.toLowerCase().trim();
    autocompleteList.innerHTML = "";
    addressError.style.display = "none";
    autocompleteList.style.display = "none";

    if (val.length < 3) {
      addressSpinner.style.display = "none";
      return;
    }

    addressSpinner.style.display = "inline-block";
    
    // Simulate API delay
    addressTimeout = setTimeout(() => {
      addressSpinner.style.display = "none";
      const matches = cvkDatabase.addresses.filter(addr => addr.toLowerCase().includes(val));
      
      if (matches.length > 0) {
        matches.forEach(m => {
          const li = document.createElement("li");
          li.textContent = m;
          li.addEventListener("click", () => {
            addressInput.value = m;
            autocompleteList.style.display = "none";
          });
          autocompleteList.appendChild(li);
        });
        autocompleteList.style.display = "block";
      } else {
        addressError.style.display = "block";
      }
    }, 400); // 400ms delay to simulate network request
  });
  
  // Accessibility Toggle Logic
  const accCheckbox = container.querySelector("#rc-accessibility");
  const accOptions = container.querySelector("#rc-accessibility-options");
  accCheckbox.addEventListener("change", (e) => {
    accOptions.style.display = e.target.checked ? "block" : "none";
  });

  // Residence Radio Trigger
  form.addEventListener("change", (e) => {
    if (e.target.name === "rc-residence") {
      const residenceWarn = container.querySelector("#rc-residence-warn");
      if (e.target.value === "yes") {
        residenceWarn.style.display = "block";
      } else {
        residenceWarn.style.display = "none";
      }
    }
  });

  // Submit Handler
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateAge()) return;

    const citizenship = citizenshipSelect.value;
    const addressMatched = cvkDatabase.addresses.includes(addressInput.value);
    const changedResidence = form.querySelector("input[name='rc-residence']:checked").value;
    
    let resultType = "positive"; // positive, review, negative
    let text = t("checkResultPositive");

    if (citizenship === "non-ua") {
      resultType = "negative";
      text = t("checkResultNegative");
    } else if (citizenship === "unsure" || changedResidence === "yes" || !addressMatched) {
      resultType = "review";
      text = t("checkResultReview");
    }

    // Advance first step in Voter Route
    if (resultType === "positive") {
      state.voterRoute.step1 = "completed";
      localStorage.setItem("cvk_voter_route", JSON.stringify(state.voterRoute));
    }

    // Render results
    resultPane.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
        <span class="badge ${resultType === 'positive' ? 'badge-success' : resultType === 'review' ? 'badge-warning' : 'badge-danger'}" style="font-size:0.9rem;">
          ${resultType === 'positive' ? t("yes") : resultType === 'review' ? t("unsure") : t("no")}
        </span>
        <h3>${state.lang === "uk" ? "Попередній висновок" : "Preliminary Conclusion"}</h3>
      </div>
      <p style="color:var(--text); font-weight:500;">${text}</p>
      
      <div class="result-buttons">
        ${resultType === 'positive' ? `
          <a href="https://www.drv.gov.ua" target="_blank" class="btn btn-accent">${t("btnGoToRegistry")} <i class="fa-solid fa-square-arrow-up-right"></i></a>
          <a href="#/polling-station" class="btn btn-primary">${t("btnFindStation")}</a>
          <button class="btn btn-secondary" id="rc-add-checklist-btn"><i class="fa-solid fa-list-check"></i> ${t("btnAddToChecklist")}</button>
        ` : resultType === 'review' ? `
          <a href="https://www.drv.gov.ua" target="_blank" class="btn btn-accent">${t("btnFindRegistryOrgan")} <i class="fa-solid fa-map-location-dot"></i></a>
          <button class="btn btn-primary" id="rc-ask-ai-btn"><i class="fa-solid fa-robot"></i> ${t("btnAskAi")}</button>
          <button class="btn btn-secondary" id="rc-save-instruction-btn"><i class="fa-solid fa-save"></i> ${t("btnSaveInstruction")}</button>
        ` : `
          <a href="#/about-elections" class="btn btn-secondary">${t("btnLearnMore")}</a>
          <button class="btn btn-primary" id="rc-ask-ai-btn"><i class="fa-solid fa-robot"></i> ${t("btnAskAi")}</button>
          <button class="btn btn-accent" id="rc-retry-election-btn">${t("btnCheckOtherElection")}</button>
        `}
      </div>
    `;
    
    resultPane.style.display = "block";
    smoothScrollTo(resultPane, 120);

    // Action clicks inside results
    const addChecklistBtn = resultPane.querySelector("#rc-add-checklist-btn");
    if (addChecklistBtn) {
      addChecklistBtn.addEventListener("click", () => {
        addChecklistItemDirect(
          "Перевірити виборчий статус у Державному реєстрі",
          "Verify voting status on the State Voter Register"
        );
        addChecklistBtn.textContent = state.lang === "uk" ? "Додано!" : "Added!";
        addChecklistBtn.disabled = true;
      });
    }

    const askAiBtn = resultPane.querySelector("#rc-ask-ai-btn");
    if (askAiBtn) {
      askAiBtn.addEventListener("click", () => {
        toggleChatbot(true);
        triggerChatbotQuery(state.lang === "uk" ? "Як перевірити себе у списку виборців?" : "How to check my registration in the voter list?");
      });
    }

    const saveInstBtn = resultPane.querySelector("#rc-save-instruction-btn");
    if (saveInstBtn) {
      saveInstBtn.addEventListener("click", () => {
        saveInstBtn.textContent = state.lang === "uk" ? "Збережено!" : "Saved!";
        saveInstBtn.disabled = true;
      });
    }

    const retryBtn = resultPane.querySelector("#rc-retry-election-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        form.reset();
        resultPane.style.display = "none";
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });
}

// C. POLLING STATION LOCATOR WITH DYNAMIC INTERACTIVE MAP
function renderPollingStation(container) {
  let selectedStationId = null;
  let userLocation = null; // Stores { lat, lng } once retrieved via GPS
  let activeRouteMode = "driving"; // "driving" or "walking"
  let currentRouteStation = null;
  let currentUserCoords = null; // Stores { lat, lng } of current route start

  // Precise Haversine formula to compute distance in km
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  container.innerHTML = `
    <style>
      #map-leaflet-container {
        flex: 1;
        min-height: 420px;
        width: 100%;
        position: relative;
        z-index: 1;
        background: #f1f5f9;
      }
      .custom-leaflet-pin, .custom-leaflet-user-pin {
        background: transparent !important;
        border: none !important;
      }
      @keyframes pinPulse {
        0% { transform: scale(0.6); opacity: 1; }
        100% { transform: scale(1.8); opacity: 0; }
      }
      .map-pin-pulse {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 36px;
        height: 36px;
        border: 3px solid var(--accent);
        border-radius: 50%;
        animation: pinPulse 2s infinite ease-out;
        pointer-events: none;
      }
      .user-pin-pulse {
        position: absolute;
        width: 36px;
        height: 36px;
        border: 3px solid #3b82f6;
        border-radius: 50%;
        animation: pinPulse 2s infinite ease-out;
        pointer-events: none;
      }
      /* Modern styling for Leaflet popups to blend with the premium CEC theme */
      .leaflet-popup-content-wrapper {
        background: var(--bg-white) !important;
        color: var(--text) !important;
        border: 1px solid var(--border) !important;
        border-radius: var(--radius-md) !important;
        box-shadow: var(--shadow-hover) !important;
        padding: 4px !important;
      }
      .leaflet-popup-tip {
        background: var(--bg-white) !important;
        border: 1px solid var(--border) !important;
      }
      .leaflet-popup-content {
        margin: 8px 12px !important;
        font-family: 'Outfit', 'Inter', sans-serif !important;
      }
      .leaflet-popup-close-button {
        color: var(--text-muted) !important;
        font-size: 16px !important;
      }
      .route-mode-btn.active {
        background-color: var(--primary) !important;
        color: #fff !important;
        border-color: var(--primary) !important;
        box-shadow: 0 4px 8px rgba(30, 58, 138, 0.15) !important;
      }
      .route-mode-btn:hover:not(.active) {
        background-color: var(--primary-bg) !important;
        color: var(--primary) !important;
        border-color: var(--border) !important;
      }
    </style>

    <h2><i class="fa-solid fa-map-location-dot" style="color:var(--accent);"></i> ${t("cardStationTitle")}</h2>
    <p style="margin-bottom:32px;">${t("stationSearchSubtitle")}</p>

    <div class="station-grid">
      <!-- Search Form -->
      <div class="form-card" style="margin:0; width:100%; max-width:100%;">
        <form id="station-locator-form">
          <div class="form-group">
            <label for="st-oblast">${t("lblOblast")}</label>
            <select id="st-oblast" required>
              <option value="Київська">Київська область / Kyiv Oblast</option>
              <option value="Вінницька">Вінницька область / Vinnytsia Oblast</option>
              <option value="Волинська">Волинська область / Volyn Oblast</option>
              <option value="Дніпропетровська">Дніпропетровська область / Dnipropetrovsk Oblast</option>
              <option value="Донецька">Донецька область / Donetsk Oblast</option>
              <option value="Житомирська">Житомирська область / Zhytomyr Oblast</option>
              <option value="Закарпатська">Закарпатська область / Zakarpattia Oblast</option>
              <option value="Запорізька">Запорізька область / Zaporizhzhia Oblast</option>
              <option value="Івано-Франківська">Івано-Франківська область / Ivano-Frankivsk Oblast</option>
              <option value="Кіровоградська">Кіровоградська область / Kirovohrad Oblast</option>
              <option value="Луганська">Луганська область / Luhansk Oblast</option>
              <option value="Львівська">Львівська область / Lviv Oblast</option>
              <option value="Миколаївська">Миколаївська область / Mykolaiv Oblast</option>
              <option value="Одеська">Одеська область / Odesa Oblast</option>
              <option value="Полтавська">Полтавська область / Poltava Oblast</option>
              <option value="Рівненська">Рівненська область / Rivne Oblast</option>
              <option value="Сумська">Сумська область / Sumy Oblast</option>
              <option value="Тернопільська">Тернопільська область / Ternopil Oblast</option>
              <option value="Харківська">Харківська область / Kharkiv Oblast</option>
              <option value="Херсонська">Херсонська область / Kherson Oblast</option>
              <option value="Хмельницька">Хмельницька область / Khmelnytskyi Oblast</option>
              <option value="Черкаська">Черкаська область / Cherkasy Oblast</option>
              <option value="Чернівецька">Чернівецька область / Chernivtsi Oblast</option>
              <option value="Чернігівська">Чернігівська область / Chernihiv Oblast</option>
              <option value="АР Крим">Автономна Республіка Крим / ARC Crimea</option>
              <option value="м. Київ">м. Київ / Kyiv City</option>
              <option value="м. Севастополь">м. Севастополь / Sevastopol City</option>
            </select>
          </div>
          <div class="form-group">
            <label for="st-settlement">${t("lblSettlement")}</label>
            <input type="text" id="st-settlement" placeholder="м. Київ" required>
          </div>
          <div class="form-group">
            <label for="st-street">${t("lblStreet")}</label>
            <input type="text" id="st-street" placeholder="вул. Прикладна" required>
          </div>
          <div class="form-group">
            <label for="st-building">${t("lblBuilding")}</label>
            <input type="text" id="st-building" placeholder="10" required>
          </div>

          <div style="display:flex; gap:12px; margin-top:24px; flex-wrap:wrap;">
            <button type="submit" class="btn btn-primary" style="flex:1;">
              ${t("btnFindStationSubmit")} <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <button type="button" class="btn btn-secondary" id="st-use-location-btn">
              <i class="fa-solid fa-location-crosshairs"></i> ${t("btnUseLocation")}
            </button>
          </div>
          <div class="form-alert danger" id="st-location-error" style="display:none; margin-top:16px;">
            ${t("locationDenied")}
          </div>
        </form>
      </div>

      <!-- Real Map Leaflet Container -->
      <div class="map-pane">
        <!-- Floating Header Controls -->
        <div style="background:var(--primary); color:#fff; padding:12px 16px; font-weight:700; display:flex; justify-content:space-between; align-items:center;">
          <span><i class="fa-regular fa-map"></i> ${t("btnShowMap")}</span>
          <span class="badge badge-warning" style="background:var(--accent); color:hsl(220, 95%, 15%); font-weight:700;">
            ${state.lang === 'uk' ? 'Інтерактивна мапа' : 'Interactive Map'}
          </span>
        </div>

        <div id="map-leaflet-container"></div>

        <!-- Floating Route Mode Selector (Google Maps style) -->
        <div id="map-route-selector" style="position: absolute; top: 60px; right: 12px; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(8px); padding: 6px; border-radius: var(--radius-sm); border: 1px solid var(--border); box-shadow: var(--shadow-hover); display: none; z-index: 1000; gap: 6px; align-items: center; transition: var(--transition);">
          <button class="btn btn-secondary route-mode-btn active" data-mode="driving" style="padding: 6px 12px; font-size: 0.78rem; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px; margin: 0; border: 1px solid transparent; font-weight: 700;">
            <i class="fa-solid fa-car"></i> <span>${state.lang === 'uk' ? 'На авто' : 'By Car'}</span>
          </button>
          <button class="btn btn-secondary route-mode-btn" data-mode="walking" style="padding: 6px 12px; font-size: 0.78rem; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px; margin: 0; border: 1px solid transparent; font-weight: 700;">
            <i class="fa-solid fa-person-walking"></i> <span>${state.lang === 'uk' ? 'Пішки' : 'Walking'}</span>
          </button>
          <div id="map-route-info" style="font-size: 0.75rem; font-weight: 700; color: var(--primary); padding-left: 6px; border-left: 1px solid var(--border); margin-left: 4px; display: flex; flex-direction: column; gap: 2px;"></div>
        </div>

        <!-- Exploration Mode Hint Overlay -->
        <div style="position: absolute; bottom: 12px; left: 12px; background: rgba(15, 23, 42, 0.7); color: #fff; padding: 6px 12px; border-radius: 99px; font-size: 0.75rem; font-weight: 600; pointer-events: none; z-index: 10;">
          <i class="fa-solid fa-circle-info"></i> ${state.lang === 'uk' ? 'Перетягуйте карту та клікайте на маркери!' : 'Drag the map and click on markers!'}
        </div>
      </div>
    </div>

    <!-- Results Card -->
    <div id="station-result-container" style="display:none;"></div>
  `;

  const form = container.querySelector("#station-locator-form");
  const useLocationBtn = container.querySelector("#st-use-location-btn");
  const locationError = container.querySelector("#st-location-error");
  const resultDiv = container.querySelector("#station-result-container");

  const routeSelector = container.querySelector("#map-route-selector");
  const routeModeButtons = container.querySelectorAll(".route-mode-btn");

  routeModeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      routeModeButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeRouteMode = btn.dataset.mode;
      if (currentRouteStation && currentUserCoords) {
        simulateUserRoute(currentRouteStation, currentUserCoords.lat, currentUserCoords.lng);
      }
    });
  });

  // Initializing Leaflet map instance
  let map;
  let markers = {};
  let userMarker = null;
  let routeLine = null;

  try {
    // Kyiv Central Coordinates: [50.4501, 30.5234], Zoom Level 6 covers all of Ukraine
    map = L.map(container.querySelector("#map-leaflet-container")).setView([48.3794, 31.1656], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
  } catch (err) {
    console.error("Failed to initialize Leaflet Map:", err);
  }

  // Oblast regional center coordinates dictionary
  const oblastCoords = {
    "Київська": [50.4501, 30.5234],
    "Вінницька": [49.2331, 28.4682],
    "Волинська": [50.7472, 25.3254],
    "Дніпропетровська": [48.4647, 35.0462],
    "Донецька": [48.0159, 37.8028],
    "Житомирська": [50.2547, 28.6587],
    "Закарпатська": [48.6208, 22.2879],
    "Запорізька": [47.8388, 35.1396],
    "Івано-Франківська": [48.9215, 24.7097],
    "Кіровоградська": [48.5079, 32.2623],
    "Луганська": [48.5740, 39.3078],
    "Львівська": [49.8397, 24.0297],
    "Миколаївська": [46.9750, 31.9946],
    "Одеська": [46.4825, 30.7326],
    "Полтавська": [49.5883, 34.5514],
    "Рівненська": [50.6199, 26.2516],
    "Сумська": [50.9077, 34.7981],
    "Тернопільська": [49.5535, 25.5948],
    "Харківська": [49.9935, 36.2304],
    "Херсонська": [46.6354, 32.6169],
    "Хмельницька": [49.4230, 26.9871],
    "Черкаська": [49.4444, 32.0598],
    "Чернівецька": [48.2921, 25.9358],
    "Чернігівська": [51.4982, 31.2893],
    "АР Крим": [44.9521, 34.1024],
    "м. Київ": [50.4501, 30.5234],
    "м. Севастополь": [44.6166, 33.5254]
  };

  const oblastSelect = form.querySelector("#st-oblast");
  if (oblastSelect) {
    oblastSelect.addEventListener("change", () => {
      const selectedOblast = oblastSelect.value;
      const coords = oblastCoords[selectedOblast];
      if (coords && map) {
        // Fly smoothly to the regional capital city at zoom level 11
        map.flyTo(coords, 11, {
          animate: true,
          duration: 1.2
        });

        // Automatically prefill the corresponding capital city name for a premium, fast workflow
        const station = cvkDatabase.pollingStations.find(s => s.oblast === selectedOblast);
        if (station) {
          form.querySelector("#st-settlement").value = station.city;
          form.querySelector("#st-street").value = "";
          form.querySelector("#st-building").value = "";
        }
      }
    });
  }



  // Pre-load all Polling Stations on the map immediately
  const populateMapPins = () => {
    // Clear existing station markers from map
    Object.keys(markers).forEach(id => {
      map.removeLayer(markers[id]);
    });
    markers = {};

    cvkDatabase.pollingStations.forEach(s => {
      const active = s.id === selectedStationId;
      const pulseHtml = active ? `<div class="map-pin-pulse"></div>` : '';
      const pinColor = active ? 'var(--accent)' : 'var(--danger)';
      const pinClass = active ? 'leaflet-pin-active' : 'leaflet-pin-inactive';
      
      const pinIcon = L.divIcon({
        className: 'custom-leaflet-pin',
        html: `
          <div class="pin-wrapper ${pinClass}" style="position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; width: 40px; height: 40px;">
            ${pulseHtml}
            <i class="fa-solid fa-location-dot" style="font-size: 28px; color: ${pinColor}; -webkit-text-stroke: 1px #fff; filter: drop-shadow(0 3px 5px rgba(0,0,0,0.3));"></i>
            <span style="position: absolute; top: 4px; font-size: 7.5px; font-weight: 800; color: #fff;">№${s.number.toString().slice(-3)}</span>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 36],
        popupAnchor: [0, -36]
      });

      const marker = L.marker([s.lat, s.lng], { icon: pinIcon }).addTo(map);

      // Create popup content
      const popupContent = `
        <div style="font-family: inherit; font-size: 0.85rem; line-height: 1.4; padding: 4px;">
          <h4 style="margin: 0 0 6px 0; color: var(--primary); font-weight: 700; font-size: 0.95rem;">
            ${state.lang === 'uk' ? 'Виборча дільниця' : 'Polling Station'} №${s.number}
          </h4>
          <p style="margin: 0 0 8px 0; color: var(--text-muted); font-size: 0.8rem;">
            <i class="fa-solid fa-map-marker-alt"></i> ${s.address}
          </p>
          <button class="btn btn-primary" style="padding: 4px 8px; font-size: 0.75rem; width: 100%;" onclick="window.cvkTriggerStationSelect('${s.id}')">
            ${state.lang === 'uk' ? 'Вибрати дільницю' : 'Select Station'}
          </button>
        </div>
      `;
      marker.bindPopup(popupContent);

      markers[s.id] = marker;
    });
  };

  // Expose station select to window for popup clicks
  window.cvkTriggerStationSelect = (stationId) => {
    const station = cvkDatabase.pollingStations.find(s => s.id === stationId);
    if (station) {
      showStationDetail(station);
      // Close popup after selecting
      if (markers[stationId]) {
        markers[stationId].closePopup();
      }
    }
  };

  // Draw simulated or real route on map
  const simulateUserRoute = (station, customLat = null, customLng = null) => {
    currentRouteStation = station;

    if (userMarker) {
      map.removeLayer(userMarker);
    }
    if (routeLine) {
      map.removeLayer(routeLine);
    }

    // Fallback to simulated offset if coordinates are not provided
    const userLat = customLat !== null ? customLat : station.lat - 0.003;
    const userLng = customLng !== null ? customLng : station.lng + 0.004;
    currentUserCoords = { lat: userLat, lng: userLng };

    // Show floating route mode selector
    if (routeSelector) {
      routeSelector.style.display = "flex";
    }

    const userIcon = L.divIcon({
      className: 'custom-leaflet-user-pin',
      html: `
        <div class="user-pin-wrapper" style="position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; width: 40px; height: 40px;">
          <div class="user-pin-pulse" style="position: absolute; width: 24px; height: 24px; border: 3px solid #3b82f6; border-radius: 50%; animation: pinPulse 2s infinite ease-out;"></div>
          <i class="fa-solid fa-location-crosshairs" style="font-size: 24px; color: #3b82f6; -webkit-text-stroke: 1px #fff; filter: drop-shadow(0 3px 5px rgba(0,0,0,0.3));"></i>
          <span style="background: var(--primary); color: #fff; padding: 2px 6px; border-radius: 4px; font-size: 8px; font-weight: 700; position: absolute; top: -14px; white-space: nowrap; box-shadow: var(--shadow);">
            ${state.lang === 'uk' ? 'Ви тут' : 'You are here'}
          </span>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });

    userMarker = L.marker([userLat, userLng], { icon: userIcon }).addTo(map);

    // Profile mapping: OSRM uses "driving" and "foot" profiles
    const profile = activeRouteMode === "walking" ? "foot" : "driving";
    const osrmUrl = `https://router.project-osrm.org/route/v1/${profile}/${userLng},${userLat};${station.lng},${station.lat}?geometries=geojson`;

    // Visual loading state inside floating tooltip
    const infoDiv = container.querySelector("#map-route-info");
    if (infoDiv) {
      infoDiv.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;
    }

    const drawFallbackRoute = (distance) => {
      // Create L-shaped / Manhattan-like grid path to simulate streets
      const midLat = userLat;
      const midLng = station.lng;

      const fallbackPoints = [
        [userLat, userLng],
        [midLat, midLng],
        [station.lat, station.lng]
      ];

      routeLine = L.polyline(fallbackPoints, {
        color: activeRouteMode === "walking" ? "var(--success)" : "var(--accent)",
        weight: 5,
        opacity: 0.85,
        dashArray: activeRouteMode === "walking" ? "5, 8" : "8, 8",
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map);

      // Estimate duration based on grid routing factor
      const routingFactor = 1.35;
      const routeDist = distance * routingFactor;
      let durationMins = 0;
      if (activeRouteMode === "walking") {
        durationMins = Math.round(routeDist / 5 * 60) + 1; // 5 km/h walking speed
      } else {
        durationMins = Math.round(routeDist / 35 * 60) + 1; // 35 km/h driving speed
      }

      if (infoDiv) {
        infoDiv.innerHTML = `
          <div style="font-size:0.8rem; font-weight:700;">${routeDist.toFixed(1)} ${state.lang === 'uk' ? 'км' : 'km'}</div>
          <div style="color: var(--success); font-size: 0.72rem; font-weight: 800;"><i class="fa-regular fa-clock"></i> ${durationMins} ${state.lang === 'uk' ? 'хв' : 'min'}</div>
        `;
      }
    };

    fetch(osrmUrl)
      .then(response => response.json())
      .then(data => {
        if (data.code === "Ok" && data.routes && data.routes[0]) {
          const route = data.routes[0];
          const coordinates = route.geometry.coordinates.map(c => [c[1], c[0]]); // Swap back to [lat, lng] for Leaflet
          
          routeLine = L.polyline(coordinates, {
            color: activeRouteMode === "walking" ? "var(--success)" : "var(--accent)",
            weight: 5,
            opacity: 0.85,
            dashArray: activeRouteMode === "walking" ? "5, 8" : "8, 8",
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(map);

          const distanceKm = route.distance / 1000;
          const durationMins = activeRouteMode === "walking" 
            ? Math.round(distanceKm * 12) || 1
            : Math.round(route.duration / 60) || 1;

          if (infoDiv) {
            infoDiv.innerHTML = `
              <div style="font-size:0.8rem; font-weight:700;">${distanceKm.toFixed(1)} ${state.lang === 'uk' ? 'км' : 'km'}</div>
              <div style="color: var(--success); font-size: 0.72rem; font-weight: 800;"><i class="fa-regular fa-clock"></i> ${durationMins} ${state.lang === 'uk' ? 'хв' : 'min'}</div>
            `;
          }
        } else {
          console.warn("OSRM returned non-OK code, drawing grid fallback route");
          const dist = calculateDistance(userLat, userLng, station.lat, station.lng);
          drawFallbackRoute(dist);
        }
      })
      .catch(err => {
        console.warn("Failed to reach OSRM routing API, drawing grid fallback:", err);
        const dist = calculateDistance(userLat, userLng, station.lat, station.lng);
        drawFallbackRoute(dist);
      });

    // Auto fit bounds to capture user marker and station marker
    const bounds = L.latLngBounds([
      [userLat, userLng],
      [station.lat, station.lng]
    ]);
    map.fitBounds(bounds, { padding: [50, 50] });
  };

  // 4. Highlight and display Station Details Card
  const showStationDetail = (station) => {
    selectedStationId = station.id;
    populateMapPins();

    // Fill search inputs to match clicked station details
    form.querySelector("#st-oblast").value = station.oblast;
    form.querySelector("#st-settlement").value = station.city;
    form.querySelector("#st-street").value = station.street;
    form.querySelector("#st-building").value = station.building;

    // Calculate actual distance if user coordinates are known
    let distanceValue = `~ 1.1 ${state.lang === 'uk' ? 'км' : 'km'}`;
    if (userLocation) {
      const dist = calculateDistance(userLocation.lat, userLocation.lng, station.lat, station.lng);
      distanceValue = dist < 1 
        ? `~ ${Math.round(dist * 1000)} ${state.lang === 'uk' ? 'метрів' : 'meters'}`
        : `~ ${dist.toFixed(1)} ${state.lang === 'uk' ? 'км' : 'km'}`;
    }

    // Build detail card template
    resultDiv.innerHTML = `
      <div class="station-card">
        <h3>
          <span><i class="fa-solid fa-square-poll-horizontal"></i> ${t("stationCardTitle")} №${station.number}</span>
          <span style="font-size:0.8rem;" class="badge badge-success">${station.hours}</span>
        </h3>
        
        <div class="station-grid" style="grid-template-columns: 2fr 1fr; gap: 24px; margin:0;">
          <div class="station-details">
            <div class="detail-item">
              <span class="detail-label">${state.lang === 'uk' ? 'Адреса дільниці' : 'Station Address'}</span>
              <span class="detail-value">${station.address}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">${state.lang === 'uk' ? 'Приміщення для голосування' : 'Room Description'}</span>
              <span class="detail-value">${station.room}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">${t("stationAccessibility")}</span>
              <span class="detail-value" style="color:var(--success);">
                <i class="fa-solid fa-wheelchair"></i> ${station.ramp ? t("stationRamp") : t("stationNoData")}
                ${station.elevator ? `, <i class="fa-solid fa-elevator"></i> ` + t("stationElevator") : ""}
              </span>
            </div>
            <div class="detail-item">
              <span class="detail-label">${t("stationDistance")}</span>
              <span class="detail-value">${distanceValue}</span>
            </div>
          </div>

          <!-- Print / Action Panel -->
          <div style="display:flex; flex-direction:column; gap:12px; justify-content:center;">
            <button class="btn btn-primary" id="st-btn-route"><i class="fa-solid fa-directions"></i> ${t("btnBuildRoute")}</button>
            <button class="btn btn-accent" id="st-btn-save-route"><i class="fa-solid fa-bookmark"></i> ${t("btnSaveToRoute")}</button>
            <button class="btn btn-secondary" id="st-btn-print"><i class="fa-solid fa-print"></i> ${t("btnPrint")}</button>
          </div>
        </div>
      </div>
    `;

    resultDiv.style.display = "block";
    smoothScrollTo(resultDiv, 220);

    // Focus map and open marker popup
    if (map) {
      map.setView([station.lat, station.lng], 16);
      if (markers[station.id]) {
        markers[station.id].openPopup();
      }
    }

    // Event actions within details card
    resultDiv.querySelector("#st-btn-print").addEventListener("click", () => {
      window.print();
    });

    resultDiv.querySelector("#st-btn-save-route").addEventListener("click", (e) => {
      state.voterRoute.step6 = "completed";
      localStorage.setItem("cvk_voter_route", JSON.stringify(state.voterRoute));
      e.target.innerHTML = `<i class="fa-solid fa-bookmark-slash"></i> ${state.lang === 'uk' ? 'Збережено!' : 'Saved!'}`;
      e.target.disabled = true;
    });

    resultDiv.querySelector("#st-btn-route").addEventListener("click", () => {
      const btn = resultDiv.querySelector("#st-btn-route");
      const originalHtml = btn.innerHTML;
      
      // If userLocation is already retrieved, immediately calculate route
      if (userLocation) {
        simulateUserRoute(station, userLocation.lat, userLocation.lng);
        return;
      }

      btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${state.lang === 'uk' ? 'Отримуємо геопозицію...' : 'Locating...'}`;
      btn.disabled = true;

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            userLocation = { lat, lng };
            btn.innerHTML = originalHtml;
            btn.disabled = false;
            simulateUserRoute(station, lat, lng);
          },
          (error) => {
            console.warn("Geolocation prompt failed or denied, using simulated start point:", error);
            btn.innerHTML = originalHtml;
            btn.disabled = false;
            
            // Inform user with a gentle notice that we used a fallback simulated start
            window.showToast(state.lang === 'uk' 
              ? "Доступ до геолокації відхилено. Прокладаємо маршрут від умовної точки старту." 
              : "Location access denied. Drawing route from a simulated starting point.", "danger");
              
            simulateUserRoute(station);
          },
          { enableHighAccuracy: true, timeout: 8000 }
        );
      } else {
        btn.innerHTML = originalHtml;
        btn.disabled = false;
        simulateUserRoute(station);
      }
    });
  };

  // Pre-load pins immediately
  populateMapPins();

  // If there's a pending station select from chatbot redirect, trigger it with a small timeout so the map is fully loaded
  if (state.pendingStationSelect) {
    const pendingId = state.pendingStationSelect;
    state.pendingStationSelect = null; // Clear it immediately to prevent loop
    setTimeout(() => {
      const targetStation = cvkDatabase.pollingStations.find(s => s.id === pendingId);
      if (targetStation) {
        showStationDetail(targetStation);
        // Force routing simulation
        if (userLocation) {
          simulateUserRoute(targetStation, userLocation.lat, userLocation.lng);
        } else {
          simulateUserRoute(targetStation);
        }
      }
    }, 600);
  }

  // 5. Geolocation Click with Browser Permission API
  useLocationBtn.addEventListener("click", () => {
    useLocationBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${state.lang === 'uk' ? 'Визначаємо...' : 'Locating...'}`;
    locationError.style.display = "none";
    
    if (!navigator.geolocation) {
      locationError.textContent = state.lang === 'uk' 
        ? "Ваш браузер не підтримує геолокацію." 
        : "Geolocation is not supported by your browser.";
      locationError.style.display = "block";
      useLocationBtn.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> ${t("btnUseLocation")}`;
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        userLocation = { lat, lng };

        // Identify closest station dynamically
        let closestStation = null;
        let minDistance = Infinity;

        cvkDatabase.pollingStations.forEach(st => {
          const dist = calculateDistance(lat, lng, st.lat, st.lng);
          if (dist < minDistance) {
            minDistance = dist;
            closestStation = st;
          }
        });

        if (closestStation) {
          showStationDetail(closestStation);
          simulateUserRoute(closestStation, lat, lng);
        }

        useLocationBtn.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> ${t("btnUseLocation")}`;
      },
      (error) => {
        console.error("GPS retrieval error:", error);
        let errorMsg = state.lang === 'uk'
          ? "Не вдалося отримати місцезнаходження. Перевірте дозволи Chrome."
          : "Failed to retrieve location. Please check Chrome permissions.";
        
        if (error.code === error.PERMISSION_DENIED) {
          errorMsg = state.lang === 'uk'
            ? "Доступ до геолокації відхилено. Будь ласка, дозвольте доступ у спливаючому вікні Chrome."
            : "Geolocation permission denied. Please allow location access in the Chrome popup.";
        }
        
        locationError.textContent = errorMsg;
        locationError.style.display = "block";
        useLocationBtn.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> ${t("btnUseLocation")}`;
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });

  // 6. Submit Address Form
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = form.querySelector("#st-settlement").value.toLowerCase().trim();
    const street = form.querySelector("#st-street").value.toLowerCase().trim();
    const building = form.querySelector("#st-building").value.toLowerCase().trim();

    // Match in database
    const station = cvkDatabase.pollingStations.find(s => {
      return s.city.toLowerCase().includes(city) && 
             s.street.toLowerCase().includes(street) && 
             s.building.toLowerCase().includes(building);
    });

    if (station) {
      state.voterRoute.step3 = "completed";
      localStorage.setItem("cvk_voter_route", JSON.stringify(state.voterRoute));
      
      // Select and show details on map centering
      showStationDetail(station);
    } else {
      // Not found alert
      selectedStationId = null;
      populateMapPins();
      if (userMarker) map.removeLayer(userMarker);
      if (routeLine) map.removeLayer(routeLine);
      
      resultDiv.innerHTML = `
        <div class="form-alert danger" style="margin-top:24px;">
          <h4 style="margin-bottom:8px;"><i class="fa-solid fa-circle-exclamation"></i> ${t("stationNotFound")}</h4>
          <div style="display:flex; gap:12px; margin-top:16px;">
            <button class="btn btn-secondary" id="st-btn-retry" style="padding:6px 12px; font-size:0.8rem;">${t("btnTryAgain")}</button>
            <button class="btn btn-primary" id="st-btn-ask-ai" style="padding:6px 12px; font-size:0.8rem;"><i class="fa-solid fa-robot"></i> ${t("btnAskAi")}</button>
          </div>
        </div>
      `;
      resultDiv.style.display = "block";
      smoothScrollTo(resultDiv, 120);

      resultDiv.querySelector("#st-btn-retry").addEventListener("click", () => {
        form.reset();
        resultDiv.style.display = "none";
        if (map) {
          map.setView([48.3794, 31.1656], 6);
        }
      });

      resultDiv.querySelector("#st-btn-ask-ai").addEventListener("click", () => {
        toggleChatbot(true);
        triggerChatbotQuery(state.lang === 'uk' ? "Де моя виборча дільниця?" : "Where is my polling station?");
      });
    }
  });
}

// D. ABOUT ELECTIONS (Accordion list with TTS triggers)
function renderAboutElections(container) {
  container.innerHTML = `
    <h2><i class="fa-solid fa-book" style="color:var(--primary-light);"></i> ${t("aboutElectionsTitle")}</h2>
    <p>${t("aboutElectionsSubtitle")}</p>

    <div class="accordion-wrapper">
      ${cvkDatabase.faqList.map(faq => `
        <div class="accordion-item" id="acc-item-${faq.id}">
          <button class="accordion-trigger" data-id="${faq.id}">
            ${langVal(faq, "title")}
          </button>
          <div class="accordion-content">
            <p style="color:var(--text); font-size:0.95rem; line-height:1.6;" class="read-aloud-text">${langVal(faq, "content")}</p>
            
            <div class="accordion-actions">
              <button class="btn btn-secondary acc-speak-btn" data-text="${langVal(faq, "content")}" style="padding:6px 12px; font-size:0.8rem;">
                <i class="fa-solid fa-volume-high"></i> ${t("listenText")}
              </button>
              <button class="btn btn-secondary acc-add-checklist" data-title="${langVal(faq, "title")}" style="padding:6px 12px; font-size:0.8rem;">
                <i class="fa-solid fa-plus"></i> ${t("btnAddToChecklist")}
              </button>
              <button class="btn btn-primary acc-ask-ai" style="padding:6px 12px; font-size:0.8rem;">
                <i class="fa-solid fa-robot"></i> ${t("btnAskAi")}
              </button>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
  `;

  // Dynamic Accordion Open Action
  container.querySelectorAll(".accordion-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const item = container.querySelector("#acc-item-" + id);
      
      // Toggle active state
      const isActive = item.classList.contains("active");
      
      // Stop ongoing voice synthesis when toggling sections
      stopSpeaking();

      container.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  // Action listeners inside Accordion content
  container.querySelectorAll(".acc-speak-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const isSpeaking = btn.classList.contains("speaking");
      if (isSpeaking) {
        stopSpeaking();
        btn.classList.remove("speaking");
        btn.innerHTML = `<i class="fa-solid fa-volume-high"></i> ${t("listenText")}`;
      } else {
        // Reset all buttons
        container.querySelectorAll(".acc-speak-btn").forEach(b => {
          b.classList.remove("speaking");
          b.innerHTML = `<i class="fa-solid fa-volume-high"></i> ${t("listenText")}`;
        });
        
        btn.classList.add("speaking");
        btn.innerHTML = `<i class="fa-solid fa-circle-stop"></i> ${t("stopListenText")}`;
        speakText(btn.dataset.text);

        // Reset button on complete
        window.speechSynthesis.getVoices();
        const synth = window.speechSynthesis;
        if (synth && state.currentUtterance) {
          state.currentUtterance.addEventListener("end", () => {
            btn.classList.remove("speaking");
            btn.innerHTML = `<i class="fa-solid fa-volume-high"></i> ${t("listenText")}`;
          });
        }
      }
    });
  });

  container.querySelectorAll(".acc-add-checklist").forEach(btn => {
    btn.addEventListener("click", () => {
      addChecklistItemDirect(btn.dataset.title, btn.dataset.title);
      btn.textContent = state.lang === "uk" ? "Додано!" : "Added!";
      btn.disabled = true;
    });
  });

  container.querySelectorAll(".acc-ask-ai").forEach(btn => {
    btn.addEventListener("click", () => {
      toggleChatbot(true);
    });
  });
}

function renderUnderConstruction(container) {
  container.innerHTML = `
    <div style="text-align:center; padding: 80px 20px;">
      <i class="fa-solid fa-person-digging" style="font-size: 4rem; color: var(--primary); margin-bottom: 20px;"></i>
      <h2>${t("underConstructionTitle")}</h2>
      <p style="max-width: 600px; margin: 10px auto; color: var(--text-muted); font-size: 1.1rem;">${t("underConstructionDesc")}</p>
      <div style="margin-top: 30px;">
        <a href="#/" class="btn btn-primary">${t("menuHome")}</a>
      </div>
    </div>
  `;
}


// ==============================================================
// DYNAMIC SECTIONS (Elections, Normative, Activity)
// ==============================================================

function renderElectionType(container, type) {
  const dataMap = cvkDatabase.timelines || {};
  const timelineData = dataMap[type] || [];
  
  // Mapping titles
  const titles = {
    president: { uk: "Президентські вибори", en: "Presidential Elections" },
    parliament: { uk: "Парламентські вибори", en: "Parliamentary Elections" },
    local: { uk: "Місцеві вибори", en: "Local Elections" },
    referendum: { uk: "Референдуми", en: "Referendums" }
  };
  
  const title = titles[type] ? titles[type][state.lang] : type;
  
  let html = `
    <div style="max-width: 800px; margin: 0 auto; padding: 20px;">
      <h2 style="color: var(--primary); margin-bottom: 30px;"><i class="fa-solid fa-check-to-slot"></i> ${title}</h2>
      <div class="timeline-container" style="border-left: 3px solid var(--primary-light); padding-left: 20px; position: relative;">
  `;
  
  if (timelineData.length === 0) {
    html += `<p>${t("underConstructionDesc")}</p>`;
  } else {
    timelineData.forEach((item, idx) => {
      html += `
        <div class="timeline-item" style="margin-bottom: 25px; position: relative;">
          <div style="position: absolute; left: -29px; top: 0; width: 15px; height: 15px; border-radius: 50%; background: var(--primary); border: 3px solid white;"></div>
          <div style="color: var(--primary); font-weight: bold; margin-bottom: 5px;">${item.date}</div>
          <div style="background: var(--bg-white); padding: 15px; border-radius: var(--radius-md); box-shadow: var(--shadow); border: 1px solid var(--border);">
            <h4 style="margin: 0 0 10px 0; color: var(--text-dark);">${item.title[state.lang]}</h4>
            <p style="margin: 0; color: var(--text); font-size: 0.95rem;">${item.desc[state.lang]}</p>
          </div>
        </div>
      `;
    });
  }
  
  html += `</div></div>`;
  container.innerHTML = html;
}


// --- Modal Logic ---
window.openGlobalModal = function(title, bodyHtml) {
  const overlay = document.getElementById('cvk-global-modal');
  const titleEl = document.getElementById('cvk-modal-title');
  const bodyEl = document.getElementById('cvk-modal-body');
  if(overlay && titleEl && bodyEl) {
    titleEl.innerText = title;
    bodyEl.innerHTML = bodyHtml;
    overlay.classList.add('active');
  }
};

window.closeGlobalModal = function() {
  const overlay = document.getElementById('cvk-global-modal');
  if(overlay) overlay.classList.remove('active');
  if(window.currentChart) {
    window.currentChart.destroy();
    window.currentChart = null;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const closeBtn = document.getElementById('cvk-modal-close');
    const overlay = document.getElementById('cvk-global-modal');
    if(closeBtn) closeBtn.addEventListener('click', window.closeGlobalModal);
    if(overlay) {
      overlay.addEventListener('click', (e) => {
        if(e.target === overlay) window.closeGlobalModal();
      });
    }
    const dlBtn = document.getElementById('cvk-modal-download');
    if(dlBtn) {
      dlBtn.addEventListener('click', () => {
        const btnText = document.getElementById('cvk-modal-download-text');
        const orig = btnText.innerText;
        btnText.innerText = state.lang === 'uk' ? 'Завантаження...' : 'Downloading...';
        setTimeout(() => {
          btnText.innerText = orig;
          window.closeGlobalModal();
        }, 1500);
      });
    }
  }, 500);
});

// --- Pagination Helper ---
function renderPagination(totalItems, itemsPerPage, currentPage, containerId, renderCallback) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) return '';
  let html = '<div class="pagination-container">';
  
  html += `<button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}"><i class="fa-solid fa-chevron-left"></i></button>`;
  
  // simple pagination display
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + 4);
  if (end - start < 4) { start = Math.max(1, end - 4); }
  
  for(let i=start; i<=end; i++) {
    html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }
  
  html += `<button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}"><i class="fa-solid fa-chevron-right"></i></button>`;
  html += '</div>';
  
  // We will attach listeners after rendering html
  setTimeout(() => {
    const container = document.getElementById(containerId);
    if(!container) return;
    const btns = container.querySelectorAll('.pagination-btn:not(:disabled)');
    btns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const page = parseInt(e.currentTarget.getAttribute('data-page'));
        renderCallback(page);
        // Scroll to top of list
        const listTop = document.getElementById(containerId).parentElement.offsetTop;
        window.scrollTo({top: listTop - 100, behavior: 'smooth'});
      });
    });
  }, 0);
  
  return html;
}

function renderNormativeBase(container, type) {
  let docs = (cvkDatabase.documents || []).filter(d => type === 'all' || d.type === type);
  
  const titles = {
    constitution: { uk: "Конституція України", en: "Constitution of Ukraine" },
    code: { uk: "Виборчий кодекс", en: "Electoral Code" },
    resolutions: { uk: "Постанови ЦВК", en: "CEC Resolutions" }
  };
  
  const title = titles[type] ? titles[type][state.lang] : (state.lang === 'uk' ? 'Документи' : 'Documents');
  
  // State for this view
  let currentPage = 1;
  const itemsPerPage = 10;
  let searchQuery = "";
  let sortOrder = "newest";
  let yearFilter = "all";
  
  // Extract unique years
  const years = [...new Set(docs.map(d => d.date.split('-')[0]))].sort().reverse();
  
  const renderView = () => {
    // Filter
    let filtered = docs.filter(d => {
      if (type === 'constitution') return true; // Never hide the Constitution document card
      const q = searchQuery.toLowerCase();
      const titleMatch = (d.title[state.lang] || d.title || "").toLowerCase().includes(q);
      const tagMatch = d.tags && (d.tags[state.lang] || d.tags.uk || "").toLowerCase().includes(q);
      const yearMatch = yearFilter === 'all' || d.date.startsWith(yearFilter);
      return (titleMatch || tagMatch) && yearMatch;
    });
    
    // Sort
    filtered.sort((a,b) => {
      if(sortOrder === 'newest') return new Date(b.date) - new Date(a.date);
      if(sortOrder === 'oldest') return new Date(a.date) - new Date(b.date);
      if(sortOrder === 'az') return (a.title[state.lang]||a.title).localeCompare(b.title[state.lang]||b.title);
      return 0;
    });
    
    // Paginate
    const startIdx = (currentPage - 1) * itemsPerPage;
    const paginated = filtered.slice(startIdx, startIdx + itemsPerPage);
    
    const docsHtml = paginated.map((doc, idx) => {
      // Encode doc for modal click
      const safeDesc = encodeURIComponent(doc.text ? doc.text[state.lang] : '');
      const safeTitle = encodeURIComponent(doc.title[state.lang] || doc.title);
      return `
      <div class="doc-card" style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-white); padding: 15px 20px; border-radius: var(--radius-md); border: 1px solid var(--border); box-shadow: var(--shadow-sm); transition: transform 0.2s;">
        <div>
          <h4 style="margin: 0 0 5px 0; color: var(--text-dark);">${doc.title[state.lang] || doc.title}</h4>
          <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; gap: 15px;">
            <span><i class="fa-regular fa-calendar"></i> ${doc.date}</span>
            ${doc.tags ? `<span><i class="fa-solid fa-tag"></i> ${doc.tags[state.lang] || doc.tags.uk}</span>` : ''}
          </div>
        </div>
        <div>
          <button class="btn btn-secondary doc-dl-btn" data-title="${safeTitle}" data-desc="${safeDesc}" style="padding: 8px 15px; display: flex; align-items: center; gap: 8px;">
            <i class="fa-solid fa-download"></i> ${doc.size || 'PDF'}
          </button>
        </div>
      </div>
    `}).join("");
    
    const listContainer = document.getElementById('docs-list');
    if(listContainer) {
      listContainer.innerHTML = docsHtml + renderPagination(filtered.length, itemsPerPage, currentPage, 'docs-list', (p) => { currentPage = p; renderView(); });
      
      // Bind modal buttons
      listContainer.querySelectorAll('.doc-dl-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const t = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
          const d = decodeURIComponent(e.currentTarget.getAttribute('data-desc'));
          window.openGlobalModal(t, `<p>${d || (state.lang === 'uk' ? 'Анотація відсутня' : 'No description')}</p><br><p style="color:var(--text-muted); font-size:0.9rem;"><i class="fa-solid fa-circle-info"></i> ${state.lang === 'uk' ? 'Повний текст доступний у PDF файлі.' : 'Full text available in PDF.'}</p>`);
        });
      });
    }

    if (type === 'constitution') {
      const chContainer = document.getElementById('constitution-content');
      if (chContainer) {
        chContainer.style.display = 'block';
        const chapters = cvkDatabase.constitutionChapters || [];
        const q = searchQuery.trim().toLowerCase();
        
        chContainer.innerHTML = '<h3 style="margin-bottom: 16px; margin-top: 16px;">' + (state.lang === 'uk' ? 'Текст Конституції' : 'Constitution Text') + '</h3><div class="steps-list" style="gap: 12px;">' + chapters.map(ch => {
          const tText = ch['title' + (state.lang === 'uk' ? 'Uk' : 'En')];
          const cText = ch['content' + (state.lang === 'uk' ? 'Uk' : 'En')];
          const tMatch = tText.toLowerCase().includes(q);
          const cMatch = cText.toLowerCase().includes(q);
          const isActive = q.length > 2 && (tMatch || cMatch) ? 'active' : '';
          
          const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const highlight = (text) => q.length > 2 && text.toLowerCase().includes(q) 
            ? text.replace(new RegExp('(' + escapeRegExp(q) + ')(?![^<]*>)', 'gi'), match => `<mark class="search-mark" style="background-color: var(--accent); color: #000; padding: 0 2px; border-radius: 2px;">${match}</mark>`)
            : text;

          return `
            <div class="step-card ${isActive}" style="flex-direction: column; align-items: stretch; cursor: pointer; padding: 15px 20px;">
              <div class="step-header" style="display: flex; justify-content: space-between; font-weight: 700; width: 100%; color: var(--primary);">
                <span>${highlight(tText)}</span>
                <i class="fa-solid fa-chevron-down" style="transition: transform 0.2s;"></i>
              </div>
              </div>
              <div class="step-body" style="transition: max-height 0.4s ease-in-out, padding 0.4s ease-in-out, margin 0.4s ease-in-out, opacity 0.4s ease-in-out; overflow: hidden; ${isActive ? 'max-height: 2000px; opacity: 1; padding-top: 16px; margin-top: 16px;' : 'max-height: 0; opacity: 0; padding-top: 0; margin-top: 0;'} border-top: 1px solid var(--border); color: var(--text);">
                ${highlight(cText)}
              </div>
            </div>
          `;
        }).join('') + '</div>';
        
        chContainer.querySelectorAll('.step-card').forEach(card => {
          const body = card.querySelector('.step-body');
          if (card.classList.contains('active')) {
            // Need setTimeout to let browser render padding/margin first to get scrollHeight
            setTimeout(() => { body.style.maxHeight = body.scrollHeight + 50 + "px"; }, 10);
          }
          card.querySelector('.step-header').addEventListener('click', (e) => {
            const icon = card.querySelector('.fa-chevron-down');
            if (card.classList.contains('active')) {
              card.classList.remove('active');
              body.style.maxHeight = "0";
              body.style.paddingTop = "0";
              body.style.marginTop = "0";
              body.style.opacity = "0";
              if(icon) icon.style.transform = 'rotate(0deg)';
            } else {
              card.classList.add('active');
              body.style.paddingTop = "16px";
              body.style.marginTop = "16px";
              body.style.opacity = "1";
              body.style.maxHeight = body.scrollHeight + 100 + "px";
              if(icon) icon.style.transform = 'rotate(180deg)';
            }
          });
          // Initial icon rotation
          if (card.classList.contains('active')) {
            const icon = card.querySelector('.fa-chevron-down');
            if(icon) icon.style.transform = 'rotate(180deg)';
          }
        });
      }
    }
  };
  
  let html = `
    <div style="max-width: 900px; margin: 0 auto; padding: 20px;">
      <h2 style="color: var(--primary); margin-bottom: 20px;"><i class="fa-solid fa-scale-balanced"></i> ${title}</h2>
      
      <div class="filter-panel">
        <div style="display: flex; flex: 1; gap: 8px;">
          <input type="text" id="doc-search" placeholder="${type === 'constitution' ? (state.lang === 'uk' ? 'Пошук по тексту Конституції...' : 'Search Constitution text...') : (state.lang === 'uk' ? 'Пошук за назвою чи номером...' : 'Search by title or number...')}" style="flex:1; min-width: 200px; padding: 10px; border: 1px solid var(--border); border-radius: var(--radius-sm);">
          ${type === 'constitution' ? `<button id="doc-search-btn" class="btn btn-primary" style="padding: 10px 16px;"><i class="fa-solid fa-magnifying-glass"></i></button>` : ''}
        </div>
        ${type !== 'constitution' ? `
        <select id="doc-sort" class="filter-select">
          <option value="newest">${state.lang === 'uk' ? 'Спочатку нові' : 'Newest first'}</option>
          <option value="oldest">${state.lang === 'uk' ? 'Спочатку старі' : 'Oldest first'}</option>
          <option value="az">${state.lang === 'uk' ? 'За алфавітом (А-Я)' : 'Alphabetical (A-Z)'}</option>
        </select>
        <select id="doc-year" class="filter-select">
          <option value="all">${state.lang === 'uk' ? 'Усі роки' : 'All years'}</option>
          ${years.map(y => `<option value="${y}">${y}</option>`).join('')}
        </select>
        ` : ''}
      </div>
      
      <div id="docs-list" style="display: grid; gap: 15px;"></div>
      <div id="constitution-content" style="display: none; margin-top: 32px;"></div>
    </div>
  `;
  
  container.innerHTML = html;
  
  // Attach filter listeners
  const docSearchInput = document.getElementById('doc-search');
  docSearchInput.addEventListener('input', (e) => { 
    searchQuery = e.target.value; 
    currentPage = 1; 
    renderView(); 
  });
  
  const handleScrollToMatch = () => {
    const mark = document.querySelector('.search-mark');
    if (mark) {
      mark.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  if (type === 'constitution') {
    docSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleScrollToMatch();
    });
    const searchBtn = document.getElementById('doc-search-btn');
    if (searchBtn) {
      searchBtn.addEventListener('click', handleScrollToMatch);
    }
  } else {
    document.getElementById('doc-sort').addEventListener('change', (e) => { sortOrder = e.target.value; currentPage = 1; renderView(); });
    document.getElementById('doc-year').addEventListener('change', (e) => { yearFilter = e.target.value; currentPage = 1; renderView(); });
  }
  
  renderView();
}

function renderActivity(container, type) {
  const titles = {
    sessions: { uk: "Засідання Комісії", en: "Commission Sessions" },
    reports: { uk: "Звіти діяльності", en: "Activity Reports" }
  };
  
  const title = titles[type] ? titles[type][state.lang] : type;
  
  let html = `
    <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
      <h2 style="color: var(--primary); margin-bottom: 20px;"><i class="fa-solid fa-briefcase"></i> ${title}</h2>
  `;
  
  if (type === 'sessions') {
    let sessions = cvkDatabase.sessions || [];
    
    // Add filter panel HTML
    html += `
      <div class="filter-panel">
        <input type="text" id="session-search" placeholder="${state.lang === 'uk' ? 'Пошук за порядком денним або протоколом...' : 'Search by agenda or protocol...'}" style="flex:1; min-width: 200px; padding: 10px; border: 1px solid var(--border); border-radius: var(--radius-sm);">
        <select id="session-status" class="filter-select">
          <option value="all">${state.lang === 'uk' ? 'Усі статуси' : 'All statuses'}</option>
          <option value="completed">${state.lang === 'uk' ? 'Завершено' : 'Completed'}</option>
          <option value="upcoming">${state.lang === 'uk' ? 'Очікується' : 'Upcoming'}</option>
          <option value="cancelled">${state.lang === 'uk' ? 'Скасовано' : 'Cancelled'}</option>
        </select>
      </div>
      <div id="sessions-list"></div>
    </div>`;
    container.innerHTML = html;
    
    let currentPage = 1;
    const itemsPerPage = 10;
    let searchQuery = "";
    let statusFilter = "all";
    
    const renderView = () => {
      let filtered = sessions.filter(s => {
        const q = searchQuery.toLowerCase();
        const agendaMatch = (s.agenda[state.lang] || s.agenda.uk || "").toLowerCase().includes(q);
        const protocolMatch = (s.protocol || "").toLowerCase().includes(q);
        const statusMatch = statusFilter === 'all' || s.status === statusFilter;
        return (agendaMatch || protocolMatch) && statusMatch;
      });
      
      // Sort newest first
      filtered.sort((a,b) => new Date(b.date) - new Date(a.date));
      
      const startIdx = (currentPage - 1) * itemsPerPage;
      const paginated = filtered.slice(startIdx, startIdx + itemsPerPage);
      
      let tableHtml = `
        <div style="overflow-x: auto; background: var(--bg-white); border-radius: var(--radius-md); box-shadow: var(--shadow); border: 1px solid var(--border);">
          <table class="admin-table" style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: var(--primary-bg); color: var(--primary);">
                <th style="padding: 15px; text-align: left; border-bottom: 2px solid var(--border);">Дата / Час</th>
                <th style="padding: 15px; text-align: left; border-bottom: 2px solid var(--border);">Порядок денний</th>
                <th style="padding: 15px; text-align: left; border-bottom: 2px solid var(--border);">Протокол</th>
                <th style="padding: 15px; text-align: left; border-bottom: 2px solid var(--border);">Статус</th>
              </tr>
            </thead>
            <tbody>
      `;
      
      paginated.forEach(s => {
        const statusMap = {
          completed: { uk: 'Завершено', en: 'Completed', bg: '#dcfce7', c: '#166534' },
          upcoming: { uk: 'Очікується', en: 'Upcoming', bg: '#fef9c3', c: '#854d0e' },
          cancelled: { uk: 'Скасовано', en: 'Cancelled', bg: '#fee2e2', c: '#991b1b' }
        };
        const st = statusMap[s.status] || statusMap.completed;
        const safeDesc = encodeURIComponent(s.desc ? s.desc[state.lang] : '');
        const safeTitle = encodeURIComponent(s.agenda[state.lang]);
        
        tableHtml += `
          <tr class="session-row" data-title="${safeTitle}" data-desc="${safeDesc}" style="cursor:pointer; border-bottom: 1px solid var(--border); transition: background 0.2s;" onmouseover="this.style.background='var(--bg-offset)'" onmouseout="this.style.background='transparent'">
            <td style="padding: 15px;"><strong>${s.date}</strong><br><span style="color:var(--text-muted); font-size: 0.85rem;">${s.time}</span></td>
            <td style="padding: 15px; color: var(--primary); font-weight: 500;">${s.agenda[state.lang]}</td>
            <td style="padding: 15px;">${s.protocol}</td>
            <td style="padding: 15px;">
              <span style="padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; background: ${st.bg}; color: ${st.c};">${st[state.lang]}</span>
            </td>
          </tr>
        `;
      });
      
      tableHtml += `</tbody></table></div>`;
      
      const listContainer = document.getElementById('sessions-list');
      if(listContainer) {
        listContainer.innerHTML = tableHtml + renderPagination(filtered.length, itemsPerPage, currentPage, 'sessions-list', (p) => { currentPage = p; renderView(); });
        
        // Bind row clicks to modal
        listContainer.querySelectorAll('.session-row').forEach(row => {
          row.addEventListener('click', (e) => {
            const t = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
            const d = decodeURIComponent(e.currentTarget.getAttribute('data-desc'));
            window.openGlobalModal(t, `<div style="padding: 10px; background: var(--primary-bg); border-radius: 8px; margin-bottom: 15px;"><strong>${state.lang === 'uk' ? 'Опис засідання:' : 'Session Description:'}</strong></div><p>${d || (state.lang === 'uk' ? 'Деталі відсутні' : 'No details')}</p>`);
          });
        });
      }
    };
    
    document.getElementById('session-search').addEventListener('input', (e) => { searchQuery = e.target.value; currentPage = 1; renderView(); });
    document.getElementById('session-status').addEventListener('change', (e) => { statusFilter = e.target.value; currentPage = 1; renderView(); });
    
    renderView();
    
  } else if (type === 'reports') {
    const reports = cvkDatabase.reports || [];
    html += `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">`;
    reports.forEach(r => {
      const safeTitle = encodeURIComponent(r.title[state.lang]);
      const safeDesc = encodeURIComponent(r.desc[state.lang]);
      html += `
        <div style="background: var(--bg-white); padding: 25px; border-radius: var(--radius-md); box-shadow: var(--shadow); border: 1px solid var(--border); display: flex; flex-direction: column;">
          <div style="font-size: 2.5rem; color: var(--primary-light); margin-bottom: 15px;"><i class="fa-solid fa-chart-pie"></i></div>
          <h3 style="margin: 0 0 10px 0; color: var(--text-dark);">${r.title[state.lang]}</h3>
          <p style="color: var(--text); flex: 1;">${r.desc[state.lang]}</p>
          <button class="btn btn-primary doc-dl-btn" data-title="${safeTitle}" data-desc="${safeDesc}" style="margin-top: 15px; width: 100%;">
            <i class="fa-solid fa-file-pdf"></i> ${state.lang === 'uk' ? 'Переглянути PDF' : 'View PDF'}
          </button>
        </div>
      `;
    });
    html += `</div></div>`;
    container.innerHTML = html;
    
    container.querySelectorAll('.doc-dl-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const t = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
        const d = decodeURIComponent(e.currentTarget.getAttribute('data-desc'));
        
        const chartHtml = `
          <p>${d}</p>
          <div style="margin-top: 20px; position: relative; height: 250px; width: 100%;">
            <canvas id="reportChartCanvas"></canvas>
          </div>
        `;
        
        window.openGlobalModal(t, chartHtml);
        
        // Initialize Chart after modal is visible
        setTimeout(() => {
          const ctx = document.getElementById('reportChartCanvas');
          if(ctx) {
            if(window.currentChart) window.currentChart.destroy();
            window.currentChart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: [
                  state.lang === 'uk' ? '1-й Квартал' : 'Q1',
                  state.lang === 'uk' ? '2-й Квартал' : 'Q2',
                  state.lang === 'uk' ? '3-й Квартал' : 'Q3',
                  state.lang === 'uk' ? '4-й Квартал' : 'Q4'
                ],
                datasets: [{
                  label: state.lang === 'uk' ? 'Опрацьовано звернень' : 'Processed requests',
                  data: [1200, 1900, 3000, 5000].map(v => v + Math.floor(Math.random() * 1000)),
                  backgroundColor: '#0a3a8f',
                  borderRadius: 4,
                  yAxisID: 'y'
                }, {
                  label: state.lang === 'uk' ? 'Проведено засідань' : 'Sessions held',
                  data: [12, 19, 15, 25].map(v => v + Math.floor(Math.random() * 5)),
                  backgroundColor: '#fcd34d',
                  borderRadius: 4,
                  yAxisID: 'y1'
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                  },
                  y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                      drawOnChartArea: false,
                    },
                  },
                },
                plugins: {
                  legend: { position: 'bottom' }
                }
              }
            });
          }
        }, 100);
      });
    });
  }
}


// E. LEARNING PLATFORM & QUIZZES
function renderLearningPlatform(container) {
  let activeSubTab = "lessons"; // lessons, cards, quizzes

  const drawContainer = () => {
    container.innerHTML = `
      <h2><i class="fa-solid fa-graduation-cap" style="color:var(--primary-light);"></i> ${t("learningTitle")}</h2>
      <p style="margin-bottom:24px;">${t("learningSubtitle")}</p>

      <div class="tabs-container">
        <button class="tab-btn ${activeSubTab === 'lessons' ? 'active' : ''}" data-tab="lessons">${t("lessonsTitle")}</button>
        <button class="tab-btn ${activeSubTab === 'cards' ? 'active' : ''}" data-tab="cards">${t("cardsTitle")}</button>
        <button class="tab-btn ${activeSubTab === 'quizzes' ? 'active' : ''}" data-tab="quizzes">${t("quizzesTitle")}</button>
        <button class="tab-btn ${activeSubTab === 'teacher' ? 'active' : ''}" data-tab="teacher">${t("teacherMaterials")}</button>
      </div>

      <div id="learning-subview"></div>
    `;

    // Bind sub-tabs
    container.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSubTab = btn.dataset.tab;
        container.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderSubView();
      });
    });

    renderSubView();
  };

  const renderSubView = () => {
    const subview = container.querySelector("#learning-subview");
    
    if (activeSubTab === "lessons") {
      renderLessons(subview);
    } else if (activeSubTab === "cards") {
      renderFlashcards(subview);
    } else if (activeSubTab === "quizzes") {
      renderQuizzes(subview);
    } else if (activeSubTab === "teacher") {
      renderTeacher(subview);
    }
  };

  // E.1. Lessons Grid
  const renderLessons = (subview) => {
    subview.innerHTML = `
      <div class="lessons-grid">
        ${cvkDatabase.learningLessons.map(l => `
          <div class="lesson-card">
            <div class="lesson-meta">
              <span><i class="fa-regular fa-clock"></i> ${l.duration} ${t("minutes")}</span>
              <span class="badge badge-success">Free</span>
            </div>
            <h4>${langVal(l, "title")}</h4>
            <p>${langVal(l, "description")}</p>
            <button class="btn btn-primary launch-lesson-btn" data-id="${l.id}" style="margin-top:auto;">
              ${t("btnStart")} <i class="fa-solid fa-circle-play"></i>
            </button>
          </div>
        `).join("")}
      </div>
    `;

    // Launch Single Lesson View
    subview.querySelectorAll(".launch-lesson-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const lesson = cvkDatabase.learningLessons.find(l => l.id === btn.dataset.id);
        openLessonViewer(subview, lesson);
      });
    });
  };

  const openLessonViewer = (subview, lesson) => {
    subview.innerHTML = `
      <div class="lesson-viewer">
        <button class="btn btn-secondary" id="lesson-back-btn" style="margin-bottom:24px;">
          <i class="fa-solid fa-arrow-left"></i> ${state.lang === 'uk' ? 'Назад до уроків' : 'Back to Lessons'}
        </button>
        
        <h2>${langVal(lesson, "title")}</h2>
        <div style="font-size:0.8rem; font-weight:600; color:var(--text-muted); margin-bottom:20px;">
          <i class="fa-regular fa-clock"></i> ${lesson.duration} ${t("minutes")}
        </div>

        <div style="font-size:1.05rem; line-height:1.7; color:var(--text); margin-bottom:32px;">
          ${langVal(lesson, "content")}
        </div>

        <div style="background:var(--primary-bg); border-radius:var(--radius-md); padding:24px; border:1px solid var(--border);">
          <h4 style="margin-bottom:12px;"><i class="fa-solid fa-circle-question"></i> ${state.lang === 'uk' ? 'Перевірте знання!' : 'Quick Knowledge Check!'}</h4>
          <p style="margin-bottom:16px;">${state.lang === 'uk' ? 'Пройдіть цей короткий урок, щоб відкрити наступні.' : 'Complete the lesson objectives below to continue.'}</p>
          <button class="btn btn-accent" id="lesson-start-test-btn">${state.lang === 'uk' ? 'Розпочати квіз' : 'Launch Quick Quiz'}</button>
        </div>
      </div>
    `;

    subview.querySelector("#lesson-back-btn").addEventListener("click", () => {
      renderLessons(subview);
    });

    subview.querySelector("#lesson-start-test-btn").addEventListener("click", () => {
      openLessonQuiz(subview, lesson);
    });
  };

  const openLessonQuiz = (subview, lesson) => {
    let currentQ = 0;
    let score = 0;

    const renderQuestion = () => {
      const q = lesson.quiz[currentQ];
      
      if (!q) {
        // Quiz completed
        const passing = score === lesson.quiz.length; // Pass if 100% correct in mock
        const feedbackKey = passing ? "quizFeedbackGood" : score >= lesson.quiz.length / 2 ? "quizFeedbackMedium" : "quizFeedbackBad";

        // Advance route step 8
        state.voterRoute.step8 = "completed";
        localStorage.setItem("cvk_voter_route", JSON.stringify(state.voterRoute));

        subview.innerHTML = `
          <div class="lesson-viewer" style="text-align:center;">
            <h2 style="color:var(--success); margin-bottom:16px;">
              <i class="fa-solid fa-trophy"></i> ${t("quizScore")}
            </h2>
            <div style="font-size:3rem; font-weight:800; color:var(--primary); margin-bottom:16px;">
              ${score} / ${lesson.quiz.length}
            </div>
            <p style="font-size:1.1rem; font-weight:500; max-width:600px; margin: 0 auto 32px auto;">${t(feedbackKey)}</p>

            <div style="display:flex; justify-content:center; gap:16px; flex-wrap:wrap;">
              <button class="btn btn-secondary" id="quiz-retry-btn">${state.lang === 'uk' ? 'Пройти ще раз' : 'Try Again'}</button>
              ${passing ? `<button class="btn btn-accent" id="quiz-cert-btn"><i class="fa-solid fa-certificate"></i> ${t("btnDownloadCert")}</button>` : ""}
              <button class="btn btn-primary" id="quiz-back-btn">${state.lang === 'uk' ? 'До списку уроків' : 'Back to Lessons'}</button>
            </div>

            <!-- Printable SVG Certificate container -->
            <div id="cert-print-container" style="display:none; margin-top:40px;"></div>
          </div>
        `;

        subview.querySelector("#quiz-retry-btn").addEventListener("click", () => {
          openLessonQuiz(subview, lesson);
        });

        subview.querySelector("#quiz-back-btn").addEventListener("click", () => {
          renderLessons(subview);
        });

        if (passing) {
          subview.querySelector("#quiz-cert-btn").addEventListener("click", () => {
            const certBox = subview.querySelector("#cert-print-container");
            const name = prompt(state.lang === "uk" ? "Введіть ваше ім'я для сертифіката:" : "Enter your name for the certificate:") || "Шановний Виборець / Dear Voter";
            
            certBox.innerHTML = `
              <div class="certificate-preview" id="printable-cert">
                <div style="border: 2px solid var(--accent); padding:24px;">
                  <h4 style="color:var(--accent); font-size:1.3rem; letter-spacing:2px; text-transform:uppercase;">${state.lang === 'uk' ? 'Навчальний сертифікат' : 'Practice certificate'}</h4>
                  <p style="color:rgba(255,255,255,0.6); margin-top:8px;">Цим підтверджується, що</p>
                  <h3 id="cert-recipient-name" style="color:#fff; font-size:2rem; margin:16px 0; border-bottom:1px solid rgba(255,255,255,0.2); padding-bottom:12px;"></h3>
                  <p style="color:rgba(255,255,255,0.8);">успішно пройшов(-ла) навчання на платформі</p>
                  <strong style="color:var(--accent); font-size:1.1rem; display:block; margin-top:12px;">${t("siteTitle")} · ${t("siteSubtitle")}</strong>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:40px; font-size:0.75rem; color:rgba(255,255,255,0.5);">
                    <span>Дата: ${new Date().toLocaleDateString()}</span>
                    <span>${state.lang === 'uk' ? 'Демонстраційний зразок' : 'Demo sample'}</span>
                  </div>
                </div>
              </div>
              <button class="btn btn-accent" id="btn-print-cert-action" style="margin-top:20px;"><i class="fa-solid fa-print"></i> ${state.lang === 'uk' ? 'Надрукувати сертифікат' : 'Print Certificate'}</button>
            `;
            certBox.querySelector("#cert-recipient-name").textContent = name;
            certBox.style.display = "block";
            smoothScrollTo(certBox, 120);

            certBox.querySelector("#btn-print-cert-action").addEventListener("click", () => {
              window.print();
            });
          });
        }

        return;
      }

      subview.innerHTML = `
        <div class="lesson-viewer">
          <h3>${state.lang === 'uk' ? 'Запитання' : 'Question'} ${currentQ + 1} / ${lesson.quiz.length}</h3>
          <p style="font-size:1.1rem; font-weight:600; margin:16px 0 24px 0;">
            ${q.type === 'boolean' ? (state.lang === 'uk' ? q.questionUk : q.questionEn) : (state.lang === 'uk' ? q.questionUk : q.questionEn)}
          </p>

          <div class="quiz-options-stream">
            ${q.type === 'single' ? q.optionsUk.map((opt, idx) => `
              <div class="quiz-option" data-idx="${idx}">
                <input type="radio" name="quiz-single-opt" id="opt-${idx}">
                <label for="opt-${idx}" style="cursor:pointer; width:100%; font-weight:500;">
                  ${state.lang === 'uk' ? opt : q.optionsEn[idx]}
                </label>
              </div>
            `).join("") : q.type === 'boolean' ? `
              <div class="quiz-option" data-val="true">
                <input type="radio" name="quiz-bool" id="opt-true">
                <label for="opt-true" style="cursor:pointer; width:100%; font-weight:500;">${t("yes")}</label>
              </div>
              <div class="quiz-option" data-val="false">
                <input type="radio" name="quiz-bool" id="opt-false">
                <label for="opt-false" style="cursor:pointer; width:100%; font-weight:500;">${t("no")}</label>
              </div>
            ` : q.optionsUk.map((opt, idx) => `
              <div class="quiz-option" data-idx="${idx}">
                <input type="checkbox" id="opt-chk-${idx}">
                <label for="opt-chk-${idx}" style="cursor:pointer; width:100%; font-weight:500;">
                  ${state.lang === 'uk' ? opt : q.optionsEn[idx]}
                </label>
              </div>
            `).join("")}
          </div>

          <div style="display:flex; justify-content:flex-end; margin-top:24px;">
            <button class="btn btn-primary" id="quiz-next-q-btn">
              ${state.lang === 'uk' ? 'Наступне' : 'Next'} <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `;

      // Single Choice Trigger Highlight
      subview.querySelectorAll(".quiz-option").forEach(box => {
        box.addEventListener("click", (e) => {
          if (e.target.tagName !== "INPUT") {
            const input = box.querySelector("input");
            if (input.type === "radio") input.checked = true;
            else input.checked = !input.checked;
          }
        });
      });

      subview.querySelector("#quiz-next-q-btn").addEventListener("click", () => {
        // Check Correctness
        if (q.type === "single") {
          const checked = subview.querySelector("input[name='quiz-single-opt']:checked");
          if (!checked) return window.showToast(state.lang === "uk" ? "Будь ласка, оберіть варіант!" : "Please pick an option!", "danger");
          const idx = parseInt(checked.closest(".quiz-option").dataset.idx);
          if (idx === q.correctIndex) score++;
        } else if (q.type === "boolean") {
          const checked = subview.querySelector("input[name='quiz-bool']:checked");
          if (!checked) return window.showToast(state.lang === "uk" ? "Будь ласка, оберіть відповідь!" : "Please answer!", "danger");
          const val = checked.closest(".quiz-option").dataset.val === "true";
          if (val === q.correctValue) score++;
        } else {
          // Multiple
          const checkedBoxes = Array.from(subview.querySelectorAll(".quiz-option input:checked")).map(chk => {
            return parseInt(chk.closest(".quiz-option").dataset.idx);
          });
          const correct = q.correctIndexes;
          if (checkedBoxes.length === correct.length && checkedBoxes.every(val => correct.includes(val))) {
            score++;
          }
        }

        currentQ++;
        renderQuestion();
      });
    };

    renderQuestion();
  };

  // E.2. Flashcards Viewer
  const renderFlashcards = (subview) => {
    let currentCardIdx = 0;
    const lesson = cvkDatabase.learningLessons[0]; // Seed from lesson 1
    
    const drawCard = () => {
      const card = lesson.flashcards[currentCardIdx];
      subview.innerHTML = `
        <div style="text-align:center; margin-bottom:20px;">
          <h3><i class="fa-regular fa-square-caret-right"></i> ${state.lang === 'uk' ? 'Картка' : 'Flashcard'} ${currentCardIdx + 1} / ${lesson.flashcards.length}</h3>
          <p>${state.lang === 'uk' ? 'Натисніть на картку, щоб перевернути її' : 'Click the card box below to flip and inspect details.'}</p>
        </div>

        <div class="flashcard-box" id="active-flashcard">
          <div class="flashcard-inner">
            <div class="flashcard-front">
              <span class="badge badge-warning" style="margin-bottom:12px;">${t("flashcardQuestion")}</span>
              <h4 style="font-size:1.15rem; font-weight:700;">${state.lang === 'uk' ? card.qUk : card.qEn}</h4>
              <span style="font-size:0.75rem; color:var(--text-muted); position:absolute; bottom:16px;">
                <i class="fa-solid fa-arrows-rotate"></i> ${t("flashcardFlip")}
              </span>
            </div>
            <div class="flashcard-back">
              <span class="badge badge-success" style="margin-bottom:12px; background:rgba(255,255,255,0.2); color:#fff;">${t("flashcardAnswer")}</span>
              <p style="font-size:1rem; font-weight:600; color:#fff;">${state.lang === 'uk' ? card.aUk : card.aEn}</p>
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:center; gap:20px; margin-top:32px;">
          <button class="btn btn-secondary" id="fc-prev-btn" ${currentCardIdx === 0 ? "disabled" : ""}>
            <i class="fa-solid fa-chevron-left"></i> ${state.lang === 'uk' ? 'Попередня' : 'Previous'}
          </button>
          <button class="btn btn-primary" id="fc-next-btn" ${currentCardIdx === lesson.flashcards.length - 1 ? "disabled" : ""}>
            ${state.lang === 'uk' ? 'Наступна' : 'Next'} <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      `;

      // Flip Binder
      const cardEl = subview.querySelector("#active-flashcard");
      cardEl.addEventListener("click", () => {
        cardEl.classList.toggle("flipped");
      });

      subview.querySelector("#fc-prev-btn").addEventListener("click", () => {
        if (currentCardIdx > 0) {
          currentCardIdx--;
          drawCard();
        }
      });

      subview.querySelector("#fc-next-btn").addEventListener("click", () => {
        if (currentCardIdx < lesson.flashcards.length - 1) {
          currentCardIdx++;
          drawCard();
        }
      });
    };

    drawCard();
  };

  // E.3. Educational Quizzes Tab
  const renderQuizzes = (subview) => {
    subview.innerHTML = `
      <div style="background:var(--bg-white); border-radius:var(--radius-md); padding:32px; border:1px solid var(--border); text-align:center;">
        <h3><i class="fa-solid fa-spell-check"></i> ${state.lang === 'uk' ? 'Тест із виборчих правил' : 'Election Rules Quiz'}</h3>
        <p style="max-width:550px; margin: 12px auto 24px auto;">
          ${state.lang === 'uk' ? 'Перевірте свої знання про виборчі процедури, документи та права.'
                               : 'Test your knowledge of election procedures, documents, and voting rights.'}
        </p>
        <button class="btn btn-primary" id="btn-start-complex-quiz">${state.lang === 'uk' ? 'Розпочати повний іспит' : 'Start Full Examination'}</button>
      </div>
    `;

    subview.querySelector("#btn-start-complex-quiz").addEventListener("click", () => {
      // Load all questions merged from all lessons
      const complexQuestions = [];
      cvkDatabase.learningLessons.forEach(l => complexQuestions.push(...l.quiz));
      
      const examLesson = {
        titleUk: "Повний іспит виборця",
        titleEn: "Full Voter Examination",
        duration: 20,
        quiz: complexQuestions
      };
      
      openLessonQuiz(subview, examLesson);
    });
  };

  // E.4. Teacher Materials
  const renderTeacher = (subview) => {
    subview.innerHTML = `
      <div class="form-card" style="margin:0; width:100%; max-width:100%;">
        <h3><i class="fa-solid fa-folder-open"></i> ${t("teacherMaterials")}</h3>
        <p style="margin:12px 0 24px 0;">${t("teacherDesc")}</p>

        <div class="steps-list">
          <div class="step-card" style="cursor:default;">
            <div class="step-info">
              <span class="step-number"><i class="fa-solid fa-file-pdf"></i></span>
              <div>
                <strong>${state.lang === 'uk' ? 'Конспект уроку: Основи демократії (PDF)' : 'Lesson Plan: Democracy Basics (PDF)'}</strong>
                <p style="font-size:0.8rem; margin:0;">2.4 MB • ${state.lang === 'uk' ? 'Для вчителів 9-11 класів' : 'For grades 9-11'}</p>
              </div>
            </div>
            <button class="btn btn-secondary" onclick="window.showToast('${state.lang === 'uk' ? 'Завантаження розпочато!' : 'Download started!'}', 'success')"><i class="fa-solid fa-download"></i></button>
          </div>

          <div class="step-card" style="cursor:default;">
            <div class="step-info">
              <span class="step-number" style="background:var(--warning-bg); color:var(--accent);"><i class="fa-solid fa-file-powerpoint"></i></span>
              <div>
                <strong>${state.lang === 'uk' ? 'Презентація: Мій перший голос (PPTX)' : 'Presentation: My First Vote (PPTX)'}</strong>
                <p style="font-size:0.8rem; margin:0;">12.1 MB • ${state.lang === 'uk' ? 'Анімована презентація для студентів' : 'Animated slides for students'}</p>
              </div>
            </div>
            <button class="btn btn-secondary" onclick="window.showToast('${state.lang === 'uk' ? 'Завантаження розпочато!' : 'Download started!'}', 'success')"><i class="fa-solid fa-download"></i></button>
          </div>
        </div>
      </div>
    `;
  };

  drawContainer();
}

// F. MOBILE CHECKLIST PAGE
function renderChecklist(container) {
  const drawChecklist = () => {
    container.innerHTML = `
      <div class="checklist-builder">
        <h2><i class="fa-solid fa-list-check" style="color:var(--primary);"></i> ${t("checklistTitle")}</h2>
        <p style="margin-bottom:24px;">${t("checklistSubtitle")}</p>

        <form id="chk-add-form" class="checklist-input-group">
          <input type="text" id="chk-text-input" placeholder="${t("addChecklistItem")}" required>
          <button type="submit" class="btn btn-primary">${t("btnAddItem")} <i class="fa-solid fa-plus"></i></button>
        </form>

        <div class="checklist-items" id="chk-stream-box">
          <!-- Checks list loaded here -->
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; border-top:1px solid var(--border); padding-top:24px;">
          <span style="font-size:0.8rem; color:var(--text-muted);">
            <i class="fa-solid fa-circle-info"></i> ${t("checklistSavedLocal")}
          </span>
          <div style="display:flex; gap:12px;">
            <button class="btn btn-secondary" id="chk-btn-pdf"><i class="fa-solid fa-file-pdf"></i> ${t("btnExportPdf")}</button>
            <button class="btn btn-secondary" id="chk-btn-email"><i class="fa-solid fa-envelope"></i> ${t("btnSendEmail")}</button>
          </div>
        </div>
      </div>
    `;

    renderStream();

    // Add Custom Item Form Submit
    container.querySelector("#chk-add-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const txt = container.querySelector("#chk-text-input").value.trim();
      if (!txt) return;

      const newItem = {
        id: "c_" + Date.now(),
        textUk: txt,
        textEn: txt,
        checked: false
      };

      state.checklist.push(newItem);
      saveChecklist();
      container.querySelector("#chk-text-input").value = "";
      renderStream();
    });

    // Bind Export Buttons
    container.querySelector("#chk-btn-pdf").addEventListener("click", () => {
      window.showToast(t("checklistExported"));
    });

    container.querySelector("#chk-btn-email").addEventListener("click", () => {
      window.showModal(
        state.lang === 'uk' ? "Відправити на Email" : "Send to Email",
        state.lang === 'uk' ? "Вкажіть вашу адресу email:" : "Enter your email address:",
        (email) => {
          if (email) {
            window.showToast(t("checklistEmailed"));
          }
        },
        true, // isPrompt
        "example@domain.com"
      );
    });
  };

  const renderStream = () => {
    const box = container.querySelector("#chk-stream-box");
    box.innerHTML = "";

    if (state.checklist.length === 0) {
      box.innerHTML = `<p style="text-align:center; padding:20px; color:var(--text-muted);">${state.lang === 'uk' ? 'Чекліст порожній. Додайте першу задачу!' : 'Checklist is empty. Add your first item!'}</p>`;
      return;
    }

    state.checklist.forEach(item => {
      const el = document.createElement("div");
      el.className = `checklist-item ${item.checked ? 'checked' : ''}`;
      el.innerHTML = `
        <label class="checklist-item-left">
          <input type="checkbox" ${item.checked ? 'checked' : ''}>
          <span>${state.lang === 'uk' ? item.textUk : item.textEn}</span>
        </label>
        <button class="delete-item-btn" data-id="${item.id}" aria-label="Видалити"><i class="fa-solid fa-trash-can"></i></button>
      `;

      // Checkbox click
      el.querySelector("input").addEventListener("change", (e) => {
        item.checked = e.target.checked;
        saveChecklist();
        el.classList.toggle("checked", item.checked);
      });

      // Delete click
      el.querySelector(".delete-item-btn").addEventListener("click", () => {
        state.checklist = state.checklist.filter(c => c.id !== item.id);
        saveChecklist();
        renderStream();
      });

      box.appendChild(el);
    });
  };

  const saveChecklist = () => {
    localStorage.setItem("cvk_checklist", JSON.stringify(state.checklist));
  };

  drawChecklist();
}

// Helper to directly add checklist items from other pages
function addChecklistItemDirect(txtUk, txtEn) {
  const exists = state.checklist.some(c => c.textUk === txtUk);
  if (!exists) {
    state.checklist.push({
      id: "c_" + Date.now(),
      textUk: txtUk,
      textEn: txtEn,
      checked: false
    });
    localStorage.setItem("cvk_checklist", JSON.stringify(state.checklist));
  }
}

// G. PERSONAL VOTER ROUTE TRACKER
function renderRouteTracker(container) {
  const steps = [
    { key: "step1", num: 1, title: t("step1"), detailsUk: "Дайте відповідь на запитання нашої інтерактивної форми права голосу. Ви отримаєте попередню оцінку та посилання на офіційний Держреєстр.", detailsEn: "Answer questions in our interactive Voting Right wizard. You will receive a preliminary report and redirect links to the official register." },
    { key: "step2", num: 2, title: t("step2"), detailsUk: "Звірте свою виборчу адресу в кабінеті виборця на drv.gov.ua. Це гарантує, що ви включені в правильні списки.", detailsEn: "Verify your voting address inside the Voter Account at drv.gov.ua. This ensures your records link to the correct district." },
    { key: "step3", num: 3, title: t("step3"), detailsUk: "Знайдіть адресу приміщення для голосування, робочі години та умови доступності для вашої виборчої адреси.", detailsEn: "Identify address location, room details, working hours, and accessibility conditions for your polling station." },
    { key: "step4", num: 4, title: t("step4"), detailsUk: "Перевірте наявність оригіналів потрібних документів. Нагадуємо: потрібен фізичний паспорт книжечка або ID-картка.", detailsEn: "Ensure physical original ID documents are ready. Note: Bring a physical passport booklet or a plastic ID card." },
    { key: "step5", num: 5, title: t("step5"), detailsUk: "Позначте дату майбутніх виборів у календарі, щоб спланувати свій день.", detailsEn: "Add the upcoming election date to your calendar app to plan your day properly." },
    { key: "step6", num: 6, title: t("step6"), detailsUk: "Збережіть точний маршрут подорожі до дільниці (відстань, транспорт) у свій профілі виборця.", detailsEn: "Save travel route parameters (distance, transit details) directly in your voter profile." },
    { key: "step7", num: 7, title: t("step7"), detailsUk: "Ознайомтеся із правилами заповнення бюлетеня, порядком у кабінці та запобіганням тиску або таємності голосування.", detailsEn: "Learn details regarding ballot completion, code of conduct in booths, and methods to prevent voting secrecy breaches." },
    { key: "step8", num: 8, title: t("step8"), detailsUk: "Пройдіть навчальний тест на нашій освітній платформі та завантажте сертифікат знань.", detailsEn: "Take the training review quiz on our educational platform and download your named completion certificate." }
  ];

  const drawTracker = () => {
    // Count Progress Percentage
    const completedCount = Object.values(state.voterRoute).filter(v => v === "completed").length;
    const progressPercent = Math.round((completedCount / steps.length) * 100);

    container.innerHTML = `
      <h2><i class="fa-solid fa-map-location-dot" style="color:var(--primary);"></i> ${t("routeTitle")}</h2>
      <p>${t("routeSubtitle")}</p>

      <!-- Progress Indicators -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:24px; font-weight:700;">
        <span>${state.lang === 'uk' ? 'Загальний прогрес' : 'Overall Progress'}</span>
        <span style="color:var(--primary); font-size:1.1rem;">${progressPercent}%</span>
      </div>
      <div class="route-progress-bar">
        <div class="route-progress-fill" style="width: ${progressPercent}%;"></div>
      </div>

      <!-- Route Cards list -->
      <div class="steps-list" id="route-steps-box">
        <!-- Rendered dynamically -->
      </div>
    `;

    renderStepsStream();
  };

  const renderStepsStream = () => {
    const box = container.querySelector("#route-steps-box");
    box.innerHTML = "";

    steps.forEach(step => {
      const status = state.voterRoute[step.key];
      const el = document.createElement("div");
      el.className = "step-card";
      el.id = `route-card-${step.key}`;
      el.innerHTML = `
        <div class="step-header">
          <div class="step-info">
            <span class="step-number">${step.num}</span>
            <strong style="color:var(--primary);">${step.title}</strong>
          </div>
          <span class="step-status ${status}">${t("status" + capitalizeStatus(status))}</span>
        </div>
        
        <div class="step-body">
          <p style="color:var(--text); margin-bottom:16px;">${state.lang === 'uk' ? step.detailsUk : step.detailsEn}</p>
          
          <div style="display:flex; gap:12px;">
            ${status !== 'completed' ? `
              <button class="btn btn-primary btn-step-complete" data-key="${step.key}" style="padding:6px 12px; font-size:0.75rem;">
                <i class="fa-solid fa-circle-check"></i> ${t("btnMarkDone")}
              </button>
            ` : ""}
            ${status === 'not-started' ? `
              <button class="btn btn-secondary btn-step-progress" data-key="${step.key}" style="padding:6px 12px; font-size:0.75rem;">
                ${t("btnMarkProgress")}
              </button>
            ` : ""}
            <button class="btn btn-secondary btn-step-reminder" style="padding:6px 12px; font-size:0.75rem;">
              <i class="fa-regular fa-bell"></i> ${t("btnAddReminder")}
            </button>
          </div>
        </div>
      `;

      // Accordion click (entire card)
      el.addEventListener("click", (e) => {
        // Only toggle if they didn't click inside the expanded body text to allow text selection
        // But clicking the card area toggles it. The buttons have stopPropagation so they're safe.
        if (e.target.closest('.step-body') && el.classList.contains("active")) {
           // Allow interaction within body without closing, unless they specifically click the card header
           // Actually, standard behavior: let's just make the whole thing toggleable except if clicking inside body.
           return; 
        }
        const active = el.classList.contains("active");
        container.querySelectorAll(".step-card").forEach(c => c.classList.remove("active"));
        if (!active) el.classList.add("active");
      });

      // Mark done click
      const doneBtn = el.querySelector(".btn-step-complete");
      if (doneBtn) {
        doneBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          state.voterRoute[step.key] = "completed";
          localStorage.setItem("cvk_voter_route", JSON.stringify(state.voterRoute));
          drawTracker();
        });
      }

      // Mark in-progress click
      const progBtn = el.querySelector(".btn-step-progress");
      if (progBtn) {
        progBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          state.voterRoute[step.key] = "in-progress";
          localStorage.setItem("cvk_voter_route", JSON.stringify(state.voterRoute));
          drawTracker();
        });
      }

      // Reminder click
      el.querySelector(".btn-step-reminder").addEventListener("click", (e) => {
        e.stopPropagation();
        
        const contentHtml = `
          <div style="text-align:center; padding: 20px 10px;">
            <p style="margin-bottom: 24px;">${t("reminderDesc")}</p>
            
            <div style="display:flex; flex-direction:column; gap:16px;">
              <button class="btn btn-primary" onclick="window.addReminderGoogle('${step.title}')" style="display:flex; justify-content:center; gap:10px;">
                <i class="fa-brands fa-google"></i> ${t("btnGoogleCal")}
              </button>
              
              <button class="btn btn-secondary" onclick="window.addReminderICal('${step.title}')" style="display:flex; justify-content:center; gap:10px;">
                <i class="fa-brands fa-apple"></i> ${t("btnAppleCal")}
              </button>
              
              <button class="btn btn-secondary" onclick="window.addReminderPush('${step.title}')" style="display:flex; justify-content:center; gap:10px; background:var(--bg-white); border-color:var(--primary); color:var(--primary);">
                <i class="fa-solid fa-bell"></i> ${t("btnWebPush")}
              </button>
            </div>
          </div>
        `;
        window.openGlobalModal(t("modalReminderTitle"), contentHtml);
      });

      box.appendChild(el);
    });
  };

  const capitalizeStatus = (s) => {
    // converts completed -> Completed, not-started -> NotStarted, in-progress -> InProgress
    if (s === "not-started") return "NotStarted";
    if (s === "in-progress") return "InProgress";
    return "Completed";
  };

  drawTracker();
}

// H. CONTEXTUAL SEARCH RESULTS PAGE
function renderSearchResults(container) {
  const query = decodeURIComponent(window.location.hash.split("?q=")[1] || "").trim();
  
  if (!query) {
    container.innerHTML = `<div class="form-card" style="text-align:center;"><p>${t("searchPlaceholder")}</p></div>`;
    return;
  }

  // Multi-type Search query execution
  const results = {
    pages: [],
    documents: [],
    faq: [],
    news: [],
    learning: []
  };

  // 1. Search FAQs Accordion
  cvkDatabase.faqList.forEach(faq => {
    if (faq.titleUk.toLowerCase().includes(query.toLowerCase()) || 
        faq.titleEn.toLowerCase().includes(query.toLowerCase()) ||
        faq.contentUk.toLowerCase().includes(query.toLowerCase()) ||
        faq.contentEn.toLowerCase().includes(query.toLowerCase())) {
      results.faq.push(faq);
    }
  });

  // 2. Search Learning Lessons
  cvkDatabase.learningLessons.forEach(l => {
    if (l.titleUk.toLowerCase().includes(query.toLowerCase()) ||
        l.titleEn.toLowerCase().includes(query.toLowerCase()) ||
        l.contentUk.toLowerCase().includes(query.toLowerCase()) ||
        l.contentEn.toLowerCase().includes(query.toLowerCase())) {
      results.learning.push(l);
    }
  });

  // Simple static documents mapping for matches
  const docs = [
    { titleUk: "Виборчий кодекс України", titleEn: "Electoral Code of Ukraine", type: "Закони / Laws" },
    { titleUk: "Конституція України", titleEn: "Constitution of Ukraine", type: "Закони / Laws" },
    { titleUk: "Постанова ЦВК №103 від 18.05.2020", titleEn: "CEC Resolution No.103", type: "Постанови / Resolutions" }
  ];
  docs.forEach(doc => {
    if (doc.titleUk.toLowerCase().includes(query.toLowerCase()) || doc.titleEn.toLowerCase().includes(query.toLowerCase())) {
      results.documents.push(doc);
    }
  });

  const totalCount = results.faq.length + results.learning.length + results.documents.length;

  container.innerHTML = `
    <h2><i class="fa-solid fa-magnifying-glass"></i> ${state.lang === 'uk' ? 'Результати пошуку' : 'Search Results'}</h2>
    <p style="margin-bottom:24px;">
      ${state.lang === 'uk' ? `Знайдено <strong>${totalCount}</strong> результатів для запиту <em>«${query}»</em>` 
                           : `Found <strong>${totalCount}</strong> matches for query <em>"${query}"</em>`}
    </p>

    ${totalCount === 0 ? `
      <div class="form-card" style="text-align:center; padding:40px;">
        <h4 style="color:var(--danger); margin-bottom:12px;"><i class="fa-solid fa-circle-xmark"></i> ${state.lang === 'uk' ? 'За вашим запитом нічого не знайдено' : 'No matches found'}</h4>
        <p style="margin-bottom:24px;">${state.lang === 'uk' ? 'Спробуйте змінити формулювання або зверніться до AI-помічника.' : 'Please double-check spelling or ask the AI assistant.'}</p>
        <button class="btn btn-primary" id="search-btn-ask-bot"><i class="fa-solid fa-robot"></i> ${t("btnAskAi")}</button>
      </div>
    ` : `
      <div style="display:flex; flex-direction:column; gap:32px;">
        <!-- FAQ MATCHES -->
        ${results.faq.length > 0 ? `
          <div class="form-card" style="margin:0; width:100%; max-width:100%;">
            <h3 style="border-bottom:2px solid var(--accent); padding-bottom:8px; margin-bottom:16px;">
              <i class="fa-solid fa-circle-question"></i> FAQ / Роз'яснення (${results.faq.length})
            </h3>
            <div class="steps-list">
              ${results.faq.map(faq => `
                <a href="#/about-elections" style="text-decoration:none;" class="step-card">
                  <div class="step-info">
                    <span class="step-number">?</span>
                    <div>
                      <strong style="color:var(--primary);">${langVal(faq, "title")}</strong>
                      <p style="font-size:0.85rem; color:var(--text-muted); margin:4px 0 0 0;">${langVal(faq, "content").substring(0, 120)}...</p>
                    </div>
                  </div>
                  <span class="badge badge-success">${faq.category}</span>
                </a>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <!-- LEARNING MATCHES -->
        ${results.learning.length > 0 ? `
          <div class="form-card" style="margin:0; width:100%; max-width:100%;">
            <h3 style="border-bottom:2px solid var(--accent); padding-bottom:8px; margin-bottom:16px;">
              <i class="fa-solid fa-graduation-cap"></i> Навчальна платформа (${results.learning.length})
            </h3>
            <div class="steps-list">
              ${results.learning.map(l => `
                <a href="#/learning-platform" style="text-decoration:none;" class="step-card">
                  <div class="step-info">
                    <span class="step-number"><i class="fa-solid fa-book-open"></i></span>
                    <div>
                      <strong style="color:var(--primary);">${langVal(l, "title")}</strong>
                      <p style="font-size:0.85rem; color:var(--text-muted); margin:4px 0 0 0;">${langVal(l, "content").substring(0, 120)}...</p>
                    </div>
                  </div>
                  <span class="badge badge-warning">${l.duration} ${t("minutes")}</span>
                </a>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <!-- DOCUMENTS MATCHES -->
        ${results.documents.length > 0 ? `
          <div class="form-card" style="margin:0; width:100%; max-width:100%;">
            <h3 style="border-bottom:2px solid var(--accent); padding-bottom:8px; margin-bottom:16px;">
              <i class="fa-solid fa-file-shield"></i> Офіційні документи (${results.documents.length})
            </h3>
            <div class="steps-list">
              ${results.documents.map(d => `
                <a href="#/about-elections" style="text-decoration:none;" class="step-card">
                  <div class="step-info">
                    <span class="step-number"><i class="fa-solid fa-file-pdf"></i></span>
                    <div>
                      <strong style="color:var(--primary);">${state.lang === 'uk' ? d.titleUk : d.titleEn}</strong>
                    </div>
                  </div>
                  <span class="badge badge-success">${d.type}</span>
                </a>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    `}
  `;

  // Bind Ask AI on empty result
  const askBtn = container.querySelector("#search-btn-ask-bot");
  if (askBtn) {
    askBtn.addEventListener("click", () => {
      toggleChatbot(true);
    });
  }
}

// ----------------------------------------------------
// 4. FLOATING AI ASSISTANT CHATBOT (Logic & UI)
// ----------------------------------------------------
function resetChatbot() {
  const stream = document.getElementById("ai-chat-stream");
  const promptsBox = document.getElementById("ai-chat-prompts");
  
  if (!stream || !promptsBox) return;

  // 1. Welcome Message
  stream.innerHTML = `
    <div class="chat-bubble bot">
      ${t("aiGreeting")}
    </div>
  `;

  // 2. Bilingual Quick Prompt Buttons
  promptsBox.innerHTML = `
    <button class="quick-ask-btn" data-query="${t("aiPrompt1")}">${t("aiPrompt1")}</button>
    <button class="quick-ask-btn" data-query="${t("aiPrompt2")}">${t("aiPrompt2")}</button>
    <button class="quick-ask-btn" data-query="${t("aiPrompt3")}">${t("aiPrompt3")}</button>
    <button class="quick-ask-btn" data-query="${t("aiPrompt4")}">${t("aiPrompt4")}</button>
    <button class="quick-ask-btn" data-query="${t("aiPrompt5")}">${t("aiPrompt5")}</button>
  `;

  // Bind quick click handlers
  promptsBox.querySelectorAll(".quick-ask-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerChatbotQuery(btn.dataset.query);
    });
  });
}

function toggleChatbot(open) {
  const win = document.getElementById("ai-chat-window-pane");
  const hint = document.getElementById("ai-chat-hint");
  if (!win) return;

  if (open) {
    win.style.display = "flex";
    if (hint) hint.style.display = "none";
    
    // Auto-scroll chat messages
    const stream = document.getElementById("ai-chat-stream");
    stream.scrollTop = stream.scrollHeight;
  } else {
    win.style.display = "none";
  }
}

function triggerChatbotQuery(text) {
  const stream = document.getElementById("ai-chat-stream");
  if (!stream || !text.trim()) return;

  // 1. Render User Message Bubble
  const userBubble = document.createElement("div");
  userBubble.className = "chat-bubble user";
  userBubble.textContent = text;
  stream.appendChild(userBubble);
  stream.scrollTop = stream.scrollHeight;

  // 2. Render Typing Indicator
  const typingBubble = document.createElement("div");
  typingBubble.className = "chat-bubble bot";
  typingBubble.innerHTML = `
    <div class="typing-dots">
      <span></span><span></span><span></span>
    </div>
  `;
  stream.appendChild(typingBubble);
  stream.scrollTop = stream.scrollHeight;

  // 3. Match Answer and Simulate Typist Delay (1.2s)
  setTimeout(() => {
    typingBubble.remove();
    
    let answerText = "";
    let actionButtons = []; // Array of { label, action, stationId }
    let sourceText = "";

    const query = text.toLowerCase().trim();

    // Policy Protection Filters (Candidates, Parties, Elections Bias Block)
    const polKeywords = ["кандидат", "партія", "голосувати за", "хто кращий", "який кращий", "порошенко", "зеленський", "слуга народу", "опзж", "candidate", "party", "who to vote", "which is better", "zelensky"];
    const isPolQuery = polKeywords.some(keyword => query.includes(keyword));

    // Outside Election Domain filter
    const domainKeywords = ["погода", "рецепт", "кіно", "купити", "weather", "recipe", "movie", "buy", "olx"];
    const isOutsideDomain = domainKeywords.some(keyword => query.includes(keyword));

    if (isPolQuery) {
      answerText = t("aiPolAdviceBlocked");
    } else if (isOutsideDomain) {
      answerText = t("aiOutsideDomain");
    } else {
      // 1. Check City Specific Queries (e.g. "де у Рівному дільниця", "polling stations in Lviv")
      const cityStems = [
        { cityUk: "Рівне", cityEn: "Rivne", stems: ["рівн", "rivn"] },
        { cityUk: "Київ", cityEn: "Kyiv", stems: ["київ", "києв", "kyiv", "kiev"] },
        { cityUk: "Львів", cityEn: "Lviv", stems: ["львів", "львов", "lviv"] },
        { cityUk: "Одеса", cityEn: "Odesa", stems: ["одес", "odes"] },
        { cityUk: "Харків", cityEn: "Kharkiv", stems: ["харк", "khar"] },
        { cityUk: "Дніпро", cityEn: "Dnipro", stems: ["дніпр", "днепр", "dnip"] },
        { cityUk: "Вінниця", cityEn: "Vinnytsia", stems: ["вінниц", "vinn"] },
        { cityUk: "Луцьк", cityEn: "Lutsk", stems: ["луцьк", "luts"] },
        { cityUk: "Житомир", cityEn: "Zhytomyr", stems: ["житом", "zhyt"] },
        { cityUk: "Ужгород", cityEn: "Uzhhorod", stems: ["ужгор", "uzhh"] },
        { cityUk: "Запоріжжя", cityEn: "Zaporizhzhia", stems: ["запорі", "запоро", "zapo"] },
        { cityUk: "Івано-Франківськ", cityEn: "Ivano-Frankivsk", stems: ["івано", "франк", "ivan"] },
        { cityUk: "Кропивницький", cityEn: "Kropyvnytskyi", stems: ["кропив", "krop"] },
        { cityUk: "Луганськ", cityEn: "Luhansk", stems: ["луган", "luha"] },
        { cityUk: "Миколаїв", cityEn: "Mykolaiv", stems: ["микола", "myko"] },
        { cityUk: "Полтава", cityEn: "Poltava", stems: ["полта", "polt"] },
        { cityUk: "Суми", cityEn: "Sumy", stems: ["суми", "сумах", "sumy"] },
        { cityUk: "Тернопіль", cityEn: "Ternopil", stems: ["терно", "tern"] },
        { cityUk: "Херсон", cityEn: "Kherson", stems: ["херсо", "kher"] },
        { cityUk: "Хмельницький", cityEn: "Khmelnytskyi", stems: ["хмель", "khme"] },
        { cityUk: "Черкаси", cityEn: "Cherkasy", stems: ["черка", "cherk"] },
        { cityUk: "Чернівці", cityEn: "Chernivtsi", stems: ["чернів", "cherni"] },
        { cityUk: "Чернігів", cityEn: "Chernihiv", stems: ["черніг", "chernihi"] },
        { cityUk: "Сімферополь", cityEn: "Simferopol", stems: ["сімфе", "simfe"] },
        { cityUk: "Севастополь", cityEn: "Sevastopol", stems: ["севас", "sevas"] }
      ];

      let matchedCity = null;
      for (const c of cityStems) {
        if (c.stems.some(s => query.includes(s))) {
          matchedCity = c;
          break;
        }
      }

      if (matchedCity) {
        const cityStations = cvkDatabase.pollingStations.filter(s => 
          s.city.toLowerCase() === matchedCity.cityUk.toLowerCase() ||
          s.city.toLowerCase() === matchedCity.cityEn.toLowerCase()
        );

        if (cityStations.length > 0) {
          if (state.lang === "uk") {
            let listText = `У місті **${matchedCity.cityUk}** знайдено ${cityStations.length} виборчу дільницю (дільниць):<br>`;
            cityStations.forEach((s, idx) => {
              listText += `<br>**${idx + 1}. Дільниця №${s.number}**<br>📍 Адреса: ${s.address}<br>🏛️ Приміщення: ${s.room}<br>`;
            });
            listText += `<br>Виберіть потрібну дільницю нижче, і я покажу вам детальну інформацію про неї та прокладу зручний маршрут на інтерактивній карті:`;
            answerText = listText;
            sourceText = "Виборчий кодекс України, стаття 19.";
            actionButtons = cityStations.map(s => ({
              label: `🗺️ Показати як пройти до дільниці №${s.number}`,
              action: `station-direct-${s.id}`,
              stationId: s.id
            }));
          } else {
            let listText = `We found ${cityStations.length} polling station(s) in **${matchedCity.cityEn}**:<br>`;
            cityStations.forEach((s, idx) => {
              listText += `<br>**${idx + 1}. Station №${s.number}**<br>📍 Address: ${s.address}<br>🏛️ Room: ${s.room}<br>`;
            });
            listText += `<br>Select a station below to view its details and get an interactive directions route mapped for you:`;
            answerText = listText;
            sourceText = "Electoral Code of Ukraine, Article 19.";
            actionButtons = cityStations.map(s => ({
              label: `🗺️ Show how to get to Station №${s.number}`,
              action: `station-direct-${s.id}`,
              stationId: s.id
            }));
          }
        } else {
          answerText = state.lang === "uk"
            ? `На жаль, ми не знайшли активних дільниць у місті **${matchedCity.cityUk}** у базі даних.`
            : `Unfortunately, we couldn't find any active polling stations in **${matchedCity.cityEn}** in our database.`;
          actionButtons = [{
            label: t("btnFindStation"),
            action: "station"
          }];
        }
      } else {
        // 2. Look up AI triggers database
        const lowerQuery = query.toLowerCase();
        let bestMatch = null;
        let maxMatchLength = 0;

        cvkDatabase.aiKnowledgeBase.forEach(item => {
          item.keywords.forEach(keyword => {
            const lowerKeyword = keyword.toLowerCase();
            // check for word boundaries for short keywords to prevent false positives, 
            // but for longer phrases simple inclusion is often enough.
            const regex = new RegExp(`\\b${lowerKeyword}\\b`, 'i');
            if (lowerQuery.includes(lowerKeyword) || regex.test(lowerQuery)) {
               if (lowerKeyword.length > maxMatchLength) {
                   maxMatchLength = lowerKeyword.length;
                   bestMatch = item;
               }
            }
          });
        });
        const match = bestMatch;

        if (match) {
          answerText = state.lang === "uk" ? match.uk.reply : match.en.reply;
          sourceText = state.lang === "uk" ? match.uk.source : match.en.source;
          const key = state.lang === "uk" ? match.uk.actionBtn : match.en.actionBtn;
          if (key) {
            actionButtons = [{
              label: t(key === "right-check" ? "cardRightCheckTitle" : key === "station" ? "cardStationTitle" : key === "checklist" ? "cardChecklistTitle" : "routeTitle"),
              action: key
            }];
          }
        } else {
          // Fallback default unknown answer
          answerText = state.lang === "uk"
            ? "Я можу допомогти знайти дільницю, перевірити право голосу чи підготувати паспорт. Будь ласка, уточніть питання або зверніться до офіційного органу ведення реєстру на drv.gov.ua."
            : "I can assist you with locating stations, verifying voting rights, or preparing IDs. Please specify your question or visit the official registry body at drv.gov.ua.";
        }
      }
    }

    // Append bot response
    const botBubble = document.createElement("div");
    botBubble.className = "chat-bubble bot";
    botBubble.innerHTML = `
      <p>${answerText}</p>
      ${sourceText ? `<div style="margin-top:8px; font-size:0.75rem; color:var(--text-muted); font-style:italic;"><i class="fa-solid fa-scale-balanced"></i> ${sourceText}</div>` : ""}
      
      <!-- Shortcut Action Buttons Inside Bot Bubble -->
      ${actionButtons && actionButtons.length > 0 ? `
        <div style="margin-top:12px; display:flex; flex-direction:column; gap:8px;">
          ${actionButtons.map(btn => `
            <button class="btn btn-primary chatbot-action-btn" data-action="${btn.action}" ${btn.stationId ? `data-station-id="${btn.stationId}"` : ""} style="padding:6px 12px; font-size:0.75rem; text-align:left;">
              ${btn.label}
            </button>
          `).join("")}
        </div>
      ` : ""}
    `;
    stream.appendChild(botBubble);
    stream.scrollTop = stream.scrollHeight;

    // Bind chatbot internal actions
    botBubble.querySelectorAll(".chatbot-action-btn").forEach(actionBtn => {
      actionBtn.addEventListener("click", () => {
        toggleChatbot(false);
        const action = actionBtn.dataset.action;
        if (action === "right-check") window.location.hash = "#/voting-right-check";
        else if (action === "station") window.location.hash = "#/polling-station";
        else if (action === "checklist") window.location.hash = "#/checklist";
        else if (action === "route") window.location.hash = "#/route";
        else if (action.startsWith("station-direct-")) {
          const stationId = actionBtn.dataset.stationId || action.replace("station-direct-", "");
          state.pendingStationSelect = stationId;
          
          // Navigate to polling station page
          window.location.hash = "#/polling-station";
          
          // If already on the page, manually trigger routing check or force redraw to ensure Leaflet renders
          if (window.location.hash === "#/polling-station") {
            handleRouting();
          }
        }
      });
    });

  }, 1200);
}

// ----------------------------------------------------
// 5. GLOBAL EVENT HANDLERS & LISTENERS
// ----------------------------------------------------
function initGlobalEvents() {
  // Topbar testmode alert
  const topAlert = document.getElementById("top-alert-trigger");
  const tooltip = document.getElementById("top-alert-tooltip");
  if (topAlert && tooltip) {
    topAlert.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = tooltip.style.display === "block";
      tooltip.style.display = open ? "none" : "block";
    });
    
    document.addEventListener("click", () => {
      tooltip.style.display = "none";
    });
  }

  // Language selectors
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const newLang = btn.dataset.lang;
      if (newLang !== state.lang) {
        state.lang = newLang;
        translateLayout();
        handleRouting();
        resetChatbot();
      }
    });
  });

  // Main header search
  const searchInput = document.getElementById("site-search-input");
  const searchBtn = document.getElementById("site-search-btn");

  const runSearch = () => {
    const q = searchInput.value.trim();
    if (!q) return;
    window.location.hash = "#/search?q=" + encodeURIComponent(q);
    searchInput.value = "";
  };

  if (searchInput && searchBtn) {
    searchBtn.addEventListener("click", runSearch);
    searchInput.addEventListener("keyup", (e) => {
      if (e.key === "Enter") runSearch();
    });
  }

  // Mobile menu burger toggle
  const burger = document.getElementById("burger-menu-btn");
  const menu = document.getElementById("main-nav-menu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.contains("active");
      menu.classList.toggle("active", !open);
      burger.setAttribute("aria-expanded", !open);
    });
  }

  // Accessibility Floating Toggle Actions
  const accToggleBtn = document.getElementById("btn-toggle-accessibility");
  if (accToggleBtn) {
    accToggleBtn.addEventListener("click", () => {
      state.accMode = !state.accMode;
      applyAccessibilitySettings();
    });
  }

  // Accessibility Panel internal controls
  document.getElementById("acc-btn-inc").addEventListener("click", () => {
    if (state.accFontScale < 3) {
      document.documentElement.classList.remove("font-scale-" + state.accFontScale);
      state.accFontScale++;
      document.documentElement.classList.add("font-scale-" + state.accFontScale);
      applyAccessibilitySettings();
    }
  });

  document.getElementById("acc-btn-dec").addEventListener("click", () => {
    if (state.accFontScale > 1) {
      document.documentElement.classList.remove("font-scale-" + state.accFontScale);
      state.accFontScale--;
      document.documentElement.classList.add("font-scale-" + state.accFontScale);
      applyAccessibilitySettings();
    }
  });

  document.getElementById("acc-btn-contrast").addEventListener("click", () => {
    state.accContrast = !state.accContrast;
    applyAccessibilitySettings();
  });

  document.getElementById("acc-btn-speak").addEventListener("click", () => {
    state.accSpeakEnabled = true;
    applyAccessibilitySettings();
    speakText(document.getElementById("app-viewport").textContent);
  });

  document.getElementById("acc-btn-speak-stop").addEventListener("click", () => {
    stopSpeaking();
  });

  document.getElementById("acc-btn-reset").addEventListener("click", () => {
    state.accFontScale = 1;
    state.accContrast = false;
    state.accSpeakEnabled = false;
    state.accMode = false;
    stopSpeaking();
    applyAccessibilitySettings();
  });

  // AI Chatbot widget launcher triggers
  const chatLauncher = document.getElementById("ai-btn-launcher");
  const chatClose = document.getElementById("ai-chat-close-btn");
  const chatForm = document.getElementById("ai-chat-form");
  const chatTextInput = document.getElementById("ai-chat-text-input");

  if (chatLauncher) {
    chatLauncher.addEventListener("click", () => {
      const pane = document.getElementById("ai-chat-window-pane");
      const open = pane.style.display === "flex";
      toggleChatbot(!open);
    });
  }

  if (chatClose) {
    chatClose.addEventListener("click", () => {
      toggleChatbot(false);
    });
  }

  if (chatForm && chatTextInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const txt = chatTextInput.value.trim();
      if (!txt) return;
      triggerChatbotQuery(txt);
      chatTextInput.value = "";
    });
  }
}

// Language Value Evaluator Helpers
function langVal(obj, prefix) {
  // returns obj.titleUk or obj.titleEn depending on state.lang
  const key = prefix + (state.lang === "uk" ? "Uk" : "En");
  return obj[key] || "";
}

// ----------------------------------------------------
// 6. GLOBAL UI HELPERS (TOAST & MODAL)
// ----------------------------------------------------
window.showToast = (message, type = "success") => {
  let toast = document.getElementById("global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-toast";
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--${type === 'success' ? 'success' : type === 'danger' ? 'danger' : 'accent'});
      color: #fff;
      padding: 12px 24px;
      border-radius: 50px;
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10001;
      animation: slideUp 0.3s ease-out;
      display: flex;
      align-items: center;
      gap: 8px;
    `;
    document.body.appendChild(toast);
  }
  const icon = type === 'success' ? 'fa-circle-check' : type === 'danger' ? 'fa-circle-exclamation' : 'fa-info-circle';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> ${message}`;
  toast.style.display = "flex";
  
  if (window.toastTimeout) clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
};

window.showModal = (title, content, onConfirm = null, isPrompt = false, placeholder = "") => {
  let modalOverlay = document.getElementById("global-modal-overlay");
  if (!modalOverlay) {
    modalOverlay = document.createElement("div");
    modalOverlay.id = "global-modal-overlay";
    modalOverlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.6); z-index: 10005; display: none;
      align-items: center; justify-content: center; backdrop-filter: blur(4px);
    `;
    
    const modalBox = document.createElement("div");
    modalBox.id = "global-modal-box";
    modalBox.className = "form-card";
    modalBox.style.cssText = `
      background: #fff; border-radius: 12px; padding: 24px; max-width: 400px; width: 90%;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2); text-align: center;
    `;
    
    modalOverlay.appendChild(modalBox);
    document.body.appendChild(modalOverlay);
  }
  
  const modalBox = document.getElementById("global-modal-box");
  modalOverlay.style.display = "flex";
  
  let bodyHtml = `<h3 style="margin-bottom:12px;">${title}</h3><p style="margin-bottom:20px;">${content}</p>`;
  if (isPrompt) {
    bodyHtml += `<input type="text" id="global-modal-input" class="form-input" placeholder="${placeholder}" style="margin-bottom:20px; width:100%;">`;
  }
  
  bodyHtml += `<div style="display:flex; justify-content:center; gap:12px;">
    <button class="btn btn-secondary" id="global-modal-cancel">Скасувати</button>
    <button class="btn btn-primary" id="global-modal-confirm">Підтвердити</button>
  </div>`;
  
  modalBox.innerHTML = bodyHtml;
  
  const btnCancel = document.getElementById("global-modal-cancel");
  const btnConfirm = document.getElementById("global-modal-confirm");
  
  btnCancel.onclick = () => { modalOverlay.style.display = "none"; };
  btnConfirm.onclick = () => {
    modalOverlay.style.display = "none";
    if (onConfirm) {
      if (isPrompt) {
        onConfirm(document.getElementById("global-modal-input").value.trim());
      } else {
        onConfirm();
      }
    }
  };
};
