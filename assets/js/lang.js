/* ============================================================
   IPG REVAMP — Language Switcher (NL / EN)
   Uses data-nl attributes for Dutch translations.
   English text is the default DOM content.
   ============================================================ */

export function initLang() {
  const langBtns = document.querySelectorAll('.lang-btn');
  if (!langBtns.length) return;

  // Collect all bilingual elements once on load
  const nlEls = document.querySelectorAll('[data-nl]');

  // Cache the English text from DOM before any mutation
  nlEls.forEach(el => {
    if (!el.dataset.en) {
      el.dataset.en = el.textContent;
    }
  });

  const stored = localStorage.getItem('ipg-lang') || 'en';

  function applyLang(lang) {
    document.documentElement.lang = lang === 'nl' ? 'nl' : 'en';
    localStorage.setItem('ipg-lang', lang);

    nlEls.forEach(el => {
      const text = lang === 'nl' ? el.dataset.nl : el.dataset.en;
      if (text !== undefined) el.textContent = text;
    });

    langBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.langTarget === lang);
    });
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.langTarget));
  });

  // Initialise on load
  applyLang(stored);
}
