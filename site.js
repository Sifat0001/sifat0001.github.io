(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme');
  const apply = value => {
    root.dataset.theme = value;
    theme.setAttribute('aria-label', value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    theme.innerHTML = value === 'dark' ? '<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.6" fill="none"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>' : '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.8 14.5A9 9 0 0 1 9.5 3.2 9 9 0 1 0 20.8 14.5Z"/></svg>';
  };
  let saved; try { saved = localStorage.getItem('sifat-theme'); } catch (_) {}
  apply(saved === 'dark' || saved === 'light' ? saved : 'light');
  theme.addEventListener('click', () => { const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; apply(next); try { localStorage.setItem('sifat-theme', next); } catch (_) {} });
  const menu = document.querySelector('#menu'); const nav = document.querySelector('#navigation');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); };
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const buttons = [...document.querySelectorAll('[data-filter]')]; const search = document.querySelector('#pub-search'); const publications = [...document.querySelectorAll('.pub')]; let kind = 'all';
  const filter = () => { const query = search.value.toLowerCase().trim(); let count = 0; publications.forEach(p => { const match = (kind === 'all' || p.dataset.kind === kind) && p.textContent.toLowerCase().includes(query); p.hidden = !match; if(match) count++; }); document.querySelector('#no-results').hidden = count !== 0; };
  buttons.forEach(b => b.addEventListener('click', () => { kind = b.dataset.filter; buttons.forEach(other => other.setAttribute('aria-pressed', String(other === b))); filter(); }));
  search.addEventListener('input', filter);
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
