/* =========================================================
   ROYAL RAJASTHANI WEDDING INVITATION — INTERACTIVITY
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initFloatingPetals();
  initPeacockGateIntro();
  initScrollProgressAndMandalas();
  initScrollReveals();
  initFamilyTabs();
  initPalanquinScrollTrack();
  initCountdown();
  initScratchCard();
  initGalleryCoverflow();
  initRSVPForm();
  initWishesWall();
});

/* ---------------------------------------------------------
   1. PEACOCK GATE INTRO (3D Doors + Golden Bloom Transition)
   --------------------------------------------------------- */
function initPeacockGateIntro() {
  const gate = document.getElementById("peacockGateIntro");
  const openBtn = document.getElementById("openGateBtn");
  if (!gate || !openBtn) return;

  let opened = false;
  const openGate = () => {
    if (opened) return;
    opened = true;
    gate.classList.add("is-opening");

    // Trigger bright golden bloom as doors swing open and camera zooms in
    setTimeout(() => {
      gate.classList.add("is-blooming");
    }, 980);

    // Reveal the hero section underneath & unlock scroll
    setTimeout(() => {
      document.body.classList.remove("intro-locked");
      document.body.classList.add("hero-entered");
      gate.classList.add("is-gone");
      window.scrollTo({ top: 0, behavior: "instant" });
      updateAmbientMandalas();
    }, 1780);
  };

  openBtn.addEventListener("click", openGate);
  gate.addEventListener("click", (e) => {
    if (e.target === gate || e.target.closest(".peacock-gate__overlay")) {
      openGate();
    }
  });
}

/* ---------------------------------------------------------
   2. FLOATING ROSE PETALS CANVAS
   --------------------------------------------------------- */
function initFloatingPetals() {
  const canvas = document.getElementById("petalsCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const colors = [
    "rgba(232, 165, 160, 0.58)",
    "rgba(241, 188, 178, 0.52)",
    "rgba(218, 134, 134, 0.45)",
    "rgba(246, 210, 198, 0.55)"
  ];

  const petals = Array.from({ length: 18 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 3 + Math.random() * 4.5,
    speedY: 0.35 + Math.random() * 0.55,
    speedX: -0.2 + Math.random() * 0.4,
    swayAmp: 0.3 + Math.random() * 0.8,
    swayPhase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.025,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.y += p.speedY;
      p.swayPhase += 0.015;
      p.x += p.speedX + Math.sin(p.swayPhase) * p.swayAmp * 0.4;
      p.angle += p.spin;

      if (p.y > h + 16) {
        p.y = -16;
        p.x = Math.random() * w;
      }
      if (p.x < -20) p.x = w + 20;
      if (p.x > w + 20) p.x = -20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.15, p.r * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    draw();
  }
}

/* ---------------------------------------------------------
   3. SCROLL PROGRESS BAR & AMBIENT SIDE MANDALAS
   --------------------------------------------------------- */
let updateAmbientMandalas = () => {};

function initScrollProgressAndMandalas() {
  const progressBar = document.getElementById("scrollProgressBar");
  const mandalas = document.getElementById("ambientMandalas");
  const hero = document.getElementById("hero");
  const palaceArt = document.getElementById("heroPalaceArt");
  const heroTitles = document.getElementById("heroTitles");

  updateAmbientMandalas = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    // Show large fixed blue mandalas once scrolling past the hero palace stage
    if (mandalas && hero) {
      const threshold = hero.offsetHeight * 0.58;
      mandalas.classList.toggle("is-visible", scrollY > threshold);
    }

    // Subtle hero parallax while in view
    if (scrollY < window.innerHeight * 1.2) {
      if (palaceArt && document.body.classList.contains("hero-entered")) {
        palaceArt.style.transform = `translateY(${scrollY * 0.12}px) scale(1)`;
      }
      if (heroTitles && document.body.classList.contains("hero-entered")) {
        heroTitles.style.transform = `translateY(${scrollY * 0.22}px)`;
      }
    }
  };

  window.addEventListener("scroll", () => requestAnimationFrame(updateAmbientMandalas), {
    passive: true
  });
  updateAmbientMandalas();
}

