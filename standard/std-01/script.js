(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  const { couple, event, surprise, schedule, media } = cfg;
  const groom = (couple && couple.groom) || "Rayyan";
  const bride = (couple && couple.bride) || "Alisha";
  const coupleDisplay = groom + " & " + bride;
  const initials = (couple && couple.initials) || groom.charAt(0) + " • " + bride.charAt(0);

  // 1. Populate dynamic config values
  document.title = coupleDisplay + " — Invitation";
  document.getElementById("innerCardNames").textContent = coupleDisplay;
  document.getElementById("envNames").textContent = coupleDisplay;
  document.getElementById("envDate").textContent = (event && event.displayDate) || "";

  if (couple && couple.arabicLine) {
    const ar = document.getElementById("arabicLine");
    ar.textContent = couple.arabicLine;
    ar.hidden = false;
  }
  if (couple && couple.arabicTranslation) {
    const arTr = document.getElementById("arabicTranslation");
    arTr.textContent = couple.arabicTranslation;
    arTr.hidden = false;
  }

  document.getElementById("heroEyebrow").textContent =
    (couple && couple.eyebrow) || "Wedding Invitation Of";
  document.getElementById("groomName").textContent = groom;
  document.getElementById("brideName").textContent = bride;
  document.getElementById("coupleTagline").textContent = (couple && couple.tagline) || "";
  document.getElementById("heroDate").textContent = (event && event.displayDate) || "";
  document.getElementById("heroVenue").textContent = (event && event.venueName) || "";

  document.getElementById("countdownDateMeta").textContent = (event && event.displayDate) || "";
  document.getElementById("countdownVenueMeta").textContent = (event && event.venueName) || "";

  // Surprise heart underlay
  document.getElementById("heartRevealDate").textContent =
    (surprise && surprise.revealTitle) || (event && event.displayDate) || "";
  document.getElementById("heartRevealSub").textContent =
    (surprise && surprise.revealSub) || (event && event.time) || "";
  document.getElementById("surpriseCaption").textContent =
    (surprise && surprise.caption) || "A little surprise awaits";

  // Families
  document.getElementById("parentsText").textContent = (couple && couple.parentsText) || "";
  document.getElementById("groomFamily").textContent = (couple && couple.groomFamily) || "Groom's Parents";
  document.getElementById("brideFamily").textContent = (couple && couple.brideFamily) || "Bride's Parents";

  // Venue & Map Embed
  const venueName = (event && event.venueName) || "Wedding Venue";
  const city = (event && event.city) || "";
  document.getElementById("venueName").textContent = venueName;

  const mapBtn = document.getElementById("mapLinkBtn");
  if (event && event.mapLink) {
    mapBtn.href = event.mapLink;
  } else {
    mapBtn.removeAttribute("href");
    mapBtn.setAttribute("aria-disabled", "true");
  }

  const mapFrame = document.getElementById("mapEmbedFrame");
  const embedUrl =
    (event && event.mapEmbedUrl) ||
    "https://maps.google.com/maps?q=" + encodeURIComponent(venueName + " " + city) + "&output=embed";
  mapFrame.src = embedUrl;

  // Closing section
  document.getElementById("closingNote").textContent = (couple && couple.closingNote) || "";
  document.getElementById("closingMonogram").textContent = initials;
  document.getElementById("closingNames").textContent = coupleDisplay;
  document.getElementById("closingDate").textContent = (event && event.displayDate) || "";

  // 2. Render Wedding Timeline Cards
  const timelineList = document.getElementById("timelineList");
  timelineList.innerHTML = "";
  const items = Array.isArray(schedule) ? schedule : [];
  items.forEach(function (item, idx) {
    const card = document.createElement("article");
    card.className = "midnight-card timeline-card";
    card.style.setProperty("--card-idx", String(idx));

    const title = document.createElement("p");
    title.className = "timeline-event-name";
    title.textContent = item.title || "Celebration";

    const dt = document.createElement("p");
    dt.className = "timeline-datetime";
    dt.textContent = item.dateTime || ((event ? event.displayDate : "") + " • " + (item.time || ""));

    const desc = document.createElement("p");
    desc.className = "timeline-desc";
    desc.textContent = item.description || item.place || "";

    card.appendChild(title);
    card.appendChild(dt);
    card.appendChild(desc);

    const locLink = item.mapLink || (event && event.mapLink);
    if (locLink) {
      const link = document.createElement("a");
      link.className = "timeline-map-link";
      link.href = locLink;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View Location";
      card.appendChild(link);
    }

    timelineList.appendChild(card);
  });

  // 3. Animated Navy Envelope + Ivory Card Slide-Out + Optional Audio
  const overlay = document.getElementById("envelopeOverlay");
  const openBtn = document.getElementById("openEnvelopeBtn");
  const replayBtn = document.getElementById("replayBtn");
  const musicToggle = document.getElementById("musicToggle");
  const heroInner = document.getElementById("heroInner");

  const bgAudio = document.getElementById("bgAudioEl");
  let isAudioPlaying = false;
  if (media && media.bgMusic && bgAudio) {
    bgAudio.src = media.bgMusic;
    bgAudio.loop = true;
    bgAudio.load();
    musicToggle.hidden = false;
    musicToggle.addEventListener("click", function () {
      if (isAudioPlaying) {
        bgAudio.pause();
        isAudioPlaying = false;
        musicToggle.setAttribute("aria-pressed", "false");
      } else {
        bgAudio
          .play()
          .then(function () {
            isAudioPlaying = true;
            musicToggle.setAttribute("aria-pressed", "true");
          })
          .catch(function () {});
      }
    });
  }

  let openTimer = null;
  let isEnvelopeOpened = false;

  function openEnvelope() {
    if (isEnvelopeOpened || !overlay) return;
    isEnvelopeOpened = true;

    if (media && media.bgMusic && bgAudio && !isAudioPlaying) {
      bgAudio
        .play()
        .then(function () {
          isAudioPlaying = true;
          musicToggle.setAttribute("aria-pressed", "true");
        })
        .catch(function () {});
    }

    overlay.classList.add("is-opening");

    openTimer = setTimeout(function () {
      overlay.classList.add("is-done");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      if (heroInner) {
        void heroInner.offsetWidth;
        heroInner.classList.add("is-visible");
      }
    }, 1450);
  }

  function replayEnvelope() {
    if (!overlay) return;
    if (openTimer) clearTimeout(openTimer);
    isEnvelopeOpened = false;
    if (heroInner) heroInner.classList.remove("is-visible");
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.classList.add("is-locked");
    overlay.setAttribute("aria-hidden", "false");
    overlay.classList.remove("is-done", "is-opening");
    openBtn.focus();
  }

  if (openBtn) openBtn.addEventListener("click", openEnvelope);
  if (overlay) overlay.addEventListener("click", openEnvelope);
  if (replayBtn) replayBtn.addEventListener("click", replayEnvelope);

  // 4. Drifting Golden Starlight Particles
  function initStarfield() {
    const canvas = document.getElementById("starfield-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < 42; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.9 + 0.6,
        vy: Math.random() * 0.28 + 0.08,
        vx: (Math.random() - 0.5) * 0.14,
        alpha: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2
      });
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.y -= s.vy;
        s.x += s.vx;
        s.phase += 0.02;
        if (s.y < -8) {
          s.y = canvas.height + 8;
          s.x = Math.random() * canvas.width;
        }
        const a = Math.max(0.08, s.alpha + Math.sin(s.phase) * 0.2);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(231, 211, 145, " + a.toFixed(2) + ")";
        ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    loop();
  }

  // 5. Heart-Shaped Gold Scratch Card
  function initHeartScratch() {
    const canvas = document.getElementById("heart-scratch-canvas");
    const tapBtn = document.getElementById("heartTapBtn");
    const resetBtn = document.getElementById("heartResetBtn");
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const w = 210;
    const h = 192;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isDrawing = false;
    let isRevealed = false;
    let lastPt = null;
    let strokes = 0;
    let initialOpaque = 0;

    function countOpaquePixels() {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let opaque = 0;
      for (let i = 3; i < data.length; i += 64) {
        if (data[i] >= 40) opaque++;
      }
      return opaque;
    }

    function buildHeartPath() {
      ctx.beginPath();
      const topCurveHeight = h * 0.28;
      ctx.moveTo(w / 2, h * 0.28);
      ctx.bezierCurveTo(w / 2, h * 0.06, w * 0.06, h * 0.04, w * 0.06, topCurveHeight + 14);
      ctx.bezierCurveTo(w * 0.06, h * 0.62, w * 0.34, h * 0.78, w / 2, h * 0.94);
      ctx.bezierCurveTo(w * 0.66, h * 0.78, w * 0.94, h * 0.62, w * 0.94, topCurveHeight + 14);
      ctx.bezierCurveTo(w * 0.94, h * 0.04, w / 2, h * 0.06, w / 2, h * 0.28);
      ctx.closePath();
    }

    function paintGoldHeart() {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      ctx.save();
      buildHeartPath();
      ctx.clip();

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#b8964c");
      grad.addColorStop(0.35, "#f5e3ad");
      grad.addColorStop(0.65, "#d8b467");
      grad.addColorStop(1, "#9a7733");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#5c4214";
      ctx.font = '500 9px "Jost", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("— SCRATCH HERE —", w / 2, h * 0.49);
      ctx.restore();
      initialOpaque = countOpaquePixels();
    }

    function revealHeart() {
      if (isRevealed) return;
      isRevealed = true;
      canvas.classList.add("is-cleared");
      tapBtn.hidden = true;
      resetBtn.hidden = false;
    }

    function resetHeart() {
      isRevealed = false;
      isDrawing = false;
      lastPt = null;
      strokes = 0;
      canvas.classList.remove("is-cleared");
      resetBtn.hidden = true;
      tapBtn.hidden = false;
      paintGoldHeart();
    }

    function getPt(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function scratch(pt) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 28;
      ctx.beginPath();
      if (lastPt) {
        ctx.moveTo(lastPt.x, lastPt.y);
        ctx.lineTo(pt.x, pt.y);
      } else {
        ctx.moveTo(pt.x - 0.1, pt.y);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      lastPt = pt;
    }

    function checkCleared() {
      if (isRevealed || initialOpaque <= 0) return;
      const currentOpaque = countOpaquePixels();
      const scratchedRatio = 1 - currentOpaque / initialOpaque;
      if (scratchedRatio >= 0.45) {
        revealHeart();
      }
    }

    canvas.addEventListener("pointerdown", function (e) {
      if (isRevealed) return;
      isDrawing = true;
      lastPt = null;
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
      scratch(getPt(e));
    });

    canvas.addEventListener("pointermove", function (e) {
      if (!isDrawing || isRevealed) return;
      scratch(getPt(e));
      strokes++;
      if (strokes % 5 === 0) checkCleared();
    });

    function endScratch() {
      if (!isDrawing) return;
      isDrawing = false;
      lastPt = null;
      checkCleared();
    }

    canvas.addEventListener("pointerup", endScratch);
    canvas.addEventListener("pointercancel", endScratch);
    tapBtn.addEventListener("click", revealHeart);
    resetBtn.addEventListener("click", resetHeart);

    paintGoldHeart();
  }

  // 6. Scroll Reveal Observer
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06 }
      );
      els.forEach(function (el) {
        if (!el.classList.contains("is-visible")) obs.observe(el);
      });
    } else {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  // 7. Live Countdown Timer
  function initCountdown() {
    const daysEl = document.getElementById("cdDays");
    const hoursEl = document.getElementById("cdHours");
    const minsEl = document.getElementById("cdMinutes");
    const secsEl = document.getElementById("cdSeconds");
    const gridEl = document.getElementById("countdownGrid");
    const statusEl = document.getElementById("countdownStatus");
    const targetMs = event && event.date ? new Date(event.date).getTime() : NaN;

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function tick() {
      if (Number.isNaN(targetMs)) {
        gridEl.hidden = true;
        statusEl.hidden = false;
        statusEl.textContent = "Wedding date will be announced soon.";
        return;
      }
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        gridEl.hidden = true;
        statusEl.hidden = false;
        statusEl.textContent = "The celebration has begun!";
        return;
      }
      const total = Math.floor(diff / 1000);
      const nextSecs = pad(total % 60);
      daysEl.textContent = pad(Math.floor(total / 86400));
      hoursEl.textContent = pad(Math.floor((total % 86400) / 3600));
      minsEl.textContent = pad(Math.floor((total % 3600) / 60));
      if (secsEl.textContent !== nextSecs) {
        secsEl.textContent = nextSecs;
        secsEl.classList.remove("tick-pulse");
        void secsEl.offsetWidth;
        secsEl.classList.add("tick-pulse");
      }
    }

    tick();
    setInterval(tick, 1000);
  }

  initStarfield();
  initHeartScratch();
  initScrollReveal();
  initCountdown();
})();
