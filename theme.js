// Load the same palette before paint on every entry point, including deep links.
(() => {
  const html = document.documentElement;
  const key = 'wisam-portfolio-theme';
  const moon = '<path d="M21 14A9.2 9.2 0 0 1 10 3a9 9 0 1 0 11 11Z"/>';
  const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>';
  function saved() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function paint() {
    const dark = html.dataset.theme !== 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#080d19' : '#f9fafc';
    const button = document.querySelector('#opening-theme, .theme-toggle');
    if (!button) return;
    button.title = html.lang === 'id'
      ? (dark ? 'Gunakan tema terang' : 'Gunakan tema gelap')
      : (dark ? 'Switch to light mode' : 'Switch to dark mode');
    button.setAttribute('aria-label', button.title);
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (dark ? sun : moon) + '</svg>';
  }
  function apply(mode) {
    html.dataset.theme = mode === 'light' ? 'light' : 'dark';
    paint();
  }
  apply(saved());
  document.addEventListener('DOMContentLoaded', () => {
    const row = document.querySelector('#topbar .case-row');
    if (row) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'theme-toggle';
      row.append(button);
    }
    paint();
    new MutationObserver(paint).observe(html, { attributes:true, attributeFilter:['lang'] });
    // Storebook rebuilds its masthead after filtering or navigating.
    const shell = document.getElementById('shell');
    if (shell) new MutationObserver(paint).observe(shell, { childList:true });
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#opening-theme, .theme-toggle')) return;
    apply(html.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem(key, html.dataset.theme); } catch {}
  });
  addEventListener('storage', e => { if (e.key === key) apply(e.newValue); });
  addEventListener('pageshow', e => { if (e.persisted && saved()) apply(saved()); });
})();