/* ---------------------------------------------------------
   4. SCROLL-TRIGGERED REVEALS, CURTAINS, SHUTTERS & SCROLLS
   --------------------------------------------------------- */
function initScrollReveals() {
  const reveals = document.querySelectorAll(".reveal-on-scroll");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => revealObserver.observe(el));

  // Curtain date window reveal
  const curtain = document.getElementById("curtainWindow");
  if (curtain) {
    const curtainObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => curtain.classList.add("is-open"), 220);
            curtainObs.unobserve(curtain);
          }
        });
      },
      { threshold: 0.4 }
    );
    curtainObs.observe(curtain);
    curtain.addEventListener("click", () => curtain.classList.toggle("is-open"));
  }

  // Jharokha Shutter-Open reveals (Couple & Family)
  const shutters = document.querySelectorAll(".shutter-trigger");
  const shutterObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("is-open"), 180);
          shutterObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  shutters.forEach((el) => {
    shutterObs.observe(el);
    el.addEventListener("click", () => el.classList.toggle("is-open"));
  });

  // Unfurling Maroon Event Scrolls
  const scrolls = document.querySelectorAll(".scroll-unfurl-trigger");
  const scrollObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("is-open"), 120);
          scrollObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.28 }
  );
  scrolls.forEach((el) => scrollObs.observe(el));
}

/* ---------------------------------------------------------
   4B. INTERACTIVE TWO-FAMILY TABS (Groom's vs Bride's Family)
   --------------------------------------------------------- */
function initFamilyTabs() {
  const section = document.getElementById("family");
  const tabs = Array.from(document.querySelectorAll(".family-tab"));
  const panels = Array.from(document.querySelectorAll(".family-panel"));
  const indicator = document.getElementById("familyTabIndicator");
  if (!section || tabs.length === 0 || panels.length === 0) return;

  let activeSide = "groom";
  let sectionInView = false;

  const moveIndicator = (tab) => {
    if (!indicator || !tab) return;
    const parentRect = tab.parentElement.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    indicator.style.width = `${tabRect.width}px`;
    indicator.style.transform = `translateX(${tabRect.left - parentRect.left}px)`;
    indicator.classList.toggle("is-bride", tab.dataset.family === "bride");
  };

  const openPanelShutters = (panel, resetFirst = false) => {
    const cards = Array.from(panel.querySelectorAll(".family-shutter"));
    if (resetFirst) {
      cards.forEach((c) => c.classList.remove("is-open"));
      void panel.offsetWidth;
    }
    cards.forEach((card, i) => {
      setTimeout(() => card.classList.add("is-open"), 160 + i * 150);
    });
  };

  const activateTab = (targetTab, shouldReplayShutters = true) => {
    const side = targetTab.dataset.family;
    activeSide = side;

    tabs.forEach((t) => {
      const selected = t === targetTab;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", String(selected));
    });
    moveIndicator(targetTab);

    panels.forEach((panel) => {
      const isMatch = panel.dataset.familyPanel === side;
      if (isMatch) {
        panel.hidden = false;
        void panel.offsetWidth;
        panel.classList.add("is-active");
        if (sectionInView) {
          openPanelShutters(panel, shouldReplayShutters);
        }
      } else {
        panel.classList.remove("is-active");
        panel.hidden = true;
        panel.querySelectorAll(".family-shutter").forEach((c) => c.classList.remove("is-open"));
      }
    });
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.family === activeSide) return;
      activateTab(tab, true);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activateTab(tabs[nextIdx], true);
      }
    });
  });

  // Allow clicking individual family cards to toggle their jaali shutters
  document.querySelectorAll(".family-shutter").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("is-open"));
  });

  // Open the visible panel's shutters gracefully when scrolled into view
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !sectionInView) {
          sectionInView = true;
          const activePanel = panels.find((p) => p.dataset.familyPanel === activeSide);
          if (activePanel) openPanelShutters(activePanel, false);
          moveIndicator(tabs.find((t) => t.dataset.family === activeSide));
          obs.unobserve(section);
        }
      });
    },
    { threshold: 0.25 }
  );
  obs.observe(section);

  window.addEventListener("resize", () => {
    moveIndicator(tabs.find((t) => t.dataset.family === activeSide));
  });

  requestAnimationFrame(() => moveIndicator(tabs[0]));
}

