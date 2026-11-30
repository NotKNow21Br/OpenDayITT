/* ==========================================================================
   Open Day Interactive Features — I.I.S. "Ernesto Balducci"
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initTrackTabs();
  initScheduleTabs();
  initQuiz();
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
   4. Mini-Quiz Orientamento per Studenti delle Medie
   -------------------------------------------------------------------------- */
function initQuiz() {
  const quizContent = document.getElementById("quizContent");
  const progressBar = document.getElementById("quizProgressBar");
  if (!quizContent || !progressBar) return;

  const questions = [
    {
      question: "Hai davanti un braccio robotico fermo sul banco: cosa ti attira di più fare per prima cosa?",
      options: [
        { label: "Collegare i motorini, i sensori e i cavi per farlo muovere fisicamente", track: "elettronica" },
        { label: "Scrivere il programma al computer per decidere le sue mosse intelligenti", track: "informatica" }
      ]
    },
    {
      question: "Nel laboratorio FABLAB con stampanti 3D e taglio laser, cosa vorresti creare?",
      options: [
        { label: "Il telaio meccanico e il guscio su misura per una scheda elettronica e i suoi LED", track: "elettronica" },
        { label: "Un sistema connesso via Wi-Fi o app web che invia dati al telefono o al PC", track: "informatica" }
      ]
    },
    {
      question: "Se partecipi al progetto spaziale Astro Pi sulla ISS, quale ruolo scegli?",
      options: [
        { label: "Capire come funzionano giroscopio, magnetometro e sensori hardware a bordo", track: "elettronica" },
        { label: "Scrivere il codice Python per analizzare le foto della Terra e i dati raccolti", track: "informatica" }
      ]
    },
    {
      question: "Come ti immagini il tuo lavoro futuro o il percorso universitario?",
      options: [
        { label: "Progettare dispositivi automatici, circuiti, droni, robotica hardware o Ingegneria Elettronica", track: "elettronica" },
        { label: "Sviluppare software, videogiochi, siti web, reti informatiche o Ingegneria Informatica", track: "informatica" }
      ]
    }
  ];

  let currentStep = 0;
  const scores = { elettronica: 0, informatica: 0 };

  function renderQuestion() {
    const q = questions[currentStep];
    const progress = ((currentStep + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    quizContent.innerHTML = `
      <div class="quiz-step-label">Domanda ${currentStep + 1} di ${questions.length}</div>
      <h3 class="quiz-question">${q.question}</h3>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) =>
              `<button type="button" class="quiz-option" data-option-idx="${idx}">${opt.label}</button>`
          )
          .join("")}
      </div>
    `;

    quizContent.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = q.options[Number(btn.dataset.optionIdx)];
        scores[chosen.track] += 1;
        currentStep += 1;

        if (currentStep < questions.length) {
          renderQuestion();
        } else {
          renderResult();
        }
      });
    });
  }

  function renderResult() {
    progressBar.style.width = "100%";

    let badge = "Profilo Equilibrato";
    let title = "Ti piacciono entrambi gli indirizzi!";
    let description =
      "Hai una curiosità completa per hardware e software. Ricorda che entrambi gli indirizzi includono Robotica e Stampa 3D, e il Balducci garantisce massima flessibilità per riorientarsi se cambi idea!";
    let targetSchedule = "biennio";

    if (scores.elettronica > scores.informatica) {
      badge = "Indirizzo Consigliato";
      title = "Elettronica, Sensori e Robotica";
      description =
        "Ti piace toccare con mano circuiti, sensori, motori e automazione! Imparerai a progettare sistemi elettronici analogici, digitali e programmabili e a realizzare meccanismi con la stampa 3D.";
      targetSchedule = "triennio-ele";
    } else if (scores.informatica > scores.elettronica) {
      badge = "Indirizzo Consigliato";
      title = "Informatica e Robotica";
      description =
        "La tua forza sono il codice, la logica e i sistemi digitali! Imparerai a programmare applicazioni, siti web, reti di comunicazione e il software dei sistemi robotici.";
      targetSchedule = "triennio-inf";
    }

    quizContent.innerHTML = `
      <div class="quiz-result-box">
        <span class="quiz-result-badge">${badge}</span>
        <h3>${title}</h3>
        <p>${description}</p>
        <div class="quiz-result-actions">
          <a href="#quadri-orari" class="btn btn-primary" id="quizJumpSchedule">Vedi le Materie</a>
          <button type="button" class="btn btn-secondary" id="quizRestart">Rifai il Quiz</button>
        </div>
      </div>
    `;

    document.getElementById("quizRestart")?.addEventListener("click", () => {
      currentStep = 0;
      scores.elettronica = 0;
      scores.informatica = 0;
      renderQuestion();
    });

    document.getElementById("quizJumpSchedule")?.addEventListener("click", () => {
      const scheduleTab = document.querySelector(`.schedule-tab[data-schedule="${targetSchedule}"]`);
      if (scheduleTab) scheduleTab.click();
    });
  }

  renderQuestion();
}

/* --------------------------------------------------------------------------
   5. Astro Pi 8x8 Sense HAT Interactive LED Matrix Simulator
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
