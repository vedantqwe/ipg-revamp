/* ============================================================
   IPG REVAMP — Navigation: scroll state + mega menu
   ============================================================ */

export function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  /* ── Scroll class ──────────────────────────────────────────── */
  const toggleScrolled = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });

  /* ── Mega menu hover management ────────────────────────────── *
   *  Problem: Moving mouse from the nav <li> downward to the    *
   *  mega menu briefly exits the <li> bounds and would fire     *
   *  mouseleave before the mouse reaches the dropdown.          *
   *  Solution: 200ms grace-period before closing — enough time  *
   *  to reach the mega menu without a perceptible delay.        *
   * ─────────────────────────────────────────────────────────── */
  const megaItems = nav.querySelectorAll('.has-mega');
  let closeTimer = null;
  let activeMenu = null;
  let activeItem = null;

  function openMenu(item) {
    clearTimeout(closeTimer);
    const menuId = 'mega-' + item.dataset.mega;
    const menu = document.getElementById(menuId);
    if (!menu) return;

    if (activeMenu && activeMenu !== menu) {
      activeMenu.classList.remove('open');
      if (activeItem) activeItem.classList.remove('open');
    }

    menu.classList.add('open');
    item.classList.add('open');
    activeMenu = menu;
    activeItem = item;
  }

  function scheduleClose() {
    closeTimer = setTimeout(() => {
      if (activeMenu) { activeMenu.classList.remove('open'); activeMenu = null; }
      if (activeItem) { activeItem.classList.remove('open'); activeItem = null; }
    }, 200);
  }

  megaItems.forEach(item => {
    item.addEventListener('mouseenter', () => openMenu(item));
    item.addEventListener('mouseleave', scheduleClose);
  });

  nav.querySelectorAll('.mega-menu').forEach(menu => {
    menu.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    menu.addEventListener('mouseleave', scheduleClose);
  });

  /* Close on outside click */
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav')) {
      if (activeMenu) { activeMenu.classList.remove('open'); activeMenu = null; }
      if (activeItem) { activeItem.classList.remove('open'); activeItem = null; }
    }
  });

  /* Close on Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (activeMenu) { activeMenu.classList.remove('open'); activeMenu = null; }
      if (activeItem) { activeItem.classList.remove('open'); activeItem = null; }
    }
  });
}