/* ---------------------------------------------------------
   5. SCROLL-LINKED ROYAL PALANQUIN (PALKI) GLIDING DOWN TIMELINE
   --------------------------------------------------------- */
function initPalanquinScrollTrack() {
  const timeline = document.getElementById("festivitiesTimeline");
  const palanquin = document.getElementById("timelinePalanquin");
  if (!timeline || !palanquin) return;

  const update = () => {
    const rect = timeline.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.52;
    const maxTravel = Math.max(0, timeline.offsetHeight - palanquin.offsetHeight - 16);
    const raw = viewMid - rect.top - palanquin.offsetHeight * 0.45;
    const clamped = Math.max(0, Math.min(maxTravel, raw));
    palanquin.style.transform = `translate(-50%, ${clamped}px)`;
  };

  window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ---------------------------------------------------------
   6. LIVE COUNTDOWN TIMER (Thu, 11 February 2027, 8:12 PM IST)
   --------------------------------------------------------- */
function initCountdown() {
  const dEl = document.getElementById("cdDays");
  const hEl = document.getElementById("cdHours");
  const mEl = document.getElementById("cdMinutes");
  const sEl = document.getElementById("cdSeconds");
  if (!dEl || !hEl || !mEl || !sEl) return;

  const target = new Date("2027-02-11T20:12:00+05:30").getTime();
  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  const tick = () => {
    const now = Date.now();
    let diff = target - now;

    if (diff <= 0) {
      dEl.textContent = "00";
      hEl.textContent = "00";
      mEl.textContent = "00";
      sEl.textContent = "00";
      const heading = document.querySelector(".countdown-heading");
      if (heading && !heading.dataset.celebrated) {
        heading.dataset.celebrated = "true";
        heading.textContent = "Forever begins — 11 February 2027";
      }
      return;
    }

    const days = Math.floor(diff / 86400000);
    diff %= 86400000;
    const hours = Math.floor(diff / 3600000);
    diff %= 3600000;
    const minutes = Math.floor(diff / 60000);
    diff %= 60000;
    const seconds = Math.floor(diff / 1000);

    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(minutes);
    sEl.textContent = pad(seconds);
  };

  tick();
  setInterval(tick, 1000);
}

/* ---------------------------------------------------------
   7. INTERACTIVE HTML5 CANVAS GOLD FOIL SCRATCH CARD
   --------------------------------------------------------- */
function initScratchCard() {
  const canvas = document.getElementById("scratchCanvas");
  const confettiCanvas = document.getElementById("confettiCanvas");
  const resetBtn = document.getElementById("scratchResetBtn");
  const hint = document.getElementById("scratchHint");
  const stage = document.getElementById("scratchStage");
  if (!canvas || !confettiCanvas || !stage) return;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const cCtx = confettiCanvas.getContext("2d");

  let isDrawing = false;
  let cleared = false;
  let lastPoint = null;

  function resizeAndPaintFoil() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));

    canvas.width = w;
    canvas.height = h;
    confettiCanvas.width = w;
    confettiCanvas.height = h;

    canvas.classList.remove("is-cleared");
    hint?.classList.remove("is-hidden");
    cleared = false;

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#9e2412");
    grad.addColorStop(0.45, "#cc6810");
    grad.addColorStop(0.85, "#dfa016");
    grad.addColorStop(1, "#bd7c0e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic foil dot pattern matching reference video
    ctx.fillStyle = "rgba(255, 238, 175, 0.22)";
    for (let y = 10; y < h; y += 14) {
      for (let x = 10; x < w; x += 14) {
        ctx.beginPath();
        ctx.arc(x, y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subtle corner gleam
    const gleam = ctx.createLinearGradient(0, 0, w * 0.7, h * 0.5);
    gleam.addColorStop(0, "rgba(255, 240, 190, 0.18)");
    gleam.addColorStop(1, "rgba(255, 240, 190, 0)");
    ctx.fillStyle = gleam;
    ctx.fillRect(0, 0, w, h);
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  }

  function scratchAt(pt) {
    if (cleared) return;
    hint?.classList.add("is-hidden");
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 44;
    ctx.beginPath();
    if (lastPoint) {
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else {
      ctx.arc(pt.x, pt.y, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPoint = pt;
  }

  function checkScratchProgress() {
    if (cleared) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const stride = 16 * 4;
    const totalSampled = Math.ceil(data.length / stride);
    for (let i = 3; i < data.length; i += stride) {
      if (data[i] < 128) transparent++;
    }
    if (transparent / totalSampled > 0.42) {
      cleared = true;
      canvas.classList.add("is-cleared");
      fireConfetti();
    }
  }

  function fireConfetti() {
    const palette = ["#d4a93d", "#8b1b1b", "#e87222", "#e02e78", "#f7dc88"];
    const pieces = Array.from({ length: 42 }, () => ({
      x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 90,
      y: confettiCanvas.height * 0.42,
      vx: (Math.random() - 0.5) * 5.2,
      vy: -2.2 - Math.random() * 3.6,
      size: 3 + Math.random() * 4.5,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 1,
      rot: Math.random() * Math.PI
    }));

    function animate() {
      cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.rot += 0.12;
        p.life -= 0.016;
        if (p.life > 0) {
          alive = true;
          cCtx.save();
          cCtx.globalAlpha = Math.max(0, p.life);
          cCtx.translate(p.x, p.y);
          cCtx.rotate(p.rot);
          cCtx.fillStyle = p.color;
          cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          cCtx.restore();
        }
      }
      if (alive) requestAnimationFrame(animate);
    }
    animate();
  }

  canvas.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    canvas.setPointerCapture(e.pointerId);
    lastPoint = getPoint(e);
    scratchAt(lastPoint);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDrawing) return;
    scratchAt(getPoint(e));
  });

  const endDraw = () => {
    if (!isDrawing) return;
    isDrawing = false;
    lastPoint = null;
    checkScratchProgress();
  };

  canvas.addEventListener("pointerup", endDraw);
  canvas.addEventListener("pointercancel", endDraw);
  resetBtn?.addEventListener("click", resizeAndPaintFoil);

  resizeAndPaintFoil();
}

/* ---------------------------------------------------------
   8. 3D COVERFLOW ROYAL GALLERY CAROUSEL
   --------------------------------------------------------- */
function initGalleryCoverflow() {
  const stage = document.getElementById("coverflowStage");
  const thumbs = document.getElementById("coverflowThumbs");
  const caption = document.getElementById("coverflowCaption");
  const prevBtn = document.getElementById("galleryPrev");
  const nextBtn = document.getElementById("galleryNext");
  if (!stage || !thumbs || !caption) return;

  const items = [
    { src: "assets/story-mist.jpg", title: "Where the mist met our smiles" },
    { src: "assets/story-sunset.jpg", title: "Dancing into the sunset" },
    { src: "assets/story-sandstone.jpg", title: "Written in sandstone and gold" },
    { src: "assets/story-blue-lanes.jpg", title: "Blue lanes, one big hello" },
    { src: "assets/story-reception.jpg", title: "Together, forever" }
  ];

  let active = 2; // Start centered on "Written in sandstone and gold"

  const cardEls = items.map((item, idx) => {
    const card = document.createElement("div");
    card.className = "coverflow__card";
    card.innerHTML = `
      <span class="coverflow__gem-top" aria-hidden="true"></span>
      <div class="coverflow__gems" aria-hidden="true">
        <span class="gem-emerald" style="top: 8px; left: 26%"></span>
        <span class="gem-ruby" style="top: 8px; left: 12%"></span>
        <span class="gem-emerald" style="top: 8px; right: 26%"></span>
        <span class="gem-ruby" style="top: 8px; right: 12%"></span>
        <span class="gem-ruby" style="top: 38%; left: 5px"></span>
        <span class="gem-emerald" style="top: 52%; left: 5px"></span>
        <span class="gem-ruby" style="top: 38%; right: 5px"></span>
        <span class="gem-emerald" style="top: 52%; right: 5px"></span>
      </div>
      <div class="coverflow__arch">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
      </div>
    `;
    card.addEventListener("click", () => {
      active = idx;
      render();
    });
    stage.appendChild(card);
    return card;
  });

  const thumbEls = items.map((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "coverflow__thumb";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-label", item.title);
    btn.innerHTML = `<img src="${item.src}" alt="" />`;
    btn.addEventListener("click", () => {
      active = idx;
      render();
    });
    thumbs.appendChild(btn);
    return btn;
  });

  function render() {
    const total = items.length;
    cardEls.forEach((card, idx) => {
      let diff = idx - active;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      if (Math.abs(diff) <= 2) {
        card.dataset.offset = String(diff);
        card.dataset.hidden = "false";
      } else {
        card.dataset.hidden = "true";
      }
    });

    thumbEls.forEach((btn, idx) => {
      const isActive = idx === active;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    caption.innerHTML = `<span class="script-font">${items[active].title}</span>`;
  }

  prevBtn?.addEventListener("click", () => {
    active = (active - 1 + items.length) % items.length;
    render();
  });

  nextBtn?.addEventListener("click", () => {
    active = (active + 1) % items.length;
    render();
  });

  // Mobile touch-swipe support on Our Story coverflow
  let touchStartX = null;
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") touchStartX = e.clientX;
  });
  stage.addEventListener("pointerup", (e) => {
    if (touchStartX === null) return;
    const dx = e.clientX - touchStartX;
    touchStartX = null;
    if (dx > 40) prevBtn?.click();
    else if (dx < -40) nextBtn?.click();
  });

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") prevBtn?.click();
    if (e.key === "ArrowRight") nextBtn?.click();
  });

  render();
}

