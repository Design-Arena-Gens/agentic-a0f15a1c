// Punjab Study Hub ? small enhancements
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

  const themeToggle = document.getElementById('themeToggle');
  const persisted = localStorage.getItem('psh-theme') || 'dark';
  if (persisted === 'light') document.documentElement.classList.add('light');

  function setTheme(next) {
    document.documentElement.classList.toggle('light', next === 'light');
    localStorage.setItem('psh-theme', next);
  }
  themeToggle?.addEventListener('click', () => {
    const isLight = document.documentElement.classList.contains('light');
    setTheme(isLight ? 'dark' : 'light');
  });

  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenu?.addEventListener('click', () => {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    const shown = getComputedStyle(nav).display !== 'none';
    nav.style.display = shown ? 'none' : 'flex';
  });

  // Simple search that filters cards by data-tags and text
  const input = document.getElementById('quickSearch');
  const filterables = Array.from(document.querySelectorAll('#classGrid .card, #resourceGrid .card'));
  input?.addEventListener('input', (e) => {
    const q = (e.target.value || '').toLowerCase().trim();
    filterables.forEach((el) => {
      const text = (el.textContent || '').toLowerCase();
      const tags = (el.getAttribute('data-tags') || '').toLowerCase();
      const match = q.length === 0 || text.includes(q) || tags.includes(q);
      el.style.display = match ? '' : 'none';
    });
  });
})();
