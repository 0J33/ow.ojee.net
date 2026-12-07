/* ═══════════════════════════════════════════════════════════════════════════
   Board furniture shared by /rank/ and /aim/: the page title set as
   split-flap cells, and the board clock in the site bar. Nothing here holds
   data; both pages work the same without it.
   ═══════════════════════════════════════════════════════════════════════════ */

/* Title → one flap per letter. The h1 keeps its words for assistive tech;
   the cells are presentation only. The glyphs turn over once per page load
   (CSS, .flapping); reduced motion skips the turn entirely. */
function setTitleFlaps() {
  const h1 = document.querySelector('.headerTitle');
  if (!h1 || h1.dataset.flaps) return;
  const text = h1.textContent.trim();
  h1.dataset.flaps = '1';
  h1.setAttribute('aria-label', text);
  h1.textContent = '';
  let i = 0;
  for (const ch of text) {
    const cell = document.createElement('span');
    cell.setAttribute('aria-hidden', 'true');
    if (ch === ' ') {
      cell.className = 'flapChar space';
    } else {
      cell.className = 'flapChar';
      const glyph = document.createElement('span');
      glyph.className = 'flapGlyph';
      glyph.style.setProperty('--i', String(i++));
      glyph.textContent = ch;
      cell.appendChild(glyph);
    }
    h1.appendChild(cell);
  }
  h1.classList.add('flapping');
  // Drop the class once the last glyph has landed, so a later re-layout can
  // never replay it.
  setTimeout(() => h1.classList.remove('flapping'), 80 + i * 34 + 400);
}

/* Board clock: local HH:MM, ticked on the minute (not every second — a
   seconds counter would be motion with no information in it). */
function startClock() {
  const host = document.querySelector('.siteClock');
  if (!host) return;
  const draw = () => {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    host.innerHTML =
      `<span class="clockCell">${hh[0]}</span><span class="clockCell">${hh[1]}</span>` +
      `<span class="clockSep">:</span>` +
      `<span class="clockCell">${mm[0]}</span><span class="clockCell">${mm[1]}</span>`;
    host.setAttribute('datetime', `${hh}:${mm}`);
    host.setAttribute('aria-label', `Local time ${hh}:${mm}`);
    setTimeout(draw, 60_000 - (Date.now() % 60_000) + 50);
  };
  draw();
}

setTitleFlaps();
startClock();