/* ---------------------------------------------------------
   9. RSVP TOGGLE FORM (with localStorage persistence)
   --------------------------------------------------------- */
function initRSVPForm() {
  const toggleBtns = document.querySelectorAll(".rsvp-toggle__btn");
  const guestsWrap = document.getElementById("guestsFieldWrap");
  const guestDisplay = document.getElementById("guestCountDisplay");
  const minusBtn = document.getElementById("guestMinus");
  const plusBtn = document.getElementById("guestPlus");
  const form = document.getElementById("rsvpForm");
  const feedback = document.getElementById("rsvpFeedback");
  const nameInput = document.getElementById("rsvpName");
  const noteInput = document.getElementById("rsvpNote");

  if (!form || !feedback) return;

  let status = "accept";
  let guests = 2;

  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      status = btn.dataset.status;
      toggleBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
      if (guestsWrap) {
        guestsWrap.style.opacity = status === "accept" ? "1" : "0.35";
        guestsWrap.style.pointerEvents = status === "accept" ? "auto" : "none";
      }
    });
  });

  minusBtn?.addEventListener("click", () => {
    guests = Math.max(1, guests - 1);
    if (guestDisplay) guestDisplay.textContent = String(guests);
  });

  plusBtn?.addEventListener("click", () => {
    guests = Math.min(12, guests + 1);
    if (guestDisplay) guestDisplay.textContent = String(guests);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      feedback.hidden = false;
      feedback.textContent = "Please enter your full name so we may record your response.";
      nameInput.focus();
      return;
    }

    const entry = {
      name,
      status,
      guests: status === "accept" ? guests : 0,
      note: noteInput.value.trim(),
      at: new Date().toISOString()
    };

    try {
      const prev = JSON.parse(localStorage.getItem("darshan_vidhi_rsvps") || "[]");
      prev.unshift(entry);
      localStorage.setItem("darshan_vidhi_rsvps", JSON.stringify(prev));
    } catch (_) {}

    feedback.hidden = false;
    feedback.innerHTML =
      status === "accept"
        ? `Thank you, <strong>${escapeHtml(name)}</strong>! We joyfully look forward to welcoming ${guests} ${guests === 1 ? "guest" : "guests"} on 11 February 2027.`
        : `Thank you, <strong>${escapeHtml(name)}</strong>. You will be warmly missed — thank you for sending your blessings to Darshan &amp; Vidhi.`;
    form.reset();
    guests = 2;
    if (guestDisplay) guestDisplay.textContent = "2";
  });
}

