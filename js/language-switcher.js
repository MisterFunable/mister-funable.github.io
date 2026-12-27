// Language of the page: 'en', 'jp' or 'es'. Texts are in data-lang-* attributes.
const LANGUAGES = ['en', 'jp', 'es'];
// The code browsers and screen readers know. "jp" is a country, not a language.
const HTML_LANG = { en: 'en', jp: 'ja', es: 'es' };

function savedLanguage() {
  const saved = localStorage.getItem('preferredLanguage');
  if (saved === 'cl') return 'es';
  return LANGUAGES.includes(saved) ? saved : 'en';
}

// Translate one part of the page. Components call this after they are inserted.
function applyLanguage(root = document, lang = savedLanguage()) {
  root.querySelectorAll('[data-lang-en]').forEach((element) => {
    const text = element.getAttribute(`data-lang-${lang}`) || element.getAttribute('data-lang-en');
    if (text) element.textContent = text;
  });
  LANGUAGES.forEach((code) => {
    [`lang-${code}`, `mobile-lang-${code}`].forEach((id) => {
      const button = document.getElementById(id);
      if (!button) return;
      button.classList.toggle('active', code === lang);
      button.setAttribute('aria-pressed', String(code === lang));
    });
  });
}

function changeLanguage(lang) {
  if (!LANGUAGES.includes(lang)) lang = 'en';
  localStorage.setItem('preferredLanguage', lang);
  document.documentElement.lang = HTML_LANG[lang];
  applyLanguage(document, lang);
  window.dispatchEvent(new CustomEvent('language-changed', { detail: { lang } }));
}

// Called by navbar-loader.js once the flag buttons are on the page.
function initializeLanguageSwitcher() {
  LANGUAGES.forEach((code) => {
    const button = document.getElementById(`lang-${code}`);
    if (button) button.onclick = () => changeLanguage(code);
  });
  changeLanguage(savedLanguage());
}

document.addEventListener('DOMContentLoaded', () => changeLanguage(savedLanguage()));
