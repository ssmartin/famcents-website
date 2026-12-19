// Support page: every question (<details id="…">) has the same id in all languages, so a link like
// getourcents.app/support/#goals opens that question, in any language. Opening a question shows its link in the address
// bar, and each question gets a link button that copies it.
(function () {
  const TEXT = {
    en: ['Copy a link to this question', 'Link copied'],
    de: ['Link zu dieser Frage kopieren', 'Link kopiert'],
    ro: ['Copiază linkul acestei întrebări', 'Link copiat'],
    es: ['Copiar el enlace a esta pregunta', 'Enlace copiado'],
    fr: ['Copier le lien vers cette question', 'Lien copié'],
    pt: ['Copiar o link desta pergunta', 'Link copiado'],
    it: ['Copia il link a questa domanda', 'Link copiato'],
    hu: ['A kérdés linkjének másolása', 'Link másolva'],
  };
  const [label, copied] = TEXT[document.documentElement.lang] || TEXT.en;
  const ICON =
    '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';

  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const question = id && document.getElementById(id);
    if (!question || question.tagName !== 'DETAILS') return;
    question.open = true;
    question.scrollIntoView({ block: 'start' });
  }

  document.querySelectorAll('details[id]').forEach((question) => {
    const link = document.createElement('a');
    link.className = 'q-link';
    link.href = '#' + question.id;
    link.title = label;
    link.setAttribute('aria-label', label);
    link.innerHTML = ICON;
    link.addEventListener('click', (e) => {
      // Inside <summary>: without this the click would also open or close the question.
      e.preventDefault();
      question.open = true;
      history.replaceState(null, '', '#' + question.id);
      const show = () => {
        link.dataset.copied = copied;
        setTimeout(() => delete link.dataset.copied, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(show, show);
      else show();
    });
    question.querySelector('summary').appendChild(link);
    // Opening a question puts its link in the address bar (to copy or share from there); closing it takes it away.
    question.addEventListener('toggle', () => {
      if (question.open) history.replaceState(null, '', '#' + question.id);
      else if (location.hash === '#' + question.id) history.replaceState(null, '', location.pathname);
    });
  });

  openFromHash();
  window.addEventListener('hashchange', openFromHash);
})();
