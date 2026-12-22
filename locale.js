// Settles the page language before any other script reads ?lang=.
// Order: the address, then the visitor's last choice, then the browser's language list.
(() => {
  const key = 'wisam-portfolio-lang';
  const known = v => v === 'id' || v === 'en';
  const url = new URL(location.href);
  let lang = url.searchParams.get('lang');
  if (!known(lang)) {
    try { lang = localStorage.getItem(key); } catch { lang = null; }
    if (!known(lang)) {
      const first = (navigator.languages || [navigator.language || ''])
        .map(l => l.toLowerCase().split('-')[0]).find(l => ['id', 'in', 'en'].includes(l));
      lang = first === 'id' || first === 'in' ? 'id' : 'en';
    }
    url.searchParams.set('lang', lang);
    history.replaceState(history.state, '', url);
  }
  document.documentElement.lang = lang;
  window.rememberLanguage = v => { try { localStorage.setItem(key, v); } catch { /* private mode */ } };
  rememberLanguage(lang);

  // The HTML carries the English text. Swap marked text as it is parsed, so Indonesian visitors never see it flash.
  if (lang === 'id') {
    const parsed = el => { for (let n = el; n && n !== document.body; n = n.parentNode) if (n.nextSibling) return true; return false; };
    const swap = () => document.querySelectorAll('[data-id]').forEach(el => {
      if (el.textContent !== el.dataset.id && parsed(el)) el.textContent = el.dataset.id;
    });
    const watch = new MutationObserver(swap);
    watch.observe(document.documentElement, {childList: true, subtree: true});
    addEventListener('DOMContentLoaded', () => watch.disconnect(), {once: true});
  }

  // Case studies build their first screen in script. Hold the paint until it is ready (data-wait on this script tag).
  if (document.currentScript.hasAttribute('data-wait')) {
    const hold = document.createElement('style');
    hold.textContent = 'body{visibility:hidden}';
    document.head.append(hold);
    addEventListener('DOMContentLoaded', () => hold.remove(), {once: true});
    setTimeout(() => hold.remove(), 3000);
  }
})();
