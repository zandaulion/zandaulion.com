// Light/dark theme shared by every page. With no saved choice the page follows
// the system setting; a choice that matches the system is forgotten so it keeps
// following it. Pages apply a saved choice early with a tiny inline script too.
(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') root.setAttribute('data-scheme', saved);
  } catch (error) { /* Storage may be blocked. */ }
  const isDark = () => {
    const chosen = root.getAttribute('data-scheme');
    return chosen ? chosen === 'dark' : system.matches;
  };
  const sync = () => {
    const dark = isDark();
    document.querySelectorAll('.theme-toggle').forEach(button => button.setAttribute('aria-pressed', String(dark)));
    if (root.hasAttribute('data-scheme')) {
      document.querySelectorAll('meta[name="theme-color"]').forEach(meta => meta.setAttribute('content', dark ? '#1e1c18' : '#f7f5ee'));
    }
  };
  const wire = () => {
    document.querySelectorAll('.theme-toggle').forEach(button => {
      if (button.dataset.wired) return;
      button.dataset.wired = 'true';
      button.addEventListener('click', () => {
        const next = isDark() ? 'light' : 'dark';
        try {
          if ((next === 'dark') === system.matches) localStorage.removeItem('theme');
          else localStorage.setItem('theme', next);
        } catch (error) { /* The choice lasts for this page. */ }
        root.setAttribute('data-scheme', next);
        sync();
      });
      button.hidden = false;
    });
    sync();
  };
  system.addEventListener('change', sync);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
  window.ZandaulionTheme = {wire};
})();
