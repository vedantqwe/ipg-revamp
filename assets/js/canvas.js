/* ============================================================
   IPG REVAMP — Hero Canvas: Fluid Particle Flow
   Particles move left-to-right with sinusoidal y-drift,
   simulating pressurized fluid in motion.
   ~8% are kinetic orange; the rest are precision blue.
   ============================================================ */

export function initHeroCanvas() {
  const cvs = document.getElementById('hero-canvas');
  if (!cvs) return;

  const ctx = cvs.getContext('2d');
  const N   = 180;

  function resize() {
    cvs.width  = window.innerWidth;
    cvs.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const pts = Array.from({ length: N }, (_, i) => ({
    x:      Math.random() * cvs.width,
    y:      Math.random() * cvs.height,
    vx:     0.18 + Math.random() * 0.42,
    sz:     Math.random() * 1.1 + 0.3,
    op:     Math.random() * 0.18 + 0.04,
    t:      Math.random() * Math.PI * 2,
    acc:    0.003 + Math.random() * 0.002,
    orange: i < N * 0.08,          // ~8% kinetic accent
  }));

  function frame() {
    ctx.clearRect(0, 0, cvs.width, cvs.height);

    pts.forEach(p => {
      p.t  += p.acc;
      const vy = Math.sin(p.t) * 0.12;
      p.x  += p.vx;
      p.y  += vy;

      if (p.x > cvs.width  + 4) { p.x = -4; p.y = Math.random() * cvs.height; }
      if (p.y > cvs.height + 4) p.y = -4;
      if (p.y < -4)              p.y = cvs.height + 4;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2);
      ctx.fillStyle = p.orange
        ? `rgba(232, 77, 26, ${p.op})`
        : `rgba(75, 141, 184, ${p.op})`;
      ctx.fill();
    });

    requestAnimationFrame(frame);
  }
  frame();
}