/* ---------------------------------------------------------
   10. LIVE WISHES WALL (with localStorage persistence)
   --------------------------------------------------------- */
function initWishesWall() {
  const grid = document.getElementById("wishesGrid");
  const toggleBtn = document.getElementById("toggleWishFormBtn");
  const form = document.getElementById("wishForm");
  const cancelBtn = document.getElementById("cancelWishBtn");
  const authorInput = document.getElementById("wishAuthor");
  const msgInput = document.getElementById("wishMessage");

  if (!grid || !toggleBtn || !form) return;

  const defaultWishes = [
    {
      author: "Aarav & Meera Shah",
      message: "May Darshan and Vidhi's journey together shine bright with laughter, love, and endless blessings from both families!"
    },
    {
      author: "Dr. Suresh & Rekha Patel",
      message: "Heartiest congratulations to the Thakkar & Maheta families. Counting down the days to celebrate at Kino Cottage!"
    },
    {
      author: "Neha & Kabir Mehta",
      message: "Cannot wait for the Haldi, Mehendi, and Sangeet nights in Mumbai! Wishing you both a lifetime of happiness."
    },
    {
      author: "Ritu Desai",
      message: "Two wonderful souls meant to be. May Shree Ganeshji bless your new home with harmony, warmth, and joy."
    }
  ];

  let wishes = defaultWishes;
  try {
    const saved = JSON.parse(localStorage.getItem("darshan_vidhi_wishes") || "null");
    if (Array.isArray(saved) && saved.length > 0) {
      wishes = saved;
    }
  } catch (_) {}

  function render() {
    grid.innerHTML = wishes
      .map(
        (w) => `
      <article class="wish-item">
        <p class="wish-item__msg">“${escapeHtml(w.message)}”</p>
        <p class="wish-item__author">— ${escapeHtml(w.author)}</p>
      </article>
    `
      )
      .join("");
  }

  toggleBtn.addEventListener("click", () => {
    form.hidden = !form.hidden;
    if (!form.hidden) authorInput.focus();
  });

  cancelBtn?.addEventListener("click", () => {
    form.hidden = true;
    form.reset();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = authorInput.value.trim();
    const message = msgInput.value.trim();
    if (!author || !message) return;

    wishes.unshift({ author, message });
    try {
      localStorage.setItem("darshan_vidhi_wishes", JSON.stringify(wishes.slice(0, 24)));
    } catch (_) {}

    render();
    form.reset();
    form.hidden = true;
  });

  render();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      case "'": return "&#39;";
      default: return ch;
    }
  });
}
