/* ============================================================
   IPG REVAMP — Custom Cursor
   Dot follows mouse instantly; ring lags behind with lerp.
   ============================================================ */

export function initCursor() {
  const dot  = document.getElementById('cur');
  const ring = document.getElementById('cur-r');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function loop() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  })();
}
