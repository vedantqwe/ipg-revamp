/* ============================================================
   IPG REVAMP — Main entry point
   Imports and initialises all JS modules.
   ============================================================ */

import { initCursor   } from './cursor.js';
import { initHeroCanvas } from './canvas.js';
import { initNav      } from './nav.js';
import { initReveals  } from './reveal.js';
import { initCounters } from './counter.js';
import { initParallax } from './parallax.js';
import { initLang     } from './lang.js';

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initHeroCanvas();
  initNav();
  initReveals();
  initCounters();
  initParallax();
  initLang();
});
