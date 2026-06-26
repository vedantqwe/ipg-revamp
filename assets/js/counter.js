/* ============================================================
   IPG REVAMP — Animated stat counters
   Add data-t="<number>" to a .ctr element to animate it.
   ============================================================ */

export function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        run(e.target, +e.target.dataset.t);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.ctr').forEach(el => obs.observe(el));
}

function run(el, target) {
  let v = 0;
  const step = target / (1800 / 16); // ~1.8 s duration at 60 fps
  (function tick() {
    v = Math.min(v + step, target);
    el.textContent = Math.floor(v);
    if (v < target) requestAnimationFrame(tick);
    else el.textContent = target;
  })();
}
