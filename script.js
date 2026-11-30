/* ==========================================================================
   Open Day Interactive Features — I.I.S. "Ernesto Balducci"
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initTrackTabs();
  initScheduleTabs();
  initLedMatrix();
});

/* --------------------------------------------------------------------------
   1. Mobile Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   2. Track Comparison Tabs (Elettronica vs Informatica)
   -------------------------------------------------------------------------- */
function initTrackTabs() {
  const tabs = document.querySelectorAll(".track-tab");
  const cards = document.querySelectorAll("[data-track-card]");
  const grid = document.getElementById("tracksGrid");
  if (!tabs.length || !cards.length || !grid) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.track;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (target === "all") {
        grid.classList.remove("single-view");
        cards.forEach((card) => card.classList.remove("hidden"));
      } else {
        grid.classList.add("single-view");
        cards.forEach((card) => {
          card.classList.toggle("hidden", card.dataset.trackCard !== target);
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. Quadri Orari Tabs
   -------------------------------------------------------------------------- */
function initScheduleTabs() {
  const tabs = document.querySelectorAll(".schedule-tab");
  const panels = document.querySelectorAll("[data-schedule-panel]");
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.schedule;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      panels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.schedulePanel === target);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Astro Pi 8x8 Sense HAT Interactive LED Matrix Simulator
   -------------------------------------------------------------------------- */
function initLedMatrix() {
  const matrixEl = document.getElementById("ledMatrix");
  const presetBtns = document.querySelectorAll(".sim-btn");
  if (!matrixEl) return;

  // Color key: 0=off, b=blue, r=red, g=gold, v=green
  const presets = {
    rocket: [
      "000rr000",
      "00rbbr00",
      "00rbbr00",
      "0rbbbbr0",
      "0rbbbbr0",
      "r0rrrr0r",
      "00g00g00",
      "0g0gg0g0"
    ],
    heart: [
      "00000000",
      "0rr00rr0",
      "rrrrrrrr",
      "rrrrrrrr",
      "0rrrrrr0",
      "00rrrr00",
      "000rr000",
      "00000000"
    ],
    robot: [
      "000bb000",
      "0bbbbbb0",
      "b0gbbg0b",
      "bbbbbbbb",
      "0bvvvvb0",
      "0bbbbbb0",
      "0b0000b0",
      "bb0000bb"
    ],
    clear: Array(8).fill("00000000")
  };

  const colorMap = {
    b: "on-blue",
    r: "on-red",
    g: "on-gold",
    v: "on-green"
  };

  const cells = [];

  for (let i = 0; i < 64; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "led-cell";
    cell.setAttribute("aria-label", `LED ${Math.floor(i / 8) + 1}-${(i % 8) + 1}`);
    cell.addEventListener("click", () => {
      if (
        cell.classList.contains("on-blue") ||
        cell.classList.contains("on-red") ||
        cell.classList.contains("on-gold") ||
        cell.classList.contains("on-green")
      ) {
        cell.className = "led-cell";
      } else {
        cell.classList.add("on-blue");
      }
    });
    matrixEl.appendChild(cell);
    cells.push(cell);
  }

  function applyPreset(name) {
    const pattern = presets[name] || presets.clear;
    pattern.forEach((row, rIdx) => {
      for (let cIdx = 0; cIdx < 8; cIdx++) {
        const idx = rIdx * 8 + cIdx;
        const ch = row[cIdx];
        cells[idx].className = "led-cell";
        if (colorMap[ch]) {
          cells[idx].classList.add(colorMap[ch]);
        }
      }
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyPreset(btn.dataset.preset);
    });
  });

  applyPreset("rocket");
}
