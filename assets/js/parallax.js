/* ============================================================
   IPG REVAMP — Hero parallax
   Hero inner content drifts up and fades as user scrolls.
   ============================================================ */

export function initParallax() {
  const inner = document.querySelector('.hero-inner');
  if (!inner) return;

  const update = () => {
    const sc = window.scrollY;
    if (sc < window.innerHeight) {
      inner.style.transform = `translateY(${sc * 0.28}px)`;
      inner.style.opacity   = String(Math.max(0, 1 - sc / (window.innerHeight * 0.65)));
    }
  };

  window.addEventListener('scroll', update, { passive: true });
}
