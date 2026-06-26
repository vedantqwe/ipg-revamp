/* ============================================================
   IPG REVAMP — Scroll-triggered reveals
   Elements with .rv get .vis when they enter the viewport.
   Process steps (.p-step) stagger in sequence.
   ============================================================ */

export function initReveals() {
  // General reveals
  const rvObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        rvObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.13, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

  // Process steps — staggered cascade
  const stObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.p-step').forEach((s, i) =>
          setTimeout(() => s.classList.add('vis'), i * 130)
        );
        stObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  const proc = document.querySelector('.process-steps');
  if (proc) stObs.observe(proc);
}
